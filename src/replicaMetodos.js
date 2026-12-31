import {programa} from "./avanzado/programa.js";
import {meses,trimestres} from "./datos/metodos.js";
import {ramas} from "./datos/jerarquiaCNTR.js";

const py=`from math import sqrt
def metrics(e):
    return [sum(e)/len(e),sum(map(abs,e))/len(e),
            sqrt(sum(x*x for x in e)/len(e)),max(map(abs,e))]`;
const r=`metrics <- function(e) c(mean(e), mean(abs(e)), sqrt(mean(e^2)), max(abs(e)))
emit <- function(v) cat(paste(sprintf("%.14g",v),collapse=" "), "\\n")`;

export function replicaRevision([variable,k],resultado){
  const csv=["periodo,fecha_avance,avance,fecha_segunda,segunda,fuente_avance,fuente_segunda",
    ...resultado.pares.map(x=>[x.periodo,x.inicio,x.avance,x.fin,x.segunda,x.url,x.enlace].join(","))].join("\n");
  return programa("INE · CNTR · 23/12/2026 · "+["PIB","Horas","D.1","ETC"][variable],csv,
    "Media MAE RMSE máximo por grupo (total, inicial, final, sin extremo) y correlación de orden uno",
    `${py}
v = [round(float(f[4])-float(f[2]),12) for f in datos]
i = max(range(len(v)),key=lambda i:abs(v[i]))
def center(a):
    return [x-sum(a)/len(a) for x in a]
x,y = center(v[1:]),center(v[:-1])
s = sqrt(sum(a*a for a in x)*sum(b*b for b in y))
print(*metrics(v),*metrics(v[:${k}]),*metrics(v[${k}:]),*metrics(v[:i]+v[i+1:]),
      sum(a*b for a,b in zip(x,y))/s if s else 0)`,
    `${r}
v <- round(d$segunda-d$avance,12)
i <- which.max(abs(v))
emit(c(metrics(v),metrics(head(v,${k})),metrics(tail(v,-${k})),metrics(v[-i]),
       cor(v[-1],head(v,-1))))`);
}
export function replicaMetodos([j,p,v,m]){
  const csv=["periodo,rama,horas_miles,d1_Meur,horas_brutas_miles,d1_bruta_Meur",
    ...ramas.flatMap((k,i)=>trimestres.map(d=>[d.t,k,d.h[i],d.y[i],d.hB[i],d.yB[i]].join(",")))].join("\n");
  const [a,z]=[[0,52],[0,28],[28,36],[36,52]][v];
  return programa("INE · CNTR 67825 y 67827 · 23/12/2026 · "+ramas[j],csv,
    "Denton, Chow-Lin, Cholette, posterior, proxy (52 cada uno), cierre por rama, brechas y métricas",
    `${py}
rho = ${p/100}
def annual(x):
    return [sum(x[i:i+4]) for i in range(0,len(x),4)]
def dot(x,y):
    return sum(a*b for a,b in zip(x,y))
def solve(A,b):
    M = [row+[y] for row,y in zip(A,b)]
    for j in range(len(b)):
        k = max(range(j,len(b)),key=lambda i:abs(M[i][j]))
        M[j],M[k] = M[k],M[j]
        M[j] = [v/M[j][j] for v in M[j]]
        for i in range(len(b)):
            if i!=j:
                M[i] = [v-M[i][j]*w for v,w in zip(M[i],M[j])]
    return [row[-1] for row in M]
def fit(x,b,kind):
    def cov(i,j):
        if kind==0: return x[i]*x[j]*min(i,j)
        return rho**abs(i-j)*(1 if kind==1 else x[i]*x[j])
    T = range(len(x))
    F = [annual([cov(i,j) for j in T]) for i in T]
    A = list(zip(*[annual(col) for col in zip(*F)]))
    A = [list(row) for row in A]
    h = annual(x)
    slope = sum(b)/sum(h) if kind==2 else dot(h,solve(A,b))/dot(h,solve(A,h))
    u = solve(A,[y-slope*w for y,w in zip(b,h)])
    return [slope*w+dot(row,u) for w,row in zip(x,F)]
data = list(datos)
raw,obs = [],[]
for j in range(10):
    x,y,xb,yb = zip(*[list(map(float,f[2:])) for f in data[j*52:(j+1)*52]])
    x,xb = [[v/1000 for v in vec] for vec in (x,xb)]
    b = annual(y)
    proxy = [s*u/w for s,u,w in zip(fit(xb,annual(yb),0),x,xb)]
    post = [s*b[i//4]/annual(proxy)[i//4] for i,s in enumerate(proxy)]
    paths = [fit(x,b,k) for k in range(3)]+[post]
    if j==${j}: selected,initial = paths,proxy
    raw.append(paths[${m}])
    obs.append(y)
gap = [sum(t)-sum(f) for t,f in zip(zip(*obs),zip(*raw))]
closed = [[s+g/10 for s,g in zip(f,gap)] for f in raw]
stats = [metrics([s-y for s,y in zip(path,obs[${j}])][${a}:${z}])
         for path in selected+[closed[${j}]]]
print(*sum(selected+[initial]+closed+[gap]+stats,[]))`,
    `${r}
rho <- ${p/100}
C <- kronecker(diag(13),matrix(1,1,4))
# Sistema de Lagrange en cocientes o en niveles
fit <- function(x,b,kind){
  D <- diag(52)
  D[cbind(2:52,1:51)] <- if(kind==0) -1 else -rho
  D[1,1] <- if(kind==0) 0 else sqrt(1-rho^2)
  H <- if(kind==1) C else C %*% diag(x)
  if(kind==1){
    D <- cbind(D,-D %*% x)
    H <- cbind(H,0)
  }
  K <- rbind(cbind(crossprod(D),t(H)),cbind(H,matrix(0,13,13)))
  center <- if(kind==2) sum(b)/sum(x) else 0
  u <- solve(K,c(rep(0,ncol(D)),b-center*C%*%x))[1:52]
  if(kind==1) u else x*(u+center)
}
raw <- obs <- matrix(0,52,10)
for(j in 1:10){
  f <- d[(1:52)+52*(j-1),]
  x <- f$horas_miles/1000
  xb <- f$horas_brutas_miles/1000
  b <- C%*%f$d1_Meur
  proxy <- fit(xb,C%*%f$d1_bruta_Meur,0)*x/xb
  post <- proxy*rep(as.vector(b/(C%*%proxy)),each=4)
  paths <- cbind(sapply(0:2,function(k) fit(x,b,k)),post)
  if(j==${j+1}) { selected <- paths; initial <- proxy }
  raw[,j] <- paths[,${m+1}]
  obs[,j] <- f$d1_Meur
}
gap <- rowSums(obs-raw)
closed <- raw+gap/10
stats <- apply(cbind(selected,closed[,${j+1}]),2,function(path)
  metrics((path-obs[,${j+1}])[${a+1}:${z}]))
emit(c(selected,initial,closed,gap,stats))`);
}

