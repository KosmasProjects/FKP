import { useEffect } from "react";
import { FaArrowLeft, FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { Link } from "../router";
import { archiveImage, readingTime, useArchive, waybackUrl } from "../data/archive";
import { site } from "../data/site";

function Blocks({ blocks }) {
  const out = [];
  let list = null;
  blocks.forEach(([type, text], i) => {
    if (type === "li") {
      if (!list) out.push((list = { key: i, items: [] }));
      list.items.push(text);
      return;
    }
    list = null;
    if (type === "h") out.push(<h3 key={i}>{text}</h3>);
    else if (type === "q") out.push(<blockquote key={i}>{text}</blockquote>);
    else out.push(<p key={i}>{text}</p>);
  });
  return out.map((node) =>
    node.items ? (
      <ul key={node.key}>
        {node.items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    ) : (
      node
    ),
  );
}

function Photos({ photos, title }) {
  const list = photos.map(archiveImage).filter(Boolean);
  if (!list.length) return null;
  return (
    <ul className="arch-photos" aria-label={`Zdjęcia: ${title}`}>
      {list.map((src) => (
        <li key={src}>
          <a href={src} target="_blank" rel="noopener">
            <img src={src} alt="" loading="lazy" decoding="async" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Layout({ project, back, kicker, title, meta, cover, children, pager }) {
  const { palette } = project;
  return (
    <div className="arch-detail" style={{ "--project-color": palette[1], "--project-dark": palette[3] }}>
      <section className="container">
        <Link to={back.to} className="hero-detail__back arch-detail__back">
          <FaArrowLeft aria-hidden="true" /> {back.label}
        </Link>
        <article className="archived-article arch-article">
          <p className="arch-article__kicker">{kicker}</p>
          <h1 className="archived-article__title">{title}</h1>
          {meta && <p className="archived-article__meta">{meta}</p>}
          {cover && <img className="arch-article__cover" src={cover} alt="" />}
          {children}
        </article>
        {pager && (
          <nav className="hero-detail__pager arch-detail__pager" aria-label="Kolejne teksty">
            <Link to={pager.prev.to}>
              <FaArrowLeft aria-hidden="true" /> {pager.prev.label}
            </Link>
            <Link to={pager.next.to}>
              {pager.next.label} <FaArrowRight aria-hidden="true" />
            </Link>
          </nav>
        )}
      </section>
    </div>
  );
}

function useTitle(title) {
  useEffect(() => {
    if (title) document.title = `${title} – ${site.name}`;
  }, [title]);
}

function Missing({ project }) {
  return (
    <section className="container narrow center section">
      <p>Nie znaleźliśmy tego tekstu.</p>
      <p>
        <Link to={project.path} className="button">
          Wróć do projektu „{project.title}”
        </Link>
      </p>
    </section>
  );
}

function Source({ url, site: name }) {
  return (
    <p className="archived-article__source">
      Tekst pochodzi z dawnej strony {name}:{" "}
      <a href={waybackUrl(url)} target="_blank" rel="noopener noreferrer">
        kopia w Internet Archive <FaArrowUpRightFromSquare aria-hidden="true" />
      </a>
    </p>
  );
}

function Pomnik({ project, slug }) {
  const index = useArchive("pomniki/index.json");
  const item = useArchive(`pomniki/${slug}.json`);
  useTitle(item.data?.title);
  if (item.error || index.error) return <Missing project={project} />;
  if (!item.data || !index.data) return <div className="page-loading" aria-busy="true" />;
  const { data } = item;
  const cats = index.data.categories.filter((c) => c.items.includes(slug));
  const ring = cats[0]?.items ?? Object.keys(index.data.items);
  const i = ring.indexOf(slug);
  const link = (s) => ({ to: `/pomnikipoznania/${s}`, label: index.data.items[s].title });
  const words = index.data.items[slug]?.words ?? 0;
  return (
    <Layout
      project={project}
      back={{ to: "/pomnikipoznania#pomniki", label: "Wszystkie pomniki" }}
      kicker={cats.map((c) => c.title).join(" · ") || "Pomniki Poznania"}
      title={data.title}
      meta={words > 50 ? `dr Paweł Cieliczko · ${readingTime(words)} min czytania` : null}
      cover={archiveImage(data.photos[0] || data.tile)}
      pager={ring.length > 1 ? { prev: link(ring[(i - 1 + ring.length) % ring.length]), next: link(ring[(i + 1) % ring.length]) } : null}
    >
      {data.blocks.length ? (
        <Blocks blocks={data.blocks} />
      ) : (
        <p className="hero-detail__soon">Opis tego miejsca przygotowujemy.</p>
      )}
      <Photos photos={data.photos.slice(1)} title={data.title} />
      {data.sources.length > 0 && (
        <>
          <h2 className="arch-article__sources-title">Źródła</h2>
          <ul className="arch-article__sources">
            {data.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </>
      )}
      <Source url={data.url} site="pomnikipoznania.pl" />
    </Layout>
  );
}

function Ws44({ project, slug }) {
  const { data, error } = useArchive("ws44.json");
  const hero = data?.heroes.find((h) => h.slug === slug);
  const article = data?.articles.find((a) => a.slug === slug);
  useTitle(hero?.name || article?.title);
  if (error || (data && !hero && !article)) return <Missing project={project} />;
  if (!data) return <div className="page-loading" aria-busy="true" />;

  if (hero) {
    const i = data.heroes.indexOf(hero);
    const link = (h) => ({ to: `/ws44/${h.slug}`, label: h.name });
    return (
      <Layout
        project={project}
        back={{ to: "/ws44#bohaterowie", label: "Wszyscy bohaterowie" }}
        kicker={`Wspólna sprawa ’44 · ${hero.group}`}
        title={hero.name}
        meta={[hero.years, hero.lead].filter(Boolean).join(" · ") || null}
        cover={archiveImage(hero.image)}
        pager={{
          prev: link(data.heroes[(i - 1 + data.heroes.length) % data.heroes.length]),
          next: link(data.heroes[(i + 1) % data.heroes.length]),
        }}
      >
        <Blocks blocks={hero.blocks} />
        <Source url={`https://wspolnasprawa1944.pl/pf/${hero.slug}/`} site="wspolnasprawa1944.pl" />
      </Layout>
    );
  }

  const group = data.articles.filter((a) => a.group === article.group);
  const i = group.indexOf(article);
  const link = (a) => ({ to: `/ws44/${a.slug}`, label: a.title });
  return (
    <Layout
      project={project}
      back={{ to: "/ws44#dzialania", label: "Wszystkie działania" }}
      kicker={`Wspólna sprawa ’44 · ${article.group}`}
      title={article.title}
      meta={article.date ? article.date.split("-").reverse().join(".") : null}
      cover={archiveImage(article.image)}
      pager={group.length > 1 ? { prev: link(group[(i - 1 + group.length) % group.length]), next: link(group[(i + 1) % group.length]) } : null}
    >
      <Blocks blocks={article.blocks} />
      <Photos photos={article.photos} title={article.title} />
      <Source url={article.url} site="wspolnasprawa1944.pl" />
    </Layout>
  );
}

export default function ArchiveDetail({ project, slug }) {
  if (project.slug === "pomnikipoznania") return <Pomnik project={project} slug={slug} />;
  return <Ws44 project={project} slug={slug} />;
}
