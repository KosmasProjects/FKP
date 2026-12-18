// Powstańczy Lazaret ’56 – dane podstron Czerwca ’56 ułożone według „linkowni”.
// Pliki leżą w public/czerwiec56/ (broszury, rozmowy, wystawa, foto, audio, filmy).
//
// Jak uzupełniać:
//  • nowy materiał bohatera – dopisz pole (brochure / interview / film / article) w tablicy `heroes`,
//  • link do artykułu albo audycji – wpisz `url` w `media` (pozycje bez url pokazują się jako „wkrótce”),
//  • film z Dysku Google – id pliku z linku https://drive.google.com/file/d/<ID>/view.

const base = `${import.meta.env.BASE_URL}czerwiec56/`;
export const asset = (path) => `${base}${path}`;

export const event = {
  title: "Powstańczy Lazaret ’56",
  subtitle: "Piknik historyczny w 70. rocznicę Poznańskiego Czerwca",
  date: "24 października 2026",
  time: "10.00–18.00",
  place: "Dziedziniec Szpitala Miejskiego im. Franciszka Raszei w Poznaniu",
  entrance: "wejście od ul. Zacisze",
  poster: asset("plakat.webp"),
  funding: "Dofinansowano ze środków Muzeum Historii Polski w Warszawie w ramach programu „Patriotyzm Jutra. Wielkie Rocznice”.",
};

export const intro = [
  "28 czerwca 1956 roku Szpital Miejski im. Franciszka Raszei – zaledwie kilkaset metrów od gmachu Urzędu Bezpieczeństwa – w ciągu kilku godzin zamienił się w powstańczy lazaret. Lekarze operowali bez przerwy, pielęgniarki opatrywały rannych pod ostrzałem, a personel walczył o życie każdego człowieka, niezależnie od tego, po której stronie znalazł się podczas walk.",
  "Projektem „Powstańczy Lazaret ’56” zamknęliśmy obchody 70. rocznicy Poznańskiego Czerwca. Złożyły się na niego broszury i rozmowy z bohaterami tamtych dni, plenerowa wystawa na ogrodzeniu szpitala, przedstawienie, stanowiska rekonstrukcyjne, spacery oraz akcja pamięci na grobach powstańców czerwcowych.",
];

export const heroGroups = ["Służba medyczna", "Tramwajarki", "Uczestnicy wydarzeń", "Świadkowie i obrońcy pamięci"];

