# KURS GRIECHISCH — STAND

Regeln: `KURS-SPRACHEN.md`. Vorschau: `/kurs-el.html` auf dev.

## Stand 31.12.2026 (EL-3)
- **Alle elf Lektionen gebaut** (Leo, 30.12., 23:12: „Ja!“): Die Buchstaben · Im Café · In der Taverne · Einkaufen · Nach dem Weg fragen · Taxi · Die Familie · Im Hotel · Am Bahnhof · Beim Arzt · Über das Wetter. Zusammen 203 Seiten. **Wartet auf Leos Test.**
- **Zwei Lektoren** (eigene Agenten, haben nichts geschrieben): kritischer Lektor nach `KURS-LEKTOR.md`, zwei Runden (erste 5 A, 10 B, 15 C; zweite 0 A, 3 B, 2 C, alles bearbeitet); griechischer Sprachlektor, eine Runde (2 A, 15 B, 15 C, bearbeitet). **Kein Mensch mit Muttersprache Griechisch hat gelesen, niemand hat die Aufnahmen angehört.**
- **Prüfprogramm** `kurs-el-pruefen.js`: „alles vorher auf Karten, Aufbau stimmt“ · Worthilfe „alles beantwortet“ · 590 Aufnahmen vorhanden, nur gemessen.
- **Handy:** alle elf auf 360×720 (Leos Format) ganz durchgeklickt, dazu je drei auf 360×640 und 390×780. Keine JS-Fehler.
- Die neun Lektionen haben eigene, vereinfachte Gespräche und Texte in `kurs-el-stunden.js`. `lernpfad-daten-el.js` und die alte App sind unberührt.
- „Hör zu und lies mit“ (`l1`) hat im Griechischen einen eigenen, kürzeren Satz.

### Nachtrag 31.12.2026, nachts (EL-4)
- Leo: *Ορίστε* kam im ersten Gespräch vor, war aber auf keiner Karte. Es ist zurück in „Die Buchstaben“ (jetzt sechs Alltagswörter: *γεια σας, γεια σου, ναι, ορίστε, όχι, καλημέρα*).
- Alle Gespräche in allen Lektionen bestehen jetzt nur noch aus Wörtern, die vorher auf Karten waren. Das Prüfprogramm meldet es als Fehler, nicht mehr nur als Hinweis. 20 Sätze neu aufgenommen.
- Diese Änderung haben die Lektoren noch nicht gelesen.

### Frühere Schritte
- EL-2 (30.12., abends): Regel 0 „nichts verlangen, was nicht vorher auf einer Karte war“ (Leo zu *θέλω να πληρώσω*). Karten „bestellen“ und „bezahlen“ im Café, Buchstabenpaare, Alltagswörter und Namens-Tipps in „Die Buchstaben“.
- EL-1 (30.12.): „Die Buchstaben“ und „Im Café“. Leo zum Schreibblatt: „Es ist wunderbar.“
- Aufnahmen: Branch `tts/kurs-el`.

## Entschieden (Leo, 30.12.)
- Das Alphabet kommt zuerst. Am Anfang wird deutlich, dass unsere Buchstaben von den griechischen kommen („viele Übereinstimmungen“).
- Reihenfolge: gleich geblieben (8) · daraus wurden unsere (Γ Δ Λ Π Σ) · täuschen (Β Ζ Η Ρ Υ Χ) · neu (Θ Φ Ξ Ψ Ω). Nach jeder Gruppe vier echte Wörter, die man damit schon lesen kann.
- Umschrift so, wie Deutsche lesen (*ja*, nicht *ya*), auf Karten mit neuen Wörtern: „Im Café“ und die zwei Lektionen danach. Nie bei „aus dem Kopf“, Lesen, Schreiben. „Frag mich“ nennt sie immer. (Vorschlag Claude, Leo: „Ja, loslegen“.)

- Erster Satz (Leo, 16:21: „Aus dem griechischen Alphabet. Besser.“): „Unser ABC kommt aus dem griechischen Alphabet.“
- **Lehre:** Spikius Sätze auch auf 360×720 prüfen (Leos Handy-Format): höchstens drei Zeilen, sonst berühren sie die Leiste oben. Sechs Sätze gekürzt. Offen: `l1` (gemeinsamer Satz) ist dort knapp zu lang, auch im Spanischen → Motor-Wunsch 3.

## Wie es gebaut ist (Motor unverändert)
- `kurs-el-daten.js` legt sich um `SpikiuLernpfadEL.station`: liefert „Die Buchstaben“, eigene Namen für die Karten mit Umschrift und den leicht gekürzten Café-Lesetext. `lernpfad-daten-el.js` und die alte App bleiben unberührt.
- Aufnahmeliste für „Die Buchstaben“: `KursDaten.aufnahmeSchrift` und die Sätze `buchstaben-…` unter `spikiu` (`kurs-aufnahmen.js` nennt nur „Im Café“).

## A1-Inhalt (`lernpfad-daten-el.js`), gelesen am 30.12.
Keine eindeutigen Fehler gefunden, nichts geändert. Für die weiteren Lektionen beachten:
1. **Wetter:** Die Grammatik erklärt über das Spanische (*hace calor*), das hilft Deutschsprachigen nicht. Der Schluss *να γυρίσεις στεγνός* gilt nur für Männer.
2. **Fachwörter** in den Grammatik-Texten (Akkusativ, Neutrum, Subjekt) nicht übernehmen.
3. **Wörter ohne Platz im Gespräch**, zu schwer für den Anfang: *πορτμπαγκάζ, ΑΜΚΑ, μελτέμι, καθυστέρηση, δρομολόγιο*. Lieber Wörter aus dem Gespräch.
4. *γλυκό* heißt im Café „süß“, in der Taverne „Dessert“. Kurz erklären.

## Wünsche an den Motor
1. **⚠️ Elf Lektionen:** „Alle Lektionen“ zeigt nur zehn. „Über das Wetter“ ist fertig, aber nur erreichbar, wenn man „Beim Arzt“ beendet hat. Vorschlag: „Die Buchstaben“ als Lektion 0 zählen, oder ein dritter Reiter.
2. **Umschrift** als eigenes Feld der Karte (heute über den deutschen Text gelöst).
3. **Lange Wörter auf Karten mit Bild** etwas kleiner setzen (*Θεσσαλονίκη* ist heute von Hand getrennt).
4. **Spanisch auf 360×720:** `l1` „Hör zu und lies mit …“ braucht vier Zeilen; Leseseite mit drei Antworten prüfen.

### Nachtrag 31.12.2026 (EL-5)
„Frag mich“ findet griechische Wörter auf Deutsch und nach Gehör. Die Umschrift dafür rechnet `KursWoerterbuch.griechisch()` nach den Regeln der Karten aus (nicht das Feld `lt` im Lexikon, das schreibt anders).
