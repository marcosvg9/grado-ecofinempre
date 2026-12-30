import {programa} from "./avanzado/programa.js";

// Solo se incrustan posiciones y números ya validados. Nunca texto procedente de un CSV.
export function replicaCierre(s,r){
  const filas=["clase,indice,valor,miembros"];
  s.celdas.forEach(({x,previa},i)=>filas.push(["x",i+1,x,previa].join(",")));
  for(const [clase,lista] of [["C",s.base],["S",s.blandas],["A",s.exactas]]){
    lista.forEach(({ids,b},k)=>filas.push([clase,k+1,b,ids.map(i=>i+1).join(" ")].join(",")));
  }
  const cab=s.celdas.map((_,i)=>"y"+(i+1)).join(" ");
  return programa("Denton multivariante. x = indicador y previa. C = base exacta. S = blandas. A = auditoría completa.",filas.join("\n"),cab,
`from statistics import median
filas = list(datos)
T, lam, mu = ${s.T}, ${r.lambda}, ${r.mu}
x = [float(f[2]) for f in filas if f[0]=='x']
previa = [float(f[3]) for f in filas if f[0]=='x']
n = len(x)
def controles(clase):
    return [([int(i)-1 for i in f[3].split()],float(f[2])) for f in filas if f[0]==clase]
C = controles('C')
m = n+len(C)
K = [[0.]*(m+1) for i in range(m)]
# Cada fila de mínimos cuadrados aporta w a a' y w a b.
def agregar(pares,b,w):
    for i,ai in pares:
        K[i][-1] += w*ai*b
        for j,aj in pares:
            K[i][j] += w*ai*aj
escala = median(x)
for i in range(n):
    if i%T:
        agregar([(i,escala/x[i]),(i-1,-escala/x[i-1])],0,1)
    if i%T<T-4:
        agregar([(i,1)],previa[i],lam)
for ids,b in controles('S'):
    agregar([(i,1) for i in ids],b,mu)
for k,(ids,b) in enumerate(C,n):
    for i in ids:
        K[k][i] = K[i][k] = 1.
    K[k][-1] = b
for i in range(m):
    p = max(range(i,m),key=lambda j: abs(K[j][i]))
    K[i],K[p] = K[p],K[i]
    if abs(K[i][i]) < 1e-13:
        raise ValueError("Sistema mal condicionado")
    for j in range(i+1,m):
        if K[j][i]:
            a = K[j][i]/K[i][i]
            K[j] = [v-a*u for v,u in zip(K[j],K[i])]
z = [0.]*m
for i in reversed(range(m)):
    z[i] = (K[i][-1]-sum(K[i][j]*z[j] for j in range(i+1,m)))/K[i][i]
y = z[:n]
assert max(abs(sum(y[i] for i in ids)-b) for ids,b in controles('A')) <= 1e-6
print(*y)`,
`Tq <- ${s.T}
lambda <- ${r.lambda}
mu <- ${r.mu}
x <- d$valor[d$clase=="x"]
previa <- as.numeric(d$miembros[d$clase=="x"])
n <- length(x)
controles <- function(clase){
  f <- d[d$clase==clase,]
  C <- matrix(0,nrow(f),n)
  for(i in seq_len(nrow(f))){
    ids <- as.integer(strsplit(as.character(f$miembros[i])," ",fixed=TRUE)[[1]])
    C[i,ids] <- 1
  }
  list(C=C,b=f$valor)
}
exactas <- controles("C")
suaves <- controles("S")
auditoria <- controles("A")
D <- kronecker(diag(n/Tq),diff(diag(Tq))) %*% diag(median(x)/x)
P <- diag(n)[(seq_len(n)-1)%%Tq<Tq-4,,drop=FALSE]
L <- rbind(D,sqrt(lambda)*P,sqrt(mu)*suaves$C)
g <- c(numeric(nrow(D)),sqrt(lambda)*P%*%previa,sqrt(mu)*suaves$b)
# Descomposición QR. Solución particular y minimización en el núcleo de C.
C <- exactas$C
Q <- qr.Q(qr(t(C)),complete=TRUE)
y <- t(C) %*% solve(tcrossprod(C),exactas$b)
if(nrow(C)<n){
  Z <- Q[,(nrow(C)+1):n,drop=FALSE]
  y <- y + Z %*% qr.solve(L %*% Z,g-L %*% y)
}
stopifnot(max(abs(auditoria$C %*% y-auditoria$b))<=1e-6)
cat(y,"\\n")`);
}
