import {programa} from "./programa.js";
import {estimacionPython,estimacionR} from "./replicaMonetaria.js";
import {direcciones,impulsos} from "./motorEstructural.js";

export const columnas="H variable n admisibles direccion bvar lp se_hac minimo maximo observado base monetaria otras sin_monetaria sorpresa";
export function replicaEstructural(csv,[lambda,codigo,p,anio]){
  const meses=codigo>3?3:1,pct=codigo?[10,50,90][(codigo-1)%3]:0;
  return programa("FRED · UNRATE, INDPRO y FEDFUNDS. Variables 0 paro, 1 industria y 2 tipo. H=1 es enero del episodio y el impacto en las respuestas.",csv,columnas,`
${estimacionPython(lambda,impulsos[p])}
from math import sin
year,months,percentile,N=${anio},${meses},${pct},${direcciones}
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def mv(A,x): return [dot(row,x) for row in A]
def scale(v,a): return [x*a for x in v]
def plus(a,b): return [x+y for x,y in zip(a,b)]
def minus(a,b): return [x-y for x,y in zip(a,b)]
P=chol(cov)
# Matrices de respuesta acumulada.
hist=[P]
G=[P]
for h in range(1,H):
    m=min(3,h)
    hist.append(mm(tr(B[1:1+3*m]),sum(hist[-m:][::-1],[])))
    G.append(add(G[-1],hist[-1]))
candidates=[]
for i in range(N):
    z=1-(2*i+1)/N
    t=i*pi*(3-sqrt(5))
    r=sqrt(1-z*z)
    q=[r*cos(t),r*sin(t),z]
    b=mv(P,q)
    if b[2]<sqrt(cov[2][2])/4: continue
    if all(u>=0 and y<=0 and f>0 for u,y,f in [mv(A,q) for A in G[:months]]):
        candidates.append((b[2],i,q))
candidates.sort()
if percentile:
    _,index,q=candidates[int((len(candidates)-1)*percentile/100+.5)]
else:
    index,q=-1,[0,0,1]
b=mv(P,q)
impact=scale(b,shock/b[2])
# Episodio histórico. Las innovaciones observadas conservan su escala.
start=(year-1989)*12-4
F=[]; M=[]; R=[]; eps=[]
Pinv=inv(P)
def dynamic(path,t,base):
    x=[int(base)]
    for k in (1,2,3):
        x+=path[t-k] if t>=k else (Y[start+t-k] if base else [0]*3)
    return mv(tr(B),x)
for h in range(H):
    e=E[start+h]
    eps.append(dot(q,mv(Pinv,e)))
    m=scale(b,eps[-1])
    F.append(dynamic(F,h,True))
    M.append(plus(dynamic(M,h,False),m))
    R.append(plus(dynamic(R,h,False),minus(e,m)))
def total(rows): return list(map(sum,zip(*rows)))
Z=[e+x for e,x in zip(E,X)]
for h in range(H):
    n=len(Y)-h
    A=Z[:n]
    target=[total(Y[i:i+h+1]) for i in range(n)]
    W=inv(mm(tr(A),A))
    beta=mm(W,mm(tr(A),target))
    err=tr(add(target,mm(A,beta),-1))
    w=mv(A,mv(W,impact+[0]*10))
    for j in range(3):
        score=[x*y for x,y in zip(w,err[j])]
        var=dot(score,score)+2*sum((1-k/(h+1))*dot(score[k:],score[:-k]) for k in range(1,h+1))
        se=sqrt(max(0,var)) if h else 0
        lp=dot(tr(beta[:3])[j],impact)
        ir=dot(G[h][j],q)*shock/b[2]
        bounds=[dot(G[h][j],v)*shock/rate for rate,_,v in candidates]
        obs,f,m,r=[total(path[:h+1])[j] for path in [Y[start:],F,M,R]]
        print(h+1,j,n,len(candidates),index,ir,lp,se,min(bounds),max(bounds),obs,f,m,r,f+r,eps[h])
`,`
${estimacionR(lambda,impulsos[p])}
year <- ${anio}
months <- ${meses}
pct <- ${pct}
N <- ${direcciones}
P <- t(chol(covar))
A <- array(0,c(3,3,H))
A[,,1] <- P
for(h in 2:H) for(i in 1:min(3,h-1))
  A[,,h] <- A[,,h]+t(B[1+3*(i-1)+1:3,]) %*% A[,,h-i]
G <- A
for(h in 2:H) G[,,h] <- G[,,h]+G[,,h-1]
id <- 0:(N-1)
z <- 1-(2*id+1)/N
angle <- id*pi*(3-sqrt(5))
Q <- rbind(sqrt(1-z^2)*cos(angle),sqrt(1-z^2)*sin(angle),z)
rate <- (P %*% Q)[3,]
ok <- rate>=sqrt(covar[3,3])/4
for(i in seq_len(months)){
  response <- G[,,i] %*% Q
  ok <- ok & response[1,]>=0 & response[2,]<=0 & response[3,]>0
}
keep <- which(ok)
keep <- keep[order(rate[keep])]
index <- -1
q <- c(0,0,1)
if(pct>0){
  index <- keep[1+floor((length(keep)-1)*pct/100+.5)]-1
  q <- Q[,index+1]
}
b <- drop(P %*% q)
impact <- b*shock/b[3]
# Reconstrucción mensual mediante convolución con las respuestas acumuladas.
ix <- (year-1989)*12-4+seq_len(H)
innov <- solve(P,t(E[ix,]))
eps <- drop(t(q) %*% innov)
base <- matrix(0,H,3)
for(h in 1:H){
  x <- 1
  for(k in 1:3) x <- c(x,if(h>k) base[h-k,] else Y[ix[h]-k,])
  base[h,] <- x %*% B
}
Z <- cbind(E,X)
for(h in 1:H){
  n <- nrow(Y)-h+1
  rows <- seq_len(n)
  target <- Y[rows,]
  if(h>1) for(k in 1:(h-1)) target <- target+Y[rows+k,]
  Xh <- Z[rows,]
  fit <- lm.fit(Xh,target)
  w <- drop(Xh %*% solve(crossprod(Xh),c(impact,rep(0,10))))
  lp <- drop(impact %*% fit$coefficients[1:3,])
  ir <- drop(G[,,h] %*% q)*shock/b[3]
  band <- sweep(G[,,h] %*% Q[,keep],2,rate[keep],"/")*shock
  M <- R <- numeric(3)
  for(k in 1:h){
    M <- M+drop(G[,,h-k+1] %*% q)*eps[k]
    R <- R+drop(G[,,h-k+1] %*% (innov[,k]-q*eps[k]))
  }
  for(j in 1:3){
    scores <- w*fit$residuals[,j]
    v <- sum(scores^2)
    if(h>1) for(k in 1:(h-1)) v <- v+2*(1-k/h)*sum(tail(scores,-k)*head(scores,-k))
    se <- if(h==1) 0 else sqrt(max(v,0))
    f <- sum(base[1:h,j])
    cat(h,j-1,n,length(keep),index,ir[j],lp[j],se,range(band[j,]),sum(Y[ix[1:h],j]),f,M[j],R[j],f+R[j],eps[h],"\\n")
  }
}`);
}
