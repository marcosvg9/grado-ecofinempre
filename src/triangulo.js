import anexos from "./datos/anexosCNTR.js";
import {archivo} from "./avanzado/mesaPIB.js";
import {programa} from "./avanzado/programa.js";
import {aFecha} from "./ediciones.js";

// Orden de extracción documentado en herramientas/anexos-cntr.py.
const columnas=["pib","horas","etc","d1","prodHora","nacional","pibA","horasA","etcA","d1A","prodHoraA"];
export const magnitudes={
  pib:"PIB en volumen",horas:"Horas trabajadas",etc:"Puestos ETC totales",d1:"D.1 a precios corrientes",
  prodHora:"PIB por hora publicado",productividad:"PIB por hora (aprox.)",nacional:"Demanda nacional",exterior:"Demanda exterior",
  pibA:"PIB en volumen · interanual",horasA:"Horas · interanual",etcA:"ETC totales · interanual",
  d1A:"D.1 · interanual",asalA:"ETC asalariados · interanual",mediaA:"D.1 por ETC asalariado · interanual",
  prodHoraA:"PIB por hora publicado · interanual"
};
const media=a=>a.reduce((s,x)=>s+x,0)/a.length;
const ficha=new Map(anexos.map(e=>[e.fecha,e]));
export const edicion=fecha=>ficha.get(fecha);
export const soloNota=k=>["exterior","asalA","mediaA"].includes(k);
function dato(e,t,k){
  const v=e.datos[t];
  if(!v)return null;
  if(k==="productividad")return 100*(v[0]-v[1])/(100+v[1]);
  if(!soloNota(k))return v[columnas.indexOf(k)];
  if(t!==e.objetivo)return null;
  if(k==="exterior"){
    const f=archivo.find(x=>x.periodo===t);
    return e.fecha===f.fechaAvance?f.e1:f.e2;
  }
  return k==="asalA"?e.asal:e.media;
}
export function triangulo(fecha,k){
  const {notas}=aFecha(fecha);
  const aporte=["nacional","exterior"].includes(k);
  const fechas=notas.flatMap(x=>x.fin?[x.inicio,x.fin]:[x.inicio]);
  const filas=notas.map(x=>{
    const celdas={};
    for(const d of fechas){
      if(d<x.inicio)continue;
      const v=dato(edicion(d),x.periodo,k);
      if(v!=null)celdas[d]=v;
    }
    const avance=celdas[x.inicio],segunda=celdas[x.fin]??null;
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
