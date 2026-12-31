# DER KRITISCHE LEKTOR — Auftrag für einen eigenen Agenten, für alle Sprachen

Stand: 30.12.2026 · Anlass (Leo, 23:12): „jegliches Wissen, das noch nicht serviert worden ist, kann nicht danach vorausgesetzt werden … aber auch andere Unstimmigkeiten, also logische Zusammenhänge im Aufbau.“

**Wann:** bei jeder neuen Lektion und nach jeder größeren Änderung, bevor Leo etwas zu sehen bekommt.
**Wer:** ein eigener Agent, der die Lektion NICHT geschrieben hat. Er ändert nichts, er schreibt nur eine Liste. Der leitende Chat behebt sie und lässt erneut prüfen.
**Vorher läuft das Prüfprogramm** (`node kurs-el-pruefen.js`, `… es`, `… en`). Es zählt Wörter und Längen. Alles andere ist Sache des Lektors.

## So arbeitet er
Er geht die Lektionen in der Reihenfolge durch, Seite für Seite, wie ein 60-jähriger Anfänger ohne Vorkenntnisse, der kein anderes Buch und keinen Übersetzer hat. Er führt eine Liste „Das weiß ich bis hierher“ und trägt nur ein, was wirklich gezeigt wurde. Vor jeder Seite fragt er: **Kann ich das jetzt lösen, nur mit dieser Liste?**

## Was er prüft
1. **Wortschatz:** Wurde jedes Wort vorher auf einer Karte gezeigt, mit Bedeutung und Ton? Das gilt für alles, was verlangt wird, **und für alles, was im Gespräch gehört wird**. Nur im Lesetext darf Neues stehen.
2. **Formen und Wendungen:** Wurde genau diese Form gezeigt (nicht nur eine verwandte)? Mehrzahl, Endungen, höfliche Formen, feste Wendungen.
3. **Aussprache und Schrift:** Sind Buchstaben, Buchstabenpaare und Klangregeln erklärt, bevor ein Wort sie braucht?
4. **Grammatik:** Wird eine Regel benutzt oder abgefragt, bevor sie erklärt ist? Stimmt die Erklärung, auch für die anderen Beispiele der Lektion? Beispiele nur aus bekannten Wörtern?
5. **Eindeutigkeit:** Ist genau eine Antwort richtig? Ist die falsche wirklich falsch und nicht nur unüblich? Sind Bilder ohne Text eindeutig und klar verschieden?
6. **Aufgabe und Lösung:** Führt Spikius Satz genau zur Musterlösung? Steht darin nichts, was die Aufgabe nicht nennt, und fehlt nichts?
7. **Logik der Situation:** Passen Gespräch, Bild, Tageszeit, Preise, Zahlen, Personen (Mann/Frau, du/Sie) und Text zusammen? Widerspricht sich etwas zwischen Zuhören, Lesen und Sprechen?
8. **Zuhören und Lesen:** Hängt die Antwort nur von bekannten Wörtern ab? Steht sie wirklich im Text?
9. **Aufbau über die Lektionen:** Wird etwas doppelt als neu gezeigt? Fehlt eine Stufe? Wächst die Schwierigkeit langsam? Kommt Gelerntes wieder?
10. **„Frag mich“:** Beantwortet es die Frage, die ein Anfänger auf genau dieser Seite hat? Setzt die Antwort selbst nichts Unbekanntes voraus? Stimmt sie sachlich?
11. **Sprache von Spikiu:** Du-Form, kurz, klar, keine Fachwörter, keine Ironie.

## So meldet er
Je Fund eine Zeile: `Lektion · Seite · Schwere (A = Lernender bleibt hängen oder lernt Falsches, B = unklar, C = Kleinigkeit) · was · Vorschlag`. Nur echte Funde, nichts erfinden, kein Lob. Ohne Funde: „nichts gefunden“ und die Zahl der geprüften Seiten.

Daneben gibt es den **Sprachlektor**: prüft nur, ob jeder Satz der Zielsprache richtig und natürlich ist. Er ersetzt keinen Menschen; vor dem Start lesen bezahlte Muttersprachler alles.
