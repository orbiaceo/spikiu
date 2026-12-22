"""Umschlag (Cover) für den Probedruck der Gramática A (Leo, 23.12.2026, 00:34:
„eine Druckfassung der Grammatik … als Verlag einfach Spikiu … nur als Probe, um zu sehen,
wie das aussieht als gedrucktes Buch … welches Format am besten zu wählen ist“).

Format: 17 × 24 cm, Softcover mit Klebebindung. Ausgabe: ein PDF mit Rückseite · Rücken · Vorderseite
in einem Stück, 3 mm Beschnitt rundum. Rückenbreite aus der Seitenzahl des Druck-PDFs
(90 g/m² Offset, Faktor ≈ 0,07 mm je Seite – für den echten Druck nennt die Druckerei den exakten Wert).

Aufruf:  python3 buch/tools/umschlag.py   →  buch/out/print/Gramatica-A-Umschlag.pdf (+ PNG-Vorschau)
"""
import os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from build import ROOT, bild_html, spikiu, Ctx, render_pdf

BREITE, HOEHE, BESCHNITT = 170.0, 240.0, 3.0      # mm
MM_JE_SEITE = 0.07                                 # 90 g/m² Offset, ca.


def seitenzahl():
    pdf = os.path.join(ROOT, 'out', 'print', 'Gramatica-A.pdf')
    try:
        from pypdf import PdfReader
        return len(PdfReader(pdf).pages)
    except Exception:
        import subprocess
        out = subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout
        return int([l for l in out.splitlines() if l.startswith('Pages:')][0].split()[1])


def abschnitt(sid):
    kap = int(sid.split('.')[0])
    with open(os.path.join(ROOT, 'content', f'kap-{kap:02d}.json'), encoding='utf-8') as f:
        for s in json.load(f)['sections']:
            if s['id'] == sid:
                return s


