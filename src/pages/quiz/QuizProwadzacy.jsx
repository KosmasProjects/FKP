import { FaChartColumn, FaDownload } from "react-icons/fa6";
import { Link } from "../../router";
import { quiz } from "../../data/content/quizZamoyska";

const asset = (file) => `${import.meta.env.BASE_URL}quiz/${file}`;

const CODES = [
  {
    id: "qr-runda-przed",
    title: "Runda 1 – przed zajęciami",
    text: "Wyświetl przed wykładem. Uczestnicy wpisują imię i pierwszą literę nazwiska. Nie widzą ani wyniku, ani odpowiedzi.",
    path: "/quiz-zamoyska?runda=przed",
  },
  {
    id: "qr-runda-po",
    title: "Runda 2 – po zajęciach",
    text: "Wyświetl po wykładzie. To samo imię co w rundzie 1, pytania w innej kolejności. Na końcu uczestnik widzi tylko swój wynik.",
    path: "/quiz-zamoyska?runda=po",
  },
  {
    id: "qr-quiz",
    title: "Quiz otwarty",
    text: "Dla wszystkich, imię nieobowiązkowe. Na końcu sam wynik.",
    path: "/quiz-zamoyska",
  },
];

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
          porównać wyniki tych samych osób. Wyświetl kod QR na ekranie albo wydrukuj go; uczniowie skanują go telefonem.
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
            <li>Na początku spotkania wyświetl kod QR rundy 1. Uczestnicy wpisują imię i pierwszą literę nazwiska (np. „Ola K.”). Mają {quiz.minutes} minut – po tym czasie odpowiedzi wysyłają się same.</li>
            <li>Po wykładzie wyświetl kod QR rundy 2. Uczestnicy wpisują dokładnie to samo imię – po nim statystyki łączą wyniki z obu rund.</li>
            <li>Uczestnicy widzą tylko swój wynik po rundzie 2. Poprawne odpowiedzi z omówieniem są w <Link to="/quiz-zamoyska/statystyki">statystykach</Link> (sekcja „Klucz i omówienie”) – możesz je wyświetlić na ekranie.</li>
            <li>W statystykach zobaczysz wynik każdej osoby w obu rundach, przyrost wiedzy i pytania, które sprawiły najwięcej trudności.</li>
          </ol>
        </section>

        <p className="center">
          <Link to="/quiz-zamoyska/statystyki" className="button button--june">
            <FaChartColumn aria-hidden="true" /> Statystyki quizu (hasło)
          </Link>
        </p>
      </section>
    </div>
  );
}
