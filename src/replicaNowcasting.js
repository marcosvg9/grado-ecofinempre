import {programa} from "./avanzado/programa.js";
import {nowcast} from "./nowcasting.js";

export function replicaNowcasting(...config){
  const r=nowcast(...config);
  const cabecera=r.rondas.flatMap((_,i)=>["ultimo","media","agrupado","umidas"].flatMap(m=>
    ["prevision","sesgo","MAE","RMSE"].map(a=>a+"_"+m+"_corte"+(i+1)))).join(" ");
  return programa("INE · "+r.t+" al "+r.fecha+". Tasas en %, errores en pp. La última fila es el objetivo.",r.csv,cabecera,
`from statistics import mean
from math import sqrt
ventana, penalizacion, columnas = ${r.ventana}, ${r.lambda}, ${r.k+2}
filas = list(datos)
def punto(a,b):
    return sum(u*v for u,v in zip(a,b))

def regresion(X,y,x):
    # Centrar sin escalar. Resolver por eliminación con pivote parcial.
    mu = list(map(mean,zip(*X)))
    z = [[v-m for v,m in zip(f,mu)] for f in X]
    w = [v-mean(y) for v in y]
    C = list(zip(*z))
    A = [[punto(c,d)+penalizacion*(i==j) for j,d in enumerate(C)]
         + [punto(c,w)] for i,c in enumerate(C)]
    for i in range(len(C)):
        p = max(range(i,len(C)),key=lambda j: abs(A[j][i]))
        A[i],A[p] = A[p],A[i]
        A[i] = [v/A[i][i] for v in A[i]]
        for j in range(len(C)):
            if j != i:
                A[j] = [v-A[j][i]*b for v,b in zip(A[j],A[i])]
    return mean(y)+sum(a[-1]*(v-m) for a,v,m in zip(A,x,mu))

def agrupar(x):
    return [mean(x[::2]),mean(x[1::2])]

def prever(f,k):
    fecha = max(f[1:2*k:2])
    base = [a for a in filas if a[0]<f[0] and a[9] and a[9]<fecha]
    if ventana:
        base = base[-ventana:]
    valores = lambda a: list(map(float,a[2:2*k+1:2]))
    X = [valores(a) for a in base]
    y = [float(a[10]) for a in base]
    x = valores(f)
    return [y[-1],mean(y),regresion(list(map(agrupar,X)),y,agrupar(x)),regresion(X,y,x)]

resultado = []
for k in range(2,columnas+1):
    errores = [[float(f[10])-v for v in prever(f,k)]
               for f in filas[:-1] if f[0]>='2024T1']
    for p,e in zip(prever(filas[-1],k),zip(*errores)):
        resultado.extend([p,mean(e),mean(map(abs,e)),sqrt(mean(v*v for v in e))])
print(*resultado)`,
`ventana <- ${r.ventana}
penalizacion <- ${r.lambda}
columnas <- ${r.k+2}
regresion <- function(X,y,x){
  # La constante no se penaliza. Las tasas se expresan en porcentaje.
  mu <- colMeans(X)
  z <- sweep(X,2,mu)
  b <- solve(crossprod(z)+diag(penalizacion,ncol(X)),crossprod(z,y-mean(y)))
  mean(y)+sum(b*(x-mu))
}
agrupar <- function(x) c(mean(x[c(TRUE,FALSE)]),mean(x[c(FALSE,TRUE)]))
prever <- function(i,k){
  cols <- 2*seq_len(k)+1
  corte <- max(unlist(d[i,cols-1]))
  base <- which(d$trimestre<d$trimestre[i] & d$fecha_avance<corte & !is.na(d$avance))
  if (ventana>0) base <- tail(base,ventana)
  X <- as.matrix(d[base,cols])
  y <- d$avance[base]
  x <- as.numeric(unlist(d[i,cols]))
  c(tail(y,1),mean(y),regresion(t(apply(X,1,agrupar)),y,agrupar(x)),regresion(X,y,x))
}
resultado <- numeric()
prueba <- which(d$trimestre>="2024T1" & !is.na(d$avance))
for(k in 2:columnas){
  e <- vapply(prueba,function(i) d$avance[i]-prever(i,k),numeric(4))
  pred <- prever(nrow(d),k)
  resultado <- c(resultado, rbind(pred,rowMeans(e),rowMeans(abs(e)),sqrt(rowMeans(e^2))))
}
cat(resultado,"\\n")`);
}
