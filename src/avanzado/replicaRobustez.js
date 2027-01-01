import {programa} from "./programa.js";
import {bases} from "./motorMesaEstadistica.js";
import {retardos,cortes,paneles} from "../disenoEstadistico.js";
import {repeticiones,bloques} from "./robustezMesa.js";

export function replicaRobustez(c,est){
 const {ref,params:[nivel,,escala,semilla]}=est;
 const [d,y,ty,tx]=c,lag=retardos(d),h=cortes(d)[c[7]],ini=Math.max(...lag)+1;
 const longitudes=[...new Set(bloques(h))];
 const fuente=paneles[d][0]+" · "+paneles[d][1].join(" | ")+" · "+c.join("/")+" · Referencia "+(ref?ref.join("/"):"media");
 const csv="fecha,v1,v2,v3\n"+bases[d].map(f=>f.join(",")).join("\n");
 const cab="id RMSE_validacion RMSE_prueba MAE_prueba / id_elegido delta / L inferior superior frecuencia / sigma cubiertas ancho / y pred li ls dentro";
 const cfg=v=>[v[3],v[4],lag[v[5]],v[6]].join(",");
 return programa(fuente,csv,cab,`
from math import log, sqrt, cos, pi
D=[[float(v) for v in fila[1:]] for fila in datos]
h,B,nivel,escala,semilla=${[h,repeticiones,nivel,escala,semilla].join(",")}
def tr(i,j,modo):
    x,z=D[i][j],D[i-1][j]
    return [x,x-z,log(x),100*log(x/z)][modo]
def dot(x,z): return sum(a*b for a,b in zip(x,z))
def rms(e): return sqrt(dot(e,e)/len(e))
def ajuste(tx,mask,lag,ar,corte=0):
    X=[]; Y=[]
    for i in range(${ini},len(D)-corte):
        Y.append(tr(i,${y},${ty}))
        x=[1.0]
        if ar: x.append(tr(i-1,${y},${ty}))
        X.append(x+[tr(i-lag,j,tx) for m,j in enumerate([${[0,1,2].filter(j=>j!==y)}]) if mask & (1<<m)])
    n,k=len(Y)-h,len(X[0])
    U=list(zip(*X[:n]))
    A=[[dot(a,b) for b in U]+[float(i==j) for j in range(k)] for i,a in enumerate(U)]
    for i in range(k):
        m=max(range(i,k),key=lambda j:abs(A[j][i]))
        A[i],A[m]=A[m],A[i]
        A[i]=[x/A[i][i] for x in A[i]]
        for j in range(k):
            if j!=i: A[j]=[a-A[j][i]*b for a,b in zip(A[j],A[i])]
    V=[a[k:] for a in A]
    beta=[dot(row,[dot(col,Y[:n]) for col in U]) for row in V]
    P=[dot(x,beta) for x in X]
    e=[y-p for y,p in zip(Y,P)]
    return e[n:],Y[n:],P[n:],X[n:],V,sqrt(dot(e[:n],e[:n])/(n-k)),sum(Y[:n])/n

# Dos cortes cronológicos. Solo la validación elige el modelo.
val=[]
for m in range(4):
    for l in ([${lag}] if m else [1]):
        for a in (0,1):
            val.append(rms(ajuste(${tx},m,l,a,h)[0]))
            z=ajuste(${tx},m,l,a)[0]
            print(len(val),val[-1],rms(z),sum(map(abs,z))/h)
u,Y,P,X,V,sigma,mu=ajuste(${cfg(c)})
v=${ref?"ajuste("+cfg(ref)+")[0]":"[y-mu for y in Y]"}
print(1+val.index(min(val)),rms(u)-rms(v))
def generador(s):
    while True:
        s=(16807*s)%2147483647
        yield s/2147483647
def intervalo(x):
    x=sorted(x)
    def q(p):
        t=p*(B-1); i=int(t)
        return x[i]+(t-i)*(x[i+1]-x[i])
    p=(100-nivel)/200
    return q(p),q(1-p)
for L in [${longitudes}]:
    rng=generador(semilla)
    dif=[]
    for _ in range(B):
        idx=[]
        while len(idx)<h:
            j=int(h*next(rng))
            idx.extend((j+i)%h for i in range(L))
        dif.append(rms([u[j] for j in idx[:h]])-rms([v[j] for j in idx[:h]]))
    print(L,*intervalo(dif),sum(d < -1e-10 for d in dif)/B)
rng=generador(semilla+701)
lo,hi=intervalo([sqrt(-2*log(next(rng)))*cos(2*pi*next(rng)) for _ in range(B)])
bandas=[]
for y,p,x in zip(Y,P,X):
    sd=sigma*sqrt(dot(x,[dot(row,x) for row in V])+(escala/100)**2)
    a,b=p+sd*lo,p+sd*hi
    bandas.append([y,p,a,b,int(a<=y<=b)])
print(sigma,sum(f[4] for f in bandas),sum(f[3]-f[2] for f in bandas)/h)
for fila in bandas: print(*fila)
`,`
D=as.matrix(d[,-1])
h=${h}
B=${repeticiones}
nivel=${nivel}
escala=${escala}
semilla=${semilla}
tr=function(i,j,modo){
    x=D[i,j]
    z=D[i-1,j]
    list(x,x-z,log(x),100*log(x/z))[[modo+1]]
}
rms=function(x) sqrt(mean(x^2))
ajuste=function(tx,mask,lag,ar,corte=0){
    i=${ini+1}:(nrow(D)-corte)
    Y=tr(i,${y+1},${ty})
    X=matrix(1,length(i),1)
    if(ar==1) X=cbind(X,tr(i-1,${y+1},${ty}))
    otros=setdiff(1:3,${y+1})
    for(m in 1:2) if(bitwAnd(mask,2^(m-1))!=0) X=cbind(X,tr(i-lag,otros[m],tx))
    a=seq_len(length(Y)-h)
    M=X[a,,drop=FALSE]
    fit=lm.fit(M,Y[a])
    P=drop(X[-a,,drop=FALSE]%*%fit$coefficients)
    list(u=Y[-a]-P,y=Y[-a],p=P,x=X[-a,,drop=FALSE],V=solve(crossprod(M)),
         sigma=sqrt(sum(fit$residuals^2)/(length(a)-ncol(M))),mu=mean(Y[a]))
}
val=numeric()
for(m in 0:3){
    lag=if(m==0) 1 else c(${lag})
    for(l in lag) for(a in 0:1){
        val=c(val,rms(ajuste(${tx},m,l,a,h)$u))
        z=ajuste(${tx},m,l,a)$u
        cat(length(val),tail(val,1),rms(z),mean(abs(z)),"\\n")
    }
}
r=ajuste(${cfg(c)})
v=${ref?"ajuste("+cfg(ref)+")$u":"r$y-r$mu"}
cat(which.min(val),rms(r$u)-rms(v),"\\n")
generador=function(s){
    force(s)
    function(){
        s <<- (s*16807)%%2147483647
        s/2147483647
    }
}
p=(100-nivel)/200
intervalo=function(x) quantile(x,c(p,1-p),type=7,names=FALSE)
for(L in c(${longitudes})){
    rng=generador(semilla)
    dif=replicate(B,{
        j=floor(h*replicate(ceiling(h/L),rng()))
        ix=1+(as.vector(outer(0:(L-1),j,"+"))[1:h]%%h)
        rms(r$u[ix])-rms(v[ix])
    })
    cat(L,intervalo(dif),mean(dif < -1e-10),"\\n")
}
rng=generador(semilla+701)
q=intervalo(replicate(B,sqrt(-2*log(rng()))*cos(2*pi*rng())))
sd=r$sigma*sqrt(rowSums((r$x%*%r$V)*r$x)+(escala/100)^2)
li=r$p+sd*q[1]
ls=r$p+sd*q[2]
dentro=as.numeric(r$y>=li & r$y<=ls)
cat(r$sigma,sum(dentro),mean(ls-li),"\\n")
cat(t(cbind(r$y,r$p,li,ls,dentro)),"\\n")
`);
}
