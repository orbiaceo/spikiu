#!/usr/bin/env python3
"""Cartoons fürs Grammatikbuch Griechisch/Englisch: /bilder/gram-<sp>/NN-NN.webp mit Sprechblasen der Sprache.
   python3 scripts/gram-bilder-sp.py el|en [NN-NN …]
   Quelle: grammatik/<sp>/kap-*.json. cartoon.bild = Zeichnung aus buch/farbe/weiss · cartoon.neu = Leos neue Zeichnung grammatik/<sp>/bilder/NN-NN.png
   (ausgemalt: NN-NN.jpg daneben, hat Vorrang). Neue Blasen brauchen „lage“: [{x,y,w,tail}], sonst wird das Bild gemeldet und übersprungen."""
import sys,os,io,json,glob,re,base64
from PIL import Image,ImageChops
from playwright.sync_api import sync_playwright
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sp=sys.argv[1];wahl=set(sys.argv[2:]);Z=f'{W}/bilder/gram-{sp}';os.makedirs(Z,exist_ok=True)
q=open(W+'/scripts/gram-bilder.py').read()
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
CSS='\n'.join(l for l in open(W+'/buch/assets/book.css').read().split('\n') if l.startswith('.bild .bb.t-') or l.startswith('.bild .bb:after'))
SCHRIFT=f"@font-face{{font-family:Nunito;font-weight:800;src:url(data:font/woff2;base64,{b64(W+'/scripts/buch-pdf/fonts/nunito-latin-800-normal.woff2')})}}@font-face{{font-family:Nunito;font-weight:800;src:url(data:font/woff2;base64,{b64(W+'/scripts/buch-pdf/fonts/commissioner-greek-700-normal.woff2')});unicode-range:U+0370-03FF}}"
# Seite und Blasen-Rechnung wortgleich aus gram-bilder.py, damit beide Bücher gleich aussehen
seite=re.search(r"g\.set_content\(f'''(.*?)''',wait_until",q,re.S).group(1);seite=seite.replace('@font-face{{font-family:Nunito;font-weight:800;src:url(data:font/woff2;base64,{NU})}}','{SCHRIFT}');assert '{SCHRIFT}' in seite
rechne=re.search(r"r=g\.evaluate\('''(.*?)'''\)",q,re.S).group(1)
fertig=[];offen=[]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':860,'height':1400})
    for f in sorted(glob.glob(f'{W}/grammatik/{sp}/kap-*.json')):
        for s in json.load(open(f))['sections']:
            n='-'.join(x.zfill(2) for x in s['id'].split('.'));c=s.get('cartoon') or {}
            if wahl and n not in wahl: continue
            if c.get('bild'):
                j=f"{W}/buch/farbe/weiss/{c['bild']['datei'][:5]}.jpg";BL=c['bild']['bubbles']
            elif c.get('neu'):
                j=next((x for x in (f'{W}/grammatik/{sp}/bilder/{n}.jpg',f'{W}/grammatik/{sp}/bilder/{n}.png') if os.path.exists(x)),None);la=c['neu'].get('lage')
                if not j or not la: offen.append(n);continue
                BL=[{**l,'text':t} for l,t in zip(la,c['neu']['blasen'])]
            else: continue
            w,h=Image.open(j).size;B=''.join(f'<div class="bb t-{x.get("tail","bl")}" style="left:{x["x"]}%;top:{x["y"]}%;width:{x["w"]}%"><span>{x["text"]}</span></div>' for x in BL)
            g.set_content(eval("f'''"+seite+"'''"),wait_until='load');g.evaluate('document.fonts.load("800 37px Nunito").then(()=>document.fonts.load("800 37px Nunito","αβγ")).then(()=>1)');r=g.evaluate(rechne)
            im=Image.open(io.BytesIO(g.screenshot(clip={'x':0,'y':0,'width':860,'height':1400}))).convert('RGB')
            d=im.convert('L').point(lambda v:255 if v<236 else 0).getbbox();im=im.crop((max(0,min(d[0]-8,16)),max(0,d[1]-10),min(860,max(d[2]+8,844)),min(1400,d[3]+10)))
            im.save(f'{Z}/{n}.webp',quality=80,method=6);fertig.append(n)
            if r<-70: print('Blase ragt oben hinaus',n,r)
    b.close()
print(len(fertig),'fertig:',*fertig);print(len(offen),'warten auf Leos Zeichnung:',*offen)
