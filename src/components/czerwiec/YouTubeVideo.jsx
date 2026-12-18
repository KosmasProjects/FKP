import { useState } from "react";
import { FaPlay, FaYoutube } from "react-icons/fa6";

// Miniatura nagrania z YouTube – link otwierający film w nowej karcie.
export function YouTubeCard({ video, label }) {
  return (
    <a className="yt-card" href={video.url} target="_blank" rel="noopener">
      <span className="yt-card__thumb">
        <img
          src={video.thumbLarge}
          srcSet={`${video.thumb} 320w, ${video.thumbLarge} 1280w`}
          sizes="(max-width: 600px) 100vw, 340px"
          alt=""
          width="320"
          height="180"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <span className="yt-card__play" aria-hidden="true"><FaPlay /></span>
        {video.duration && <span className="yt-card__time">{video.duration}</span>}
      </span>
      <span className="yt-card__body">
        <strong>{label ?? video.person}</strong>
        <span>„{video.title}”</span>
        <small><FaYoutube aria-hidden="true" /> Obejrzyj na YouTube<span className="visually-hidden"> (otwiera się w nowej karcie)</span></small>
      </span>
    </a>
  );
}

// Film osadzony na stronie – odtwarzacz YouTube ładuje się dopiero po kliknięciu.
export function YouTubeEmbed({ video }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <div className="yt-embed">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={`${video.person} – ${video.title}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="yt-embed yt-embed--poster" onClick={() => setOn(true)}>
      <img src={video.thumbLarge} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
      <span className="yt-card__play" aria-hidden="true"><FaPlay /></span>
      <span className="visually-hidden">Odtwórz film: {video.person} – {video.title}</span>
    </button>
  );
}
