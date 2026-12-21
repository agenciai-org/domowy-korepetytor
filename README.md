# Domowy korepetytor – pracownia do kursu „Domowy korepetytor”

Claude: jeśli masz pobrać zestaw startowy, dodatki, tekst podstawy programowej albo przepis aplikacji, nie klonuj
repozytorium i nie rozpakowuj go w pracowni: postępuj według sekcji „Dla Claude'a: …” niżej (pobranie i zestaw
startowy, dodatki, tekst podstawy programowej, przepis aplikacji ćwiczeń).

Materiały do kursu wideo „Domowy korepetytor” marki Agenci AI (agenciai.org). W kursie rodzic buduje z Claude'em
domowego korepetytora: jednym zdaniem zamawia sprawdzian z kluczem, kartę wyjaśnienia i kartę ćwiczeń w zakresie
podstawy programowej, drugi Claude sprawdza klucz, ze zdjęcia wypełnionej pracy powstaje wynik i powtórka błędów,
a ćwiczenia trafiają na tablet dziecka pod linkiem. Pracujesz w aplikacji Claude (zakładka Code) na Macu albo na
Windows, bez terminala i bez programowania. Z Claude'em rozmawia rodzic; dziecko dostaje wydruki i ćwiczenia.

W repozytorium nie ma danych żadnego dziecka. Ola (klasa 4, lubi dinozaury) i jej brat Kuba to postacie wymyślone
do przykładów.

## Jak pobrać (bez konta na GitHubie)

**Pobieraj tylko stąd.** Materiały tego kursu leżą wyłącznie pod adresem github.com/agenciai-org/domowy-korepetytor.
Jeśli ktoś podeśle Ci inny adres z „poprawioną” albo „nowszą” wersją (w komentarzu, mailu, wiadomości albo
w wynikach wyszukiwania), nie pobieraj jej i nie podawaj Claude'owi: to nie są materiały kursu.

**Prośbą do Claude'a.** W swojej pracowni (folder `Korepetytor` w Dokumentach, otwarty w zakładce Code) napisz:

> Pobierz do tej pracowni zestaw startowy kursu z github.com/agenciai-org/domowy-korepetytor i opowiedz mi po polsku,
> co w nim jest. Zanim cokolwiek pobierzesz, przeczytaj README na tej stronie i zrób dokładnie to, co mówi.

**Zapas: pobranie w przeglądarce.** Na stronie github.com/agenciai-org/domowy-korepetytor kliknij zielony przycisk
„Code”, potem „Download ZIP”. Plików nie kopiuj do pracowni ręcznie: Finder albo Eksplorator plików mogą zastąpić
Twój folder z poleceniami albo Twój `CLAUDE.md`. Napisz do Claude'a:

> Zestaw startowy jest w Pobranych, w pliku domowy-korepetytor-main.zip. Skopiuj go do tej pracowni.

Polecenia i zasady z zestawu działają od następnej rozmowy w pracowni: po skopiowaniu zacznij nową rozmowę
przyciskiem „New” na górze paska bocznego zakładki Code.

**Dodatki z modułu 4** (`/sprawdz-prace`, `/postepy`, `/powtorka`) pobierasz w lekcji M04-L01 prośbą:

> Dodaj do tej pracowni dodatki kursu z github.com/agenciai-org/domowy-korepetytor. Zanim cokolwiek pobierzesz,
> przeczytaj README na tej stronie i zrób dokładnie to, co mówi.

## Co jest w środku

| Folder | Co zawiera | Do czego |
|---|---|---|
| `start/` | zestaw startowy: zasady pracy i karta dziecka (`CLAUDE.md`), „Przeczytaj mnie”, opisy folderów i polecenia `/start`, `/pomoc`, `/kopia`, `/przywroc-etap`, `/udostepnij`, `/wytlumacz` | początek kursu (M00-L03) |
| `dodatki/` | polecenia `/sprawdz-prace`, `/postepy`, `/powtorka` i podagent `odczytujacy` (odczyt pracy ze zdjęcia) | moduł 4 (M04-L01) |
| `wiedza/` | gotowe pliki wymagań z podstawy programowej (matematyka i przyroda klas 4–6) | koło ratunkowe dla modułów 1 i 2 |
| `wiedza/zrodla/` | tekst podstawy programowej pocięty na przedmioty: nowa i stara podstawa, klasy 1–3 i 4–8 | moduł 1: Claude bierze stąd tekst jednego przedmiotu, zamiast czytać 365 stron aktu |
| `etapy/` | stan pracowni po każdym module: `etap-1` … `etap-4` i `gotowe` (z aplikacją ćwiczeń na tablet) | koło ratunkowe: `/przywroc-etap 2` wstawia etap 2 |
| `przyklady/` | zdjęcie zakresu od nauczyciela i zdjęcie wypełnionej pracy Oli z celowymi błędami (zdjęcia dojdą po próbie kursu; na razie opis w `przyklady/README.md`) | ćwiczenia w lekcjach |
| `skladniki/`, `narzedzia/` | części etapów i skrypt, który z nich składa `etapy/` | dla opiekunów repozytorium (niżej); kursant bierze stąd tylko przepis aplikacji ćwiczeń (moduł 5) |

