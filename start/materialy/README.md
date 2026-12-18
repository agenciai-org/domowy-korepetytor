Tu Claude zapisuje wydruki: sprawdziany z kluczem, karty wyjaśnienia, karty ćwiczeń i sprawdzenia prac. Każda sprawa
ma osobny folder z datą i tematem, więc nic się nie nadpisuje.

## Dla Claude'a: układ wydruków

Jedna sprawa = jeden nowy folder `materialy/RRRR-MM-DD-<temat>/` (temat małymi literami, bez polskich liter i spacji,
np. `materialy/2026-12-18-ulamki/`). Gdy folder o tej nazwie już jest, dodaj na końcu `-2`, `-3`. Sprawdzenie pracy
(`sprawdzenie.html`) trafia do folderu wydruku, który dziecko wypełniło. Starych wydruków nie nadpisujesz.

| Plik | Co | Polecenie |
|---|---|---|
| `sprawdzian.html` | dla dziecka: nagłówek (temat, klasa, czas, „Imię: ……” do wpisania ręcznie; imienia w pliku nie ma), zadania z numerami `Z1`, `Z2`… i miejscem na odpowiedź (okienka, linie, kratka), punkty przy zadaniu | `/sprawdzian` |
| `klucz.html` | dla rodzica: odpowiedź, schemat punktów (za co ile; stały, bez punktacji uznaniowej tam, gdzie się da), wymaganie (identyfikator + „po ludzku”), typowy błąd | `/sprawdzian` |
| `kontrola.md` | raport kontroli: odpowiedzi sprawdzającego, zgodność z kluczem, co poprawiono albo co wypadło | `/sprawdzian`, `/cwiczenia`, `/wytlumacz` |
| `karta-wyjasnienia.html` + `odpowiedzi.html` | wyjaśnienie dla dziecka + odpowiedzi i wskazówki dla rodzica | `/wytlumacz` |
| `karta-cwiczen.html` + `odpowiedzi.html` | ćwiczenia od łatwych do trudniejszych + odpowiedzi | `/cwiczenia` |
| `sprawdzenie.html` | wynik pracy ze zdjęcia: część dla dziecka (co dobrze, co poprawić, bez punktów za decyzje rodzica) i część „Tylko dla rodzica” (punkty, luki, do decyzji) | `/sprawdz-prace` |
| `zestaw.js` | ten sam materiał jako zestaw na tablet (od modułu 5) | `/cwiczenia`, `/powtorka` |

Zasady każdego wydruku:

- Plik HTML samodzielny: style w środku (`<style>`), czcionki systemowe, bez zewnętrznych skryptów, czcionek
  i obrazów z internetu. Rysunki tylko proste, w HTML/CSS albo SVG w pliku.
- Druk na A4: reguły `@page { size: A4; }` i `@media print`; zadanie nie łamie się między stronami
  (`break-inside: avoid`); nic nie wychodzi za margines.
- Każde zadanie ma numer (`Z1`, `Z2`…) i wymaganie z `wiedza/`. Na kartce dziecka identyfikatorów wymagań nie ma:
  są w kluczu albo w odpowiedziach.
- Wydruk dla dziecka nie ma imienia, nazwiska ani szkoły; ma pole „Imię: ……” do wpisania ręcznie.
- Odpowiedzi są zawsze w osobnym pliku dla rodzica, nigdy na kartce dziecka.
- Wzory wydruków są w folderach poleceń (`.claude/skills/<polecenie>/wzor-*.html`), zasady języka dla wieku
  w `jezyk-dla-wieku.md` obok.

Gotowy wydruk otwórz w przeglądarce systemowej (Mac: `open materialy/<folder>/<plik>.html`, Windows:
`Invoke-Item -LiteralPath 'materialy\<folder>\<plik>.html'`). Druk i PDF: Ctrl+P (Mac: Cmd+P).

## Dla Claude'a: zestaw na tablet (od modułu 5)

Zestaw to te same zadania co na karcie ćwiczeń, zapisane tak, żeby dziecko mogło je rozwiązać w aplikacji
`cwiczenia.html` (główny folder pracowni). Zestaw zapisują polecenia `/cwiczenia` (od etapu gotowe) i `/powtorka`;
aplikacja tylko go czyta. Ten układ wspólnie czytają `/cwiczenia`, `/powtorka`, `/udostepnij` i aplikacja, więc go nie
zmieniaj; to jedyny opis układu zestawu w pracowni. Przykładowy zestaw z etapu „gotowe” (`/przywroc-etap gotowe`):
`materialy/przyklad-ulamki-rozgrzewka/zestaw.js`. Zestawy rodzica mają foldery z datą, jak wydruki, np.
`materialy/2026-12-18-ulamki-rozgrzewka/`.

