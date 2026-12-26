#include <stdlib.h>
#include <string.h>
typedef struct{float d;int i;}N;
static N*h;static int n,cap;
static void push(float d,int i){if(n==cap){cap*=2;h=realloc(h,cap*sizeof(N));}int k=n++;while(k){int p=(k-1)/2;if(h[p].d<=d)break;h[k]=h[p];k=p;}h[k].d=d;h[k].i=i;}
static N pop(){N r=h[0],x=h[--n];int k=0;for(;;){int c=2*k+1;if(c>=n)break;if(c+1<n&&h[c+1].d<h[c].d)c++;if(h[c].d>=x.d)break;h[k]=h[c];k=c;}h[k]=x;return r;}
void geo(const float*c,int*l,int W,int H,const float*c2,const int*schnell){cap=1<<20;n=0;h=malloc(cap*sizeof(N));float*D=malloc(W*H*sizeof(float));for(int i=0;i<W*H;i++){D[i]=l[i]?0:1e30f;if(l[i])push(0,i);}
int dx[8]={1,-1,0,0,1,1,-1,-1},dy[8]={0,0,1,-1,1,-1,1,-1};while(n){N a=pop();if(a.d>D[a.i])continue;const float*q=schnell[l[a.i]]?c2:c;int x=a.i%W,y=a.i/W;for(int k=0;k<8;k++){int u=x+dx[k],v=y+dy[k];if(u<0||v<0||u>=W||v>=H)continue;int j=v*W+u;float e=a.d+(k<4?1.f:1.414f)*.5f*(q[a.i]+q[j]);if(e<D[j]){D[j]=e;l[j]=l[a.i];push(e,j);}}}free(D);free(h);}