export const heroes = [
  {
    "slug": "granatowicz",
    "name": "dr Józef Granatowicz",
    "role": "dyrektor Szpitala Raszei",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Człowiek, który wiedział, co robić",
      "lead": "W opowieściach pracowników Raszei nazwisko dyrektora wraca przy sprawach pozornie mało bohaterskich: wolnych łóżkach, opatrunkach, jedzeniu, przydzielaniu zadań. Właśnie z tych drobnych decyzji wyłania się człowiek, który 28 czerwca 1956 roku wziął odpowiedzialność za cały szpital."
    },
    "interview": {
      "slug": "granatowicz",
      "title": "„Szpital jest moim posterunkiem”",
      "pages": 24
    },
    "article": {
      "title": "Józef Granatowicz - Człowiek, który wiedział, co robić",
      "date": "2026-10-15",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17607-jozef-granatowicz-czlowiek-ktory-wiedzial-co-robic"
    }
  },
  {
    "slug": "karon",
    "name": "dr Henryk Karoń",
    "role": "lekarz chirurg",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Z okien szpitala raszei",
      "lead": "Najpierw patrzył przez okno. Potem przy stole operacyjnym próbował ratować ludzi przynoszonych z ulicy. We wspomnieniu Henryka Karonia szczególnie porusza mnie chwila, w której widok miasta zmienia się w osobistą odpowiedzialność za pojedynczego człowieka."
    },
    "article": {
      "title": "Henryk Karoń - Z okien szpitala",
      "date": "2026-10-15",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17608-henryk-karon-z-okien-szpitala"
    }
  },
  {
    "slug": "sikorski",
    "name": "dr Maciej Sikorski",
    "role": "lekarz medycyny pracy",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Nie chciał być bohaterem",
      "lead": "W jego wspomnieniach jest miejsce na strach, niedokończone badanie i różę od pacjenta. Maciej Sikorski nie chciał upiększać swojego Czerwca. Właśnie dlatego chcę opowiedzieć o nim jako o człowieku, który przez trzy doby pomagał rannym."
    },
    "article": {
      "title": "Maciej Sikorski - Nie chciał być bohaterem",
      "date": "2026-10-18",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17614-maciej-sikorski-nie-chcial-byc-bohaterem"
    }
  },
  {
    "slug": "cieslinski",
    "name": "dr Ireneusz Cieśliński",
    "role": "lekarz chirurg",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Z księgą przyjęć do sądu",
      "lead": "Gdy pojawili się pierwsi ranni, Ireneusz Cieśliński zbiegł na dół i przywołał dwie rejestratorki. Miały zapisywać nazwiska oraz godziny przyjęć. Potem wrócił do pracy chirurga. Nie wiedział jeszcze, że jesienią zabierze szpitalną księgę na salę sądową."
    },
    "article": {
      "title": "Ireneusz Cieśliński - Z księgą przyjęć do sądu",
      "date": "2026-10-18",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17613-ireneusz-cieslinski-z-ksiega-przyjec-do-sadu"
    }
  },
  {
    "slug": "sliwinski",
    "name": "dr Bolesław Śliwiński",
    "role": "lekarz chirurg",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Po drugiej stronie barykady",
      "lead": "Od Raszei do gmachu Urzędu Bezpieczeństwa było niedaleko. 28 czerwca 1956 roku kilka minut drogi oznaczało jednak przejście przez teren walk. Bolesław Śliwiński poszedł tam jako lekarz, do ludzi potrzebujących pomocy, choć instytucja budziła gniew i strach Poznaniaków."
    },
    "article": {
      "title": "Bolesław Śliwiński - Z pomocą do Urzędu Bezpieczeństwa",
      "date": "2026-10-18",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17612-boleslaw-sliwinski-z-pomoca-do-urzedu-bezpieczenstwa"
    }
  },
  {
    "slug": "banasiak",
    "name": "Aleksandra Banasiak",
    "role": "siostra Awana",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Dzień wolny siostry Awany",
      "lead": "28 czerwca 1956 roku Aleksandra Banasiak miała wolne. Chciała obejrzeć sklepy, trochę pochodzić po Poznaniu i odebrać ojca z dworca. Gdy później usłyszała wołania rannych, włożyła fartuch. Jej najważniejszy dyżur zaczął się w dniu, w którym nie planowała pracować."
    },
    "interview": {
      "slug": "banasiak",
      "title": "„Miałam wolne. Założyłam fartuch i wybiegłam”",
      "pages": 20
    },
    "article": {
      "title": "Aleksandra Banasiak - Dzień wolny siostry Awany",
      "date": "2026-10-25",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17626-aleksandra-banasiak-dzien-wolny-siostry-awany"
    }
  },
  {
    "slug": "kozlowska",
    "name": "Aleksandra Kozłowska-Siejek",
    "role": "laborantka i sanitariuszka",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Do dziś pamiętam jego twarz",
      "lead": "Aleksandra Kozłowska miała osiemnaście lat i pracowała w Raszei jako pomoc laboratoryjna. Nie była jeszcze wykwalifikowaną pielęgniarką. Gdy 28 czerwca 1956 roku zaczęto wołać o pomoc, wyszła z koleżankami po rannych. Bała się, ale wracała na ulicę."
    },
    "interview": {
      "slug": "kozlowska",
      "title": "„Do dziś pamiętam jego twarz”",
      "pages": 14
    },
    "article": {
      "title": "Aleksandra Kozłowska-Siejek - Do dziś pamiętam jego twarz",
      "date": "2026-10-24",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17624-aleksandra-kozlowska-siejek-do-dzis-pamietam-jego-twarz"
    }
  },
  {
    "slug": "pawlowska",
    "name": "Zofia Pawłowska-Bartoszewska",
    "role": "pielęgniarka",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Pacjentka, która wróciła do pracy",
      "lead": "Zofia Pawłowska miała odpoczywać. Trzy dni wcześniej usunięto jej migdałki i nadal leżała na laryngologii Szpitala Raszei. 28 czerwca 1956 roku sama była pacjentką. Po kilku godzinach włożyła jednak pielęgniarski mundur i poszła do rannych."
    },
    "interview": {
      "slug": "pawlowska",
      "title": "„Wczoraj byłam pacjentką. Noc spędziłam przy rannych”",
      "pages": 19
    },
    "article": {
      "title": "Zofia Pawłowska-Bartoszewska - Pacjentka, która wróciła do pracy",
      "date": "2026-10-21",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17620-zofia-pawlowska-bartoszewska-pacjentka-ktora-wrocila-do-pracy"
    }
  },
  {
    "slug": "gorczyca",
    "name": "Barbara Gorczyca",
    "role": "kierowniczka laboratorium",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Została do niedzieli",
      "lead": "Barbara Gorczyca miała rozpocząć pracę o ósmej. Gdy 28 czerwca 1956 roku wyszła na balkon przy Chłapowskiego, zobaczyła robotników idących od Cegielskiego. Chwyciła torebkę i ruszyła do szpitala. Nie wiedziała jeszcze, że wróci dopiero w niedzielę."
    },
    "article": {
      "title": "Barbara Gorczyca - Została do niedzieli",
      "date": "2026-10-25",
      "url": "https://miastopoznaj.pl/blogi/z-poznania/17625-barbara-gorczyca-zostala-do-niedzieli"
    }
  },
  {
    "slug": "laskowska",
    "name": "s. Gertruda Laskowska",
    "role": "szarytka, pielęgniarka izby przyjęć Szpitala Przemienienia Pańskiego",
    "group": "Służba medyczna",
    "brochure": {
      "title": "Przy drzwiach izby przyjęć",
      "lead": "Siostra Gertruda Laskowska pełniła 28 czerwca 1956 roku dyżur w izbie przyjęć Szpitala Przemienienia Pańskiego przy ulicy Długiej. Do niej trafiali ludzie przywożeni z ulic Poznania. Opatrywała rannych, pomagała kierować ich do dalszego leczenia, odpowiadała na pytania rodzin. Wkrótce musiała także chronić pacjentów przed aresztowaniem."
    },
    "interview": {
      "slug": "szarytki",
      "title": "„Od izby przyjęć do sali operacyjnej”",
      "pages": 18,
      "note": "rozmowa z s. Gertrudą Laskowską i s. Reginą Szypurą"
    }
  },
  {
    "slug": "przybylek",
    "name": "Helena Przybyłek",
    "role": "tramwajarka z Poznania",
    "group": "Tramwajarki",
    "brochure": {
      "title": "Dziewczyna, która uciekła ze wsi",
      "lead": "Helena Przybyłek wyjechała do Poznania, żeby samodzielnie ułożyć sobie życie. Praca w tramwajach, służbowy mundur i pokój na Grudzieńcu były początkiem tej samodzielności. 28 czerwca 1956 roku miała dwadzieścia lat. Wyszła do pracy, a kilka godzin później leżała na ulicy Kochanowskiego z przestrzelonymi nogami."
    }
  },
  {
    "slug": "sobanska",
    "name": "Stanisława Sobańska",
    "role": "tramwajarka z Poznania",
    "group": "Tramwajarki",
    "brochure": {
      "title": "Niosła flagę. nie mogła zapomnieć",
      "lead": "Stanisława Sobańska wysiadła z tramwaju na ulicy Dąbrowskiego i dołączyła do robotniczego pochodu. Była młodą konduktorką, jedną z wielu osób, które tego ranka przerwały pracę. Kilka godzin później trzymała biało-czerwoną flagę przed Urzędem Bezpieczeństwa. Strzały raniły ją w nogę. Najcięższe obrażenia miała jednak odnieść dopiero podczas śledztwa."
    }
  },
  {
    "slug": "kapturska",
    "name": "Maria Kapturska",
    "role": "tramwajarka z Poznania",
    "group": "Tramwajarki",
    "brochure": {
      "title": "Upomniała się o sprawiedliwość",
      "lead": "Maria Kapturska uniknęła kul na ulicy Kochanowskiego. Kilka dni później została jednak zatrzymana i pobita podczas przesłuchań. Kiedy wyszła na wolność, upomniała się o ukaranie funkcjonariuszy. Państwo potwierdziło, że stosowano wobec niej przemoc, ale sprawców nie ukarało. To właśnie ten dalszy ciąg jej czerwcowej historii szczególnie chciałbym przypomnieć."
    }
  },
  {
    "slug": "matyja",
    "name": "Stanisław Matyja",
    "role": "stolarz z Zakładów Cegielskiego",
    "group": "Uczestnicy wydarzeń",
    "brochure": {
      "title": "Stolarz, który powiedział nie",
      "lead": "Kiedy 28 czerwca 1956 roku Stanisław Matyja przebierał się w zakładowej szatni, przybiegli po niego koledzy. Przy przesuwnicy czekali robotnicy. Wiedzieli, kogo wołają: stolarza, który wcześniej upominał się o ich wynagrodzenia i nie bał się spierać z dyrekcją. Zanim został jednym z przywódców pochodu, zdobył zaufanie ludzi pracujących obok niego."
    }
  },
  {
    "slug": "kulas",
    "name": "Janusz Kulas",
    "role": "uczestnik walk, oskarżony w procesie dziesięciu",
    "group": "Uczestnicy wydarzeń",
    "brochure": {
      "title": "Chłopak z transparentem",
      "lead": "Janusz Kulas miał dziewiętnaście lat i pracował jako kierowca. 28 czerwca 1956 roku namówił kolegów do wyjścia na ulicę i stanął na czele grupy demonstrantów. Kilka miesięcy później siedział na ławie oskarżonych. Władza chciała pokazać przywódcę chuliganów. On opowiadał przed sądem o biciu, którym wymuszono jego zeznania."
    }
  },
  {
    "slug": "suwart",
    "name": "Jan Suwart",
    "role": "uczestnik walk, oskarżony w procesie dziewięciu",
    "group": "Uczestnicy wydarzeń",
    "brochure": {
      "title": "Oskarżony, który oskarżył system",
      "lead": "Jan Suwart znał gmach Urzędu Bezpieczeństwa przy Kochanowskiego. Pracował tam jego ojciec, przedwojenny komunista. 28 czerwca 1956 roku Jan zobaczył, jak z tego budynku strzela się do demonstrantów. Włączył się do walki. Kilka miesięcy później, już jako oskarżony, opowiedział przed sądem o krzywdach wyrządzonych jego rodzinie przez tę samą władzę."
    }
  },
  {
    "slug": "kapelski",
    "name": "Bogumił Kapelski",
    "role": "kierownik kadr Szpitala Raszei",
    "group": "Świadkowie i obrońcy pamięci",
    "brochure": {
      "title": "Przy telefonie dyrektora",
      "lead": "Bogumił Kapelski nie operował. Kierował kadrami Szpitala Raszei, znał pracowników i miał kontakty w urzędach. 28 czerwca 1956 roku zrobił wiele, żeby inni mogli leczyć: zdobywał wiadomości, zaopatrzenie i pomoc dla szpitala."
    },
    "interview": {
      "slug": "kapelski",
      "title": "„Czterdzieści lat byłem kadrowym u Raszei”",
      "pages": 21
    }
  },
  {
    "slug": "naganowski",
    "name": "Egon Naganowski",
    "role": "świadek wydarzeń, ranny przed Urzędem Bezpieczeństwa",
    "group": "Świadkowie i obrońcy pamięci",
    "brochure": {
      "title": "Z balkonu do szpitala raszei",
      "lead": "Egon Naganowski patrzył na ulicę Kochanowskiego z balkonu mieszkania znajomej dentystki. Widział tłum przed Urzędem Bezpieczeństwa i ludzi padających po strzałach. Po kilkudziesięciu minutach sam został ranny. Jego opowieść prowadzi z balkonu do pokoju, w którym zakładano mu opatrunek, a potem do ostrzelanej sali Szpitala Raszei."
    }
  },
  {
    "slug": "hejmowski",
    "name": "Stanisław Hejmowski",
    "role": "adwokat oskarżonych w procesach poznańskich",
    "group": "Świadkowie i obrońcy pamięci",
    "brochure": {
      "title": "Adwokat poznańskich robotników",
      "lead": "Młody oskarżony ukłonił się sędziom i podziękował, że nie bito go w areszcie. Stanisław Hejmowski nie mógł przejść nad tym do porządku. Przypomniał sądowi, że wolny człowiek nie powinien musieć dziękować władzy za brak przemocy. Jesienią 1956 roku tak właśnie bronił uczestników Poznańskiego Czerwca: pokazując krzywdę kryjącą się za językiem oskarżenia."
    }
  },
  {
    "slug": "doberschuetz",
    "name": "Konrad Doberschuetz",
    "role": "poeta i dziennikarz",
    "group": "Świadkowie i obrońcy pamięci",
    "brochure": {
      "title": "Skazany za poezję",
      "lead": "Konrad Doberschuetz opisał Czerwiec jako świadek i poeta. Widział maszerujących robotników, a potem napisał kołysankę dla Romka Strzałkowskiego. Za ten wiersz i inne utwory stanął przed sądem. W 1959 roku usłyszał wyrok trzech lat więzienia. Jego pisanie uznano za zbrodnię przeciwko państwu."
    }
  },
  {
    "slug": "imielinski",
    "name": "Zdzisław Imieliński",
    "role": "mechanik, kierowca improwizowanej karetki",
    "group": null,
    "interview": {
      "slug": "imielinski",
      "title": "„Nie miałem karetki. Miałem klucze”",
      "pages": 18
    }
  },
  {
    "slug": "strzalkowski",
    "name": "Romek Strzałkowski",
    "role": "najmłodsza ofiara Poznańskiego Czerwca",
    "group": null
  }
];