export function replicaTurismo([modo,nivel,l,m,w]){
  const csv=["mes,ES,FR,IT,PT,flag_ES,flag_FR,flag_IT,flag_PT",
    ...meses.map(d=>[d.t,...d.x,...d.flags].join(","))].join("\n");
  const [a,z]=[[0,24],[0,12],[12,24]][w];
  return programa("Eurostat · tour_occ_nim · 30/11/2026 · millones de noches en los resultados",csv,
    "Por mes, 5 previsiones x 5 nodos e intervalos por país. Al final métricas y cobertura",
    `${py}
from math import log,exp
q,mode,shrink = ${[.01,.03,.08][nivel]**2},${modo},${l/100}
def mean(x): return sum(x)/len(x)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def reconcile(f,b,h):
    a = [1,-1,-1,-1,-1]
    c = [[v-mean(x) for v in x] for x in zip(*h)]
    def adjust(l):
        W = [[dot(x,y)/(len(h)-1)*(1 if i==j else 1-l)+(1e-8 if i==j else 0)
              for j,y in enumerate(c)] for i,x in enumerate(c)]
        wa = [dot(row,a) for row in W]
        return [v-d*dot(a,f)/dot(a,wa) for v,d in zip(f,wa)]
    return [f,[sum(f[1:])]+f[1:],[v*f[0]/b[0] for v in b],adjust(1),adjust(shrink)]
obs = []
for row in datos:
    x = list(map(float,row[1:5]))
    obs.append([v/1e6 for v in [sum(x)]+x])
state,P,n = [0]*4,.04,0
history,out,err,cover = [],[],[],[]
for t in range(12,len(obs)):
    b,y = obs[t-12],obs[t]
    f = [b[0]]+[s*exp(r) for s,r in zip(b[1:],state)]
    if t>=36:
        paths = reconcile(f,b,history[:t-12-n][-18:])
        width = 1.96*sqrt(P+(n+1)*q+.01)
        bands = [(s*exp(-width),s*exp(width)) for s in f[1:]]
        out.extend(sum(paths,[])+[v for pair in bands for v in pair])
        if ${36+a}<=t<${36+z}:
            err.append([s-y[i] for path in paths for i,s in enumerate(path)])
            cover.extend(lo<=v<=hi for v,(lo,hi) in zip(y[1:],bands))
    history.append([s-v for s,v in zip(f,y)])
    n += 1
    if mode==0 or (mode==1 and t%3==0) or t%3==2:
        cov = P+q*(n+1)/2
        gain = cov/(P+q*(n+1)*(2*n+1)/(6*n)+.01/n)
        for i in range(4):
            value = mean([log(obs[k][i+1]/obs[k-12][i+1]) for k in range(t-n+1,t+1)])
            state[i] += gain*(value-state[i])
        P,n = P+n*q-gain*cov,0
print(*out,*sum([metrics(e) for e in zip(*err)],[]),mean(cover))`,
    `${r}
q <- ${[.01,.03,.08][nivel]**2}
modeData <- ${modo}
X <- as.matrix(d[,2:5])/1e6
Y <- cbind(rowSums(X),X)
state <- numeric(4)
P <- .04
n <- 0
history <- err <- NULL
out <- cover <- numeric()
a <- c(1,rep(-1,4))
for(t in 13:60){
  b <- Y[t-12,]
  f <- b*c(1,exp(state))
  if(t>36){
    V <- cov(tail(history[seq_len(nrow(history)-n),],18))+diag(1e-8,5)
    adjust <- function(l){
      W <- (1-l)*V+l*diag(diag(V))
      f-drop(W%*%a)*sum(a*f)/drop(t(a)%*%W%*%a)
    }
    paths <- cbind(f,c(sum(f[-1]),f[-1]),b*f[1]/b[1],adjust(1),adjust(${l/100}))
    width <- 1.96*sqrt(P+(n+1)*q+.01)
    bands <- outer(exp(c(-width,width)),f[-1])
    out <- c(out,paths,bands)
    if(t>${36+a} && t<=${36+z}){
      err <- rbind(err,as.vector(paths-Y[t,]))
      cover <- c(cover,Y[t,-1]>=bands[1,] & Y[t,-1]<=bands[2,])
    }
  }
  history <- rbind(history,f-Y[t,])
  n <- n+1
  if(modeData==0 || (modeData==1 && t%%3==1) || t%%3==0){
    ix <- (t-n+1):t
    value <- colMeans(log(X[ix,,drop=FALSE]/X[ix-12,,drop=FALSE]))
    # Construcción matricial de la covarianza del bloque mensual
    V <- P+q*outer(1:n,1:n,pmin)
    gain <- mean(V[n,])/(mean(V)+.01/n)
    state <- state+gain*(value-state)
    P <- V[n,n]-gain*mean(V[n,])
    n <- 0
  }
}
emit(c(out,apply(err,2,metrics),mean(cover)))`);
}
