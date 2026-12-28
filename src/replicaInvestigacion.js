import {replicaNowcasting} from "./replicaNowcasting.js";
import {programa} from "./avanzado/programa.js";
import {estudios,empleo,ingresos,revisiones} from "./investigacion.js";

function card(peso,modo){
  empleo(peso,modo);
  return programa("Card y Krueger (1994), tabla 3. ETC por local.",estudios.minimo.csv,"NJ_antes NJ_despues PA_antes PA_despues DiD EE",
`from statistics import mean, variance
peso, modo = ${peso}, '${modo}'
def etc(campos):
    if '' in campos:
        return None
    ft, pt, ger = map(float, campos)
    return ft + peso*pt + ger
grupos = [[], []]
for nj, estado, *x in datos:
    cerrado = estado=='3' or (modo=='cero' and estado in ('2','4','5'))
    a, b = etc(x[:3]), 0 if cerrado else etc(x[3:])
    if modo=='disponibles' or None not in (a,b):
        grupos[int(nj)].append((a,b))
medias, v = [], 0
for g in reversed(grupos):
    medias.extend(mean(z for z in col if z is not None) for col in zip(*g))
    if modo!='disponibles':
        v += variance(b-a for a,b in g)/len(g)
a,b,c,d = medias
print(*medias, (b-a)-(d-c), v**0.5 if modo!='disponibles' else 'NA')`,
`peso <- ${peso}
modo <- "${modo}"
a <- d$ft1 + peso*d$pt1 + d$ger1
b <- d$ft2 + peso*d$pt2 + d$ger2
b[d$estado2==3] <- 0
if (modo=="cero") b[d$estado2 %in% c(2,4,5)] <- 0
usar <- (modo=="disponibles") | complete.cases(a,b)
medias <- c()
v <- 0
for (g in c(1,0)) {
  k <- usar & d$nj==g
  medias <- c(medias, mean(a[k],na.rm=TRUE),mean(b[k],na.rm=TRUE))
  v <- v + var(b[k]-a[k])/sum(k)
}
did <- diff(medias[1:2])-diff(medias[3:4])
cat(medias,did,sqrt(v),"\\n")`);
}

function dw(variable,metodo){
  ingresos(variable,metodo);
  return programa("Dehejia y Wahba (1999), NSW RE74, dólares de 1982.",estudios.formacion.csv,"tratamiento control diferencia EE inferior superior",
`from statistics import mean, variance
variable, metodo = '${variable}', '${metodo}'
c,t = [],[]
for grupo, a,b,y in datos:
    a,b,y = map(float,(a,b,y))
    (t if grupo=='1' else c).append(dict(re74=a,re75=b,re78=y,cambio=y-b)[variable])
n,m = len(t),len(c)
diferencia = mean(t)-mean(c)
v = ((n-1)*variance(t)+(m-1)*variance(c))/(n+m-2)
se = ((1/n+1/m)*v if metodo=='comun' else variance(t)/n+variance(c)/m)**0.5
print(mean(t),mean(c),diferencia,se,diferencia-1.96*se,diferencia+1.96*se)`,
`variable <- "${variable}"
metodo <- "${metodo}"
d$cambio <- d$re78-d$re75
y <- d[[variable]]
t <- y[d$grupo==1]
c0 <- y[d$grupo==0]
b <- mean(t)-mean(c0)
se <- t.test(t,c0,var.equal=(metodo=="comun"))$stderr
cat(mean(t),mean(c0),b,se,b-1.96*se,b+1.96*se,"\\n")`);
}

function pib(fecha,minimo){
  const {csv}=revisiones(fecha,minimo);
  return programa("INE, corte "+fecha+". Tasas en porcentaje y errores en puntos porcentuales.",csv,"pares media_revision evaluados MAE_cero MAE_media",
`from statistics import mean
m = ${minimo}
avance, panel = {}, []
for t,fecha,tipo,v in datos:
    if tipo=='Avance':
        avance[t] = (fecha,float(v))
    elif tipo=='Segunda':
        dia,x = avance[t]
        panel.append((dia,fecha,float(v)-x))
errores = []
for dia,fecha,r in panel:
    anteriores = [z for _,f,z in panel if f < dia]
    if len(anteriores)>=m:
        errores.append((abs(r),abs(r-mean(anteriores))))
print(len(panel), mean(z for _,_,z in panel) if panel else 'NA', len(errores),
      *([mean(col) for col in zip(*errores)] if errores else ['NA','NA']))`,
`m <- ${minimo}
a <- subset(d,serie=="Avance")
b <- subset(d,serie=="Segunda")
k <- match(b$trimestre,a$trimestre)
r <- b$tasa_pct-a$tasa_pct[k]
e0 <- e1 <- numeric()
for (i in seq_along(r)) {
  prev <- r[b$fecha<a$fecha[k[i]]]
  if (length(prev)>=m) {
    e0 <- c(e0,abs(r[i]))
    e1 <- c(e1,abs(r[i]-mean(prev)))
  }
}
promedio <- function(x) if (length(x)) mean(x) else NA_real_
cat(length(r),promedio(r),length(e0),promedio(e0),promedio(e1),"\\n")`);
}
export const programas={minimo:card,formacion:dw,pib,nowcasting:replicaNowcasting};