export const heroBySlug = Object.fromEntries(heroes.map((hero) => [hero.slug, hero]));

// Bohaterowie pokazywani na kartach (w kolejności grup). Osoby bez grupy mają tylko własną podstronę.
export const shownHeroes = heroGroups.flatMap((group) => heroes.filter((hero) => hero.group === group));

export const brochureBook = (hero) => ({
  title: `${hero.name} – broszura „${hero.brochure.title}”`,
  pages: 4,
  layout: "page",
  width: 1000,
  height: 1414,
  spread: (n) => asset(`bohaterowie/${hero.slug}/${String(n).padStart(2, "0")}.webp`),
  thumb: (n) => asset(`bohaterowie/${hero.slug}/${String(n).padStart(2, "0")}-min.webp`),
  pdf: asset(`bohaterowie/${hero.slug}/broszura.pdf`),
  pdfFileName: `Bohaterowie-Czerwca-56-${hero.slug}.pdf`,
});

export const interviewBook = (hero) => ({
  title: `${hero.name} – scenariusz rozmowy`,
  pages: hero.interview.pages,
  layout: "page",
  width: 900,
  height: 1273,
  spread: (n) => asset(`rozmowy/${hero.interview.slug}/${String(n).padStart(2, "0")}.webp`),
  thumb: (n) => asset(`rozmowy/${hero.interview.slug}/${String(n).padStart(2, "0")}-min.webp`),
  pdf: asset(`rozmowy/${hero.interview.slug}/rozmowa.pdf`),
  pdfFileName: `Rozmowa-${hero.interview.slug}.pdf`,
});

export const heroArticle = (hero) => asset(`artykuly/${hero.slug}.json`);

export const heroCover = (hero) =>
  hero.brochure ? asset(`bohaterowie/${hero.slug}/01-min.webp`) : null;

// --- Wystawa plenerowa ---
export const exhibition = {
  title: "Kule wpadały do sali operacyjnej",
  subtitle: "Poznański Czerwiec 1956 w relacjach pracowników Szpitala Miejskiego im. Franciszka Raszei",
  curator: "dr Paweł Cieliczko",
  quote: {
    text: "Nie minęło nawet pół godziny, a cały szpital był przestawiony na wojenne tory. Każdy znał swoje miejsce. Cała maszyna ruszyła do pracy.",
    author: "dr Maciej Sikorski",
  },
  description: [
    "28 czerwca 1956 roku Poznań stał się areną pierwszego wielkiego buntu społecznego przeciwko komunistycznej władzy w powojennej Polsce. O tych wydarzeniach najczęściej opowiada się z perspektywy robotników, którzy wyszli na ulice miasta, albo oczami funkcjonariuszy aparatu bezpieczeństwa, którzy potajemnie dokumentowali przebieg demonstracji i walk.",
    "Ta wystawa pokazuje Poznański Czerwiec z innej perspektywy. Jej bohaterami są lekarze, pielęgniarki, sanitariuszki, laborantki i pozostali pracownicy Szpitala Miejskiego im. Franciszka Raszei – ludzie, którzy nie organizowali demonstracji i nie podejmowali decyzji politycznych. Gdy w pobliżu szpitala padły pierwsze strzały, skupili się na tym, co najważniejsze: ratowaniu ludzkiego życia.",
    "Wystawę przygotowały Fundacja Kochania Poznania i Szpital Miejski im. Franciszka Raszei w Poznaniu w ramach projektu „Powstańczy Lazaret ’56”. Zaprezentowano na niej materiały z Archiwum Fundacji Kochania Poznania, Archiwum Instytutu Pamięci Narodowej, Archiwum Szpitala Raszei oraz Muzeum Powstania Poznańskiego – Czerwiec 1956.",
  ],
  book: {
    title: "Wystawa „Kule wpadały do sali operacyjnej”",
    pages: 29,
    layout: "spread",
    width: 1800,
    height: 1351,
    label: "Plansza",
    hint: "Na telefonie przesuń planszę palcem, żeby przeczytać ją w całości.",
    spread: (n) => asset(`wystawa/${String(n).padStart(2, "0")}.webp`),
    thumb: (n) => asset(`wystawa/${String(n).padStart(2, "0")}-min.webp`),
    pdf: asset("wystawa/wystawa-kule-wpadaly-do-sali-operacyjnej.pdf"),
    pdfFileName: "Wystawa-Kule-wpadaly-do-sali-operacyjnej.pdf",
  },
};

