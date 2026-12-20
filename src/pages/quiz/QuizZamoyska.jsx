import { useEffect, useMemo, useRef, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaCheck, FaClock, FaXmark } from "react-icons/fa6";
import { Link } from "../../router";
import { quiz, quizRounds, quizQuestions, quizSections, quizSources } from "../../data/content/quizZamoyska";

const API = `${import.meta.env.BASE_URL}api/quiz.php`;

function roundFromUrl() {
  const value = new URLSearchParams(window.location.search).get("runda");
  return value === "przed" || value === "po" ? value : "otwarty";
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function Start({ round, onStart }) {
  const [code, setCode] = useState("");
  const [klass, setKlass] = useState("");
  const school = round !== "otwarty";
  const ready = !school || code.trim().length > 0;
  return (
    <div className="quiz-card">
      {school && <p className="quiz-badge">{quizRounds[round].label}</p>}
      <ul className="quiz-facts">
        <li>{quizQuestions.length} pytań, po jednej odpowiedzi</li>
        <li>
          <FaClock aria-hidden="true" /> {quiz.minutes} minut na całość
        </li>
        <li>anonimowo – bez imienia i nazwiska</li>
      </ul>
      <form
        className="quiz-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) onStart({ code: code.trim(), klass: klass.trim() });
        }}
      >
        {school && (
          <>
            <label>
              Kod ucznia
              <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="text" autoComplete="off" maxLength={12} required placeholder="np. 037" />
              <small>Wpisz kod z kartki – ten sam w obu rundach.</small>
            </label>
            <label>
              Klasa <span className="muted">(nieobowiązkowo)</span>
              <input value={klass} onChange={(e) => setKlass(e.target.value)} autoComplete="off" maxLength={20} placeholder="np. 3b" />
            </label>
          </>
        )}
        <button type="submit" className="button button--june" disabled={!ready}>
          Rozpocznij quiz <FaArrowRight aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}

