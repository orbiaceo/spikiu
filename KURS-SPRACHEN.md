# KURS FÜR ENGLISCH UND GRIECHISCH — ANLEITUNG FÜR DIE EIGENEN CHATS

Stand: 30.12.2026 · Auftrag Leo, 30.12., 13:19: das neue Kursmodell (Spanisch, `/kurs.html`) auf Englisch und Griechisch übertragen, je Sprache ein eigener Chat.
Lernende: **Deutschsprachige, A1, ohne Vorkenntnisse** (wie beim spanischen Kurs). Oberfläche und Spikiu sprechen Deutsch.

## 1 · Wer darf was ändern
| Datei | Zuständig |
|---|---|
| `kurs-en-daten.js` · `kurs-en-stunden.js` · `kurs-en-bilder.js` · `audio/kurs-en/` · `KURS-EN.md` | nur der Englisch-Chat |
| `kurs-el-daten.js` · `kurs-el-stunden.js` · `kurs-el-bilder.js` · `audio/kurs-el/` · `KURS-EL.md` | nur der Griechisch-Chat |
| `lernpfad-daten-en.js` / `lernpfad-daten-el.js` | der jeweilige Sprach-Chat, nur echte Fehler; die alte App liest dieselbe Datei. Aufbau nie ändern, `a1`-Texte müssen zu 12 Wörtern und 6 Dialogzeilen passen |
| `kurs.js` · `kurs.css` · `kurs-hilfe.js` · `kurs-bilder*.js` · `kurs-frei*` · `capy-wegweiser.js` · `scripts/` · `kurs*.html` · alles Spanische | **nur der Hauptchat (Spanisch).** Fehlt etwas im Motor: unter „Wünsche an den Motor“ in `KURS-EN.md` / `KURS-EL.md` notieren und Leo sagen |

Alles nur auf `dev`. Vor jedem Push `git pull --rebase origin dev`. Nie `main`. Die alte App bleibt unberührt, bis Leo „umschalten“ sagt.
Ledger: pro Meilenstein **ein** Eintrag oben, Zählung `(EN-1)`, `(EN-2)` … bzw. `(EL-1)` …; Einzelheiten in `KURS-EN.md` / `KURS-EL.md`.

## 2 · Was schon da ist
- **Motor für alle Sprachen fertig:** `/kurs-en.html` und `/kurs-el.html` laden dieselbe Form. Sie laufen, sobald die drei Inhaltsdateien da sind.
- **A1-Inhalt vorhanden:** `lernpfad-daten-en.js` (`SpikiuLernpfadEN`) und `lernpfad-daten-el.js` (`SpikiuLernpfadEL`), dieselben zehn Themen, je 12 Wörter, 6 Dialogzeilen, Abrundung, Lesetext, Schreibaufgabe mit Muster, Grammatik. Erst prüfen und verbessern, dann benutzen.
- **Zeichnungen:** `kurs-bilder.js` + `kurs-bilder-stunden.js` (gemeinsam, nur lesen). Neue Bilder kommen in `kurs-xx-bilder.js`.

## 3 · Muster und Dateien
Vorbild lesen, in dieser Reihenfolge: `kurs-daten.js` (Lektion 1 „Im Café“) → `kurs-stunden.js` (Lektion 2–10) → `kurs.js` (Abschnitt „Die Arten von Seiten“) → `kurs-hilfe.js`.

`kurs-xx-daten.js` legt `window.KursDaten` an, mit denselben Feldern wie im Spanischen plus:
- `sprache:'en'` oder `'el'` (steuert Lernpfad, Tonordner `/audio/kurs-xx/`, Speicher `spikiu_kurs_xx`, Suche)
- `gruss:'Ich bringe dir Englisch bei.'` (Titelseite)

Bildnamen stehen in `D.wort[thema][wort]=[bild, ton]`; `ton` ist ein kurzer Dateiname aus a–z, auch im Griechischen. Orte und Figuren (`ort`, `er`, `gast`) sind die aus `kurs-bilder.js`.
`kurs-xx-bilder.js` ergänzt nur: `Object.assign(window.KursBilder.B1,{…})`, gleicher Zeichenstil, `<svg viewBox="-70 -100 140 122">`. Keine KI-Bilder, keine fremde Bilddatenbank.

## 4 · Aufbau jeder Lektion (15 bis 16 Seiten, Reihenfolge fest)
0–5 Wörter (dreimal vier neue Wörter, danach jeweils „aus dem Kopf“) · 6 Zuhören · 7–8 Schreiben mit der Hand · 9–11 Grammatik (drei Reiter, zwei Fragen) · 12–13 Lesen · 14 Gespräch. Lektion 1 hat zusätzlich „Hol dir ein Heft“.

