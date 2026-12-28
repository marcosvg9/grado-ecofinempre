import {bruta,ajustes} from "./datos/ajustes.js";
import {programa} from "./avanzado/programa.js";

export const calendarios=["Sin regresores de calendario","Laborables y bisiesto","Laborables, bisiesto y Pascua"];
export const periodo=i=>2002+Math.floor(i/4)+"T"+(1+i%4);
const tasa=(a,b)=>100*(b/a-1);
const media=x=>x.reduce((s,v)=>s+v,0)/x.length;
const registro=(i,modo)=>ajustes[27*modo+i];

export function estacional(cal=2,auto=1,h=4){
  if(![0,1,2].includes(cal)||![0,1].includes(auto)||![1,2,4].includes(h))throw Error("Ajuste inválido");
  const modo=cal+3*auto;
  // Los 23 trimestres comunes permiten comparar los tres horizontes.
  const filas=Array.from({length:23},(_,i)=>{
    const j=i+72,a=registro(i,modo),b=registro(i+h,modo);
    const x=[bruta[j-1],bruta[j],a[5],a[6],b[5-h],b[6-h]];
    const [bruto,inicial,final]=[0,2,4].map(k=>tasa(x[k],x[k+1]));
    const alternativas=calendarios.map((_,c)=>{
      const v=registro(i,3*auto+c);
      return tasa(v[5],v[6]);
    });
    return {t:periodo(j),fin:periodo(j+h),x,bruto,inicial,final,revision:final-inicial,alternativas,antes:a[0],despues:b[0]};
  });
  const cambios=filas.map(f=>f.revision);
  const resumen=[media(cambios),media(cambios.map(Math.abs)),Math.sqrt(media(cambios.map(x=>x*x))),Math.max(...cambios.map(Math.abs))];
  const csv=["objetivo,corte,bruta_ant,bruta,sa0_ant,sa0,sah_ant,sah,atipicos0,atipicosh",...filas.map(f=>[f.t,f.fin,...f.x,f.antes,f.despues].join(","))].join("\n");
  return {cal,auto,h,filas,resumen,csv};
}
export function replicaAjuste(r){
  return programa("CNTR7857 · Niveles en miles de horas. Salidas TRAMO-SEATS de JDemetra+ 2.2.6. "+calendarios[r.cal]+", detección "+(r.auto?"activa":"inactiva")+", horizonte "+r.h+".",
    r.csv,"media media_absoluta raiz_media_cuadratica maxima_absoluta "+r.filas.map(f=>"rev_"+f.t).join(" "),
`from statistics import mean
from math import sqrt
# Tasas del mismo trimestre, con numerador y denominador de cada corte.
def tasa(a,b):
    return 100*(float(b)/float(a)-1)
rev = [tasa(z[6],z[7])-tasa(z[4],z[5]) for z in datos]
print(mean(rev),mean(map(abs,rev)),sqrt(mean(x*x for x in rev)),max(map(abs,rev)),*rev)`,
`tasa <- function(a,b) 100*(b/a-1)
rev <- with(d,tasa(sah_ant,sah)-tasa(sa0_ant,sa0))
cat(mean(rev),mean(abs(rev)),sqrt(mean(rev^2)),max(abs(rev)),rev,"\\n")`);
}