function Results({ round, answers, result, order }) {
  if (round === "przed") {
    return (
      <div className="quiz-card quiz-card--center">
        <p className="quiz-done">
          <FaCheck aria-hidden="true" />
        </p>
        <h2>Dziękujemy! Odpowiedzi zapisane.</h2>
        <p>Wynik i poprawne odpowiedzi poznasz po drugiej rundzie quizu. Zachowaj swój kod.</p>
      </div>
    );
  }
  const byId = Object.fromEntries(quizQuestions.map((q) => [q.id, q]));
  return (
    <div className="quiz-results">
      <div className="quiz-card quiz-card--center">
        <p className="quiz-score">
          {result.score}
          <span>/{result.max}</span>
        </p>
        <h2>{result.score >= 16 ? "Świetnie!" : result.score >= 10 ? "Dobry wynik!" : "Dziękujemy za udział!"}</h2>
        <p>Poniżej znajdziesz poprawne odpowiedzi i kilka słów o każdym pytaniu.</p>
      </div>
      <ol className="quiz-review">
        {order.map((id) => {
          const q = byId[id];
          const correct = result.key[id].answer;
          const mine = answers[id];
          const ok = mine === correct;
          return (
            <li key={id} className={ok ? "is-ok" : "is-wrong"}>
              <p className="quiz-review__q">
                {ok ? <FaCheck aria-label="dobrze" /> : <FaXmark aria-label="źle" />} {q.question}
              </p>
              <p className="quiz-review__a">
                Poprawna odpowiedź: <strong>{q.options[quiz.letters.indexOf(correct)]}</strong>
                {!ok && (
                  <>
                    <br />
                    Twoja odpowiedź: {mine ? q.options[quiz.letters.indexOf(mine)] : "brak"}
                  </>
                )}
              </p>
              <p className="quiz-review__c">{result.key[id].comment}</p>
            </li>
          );
        })}
      </ol>
      <div className="quiz-card">
        <h3>Chcesz wiedzieć więcej?</h3>
        <ul className="quiz-sources">
          {quizSources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Quiz „Co wiesz o swojej Patronce?” – wejście z kodu QR. ?runda=przed / ?runda=po to dwie rundy
// badania przyrostu wiedzy (z kodem ucznia), bez parametru – quiz otwarty dla każdego.
export default function QuizZamoyska() {
  const round = useMemo(roundFromUrl, []);
  const [stage, setStage] = useState("start"); // start | quiz | sending | done | error
  const [who, setWho] = useState({ code: "", klass: "" });
  const [order, setOrder] = useState(() => quizQuestions.map((q) => q.id));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [left, setLeft] = useState(quiz.minutes * 60);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const startedAt = useRef(0);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const byId = useMemo(() => Object.fromEntries(quizQuestions.map((q) => [q.id, q])), []);
  const question = byId[order[index]];
  const answered = Object.keys(answers).length;

  const submit = async () => {
    setStage("sending");
    setError("");
    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          round,
          code: who.code,
          klass: who.klass,
          answers: answersRef.current,
          seconds: Math.round((Date.now() - startedAt.current) / 1000),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.saved) throw new Error(data.error || "Błąd zapisu");
      setResult(data);
      setStage("done");
      window.scrollTo({ top: 0 });
    } catch {
      setError("Nie udało się wysłać odpowiedzi. Sprawdź połączenie z internetem i spróbuj ponownie – Twoje odpowiedzi są zachowane.");
      setStage("error");
    }
  };

  const submitRef = useRef(submit);
  submitRef.current = submit;

  // Odliczanie 5 minut – po czasie odpowiedzi wysyłają się same.
  useEffect(() => {
    if (stage !== "quiz") return undefined;
    const timer = setInterval(() => {
      const rest = quiz.minutes * 60 - Math.floor((Date.now() - startedAt.current) / 1000);
      setLeft(Math.max(0, rest));
      if (rest <= 0) {
        clearInterval(timer);
        submitRef.current();
      }
    }, 500);
    return () => clearInterval(timer);
  }, [stage]);

  const start = (data) => {
    setWho(data);
    setOrder(round === "po" ? shuffled(quizQuestions.map((q) => q.id)) : quizQuestions.map((q) => q.id));
    startedAt.current = Date.now();
    setLeft(quiz.minutes * 60);
    setStage("quiz");
  };

  const choose = (letter) => {
    setAnswers((prev) => ({ ...prev, [question.id]: letter }));
  };

  const section = round !== "po" && quizSections.find((s) => s.from === question?.id);

  return (
    <div className="quiz">
      <section className="quiz-hero">
        <div className="container">
          <p className="quiz-hero__kicker">{quiz.subtitle}</p>
          <h1 className="quiz-hero__title">{quiz.title}</h1>
        </div>
      </section>

      <section className="container quiz-body">
        {stage === "start" && <Start round={round} onStart={start} />}

        {(stage === "quiz" || stage === "sending" || stage === "error") && question && (
          <div className="quiz-card">
            <div className="quiz-top">
              <span>
                Pytanie {index + 1} z {order.length}
              </span>
              <span className={`quiz-timer${left <= 60 ? " quiz-timer--low" : ""}`} aria-live={left <= 60 ? "polite" : "off"}>
                <FaClock aria-hidden="true" /> {clock(left)}
              </span>
            </div>
            <div className="quiz-progress" aria-hidden="true">
              <span style={{ width: `${(answered / order.length) * 100}%` }} />
            </div>
            {section && <p className="quiz-section">{section.title}</p>}
            <h2 className="quiz-question">{question.question}</h2>
            <div className="quiz-options" role="radiogroup" aria-label={question.question}>
              {question.options.map((option, i) => {
                const letter = quiz.letters[i];
                const checked = answers[question.id] === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    className={`quiz-option${checked ? " is-checked" : ""}`}
                    onClick={() => choose(letter)}
                    disabled={stage === "sending"}
                  >
                    <span className="quiz-option__letter">{letter}</span>
                    {option}
                  </button>
                );
              })}
            </div>
            <div className="quiz-nav">
              <button type="button" className="button" onClick={() => setIndex((i) => i - 1)} disabled={index === 0 || stage === "sending"}>
                <FaArrowLeft aria-hidden="true" /> Wstecz
              </button>
              {index < order.length - 1 ? (
                <button type="button" className="button button--june" onClick={() => setIndex((i) => i + 1)}>
                  Dalej <FaArrowRight aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="button button--june" onClick={submit} disabled={stage === "sending"}>
                  {stage === "sending" ? "Wysyłanie…" : "Zakończ i wyślij"} <FaCheck aria-hidden="true" />
                </button>
              )}
            </div>
            <nav className="quiz-dots" aria-label="Przejdź do pytania">
              {order.map((id, i) => (
                <button
                  key={id}
                  type="button"
                  className={`${answers[id] ? "is-answered" : ""}${i === index ? " is-current" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Pytanie ${i + 1}${answers[id] ? " (odpowiedziano)" : ""}`}
                  aria-current={i === index ? "step" : undefined}
                >
                  {i + 1}
                </button>
              ))}
            </nav>
            {answered < order.length && index === order.length - 1 && (
              <p className="muted quiz-hint">Bez odpowiedzi: {order.length - answered}. Możesz wrócić do nich przyciskami z numerami.</p>
            )}
            {stage === "error" && (
              <p className="quiz-error" role="alert">
                {error}
              </p>
            )}
          </div>
        )}

        {stage === "done" && result && <Results round={round} answers={answers} result={result} order={order} />}

        <p className="quiz-footer muted">
          Quiz przygotowany na podstawie materiałów PAN Biblioteki Kórnickiej. Odpowiedzi zapisujemy anonimowo, wyłącznie do statystyk.{" "}
          <Link to="/quiz-zamoyska/prowadzacy">Dla prowadzących</Link>
        </p>
      </section>
    </div>
  );
}