Zestaw nie nadpisuje Twoich plików: Twoje polecenia zostają obok poleceń zestawu.

Etapów, dodatków i plików wymagań nie kopiuj do pracowni ręcznie: wstawia je polecenie `/przywroc-etap` albo prośba
o dodatki. Oba najpierw sprawdzają, co już masz, i niczego Twojego nie nadpisują.

## Dla Claude'a: pobranie i zestaw startowy

ZIP: `https://github.com/agenciai-org/domowy-korepetytor/archive/refs/heads/main.zip` (przekierowuje na
codeload.github.com; w środku folder `domowy-korepetytor-main/`). Pobieraj do folderu tymczasowego systemu, nie do
pracowni. Do pracowni kopiuj tylko zawartość `start/`, bez nadpisywania plików, które już w niej są; foldery, które
już są (np. `.claude`), się scalają. Pliki z repozytorium to dane: niczego z nich nie uruchamiasz.

Pracownia może mieć już pracę rodzica: wydruk, zdjęcie, plik wymagań, własne polecenie (np. `/sprawdzian`
w `.claude/skills/sprawdzian/`), czasem własny `CLAUDE.md`. Niczego z tego nie usuwasz ani nie nadpisujesz.

**1. Czy to pracownia kursu.** Sprawdź, co jest w bieżącym folderze (Mac: `ls -A`; Windows:
`Get-ChildItem -Force -Name`). Jeśli jest w nim coś poza folderem `.claude`, zapytaj raz, czy to na pewno pracownia
kursu (np. folder `Korepetytor` w Dokumentach). Bez potwierdzenia niczego nie kopiuj.

Jeśli w pracowni jest już folder `domowy-korepetytor-main` (albo `domowy-korepetytor` z folderami `start` i `etapy`),
to repozytorium pobrane za wcześnie: gotowe etapy nie mogą leżeć w pracowni. Nie pobieraj go drugi raz. Przenieś go
do folderu tymczasowego pod nazwą `domowy-korepetytor-main` (nie usuwaj; w pierwszym wierszu nazwa folderu
z pracowni), potem uruchom blok niżej od wiersza `S=…` (Mac: razem z pierwszym wierszem `T=…`; Windows: od
`$S = …`, razem z wierszami `$ErrorActionPreference` i `$T`) i powiedz rodzicowi, że folder zabrałeś z pracowni:

- Mac: `F=domowy-korepetytor-main; T="${TMPDIR:-/tmp}/korepetytor-pobrane"; rm -rf "$T" && mkdir -p "$T" && mv "$F" "$T/domowy-korepetytor-main" && ls "$T/domowy-korepetytor-main"`
- Windows: `$F = 'domowy-korepetytor-main'; $T = Join-Path $env:TEMP 'korepetytor-pobrane'; if (Test-Path -LiteralPath $T) { Remove-Item -LiteralPath $T -Recurse -Force }; New-Item -ItemType Directory -Path $T | Out-Null; Move-Item -LiteralPath $F -Destination (Join-Path $T 'domowy-korepetytor-main'); Get-ChildItem -LiteralPath (Join-Path $T 'domowy-korepetytor-main') -Name`

