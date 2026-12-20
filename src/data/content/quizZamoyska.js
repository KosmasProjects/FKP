// Quiz „Co wiesz o swojej Patronce?” o Jadwidze Zamoyskiej (materiały: PD_quiz_Jadwiga_Zamoyska).
// Klucz odpowiedzi i komentarze są tylko na serwerze (public/api/quiz.php) – uczestnik widzi na końcu
// sam wynik (po drugiej rundzie), a omówienie pokazuje prowadzący. W rundzie „po” kolejność jest losowana.

export const quiz = {
  id: "zamoyska",
  path: "/quiz-zamoyska",
  title: "Co wiesz o swojej Patronce?",
  subtitle: "Quiz o Jadwidze Zamoyskiej",
  minutes: 15,
  letters: ["A", "B", "C", "D"],
};

// Rundy badania przyrostu wiedzy – adres z kodu QR: /quiz-zamoyska?runda=przed | po.
export const quizRounds = {
  przed: { label: "Runda 1 – przed zajęciami", short: "przed" },
  po: { label: "Runda 2 – po zajęciach", short: "po" },
  otwarty: { label: "Quiz otwarty", short: "otwarty" },
};

export const quizSections = [
  { from: 1, title: "Rodzina i Kórnik" },
  { from: 6, title: "Generałowa w świecie polityki" },
  { from: 11, title: "Szkoła i praca organiczna" },
];

export const quizQuestions = [
  { id: 1, question: "W którym mieście urodziła się Jadwiga Zamoyska?", options: ["W Poznaniu", "W Kórniku", "W Warszawie", "W Paryżu"] },
  { id: 2, question: "Które powstanie trwało w chwili narodzin Jadwigi?", options: ["Listopadowe", "Styczniowe", "Wielkopolskie", "Kościuszkowskie"] },
  { id: 3, question: "Kto był ojcem Jadwigi Zamoyskiej?", options: ["Edward Raczyński", "Jan Działyński", "Adam Jerzy Czartoryski", "Tytus Działyński"] },
  { id: 4, question: "Którą instytucję stworzył ojciec Jadwigi?", options: ["Bibliotekę Raczyńskich", "Bibliotekę Kórnicką", "Bibliotekę Jagiellońską", "Bibliotekę Narodową"] },
  { id: 5, question: "Kim był dla Jadwigi jej przyszły mąż przed zawarciem małżeństwa?", options: ["Kuzynem", "Szwagrem", "Wujem", "Bratankiem"] },
  { id: 6, question: "Dlaczego Jadwigę Zamoyską nazywano Generałową?", options: ["Jej mąż był generałem", "Jej ojciec był generałem", "Sama otrzymała stopień generalski", "Kierowała szkołą wojskową"] },
  { id: 7, question: "W którym mieście Jadwiga zamieszkała po ślubie?", options: ["W Londynie", "W Wiedniu", "W Rzymie", "W Paryżu"] },
  { id: 8, question: "Których dwóch języków uczyła się Jadwiga poza językami europejskimi?", options: ["Chińskiego i japońskiego", "Tureckiego i perskiego", "Arabskiego i hebrajskiego", "Hindi i bengalskiego"] },
  { id: 9, question: "Jak Jadwiga wspierała działalność polityczną męża?", options: ["Prowadziła drukarnię emigracyjną", "Wydawała gazetę polityczną", "Była jego sekretarką i tłumaczką", "Zarządzała bankiem emigracyjnym"] },
  { id: 10, question: "Ile dzieci urodziła Jadwiga Zamoyska?", options: ["Czworo", "Dwoje", "Troje", "Sześcioro"] },
  { id: 11, question: "Jak nazywała się szkoła założona przez Jadwigę Zamoyską?", options: ["Akademia Wychowania Dziewcząt", "Szkoła Domowej Pracy Kobiet", "Instytut Kształcenia Ziemianek", "Wyższa Szkoła Gospodarstwa Wiejskiego"] },
  { id: 12, question: "Gdzie Jadwiga założyła swoją pierwszą szkołę?", options: ["W Zakopanem", "W Poznaniu", "W Paryżu", "W Kórniku"] },
  { id: 13, question: "W którym roku szkoła Jadwigi rozpoczęła działalność?", options: ["W 1863 roku", "W 1901 roku", "W 1882 roku", "W 1918 roku"] },
  { id: 14, question: "Kto mógł uczyć się w szkole Jadwigi Zamoyskiej?", options: ["Dziewczęta z różnych warstw społecznych", "Wyłącznie córki arystokratów", "Wyłącznie córki chłopów", "Wyłącznie sieroty po powstańcach"] },
  { id: 15, question: "Jakie trzy przedmioty miały według Jadwigi symbolizować misję szkoły?", options: ["Pióro, miecz i książka", "Serce, kotwica i krzyż", "Sierp, młot i pióro", "Krzyż, kądziel i książka"] },
  { id: 16, question: "Czego rzeczywiście uczono w szkole Generałowej?", options: ["Tylko gotowania, szycia i sprzątania", "Gospodarstwa, historii Polski i rachunków", "Tylko języków obcych i dobrych manier", "Medycyny, farmacji i pielęgniarstwa"] },
  { id: 17, question: "Dlaczego w 1885 roku Jadwiga musiała opuścić Wielkopolskę?", options: ["Z powodu bankructwa rodziny", "Z powodu wybuchu wojny", "Z powodu rugów pruskich", "Z powodu pożaru zamku"] },
  { id: 18, question: "Gdzie szkoła znalazła ostatecznie swoją siedzibę?", options: ["W zakopiańskich Kuźnicach", "W krakowskich Sukiennicach", "W podpoznańskich Owińskach", "W warszawskim Wilanowie"] },
  { id: 19, question: "Który tytuł nosi jedna z książek Jadwigi Zamoyskiej?", options: ["„O prawach kobiet”", "„O wychowaniu”", "„O wolności człowieka”", "„O niepodległości Polski”"] },
  { id: 20, question: "Które działanie Jadwigi najlepiej ilustruje ideę pracy organicznej?", options: ["Organizowanie demonstracji ulicznych", "Przygotowywanie powstania zbrojnego", "Tworzenie emigracyjnego rządu", "Wzmacnianie społeczeństwa przez edukację i pracę"] },
];

export const quizSources = [
  { title: "PAN Biblioteka Kórnicka – wystawa „Jadwiga Zamoyska – portret kobiety skutecznej”", url: "https://www.bkpan.poznan.pl/wystawa/jadwiga-zamoyska/" },
  { title: "PAN Biblioteka Kórnicka – „Opowieść o Zamku w Kórniku. Przewodnik”, biogram Jadwigi", url: "https://www.bkpan.poznan.pl/wp-content/uploads/2026/05/PRZEWODNIK-ZAMEK-KORNIK-PL-web.pdf" },
  { title: "PAN Biblioteka Kórnicka – „Ostatnie dzieło Władysława Zamoyskiego. 100 lat Fundacji Zakłady Kórnickie”", url: "https://www.bkpan.poznan.pl/wp-content/uploads/2026/04/FZK-wystawa.pdf" },
];
