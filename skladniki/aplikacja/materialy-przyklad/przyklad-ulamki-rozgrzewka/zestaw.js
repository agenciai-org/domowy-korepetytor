// Domowy korepetytor — zestaw ćwiczeń na tablet (przykład z kursu: klasa 4, ułamki zwykłe, motyw dinozaury).
// Ten plik zapisuje polecenie /cwiczenia albo /powtorka; aplikacja cwiczenia.html go tylko czyta.
// Układ pól: materialy/README.md. Wymagania: wiedza/matematyka-kl4-6.md (nowa podstawa, klasy 4–6).
window.ZESTAW = {
  "id": "przyklad-ulamki-rozgrzewka",
  "tytul": "Przykład: ułamki — rozgrzewka",
  "klasa": 4,
  "minuty": 10,
  "motyw": "dinozaury",
  "zadania": [
    {
      "id": "Z1",
      "typ": "wybor",
      "wymaganie": "MAT-4-6.1.17",
      "polecenie": "Mama dinozaurzyca pokroiła ciasto na 8 równych kawałków. Mały dinozaur zjadł 3 kawałki. Jaką część ciasta zjadł?",
      "opcje": ["3/5", "3/8", "5/8"],
      "poprawna": 1,
      "wyjasnienie": "Pod kreską piszemy, na ile równych kawałków pokrojono całe ciasto. Nad kreską piszemy, ile kawałków zjadł dinozaur."
    },
    {
      "id": "Z2",
      "typ": "prawda_falsz",
      "wymaganie": "MAT-4-6.1.26",
      "polecenie": "Czy to prawda?",
      "zdanie": "1/2 pizzy to więcej niż 1/4 tej samej pizzy.",
      "poprawna": true,
      "wyjasnienie": "Gdy pizzę dzielisz na 2 części, każdy kawałek jest większy niż przy podziale na 4 części. Połowa to tyle, co dwie ćwiartki."
    },
    {
      "id": "Z3",
      "typ": "wpisz",
      "wymaganie": "MAT-4-6.1.19",
      "polecenie": "Skróć ułamek 6/8 tak bardzo, jak się da. Wpisz wynik jako ułamek, np. 1/2.",
      "rodzaj": "liczba",
      "odpowiedzi": ["3/4"],
      "wyjasnienie": "Znajdź liczbę, przez którą dzielą się i 6, i 8. Podziel przez nią liczbę nad kreską i liczbę pod kreską."
    },
    {
      "id": "Z4",
      "typ": "dopasuj",
      "wymaganie": "MAT-4-6.1.17",
      "polecenie": "Połącz w pary słowo i ułamek.",
      "pary": [
        ["połowa", "1/2"],
        ["ćwierć", "1/4"],
        ["trzy czwarte", "3/4"],
        ["jedna trzecia", "1/3"]
      ],
      "wyjasnienie": "Liczba pod kreską mówi, na ile równych części dzielimy całość: połowa to podział na 2, ćwierć na 4, trzecia na 3. Liczba nad kreską mówi, ile takich części bierzemy."
    },
    {
      "id": "Z5",
      "typ": "wpisz",
      "wymaganie": "MAT-4-6.1.27",
      "polecenie": "Stegozaur zjadł 2/7 kosza paproci, a diplodok 3/7 tego samego kosza. Jaką część kosza zjadły razem? Wpisz ułamek.",
      "rodzaj": "liczba",
      "odpowiedzi": ["5/7"],
      "wyjasnienie": "Gdy liczby pod kreską są takie same, dodajemy tylko liczby nad kreską. Liczba pod kreską się nie zmienia."
    },
    {
      "id": "Z6",
      "typ": "wybor",
      "wymaganie": "MAT-4-6.1.20",
      "polecenie": "Który zapis oznacza to samo co 7/4?",
      "opcje": ["1 3/4", "3 1/4", "1 4/7"],
      "poprawna": 0,
      "wyjasnienie": "7/4 to siedem ćwiartek. Ile całości da się złożyć z czterech ćwiartek? Ile ćwiartek zostanie?"
    },
    {
      "id": "Z7",
      "typ": "prawda_falsz",
      "wymaganie": "MAT-4-6.1.26",
      "polecenie": "Czy to prawda?",
      "zdanie": "2/9 to więcej niż 5/9.",
      "poprawna": false,
      "wyjasnienie": "Gdy liczby pod kreską są takie same, większy jest ułamek z większą liczbą nad kreską. 5 to więcej niż 2, więc 5/9 jest większe niż 2/9."
    },
    {
      "id": "Z8",
      "typ": "wpisz",
      "wymaganie": "MAT-4-6.1.31",
      "polecenie": "W muzeum stoi 12 szkieletów dinozaurów. 1/3 z nich to roślinożercy. Ile to szkieletów? Wpisz samą liczbę.",
      "rodzaj": "liczba",
      "odpowiedzi": ["4"],
      "wyjasnienie": "1/3 to jedna z trzech równych części. Podziel 12 szkieletów na 3 równe grupy i policz, ile jest w jednej."
    },
    {
      "id": "Z9",
      "typ": "wpisz",
      "wymaganie": "MAT-4-6.1.17",
      "polecenie": "Jak się nazywa liczba pod kreską ułamkową? Wpisz jedno słowo.",
      "rodzaj": "tekst",
      "odpowiedzi": ["mianownik"],
      "wyjasnienie": "Ułamek ma licznik i mianownik. Licznik mówi, ile części bierzemy, a ta druga liczba mówi, na ile części dzielimy całość."
    },
    {
      "id": "Z10",
      "typ": "dopasuj",
      "wymaganie": "MAT-4-6.1.19",
      "polecenie": "Połącz ułamki, które są równe.",
      "pary": [
        ["1/2", "2/4"],
        ["1/3", "2/6"],
        ["3/5", "6/10"]
      ],
      "wyjasnienie": "Gdy liczbę nad kreską i liczbę pod kreską pomnożysz przez tę samą liczbę, ułamek się nie zmienia. Sprawdź, co wyjdzie po pomnożeniu przez 2."
    }
  ]
};