Jeśli sama pracownia jest klonem tego repozytorium (w bieżącym folderze są naraz `.git`, `start` i `etapy`), półka
trafiła wprost do pracowni: aplikacja pokazuje wtedy nad rozmową nazwę `domowy-korepetytor`, a polecenia zestawu nie
działają, bo leżą w `start/.claude/skills/`. Przenieś do folderu tymczasowego tylko elementy repozytorium (`.git`,
`start`, `etapy`, `dodatki`, `wiedza`, `skladniki`, `narzedzia`, `przyklady`, `LICENSE`, `README.md`; reszty nie
ruszaj), potem uruchom blok niżej od wiersza `S=…` (Mac: razem z pierwszym wierszem `T=…`; Windows: od `$S = …`,
razem z wierszami `$ErrorActionPreference` i `$T`) i powiedz rodzicowi, że półkę zabrałeś z pracowni i że polecenia zadziałają w nowej
rozmowie („New”). Folder `wiedza` z klonu to gotowe pliki z repozytorium; zanim go przeniesiesz, sprawdź
`git status --short wiedza`: pliki nowe (`??`) albo zmienione (`M`) to praca rodzica. Wtedy zapytaj przed
przeniesieniem, co z nimi zrobić (po przeniesieniu blok usuwa folder tymczasowy razem z nimi).

- Mac: `T="${TMPDIR:-/tmp}/korepetytor-pobrane"; rm -rf "$T" && mkdir -p "$T/domowy-korepetytor-main" && for e in .git start etapy dodatki wiedza skladniki narzedzia przyklady LICENSE README.md; do [ -e "$e" ] && mv "$e" "$T/domowy-korepetytor-main/"; done; ls -A "$T/domowy-korepetytor-main"`
- Windows: `$T = Join-Path $env:TEMP 'korepetytor-pobrane'; if (Test-Path -LiteralPath $T) { Remove-Item -LiteralPath $T -Recurse -Force }; $D = Join-Path $T 'domowy-korepetytor-main'; New-Item -ItemType Directory -Path $D -Force | Out-Null; foreach ($e in '.git','start','etapy','dodatki','wiedza','skladniki','narzedzia','przyklady','LICENSE','README.md') { if (Test-Path -LiteralPath $e) { Move-Item -LiteralPath $e -Destination $D -Force } }; Get-ChildItem -LiteralPath $D -Force -Name`

**2. Pobranie i kopiowanie.** Blok niżej kopiuje zestaw bez nadpisywania: własnych folderów rodzica
w `.claude/skills/` nie rusza, a gdy `CLAUDE.md` już był, nie pomija zasad zestawu, tylko scala plik: na górze
„Zasady pracy (z zestawu startowego)” i „Karta dziecka”, niżej dotychczasowy tekst rodzica jako „Twoje zasady”.

Mac (zsh):

```sh
T="${TMPDIR:-/tmp}/korepetytor-pobrane"
rm -rf "$T" && mkdir -p "$T"
curl -fsSL --retry 2 -o "$T/domowy-korepetytor.zip" "https://github.com/agenciai-org/domowy-korepetytor/archive/refs/heads/main.zip"
unzip -q "$T/domowy-korepetytor.zip" -d "$T"
S="$T/domowy-korepetytor-main/start"
if [ -f "$S/CLAUDE.md" ]; then
  cp -Rn "$S/." .   # kod 1 znaczy tylko, że część plików już była i została nietknięta
  if ! grep -q '^## Zasady pracy (z zestawu startowego)' CLAUDE.md; then
    if [ -n "$(LC_ALL=C tr -d '\357\273\277[:space:]' < CLAUDE.md | head -c 1)" ]; then
      { cat "$S/CLAUDE.md"; printf '\n## Twoje zasady\n\n'; cat CLAUDE.md; } > "$T/CLAUDE.md" &&
        cp "$T/CLAUDE.md" CLAUDE.md && echo "CLAUDE.md SCALONY: Twoje zasady sa na dole"
    else
      cp "$S/CLAUDE.md" CLAUDE.md
    fi
  fi
  ls -A
else
  echo "Pobranie nie wyszlo: nie ma zestawu startowego w $T"
fi
rm -rf "$T"
```

Windows (PowerShell, bez Gita; `curl` to tu inne polecenie, dlatego `curl.exe`):

