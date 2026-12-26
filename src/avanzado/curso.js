import {replicas} from "./replicasUniversidad.js";
import {unidad} from "./unidad.js";

export function caso(nombre,enunciado,a,b,pista,...solucion){
  return {nombre,enunciado,negativos:true,campos:[a,b],pista,solucion};
}
export function ficha(codigo,t){
  const {titulo,objetivo,modelo,aplicacion,analisis,casos,datos,encargo,resultado,...base}=t;
  const [cabecera,filas,nota]=datos;
  const proyecto={titulo:"Laboratorio · "+t.practica,atajo:"Simular y replicar",contenido:[
    {tipo:"escenarioCuentas",nombre:codigo},
    {tipo:"parrafos",items:["**Trabajo con datos reales.** "+encargo]},
    {tipo:"tabla",cabecera,filas,nota},
    {tipo:"replica",archivos:replicas[codigo],bloque:null,nombre:t.archivo},
    {tipo:"acordeon",items:[{t:"Contrasta tu resultado",d:resultado}]}
  ]};
  return unidad(codigo,{...base,titulo,seminario:{titulo:t.metodo,objetivo,modelo,aplicacion,analisis,casos,proyecto}});
}

export const ucb=["R · UCBAdmissions","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UCBAdmissions.html","Solicitudes a seis departamentos de posgrado en Berkeley durante el otoño de 1973. En los programas, H y M siguen las dos categorías históricas del fichero."];
export const tablaUcb=[["Departamento","Admisiones H / solicitudes","Admisiones M / solicitudes"],
  replicas["4.11"].csv.trim().split("\n").slice(1).map(l=>{const [k,y,n,z,m]=l.split(",");return [k,y+" / "+n,z+" / "+m];}),
  "Fuente UCBAdmissions. Cada fila conserva los denominadores. Ver también la estandarización de 27.01."];
