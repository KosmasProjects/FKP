import { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { Link } from "../../router";
import CzerwiecNav from "../../components/czerwiec/CzerwiecNav";
import Gallery from "../../components/czerwiec/Gallery";
import { fotorelacjaAsset, fotorelacjaPhoto, photos, event } from "../../data/content/lazaret";

const STEP = 48;

// Pełna fotorelacja z pikniku: ok. 500 zdjęć czarno-białych, ładowanych partiami po 48.
// Miniatury mają ~15 kB, zdjęcie w powiększeniu ~120 kB – strona nie ładuje całego albumu naraz.
export default function Fotorelacja() {
  const [list, setList] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(fotorelacjaAsset("index.json"))
      .then((response) => response.json())
      .then((data) => setList(data.map(fotorelacjaPhoto)))
      .catch(() => setError(true));
  }, []);

  return (
    <div className="czerwiec">
      <CzerwiecNav />

      <section className="container subpage-head">
        <p className="subpage-head__kicker">Powstańczy Lazaret ’56 · {event.date}</p>
        <h1 className="subpage-head__title">Fotorelacja z pikniku</h1>
        <p className="subpage-head__subtitle">
          {list ? `${list.length} zdjęć` : "Zdjęcia"} z pikniku historycznego na dziedzińcu Szpitala im. Franciszka Raszei – kliknij zdjęcie, żeby je
          powiększyć.
        </p>
      </section>

      <section className="container section">
        <p>
          <Link to="/czerwiec56#fotorelacja" className="hero-detail__back">
            <FaArrowLeft aria-hidden="true" /> Powstańczy Lazaret ’56
          </Link>
        </p>
        {error && <p className="hero-detail__soon">Nie udało się wczytać zdjęć.</p>}
        {!list && !error && <p className="muted center">Wczytywanie…</p>}
        {list && <Gallery photos={list} label="Fotorelacja z pikniku Powstańczy Lazaret ’56" limit={STEP} step={STEP} grid />}

        <h2 className="lazaret-subtitle">Zdjęcia uczestników</h2>
        <Gallery photos={photos.piknik} label="Zdjęcia uczestników pikniku Powstańczy Lazaret ’56" />
      </section>
    </div>
  );
}
