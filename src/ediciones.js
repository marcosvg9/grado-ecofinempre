import {CNTR,CNTR_OCTUBRE,AVANCE_INE,EDICION_INE,SERIES,TABLAS} from "./datos/coyuntura.js";
import {archivo,fuentes} from "./avanzado/mesaPIB.js";
import {fechaValida} from "./tfg.js";

export const ajuste="Estacionalidad y calendario";
export const metodo="RE 2024 · Referencia 2020 · CNAE 2009";
export const cna="https://www.ine.es/dyngs/Prensa/CNA2025.htm";
export const fechaCNA="2026-09-18";
// CNA 2023–2025, cuadro de rentas y empleo. Precisión de la nota anual.
export const anuales=[[2023,711380,35357035],[2024,762301,36336218],[2025,817261,37063069]];
export const variables={
  volumen:"PIB en volumen",d1:"D.1 · Remuneración",d11:"D.11 · Sueldos y salarios",d12:"D.12 · Cotizaciones empresariales",
  horas:"Horas totales",horasAsa:"Horas asalariadas",etc:"ETC totales",etcAsa:"ETC asalariados"
};
export const claves=Object.keys(variables);
const ramas=["a","be","f","servicios"],servicios=["gi","j","k","l","mn","oq","rt"];
const campos=[...claves,...ramas,...servicios];
const unidad=k=>k==="volumen"?"Índice":k.startsWith("etc")?"Miles Puestos de trabajo":k.startsWith("horas")?"Miles Horas":"Millones Euros";
const ficha=k=>{
  const s=SERIES.find(s=>s.id===k);
  return {...s,url:TABLAS.find(t=>t.table.id===s.tabla).table.url};
};
export const diccionario=Object.fromEntries(campos.map(k=>[k,ficha(k)]));
const edicion=(fecha,orden,datos)=>({fecha,orden,datos,metodo,ajuste,diccionario});
export const cortes=[edicion(AVANCE_INE,"Avance",CNTR_OCTUBRE),edicion(EDICION_INE,"Segunda",CNTR)];
const ordinal=p=>4*Number(p.slice(0,4))+Number(p.at(-1))-1;
const trimestre=n=>Math.floor(n/4)+"T"+(n%4+1);
const valor=x=>Number.isFinite(x)&&x>0;
const suma=xs=>xs.reduce((a,b)=>a+b,0);
const completa=f=>f&&claves.every(k=>valor(f[k]));
export function cobertura(datos){
  const validos=datos.filter(completa).map(f=>f.periodo).sort();
  const todos=datos.map(f=>ordinal(f.periodo));
  const huecos=[];
  for(let n=Math.min(...todos);n<=Math.max(...todos);n++){
    const p=trimestre(n);
    if(!validos.includes(p))huecos.push(p);
  }
  return {ultimo:validos.at(-1),huecos};
}
export function aFecha(fecha){
  if(!fechaValida(fecha))return {disponibles:[],notas:[]};
  const disponibles=cortes.filter(c=>c.fecha<=fecha);
  const notas=archivo.filter(f=>f.fechaAvance<=fecha).map(f=>{
    const [, ,a,b]=fuentes(f);
    return {periodo:f.periodo,inicio:f.fechaAvance,avance:f.avance,url:a,
      ...(f.fechaPosterior<=fecha?{fin:f.fechaPosterior,segunda:f.posterior,enlace:b}:{})};
  });
  return {disponibles,notas};
}
export function resumenPares(notas){
  const pares=notas.filter(f=>Number.isFinite(f.segunda)&&Number.isFinite(f.avance)&&f.inicio<f.fin);
  if(new Set(pares.map(f=>f.periodo)).size!==pares.length)throw Error("Par duplicado");
  const x=pares.map(f=>f.segunda-f.avance),n=x.length;
  return {n,media:n?suma(x)/n:null,absoluta:n?suma(x.map(Math.abs))/n:null};
}
export function compatibles(a,b,k){
  const x=a.diccionario[k],y=b.diccionario[k];
  return claves.includes(k)&&a.fecha<b.fecha&&a.metodo===b.metodo&&a.ajuste===b.ajuste&&
    !!x&&!!y&&x.codigo===y.codigo&&x.unidad===unidad(k)&&y.unidad===x.unidad;
}
export function comparar(a,b,k,lag){
  if(!compatibles(a,b,k)||![1,4].includes(lag))throw Error("Sin enlace comparable entre ediciones");
  const map=c=>new Map(c.datos.map(f=>[f.periodo,f[k]]));
  const A=map(a),B=map(b);
  return a.datos.flatMap(({periodo})=>{
    const previo=trimestre(ordinal(periodo)-lag);
    const x=A.get(periodo),y=A.get(previo),u=B.get(periodo),v=B.get(previo);
    if(![x,y,u,v].every(valor))return [];
    const anterior=100*(x/y-1),actual=100*(u/v-1);
    // Media de los dos órdenes de sustitución (Shapley).
    const corriente=50*(u-x)*(1/y+1/v),base=50*(x+u)*(1/v-1/y);
    return [{periodo,previo,x,y,u,v,anterior,actual,corriente,base,revision:actual-anterior}];
  });
}
export function control(nombre,periodo,diferencia,limite){
  const d=+diferencia.toFixed(7);
  const estado=!Number.isFinite(d)?"Falta dato":!d?"Cuadra":Math.abs(d)<=limite?"Compatible con redondeo":"Revisar";
  return {nombre,periodo,d,limite,estado};
}
export function auditar(c){
  const filas=[],fallos=[];
  const {huecos,ultimo}=cobertura(c.datos);
  if(!c.datos.length||c.datos.at(-1).periodo!=="2026T3"||c.datos[0].periodo!=="2023T1")fallos.push("Cobertura distinta de la documentada para el piloto");
  if(!ultimo||huecos.length)fallos.push("Trimestres incompletos o ausentes · "+huecos.join(", "));
  if(!fechaValida(c.fecha)||c.ajuste!==ajuste||c.metodo!==metodo)fallos.push("Revisar fecha, ajuste o clasificación");
  for(const k of campos){
    const s=c.diccionario[k];
    if(!s||s.unidad!==unidad(k)||s.codigo!==diccionario[k].codigo||s.tabla!==diccionario[k].tabla||!s.nombre.includes("Datos ajustados")||
      (!claves.includes(k)&&!s.nombre.includes("CNAE 2009")))fallos.push("Serie o unidad incompatible · "+k);
  }
  c.datos.forEach((f,i)=>{
    const p=f.periodo;
    if(!/^\d{4}T[1-4]$/.test(p)||i&&ordinal(p)!==ordinal(c.datos[i-1].periodo)+1||
       !["D","P"].includes(f.estado)||!campos.every(k=>valor(f[k])))fallos.push("Período, estado o nivel no válido · "+p);
    if(f.etcAsa>f.etc||f.horasAsa>f.horas)fallos.push("Asalariados superiores al total · "+p);
    filas.push(control("D.1 − D.11 − D.12",p,f.d1-f.d11-f.d12,1.5),
      control("D.1 − cuatro ramas",p,f.d1-suma(ramas.map(k=>f[k])),2.5),
      control("Servicios − siete ramas",p,f.servicios-suma(servicios.map(k=>f[k])),4));
  });
  if(c.fecha>=fechaCNA)for(const [a,d1,h] of anuales){
    const f=c.datos.filter(f=>f.periodo.startsWith(String(a)));
    if(f.length!==4){fallos.push("Año incompleto · "+a);continue;}
    filas.push(control("D.1 − CNA (M€)",a,suma(f.map(x=>x.d1))-d1,2.5),
      control("Horas − CNA (miles)",a,suma(f.map(x=>x.horas))-h,.7));
  }
  return {filas,fallos,ok:!fallos.length&&filas.every(f=>["Cuadra","Compatible con redondeo"].includes(f.estado))};
}
export function niveles(lista){
  return [["publicacion","edicion","trimestre","estado","serie","nivel","unidad","ajuste","metodo","fuente"],
    ...lista.flatMap(c=>c.datos.flatMap(f=>campos.map(k=>[c.fecha,c.orden,f.periodo,f.estado,c.diccionario[k].codigo,f[k],c.diccionario[k].unidad,c.ajuste,c.metodo,c.diccionario[k].url])))];
}
export const metadatos=c=>[["codigo","variable","nombre_ine","unidad","tabla","fuente","ajuste","metodo","corte"],
  ...campos.map(k=>{const s=c.diccionario[k];return [s.codigo,k,s.nombre,s.unidad,s.tabla,s.url,c.ajuste,c.metodo,c.fecha];})];
export const columnas=["periodo","previo","x","y","u","v","anterior","actual","corriente","base","revision"];
export function tablaComparacion(a,b,k,lag){
  return [["corte_a","corte_b","serie","unidad","retardo",...columnas],
    ...comparar(a,b,k,lag).map(z=>[a.fecha,b.fecha,a.diccionario[k].codigo,unidad(k),lag,...columnas.map(j=>z[j])])];
}
