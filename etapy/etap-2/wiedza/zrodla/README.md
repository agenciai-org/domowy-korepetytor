# Tekst podstawy programowej (wyciągi z aktów prawnych)

Dosłowny tekst podstawy programowej szkoły podstawowej, pocięty na przedmioty: jeden plik = jeden przedmiot dla
klas 1–3 albo 4–8. Z tych plików Claude robi plik wymagań (`wiedza/<przedmiot>-kl<klasy>.md`) i sprawdza cytaty.
Dzięki nim nie trzeba czytać całego aktu: akt z 2026 r. ma 365 stron w PDF, a przeczytanie go w całości zjada
dzienny limit planu Pro.

Pełna biblioteka jest w repozytorium kursu (github.com/agenciai-org/domowy-korepetytor, folder `wiedza/zrodla/`).
W pracowni trzymasz tylko pliki przedmiotów, których używasz, pod tą samą ścieżką (np.
`wiedza/zrodla/nowa/kl4-8/matematyka.txt`); jak je wziąć: README repozytorium, „Dla Claude'a: tekst podstawy
programowej”.

Akt prawny nie jest chroniony prawem autorskim (art. 4 pkt 2 ustawy o prawie autorskim i prawach pokrewnych), więc
wyciągi mogą leżeć w publicznym repozytorium.

## Która podstawa w której klasie

Od roku szkolnego 2026/27 szkoły przechodzą na nową podstawę programową stopniowo: najpierw klasy 1 i 4, a co rok
kolejne klasy (dzieci, które zaczęły nową podstawę, zostają przy niej w następnych klasach). Pozostałe klasy uczą się
jeszcze według starej. Mówią o tym przepisy przejściowe (§ 4) rozporządzenia Dz.U. 2026 poz. 378 w brzmieniu nadanym
przez Dz.U. 2026 poz. 958.

| Klasa | 2026/27 | 2027/28 | 2028/29 | 2029/30 | od 2030/31 |
|---|---|---|---|---|---|
| 1 | nowa | nowa | nowa | nowa | nowa |
| 2 | stara | nowa | nowa | nowa | nowa |
| 3 | stara | stara | nowa | nowa | nowa |
| 4 | nowa | nowa | nowa | nowa | nowa |
| 5 | stara | nowa | nowa | nowa | nowa |
| 6 | stara | stara | nowa | nowa | nowa |
| 7 | stara | stara | stara | nowa | nowa |
| 8 | stara | stara | stara | stara | nowa |

Wyjątek: w klasach, które idą starą podstawą (w 2026/27 klasy 5–8), edukacja zdrowotna i edukacja zdrowotna –
zdrowie seksualne są już według nowej, a w klasie 8 w latach 2027/28–2029/30 zamiast edukacji dla bezpieczeństwa
jest kształcenie obronne (nowa). Tabela to stan z 18.12.2026: zanim zrobisz plik wymagań, sprawdź na stronie aktu
w ISAP („Akty zmieniające”), czy nic się nie zmieniło.

## Pliki

Ścieżka pliku: `<podstawa>/<klasy>/<przedmiot>.txt`, np. `nowa/kl4-8/matematyka.txt`. Strony to numery stron pliku
PDF aktu (do porównania cytatu z oryginałem).

**Nowa podstawa** (rozporządzenie Ministra Edukacji z 11 marca 2026 r., **Dz.U. 2026 poz. 378**, załącznik nr 2,
w życiu od 1.09.2026; zmiana: **Dz.U. 2026 poz. 958**):