### Gdzie leży

- `materialy/<sprawa>/zestaw.js` – w tym samym folderze co `karta-cwiczen.html` tej sprawy, np.
  `materialy/2026-12-18-ulamki-rozgrzewka/zestaw.js`; nazwa folderu bez polskich liter i spacji;
- `materialy/zestawy.js` – lista zestawów, z której dziecko wybiera (najnowszy na górze).

Po zapisaniu nowego zestawu dopisz go do listy (nie usuwaj starych pozycji):

```js
window.ZESTAWY = [
  { "plik": "materialy/2026-12-18-ulamki-rozgrzewka/zestaw.js", "tytul": "Ułamki — rozgrzewka", "data": "2026-12-18" }
];
```

`plik` to ścieżka od głównego folderu pracowni, zawsze `materialy/…/zestaw.js` (aplikacja nie otworzy pliku spoza
`materialy/`). Jeden zestaw można też otworzyć wprost: `cwiczenia.html#zestaw=materialy/<sprawa>/zestaw.js`.

### Układ pliku

Plik zaczyna się od `window.ZESTAW = `, potem jest poprawny JSON (podwójne cudzysłowy, bez przecinka po ostatniej
pozycji, `true`/`false` i liczby bez cudzysłowów), a na końcu średnik. Na górze może być komentarz `//`.

```js
window.ZESTAW = {
  "id": "2026-12-18-ulamki-rozgrzewka",
  "tytul": "Ułamki — rozgrzewka",
  "klasa": 4,
  "minuty": 10,
  "motyw": "dinozaury",
  "zadania": [ … ]
};
```

| Pole | Co to | Uwagi |
|---|---|---|
| `id` | nazwa zestawu | taka jak folder sprawy; trafia do wyników dla rodzica |
| `tytul` | tytuł na kafelku i na starcie | krótki, dla dziecka |
| `klasa` | klasa dziecka | liczba |
| `minuty` | po ilu minutach przerwa | jak „ile minut dziennie” z karty dziecka; brak = 10 |
| `motyw` | zainteresowanie z karty dziecka | „dinozaury” = maskotka-dinozaur; każdy inny = maskotka-gwiazdka |
| `zadania` | lista zadań | 5–12 zadań, od łatwych do trudniejszych; mniej niż 5: zestawu nie rób i powiedz dlaczego |

### Zadania

Każde zadanie ma: `id` (`Z1`, `Z2`… jak na karcie ćwiczeń; zadanie z karty rozbite na kilka: `Z2a`, `Z2b`…), `typ`, `wymaganie` (identyfikator z `wiedza/`, np.
`MAT-4-6.1.19`), `polecenie` i `wyjasnienie`. Do tego pola swojego typu:

**`wybor`** – jedna dobra odpowiedź z kilku; `poprawna` to numer opcji liczony **od 0** (pierwsza opcja = 0).

```js
{ "id": "Z1", "typ": "wybor", "wymaganie": "MAT-4-6.1.17",
  "polecenie": "Ciasto pokrojono na 8 równych kawałków. Dinozaur zjadł 3. Jaką część ciasta zjadł?",
  "opcje": ["3/5", "3/8", "5/8"], "poprawna": 1,
  "wyjasnienie": "Pod kreską piszemy, na ile kawałków pokrojono ciasto, a nad kreską, ile zjadł." }
```

**`wpisz`** – dziecko wpisuje liczbę albo krótki tekst; `rodzaj`: `"liczba"` albo `"tekst"`; `odpowiedzi` to lista
wszystkich dopuszczalnych zapisów.

```js
{ "id": "Z3", "typ": "wpisz", "wymaganie": "MAT-4-6.1.19",
  "polecenie": "Skróć ułamek 6/8 tak bardzo, jak się da. Wpisz wynik jako ułamek, np. 1/2.",
  "rodzaj": "liczba", "odpowiedzi": ["3/4"],
  "wyjasnienie": "Znajdź liczbę, przez którą dzielą się i 6, i 8. Podziel przez nią obie liczby." }
```

Aplikacja nie zwraca uwagi na odstępy, wielkie litery, kropkę na końcu, przecinek albo kropkę w liczbie
(„0,5” = „0.5”, „4,0” = „4”), odstępy w ułamku („3 / 4” = „3/4”) ani na znak „½”. **Nie liczy** za dziecko:
„6/8” nie jest dobrą odpowiedzią na „3/4”, dopóki nie ma go w `odpowiedzi`. Polskie litery mają znaczenie
(„lodz” to nie „łódź”). Gdy odpowiedź może mieć kilka form (np. „0,5” i „1/2”, „pół”), wpisz wszystkie dobre.
W poleceniu powiedz, w jakiej postaci wpisać wynik („wpisz samą liczbę”, „wpisz ułamek”).

