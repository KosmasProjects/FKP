import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { navigate, usePath } from "./navigation";
import { projectBySlug } from "./data/projects";
import { heroBySlug } from "./data/content/lazaret";
import { pressById } from "./data/content/prasa";
import { site } from "./data/site";

// Podstrony ładowane na żądanie – strona główna nie pobiera ich kodu.
const Project = lazy(() => import("./pages/Project"));
const Czerwiec56 = lazy(() => import("./pages/Czerwiec56"));
const Lazaret = lazy(() => import("./pages/czerwiec/Lazaret"));
const Bohater = lazy(() => import("./pages/czerwiec/Bohater"));
const Wystawa = lazy(() => import("./pages/czerwiec/Wystawa"));
const Przedstawienie = lazy(() => import("./pages/czerwiec/Przedstawienie"));
const Groby = lazy(() => import("./pages/czerwiec/Groby"));
const Fotorelacja = lazy(() => import("./pages/czerwiec/Fotorelacja"));
const QuizZamoyska = lazy(() => import("./pages/quiz/QuizZamoyska"));
const QuizProwadzacy = lazy(() => import("./pages/quiz/QuizProwadzacy"));
const QuizStatystyki = lazy(() => import("./pages/quiz/QuizStatystyki"));
const Spacerownik = lazy(() => import("./pages/czerwiec/Spacerownik"));
const SpacerownikStop = lazy(() => import("./pages/czerwiec/SpacerownikStop"));
const Prasa = lazy(() => import("./pages/czerwiec/Prasa"));
const PressCopy = lazy(() => import("./pages/czerwiec/Prasa").then((m) => ({ default: m.PressCopy })));
const Fundacja = lazy(() => import("./pages/Fundacja"));
const Blog = lazy(() => import("./pages/Blog"));
const Przyjaciele = lazy(() => import("./pages/Przyjaciele"));
const Wesprzyj = lazy(() => import("./pages/Wesprzyj"));
const Kontakt = lazy(() => import("./pages/Kontakt"));
const ArchiveDetail = lazy(() => import("./pages/ArchiveDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PAGES = {
  "/": { title: null, Component: Home },
  "/czerwiec56": { title: "Powstańczy Lazaret ’56 – Czerwiec ’56", Component: Lazaret },
  "/czerwiec56/czerwcowe-ulice": { title: "Czerwcowe ulice – Czerwiec ’56", Component: Czerwiec56 },
  "/czerwiec56/wystawa": { title: "Wystawa „Kule wpadały do sali operacyjnej” – Czerwiec ’56", Component: Wystawa },
  "/czerwiec56/przedstawienie": { title: "Przedstawienie „Bóg i dyrektor nad nami czuwał” – Czerwiec ’56", Component: Przedstawienie },
  "/czerwiec56/groby": { title: "Groby bohaterów Poznańskiego Czerwca ’56", Component: Groby },
  "/czerwiec56/fotorelacja": { title: "Fotorelacja z pikniku – Powstańczy Lazaret ’56", Component: Fotorelacja },
  "/czerwiec56/spacerownik": { title: "Spacerownik poznański – Czerwiec ’56", Component: Spacerownik },
  "/czerwiec56/prasa": { title: "Dokumentacja publikacji – Czerwiec ’56", Component: Prasa },
  "/fundacja": { title: "Fundacja", Component: Fundacja },
  "/blog": { title: "Blog", Component: Blog },
  "/przyjaciele": { title: "Przyjaciele i partnerzy", Component: Przyjaciele },
  "/wesprzyj": { title: "Wesprzyj nas", Component: Wesprzyj },
  "/kontakt": { title: "Kontakt", Component: Kontakt },
  "/quiz-zamoyska": { title: "Quiz o Jadwidze Zamoyskiej", Component: QuizZamoyska },
  "/quiz-zamoyska/prowadzacy": { title: "Quiz o Jadwidze Zamoyskiej – dla prowadzących", Component: QuizProwadzacy },
  "/quiz-zamoyska/statystyki": { title: "Quiz o Jadwidze Zamoyskiej – statystyki", Component: QuizStatystyki },
};

const ARCHIVE_DETAILS = new Set(["pomnikipoznania", "ws44"]);

// Stare adresy, które mogły zostać gdzieś udostępnione.
const REDIRECTS = {
  "/aktualnosci": "/blog",
  "/czerwiec": "/czerwiec56",
  "/czerwiec-56": "/czerwiec56",
  "/lazaret": "/czerwiec56",
  "/lazaret56": "/czerwiec56",
  "/lazaret-linkownia": "/czerwiec56",
  "/czerwiec56/bohaterowie": "/czerwiec56#bohaterowie",
  "/mowia-o-nas": "/ulicznikpoznanski#podcasty",
};

function resolve(path) {
  if (PAGES[path]) return PAGES[path];

  // /czerwiec56/bohaterowie/<slug>
  const heroMatch = path.match(/^\/czerwiec56\/bohaterowie\/([a-z-]+)$/);
  if (heroMatch && heroBySlug[heroMatch[1]]) {
    const hero = heroBySlug[heroMatch[1]];
    return { title: `${hero.name} – Bohaterowie Czerwca ’56`, Component: Bohater, props: { hero } };
  }

  // /czerwiec56/spacerownik/prolog i /czerwiec56/spacerownik/przystanek-NN (1–31)
  if (path === "/czerwiec56/spacerownik/prolog") {
    return { title: "Spacerownik poznański – Czerwiec ’56", Component: SpacerownikStop, props: { number: 0 } };
  }
  const stopMatch = path.match(/^\/czerwiec56\/spacerownik\/przystanek-(\d{2})$/);
  if (stopMatch && Number(stopMatch[1]) >= 1 && Number(stopMatch[1]) <= 31) {
    return { title: "Spacerownik poznański – Czerwiec ’56", Component: SpacerownikStop, props: { number: Number(stopMatch[1]) } };
  }

  const pressMatch = path.match(/^\/czerwiec56\/prasa\/([a-z0-9-]+)$/);
  if (pressMatch && pressById[pressMatch[1]]) {
    const item = pressById[pressMatch[1]];
    return { title: `${item.title} – ${item.site}`, Component: PressCopy, props: { item } };
  }

  const [, slug, rest, extra] = path.split("/");
  const project = projectBySlug[slug];
  // Teksty przeniesione ze starych stron: /pomnikipoznania/<pomnik>, /ws44/<bohater-lub-artykul>
  if (project && ARCHIVE_DETAILS.has(slug) && rest && !extra && /^[a-z0-9-]+$/.test(rest)) {
    return { title: project.title, Component: ArchiveDetail, props: { project, slug: rest } };
  }
  if (project) {
    // np. /ulicznikpoznanski/player/3 z poprzedniej wersji strony
    if (rest) return { redirect: `${project.path}${project.hasPodcasts ? "#podcasty" : ""}` };
    return { title: project.title, Component: Project, props: { project } };
  }

  if (REDIRECTS[path]) return { redirect: REDIRECTS[path] };
  return { title: "Nie znaleziono strony", Component: NotFound };
}

export default function App() {
  const path = usePath();
  const route = resolve(path);

  useEffect(() => {
    if (route.redirect) navigate(route.redirect, { replace: true });
  }, [route.redirect]);

  useEffect(() => {
    document.title = route.title ? `${route.title} – ${site.name}` : site.name;
  }, [route.title]);

  // Link kanoniczny i og:url – adres podstrony na docelowej domenie (bez kotwicy i parametrów).
  useEffect(() => {
    if (route.redirect) return;
    const url = `${__SITE_URL__}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
    const set = (selector, create, attr) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, url);
    };
    set('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }), "href");
    set('meta[property="og:url"]', () => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "og:url");
      return meta;
    }, "content");
  }, [path, route.redirect]);

  // Po zmianie podstrony przewiń na górę (albo do kotwicy z adresu).
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) window.scrollTo(0, 0);
  }, [path]);

  if (route.redirect) return null;
  const { Component, props } = route;

  return (
    <Layout>
      <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
        {/* key={path} – każda podstrona startuje ze świeżym stanem (np. wybrany kafelek). */}
        <Component key={path} {...props} />
        <ScrollToHash path={path} />
      </Suspense>
    </Layout>
  );
}

// Renderowany wewnątrz Suspense, więc uruchamia się dopiero gdy treść jest gotowa.
function ScrollToHash({ path }) {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [path]);
  return null;
}
