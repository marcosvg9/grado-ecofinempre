import {CNTR, CNTR_OCTUBRE, SERIES, AVANCE_INE, EDICION_INE} from "./datos/coyuntura.js";

const unidades={volumen:[133,1],d1:[7,13],horas:[11,4],etcAsa:[207,4]};
export const indicadores=Object.keys(unidades).map(id=>{
  const s=SERIES.find(x=>x.id===id);
  return {...s,url:"https://servicios.ine.es/wstempus/js/ES/DATOS_SERIE/"+s.codigo+"?nult=16"};
});
const fecha=t=>t.split("-").reverse().join("/");
export const edicionLocal={datos:CNTR,etiqueta:"Segunda publicación · "+fecha(EDICION_INE)};
export const inicial={datos:CNTR_OCTUBRE,etiqueta:"Avance · "+fecha(AVANCE_INE)};

export function unirSeries(respuestas){
  const filas=new Map(),cierres=new Set();
  for(const {id,codigo} of indicadores){
    const s=respuestas.find(r=>r?.COD===codigo),[unidad,escala]=unidades[id];
    if(!Array.isArray(s?.Data)||s.FK_Unidad!==unidad||s.FK_Escala!==escala)throw Error("Falta la serie "+codigo+" o han cambiado sus unidades.");
    const usados=new Set();
    for(const {Anyo,FK_Periodo,Secreto,Valor} of s.Data){
      if(!Number.isInteger(Anyo)||![19,20,21,22].includes(FK_Periodo)||Secreto||!Number.isFinite(Valor)||Valor<=0)
        throw Error("Período o valor no válido en "+codigo+".");
      const n=Anyo*4+FK_Periodo-19;
      if(usados.has(n))throw Error("Trimestre duplicado en "+codigo+".");
      usados.add(n);
      if(!filas.has(n))filas.set(n,{periodo:Anyo+"T"+(FK_Periodo-18)});
      filas.get(n)[id]=Valor;
    }
    cierres.add(Math.max(...usados));
  }
  const ns=[...filas.keys()].sort((a,b)=>a-b);
  if(cierres.size!==1||ns.length<5||ns.some((n,i)=>n!==ns[0]+i||indicadores.some(s=>!(s.id in filas.get(n)))))
    throw Error("Las cuatro series no tienen los mismos trimestres consecutivos.");
  return ns.map(n=>filas.get(n));
}

export async function consultarINE(signal){
  const respuestas=await Promise.all(indicadores.map(async s=>{
    const r=await fetch(s.url,{signal,cache:"no-store",credentials:"omit"});
    if(!r.ok)throw Error("INE no disponible");
    return r.json();
  }));
  const datos=unirSeries(respuestas);
  return {datos,etiqueta:"Consulta al INE · "+new Date().toLocaleString("es-ES")};
}
const tasa=(a,b)=>100*(a/b-1);
export function cierre(datos,periodo){
  const i=datos.findIndex(d=>d.periodo===periodo);
  if(i<4)throw Error("Falta el trimestre del año anterior.");
  const t=datos[i],p=datos[i-1],a=datos[i-4];
  return {periodo,pib:tasa(t.volumen,p.volumen),horas:tasa(t.horas,p.horas),
    productividad:tasa(t.volumen/t.horas,p.volumen/p.horas),
    d1:tasa(t.d1,a.d1),puestos:tasa(t.etcAsa,a.etcAsa),
    remuneracion:tasa(t.d1/t.etcAsa,a.d1/a.etcAsa)};
}
export const rotulos={pib:"PIB en volumen · trimestral",horas:"Horas trabajadas · trimestral",productividad:"PIB por hora · trimestral",d1:"D.1 · anual",puestos:"ETC asalariados · anual",remuneracion:"D.1 por ETC asalariado · anual"};
export const periodosComunes=(a,b)=>a.slice(4).map(t=>t.periodo).filter(p=>b.slice(4).some(t=>t.periodo===p));
export function descomponer(a,b,periodo){
  const par=datos=>{
    const i=datos.findIndex(t=>t.periodo===periodo);
    if(i<1)throw Error("Sin base trimestral");
    return [datos[i].volumen,datos[i-1].volumen];
  };
  const [x,y]=par(a),[u,v]=par(b);
  // Se promedian los dos órdenes posibles de sustitución (Shapley).
  const cierre=(tasa(u,y)-tasa(x,y)+tasa(u,v)-tasa(x,v))/2;
  const base=(tasa(x,v)-tasa(x,y)+tasa(u,v)-tasa(u,y))/2;
  return {cierre,base,revision:tasa(u,v)-tasa(x,y)};
}
export function filasEdicion({datos,etiqueta}){
  return [["periodo",...indicadores.map(s=>s.id),"edicion"],...datos.map(t=>[t.periodo,...indicadores.map(s=>t[s.id]),etiqueta])];
}
export const ejercicios=[
  ["pib","Crecimiento trimestral del PIB en volumen"],
  ["productividad","Cambio trimestral del PIB por hora"],
  ["remuneracion","Variación anual de D.1 por ETC asalariado"]
];
export const evaluar=(datos,respuestas)=>ejercicios.map(([k],i)=>Number.isFinite(respuestas[i])&&Math.abs(datos[k]-respuestas[i])<=.00500001);
