import {archivo} from "./avanzado/mesaPIB.js";
import {programa} from "./avanzado/programa.js";
import {aFecha} from "./ediciones.js";

export const magnitudes={
  pib:"PIB en volumen",horas:"Horas trabajadas",productividad:"PIB por hora (aprox.)",
  nacional:"Demanda nacional",exterior:"Demanda exterior"
};
const porPeriodo=new Map(archivo.map(x=>[x.periodo,x]));
const tasa=(g,h)=>100*(g-h)/(100+h);
const valor=(k,g,h,n,e)=>({pib:g,horas:h,productividad:tasa(g,h),nacional:n,exterior:e})[k];
const media=a=>a.reduce((s,x)=>s+x,0)/a.length;
const decima=(b,a)=>Math.round(1000*(b/a-1))/10;

function recalcular(c,periodo,k){
  const i=c.datos.findIndex(x=>x.periodo===periodo);
  if(i<1)return null;
  const b=c.datos[i],a=c.datos[i-1];
  return valor(k,decima(b.volumen,a.volumen),decima(b.horas,a.horas))??null;
}

export function triangulo(fecha,k){
  const {disponibles,notas}=aFecha(fecha);
  const aporte=["nacional","exterior"].includes(k);
  const fechas=notas.flatMap(x=>x.fin?[x.inicio,x.fin]:[x.inicio]);
  const filas=notas.map(x=>{
    const f=porPeriodo.get(x.periodo);
    const avance=valor(k,x.avance,f.h1,f.n1,f.e1);
    const segunda=x.fin?valor(k,x.segunda,f.h2,f.n2,f.e2):null;
    const celdas={[x.inicio]:avance};
    if(x.fin)celdas[x.fin]=segunda;
    if(!aporte&&x.fin)for(const c of disponibles){
      if(c.fecha>x.fin)celdas[c.fecha]=recalcular(c,x.periodo,k);
    }
    const revision=x.fin?Number((segunda-avance).toFixed(12)):null;
    return {...x,avance,segunda,celdas,revision};
  });
  const pares=filas.filter(f=>f.fin),v=pares.map(f=>f.revision);
  const resumen=v.length?{
    media:media(v),absoluta:media(v.map(Math.abs)),rms:Math.sqrt(media(v.map(r=>r*r))),
    maximo:Math.max(...v.map(Math.abs))
  }:null;
  return {filas,fechas,n:v.length,resumen,unidad:aporte?"pp":"%"};
}

export function replicarTriangulo(fecha,k){
  const {filas}=triangulo(fecha,k);
  const pares=filas.filter(x=>x.fin);
  if(!pares.length)return null;
  const csv=["periodo,fecha_avance,avance,fecha_segunda,segunda,fuente_avance,fuente_segunda",
    ...pares.map(x=>[x.periodo,x.inicio,x.avance,x.fin,x.segunda,x.url,x.enlace].join(","))].join("\n");
  return programa("INE · CNTR · "+magnitudes[k]+" · "+fecha,csv,"Pares MR MAR RMS (pp)",
    `from math import sqrt
rev = [float(f[4]) - float(f[2]) for f in datos]
n = len(rev)
print(n, sum(rev)/n, sum(map(abs,rev))/n, sqrt(sum(x*x for x in rev)/n))`,
    `rev <- d$segunda - d$avance
cat(length(rev), mean(rev), mean(abs(rev)), sqrt(mean(rev^2)), "\\n")`);
}
