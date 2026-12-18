/*
  Domowy korepetytor — silnik aplikacji ćwiczeń (cwiczenia.html).

  Etap 1: zestaw, zadania czterech typów (wybor, wpisz, dopasuj, prawda_falsz), sprawdzanie,
          wyjaśnienie po błędzie i druga próba.
  Etap 2: gwiazdki, pasek postępu, maskotka, imię, przerwa, ekran „Dla rodzica”.

  Skąd zestaw (po kolei):
  1. window.ZESTAW jest już w tym samym pliku (wersja w jednym pliku z /udostepnij) — bez listy zestawów;
  2. adres cwiczenia.html#zestaw=materialy/<sprawa>/zestaw.js — od razu ten zestaw;
  3. lista z materialy/zestawy.js (window.ZESTAWY) — dziecko wybiera zestaw.
  Pliki wczytuje znacznik <script> tworzony w locie (strona otwarta z dysku nie może używać fetch).

  Bez AI, bez internetu, bez śledzenia. Pamięć przeglądarki (localStorage) trzyma tylko imię, motyw maskotki
  i ostatnie wyniki — tylko na tym urządzeniu. Gdy pamięć nie działa, aplikacja działa dalej bez niej.
*/
(function () {
  "use strict";

  function el(id) { return document.getElementById(id); }
  function wszystkie(selektor) { return Array.prototype.slice.call(document.querySelectorAll(selektor)); }

  // ===== Pamięć przeglądarki (bezpiecznie: każdy błąd = brak pamięci) =====

  const PREFIKS = "domowy-korepetytor.";
  const pamiec = (function () {
    try {
      const s = window.localStorage;
      s.setItem(PREFIKS + "test", "1");
      s.removeItem(PREFIKS + "test");
      return s;
    } catch (e) {
      return null;
    }
  })();
  function czytaj(klucz) {
    try { return pamiec ? pamiec.getItem(PREFIKS + klucz) : null; } catch (e) { return null; }
  }
  function zapisz(klucz, wartosc) {
    try { if (pamiec) pamiec.setItem(PREFIKS + klucz, wartosc); } catch (e) { /* bez pamięci też działa */ }
  }
  function czytajJSON(klucz) {
    try { return JSON.parse(czytaj(klucz) || "null"); } catch (e) { return null; }
  }

  // ===== Stan aplikacji =====

  const stan = {
    imie: (czytaj("imie") || "").slice(0, 20),
    imiePodane: czytaj("imie") !== null,  // dziecko już raz przeszło ekran imienia (też gdy zostawiło puste)
    jedenPlik: false,                     // zestaw wbudowany w ten sam plik (artefakt z /udostepnij)
    lista: null,                          // pozycje z materialy/zestawy.js
    zestaw: null,                         // przygotowany zestaw (po sprawdzeniu pól)
    sesja: null,                          // bieżące rozwiązywanie: wyniki, czas, gwiazdki
    indeks: 0,                            // numer bieżącego zadania (od 0)
    proba: 0,                             // ile razy dziecko już odpowiadało na bieżące zadanie
    rozstrzygniete: false,                // bieżące zadanie skończone (dobrze albo pokazana odpowiedź)
    ekran: null,
    ekranPrzedRodzicem: null,
    motyw: czytaj("motyw") === "dino" ? "dino" : "gwiazdka",
    plikZAdresu: ""                       // zestaw wskazany w adresie (#zestaw=...)
  };

  // ===== Teksty i odmiana =====

  // Odmiana po polsku: 1 zadanie, 2 zadania, 5 zadań (12–14 też „zadań”).
  function odmiana(n, jeden, kilka, wiele) {
    if (n === 1) return jeden;
    const d = n % 10, s = n % 100;
    return d >= 2 && d <= 4 && (s < 12 || s > 14) ? kilka : wiele;
  }
  function tekst(w) { return w === null || w === undefined ? "" : String(w).trim(); }
  function dwieCyfry(n) { return (n < 10 ? "0" : "") + n; }
  function dataICzas(ms) {
    const d = new Date(ms);
    return dwieCyfry(d.getDate()) + "." + dwieCyfry(d.getMonth() + 1) + "." + d.getFullYear() +
      ", " + dwieCyfry(d.getHours()) + ":" + dwieCyfry(d.getMinutes());
  }
  function dataZPliku(rrrrmmdd) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tekst(rrrrmmdd));
    return m ? m[3] + "." + m[2] + "." + m[1] : tekst(rrrrmmdd);
  }

  // Wstawia tekst do elementu; ułamki „3/4” (także z pytajnikiem w miejscu liczby: „?/9”) rysuje jak w zeszycie
  // (licznik nad kreską, mianownik pod nią). Czytnik ekranu dostaje zwykły zapis „3/4”. Tylko textContent — treść
  // z pliku nie staje się kodem strony.
  function wstawTekst(element, napis) {
    element.textContent = "";
    const t = tekst(napis);
    const wzor = /(\d+|\?)\s*\/\s*(\d+|\?)/g;
    let ostatni = 0, m;
    while ((m = wzor.exec(t)) !== null) {
      if (m[1] === "?" && m[2] === "?") continue;   // „?/?” to nie ułamek
      if (m[1] === "?" && m.index > 0 && /[^\s(=+\-·:×]/.test(t.charAt(m.index - 1))) continue;   // „prawda?/…” to tekst
      if (m.index > ostatni) element.appendChild(document.createTextNode(t.slice(ostatni, m.index)));
      const u = document.createElement("span");
      u.className = "ulamek";
      const widok = document.createElement("span");
      widok.className = "ulamek__widok";
      widok.setAttribute("aria-hidden", "true");
      const licznik = document.createElement("span");
      licznik.className = "ulamek__licznik";
      licznik.textContent = m[1];
      const mianownik = document.createElement("span");
      mianownik.className = "ulamek__mianownik";
      mianownik.textContent = m[2];
      widok.appendChild(licznik);
      widok.appendChild(mianownik);
      const dlaCzytnika = document.createElement("span");
      dlaCzytnika.className = "wizualnie-ukryte";
      dlaCzytnika.textContent = m[1] + "/" + m[2];
      u.appendChild(widok);
      u.appendChild(dlaCzytnika);
      element.appendChild(u);
      ostatni = wzor.lastIndex;
    }
    if (ostatni < t.length) element.appendChild(document.createTextNode(t.slice(ostatni)));
  }

  function oglos(napis) {
    const o = el("ogloszenie");
    o.textContent = "";
    window.setTimeout(function () { o.textContent = napis; }, 30);
  }

  // ===== Maskotki (rysunki SVG w tym pliku, bez obrazków z internetu) =====

  // Twarz wspólna dla obu maskotek: grupy pokazuje albo chowa wyglad.css według nastroju
  // (czesc, czeka, radosc, mysli, spi).
  function twarz(x, y, s) {
    // x, y — środek między oczami; s — skala
    function p(dx, dy) { return (x + dx * s).toFixed(1) + " " + (y + dy * s).toFixed(1); }
    function r(v) { return (v * s).toFixed(1); }
    return '' +
      '<g class="m-oczy-otwarte">' +
        '<circle cx="' + (x - 14 * s) + '" cy="' + y + '" r="' + r(10) + '" fill="#fff"/>' +
        '<circle cx="' + (x + 14 * s) + '" cy="' + y + '" r="' + r(10) + '" fill="#fff"/>' +
        '<circle class="m-zrenica" cx="' + (x - 12 * s) + '" cy="' + (y + 2 * s) + '" r="' + r(6) + '" fill="#22303c"/>' +
        '<circle class="m-zrenica" cx="' + (x + 16 * s) + '" cy="' + (y + 2 * s) + '" r="' + r(6) + '" fill="#22303c"/>' +
        '<circle cx="' + (x - 10 * s) + '" cy="' + (y - 1 * s) + '" r="' + r(2.3) + '" fill="#fff"/>' +
        '<circle cx="' + (x + 18 * s) + '" cy="' + (y - 1 * s) + '" r="' + r(2.3) + '" fill="#fff"/>' +
      '</g>' +
      '<g class="m-oczy-zamkniete" fill="none" stroke="#22303c" stroke-width="' + r(3) + '" stroke-linecap="round">' +
        '<path d="M' + p(-22, 1) + ' Q' + p(-14, 7) + ' ' + p(-6, 1) + '"/>' +
        '<path d="M' + p(6, 1) + ' Q' + p(14, 7) + ' ' + p(22, 1) + '"/>' +
      '</g>' +
      '<ellipse cx="' + (x - 25 * s) + '" cy="' + (y + 15 * s) + '" rx="' + r(7) + '" ry="' + r(4.5) + '" fill="#f59bb0" opacity=".75"/>' +
      '<ellipse cx="' + (x + 25 * s) + '" cy="' + (y + 15 * s) + '" rx="' + r(7) + '" ry="' + r(4.5) + '" fill="#f59bb0" opacity=".75"/>' +
      '<path class="m-usta-usmiech" d="M' + p(-9, 19) + ' Q' + p(0, 27) + ' ' + p(9, 19) + '" fill="none" stroke="#22303c" stroke-width="' + r(3) + '" stroke-linecap="round"/>' +
      '<g class="m-usta-radosc"><path d="M' + p(-11, 17) + ' Q' + p(0, 35) + ' ' + p(11, 17) + ' Z" fill="#22303c"/>' +
        '<path d="M' + p(-6, 25) + ' Q' + p(0, 31) + ' ' + p(6, 25) + ' Q' + p(0, 22) + ' ' + p(-6, 25) + ' Z" fill="#f47c8a"/></g>' +
      '<ellipse class="m-usta-o" cx="' + x + '" cy="' + (y + 22 * s) + '" rx="' + r(4) + '" ry="' + r(4.5) + '" fill="#22303c"/>';
  }

  const ZZZ = '<g class="m-zzz" fill="#6b7a90" font-weight="700" font-family="system-ui, sans-serif">' +
    '<text x="106" y="30" font-size="16">z</text><text x="118" y="18" font-size="12">z</text></g>';

  // Dinozaur: zielony, z pomarańczowymi kolcami, przodem do dziecka.
  const DINOZAUR =
    '<svg class="maskotka__rysunek" viewBox="0 0 140 140" aria-hidden="true" focusable="false">' +
      '<g class="m-cialo">' +
        '<path d="M44 110 C 20 118 6 106 9 90 C 18 101 30 102 46 95 Z" fill="#4aa857"/>' +
        '<ellipse cx="70" cy="104" rx="32" ry="27" fill="#5dbb63"/>' +
        '<ellipse cx="70" cy="110" rx="19" ry="17" fill="#d3f2c8"/>' +
        '<ellipse class="m-lapka m-lapka--lewa" cx="41" cy="99" rx="7" ry="11" transform="rotate(35 41 99)" fill="#4aa857"/>' +
        '<ellipse class="m-lapka m-lapka--prawa" cx="99" cy="99" rx="7" ry="11" transform="rotate(-35 99 99)" fill="#4aa857"/>' +
        '<ellipse cx="54" cy="130" rx="12" ry="7" fill="#4aa857"/>' +
        '<ellipse cx="86" cy="130" rx="12" ry="7" fill="#4aa857"/>' +
        '<path d="M50 26 L56 9 L64 22 L70 4 L77 22 L85 9 L91 26 Z" fill="#f6a93b" stroke="#f6a93b" stroke-width="3" stroke-linejoin="round"/>' +
        '<ellipse cx="70" cy="52" rx="40" ry="33" fill="#5dbb63"/>' +
        '<circle cx="66" cy="63" r="1.7" fill="#2f7a3a"/><circle cx="74" cy="63" r="1.7" fill="#2f7a3a"/>' +
        twarz(70, 46, 1) +
      '</g>' + ZZZ +
    '</svg>';

  // Gwiazdka: maskotka neutralna, gdy motyw zestawu to nie dinozaury.
  const GWIAZDKA =
    '<svg class="maskotka__rysunek" viewBox="0 0 140 140" aria-hidden="true" focusable="false">' +
      '<g class="m-cialo">' +
        '<path d="M70 12 L86.5 49.3 L127.1 53.5 L96.6 80.7 L105.3 120.5 L70 100 L34.7 120.5 L43.4 80.7 L12.9 53.5 L53.5 49.3 Z"' +
        ' fill="#ffc83d" stroke="#ffc83d" stroke-width="12" stroke-linejoin="round"/>' +
        twarz(70, 64, 0.95) +
      '</g>' + ZZZ +
    '</svg>';

  function rysujMaskotki() {
    const rysunek = stan.motyw === "dino" ? DINOZAUR : GWIAZDKA;
    wszystkie(".maskotka").forEach(function (m) {
      m.innerHTML = rysunek;  // tylko stały rysunek z tego pliku, nigdy dane z zestawu
      m.setAttribute("data-motyw", stan.motyw);
    });
  }
  function nastroj(element, n) {
    element.setAttribute("data-nastroj", n);
    // ponowne uruchomienie animacji (np. druga radość z rzędu)
    element.classList.remove("maskotka--ruch");
    void element.offsetWidth;
    element.classList.add("maskotka--ruch");
  }

  // ===== Zestaw: sprawdzenie pól z pliku =====

  // Każde zadanie sprawdzamy osobno; zadanie z błędem pomijamy i pokazujemy to rodzicowi.
  function przygotujZestaw(z) {
    const wynik = {
      id: tekst(z.id) || "zestaw",
      tytul: tekst(z.tytul) || "Ćwiczenia",
      klasa: tekst(z.klasa),
      minuty: Number(z.minuty) > 0 ? Number(z.minuty) : 10,
      motyw: tekst(z.motyw),
      zadania: [],
      pominiete: []
    };
    const lista = Array.isArray(z.zadania) ? z.zadania : [];
    lista.forEach(function (zad, i) {
      const id = tekst(zad && zad.id) || "Z" + (i + 1);
      const powod = bladZadania(zad);
      if (powod) wynik.pominiete.push({ id: id, powod: powod });
      else wynik.zadania.push(uporzadkujZadanie(zad, id));
    });
    return wynik;
  }

  function bladZadania(zad) {
    if (!zad || typeof zad !== "object") return "to nie jest zadanie";
    const typ = tekst(zad.typ);
    if (typ === "wybor") {
      if (!Array.isArray(zad.opcje) || zad.opcje.length < 2) return "brak listy „opcje” (co najmniej 2)";
      const p = Number(zad.poprawna);
      if (!Number.isInteger(p) || p < 0 || p >= zad.opcje.length) return "„poprawna” nie wskazuje żadnej opcji (liczymy od 0)";
      if (!tekst(zad.polecenie)) return "brak „polecenie”";
      return "";
    }
    if (typ === "wpisz") {
      const odp = Array.isArray(zad.odpowiedzi) ? zad.odpowiedzi : [zad.odpowiedzi];
      if (!odp.some(function (o) { return tekst(o) !== ""; })) return "brak listy „odpowiedzi”";
      if (!tekst(zad.polecenie)) return "brak „polecenie”";
      return "";
    }
    if (typ === "dopasuj") {
      if (!Array.isArray(zad.pary) || zad.pary.length < 2) return "brak listy „pary” (co najmniej 2)";
      const zle = zad.pary.some(function (p) { return !Array.isArray(p) || p.length !== 2 || !tekst(p[0]) || !tekst(p[1]); });
      if (zle) return "para nie ma dwóch elementów";
      const prawe = zad.pary.map(function (p) { return tekst(p[1]); });
      const lewe = zad.pary.map(function (p) { return tekst(p[0]); });
      const powtorki = function (t) { return t.some(function (x, i) { return t.indexOf(x) !== i; }); };
      if (powtorki(prawe) || powtorki(lewe)) return "ten sam element w dwóch parach";
      if (!tekst(zad.polecenie)) return "brak „polecenie”";
      return "";
    }
    if (typ === "prawda_falsz") {
      if (!tekst(zad.zdanie)) return "brak „zdanie”";
      if (prawdaFalsz(zad.poprawna) === null) return "„poprawna” to nie true ani false";
      return "";
    }
    return "nieznany typ „" + typ + "” (są: wybor, wpisz, dopasuj, prawda_falsz)";
  }

  function prawdaFalsz(w) {
    if (w === true || w === false) return w;
    const t = tekst(w).toLowerCase();
    if (t === "true" || t === "prawda") return true;
    if (t === "false" || t === "fałsz" || t === "falsz") return false;
    return null;
  }

  function uporzadkujZadanie(zad, id) {
    const z = {
      id: id,
      typ: tekst(zad.typ),
      wymaganie: tekst(zad.wymaganie),
      polecenie: tekst(zad.polecenie),
      wyjasnienie: tekst(zad.wyjasnienie)
    };
    if (z.typ === "wybor") {
      z.opcje = zad.opcje.map(tekst);
      z.poprawna = Number(zad.poprawna);
    } else if (z.typ === "wpisz") {
      z.odpowiedzi = (Array.isArray(zad.odpowiedzi) ? zad.odpowiedzi : [zad.odpowiedzi]).map(tekst).filter(Boolean);
      const rodzaj = tekst(zad.rodzaj);
      z.rodzaj = rodzaj === "liczba" || rodzaj === "tekst" ? rodzaj
        : z.odpowiedzi.every(function (o) { return /^[-−]?[\d\s.,\/]+$/.test(o); }) ? "liczba" : "tekst";
    } else if (z.typ === "dopasuj") {
      z.pary = zad.pary.map(function (p) { return [tekst(p[0]), tekst(p[1])]; });
    } else if (z.typ === "prawda_falsz") {
      z.zdanie = tekst(zad.zdanie);
      z.poprawna = prawdaFalsz(zad.poprawna);
      if (!z.polecenie) z.polecenie = "Czy to prawda?";
    }
    return z;
  }

  // ===== Porównanie odpowiedzi w zadaniu „wpisz” (tolerancyjne) =====

  // Tekst: bez różnicy wielkość liter, odstępy, kropka na końcu, rodzaj cudzysłowu.
  function normalizujTekst(s) {
    return tekst(s).normalize("NFC").toLowerCase()
      .replace(/[\u2018\u2019\u201A\u201B`´]/g, "'")
      .replace(/[\u201C\u201D\u201E\u00AB\u00BB]/g, '"')
      .replace(/\s+/g, " ").trim()
      .replace(/[.!]+$/, "").trim();
  }

  // Liczba: kropka na końcu bez znaczenia, przecinek = kropka, „3 / 4” = „3/4”, „½” = „1/2”, „1 000” = „1000”, „0,50” = „0,5”.
  // Ułamków NIE liczymy (6/8 to nie 3/4) — dopuszczalne zapisy podaje zestaw w „odpowiedzi”.
  function normalizujLiczbe(s) {
    let t = tekst(s)
      .replace(/[\u00BC-\u00BE\u2150-\u215E]/g, function (z) { return " " + z.normalize("NFKC") + " "; })
      .normalize("NFKC").toLowerCase()
      .trim().replace(/[.!]+$/, "")   // kropka na końcu (iPad dopisuje ją po dwóch spacjach): „6.” = „6”, „0,5.” = „0,5”
      .replace(/[\u2044\u2215]/g, "/")
      .replace(/[\u2212\u2013]/g, "-")
      .replace(/,/g, ".")
      .replace(/\s+/g, " ").trim()
      .replace(/\s*\/\s*/g, "/")
      .replace(/^-\s+/, "-");
    if (/^-?\d{1,3}( \d{3})+(\.\d+)?$/.test(t)) t = t.replace(/ /g, "");
    if (/^-?\d+(\.\d+)?$/.test(t) || /^-?\.\d+$/.test(t)) t = String(Number(t));
    return t;
  }

  function czyPasuje(zadanie, wpisane) {
    const norm = zadanie.rodzaj === "liczba" ? normalizujLiczbe : normalizujTekst;
    const w = norm(wpisane);
    return zadanie.odpowiedzi.some(function (o) { return norm(o) === w; });
  }

  // ===== Wczytywanie plików znacznikiem <script> =====

  function wczytajSkrypt(plik, gotowe, blad) {
    const s = document.createElement("script");
    s.src = plik;
    s.onload = function () { s.remove(); gotowe(); };
    s.onerror = function () { s.remove(); blad(); };
    document.head.appendChild(s);
  }

  // Tylko pliki .js z folderu materialy/ (bez „..” i adresów z internetu).
  function bezpiecznaSciezka(plik) {
    const p = tekst(plik);
    return /^materialy\/[A-Za-z0-9_\-.\/]+\.js$/.test(p) && p.indexOf("..") === -1 ? p : "";
  }

  function wczytajListe() {
    window.ZESTAWY = undefined;
    wczytajSkrypt("materialy/zestawy.js", function () {
      const lista = Array.isArray(window.ZESTAWY) ? window.ZESTAWY : [];
      stan.lista = lista.filter(function (p) { return p && bezpiecznaSciezka(p.plik); })
        .map(function (p) { return { plik: bezpiecznaSciezka(p.plik), tytul: tekst(p.tytul) || "Ćwiczenia", data: tekst(p.data) }; })
        .sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : 0; });  // najnowsze na górze
      if (!stan.lista.length) return brakZestawow();
      dalej();
    }, brakZestawow);
  }

  function wczytajZestaw(plik) {
    const p = bezpiecznaSciezka(plik);
    if (!p) return komunikat("Nie znam tego zestawu", "Adres zestawu jest nieprawidłowy.",
      "Dla rodzica: zestaw musi leżeć w folderze materialy/ i kończyć się na .js (np. materialy/2026-12-18-ulamki/zestaw.js).", true);
    window.ZESTAW = undefined;
    wczytajSkrypt(p, function () {
      if (!window.ZESTAW || typeof window.ZESTAW !== "object")
        return komunikat("Ten zestaw jest pusty", "Poproś rodzica o pomoc.",
          "Dla rodzica: plik " + p + " nie ustawia window.ZESTAW. Poproś Claude'a: „popraw zestaw " + p + " według materialy/README.md”.", true);
      ustawZestaw(window.ZESTAW, p);
      dalej();
    }, function () {
      komunikat("Nie mogę otworzyć ćwiczeń", "Poproś rodzica o pomoc.",
        "Dla rodzica: nie ma pliku " + p + ". Poproś Claude'a o sprawdzenie listy w materialy/zestawy.js.", true);
    });
  }

  function ustawZestaw(dane, plik) {
    stan.zestaw = przygotujZestaw(dane);
    stan.zestaw.plik = plik || "";
    stan.motyw = /dino/i.test(stan.zestaw.motyw) ? "dino" : "gwiazdka";
    zapisz("motyw", stan.motyw);
    rysujMaskotki();
    document.title = stan.zestaw.tytul + " — ćwiczenia";
  }

  // ===== Ekrany =====

  const EKRANY = ["imie", "lista", "start", "zadanie", "przerwa", "koniec", "komunikat", "rodzic"];
  function pokaz(nazwa, bezFokusu) {
    EKRANY.forEach(function (n) { el("ekran-" + n).hidden = n !== nazwa; });
    stan.ekran = nazwa;
    el("przycisk-rodzic").hidden = nazwa === "rodzic";
    window.scrollTo(0, 0);
    if (!bezFokusu) {
      const naglowek = el("ekran-" + nazwa).querySelector("[tabindex='-1']");
      if (naglowek) naglowek.focus({ preventScroll: true });
    }
  }

  // Następny krok po starcie, po imieniu i po wczytaniu pliku.
  function dalej() {
    if (!stan.imiePodane) return pokazImie();
    if (stan.zestaw) return pokazStart();
    if (stan.plikZAdresu) {
      const plik = stan.plikZAdresu;
      stan.plikZAdresu = "";
      return wczytajZestaw(plik);
    }
    if (stan.lista) return pokazListe();
    wczytajListe();
  }

  function brakZestawow() {
    komunikat("Jeszcze nie ma ćwiczeń", "Poproś rodzica, żeby przygotował dla Ciebie ćwiczenia.",
      "Dla rodzica: napisz Claude'owi w pracowni, np. „zrób ćwiczenia na tablet z ułamków” (polecenie /cwiczenia). " +
      "Lista zestawów leży w materialy/zestawy.js.", false);
  }

  function komunikat(tytul, tresc, dlaRodzica, zLista) {
    el("komunikat-tytul").textContent = tytul;
    el("komunikat-tekst").textContent = tresc;
    el("komunikat-rodzic").textContent = dlaRodzica || "";
    el("komunikat-lista").hidden = !zLista || stan.jedenPlik;
    pokaz("komunikat");
  }

  // --- Imię ---
  function pokazImie() {
    el("pole-imie").value = stan.imie;
    el("imie-info").textContent = pamiec
      ? "Imię zostaje tylko na tym urządzeniu."
      : "Ta przeglądarka nie zapamięta imienia. To nic — ćwiczenia działają.";
    pokaz("imie");
    el("pole-imie").focus();
  }
  el("formularz-imie").addEventListener("submit", function (e) {
    e.preventDefault();
    stan.imie = el("pole-imie").value.replace(/[\u0000-\u001F<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 20);
    stan.imiePodane = true;
    zapisz("imie", stan.imie);
    dalej();
  });
  wszystkie(".zmien-imie").forEach(function (b) {
    b.addEventListener("click", function () { stan.imiePodane = false; pokazImie(); });
  });

  function powitanie() { return stan.imie ? "Cześć, " + stan.imie + "!" : "Cześć!"; }

  // --- Lista zestawów ---
  function pokazListe() {
    el("lista-powitanie").textContent = powitanie() + " Co dziś ćwiczymy?";
    const ul = el("lista-zestawow");
    ul.textContent = "";
    stan.lista.forEach(function (poz) {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kafelek";
      const t = document.createElement("span");
      t.className = "kafelek__tytul";
      wstawTekst(t, poz.tytul);
      b.appendChild(t);
      if (poz.data) {
        const d = document.createElement("span");
        d.className = "kafelek__data";
        d.textContent = dataZPliku(poz.data);
        b.appendChild(d);
      }
      b.addEventListener("click", function () { stan.zestaw = null; wczytajZestaw(poz.plik); });
      li.appendChild(b);
      ul.appendChild(li);
    });
    pokaz("lista");
  }

  // --- Start zestawu ---
  function pokazStart() {
    const z = stan.zestaw;
    if (!z.zadania.length) {
      return komunikat("W tym zestawie nie ma zadań", "Poproś rodzica o pomoc.",
        "Dla rodzica: aplikacja nie znalazła w pliku żadnego poprawnego zadania" +
        (z.pominiete.length ? " (" + z.pominiete.map(function (p) { return p.id + ": " + p.powod; }).join("; ") + ")" : "") +
        ". Poproś Claude'a o poprawienie zestawu według materialy/README.md.", true);
    }
    el("start-powitanie").textContent = powitanie();
    wstawTekst(el("start-tytul"), z.tytul);
    const n = z.zadania.length, min = Math.max(1, Math.round(z.minuty));
    el("start-opis").textContent = n + " " + odmiana(n, "zadanie", "zadania", "zadań") + " · około " + min + " " +
      odmiana(min, "minuta", "minuty", "minut") + ". Za każdą dobrą odpowiedź dostajesz gwiazdkę.";
    el("start-inne").hidden = stan.jedenPlik;
    pokaz("start");
  }
  el("przycisk-zaczynamy").addEventListener("click", zaczynamy);
  el("start-inne").addEventListener("click", inneCwiczenia);

  function inneCwiczenia() {
    stan.zestaw = null;
    stan.sesja = null;
    if (stan.lista) pokazListe(); else wczytajListe();
  }

  function zaczynamy() {
    const z = stan.zestaw;
    stan.sesja = {
      zestaw: z.id, tytul: z.tytul, klasa: z.klasa, imie: stan.imie,
      start: Date.now(), koniec: null, przerwaPokazana: false, gwiazdki: 0,
      pominiete: z.pominiete,
      wyniki: z.zadania.map(function (zad) {
        return { id: zad.id, wymaganie: zad.wymaganie, typ: zad.typ, proby: [], wynik: null, poprawna: odpowiedzDoPokazania(zad) };
      })
    };
    stan.indeks = 0;
    el("gwiazdki-liczba").textContent = "0";
    pokazZadanie();
  }

  // ===== Zadanie =====

  const PODPOWIEDZI = {
    wybor: "Wybierz jedną odpowiedź.",
    prawda_falsz: "Prawda czy fałsz?",
    wpisz: "Wpisz odpowiedź i naciśnij „Sprawdź”.",
    dopasuj: "Dotknij coś po lewej, a potem pasującą parę po prawej."
  };
  const POCHWALY = ["Brawo!", "Super!", "Świetnie!", "Dokładnie tak!", "Ekstra!", "Pięknie!"];

  function biezace() { return stan.zestaw.zadania[stan.indeks]; }
  function wynikBiezacy() { return stan.sesja.wyniki[stan.indeks]; }

  // Ile prób: dwie, ale przy dwóch możliwościach (prawda/fałsz, wybór z 2) druga próba nic nie sprawdza — jedna.
  function ileProb(z) {
    if (z.typ === "prawda_falsz") return 1;
    if (z.typ === "wybor" && z.opcje.length <= 2) return 1;
    return 2;
  }

  function odpowiedzDoPokazania(z) {
    if (z.typ === "wybor") return z.opcje[z.poprawna];
    if (z.typ === "wpisz") return z.odpowiedzi[0];
    if (z.typ === "prawda_falsz") return z.poprawna ? "prawda" : "fałsz";
    if (z.typ === "dopasuj") return z.pary.map(function (p) { return p[0] + " → " + p[1]; }).join("; ");
    return "";
  }

  function pokazZadanie() {
    const z = biezace(), n = stan.zestaw.zadania.length;
    stan.proba = 0;
    stan.rozstrzygniete = false;
    el("zadanie-licznik").textContent = "Zadanie " + (stan.indeks + 1) + " z " + n;
    const pasek = el("pasek-postepu");
    pasek.setAttribute("aria-valuemax", String(n));
    pasek.setAttribute("aria-valuenow", String(stan.indeks));
    pasek.setAttribute("aria-valuetext", "Zrobione " + stan.indeks + " z " + n);
    el("pasek-postepu-wypelnienie").style.width = (100 * stan.indeks / n) + "%";
    wstawTekst(el("zadanie-polecenie"), z.polecenie);
    el("zadanie-odpowiedzi").textContent = "";
    el("przycisk-dalej").hidden = true;
    el("przycisk-sprawdz").hidden = !(z.typ === "wpisz" || z.typ === "dopasuj");
    dymek("czeka", "", PODPOWIEDZI[z.typ]);
    if (z.typ === "wybor") rysujWybor(z);
    else if (z.typ === "prawda_falsz") rysujPrawdaFalsz(z);
    else if (z.typ === "wpisz") rysujWpisz(z);
    else if (z.typ === "dopasuj") rysujDopasuj(z);
    pokaz("zadanie");
  }

  function dymek(n, tytul, tresc) {
    nastroj(document.querySelector("#ekran-zadanie .maskotka"), n);
    el("dymek").setAttribute("data-rodzaj", n);
    el("dymek-tytul").textContent = tytul;
    el("dymek-tytul").hidden = !tytul;
    wstawTekst(el("dymek-tekst"), tresc);
    el("dymek-tekst").hidden = !tresc;
  }

  // Wynik jednej odpowiedzi: zapis, gwiazdka, wyjaśnienie, druga próba albo pokazanie odpowiedzi.
  // Zwraca: "dobrze", "jeszcze" (będzie druga próba) albo "koniec" (pokazujemy dobrą odpowiedź).
  function ocen(poprawnie, opisOdpowiedzi) {
    const z = biezace(), w = wynikBiezacy();
    stan.proba += 1;
    w.proby.push(opisOdpowiedzi);
    let wynik;
    if (poprawnie) {
      w.wynik = stan.proba === 1 ? "dobrze1" : "dobrze2";
      stan.sesja.gwiazdki += 1;
      el("gwiazdki-liczba").textContent = String(stan.sesja.gwiazdki);
      const licznik = document.querySelector(".gwiazdki-licznik");
      licznik.classList.remove("gwiazdki-licznik--hop");
      void licznik.offsetWidth;
      licznik.classList.add("gwiazdki-licznik--hop");
      const pochwala = POCHWALY[(stan.indeks + stan.sesja.gwiazdki) % POCHWALY.length];
      dymek("radosc", stan.imie && stan.indeks % 3 === 0 ? pochwala.replace("!", ", " + stan.imie + "!") : pochwala,
        stan.proba === 2 ? "Za drugim razem też się liczy. Masz gwiazdkę!" : "Masz gwiazdkę!");
      wynik = "dobrze";
    } else if (stan.proba < ileProb(z)) {
      dymek("mysli", "Prawie! Spróbuj jeszcze raz.", z.wyjasnienie);
      wynik = "jeszcze";
    } else {
      w.wynik = "blad";
      dymek("mysli", z.typ === "dopasuj" ? "Nic nie szkodzi. Zobacz dobre pary wyżej." : "Nic nie szkodzi. Dobra odpowiedź: " + w.poprawna, z.wyjasnienie);
      wynik = "koniec";
    }
    if (wynik !== "jeszcze") {
      stan.rozstrzygniete = true;
      el("przycisk-sprawdz").hidden = true;
      el("przycisk-dalej").hidden = false;
      el("przycisk-dalej").textContent = stan.indeks + 1 < stan.zestaw.zadania.length ? "Dalej" : "Koniec";
      window.setTimeout(function () {
        el("przycisk-dalej").focus({ preventScroll: true });
        el("przycisk-dalej").scrollIntoView({ block: "nearest", behavior: "smooth" });
      }, 60);
    } else {
      el("dymek").scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    zapiszWyniki();
    return wynik;
  }

  // --- Wybór (opcje A, B, C…) ---
  function rysujWybor(z) {
    const grupa = document.createElement("div");
    grupa.className = "opcje";
    grupa.setAttribute("role", "group");
    grupa.setAttribute("aria-label", "Odpowiedzi");
    z.opcje.forEach(function (opcja, i) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opcja";
      const litera = document.createElement("span");
      litera.className = "opcja__litera";
      litera.setAttribute("aria-hidden", "true");
      litera.textContent = String.fromCharCode(65 + i);
      const t = document.createElement("span");
      t.className = "opcja__tekst";
      wstawTekst(t, opcja);
      b.appendChild(litera);
      b.appendChild(t);
      b.addEventListener("click", function () {
        if (stan.rozstrzygniete || b.disabled) return;
        const dobrze = i === z.poprawna;
        const wynik = ocen(dobrze, opcja);
        if (dobrze) b.classList.add("opcja--dobrze");
        else {
          b.classList.add("opcja--zle");
          b.disabled = true;
        }
        if (wynik === "koniec") grupa.children[z.poprawna].classList.add("opcja--dobrze");
        if (wynik !== "jeszcze") zablokuj(grupa);
        else {
          const nastepna = grupa.querySelector(".opcja:not(:disabled)");
          if (nastepna) nastepna.focus();
        }
      });
      grupa.appendChild(b);
    });
    el("zadanie-odpowiedzi").appendChild(grupa);
  }

  function zablokuj(grupa) {
    Array.prototype.forEach.call(grupa.querySelectorAll("button, input"), function (b) {
      b.disabled = true;
    });
  }

  // --- Prawda / fałsz ---
  function rysujPrawdaFalsz(z) {
    const zdanie = document.createElement("p");
    zdanie.className = "zdanie";
    wstawTekst(zdanie, z.zdanie);
    const grupa = document.createElement("div");
    grupa.className = "opcje opcje--pf";
    grupa.setAttribute("role", "group");
    grupa.setAttribute("aria-label", "Prawda czy fałsz");
    [[true, "Prawda", "✓"], [false, "Fałsz", "✗"]].forEach(function (d) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opcja opcja--pf " + (d[0] ? "opcja--prawda" : "opcja--falsz");
      const ikona = document.createElement("span");
      ikona.className = "opcja__ikona";
      ikona.setAttribute("aria-hidden", "true");
      ikona.textContent = d[2];
      const t = document.createElement("span");
      t.textContent = d[1];
      b.appendChild(ikona);
      b.appendChild(t);
      b.addEventListener("click", function () {
        if (stan.rozstrzygniete) return;
        const dobrze = d[0] === z.poprawna;
        ocen(dobrze, d[1].toLowerCase());
        b.classList.add(dobrze ? "opcja--dobrze" : "opcja--zle");
        if (!dobrze) grupa.children[z.poprawna ? 0 : 1].classList.add("opcja--dobrze");
        zablokuj(grupa);
      });
      grupa.appendChild(b);
    });
    el("zadanie-odpowiedzi").appendChild(zdanie);
    el("zadanie-odpowiedzi").appendChild(grupa);
  }

  // --- Wpisz ---
  function rysujWpisz(z) {
    const etykieta = document.createElement("label");
    etykieta.className = "wizualnie-ukryte";
    etykieta.htmlFor = "pole-odpowiedz";
    etykieta.textContent = "Twoja odpowiedź";
    const pole = document.createElement("input");
    pole.id = "pole-odpowiedz";
    pole.className = "pole pole--odpowiedz";
    pole.type = "text";
    pole.autocomplete = "off";
    pole.spellcheck = false;
    pole.setAttribute("autocapitalize", "off");
    pole.setAttribute("autocorrect", "off");
    pole.maxLength = 60;
    // Klawiatura na tablecie: same cyfry, gdy żadna odpowiedź nie ma kreski ułamkowej.
    const zKreska = z.odpowiedzi.some(function (o) { return o.indexOf("/") !== -1; });
    pole.setAttribute("inputmode", z.rodzaj === "liczba" && !zKreska ? "decimal" : "text");
    pole.placeholder = z.rodzaj === "liczba" ? (zKreska ? "np. 1/2" : "Wpisz liczbę") : "Wpisz odpowiedź";
    pole.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); sprawdzWpisz(); }
    });
    el("zadanie-odpowiedzi").appendChild(etykieta);
    el("zadanie-odpowiedzi").appendChild(pole);
  }

  function sprawdzWpisz() {
    const z = biezace(), pole = el("pole-odpowiedz");
    if (stan.rozstrzygniete || !pole) return;
    const wpisane = pole.value.trim();
    if (!wpisane) {
      dymek("czeka", "", "Najpierw wpisz odpowiedź.");
      pole.focus();
      return;
    }
    const dobrze = czyPasuje(z, wpisane);
    const wynik = ocen(dobrze, wpisane);
    pole.classList.remove("pole--zle", "pole--dobrze");
    if (dobrze) pole.classList.add("pole--dobrze");
    else pole.classList.add("pole--zle");
    if (wynik === "jeszcze") {
      pole.focus();
      pole.select();
    } else {
      pole.disabled = true;
    }
  }

  // --- Dopasuj (dotknij po lewej, potem po prawej) ---
  let para = null;  // stan bieżącego zadania „dopasuj”

  function tasuj(lista) {
    const t = lista.slice();
    for (let i = t.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const x = t[i]; t[i] = t[j]; t[j] = x;
    }
    // Prawa kolumna nie może stać w tej samej kolejności co lewa (za łatwo).
    if (t.every(function (e, i) { return e.i === i; }) && t.length > 1) t.push(t.shift());
    return t;
  }

  function rysujDopasuj(z) {
    para = {
      lewe: z.pary.map(function (p, i) { return { tekst: p[0], i: i }; }),
      prawe: tasuj(z.pary.map(function (p, i) { return { tekst: p[1], i: i }; })),
      polaczenia: z.pary.map(function () { return null; }),  // lewy i → indeks w „prawe”
      zablokowane: z.pary.map(function () { return false; }),
      poprawione: z.pary.map(function () { return false; }),
      wybrany: null,                                         // { strona: "L" | "P", i }
      przyciski: { L: [], P: [] }
    };
    const plansza = document.createElement("div");
    plansza.className = "dopasuj";
    ["L", "P"].forEach(function (strona) {
      const kolumna = document.createElement("div");
      kolumna.className = "dopasuj__kolumna";
      kolumna.setAttribute("role", "group");
      kolumna.setAttribute("aria-label", strona === "L" ? "Lewa kolumna" : "Prawa kolumna");
      (strona === "L" ? para.lewe : para.prawe).forEach(function (poz, i) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "element";
        const znak = document.createElement("span");
        znak.className = "element__znak";
        znak.setAttribute("aria-hidden", "true");
        const t = document.createElement("span");
        t.className = "element__tekst";
        wstawTekst(t, poz.tekst);
        const opis = document.createElement("span");
        opis.className = "wizualnie-ukryte element__opis";
        b.appendChild(znak);
        b.appendChild(t);
        b.appendChild(opis);
        b.addEventListener("click", function () { klikPara(strona, i); });
        para.przyciski[strona].push(b);
        kolumna.appendChild(b);
      });
      plansza.appendChild(kolumna);
    });
    el("zadanie-odpowiedzi").appendChild(plansza);
    odswiezPary();
  }

  function lewyDlaPrawego(j) { return para.polaczenia.indexOf(j); }

  function klikPara(strona, i) {
    if (stan.rozstrzygniete) return;
    const lewyTego = strona === "L" ? i : lewyDlaPrawego(i);
    if (lewyTego !== -1 && para.zablokowane[lewyTego]) return;
    const w = para.wybrany;
    if (w && w.strona !== strona) {
      const L = strona === "L" ? i : w.i, P = strona === "P" ? i : w.i;
      const staryLewy = lewyDlaPrawego(P);
      if (staryLewy !== -1) para.polaczenia[staryLewy] = null;
      para.polaczenia[L] = P;
      para.wybrany = null;
      oglos("Połączono: " + para.lewe[L].tekst + " i " + para.prawe[P].tekst + ".");
    } else if (w && w.strona === strona && w.i === i) {
      para.wybrany = null;
    } else {
      if (strona === "L" && para.polaczenia[i] !== null) para.polaczenia[i] = null;
      if (strona === "P" && lewyTego !== -1) para.polaczenia[lewyTego] = null;
      para.wybrany = { strona: strona, i: i };
    }
    odswiezPary();
  }

  function odswiezPary() {
    ["L", "P"].forEach(function (strona) {
      para.przyciski[strona].forEach(function (b, i) {
        const L = strona === "L" ? i : lewyDlaPrawego(i);
        const polaczony = L !== -1 && para.polaczenia[L] !== null;
        const wybrany = !!para.wybrany && para.wybrany.strona === strona && para.wybrany.i === i;
        b.className = "element" +
          (wybrany ? " element--wybrany" : "") +
          (polaczony ? " element--para element--kolor-" + (L % 6) : "") +
          (polaczony && para.zablokowane[L] ? " element--dobrze" : "") +
          (polaczony && para.poprawione[L] ? " element--poprawione" : "");
        b.setAttribute("aria-pressed", wybrany ? "true" : "false");
        b.querySelector(".element__znak").textContent = polaczony ? String(L + 1) : "";
        const drugi = polaczony ? (strona === "L" ? para.prawe[para.polaczenia[L]].tekst : para.lewe[L].tekst) : "";
        b.querySelector(".element__opis").textContent = polaczony ? ", połączone z: " + drugi : "";
        b.disabled = stan.rozstrzygniete || (polaczony && para.zablokowane[L]);
      });
    });
  }

  function sprawdzDopasuj() {
    const z = biezace();
    if (stan.rozstrzygniete) return;
    if (para.polaczenia.some(function (p) { return p === null; })) {
      dymek("czeka", "", "Połącz najpierw wszystkie pary.");
      return;
    }
    const zle = [];
    para.polaczenia.forEach(function (P, L) {
      if (!para.zablokowane[L] && para.prawe[P].i !== L) zle.push(L);
    });
    const opis = zle.length
      ? "błędne pary: " + zle.map(function (L) { return para.lewe[L].tekst + " → " + para.prawe[para.polaczenia[L]].tekst; }).join(", ")
      : "wszystkie pary dobrze";
    const wynik = ocen(zle.length === 0, opis);
    if (wynik === "dobrze") {
      para.zablokowane = para.zablokowane.map(function () { return true; });
    } else if (wynik === "jeszcze") {
      // dobre pary zostają (zielone), złe znikają — dziecko łączy je jeszcze raz
      para.polaczenia.forEach(function (P, L) {
        if (zle.indexOf(L) === -1) para.zablokowane[L] = true;
        else para.polaczenia[L] = null;
      });
      para.wybrany = null;
    } else {
      // pokazujemy dobre pary; te, które były źle, mają pomarańczową ramkę
      para.polaczenia = para.lewe.map(function (l) {
        return para.prawe.findIndex(function (p) { return p.i === l.i; });
      });
      zle.forEach(function (L) { para.poprawione[L] = true; });
      para.zablokowane = para.zablokowane.map(function () { return true; });
    }
    odswiezPary();
    if (wynik === "jeszcze") {
      const pierwszy = para.przyciski.L.find(function (b) { return !b.disabled; });
      if (pierwszy) pierwszy.focus();
    }
  }

  el("przycisk-sprawdz").addEventListener("click", function () {
    const z = biezace();
    if (z.typ === "wpisz") sprawdzWpisz();
    else if (z.typ === "dopasuj") sprawdzDopasuj();
  });

  // --- Dalej: następne zadanie, przerwa albo koniec ---
  el("przycisk-dalej").addEventListener("click", function () {
    stan.indeks += 1;
    if (stan.indeks >= stan.zestaw.zadania.length) return koniec(false);
    const minelo = Date.now() - stan.sesja.start;
    if (!stan.sesja.przerwaPokazana && minelo >= stan.zestaw.minuty * 60000) return przerwa();
    pokazZadanie();
  });

  // ===== Przerwa =====

  function przerwa() {
    stan.sesja.przerwaPokazana = true;
    const min = Math.max(1, Math.round((Date.now() - stan.sesja.start) / 60000));
    el("przerwa-opis").textContent = "Ćwiczysz już " + min + " " + odmiana(min, "minutę", "minuty", "minut") + ". " +
      (stan.motyw === "dino" ? "Wstań i przeciągnij się wysoko jak diplodok. Napij się wody." : "Wstań, przeciągnij się i napij się wody.") +
      " Resztę zadań możesz zrobić później.";
    pokaz("przerwa");
  }
  el("przerwa-koniec").addEventListener("click", function () { koniec(true); });
  el("przerwa-dalej").addEventListener("click", pokazZadanie);

  // ===== Koniec zestawu =====

  function koniec(przerwane) {
    const s = stan.sesja, n = s.wyniki.length;
    s.koniec = Date.now();
    s.przerwane = przerwane;
    zapiszWyniki();
    el("koniec-tytul").textContent = przerwane
      ? (stan.imie ? "Dobra robota, " + stan.imie + "!" : "Dobra robota!")
      : (stan.imie ? "Brawo, " + stan.imie + "!" : "Brawo!");
    const rzad = el("koniec-gwiazdki");
    rzad.textContent = "";
    for (let i = 0; i < n; i++) {
      const g = document.createElement("span");
      g.className = "gwiazdka" + (i < s.gwiazdki ? " gwiazdka--zdobyta" : "");
      g.textContent = "★";
      g.style.animationDelay = (i * 0.08) + "s";
      rzad.appendChild(g);
    }
    rzad.setAttribute("aria-label", s.gwiazdki + " " + odmiana(s.gwiazdki, "gwiazdka", "gwiazdki", "gwiazdek") + " na " + n);
    el("koniec-opis").textContent = "Masz " + s.gwiazdki + " " + odmiana(s.gwiazdki, "gwiazdkę", "gwiazdki", "gwiazdek") +
      " na " + n + ". " + (przerwane ? "Pozostałe zadania zrobisz następnym razem. " : "") + "Pokaż wynik rodzicowi.";
    el("koniec-inne").hidden = stan.jedenPlik;
    pokaz("koniec");
    nastroj(document.querySelector("#ekran-koniec .maskotka"), "radosc");
  }
  el("koniec-jeszcze").addEventListener("click", zaczynamy);
  el("koniec-inne").addEventListener("click", inneCwiczenia);
  el("komunikat-lista").addEventListener("click", inneCwiczenia);

  // ===== Wyniki: zapis i ekran „Dla rodzica” =====

  function zapiszWyniki() {
    if (!stan.sesja) return;
    try { zapisz("ostatnie-wyniki", JSON.stringify(stan.sesja)); } catch (e) { /* bez pamięci też działa */ }
  }

  const OPIS_WYNIKU = { dobrze1: "dobrze za 1. razem", dobrze2: "dobrze za 2. razem", blad: "błąd" };

  function liczby(s) {
    const l = { dobrze1: 0, dobrze2: 0, blad: 0, brak: 0 };
    s.wyniki.forEach(function (w) { l[w.wynik || "brak"] += 1; });
    return l;
  }

  function czasTrwania(s) {
    const ms = (s.koniec || Date.now()) - s.start;
    const min = Math.round(ms / 60000);
    return min < 1 ? "poniżej minuty" : min + " min";
  }

  // Odpowiedzi dziecka: jedna próba wprost, dwie jako „1) … 2) …”.
  function proby(w) {
    if (w.proby.length < 2) return w.proby.join("");
    return w.proby.map(function (p, i) { return (i + 1) + ") " + p; }).join("; ");
  }

  // Tekst do wklejenia Claude'owi w pracowni (M05-L03).
  function tekstWynikow(s) {
    const l = liczby(s), n = s.wyniki.length;
    const linie = [
      "Wyniki z aplikacji ćwiczeń (Domowy korepetytor)",
      "Zestaw: " + s.tytul + " (" + s.zestaw + ")" + (s.klasa ? ", klasa " + s.klasa : ""),
      "Data: " + dataICzas(s.start) + ", czas: " + czasTrwania(s) + (s.przerwane ? ", przerwane po przerwie" : s.koniec ? "" : ", w trakcie"),
      "Wynik: " + (l.dobrze1 + l.dobrze2) + " z " + n + " dobrze (" + l.dobrze1 + " za 1. razem, " + l.dobrze2 +
        " za 2. razem), błędy: " + l.blad + ", nie zrobione: " + l.brak,
      ""
    ];
    s.wyniki.forEach(function (w) {
      let linia = w.id + " | " + (w.wymaganie || "brak wymagania") + " | " + (OPIS_WYNIKU[w.wynik] || "nie zrobione");
      if (w.proby.length) linia += " | odpowiedzi dziecka: " + proby(w);
      if (w.wynik === "blad") linia += " | dobra odpowiedź: " + w.poprawna;
      linie.push(linia);
    });
    if (s.pominiete && s.pominiete.length) {
      linie.push("");
      linie.push("Pominięte (błąd w pliku zestawu): " + s.pominiete.map(function (p) { return p.id + " – " + p.powod; }).join("; "));
    }
    return linie.join("\n");
  }

  function pokazRodzica() {
    if (stan.ekran !== "rodzic") stan.ekranPrzedRodzicem = stan.ekran;
    const s = stan.sesja || czytajJSON("ostatnie-wyniki");
    const wiersze = el("rodzic-wiersze");
    wiersze.textContent = "";
    el("rodzic-zapas").hidden = true;
    el("rodzic-kopiuj-info").textContent = "";
    const ma = s && Array.isArray(s.wyniki) && s.wyniki.length;
    el("rodzic-kopiuj").hidden = !ma;
    el("rodzic-tabela").hidden = !ma;
    el("rodzic-pominiete").hidden = true;
    if (!ma) {
      el("rodzic-podsumowanie").textContent = "Tu pojawią się wyniki, gdy dziecko zacznie rozwiązywać zestaw.";
    } else {
      const l = liczby(s), n = s.wyniki.length;
      el("rodzic-podsumowanie").textContent = s.tytul + (s.klasa ? " (klasa " + s.klasa + ")" : "") + " · " + dataICzas(s.start) +
        " · " + czasTrwania(s) + ". Dobrze: " + (l.dobrze1 + l.dobrze2) + " z " + n + " (za 1. razem: " + l.dobrze1 +
        ", za 2. razem: " + l.dobrze2 + "), błędy: " + l.blad + ", nie zrobione: " + l.brak + "." +
        (s.koniec ? "" : " Zestaw jest w trakcie.");
      s.wyniki.forEach(function (w) {
        const tr = document.createElement("tr");
        tr.className = "wiersz--" + (w.wynik || "brak");
        [w.id, w.wymaganie || "brak", OPIS_WYNIKU[w.wynik] || "nie zrobione",
          proby(w) + (w.wynik === "blad" ? " (dobra: " + w.poprawna + ")" : "")
        ].forEach(function (wartosc, k) {
          const td = document.createElement(k === 0 ? "th" : "td");
          if (k === 0) td.scope = "row";
          td.textContent = wartosc;
          tr.appendChild(td);
        });
        wiersze.appendChild(tr);
      });
      if (s.pominiete && s.pominiete.length) {
        el("rodzic-pominiete").hidden = false;
        el("rodzic-pominiete").textContent = "Aplikacja pominęła zadania z błędem w pliku zestawu: " +
          s.pominiete.map(function (p) { return p.id + " – " + p.powod; }).join("; ") +
          ". Poproś Claude'a o poprawienie zestawu.";
      }
    }
    el("rodzic-tekst").value = ma ? tekstWynikow(s) : "";
    pokaz("rodzic");
  }

  function infoKopiowania(napis) { el("rodzic-kopiuj-info").textContent = napis; }

  function kopiujStarymSposobem(t) {
    try {
      const pole = document.createElement("textarea");
      pole.value = t;
      pole.setAttribute("readonly", "");
      pole.style.position = "fixed";
      pole.style.top = "0";
      pole.style.opacity = "0";
      document.body.appendChild(pole);
      pole.select();
      pole.setSelectionRange(0, t.length);
      const ok = document.execCommand("copy");
      pole.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  // Zapas, gdy schowek nie działa (np. w artefakcie): tekst widoczny i zaznaczony; można też zrobić zrzut ekranu.
  function pokazZapas() {
    const pole = el("rodzic-tekst");
    el("rodzic-zapas").hidden = false;
    pole.focus();
    pole.select();
    pole.setSelectionRange(0, pole.value.length);
    infoKopiowania("Nie udało się skopiować samodzielnie. Tekst niżej jest zaznaczony: skopiuj go albo zrób zrzut ekranu.");
  }

  el("rodzic-kopiuj").addEventListener("click", function () {
    const t = el("rodzic-tekst").value;
    const udane = function () { infoKopiowania("Skopiowane. Wklej wyniki Claude'owi w pracowni (Ctrl+V, na Macu ⌘V)."); };
    const zapas = function () { if (kopiujStarymSposobem(t)) udane(); else pokazZapas(); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(t).then(udane, zapas);
      } else {
        zapas();
      }
    } catch (e) {
      zapas();
    }
  });

  function wrocOdRodzica() {
    const cel = stan.ekranPrzedRodzicem || "start";
    pokaz(cel, cel === "zadanie");
    if (cel === "zadanie") el("przycisk-rodzic").focus();
  }
  el("przycisk-rodzic").addEventListener("click", pokazRodzica);
  el("rodzic-wroc").addEventListener("click", wrocOdRodzica);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && stan.ekran === "rodzic") wrocOdRodzica();
  });

  // ===== Start =====

  rysujMaskotki();
  const zAdresu = /^#zestaw=(.+)$/.exec(window.location.hash);
  if (window.ZESTAW && typeof window.ZESTAW === "object") {
    stan.jedenPlik = true;  // wersja w jednym pliku: zestaw wbudowany, bez listy
    ustawZestaw(window.ZESTAW, "");
    dalej();
  } else if (zAdresu) {
    // adres cwiczenia.html#zestaw=materialy/<sprawa>/zestaw.js: od razu ten zestaw (po imieniu)
    try { stan.plikZAdresu = decodeURIComponent(zAdresu[1]); } catch (e) { stan.plikZAdresu = zAdresu[1]; }
    dalej();
  } else {
    dalej();
  }
})();
