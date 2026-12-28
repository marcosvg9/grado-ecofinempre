import {programa} from "./avanzado/programa.js";
import {periodos} from "./conciliacion.js";

export function replicaConciliacion(r){
  const campos=[1,2,3,4].flatMap(j=>periodos.map(t=>"r"+j+"_"+t));
  return programa("CNTR 2023-25. D.1 en millones. Ramas A, B-E, F, G-T. Las cifras observadas solo evalúan.",r.csv,
    ["MAE_reparto",...["separado","conjunto"].flatMap(m=>["MAE","brecha",...campos].map(x=>m+"_"+x))].join(" "),
`filas = list(datos)
x = [float(f[2])/1e6 for f in filas]
anual = [float(f[3])/1e4 for f in filas if f[3]]
total = [float(f[4])/1e4 for f in filas[:12]]
observada = [float(f[5]) for f in filas]
cl, rho, peso = ${r.metodo}, ${r.rho}, ${r.peso}

def resolver(A):
    for i in range(len(A)):
        p = max(range(i,len(A)),key=lambda j:abs(A[j][i]))
        A[i],A[p] = A[p],A[i]
        A[i] = [v/A[i][i] for v in A[i]]
        for j in range(len(A)):
            if i!=j and A[j][i]:
                A[j] = [a-A[j][i]*b for a,b in zip(A[j],A[i])]
    return [f[-1] for f in A]

def mae(y):
    return sum(abs(a-b) for a,b in zip(observada,y))/48

def ajustar(conjunto):
    # Las incógnitas son ratios en Denton, niveles y pendientes en Chow-Lin.
    n = 52 if cl else 48
    restricciones = [(range(4*i,4*i+4),v) for i,v in enumerate(anual)]
    if conjunto:
        restricciones += [(range(t,48,12),v) for t,v in enumerate(total) if t%4!=3]
    m = n+len(restricciones)
    A = [[0.]*(m+1) for _ in range(m)]
    f = [1.]*48 if cl else x
    for i in range(48):
        j, t = divmod(i,12)
        if not t and not cl:
            continue
        d = {i:1}
        if t:
            d[i-1] = -rho if cl else -1
        if cl:
            d[48+j] = -x[i]+(rho*x[i-1] if t else 0)
        w = (peso if j==3 else 1)*(1 if t else 1-rho*rho)
        for a,u in d.items():
            for b,v in d.items():
                A[a][b] += w*u*v
    for k,(ids,v) in enumerate(restricciones,n):
        for i in ids:
            A[k][i] = A[i][k] = f[i]
        A[k][-1] = v
    y = [a*b*1e4 for a,b in zip(resolver(A),f)]
    brecha = max(abs(sum(y[t::12])-v*1e4) for t,v in enumerate(total))
    return [mae(y),brecha,*y]

reparto = [1e4*anual[i//4]*v/sum(x[i//4*4:i//4*4+4]) for i,v in enumerate(x)]
print(mae(reparto),*ajustar(False),*ajustar(True))`,
`x <- d$miles_horas/1e6
anual <- na.omit(d$d1_anual)/1e4
total <- d$d1_total[1:12]/1e4
cl <- ${r.metodo?"TRUE":"FALSE"}
rho <- ${r.rho}
peso <- ${r.peso}
mae <- function(y) mean(abs(y-d$d1_observada))
# Restricciones anuales por rama y trimestrales sin los T4 redundantes
B <- kronecker(diag(12),matrix(1,1,4))
Tq <- kronecker(matrix(1,1,4),diag(12))
usar <- rep(c(TRUE,TRUE,TRUE,FALSE),3)
ajustar <- function(conjunto){
  C <- B
  b <- as.numeric(anual)
  if(conjunto){
    C <- rbind(C,Tq[usar,])
    b <- c(b,total[usar])
  }
  D <- diff(diag(12))
  if(cl){
    # Precisión AR(1) estacionaria, un bloque por rama.
    W <- solve(rho^abs(outer(1:12,1:12,"-")))*(1-rho^2)
    X <- diag(x) %*% kronecker(diag(4),matrix(1,12,1))
    L <- cbind(diag(48),-X)
    H <- crossprod(L,kronecker(diag(c(1,1,1,peso)),W) %*% L)
    C <- cbind(C,matrix(0,nrow(C),4))
  } else {
    H <- kronecker(diag(c(1,1,1,peso)),crossprod(D))
    C <- C %*% diag(x)
  }
  M <- rbind(cbind(H,t(C)),cbind(C,matrix(0,nrow(C),nrow(C))))
  z <- solve(M,c(rep(0,nrow(H)),b))
  y <- z[1:48]*1e4*(if(cl) 1 else x)
  c(mae(y),max(abs(Tq %*% y-total*1e4)),y)
}
reparto <- x*rep(as.numeric(anual/(B %*% x)),each=4)*1e4
cat(mae(reparto),ajustar(FALSE),ajustar(TRUE),"\\n")`);
}
