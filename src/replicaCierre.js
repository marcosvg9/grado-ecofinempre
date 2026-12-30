import {programa} from "./avanzado/programa.js";

// Solo se incrustan posiciones y números ya validados. Nunca texto procedente de un CSV.
export function replicaCierre(s,r){
  const filas=["clase,indice,valor,miembros"];
  s.celdas.forEach(({x,previa},i)=>filas.push(["x",i+1,x,previa].join(",")));
  for(const [clase,lista] of [["C",s.base],["S",s.blandas],["A",s.exactas]]){
    lista.forEach(({ids,b},k)=>filas.push([clase,k+1,b,ids.map(i=>i+1).join(" ")].join(",")));
  }
  const {sigma,rho,razon}=r.ajuste;
  sigma.forEach((f,j)=>f.forEach((v,k)=>{if(v!==0)filas.push(["V",j+1,v,k+1].join(","));}));
  const cab=s.celdas.map((_,i)=>"y"+(i+1)).join(" ");
  return programa("Cierre multivariante. V = covarianza (fila, valor, columna). x = indicador y previa. C = base exacta. S = blandas. A = auditoría completa.",filas.join("\n"),cab,
`from statistics import median
filas = list(datos)
T, lam, mu = ${s.T}, ${r.lambda}, ${r.mu}
rho, razon = ${rho}, ${razon}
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
J = n//T
V = [[0.]*J for j in range(J)]
for f in filas:
    if f[0]=='V':
        V[int(f[1])-1][int(f[3])-1] = float(f[2])
# Sigma = L L'. Blanquear innovaciones resolviendo L v = u.
L = [[0.]*J for j in range(J)]
for j in range(J):
    for k in range(j+1):
        a = V[j][k]-sum(L[j][h]*L[k][h] for h in range(k))
        L[j][k] = a**.5 if k==j else a/L[k][k]
# Los primeros n/4 controles de la auditoría contienen los importes anuales.
anual = [b for ids,b in controles('A')[:n//4]]
centro = [escala*sum(anual[j*T//4:(j+1)*T//4])/sum(x[j*T:(j+1)*T]) for j in range(J)]
for t in range(T):
    if t==0 and rho==1:
        continue
    a = 1 if t else (1-rho*rho)**.5
    filas_t,metas_t = [],[]
    for j in range(J):
        i = j*T+t
        coefs = {i:a*escala/x[i]}
        if t:
            coefs[i-1] = -rho*escala/x[i-1]
        meta = centro[j]*((1-rho) if t else a)
        for k in range(j):
            if L[j][k]:
                meta -= L[j][k]*metas_t[k]
                for h,v in filas_t[k].items():
                    coefs[h] = coefs.get(h,0)-L[j][k]*v
        filas_t.append({h:v/L[j][j] for h,v in coefs.items()})
        metas_t.append(meta/L[j][j])
        agregar(list(filas_t[j].items()),metas_t[j],1)
H = T-4
w = [razon**((H-1-t)/(H-1)) for t in range(H)]
for i in range(n):
    if i%T<H:
        agregar([(i,1)],previa[i],lam*w[i%T]*H/sum(w))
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
rho <- ${rho}
razon <- ${razon}
J <- n/Tq
V <- matrix(0,J,J)
v <- d[d$clase=="V",]
V[cbind(v$indice,as.numeric(v$miembros))] <- v$valor
# Matriz temporal AR(1) estacionaria. Para rho=1 la primera fila es nula.
B <- diag(Tq)
B[1,1] <- sqrt(1-rho^2)
B[cbind(2:Tq,1:(Tq-1))] <- -rho
U <- kronecker(chol(solve(V)),B)
anual <- matrix(auditoria$b[seq_len(n/4)],nrow=Tq/4)
centro <- median(x)*colSums(anual)/colSums(matrix(x,nrow=Tq))
D <- U %*% diag(median(x)/x)
H <- Tq-4
P <- diag(n)[(seq_len(n)-1)%%Tq<H,,drop=FALSE]
if(H>0){
  w <- razon^((H-seq_len(H))/(H-1))
  P <- P*rep(sqrt(w/mean(w)),J)
}
L <- rbind(D,sqrt(lambda)*P,sqrt(mu)*suaves$C)
g <- c(U %*% rep(centro,each=Tq),sqrt(lambda)*P%*%previa,sqrt(mu)*suaves$b)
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
