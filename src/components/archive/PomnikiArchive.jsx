import { useMemo, useState } from "react";
import { FaArrowRight, FaLandmark, FaMagnifyingGlass } from "react-icons/fa6";
import { Link } from "../../router";
import { archiveImage, fold, readingTime, useArchive, useScrollToHash } from "../../data/archive";

const PAGE = 24;

export function PomnikCard({ slug, item, category }) {
  const image = archiveImage(item.image);
  return (
    <li className="arch-card">
      <Link to={`/pomnikipoznania/${slug}`} className="arch-card__link">
        <div className="arch-card__image">
          {image ? (
            <img src={image} alt="" loading="lazy" decoding="async" />
          ) : (
            <span className="arch-card__placeholder" aria-hidden="true">
              <FaLandmark />
              {category && <small>{category}</small>}
            </span>
          )}
        </div>
        <div className="arch-card__body">
          <h3 className="arch-card__title">{item.title}</h3>
          {item.excerpt && <p className="arch-card__excerpt">{item.excerpt}</p>}
          <p className="arch-card__meta">
            {item.words > 50 ? `${readingTime(item.words)} min czytania` : "krótka notka"}
          </p>
        </div>
      </Link>
    </li>
  );
}

export default function PomnikiArchive() {
  const { data, error } = useArchive("pomniki/index.json");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const catTitle = useMemo(() => {
    const map = {};
    data?.categories.forEach((c) => c.items.forEach((slug) => (map[slug] ??= c.title)));
    return map;
  }, [data]);

  const list = useMemo(() => {
    if (!data) return [];
    const slugs =
      category === "all"
        ? Object.keys(data.items).sort((a, b) => data.items[b].words - data.items[a].words)
        : data.categories.find((c) => c.id === category).items;
    const q = fold(query.trim());
    return slugs.filter((slug) => !q || fold(data.items[slug].title).includes(q));
  }, [data, category, query]);

  useScrollToHash(Boolean(data), ["pomniki"]);
  if (error) return null;
  if (!data) return <div className="page-loading" aria-busy="true" />;

  const categories = data.categories.filter((c) => c.items.length);

  return (
    <section id="pomniki" className="container section arch-section" aria-labelledby="pomniki-title">
      <h2 id="pomniki-title" className="section__title">
        Opowieści o poznańskich pomnikach
      </h2>
      <div className="arch-intro">
        {data.intro.map((paragraph, i) => (
          <p key={i} className={i === 0 ? "arch-intro__lead" : undefined}>
            {paragraph}
          </p>
        ))}
        <p className="muted">
          {Object.keys(data.items).length} pomników, tablic, fontann i rzeźb – teksty przeniesione ze strony
          pomnikipoznania.pl.
        </p>
      </div>

      <div className="arch-filters">
        <label className="arch-search">
          <FaMagnifyingGlass aria-hidden="true" />
          <span className="visually-hidden">Szukaj pomnika</span>
          <input
            type="search"
            placeholder="Szukaj, np. Neptun, Bamberka, tablica…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE);
            }}
          />
        </label>
        <div className="arch-chips" role="group" aria-label="Kategorie">
          {[{ id: "all", title: "Wszystkie" }, ...categories].map((c) => (
            <button
              key={c.id}
              type="button"
              className={`arch-chip ${category === c.id ? "is-active" : ""}`}
              aria-pressed={category === c.id}
              onClick={() => {
                setCategory(c.id);
                setLimit(PAGE);
              }}
            >
              {c.title}
              {c.items && <small>{c.items.length}</small>}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="center muted">Nic nie znaleźliśmy – spróbuj innego słowa.</p>
      ) : (
        <ul className="arch-grid">
          {list.slice(0, limit).map((slug) => (
            <PomnikCard key={slug} slug={slug} item={data.items[slug]} category={catTitle[slug]} />
          ))}
        </ul>
      )}
      {list.length > limit && (
        <p className="center">
          <button type="button" className="button" onClick={() => setLimit((l) => l + PAGE * 2)}>
            Pokaż więcej ({list.length - limit}) <FaArrowRight aria-hidden="true" />
          </button>
        </p>
      )}
    </section>
  );
}
