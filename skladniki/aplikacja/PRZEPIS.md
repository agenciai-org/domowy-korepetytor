# Przepis na aplikację ćwiczeń

Plan budowy w dwóch etapach. Claude buduje jeden etap naraz („Zbuduj etap 1 z przepisu”), a Ty sprawdzasz wynik
w przeglądarce według punktów „Jak sprawdzić”. Gdy budowa nie wyjdzie, polecenie `/przywroc-etap gotowe` wstawi gotową
aplikację z repozytorium agenciai-org/domowy-korepetytor.

**Co budujemy:** stronę z ćwiczeniami dla dziecka na tablet albo komputer. Dziecko rozwiązuje zadania przygotowane
przez polecenie `/cwiczenia` (te same, co na karcie ćwiczeń), po błędzie widzi krótkie wyjaśnienie i próbuje jeszcze
raz, zbiera gwiazdki, a na końcu Ty kopiujesz wyniki i wklejasz je Claude'owi do historii postępów. Aplikacja nie
rozmawia z AI i nie łączy się z internetem: z AI rozmawia tylko rodzic.

**Gdzie co leży:**
- `cwiczenia.html` – strona startowa, w głównym folderze pracowni (tam, gdzie `CLAUDE.md`);
- `aplikacja/` – działanie i wygląd: `silnik.js` i `wyglad.css`;
- `materialy/<sprawa>/zestaw.js` – zestaw ćwiczeń z jednej sprawy (zapisuje go `/cwiczenia` albo `/powtorka`);
- `materialy/zestawy.js` – lista zestawów, z której dziecko wybiera; opis obu plików: `materialy/README.md`.

**Zasady na całą budowę:**
- strona działa po otwarciu pliku `cwiczenia.html` z dysku, bez serwera i bez internetu, w Chrome, Edge i Safari;
  strona leży w głównym folderze pracowni, a pliki, które czyta, w jej podfolderach (bez `../`, bo Safari tego nie
  wpuści);
- zestawy wczytuje znacznik `<script>` dokładany w locie (strona otwarta z dysku nie może czytać plików inaczej);
- tylko czcionki z komputera; żadnych adresów z internetu, obrazków z sieci, ciasteczek ani śledzenia; maskotka
  narysowana w pliku (SVG), bez cudzych postaci;
- duże przyciski do palca (co najmniej ok. 1,5 cm), duże litery, działa myszą, palcem i klawiaturą (Tab, Enter);
- prosty kod z krótkimi komentarzami po polsku;
- budowa zmienia tylko `cwiczenia.html` i `aplikacja/`, a w `materialy/` dokłada tylko pierwszy zestaw z etapu 1
  („Dane”); istniejących zestawów i wydruków nie zmienia;
- treść zestawu wstawiamy na stronę jako tekst, nigdy jako kod strony;
- aplikacja działa też jako jeden plik (polecenie `/udostepnij` wkłada do środka wygląd, zestaw i silnik): gdy zestaw
  jest już w pliku (`window.ZESTAW`), strona nie szuka listy zestawów i chowa przycisk „Inne ćwiczenia”.

## Etap 1 – Zadania i sprawdzanie

**Po co:** żeby dziecko mogło rozwiązać na tablecie te same zadania, które są na karcie ćwiczeń, i od razu wiedziało,
czy dobrze.

**Co ma powstać:**
- `cwiczenia.html`, `aplikacja/silnik.js` i `aplikacja/wyglad.css`;
- lista zestawów z `materialy/zestawy.js`: duże kafelki z tytułem i datą, najnowszy na górze; dotknięcie kafelka
  otwiera zestaw; adres `cwiczenia.html#zestaw=materialy/<sprawa>/zestaw.js` otwiera od razu ten jeden zestaw;
- ekran startowy zestawu: tytuł, liczba zadań, przybliżony czas i przycisk „Zaczynamy!”;
- jedno zadanie na ekranie, duże polecenie u góry, ułamki narysowane jak w zeszycie (licznik nad kreską);
- cztery typy zadań:
  - `wybor` – duże przyciski A, B, C; dotknięcie od razu sprawdza;
  - `prawda_falsz` – zdanie w ramce i dwa przyciski: „Prawda” i „Fałsz”;
  - `wpisz` – pole i przycisk „Sprawdź” (Enter też sprawdza); porównanie wyrozumiałe: odstępy, wielkie litery,
    kropka na końcu, przecinek albo kropka w liczbie („0,5” = „0.5”) i odstępy w ułamku („3 / 4” = „3/4”) nie mają
    znaczenia; inny zapis liczby (np. „6/8” zamiast „3/4”) jest dobry tylko wtedy, gdy zestaw go podaje;
  - `dopasuj` – dwie kolumny, prawa wymieszana; dotykasz coś po lewej, potem parę po prawej (albo odwrotnie);
    połączona para dostaje ten sam kolor i numer; „Sprawdź”, gdy wszystko połączone;
