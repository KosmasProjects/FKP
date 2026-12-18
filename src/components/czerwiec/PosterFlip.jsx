import { useState } from "react";
import { FaRotate, FaUpRightFromSquare } from "react-icons/fa6";

// Plakat dwustronny: z przodu plakat, na odwrocie organizatorzy i partnerzy.
// Kliknięcie przycisku odwraca plakat; obie strony można też otworzyć w pełnym rozmiarze.
export default function PosterFlip({ front, back, className = "" }) {
  const [flipped, setFlipped] = useState(false);
  const current = flipped ? back : front;
  return (
    <figure className={`poster-flip ${flipped ? "is-flipped" : ""} ${className}`}>
      <div className="poster-flip__card">
        <img className="poster-flip__side poster-flip__front" src={front.thumb || front.src} alt={front.alt} loading="lazy" decoding="async" aria-hidden={flipped} />
        <img className="poster-flip__side poster-flip__back" src={back.src} alt={back.alt} loading="lazy" decoding="async" aria-hidden={!flipped} />
      </div>
      <figcaption className="poster-flip__actions">
        <button type="button" onClick={() => setFlipped((v) => !v)} aria-pressed={flipped}>
          <FaRotate aria-hidden="true" /> {flipped ? "Pokaż plakat" : "Odwróć – partnerzy"}
        </button>
        <a href={current.src} target="_blank" rel="noopener" title="Otwórz w pełnym rozmiarze">
          <FaUpRightFromSquare aria-hidden="true" />
          <span className="visually-hidden">Otwórz w pełnym rozmiarze</span>
        </a>
      </figcaption>
    </figure>
  );
}
