# Pobranie repozytorium kursu do folderu tymczasowego

Wynik: rozpakowane repozytorium w `<folder tymczasowy>/korepetytor-pobrane/domowy-korepetytor-main/`. Do pracowni
nic nie trafia.

Mac:

```sh
T="${TMPDIR:-/tmp}/korepetytor-pobrane"
rm -rf "$T" && mkdir -p "$T"
curl -fsSL --retry 2 -o "$T/domowy-korepetytor.zip" "https://github.com/agenciai-org/domowy-korepetytor/archive/refs/heads/main.zip"
unzip -q "$T/domowy-korepetytor.zip" -d "$T" && ls "$T/domowy-korepetytor-main/etapy"
```

Windows (PowerShell, `curl` to tu inne polecenie, dlatego `curl.exe`):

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
Get-ChildItem -LiteralPath "$T\domowy-korepetytor-main\etapy" | Select-Object -ExpandProperty Name
```

## Gdy pobranie się nie uda

Brak internetu albo strona niedostępna: powiedz to prostymi słowami i zaproponuj drogę przez przeglądarkę: otworzyć
https://github.com/agenciai-org/domowy-korepetytor, kliknąć zielony przycisk „Code”, potem „Download ZIP”. Plik
`domowy-korepetytor-main.zip` trafi do folderu Pobrane (Downloads); Safari może go od razu rozpakować do folderu
`domowy-korepetytor-main` – wtedy użyj tego folderu. Poproś, żeby rodzic dołączył plik do rozmowy („+” → „Add files
or photos”) albo powiedział, gdzie go zapisał. Potem umieść go w folderze tymczasowym (plików z Pobranych nie usuwaj):

- plik ZIP: Mac `T="${TMPDIR:-/tmp}/korepetytor-pobrane"; mkdir -p "$T" && unzip -q "<plik>" -d "$T" && ls "$T/domowy-korepetytor-main/etapy"`;
  Windows `$T = Join-Path $env:TEMP 'korepetytor-pobrane'; New-Item -ItemType Directory -Force -Path $T | Out-Null; Expand-Archive -LiteralPath '<plik>' -DestinationPath $T; Get-ChildItem -LiteralPath "$T\domowy-korepetytor-main\etapy" -Name`;
- folder `domowy-korepetytor-main`: Mac `T="${TMPDIR:-/tmp}/korepetytor-pobrane"; mkdir -p "$T" && cp -R "<folder>" "$T/" && ls "$T/domowy-korepetytor-main/etapy"`;
  Windows `$T = Join-Path $env:TEMP 'korepetytor-pobrane'; New-Item -ItemType Directory -Force -Path $T | Out-Null; Copy-Item -LiteralPath '<folder>' -Destination $T -Recurse; Get-ChildItem -LiteralPath "$T\domowy-korepetytor-main\etapy" -Name`.

Pobrany folder może mieć inną nazwę (np. `domowy-korepetytor-main 2`): wtedy w poleceniach wpisz jego nazwę zamiast
`<folder>`, ale w folderze tymczasowym ma się nazywać `domowy-korepetytor-main` (Mac: `cp -R "<folder>" "$T/domowy-korepetytor-main"`;
Windows: `Copy-Item -LiteralPath '<folder>' -Destination (Join-Path $T 'domowy-korepetytor-main') -Recurse`).