| Plik | Przedmiot | Akt i strony PDF | SHA-256 |
|---|---|---|---|
| `nowa/kl1-3/edukacja-wczesnoszkolna.txt` | edukacja wczesnoszkolna, klasy 1–3 (cała część „I etap edukacyjny”) | poz. 378, s. 43–80 | `fad8774e340cfe0203d47ec59f7ac6705c68f53e5406337b065bb82454c4ff21` |
| `nowa/kl4-8/jezyk-polski.txt` | język polski | poz. 378, s. 80–97 | `0298a24f89eb75bce75e660ebdb26b0ee7b8890b40b98d26a908371eb3a0248b` |
| `nowa/kl4-8/muzyka.txt` | muzyka | poz. 378, s. 130–138 | `63da421180a7ad4e2955d299e1ba6cd4b295563500fc7e8ba31735dc669dff6b` |
| `nowa/kl4-8/plastyka.txt` | plastyka | poz. 378, s. 138–146 | `3c5e3e11175a3222098eb593369a19b98135341b0be9128dfdc84e5b83e9b555` |
| `nowa/kl4-8/historia.txt` | historia | poz. 378, s. 146–171 | `a1e5ca3fa26ccfb7b05c8fc7afcc2a3bed79713d28153004be40b82c8ca223b9` |
| `nowa/kl4-8/edukacja-obywatelska.txt` | edukacja obywatelska | poz. 378, s. 171–181 | `101877091cca1a0d70f50060366b406f7ffaa2853d85b2cafdeb6ea1ba320bd6` |
| `nowa/kl4-8/przyroda.txt` | przyroda | poz. 378, s. 181–193 | `784054d99683c0833f109148d7629834bbd0027e6e6a4561423917c3a8a4c894` |
| `nowa/kl4-8/geografia.txt` | geografia | poz. 378, s. 193–204 | `b55349c0f9fd0627c201b0407819a3f4ebc96d6eeea82d3501ff1b567a311342` |
| `nowa/kl4-8/biologia.txt` | biologia | poz. 378, s. 205–219 | `d90eb776863049842d7dafcc90c5d97250341d4cfb181c57f9c473a7f2d7f4be` |
| `nowa/kl4-8/chemia.txt` | chemia | poz. 378, s. 220–228 | `a5f80f4781c09e4f2855c2bdb7a1f83a7146f785018dae9b41ea1dc9ff650f68` |
| `nowa/kl4-8/fizyka.txt` | fizyka | poz. 378, s. 228–235 | `53a372057a7e313d582fc5d12b892b5477e1d6b5aedc6f29e10c31999e635a8f` |
| `nowa/kl4-8/matematyka.txt` | matematyka | poz. 378, s. 236–252 | `571001ba829dc46e5120db1c665c9c271ffb65fc2c3f6d8045209ee86e411ab0` |
| `nowa/kl4-8/informatyka.txt` | informatyka | poz. 378, s. 252–262 | `4a6e78d4a77a99d2ac8b82fe499a9279a92f548b50da053f85961ad7c797814d` |
| `nowa/kl4-8/zajecia-praktyczno-techniczne.txt` | zajęcia praktyczno-techniczne | poz. 378, s. 262–270 | `3a98ebf0e96961b3aa24b214bdbb2b123927a248509a4252beb0409df0bac108` |
| `nowa/kl4-8/edukacja-zdrowotna.txt` | edukacja zdrowotna (brzmienie z poz. 958) | poz. 958, s. 5–13 | `8932ba01be66c0d3f3bdac61da8155665d03e1c6159c461fcc8872da97b2534e` |
| `nowa/kl4-8/edukacja-zdrowotna-zdrowie-seksualne.txt` | edukacja zdrowotna – zdrowie seksualne | poz. 958, s. 13–14 | `5fb2bb57b683a338ff7cbc6ae83953f58eaf7bb060fc110ce25688a0b504ad89` |
| `nowa/kl4-8/ksztalcenie-obronne.txt` | kształcenie obronne (zamiast edukacji dla bezpieczeństwa) | poz. 958, s. 2–5 | `d4cc4bf142bb0f351804ca41d8eba3b7fe8ac33ff2211c90768842431178f9b0` |

Czego tu nie ma z nowej podstawy: języka obcego nowożytnego (wymagania są w tabelach z wariantami, które w tekście
z PDF się rozsypują; s. 97–130 PDF aktu), wychowania fizycznego, etyki i języków mniejszości. Przy tych przedmiotach
powiedz rodzicowi, że wyciągu nie ma, i daj mu link do PDF z numerami stron.

Zmiana Dz.U. 2026 poz. 958 (w życiu od 1.09.2026) nie dotyczy edukacji wczesnoszkolnej ani żadnego wymagania
w plikach wziętych z poz. 378. Zmienia przepisy przejściowe, listę przedmiotów klas 4–8, edukację zdrowotną (plik ma
już nowe brzmienie z poz. 958) i zamienia edukację dla bezpieczeństwa na kształcenie obronne (plik z poz. 958). Jedyne
miejsce w tych plikach, które od 1.09.2026 brzmi inaczej: w `edukacja-obywatelska.txt`, w „Warunkach i sposobie
realizacji” (to nie jest wymaganie), zdanie „Jednocześnie edukacja obywatelska buduje także fundament dla edukacji
dla bezpieczeństwa.” brzmi teraz „…fundament dla kształcenia obronnego.”.

**Stara podstawa** (rozporządzenie z 14 lutego 2017 r. w brzmieniu z załącznika nr 1 do **Dz.U. 2024 poz. 996**):

