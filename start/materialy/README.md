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

Aplikacja ćwiczeń (`cwiczenia.html` w głównym folderze pracowni) czyta zestawy w stałym układzie. Ten układ wspólnie
czytają `/cwiczenia`, `/powtorka`, `/udostepnij` i aplikacja, więc go nie zmieniaj. Zestaw leży obok wydruku tej
samej sprawy: `materialy/<sprawa>/zestaw.js`.

```js
window.ZESTAW = {
  id: "2026-12-18-ulamki-rozgrzewka", tytul: "Ułamki — rozgrzewka", klasa: 4, minuty: 10, motyw: "dinozaury",
  zadania: [
    { id: "Z1", typ: "wybor", wymaganie: "MAT-4-6.1.17", polecenie: "…", opcje: ["…", "…", "…"], poprawna: 1, wyjasnienie: "…" },
    { id: "Z2", typ: "wpisz", wymaganie: "…", polecenie: "…", rodzaj: "liczba", odpowiedzi: ["3/4"], wyjasnienie: "…" },
    { id: "Z3", typ: "dopasuj", wymaganie: "…", polecenie: "…", pary: [["…", "…"], ["…", "…"]], wyjasnienie: "…" },
    { id: "Z4", typ: "prawda_falsz", wymaganie: "…", polecenie: "…", zdanie: "…", poprawna: true, wyjasnienie: "…" }
  ]
};
```

- `id`: data i temat, tak jak nazwa folderu sprawy. `minuty`: po tym czasie aplikacja proponuje przerwę. `motyw`:
  zainteresowania z karty dziecka.
- Typy zadań: `wybor` (`poprawna` to numer opcji od 0), `wpisz` (`rodzaj`: `liczba` albo `tekst`; `odpowiedzi` to
  lista dopuszczalnych zapisów, np. `["3/4", "0,75"]`), `dopasuj` (`pary`: lewa i prawa strona; aplikacja miesza
  prawe), `prawda_falsz` (`poprawna`: `true` albo `false`).
- `wyjasnienie`: jedno–dwa zdania, które dziecko zobaczy po błędzie. Bez gotowej odpowiedzi w pierwszym zdaniu.
- Do zestawu idą tylko zadania, które da się zrobić na tablecie (bez rysowania i bez długiego pisania).
- W zestawie nie ma imienia ani przezwiska dziecka: imię dziecko wpisuje na tablecie.

Lista zestawów do wyboru w aplikacji: `materialy/zestawy.js`. Nowy zestaw dopisuj na końcu listy:

```js
window.ZESTAWY = [
  { plik: "materialy/2026-12-18-ulamki-rozgrzewka/zestaw.js", tytul: "Ułamki — rozgrzewka", data: "2026-12-18" }
];
```
