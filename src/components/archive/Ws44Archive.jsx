import { FaArrowRight } from "react-icons/fa6";
import { Link } from "../../router";
import { archiveImage, useArchive, useScrollToHash } from "../../data/archive";

const initials = (name) => {
  const words = name
    .split(" ps.")[0]
    .replace(/^(dr|prof\.)\s+/i, "")
    .split(/\s+/)
    .filter((w) => /^[A-ZŁŚŻŹĆ]/.test(w));
  return [words[0], words.length > 1 ? words[words.length - 1] : null].filter(Boolean).map((w) => w[0]).join("");
};

export function Ws44HeroCard({ hero }) {
  const image = archiveImage(hero.image);
  return (
    <li className="hero-card ws-hero-card">
      <Link to={`/ws44/${hero.slug}`} className="hero-card__link">
        <div className="hero-card__image">
          {image ? (
            <img src={image} alt="" loading="lazy" decoding="async" />
          ) : (
            <span className="hero-card__placeholder ws-hero-card__placeholder" aria-hidden="true">
              <span className="hero-card__initials">{initials(hero.name)}</span>
              <span className="hero-card__badge">’44</span>
            </span>
          )}
        </div>
        <div className="hero-card__body">
          <h3 className="hero-card__name">{hero.name}</h3>
          {(hero.lead || hero.years) && <p className="hero-card__role">{hero.lead || hero.years}</p>}
        </div>
      </Link>
    </li>
  );
}

export default function Ws44Archive() {
  const { data, error } = useArchive("ws44.json");
  useScrollToHash(Boolean(data), ["bohaterowie", "dzialania"]);
  if (error) return null;
  if (!data) return <div className="page-loading" aria-busy="true" />;

  return (
    <>
      <section id="bohaterowie" className="container section arch-section" aria-labelledby="ws-heroes">
        <p className="ws-question">{data.question}</p>
        <h2 id="ws-heroes" className="section__title">
          Wielkopolscy bohaterowie Powstania Warszawskiego
        </h2>
        <div className="arch-intro">
          {data.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "arch-intro__lead" : undefined}>
              {p}
            </p>
          ))}
        </div>
        {data.heroGroups.map((group) => (
          <div key={group} className="hero-group">
            <h3 className="hero-group__title">{group}</h3>
            <ul className="hero-grid">
              {data.heroes
                .filter((h) => h.group === group)
                .map((hero) => (
                  <Ws44HeroCard key={hero.slug} hero={hero} />
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="dzialania" className="section ws-band" aria-labelledby="ws-actions">
        <div className="container">
          <h2 id="ws-actions" className="section__title">
            Co zrobiliśmy w projekcie
          </h2>
          <div className="ws-columns">
            {data.articleGroups.map((group) => {
              const items = data.articles.filter((a) => a.group === group);
              if (!items.length) return null;
              return (
                <div key={group} className="ws-column">
                  <h3>{group}</h3>
                  <ul className="link-list">
                    {items.map((a) => (
                      <li key={a.slug}>
                        <Link to={`/ws44/${a.slug}`} className="link-list__link">
                          <span>{a.title}</span>
                          {a.date && <small>{a.date.slice(0, 4)}</small>}
                          <FaArrowRight aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          {data.materials.length > 0 && (
            <div className="ws-materials">
              <h3>Materiały edukacyjne projektu</h3>
              <ul>
                {data.materials.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <p className="muted">Broszury i poradniki w PDF udostępniamy na prośbę – napisz do nas.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
