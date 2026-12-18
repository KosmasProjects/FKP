import { useEffect, useState } from "react";
import { FaBookOpen, FaDownload, FaHeadphones, FaLocationDot, FaSpotify } from "react-icons/fa6";
import { Link } from "../../router";
import PageTitle from "../../components/PageTitle";
import CzerwiecNav from "../../components/czerwiec/CzerwiecNav";
import BookViewer from "../../components/BookViewer";
import { spacerownik, spacerownikStops, spacerownikPodcast, stopAsset, stopPath } from "../../data/content/lazaret";

// Odtwarzacz Spotify ładuje się dopiero po kliknięciu – wcześniej strona nie łączy się ze Spotify.
function SpotifyPlayer() {
  const [on, setOn] = useState(false);
  if (!on) {
    return (
      <div className="podcast-box__actions">
        <button type="button" className="button button--june" onClick={() => setOn(true)}>
          <FaHeadphones aria-hidden="true" /> Słuchaj tutaj
        </button>
        <a href={spacerownikPodcast.spotify} target="_blank" rel="noopener noreferrer" className="button">
          <FaSpotify aria-hidden="true" /> Otwórz w Spotify
        </a>
      </div>
    );
  }
  return (
    <iframe
      className="podcast-box__player"
      title={spacerownikPodcast.title}
      src={spacerownikPodcast.embed}
      height="352"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    />
  );
}

function StopCards() {
  const [stops, setStops] = useState(null);
  useEffect(() => {
    fetch(stopAsset("index.json"))
      .then((response) => response.json())
      .then(setStops)
      .catch(() => setStops([]));
  }, []);
  if (!stops) return <p className="muted center">Wczytywanie…</p>;
  return (
    <ol className="walk-grid">
      {stops.map((stop) => (
        <li key={stop.number}>
          <Link to={stopPath(stop.number)} className="walk-card">
            <span className="walk-card__image">
              {stop.image && <img src={stopAsset(`${String(stop.number).padStart(2, "0")}-min.webp`)} alt="" loading="lazy" decoding="async" />}
              <span className="walk-card__number">{stop.number}</span>
            </span>
            <span className="walk-card__body">
              <span className="walk-card__title">{stop.title}</span>
              <span className="walk-card__place">
                <FaLocationDot aria-hidden="true" /> {stop.address}
              </span>
              <span className="walk-card__meta">{Math.max(1, Math.round(stop.words / 200))} min czytania</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

const VIEWER_ID = "czytaj";

// „Spacerownik poznański – Śladami Poznańskiego Czerwca 1956”: przewodnik do czytania online,
// PDF do pobrania i trasa – 31 przystanków, każdy otwiera przewodnik na swojej stronie.
export default function Spacerownik() {
  const [page, setPage] = useState(1);

  const openAt = (n) => {
    setPage(n);
    document.getElementById(VIEWER_ID)?.scrollIntoView({ block: "start" });
  };

  return (
    <div className="czerwiec">
      <CzerwiecNav />
      <PageTitle title={spacerownik.title} subtitle={spacerownik.subtitle} color="var(--color-june)" />

      <section className="container czerwiec-hero">
        <div className="czerwiec-hero__text">
          {spacerownik.intro.map((paragraph, i) => (
            <p key={paragraph.slice(0, 40)} className={i === 0 ? "prose__lead" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="book-card-large" aria-label="Publikacja">
          <button type="button" className="book-card-large__cover book-card-large__cover--page" onClick={() => openAt(1)}>
            <img src={spacerownik.spread(1)} alt={`Spis przystanków: ${spacerownik.title}`} width={spacerownik.width} height={spacerownik.height} />
          </button>
          <p className="book-card-large__series">{spacerownik.subtitle}</p>
          <h2 className="book-card-large__title">{spacerownik.title}</h2>
          <p className="muted">{spacerownik.author}</p>
          <div className="button-row">
            <a href={`#${VIEWER_ID}`} className="button button--june">
              <FaBookOpen aria-hidden="true" /> Czytaj online
            </a>
            <a href={spacerownik.pdf} download={spacerownik.pdfFileName} className="button">
              <FaDownload aria-hidden="true" /> Pobierz PDF
            </a>
          </div>
          <p className="book-card-large__meta muted">PDF, {spacerownik.pdfSize}, {spacerownik.pages} stron</p>
        </aside>
      </section>

      <section id="podcast" className="container section">
        <div className="podcast-box">
          <div>
            <p className="feature-card__kicker">Posłuchaj</p>
            <h2 className="podcast-box__title">{spacerownikPodcast.title}</h2>
            <p>{spacerownikPodcast.text}</p>
          </div>
          <SpotifyPlayer />
        </div>
      </section>

      <section id="przystanki" className="container section">
        <h2 className="section__title">Spacer w 19 przystankach – do czytania</h2>
        <p className="section__intro">Opowieści dr. Pawła Cieliczki o kolejnych miejscach na szlaku Poznańskiego Czerwca – od Rynku Wildeckiego do Poznańskich Krzyży.</p>
        <StopCards />
      </section>

      <section id="trasa" className="container section">
        <h2 className="section__title">Przewodnik w PDF – trasa 31 przystanków</h2>
        <p className="section__intro">Od bramy W-3 dawnej Fabryki Lokomotyw i Wagonów na Wildzie do Poznańskich Krzyży na placu Mickiewicza.</p>
        <ol className="stop-list">
          {spacerownikStops.map(([number, title, place, startPage]) => (
            <li key={number} className="stop">
              <span className="stop__number" aria-hidden="true">
                {number === 0 ? "P" : number}
              </span>
              <div className="stop__body">
                <h3 className="stop__title">
                  {number === 0 ? "Prolog: " : ""}
                  {title}
                </h3>
                <p className="stop__place">
                  <FaLocationDot aria-hidden="true" /> {place}
                </p>
                <button type="button" className="place__link" onClick={() => openAt(startPage)}>
                  Czytaj w przewodniku (s. {startPage}) →
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container section">
        <h2 className="section__title">Czytaj online</h2>
        <BookViewer id={VIEWER_ID} book={spacerownik} page={page} onPageChange={setPage} />
      </section>
    </div>
  );
}
