# Polecenia do /udostepnij (Mac i Windows)

Uruchamiaj w folderze pracowni. Gdzie jest `materialy/2026-12-18-ulamki-rozgrzewka/zestaw.js`, wpisz wybrany zestaw;
gdzie `cwiczenia.html` w `materialy/udostepnione/`, wpisz plik z kroku 1.

## Części

Mac:

```sh
R=robocze/link
Z=materialy/2026-12-18-ulamki-rozgrzewka/zestaw.js
rm -rf "$R" && mkdir -p "$R" materialy/udostepnione
cp cwiczenia.html "$R/szkielet.html" && cp aplikacja/wyglad.css "$R/styl.css" &&
  cp aplikacja/silnik.js "$R/silnik.js" && cp "$Z" "$R/zestaw.js" && ls "$R"
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
$R = 'robocze\link'
$Z = 'materialy\2026-12-18-ulamki-rozgrzewka\zestaw.js'
# rd zamiast Remove-Item -Recurse: PowerShell 5.1 nie usuwa folderow w OneDrive ("Access to the cloud file is denied")
if (Test-Path -LiteralPath $R) { cmd /c "rd /s /q $R 2>nul"; if (Test-Path -LiteralPath $R) { throw "Nie udalo sie usunac $R" } }
New-Item -ItemType Directory -Force -Path $R, 'materialy\udostepnione' | Out-Null
Copy-Item -LiteralPath 'cwiczenia.html' -Destination "$R\szkielet.html"
Copy-Item -LiteralPath 'aplikacja\wyglad.css' -Destination "$R\styl.css"
Copy-Item -LiteralPath 'aplikacja\silnik.js' -Destination "$R\silnik.js"
Copy-Item -LiteralPath $Z -Destination "$R\zestaw.js"
Get-ChildItem -LiteralPath $R | Select-Object -ExpandProperty Name
```

Jeśli `cwiczenia.html` wczytuje inne pliki, dopasuj nazwy: kolejne style dołóż do `styl.css`, a kolejne skrypty do
składania niżej w tej samej kolejności, w jakiej wczytuje je strona (zestaw zawsze przed silnikiem).

## Złożenie

Mac:

```sh
R=robocze/link; CEL=materialy/udostepnione/cwiczenia.html
awk -v R="$R" '
  function wstaw(plik, otw, zam,   l, jest) {
    jest = 0
    while ((getline l < plik) > 0) { if (!jest) { print otw; jest = 1 } print l }
    close(plik); if (jest) print zam
  }
  /<!--STYL-->/    { wstaw(R "/styl.css", "<style>", "</style>"); next }
  /<!--SKRYPTY-->/ { n = split("zestaw.js silnik.js", p, " ")
                     for (i = 1; i <= n; i++) wstaw(R "/" p[i], "<script>", "</script>")
                     next }
  { print }' "$R/szkielet.html" > "$CEL" && ls -l "$CEL"
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
$P = (Get-Location).Path
$R = Join-Path $P 'robocze\link'
$CEL = Join-Path $P 'materialy\udostepnione\cwiczenia.html'
$utf8 = New-Object Text.UTF8Encoding $false
function Czesc($nazwa, $otw, $zam) {
  $plik = Join-Path $R $nazwa
  if (Test-Path -LiteralPath $plik) { $otw + "`n" + [IO.File]::ReadAllText($plik, $utf8) + "`n" + $zam } else { '' }
}
$s = [IO.File]::ReadAllText((Join-Path $R 'szkielet.html'), $utf8)
$s = $s.Replace('<!--STYL-->', (Czesc 'styl.css' '<style>' '</style>'))
$skrypty = 'zestaw.js', 'silnik.js' | ForEach-Object { Czesc $_ '<script>' '</script>' }
$s = $s.Replace('<!--SKRYPTY-->', (($skrypty | Where-Object { $_ }) -join "`n"))
[IO.File]::WriteAllText($CEL, $s, $utf8)
Get-Item -LiteralPath $CEL | Select-Object Name, Length
```

## Kontrola

W `IMIONA` wpisz przezwiska ze wszystkich kart dziecka i imiona z rozmowy, rozdzielone `|` (np. `Ola|Kuba`).

Mac:

```sh
CEL=materialy/udostepnione/cwiczenia.html; R=robocze/link
IMIONA='Ola|Kuba'
echo "Rozmiar: $(du -h "$CEL" | cut -f1)"
echo "Adresy internetowe:"; grep -oE 'https?://[^" <>)]+' "$CEL" | sort -u
echo "Odwolania do innych plikow:"; grep -oE '(src|href)="[^"]*"' "$CEL" | grep -vE '="(#|data:)' | sort -u
echo "Przezwiska i imiona:"; grep -noiE "(^|[^[:alpha:]])($IMIONA)([^[:alpha:]]|$)" "$CEL" | head -20
echo "Do sprawdzenia w zestawie i szkielecie:"
grep -noiE ".{0,40}(szko[lł]|nauczyciel|wychowawc|nazwisk|pani [[:upper:]]|@[[:alnum:]-]+\.|[0-9]{3}[ -]?[0-9]{3}[ -]?[0-9]{3}).{0,40}" "$R/zestaw.js" "$R/szkielet.html" | head -30
true
```

Windows (PowerShell):

```powershell
$ErrorActionPreference = 'Stop'
$CEL = 'materialy\udostepnione\cwiczenia.html'; $R = 'robocze\link'
$imiona = 'Ola|Kuba'
function Krotko($m) { $t = $m.Line.Trim(); "$($m.Path | Split-Path -Leaf):$($m.LineNumber): " + $t.Substring(0, [Math]::Min(120, $t.Length)) }
"Rozmiar: {0:N1} MB" -f ((Get-Item -LiteralPath $CEL).Length / 1MB)
"Adresy internetowe:"
Select-String -LiteralPath $CEL -Encoding UTF8 -Pattern 'https?://[^" <>)]+' -AllMatches | ForEach-Object { $_.Matches.Value } | Sort-Object -Unique
"Odwolania do innych plikow:"
Select-String -LiteralPath $CEL -Encoding UTF8 -Pattern '(src|href)="(?!#|data:)[^"]*"' -AllMatches | ForEach-Object { $_.Matches.Value } | Sort-Object -Unique
"Przezwiska i imiona:"
Select-String -LiteralPath $CEL -Encoding UTF8 -Pattern "(?<!\p{L})($imiona)(?!\p{L})" | Select-Object -First 20 | ForEach-Object { Krotko $_ }
"Do sprawdzenia w zestawie i szkielecie:"
Select-String -LiteralPath "$R\zestaw.js", "$R\szkielet.html" -Encoding UTF8 -Pattern 'szko[lł]|nauczyciel|wychowawc|nazwisk|pani \p{Lu}|@[\w-]+\.|\d{3}[ -]?\d{3}[ -]?\d{3}' | Select-Object -First 30 | ForEach-Object { Krotko $_ }
```

Trafienia w kodzie silnika i w napisach aplikacji to nie dane dziecka. Liczy się tekst, który dziecko albo obcy
zobaczy albo przeczyta w pliku: polecenia zadań, tytuł, napisy na ekranach, komentarze.

## Sprzątanie

- Mac: `rm -rf robocze/link && rmdir robocze 2>/dev/null; true`
- Windows: `if (Test-Path -LiteralPath 'robocze\link') { cmd /c "rd /s /q robocze\link 2>nul" }; if ((Test-Path -LiteralPath 'robocze') -and -not (Get-ChildItem -LiteralPath 'robocze' -Force)) { cmd /c "rd /q robocze 2>nul" }`
  (`rd`, a nie `Remove-Item -Recurse`: PowerShell 5.1 nie usuwa folderów w OneDrive). Jeśli `robocze\link` dalej
  istnieje, powiedz o tym rodzicowi jednym zdaniem; przy następnym `/udostepnij` krok „Części” spróbuje jeszcze raz.
