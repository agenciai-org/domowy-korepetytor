#!/bin/bash
# Składa etapy/ (koło ratunkowe /przywroc-etap) od zera ze start/, wiedza/, skladniki/ i dodatki/.
# Tylko dla opiekunów repozytorium: kursant go nie uruchamia, Claude kursanta też nie.
#
#   narzedzia/zloz-etapy.sh            uzgadnia kopie plików teczek z jednym źródłem i składa etapy/ od nowa
#   narzedzia/zloz-etapy.sh --sprawdz  niczego nie zmienia: zgłasza rozbieżne kopie, brakujące pliki teczek
#                                      i różnice między etapy/ a świeżym złożeniem; kod 1, gdy coś jest nie tak
#
# Działa na Macu (bash 3.2) i w Linuksie; używa tylko cp, find, diff, cmp, mktemp, grep.
#
# Umowa z /przywroc-etap (start/.claude/skills/przywroc-etap/wstawienie.md):
#   etap = .claude/skills/*, .claude/agents/*, wiedza/ (pliki wymagań i wyciągi z aktu tylko ich przedmiotów
#   w wiedza/zrodla/nowa/kl4-8/; pełna biblioteka wyciągów zostaje w repo),
#   a w etapie gotowe także cwiczenia.html, aplikacja/, PRZEPIS.md i materialy-przyklad/ (przykładowy zestaw).
#   Etapy są narastające. Bez CLAUDE.md, README.md pracowni, materialy/, zrodla/ i historia/ kursanta.

set -euo pipefail

TRYB=zloz
case "${1:-}" in
  "") ;;
  --sprawdz) TRYB=sprawdz ;;
  -h|--help) sed -n '2,15p' "$0"; exit 0 ;;
  *) echo "Nieznana opcja: $1 (dozwolone: --sprawdz)" >&2; exit 2 ;;
esac

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

for d in start wiedza skladniki dodatki; do
  [ -d "$d" ] || { echo "Brak folderu $d/ w $ROOT" >&2; exit 2; }
done

BLEDY=0
blad() { echo "BLAD: $*"; BLEDY=$((BLEDY + 1)); }

# --- 1. Pliki teczek z jednym źródłem: "źródło|cel" ---------------------------------------------------------------
SPR=skladniki/sprawdzian/.claude/skills/sprawdzian
CWI=skladniki/cwiczenia/.claude/skills/cwiczenia
KOPIE="
start/.claude/skills/wytlumacz/jezyk-dla-wieku.md|$SPR/jezyk-dla-wieku.md
start/.claude/skills/wytlumacz/jezyk-dla-wieku.md|$CWI/jezyk-dla-wieku.md
$SPR/rodzaje-zadan.md|$CWI/rodzaje-zadan.md
$SPR/kontrola-wydruku.md|$CWI/kontrola-wydruku.md
$CWI/zestaw-na-tablet.md|dodatki/.claude/skills/powtorka/zestaw-na-tablet.md
"

for para in $KOPIE; do
  z="${para%%|*}"; c="${para#*|}"
  [ -f "$z" ] || { blad "brak źródła $z"; continue; }
  if [ -f "$c" ] && cmp -s "$z" "$c"; then
    continue
  fi
  if [ "$TRYB" = sprawdz ]; then
    if [ -f "$c" ]; then blad "kopia $c różni się od źródła $z"; else blad "brak kopii $c (źródło: $z)"; fi
  else
    cp "$z" "$c"
    echo "Kopia ze źródła: $c"
  fi
done

# --- 2. Złożenie etapów do wskazanego folderu ---------------------------------------------------------------------
# W trybie --sprawdz kopie teczek mogą być nieaktualne; złożenie i tak bierze je ze źródła (jak po uzgodnieniu).
kopiuj_teczki() {   # $1 = folder etapu; nadpisuje kopie w etapie treścią źródła
  local e="$1" para z c
  for para in $KOPIE; do
    z="${para%%|*}"; c="${para#*|}"
    c="${c#skladniki/sprawdzian/}"; c="${c#skladniki/cwiczenia/}"; c="${c#dodatki/}"
    [ -d "$e/$(dirname "$c")" ] && cp "$z" "$e/$c"
  done
  return 0
}

