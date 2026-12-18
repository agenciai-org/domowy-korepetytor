# Kontrola wydruku przez sprawdzającego

Ten sam sposób dla sprawdzianu (`sprawdzian.html` + `klucz.html`) i karty ćwiczeń (`karta-cwiczen.html` +
`odpowiedzi.html`). Najwyżej **dwie rundy**: pełna i ponowna tylko dla poprawionych zadań. Trzeciej nie ma.

## Zanim zlecisz

- Wydruk i klucz są zapisane. Klucz napisałeś **przed** kontrolą: nie poprawiasz go „pod sprawdzającego”.
- Rozwiąż każde zadanie jeszcze raz sam, od zera, i porównaj z kluczem. Suma punktów na kartce i w kluczu ta sama.
- Przejrzyj zasady z `rodzaje-zadan.md` („Zasady, które wyszły z praktyki”): jedna dobra odpowiedź, żadne zadanie
  nie zdradza innego, polecenie mówi, jak zaznaczyć odpowiedź.

## Czy jest sprawdzający

Sprawdź, czy jest plik `.claude/agents/sprawdzajacy.md` w pracowni.
- **Jest:** zleć kontrolę (niżej).
- **Nie ma:** nie udawaj kontroli i nie rozwiązuj „za niego”. W kluczu wstaw ramkę „Ten wydruk nie był niezależnie
  sprawdzony” (komentarz na końcu wzoru klucza), nie twórz `kontrola.md` i powiedz rodzicowi wprost: wydruk nie
  był sprawdzony przez drugiego Claude'a; sprawdzającego doda `/przywroc-etap 2` albo prośba z lekcji M02-L03.

## Runda 1

Uruchom podagenta `sprawdzajacy` (narzędzie Agent, nie w tle: zaczekaj na jego wynik w tej samej odpowiedzi). On
nie widzi tej rozmowy, więc podaj mu wszystko wprost, **bez żadnej odpowiedzi ani wskazówki**:

> Praca 1: rozwiąż wydruk. Wydruk: `materialy/<sprawa>/sprawdzian.html`. Plik wymagań: `wiedza/<plik>.md`.
> Klasa: 4. Nie otwieraj `klucz.html`, `odpowiedzi.html`, `kontrola.md` ani `zestaw.js`. Zwróć wynik w swoim
> stałym układzie.

Porównaj jego tabelę z kluczem, zadanie po zadaniu:
- **Zgodne:** ta sama wartość (zapis może się różnić: `0,5` i `1/2`, chyba że polecenie każe podać postać).
- **Rozbieżne:** inna odpowiedź **albo** uwaga sprawdzającego (niejasne, dwie dobre odpowiedzi, poza wymaganiami,
  za trudne, zdradza inne zadanie, brak miejsca) — także wtedy, gdy odpowiedź zgadza się z kluczem.

Przy każdej rozbieżności policz zadanie trzeci raz, krok po kroku, i ustal, kto ma rację i dlaczego.
- Błąd w kluczu: popraw klucz (i rozwiązanie w kluczu).
- Polecenie niejasne albo dwie dobre odpowiedzi (najczęstsza przyczyna): popraw polecenie albo wymień opcję.
- Sprawdzający się pomylił, a zadanie jest jasne: niczego nie zmieniaj, zapisz to w `kontrola.md`.
- Zadanie poza wymaganiami albo za trudne: wymień je na zadanie z wymagań albo usuń.

Poprawiaj zawsze oba pliki naraz (kartka i klucz) i pilnuj sumy punktów.

## Runda 2 (tylko gdy coś poprawiłeś)

Nowe wywołanie sprawdzającego z tym samym zleceniem i dopiskiem: „Rozwiąż tylko zadania: Z4, Z6”. Nadal
rozbieżne: **zadanie wypada** z kartki i z klucza (kolejne zadania przenumeruj, popraw sumę punktów), a w kluczu,
w ramce „Do decyzji rodzica”, napisz jednym zdaniem, co to było za zadanie i w czym kłopot. Rodzic zdecyduje,
czy je dopisać ręcznie.

## Plik `kontrola.md` (w folderze wydruku)

```markdown
# Kontrola: <sprawa> (<RRRR-MM-DD>)

Sprawdzający dostał: <wydruk>, <plik wymagań>, klasa <n>. Klucza nie dostał.

## Runda 1
| Zadanie | Klucz | Sprawdzający | Wynik | Uwaga sprawdzającego |
|---|---|---|---|---|
| Z1 | B | B | zgodne | — |
| Z4 | 3/4 | 6/8 | rozbieżne | dwie dobre odpowiedzi, polecenie nie każe skracać |

## Co zmieniono
- Z4: dopisane „w najprostszej postaci” (dwie dobre odpowiedzi).

## Runda 2
| Zadanie | Klucz | Sprawdzający | Wynik | Uwaga |
|---|---|---|---|---|
| Z4 | 3/4 | 3/4 | zgodne | — |

## Wypadło
- nic (albo: dawne Z6, „…”, rozbieżne po dwóch rundach; numery od Z7 przesunięte o jeden)

## Wynik
Zgodnych: 8 z 8. Do decyzji rodzica: Z7 (zadanie otwarte).
```

Na koniec uzupełnij w kluczu ramkę „Kontrola” jednym–dwoma zdaniami z sekcji „Wynik” i „Co zmieniono”.
