import {programa} from "./avanzado/programa.js";
import {casosRecorridos} from "./casosRecorridos.js";

const horas=[
  "coste productividad clu",
  `(_,d,h,t,v),(_,D,H,T,V) = filas
w, p = D*h/(H*d), V*t/(v*T)
print(100*(w-1),100*(p-1),100*(w/p-1))`,
  `w <- (d[2,2]/d[2,3])/(d[1,2]/d[1,3])
p <- (d[2,5]/d[2,4])/(d[1,5]/d[1,4])
cat(100*(w-1),100*(p-1),100*(w/p-1))`
];
const van=[
  "van equilibrio credito",
  `equipo, circulante, flujo, tipo, caja, reserva, linea = [x[1] for x in filas]
coste = equipo + circulante
factores = [(1+tipo/100)**(-i) for i in range(1,4)]
neto = coste - circulante*factores[-1]
print(flujo*sum(factores)-neto,neto/sum(factores),max(0,coste+reserva-caja))`,
  `z <- d[,2]
k <- z[1]+z[2]
f <- (1+z[4]/100)^(-(1:3))
neto <- k-z[2]*f[3]
cat(z[3]*sum(f)-neto,neto/sum(f),max(0,k+z[6]-z[5]))`
];
const programas={
  cierre:[
    ["hora_asalariada cociente_total tasa_d1",
      `(_,a,*_),(_,b,h,t,_) = filas
print(1000*b/h,1000*b/t,100*(b/a-1))`,
      `cat(1000*d[2,2]/d[2,3],1000*d[2,2]/d[2,4],100*(d[2,2]/d[1,2]-1))`],
    ["cambio interno composicion",
      `def nivel(j):
    total = sum(f[j+1] for f in filas)
    return [(1000*f[j]/f[j+1],f[j+1]/total) for f in filas]
a,b = nivel(1),nivel(3)
cambio = sum(s*q-r*p for (r,p),(s,q) in zip(a,b))
interno = sum((s-r)*(p+q)/2 for (r,p),(s,q) in zip(a,b))
mezcla = sum((q-p)*(s+r)/2 for (r,p),(s,q) in zip(a,b))
assert abs(cambio-interno-mezcla)<1e-10
print(cambio,interno,mezcla)`,
      `r <- 1000*d[,2]/d[,3]
s <- 1000*d[,4]/d[,5]
p <- d[,3]/sum(d[,3])
q <- d[,5]/sum(d[,5])
cambio <- sum(q*s)-sum(p*r)
interno <- sum((s-r)*(p+q)/2)
mezcla <- sum((q-p)*(r+s)/2)
stopifnot(abs(cambio-interno-mezcla)<1e-10)
cat(cambio,interno,mezcla)`],
    ["actual base residuo",
      `(_,a,b,*_),(_,c,z,*_) = filas
print(100*(z/a-b/a),100*(z/c-z/a),z-b-(-150)-(-30))`,
      `a <- d[1,2]
b <- d[1,3]
z <- d[2,3]
cat(100*(z-b)/a,100*z*(1/d[2,2]-1/a),z-b+150+30)`],
    horas,horas
  ],
  consejo:[
    ["beneficio aumento_nof caja",
      `resultado = 300-265
aumento = sum((f[2]-f[1])*s for f,s in zip(filas[:3],[1,1,-1]))
print(resultado,aumento,filas[3][1]+resultado-aumento)`,
      `resultado <- 300-265
variacion <- sum((d[1:3,3]-d[1:3,2])*c(1,1,-1))
cat(resultado,variacion,d[4,2]+resultado-variacion)`],
    ["linea_base linea_retraso interes_extra",
      `from itertools import accumulate
def uso(j):
    caja = accumulate(f[j]-f[2] for f in filas)
    return [max(0,20-45-v) for v in caja]
a,b = uso(1),uso(3)
print(max(a),max(b),(sum(b)-sum(a))*.104/52)`,
      `uso <- function(x) pmax(0,20-45-cumsum(x-d[,3]))
a <- uso(d[,2])
b <- uso(d[,4])
cat(max(a),max(b),sum(b-a)*.104/52)`],
    ["equipo variacion van",
      `base, adverso, tipo, prestamo = [x[1] for x in filas]
k = 120*.87+30*base
van = -k-10+sum(f/(1+tipo/100)**i for i,f in enumerate([55,55,65],1))
print(k,30*(adverso-base),van)`,
      `k <- 120*.87+30*d[1,2]
van <- -k-10+sum(c(55,55,65)/(1+d[3,2]/100)^(1:3))
cat(k,30*(d[2,2]-d[1,2]),van)`],
    van,van
  ]
};
export function replica(id,i){
  const c=casosRecorridos[id][i];
  const csv=c.tabla.map(fila=>fila.map(v=>String(v).replaceAll(","," ·").replace("Por calcular","NA")).join(",")).join("\n");
  const [cab,py,r]=programas[id][i];
  return programa(c.fuente+" · "+c.titulo,csv,cab,
    `filas = [[fila[0]] + [float(x) if x != "NA" else None for x in fila[1:]] for fila in datos]\n${py}`,r);
}
