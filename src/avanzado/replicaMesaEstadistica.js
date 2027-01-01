import {programa} from "./programa.js";
import {bases} from "./motorMesaEstadistica.js";
import {paneles,ecuacion,retardos,cortes} from "../disenoEstadistico.js";

export function replicaMesa(c){
 const [d,y,ty,tx,mask,l,ar,h]=c,lag=retardos(d)[l],reserva=cortes(d)[h],inicio=Math.max(...retardos(d))+1;
 const csv="fecha,v1,v2,v3\n"+bases[d].map(f=>f.join(",")).join("\n");
 const fuente=paneles[d][0]+" · "+paneles[d][1].join(" | ")+" · "+ecuacion(c).join(" | ");
 return programa(fuente,csv,"n k media R2 DW MAE RMSE referencia, coeficientes, EE, HC1 y ternas real previsto error",`
from math import log,sqrt
D=[[float(v) for v in fila[1:]] for fila in datos]
y,ty,tx,mask,lag,ar,h=${[y,ty,tx,mask,lag,ar,reserva].join(",")}
def tr(i,j,modo):
    x,z=D[i][j],D[i-1][j]
    return [x,x-z,log(x),100*log(x/z)][modo]
otros=[j for j in range(3) if j!=y]
X=[]
Y=[]
for i in range(${inicio},len(D)):
    Y.append(tr(i,y,ty))
    x=[1.0]
    if ar: x.append(tr(i-1,y,ty))
    X.append(x+[tr(i-lag,j,tx) for m,j in enumerate(otros) if mask & (1<<m)])
n,k=len(X)-h,len(X[0])
def dot(x,z): return sum(a*b for a,b in zip(x,z))
def ss(x): return dot(x,x)
# Invertir X'X con pivoteo parcial sobre la muestra de ajuste.
U=list(zip(*X[:n]))
A=[[dot(a,b) for b in U]+[float(i==j) for j in range(k)] for i,a in enumerate(U)]
for i in range(k):
    m=max(range(i,k),key=lambda j:abs(A[j][i]))
    A[i],A[m]=A[m],A[i]
    A[i]=[x/A[i][i] for x in A[i]]
    for j in range(k):
        if j!=i: A[j]=[a-A[j][i]*b for a,b in zip(A[j],A[i])]
V=[a[k:] for a in A]
H=[[dot(row,x) for x in X[:n]] for row in V]
beta=[dot(q,Y[:n]) for q in H]
P=[dot(x,beta) for x in X]
E=[yhat-p for yhat,p in zip(Y,P)]
e=E[:n]
mu=sum(Y[:n])/n
se=[sqrt(V[i][i]*ss(e)/(n-k)) for i in range(k)]
hc=[sqrt(ss([a*b for a,b in zip(q,e)])*n/(n-k)) for q in H]
r2=1-ss(e)/ss([v-mu for v in Y[:n]])
dw=ss([b-a for a,b in zip(e,e[1:])])/ss(e)
print(n,k,mu,r2,dw,sum(map(abs,E[n:]))/h,sqrt(ss(E[n:])/h),sqrt(ss([v-mu for v in Y[n:]])/h))
print(*beta,*se,*hc)
for fila in zip(Y,P,E): print(*fila)
`,`
D=as.matrix(d[,-1])
y=${y+1}
h=${reserva}
i=${inicio+1}:nrow(D)
tr=function(t,j,modo){
  x=D[t,j]
  z=D[t-1,j]
  list(x,x-z,log(x),100*log(x/z))[[modo+1]]
}
Y=tr(i,y,${ty})
X=matrix(1,length(i),1)
if(${ar}==1) X=cbind(X,tr(i-1,y,${ty}))
otros=setdiff(1:3,y)
for(m in 1:2) if(bitwAnd(${mask},2^(m-1))!=0) X=cbind(X,tr(i-${lag},otros[m],${tx}))
n=length(Y)-h
k=ncol(X)
a=seq_len(n)
B=X[a,,drop=FALSE]
fit=lm.fit(B,Y[a])
e=fit$residuals
V=solve(crossprod(B))
H=V%*%t(B)
se=sqrt(diag(V)*sum(e^2)/(n-k))
hc=sqrt(rowSums(sweep(H,2,e,"*")^2)*n/(n-k))
mu=mean(Y[a])
P=drop(X%*%fit$coefficients)
E=Y-P
r2=1-sum(e^2)/sum((Y[a]-mu)^2)
dw=sum(diff(e)^2)/sum(e^2)
cat(n,k,mu,r2,dw,mean(abs(E[-a])),sqrt(mean(E[-a]^2)),sqrt(mean((Y[-a]-mu)^2)),
    fit$coefficients,se,hc,t(cbind(Y,P,E)),"\\n")
`);
}
