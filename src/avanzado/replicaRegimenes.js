import csv from "./cicloUSA.js";
import {programa} from "./programa.js";

export function replicaRegimenes(coste,manual){
  return programa("Estados Unidos · UNRATE, INDPRO y USREC de FRED · 1990–2006 ajuste, 2007–2019 selección, 2020–2024 prueba",
    csv.split("\n").map(l=>l.split(",").slice(0,4).join(",")).join("\n"),
    "mes usrec previa_markov filtrada_markov logit probit",
`import math
from statistics import mean, pstdev
coste, manual = ${coste}, ${manual}
f = list(datos)
mes = [r[0] for r in f[12:]]
y = [int(r[3]) for r in f[12:]]
d = [(float(r[1])-float(a[1]),100*(1-float(r[2])/float(a[2]))) for a,r in zip(f[11:],f[12:])]
n = 204
m = list(map(mean,zip(*d[:n])))
sd = list(map(pstdev,zip(*d[:n])))
X = [[(r[j]-m[j])/sd[j] for j in range(2)] for r in d]
def expit(z):
    return 1/(1+math.exp(-z)) if z>=0 else math.exp(z)/(1+math.exp(z))
def resolver(A,b):
    # Eliminación de Gauss con pivoteo
    for j in range(3):
        k = max(range(j,3),key=lambda i:abs(A[i][j]))
        A[j],A[k] = A[k],A[j]
        b[j],b[k] = b[k],b[j]
        for i in range(j+1,3):
            t = A[i][j]/A[j][j]
            A[i] = [v-t*w for v,w in zip(A[i],A[j])]
            b[i] -= t*b[j]
    for j in (2,1,0):
        b[j] = (b[j]-sum(A[j][k]*b[k] for k in range(j+1,3)))/A[j][j]
    return b
def binario(probit):
    F = (lambda z: .5*math.erfc(-z/math.sqrt(2))) if probit else expit
    beta = [0.]*3
    Z = [[1]+x for x in X]
    def indice(x): return sum(a*b for a,b in zip(x,beta))
    for paso in range(80):
        A,b = [[0.]*3 for _ in range(3)],[0.]*3
        for x,t in zip(Z[:n],y[:n]):
            z = indice(x)
            p = F(z)
            v = max(1e-14,p*(1-p))
            g = math.exp(-z*z/2)/math.sqrt(2*math.pi) if probit else v
            for j in range(3):
                b[j] += x[j]*(t-p)*g/v
                for k in range(3): A[j][k] += x[j]*x[k]*g*g/v
        delta = resolver(A,b)
        beta = [b+t for b,t in zip(beta,delta)]
        if max(map(abs,delta))<1e-10: break
    else: raise ArithmeticError("Sin convergencia")
    return [F(indice(x)) for x in Z]
# Markov gaussiano. Las probabilidades suavizadas solo intervienen en el ajuste.
mu = [[-.25]*2,[1.]*2]
var = [1.,1.]
q = [.04,.85]
def filtrar(muestra):
    previa = .5
    a,p = [],[]
    for x in muestra:
        a.append(previa)
        ll = [sum(-.5*(u-v)**2/w for u,v,w in zip(x,c,var)) for c in mu]
        p.append(expit(math.log(previa/(1-previa))+ll[1]-ll[0]))
        previa = (1-p[-1])*q[0]+p[-1]*q[1]
    return a,p
for paso in range(250):
    antes = mu[0]+mu[1]+var+q
    a,p = filtrar(X[:n])
    g = p.copy()
    tr = [0.,0.]
    for t in range(n-2,-1,-1):
        a1 = g[t+1]/a[t+1]
        a0 = (1-g[t+1])/(1-a[t+1])
        tr[0] += (1-p[t])*q[0]*a1
        tr[1] += p[t]*q[1]*a1
        g[t] = p[t]*(q[1]*a1+(1-q[1])*a0)
    w = [[1-v for v in g],g]
    q = [tr[s]/sum(w[s][:-1]) for s in range(2)]
    mu = [[sum(x[j]*v for x,v in zip(X,r))/sum(r) for j in range(2)] for r in w]
    var = [sum(w[s][i]*(X[i][j]-mu[s][j])**2 for i in range(n) for s in range(2))/n for j in range(2)]
    if max(abs(x-z) for x,z in zip(antes,mu[0]+mu[1]+var+q))<1e-10: break
else: raise ArithmeticError("Sin convergencia")
a,p = filtrar(X)
P = [p,binario(False),binario(True)]
for i in range(n,len(X)): print(mes[i],y[i],a[i],*(v[i] for v in P))
def resumen(v,idx,k):
    fp = sum(v[i]>=k/100 and not y[i] for i in idx)
    fn = sum(v[i]<k/100 and y[i] for i in idx)
    brier = mean((v[i]-y[i])**2 for i in idx)
    positivos = [i for i in idx if y[i]]
    demora = next((t for t,i in enumerate(positivos) if v[i]>=k/100),-1)
    return fp+coste*fn,fn,k,fp,brier,demora
sel = range(n,n+156)
print("periodo modelo coste omisiones umbral falsas Brier retraso")
for j,v in enumerate(P):
    k = manual or min(resumen(v,sel,k) for k in range(5,100,5))[2]
    for t,idx in enumerate([sel,range(n+156,len(X))]): print(t,j,*resumen(v,idx,k))`,
`coste <- ${coste}
manual <- ${manual}
options(warn=1)
i <- 13:nrow(d)
mes <- d$mes[i]
y <- d$recesion[i]
n <- 204
z <- cbind(d$paro[i]-d$paro[i-1],100*(1-d$industria[i]/d$industria[i-1]))
X <- scale(z,center=colMeans(z[1:n,]),scale=apply(z[1:n,],2,sd)*sqrt((n-1)/n))
Z <- cbind(1,X)
binario <- function(enlace){
  ajuste <- glm.fit(Z[1:n,],y[1:n],family=binomial(enlace),control=glm.control(epsilon=1e-13,maxit=80))
  stopifnot(ajuste$converged)
  eta <- drop(Z %*% ajuste$coefficients)
  if(enlace=="logit") plogis(eta) else pnorm(eta)
}
mu <- rbind(c(-.25,-.25),c(1,1))
v <- c(1,1)
q <- c(.04,.85)
filtrar <- function(datos){
  m <- nrow(datos)
  a <- p <- numeric(m)
  a[1] <- .5
  l <- sapply(1:2,function(s) rowSums(sapply(1:2,function(j)
    dnorm(datos[,j],mu[s,j],sqrt(v[j]),log=TRUE))))
  for(t in 1:m){
    p[t] <- plogis(qlogis(a[t])+l[t,2]-l[t,1])
    if(t<m) a[t+1] <- (1-p[t])*q[1]+p[t]*q[2]
  }
  list(a=a,p=p)
}
# Estimación EM sobre 204 meses. La recursión hacia atrás no usa la prueba.
x <- X[1:n,]
for(paso in 1:250){
  antes <- c(mu,v,q)
  f <- filtrar(x)
  g <- f$p
  trans <- c(0,0)
  for(t in (n-1):1){
    pesos <- c(1-f$p[t],f$p[t])
    flujo <- pesos*q*g[t+1]/f$a[t+1]
    trans <- trans+flujo
    g[t] <- flujo[2]+pesos[2]*(1-q[2])*(1-g[t+1])/(1-f$a[t+1])
  }
  w <- cbind(1-g,g)
  q <- trans/colSums(w[-n,])
  mu <- (t(w)%*%x)/colSums(w)
  v <- sapply(1:2,function(j) sum(w*outer(x[,j],mu[,j],"-")^2)/n)
  cambio <- max(abs(c(mu,v,q)-antes))
  if(cambio<1e-10) break
}
stopifnot(cambio<1e-10)
f <- filtrar(X)
P <- cbind(f$p,binario("logit"),binario("probit"))
for(t in (n+1):length(y)) cat(mes[t],y[t],f$a[t],P[t,],"\\n")
sel <- (n+1):(n+156)
prueba <- (n+157):length(y)
resumen <- function(p,idx,k){
  alerta <- p[idx]>=k/100
  ref <- y[idx]
  fp <- sum(alerta & ref==0)
  fn <- sum(!alerta & ref==1)
  retraso <- match(TRUE,alerta[ref==1],nomatch=0)-1
  c(fp+coste*fn,fn,k,fp,mean((p[idx]-ref)^2),retraso)
}
cat("periodo modelo coste omisiones umbral falsas Brier retraso\\n")
for(j in 1:3){
  M <- t(sapply(seq(5,95,5),function(k) resumen(P[,j],sel,k)))
  k <- if(manual>0) manual else M[order(M[,1],M[,2],M[,3])[1],3]
  cat(0,j-1,resumen(P[,j],sel,k),"\\n")
  cat(1,j-1,resumen(P[,j],prueba,k),"\\n")
}`);
}
