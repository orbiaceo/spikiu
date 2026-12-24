# Capy-Wegweiser: erzeugt capy-register.js (Register de -> es) aus buch/content, wortfelder.js, regional-daten.js
import json,glob,re,subprocess
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def es(t):
    t=re.sub(r'<de>(.*?)</de>',r'\1',t); t=re.sub(r'<es>(.*?)</es>',r'[[\1]]',t,flags=re.S)
    t=re.sub(r'<br>',' ',t); t=re.sub(r'<[^>]+>','',t); return t.replace('[[','<span lang="es">').replace(']]','</span>').strip()
pl=lambda t:re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',t)).strip()
G=[];leer=[]
for f in sorted(glob.glob(R+'buch/content/kap-*.json')):
    for a in json.load(open(f)).values():
        if not isinstance(a,list): continue
        for s in a:
            if not(isinstance(s,dict) and 'topic' in s): continue
            bl=[b for p in s['gramatica'] for b in p]
            one=next((b['text'] for b in bl if b['type']=='oneline'),'')
            bsp=[[pl(x) for x in i[:2]] for b in bl if b['type']=='examples' for i in b['items']][:3]
            if not bsp:
                for b in bl:
                    if b['type']=='columns':
                        for c in b['cols']:
                            for u in c.get('uses',[]):
                                m=re.search(r'<es>(.*?)</es>.*?<de>(.*?)</de>',u.get('x',''),re.S)
                                if m: bsp.append([pl(m[1]),pl(m[2])])
            ub=[]
            for p in s['cuaderno']:
                for b in p:
                    if b['type']!='choice': continue
                    for i in b['items']:
                        g=re.findall(r'\[\[(.*?)\]\]',i)
                        if len(g)!=1 or len(ub)>=3: continue
                        o=g[0].split('|'); ok=[k for k,x in enumerate(o) if x.startswith('!')]
                        if len(ok)!=1 or len(o)<2: continue
                        satz=re.sub(r'\[\[.*?\]\]','_',i); ort=''
                        m=re.match(r'\(([^)]*)\)\s*',satz)
                        if m: ort=m[1]; satz=satz[m.end():]
                        ub.append([pl(satz),[pl(x.lstrip('!')) for x in o],ok[0],b.get('title','') if False else '',pl(ort)])
            if len(ub)<3: ub=[]
            if not ub or not bsp or not one: leer.append((s['id'],len(ub),len(bsp),bool(one)))
            G.append(dict(id=s['id'],n=s['topic'],titel=pl(s['headline_es']),tde=pl(s['headline_de']),kurz=es(one),bsp=bsp[:3],ub=ub,x=s.get('index',[])))
V=[]
for v in json.load(open(R+'buch/content/verbos.json'))['verbs']:
    V.append(dict(inf=v['inf'],de=v['de'],f={k:[pl(re.sub(r'</?b>','',x)) for x in a] for k,a in v['forms'].items()}))
W,Rg=json.loads(subprocess.run(['node','-e',f"""
global.window=global;global.document={{}};require('{R}wortfelder.js');require('{R}regional-daten.js');
const w=[];for(const t in spikiuWortfelder.roh)for(const z of spikiuWortfelder.roh[t]){{const c=z.split('|');w.push([c[1],c[2],t])}}
const r=spikiuRegional.es;console.log(JSON.stringify([w,r.woerter.map(x=>({{d:x.konzept.de,v:r.regionen.map(g=>[g.name.de,x.varianten[g.id]]),w:x.witz.de}}))]))"""],capture_output=True,text=True,check=True).stdout)
karten=open(R+'buch/Gramatica-Karten.html').read()
D=json.JSONDecoder().raw_decode(karten[karten.index('var DATA=')+9:])[0]
ueb={s['id']:len(s['ex']) for s in D['secs']}          # Zahl der Übungen im Kartenbuch
g=[dict(id=x['id'],n=x['n'],kurz=x['kurz'],x=x['x'],u=ueb[x['id']]) for x in G]
d=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('},{','},\n{')
open(R+'capy-register.js','w').write('/* SPIKIU · Register des Capy-Wegweisers (de -> es). ERZEUGT von werkzeuge/capy-register-daten.py aus buch/content, Gramatica-Karten,\n   wortfelder.js und regional-daten.js. Nicht von Hand ändern. */\nwindow.SPK_CAPY_REGISTER={\ng:%s,\nv:%s,\nw:%s,\nr:%s};\n'%(d(g),d(V),d(W),d(Rg)))
print(len(g),'Abschnitte ·',len(V),'Verben ·',len(W),'Wörter ·',len(Rg),'Regionalismen')