- po błędzie krótkie wyjaśnienie z zestawu (pole `wyjasnienie`) i druga próba; po drugim błędzie aplikacja pokazuje
  dobrą odpowiedź (przy dopasowaniu – dobre pary) i przycisk „Dalej”; przy prawdzie i fałszu oraz przy wyborze z dwóch
  odpowiedzi druga próba niczego nie sprawdza, więc od razu wyjaśnienie z dobrą odpowiedzią;
- w dopasowaniu po pierwszym błędzie dobre pary zostają (zielone), złe się rozłączają;
- zadanie z błędem w pliku (np. brak opcji, nieznany typ) aplikacja pomija zamiast się zatrzymać; gdy nie ma
  listy albo pliku zestawu, pokazuje dziecku prosty komunikat, a rodzicowi podpowiedź, co napisać Claude'owi;
- na końcu zestawu ekran „Brawo!” z przyciskami „Jeszcze raz” i „Inne ćwiczenia”.

**Dane:** zanim zbudujesz stronę, zrób pierwszy zestaw, żeby było na czym sprawdzić aplikację:
- z **ostatniej karty ćwiczeń** w `materialy/` (najnowszy folder z `karta-cwiczen.html` i `odpowiedzi.html`)
  według `materialy/README.md`, „Zestaw z gotowej karty ćwiczeń”: zadania i dobre odpowiedzi z karty, plik
  `zestaw.js` w folderze karty, wpis w `materialy/zestawy.js`;
- gdy karty ćwiczeń nie ma: krótki zestaw (6–8 zadań) z tematu, z którym dziecko ma kłopot (karta dziecka
  w `CLAUDE.md`), tylko z wymagań w `wiedza/`, w nowym folderze `materialy/RRRR-MM-DD-<temat>-tablet/`; powiedz
  rodzicowi, że ten zestaw nie był niezależnie sprawdzony;
- zestaw ma mieć wszystkie cztery typy zadań; gdy karta któregoś nie daje, dopisz je z tej samej karty i jej
  odpowiedzi (np. dwa okienka jako pary do połączenia, wynik z odpowiedzi jako zdanie „prawda czy fałsz”).

Zestaw ustawia `window.ZESTAW` z polami `id`, `tytul`, `klasa`, `minuty`, `motyw` i `zadania`; każde zadanie ma `id`
(Z1, Z2…), `typ`, `wymaganie` (identyfikator z `wiedza/`), `polecenie` i `wyjasnienie`, a do tego pola swojego
typu: `opcje` i `poprawna` (numer od 0), `rodzaj` i `odpowiedzi`, `pary`, `zdanie` i `poprawna` (true albo false).
Dokładny opis z przykładami: `materialy/README.md`. Przykładowy zestaw z repozytorium kursu („Przykład: ułamki —
rozgrzewka”) dostaje tylko ten, kto wstawi gotową aplikację poleceniem `/przywroc-etap gotowe`.

**Jak sprawdzić:**
Dobre odpowiedzi do sprawdzania są w `odpowiedzi.html` karty, z której powstał zestaw (albo poproś Claude'a, żeby je
wypisał).
1. Piszę Claude'owi „Otwórz cwiczenia.html w mojej przeglądarce” (w podglądzie aplikacji Claude strona jest pusta)
   i widzę kafelek z tytułem pierwszego zestawu i dzisiejszą datą; po dotknięciu – liczba zadań i przybliżony czas
   („… zadań · około … minut”).
2. W zadaniu z wyborem (trzy albo cztery odpowiedzi) wybieram złą: przycisk robi się pomarańczowy, a pod spodem
   pojawia się wyjaśnienie i „Spróbuj jeszcze raz”; wybieram dobrą i widzę pochwałę i „Dalej”.
3. W zadaniu do wpisania wpisuję dobrą odpowiedź z dodatkowymi spacjami i kropką na końcu (np. „3 / 4.”) i aplikacja
   uznaje ją za dobrą; w innym zadaniu do wpisania dwa razy wpisuję źle i widzę „Dobra odpowiedź: …”.
