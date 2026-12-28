import {cierre,descomponer,periodosComunes,edicionLocal,inicial} from "./cierre.js";
import {numero} from "./practica.js";

// Un solo ejercicio, dos ediciones del mismo índice, sin mezclar bases.
export const periodoExamen="2026T3";
export const preguntas=[
  ["Crecimiento trimestral del PIB en el avance (%)","Compara el índice de T3 y el de T2 de octubre."],
  ["Crecimiento trimestral del PIB en la segunda edición (%)","Usa los dos índices de diciembre."],
  ["Revisión del crecimiento trimestral (pp)","Resta la primera tasa a la segunda sin redondearlas."],
  ["Cambio trimestral del PIB por hora en diciembre (%)","Compara volumen / horas en T3 y T2."],
  ["Cambio interanual de D.1 por ETC asalariado en diciembre (%)","Compara D.1 / ETC asalariados con el mismo trimestre de hace un año."],
  ["Error de la previsión del 0,50 % frente al avance (pp)","Usa la convención observado menos previsto y toma el avance como objetivo."]
];
export const criterios=[
  "Identifico qué parte de la diferencia con el dato de diciembre procede de la revisión.",
  "Distingo el PIB por hora del conjunto de la economía de la remuneración por puesto equivalente asalariado.",
  "Identifico la frecuencia y las unidades de cada variación.",
  "Explico por qué los cocientes agregados no demuestran una relación causal."
];
export function corregirIntegrador(valores){
  const a=cierre(inicial.datos,periodoExamen),b=cierre(edicionLocal.datos,periodoExamen);
  const metas=[a.pib,b.pib,b.pib-a.pib,b.productividad,b.remuneracion,a.pib-.5];
  return metas.map((meta,i)=>{
    const entrada=numero(valores[i]);
    return {meta,acierto:entrada!==null&&Math.abs(entrada-meta)<=.005000001};
  });
}
export function muestraRevisiones(){
  const a=inicial.datos,b=edicionLocal.datos;
  return periodosComunes(a,b).map(periodo=>({periodo,...descomponer(a,b,periodo)}));
}
export function resumenRevisiones(muestra){
  if(!muestra.length)return null;
  const media=fn=>muestra.reduce((s,d)=>s+fn(d),0)/muestra.length;
  return {n:muestra.length,media:media(d=>d.revision),absoluta:media(d=>Math.abs(d.revision)),
    compensadas:muestra.filter(d=>d.base*d.cierre<0).length,
    maximo:muestra.reduce((a,b)=>Math.abs(a.revision)>=Math.abs(b.revision)?a:b)};
}
