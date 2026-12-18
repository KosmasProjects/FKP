import { useState } from "react";
import { FaBookOpen, FaDownload, FaLocationDot } from "react-icons/fa6";
import PageTitle from "../../components/PageTitle";
import CzerwiecNav from "../../components/czerwiec/CzerwiecNav";
import BookViewer from "../../components/BookViewer";
import { spacerownik, spacerownikStops } from "../../data/content/lazaret";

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

      <section id="trasa" className="container section">
        <h2 className="section__title">Trasa spaceru – 31 przystanków</h2>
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