def html(seiten):
    ruecken = round(seiten * MM_JE_SEITE, 1)
    gesamt_b = 2 * BREITE + ruecken + 2 * BESCHNITT
    gesamt_h = HOEHE + 2 * BESCHNITT
    ctx = Ctx('print', 'G')
    vorne = bild_html(abschnitt('10.2'), ctx).replace('<figcaption', '<figcaption hidden')
    hinten = bild_html(abschnitt('9.1'), ctx).replace('<figcaption', '<figcaption hidden')
    capy = spikiu('capy')
    return f'''<!doctype html><html lang="de" class="ed-print book-g"><head><meta charset="utf-8">
<link rel="stylesheet" href="assets/book.css">
<style>
@page{{size:{gesamt_b}mm {gesamt_h}mm;margin:0}}
html,body{{margin:0;padding:0;background:#fff}}
.bogen{{position:relative;width:{gesamt_b}mm;height:{gesamt_h}mm;overflow:hidden;background:var(--minz);color:var(--ink);font-family:var(--f-body)}}
.feld{{position:absolute;top:{BESCHNITT}mm;height:{HOEHE}mm;box-sizing:border-box}}
.hinten{{left:{BESCHNITT}mm;width:{BREITE}mm;padding:16mm 15mm 14mm 17mm}}
.ruecken{{left:{BESCHNITT + BREITE}mm;width:{ruecken}mm;background:var(--ink);color:#fff}}
.vorne{{left:{BESCHNITT + BREITE + ruecken}mm;width:{BREITE}mm;padding:15mm 17mm 13mm 15mm}}
.ruecken .rt{{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(90deg);white-space:nowrap;
  font-size:{min(9, ruecken * .62):.1f}pt;font-weight:700;letter-spacing:.04em;display:flex;gap:5mm;align-items:center}}
.ruecken .rt em{{font-family:var(--f-es);font-style:normal;font-weight:700}}
.ruecken .rt span{{color:var(--mustard)}}
.kick{{font-weight:700;font-size:9pt;letter-spacing:.06em;text-transform:uppercase;color:var(--acc-d)}}
h1{{font-family:var(--f-es);font-weight:700;font-size:52pt;line-height:.95;margin:3mm 0 0}}
h1 em{{font-style:normal;color:#fff;background:var(--acc);border:var(--ow) solid var(--ink);box-shadow:var(--sh);
  border-radius:3mm;padding:0 3.5mm;display:inline-block;margin-left:1mm}}
.sub{{font-family:var(--f-es);font-style:italic;font-size:15pt;margin:4mm 0 0;color:var(--read)}}
.rahmen{{margin:7mm 0 0;background:#fff;border:var(--ow) solid var(--ink);box-shadow:var(--sh);border-radius:3mm;padding:2mm;overflow:hidden}}
.rahmen .bild,.rahmen .bild-box{{height:100%;margin:0}}
.vorne .rahmen{{height:128mm;width:calc(124mm * 2 / 3 + 4mm);margin:7mm auto 0}}
.fuss{{position:absolute;left:15mm;right:17mm;bottom:12mm;display:flex;align-items:flex-end;justify-content:space-between}}
.lvl{{display:inline-block;background:var(--mustard);border:var(--ow) solid var(--ink);box-shadow:var(--sh-s);border-radius:5mm;padding:1.2mm 4mm;font-weight:700;font-size:9.5pt}}
.verlag{{display:flex;align-items:center;gap:2mm;font-weight:800;font-size:13pt}}
.verlag svg{{width:15mm;height:15mm}}
.hinten h2{{font-family:var(--f-es);font-weight:700;font-size:21pt;line-height:1.1;margin:0 0 4mm}}
.hinten p{{font-size:10pt;line-height:1.45;margin:0 0 3mm;color:var(--read)}}
.hinten ul{{margin:4mm 0 0;padding:0;list-style:none;font-size:9.6pt;line-height:1.4}}
.hinten li{{margin:0 0 2.2mm;padding-left:6mm;position:relative}}
.hinten li:before{{content:"";position:absolute;left:0;top:1.3mm;width:2.6mm;height:2.6mm;border-radius:50%;background:var(--acc);border:.4mm solid var(--ink)}}
.hinten .es{{font-family:var(--f-es);font-weight:600;font-style:normal;font-size:1.05em}}
.hinten .rahmen{{height:92mm;width:calc(88mm * 2 / 3 + 4mm);margin-top:6mm}}
.hinten .code{{position:absolute;right:15mm;bottom:12mm;width:46mm;height:27mm;background:#fff;border:.3mm solid var(--line);
  display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:7pt;color:var(--muted);text-align:center}}
.hinten .probe{{position:absolute;left:17mm;bottom:12mm;font-size:7.5pt;color:var(--muted);line-height:1.4}}
</style></head><body><div class="bogen">
<div class="feld hinten">
  <h2>Grammatik, die man<br>sich merkt.</h2>
  <p>Jeder Abschnitt beginnt mit einem Comic: eine kleine Szene aus dem Alltag, in der die Grammatik von selbst passiert. Danach kommt die Regel – kurz, klar und ohne Fachchinesisch.</p>
  <ul>
    <li>52 Abschnitte in 13 Kapiteln, von <span class="es">a, e, i, o, u</span> bis <span class="es">porque</span> und <span class="es">cuando</span></li>
    <li>Jeder Satz zum Anhören: alle Aufnahmen gratis auf spikiu.com/buch</li>
    <li>Verbtabellen und Register zum Nachschlagen</li>
    <li>Das Übungsheft dazu: <b>Cuaderno A</b> – gleiche Nummern, gleiche Abschnitte</li>
  </ul>
  <div class="rahmen">{hinten}</div>
  <div class="probe">Probedruck · nicht für den Verkauf<br>Verlag: Spikiu · spikiu.com</div>
  <div class="code">ISBN und Strichcode<br>folgen</div>
</div>
<div class="feld ruecken"><div class="rt"><em>Gramática A</em><span>A1 – A2</span>Spikiu</div></div>
<div class="feld vorne">
  <div class="kick">Spanisch · Grammatik zum Lesen und Nachschlagen</div>
  <h1>Gramática<em>A</em></h1>
  <div class="sub">Spanische Grammatik, die man sich merkt</div>
  <div class="rahmen">{vorne}</div>
  <div class="fuss"><span class="lvl">A1 – A2 · Anfänger und Wiedereinsteiger</span><span class="verlag">{capy}Spikiu</span></div>
</div>
</div><script>document.fonts.ready.then(function(){{window.__report=null;window.__done=true}})</script></body></html>''', ruecken, gesamt_b, gesamt_h


def main():
    n = seitenzahl()
    h, ruecken, gb, gh = html(n)
    od = os.path.join(ROOT, 'out', 'print')
    hp = os.path.join(od, 'Gramatica-A-Umschlag.html')
    open(hp, 'w', encoding='utf-8').write(h)
    pdf = os.path.join(od, 'Gramatica-A-Umschlag.pdf')
    render_pdf(hp, pdf)
    print(f'Umschlag: {pdf} · {n} Seiten → Rücken {ruecken} mm · Bogen {gb} × {gh} mm')


if __name__ == '__main__':
    main()
