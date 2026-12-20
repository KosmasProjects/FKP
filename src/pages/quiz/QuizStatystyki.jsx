import { useMemo, useState } from "react";
import { FaDownload, FaLock } from "react-icons/fa6";
import { Link } from "../../router";
import { quiz, quizQuestions } from "../../data/content/quizZamoyska";

const API = `${import.meta.env.BASE_URL}api/quiz.php`;
const MAX = quizQuestions.length;

const fmt = (value, digits = 1) => (Number.isFinite(value) ? value.toFixed(digits).replace(".", ",") : "–");
const avg = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : NaN);
const pct = (score) => (score / MAX) * 100;
const day = (iso) => new Date(iso).toLocaleDateString("sv-SE", { timeZone: "Europe/Warsaw" });
const time = (iso) => new Date(iso).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "short", timeStyle: "short" });
// Imię wpisane w obu rundach: bez różnicy wielkości liter, kropek i podwójnych spacji.
const norm = (code) => code.trim().toUpperCase().replace(/[.]/g, "").replace(/\s+/g, " ");

// Analiza zgodna z „Jak zmierzyć przyrost wiedzy?”: pary według imienia, tylko imiona z jednym wynikiem w każdej rundzie.
function analyse(records, key) {
  const byRound = { przed: [], po: [], otwarty: [] };
  records.forEach((r) => (byRound[r.round] || byRound.otwarty).push(r));

  const group = (list) => {
    const map = new Map();
    list.forEach((r) => {
      if (!r.code) return;
      const code = norm(r.code);
      map.set(code, [...(map.get(code) || []), r]);
    });
    return map;
  };
  const before = group(byRound.przed);
  const after = group(byRound.po);
  const duplicates = [];
  [
    ["przed", before],
    ["po", after],
  ].forEach(([round, map]) => map.forEach((list, code) => list.length > 1 && duplicates.push({ round, code, list })));

  const pairs = [];
  before.forEach((listBefore, code) => {
    const listAfter = after.get(code);
    if (listBefore.length === 1 && listAfter && listAfter.length === 1) {
      const a = listBefore[0];
      const b = listAfter[0];
      pairs.push({ code: b.code, klass: b.klass || a.klass, before: a.score, after: b.score, change: b.score - a.score });
    }
  });
  pairs.sort((x, y) => y.change - x.change || y.after - x.after);

  const perQuestion = quizQuestions.map((q) => {
    const correct = key[q.id].answer;
    const share = (list) => (list.length ? (list.filter((r) => r.answers?.[q.id] === correct).length / list.length) * 100 : NaN);
    const pairCodes = new Set(pairs.map((p) => p.code));
    const pairBefore = byRound.przed.filter((r) => r.code && pairCodes.has(norm(r.code)));
    const pairAfter = byRound.po.filter((r) => r.code && pairCodes.has(norm(r.code)));
    return {
      q,
      before: share(byRound.przed),
      after: share(byRound.po),
      pairBefore: share(pairBefore),
      pairAfter: share(pairAfter),
      open: share(byRound.otwarty),
    };
  });

  const classes = new Map();
  byRound.po.forEach((r) => {
    if (!r.klass) return;
    const k = r.klass.trim().toUpperCase();
    classes.set(k, [...(classes.get(k) || []), r.score]);
  });

  return { byRound, pairs, duplicates, perQuestion, classes };
}

