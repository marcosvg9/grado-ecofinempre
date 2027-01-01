import csv from "./cicloUSA.js";
import {entrenar,evaluar,meses,pythonCiclo,rCiclo} from "./ciclo.js";
import {programa} from "./programa.js";
import {fmt} from "./comun.js";

export const costes=[1,2,5,10];
export const umbralSahm=0.5;
export const nombreRegla=([h,n,p])=>h+" m · "+fmt((n-1)/2,1)+" · "+p+" m";
const inicio="2007-01",corte="2020-01";

// UNRATE está en décimas de punto. La diferencia de sumas evita errores en el umbral exacto.
export function sahm(serie){
  const sumas=serie.map((_,j)=>j<2?null:[j-2,j-1,j].reduce((s,k)=>s+Math.round(10*serie[k].u),0));
  return sumas.map((s,i)=>{
    if(i<14)return null;
    const min=Math.min(...sumas.slice(i-12,i));
    return {media:s/30,minimo:min/30,brecha:(s-min)/30,aviso:+(s-min>=15)};
  });
}
function medir(filas,coste){
  let vp=0,fp=0,fn=0,vn=0;
  for(const [,,a,y] of filas){
    if(y){if(a)vp++;else fn++;}
    else if(a)fp++;else vn++;
  }
  return {vp,fp,fn,vn,perdida:fp+coste*fn};
}
const vector=r=>[r.vp,r.fp,r.fn,r.vn,r.perdida];

export function seleccionar(coste,serie=meses){
  // La ventana de selección se corta físicamente antes de estimar los tres modelos.
  const desarrollo=serie.filter(f=>f.mes<corte);
  const candidatas=[];
  for(const h of [1,3,6]){
    const ajuste=entrenar(h,desarrollo);
    for(const n of [0,1,2])for(const p of [1,2]){
      const regla=[h,n,p];
      const {filas}=evaluar([...regla,2007],ajuste);
      candidatas.push({regla,...medir(filas,coste)});
    }
  }
  return candidatas.sort((a,b)=>a.perdida-b.perdida||a.fn-b.fn);
}

export function comparar(coste,serie=meses){
  const candidatas=seleccionar(coste,serie);
  const {regla}=candidatas[0];
  const modelo=evaluar([...regla,2007],entrenar(regla[0],serie)).filas;
  const calculos=sahm(serie);
  const datos=serie.map((f,i)=>({...f,...calculos[i]})).filter(f=>f.mes>=inicio)
    .map((f,i)=>({...f,modelo:modelo[i][2],tiempoReal:+(f.original>=umbralSahm)}));
  const metodos=[["Modelo elegido",f=>f.modelo],["Sahm revisada",f=>f.aviso],
    ["Sahm en tiempo real",f=>f.tiempoReal],["Nunca avisar",()=>0]];
  const periodos=[datos.filter(f=>f.mes<corte),datos.filter(f=>f.mes>=corte)].map(tramo=>{
    const episodio=tramo.filter(f=>f.y);
    return metodos.map(([nombre,alerta])=>{
      const retraso=episodio.findIndex(alerta);
      const resultados=medir(tramo.map(f=>[f.mes,null,alerta(f),f.y]),coste);
      return {nombre,...resultados,retraso,primera:episodio[retraso]?.mes??"Sin aviso"};
    });
  });
  const cambios=datos.filter(f=>f.aviso!==f.tiempoReal);
  return {regla,candidatas,datos,periodos,cambios,coste,
    vector:[...regla,...periodos.flatMap(filas=>filas.flatMap(r=>[...vector(r),r.retraso])),
      cambios.length,...candidatas.map(f=>f.perdida),...datos.flatMap(f=>[f.modelo,f.aviso,f.tiempoReal])],
    csv:"mes,usrec,aviso_modelo,paro_media3,minimo_previo12,sahm_revisada,sahm_tiempo_real,aviso_revisado,aviso_tiempo_real\n"+
      datos.map(f=>[f.mes,f.y,f.modelo,f.media,f.minimo,f.brecha,f.original,f.aviso,f.tiempoReal].join(",")).join("\n")};
}

