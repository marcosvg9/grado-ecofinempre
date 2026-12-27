import {programa} from "./programa.js";
import {completo} from "./mesaPIB.js";
import recursos from "./recursos.js";
import ahorro from "./ahorro.js";

const ine="INE. ICM e IPI del segundo mes y CNTR trimestral, primeras publicaciones y segunda entrega. 2024T1 a 2025T2.";
const muestra=completo.split("\n").slice(0,7).join("\n");
const base=(cabecera,py,r)=>programa(ine,muestra,cabecera,py,r);
const revisiones=`v = [round(float(f[11])-float(f[6]), 8) for f in datos]`;
const dif=`v <- round(d$segunda-d$avance, 8)`;
const pares=`from statistics import mean
filas = list(datos)
x, y = [[float(f[j]) for f in filas] for j in (4, 6)]
def centrar(a):
    return [t-mean(a) for t in a]
def prod(a, b):
    return sum(i*j for i, j in zip(a, b))`;
export const replicas4={
  "4.01":base("brecha nacional_ajustada exterior_ajustada",
`f = list(datos)[-1]
p, n, e = map(float, f[6:9])
b = p-n-e
print(b, n+b/4, e+3*b/4)`,
`f <- tail(d, 1)
b <- f$avance-f$dn_av-f$de_av
cat(b, f$dn_av+b/4, f$de_av+3*b/4)`),
  "4.02":base("media mediana MAD",
`from statistics import mean, median
x = [float(f[4]) for f in datos]
print(mean(x), median(x), median(abs(v-median(x)) for v in x))`,
`cat(mean(d$ipi), median(d$ipi), mad(d$ipi, constant=1))`),
  "4.03":base("media error_estandar inferior superior",
`from statistics import mean, stdev
${revisiones}
m, se = mean(v), stdev(v)/len(v)**0.5
print(m, se, m-2.571*se, m+2.571*se)`,
`${dif}
se <- sd(v)/sqrt(length(v))
cat(mean(v), se, mean(v)+c(-1,1)*2.571*se)`),
  "4.04":base("no_nulas positivas p_bilateral",
`from math import factorial as fac
${revisiones}
n, k = sum(t!=0 for t in v), sum(t>0 for t in v)
cola = sum(fac(n)//fac(i)//fac(n-i) for i in range(min(k,n-k)+1))
print(n, k, min(1, 2*cola/2**n))`,
`${dif}
n <- sum(v!=0)
k <- sum(v>0)
cat(n, k, binom.test(k,n)$p.value)`),
  "4.05":base("pendiente_simple pendiente_parcial",
`${pares}
u, v = centrar(x), centrar(y)
z = centrar([float(f[2]) for f in filas])
r = [a-b*prod(u,z)/prod(z,z) for a,b in zip(u,z)]
print(prod(u,v)/prod(u,u), prod(r,v)/prod(r,r))`,
`cat(coef(lm(avance~ipi,d))[2], coef(lm(avance~ipi+icm,d))[2])`),
  "4.06":base("palanca residuo error_sin_fila",
`${pares}
u, v = centrar(x), centrar(y)
i = x.index(min(x))
h = 1/len(x)+u[i]**2/prod(u,u)
e = v[i]-u[i]*prod(u,v)/prod(u,u)
print(h, e, e/(1-h))`,
`i <- which.min(d$ipi)
m <- lm(avance~ipi,d)
sin <- lm(avance~ipi,d[-i,])
cat(hatvalues(m)[i], resid(m)[i], d$avance[i]-predict(sin,d[i,]))`),
  "4.07":programa("Blumenstock, Callen y Ghani (2018), tabla 1. Estimaciones conjuntas redondeadas.",ahorro,
"razon sensibilidad",
`v = {f[0]:float(f[4]) for f in datos if f[1]=="total"}
print(v["B"]/(v["A"]/100), (v["B"]-0.2)/(v["A"]/100))`,
`v <- subset(d, complemento=="total")
a <- v$efecto[v$panel=="A"]/100
b <- v$efecto[v$panel=="B"]
cat(b/a, (b-0.2)/a)`),
  "4.08":base("pares_informativos pendiente_sin_constante pendiente_con_constante",
`from statistics import mean
a = [(float(f[14])-float(f[9]),float(f[11])-float(f[6])) for f in datos]
x, y = zip(*a)
def b(c):
    return sum((u-c)*v for u,v in a)/sum((u-c)**2 for u in x)
print(sum(t!=0 for t in x), b(0), b(mean(x)))`,
`x <- d$h_seg-d$h_av
y <- d$segunda-d$avance
cat(sum(x!=0), coef(lm(y~x-1)), coef(lm(y~x))[2])`),
  "4.09":base("constante rho pronostico_uno pronostico_dos",
`from statistics import mean
v = [float(f[6]) for f in datos]
x, y = v[:-1], v[1:]
b = sum((u-mean(x))*w for u,w in zip(x,y))/sum((u-mean(x))**2 for u in x)
a = mean(y)-b*mean(x)
p = a+b*v[-1]
print(a, b, p, a+b*p)`,
`x <- head(d$avance,-1)
y <- tail(d$avance,-1)
m <- lm(y~x)
p <- predict(m,data.frame(x=tail(y,1)))
cat(coef(m), p, predict(m,data.frame(x=p)))`),
  "4.10":programa("R datasets, UKgas. Consumo británico en millones de termias.",recursos[23].csv.split("\n").slice(0,7).join("\n"),
"centrada_1960T4 atrasada_1960T4 observado_menos_centrada",
`g = [float(f[1]) for f in datos]
c = (sum(g[1:5])+sum(g[2:6]))/8
print(c, sum(g[:4])/4, g[3]-c)`,
`g <- d$gas
c4 <- filter(g, c(1,2,2,2,1)/8)[4]
cat(c4, mean(g[1:4]), g[4]-c4)`)
};
