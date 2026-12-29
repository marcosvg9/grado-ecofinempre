import {circulante} from "./circulante.js";
import {muestraRevisiones,resumenRevisiones} from "./integrador.js";
import {edicionLocal,inicial} from "./cierre.js";
import {periodos,publicado,ramas} from "./conciliacion.js";
import horas from "./datos/horasRamas.js";
import {formacion} from "./datos/replicas.js";
import {indices} from "./avanzado/datos26.js";
import {estimarPeso} from "./avanzado/proyectos34.js";
import {programa} from "./avanzado/programa.js";

const csv=filas=>filas.map(f=>f.join(",")).join("\n");
const suma=a=>a.reduce((s,x)=>s+x,0);
const media=a=>suma(a)/a.length;
const desv=a=>{const m=media(a);return Math.sqrt(suma(a.map(x=>(x-m)**2))/(a.length-1));};

function pib(alt){
  const todas=muestraRevisiones(),max=resumenRevisiones(todas).maximo.periodo;
  const filas=todas.filter(d=>!alt||d.periodo!==max);
  const r=resumenRevisiones(filas);
  const par=(d,p)=>{const i=d.findIndex(x=>x.periodo===p);return [d[i-1].volumen,d[i].volumen];};
  const datos=csv([["trimestre","oct0","oct1","dic0","dic1"],...todas.map(({periodo:p})=>[p,...par(inicial.datos,p),...par(edicionLocal.datos,p)])]);
  const archivos=programa("INE, CNTR 67822. Octubre y diciembre de 2026. Tasas en puntos porcentuales.",datos,"n media absoluta compensadas",
`filas = []
for t, *valores in datos:
    a, b, c, d = map(float, valores)
    cierre = 50 * ((d/a-b/a) + (d/c-b/c))
    base = 50 * ((b/c-b/a) + (d/c-d/a))
    revision = 100 * (d/c-b/a)
    assert abs(cierre+base-revision) < 1e-9
    filas.append((revision, cierre*base < 0))
if ${alt?"True":"False"}:
    filas.remove(max(filas, key=lambda x: abs(x[0])))
n = len(filas)
print(n, sum(x for x,_ in filas)/n, sum(abs(x) for x,_ in filas)/n, sum(v for _,v in filas))`,
`cierre <- with(d, 50*((dic1/oct0-oct1/oct0)+(dic1/dic0-oct1/dic0)))
base <- with(d, 50*((oct1/dic0-oct1/oct0)+(dic1/dic0-dic1/oct0)))
rev <- with(d, 100*(dic1/dic0-oct1/oct0))
stopifnot(max(abs(cierre+base-rev)) < 1e-9)
i <- seq_along(rev)
if (${alt?"TRUE":"FALSE"}) i <- i[-which.max(abs(rev))]
cat(length(i), mean(rev[i]), mean(abs(rev[i])), sum(cierre[i]*base[i]<0), "\\n")`);
  return {archivos,valores:[r.n,r.media,r.absoluta,r.compensadas],
    tabla:[["Trimestre","Cierre (pp)","Base (pp)","Revisión (pp)"],...filas.map(d=>[d.periodo,d.cierre,d.base,d.revision])]};
}

function rentas(alt){
  const filas=periodos.flatMap((p,i)=>ramas.map((_,j)=>[p,j+1,publicado[j][i],horas[j][i]]));
  const anio=k=>{
    const tot=serie=>suma(serie.slice(4*k,4*k+4));
    const h=horas.map(tot),d=publicado.map(tot);
    return h.map((x,j)=>({w:x/suma(h),r:1000*d[j]/x}));
  };
  const x=anio(alt?1:0),y=anio(2);
  const tabla=x.map((a,j)=>{
    const b=y[j],dentro=(a.w+b.w)*(b.r-a.r)/2,comp=(a.r+b.r)*(b.w-a.w)/2;
    return [ramas[j],dentro,comp,dentro+comp];
  });
  const nivel=v=>suma(v.map(f=>f.w*f.r));
  const datos=csv([["periodo","rama","d1","horas"],...filas]);
  const archivos=programa("INE, CNTR 67825 y 67827. D.1 en millones, horas asalariadas en miles. Euros por hora.",datos,"inicio final dentro composicion",
`filas = list(datos)
def anual(ano):
    importes, horas = [], []
    for j in range(1,5):
        grupo = [f for f in filas if f[0][:4]==str(ano) and int(f[1])==j]
        assert len(grupo)==4
        importes.append(sum(float(f[2]) for f in grupo))
        horas.append(sum(float(f[3]) for f in grupo))
    return [(h/sum(horas), 1000*d/h) for d,h in zip(importes,horas)]
x, y = anual(${alt?2024:2023}), anual(2025)
def nivel(v):
    return sum(w*r for w,r in v)
dentro = sum((a+b)*(s-r)/2 for (a,r),(b,s) in zip(x,y))
comp = sum((r+s)*(b-a)/2 for (a,r),(b,s) in zip(x,y))
assert abs(nivel(y)-nivel(x)-dentro-comp)<1e-9
print(nivel(x), nivel(y), dentro, comp)`,
`anual <- function(ano) {
  z <- d[substr(d$periodo,1,4)==ano,]
  stopifnot(all(table(z$rama)==4))
  a <- aggregate(cbind(d1,horas)~rama, z, sum)
  data.frame(w=a$horas/sum(a$horas), r=1000*a$d1/a$horas)
}
x <- anual(${alt?2024:2023})
y <- anual(2025)
nivel <- function(v) sum(v$w*v$r)
dentro <- sum((x$w+y$w)*(y$r-x$r)/2)
comp <- sum((x$r+y$r)*(y$w-x$w)/2)
stopifnot(abs(nivel(y)-nivel(x)-dentro-comp)<1e-9)
cat(nivel(x), nivel(y), dentro, comp, "\\n")`);
  return {archivos,valores:[nivel(x),nivel(y),suma(tabla.map(f=>f[1])),suma(tabla.map(f=>f[2]))],
    tabla:[["Rama","Dentro (€/h)","Composición (€/h)","Cambio (€/h)"],...tabla]};
}

