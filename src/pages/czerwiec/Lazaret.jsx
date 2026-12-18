import { useState } from "react";
import { FaArrowRight, FaCalendarDays, FaClock, FaDownload, FaFilm, FaLocationDot, FaUpRightFromSquare, FaYoutube, FaCamera } from "react-icons/fa6";
import { Link } from "../../router";
import CzerwiecNav from "../../components/czerwiec/CzerwiecNav";
import HeroCard from "../../components/czerwiec/HeroCard";
import Gallery from "../../components/czerwiec/Gallery";
import DriveVideo from "../../components/czerwiec/DriveVideo";
import BookViewer from "../../components/BookViewer";
import PosterFlip from "../../components/czerwiec/PosterFlip";
import { YouTubeCard } from "../../components/czerwiec/YouTubeVideo";
import StopCards from "../../components/czerwiec/StopCards";
import {
  asset,
  event,
  intro,
  heroes,
  heroGroups,
  exhibition,
  play,
  photos,
  videos,
  recordings,
  interviewVideos,
  interviewPlaylist,
  STOP_COUNT,
  fotorelacjaHighlights,
  FOTORELACJA_COUNT,
  stations,
  walks,
  mediaGroups,
  invitations,
  bimba,
  goniec,
  goniecBook,
  logos,
  posters,
  posterBack,
  shownHeroes,
} from "../../data/content/lazaret";
import { pressByUrl } from "../../data/content/prasa";

const GLOS_WYSTAWA = "https://gloswielkopolski.pl/kule-wpadaly-do-sal-operacyjnych-w-szpitalu-raszei-poznanski-czerwiec-56-opowiadaja-ci-ktorzy-ratowali-zycie/ar/c1p2-29443957";
const RADIO_BIMBA = "https://www.radiopoznan.fm/patronaty/bimba-w-historie-w-poznanskich-tramwajach";

// Dodatkowe odnośniki pod pozycją: kopia tekstu u nas i kopia w Internet Archive.
// Jedna publikacja w „Mediach o nas” – kafelek jak przy rozmowach: logo, tytuł, autor i data, linki.
function ArticleCard({ outlet, item }) {
  const copy = item.url && pressByUrl[item.url];
  const meta = [item.kind, item.date].filter(Boolean).join(" · ") || item.note;
  return (
    <li className="article-card">
      <p className="audio-list__head">
        {logos[outlet] ? (
          <img className="audio-list__logo" src={logos[outlet]} alt={outlet} loading="lazy" />
        ) : (
          <span className="article-card__outlet">{outlet}</span>
        )}
        <span>{item.title}</span>
      </p>
      {meta && <p className="article-card__meta muted">{meta}</p>}
      <p className="article-card__links">
        {item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            Czytaj na stronie <FaUpRightFromSquare aria-hidden="true" />
          </a>
        )}
        {item.to && (
          <Link to={item.to}>
            Zobacz <FaArrowRight aria-hidden="true" />
          </Link>
        )}
        {item.local && <Link to={item.local}>{item.localLabel || "Czytaj u nas"}</Link>}
        {copy && <Link to={`/czerwiec56/prasa/${copy.id}`}>Kopia (PDF)</Link>}
        {!item.url && !item.to && !item.local && <span className="muted">wkrótce</span>}
      </p>
    </li>
  );
}

function GoniecViewer() {
  const [page, setPage] = useState(1);
  return <BookViewer book={goniecBook} page={page} onPageChange={setPage} />;
}

function ItemLink({ item }) {
  if (item.to) {
    return (
      <Link to={item.to} className="link-list__link">
        <span>{item.title}</span>
        {item.note && <small>{item.note}</small>}
        <FaArrowRight aria-hidden="true" />
      </Link>
    );
  }
  if (item.url) {
    return (
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="link-list__link">
        <span>{item.title}</span>
        {(item.kind || item.date) && <small>{[item.kind, item.date].filter(Boolean).join(" · ")}</small>}
        <FaUpRightFromSquare aria-hidden="true" />
      </a>
    );
  }
  return (
    <span className="link-list__link link-list__link--soon">
      <span>{item.title}</span>
      <small>wkrótce</small>
    </span>
  );
}

