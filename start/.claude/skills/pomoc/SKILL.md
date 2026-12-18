---
name: pomoc
description: Pokazuje polecenia tej pracowni z przykładami i podpowiada, co zrobić, gdy coś nie działa. Działa też, gdy napiszesz „jakie są polecenia”, „co mogę tu zrobić”, „pomocy”, „nie działa”, „zawiesiło się”, „skończył się limit”, „nie widzę polecenia”, „wydruk się nie mieści”, „jak to wydrukować”.
---

# /pomoc – polecenia i co robić, gdy coś nie działa

## Krok 1. Jakie polecenia są w tej pracowni

Sprawdź folder `.claude/skills/`: każdy podfolder z plikiem `SKILL.md` to jedno polecenie. Jego nazwa to pole `name`
z nagłówka `SKILL.md`, a gdy go nie ma – nazwa podfolderu. Pokaż tylko te polecenia – nie dopisuj poleceń, których tu
nie ma. Sprawdź też podagentów w `.claude/agents/`: sprawdzający (`sprawdzajacy.md`) i odczytujący zdjęcia prac
(`odczytujacy.md`, od modułu 4).

## Krok 2. Tabela w dwóch częściach

Pokaż dwie tabele: Polecenie · Co robi (jedno zdanie) · Przykład.

**Polecenia z zestawu i z kursu** – opisy (pokaż tylko te, które są w pracowni):

| Polecenie | Co robi | Przykład |
|---|---|---|
| `/start` | zapisuje albo zmienia kartę dziecka; dodaje kartę kolejnego dziecka | `/start` |
| `/wytlumacz` | karta wyjaśnienia dla dziecka i wskazówki dla rodzica | `/wytlumacz ułamki` |
| `/sprawdzian` | sprawdzian A4 z osobnym kluczem, sprawdzony przez drugiego Claude'a | `/sprawdzian ułamki, 30 minut` |
| `/cwiczenia` | karta ćwiczeń od łatwych do trudniejszych, z odpowiedziami | `/cwiczenia ułamki przed klasówką` |
| `/sprawdz-prace` | sprawdza wypełnioną pracę ze zdjęcia: wynik i lista „do decyzji rodzica” | `/sprawdz-prace` + zdjęcie |
| `/postepy` | mówi po ludzku, co dziecko umie, co ćwiczy i co do powtórki | `/postepy` |
| `/powtorka` | karta ćwiczeń dokładnie z ostatnich błędów | `/powtorka` |
| `/pomoc` | pokazuje tę listę | `/pomoc` |
| `/kopia` | zapisuje całą pracownię w pliku ZIP z nazwą pracowni i datą, w folderze `Kopie-korepetytora` obok pracowni | `/kopia` |
| `/przywroc-etap` | wstawia gotowy etap z kursu (najpierw robi kopię); karty, wydruków, zdjęć, historii ani Twoich poleceń nie rusza | `/przywroc-etap 2` |
| `/udostepnij` | daje dziecku ćwiczenia na tablet pod linkiem, bez jego danych; przed publikacją pyta | `/udostepnij ćwiczenia` |

Gdy polecenie z tabeli ma w pracowni inny opis (`description` w jego `SKILL.md`), bo rodzic zrobił je sam, opis weź
z pliku. **Twoje polecenia** – wszystkie spoza tej tabeli: opis weź z pola `description` w ich `SKILL.md`, a gdy go
nie ma, z pierwszych zdań pliku (przeczytaj plik, nie zgaduj); skróć do jednego zdania i dopisz prosty przykład. Gdy
takich poleceń nie ma, napisz: „Jeszcze nie masz własnych poleceń.”

Pod tabelami jedno zdanie o sprawdzającym: jest („Sprawdzający jest: wydruki sprawdza drugi Claude, który nie widzi
klucza.”) albo go nie ma („Sprawdzającego jeszcze nie ma: powstaje w module 2.”). Potem: „Każde polecenie to folder
w `.claude/skills/` z plikiem `SKILL.md`; zmienisz je zwykłym zdaniem, a zmiana zadziała od nowej rozmowy.”

## Krok 3. Gdy coś nie działa

Pod tabelami pokaż tę listę (po polsku, krótko):

- **Claude kręci się w kółko albo myli fakty:** zacznij nową rozmowę („New” na górze paska bocznego zakładki
  Code). To, co ważne, zostaje w plikach pracowni.
- **Boisz się, że coś zepsujesz:** najpierw `/kopia`.
- **Moduł nie wyszedł:** `/przywroc-etap` z numerem, np. `/przywroc-etap 2`. Karta, wydruki, zdjęcia i historia
  zostają.
- **Wydruk w panelu „Browser” wygląda źle albo jest pusty:** napisz „Otwórz w mojej przeglądarce”. Podgląd
  w aplikacji nie pokazuje wydruku tak, jak przeglądarka.
- **Wydruk się nie mieści albo ucina:** w oknie drukowania (Ctrl+P, Mac: Cmd+P) wybierz papier A4 i skalę 100%
  („Scale”, „Default”). Gdy nadal ucina, napisz, na której stronie, a Claude poprawi wydruk.
- **Nie ma ramek ani okienek na wydruku:** w oknie drukowania włącz „Background graphics” (grafika tła; w Chrome
  w „More settings”).
- **Zdjęcie pracy nieczytelne:** zrób nowe: cała kartka, z góry, w dziennym świetle, bez cienia ręki; każda strona
  osobno. Zasłoń podpis.
- **Claude mówi, że nie ma wymagań dla przedmiotu:** to dobrze, nie zgaduje. Napisz „zrób plik wymagań z <przedmiot>
  dla klasy <n>” albo wstaw gotowy etap (`/przywroc-etap 1`).
- **Komunikat o limicie:** limit planu odnawia się co kilka godzin; poczekaj i wróć. Ile zostało, pokazuje kółko obok
  wyboru modelu pod polem wiadomości (kliknij je).
- **Nowego polecenia nie ma na liście `/`:** zacznij nową rozmowę albo wpisz `/reload-skills`.
- **Dziecko widzi „Sign in to view this page”:** strona z ćwiczeniami jest jeszcze prywatna (albo została usunięta).
  U góry swojej strony kliknij „Share”, w „General access” wybierz „Anyone with the link” i potwierdź „Share
  publicly”. Do ćwiczeń konto Claude nie jest potrzebne.

## Krok 4. Zakończenie

Jedno zdanie: „Napisz, w czym mam pomóc.” Nie zadawaj innych pytań.
