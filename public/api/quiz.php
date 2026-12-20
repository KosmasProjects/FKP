<?php
/*
 * Quiz o Jadwidze Zamoyskiej – zapis odpowiedzi i statystyki (bez bazy danych).
 *
 * POST /api/quiz.php  {"action":"submit", "round":"przed|po|otwarty", "code":"037", "klass":"3b",
 *                      "answers":{"1":"C",...}, "seconds":212}
 *   → zapisuje jedną linię JSON w pliku zamoyska.jsonl i zwraca wynik
 *     (w rundzie „przed” bez wyniku i klucza – zgodnie z metodą badania przyrostu wiedzy).
 * POST /api/quiz.php  {"action":"stats", "password":"…"}
 *   → wszystkie zapisane odpowiedzi (do strony /quiz-zamoyska/statystyki).
 *
 * Dane leżą poza public_html (domains/<domena>/quiz-dane/), a gdy tam nie da się pisać –
 * w api/quiz-dane/ zablokowanym przez .htaccess. Hasło do statystyk: plik api/quiz-config.php,
 * który workflow GitHuba tworzy z sekretu QUIZ_PASSWORD (nie ma go w repozytorium).
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

const QUIZ_ID = 'zamoyska';
const LETTERS = ['A', 'B', 'C', 'D'];
const ROUNDS = ['przed', 'po', 'otwarty'];
// Indeks poprawnej odpowiedzi (0 = A) dla pytań 1–20.
const QUIZ_KEY = [2,0,3,1,2,0,3,1,2,0,1,3,2,0,3,1,2,0,1,3];
const QUIZ_COMMENTS = [
    1 => "Choć kojarzymy ją z Wielkopolską, Jadwiga przyszła na świat w Warszawie 4 lipca 1831 roku.",
    2 => "Powstanie listopadowe rozpoczęło się w 1830 roku. Gdy urodziła się Jadwiga, walki nadal trwały.",
    3 => "Ojcem Jadwigi był Tytus Działyński. Jan Działyński, którego nazwisko także pojawia się w historii zamku, był jej bratem.",
    4 => "Tytus zbierał książki i rękopisy dokumentujące dzieje Polski. Jego kolekcja dała początek Bibliotece Kórnickiej.",
    5 => "Władysław Zamoyski był bratem matki Jadwigi, Gryzeldy Celestyny z Zamoyskich Działyńskiej.",
    6 => "Określenie pochodziło od stopnia wojskowego męża. Warto zapytać uczniów, czego ten tytuł nie mówi o samej Jadwidze.",
    7 => "W Paryżu Zamoyscy działali w środowisku polskiej emigracji skupionej wokół Hotelu Lambert.",
    8 => "Jadwiga znała turecki i perski. Biblioteka Kórnicka przechowuje nawet jej notatki do nauki tureckiego.",
    9 => "Znajomość języków przydawała się Jadwidze przy tłumaczeniach i prowadzeniu korespondencji politycznej.",
    10 => "Zamoyscy mieli dwóch synów, Władysława i Witolda, oraz dwie córki. Po śmierci pierwszej Marii drugiej nadano to samo imię.",
    11 => "Nazwa Szkoły Domowej Pracy Kobiet podkreślała, że prowadzenie domu wymaga wiedzy, organizacji i praktyki.",
    12 => "Szkoła rozpoczęła działalność w Kórniku. Uczniowie mogą zaznaczyć na mapie początek i koniec jej wędrówki.",
    13 => "Już w 1882 roku Jadwiga opisywała w listach, jak trudno było ustalić rozkład zajęć i podzielić obowiązki między uczennice.",
    14 => "Szkoła przyjmowała dziewczęta z różnych środowisk. Co wspólna praca mogła zmienić w ich wzajemnych relacjach?",
    15 => "W liście do Claire Wallon Jadwiga połączyła krzyż z modlitwą, kądziel z pracą, a książkę z nauką.",
    16 => "Obok pracy w kuchni czy ogrodzie w programie znalazły się rachunki, historia Polski, kaligrafia i śpiew.",
    17 => "Władze pruskie wysiedlały osoby bez pruskiego obywatelstwa. Jadwiga miała obywatelstwo francuskie.",
    18 => "Od 1891 roku szkoła działała w Kuźnicach. Między wyjazdem z Kórnika a przeprowadzką pod Tatry minęło kilka lat.",
    19 => "W książce „O wychowaniu” Jadwiga przedstawiła swoje poglądy pedagogiczne. Pisała również wspomnienia.",
    20 => "Szkoła miała zmieniać społeczeństwo przez rozwijanie umiejętności uczennic. Czy to wystarczy, by ocenić skuteczność protestu?",
];

function reply($status, $data)
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function data_file()
{
    $outside = dirname(__DIR__, 2) . '/quiz-dane';
    $inside = __DIR__ . '/quiz-dane';
    foreach ([$outside, $inside] as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }
        if (is_dir($dir) && is_writable($dir)) {
            if ($dir === $inside && !file_exists($dir . '/.htaccess')) {
                @file_put_contents($dir . '/.htaccess', "Require all denied\nDeny from all\n");
            }
            return $dir . '/' . QUIZ_ID . '.jsonl';
        }
    }
    return null;
}

function clean_text($value, $max)
{
    $value = is_string($value) ? trim($value) : '';
    $value = preg_replace('/[^\p{L}\p{N} ._\-\/]/u', '', $value);
    return mb_substr($value, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['error' => 'Tylko POST']);
}
$raw = file_get_contents('php://input', false, null, 0, 8192);
$body = json_decode($raw, true);
if (!is_array($body)) {
    reply(400, ['error' => 'Nieprawidłowe dane']);
}

$action = isset($body['action']) ? $body['action'] : '';

if ($action === 'submit') {
    $round = in_array(isset($body['round']) ? $body['round'] : '', ROUNDS, true) ? $body['round'] : 'otwarty';
    $answers = [];
    $score = 0;
    $given = isset($body['answers']) && is_array($body['answers']) ? $body['answers'] : [];
    for ($i = 1; $i <= count(QUIZ_KEY); $i++) {
        $letter = isset($given[(string) $i]) ? $given[(string) $i] : null;
        $letter = in_array($letter, LETTERS, true) ? $letter : null;
        $answers[(string) $i] = $letter;
        if ($letter !== null && array_search($letter, LETTERS, true) === QUIZ_KEY[$i - 1]) {
            $score++;
        }
    }
    $record = [
        't' => gmdate('c'),
        'round' => $round,
        'code' => clean_text(isset($body['code']) ? $body['code'] : '', 12),
        'klass' => clean_text(isset($body['klass']) ? $body['klass'] : '', 20),
        'answers' => $answers,
        'score' => $score,
        'seconds' => max(0, min(3600, (int) (isset($body['seconds']) ? $body['seconds'] : 0))),
    ];
    $file = data_file();
    if ($file === null || file_put_contents($file, json_encode($record, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX) === false) {
        reply(500, ['error' => 'Nie udało się zapisać odpowiedzi']);
    }
    if ($round === 'przed') {
        reply(200, ['saved' => true, 'round' => $round]);
    }
    $key = [];
    foreach (QUIZ_KEY as $i => $index) {
        $key[(string) ($i + 1)] = ['answer' => LETTERS[$index], 'comment' => QUIZ_COMMENTS[$i + 1]];
    }
    reply(200, ['saved' => true, 'round' => $round, 'score' => $score, 'max' => count(QUIZ_KEY), 'key' => $key]);
}

if ($action === 'stats') {
    $configFile = __DIR__ . '/quiz-config.php';
    $config = file_exists($configFile) ? include $configFile : null;
    if (!is_array($config) || empty($config['password_hash'])) {
        reply(503, ['error' => 'Statystyki nie są jeszcze skonfigurowane (brak sekretu QUIZ_PASSWORD w GitHubie).']);
    }
    $password = isset($body['password']) && is_string($body['password']) ? $body['password'] : '';
    if (!password_verify($password, $config['password_hash'])) {
        sleep(2);
        reply(403, ['error' => 'Nieprawidłowe hasło']);
    }
    $file = data_file();
    $records = [];
    if ($file !== null && file_exists($file)) {
        foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
            $row = json_decode($line, true);
            if (is_array($row)) {
                $records[] = $row;
            }
        }
    }
    $key = [];
    foreach (QUIZ_KEY as $i => $index) {
        $key[(string) ($i + 1)] = ['answer' => LETTERS[$index], 'comment' => QUIZ_COMMENTS[$i + 1]];
    }
    reply(200, ['records' => $records, 'key' => $key]);
}

reply(400, ['error' => 'Nieznana akcja']);
