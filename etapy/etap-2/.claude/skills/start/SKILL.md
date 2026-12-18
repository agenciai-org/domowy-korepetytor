---
name: start
description: Wypełnia albo zmienia kartę dziecka (przezwisko, klasa, przedmioty, co idzie, z czym kłopot, co lubi, ile minut dziennie) – krótkie pytania po kolei. Drugie dziecko dostaje osobną kartę. Działa też, gdy napiszesz „wypełnij kartę dziecka”, „zmień kartę”, „córka poszła do piątej klasy”, „zapisz w karcie, że syn ma kłopot z dzieleniem”, „dodaj drugie dziecko”, „mam jeszcze syna w pierwszej klasie”, „zmieniły się zainteresowania”.
---

# /start – karta dziecka

Cel: zapisać w `CLAUDE.md` sekcję „Karta dziecka: <przezwisko>”. Czytasz ją na początku każdej rozmowy i stosujesz
przy każdym wydruku: klasa wyznacza zakres i język, zainteresowania dają motyw zadań, minuty dziennie – długość.

## Zasady rozmowy

- Jedno pytanie naraz. Pytania z wyborem zadawaj narzędziem pytań z odpowiedziami do kliknięcia (`AskUserQuestion`),
  z odpowiedziami podanymi niżej; własną odpowiedź rodzic wpisze w polu „Other”. Gdy tego narzędzia nie ma, pokaż te
  same odpowiedzi jako ponumerowaną listę. Pytania otwarte zadawaj zwykłym zdaniem.
- Po każdym pytaniu czekaj na odpowiedź – także w trybie Auto. Nie odpowiadaj za rodzica i nie zgaduj.
- Gdy odpowiedź jest niejasna, dopytaj jednym krótkim pytaniem.
- Dane minimalne: przezwisko zamiast imienia i nazwiska; bez nazwy szkoły, nazwisk nauczycieli, ocen z dziennika
  i diagnoz. Gdy rodzic poda coś z tego, nie zapisuj tego i powiedz jednym zdaniem dlaczego (karta służy nauce, nie
  dokumentacji). Diagnozę zamień na potrzebę, np. „dysleksja” → „większe litery, krótsze polecenia, więcej czasu”;
  zapytaj, czy potrzeba jest dobrze opisana.

## Krok 1. Czy karta już jest

Przeczytaj w `CLAUDE.md` sekcje zaczynające się od `## Karta dziecka`.

- Jedna sekcja „Jeszcze pusta…” albo żadnej: powiedz „Zapiszę kartę dziecka – 9 krótkich pytań.” i przejdź do kroku 2.
- Wypełniona karta (jedna albo więcej): pokaż przezwiska i zapytaj: „Co robimy?” – zmienić kartę <przezwisko> (jedna
  odpowiedź na każde dziecko, najwyżej trzy) · dodać kartę kolejnego dziecka. Przy zmianie zapytaj: „Wszystkie pytania
  od nowa czy jedna rzecz?” – od nowa · jedna rzecz. Przy jednej rzeczy zapytaj, którą (ponumerowana lista rzeczy
  z karty), zadaj tylko to pytanie z kroku 2 i przejdź do kroku 3.

Gdy rodzic od razu napisał, co się zmieniło (np. „córka poszła do piątej klasy”), nie pytaj od nowa: pokaż zmianę
w karcie i zapytaj, czy zapisać (tak · nie).

## Krok 2. Pytania, po kolei

1. „Jak mam nazywać dziecko? Wystarczy przezwisko albo zdrobnienie, bez nazwiska.” (pytanie otwarte)
2. „Do której klasy chodzi <przezwisko>?” – ponumerowana lista: klasa 1 … klasa 8. Rok szkolny wylicz z dzisiejszej
   daty (od 1 września nowy rok szkolny) i powiedz go w podsumowaniu; nie pytaj o niego.
3. „Z jakich przedmiotów chcesz pomagać?” – pytanie wielokrotnego wyboru: matematyka · język polski · przyroda
   (klasa 4; w klasach 5–6 zależy od roku szkolnego – sprawdzę) · język angielski. W klasach 1–3 zamiast
   przedmiotów jest edukacja wczesnoszkolna: powiedz to i zapytaj o jej części (np. matematyczna, polonistyczna).
   Inne rodzic wpisze w „Other”.
4. „Co idzie dobrze?” (pytanie otwarte; np. „tabliczka mnożenia, czytanie na głos”)
5. „Z czym jest kłopot?” (pytanie otwarte; np. „ułamki, długie polecenia”)
6. „Czy wydruki mają mieć coś inaczej? Np. większe litery, mniej zadań na stronie, krótsze polecenia.” – nie
   trzeba · napiszę, co
7. „Co <przezwisko> lubi? Z tego zrobię motyw zadań.” (pytanie otwarte; np. „dinozaury, piłka nożna, konie”)
8. „Ile minut dziennie przeznaczacie na naukę z wydrukami albo ćwiczeniami?” – 10 minut · 20 minut · 30 minut ·
   45 minut
9. „Czy drukujesz w domu?” – tak, mam drukarkę · nie, zapisuję PDF i drukuję gdzie indziej · nie drukuję, wolę
   tablet

Przy każdym pytaniu podaj jego numer („Pytanie 3 z 9”), żeby rodzic wiedział, ile zostało.

## Krok 3. Zapis

Podmień w `CLAUDE.md` tylko sekcję tego dziecka: od jej nagłówka (`## Karta dziecka: <przezwisko>`, a przy pierwszej
karcie pusta `## Karta dziecka`) do następnego nagłówka `## ` albo do końca pliku. Kartę kolejnego dziecka dopisz na
końcu pliku. Zasad pracy ani innych sekcji nie zmieniaj. Wzór (wartości z odpowiedzi, dzisiejsza data):

```markdown
## Karta dziecka: Ola

- Klasa: 4 (rok szkolny 2026/27)
- Przedmioty: matematyka, przyroda
- Idzie dobrze: tabliczka mnożenia, czytanie
- Kłopot z: ułamki; gubi się w długich poleceniach
- Wydruki: krótsze polecenia
- Lubi (motyw zadań): dinozaury
- Czas na naukę: 20 minut dziennie
- Drukowanie: w domu

Zapisano RRRR-MM-DD poleceniem /start. Żeby zmienić kartę, wpisz /start jeszcze raz.
```

Gdy wydruki nie mają nic inaczej, wpisz „Wydruki: zwykłe”. Przezwisko w nagłówku zapisz tak, jak podał rodzic.

## Krok 4. Podsumowanie

Pokaż zapisaną kartę i napisz krótko:

- co zrobione: „Karta dziecka zapisana w pliku `CLAUDE.md`.” Przy kolejnym dziecku dodaj: „Gdy sprawa nie wskazuje
  dziecka, zapytam, kogo dotyczy.”
- co z tego wynika: klasa → która podstawa programowa i czy w `wiedza/` jest już plik dla przedmiotów z karty (sprawdź
  folder; gdy pliku brak, powiedz, że zrobimy go w module 1 albo prośbą „zrób plik wymagań z matematyki dla klasy 4”);
  zainteresowania → motyw zadań; minuty → długość kart ćwiczeń.
- co dalej: „Sprawdź: zacznij nową rozmowę (przycisk „New” na górze paska po lewej) i zapytaj mnie, w której klasie
  jest <przezwisko>. Gdy coś się zmieni, wpisz /start.”
