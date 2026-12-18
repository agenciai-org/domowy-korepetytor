# Gotowe pliki wymagań (koło ratunkowe)

W kursie każdy robi plik wymagań sam: w module 1 Claude pobiera akt prawny z oficjalnej strony i układa z niego plik
(opis i format: `start/wiedza/README.md`). Pliki z tego folderu są kołem ratunkowym: gdy własny plik nie wyszedł albo
brakuje czasu, wstawia je polecenie `/przywroc-etap` (etap 1: matematyka, etap 2: przyroda). Polecenie dokłada plik
tylko wtedy, gdy w pracowni go nie ma; własnego pliku kursanta nie nadpisuje.

| Plik | Co | Wymagań | Gdzie w akcie |
|---|---|---|---|
| `matematyka-kl4-6.md` | matematyka, klasy 4–6, nowa podstawa | 86 (6 działów) | załącznik nr 2, „MATEMATYKA”, s. 236–243 PDF |
| `przyroda-kl4-6.md` | przyroda, klasy 4–6, nowa podstawa | 100 (6 działów) | załącznik nr 2, „PRZYRODA”, s. 181–192 PDF |
| `zrodla/` | tekst podstawy programowej pocięty na przedmioty (nowa i stara, klasy 1–3 i 4–8); tych dwóch plików dotyczą `zrodla/nowa/kl4-8/matematyka.txt` i `przyroda.txt` | — | opis, strony PDF, SHA-256: `zrodla/README.md` |

Akt: rozporządzenie Ministra Edukacji z 11.03.2026 r., **Dz.U. 2026 poz. 378** (nowa podstawa programowa), zmienione
rozporządzeniem z 8.07.2026 r., Dz.U. 2026 poz. 958. Zmiana nie dotyczy matematyki ani przyrody (zmienia przepisy
przejściowe, listę przedmiotów, edukację obywatelską, edukację zdrowotną i wprowadza kształcenie obronne), więc
brzmienie wymagań jest takie jak w poz. 378.

Najważniejsze dla rodzica:
- **Wymagania są dla klas 4–6 razem**, w obu przedmiotach. Akt nie mówi, co jest w klasie 4, a co w 5 albo 6; to ustala
  szkoła i podręcznik. Zakres konkretnego sprawdzianu bierzemy od nauczyciela albo z zeszytu, a plik pilnuje, żeby
  nie wyjść poza program.
- W roku szkolnym 2026/27 nową podstawą uczą się klasy 1 i 4. Klasy 5 i 6 przechodzą na nią w kolejnych latach
  (2027/28 i 2028/29); do tego czasu uczą się według starej podstawy (Dz.U. 2024 poz. 996), do której te pliki nie
  pasują.
- Przyroda w nowej podstawie jest przedmiotem klas 4–6; od klasy 7 są biologia, chemia, fizyka i geografia.

Format: jak w `start/wiedza/README.md`. Identyfikator to kod przedmiotu, blok klas i numeracja z aktu
(`MAT-4-6.1.17` to matematyka, klasy 4–6, dział 1, punkt 17). Działy w nowej podstawie mają numery arabskie.
Punkt z podpunktami a), b)… (w matematyce 1.28 i 6.1–6.3) to jeden wpis, a cytat obejmuje cały punkt razem
z podpunktami. Nad wymaganiami są cele kształcenia (wymagania ogólne) jako tło. W przyrodzie na końcu pliku są
„doświadczenia edukacyjne” z aktu: cytaty bez identyfikatorów, bo akt nie numeruje ich w działach; to praktyka
na lekcjach, nie osobne wymagania.

Cytaty są dosłowne i w całości. Pola „po ludzku”, „typowe błędy” i „typy zadań” to nasz opis dla rodzica; o tym,
co jest wymagane, rozstrzyga cytat.

## Dla opiekunów repozytorium

Przed każdą zmianą tych plików i przed wydaniem: kontrola cytatów skryptem w katalogu sesji (nie w repozytorium).
Skrypt sprawdza, że każdy cytat jest w tekście z `zrodla/` po normalizacji (odstępy, łamania wierszy, cudzysłowy,
myślniki, dzielenie wyrazów, indeksy ² i ³), że cytat wymagania to cały punkt (zaczyna się po „N)” i kończy przed
następnym punktem albo działem), że identyfikatory są unikalne i ciągłe i że liczba wpisów w pliku równa się liczbie
punktów w bloku wymagań szczegółowych aktu. Ostatnia kontrola (2026-12-18): matematyka 92 cytaty, 86 wymagań,
przyroda 130 cytatów, 100 wymagań, zero błędów; te same cytaty sprawdzone także w tekście wyciągniętym wprost
z PDF aktu (strony jak w tabeli wyżej).
