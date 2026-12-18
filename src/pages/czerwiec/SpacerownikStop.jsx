import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaLocationDot, FaSpotify } from "react-icons/fa6";
import { Link } from "../../router";
import CzerwiecNav from "../../components/czerwiec/CzerwiecNav";
import { spacerownikPodcast, stopAsset, stopPath } from "../../data/content/lazaret";

const STOPS = 19;

// Jeden przystanek „Spacerownika poznańskiego” – tekst z public/czerwiec56/spacerownik/przystanki/NN.json.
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

  const prev = number > 1 ? number - 1 : STOPS;
  const next = number < STOPS ? number + 1 : 1;

  return (
    <div className="czerwiec">
      <CzerwiecNav />
      <section className="container hero-detail">
        <Link to="/czerwiec56/spacerownik#przystanki" className="hero-detail__back">
          <FaArrowLeft aria-hidden="true" /> Wszystkie przystanki
        </Link>

        {error && <p className="hero-detail__soon">Nie udało się wczytać tekstu.</p>}
        {!stop && !error && <p className="muted">Wczytywanie…</p>}

        {stop && (
          <article className="archived-article walk-article">
            <p className="arch-article__kicker">Spacerownik poznański · {stop.kicker}</p>
            <h1 className="archived-article__title">{stop.title}</h1>
            <p className="walk-article__place">
              <FaLocationDot aria-hidden="true" /> {stop.address}
            </p>
            {stop.blocks.map((block, i) => {
              const [type, value, width, height] = block;
              if (type === "img")
                return <img key={i} className="walk-article__image" src={stopAsset(value)} alt={`${stop.title} – ${stop.address}`} width={width} height={height} />;
              if (type === "h") return <h2 key={i}>{value}</h2>;
              if (type === "v")
                return (
                  <blockquote key={i} className="walk-article__verse">
                    {value.map((line, j) => (
                      <span key={j}>{line}</span>
                    ))}
                  </blockquote>
                );
              return <p key={i}>{value}</p>;
            })}
            <p className="archived-article__source">
              dr Paweł Cieliczko, „Spacerownik poznański”. Posłuchaj też podcastu Radia Poznań:{" "}
              <a href={spacerownikPodcast.spotify} target="_blank" rel="noopener noreferrer">
                <FaSpotify aria-hidden="true" /> Spacerownik Poznański w Spotify
              </a>
            </p>
          </article>
        )}

        <nav className="hero-detail__pager" aria-label="Kolejne przystanki">
          <Link to={stopPath(prev)}>
            <FaArrowLeft aria-hidden="true" /> Przystanek {prev}
          </Link>
          <Link to={stopPath(next)}>
            Przystanek {next} <FaArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </section>
    </div>
  );
}
