import {validaTaller,baseTaller} from "./opcionesTaller.js";
import {revisiones} from "./avanzado/datos31.js";
import {formacion} from "./datos/replicas.js";
import {escuelas,universo} from "./datos/escuelas.js";
import {archivo,fuentes} from "./avanzado/mesaPIB.js";
import {programa} from "./avanzado/programa.js";

const filas=csv=>csv.split("\n").slice(1).map(l=>l.split(","));
const suma=a=>a.reduce((s,x)=>s+x,0);
const media=a=>suma(a)/a.length;
const varianza=a=>{const m=media(a);return suma(a.map(y=>(y-m)**2))/(a.length-1);};
const nsw=filas(formacion).map(f=>f.map(Number));
const escuelasAPI=filas(escuelas);
const tipos=["E","H","M"];
const N=suma(tipos.map(k=>universo[k]));
// La mesa del PIB recoge tasas trimestrales. Aquí usamos tasas interanuales del bloque 31.
export const edicionesHoras=["2024T2","2024T3"].map(periodo=>{
  const f=archivo.find(x=>x.periodo===periodo);
  const {valores:[,,h1,h2]}=revisiones.find(r=>r.trimestre===f.periodo.at(-1)+"T"+f.periodo.slice(2,4));
  return {...f,h1,h2};
});
export function taller(id,config=baseTaller[id]){
  if(!validaTaller(id,config.join("|")))throw Error("Configuración fuera del diseño");
  return id==="anticipacion"?causal(...config):precision(...config);
}
function causal(a,p){
  const t=nsw.filter(f=>f[0]===1),c=nsw.filter(f=>f[0]===0);
  const omitidos=Math.floor(t.length*p/100);
  const final=t.map(f=>f[3]).sort((x,y)=>x-y).slice(0,t.length-omitidos);
  const medias=[1,2,3].map(i=>{
    const original=media(t.map(f=>f[i]));
    const control=media(c.map(f=>f[i]));
    const trat=i===3?media(final):original+(i===2?a:0);
    return {original,control,trat,brecha:trat-control,base:original-control};
  });
  const [x,y,z]=medias,placebo=y.brecha-x.brecha,estimacion=z.brecha-y.brecha;
  const referencia=z.base-y.base,seleccion=z.brecha-z.base;
  const valores=[placebo,estimacion,referencia,seleccion,final.length];
  const archivos=programa("NSW RE74. USD de 1982. Anticipación y pérdida selectiva simuladas.",formacion,"placebo did referencia seleccion n_final",
`from statistics import mean
filas = [list(map(float,f)) for f in datos]
t, c = [[f for f in filas if f[0]==g] for g in [1,0]]
def brecha(j):
    return mean(f[j] for f in t) - mean(f[j] for f in c)
n = len(t) - len(t)*${p}//100
post = sorted(f[3] for f in t)[:n]
base = brecha(2) + ${a}
final = mean(post) - mean(f[3] for f in c)
print(base-brecha(1),final-base,brecha(3)-brecha(2),final-brecha(3),n)`,
`t <- d[d$grupo==1,]
c0 <- d[d$grupo==0,]
b <- colMeans(t[2:4])-colMeans(c0[2:4])
n <- nrow(t)-floor(nrow(t)*${p}/100)
post <- mean(head(sort(t$re78),n))-mean(c0$re78)
base <- b[2]+${a}
cat(base-b[1],post-base,b[3]-b[2],post-b[3],n,"\\n")`);
  return {medias,omitidos,valores,archivos,metodo:`Anticipación +${a} USD en 1975 · ${omitidos} ausencias simuladas en 1978`};
}
function precision(anio,calibrar,k){
  const campo=anio===2000?"api00":"api99",j=anio===2000?1:2;
  const ys=escuelasAPI.map(f=>+f[j]),n=ys.length;
  const grupos=tipos.map(tipo=>{
    const x=escuelasAPI.filter(f=>f[0]===tipo).map(f=>+f[j]),m=universo[tipo];
    return {tipo,m,n:x.length,media:media(x),peso:calibrar?m/x.length:N/n,
      v:(m/N)**2*(1-x.length/m)*varianza(x)/x.length};
  });
  const estimacion=calibrar?suma(grupos.map(g=>g.m*g.media))/N:media(ys);
  const ee=Math.sqrt(calibrar?suma(grupos.map(g=>g.v)):(1-n/N)*varianza(ys)/n);
  const verdad=universo[campo]/N;
  const f=edicionesHoras[k],revision=+(f.h2-f.h1).toFixed(10);
  const valores=[estimacion,ee,estimacion-1.96*ee,estimacion+1.96*ee,estimacion-verdad,revision];
  const archivos=programa("survey, apisrs y apipop. API por escuela. INE, CNTR "+f.periodo+", horas interanuales en %.",escuelas,"media ee inferior superior error_observado revision_pp",
`from statistics import mean, variance
M = ${JSON.stringify(Object.fromEntries(tipos.map(t=>[t,universo[t]])))}
N = sum(M.values())
filas = [(f[0], float(f[${j}])) for f in datos]
grupos = [(M[t],[y for s,y in filas if s==t]) for t in M] if ${calibrar?"True":"False"} else [(N,[y for s,y in filas])]
est = sum(m*mean(x) for m,x in grupos)/N
ee = sum((m/N)**2*(1-len(x)/m)*variance(x)/len(x) for m,x in grupos)**0.5
avance, segunda = ${f.h1}, ${f.h2}
print(est,ee,est-1.96*ee,est+1.96*ee,est-${universo[campo]}/N,round(segunda-avance,10))`,
`M <- c(E=${universo.E},H=${universo.H},M=${universo.M})
N <- sum(M)
y <- d$${campo}
if (${calibrar?"TRUE":"FALSE"}) {
  grupos <- split(y,d$stype)
  n <- lengths(grupos)
  est <- sum(M[names(grupos)]*sapply(grupos,mean))/N
  w <- M[names(grupos)]/N
  ee <- sqrt(sum(w^2*(1/n-1/(w*N))*sapply(grupos,var)))
} else {
  est <- mean(y)
  ee <- sqrt(var(y)*(1/length(y)-1/N))
}
revision <- round(${f.h2}-${f.h1},10)
cat(est,ee,est-1.96*ee,est+1.96*ee,est-${universo[campo]}/N,revision,"\\n")`);
  return {valores,archivos,grupos,verdad,f,urls:fuentes(f).slice(2),metodo:`API ${anio} · ${calibrar?"Postestratificación":"Muestreo simple"} · Horas de la CNTR ${f.periodo} · ${f.fechaAvance} y ${f.fechaPosterior}`};
}