**`dopasuj`** – pary do połączenia; aplikacja miesza prawą kolumnę. Elementy w kolumnie nie mogą się powtarzać;
2–6 par, krótkie napisy.

```js
{ "id": "Z4", "typ": "dopasuj", "wymaganie": "MAT-4-6.1.17",
  "polecenie": "Połącz w pary słowo i ułamek.",
  "pary": [["połowa", "1/2"], ["ćwierć", "1/4"], ["trzy czwarte", "3/4"]],
  "wyjasnienie": "Liczba pod kreską mówi, na ile równych części dzielimy całość." }
```

**`prawda_falsz`** – zdanie do oceny; `poprawna`: `true` (prawda) albo `false` (fałsz), bez cudzysłowów.

```js
{ "id": "Z7", "typ": "prawda_falsz", "wymaganie": "MAT-4-6.1.26",
  "polecenie": "Czy to prawda?", "zdanie": "2/9 to więcej niż 5/9.", "poprawna": false,
  "wyjasnienie": "Gdy liczby pod kreską są takie same, większy jest ułamek z większą liczbą nad kreską." }
```

### Jak pisać treść

- Każde zadanie ma wymaganie z `wiedza/`; zadanie bez wymagania nie powstaje. Zakres i język jak na karcie ćwiczeń
  (`jezyk-dla-wieku.md`), motyw z karty dziecka.
- Ułamki zapisuj „3/4”, liczby mieszane „1 3/4”, ułamek z brakującą liczbą „?/9” – aplikacja narysuje je jak
  w zeszycie.
- `wyjasnienie`: 1–3 krótkie zdania, **jak dojść** do odpowiedzi, bez podawania samej odpowiedzi – dziecko czyta je
  po pierwszym błędzie i ma drugą próbę. Dobrą odpowiedź aplikacja pokaże sama po drugim błędzie. Przy `prawda_falsz`
  i przy `wybor` z dwiema opcjami jest jedna próba, więc wyjaśnienie może już mówić, dlaczego tak jest.
- `wybor`: 3–4 opcje, błędne opcje z typowych błędów (z `wiedza/`), kolejność opcji różna w kolejnych zadaniach.
- Zadania, których nie da się zrobić na tablecie (rysunek, zapis działania, dłuższa odpowiedź), zostają tylko na
  karcie ćwiczeń.
- Klucz z karty ćwiczeń i zestaw muszą się zgadzać: te same identyfikatory, te same dobre odpowiedzi, sprawdzone przez
  sprawdzającego.
- **W zestawie nie ma danych dziecka:** żadnego imienia, przezwiska, nazwiska, szkoły ani wyników. Zestaw może trafić
  pod publiczny link (`/udostepnij`); imię dziecko wpisuje samo na tablecie i zostaje ono tylko na tym urządzeniu.
- W treści nie używaj napisów `</script` ani `<!--`: w pliku pod link (`/udostepnij`) zamknęłyby kod strony.

### Zestaw z gotowej karty ćwiczeń

Tak powstaje każdy zestaw: z karty ćwiczeń (`/cwiczenia`, `/powtorka`), także ze starszej karty, którą rodzic chce
dać na tablet („zrób z tej karty zestaw na tablet”). Karta: `materialy/<sprawa>/karta-cwiczen.html`, dobre
odpowiedzi: `odpowiedzi.html` w tym samym folderze, zestaw: `zestaw.js` też tam.

| Na karcie | W zestawie |
|---|---|
| Wybór (A–D) | `wybor`: `opcje` i `poprawna` = numer dobrej opcji **od 0** |
| Prawda/fałsz (kilka zdań) | osobne zadanie `prawda_falsz` na każde zdanie: `Z2a`, `Z2b`… |
| Uzupełnij, oblicz (okienko) | `wpisz`: `rodzaj` `liczba` albo `tekst`; kilka okienek = kilka zadań `Z3a`, `Z3b`… |
| Dopasuj | `dopasuj`: `pary` w dobrym połączeniu `[lewa, prawa]`, bez pozycji nadmiarowej |

- Pomijasz: zadanie otwarte, zadanie z osią liczbową albo innym rysunkiem, zadanie, którego polecenie bez kartki
  traci sens.
- Dobre odpowiedzi bierzesz z `odpowiedzi.html`, nie liczysz ich od nowa. Zadanie, które przy kontroli wypadło albo
  czeka na decyzję rodzica (`kontrola.md`), do zestawu nie idzie.
