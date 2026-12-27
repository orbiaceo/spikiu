"""Findet Farbkanten ohne Tuschelinie dazwischen: python3 pruefen.py [NN-NN …] -> Liste und /tmp/pruef/NN-NN.png
Dort, wo zwei Farben mitten in einer Fläche zusammenstoßen, ist fast immer etwas falsch ausgemalt."""
import sys,os,cv2,numpy as np
from multiprocessing import Pool
import malen as M
def kanten(n,saat,mind=16):
    g=cv2.imread(M.B+n+'.png',0);h,w=g.shape;N,namen=M.flaechen(g,saat);ink=1-g.astype(np.float32)/255
    A=np.where(N==2,1,N);A=np.where(A==0,1,A) if False else A
    e=np.zeros((h,w),bool);e[:,1:]|=A[:,1:]!=A[:,:-1];e[1:]|=A[1:]!=A[:-1]
    nah=cv2.dilate((ink>.3).astype(np.uint8),np.ones((5,5),np.uint8))>0;e&=~nah
    e[:4]=0;e[-4:]=0;e[:,:4]=0;e[:,-4:]=0
    k,cc,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(e.astype(np.uint8),np.ones((9,9),np.uint8)));r=[]
    for i in range(1,k):
        x,y,b,hh,_=st[i];s=np.s_[y:y+hh,x:x+b];m=(cc[s]==i);L=int((m&e[s]).sum())
        if L<mind: continue
        v,z=np.unique(N[s][m],return_counts=True);f=[namen[j] for j in v[z.argsort()[::-1]][:2]];r.append((L,round(ce[i][0]/w*100,1),round(ce[i][1]/h*100,1),'/'.join(f),(x,y,b,hh)))
    return N,namen,sorted(r,reverse=True)
def eins(a):
    n,s=a;cv2.setNumThreads(1);_,_,r=kanten(n,s);b=cv2.imread(f'{M.ZIEL}weiss/{n}.jpg')
    for i,(L,x,y,f,(X,Y,W,H)) in enumerate(r): cv2.rectangle(b,(X-3,Y-3),(X+W+3,Y+H+3),(255,0,255),2);cv2.putText(b,str(i),(X,Y-5),0,.6,(255,0,0),2)
    os.makedirs('/tmp/pruef',exist_ok=True);cv2.imwrite(f'/tmp/pruef/{n}.png',b);return n,r
if __name__=='__main__':
    D=M.lade();q=[(n,D[n]) for n in sys.argv[1:] or sorted(D)]
    with Pool(2) as p:
        for n,r in p.imap(eins,q): print(n,len(r),sum(t[0] for t in r),' '.join(f'{i}:{t[3]}@{t[1]},{t[2]}({t[0]})' for i,t in enumerate(r[:12])))
