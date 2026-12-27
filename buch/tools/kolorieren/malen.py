"""Koloriert die Cartoons der Gramática professionell: glatte Farben bis an die Linie, weicher Schatten (Leo, 26.12.2026, 21:26).
   python3 buch/tools/kolorieren/malen.py [NN-NN …]     braucht gcc, opencv-python, numpy
   Originale in buch/bilder/ bleiben unberührt. Ergebnis (nicht im Repo): buch/farbe/{weiss,creme,gruen}/
   tupfer*.txt, Angaben in Prozent des Bildes:  FARBE x,y | x,y  Tupfer, läuft bis zur Linie · W weißes Ding · P Papier
   !FARBE x,y  ganze umrandete Fläche · +FARBE x,y x,y …  von Hand umrissen · ~FARBE x,y x,y …  ebenso, Rand legt sich an die Linie · L x,y x,y  unsichtbare Linie · X x,y  Tupfer weg · D FARBE  Farbe weg"""
import cv2,numpy as np,ctypes,sys,os,re,glob,subprocess,tempfile
from farben import F
H0=os.path.dirname(os.path.abspath(__file__));BU=os.path.dirname(os.path.dirname(H0));B=BU+'/bilder/';ZIEL=BU+'/farbe/'
SO=os.path.join(tempfile.gettempdir(),'spikiu-geo.so');subprocess.run(['gcc','-O3','-shared','-fPIC',H0+'/geo.c','-o',SO,'-lm'],check=True);L=ctypes.CDLL(SO)
def lade():
    d={};k=None
    for f in sorted(glob.glob(H0+'/tupfer*.txt')):
        for z in open(f):
            z=z.split('#')[0].strip()
            if not z: continue
            if re.fullmatch(r'\d\d-\d\d',z): k=z;d.setdefault(k,[]);continue
            c,r=z.split(None,1)
            if c=='D': d[k]=[q for q in d[k] if q[0].split('*')[0] not in r.split()];continue   # D = Farbe ganz streichen
            if c=='X':
                for t in r.split('|'):
                    x,y=map(float,t.split(','));v=len(d[k]);d[k]=[q for q in d[k] if not any(abs(a-x)<1.05 and abs(b-y)<1.05 for a,b in q[1])]
                    if len(d[k])==v: print('kein Punkt',k,x,y) if 'tupfer.' not in f else 0
                continue
            for t in r.split('|'): d[k].append((c,[tuple(map(float,p.split(','))) for p in t.split()]))
    return d

SCHNELL=('W','gras','boden','wasser','zart','himmel');PAPIER=('W','boden')
def geo(cost,c2,l,schnell):
    H,W=l.shape;cost=np.ascontiguousarray(cost.astype(np.float32));c2=np.ascontiguousarray(c2.astype(np.float32));l=np.ascontiguousarray(l.astype(np.int32));f=ctypes.POINTER(ctypes.c_float);i=ctypes.POINTER(ctypes.c_int)
    L.geo(cost.ctypes.data_as(f),l.ctypes.data_as(i),W,H,c2.ctypes.data_as(f),(ctypes.c_int*len(schnell))(*[int(x) for x in schnell]));return l
def kosten(g):
    ink=1-g.astype(np.float32)/255;d=cv2.distanceTransform((ink<.55).astype(np.uint8),cv2.DIST_L2,5)
    c=1+500*np.clip(ink-.3,0,1)**1.5+14*np.exp(-d/3.0);return ink,c,np.where(d>9,c*.25,c)
