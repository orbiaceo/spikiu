#!/usr/bin/env python3
"""Cartoons des Grammatikbuchs fürs Handy: /bilder/gram/NN-NN.webp, koloriert, Sprechblasen größer als im Druck.
   python3 scripts/gram-bilder.py [NN-NN …]     Zeichnung: buch/farbe/weiss · Blasen: buch/content/kap-*.json (cartoon.bild)"""
import sys,os,io,json,glob,re,base64
from PIL import Image
from playwright.sync_api import sync_playwright
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));Z=W+'/bilder/gram';os.makedirs(Z,exist_ok=True)
CSS=open(W+'/buch/assets/book.css').read();CSS='\n'.join(l for l in CSS.split('\n') if l.startswith('.bild .bb.t-') or l.startswith('.bild .bb:after'))
NU=base64.b64encode(open(W+'/scripts/buch-pdf/fonts/nunito-latin-800-normal.woff2','rb').read()).decode()
wahl=set(sys.argv[1:]);aus=[]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':860,'height':1400})
    for f in sorted(glob.glob(W+'/buch/content/kap-*.json')):
        for s in json.load(open(f))['sections']:
            c=(s.get('cartoon') or {}).get('bild')
            if not c: continue
            n=re.match(r'\d\d-\d\d',c['datei']).group()
            if wahl and n not in wahl: continue
            j=f'{W}/buch/farbe/weiss/{n}.jpg';w,h=Image.open(j).size
            B=''.join(f'<div class="bb t-{x.get("tail","bl")}" style="left:{x["x"]}%;top:{x["y"]}%;width:{x["w"]}%"><span>{x["text"]}</span></div>' for x in c['bubbles'])
            g.set_content(f'''<style>@font-face{{font-family:Nunito;font-weight:800;src:url(data:font/woff2;base64,{NU})}}:root{{--ink:#15163a}}body{{margin:0;background:#fff}}{CSS}
             .bild{{position:relative;width:820px;margin:0 20px;padding-top:70px;aspect-ratio:{w}/{h};container-type:inline-size;box-sizing:content-box}}.bild img{{width:820px;display:block}}.in{{position:absolute;left:0;top:70px;width:820px;height:{820*h/w}px}}
             .bild .bb{{position:absolute;box-sizing:border-box;background:#fff;border:3.5px solid var(--ink);border-radius:28px;padding:11px 8px 13px;text-align:center;font:800 37px/1.14 Nunito,sans-serif;color:var(--ink);z-index:2}}.bb span{{white-space:nowrap;display:inline-block}}</style>
             <div class="bild"><img src="data:image/jpeg;base64,{base64.b64encode(open(j,'rb').read()).decode()}"><div class="in">{B}</div></div>''',wait_until='load')
            g.evaluate('document.fonts.load("800 37px Nunito").then(()=>1)')
            # Blase wächst mit der größeren Schrift nach beiden Seiten, bleibt im Bild; nach oben statt nach unten, damit sie keine Köpfe verdeckt
            r=g.evaluate('''()=>{const A=[...document.querySelectorAll('.bb')],W=820,M=[];A.forEach(e=>{const s=e.firstChild,br=s.offsetWidth+36,l=e.offsetLeft,w0=e.offsetWidth,h0=e.dataset.h=e.offsetHeight;if(br>w0||1){let x=l+w0/2-br/2;x=Math.max(-14,Math.min(x,W+14-br));e.style.left=x+'px';e.style.width=br+'px'}});
              const n=A.length;for(let t=0;t<40;t++){let neu=0;for(let i=0;i<n;i++)for(let k=i+1;k<n;k++){const a=A[i],b=A[k],ox=Math.min(a.offsetLeft+a.offsetWidth,b.offsetLeft+b.offsetWidth)-Math.max(a.offsetLeft,b.offsetLeft),oy=Math.min(a.offsetTop+a.offsetHeight,b.offsetTop+b.offsetHeight)-Math.max(a.offsetTop,b.offsetTop);if(ox>0&&oy>-10){const o=a.offsetTop<=b.offsetTop?a:b;o.style.top=o.offsetTop-6+'px';neu=1}}if(!neu)break}
              return Math.min(...A.map(e=>e.offsetTop))}''')
            im=Image.open(io.BytesIO(g.screenshot(clip={'x':0,'y':0,'width':860,'height':1400}))).convert('RGB')
            from PIL import ImageChops
            d=im.convert('L').point(lambda v:255 if v<236 else 0).getbbox();im=im.crop((max(0,min(d[0]-8,16)),max(0,d[1]-10),min(860,max(d[2]+8,844)),min(1400,d[3]+10)))
            im.save(f'{Z}/{n}.webp',quality=80,method=6);aus.append((n,im.size,r))
    b.close()
print(len(aus),'Bilder',sum(os.path.getsize(x) for x in glob.glob(Z+'/*.webp'))//1024,'KB',[a for a in aus if a[2]<-70])
