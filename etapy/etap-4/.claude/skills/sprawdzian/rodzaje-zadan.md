# Rodzaje zadań: jak wyglądają na kartce i jak je punktować

Ten sam plik obowiązuje sprawdzian i kartę ćwiczeń (na karcie nie ma punktów). Kawałki HTML są niżej („Zapis
w HTML”) i we wzorach wydruku. Kolumna „W kluczu” to zapis odpowiedzi, którego używają klucz, odpowiedzi do karty,
sprawdzający i `/sprawdz-prace`.

| Rodzaj | Na kartce | W kluczu | Punkty |
|---|---|---|---|
| **Wybór** | polecenie i opcje (klasy 1–3: A–C, „Otocz kółkiem dobrą odpowiedź”; 4–8: A–D, „Zakreśl poprawną odpowiedź”) | `B` | 1 p. |
| **Prawda/fałsz** | tabela: zdanie, P, F; „Otocz kółkiem P albo F” | `P; F; P` | 1 p. za każde zdanie |
| **Uzupełnij** | okienka w zdaniu, w działaniu albo w ułamku | `2; 56` (od lewej, z góry) | 1 p. za każde okienko |
| **Dopasuj** | dwie kolumny, kreska na literę przy numerze | `1C; 2A; 3B` | 1 p. za każdą parę |
| **Oblicz z okienkiem** | treść, kratka na obliczenia, zdanie odpowiedzi z okienkiem | `3; 9` | 1 p. za każde okienko |
| **Krótka odpowiedź** | jedna linia na słowo albo liczbę | `Wisła` | 1 p. |
| **Otwarte** (najwyżej jedno) | 2–4 linie; „Wyjaśnij…”, „Napisz zdanie…” | wzorcowa odpowiedź + kryteria | po 1 p. za element z kryteriów; **ocenia rodzic** |

## Zasady, które wyszły z praktyki

- **Jedna dobra odpowiedź.** Zanim wpiszesz zadanie, poszukaj drugiej dobrej odpowiedzi: drugiej opcji, innego
  słowa do luki, ułamka nieskróconego (`6/8` obok `3/4`), dwóch kolejności. Znajdziesz: zmień polecenie („zapisz
  w najprostszej postaci”, „słowa z nawiasu”) albo rodzaj zadania.
- **Stały schemat punktów, bez punktacji uznaniowej.** „1 p. za działanie, 1 p. za wynik” rodzi spory, których
  kryteria nie rozstrzygną. Zadanie w dwóch krokach ma dwa okienka: wynik pierwszego kroku i wynik końcowy.
  Punkt za każde okienko. Uznaniowo punktuje tylko zadanie otwarte, i wtedy decyduje rodzic.
- **Błędne opcje z typowych błędów** (pole „typowe błędy” w `wiedza/`), nie absurdalne: opcja, której nikt nie
  wybierze, robi z wyboru zadanie z dwiema opcjami. W kluczu napisz, z jakiego błędu bierze się każda błędna opcja.
- **Żadne zadanie nie zdradza innego.** Przeczytaj polecenia, opcje i zdania P/F pod kątem odpowiedzi do
  pozostałych zadań. Dwa zdania P/F o tym samym fakcie też się zdradzają.
- **Zdanie P/F o jednym konkretnym przypadku.** Słowa „zawsze”, „nigdy”, „każdy” przy regule z wyjątkami dają
  fałszywy klucz.
- **Dopasuj:** prawa kolumna wymieszana (nie `1A; 2B; 3C`); pozycja nadmiarowa z tego samego tematu, ale nie
  pasująca do żadnej z lewej. Gdy takiej nie ma, kolumny równej długości.
- **Uzupełnij słowem:** słowa do wyboru w nawiasie, w formie, w której pasuje tylko jedno. Forma gramatyczna luki
  nie może podpowiadać odpowiedzi.
- **Oblicz:** liczby dobrane tak, żeby rachunek wychodził „ładnie” bez kalkulatora; jednostka stoi obok okienka
  (`<span class="okienko"></span> zł`), w kluczu sama liczba. Każdy rachunek z klucza przelicz drugi raz.
- **Polecenie mówi, jak zaznaczyć odpowiedź** („Zakreśl”, „Otocz kółkiem”, „Wpisz w okienka”, „Wpisz literę na
  kresce”). Słowa i liczba zadań dla wieku: `jezyk-dla-wieku.md`.
