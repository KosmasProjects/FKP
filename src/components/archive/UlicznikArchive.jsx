import { useEffect, useMemo, useRef, useState } from "react";
import { FaArrowUpRightFromSquare, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { archiveImage, fold, useArchive, useScrollToHash, waybackUrl } from "../../data/archive";

const PAGE = 48;

// „Asnyk Adam” → nazwisko i imiona; dla patronów bez imienia (Molier, Kazimierz Wielki) zostaje całość.
function splitName(name) {
  const parts = name.split(" ");
  if (parts.length < 2 || /^(św|ks|bł)\.?$/i.test(parts[0])) return { main: name, rest: "" };
  if (/^(Wielki|Chrobry|Krzywousty|Śmiały|Łokietek|Anonim)$/.test(parts[1])) return { main: name, rest: "" };
  return { main: parts[0], rest: parts.slice(1).join(" ") };
}

// Tabliczka w stylu poznańskich tablic ulicznych – tak jak portrety na dawnej stronie.
function StreetSign({ patron, large }) {
  const { main, rest } = splitName(patron.name);
  const image = archiveImage(patron.image);
  return (
    <span className={`street-sign ${large ? "street-sign--large" : ""}`}>
      {image && <img className="street-sign__portrait" src={image} alt="" loading="lazy" decoding="async" />}
      <span className="street-sign__plate">
        <span className="street-sign__district">{patron.districts[0] || "Poznań"}</span>
        <span className="street-sign__main">{main}</span>
        {rest && <span className="street-sign__rest">{rest}</span>}
      </span>
    </span>
  );
}

function PatronDialog({ patron, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal?.();
  }, []);
  const links = patron.refs.filter((r) => r.href);
  const notes = patron.refs.filter((r) => !r.href);
  return (
    <dialog
      ref={ref}
      className="patron-dialog"
      aria-labelledby="patron-name"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="patron-dialog__inner">
        <button type="button" className="patron-dialog__close" onClick={onClose} aria-label="Zamknij">
          <FaXmark aria-hidden="true" />
        </button>
        <StreetSign patron={patron} large />
        <div className="patron-dialog__body">
          <h3 id="patron-name">{patron.name}</h3>
          <p className="muted">
            {patron.districts.length ? `Patron ulicy: ${patron.districts.join(", ")}` : "Patron poznańskiej ulicy"}
          </p>
          {patron.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {links.length > 0 && (
            <>
              <h4>Gdzie czytać więcej</h4>
              <ul className="patron-dialog__links">
                {links.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          {notes.length > 0 && (
            <ul className="patron-dialog__notes">
              {notes.map((r) => (
                <li key={r.label}>{r.label}</li>
              ))}
            </ul>
          )}
          {!patron.refs.length && !patron.bio.length && (
            <p>Opowieść o tym patronie przygotowujemy do kolejnych tomów „Ulicznika poznańskiego”.</p>
          )}
          <p className="patron-dialog__source">
            <a href={waybackUrl(patron.url)} target="_blank" rel="noopener noreferrer">
              Wpis na dawnej stronie ulicznikpoznanski.pl <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}

export default function UlicznikArchive() {
  const { data, error } = useArchive("ulicznik.json");
  const [letter, setLetter] = useState("");
  const [district, setDistrict] = useState("");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState(null);

  const { letters, districts } = useMemo(() => {
    if (!data) return { letters: [], districts: [] };
    const l = [...new Set(data.patrons.map((p) => p.letter))].sort((a, b) => a.localeCompare(b, "pl"));
    const d = [...new Set(data.patrons.flatMap((p) => p.districts))].sort((a, b) => a.localeCompare(b, "pl"));
    return { letters: l, districts: d };
  }, [data]);

  const list = useMemo(() => {
    if (!data) return [];
    const q = fold(query.trim());
    return data.patrons.filter(
      (p) =>
        (!letter || p.letter === letter) &&
        (!district || p.districts.includes(district)) &&
        (!q || fold(p.name).includes(q)),
    );
  }, [data, letter, district, query]);

  useScrollToHash(Boolean(data), ["patroni"]);
  if (error) return null;
  if (!data) return <div className="page-loading" aria-busy="true" />;

  const reset = () => setLimit(PAGE);

  return (
    <section id="patroni" className="container section arch-section" aria-labelledby="patroni-title">
      <h2 id="patroni-title" className="section__title">
        Patroni poznańskich ulic
      </h2>
      <div className="arch-intro">
        <p className="arch-intro__lead">{data.intro[0]}</p>
        {data.intro.slice(1, 3).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <details className="arch-books">
        <summary>Plan wydawniczy – dwanaście tomów „Ulicznika poznańskiego”</summary>
        <p>{data.intro[3]}</p>
        <ol>
          {data.books.slice(0, 8).map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ol>
        {data.intro[4] && <p>{data.intro[4]}</p>}
        <ol start={9}>
          {data.books.slice(8).map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ol>
        {data.intro.slice(5).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </details>

      <div className="arch-filters">
        <label className="arch-search">
          <FaMagnifyingGlass aria-hidden="true" />
          <span className="visually-hidden">Szukaj patrona</span>
          <input
            type="search"
            placeholder="Szukaj patrona, np. Kochanowski…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              reset();
            }}
          />
        </label>
        <label className="arch-select">
          <span>Dzielnica</span>
          <select
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              reset();
            }}
          >
            <option value="">wszystkie</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <div className="arch-letters" role="group" aria-label="Pierwsza litera nazwiska">
          <button type="button" className={!letter ? "is-active" : ""} aria-pressed={!letter} onClick={() => (setLetter(""), reset())}>
            A–Ż
          </button>
          {letters.map((l) => (
            <button key={l} type="button" className={letter === l ? "is-active" : ""} aria-pressed={letter === l} onClick={() => (setLetter(l), reset())}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <p className="arch-count muted" aria-live="polite">
        {list.length} {list.length === 1 ? "patron" : "patronów"}
      </p>
      <ul className="sign-grid">
        {list.slice(0, limit).map((p) => (
          <li key={p.slug}>
            <button type="button" className="sign-grid__button" onClick={() => setOpen(p)} aria-haspopup="dialog">
              <StreetSign patron={p} />
            </button>
          </li>
        ))}
      </ul>
      {list.length > limit && (
        <p className="center">
          <button type="button" className="button" onClick={() => setLimit((l) => l + PAGE * 2)}>
            Pokaż kolejnych ({list.length - limit})
          </button>
        </p>
      )}
      {open && <PatronDialog patron={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