export default function Lazaret() {
  return (
    <div className="czerwiec lazaret">
      <CzerwiecNav />

      <section className="lazaret-hero">
        <div className="container lazaret-hero__inner">
          <div className="lazaret-hero__text">
            <p className="lazaret-hero__kicker">Poznański Czerwiec 1956 · 70. rocznica</p>
            <h1 className="lazaret-hero__title">{event.title}</h1>
            <p className="lazaret-hero__subtitle">{event.subtitle}</p>
            <ul className="lazaret-hero__facts">
              <li>
                <FaCalendarDays aria-hidden="true" /> {event.date}
              </li>
              <li>
                <FaClock aria-hidden="true" /> {event.time}
              </li>
              <li>
                <FaLocationDot aria-hidden="true" /> {event.place}, {event.entrance}
              </li>
            </ul>
            {intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="lazaret-hero__intro">
                {paragraph}
              </p>
            ))}
            <div className="button-row">
              <a href="#bohaterowie" className="button button--june">
                Poznaj bohaterów
              </a>
              <Link to="/czerwiec56/wystawa" className="button">
                Zobacz wystawę
              </Link>
            </div>
          </div>
          <PosterFlip
            className="lazaret-hero__poster"
            front={{ src: event.poster, alt: `Plakat: ${event.title} – ${event.subtitle}, ${event.date}` }}
            back={posterBack}
          />
        </div>
      </section>

      <section id="bohaterowie" className="container section">
        <h2 className="section__title">Bohaterowie Poznańskiego Czerwca ’56</h2>
        <p className="section__intro">
          Broszury z cyklu „Najważniejszy dyżur w życiu” i scenariusze rozmów reporterskich z ludźmi, którzy 28 czerwca 1956 roku
          ratowali rannych, walczyli i upominali się o prawdę. Kliknij bohatera, żeby przeczytać jego historię.
        </p>
        {heroGroups.map((group) => (
          <div key={group} className="hero-group">
            <h3 className="hero-group__title">{group}</h3>
            <ul className="hero-grid">
              {heroes
                .filter((hero) => hero.group === group)
                .map((hero) => (
                  <HeroCard key={hero.slug} hero={hero} />
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="wystawa" className="section lazaret-wide">
        <div className="container">
          <div className="wide-block">
            <Link to="/czerwiec56/wystawa" className="wide-block__media" aria-label="Zobacz wystawę – wszystkie plansze">
              <img src={asset("wystawa/01-min.webp")} alt={`Plansza tytułowa wystawy „${exhibition.title}”`} loading="lazy" decoding="async" />
            </Link>
            <div className="wide-block__text">
              <p className="feature-card__kicker">Wystawa plenerowa</p>
              <h2 className="wide-block__title">„{exhibition.title}”</h2>
              <p className="wide-block__subtitle">{exhibition.subtitle}</p>
              <p>{exhibition.description[1]}</p>
              <div className="button-row">
                <Link to="/czerwiec56/wystawa" className="button button--june">
                  Zobacz wystawę
                </Link>
                <a href={GLOS_WYSTAWA} target="_blank" rel="noopener noreferrer" className="button">
                  Rozmowa o wystawie w „Głosie Wielkopolskim” <FaUpRightFromSquare aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <h3 className="lazaret-subtitle">Fotorelacja z otwarcia wystawy</h3>
          <Gallery photos={photos.otwarcie} label="Fotorelacja z otwarcia wystawy" />
          <div className="video-row video-row--wide">
            <DriveVideo video={videos.czolgRusza} />
            <DriveVideo video={videos.czolgLaweta} />
          </div>
          <h3 className="lazaret-subtitle">Plansze na ogrodzeniu Szpitala Raszei</h3>
          <Gallery photos={[...photos.plansze, ...photos.wystawa]} label="Plansze wystawy na ogrodzeniu Szpitala Raszei" limit={12} />
        </div>
      </section>

      <section id="spacery" className="container section">
        <h2 className="section__title">Czerwcowe spacery</h2>
        <ul className="link-list link-list--narrow">
          {walks.map((item) => (
            <li key={item.title}>
              <ItemLink item={item} />
            </li>
          ))}
        </ul>
        <h3 id="przystanki" className="lazaret-subtitle walk-section-title">Spacer w {STOP_COUNT} przystankach</h3>
        <p className="section__intro">
          Od bramy W-3 dawnej Fabryki Lokomotyw i Wagonów na Wildzie do Poznańskich Krzyży na placu Mickiewicza – kliknij przystanek, żeby
          przeczytać jego historię ze „Spacerownika poznańskiego” dr. Pawła Cieliczki.
        </p>
        <StopCards />
      </section>

      <section id="pamiec" className="section lazaret-wide">
        <div className="container">
          <h2 className="section__title">Pamięć o ofiarach</h2>
          <p className="section__intro">
            W ramach akcji „Zapal znicz dla Czerwca ’56” odwiedziliśmy groby ofiar i uczestników Poznańskiego Czerwca – posprzątaliśmy je,
            zapaliliśmy znicze i spisaliśmy, gdzie spoczywają.
          </p>
          <p className="center">
            <Link to="/czerwiec56/groby" className="button button--june">
              Spis odwiedzonych grobów
            </Link>
          </p>
          <h3 className="lazaret-subtitle">Sprzątanie grobów</h3>
          <Gallery photos={photos.grobySprzatanie} label="Sprzątanie grobów ofiar Poznańskiego Czerwca" limit={8} />
          <h3 className="lazaret-subtitle">Znicze na grobach bohaterów Czerwca ’56</h3>
          <Gallery photos={photos.grobyZnicze} label="Odwiedziny grobów ofiar Poznańskiego Czerwca" limit={8} />
        </div>
      </section>

      <section id="zaproszenia" className="container section">
        <h2 className="section__title">Zaproszenia na piknik</h2>
        <p className="section__intro">Plakaty i krótkie filmy, którymi zapraszaliśmy na „Powstańczy Lazaret ’56”. Na odwrocie każdego plakatu – organizatorzy i partnerzy.</p>
        <div className="poster-grid">
          {posters.map((poster) => (
            <PosterFlip key={poster.src} front={poster} back={posterBack} />
          ))}
        </div>
        <h3 className="lazaret-subtitle">Odliczanie do pikniku</h3>
        <p className="muted">Od „2 tygodni” do „To już dziś!” – plakaty, którymi codziennie przypominaliśmy o spotkaniu z historią.</p>
        <ol className="countdown-grid" aria-label="Plakaty odliczania do pikniku Powstańczy Lazaret ’56">
          {photos.odliczanie.map((photo) => (
            <li key={photo.src}>
              <a href={photo.src} target="_blank" rel="noopener">
                <img src={photo.thumb} alt="Plakat odliczania do pikniku" width={photo.width} height={photo.height} loading="lazy" decoding="async" />
              </a>
            </li>
          ))}
        </ol>
        <div className="video-row video-row--tight">
          {invitations.map((video) => (
            <DriveVideo key={video.title} video={video} />
          ))}
        </div>
      </section>

      <section id="bimba" className="section lazaret-band">
        <div className="container">
          <h2 className="section__title">„{bimba.title}”</h2>
          <div className="section__intro">
            {bimba.text.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
            <p>
              <a href={RADIO_BIMBA} target="_blank" rel="noopener noreferrer">
                Radio Poznań o akcji <FaUpRightFromSquare aria-hidden="true" />
              </a>{" "}
              · <Link to={bimba.more}>Więcej o programie „Bimbą w historię”</Link>
            </p>
          </div>
          <Gallery photos={photos.bimba} label="Akcja „Bimbą w historię” w poznańskich tramwajach" />
          <div className="video-row">
            <DriveVideo video={videos.bimba} />
          </div>
          {goniec && (
            <div id="goniec" className="goniec">
              <h3 className="lazaret-subtitle">„Goniec Poznański” – wydanie okolicznościowe</h3>
              <p className="muted">
                Gazeta przygotowana na piknik 24 października 2026 roku: bohaterowie szpitalnego dyżuru, kalendarium od Czerwca do Października,
                piknik, wystawa i partnerzy projektu. Cztery strony A3 – do czytania online i do wydruku.
              </p>
              <GoniecViewer />
              <p className="button-row">
                <a href={goniecBook.pdf} download={goniecBook.pdfFileName} className="button button--june">
                  <FaDownload aria-hidden="true" /> PDF w kolorze
                </a>
                <a href={goniecBook.pdfBw} download={goniecBook.pdfBwFileName} className="button">
                  <FaDownload aria-hidden="true" /> PDF czarno-biały
                </a>
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="rekonstrukcje" className="container section">
        <h2 className="section__title">Piknik: stanowiska rekonstrukcyjne</h2>
        <ul className="station-grid">
          {stations.map((station) => (
            <li key={station.title} className="station">
              <img src={photos.piknik[station.photo - 1].thumb} alt="" loading="lazy" decoding="async" />
              <div className="station__body">
                <h3>{station.title}</h3>
                <p>{station.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="fotorelacja" className="container section">
        <h2 className="section__title">Fotorelacja z pikniku</h2>
        <Gallery photos={fotorelacjaHighlights} label="Fotorelacja z pikniku Powstańczy Lazaret ’56" grid />
        <p className="center">
          <Link to="/czerwiec56/fotorelacja" className="button button--june">
            <FaCamera aria-hidden="true" /> Zobacz całą fotorelację ({FOTORELACJA_COUNT} zdjęć)
          </Link>
        </p>
        <div className="video-row">
          <DriveVideo video={videos.relacja} />
        </div>
        <h3 id="nagrania" className="lazaret-subtitle">Relacje Radia Poznań z pikniku</h3>
        <ul className="audio-list">
          {recordings
            .filter((rec) => rec.src.includes("piknik-raszei"))
            .map((rec) => (
              <li key={rec.src}>
                <p className="audio-list__head">
                  {logos[rec.outlet] && <img className="audio-list__logo" src={logos[rec.outlet]} alt={rec.outlet} loading="lazy" />}
                  <span>
                    {rec.title} <span className="muted">({rec.duration})</span>
                  </span>
                </p>
                <audio controls preload="none" src={rec.src} />
              </li>
            ))}
        </ul>
      </section>

      <section id="spektakl" className="section lazaret-wide">
        <div className="container">
          <div className="wide-block wide-block--film">
            <div className="wide-block__media wide-block__media--video">
              <DriveVideo video={videos.spektakl} />
            </div>
            <div className="wide-block__text">
              <p className="film-badge">
                <FaFilm aria-hidden="true" /> Film
              </p>
              <h2 className="wide-block__title">„{play.title}”</h2>
              <p className="wide-block__subtitle">Przedstawienie plenerowe · {play.author}</p>
              {play.description.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
              <div className="button-row">
                <Link to="/czerwiec56/przedstawienie" className="button button--june">
                  Treść sztuki i więcej zdjęć
                </Link>
              </div>
            </div>
          </div>
          <h3 className="lazaret-subtitle">Fotorelacja ze spektaklu</h3>
          <Gallery photos={photos.spektakl} label="Fotorelacja ze spektaklu" />
          <h3 className="lazaret-subtitle">Przygotowania i próby</h3>
          <Gallery photos={photos.proby} label="Przygotowania i próby do spektaklu" />

          <div id="wywiady" className="interviews">
            <h3 className="lazaret-subtitle">Wywiady nieautoryzowane</h3>
            <p className="muted">
              Rozmowy reporterskie z aktorami, którzy wcielili się w bohaterów projektu. Obejrzyj nagrania na YouTube, a poniżej przeczytaj scenariusze rozmów.
            </p>
            <div className="yt-grid">
              {interviewVideos.map((video) => (
                <YouTubeCard key={video.id} video={video} />
              ))}
            </div>
            <p className="center">
              <a href={interviewPlaylist} className="button" target="_blank" rel="noopener">
                <FaYoutube aria-hidden="true" /> Cała playlista „Rozmowy nieautoryzowane ’56” na YouTube
              </a>
            </p>
            <h4 className="interviews__subtitle">Scenariusze rozmów</h4>
            <ul className="link-list link-list--compact">
              {shownHeroes
                .concat(heroes.filter((hero) => !hero.group))
                .filter((hero) => hero.interview)
                .map((hero) => (
                  <li key={hero.slug}>
                    <Link to={`/czerwiec56/bohaterowie/${hero.slug}`} className="link-list__link">
                      <span>{hero.name}</span>
                      <small>{hero.interview.title}</small>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="media" className="container section">
        <h2 className="section__title">Media o nas</h2>
        <p className="center">
          <Link to="/czerwiec56/prasa" className="button">
            Dokumentacja publikacji – wszystkie kopie w PDF
          </Link>
        </p>

        <h3 id="rozmowy" className="lazaret-subtitle">Rozmowy</h3>
        <ul className="audio-list">
          {recordings
            .filter((rec) => !rec.src.includes("piknik-raszei"))
            .map((rec) => (
              <li key={rec.src}>
                <p className="audio-list__head">
                  {logos[rec.outlet] && <img className="audio-list__logo" src={logos[rec.outlet]} alt={rec.outlet} loading="lazy" />}
                  <span>
                    {rec.title} <span className="muted">({rec.duration})</span>
                  </span>
                </p>
                <audio controls preload="none" src={rec.src} />
              </li>
            ))}
        </ul>

        <h3 className="lazaret-subtitle">Artykuły</h3>
        <ul className="audio-list article-list">
          {mediaGroups.flatMap((group) =>
            group.items.map((item) => <ArticleCard key={group.outlet + item.title + (item.url || item.to || "")} outlet={group.outlet} item={item} />),
          )}
        </ul>

        <p className="lazaret-funding muted">{event.funding}</p>
      </section>
    </div>
  );
}
