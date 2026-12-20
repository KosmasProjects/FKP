import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Zapasowa strona 404 dla hostingów bez .htaccess (np. GitHub Pages).
const spaFallback = () => ({
  name: "spa-fallback-404",
  apply: "build",
  closeBundle() {
    const dist = resolve(import.meta.dirname, "dist");
    copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"));
  },
});

// Adres docelowej strony – do mapy strony (sitemap.xml) i linków kanonicznych.
const SITE_URL = (process.env.SITE_URL || "https://fundacjakochaniapoznania.pl").replace(/\/$/, "");

// robots.txt i sitemap.xml generowane przy budowaniu z listy podstron i treści w repozytorium.
// Wersja testowa (noindex) dostaje robots.txt bez mapy strony.
const seoFiles = (noindex) => ({
  name: "seo-files",
  apply: "build",
  closeBundle() {
    const root = import.meta.dirname;
    const dist = resolve(root, "dist");
    const read = (file) => readFileSync(resolve(root, file), "utf8");
    const all = (text, re) => [...text.matchAll(re)].map((m) => m[1]);

    if (noindex) {
      writeFileSync(resolve(dist, "robots.txt"), "User-agent: *\nAllow: /\n");
      return;
    }

    const pomniki = JSON.parse(read("public/archiwum/pomniki/index.json"));
    const ws44 = JSON.parse(read("public/archiwum/ws44.json"));
    const paths = [
      "/",
      "/fundacja",
      "/blog",
      "/przyjaciele",
      "/wesprzyj",
      "/kontakt",
      "/czerwiec56",
      "/czerwiec56/czerwcowe-ulice",
      "/czerwiec56/wystawa",
      "/czerwiec56/przedstawienie",
      "/czerwiec56/groby",
      "/czerwiec56/spacerownik",
      "/czerwiec56/fotorelacja",
      "/quiz-zamoyska",
      "/czerwiec56/spacerownik/prolog",
      ...Array.from({ length: 31 }, (_, i) => `/czerwiec56/spacerownik/przystanek-${String(i + 1).padStart(2, "0")}`),
      "/czerwiec56/prasa",
      ...all(read("src/data/projects.js"), /slug: "([a-z0-9-]+)"/g).map((slug) => `/${slug}`),
      ...all(read("src/data/content/lazaret.js"), /"slug": "([a-z0-9-]+)"/g).map((slug) => `/czerwiec56/bohaterowie/${slug}`),
      ...all(read("src/data/content/prasa.js"), /"id": "([a-z0-9-]+)"/g).map((id) => `/czerwiec56/prasa/${id}`),
      ...Object.keys(pomniki.items).map((slug) => `/pomnikipoznania/${slug}`),
      ...[...ws44.heroes, ...ws44.articles].map((item) => `/ws44/${item.slug}`),
    ];
    const urls = [...new Set(paths)].map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n");
    writeFileSync(
      resolve(dist, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
    writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /quiz-zamoyska/statystyki\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
  },
});

const robotsMeta = (noindex) => ({
  name: "robots-noindex",
  transformIndexHtml: () =>
    noindex
      ? [{ tag: "meta", attrs: { name: "robots", content: "noindex, nofollow" }, injectTo: "head" }]
      : [],
});

export default defineConfig(({ mode }) => ({
  // Ścieżka, pod którą działa strona. Na subdomenie / własnej domenie: "/".
  // (Dla GitHub Pages pod /FKP/ ustaw zmienną BASE_PATH=/FKP/ przy budowaniu.)
  base: process.env.BASE_PATH || "/",
  plugins: [
    react(),
    spaFallback(),
    // Wersja testowa (npm run build:new → new.fundacjakochaniapoznania.pl)
    // dostaje znacznik noindex, żeby nie trafiła do Google.
    robotsMeta(mode === "staging" || process.env.NOINDEX === "1"),
    seoFiles(mode === "staging" || process.env.NOINDEX === "1"),
  ],
  define: {
    // Adres strony dla linków kanonicznych (ustawianych w App.jsx przy każdej podstronie).
    __SITE_URL__: JSON.stringify(SITE_URL),
  },
}));
