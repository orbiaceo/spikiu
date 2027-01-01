#!/usr/bin/env python3
"""„Mein Spanischbuch“ als fertig gesetztes PDF: /pdf/mein-spanischbuch-01.pdf … -10.pdf (Lektion 1 bis n).
   python3 scripts/buch-pdf/bauen.py [--sprache=el] [n …]      braucht playwright, pillow
   Der Inhalt ist für alle gleich, darum reichen zehn vorbereitete Dateien: kein Server, keine Kosten, kein Handy-Druck.
   Nach jeder Änderung an Lektionen, Zeichnungen oder Vorlage neu laufen lassen. Schreibt /pdf/seiten.json (Seitenzahlen)."""
import sys,os,json,threading,functools,http.server,glob,subprocess
from PIL import Image
from playwright.sync_api import sync_playwright
W=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));H=os.path.dirname(os.path.abspath(__file__))
SP=next((x[10:] for x in sys.argv[1:] if x.startswith('--sprache=')),'es');ARG=[x for x in sys.argv[1:] if x[0]!='-'];NAME,MAX={'es':('mein-spanischbuch',10),'el':('mein-griechischbuch',11)}[SP]
B=os.path.join(H,'bild');os.makedirs(B,exist_ok=True)   # JPEG statt PNG: sonst 60 MB (Ordner steht in .gitignore)
if SP=='es' and not os.path.exists(W+'/buch/farbe/weiss'): subprocess.run([sys.executable,W+'/buch/tools/kolorieren/malen.py'],check=True)
for f in glob.glob(W+'/buch/farbe/weiss/*.jpg') if SP=='es' else []:   # kolorierte Fassung (Leo, 26.12.2026)
    z=os.path.join(B,os.path.basename(f))
    if not os.path.exists(z) or os.path.getmtime(z)<os.path.getmtime(f): Image.open(f).save(z,quality=80)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=W));threading.Thread(target=S.serve_forever,daemon=True).start()
N=[int(x) for x in ARG] or range(1,MAX+1);os.makedirs(W+'/pdf',exist_ok=True);J=W+'/pdf/seiten'+('' if SP=='es' else '-'+SP)+'.json';Z=json.load(open(J)) if os.path.exists(J) else {}
with sync_playwright() as p:
    b=p.chromium.launch()
    for n in N:
        g=b.new_page();g.on('pageerror',lambda e:print('FEHLER',e));g.goto(f'http://127.0.0.1:{S.server_port}/scripts/buch-pdf/vorlage{"" if SP=="es" else "-sp"}.html?sp={SP}&n={n}');g.wait_for_function('window.fertig');z=g.evaluate('window.fertig');e=g.evaluate('window.eng');v=g.evaluate("[...document.querySelectorAll('.bild img')].filter(i=>Math.abs(i.clientWidth/i.clientHeight/(i.naturalWidth/i.naturalHeight)-1)>.005).map(i=>i.src)")
        if v: print('BILD VERZERRT',v)
        f=f'{W}/pdf/{NAME}-{n:02d}.pdf';g.pdf(path=f,prefer_css_page_size=True,print_background=True);Z[str(n)]=z;print(n,z,'Seiten',os.path.getsize(f)//1024,'KB','ZU ENG' if e else '',e or '');g.close()
json.dump(Z,open(J,'w'))
