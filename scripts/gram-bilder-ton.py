#!/usr/bin/env python3
"""Aufnahmeliste für die Sprechblasen im Grammatikbuch.   python3 scripts/gram-bilder-ton.py > scripts/tts-proben/serie.json
   Eintrag [id, Sprache, Stimme, Text] · nv-b-NN-NN-i.mp3 → /audio/gram/b-NN-NN-i.mp3 (i = Reihenfolge der Blasen in cartoon.bild)"""
import json,glob,re,os
W=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# m, n = Männer · w, v = Frauen · o = ältere Frau · k = Kind (auch die Tiere)
V=dict(m='M3',n='M4',w='F2',v='F3',o='F5',k='F1')
WER='''1.1 km 1.2 km 1.3 mn 1.4 mn 1.5 wk 1.6 mo 1.7 ww 1.8 km 1.9 omw 2.1 wm 2.2 om 2.3 wk 2.4 mw 2.5 vwk 3.1 om 3.2 wv 3.3 ok 3.4 wv 3.5 omo 4.1 wk 4.2 nw 4.3 nkw 5.1 ok 5.2 kwk 5.3 wm 5.4 mw 5.5 mn
6.1 om 6.2 mn 6.3 ow 7.1 km 7.2 wk 7.3 wm 8.1 km 8.2 wm 8.3 owk 9.1 wk 9.2 ow 9.3 wm 10.1 wm 10.2 vw 11.1 wk 11.2 mw 11.3 ow 11.4 ow 11.5 ow 11.6 wm 12.1 vw 12.2 ow 13.1 ko 13.2 wv 13.3 om'''.split()
WER=dict(zip(WER[::2],WER[1::2]))
# So wird der Witz auch gesprochen verständlich
ANDERS={'1.1-1':'¡Hola! Tengo a, e, i, o, u.','1.1-2':'¡Un murciélago!','1.3-1':'Una tservetsa, por favor.','1.4-1':'Un bocadillo de yamón, por favor.','1.5-2':'¡No pero! ¡Perro!'}
A=[['fr-leer','de','F5','Dein Buch beginnt mit deiner ersten Lektion.'],['fr-heftleer','de','F5','Dein Heft ist noch leer. Tipp im Roman auf ein Wort.']]
for f in sorted(glob.glob(W+'/buch/content/kap-*.json')):
    for s in json.load(open(f))['sections']:
        B=s['cartoon']['bild']['bubbles'];n='%02d-%02d'%tuple(map(int,s['id'].split('.')));assert len(B)==len(WER[s['id']]),s['id']
        for i,x in enumerate(B,1): A.append([f'b-{n}-{i}','es',V[WER[s['id']][i-1]],ANDERS.get(f"{s['id']}-{i}",re.sub('<[^>]+>','',x['text'].replace('<br>',' ').replace('‑','-')))])
print(json.dumps(A,ensure_ascii=False))