## 5 · Leos Regeln (verbindlich)
0. **⭐ Die richtige Reihenfolge, für alle Sprachen (Leo, 30.12.2026, 22:08 und 22:14):** Nie etwas verlangen, was nicht vorher auf einer Karte eingeführt wurde. Schreiben, Sprechen, „aus dem Kopf“ und Grammatik-Fragen benutzen nur Wörter **und Formen** (*θέλω να πληρώσω*, nicht nur *πληρώνω*), die auf einer früheren Karten-Seite standen, auch aus früheren Lektionen. Dass etwas beim Hören oder in der Grammatik vorkam, reicht nicht. Der Lernende darf nie eine andere App, Google Übersetzer oder ein Buch brauchen: „Der Kunde ist König.“
   Prüfen: `node kurs-el-pruefen.js` (Griechisch), `… es`, `… en`. Muss „alles vorher auf Karten“ melden. **Verschärft (Leo, 31.12., 00:58, zu *ορίστε*): Auch was die anderen im Gespräch sagen, muss vorher auf Karten gewesen sein.** Nur der Lesetext darf einzelne neue Wörter haben, weil Antippen dort die Übersetzung zeigt.
1. **Alles muss sich essen lassen wie Butter:** eine Sache pro Seite, ein Satz von Spikiu, ein Knopf, kein Scrollen, große Schrift. Prüfen auf 390×780 und 360×640.
2. **Lektion**, nie „Stunde“ (in sichtbaren Texten).
3. **Jede Lernkarte hat ein Bild,** auch Wendungen und abstrakte Wörter.
4. **Spikiu spricht Deutsch ohne fremde Wörter;** die Zielsprache spricht eine eigene Stimme. Keine Fachwörter: „kleine Helfer“ statt „Präpositionen“.
5. **„Frag mich“ antwortet nur nach festen Regeln, ohne KI:** erst diese Karte, dann diese Lektion. Jedes Wort jeder Lektion braucht eine einfache Antwort (`glossar`).
6. Klar und ohne Ironie, Du-Form, kurze Sätze. Keine Drucktaste, keine Punkte, keine Serien.
7. Zur Laufzeit keine KI und keine Kosten: Alles liegt fertig bereit.

**„Frag mich“ versteht Deutsch (Leo, 31.12.2026).** Fehlt ein Alltagswort oder ist eine Antwort schief: in `kurs-woerterbuch-mehr.js` ergänzen (Format steht oben in der Datei), dann `node scripts/kurs-woerterbuch-pruefen.js`. Einträge ohne Aufnahme nennt `--fehlt`. Nie raten lassen: Ähnliches nur als Rückfrage.

**Aufnahmen gegenhören (Leo, 01.01.2027, *συγγνώμη* klang nach etwas ganz anderem):** Die Sprechstimme ist Zufall, einzelne kurze Wörter kommen manchmal völlig verdreht heraus. Darum jede neue Aufnahme per Spracherkennung und Lautschrift prüfen lassen, Auffälliges mehrmals aufnehmen und die beste Fassung nehmen: Branch `tts/hoerprobe` (`scripts/tts-proben/pruef.py`, eigener Ablauf in der Workflow-Datei). Deutsche Wörter, die F5 falsch spricht, in `SPRICH` (`scripts/kurs-aufnahmen.js`) lautgerecht eintragen.

**Zuhören (Leo, 01.01.2027, Lösung A):** Erst die Aufgabe, dann jeden Satz verstehen. Jede Lektion gibt bei `dialog` mit `wichtig:[…]` an, welche ein oder zwei Sätze die Antwort enthalten (Nummern ab 0, wie in `ton`). Dazu die Spikiu-Sätze `h2`–`h5`, aus `audio/kurs/spikiu/` kopieren. Den Rest macht der Motor. Jeder Satz wird Wort für Wort aus dem `glossar` erklärt: dort feste Wendungen als ganzes Stück eintragen, nicht nur die einzelnen Wörter.

## 6 · Was nicht übersetzt werden darf
Nicht aus dem Spanischen übertragen, sondern für die Sprache neu denken: die Grammatik-Reiter, die Fragen unter `fragen`, die falschen Antworten im Gespräch, die kulturellen Hinweise.

