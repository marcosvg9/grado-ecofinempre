import {programa} from "./avanzado/programa.js";
import {trimestres,totalAjustado} from "./datos/metodos.js";
import {ramas} from "./datos/jerarquiaCNTR.js";
import {ventanas} from "./conjunto.js";

export function replicaConjunto([j,nivel,estacional,shock,cierre,ventana]){
  const [a,z]=ventanas[ventana];
  const csv=["periodo,rama,bruta_Meur,total_ajustado_Meur,referencia_ajustada_Meur",
    ...ramas.flatMap((k,i)=>trimestres.map((f,t)=>[f.t,k,f.yB[i],totalAjustado[t],f.y[i]].join(",")))].join("\n");
  return programa("INE 67825 · D.1 · 23/12/2026 · A10 · "+ramas[j]+" · M€",
    csv,"Libre, etapas, etapas ponderadas, conjunta, desviaciones (520 cada una), controles, errores y cobertura en trimestres",
    `from math import sqrt
from statistics import mean

q,w,shock,close = ${nivel/1000},${estacional/1000},${!!shock?"True":"False"},${!!cierre?"True":"False"}
rows = list(datos)
n = 52
T = range(n)
J = range(10)
years = [range(i,i+4) for i in range(0,n,4)]
b = [[float(rows[n*j+t][2]) for t in T] for j in J]
total = [float(rows[t][3]) for t in T]

def dot(x,y):
    return sum(a*b for a,b in zip(x,y))

def annual(x):
    return [sum(x[t] for t in k) for k in years]

def flatten(X):
    return [v for row in X for v in row]

# Solución matricial con pivote parcial para todos los términos derechos
def solve(A,B):
    M = [x+y for x,y in zip(A,B)]
    k = len(A)
    for i in range(k):
        p = max(range(i,k),key=lambda j:abs(M[j][i]))
        M[p],M[i] = M[i],M[p]
        M[i] = [v/M[i][i] for v in M[i]]
        for j in range(k):
            if j!=i:
                M[j] = [v-M[j][i]*u for v,u in zip(M[j],M[i])]
    return [row[k:] for row in M]

H = []
for t in T:
    row = [0.]*n
    row[t] = .1 if t<3 else w
    if t>=3:
        for i in range(t):
            row[i] = -sum(v[i] for v in H[-3:])
    H.append(row)
S = [[dot(x,y) for y in H] for x in H]
V = [[S[i][t]+.04+min(i,t)*q*q+.0001*(i==t)
      +.0144*(shock and min(i,t)>=29) for t in T] for i in T]
K = list(zip(*solve(V,S)))
P = [[S[i][t]-dot(K[i],S[t]) for t in T] for i in T]
mu = list(map(mean,b))
free = []
for h,x in enumerate(b):
    innovation = [v-mu[h] for v in x]
    free.append([v-dot(K[t],innovation) for t,v in enumerate(x)])
target = list(map(annual,b))
def gap(panel):
    return [v-sum(col) for v,col in zip(total,zip(*panel))]
if close:
    assert max(map(abs,annual(gap(b))))<1e-6

# Proyección simultánea de los trece controles anuales por rama
PC = [annual(row) for row in P]
G = [annual(col) for col in zip(*PC)]
L = list(zip(*solve(G,list(map(list,zip(*PC))))))
post = [[P[i][t]-dot(L[i],PC[t]) for t in T] for i in T]
staged,joint = [],[]
for h,x in enumerate(free):
    delta = [v-u for v,u in zip(target[h],annual(x))]
    staged.append([v+delta[t//4]/4 for t,v in enumerate(x)])
    joint.append([v+dot(L[t],delta) for t,v in enumerate(x)])
share = [v*v/dot(mu,mu) for v in mu]
weighted = [x[:] for x in staged]
if close:
    for panel,weights in [(staged,[.1]*10),(weighted,share),(joint,share)]:
        diff = gap(panel)
        for h,x in enumerate(panel):
            panel[h] = [v+weights[h]*diff[t] for t,v in enumerate(x)]
se = [[mu[h]*sqrt(max(0,post[t][t]*(1-share[h]*close))) for t in T] for h in J]

# La referencia por rama se abre únicamente después de estimar
obs = [[float(rows[n*h+t][4]) for t in T] for h in J]
ix = range(${a},${z})
controls,stats = [],[]
for panel in (free,staged,weighted,joint):
    controls.extend([max(abs(v-u) for h in J for v,u in zip(annual(panel[h]),target[h])),
                     max(map(abs,gap(panel)))])
    for h in J:
        e = [abs(panel[h][t]-obs[h][t]) for t in ix]
        stats.extend([mean(e),sqrt(dot(e,e)/len(e)),max(e)])
j = ${j}
covered = sum(abs(joint[j][t]-obs[j][t])<=1.96*se[j][t] for t in ix)
print(*flatten(free+staged+weighted+joint+se),*controls,*stats,covered)`,
    `q <- ${nivel/1000}
w <- ${estacional/1000}
shock <- ${shock}
useTotal <- ${cierre}
n <- 52
k <- 10
b <- matrix(d$bruta_Meur,n,k)
total <- d$total_ajustado_Meur[1:n]
C <- kronecker(diag(13),matrix(1,1,4))
mu <- colMeans(b)
t <- seq_len(n)-1
# Matriz de transición estacional inversa, con tres estados iniciales
D <- diag(n)
for(i in 4:n) D[i,(i-3):(i-1)] <- 1
H <- solve(D,diag(c(rep(.1,3),rep(w,n-3))))
S <- tcrossprod(H)
V <- S+.04+outer(t,t,pmin)*q^2+diag(.0001,n)+
     .0144*shock*outer(t>=29,t>=29)
free <- b-S%*%solve(V,sweep(b,2,mu))
P <- S-S%*%solve(V,S)
Sigma <- kronecker(diag(mu^2),P)
# Un solo sistema de 130 o 169 filas independientes.
A <- kronecker(diag(k),C)
target <- as.vector(C%*%b)
if(useTotal==1){
  stopifnot(max(abs(C%*%(rowSums(b)-total)))<1e-6)
  # T4 se deduce de los tres primeros trimestres y de los controles anuales
  keep <- which((1:n)%%4!=0)
  A <- rbind(A,kronecker(matrix(1,1,k),diag(n)[keep,]))
  target <- c(target,total[keep])
}
gap <- target-drop(A%*%as.vector(free))
staged <- free+matrix(t(A)%*%solve(tcrossprod(A),gap),n,k)
B <- sweep(t(A),1,rep(mu^2,each=n),"*")
weighted <- free+matrix(B%*%solve(A%*%B,gap),n,k)
U <- Sigma%*%t(A)
G <- solve(A%*%U,t(U))
joint <- free+matrix(t(G)%*%gap,n,k)
se <- matrix(sqrt(pmax(0,diag(Sigma)-rowSums(U*t(G)))),n,k)

obs <- matrix(d$referencia_ajustada_Meur,n,k)
ix <- ${a+1}:${z}
controls <- stats <- numeric()
for(panel in list(free,staged,weighted,joint)){
  controls <- c(controls,max(abs(C%*%(panel-b))),max(abs(rowSums(panel)-total)))
  stats <- c(stats,apply((panel-obs)[ix,],2,function(e)
    c(mean(abs(e)),sqrt(mean(e^2)),max(abs(e)))))
}
j <- ${j+1}
covered <- sum(abs(joint[ix,j]-obs[ix,j])<=1.96*se[ix,j])
cat(paste(sprintf("%.14g",c(free,staged,weighted,joint,se,controls,stats,covered)),collapse=" "),"\\n")`);
}
