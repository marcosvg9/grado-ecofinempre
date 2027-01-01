import {programa} from "./programa.js";
import {extracciones,horizontes} from "./motorMonetario.js";

export const cabecera="orden H variable respuesta p05 p95 fevd_paro fevd_industria fevd_tipo varianza";
export const estimacionPython=(lambda,pb)=>`
from math import sqrt, log, cos, pi

# Regresión en cambios mensuales, tres retardos.
d=[list(map(float,row[1:])) for row in datos]
g=[[u-v,100*log(z/w),r-s] for (v,w,s),(u,z,r) in zip(d,d[1:])]
Y=g[3:]
X=[[1]+g[i-1]+g[i-2]+g[i-3] for i in range(3,len(g))]
lam,shock,nu=${lambda},${pb}/100,len(Y)+6
H,D=${horizontes},${extracciones}
def zeros(n,m): return [[0.]*m for _ in range(n)]
def diag(v): return [[x if i==j else 0 for j in range(len(v))] for i,x in enumerate(v)]
def tr(A): return list(zip(*A))
def mm(A,B):
    C=tr(B)
    return [[sum(a*b for a,b in zip(row,col)) for col in C] for row in A]
def add(A,B,k=1): return [[a+k*b for a,b in zip(r,s)] for r,s in zip(A,B)]
def inv(A):
    n=len(A)
    M=[list(r)+s for r,s in zip(A,diag([1]*n))]
    for j in range(n):
        M[j]=[x/M[j][j] for x in M[j]]
        for i in range(n):
            if i!=j: M[i]=[x-M[i][j]*y for x,y in zip(M[i],M[j])]
    return [r[n:] for r in M]
def chol(A):
    L=zeros(len(A),len(A))
    for i in range(len(A)):
        for j in range(i+1):
            v=A[i][j]-sum(L[i][k]*L[j][k] for k in range(j))
            L[i][j]=sqrt(v) if i==j else v/L[j][j]
    return L

L=diag([.01]+[lam*i*i for i in [1,2,3] for _ in range(3)])
V=inv(add(mm(tr(X),X),L))
B=mm(V,mm(tr(X),Y))
E=add(Y,mm(X,B),-1)
S=add(diag([.04,1,.04]),add(mm(tr(E),E),mm(tr(B),mm(L,B))))
cov=[[v/(nu-4) for v in row] for row in S]
`;
export const estimacionR=(lambda,pb)=>`
g <- cbind(diff(d$paro),100*diff(log(d$industria)),diff(d$fedfunds))
A <- embed(g,4)
Y <- A[,1:3]
X <- cbind(1,A[,-(1:3)])
nu <- nrow(Y)+6
shock <- ${pb}/100
H <- ${horizontes}
D <- ${extracciones}
L <- diag(c(.01,${lambda}*rep((1:3)^2,each=3)))
V <- solve(L+crossprod(X))
B <- V %*% crossprod(X,Y)
E <- Y-X %*% B
S <- diag(c(.04,1,.04))+crossprod(E)+crossprod(B,L %*% B)
covar <- S/(nu-4)
`;
export function replicaMonetaria(csv,lambda,pb){
  return programa("FRED · UNRATE INDPRO FEDFUNDS. Orden 0 tipo al final, 1 al principio. Variable 0 paro, 1 industria, 2 tipo.",csv,cabecera,`
${estimacionPython(lambda,pb)}
def path(beta,sigma,p):
    C=chol([[sigma[i][j] for j in p] for i in p])
    P=[[C[p.index(i)][p.index(j)] for j in range(3)] for i in range(3)]
    acc=zeros(3,3)
    hist=[P]
    for h in range(H):
        if h:
            q=min(h,3)
            lagged=sum(hist[-q:][::-1],[])
            hist.append(mm(tr(beta[1:1+3*q]),lagged))
        acc=add(acc,hist[h])
        yield acc, [r[2]*shock/P[2][2] for r in acc]

# Misma sucesión de normales en los tres lenguajes.
seed=231003
def u():
    global seed
    seed=seed*16807%2147483647
    return seed/2147483647
def normal(): return sqrt(-2*log(u()))*cos(2*pi*u())
orders=[[0,1,2],[2,0,1]]
draws=[[[[] for j in range(3)] for h in range(H)] for o in orders]
LV,LS=chol(V),chol(S)
for _ in range(D):
    T=zeros(3,3)
    for i in range(3):
        for j in range(i): T[i][j]=normal()
        T[i][i]=sqrt(sum(normal()**2 for k in range(nu-i)))
    F=mm(LS,tr(inv(T)))
    Z=[[normal() for j in range(3)] for i in range(10)]
    beta=add(B,mm(mm(LV,Z),tr(F)))
    for o,p in enumerate(orders):
        for h,(_,ir) in enumerate(path(beta,mm(F,tr(F)),p)):
            for j in range(3): draws[o][h][j].append(ir[j])
def quantile(x,p):
    k=(D-1)*p
    i=int(k)
    return x[i]+(k-i)*(x[i+1]-x[i])
for o,p in enumerate(orders):
    sq=zeros(3,3)
    for h,(G,ir) in enumerate(path(B,cov,p)):
        sq=add(sq,[[v*v for v in row] for row in G])
        for j in range(3):
            x=sorted(draws[o][h][j])
            var=sum(sq[j])
            print(o,h+1,j,ir[j],quantile(x,.05),quantile(x,.95),*[100*v/var for v in sq[j]],var)`,`
${estimacionR(lambda,pb)}
orders <- list(1:3,c(3,1,2))
path <- function(beta,sigma,p){
  P <- t(chol(sigma[p,p]))[order(p),order(p)]
  G <- array(0,c(3,3,H))
  G[,,1] <- P
  for(h in 2:H) for(i in 1:min(3,h-1)){
    G[,,h] <- G[,,h]+t(beta[1+3*(i-1)+1:3,]) %*% G[,,h-i]
  }
  for(h in 2:H) G[,,h] <- G[,,h]+G[,,h-1]
  list(G=G,ir=G[,3,]*shock/P[3,3])
}
# Secuencia compartida de normales y descomposición de Bartlett.
normales <- function(n){
  s <- 231003
  a <- numeric(2*n)
  for(i in seq_along(a)){
    s <- (16807*s) %% 2147483647
    a[i] <- s/2147483647
  }
  k <- 2*seq_len(n)
  sqrt(-2*log(a[k-1]))*cos(2*pi*a[k])
}
N <- matrix(normales(D*(3*nu+30)),ncol=D)
LV <- t(chol(V))
LS <- t(chol(S))
draws <- array(0,c(3,H,2,D))
for(b in 1:D){
  Tm <- matrix(0,3,3)
  for(i in 1:3){
    k <- (i-1)*nu
    if(i>1) Tm[i,1:(i-1)] <- N[k+1:(i-1),b]
    Tm[i,i] <- sqrt(sum(N[k+(i:nu),b]^2))
  }
  F <- LS %*% solve(t(Tm))
  Z <- matrix(N[3*nu+1:30,b],10,3,byrow=TRUE)
  beta <- B+LV %*% Z %*% t(F)
  for(o in 1:2) draws[,,o,b] <- path(beta,tcrossprod(F),orders[[o]])$ir
}
for(o in 1:2){
  x <- path(B,covar,orders[[o]])
  sq <- matrix(0,3,3)
  for(h in 1:H){
    sq <- sq+x$G[,,h]^2
    for(j in 1:3){
      var <- sum(sq[j,])
      cat(o-1,h,j-1,x$ir[j,h],quantile(draws[j,h,o,],c(.05,.95)),100*sq[j,]/var,var,"\\n")
    }
  }
}`);
}
