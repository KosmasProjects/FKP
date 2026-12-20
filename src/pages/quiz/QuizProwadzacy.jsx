import { useState } from "react";
import { FaChartColumn, FaDownload, FaPrint } from "react-icons/fa6";
import { Link } from "../../router";
import { quiz } from "../../data/content/quizZamoyska";

const asset = (file) => `${import.meta.env.BASE_URL}quiz/${file}`;

const CODES = [
  {
    id: "qr-runda-przed",
    title: "Runda 1 – przed zajęciami",
    text: "Wyświetl przed wykładami. Uczniowie wpisują kod z kartki. Wynik i klucz są ukryte.",
    path: "/quiz-zamoyska?runda=przed",
  },
  {
    id: "qr-runda-po",
    title: "Runda 2 – po zajęciach",
    text: "Wyświetl po wystawie i debacie. Ten sam kod ucznia, pytania w losowej kolejności, na końcu wynik z omówieniem.",
    path: "/quiz-zamoyska?runda=po",
  },
  {
    id: "qr-quiz",
    title: "Quiz otwarty",
    text: "Dla wszystkich – bez kodu ucznia. Wynik i omówienie od razu po zakończeniu.",
    path: "/quiz-zamoyska",
  },
];

// Losowe, niepowtarzalne kody uczniów (np. 037) do rozdania na kartkach.
function CodeGenerator() {
  const [count, setCount] = useState(30);
  const [codes, setCodes] = useState([]);
  const draw = () => {
    const pool = Array.from({ length: 1000 }, (_, i) => String(i).padStart(3, "0"));
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setCodes(pool.slice(0, Math.min(Math.max(count, 1), 300)).sort());
  };
  return (
    <section className="quiz-card quiz-codes">
      <h2>Kody uczniów</h2>
      <p>Każdy uczeń dostaje jeden kod i wpisuje go w obu rundach. Kody nie są powiązane z nazwiskami.</p>
      <div className="quiz-filters">
        <label>
          Ile kodów
          <input type="number" min="1" max="300" value={count} onChange={(e) => setCount(Number(e.target.value))} />
        </label>
        <button type="button" className="button" onClick={draw}>
          Wylosuj kody
        </button>
        {codes.length > 0 && (
          <button type="button" className="button" onClick={() => window.print()}>
            <FaPrint aria-hidden="true" /> Drukuj
          </button>
        )}
      </div>
      {codes.length > 0 && (
        <ul className="quiz-code-grid">
          {codes.map((code) => (
            <li key={code}>
              <span>Kod ucznia</span>
              <strong>{code}</strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function QuizProwadzacy() {
  return (
    <div className="quiz">
      <section className="quiz-hero">
        <div className="container">
          <p className="quiz-hero__kicker">{quiz.subtitle}</p>
          <h1 className="quiz-hero__title">Dla prowadzących</h1>
        </div>
      </section>

      <section className="container quiz-body quiz-body--wide">
        <p className="quiz-lead">
          Quiz „{quiz.title}” ma 20 pytań i trwa {quiz.minutes} minut. Można go przeprowadzić dwa razy – przed zajęciami i po nich – i
          porównać wyniki tych samych uczniów. Wyświetl kod QR na ekranie albo wydrukuj go; uczniowie skanują go telefonem.
        </p>

        <ul className="quiz-qr-grid">
          {CODES.map((code) => (
            <li key={code.id} className="quiz-card">
              <img src={asset(`${code.id}.svg`)} alt={`Kod QR: ${code.title}`} width="220" height="220" />
              <h2>{code.title}</h2>
              <p>{code.text}</p>
              <p className="quiz-qr-links">
                <a href={asset(`${code.id}.png`)} download={`quiz-zamoyska-${code.id}.png`}>
                  <FaDownload aria-hidden="true" /> Pobierz PNG
                </a>
                <a href={asset(`${code.id}.svg`)} download={`quiz-zamoyska-${code.id}.svg`}>
                  SVG
                </a>
                <Link to={code.path}>Otwórz</Link>
              </p>
            </li>
          ))}
        </ul>

        <section className="quiz-card">
          <h2>Jak poprowadzić quiz?</h2>
          <ol>
            <li>Przed wykładami rozdaj kody uczniów i wyświetl kod QR rundy 1. Daj 5 minut – po tym czasie odpowiedzi wysyłają się same.</li>
            <li>Po wystawie i debacie wyświetl kod QR rundy 2. Uczniowie wpisują ten sam kod, pytania są w innej kolejności.</li>
            <li>
              Po drugiej rundzie wróć do pytań, które sprawiły klasie najwięcej trudności – podpowiedzą to{" "}
              <Link to="/quiz-zamoyska/statystyki">statystyki</Link>, a omówienie każdego pytania jest tam w kluczu.
            </li>
            <li>Uczniowie bez telefonu mogą wypełnić wydrukowany arkusz – te wyniki trzeba policzyć osobno.</li>
          </ol>
        </section>

        <CodeGenerator />

        <p className="center">
          <Link to="/quiz-zamoyska/statystyki" className="button button--june">
            <FaChartColumn aria-hidden="true" /> Statystyki quizu (hasło)
          </Link>
        </p>
      </section>
    </div>
  );
}
