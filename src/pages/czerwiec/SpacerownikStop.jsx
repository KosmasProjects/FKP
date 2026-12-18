import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaBookOpen, FaDownload, FaLocationDot, FaSpotify } from "react-icons/fa6";
import { Link } from "../../router";
import CzerwiecNav from "../../components/czerwiec/CzerwiecNav";
import {
  STOP_COUNT,
  spacerownik,
  spacerownikPodcast,
  stopAsset,
  stopPath,
  stopLabel,
  guidePagePath,
} from "../../data/content/lazaret";

// Akapit: zwykły tekst albo lista fragmentów, w której co drugi (indeksy nieparzyste) to kursywa.
function Text({ value }) {
  if (typeof value === "string") return value;
  return value.map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

// Prolog albo jeden z 31 przystanków „Spacerownika poznańskiego” – tekst z przewodnika w PDF,
// zapisany w public/czerwiec56/spacerownik/przystanki/NN.json.
export default function SpacerownikStop({ number }) {
  const [stop, setStop] = useState(null);
  const [error, setError] = useState(false);
  const file = String(number).padStart(2, "0");

  useEffect(() => {
    setStop(null);
    setError(false);
    fetch(stopAsset(`${file}.json`))
      .then((response) => response.json())
      .then((data) => {
        setStop(data);
        document.title = `${data.title} – Spacerownik poznański`;
      })
      .catch(() => setError(true));
  }, [file]);

  const prev = number > 0 ? number - 1 : STOP_COUNT;
  const next = number < STOP_COUNT ? number + 1 : 0;

  return (
    <div className="czerwiec">
      <CzerwiecNav />
      <section className="container hero-detail">
        <Link to="/czerwiec56/spacerownik#trasa" className="hero-detail__back">
          <FaArrowLeft aria-hidden="true" /> Wszystkie przystanki
        </Link>

        {error && <p className="hero-detail__soon">Nie udało się wczytać tekstu.</p>}
        {!stop && !error && <p className="muted">Wczytywanie…</p>}

        {stop && (
          <article className="archived-article walk-article">
            <p className="arch-article__kicker">
              Spacerownik poznański · {number === 0 ? "Prolog" : `Przystanek ${number} z ${STOP_COUNT}`}
            </p>
            <h1 className="archived-article__title">{stop.title}</h1>
            <p className="walk-article__place">
              <FaLocationDot aria-hidden="true" /> {stop.address}
            </p>
            <p className="walk-article__guide">
              <Link to={guidePagePath(stop.page)}>
                <FaBookOpen aria-hidden="true" /> Czytaj w przewodniku (s. {stop.page})
              </Link>
              <a href={spacerownik.pdf} download={spacerownik.pdfFileName}>
                <FaDownload aria-hidden="true" /> Pobierz cały przewodnik (PDF)
              </a>
            </p>
            {stop.blocks.map((block, i) => {
              const [type, value] = block;
              if (type === "img") {
                const [, src, width, height, caption] = block;
                return (
                  <figure key={i} className="walk-article__figure">
                    <img
                      className="walk-article__image"
                      src={stopAsset(src)}
                      alt={i === 0 ? `${stop.title} – ${stop.address}` : caption || ""}
                      width={width}
                      height={height}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                    />
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                );
              }
              if (type === "h") return <h2 key={i}>{value}</h2>;
              if (type === "v")
                return (
                  <blockquote key={i} className="walk-article__verse">
                    {value.map((line, j) => (
                      <span key={j}>{line}</span>
                    ))}
                  </blockquote>
                );
              if (type === "q")
                return (
                  <blockquote key={i} className="walk-article__quote">
                    <p>{value}</p>
                  </blockquote>
                );
              return (
                <p key={i}>
                  <Text value={value} />
                </p>
              );
            })}
            <p className="archived-article__source">
              dr Paweł Cieliczko, „Spacerownik poznański. Śladami Poznańskiego Czerwca 1956”. Posłuchaj też podcastu Radia Poznań:{" "}
              <a href={spacerownikPodcast.spotify} target="_blank" rel="noopener noreferrer">
                <FaSpotify aria-hidden="true" /> Spacerownik Poznański w Spotify
              </a>
            </p>
          </article>
        )}

        <nav className="hero-detail__pager" aria-label="Kolejne przystanki">
          <Link to={stopPath(prev)}>
            <FaArrowLeft aria-hidden="true" /> {stopLabel(prev)}
          </Link>
          <Link to={stopPath(next)}>
            {stopLabel(next)} <FaArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </section>
    </div>
  );
}