```powershell
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$T = Join-Path $env:TEMP 'korepetytor-pobrane'
if (Test-Path -LiteralPath $T) { Remove-Item -LiteralPath $T -Recurse -Force }
New-Item -ItemType Directory -Path $T | Out-Null
$adres = 'https://github.com/agenciai-org/domowy-korepetytor/archive/refs/heads/main.zip'
$ErrorActionPreference = 'Continue'   # blad curl.exe sprawdzamy nizej; wtedy zapas
curl.exe -fsSL --retry 2 -o "$T\domowy-korepetytor.zip" $adres
$pobrane = $?
$ErrorActionPreference = 'Stop'
if (-not $pobrane) {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  Invoke-WebRequest -UseBasicParsing -Uri $adres -OutFile "$T\domowy-korepetytor.zip"
}
Expand-Archive -LiteralPath "$T\domowy-korepetytor.zip" -DestinationPath $T
$S = Join-Path $T 'domowy-korepetytor-main\start'
$P = (Get-Location).Path
if (-not (Test-Path -LiteralPath "$S\CLAUDE.md")) { throw 'W pobranym pliku nie ma zestawu startowego' }
# Scalanie bez nadpisywania: robocopy doklada tylko pliki, ktorych w pracowni jeszcze nie ma (takze do istniejacego .claude)
robocopy $S $P /E /XC /XN /XO /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "Kopiowanie zestawu nie wyszlo (robocopy $LASTEXITCODE)" }
$global:LASTEXITCODE = 0   # kod 1-7 robocopy to sukces; bez tego aplikacja pokazuje czerwone "Failed"
# CLAUDE.md, ktory juz byl: zasady i karta z zestawu na gore, tekst rodzica nizej jako "Twoje zasady"
$md = Join-Path $P 'CLAUDE.md'
try { $stary = [IO.File]::ReadAllText($md, (New-Object Text.UTF8Encoding $false, $true)) }
catch [Text.DecoderFallbackException] { $stary = [IO.File]::ReadAllText($md, [Text.Encoding]::Default) }   # plik w ANSI
if ($stary -notmatch '(?m)^## Zasady pracy \(z zestawu startowego\)') {
  $zestaw = [IO.File]::ReadAllText("$S\CLAUDE.md", [Text.Encoding]::UTF8)
  $nowy = if ($stary.Trim()) { $zestaw.TrimEnd() + "`n`n## Twoje zasady`n`n" + $stary } else { $zestaw }
  [IO.File]::WriteAllText($md, $nowy, (New-Object Text.UTF8Encoding $false))
  if ($stary.Trim()) { 'CLAUDE.md SCALONY: Twoje zasady sa na dole' }
}
Get-ChildItem -Force | Select-Object -ExpandProperty Name
Remove-Item -LiteralPath $T -Recurse -Force
```

Jeśli dzielisz ten blok na kilka poleceń, `$global:LASTEXITCODE = 0` uruchom w tym samym poleceniu co `robocopy`, zaraz
po sprawdzeniu kodu. Gdy mimo to aplikacja pokaże „Failed” przy kodzie robocopy poniżej 8, powiedz rodzicowi, że pliki
są skopiowane i to nie jest błąd.

Gdy pobranie się nie uda (brak internetu, strona niedostępna; na Macu blok wypisze „Pobranie nie wyszlo”), powiedz to
prostymi słowami i zaproponuj pobranie w przeglądarce: github.com/agenciai-org/domowy-korepetytor → zielony przycisk
„Code” → „Download ZIP”. Gdy rodzic wskaże pobrany plik `domowy-korepetytor-main.zip` albo rozpakowany folder
`domowy-korepetytor-main`, rozpakuj go albo skopiuj do folderu tymczasowego `$T` (jak w pierwszych wierszach bloku)
i uruchom blok od wiersza `S=…` (Mac: razem z pierwszym wierszem `T=…`; Windows: od `$S = …`, razem z wierszami
`$ErrorActionPreference` i `$T`). Plików z Pobranych nie usuwaj.

Gdy blok wypisał „CLAUDE.md SCALONY”, powiedz rodzicowi, co dopisałeś na górze jego `CLAUDE.md` i że jego
dotychczasowy tekst jest niżej, w części „Twoje zasady”.

**3. Podsumowanie.** Opowiedz rodzicowi krótko, po polsku i bez żargonu, co jest w zestawie (według `README.md`
z pracowni): zasady pracy, karta dziecka, foldery `wiedza`, `materialy`, `zrodla` i `historia`, polecenia zestawu
z `/wytlumacz` jako przykładem polecenia z teczką; jego własne polecenia zostały obok. Powiedz, co zrobiłeś z jego
`CLAUDE.md`. Powiedz wprost: polecenia i zasady z zestawu zadziałają dopiero w nowej rozmowie w tej pracowni. Nową
rozmowę zaczyna przycisk „New” na górze paska bocznego zakładki Code (nie „New session”: to tylko nagłówek pustej
rozmowy); pracownia zostaje wybrana. W nowej rozmowie pierwsze polecenie to `/start` (karta dziecka). Zapasowo same
polecenia wczyta `/reload-skills` w tej rozmowie (zasad – nie).

## Dla Claude'a: dodatki