def reste(F,ink,namen,gewollt,halt):
    """Kleine Farbreste ohne eigene Tuschelinie bekommen die Farbe der Fläche, in der sie liegen (Augen, Zähne, Manschetten bleiben)."""
    h,w=F.shape;zu=cv2.dilate((ink>.3).astype(np.uint8),np.ones((5,5),np.uint8))>0;F=F.copy();mass=h*w/1572864;haut=[i for i,x in enumerate(namen) if x in('haut','fell','brand')]
    for _ in range(3):
        lab=np.zeros((h,w),np.int32);fa=[0];gr=[0];bx=[None];wo=[False]
        for v in np.unique(F):
            n,cc,st,_c=cv2.connectedComponentsWithStats(((F==v)&~zu).astype(np.uint8),connectivity=4);lab=np.where(cc>0,cc+len(fa)-1,lab);fa+=[int(v)]*(n-1);gr+=[int(x) for x in st[1:,4]];bx+=[tuple(x[:4]) for x in st[1:]]
        paar={}
        for p,q in((lab[:,1:],lab[:,:-1]),(lab[1:],lab[:-1])):
            m=(p!=q)&(p>0)&(q>0);u,z=np.unique(np.stack([p[m],q[m]],1),axis=0,return_counts=True)
            for (x,y),k in zip(u,z): x,y=int(x),int(y);paar[(x,y)]=paar.get((x,y),0)+k;paar[(y,x)]=paar.get((y,x),0)+k
        beste={}
        for (x,y),k in paar.items():
            if gr[x]<gr[y] and k>beste.get(x,(0,0))[0]: beste[x]=(k,y)
        neu=0
        for x,(k,y) in beste.items():
            A=gr[x]
            if k<6 or A>4500*mass or A>.4*gr[y] or k<.55*A**.5: continue
            X,Y,b,hh=bx[x];s=np.s_[max(0,Y-3):Y+hh+3,max(0,X-3):X+b+3];m=lab[s]==x
            if fa[x]==1 and (fa[y] in haut or gewollt[s][m].any()): continue
            if namen[fa[x]]=='auge' or namen[fa[y]]=='auge': continue
            if halt:
                yy,xx=np.where(m);yy=yy+s[0].start;xx=xx+s[1].start
                if any(((xx-a*w/100)**2+(yy-c*h/100)**2).min()<(.022*w)**2 for a,c in halt): continue
            r=(cv2.dilate(m.astype(np.uint8),np.ones((7,7),np.uint8))>0)&(F[s]==fa[x])&(m|zu[s]);F[s][r]=fa[y];neu+=1
        if not neu: break
    return F
