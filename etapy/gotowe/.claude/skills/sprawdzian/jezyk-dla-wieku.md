# Język i układ wydruku dla wieku

Dotyczy każdego wydruku dla dziecka: karty wyjaśnienia, sprawdzianu, karty ćwiczeń, sprawdzenia pracy i zestawu na
tablet. Przeczytaj część dla klasy dziecka z karty, potem sprawdź w karcie, czy rodzic nie zapisał innych potrzeb
(np. „większe litery”, „krótsze polecenia”): potrzeba z karty jest ważniejsza niż ten plik.

## Wspólne dla wszystkich klas

- Wydruk czyta dziecko samo. Każde zdanie ma być zrozumiałe bez dorosłego obok (w klasach 1–3 rodzic może być obok,
  ale nie powinien musieć tłumaczyć polecenia).
- Jedno polecenie = jedna czynność. Najpierw co zrobić („Oblicz.”, „Zakreśl.”, „Wpisz.”), potem dane.
- Słowa i liczby tylko z wymagania. Termin, którego nie ma w cytacie wymagania ani w poleceniu z lekcji, nie pojawia
  się na kartce.
- Polecenia bez przeczeń i bez podchwytliwych pytań („Które zdanie nie jest fałszywe?” sprawdza czytanie, nie temat).
- Polecenie mówi, jak zaznaczyć odpowiedź: „Otocz kółkiem…”, „Zakreśl…”, „Wpisz w okienko…”, „Połącz linią…”.
- Motyw z karty dziecka (np. dinozaury) w treści zadań: w części zadań, nie we wszystkich, i bez zmyślonych faktów.
  Dinozaur może liczyć jajka; nie podawaj „faktów” o dinozaurach, których nie jesteś pewny.
- Imiona w zadaniach: zwykłe polskie imiona, nigdy przezwisko dziecka z karty.
- Każda informacja potrzebna do zadania jest w zadaniu. Nic nie odsyła do podręcznika ani do innej strony.
- Reguła na kartce (ortografia, interpunkcja, wzór) musi być prawdziwa w brzmieniu, które podajesz. Gdy reguła ma
  wyjątki, pisz „zwykle” i nie dawaj na tej samej kartce wyrazu-wyjątku. Podpowiedź ma pasować do każdego wyrazu
  w zadaniu.
- Fakty, które się zmieniają albo są urzędowe (gatunki chronione, numery alarmowe, przepisy drogowe), tylko
  w brzmieniu z pliku wymagań. Z pamięci ich nie podajesz.
- Ton: spokojny, na „ty”. Bez zdań, że coś jest łatwe albo trudne, i bez straszenia oceną.

## Klasy 1–3 (7–9 lat)

| Co | Zasada |
|---|---|
| Zdania | krótkie, do ok. 10 słów; jedno zdanie = jedna informacja |
| Słowa | z lekcji i z życia dziecka; zamiast nazwy reguły opis zwykłymi słowami („napisz, co robił wczoraj”), chyba że nazwa jest w cytacie wymagania |
| Litery | duże: tekst ok. 15 pt, tytuł ok. 22 pt, odstęp między wierszami 1,5 |
| Miejsce na odpowiedź | dużo: okienka ok. 15 × 10 mm, linie co ok. 11 mm, kratka 7 mm na obliczenia przy każdym zadaniu tekstowym |
| Liczby | małe, dokładnie z zakresu wymagania (np. dodawanie do 20 to do 20) |
| Trudność | jedna trudność w zadaniu; najwyżej jedno zadanie z dwoma działaniami, na końcu |
| Odpowiedź zamknięta | „Otocz kółkiem dobrą odpowiedź.”; 3 możliwości (A, B, C) |
| Sprawdzian | 5–8 zadań, 20–30 minut; kartkówka 3–4 zadania, 10–15 minut |
| Karta ćwiczeń | 6–8 zadań albo tyle, ile zmieści się w czasie z karty dziecka |
| Karta wyjaśnienia | 3–4 kroki, jeden przykład rozwiązany, 1–2 strony; zwykle bez słowniczka |
| Klucz i odpowiedzi | rozwiązanie tak, jak tłumaczy się dziecku na lekcji, np. „6 paczek po 4 soczki: 6 · 4 = 24” |

## Klasy 4–8 (10–15 lat)

| Co | Zasada |
|---|---|
| Zdania | jak w szkolnej klasówce; polecenia w stylu „Oblicz…”, „Zapisz…”, „Oceń prawdziwość zdań…”, „Uzasadnij…” |
| Słowa | termin z wymagania wolno użyć bez wyjaśnienia (na karcie wyjaśnienia: wyjaśnij go raz i używaj konsekwentnie) |
| Litery | tekst ok. 11,5–12 pt, tytuł ok. 17 pt, odstęp 1,4 |
| Miejsce na odpowiedź | linie co ok. 8,5 mm, kratka 5 mm na obliczenia, okienka na krótki wynik |
| Liczby | realistyczne, z jednostkami; wynik „ładny”, gdy liczy się bez kalkulatora |
| Odpowiedź zamknięta | „Zakreśl poprawną odpowiedź.”; 4 możliwości (A–D) |
| Zadanie obliczeniowe | dane, szukane, obliczenie, odpowiedź z jednostką; w kluczu ten sam układ |
| Zadanie otwarte | w kluczu konkretne elementy odpowiedzi, po 1 punkcie za element; ocenia rodzic |
| Sprawdzian | 8–12 zadań, 40–45 minut; kartkówka 4–5 zadań, 15 minut |
| Karta ćwiczeń | 8–12 zadań albo tyle, ile zmieści się w czasie z karty dziecka |
| Karta wyjaśnienia | 3–5 kroków, 1–2 przykłady rozwiązane, najwyżej 3 strony |
| Materiał | tylko szkoła podstawowa, bez treści z liceum, nawet gdy „pasują do tematu” |

## Zapis matematyki bez dodatków

Wydruk nie wczytuje zewnętrznych bibliotek, więc wzory piszesz zwykłym HTML:

- ułamek zwykły: element `<span class="ul"><span>3</span><span>4</span></span>` ze stylu wzoru wydruku (licznik
  nad kreską, mianownik pod nią; okienko do wpisania: `<span class="okienko male"></span>` zamiast liczby); w zwykłym
  zdaniu wolno też „3/4”, a na tablecie (`zestaw.js`) tylko „3/4”;
- mnożenie `·`, dzielenie `:`, minus `−`, potęga `<sup>2</sup>`, indeks `<sub>2</sub>`, stopnie `°`, kąt `∢ABC`;
- liczby dziesiętne z przecinkiem (`2,5`), tysiące ze spacją nierozdzielającą (`12&nbsp;500`);
- jednostki zawsze, zwykłym tekstem: `5 m/s`, `3 kg`, `20 cm²`.

Rysunki tylko proste: okienka, oś liczbowa, prostokąt podzielony na części (do ułamków), tabelka. Gdy zadanie
potrzebuje rysunku, którego nie da się zrobić tak prosto (figura z kątami, wykres), powiedz to rodzicowi i zaproponuj
inne zadanie z tego samego wymagania.
