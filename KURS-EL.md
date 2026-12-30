# KURS GRIECHISCH — STAND

Regeln: `KURS-SPRACHEN.md`. Vorschau: `/kurs-el.html` auf dev.

## Stand 30.12.2026 (EL-1)
- **„Die Buchstaben“ und „Im Café“ gebaut**, mit Bildern, Stimmen und „Frag mich“. **Wartet auf Leos Urteil.** Die weiteren neun Lektionen erst nach seinem Ja.
- Geprüft: jedes Wort beantwortet · keine Aufnahme fehlt · alle Seiten auf 390×780 und 360×640 durchgeklickt, keine JS-Fehler. Stimmen nur gemessen (Länge, Lautstärke), nicht von einem Menschen angehört. Kein muttersprachliches Lektorat.
- Stimmen: Kellner M3 · Kundin F1 · Wörter F2 · Lesetext F4 · Lerner M5 · Spikiu M2. Aufnahmen: Branch `tts/kurs-el`.

## Nachtrag 30.12.2026, abends (EL-2)
- Leo zum Schreibblatt: „Es ist wunderbar“, aber *θέλω να πληρώσω* wurde verlangt, ohne auf einer Karte gewesen zu sein. **Regel 0 in `KURS-SPRACHEN.md`.**
- „Im Café“ jetzt 19 Seiten: neu die Karten „So bestellst du“ (*έναν καφέ, έναν ελληνικό, με γάλα, χωρίς γάλα*) und „Und so bezahlst du“ (*θέλω, θέλω να πληρώσω, πόσο κάνει;, δυόμισι ευρώ*), je mit „aus dem Kopf“.
- „Die Buchstaben“ jetzt 21 Seiten: neu *ου αι ει μπ ντ γκ*, vier Alltagswörter (*γεια σας, ναι, όχι, ορίστε*) mit „aus dem Kopf“, und Tipps für h, sch, j, ü, ö vor dem eigenen Namen.
- Lesefrage: zwei statt drei Antworten, sonst war der Text auf 360×720 abgeschnitten.
- Prüfer: `kurs-el-pruefen.js` (eigene Datei, `scripts/` gehört dem Hauptchat).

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
1. **Elf Lektionen:** „Alle Lektionen“ zeigt nur zehn, die elfte („Über das Wetter“, noch in Arbeit) fehlt in der Liste. Vorschlag: „Die Buchstaben“ als Lektion 0 zählen.
2. **Umschrift** als eigenes Feld der Karte (heute über den deutschen Text gelöst).
3. `l1` „Hör zu und lies mit …“ braucht auf 360×720 vier Zeilen und berührt die Leiste oben. Kürzen oder Schrift bei schmalen Handys kleiner.
4. **Leseseite mit Frage auf 360×720:** Die Schrift ist dort größer als auf 390×780, darum passt ein Text mit drei Antworten nicht. Bei allen Sprachen prüfen.
