# Zestaw na tablet (`zestaw.js`)

Robisz go **tylko wtedy, gdy w głównym folderze pracowni jest plik `cwiczenia.html`** (aplikacja ćwiczeń z modułu 5).
Bez niego pomijasz ten krok, a w podsumowaniu możesz dodać jedno zdanie: „Gdy zbudujesz aplikację ćwiczeń, te same
zadania trafią też na tablet”.

## Co trafia do zestawu

Zadania z karty, które da się zrobić palcem na ekranie. Cztery typy:

| Na karcie | W zestawie |
|---|---|
| Wybór (A–D) | `wybor`: `opcje` i `poprawna` = numer dobrej opcji **od 0** |
| Prawda/fałsz (kilka zdań) | osobne zadanie `prawda_falsz` na każde zdanie: `zdanie`, `poprawna: true/false`; identyfikatory `Z2a`, `Z2b`… |
| Uzupełnij, oblicz (okienko) | `wpisz`: `rodzaj` `liczba` albo `tekst`, `odpowiedzi` = lista dobrych zapisów; kilka okienek = kilka zadań `Z3a`, `Z3b`… |
| Dopasuj | `dopasuj`: `pary` w dobrym połączeniu `[lewa, prawa]`, bez pozycji nadmiarowej |

Pomijasz: zadanie otwarte, zadanie z osią liczbową albo innym rysunkiem, zadanie, którego polecenie bez kartki traci
sens. Zestaw ma co najmniej 4 zadania; gdy wychodzi mniej, nie rób go i powiedz dlaczego.

## Zasady

- `polecenie` krótkie, na ekran: „Wybierz…”, „Wpisz…”, „Połącz…” (nie „Otocz kółkiem”, nie „w okienko”). Ułamek
  zwykłym tekstem: `3/4`; liczba mieszana: `1 1/2`.
- `odpowiedzi` w `wpisz`: wszystkie zapisy, które uznajesz (aplikacja sama wybacza spacje, wielkość liter i przecinek
  zamiast kropki). Ułamek nieskrócony dopisz tylko wtedy, gdy polecenie nie każe skracać.
- `wyjasnienie`: jedno–dwa zdania po błędzie, jak dojść do wyniku (z „Jak pomóc” w odpowiedziach), bez wyniku
  podanego wprost i bez strofowania.
- `wymaganie`: identyfikator z karty. `id` zadania jak na karcie (`Z1`, `Z2a`…).
- Nagłówek: `id` = nazwa folderu sprawy, `tytul` = temat, `klasa`, `minuty` = minuty dziennie z karty dziecka
  (brak: 10), `motyw` = jedno słowo z zainteresowań (np. „dinozaury”; brak: „zwierzęta”).
- **Bez imienia, przezwiska, nazwiska i szkoły dziecka** — zestaw może pójść pod link (`/udostepnij`).

## Plik `materialy/<sprawa>/zestaw.js`

Treść po `window.ZESTAW =` to poprawny JSON (cudzysłowy `"`, bez przecinka po ostatnim elemencie):

```js
window.ZESTAW = {
  "id": "2026-12-18-ulamki-rozgrzewka", "tytul": "Ułamki — rozgrzewka", "klasa": 4, "minuty": 20, "motyw": "dinozaury",
  "zadania": [
    { "id": "Z1", "typ": "wybor", "wymaganie": "MAT-4-6.1.17", "polecenie": "Dinozaur zjadł 3 z 8 kawałków pizzy. Jaką część pizzy zjadł?", "opcje": ["3/8", "5/8", "8/3"], "poprawna": 0, "wyjasnienie": "Mianownik mówi, na ile równych części podzielono pizzę, a licznik, ile z nich wzięto." },
    { "id": "Z2", "typ": "wpisz", "wymaganie": "MAT-4-6.1.19", "polecenie": "Rozszerz ułamek: 3/4 = ?/8. Wpisz licznik.", "rodzaj": "liczba", "odpowiedzi": ["6"], "wyjasnienie": "Mianownik pomnożono przez 2, więc licznik też pomnóż przez 2." },
    { "id": "Z3", "typ": "dopasuj", "wymaganie": "MAT-4-6.1.20", "polecenie": "Połącz liczbę mieszaną z ułamkiem.", "pary": [["1 1/2", "3/2"], ["2 1/4", "9/4"]], "wyjasnienie": "Całości zamień na części: 1 całość to 2/2, 2 całości to 8/4." },
    { "id": "Z4a", "typ": "prawda_falsz", "wymaganie": "MAT-4-6.1.26", "polecenie": "Czy to prawda?", "zdanie": "2/5 jest większe niż 4/5.", "poprawna": false, "wyjasnienie": "Gdy mianowniki są równe, większy jest ułamek z większym licznikiem." }
  ]
};
```

## Lista zestawów `materialy/zestawy.js`

Aplikacja pokazuje dziecku zestawy z tej listy. Pliku nie ma: utwórz go. Dopisz nowy wpis na końcu tablicy, innych
nie zmieniaj ani nie usuwaj:

```js
window.ZESTAWY = [
  { "plik": "materialy/2026-12-18-ulamki-rozgrzewka/zestaw.js", "tytul": "Ułamki — rozgrzewka", "data": "2026-12-18" }
];
```

## Sprawdzenie obu plików (musi wyjść „OK”)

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

Błąd: popraw plik i sprawdź jeszcze raz. Potem otwórz aplikację w przeglądarce systemowej (Mac: `open cwiczenia.html`,
Windows: `Invoke-Item -LiteralPath 'cwiczenia.html'`) i poproś rodzica, żeby wybrał nowy zestaw i zrobił jedno zadanie.
