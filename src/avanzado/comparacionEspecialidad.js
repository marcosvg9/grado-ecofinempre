import {archivosEmpresa,archivosMuestra,estudiar} from "./disenosEspecialidad.js";
import {indices,replica as replicaRiesgo} from "./datos26.js";
import {auditoria} from "./calculos2526.js";
import {desigualdad} from "./motorTerritorio.js";
import {replica} from "./replicaTerritorio.js";
import {estudioEstructural} from "./estructural.js";

export function archivosProyecto(lab,config){
  if(lab==="crecimiento")return archivosEmpresa;
  if(lab==="afijacion")return archivosMuestra;
  if(lab==="riesgo")return replicaRiesgo;
  if(lab==="estructural")return estudioEstructural(config).archivos;
  return replica(lab,config);
}

export function compararProyecto({lab,disenos}){
  if(lab==="crecimiento"||lab==="afijacion")return estudiar(lab);
  if(lab==="riesgo"){
    const modelos=disenos.map(c=>auditoria(indices,...c));
    const acumulados=[0,0];
    const filas=modelos[0].filas.map(({sesion,perdida},i)=>{
      const par=modelos.map(m=>m.filas[i]);
      return {x:sesion,y:par.map((f,j)=>acumulados[j]+=f.excepcion),
        limites:par.map(f=>f.umbral),perdida,distintas:par[0].excepcion!==par[1].excepcion};
    });
    return {filas,titulo:"Excepciones acumuladas",eje:"Sesión",inicio:filas.findIndex(f=>f.distintas),unidad:"días"};
  }
  if(lab==="desigualdad"){
    const modelos=disenos.map(c=>desigualdad(c));
    const filas=modelos[0].perfil.map(([x],i)=>({x,y:modelos.map(m=>m.perfil[i][2]),previos:modelos.map(m=>m.perfil[i][1])}));
    return {filas,titulo:"Lorenz tras el reparto",eje:"Hogares acumulados (%)",inicio:20,unidad:"%"};
  }
  return null;
}