function download(records) {
  const head = ["czas", "runda", "imię", "klasa", "wynik", "sekundy", ...quizQuestions.map((q) => `p${q.id}`)];
  const rows = records.map((r) => [time(r.t), r.round, r.code, r.klass, r.score, r.seconds, ...quizQuestions.map((q) => r.answers?.[q.id] || "")]);
  const csv = [head, ...rows].map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `quiz-zamoyska-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function Login({ onData }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="quiz-card quiz-form"
      onSubmit={async (event) => {
        event.preventDefault();
        setBusy(true);
        setError("");
        try {
          const response = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "stats", password }),
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Błąd");
          onData(data);
        } catch (e) {
          setError(e.message === "Failed to fetch" ? "Brak połączenia z serwerem." : e.message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <label>
        Hasło do statystyk
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      </label>
      <button type="submit" className="button button--june" disabled={busy}>
        <FaLock aria-hidden="true" /> {busy ? "Sprawdzanie…" : "Pokaż statystyki"}
      </button>
      {error && (
        <p className="quiz-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

function Stat({ label, value, note }) {
  return (
    <div className="quiz-stat">
      <span className="quiz-stat__value">{value}</span>
      <span className="quiz-stat__label">{label}</span>
      {note && <span className="quiz-stat__note">{note}</span>}
    </div>
  );
}

function Report({ data }) {
  const days = useMemo(() => [...new Set(data.records.map((r) => day(r.t)))].sort().reverse(), [data]);
  const [selectedDay, setSelectedDay] = useState("");
  const [klass, setKlass] = useState("");
  const classesAll = useMemo(() => [...new Set(data.records.map((r) => (r.klass || "").trim().toUpperCase()).filter(Boolean))].sort(), [data]);

  const records = data.records.filter((r) => (!selectedDay || day(r.t) === selectedDay) && (!klass || (r.klass || "").trim().toUpperCase() === klass));
  const { byRound, pairs, duplicates, perQuestion, classes } = useMemo(() => analyse(records, data.key), [records, data.key]);

  const mean = (list) => avg(list.map((r) => r.score));
  const pairBefore = avg(pairs.map((p) => p.before));
  const pairAfter = avg(pairs.map((p) => p.after));
  const improved = pairs.filter((p) => p.change > 0).length;
  const same = pairs.filter((p) => p.change === 0).length;
  const worse = pairs.filter((p) => p.change < 0).length;
  const topGain = [...perQuestion].filter((r) => Number.isFinite(r.pairBefore)).sort((a, b) => b.pairAfter - b.pairBefore - (a.pairAfter - a.pairBefore)).slice(0, 3);
  const bestFinal = byRound.po.length ? Math.max(...byRound.po.map((r) => r.score)) : null;
  const bestGain = pairs.length ? Math.max(...pairs.map((p) => p.change)) : null;
  const classRows = [...classes.entries()].map(([name, scores]) => ({ name, n: scores.length, mean: avg(scores) })).sort((a, b) => b.mean - a.mean);

  const reportText = pairs.length
    ? `W pierwszej rundzie uczestniczyło ${byRound.przed.length} osób, w drugiej ${byRound.po.length}. Porównano ${pairs.length} par wyników. ` +
      `Średni wynik zmienił się z ${fmt(pairBefore)}/20 do ${fmt(pairAfter)}/20, czyli o ${fmt(pct(pairAfter) - pct(pairBefore), 0)} p.p. ` +
      `Wynik poprawiło ${improved} osób, utrzymało ${same} osób, a niższy wynik uzyskało ${worse} osób. ` +
      `Największą poprawę odnotowano w pytaniach dotyczących: ${topGain.map((r) => `„${r.q.question}”`).join(", ")}.`
    : "";

  return (
    <div className="quiz-stats">
      <div className="quiz-filters">
        <label>
          Dzień
          <select value={selectedDay} onChange={(e) => setSelectedDay(e.target.value)}>
            <option value="">wszystkie</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label>
          Klasa
          <select value={klass} onChange={(e) => setKlass(e.target.value)}>
            <option value="">wszystkie</option>
            {classesAll.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="button" onClick={() => download(records)} disabled={!records.length}>
          <FaDownload aria-hidden="true" /> Pobierz CSV ({records.length})
        </button>
      </div>

      <div className="quiz-stat-grid">
        <Stat label="runda 1 – przed" value={byRound.przed.length} note={`średnio ${fmt(mean(byRound.przed))}/20`} />
        <Stat label="runda 2 – po" value={byRound.po.length} note={`średnio ${fmt(mean(byRound.po))}/20`} />
        <Stat label="pełne pary (przed + po)" value={pairs.length} note={pairs.length ? `${fmt(pairBefore)} → ${fmt(pairAfter)} /20` : "brak"} />
        <Stat
          label="średni przyrost"
          value={pairs.length ? `${pairAfter - pairBefore >= 0 ? "+" : ""}${fmt(pairAfter - pairBefore)} pkt` : "–"}
          note={pairs.length ? `${fmt(pct(pairAfter) - pct(pairBefore), 0)} p.p.` : ""}
        />
        <Stat label="quiz otwarty" value={byRound.otwarty.length} note={`średnio ${fmt(mean(byRound.otwarty))}/20`} />
      </div>

      {reportText && (
        <section>
          <h2>Tekst do sprawozdania</h2>
          <p className="quiz-card quiz-report">{reportText}</p>
          <p className="muted">
            Pomiar pokazuje zmianę wyniku w dniu spotkania. Na rezultat mogło wpłynąć zapamiętanie pytań z pierwszej rundy.
          </p>
        </section>
      )}

      {pairs.length > 0 && (
        <section>
          <h2>Nagrody książkowe</h2>
          <ul className="quiz-awards">
            <li>
              Najlepszy wynik końcowy: <strong>{bestFinal}/20</strong> –{" "}
              {byRound.po
                .filter((r) => r.score === bestFinal)
                .map((r) => r.code || "(bez imienia)")
                .join(", ")}
            </li>
            <li>
              Największy przyrost: <strong>+{bestGain} pkt</strong> –{" "}
              {pairs
                .filter((p) => p.change === bestGain)
                .map((p) => p.code)
                .join(", ")}
            </li>
            {classRows.length > 0 && (
              <li>
                Najwyższa średnia końcowa klasy: <strong>{classRows[0].name}</strong> ({fmt(classRows[0].mean)}/20, {classRows[0].n} os.)
              </li>
            )}
          </ul>
        </section>
      )}

      {pairs.length > 0 && (
        <section>
          <h2>Wyniki par ({improved} lepiej · {same} bez zmian · {worse} gorzej)</h2>
          <div className="quiz-table-wrap">
            <table className="quiz-table">
              <thead>
                <tr>
                  <th>Imię</th>
                  <th>Klasa</th>
                  <th>Przed</th>
                  <th>Po</th>
                  <th>Zmiana</th>
                  <th>Zmiana w p.p.</th>
                </tr>
              </thead>
              <tbody>
                {pairs.map((p) => (
                  <tr key={p.code}>
                    <td>{p.code}</td>
                    <td>{p.klass}</td>
                    <td>{p.before}/20</td>
                    <td>{p.after}/20</td>
                    <td>
                      {p.change > 0 ? "+" : ""}
                      {p.change} pkt
                    </td>
                    <td>
                      {p.change > 0 ? "+" : ""}
                      {p.change * 5} p.p.
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {classRows.length > 0 && (
        <section>
          <h2>Klasy – runda 2</h2>
          <div className="quiz-table-wrap">
            <table className="quiz-table">
              <thead>
                <tr>
                  <th>Klasa</th>
                  <th>Osób</th>
                  <th>Średnia</th>
                </tr>
              </thead>
              <tbody>
                {classRows.map((c) => (
                  <tr key={c.name}>
                    <td>{c.name}</td>
                    <td>{c.n}</td>
                    <td>{fmt(c.mean)}/20</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section>
        <h2>Wszystkie wyniki ({records.length})</h2>
        <div className="quiz-table-wrap">
          <table className="quiz-table">
            <thead>
              <tr>
                <th>Imię</th>
                <th>Klasa</th>
                <th>Runda</th>
                <th>Wynik</th>
                <th>Czas</th>
                <th>Wysłano</th>
              </tr>
            </thead>
            <tbody>
              {[...records]
                .sort((a, b) => (a.t < b.t ? 1 : -1))
                .map((r, i) => (
                  <tr key={r.t + i}>
                    <td>{r.code || <span className="muted">(bez imienia)</span>}</td>
                    <td>{r.klass}</td>
                    <td>{r.round}</td>
                    <td>{r.score}/20</td>
                    <td>
                      {Math.floor(r.seconds / 60)}:{String(r.seconds % 60).padStart(2, "0")}
                    </td>
                    <td>{time(r.t)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Odsetek poprawnych odpowiedzi w pytaniach</h2>
        <div className="quiz-table-wrap">
          <table className="quiz-table quiz-table--questions">
            <thead>
              <tr>
                <th>Pytanie</th>
                <th>Przed</th>
                <th>Po</th>
                <th>Zmiana (pary)</th>
                <th>Otwarty</th>
              </tr>
            </thead>
            <tbody>
              {perQuestion.map((r) => {
                const change = r.pairAfter - r.pairBefore;
                return (
                  <tr key={r.q.id}>
                    <td>
                      {r.q.id}. {r.q.question}
                      <small>{r.q.options[quiz.letters.indexOf(data.key[r.q.id].answer)]}</small>
                    </td>
                    <td>{fmt(r.before, 0)}%</td>
                    <td>{fmt(r.after, 0)}%</td>
                    <td className={change > 0 ? "is-up" : change < 0 ? "is-down" : ""}>
                      {Number.isFinite(change) ? `${change > 0 ? "+" : ""}${fmt(change, 0)} p.p.` : "–"}
                    </td>
                    <td>{fmt(r.open, 0)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {duplicates.length > 0 && (
        <section>
          <h2>Do wyjaśnienia – imiona wpisane więcej niż raz w tej samej rundzie</h2>
          <p className="muted">Te osoby nie są liczone w parach (np. dwie osoby o tym samym imieniu albo ktoś wysłał quiz dwa razy). Pełne wyniki są w tabeli „Wszystkie wyniki”.</p>
          <ul>
            {duplicates.map((d) => (
              <li key={d.round + d.code}>
                {d.code} (runda {d.round}): {d.list.map((r) => `${r.score}/20 o ${time(r.t)}`).join(", ")}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Klucz i omówienie</h2>
        <ol className="quiz-key">
          {quizQuestions.map((q) => (
            <li key={q.id}>
              <strong>
                {data.key[q.id].answer} – {q.options[quiz.letters.indexOf(data.key[q.id].answer)]}
              </strong>{" "}
              <span className="muted">({q.question})</span>
              <br />
              {data.key[q.id].comment}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

// Statystyki quizu – chronione hasłem (sprawdza je serwer, hasło z sekretu QUIZ_PASSWORD).
export default function QuizStatystyki() {
  const [data, setData] = useState(null);
  return (
    <div className="quiz">
      <section className="quiz-hero">
        <div className="container">
          <p className="quiz-hero__kicker">{quiz.subtitle}</p>
          <h1 className="quiz-hero__title">Statystyki quizu</h1>
        </div>
      </section>
      <section className="container quiz-body quiz-body--wide">
        <p>
          <Link to="/quiz-zamoyska/prowadzacy">← Dla prowadzących: kody QR i instrukcja</Link>
        </p>
        {data ? <Report data={data} /> : <Login onData={setData} />}
      </section>
    </div>
  );
}
