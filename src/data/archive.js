// Treści przeniesione ze starych stron fundacji (pomnikipoznania.pl, ulicznikpoznanski.pl,
// wspolnasprawa1944.pl) – odczytane z kopii w Internet Archive. Dane leżą w public/archiwum/*.json
// i są pobierane dopiero po wejściu na podstronę projektu.
import { useEffect, useState } from "react";

const base = `${import.meta.env.BASE_URL}archiwum/`;

// Zdjęcia ze starych stron nie zachowały się w Internet Archive. Gdy pliki z dawnych katalogów
// wp-content/uploads trafią do public/archiwum/img/ (z zachowaniem podkatalogów, np. 2022/04/plik.jpg),
// wystarczy przestawić tę flagę na true – odnośniki w danych wskazują już właściwe nazwy plików.
const IMAGES_AVAILABLE = false;

export const archiveImage = (url) => {
  if (!IMAGES_AVAILABLE || !url) return null;
  const [, file] = url.split("/wp-content/uploads/");
  return file ? `${base}img/${file}` : null;
};

/** Kopia strony w Internet Archive – dla odnośnika „oryginał”. */
export const waybackUrl = (url) => `https://web.archive.org/web/2024/${url}`;

const cache = new Map();

function load(path) {
  if (!cache.has(path)) {
    cache.set(
      path,
      fetch(`${base}${path}`).then((response) => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      }),
    );
  }
  return cache.get(path);
}

/** Zwraca { data, error } dla pliku z public/archiwum/. */
export function useArchive(path) {
  const [state, setState] = useState({ path: null, data: null, error: false });
  useEffect(() => {
    let alive = true;
    load(path)
      .then((data) => alive && setState({ path, data, error: false }))
      .catch(() => {
        cache.delete(path);
        if (alive) setState({ path, data: null, error: true });
      });
    return () => {
      alive = false;
    };
  }, [path]);
  return state.path === path ? state : { data: null, error: false };
}

/** Polskie sortowanie i wyszukiwanie bez ogonków. */
export const fold = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l");

export const readingTime = (words) => Math.max(1, Math.round(words / 200));

/** Po wczytaniu danych przewija do sekcji, jeśli adres kończy się jej kotwicą (np. /ws44#bohaterowie). */
export function useScrollToHash(ready, ids) {
  useEffect(() => {
    if (!ready) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (ids.includes(id)) document.getElementById(id)?.scrollIntoView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
}
