# Przeczytaj mnie

To jest Twoja pracownia „Domowy korepetytor” z kursu „Domowy korepetytor” (Agenci AI, agenciai.org). Tu Claude
pomaga Ci uczyć dziecko w domu: zamawiasz jednym zdaniem sprawdzian z kluczem, kartę wyjaśnienia albo kartę ćwiczeń
w zakresie podstawy programowej, a ze zdjęcia wypełnionej pracy dostajesz wynik i powtórkę błędów. Z Claude'em
rozmawiasz Ty; dziecko dostaje wydruki i ćwiczenia.

## Od czego zacząć

Zacznij nową rozmowę w tej pracowni: kliknij „New” na górze paska bocznego zakładki Code (pracownia zostaje
wybrana). Polecenia i zasady pracy wczytują się na początku rozmowy, więc w rozmowie, w której powstał zestaw,
jeszcze nie działają. Potem wpisz `/start`. Claude zada Ci kilka krótkich pytań o dziecko (przezwisko, klasa, co
idzie dobrze, z czym jest kłopot, co lubi, ile minut dziennie) i zapisze odpowiedzi w karcie dziecka. Kartę czyta
na początku każdej rozmowy.

## Co jest w pracowni

| Co | Po co |
|---|---|
| `CLAUDE.md` | zasady pracy dla Claude'a i karta dziecka |
| `.claude/` | polecenia, a później podagenci: sprawdzający i odczytujący zdjęcia (folder z kropką na początku nazwy; na Macu jest ukryty: pokażesz go skrótem Cmd+Shift+kropka) |
| `wiedza/` | wymagania z podstawy programowej: czego szkoła naprawdę wymaga w danej klasie |
| `materialy/` | wydruki: każda sprawa w osobnym folderze z datą (sprawdzian, klucz, karty, sprawdzenie pracy) |
| `zrodla/` | zdjęcia zakresu od nauczyciela i wypełnionych prac (oryginały, nic ich nie zmienia; zostają na komputerze) |
| `historia/` | postępy dziecka: co umie, co ćwiczy, co do powtórki |
| `README.md` | ten plik |

W trakcie kursu dojdą: sprawdzający (drugi Claude, który rozwiązuje wydruk bez klucza), Twoje polecenia
`/sprawdzian` i `/cwiczenia`, w module 4 dodatki (`/sprawdz-prace` z odczytującym zdjęcia, `/postepy`, `/powtorka`),
a w module 5 aplikacja ćwiczeń na tablet (`cwiczenia.html`, `aplikacja/`, `PRZEPIS.md`).

## Polecenia

Polecenie to jedno słowo z ukośnikiem. Wpisz `/` w polu wiadomości i wybierz je z listy albo napisz całe.

| Polecenie | Co robi | Przykład |
|---|---|---|
| `/start` | zapisuje albo zmienia kartę dziecka; drugie dziecko dostaje osobną kartę | `/start` |
| `/wytlumacz` | karta wyjaśnienia dla dziecka i wskazówki dla Ciebie: jak to powiedzieć przy stole | `/wytlumacz ułamki` |
| `/pomoc` | pokazuje polecenia i podpowiada, co zrobić, gdy coś nie działa | `/pomoc` |
| `/kopia` | zapisuje całą pracownię w jednym pliku ZIP z nazwą pracowni i datą | `/kopia` |
| `/przywroc-etap` | wstawia gotowy etap z kursu (koło ratunkowe); karty, wydruków, zdjęć, historii ani Twoich poleceń nie rusza | `/przywroc-etap 2` |
| `/udostepnij` | daje dziecku ćwiczenia na tablet pod linkiem, bez jego danych; przed publikacją zawsze pyta | `/udostepnij ćwiczenia` |

Twoje własne polecenia leżą obok, w `.claude/skills/`; zestaw ich nie zmienia.

## Gdzie co leży

- Kopie pracowni: folder `Kopie-korepetytora` obok tej pracowni (np. w Dokumentach).
- Linki do ćwiczeń na tablet: `materialy/linki.md`.

## Gdy coś nie działa

Wpisz `/pomoc`.

---

Zestaw startowy z github.com/agenciai-org/domowy-korepetytor · licencja CC BY-NC-SA 4.0 · Agenci AI, agenciai.org