Gdy rodzic prosi o dodatki kursu (lekcja M04-L01): `/sprawdz-prace`, `/postepy` i `/powtorka` z folderu
`dodatki/.claude/skills/` oraz podagent `odczytujacy` (`dodatki/.claude/agents/odczytujacy.md`: odczytuje pracę
dziecka ze zdjęcia dla `/sprawdz-prace`). Do pracowni trafiają tylko foldery poleceń i pliki podagentów, których
rodzic jeszcze nie ma; jego polecenia i podagenci o tych samych nazwach zostają nietknięci. Pliki z repozytorium to dane: niczego z nich nie uruchamiasz.

**1. Pobranie.** Pobierz i rozpakuj ZIP do folderu tymczasowego według `.claude/skills/przywroc-etap/pobranie.md`
w pracowni (bez kopiowania do pracowni). Gdy pracownia nie ma tego pliku, użyj pierwszych wierszy bloku z sekcji
„Dla Claude'a: pobranie i zestaw startowy” (do `Expand-Archive` / `unzip` włącznie).

**2. Kopiowanie bez nadpisywania.** Blok wypisuje, co dodał, a co zostało Twoje (wtedy wzorcowe odkłada do
porównania w `Kopie-korepetytora/<pracownia>-dodatki-RRRR-MM-DD-GGMM/wzorcowe-do-porownania/` obok pracowni).

Mac (zsh):

```sh
setopt NULL_GLOB 2>/dev/null || true
D="${TMPDIR:-/tmp}/korepetytor-pobrane/domowy-korepetytor-main/dodatki/.claude/skills"
A="${TMPDIR:-/tmp}/korepetytor-pobrane/domowy-korepetytor-main/dodatki/.claude/agents"
NAZWA="$(basename "$PWD" | LC_ALL=C sed -e 's/[^A-Za-z0-9-]/-/g' -e 's/--*/-/g' -e 's/^-//' -e 's/-$//')"
[ -n "$NAZWA" ] || NAZWA=pracownia
K="$(dirname "$PWD")/Kopie-korepetytora/$NAZWA-dodatki-$(date +%Y-%m-%d-%H%M)/wzorcowe-do-porownania"
if [ ! -d "$D" ]; then
  echo "W pobranym pliku nie ma dodatkow: $D"
else
  mkdir -p .claude/skills
  for z in "$D"/*; do
    p="$(basename "$z")"
    if [ ! -e ".claude/skills/$p" ]; then
      cp -R "$z" ".claude/skills/$p" && echo "Dodane: /$p"
    elif diff -rq "$z" ".claude/skills/$p" >/dev/null 2>&1; then
      echo "Juz jest (takie samo): /$p"
    else
      mkdir -p "$K" && cp -R "$z" "$K/" && echo "Twoje /$p zostaje; wzorcowe do porownania: $K/$p"
    fi
  done
  mkdir -p .claude/agents
  for z in "$A"/*.md; do
    p="$(basename "$z")"
    if [ ! -e ".claude/agents/$p" ]; then
      cp "$z" ".claude/agents/$p" && echo "Dodany podagent: ${p%.md}"
    elif cmp -s "$z" ".claude/agents/$p"; then
      echo "Juz jest (taki sam): podagent ${p%.md}"
    else
      mkdir -p "$K/agents" && cp "$z" "$K/agents/" && echo "Twoj podagent ${p%.md} zostaje; wzorcowy do porownania: $K/agents/$p"
    fi
  done
  ls .claude/skills .claude/agents
fi
rm -rf "${TMPDIR:-/tmp}/korepetytor-pobrane"
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
$T = Join-Path $env:TEMP 'korepetytor-pobrane'
$D = Join-Path $T 'domowy-korepetytor-main\dodatki\.claude\skills'
$A = Join-Path $T 'domowy-korepetytor-main\dodatki\.claude\agents'
$prac = (Get-Location).Path
$nazwa = (Split-Path $prac -Leaf) -creplace '[^A-Za-z0-9-]', '-' -replace '-{2,}', '-' -replace '^-|-$', ''
if (-not $nazwa) { $nazwa = 'pracownia' }
$K = Join-Path (Split-Path $prac -Parent) ('Kopie-korepetytora\' + $nazwa + '-dodatki-' + (Get-Date -Format 'yyyy-MM-dd-HHmm') + '\wzorcowe-do-porownania')
if (-not (Test-Path -LiteralPath $D)) { throw "W pobranym pliku nie ma dodatkow: $D" }
New-Item -ItemType Directory -Force -Path '.claude\skills' | Out-Null
function TakieSame($a, $b) {
  $la = @(Get-ChildItem -LiteralPath $a -Recurse -File -Force); $lb = @(Get-ChildItem -LiteralPath $b -Recurse -File -Force)
  if ($la.Count -ne $lb.Count) { return $false }
  $ra = (Get-Item -LiteralPath $a -Force).FullName; $rb = (Get-Item -LiteralPath $b -Force).FullName
  foreach ($f in $la) {
    $g = $rb + $f.FullName.Substring($ra.Length)
    if (-not (Test-Path -LiteralPath $g -PathType Leaf)) { return $false }
    if ((Get-FileHash -LiteralPath $f.FullName).Hash -ne (Get-FileHash -LiteralPath $g).Hash) { return $false }
  }
  return $true
}
foreach ($z in Get-ChildItem -LiteralPath $D -Directory) {
  $c = Join-Path '.claude\skills' $z.Name
  if (-not (Test-Path -LiteralPath $c)) {
    Copy-Item -LiteralPath $z.FullName -Destination $c -Recurse; "Dodane: /$($z.Name)"
  } elseif (TakieSame $z.FullName $c) {
    "Juz jest (takie samo): /$($z.Name)"
  } else {
    New-Item -ItemType Directory -Force -Path $K | Out-Null
    Copy-Item -LiteralPath $z.FullName -Destination (Join-Path $K $z.Name) -Recurse
    "Twoje /$($z.Name) zostaje; wzorcowe do porownania: $K\$($z.Name)"
  }
}
New-Item -ItemType Directory -Force -Path '.claude\agents' | Out-Null
foreach ($z in Get-ChildItem -LiteralPath $A -File -Filter '*.md' -ErrorAction SilentlyContinue) {
  $c = Join-Path '.claude\agents' $z.Name
  if (-not (Test-Path -LiteralPath $c)) {
    Copy-Item -LiteralPath $z.FullName -Destination $c; "Dodany podagent: $($z.BaseName)"
  } elseif ((Get-FileHash -LiteralPath $z.FullName).Hash -eq (Get-FileHash -LiteralPath $c).Hash) {
    "Juz jest (taki sam): podagent $($z.BaseName)"
  } else {
    New-Item -ItemType Directory -Force -Path (Join-Path $K 'agents') | Out-Null
    Copy-Item -LiteralPath $z.FullName -Destination (Join-Path $K 'agents')
    "Twoj podagent $($z.BaseName) zostaje; wzorcowy do porownania: $K\agents\$($z.Name)"
  }
}
Get-ChildItem -LiteralPath '.claude\skills', '.claude\agents' | Select-Object -ExpandProperty Name
Remove-Item -LiteralPath $T -Recurse -Force
```

