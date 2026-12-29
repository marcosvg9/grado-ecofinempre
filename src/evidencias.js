import {textoCSV} from "./csv.js";
import {lineas} from "./tfg.js";

export const campos=[
  ["pregunta","Pregunta","¿Qué decisión o hipótesis estás contrastando?"],
  ["datos","Datos y versión","Fuente, enlace o tabla, fecha de corte y población."],
  ["metodo","Transformación","Filtros, denominador y fórmula para reconstruir la cifra."],
  ["tabla","Tabla de resultados","Incluye una cabecera con unidades y al menos una fila numérica. Separa las columnas con punto y coma."],
  ["conclusion","Conclusión","Empieza por la cifra, la comparación y su interpretación."],
  ["sensibilidad","Sensibilidad","¿Qué cambia al modificar un supuesto o la muestra?"],
  ["limite","Limitación","¿Qué no se puede concluir y cómo lo comprobarías?"]
];
export const vacia=()=>({titulo:"Carpeta de evidencias",autor:"",piezas:[]});
export const nueva=(titulo="")=>({titulo,incluir:false,...Object.fromEntries(campos.map(([k])=>[k,""]))});
const texto=(s,n)=>typeof s==="string"&&s.length<=n;
export function validarCarpeta(c){
  if(!c||!texto(c.titulo,160)||!texto(c.autor,100)||!Array.isArray(c.piezas)||c.piezas.length>12)return null;
  const piezas=[];
  for(const p of c.piezas){
    if(!p||!texto(p.titulo,160)||typeof p.incluir!=="boolean"||
      !campos.every(([k])=>texto(p[k],3000))||!texto(p.referencias??"",12000)||
      p.anexo!==undefined&&!lineas.includes(p.anexo))return null;
    piezas.push({...Object.fromEntries(Object.keys(nueva()).map(k=>[k,p[k]])),
      ...(p.referencias!==undefined?{referencias:p.referencias}:{}),...(p.anexo?{anexo:p.anexo}:{})});
  }
  return {titulo:c.titulo,autor:c.autor,piezas};
}
export function filas(texto){
  return texto.trim().split(/\r?\n/).filter(s=>s.trim()).map(s=>s.split(";").map(v=>v.trim()));
}
const numero=s=>/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(s)&&Number.isFinite(Number(s.replace(",",".")));
export function tablaValida(s){
  const [cab,...cuerpo]=filas(s);
  return !!cab&&cab.length>=2&&cab.length<=8&&cab.every(Boolean)&&cuerpo.length>0&&
    cuerpo.every(f=>f.length===cab.length&&f.every(Boolean)&&f.some(numero));
}
export function faltan(p){
  return campos.filter(([k])=>k==="tabla"?!tablaValida(p.tabla):!p[k].trim()).map(([,nombre])=>nombre);
}
export function seleccion(c){
  // Lista explícita de campos. Nunca serializar el progreso ni los trabajos originales.
  return c.piezas.filter(p=>p.incluir).map(p=>({
    titulo:p.titulo.trim(),...Object.fromEntries(campos.map(([k])=>[k,p[k].trim()])),
    referencias:p.referencias?.trim()||"",anexo:p.anexo
  }));
}
export function csvSeguro(tabla){
  return textoCSV(filas(tabla).map(f=>f.map(v=>numero(v)?v.replace(".",","):
    /^[\s\u0000-\u001f]*[=+@-]/.test(v)?"'"+v:v)));
}
export function informe(c,fecha){
  return [c.titulo,c.autor,fecha,...seleccion(c).map((p,i)=>[
    (i+1)+". "+p.titulo,...campos.map(([k,n])=>n+"\n"+p[k]),
    p.referencias&&"Referencias por afirmación\n"+p.referencias,
    p.anexo&&"Anexo de réplica · TFG "+p.anexo
  ].filter(Boolean).join("\n\n"))].filter(Boolean).join("\n\n");
}
