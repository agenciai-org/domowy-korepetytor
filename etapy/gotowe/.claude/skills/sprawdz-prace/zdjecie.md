# Zdjęcie pracy: oryginał w `zrodla/`, kopia robocza do odczytu

Polecenia uruchamiaj w folderze pracowni (to folder bieżący; nie zmieniaj go).

## 1. Oryginał do `zrodla/`

Każda strona pracy to osobne zdjęcie. Nazwa: `zrodla/RRRR-MM-DD-praca-<temat>-<strona>.<roz>` (data sprawdzenia,
temat z nazwy folderu sprawy, rozszerzenie oryginału: `jpg` albo `png`, np. `zrodla/2026-12-20-praca-ulamki-zwykle-1.jpg`).
Zawartości zdjęć nie zmieniasz: to oryginały. Niczego nie nadpisujesz: gdy polecenie wypisze „Nazwa zajeta”, dopisz
`-b` przed rozszerzeniem.

- Zdjęcie dołączone do wiadomości (JPG albo PNG; `<roz>` jak w oryginale, `jpeg` zapisz jako `jpg`):
  - Mac: `if [ -e "zrodla/<nazwa>.<roz>" ]; then echo "Nazwa zajeta"; else cp "<źródło>" "zrodla/<nazwa>.<roz>"; fi`
  - Windows: `if (Test-Path -LiteralPath 'zrodla\<nazwa>.<roz>') { 'Nazwa zajeta' } else { Copy-Item -LiteralPath '<zrodlo>' -Destination 'zrodla\<nazwa>.<roz>' }`
- Dołączone HEIC (z iPhone'a): Mac `… sips -s format jpeg "<źródło>" --out "zrodla/<nazwa>.jpg"` (z tym samym
  sprawdzeniem nazwy); Windows: poproś o to samo zdjęcie w JPG.
- Zdjęcie już w `zrodla/` pod nazwą z telefonu (np. `IMG_1234.jpg`): zostaw je pod tą nazwą i użyj jego ścieżki.
  Kilka nowych zdjęć i nie wiadomo, które to ta praca: zapytaj.

## 2. Kopia robocza `robocze/sprawdzenie/strona-<n>.jpg`

Do odczytu zawsze robisz lekką kopię: dłuższy bok najwyżej 2000 px, HEIC zamienia się na JPG, zdjęcie zrobione
bokiem obraca się tak jak w telefonie. Oryginał zostaje bez zmian. Odczytujący czyta tylko kopie robocze.

Mac (działa też dla HEIC):

```sh
Z="<ścieżka do zdjęcia>"; CEL=robocze/sprawdzenie/strona-1.jpg; MAX=2000
mkdir -p robocze/sprawdzenie
osascript -l JavaScript -e 'ObjC.import("ImageIO"); function run(a) { var s = $.CGImageSourceCreateWithURL($.NSURL.fileURLWithPath(a[0]), null); var i = $.CGImageSourceCreateThumbnailAtIndex(s, 0, $({kCGImageSourceCreateThumbnailFromImageAlways: true, kCGImageSourceCreateThumbnailWithTransform: true, kCGImageSourceThumbnailMaxPixelSize: Number(a[2])})); var d = $.CGImageDestinationCreateWithURL($.NSURL.fileURLWithPath(a[1]), $("public.jpeg"), 1, null); $.CGImageDestinationAddImage(d, i, $({kCGImageDestinationLossyCompressionQuality: 0.85})); return $.CGImageDestinationFinalize(d) ? "OK" : "BLAD"; }' "$Z" "$CEL" "$MAX"
sips -g pixelWidth -g pixelHeight "$CEL"
```

Windows (PowerShell; JPG i PNG):

```powershell
$ErrorActionPreference = 'Stop'
$zrodlo = '<sciezka do zdjecia>'; $cel = 'robocze\sprawdzenie\strona-1.jpg'; $max = 2000
$P = (Get-Location).Path
$zdj = (Resolve-Path -LiteralPath $zrodlo).Path
$plikCel = Join-Path $P $cel
New-Item -ItemType Directory -Force -Path (Split-Path $plikCel -Parent) | Out-Null
Add-Type -AssemblyName System.Drawing
$img = [Drawing.Image]::FromFile($zdj)
if ($img.PropertyIdList -contains 274) {
  switch ($img.GetPropertyItem(274).Value[0]) {
    3 { $img.RotateFlip('Rotate180FlipNone') }
    6 { $img.RotateFlip('Rotate90FlipNone') }
    8 { $img.RotateFlip('Rotate270FlipNone') }
  }
}
$k = [Math]::Min(1.0, $max / [Math]::Max($img.Width, $img.Height))
$w = [int]($img.Width * $k); $h = [int]($img.Height * $k)
$bmp = New-Object Drawing.Bitmap $w, $h
$g = [Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = 'HighQualityBicubic'
$g.DrawImage($img, 0, 0, $w, $h)
$bmp.Save($plikCel, [Drawing.Imaging.ImageFormat]::Jpeg)
$g.Dispose(); $bmp.Dispose(); $img.Dispose()
"$cel : $w x $h"
```

Obejrzyj kopię (Read). Kartka leży bokiem albo do góry nogami: obróć kopię i obejrzyj jeszcze raz.

- Mac: `sips -r 90 robocze/sprawdzenie/strona-1.jpg` (90 = w prawo; 180, 270)
- Windows:

```powershell
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$p = Join-Path (Get-Location).Path 'robocze\sprawdzenie\strona-1.jpg'
$img = [Drawing.Image]::FromFile($p)
$img.RotateFlip('Rotate90FlipNone')   # albo Rotate180FlipNone, Rotate270FlipNone
$bmp = New-Object Drawing.Bitmap $img
$img.Dispose()
$bmp.Save($p, [Drawing.Imaging.ImageFormat]::Jpeg)
$bmp.Dispose()
```

Zdjęcie nieostre, ucięte albo z cieniem na okienkach: poproś o nowe, zamiast czytać na siłę.

## 3. Sprzątanie (na końcu sprawdzania)

Usuwasz tylko swój podfolder `robocze/sprawdzenie` (i pusty `robocze`); nic innego w `robocze/` nie ruszasz.
Mac: `rm -rf robocze/sprawdzenie; rmdir robocze 2>/dev/null; true`. Windows:
`if (Test-Path -LiteralPath 'robocze\sprawdzenie') { cmd /c "rd /s /q robocze\sprawdzenie 2>nul" }; if ((Test-Path -LiteralPath 'robocze') -and -not (Get-ChildItem -LiteralPath 'robocze' -Force)) { cmd /c "rd /q robocze 2>nul" }`
(`rd`, bo PowerShell 5.1 nie usuwa folderów w OneDrive). Gdy `robocze/sprawdzenie` dalej istnieje, powiedz o tym
jednym zdaniem.
