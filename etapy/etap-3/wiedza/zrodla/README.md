# Tekst źródłowy (wyciąg z aktu prawnego)

Dwa pliki tekstowe z dosłownym tekstem części nowej podstawy programowej. Służą do sprawdzania cytatów w plikach
`wiedza/*.md`. Akt prawny nie jest chroniony prawem autorskim (art. 4 pkt 2 ustawy o prawie autorskim i prawach
pokrewnych), więc wyciąg może leżeć w publicznym repozytorium.

| Plik | Część aktu | Strony PDF | SHA-256 |
|---|---|---|---|
| `matematyka.txt` | „MATEMATYKA”: cele kształcenia, wymagania szczegółowe klas IV–VI oraz VII i VIII, warunki i sposób realizacji | 236–252 | `571001ba829dc46e5120db1c665c9c271ffb65fc2c3f6d8045209ee86e411ab0` |
| `przyroda.txt` | „PRZYRODA”: cele kształcenia, wymagania szczegółowe (klasy IV–VI), doświadczenia edukacyjne, warunki i sposób realizacji | 181–193 | `784054d99683c0833f109148d7629834bbd0027e6e6a4561423917c3a8a4c894` |

## Skąd i kiedy

- Akt: rozporządzenie Ministra Edukacji z dnia 11 marca 2026 r. w sprawie podstawy programowej wychowania
  przedszkolnego oraz podstawy programowej kształcenia ogólnego dla szkoły podstawowej, w tym dla uczniów
  z niepełnosprawnością intelektualną w stopniu umiarkowanym lub znacznym, **Dz.U. 2026 poz. 378**, załącznik nr 2.
  Wchodzi w życie 1.09.2026.
- Strona aktu w ISAP: https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000378
- PDF (tekst ogłoszony) z API Sejmu: https://api.sejm.gov.pl/eli/acts/DU/2026/378/text.pdf, pobrany 2026-11-11
  (20:05). Tekst wyciągnięty z PDF i pocięty na przedmioty 2026-11-11; nagłówki i stopki stron usunięte, łamanie
  wierszy jak w PDF.
- Zmiana: Dz.U. 2026 poz. 958 (rozporządzenie z 8.07.2026, w życiu od 1.09.2026),
  https://api.sejm.gov.pl/eli/acts/DU/2026/958/text.pdf. Nie zmienia części „MATEMATYKA” ani „PRZYRODA” (zmienia
  przepisy przejściowe, listę przedmiotów, edukację obywatelską, edukację zdrowotną i wprowadza kształcenie obronne),
  więc wyciąg z poz. 378 jest brzmieniem obowiązującym.

Uwaga do tekstu: PDF zapisuje jednostki z indeksem górnym (mm², cm³), a tekst wyciągnięty z PDF ma w tym miejscu zwykłą
cyfrę („mm2”, „cm3”). W plikach wiedzy cytat ma zapis z PDF (mm²); kontrola cytatów traktuje ² i ³ jak 2 i 3.
W wyciągu słowa przeniesione do następnego wiersza z łącznikiem mają go na obu wierszach, jak w druku
(„ekonomiczno-” / „-finansowy”); w cytacie to jedno słowo „ekonomiczno-finansowy”.

## Jak sprawdzić

1. Otwórz PDF aktu (adres wyżej) i przejdź do strony z tabeli. Cytat z pliku wiedzy ma być słowo w słowo taki jak
   w PDF; różnić się mogą tylko łamanie wierszy i indeksy.
2. Sprawdź, czy akt się nie zmienił: na stronie aktu w ISAP zakładka „Akty zmieniające” (stan 2026-12-18: jedna zmiana,
   Dz.U. 2026 poz. 958). Albo opis aktu z API Sejmu: https://api.sejm.gov.pl/eli/acts/DU/2026/378 (pole
   „Akty zmieniające” w powiązaniach i data `changeDate`). Nowy akt zmieniający trzeba przeczytać i, jeśli zmienia te
   przedmioty, poprawić wyciąg i pliki wiedzy.
3. Czy wyciąg nie został zmieniony: suma SHA-256 pliku ma się zgadzać z tabelą
   (Mac: `shasum -a 256 wiedza/zrodla/*.txt`, Windows: `Get-FileHash wiedza\zrodla\*.txt -Algorithm SHA256`).