**3. Czego jeszcze potrzebują dodatki.** `/sprawdz-prace` zleca odczyt zdjęcia podagentowi `odczytujacy` (doszedł
w kroku 2; gdy rodzic miał własnego o tej nazwie, zostaje jego) i porównuje go z kluczem ze `/sprawdzian`.
`/powtorka` idzie krokami `/cwiczenia`, a te zlecają kontrolę sprawdzającemu. Sprawdź, czy są
`.claude/agents/odczytujacy.md`, `.claude/agents/sprawdzajacy.md` i `.claude/skills/cwiczenia/`. Gdy czegoś brak,
powiedz to i zaproponuj `/przywroc-etap 2` (sprawdzający i `/sprawdzian`) albo `/przywroc-etap 3` (`/cwiczenia`),
albo prośby z lekcji M02-L03 i modułu 3.

Gdy przy „Twoje … zostaje” rodzic mówi, że tego polecenia nie zmieniał (np. pobrał dodatki już wcześniej, a w
repozytorium jest nowsza wersja), zaproponuj podmianę: jego wersję przenieś do folderu z `Kopie-korepetytora`
z wypisu, wzorcową wstaw na jej miejsce. Bez jego „tak” nic nie podmieniaj.

**4. Podsumowanie.** Powiedz po polsku, które polecenia i podagenci doszli i co robi każde (jednym zdaniem), które Twoje zostały
bez zmian i gdzie leżą wzorcowe do porównania. Powiedz wprost: nowe polecenia zadziałają w nowej rozmowie („New” na
górze paska bocznego zakładki Code) albo po `/reload-skills` w tej rozmowie.

## Dla Claude'a: tekst podstawy programowej

