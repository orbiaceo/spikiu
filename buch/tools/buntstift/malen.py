"""Malt die Cartoons der Gramática mit Buntstift aus (Leo, 26.12.2026: „E, Creme und Buntstift … je nach Thematik die passenden Farben“).
   python3 buch/tools/buntstift/malen.py [NN-NN …]     braucht gcc, opencv-python, numpy
   Die Originale in buch/bilder/ bleiben unberührt; Farbtupfer stehen in tupfer.txt, jede Farbe läuft bis zur nächsten Linie.
   Ergebnis (nicht im Repo, jederzeit neu erzeugbar): buch/farbe/weiss/ (weißes Papier) und buch/farbe/creme/ (#fffaf0)."""
import cv2,numpy as np,ctypes,sys,os,re,glob,subprocess,tempfile
from farben import F
H0=os.path.dirname(os.path.abspath(__file__));BU=os.path.dirname(os.path.dirname(H0));B=BU+'/bilder/';ZIEL=BU+'/farbe/'
SO=os.path.join(tempfile.gettempdir(),'spikiu-geo.so');subprocess.run(['gcc','-O3','-shared','-fPIC',H0+'/geo.c','-o',SO,'-lm'],check=True);L=ctypes.CDLL(SO)
rng=np.random.default_rng(4);S=1700
def _st():
    n=rng.normal(0,1,(S*2,S*2)).astype(np.float32);k=np.zeros((41,41),np.float32);cv2.line(k,(4,36),(36,4),1,2);n=cv2.filter2D(n,-1,k/k.sum())[:S,:S];n=(n-n.mean())/n.std();f=rng.normal(0,1,(S,S)).astype(np.float32);f=cv2.GaussianBlur(f,(0,0),1.1);return np.clip(.66+.15*n+.10*f/f.std(),.18,1)
ST=_st()
RAND=cv2.GaussianBlur(rng.random((S,S)).astype(np.float32),(0,0),6);RAND=np.clip((RAND-RAND.mean())/RAND.std()*.35+.5,0,1)
def lade():
    d={};k=None
    for f in [H0+'/tupfer.txt']:
        for z in open(f):
            z=z.split('#')[0].strip()
            if not z: continue
            if re.fullmatch(r'\d\d-\d\d',z): k=z;d.setdefault(k,[]);continue
            c,r=z.split(None,1)
            if c=='X':
                for t in r.split('|'):
                    x,y=map(float,t.split(','));v=len(d[k]);d[k]=[q for q in d[k] if not any(abs(a-x)<1.05 and abs(b-y)<1.05 for a,b in q[1])]
                    if len(d[k])==v: print('kein Punkt',k,x,y)
                continue
            for t in r.split('|'): d[k].append((c,[tuple(map(float,p.split(','))) for p in t.split()]))
    return d
def mal(n,saat,netz=False):
    g=cv2.imread(B+n+'.png',0);h,w=g.shape;q=cv2.resize(g,(w//2,h//2),interpolation=cv2.INTER_AREA);H,W=q.shape
    ink=1-q.astype(np.float32)/255;d=cv2.distanceTransform((ink<.55).astype(np.uint8),cv2.DIST_L2,5)
    c=(1+500*np.clip(ink-.3,0,1)**1.5+14*np.exp(-d/3.0)).astype(np.float32)
    c2=np.where(d>9,c*.25,c).astype(np.float32);l=np.zeros((H,W),np.int32);C=[None]
    for i,(f,p) in enumerate(saat,1):
        C.append(f);p=[(int(x*W/100),int(y*H/100)) for x,y in p];p=[(min(max(a,2),W-3),min(max(b,2),H-3)) for a,b in p]
        if len(p)==1: cv2.circle(l,p[0],2,i,-1)
        else: cv2.polylines(l,[np.array(p)],False,i,3)
    c=np.ascontiguousarray(c);l=np.ascontiguousarray(l);L.geo(c.ctypes.data_as(ctypes.POINTER(ctypes.c_float)),l.ctypes.data_as(ctypes.POINTER(ctypes.c_int)),W,H,c2.ctypes.data_as(ctypes.POINTER(ctypes.c_float)),(ctypes.c_int*len(C))(*[int((x or '').split('*')[0] in ('W','gras','boden','wasser','zart','himmel')) for x in C]))
    P=np.ones((h,w,3),np.float32);rest=np.zeros((h,w),np.float32)
    for f in dict.fromkeys(C[1:]):
        if f=='W': continue
        nm,_,st=f.partition('*');st=float(st or 1)
        m=np.isin(l,[i for i,x in enumerate(C) if x==f]).astype(np.uint8)*255
        m=cv2.GaussianBlur(cv2.resize(m,(w,h),interpolation=cv2.INTER_LINEAR),(0,0),3);m=cv2.GaussianBlur(((m>127)*255).astype(np.uint8),(0,0),1.2).astype(np.float32)/255
        o=sum(map(ord,nm))*7%80
        s=(m*ST[o:o+h,o:o+w]*st)[...,None];P-=s*(1-np.array(F[nm],np.float32)/255)
    yy,xx=np.mgrid[0:h,0:w];b=np.minimum(np.minimum(xx,w-1-xx),np.minimum(yy,h-1-yy)).astype(np.float32);r=np.clip((b-4-9*RAND[:h,:w])/3,0,1)[...,None];P=1-(1-P)*r
    t=g.astype(np.float32)/255;t=np.where(t>.94,1,t);P=np.clip(P,0,1)*t[...,None]
    return (P*255+.5).astype(np.uint8)
if __name__=='__main__':
    D=lade()
    for o in('weiss','creme'): os.makedirs(ZIEL+o,exist_ok=True)
    for n in sys.argv[1:] or D:
        b=mal(n,D[n])[...,::-1];q=[cv2.IMWRITE_JPEG_QUALITY,88]
        cv2.imwrite(f'{ZIEL}weiss/{n}.jpg',b,q);cv2.imwrite(f'{ZIEL}creme/{n}.jpg',(b.astype(np.float32)*np.array([240,250,255])/255+.5).astype(np.uint8),q)