| Plik | Przedmiot | SHA-256 |
|---|---|---|
| `stara/kl1-3/edukacja-wczesnoszkolna.txt` | edukacja wczesnoszkolna, klasy 1–3 | `d66e835576d42c621d7ef1e8557a91172e89178694867dc8144802f8c71b5cea` |
| `stara/kl4-8/jezyk-polski.txt` | język polski | `54817f907c30a8643ee10908bd43f105585c6f47fbc314193237871512ba9e67` |
| `stara/kl4-8/jezyk-obcy.txt` | język obcy nowożytny (wariant II.1) | `cde119042b3c4ec2d2e376f62a4953dcc0e3f18ac24de15f7490e03776705a55` |
| `stara/kl4-8/muzyka.txt` | muzyka | `e22e1a59d433972be4f726c2ce8e7356e077089e1fd1bfeb0560115568a1958d` |
| `stara/kl4-8/plastyka.txt` | plastyka | `d7b3e737b7e9ef526f917a4910e0bd11d775340d92bdaa9ab9318fa221b03f47` |
| `stara/kl4-8/historia.txt` | historia | `26dd4bb84997e1014a696aa31a84fe8720fa8e9f0e77463f0fa3c37d8ce08da4` |
| `stara/kl4-8/wiedza-o-spoleczenstwie.txt` | wiedza o społeczeństwie | `e14824199b590f10d55e04b13661f4989b1d870557945a519214deb454e85f0a` |
| `stara/kl4-8/przyroda.txt` | przyroda (tylko klasa 4) | `3e7f813c75546eecd837b3fc588f9e40eaa43945e56a97492a0b8058bd8a3b27` |
| `stara/kl4-8/geografia.txt` | geografia | `7cb105423a8733247f06b3590209c02345508a40832e390c5cfde3e153b4788f` |
| `stara/kl4-8/biologia.txt` | biologia | `7acd151316d86a74802742a4fdb7a8e8c749fa408b04b221a8383ec1eb5eca58` |
| `stara/kl4-8/chemia.txt` | chemia | `862d3c3d4b0f703e90662a229afe9a913597facbf2155202043b0e78a28419f9` |
| `stara/kl4-8/fizyka.txt` | fizyka | `c2538922b0544480fe7ebb619016dfcc446828395c23ebe377bff87d4955b226` |
| `stara/kl4-8/matematyka.txt` | matematyka | `d7abb7b637968854d85673e49ac873f0866e58da89b814de74c0b569866908e4` |
| `stara/kl4-8/informatyka.txt` | informatyka | `7f7d4e3bfc5dad5494e8298be7320cf42d82820855957fe3e683cc1ef14f885d` |
| `stara/kl4-8/technika.txt` | technika | `69c34c57ac9628361ed76c61095b6acd83239ce8c8236d79c20593ec4e20f50a` |
| `stara/kl4-8/edukacja-dla-bezpieczenstwa.txt` | edukacja dla bezpieczeństwa | `4c02b750b66c15b293e96b87800d390c2730dddd9a6983ce985ce9682c525467` |

Stara podstawa ma tekst w HTML (bez stron PDF): cytat porównasz na stronie tekstu aktu, szukając fragmentu (Ctrl+F,
Mac: Cmd+F). Późniejsze zmiany starej podstawy (Dz.U. 2025 poz. 378 i poz. 1052) nie zmieniają żadnego wymagania
szczegółowego w tych plikach; zmieniają tylko części, które nie są wymaganiami (cele ogólne klas 1–3, wychowanie
fizyczne, jedno zdanie w „Warunkach” techniki). Dwie poprawki usterek tekstu HTML z API Sejmu (końcówka przypisu
wpadła w środek wymagania): `jezyk-polski.txt` (I.1.1 klas VII–VIII) i `fizyka.txt` (II.10).

## Skąd i kiedy

- Nowa podstawa: Dz.U. 2026 poz. 378, ISAP https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000378,
  PDF (tekst ogłoszony) https://api.sejm.gov.pl/eli/acts/DU/2026/378/text.pdf, pobrany 2026-11-11.
- Zmiana nowej podstawy: Dz.U. 2026 poz. 958, ISAP https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000958,
  PDF https://api.sejm.gov.pl/eli/acts/DU/2026/958/text.pdf, pobrany 2026-11-11.
- Stara podstawa: Dz.U. 2024 poz. 996, ISAP https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000996,
  tekst HTML https://api.sejm.gov.pl/eli/acts/DU/2024/996/text.html, pobrany 2026-11-11.
- Tekst wyciągnięty z PDF albo HTML i pocięty na przedmioty 2026-11-11; klasy 1–3 nowej podstawy 2026-12-18 (z tego
  samego PDF-u, sprawdzona suma SHA-256 pliku). Nagłówki i stopki stron usunięte, łamanie wierszy jak w druku.

Uwagi do tekstu z PDF: jednostki z indeksem górnym (mm², cm³) mają w wyciągu zwykłą cyfrę („mm2”, „cm3”); w plikach
wymagań cytat ma zapis z PDF (mm²). Słowa przeniesione do następnego wiersza z łącznikiem mają go na obu wierszach,
jak w druku („ekonomiczno-” / „-finansowy”); w cytacie to jedno słowo.

## Jak sprawdzić

1. Cytat z oryginałem: otwórz PDF aktu (adres wyżej) na stronie z tabeli i znajdź wymaganie. Cytat z pliku wymagań
   ma być słowo w słowo taki jak w PDF; różnić się mogą tylko łamanie wierszy i indeksy.
2. Czy akt się nie zmienił: strona aktu w ISAP, zakładka „Akty zmieniające” (stan 2026-12-18: nowa podstawa ma jedną
   zmianę, Dz.U. 2026 poz. 958). Nowy akt zmieniający trzeba przeczytać i, jeśli zmienia przedmiot, poprawić wyciąg
   i plik wymagań.
3. Czy wyciąg nie został zmieniony: suma SHA-256 pliku ma się zgadzać z tabelą (Mac: `shasum -a 256 <plik>`,
   Windows: `Get-FileHash <plik> -Algorithm SHA256`).