- `polecenie` krótkie, na ekran: „Wybierz…”, „Wpisz…”, „Połącz…” (nie „Otocz kółkiem”, nie „w okienko”); powiedz,
  w jakiej postaci wpisać wynik. `wyjasnienie` z „Jak pomóc” w odpowiedziach, bez wyniku podanego wprost.
- Nagłówek: `id` = nazwa folderu sprawy, `tytul` = temat z karty, `klasa` i `minuty` z karty dziecka w `CLAUDE.md`
  (brak minut: 10), `motyw` = jedno słowo z zainteresowań (brak: „zwierzęta”).
- `zestaw.js` już jest w folderze karty: nie nadpisuj go; zapytaj, czy zrobić nową wersję (`zestaw-2.js`).
- Karta bez `kontrola.md` (zrobiona bez sprawdzającego): powiedz rodzicowi, że zestaw nie był niezależnie sprawdzony.

### Sprawdzenie zestawu

Po zapisaniu sprawdź oba pliki; ma wyjść „OK” przy każdym (blok tylko czyta pliki):

Mac:

```sh
for F in "materialy/<sprawa>/zestaw.js" materialy/zestawy.js; do
osascript -l JavaScript -e 'ObjC.import("Foundation"); function run(a) { var t = $.NSString.stringWithContentsOfFileEncodingError(a[0], 4, null).js; var j = JSON.parse(t.replace(/^[\s\S]*?window\.ZESTAWY?\s*=\s*/, "").replace(/;\s*$/, "")); return "OK: " + a[0] + " (" + (j.zadania || j).length + ")"; }' "$F"
done
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
foreach ($f in 'materialy\<sprawa>\zestaw.js', 'materialy\zestawy.js') {
  $t = [IO.File]::ReadAllText((Join-Path (Get-Location).Path $f), [Text.Encoding]::UTF8)
  $j = $t -replace '^[\s\S]*?window\.ZESTAWY?\s*=\s*', '' -replace ';\s*$', ''
  if ($j -match ',\s*[\]}]') { "BLAD: $f przecinek przed ] albo }"; continue }
  try { $null = $j | ConvertFrom-Json -ErrorAction Stop; "OK: $f" } catch { "BLAD: $f $($_.Exception.Message)" }
}
```

Błąd: popraw plik i sprawdź jeszcze raz. Potem otwórz `cwiczenia.html` w przeglądarce systemowej (Mac: `open
cwiczenia.html`, Windows: `Invoke-Item -LiteralPath 'cwiczenia.html'`; nie w podglądzie aplikacji Claude) i poproś
rodzica, żeby wybrał nowy zestaw i zrobił jedno zadanie. Zadanie z błędem w pliku (np. brak opcji, `poprawna` poza
listą, nieznany typ, powtórzony element w parach) aplikacja pomija; w ekranie „Dla rodzica” jest wtedy lista
pominiętych zadań z powodem – popraw je w pliku.

### Jeden plik do udostępnienia (`/udostepnij`)

Pod link idzie jeden plik HTML: `cwiczenia.html`, w którym
1. znacznik `<link rel="stylesheet" href="aplikacja/wyglad.css">` zamieniamy na `<style>` z treścią `aplikacja/wyglad.css`;
2. znacznik `<script src="aplikacja/silnik.js"></script>` zamieniamy na dwa: najpierw `<script>` z treścią
   `zestaw.js` tej sprawy, potem `<script>` z treścią `aplikacja/silnik.js`.

Gdy zestaw jest w pliku, aplikacja nie szuka `materialy/zestawy.js` i chowa „Inne ćwiczenia”. Pod linkiem pamięć
przeglądarki zwykle nie działa: aplikacja pyta o imię przy każdym otwarciu, a „Kopiuj wyniki” pokazuje zaznaczony tekst
do skopiowania (zapas: zrzut ekranu tabeli).

### Wyniki z tabletu

„Dla rodzica” → „Kopiuj wyniki” daje tekst w stałym układzie, jedna linia na zadanie:

```
Z3 | MAT-4-6.1.19 | dobrze za 2. razem | odpowiedzi dziecka: 1) 4/6; 2) 3/4
Z5 | MAT-4-6.1.27 | błąd | odpowiedzi dziecka: 1) 5/14; 2) 6/7 | dobra odpowiedź: 5/7
```

Wynik: `dobrze za 1. razem`, `dobrze za 2. razem` (po wyjaśnieniu), `błąd` (dwie złe próby albo zła przy jednej
próbie) albo `nie zrobione` (np. po przerwie). Rodzic wkleja ten tekst Claude'owi w pracowni z prośbą o zapis
w historii; wpis w `historia/` idzie tak samo jak wynik pracy z kartki (`historia/README.md`), a „dobrze za 2. razem”
trafia do uwag jako „z podpowiedzią”.