**Englisch:** Der Inhalt ist amerikanisch (*the check*, *to go*). Dabei bleiben und in einer Lektion nicht mischen. Für Deutschsprachige wichtig: *a / an*, *do you …?*, *I'd like*, falsche Freunde (*become*, *gift*), Aussprache *th*, *w / v*. Der Anfang darf schneller gehen, weil viele Wörter bekannt sind.

**Griechisch:** Die Schrift ist die erste Hürde.
- **Vor Lektion 1 Leo einen Vorschlag zeigen,** wie man ins Alphabet kommt (z. B. eine kleine Lektion 0: bekannte Buchstaben, neue Buchstaben, Buchstaben, die täuschen: *Ρ, Η, Ν, Χ*) und ob die Umschrift (`tr` in den Daten) unter den Wörtern steht. **Erst nach Leos Antwort bauen.** Umschrift auf Karten braucht eine Änderung am Motor → Wunschliste.
- Monotonisch mit Akzent. Das Fragezeichen ist `;`. Höflich *-ετε*, Vokativ und Akkusativ (*Έναν καφέ*) als feste Stücke lernen.
- Nunito und Caveat haben keine griechischen Buchstaben: Für die Handschrift ist Mynerve eingestellt; prüfen, ob die übrige Schrift am Handy gut aussieht.

## 7 · Stimmen
**Vorgelesen wird nur die Sprache, die man lernt, auf Antippen (Leo, 02.01.2027).** Deutsche Texte sind stumm und werden nicht aufgenommen; nur Spikiu spricht seine kurzen Sätze. Roman: einmal tippen = hören und Bedeutung; ins Heft nur mit Absicht (Knopf oder Doppeltippen), nie nebenbei.

`node scripts/kurs-aufnahmen.js --sprache=en > scripts/tts-proben/serie.json` schreibt die Liste. Auf einen Branch `tts/kurs-en` bzw. `tts/kurs-el` pushen, **abgezweigt von `origin/tts/pdf`** (dort liegt die passende Fassung von `supertonic.mjs`); die Aktion legt `audio/proben-supertonic/nv-<id>.mp3` ab. Von dort nach `audio/kurs-xx/<thema>/<ton>.mp3` und `audio/kurs-xx/spikiu/<id>.mp3` auf `dev` kopieren. Spikiu: `de`, `F5`, normale Höhe (Leo, 31.12.2026: „Die ist genau der Capy!“). `F5` darf ab und zu auch andere Rollen sprechen (Leo, 01.01.2027). `--fehlt` zeigt, was noch fehlt.
Die gemeinsamen Spikiu-Sätze, die sich nicht ändern, aus `audio/kurs/spikiu/` kopieren statt neu aufnehmen.

## 8 · Ablauf
0. **Vor jeder Vorschau für Leo:** Prüfprogramm grün, dann der kritische Lektor nach `KURS-LEKTOR.md` (eigener Agent, schreibt nichts selbst), Funde beheben, noch einmal prüfen.
1. Lektion 1 „Im Café“ vollständig bauen, Leo die Vorschau geben, **auf sein Urteil warten.**
2. Danach Lektion 2–10 am Stück. Hier lohnt sich ein Team: je ein Agent für zwei bis drei Lektionen, einer für die Zeichnungen, einer als strenger muttersprachlicher Lektor, einer als Tester am Handyformat. Nur der leitende Chat schreibt in die gemeinsamen Dateien und pusht.
3. Fertig heißt: `node scripts/kurs-hilfe-pruefen.js --sprache=en` meldet „alles beantwortet“ · `kurs-aufnahmen.js --sprache=en --fehlt` ist leer · alle Seiten durchgeklickt, keine JS-Fehler, nichts abgeschnitten · Lektor hat jeden Satz gelesen · Vorschau „success“.

„Frei üben“ und „Mein Regal“ gibt es seit 01.01.2027 in allen Kursen. Was die Sprache mitbringt, steht in `kurs-<sp>-frei.js`; mit jeder neuen Lektion dort `korb` und `schlag` ergänzen (nur Wörter von Karten). Roman und Großes Buch gibt es auch für Griechisch und Englisch, das PDF für Spanisch und Griechisch (Ledger EL-9).

## Nachsprechen (Leo, 02.01.2027)
Jede Lektion hat vor dem Gespräch eine Seite „Nachsprechen“ mit drei Sätzen. Neue Lektion oder neue Sprache: Sätze in `kurs-nachsprechen.js` eintragen, Stücke mit `|` trennen (Sinneinheiten, nie mitten in einer Wendung), Aufnahmen nach `audio/kurs-<sp>/nach/`. `node kurs-el-pruefen.js <sp>` meldet, was fehlt.