// --- Przedstawienie ---
export const play = {
  title: "Bóg i dyrektor nad nami czuwał",
  author: "Paweł Cieliczko",
  description: [
    "Plenerowe przedstawienie o doktorze Józefie Granatowiczu i Szpitalu Raszei podczas Poznańskiego Czerwca 1956 roku, wystawione 24 października 2026 roku na dziedzińcu szpitala.",
    "Narratorem jest Konrad Doberschuetz – dziennikarz, poeta i świadek tamtych dni. Sam Granatowicz nie pojawia się na scenie: jego obecność budują wspomnienia lekarzy, pielęgniarek i pracowników szpitala, ich decyzje – i pusty fotel w gabinecie dyrektora.",
  ],
  script: asset("przedstawienie/scenariusz.json"),
};

// --- Zdjęcia i filmy ---
const photoSet = (list) => list.map(([name, width, height]) => ({ src: asset(`foto/${name}.webp`), thumb: asset(`foto/${name}-min.webp`), width, height }));
export const photos = {
  piknik: photoSet([["piknik-01", 1100, 734], ["piknik-02", 1100, 734], ["piknik-03", 1100, 734], ["piknik-04", 1100, 734], ["piknik-05", 1100, 734], ["piknik-06", 1100, 734], ["piknik-07", 1100, 734], ["piknik-08", 1100, 734], ["piknik-09", 1100, 734], ["piknik-10", 1100, 734], ["piknik-11", 1100, 734], ["piknik-12", 1100, 734], ["piknik-13", 1100, 734], ["piknik-14", 1100, 734], ["piknik-15", 1100, 734], ["piknik-16", 1100, 734], ["piknik-17", 1100, 734], ["piknik-18", 1100, 739]]),
  wystawa: photoSet([["wystawa-01", 1100, 734], ["wystawa-02", 1100, 734], ["wystawa-03", 1100, 734], ["wystawa-04", 1100, 734], ["wystawa-05", 1100, 734], ["wystawa-06", 1100, 734]]),
  odliczanie: photoSet([["odliczanie-01", 894, 1100], ["odliczanie-02", 894, 1100], ["odliczanie-03", 894, 1100], ["odliczanie-04", 894, 1100], ["odliczanie-05", 894, 1100], ["odliczanie-06", 894, 1100], ["odliczanie-07", 894, 1100], ["odliczanie-08", 894, 1100], ["odliczanie-09", 894, 1100], ["odliczanie-10", 894, 1100], ["odliczanie-11", 894, 1100], ["odliczanie-12", 894, 1100]]),
  otwarcie: photoSet([["otwarcie-01", 962, 722], ["otwarcie-02", 1100, 825], ["otwarcie-03", 1100, 825], ["otwarcie-04", 1100, 825], ["otwarcie-05", 1100, 825], ["otwarcie-06", 1100, 825], ["otwarcie-07", 1100, 825], ["otwarcie-08", 1100, 825], ["otwarcie-09", 1100, 825], ["otwarcie-10", 825, 1100], ["otwarcie-11", 1100, 825], ["otwarcie-12", 1100, 825]]),
  plansze: photoSet([["plansze-01", 1100, 825], ["plansze-02", 1100, 825], ["plansze-03", 1100, 825], ["plansze-04", 1100, 825], ["plansze-05", 1100, 825], ["plansze-06", 1100, 825], ["plansze-07", 1100, 825], ["plansze-08", 1100, 825], ["plansze-09", 1100, 825], ["plansze-10", 1100, 825], ["plansze-11", 1100, 825], ["plansze-12", 1100, 825]]),
  grobySprzatanie: photoSet([["groby-sprzatanie-01", 1100, 825], ["groby-sprzatanie-02", 619, 1100], ["groby-sprzatanie-03", 768, 1024], ["groby-sprzatanie-04", 825, 1100], ["groby-sprzatanie-05", 1100, 825], ["groby-sprzatanie-06", 825, 1100], ["groby-sprzatanie-07", 825, 1100], ["groby-sprzatanie-08", 825, 1100], ["groby-sprzatanie-09", 825, 1100], ["groby-sprzatanie-10", 825, 1100]]),
  grobyZnicze: photoSet([["groby-znicze-01", 825, 1100], ["groby-znicze-02", 768, 1024], ["groby-znicze-03", 1024, 768], ["groby-znicze-04", 768, 1024], ["groby-znicze-05", 825, 1100], ["groby-znicze-06", 619, 1100], ["groby-znicze-07", 825, 1100], ["groby-znicze-08", 619, 1100], ["groby-znicze-09", 825, 1100], ["groby-znicze-10", 825, 1100], ["groby-znicze-11", 825, 1100], ["groby-znicze-12", 768, 1024]]),
  bimba: photoSet([["bimba-01", 825, 1100], ["bimba-02", 825, 1100], ["bimba-03", 825, 1100], ["bimba-04", 825, 1100]]),
  proby: photoSet([["proby-01", 1024, 768], ["proby-02", 768, 1024], ["proby-03", 768, 1024], ["proby-04", 768, 1024], ["proby-05", 768, 1024], ["proby-06", 768, 1024], ["proby-07", 768, 1024]]),
  spektakl: photoSet([["spektakl-01", 1100, 825], ["spektakl-02", 1100, 825], ["spektakl-03", 1100, 825], ["spektakl-04", 1100, 825], ["spektakl-05", 1100, 825], ["spektakl-06", 1100, 825], ["spektakl-07", 1100, 825], ["spektakl-08", 1100, 825]]),
};

export const videos = {
  spektakl: { id: "1V2SEVRXDMYI6xlFYv7byHrriwiQZCIXp", title: "Film z przedstawienia „Bóg i dyrektor nad nami czuwał”", poster: asset("foto/spektakl-05.webp"), vertical: false },
  relacja: { id: "1ZreYMybLL7YWxy_Ove-umReNJ8GWztST", title: "Rolka – relacja z pikniku", poster: asset("filmy/rolka-relacja.webp"), vertical: true },
  aktorzy: { id: "1_fxzeAZ3pEFusN4OfNKi0zeYP_wm3Jaz", title: "Rolka – aktorzy zapraszają", poster: asset("filmy/rolka-aktorzy.webp"), vertical: true },
  lekarz: { id: "1ukOyCKY71cxqu3RhAA3EtaLWzVslkNBk", title: "Rolka – „Cześć, witam”", poster: asset("filmy/rolka-lekarz.webp"), vertical: true },
  // Rolki nagrane przez Pawła Cieliczkę w Szpitalu Raszei – pliki na naszym serwerze.
  banasiak: { src: asset("filmy/rolka-banasiak.mp4"), title: "Aleksandra „Awana” Banasiak – misja sanitariuszki", poster: asset("filmy/rolka-banasiak.webp"), vertical: true },
  strzalkowski: { src: asset("filmy/rolka-strzalkowski.mp4"), title: "Romek Strzałkowski w szpitalnej księdze", poster: asset("filmy/rolka-strzalkowski.webp"), vertical: true },
  zaproszenie: { src: asset("filmy/rolka-zaproszenie.mp4"), title: "28 czerwca 1956 w Szpitalu Raszei – zaproszenie na piknik", poster: asset("filmy/rolka-zaproszenie.webp"), vertical: true },
  czolgRusza: { src: asset("filmy/czolg-rusza.mp4"), title: "Otwarcie wystawy – czołg rusza", poster: asset("filmy/czolg-rusza.webp") },
  czolgLaweta: { src: asset("filmy/czolg-laweta.mp4"), title: "Otwarcie wystawy – czołg wraca na lawetę", poster: asset("filmy/czolg-laweta.webp") },
  bimba: { src: asset("filmy/bimba-tramwaj.mp4"), title: "„Bimbą w historię” – w tramwaju", poster: asset("filmy/bimba-tramwaj.webp"), vertical: false },
};