4. W dopasowaniu łączę pary dotykiem: każda para ma swój kolor i numer; po „Sprawdź” złe pary się rozłączają,
   dobre zostają zielone.
5. Przechodzę całość samą klawiaturą (Tab, Enter) i na telefonie (wąskie okno): nic nie nachodzi na siebie.

**Stan gotowy:** pełna aplikacja (oba etapy) jest w `etapy/gotowe/` w repozytorium agenciai-org/domowy-korepetytor
(polecenie `/przywroc-etap gotowe`).

## Etap 2 – Gwiazdki, maskotka i ekran dla rodzica

**Po co:** żeby dziecko chętnie wracało do ćwiczeń, robiło przerwy, a wyniki trafiały do Ciebie bez przepisywania.

**Co ma powstać:**
- gwiazdka za każde dobre zadanie (także za drugim razem), licznik gwiazdek u góry i rząd gwiazdek na końcu
  („Masz 7 gwiazdek na 10”);
- pasek postępu u góry z napisem „Zadanie 3 z 10”;
- maskotka narysowana w pliku: przy motywie „dinozaury” zielony dinozaur, przy każdym innym motywie uśmiechnięta
  gwiazdka; maskotka „mówi” w dymku (podpowiedź, pochwała, wyjaśnienie) i zmienia minę: uśmiech, radość, zamyślenie,
  sen na przerwie; ruch wyłącza się, gdy system prosi o mniej animacji;
- przy pierwszym uruchomieniu pytanie „Jak masz na imię?”; imię zostaje w pamięci przeglądarki tylko na tym
  urządzeniu, maskotka się nim zwraca, a „Zmień imię” pozwala je poprawić; gdy przeglądarka nie ma pamięci (np. strona
  pod linkiem), aplikacja pyta przy każdym otwarciu i działa dalej; puste imię też jest w porządku;
- przerwa: gdy od startu minie tyle minut, ile ma zestaw (`minuty`), po skończonym zadaniu pojawia się łagodny ekran
  „Czas na przerwę” z przyciskami „Kończę na dziś” i „Jeszcze chwilka” (pojawia się raz na zestaw);
- mały przycisk „Dla rodzica” na dole każdego ekranu: tabela wyników (zadanie, wymaganie, wynik: dobrze za 1. razem,
  dobrze za 2. razem, błąd, nie zrobione; odpowiedzi dziecka i dobra odpowiedź przy błędzie), podsumowanie, data,
  czas, zadania pominięte przez błąd w pliku; „Wróć do ćwiczeń” (albo Esc) wraca tam, gdzie dziecko skończyło;
- przycisk „Kopiuj wyniki”: tekst do wklejenia Claude'owi (bez imienia dziecka: imię zostaje na tablecie); gdy schowek nie działa, aplikacja pokazuje zaznaczony
  tekst do skopiowania, a zapasem jest zrzut ekranu tabeli;
- ostatnie wyniki zostają w pamięci przeglądarki, więc „Dla rodzica” pokazuje je także po zamknięciu strony.

**Dane:** bez zmian; aplikacja niczego nie zapisuje w `materialy/`. W pamięci przeglądarki trzyma tylko imię, motyw
maskotki i ostatnie wyniki.

**Jak sprawdzić:**
1. Przy pierwszym otwarciu widzę pytanie o imię; wpisuję „Ola” i na ekranie startowym jest „Cześć, Ola!” z dinozaurem.
   Po odświeżeniu strony aplikacja już nie pyta.
2. Za dobrą odpowiedź licznik gwiazdek rośnie, pasek postępu się przesuwa, a dinozaur się cieszy; po błędzie robi
   zamyśloną minę.
3. Proszę Claude'a o kopię zestawu z `"minuty": 1`, rozwiązuję zadania przez ponad minutę i po skończonym zadaniu widzę
   „Czas na przerwę” ze śpiącym dinozaurem.
4. Na końcu klikam „Dla rodzica”: widzę wszystkie zadania zestawu (Z1, Z2…) z wymaganiami (np. MAT-4-6.1.17)
   i wynikami; „Kopiuj wyniki” i wklejenie do rozmowy z Claude'em daje ten sam tekst, bez imienia dziecka.
5. Zestaw z innym motywem (np. `"motyw": "kosmos"`) pokazuje gwiazdkę zamiast dinozaura.

**Stan gotowy:** `etapy/gotowe/` w repozytorium agenciai-org/domowy-korepetytor (polecenie `/przywroc-etap gotowe`).
