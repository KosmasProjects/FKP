import { useEffect, useState } from "react";
import { FaBookOpen, FaLocationDot } from "react-icons/fa6";
import { Link } from "../../router";
import { stopAsset, stopPath, guidePagePath } from "../../data/content/lazaret";

// Kafelki prologu i 31 przystanków „Spacerownika poznańskiego” (dane: przystanki/index.json).
// Na stronie Spacerownika przycisk „W przewodniku” przewija do czytnika (onOpenGuide),
// gdzie indziej prowadzi do /czerwiec56/spacerownik#czytaj-NN.
export default function StopCards({ onOpenGuide, onLoaded }) {
  const [stops, setStops] = useState(null);
  useEffect(() => {
    fetch(stopAsset("index.json"))
      .then((response) => response.json())
      .then(setStops)
      .catch(() => setStops([]));
  }, []);
  // Karty zmieniają wysokość strony – dopiero po nich można przewinąć do przewodnika.
  useEffect(() => {
    if (stops) onLoaded?.();
  }, [stops, onLoaded]);
  if (!stops) return <p className="muted center">Wczytywanie…</p>;
  return (
    <ol className="walk-grid">
      {stops.map((stop) => (
        <li key={stop.number} className="walk-grid__item">
          <Link to={stopPath(stop.number)} className="walk-card">
            <span className="walk-card__image">
              {stop.image && <img src={stopAsset(`${String(stop.number).padStart(2, "0")}-min.webp`)} alt="" loading="lazy" decoding="async" />}
              <span className="walk-card__number">{stop.number === 0 ? "P" : stop.number}</span>
            </span>
            <span className="walk-card__body">
              <span className="walk-card__kicker">{stop.number === 0 ? "Prolog" : `Przystanek ${stop.number}`}</span>
              <span className="walk-card__title">{stop.title}</span>
              <span className="walk-card__place">
                <FaLocationDot aria-hidden="true" /> {stop.address}
              </span>
              <span className="walk-card__meta">{Math.max(1, Math.round(stop.words / 200))} min czytania</span>
            </span>
          </Link>
          {onOpenGuide ? (
            <button type="button" className="walk-card__guide" onClick={() => onOpenGuide(stop.page)}>
              <FaBookOpen aria-hidden="true" /> W przewodniku: s. {stop.page}
            </button>
          ) : (
            <Link to={guidePagePath(stop.page)} className="walk-card__guide">
              <FaBookOpen aria-hidden="true" /> W przewodniku: s. {stop.page}
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
}
