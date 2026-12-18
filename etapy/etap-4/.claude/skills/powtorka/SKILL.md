---
name: powtorka
description: Robi kartę ćwiczeń dokładnie z tego, co w historii postępów jest „do powtórki”, i z ostatnich błędów dziecka (a gdy jest aplikacja ćwiczeń, także zestaw na tablet). Działa też, gdy napiszesz „powtórka dla Oli”, „daj jej ćwiczenia z tego, co źle zrobiła”, „powtórka błędów z ostatniego sprawdzianu”, „co ma powtórzyć przed piątkiem, zrób kartę”, „powtórka na ten tydzień”.
argument-hint: "[opcjonalnie: przedmiot albo temat najbliższego sprawdzianu]"
---

# /powtorka – ćwiczenia z tego, co poszło źle

Rodzic napisał: $ARGUMENTS

Wynik: karta ćwiczeń z odpowiedziami w nowym folderze `materialy/RRRR-MM-DD-powtorka-<temat>/` (przez kroki
polecenia `/cwiczenia`, z kontrolą sprawdzającego), zestaw na tablet, gdy jest aplikacja ćwiczeń, i dopisek
w historii, że powtórka jest gotowa.

## Zasady

- Zakres powtórki bierzesz **tylko z historii** (`historia/<przezwisko>/`), nie z pamięci i nie „na wszelki
  wypadek”. Wymagania i tak muszą być w `wiedza/`.
- Stanu wymagań nie zmieniasz: zmienia go dopiero sprawdzona praca (`/sprawdz-prace`) albo wynik z tabletu.
- Jedno pytanie naraz, z odpowiedziami do kliknięcia (zasada z `CLAUDE.md`).

## Krok 1. Czyja powtórka

Karta dziecka w `CLAUDE.md`. Kilka kart: zapytaj, którego dziecka dotyczy powtórka.

## Krok 2. Co powtórzyć

Przeczytaj `historia/<przezwisko>/postepy.md` i `prace.md` (układ: `historia/README.md`).
- Weź wymagania ze stanem `do powtórki` i błędy z 2–3 ostatnich wpisów w `prace.md`: przy każdym wymaganiu zapisz,
  **na czym polegał błąd** (np. „uważa 1/8 za większe od 1/4, bo 8 > 4”). Prośba podaje przedmiot albo temat:
  zawęź do niego.
- Rodzic podał temat najbliższego sprawdzianu: dołóż z historii wymagania z tego tematu ze stanem `ćwiczy`.
- Historii nie ma albo nic nie jest do powtórki: powiedz to; zaproponuj `/cwiczenia <temat>` albo najpierw
  `/sprawdz-prace`. Na tym koniec.

Pokaż listę krótko (wymaganie po ludzku + błąd) i zapytaj: „Robię powtórkę z tego?” — tak · chcę coś zmienić.

## Krok 3. Karta ćwiczeń

Jest polecenie `/cwiczenia` (`.claude/skills/cwiczenia/SKILL.md`): przeczytaj je i wykonaj jego kroki z tymi
zmianami:
- zakres to lista z kroku 2 (dokładnie te wymagania), a najwięcej zadań dostają **te same rodzaje błędów**: inne
  liczby i historyjki niż w pracy, w której był błąd;
- folder: `materialy/RRRR-MM-DD-powtorka-<temat>/`, tytuł na karcie „Powtórka: <temat>”;
- w odpowiedziach dla rodzica, przy każdym zadaniu, z którego błędu w historii się wzięło.

Kontrola sprawdzającego jak w `/cwiczenia`. Nie ma polecenia `/cwiczenia`: powiedz, że kartę powtórki robi ono
(doda je `/przywroc-etap 3`), i zakończ, nie robiąc karty bez wzoru i bez kontroli.

## Krok 4. Zestaw na tablet

Jest plik `cwiczenia.html` w głównym folderze pracowni, a w folderze powtórki nie ma jeszcze `zestaw.js`: zrób go
i dopisz do `materialy/zestawy.js` według `zestaw-na-tablet.md` (z tej teczki), z zadań już sprawdzonych. Tytuł
zestawu: „Powtórka: <temat>”. Nie ma `cwiczenia.html`: pomiń ten krok.

## Krok 5. Historia i podsumowanie

- Na górze `historia/<przezwisko>/prace.md` dopisz krótki wpis: data, „powtórka przygotowana”, folder, wymagania
  (identyfikatory), czy jest zestaw na tablet. W `postepy.md`, w kolumnie „Uwagi” tych wymagań, dopisz
  „powtórka RRRR-MM-DD”. Stanów nie zmieniaj.
- Podsumowanie w 3–5 zdaniach: z czego jest powtórka i dlaczego, ile zadań, czy jest zestaw na tablet; po
  zrobieniu karty sprawdź ją `/sprawdz-prace`, a wynik z tabletu wklej w `/postepy`. Wtedy historia się
  zaktualizuje.