function empleo(alt){
  const datos=formacion.trim().split("\n").slice(1).map(l=>l.split(",").map(Number));
  const grupos=[1,0].map(g=>datos.filter(f=>f[0]===g).map(f=>f[3]-(alt?f[2]:0)));
  const [a,b]=grupos,efecto=media(a)-media(b),ee=Math.sqrt(suma(grupos.map(v=>desv(v)**2/v.length)));
  const archivos=programa("NSW, muestra RE74 de Dehejia y Wahba. USD de 1982. Aproximación normal.",formacion,"diferencia error_estandar inferior superior",
`from statistics import mean, variance
grupo = [[], []]
for g, re74, re75, re78 in datos:
    grupo[int(g)].append(float(re78)${alt?" - float(re75)":""})
dif = mean(grupo[1])-mean(grupo[0])
ee = sum(variance(v)/len(v) for v in grupo)**0.5
print(dif, ee, dif-1.96*ee, dif+1.96*ee)`,
`y <- d$re78${alt?" - d$re75":""}
x <- split(y, d$grupo)
dif <- mean(x[["1"]])-mean(x[["0"]])
ee <- sqrt(sum(sapply(x, function(v) var(v)/length(v))))
cat(dif, ee, dif-1.96*ee, dif+1.96*ee, "\\n")`);
  return {archivos,valores:[efecto,ee,efecto-1.96*ee,efecto+1.96*ee],
    tabla:[["Grupo","Personas","Media ($)","Desviación ($)"],...grupos.map((v,i)=>[i?"Control":"Tratamiento",String(v.length),media(v),desv(v)])]};
}

function cartera(alt){
  const n=alt?100:300;
  const filas=indices.slice(-401).map(f=>[f.sesion,f.dax,f.cac]);
  const w=estimarPeso(filas.slice(300-n,301));
  function riesgo(peso){
    const v=filas.slice(301).map(([,a,b],i)=>peso*(a/filas[i+300][1]-1)+(1-peso)*(b/filas[i+300][2]-1));
    return [100*peso,100*Math.sqrt(252)*desv(v),-100*media([...v].sort((a,b)=>a-b).slice(0,5))];
  }
  const minimo=riesgo(w),base=riesgo(.5);
  const archivos=programa("EuStockMarkets, sesiones 1460 a 1860. Mínima varianza frente a 50/50. Porcentajes y pp.",csv([["sesion","dax","cac"],...filas]),"peso_DAX vol_anual diferencial_vol diferencial_ES",
`from statistics import variance, stdev, mean
from math import sqrt
p = [(float(a),float(b)) for _,a,b in datos]
r = [(c/a-1,d/b-1) for (a,b),(c,d) in zip(p,p[1:])]
m = r[300-${n}:300]
a, b = zip(*m)
dif = [x-y for x,y in m]
w = max(0, min(1, (variance(b)-variance(a)+variance(dif))/(2*variance(dif))))
def riesgo(peso):
    v = [peso*x+(1-peso)*y for x,y in r[300:]]
    return 100*sqrt(252)*stdev(v), -100*mean(sorted(v)[:5])
vol, es = riesgo(w)
v0, e0 = riesgo(0.5)
print(100*w, vol, vol-v0, es-e0)`,
`r <- cbind(diff(d$dax)/head(d$dax,-1), diff(d$cac)/head(d$cac,-1))
m <- r[(301-${n}):300,]
w <- max(0,min(1,(var(m[,2])-cov(m[,1],m[,2]))/var(m[,1]-m[,2])))
riesgo <- function(peso){
  v <- drop(r[301:400,] %*% c(peso,1-peso))
  c(100*sqrt(252)*sd(v), -100*mean(sort(v)[1:5]))
}
a <- riesgo(w)
cat(100*w, a[1], a-riesgo(0.5), "\\n")`);
  return {archivos,valores:[minimo[0],minimo[1],minimo[1]-base[1],minimo[2]-base[2]],
    tabla:[["Regla","Peso DAX (%)","Volatilidad anual (%)","ES diario (%)"],["Mínima varianza",...minimo],["50/50",...base]]};
}

const calculos={circulante,pib,rentas,formacion:empleo,cartera};
export function analizar(id,alternativa=false){
  return calculos[id](alternativa);
}
