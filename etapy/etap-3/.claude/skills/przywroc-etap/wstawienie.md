# Wstawienie etapu do pracowni

Uruchamiaj w folderze pracowni, po udanej kopii (`/kopia`) i po pobraniu (`pobranie.md`). W pierwszej linii wpisz
wybrany etap: `etap-1`, `etap-2`, `etap-3`, `etap-4` albo `gotowe`.

Co robi polecenie:

- `.claude/skills/<polecenie>` i `.claude/agents/<plik>` z etapu: gdy rodzic takiego nie ma → dodaje; gdy ma takie
  samo → nic; gdy ma wzorcowe z zestawu albo z wcześniejszego etapu (niezmienione) → odkłada je do „Poprzedniej
  wersji” i wstawia nowsze; gdy ma własne → zostawia, a wzorcowe kopiuje do `wzorcowe-do-porownania`.
- `wiedza/`: dokłada tylko pliki, których brak. Istniejących nie zmienia; gdy plik rodzica o tej samej nazwie różni
  się od gotowego, gotowy kopiuje do `wzorcowe-do-porownania/wiedza/` i wypisuje „Twoj plik zostaje”.
- Tylko `gotowe`: przenosi `cwiczenia.html`, `aplikacja/` i `PRZEPIS.md` do „Poprzedniej wersji” i wstawia te
  z etapu (takich samych jak w etapie nie rusza); gdy nie ma `materialy/zestawy.js`, dokłada przykładowy zestaw
  z `materialy-przyklad/` (bez nadpisywania).
- `CLAUDE.md`, `materialy/` (poza przykładowym zestawem), `zrodla/` i `historia/` zostają nietknięte.

Mac:

```sh
ETAP=etap-2
setopt NULL_GLOB 2>/dev/null || true   # zsh: wzorzec * bez dopasowan nie jest bledem
R="${TMPDIR:-/tmp}/korepetytor-pobrane/domowy-korepetytor-main"
E="$R/etapy/$ETAP"
NAZWA="$(basename "$PWD" | LC_ALL=C sed -e 's/[^A-Za-z0-9-]/-/g' -e 's/--*/-/g' -e 's/^-//' -e 's/-$//')"
[ -n "$NAZWA" ] || NAZWA=pracownia
K="$(dirname "$PWD")/Kopie-korepetytora/$NAZWA-przed-etapem-$(date +%Y-%m-%d-%H%M)"; B="$K"; n=2
while [ -e "$K" ]; do K="$B-$n"; n=$((n + 1)); done
# czy element pracowni ($1, np. .claude/skills/sprawdzian) jest dokladnie wzorcowym z zestawu albo z ktoregos etapu
wzorcowe() { for w in "$R/start/$1" "$R"/etapy/*/"$1"; do [ -e "$w" ] && diff -rq "$w" "$1" >/dev/null 2>&1 && return 0; done; return 1; }
odloz() { mkdir -p "$K/$(dirname "$1")" && mv "$1" "$K/$(dirname "$1")/" || { echo "Nie udalo sie przeniesc: $1"; return 1; }; }
if [ ! -d "$E/.claude" ]; then
  echo "W pobranym pliku nie ma etapu: $E"
else
  mkdir -p "$K"
  for z in "$E"/.claude/skills/* "$E"/.claude/agents/*; do
    [ -e "$z" ] || continue
    c=".claude/${z#"$E"/.claude/}"
    if [ ! -e "$c" ]; then
      mkdir -p "$(dirname "$c")" && cp -R "$z" "$c" && echo "Dodane: $c"
    elif diff -rq "$z" "$c" >/dev/null 2>&1; then
      :
    elif wzorcowe "$c"; then
      odloz "$c" && cp -R "$z" "$c" && echo "Zaktualizowane wzorcowe: $c"
    else
      mkdir -p "$K/wzorcowe-do-porownania" && cp -R "$z" "$K/wzorcowe-do-porownania/" &&
        echo "Twoje zostaje: $c; wzorcowe do porownania: $K/wzorcowe-do-porownania/$(basename "$z")"
    fi
  done
  if [ -d "$E/wiedza" ]; then
    (cd "$E/wiedza" && find . -type f) | while IFS= read -r f; do
      f="${f#./}"
      if [ ! -e "wiedza/$f" ]; then
        mkdir -p "wiedza/$(dirname "$f")" && cp "$E/wiedza/$f" "wiedza/$f" && echo "Dodany plik wymagan: wiedza/$f"
      elif ! cmp -s "$E/wiedza/$f" "wiedza/$f"; then
        mkdir -p "$K/wzorcowe-do-porownania/wiedza/$(dirname "$f")" && cp "$E/wiedza/$f" "$K/wzorcowe-do-porownania/wiedza/$f" &&
          echo "Twoj plik zostaje: wiedza/$f; gotowy do porownania: $K/wzorcowe-do-porownania/wiedza/$f"
      fi
    done
  fi
  if [ "$ETAP" = gotowe ]; then
    for x in cwiczenia.html aplikacja PRZEPIS.md; do
      [ -e "$E/$x" ] || { echo "W etapie nie ma: $x"; continue; }
      if [ -e "$x" ] && diff -rq "$E/$x" "$x" >/dev/null 2>&1; then continue; fi   # taki sam jak w etapie
      if [ -e "$x" ]; then odloz "$x" || continue; fi
      cp -R "$E/$x" "$x" && echo "Wstawione: $x"
    done
    if [ ! -e materialy/zestawy.js ] && [ -d "$E/materialy-przyklad" ]; then
      mkdir -p materialy && cp -Rn "$E/materialy-przyklad/." materialy/ ; echo "Dodany przykladowy zestaw cwiczen"
    fi
  fi
  if [ -z "$(ls -A "$K")" ]; then rmdir "$K"; echo "Niczego nie trzeba bylo odkladac."; else echo "Poprzednia wersja: $K"; fi
  ls .claude/skills .claude/agents 2>/dev/null; true
fi
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
$etap = 'etap-2'
$prac = (Get-Location).Path
$R = Join-Path $env:TEMP 'korepetytor-pobrane\domowy-korepetytor-main'
$E = Join-Path $R "etapy\$etap"
if (-not (Test-Path -LiteralPath "$E\.claude")) { throw "W pobranym pliku nie ma etapu: $E" }
$nazwa = (Split-Path $prac -Leaf) -creplace '[^A-Za-z0-9-]', '-' -replace '-{2,}', '-' -replace '^-|-$', ''
if (-not $nazwa) { $nazwa = 'pracownia' }
$baza = Join-Path (Split-Path $prac -Parent) ('Kopie-korepetytora\' + $nazwa + '-przed-etapem-' + (Get-Date -Format 'yyyy-MM-dd-HHmm'))
$K = $baza; $n = 2
while (Test-Path -LiteralPath $K) { $K = "$baza-$n"; $n++ }
New-Item -ItemType Directory -Force -Path $K | Out-Null
# czy dwa pliki albo foldery maja dokladnie te same pliki z ta sama trescia
function TakieSame($a, $b) {
  if (-not (Test-Path -LiteralPath $a) -or -not (Test-Path -LiteralPath $b)) { return $false }
  $ra = (Get-Item -LiteralPath $a -Force).FullName; $rb = (Get-Item -LiteralPath $b -Force).FullName
  $la = @(Get-ChildItem -LiteralPath $ra -Recurse -File -Force); $lb = @(Get-ChildItem -LiteralPath $rb -Recurse -File -Force)
  if ($la.Count -ne $lb.Count) { return $false }
  foreach ($f in $la) {
    $g = $rb + $f.FullName.Substring($ra.Length)
    if (-not (Test-Path -LiteralPath $g -PathType Leaf)) { return $false }
    if ((Get-FileHash -LiteralPath $f.FullName).Hash -ne (Get-FileHash -LiteralPath $g).Hash) { return $false }
  }
  return $true
}
# czy element pracowni ($c, np. .claude\skills\sprawdzian) jest dokladnie wzorcowym z zestawu albo z ktoregos etapu
function Wzorcowe($c) {
  $wzory = @(Join-Path $R "start\$c") + @(Get-ChildItem -LiteralPath (Join-Path $R 'etapy') -Directory | ForEach-Object { Join-Path $_.FullName $c })
  foreach ($w in $wzory) { if (TakieSame $w $c) { return $true } }
  return $false
}
function Odloz($c) {
  $d = Join-Path $K (Split-Path $c -Parent)
  New-Item -ItemType Directory -Force -Path $d | Out-Null
  Move-Item -LiteralPath $c -Destination $d
  if (Test-Path -LiteralPath $c) { throw "Nie udalo sie przeniesc: $c" }
}
foreach ($rodzaj in 'skills', 'agents') {
  $zrodlo = Join-Path $E ".claude\$rodzaj"
  if (-not (Test-Path -LiteralPath $zrodlo)) { continue }
  New-Item -ItemType Directory -Force -Path ".claude\$rodzaj" | Out-Null
  foreach ($z in Get-ChildItem -LiteralPath $zrodlo -Force) {
    $c = ".claude\$rodzaj\$($z.Name)"
    if (-not (Test-Path -LiteralPath $c)) {
      Copy-Item -LiteralPath $z.FullName -Destination $c -Recurse; "Dodane: $c"
    } elseif (TakieSame $z.FullName $c) {
    } elseif (Wzorcowe $c) {
      Odloz $c; Copy-Item -LiteralPath $z.FullName -Destination $c -Recurse; "Zaktualizowane wzorcowe: $c"
    } else {
      $wz = Join-Path $K 'wzorcowe-do-porownania'
      New-Item -ItemType Directory -Force -Path $wz | Out-Null
      Copy-Item -LiteralPath $z.FullName -Destination (Join-Path $wz $z.Name) -Recurse
      "Twoje zostaje: $c; wzorcowe do porownania: $wz\$($z.Name)"
    }
  }
}
$W = Join-Path $E 'wiedza'
if (Test-Path -LiteralPath $W) {
  $rw = (Get-Item -LiteralPath $W).FullName
  foreach ($f in Get-ChildItem -LiteralPath $rw -Recurse -File -Force) {
    $cel = Join-Path 'wiedza' $f.FullName.Substring($rw.Length + 1)
    if (-not (Test-Path -LiteralPath $cel)) {
      New-Item -ItemType Directory -Force -Path (Split-Path $cel -Parent) | Out-Null
      Copy-Item -LiteralPath $f.FullName -Destination $cel; "Dodany plik wymagan: $cel"
    } elseif ((Get-FileHash -LiteralPath $f.FullName).Hash -ne (Get-FileHash -LiteralPath $cel).Hash) {
      $wz = Join-Path $K "wzorcowe-do-porownania\$cel"
      New-Item -ItemType Directory -Force -Path (Split-Path $wz -Parent) | Out-Null
      Copy-Item -LiteralPath $f.FullName -Destination $wz
      "Twoj plik zostaje: $cel; gotowy do porownania: $wz"
    }
  }
}
if ($etap -eq 'gotowe') {
  foreach ($x in 'cwiczenia.html', 'aplikacja', 'PRZEPIS.md') {
    if (-not (Test-Path -LiteralPath (Join-Path $E $x))) { "W etapie nie ma: $x"; continue }
    if (TakieSame (Join-Path $E $x) $x) { continue }   # taki sam jak w etapie
    if (Test-Path -LiteralPath $x) { Odloz $x }
    Copy-Item -LiteralPath (Join-Path $E $x) -Destination $x -Recurse; "Wstawione: $x"
  }
  if (-not (Test-Path -LiteralPath 'materialy\zestawy.js') -and (Test-Path -LiteralPath "$E\materialy-przyklad")) {
    New-Item -ItemType Directory -Force -Path 'materialy' | Out-Null
    Get-ChildItem -LiteralPath "$E\materialy-przyklad" -Force |
      Where-Object { -not (Test-Path -LiteralPath (Join-Path 'materialy' $_.Name)) } |
      Copy-Item -Destination 'materialy' -Recurse
    'Dodany przykladowy zestaw cwiczen'
  }
}
if (-not (Get-ChildItem -LiteralPath $K -Force)) { Remove-Item -LiteralPath $K; 'Niczego nie trzeba bylo odkladac.' } else { "Poprzednia wersja: $K" }
Get-ChildItem -LiteralPath '.claude\skills', '.claude\agents' -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Name
```