// Rolki-zaproszenia na piknik, w kolejności na stronie.
export const invitations = [videos.zaproszenie, videos.banasiak, videos.strzalkowski, videos.aktorzy, videos.lekarz];

// --- Bimbą w historię ---
export const bimba = {
  title: "Bimbą w historię ’56",
  text: [
    "Od 19 do 23 października 2026 roku zabraliśmy historię Szpitala Raszei do poznańskich tramwajów. Wolontariusze w lekarskich fartuchach i strojach nawiązujących do lat pięćdziesiątych rozmawiali z pasażerami na przystankach i w wagonach, opowiadali o ludziach, którzy 28 czerwca 1956 roku ratowali rannych, i zapraszali na „Powstańczy Lazaret ’56”.",
  ],
  more: "/bimbawhistorie",
};

// Logotypy redakcji i rozgłośni (public/czerwiec56/loga/) – przy nagraniach i w „Mediach o nas”.
export const logos = {
  "Głos Wielkopolski": asset("loga/glos-wielkopolski.webp"),
  "Radio Poznań": asset("loga/radio-poznan.webp"),
  "miastopoznaj.pl": asset("loga/miastopoznaj.webp"),
  "wpoznaniu.pl": asset("loga/wpoznaniu.webp"),
  "Radio Afera": asset("loga/radio-afera.webp"),
  "Senioralny Poznań": asset("loga/senioralny-poznan.webp"),
  "McRadio": asset("loga/mcradio.webp"),
  "Radio Emaus": asset("loga/radio-emaus.webp"),
};

// Plakaty wydarzenia; na odwrocie każdego – organizatorzy i partnerzy.
export const posterBack = { src: asset("plakaty/partnerzy.webp"), alt: "Organizatorzy i partnerzy pikniku „Powstańczy Lazaret ’56”" };
export const posters = [
  { src: asset("plakaty/piknik-historyczny.webp"), thumb: asset("plakaty/piknik-historyczny-min.webp"), alt: "Plakat: Powstańczy Lazaret ’56 – piknik historyczny, 24 października 2026, start 10:00, Szpital Miejski im. Franciszka Raszei w Poznaniu" },
  { src: asset("plakaty/czekamy-na-ciebie.webp"), thumb: asset("plakaty/czekamy-na-ciebie-min.webp"), alt: "Plakat: Czekamy na ciebie! Wstęp bezpłatny – Powstańczy Lazaret ’56, piknik historyczny, 24 października 2026" },
  { src: asset("plakaty/historia-w-dzialaniu.webp"), thumb: asset("plakaty/historia-w-dzialaniu-min.webp"), alt: "Plakat: Historia w działaniu! – stanowiska Fundacji Wojskowości Polskiej i Stowarzyszenia Parva Patria" },
  { src: asset("plakaty/glodny.webp"), thumb: asset("plakaty/glodny-min.webp"), alt: "Plakat: Głodny? Posmakuj historii! – pierogi, grochówka i pyry z gzikiem" },
  { src: asset("plakaty/pyry-z-gzikiem.webp"), thumb: asset("plakaty/pyry-z-gzikiem-min.webp"), alt: "Plakat: Pyry z gzikiem? Wpadnij i posmakuj! – Powstańczy Lazaret ’56, 24 października 2026" },
  { src: asset("plakaty/bula-i-grochowa.webp"), thumb: asset("plakaty/bula-i-grochowa-min.webp"), alt: "Plakat: Buła i grochowa – duet idealny! Bułki serwuje Piekarnia Natura" },
  { src: asset("plakaty/teatr.webp"), thumb: asset("plakaty/teatr-min.webp"), alt: "Plakat: Bóg i dyrektor nad nami czuwał – wydarzenie teatralne o 13:00 i 16:00" },
];

// --- Fotorelacja z pikniku (zdjęcia czarno-białe): public/czerwiec56/fotorelacja/NNN.webp (+ -min), lista w index.json ---
export const fotorelacjaAsset = (file) => asset(`fotorelacja/${file}`);
export const fotorelacjaPhoto = ([name, width, height]) => ({
  src: fotorelacjaAsset(`${name}.webp`),
  thumb: fotorelacjaAsset(`${name}-min.webp`),
  width,
  height,
});
// 18 zdjęć (3 rzędy po 6) na stronie Lazaretu ’56; całość na /czerwiec56/fotorelacja.
export const fotorelacjaHighlights = [
  ["076", 1600, 1068],
  ["144", 1600, 1068],
  ["149", 1600, 1068],
  ["162", 1600, 1068],
  ["171", 1600, 1068],
  ["185", 1600, 1068],
  ["200", 1600, 1068],
  ["254", 1600, 1068],
  ["256", 1600, 1068],
  ["270", 1600, 1068],
  ["271", 1600, 1068],
  ["307", 1600, 1068],
  ["366", 1600, 1068],
  ["378", 1600, 1068],
  ["403", 1600, 1068],
  ["436", 1600, 1068],
  ["464", 1600, 1068],
  ["474", 1600, 1068],
].map(fotorelacjaPhoto);
export const FOTORELACJA_COUNT = 495;