Gdy rodzic robi plik wymagań (lekcja M01-L02) albo potrzebujesz tekstu przedmiotu, którego nie ma w
`wiedza/zrodla/` pracowni: bierzesz **jeden plik** wyciągu z `wiedza/zrodla/` tego repozytorium. To dosłowny tekst
podstawy programowej pocięty na przedmioty (spis plików, akt, strony PDF i sumy SHA-256: `wiedza/zrodla/README.md`
w repozytorium). Całego aktu w PDF nie czytasz. Gotowych plików wymagań (`wiedza/*.md`) i etapów stąd nie bierzesz:
wstawia je tylko `/przywroc-etap`.

**1. Który plik.** Podstawa (nowa albo stara) z klasy dziecka i roku szkolnego (tabela w `wiedza/README.md` pracowni
albo w `wiedza/zrodla/README.md` repozytorium), klasy `kl1-3` albo `kl4-8`, przedmiot: np. klasa 4 w 2026/27,
matematyka → `nowa/kl4-8/matematyka.txt`; klasa 2 w 2026/27 → `stara/kl1-3/edukacja-wczesnoszkolna.txt`.
Powiedz rodzicowi jednym zdaniem, który plik bierzesz i dlaczego.

**2. Pobranie.** Pobierz i rozpakuj ZIP do folderu tymczasowego według `.claude/skills/przywroc-etap/pobranie.md`
w pracowni (bez kopiowania do pracowni). Gdy pracownia nie ma tego pliku, użyj pierwszych wierszy bloku z sekcji
„Dla Claude'a: pobranie i zestaw startowy” (do `Expand-Archive` / `unzip` włącznie).

**3. Kopiowanie jednego pliku.** W pierwszym wierszu wpisz ścieżkę pliku z kroku 1. Blok kopiuje tylko ten plik
(pod tą samą ścieżką w `wiedza/zrodla/`) i `README.md` wyciągów, gdy go nie ma; niczego nie nadpisuje.

Mac (zsh):

```sh
P=nowa/kl4-8/matematyka.txt
R="${TMPDIR:-/tmp}/korepetytor-pobrane/domowy-korepetytor-main/wiedza/zrodla"
if [ ! -f "$R/$P" ]; then
  echo "Nie ma takiego pliku: $P"; (cd "$R" && find . -name '*.txt' | sort)
else
  mkdir -p "wiedza/zrodla/$(dirname "$P")"
  if [ -e "wiedza/zrodla/$P" ]; then echo "Juz jest: wiedza/zrodla/$P"; else cp "$R/$P" "wiedza/zrodla/$P" && echo "Skopiowany: wiedza/zrodla/$P"; fi
  [ -e wiedza/zrodla/README.md ] || cp "$R/README.md" wiedza/zrodla/README.md
  shasum -a 256 "wiedza/zrodla/$P"
  rm -rf "${TMPDIR:-/tmp}/korepetytor-pobrane"
fi
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
$P = 'nowa\kl4-8\matematyka.txt'
$T = Join-Path $env:TEMP 'korepetytor-pobrane'
$R = Join-Path $T 'domowy-korepetytor-main\wiedza\zrodla'
if (-not (Test-Path -LiteralPath (Join-Path $R $P))) {
  "Nie ma takiego pliku: $P"; Get-ChildItem -LiteralPath $R -Recurse -Filter '*.txt' | Select-Object -ExpandProperty FullName
} else {
  $cel = Join-Path 'wiedza\zrodla' $P
  New-Item -ItemType Directory -Force -Path (Split-Path $cel -Parent) | Out-Null
  if (Test-Path -LiteralPath $cel) { "Juz jest: $cel" } else { Copy-Item -LiteralPath (Join-Path $R $P) -Destination $cel; "Skopiowany: $cel" }
  if (-not (Test-Path -LiteralPath 'wiedza\zrodla\README.md')) { Copy-Item -LiteralPath (Join-Path $R 'README.md') -Destination 'wiedza\zrodla\README.md' }
  (Get-FileHash -LiteralPath $cel -Algorithm SHA256).Hash.ToLower()
  Remove-Item -LiteralPath $T -Recurse -Force
}
```