def flaechen(g,saat):
    """Bild -> Farbnummer je Pixel (volle Auflösung). namen[0]='P' Papier, [1]='W' weißes Ding."""
    h,w=g.shape;g=g.copy()                      # 'L' = unsichtbare Linie, schließt offene Umrisse
    saat=[({'rot':'tuch','tuerkis':'ttuch'}.get(f.split('*')[0],f) if '*' in f else f,p) for f,p in saat]
    for f,p in saat:
        if f=='L': cv2.polylines(g,[np.array([(int(x*w/100),int(y*h/100)) for x,y in p])],False,0,5)
    halt=[q for f,p in saat if f=='K' for q in p];saat=[t for t in saat if t[0]!='K']   # 'K x,y' = Farbrest hier behalten
    hand=[(f,p) for f,p in saat if f[0] in '+~'];voll=[(f[1:],p[0]) for f,p in saat if f[0]=='!'];saat=[t for t in saat if t[0]!='L' and t[0][0] not in '!+~']+[('W',[(50,1)])];q=cv2.resize(g,(w//2,h//2),interpolation=cv2.INTER_AREA);H,W=q.shape
    namen=['P','W','auge']+[x for x in dict.fromkeys('boden' if f=='boden' else f.split('*')[0] for f,_ in saat+voll+[(f[1:],p) for f,p in hand]) if x not in('W','P','boden','auge')]
    nr=lambda f:0 if f in('P','boden') else namen.index(f.split('*')[0]);l=np.zeros((H,W),np.int32);sd=np.full((h,w),-1,np.int32)
    ex=[]                                       # ausdrücklich Papier
    for f,p in saat:
        k=nr(f)+1;a=[(min(max(int(x*W/100),2),W-3),min(max(int(y*H/100),2),H-3)) for x,y in p]
        for z,t in((l,1),(sd,2)):
            b=[(x*t,y*t) for x,y in a];v=k if t==1 else k-1
            if len(b)==1: cv2.circle(z,b[0],2*t,v,-1)
            else: cv2.polylines(z,[np.array(b)],False,v,3)
        if f in('P','boden'): ex.append((a[0][0]*2,a[0][1]*2))
    _,c,c2=kosten(q);l=geo(c,c2,l,[0]+[n in SCHNELL+('P',) for n in namen])
    F=cv2.resize((l-1).astype(np.uint8),(w,h),interpolation=cv2.INTER_NEAREST).astype(np.int32)
    ink,c,c2=kosten(g);d=cv2.distanceTransform((ink<.5).astype(np.uint8),cv2.DIST_L2,5);kern=(d>2.6).astype(np.uint8)
    n,cc,st,_=cv2.connectedComponentsWithStats(kern,connectivity=4);G=np.where(F==0,1,F);SG=np.where(sd==0,1,sd);weg=np.zeros((h,w),np.uint8)
    for i in range(1,n):
        x,y,b,hh,A=st[i]
        if A<12: continue
        s=np.s_[y:y+hh,x:x+b];m=cc[s]==i;v,z=np.unique(G[s][m],return_counts=True)
        if len(v)==1: continue
        gr=v[z.argmax()];an=z.max()/A;hatsaat=(SG[s][m]>=0).any()
        for u,az in zip(v,z):
            if u==gr and hatsaat is False: continue
            t=(m&(G[s]==u)).astype(np.uint8);k,tc,ts,_=cv2.connectedComponentsWithStats(t,connectivity=8)
            for j in range(1,k):
                r=tc==j;ar=ts[j,4];eigen=(SG[s][r]==u).any()
                if u==gr and ar==ts[1:,4].max(): continue
                if not eigen or (an>.9 and ar<.05*A and ar<9000): weg[s][r]=1
    if weg.any():
        frei=cv2.dilate(weg,np.ones((9,9),np.uint8))
        F=geo(c,c2,np.where(frei>0,0,G+1),[0]+[x in SCHNELL for x in namen])-1;F=np.where(F<1,1,F)
    else: F=G
    # '!FARBE x,y' füllt die ganze umrandete Fläche an dieser Stelle
    fest=np.zeros((h,w),np.uint8)
    for f,(x,y) in voll:
        X=int(x*w/100);Y=int(y*h/100);t=cc[max(0,Y-6):Y+7,max(0,X-6):X+7];t=t[t>0]
        if not len(t): print('  ! trifft Linie',f,x,y);continue
        i=np.bincount(t).argmax()
        if st[i,4]>.2*h*w: print('  ! offen',f,x,y);continue
        m=(cc==i).astype(np.uint8);v=1 if f=='P' else nr(f);nah=(cv2.dilate(m,np.ones((7,7),np.uint8))>0)&((m>0)|(kern==0));F[nah]=v;fest[m>0]=2 if f=='P' else 1
    def anlegen(m):                             # '~FARBE x,y …': grob umrissen, der Rand legt sich an die nächste Linie
        t=cv2.distanceTransform(cv2.copyMakeBorder(m,1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1];R=min(.011*w,t.max()*.55);innen=t>R
        aus=cv2.distanceTransform(1-m,cv2.DIST_L2,5)>.011*w;ys,xs=np.where(~aus);s=np.s_[max(0,ys.min()-4):ys.max()+5,max(0,xs.min()-4):xs.max()+5]
        l=np.where(innen,99,np.where(aus,F+1,0))[s];l=geo(c[s],c[s],l,[0]*100);m=np.zeros_like(m);m[s]=l==99;q=(~aus[s])&(l!=99);F[s][q]=l[q]-1;return m
    for f,p in hand:                            # '+FARBE x,y x,y …' = von Hand umrissene Fläche
        m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.array([(int(x*w/100),int(y*h/100)) for x,y in p])],1);m=anlegen(m) if f[0]=='~' else m;f=f[1:];F[m>0]=1 if f=='P' else nr(f);fest[m>0]=2 if f=='P' else 1
    F=reste(F,ink,namen,(sd==1)|(fest==1),halt)
    # Weiß: hängt es mit dem Bildrand oder einem Papier-Tupfer zusammen, ist es Papier, sonst ein weißes Ding (Hemd, Teller, Auge)
    wm=((F==1)&(d>1.6)&~((fest>0)&(cv2.morphologyEx(fest,cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))>0))).astype(np.uint8);n,cc=cv2.connectedComponents(wm,connectivity=4);rand=np.zeros(n,bool)
    for e in(cc[3],cc[:,3],cc[:,-4]): 
        v,z=np.unique(e,return_counts=True);rand[v[z>12]]=True
    gesetzt=np.zeros(n,bool);z=[i for i in np.unique(cc[((sd==1)&(fest!=2))|(fest==1)]) if i];gesetzt[z]=True
    HAAR=[i for i,x in enumerate(namen) if x in('schwarz','braun','dholz','blond','rothaar','hellgrau','grau')]
    _,_,st2,_=cv2.connectedComponentsWithStats(wm,connectivity=4)
    for i in range(1,n):                        # weiße Löcher zwischen Locken sind Papier
        x,y,b,hh,A=st2[i]
        if rand[i] or gesetzt[i] or A<30 or A>.02*h*w: continue
        s=np.s_[max(0,y-9):y+hh+9,max(0,x-9):x+b+9];ri=(cv2.dilate((cc[s]==i).astype(np.uint8),np.ones((15,15),np.uint8))>0)&(cc[s]!=i);u=F[s][ri]
        if np.isin(u,HAAR).mean()>.3 and np.isin(u,HAAR).sum()>(u==(namen.index('haut') if 'haut' in namen else -1)).sum(): rand[i]=True
    for i in np.unique(cc[fest==2]): rand[i]=True
    for x,y in ex: rand[cc[max(0,y-3):y+4,max(0,x-3):x+4].max()]=True
    rand[0]=False;p=rand[cc];l=np.where(p,1,np.where(cc>0,2,0)).astype(np.int32);l=np.where((F!=1),3,l)
    l=geo(np.ones((h,w))+50*ink,np.ones((h,w))+50*ink,l,[0]*4);F=np.where((F==1)&(l==1),0,F)
    n,cc,st,_=cv2.connectedComponentsWithStats((F==1).astype(np.uint8),connectivity=4);ha=[i for i,x in enumerate(namen) if x in('haut','fell','brand')]
    for i in range(1,n):                        # kleine weiße Flächen mitten im Gesicht (Augen, Zähne) werfen keinen Schatten
        x,y,b,hh,A=st[i]
        if A>.012*h*w: continue
        s=np.s_[max(0,y-9):y+hh+9,max(0,x-9):x+b+9];m=cc[s]==i;ri=(cv2.dilate(m.astype(np.uint8),np.ones((13,13),np.uint8))>0)&~m
        if np.isin(F[s][ri],ha).mean()>.7: F[s][m]=2
    return F,namen