// --- Rozmowy nieautoryzowane ’56 – nagrania na YouTube (kolejność jak na playliście) ---
export const interviewPlaylist = "https://www.youtube.com/playlist?list=PLSXxMTOqOSYU";
export const interviewVideos = [
  { id: "le_tcj7Qz4o", interview: "kozlowska", person: "Aleksandra Kozłowska", title: "Do dziś pamiętam jego twarz", duration: "9:13" },
  { id: "kNRzVGsO_IQ", interview: "kapelski", person: "Bogumił Kapelski", title: "Czterdzieści lat byłem kadrowym u Raszei", duration: "10:53" },
  { id: "iNp7A8rlB24", interview: "imielinski", person: "Zdzisław Imieliński", title: "Nie miałem karetki. Miałem klucze", duration: "9:08" },
  { id: "LsqCGTNN_5c", interview: "szarytki", person: "Szarytki", title: "Od izby przyjęć do sali operacyjnej", duration: "9:53" },
  { id: "eOh8nACJvWA", interview: "granatowicz", person: "Józef Granatowicz", title: "Szpital jest moim posterunkiem", duration: "17:46" },
  { id: "YzK_zbbfsfA", interview: "pawlowska", person: "Zofia Pawłowska", title: "Wczoraj byłam pacjentką. Noc spędziłam przy rannych", duration: "11:05" },
].map((video) => ({
  ...video,
  url: `https://www.youtube.com/watch?v=${video.id}&list=PLSXxMTOqOSYU`,
  thumb: `https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`,
  thumbLarge: `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
}));
export const heroVideo = (hero) => hero.interview && interviewVideos.find((video) => video.interview === hero.interview.slug);

export const recordings = [
  { outlet: "Radio Poznań", title: "Radio Poznań – relacja z pikniku, cz. 1", src: asset("audio/piknik-raszei-1.mp3"), duration: "5:17" },
  { outlet: "Radio Poznań", title: "Radio Poznań – relacja z pikniku, cz. 2", src: asset("audio/piknik-raszei-2.mp3"), duration: "6:20" },
  { outlet: "Radio Poznań", title: "Radio Poznań – relacja z pikniku, cz. 3", src: asset("audio/piknik-raszei-3.mp3"), duration: "7:14" },
  { outlet: "Radio Poznań", title: "Radio Poznań – relacja z pikniku, cz. 4", src: asset("audio/piknik-raszei-4.mp3"), duration: "8:01" },
  { outlet: "Radio Poznań", title: "Radio Poznań – „Kultura w obiegu”: Powstańczy Lazaret ’56", src: asset("audio/kultura-w-obiegu-lazaret56.mp3"), duration: "12:19" },
  { outlet: "Radio Emaus", title: "Radio Emaus – rozmowa z Pawłem Cieliczką (20.10.2026)", src: asset("audio/radio-emaus-pawel-cieliczko-2026-10-20.mp3"), duration: "15:51" },
  { outlet: "Radio Afera", title: "Radio Afera – „Twierdza Poznań”: rozmowa o Powstańczym Lazarecie ’56", src: asset("audio/radio-afera-twierdza-poznan.mp3"), duration: "26:17" },
];

// --- Stanowiska rekonstrukcyjne ---
export const stations = [
  { title: "Czerwcowy Arsenał ’56", text: "Broń, umundurowanie i wyposażenie z czasów Poznańskiego Czerwca w rękach grup rekonstrukcyjnych.", photo: 17 },
  { title: "Czerwcowy Lazaret ’56", text: "Jak w trakcie walk ratowano rannych – opatrunki, nosze i pierwsza pomoc, także w praktycznych pokazach.", photo: 9 },
  { title: "Czerwcowe Procesy ’56", text: "Procesy uczestników Poznańskiego Czerwca i ich obrońcy – dokumenty, fotografie i historie oskarżonych.", photo: 7 },
  { title: "Życie codzienne ’56", text: "Przedmioty, hasła i realia Poznania połowy lat pięćdziesiątych – od kartek na żywność po radio w kuchni.", photo: 4 },
  { title: "Pamięć Czerwca ’56", text: "Jak przez 70 lat upamiętniano Poznański Czerwiec – pomniki, ulice, tablice i ludzie, którzy pielęgnowali pamięć.", photo: 18 },
];

// --- Spacery i pamięć ---
export const walks = [
  { title: "Spacerownik poznański – Śladami Poznańskiego Czerwca 1956", to: "/czerwiec56/spacerownik", note: "Paweł Cieliczko · czytaj online i pobierz PDF" },
  { title: "Czerwcowe ulice – Ulicznik poznański", to: "/czerwiec56/czerwcowe-ulice", note: "patroni ulic i placów związanych z Czerwcem ’56" },
  { title: "Fotorelacja ze spaceru śladami Poznańskiego Czerwca ’56" },
];

export const memory = [
  { title: "Spis odwiedzonych grobów bohaterów Poznańskiego Czerwca ’56", to: "/czerwiec56/groby" },
  { title: "Fotorelacja ze sprzątania grobów powstańców czerwcowych" },
  { title: "Fotorelacja z zapalania zniczy na grobach bohaterów Czerwca ’56" },
];

// --- Media o nas ---
// url – oryginał; local – kopia tekstu na naszej stronie. Kopie PDF (dokumentacja publikacji)
// są w prasa.js i podpinają się automatycznie po tym samym adresie url.

export const media = [
  {
    outlet: "Głos Wielkopolski",
    items: [
      { title: "„Kule wpadały do sal operacyjnych”. Czerwiec ’56 opowiadają ci, którzy ratowali życie", kind: "Grzegorz Okoński", date: "19.10.2026", url: "https://gloswielkopolski.pl/kule-wpadaly-do-sal-operacyjnych-w-szpitalu-raszei-poznanski-czerwiec-56-opowiadaja-ci-ktorzy-ratowali-zycie/ar/c1p2-29443957" },
      { title: "„Poznański Czerwiec zapoczątkował Polski Październik”. Zbliża się wyjątkowy piknik", kind: "Sylwia Rycharska", date: "21.10.2026", url: "https://gloswielkopolski.pl/dlaczego-czerwiec-56-swietujemy-w-pazdzierniku-pawel-cieliczko-trzeba-opowiedziec-takze-o-zwyciestwie/ar/c1p2-29455257" },
      { title: "Lazaret, teatr i pierwsza pomoc także psom oraz kotom. Co czeka nas 24 października w Szpitalu Raszei?", kind: "Sylwia Rycharska", date: "23.10.2026", url: "https://gloswielkopolski.pl/wyjatkowe-wydarzenie-w-poznaniu-lazaret-teatr-i-pierwsza-pomoc-takze-psom-oraz-kotom-co-czeka-nas-24-pazdziernika-w-szpitalu-raszei/ar/c1p2-29461485" },
    ],
  },
  {
    outlet: "miastopoznaj.pl",
    note: "Cykl „Najważniejszy dyżur w życiu” – teksty Pawła Cieliczki są też do przeczytania u nas, na stronach bohaterów.",
    items: [
      { title: "„Najważniejszy dyżur w życiu”. Nowy cykl historyczny na Miastopoznaj.pl", kind: "zapowiedź cyklu", date: "15.10.2026", url: "https://miastopoznaj.pl/wiadomosci/17606-najwazniejszy-dyzur-w-zyciu-nowy-cykl-historyczny-na-miastopoznaj-pl" },
      { title: "Józef Granatowicz - Człowiek, który wiedział, co robić", kind: "Paweł Cieliczko", date: "15.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17607-jozef-granatowicz-czlowiek-ktory-wiedzial-co-robic", local: "/czerwiec56/bohaterowie/granatowicz#artykul" },
      { title: "Henryk Karoń - Z okien szpitala", kind: "Paweł Cieliczko", date: "15.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17608-henryk-karon-z-okien-szpitala", local: "/czerwiec56/bohaterowie/karon#artykul" },
      { title: "Bolesław Śliwiński - Z pomocą do Urzędu Bezpieczeństwa", kind: "Paweł Cieliczko", date: "18.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17612-boleslaw-sliwinski-z-pomoca-do-urzedu-bezpieczenstwa", local: "/czerwiec56/bohaterowie/sliwinski#artykul" },
      { title: "Ireneusz Cieśliński - Z księgą przyjęć do sądu", kind: "Paweł Cieliczko", date: "18.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17613-ireneusz-cieslinski-z-ksiega-przyjec-do-sadu", local: "/czerwiec56/bohaterowie/cieslinski#artykul" },
      { title: "Maciej Sikorski - Nie chciał być bohaterem", kind: "Paweł Cieliczko", date: "18.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17614-maciej-sikorski-nie-chcial-byc-bohaterem", local: "/czerwiec56/bohaterowie/sikorski#artykul" },
      { title: "Zofia Pawłowska-Bartoszewska - Pacjentka, która wróciła do pracy", kind: "Paweł Cieliczko", date: "21.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17620-zofia-pawlowska-bartoszewska-pacjentka-ktora-wrocila-do-pracy", local: "/czerwiec56/bohaterowie/pawlowska#artykul" },
      { title: "Aleksandra Kozłowska-Siejek - Do dziś pamiętam jego twarz", kind: "Paweł Cieliczko", date: "24.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17624-aleksandra-kozlowska-siejek-do-dzis-pamietam-jego-twarz", local: "/czerwiec56/bohaterowie/kozlowska#artykul" },
      { title: "Barbara Gorczyca - Została do niedzieli", kind: "Paweł Cieliczko", date: "25.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17625-barbara-gorczyca-zostala-do-niedzieli", local: "/czerwiec56/bohaterowie/gorczyca#artykul" },
      { title: "Aleksandra Banasiak - Dzień wolny siostry Awany", kind: "Paweł Cieliczko", date: "25.10.2026", url: "https://miastopoznaj.pl/blogi/z-poznania/17626-aleksandra-banasiak-dzien-wolny-siostry-awany", local: "/czerwiec56/bohaterowie/banasiak#artykul" },
      { title: "Powstańczy Lazaret 56 roku", kind: "zapowiedź wydarzenia", date: "22.10.2026", url: "https://miastopoznaj.pl/kultura-i-styl/17622-powstanczy-lazaret-56-roku" },
    ],
  },
  {
    outlet: "wpoznaniu.pl",
    items: [
      { title: "Tramwaj nie przyjechał. Kilka godzin później Szpital Raszei był powstańczym lazaretem", kind: "rozmowa z Pawłem Cieliczką", date: "13.10.2026", url: "https://wpoznaniu.pl/tramwaj-nie-przyjechal-kilka-godzin-pozniej-szpital-raszei-byl-powstanczym-lazaretem/" },
      { title: "Przed szpitalem Raszei przypominają bohaterów Czerwca ’56", kind: "Aleksandra Wróblewska", date: "24.10.2026", url: "https://wpoznaniu.pl/przed-szpitalem-raszei-przypominaja-bohaterow-czerwca-56/" },
    ],
  },
  {
    outlet: "Radio Poznań",
    items: [
      { title: "„Kule wpadały do sal operacyjnych”. Zobacz Czerwiec ’56 oczami ludzi ze Szpitala Raszei", date: "16.10.2026", url: "https://www.radiopoznan.fm/patronaty/kule-wpadaly-do-sal-operacyjnych-zobacz-czerwiec-56-oczami-ludzi-ze-szpitala-raszei" },
      { title: "Bimbą w historię. W poznańskich tramwajach pojawią się wędrowcy w czasie", date: "19.10.2026", url: "https://www.radiopoznan.fm/patronaty/bimba-w-historie-w-poznanskich-tramwajach-pojawia-sie-wedrowcy-w-czasie" },
      { title: "Tu ratowano rannych robotników. Powstańczy lazaret przed szpitalem Raszei", date: "24.10.2026", url: "https://radiopoznan.fm/informacje/pozostale/tu-ratowano-rannych-robotnikow-powstanczy-lazaret-przed-szpitalem-raszei" },
      { title: "„Kultura w obiegu”: Powstańczy Lazaret ’56 – rozmowa Łukasza Kaźmierczaka z Pawłem Cieliczką", note: "audio · 12:19", to: "/czerwiec56#rozmowy" },
    ],
  },
  {
    outlet: "Radio Emaus",
    items: [
      { title: "Poznański Lazaret ’56 – Paweł Cieliczko, prezes Fundacji Kochania Poznania", kind: "rozmowa (audio)", date: "20.10.2026", url: "https://radioemaus.pl/aktualnosci/poznanski-lazaret56-pawel-cieliczko-prezes-fundacji-kochania-poznania/", local: "/czerwiec56#nagrania", localLabel: "posłuchaj u nas" },
    ],
  },
  {
    outlet: "Centrum Inicjatyw Senioralnych",
    items: [
      { title: "Powstańczy Lazaret ’56", kind: "zapowiedź wydarzenia", date: "29.09.2026", url: "https://centrumis.pl/powstanczy-lazaret-56/" },
    ],
  },
  {
    outlet: "Sukces po poznańsku",
    items: [
      { title: "Zapowiedź pikniku „Powstańczy Lazaret ’56”", kind: "nr 10/2026, s. 38–39", url: "https://wydawnictwa.grupamtp.pl/spp/102026/38/" },
      { title: "Artykuł na stronie internetowej" },
    ],
  },
  {
    outlet: "Facebook",
    note: "Zdjęcia i rolki z wydarzenia.",
    items: [
      { title: "Zdjęcie z wydarzenia", kind: "post", url: "https://www.facebook.com/photo?fbid=1800072144996793&set=a.559608782376475" },
      { title: "Zdjęcie z wydarzenia", kind: "post", url: "https://www.facebook.com/photo/?fbid=1798065291864145&set=a.559608795709807" },
      { title: "Zdjęcia z wydarzenia", kind: "post", url: "https://www.facebook.com/photo/?fbid=1427597252921798&set=pcb.1427597306255126" },
      { title: "Zdjęcia z wydarzenia", kind: "post", url: "https://www.facebook.com/photo?fbid=1407900434839363&set=pcb.1407900854839321" },
      { title: "Rolka z wydarzenia", kind: "film", url: "https://www.facebook.com/reel/1604853511322525" },
    ],
  },
  { outlet: "Radio Afera", items: [{ title: "„Twierdza Poznań” – rozmowa o Powstańczym Lazarecie ’56", note: "audio · 26:17", to: "/czerwiec56#rozmowy" }] },
  { outlet: "McRadio", items: [{ title: "Materiał o wydarzeniu" }] },
  { outlet: "Senioralny Poznań", items: [{ title: "Materiał o wydarzeniu" }] },
  { outlet: "Goniec Poznański", items: [{ title: "Wydanie okolicznościowe „Powstańczy Lazaret ’56” (24.10.2026)", note: "4 strony A3 · czytaj online i pobierz PDF", to: "/czerwiec56#goniec" }] },
  { outlet: "Tramwaje", items: [{ title: "Akcja „Bimbą w historię” w poznańskich tramwajach" }] },
];

// Kolejność redakcji w „Mediach o nas” (wg planu do sprawozdania). „Goniec Poznański” pokazujemy
// przy akcji „Bimbą w historię”, a akcję w tramwajach – w jej własnym bloku.
const MEDIA_ORDER = [
  "Głos Wielkopolski",
  "Radio Poznań",
  "miastopoznaj.pl",
  "Centrum Inicjatyw Senioralnych",
  "wpoznaniu.pl",
  "Radio Afera",
  "Senioralny Poznań",
  "McRadio",
  "Radio Emaus",
  "Facebook",
];
export const mediaGroups = MEDIA_ORDER.map((outlet) => media.find((group) => group.outlet === outlet)).filter(Boolean);
export const goniec = media.find((group) => group.outlet === "Goniec Poznański");

// --- Spacerownik poznański (Paweł Cieliczko) – 31 przystanków ---
// Strony PDF wyrenderowane do public/czerwiec56/spacerownik/NNN.webp (NNN = numer strony od 001).
export const spacerownik = {
  title: "Spacerownik poznański",
  subtitle: "Śladami Poznańskiego Czerwca 1956",
  author: "Paweł Cieliczko",
  pages: 172,
  layout: "page",
  width: 1001,
  height: 1415,
  label: "Strona",
  spread: (n) => asset(`spacerownik/${String(n).padStart(3, "0")}.webp`),
  thumb: (n) => asset(`spacerownik/${String(n).padStart(3, "0")}-min.webp`),
  pdf: asset("spacerownik/spacerownik-poznanski-czerwiec-1956.pdf"),
  pdfFileName: "Spacerownik-poznanski-Czerwiec-1956.pdf",
  pdfSize: "17,5 MB",
  intro: [
    "Wędrówkę szlakiem Poznańskiego Czerwca 1956 roku zaczynamy przy bramie W-3 dawnej Fabryki Lokomotyw i Wagonów Cegielskiego na Wildzie – tam, skąd rankiem 28 czerwca ruszyli robotnicy – a kończymy na placu Mickiewicza, przy Poznańskich Krzyżach.",
    "31 przystanków prowadzi przez miejsca, w których rozegrały się wydarzenia tamtego dnia, i przez tablice, pomniki i ulice, które dziś o nich przypominają. Wybierz przystanek, żeby od razu przejść do jego opisu.",
  ],
};

// [numer, tytuł, miejsce, strona]
// Podcast Radia Poznań „Spacerownik Poznański” – prowadzi dr Paweł Cieliczko, towarzyszy mu Łukasz Kaźmierczak.
export const spacerownikPodcast = {
  title: "Spacerownik Poznański – podcast Radia Poznań",
  spotify: "https://open.spotify.com/show/1mIbyAFWNWl2mP6KqomSyJ",
  embed: "https://open.spotify.com/embed/show/1mIbyAFWNWl2mP6KqomSyJ",
  text: "Podcast prowadzi na spacer po dawnym Poznaniu. Przewodnikiem jest dr Paweł Cieliczko z Fundacji Kochania Poznania, a towarzyszy mu Łukasz Kaźmierczak z Radia Poznań.",
};

// Prolog i 31 przystanków spaceru do czytania na stronie – tekst i zdjęcia wyjęte z przewodnika w PDF:
// public/czerwiec56/spacerownik/przystanki/NN.json (00 = prolog) + index.json.
export const STOP_COUNT = 31;
export const stopAsset = (file) => asset(`spacerownik/przystanki/${file}`);
export const stopPath = (number) =>
  number === 0 ? "/czerwiec56/spacerownik/prolog" : `/czerwiec56/spacerownik/przystanek-${String(number).padStart(2, "0")}`;
export const stopLabel = (number) => (number === 0 ? "Prolog" : `Przystanek ${number}`);
// Link otwierający przewodnik (czytnik PDF na stronie Spacerownika) na danej stronie.
export const guidePagePath = (page) => `/czerwiec56/spacerownik#czytaj-${page}`;

export const spacerownikStops = [
  [0, "Zanim nadszedł 28 czerwca…", "Z Wildy do śródmieścia · Poznań, 28 czerwca 1956 roku", 4],
  [1, "Stąd ruszyła poznańska lokomotywa", "Ul. 28 Czerwca 1956 r. 223/229 · miniatura Poznańskich Krzyży przy bramie W-3", 16],
  [2, "Stanisław Matyja – stolarz bohater", "Wydział W-3 · tablica Stanisława Matyi w hali fabrycznej", 21],
  [3, "Fabryka Lokomotyw i Wagonów", "Brama W-3 · tablica na granitowym słupie przy wejściu do fabryki", 24],
  [4, "Pamięci Cegielszczaków", "Ul. 28 Czerwca 1956 r. · obelisk przed dawną dyrekcją HCP", 27],
  [5, "Gdy zabrzmiał drugi buczek u Cegielskiego", "Zakłady H. Cegielski · brama główna przy ul. 28 Czerwca 1956 r.", 29],
  [6, "Ulica murali", "Ul. 28 Czerwca 1956 r. · od Cegielskiego po Górną i Dolną Wildę", 37],
  [7, "Konrad Doberschuetz. Kołysanka dla Romka", "Ul. 28 Czerwca 1956 r. 115 · kamienica przy Rynku Wildeckim", 40],
  [8, "Trzej studenci i pusta teczka", "Plac Marii Skłodowskiej-Curie 5 · rektorat Politechniki Poznańskiej", 45],
  [9, "To idzie robotnicza Wilda", "Wilda · ul. Robocza 4, przed dawną bramą ZNTK", 47],
  [10, "Polacy, Węgrzy i Międzynarodowe Targi Poznańskie", "Ul. Stanisława Matyi · pomnik pomocy Węgrom przy wejściu na dworzec Poznań Główny", 55],
  [11, "Niech świat zobaczy naszą biedę", "Międzynarodowe Targi Poznańskie · pawilon nr 11", 58],
  [12, "Szkoła, która zaprasza swoich patronów", "Ul. Śniadeckich 54/58 · Zespół Szkół Handlowych im. Bohaterów Poznańskiego Czerwca ’56", 63],
  [13, "Pochód przechodzi manifestacyjnie przez główne ulice Śródmieścia", "Jeżyce · dawna zajezdnia tramwajowa przy ul. Gajowej", 65],
  [14, "Czekając na Cyrankiewicza", "Plac Adama Mickiewicza · przed Zamkiem Cesarskim", 72],
  [15, "Lud wkracza na salony", "Święty Marcin · dawny gmach Komitetu Wojewódzkiego PZPR", 79],
  [16, "Zdobycie poznańskiej Bastylii", "Ul. Młyńska 1 · tablica na murze aresztu śledczego", 85],
  [17, "Dzieci Czerwca 56", "Ul. Młyńska 3 · wnęka przy wejściu do kamienicy", 90],
  [18, "Niech świat o nas usłyszy", "Ul. Berwińskiego · siedziba poznańskiej rozgłośni", 92],
  [19, "Zagłuszarka na ZUS", "Jeżyce · gmach ZUS u zbiegu ulic Dąbrowskiego i Kochanowskiego", 98],
  [20, "Trzy dzielne kobiety", "Skwer Trzech Tramwajarek · u zbiegu ulic Dąbrowskiego i Kochanowskiego", 100],
  [21, "Pomnik Poległych w Powstaniu Poznańskim", "Ul. Kochanowskiego · naprzeciw dawnej siedziby Urzędu Bezpieczeństwa", 106],
  [22, "I te strzały… były do ludzi", "Ul. Kochanowskiego 2a · tablica na ścianie dawnej siedziby UB", 110],
  [23, "Poznańskie dzieci", "Ul. Dąbrowskiego 41 · tablica Romka Strzałkowskiego", 114],
  [24, "Peter Mansfeld", "Jeżyce · narożnik ulic Petera Mansfelda i Romka Strzałkowskiego", 121],
  [25, "Szpital im. Franciszka Raszei", "Ul. Adama Mickiewicza 2 · tablica przy wejściu do szpitala", 128],
  [26, "Dwa powstańcze lazarety doktora Granatowicza", "Jeżyce · skwer doktora Józefa Granatowicza u zbiegu ulic Poznańskiej i Jeżyckiej", 135],
  [27, "Janusz Kulas", "Ul. Janusza Kulasa · areszt przy ul. Młyńskiej", 138],
  [28, "Niezłomni obrońcy", "U zbiegu ulic Solnej i Stanisława Hejmowskiego · pomnik adwokatów", 147],
  [29, "Stanisław Hejmowski", "Al. Marcinkowskiego 32 · tablica przy sali rozpraw nr 100", 150],
  [30, "Ratusz w podziemiach Zamku", "Święty Marcin 80/82 · wejście do Muzeum Powstania Poznańskiego – Czerwiec 1956", 159],
  [31, "Pomnik Poznańskiego Czerwca 1956", "Plac Adama Mickiewicza · Poznańskie Krzyże", 161],
];

// --- „Goniec Poznański” – wydanie okolicznościowe na piknik (4 strony A3) ---
export const goniecBook = {
  title: "„Goniec Poznański” – wydanie okolicznościowe „Powstańczy Lazaret ’56”",
  pages: 4,
  layout: "page",
  width: 1287,
  height: 1819,
  spread: (n) => asset(`goniec/${String(n).padStart(2, "0")}.webp`),
  thumb: (n) => asset(`goniec/${String(n).padStart(2, "0")}-min.webp`),
  pdf: asset("goniec/goniec-poznanski-lazaret-56-kolor.pdf"),
  pdfFileName: "Goniec-Poznanski-Lazaret-56-kolor.pdf",
  pdfBw: asset("goniec/goniec-poznanski-lazaret-56-czarno-bialy.pdf"),
  pdfBwFileName: "Goniec-Poznanski-Lazaret-56-czarno-bialy.pdf",
};