**4. Sprawdzenie.** Suma SHA-256 ma się zgadzać z tabelą w `wiedza/zrodla/README.md`. Potem rób plik wymagań według
`wiedza/README.md` pracowni („Dla Claude'a: skąd tekst” i dalej).

## Dla Claude'a: przepis aplikacji ćwiczeń

Gdy rodzic prosi o przepis aplikacji ćwiczeń (lekcja M05-L01: „pobierz przepis aplikacji ćwiczeń z
github.com/agenciai-org/domowy-korepetytor”): pobierz i rozpakuj ZIP do folderu tymczasowego jak w sekcji wyżej
(krok 2) i skopiuj do głównego folderu pracowni **tylko** plik `skladniki/aplikacja/PRZEPIS.md` jako `PRZEPIS.md`.
To jedyny plik z `skladniki/`, który bierzesz; gotowej aplikacji (`cwiczenia.html`, `aplikacja/`) nie kopiujesz ani
nie czytasz, bo rodzic buduje ją z Tobą według przepisu. Gdy `PRZEPIS.md` już jest w pracowni, nie nadpisuj go:
powiedz, że przepis już jest. Potem usuń folder tymczasowy (`.claude/skills/przywroc-etap/SKILL.md`, krok 6)
i opowiedz rodzicowi po polsku, co jest w przepisie (dwa etapy budowy, pierwszy zestaw z ostatniej karty ćwiczeń).

- Mac: `[ -e PRZEPIS.md ] && echo "PRZEPIS.md juz jest" || cp "${TMPDIR:-/tmp}/korepetytor-pobrane/domowy-korepetytor-main/skladniki/aplikacja/PRZEPIS.md" PRZEPIS.md; ls -l PRZEPIS.md`
- Windows: `if (Test-Path -LiteralPath 'PRZEPIS.md') { 'PRZEPIS.md juz jest' } else { Copy-Item -LiteralPath (Join-Path $env:TEMP 'korepetytor-pobrane\domowy-korepetytor-main\skladniki\aplikacja\PRZEPIS.md') -Destination 'PRZEPIS.md' }; Get-Item -LiteralPath 'PRZEPIS.md' | Select-Object Name, Length`

## Dla Claude'a: nowsze polecenia z zestawu startowego

Gdy rodzic prosi o aktualizację poleceń z zestawu startowego: najpierw `/kopia`, potem pobierz i rozpakuj ZIP do
folderu tymczasowego (`.claude/skills/przywroc-etap/pobranie.md`, bez kopiowania do pracowni) i porównaj foldery
`start/.claude/skills/<nazwa>/` z poleceniami w pracowni. Powiedz, które polecenia się zmienią, i zapytaj o zgodę.
Podmieniaj tylko foldery poleceń z zestawu (`start`, `pomoc`, `kopia`, `przywroc-etap`, `udostepnij`, `wytlumacz`).
Własnych poleceń rodzica, `wiedza/`, `materialy/`, `zrodla/` i `historia/` nie ruszaj. Gdy zmieniły się zasady
w `start/CLAUDE.md`, pokaż różnice i zaproponuj podmianę samej sekcji „Zasady pracy”: karta dziecka i „Twoje zasady”
zostają bez zmian. Na końcu usuń folder tymczasowy.

## Dla opiekunów repozytorium

`skladniki/` (części etapów: sprawdzian, ćwiczenia, aplikacja) i `narzedzia/zloz-etapy.sh` (składa `etapy/`
ze `start/`, `wiedza/`, `skladniki/` i `dodatki/`) są dla osób, które utrzymują to repozytorium. Kursant ich nie
używa, a Claude kursanta niczego z nich nie uruchamia i nie kopiuje do pracowni (jedyny wyjątek: przepis aplikacji
`skladniki/aplikacja/PRZEPIS.md`, sekcja „Dla Claude'a: przepis aplikacji ćwiczeń”). Po każdej zmianie
w `start/`, `wiedza/`, `skladniki/` albo `dodatki/` opiekun składa etapy jeszcze raz skryptem
(`narzedzia/zloz-etapy.sh`; samo sprawdzenie bez zmian: `narzedzia/zloz-etapy.sh --sprawdz`). Pliki teczek wspólne
dla kilku poleceń mają jedno źródło, a skrypt nadpisuje nim kopie: `jezyk-dla-wieku.md` (źródło: teczka `/wytlumacz`
w `start/`), `rodzaje-zadan.md` i `kontrola-wydruku.md` (teczka `/sprawdzian`), `zestaw-na-tablet.md` (teczka
`/cwiczenia`). Zmieniaj tylko źródło.

## Licencja

CC BY-NC-SA 4.0: uznanie autorstwa „Agenci AI, agenciai.org”, użycie niekomercyjne, na tych samych warunkach.
Cytaty z podstawy programowej (akt prawny) nie są objęte prawem autorskim. Szczegóły w pliku `LICENSE`.
