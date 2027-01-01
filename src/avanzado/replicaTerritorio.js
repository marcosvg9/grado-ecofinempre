import {regional,hogares} from "./muestrasES.js";
import {bordes,nombres} from "./motorTerritorio.js";
export function replica(id,c){
  const csv=id==="desigualdad"?hogares:regional;
  const cab=id==="desigualdad"?"Delgado y Mora · Ecdat, BudgetFood":"Abadie y Gardeazabal · Synth, basque. "+nombres.map((x,i)=>(i+2)+" "+x).join(", ");
  const py="# "+cab+"\nfrom math import log, sqrt, pi\nfrom statistics import mean\nimport csv, io\nd=list(csv.reader(io.StringIO('''"+csv+"''')))\nD=[list(map(float,row)) for row in d[1:]]\n";
  // Rscript vuelve a analizar las cadenas abiertas con cada línea de entrada.
  const trozos=csv.match(/[\s\S]{1,2500}/g).map(x=>JSON.stringify(x));
  const R="# "+cab+"\noptions(digits=15)\nd=read.csv(text=paste0("+trozos.join(",\n")+"))\n";
  const [a,b,e]=c;
  if(id==="desigualdad")return {csv,py:py+`
# Cada hogar pesa uno. Interpolación lineal de la curva empírica.
def indices(x):
    y=sorted(x)
    n=len(y)
    m=sum(y)/n
    s=[0]
    for v in y: s.append(s[-1]+v)
    def L(k):
        t=n*k/100
        i=int(t)
        return (s[i]+(t-i)*(y[i] if i<n else 0))/s[n]
    g=sum((2*i+1-n)*v for i,v in enumerate(y))/(n*s[n])
    T=sum(v/m*log(v/m) for v in y)/n
    return [m,g,T,(1-L(80))/L(20)], [100*L(k) for k in range(101)]
x=[f[0]/f[1]**(${a}/2) for f in D]
m=sum(x)/len(x)
y=[v+(m-v)*${b}/100 for v in x]
A,L=indices(x)
B,M=indices(y)
filas=[]
for i in range(1,6):
    v=[s for f,s in zip(D,y) if (min(5,f[1]) if ${e} else f[2])==i]
    (mu,g,T,r),_=indices(v)
    p=len(v)/len(x)*mu/m
    filas.append([i,len(v),mu,p,p*log(mu/m),p*T])
print(*A,*B,sum(r[4] for r in filas),sum(r[5] for r in filas))
for f in filas: print(*f)
for i in range(101): print(i,L[i],M[i])
`,R:R+`
indices=function(x){
  v=sort(x)
  n=length(v)
  u=v/mean(v)
  L=approx(0:n/n,c(0,cumsum(v))/sum(v),xout=0:100/100)$y
  g=sum((2*seq_len(n)-1-n)*v)/(n*sum(v))
  list(res=c(mean(v),g,mean(u*log(u)),(1-L[81])/L[21]),L=100*L)
}
x=d$totexp/d$size^(${a}/2)
y=x+(mean(x)-x)*${b}/100
gr=if(${e}==1) pmin(5,d$size) else d$town
A=indices(x)
B=indices(y)
f=t(sapply(1:5,function(i){
  v=y[gr==i]
  p=sum(v)/sum(x)
  c(i,length(v),mean(v),p,p*log(mean(v)/mean(x)),p*indices(v)$res[3])
}))
cat(A$res,B$res,colSums(f[,5:6]),t(f),t(cbind(0:100,A$L,B$L)),"\\n")
`};
  if(id==="sintetico")return {csv,py:py+`
# Control sintético regularizado por intercambios de masa.
datos={i:[v for j,t,v in D if j==i] for i in range(2,19)}
pool=[i for i in datos if i not in (17,${e})]
def ajuste(k):
    ids=[i for i in pool if i!=k]
    n=len(ids)
    pre=range(${a}-1955,15)
    A=[[datos[i][t]-datos[k][t] for t in pre] for i in ids]
    def dot(u,v): return sum(x*y for x,y in zip(u,v))
    Q=[[dot(u,v)/len(pre)+${b}/100*(i==j) for j,v in enumerate(A)] for i,u in enumerate(A)]
    w=[1/n]*n
    for _ in range(50001):
        g=[dot(f,w) for f in Q]
        l=g.index(min(g))
        h=max((i for i in range(n) if w[i]>0),key=lambda i:g[i])
        if g[h]-g[l]<1e-13: break
        paso=min(w[h],(g[h]-g[l])/(Q[h][h]+Q[l][l]-2*Q[h][l]))
        w[h]-=paso
        w[l]+=paso
    else: raise ValueError("Sin convergencia")
    z=[[1955+t,v,dot(w,[datos[i][t] for i in ids])] for t,v in enumerate(datos[k])]
    gap=[u-v for t,u,v in z]
    def rms(x): return sqrt(dot(x,x)/len(x))
    p,q=rms(gap[${a}-1955:15]),rms(gap[15:])
    return [p,q,q/p,mean(gap[15:])],list(zip(ids,w)),z
r,w,z=ajuste(17)
P=[[i]+ajuste(i)[0][:3] for i in pool]
print(*r,1+sum(f[3]>=r[2] for f in P))
for f in w+z+P: print(*f)
`,R:R+`
Y=matrix(d$gdp,nrow=43,dimnames=list(1955:1997,2:18))
pool=setdiff(2:18,c(17,${e}))
ajuste=function(k){
  ids=setdiff(pool,k)
  pre=as.character(${a}:1969)
  A=Y[pre,as.character(ids)]-Y[pre,as.character(k)]
  n=length(ids)
  Q=crossprod(A)/nrow(A)+diag(${b}/100,n)
  w=rep(1/n,n)
  for(i in 1:50001){
    g=drop(Q%*%w)
    l=which.min(g)
    h=which.max(ifelse(w>0,g,-Inf))
    if(g[h]-g[l]<1e-13) break
    paso=min(w[h],(g[h]-g[l])/(Q[h,h]+Q[l,l]-2*Q[h,l]))
    w[h]=w[h]-paso
    w[l]=w[l]+paso
  }
  stopifnot(i<50001)
  z=cbind(1955:1997,Y[,as.character(k)],Y[,as.character(ids)]%*%w)
  gap=z[,2]-z[,3]
  p=sqrt(mean(gap[pre]^2))
  q=sqrt(mean(gap[16:43]^2))
  list(res=c(p,q,q/p,mean(gap[16:43])),pesos=cbind(ids,w),z=z)
}
r=ajuste(17)
P=sapply(pool,function(i)c(i,ajuste(i)$res[1:3]))
cat(r$res,1+sum(P[4,]>=r$res[3]),t(r$pesos),t(r$z),P,"\\n")
`};
  return {csv,py:py+`
ids=[i for i in range(2,19) if i not in (5,6)]
n=len(ids)
V=[set() for i in ids]
for par in "${bordes}".split():
    i,j=[ids.index(int(v)) for v in par.split("-")]
    V[i].add(j)
    V[j].add(i)
if ${b}==2:
    V=[v.union(*(V[j] for j in v))-{i} for i,v in enumerate(V)]
W=[[float(j in v)/len(v) for j in range(n)] for v in V]
def dot(a,b): return sum(s*t for s,t in zip(a,b))
def lag(x): return [dot(f,x) for f in W]
def centro(x): return [v-sum(x)/n for v in x]
def serie(t): return [log(v) for i,u,v in D if u==t and i in ids]
x,y=serie(1955),serie(${a})
z=centro(y)
I=dot(z,lag(z))/dot(z,z)
seed=127
cuenta=1
for _ in range(999):
    v=z[:]
    for i in range(n-1,0,-1):
        seed=seed*16807%2147483647
        j=seed*(i+1)//2147483647
        v[i],v[j]=v[j],v[i]
    cuenta+=dot(v,lag(v))/dot(z,z)>=I-1e-12
def ajustar(r,sem):
    B=[[int(i==j)-r*w for j,w in enumerate(f)] for i,f in enumerate(W)]
    Y=[dot(f,y) for f in B]
    X=[dot(f,x) for f in B] if sem else x
    a,b=centro(X),centro(Y)
    beta=dot(a,b)/dot(a,a)
    alpha=(mean(Y)-beta*mean(X))/(1-r if sem else 1)
    var=sum((u-beta*v)**2 for u,v in zip(b,a))/n
    for i in range(n):
        for j in range(i+1,n):
            c=B[j][i]/B[i][i]
            B[j]=[u-c*v for u,v in zip(B[j],B[i])]
    ll=sum(log(abs(B[i][i])) for i in range(n))-n/2*(1+log(2*pi*var))
    return [r,alpha,beta,ll]
print(I,cuenta/1000,*ajustar(0,False))
for sem in (False,True):
    print(*max((ajustar(i/20,sem) for i in range(-18,19)),key=lambda f:f[3]))
for i,u,v in zip(ids,z,lag(z)): print(i,u,v,n*u*v/dot(z,z))
`,R:R+`
ids=setdiff(2:18,5:6)
n=length(ids)
W=matrix(0,n,n)
for(par in strsplit("${bordes}"," ")[[1]]){
  ij=match(as.numeric(strsplit(par,"-")[[1]]),ids)
  W[ij[1],ij[2]]=W[ij[2],ij[1]]=1
}
if(${b}==2) W=1*((W+W%*%W)>0)
diag(W)=0
W=W/rowSums(W)
serie=function(t) log(d$gdp[d$id %in% ids & d$year==t])
x=serie(1955)
y=serie(${a})
z=y-mean(y)
moran=function(z) sum(z*(W%*%z))/sum(z^2)
I=moran(z)
seed=127
cuenta=1
for(k in 1:999){
  v=z
  for(i in n:2){
    seed=(seed*16807)%%2147483647
    j=1+floor(seed*i/2147483647)
    v[c(i,j)]=v[c(j,i)]
  }
  cuenta=cuenta+(moran(v)>=I-1e-12)
}
ajustar=function(r,sem){
  B=diag(n)-r*W
  X=cbind(1,x)
  if(sem) X=B%*%X
  fit=lm.fit(X,drop(B%*%y))
  ll=as.numeric(determinant(B,logarithm=TRUE)$modulus)-n/2*(1+log(2*pi*mean(fit$residuals^2)))
  c(r,fit$coefficients,ll)
}
cat(I,cuenta/1000,ajustar(0,FALSE))
for(s in c(FALSE,TRUE)){
  f=sapply((-18:18)/20,ajustar,sem=s)
  cat(" ",f[,which.max(f[4,])])
}
w=drop(W%*%z)
cat(" ",t(cbind(ids,z,w,n*z*w/sum(z^2))),"\\n")
`};
}