def mal(n,saat):
    """-> Farbbild (RGB 0..1, Papier weiß) und Papiermaske"""
    g=cv2.imread(B+n+'.png',0);h,w=g.shape;N,namen=flaechen(g,saat);ink=1-g.astype(np.float32)/255
    e=max(5,w//110);P=np.ones((h,w,3),np.float32);k5=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))
    S=np.zeros((h,w),np.float32);Hl=np.zeros((h,w),np.float32);Pm=None
    for i,x in enumerate(namen):
        m=(N==i).astype(np.uint8)*255;a=cv2.GaussianBlur(m,(0,0),.8)
        if i==0: Pm=a.astype(np.float32)/255;continue
        f=np.array((255,255,255) if x in('W','auge') else F[x],np.float32)/255;a_=a[...,None].astype(np.float32)/255;P+=a_*(f-1)
        if x=='auge': continue
        if x in('haut','fell','brand') and (N==2).any(): m=np.where(N==2,255,m).astype(np.uint8)   # Auge gehört beim Schatten zum Gesicht
        b=cv2.GaussianBlur(m,(0,0),e*.75);M=np.float32([[1,0,-e],[0,1,-e*1.1]]);s1=255-cv2.warpAffine(b,M,(w,h),borderMode=cv2.BORDER_REPLICATE);M=np.float32([[1,0,e],[0,1,e*1.1]]);s2=255-cv2.warpAffine(b,M,(w,h),borderMode=cv2.BORDER_REPLICATE)
        z=a.astype(np.float32)/255;S+=z*s1/255*(.5 if x=='W' else 1);Hl+=z*s2/255*(0 if x=='W' else 1)
    sch=np.array((.66,.62,.74),np.float32);S=np.clip(S*1.15,0,1)[...,None]*.62;P=P*(1-S*(1-sch));P=P+(1-P)*(np.clip(Hl,0,1)[...,None]*.20)
    # Linien: Umrisse tiefdunkel, feine Schraffur im dunklen Ton der Farbe
    t=np.clip((ink-.06)/.88,0,1);dick=cv2.dilate(cv2.morphologyEx((ink>.5).astype(np.uint8),cv2.MORPH_OPEN,k5),k5);dick=cv2.GaussianBlur(dick.astype(np.float32),(0,0),1.2)[...,None]
    tief=np.array((22,20,38),np.float32)/255;ton=tief*.45+P*P*.42;ton=np.where(N[...,None]<3,tief+.12,ton);li=tief*dick+ton*(1-dick);t=t[...,None]
    return np.clip(P*(1-t)+li*t,0,1),Pm
def auf(b,Pm,papier): 
    q=np.array(papier,np.float32)/255;return ((b*(1-Pm[...,None]*(1-q)))*255+.5).astype(np.uint8)
PAPIER_FARBEN=dict(weiss=(255,255,255),creme=(255,250,240),gruen=(238,247,241))
if __name__=='__main__':
    D=lade()
    for o in PAPIER_FARBEN: os.makedirs(ZIEL+o,exist_ok=True)
    for n in sys.argv[1:] or D:
        b,p=mal(n,D[n])
        for o,f in PAPIER_FARBEN.items(): cv2.imwrite(f'{ZIEL}{o}/{n}.jpg',auf(b,p,f)[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,90])