- **Kolejność:** od łatwych do trudniejszych; pierwsze zadanie ma dać dziecku pewność.
- **Strony:** zadanie nie dzieli się między strony (robi to styl wzoru), więc duże zadanie na dole strony zostawia
  pustą przestrzeń. Sprawdzian zwykle 2 strony A4, najwyżej 3; **karta ćwiczeń najwyżej 2 strony** (trzecia
  kartka to marnowanie papieru i zniechęca dziecko). Kratka na obliczenia: `k4` albo `k6`; `k8` i `k10` tylko przy
  dłuższym rachunku. Wydruku nie widzisz, więc policz z budżetu niżej.

## Budżet strony (klasy 4–8; klasy 1–3 około 1,3 raza więcej)

Strona A4 mieści około 265 mm. Zmierzone na wzorze (z odstępem po zadaniu):

| Część | mm |
|---|---|
| nagłówek sprawdzianu | 40 |
| wybór z krótkimi opcjami (2 linie polecenia) | 38 |
| uzupełnij: jeden rząd przykładów | 36 |
| prawda/fałsz: 4 zdania z ułamkami | 72 (bez ułamków ok. 50) |
| dopasuj: 3 do 4 pozycji | 75 |
| oś liczbowa z odpowiedzią | 64 |
| zadanie tekstowe z kratką `k6` i zdaniem odpowiedzi | 75 |
| otwarte z 3 liniami | 62 |
| nagłówek karty ćwiczeń | 35 |
| „Przypomnij sobie” na karcie ćwiczeń | 45 |
| napis poziomu („Rozgrzewka”…) | 10 |
| podpowiedź pod poleceniem | 10 |
| „Jak mi poszło?” (stoi razem z ostatnim zadaniem) | 20 |

Dodaj wysokości zadań po kolei; zadanie, które nie mieści się w reszcie strony, zaczyna nową. Na końcu strony
zostaje więcej niż ok. 50 mm, a ostatnia strona ma jedno zadanie: zamień miejscami dwa zadania o podobnej
trudności albo zmniejsz kratkę. Karta ćwiczeń z sumą powyżej ok. 520 mm nie zmieści się na 2 stronach: usuń
zadanie z poziomu „Jak na sprawdzianie” albo zmniejsz kratki, zanim zapiszesz plik. Samoocena („Jak mi poszło?”)
nigdy nie stoi sama na stronie: we wzorze jest razem z ostatnim zadaniem w `<div class="koniec-karty">`.

## Zapis w HTML

- Okienko: `<span class="okienko"></span>`; szersze na słowo: `okienko szerokie`; w ułamku: `okienko male`.
- Ułamek: `<span class="ul"><span>3</span><span>4</span></span>` (licznik, mianownik). Okienko w liczniku:
  `<span class="ul"><span class="okienko male"></span><span>8</span></span>`.
  Liczba mieszana: `2<span class="ul"><span>1</span><span>3</span></span>`.
- Kilka przykładów w rzędzie: `<ul class="przyklady">` z `<li><span class="lit">a)</span> …</li>`.
- Kratka: `<div class="kratka k6"></div>` (liczba = wysokość w kratkach). Linie: `<div class="linie l3"></div>`.
- Wybór: `<ol class="opcje w-rzedzie">` z `<li><span class="lit">A</span> opcja</li>`; długie opcje jedna pod
  drugą: `<ol class="opcje">`.
- Prawda/fałsz: `<table class="pf">`, pierwszy wiersz `<tr><th>Zdanie</th><th>Prawda</th><th>Fałsz</th></tr>`,
  potem `<tr><td>zdanie</td><td class="pf-lit">P</td><td class="pf-lit">F</td></tr>`.
- Dopasuj: `<div class="dopasuj">` z dwiema listami `<ol>`: lewa `<li><span class="nr">1.</span> pozycja
  <span class="kreska"></span></li>`, prawa `<li><span class="lit">A</span> pozycja</li>`.
- Zdanie odpowiedzi pod kratką: `<p class="odp">… <span class="okienko"></span> zł.</p>`.

## Oś liczbowa (SVG)

Wzór ma oś od 0 do 1 (`x = 40` to 0, `x = 560` to 1). Kreska podziałki dla ułamka `k/n` stoi w
`x = 40 + 520 · k / n` (dla ósmych co 65). Strzałka nad punktem: `<path d="M<x> 6 L<x> 26 M<x−6> 19 L<x> 27 L<x+6> 19" …/>`.
Podpisz tylko to, co dziecko ma widzieć (zwykle 0 i 1). Gdy oś ma inne końce (np. od 0 do 2), zmień podpisy
i policz kreski tak samo. Na osi nie rysuj nic więcej: rysunki geometryczne są poza tym poleceniem.