export const titulos=["Selección · 2007–2019","Prueba · 2020–2024"];
export function tablasComparacion(r){
  return r.periodos.map((metodos,i)=>({titulo:titulos[i],cab:["Regla","Meses detectados","Falsas alarmas","Omisiones","Coste","Primer aviso dentro"],
    filas:metodos.map(m=>[m.nombre,m.vp+" de "+(m.vp+m.fn),m.fp,m.fn,m.perdida,m.primera])}));
}
export const metodoComparacion=[
  "Se comparan 18 combinaciones de cambios a 1, 3 o 6 meses, umbrales de −0,5, 0 o 0,5 y persistencias de uno o dos meses. Los centros y la escala usan 1990–2006. Se elige el menor coste de 2007–2019. En caso de empate se prefieren menos omisiones y después el primer horizonte, umbral y persistencia en orden ascendente.",
  "La regla de Sahm se activa cuando la media del paro de los últimos tres meses supera en al menos 0,50 puntos porcentuales el mínimo de las doce medias anteriores. Se reconstruye con UNRATE y se contrasta con SAHMCURRENT. SAHMREALTIME utiliza el historial de paro conocido entonces.",
  "Sahm señala el inicio de una recesión. Contar cada mes por encima del umbral como aviso es una convención para comparar reglas. Puede penalizar señales que persisten durante la recuperación. El primer aviso dentro del episodio mide otra dimensión, el retraso.",
  "La prueba incluye una sola recesión de dos meses y utiliza series revisadas para el modelo de dos variables. El mes de referencia puede preceder a la publicación. La comparación separa periodos, pero solo SAHMREALTIME reproduce la información contemporánea del paro."
];

export function replicaValidacion(coste){
  return programa("Estados Unidos · FRED · UNRATE, INDPRO, USREC, Claudia Sahm (SAHMCURRENT y SAHMREALTIME)",
    csv,"h nivel persistencia | VP FP FN VN coste retraso (4 reglas por periodo) | cambios | 18 costes | avisos mensuales",
`${pythonCiclo}
from itertools import product
coste = ${coste}
# Índices desde enero de 2007. Las reglas se ordenan sin etiquetas de 2020 en adelante.
muestra = [i for i,f in enumerate(filas) if f[0]>="2007-01"]
desarrollo = [i for i in muestra if filas[i][0]<"2020-01"]
prueba = [i for i in muestra if filas[i][0]>="2020-01"]
def medir(a,idx):
    m = [0]*4
    episodio = [i for i in idx if int(filas[i][3])]
    for i in idx: m[3-2*a[i]-int(filas[i][3])] += 1
    retraso = next((j for j,i in enumerate(episodio) if a[i]),-1)
    return m+[m[1]+coste*m[2],retraso]
def avisos(regla):
    return [0]*12+evaluar(*regla,2007,mensual=True)
candidatas = []
for r in product([1,3,6],[0,1,2],[1,2]):
    m = medir(avisos(r),desarrollo)
    candidatas.append((m[4],m[2],r))
candidatas.sort()
regla = candidatas[0][2]
modelo = avisos(regla)
medias = [0,0]+[mean(u[i-2:i+1]) for i in range(2,len(u))]
rev = [0]*len(u)
rt = [int(float(f[5])>=.5) for f in filas]
for i in muestra:
    brecha = medias[i]-min(medias[i-12:i])
    assert abs(brecha-float(filas[i][4]))<.005
    rev[i] = int(brecha>=.5-1e-10)
resultados = list(regla)
for tramo in [desarrollo,prueba]:
    for a in [modelo,rev,rt,[0]*len(u)]: resultados.extend(medir(a,tramo))
resultados.append(sum(rev[i]!=rt[i] for i in muestra))
resultados.extend(c[0] for c in candidatas)
for i in muestra: resultados.extend([modelo[i],rev[i],rt[i]])
print(*resultados)`,
`${rCiclo}
coste <- ${coste}
muestra <- which(d$mes>="2007-01")
desarrollo <- muestra[d$mes[muestra]<"2020-01"]
prueba <- setdiff(muestra,desarrollo)
medir <- function(a,idx){
  y <- d$recesion[idx]
  m <- tabulate(4-2*a[idx]-y,4)
  retraso <- match(1,a[idx][y==1],nomatch=0)-1
  c(m,m[2]+coste*m[3],retraso)
}
avisos <- function(r) c(rep(0,12),evaluar(r[1],r[2],r[3],2007,TRUE))
reglas <- as.matrix(expand.grid(p=1:2,n=0:2,h=c(1,3,6))[,3:1])
res <- t(apply(reglas,1,function(r) medir(avisos(r),desarrollo)))
orden <- order(res[,5],res[,3],reglas[,1],reglas[,2],reglas[,3])
regla <- reglas[orden[1],]
modelo <- avisos(regla)
medias <- as.numeric(stats::filter(d$paro,rep(1/3,3),sides=1))
brecha <- sapply(muestra,function(i) medias[i]-min(medias[(i-12):(i-1)]))
stopifnot(max(abs(brecha-d$sahm_revisada[muestra]))<.005)
rev <- numeric(nrow(d))
rev[muestra] <- as.integer(brecha>=.5-1e-10)
rt <- as.integer(d$sahm_tiempo_real>=.5)
salida <- regla
for(idx in list(desarrollo,prueba))
  for(a in list(modelo,rev,rt,numeric(nrow(d)))) salida <- c(salida,medir(a,idx))
cat(salida,sum(rev[muestra]!=rt[muestra]),res[orden,5],
    as.vector(rbind(modelo,rev,rt)[,muestra]),"\\n")`);
}
