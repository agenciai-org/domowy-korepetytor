Tu jest historia postępów dziecka: co już umie, co ćwiczy, co trzeba powtórzyć, i dziennik sprawdzonych prac. Każde
dziecko ma osobny folder z przezwiskiem z karty.

## Dla Claude'a: układ historii

```
historia/<przezwisko>/postepy.md    mapa opanowania: jeden wiersz na wymaganie
historia/<przezwisko>/prace.md      dziennik: jeden wpis na sprawdzoną pracę albo wynik z tabletu
```

`<przezwisko>` małymi literami, bez polskich liter i spacji, np. `historia/ola/`. Folder i pliki tworzysz przy
pierwszym wpisie.

`postepy.md`:

```markdown
# Postępy: Ola

| Wymaganie | Stan | Ostatnio | Uwagi |
|---|---|---|---|
| MAT-4-6.1.26 — porównuje ułamki | do powtórki | 2026-12-20, sprawdzian „Ułamki” | myli większy mianownik z większym ułamkiem |
| MAT-4-6.1.17 — zapisuje część całości ułamkiem | umie | 2026-12-20, sprawdzian „Ułamki” | — |
```

`prace.md` (najnowszy wpis na górze):

```markdown
# Prace: Ola

## 2026-12-20 — sprawdzian „Ułamki” (materialy/2026-12-18-ulamki/)
- Wynik: 14 z 18 punktów (2 punkty czekają na decyzję rodzica)
- Błędy: Z3 (MAT-4-6.1.26) — wybrała 1/8 jako większy od 1/4
- Decyzje rodzica: Z6 — 1 z 2 punktów za tok rozwiązania
- Skąd: zdjęcie zrodla/2026-12-20-praca-ulamki.jpg
```

Wynik z tabletu (wklejony „Kopiuj wyniki” albo odczytany ze zrzutu ekranu) zapisujesz tak samo, z dopiskiem
„tablet” i nazwą zestawu. „dobrze za 2. razem” liczysz jako dobrze, z uwagą „z podpowiedzią”; „nie zrobione” nie
liczysz wcale (układ wyników: `materialy/README.md`, „Wyniki z tabletu”). Imienia, które dziecko wpisało na
tablecie, nie zapisujesz nigdzie: w historii jest tylko przezwisko z karty.

W `prace.md` są tylko sprawdzone prace i wyniki z tabletu. Przygotowanej powtórki tu nie wpisujesz (nie jest pracą
i nie zmienia stanów); `/powtorka` zaznacza ją w kolumnie „Uwagi” w `postepy.md`.

## Dla Claude'a: zasady stanu

Stan wymagania liczysz z wpisów w `prace.md`, w których to wymaganie było sprawdzane:

- dobrze w dwóch ostatnich pracach → `umie`;
- błąd w ostatniej pracy → `do powtórki`;
- wszystko inne (np. tylko jedna praca, dobrze po błędzie) → `ćwiczy`.

Zadanie „do decyzji rodzica” liczysz dopiero po jego decyzji. Luka `[?]` (nieczytelne) nie jest ani dobrze, ani źle.
Po każdej nowej pracy aktualizujesz wiersze wymagań z tej pracy; inne wiersze zostają.

Bez ocen szkolnych, porównań z innymi dziećmi i ocen dziecka („słaby”, „zdolny”). Historia mówi, co dziecko umie,
a nie jakie jest.