zloz() {   # $1 = folder docelowy (powstaje od nowa)
  local cel="$1" e
  rm -rf "$cel"
  mkdir -p "$cel"

  # etap-1: start (polecenia, wiedza/README.md) + matematyka i jej wyciąg z aktu
  e="$cel/etap-1"
  # wiedza/zrodla/: w etapach tylko wyciągi przedmiotów etapu (pełna biblioteka zostaje w repo: README, „tekst podstawy”)
  mkdir -p "$e/.claude" "$e/wiedza/zrodla/nowa/kl4-8"
  cp -R start/.claude/skills "$e/.claude/skills"
  cp start/wiedza/README.md "$e/wiedza/README.md"
  cp wiedza/matematyka-kl4-6.md "$e/wiedza/"
  cp wiedza/zrodla/README.md "$e/wiedza/zrodla/"
  cp wiedza/zrodla/nowa/kl4-8/matematyka.txt "$e/wiedza/zrodla/nowa/kl4-8/"

  # etap-2: + sprawdzający, /sprawdzian, przyroda i jej wyciąg z aktu
  cp -R "$cel/etap-1" "$cel/etap-2"; e="$cel/etap-2"
  mkdir -p "$e/.claude/agents"
  cp skladniki/sprawdzian/.claude/agents/sprawdzajacy.md "$e/.claude/agents/"
  cp -R skladniki/sprawdzian/.claude/skills/sprawdzian "$e/.claude/skills/sprawdzian"
  cp wiedza/przyroda-kl4-6.md "$e/wiedza/"
  cp wiedza/zrodla/nowa/kl4-8/przyroda.txt "$e/wiedza/zrodla/nowa/kl4-8/"

  # etap-3: + /cwiczenia
  cp -R "$cel/etap-2" "$cel/etap-3"; e="$cel/etap-3"
  cp -R skladniki/cwiczenia/.claude/skills/cwiczenia "$e/.claude/skills/cwiczenia"

  # etap-4: + dodatki (polecenia i podagent odczytujacy)
  cp -R "$cel/etap-3" "$cel/etap-4"; e="$cel/etap-4"
  local s a
  for s in dodatki/.claude/skills/*/; do cp -R "${s%/}" "$e/.claude/skills/"; done
  for a in dodatki/.claude/agents/*.md; do cp "$a" "$e/.claude/agents/"; done

  # gotowe: + aplikacja ćwiczeń, przepis i przykładowy zestaw
  cp -R "$cel/etap-4" "$cel/gotowe"; e="$cel/gotowe"
  cp skladniki/aplikacja/cwiczenia.html skladniki/aplikacja/PRZEPIS.md "$e/"
  cp -R skladniki/aplikacja/aplikacja "$e/aplikacja"
  cp -R skladniki/aplikacja/materialy-przyklad "$e/materialy-przyklad"

  for e in "$cel"/*; do kopiuj_teczki "$e"; done
  find "$cel" -name .DS_Store -delete
}

TMP="$(mktemp -d "${TMPDIR:-/tmp}/zloz-etapy.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
zloz "$TMP/etapy"

# --- 3. Kontrola złożenia ------------------------------------------------------------------------------------------
# Pliki, o których SKILL.md mówi bez ścieżki, a które nie leżą w teczce (wyniki pracy, pliki pracowni, podagenci).
NIE_TECZKA=" CLAUDE.md SKILL.md README.md PRZEPIS.md kontrola.md postepy.md prace.md linki.md sprawdzajacy.md odczytujacy.md "

for e in "$TMP"/etapy/*; do
  n="$(basename "$e")"
  for f in "$e"/.claude/skills/*/SKILL.md; do
    t="$(dirname "$f")"; p="$(basename "$t")"
    head -1 "$f" | grep -q '^---$' || blad "$n: /$p: SKILL.md bez nagłówka (frontmatter)"
    grep -q '^name:' "$f" || blad "$n: /$p: brak pola name"
    grep -q '^description:' "$f" || blad "$n: /$p: brak pola description"
    # YAML: wartość bez cudzysłowu nie może mieć „: ” (dwukropka ze spacją), inaczej nagłówek się nie wczyta
    grep -E '^(description|argument-hint|name):' "$f" | sed -E 's/^[a-z-]+: //' | grep -v '^"' | grep -q ': ' &&
      blad "$n: /$p: w nagłówku jest „: ” w wartości bez cudzysłowu (YAML)"
    # wzory wydruków: jeden dokument HTML w pliku (sklejone pliki psują styl i @page)
    for w in "$t"/wzor-*.html; do
      [ -f "$w" ] || continue
      [ "$(grep -o '<html' "$w" | wc -l | tr -d ' ')" = 1 ] && [ "$(grep -o '<title' "$w" | wc -l | tr -d ' ')" = 1 ] ||
        blad "$n: /$p: $(basename "$w") ma więcej niż jeden <html> albo <title>"
    done
    # odwołania do plików teczki: `nazwa.md` albo `wzor-….html` bez ścieżki
    for r in $(grep -oE '`[A-Za-z0-9._-]+\.(md|html)`' "$f" | tr -d '`' | sort -u); do
      case "$NIE_TECZKA" in *" $r "*) continue ;; esac
      case "$r" in *.html) case "$r" in wzor-*) ;; *) continue ;; esac ;; esac
      [ -f "$t/$r" ] || blad "$n: /$p: SKILL.md wskazuje $r, a w teczce go nie ma"
    done
    # odwołania do innych poleceń i podagentów (.claude/…): muszą być w etapie gotowe
    if [ "$n" = gotowe ]; then
      for r in $(grep -oE '`\.claude/[A-Za-z0-9._/-]+`' "$f" | tr -d '`' | sort -u); do
        [ -e "$e/$r" ] || blad "$n: /$p: SKILL.md wskazuje $r, a w etapie go nie ma"
      done
    fi
  done
  for f in "$e"/.claude/agents/*.md; do
    [ -f "$f" ] || continue
    head -1 "$f" | grep -q '^---$' && grep -q '^name:' "$f" && grep -q '^description:' "$f" ||
      blad "$n: podagent $(basename "$f"): niepełny nagłówek (name, description)"
    grep -E '^(description|name|tools):' "$f" | sed -E 's/^[a-z-]+: //' | grep -v '^"' | grep -q ': ' &&
      blad "$n: podagent $(basename "$f"): w nagłówku jest „: ” w wartości bez cudzysłowu (YAML)"
  done
done

# --- 4. Wynik ------------------------------------------------------------------------------------------------------
if [ "$TRYB" = sprawdz ]; then
  if [ ! -d etapy ]; then
    blad "brak folderu etapy/ (uruchom skrypt bez --sprawdz)"
  elif ! diff -r "$TMP/etapy" etapy >"$TMP/roznice.txt" 2>&1; then
    blad "etapy/ różni się od świeżego złożenia:"
    sed 's/^/  /' "$TMP/roznice.txt" | head -40
  fi
  if [ "$BLEDY" -eq 0 ]; then echo "Wszystko zgodne: kopie teczek, odwołania i etapy/."; exit 0; fi
  echo "Błędów: $BLEDY"; exit 1
fi

if [ "$BLEDY" -ne 0 ]; then
  echo "Błędów: $BLEDY. etapy/ NIE zostały podmienione." >&2
  exit 1
fi
rm -rf etapy
cp -R "$TMP/etapy" etapy
echo "Złożone: $(ls etapy | tr '\n' ' ')"
for e in etapy/*; do
  echo "  $(basename "$e"): polecenia: $(ls "$e/.claude/skills" | tr '\n' ' ')| podagenci: $(ls "$e/.claude/agents" 2>/dev/null | tr '\n' ' ')| wiedza: $(cd "$e/wiedza" && find . -type f | sed 's|^\./||' | sort | tr '\n' ' ')"
done
