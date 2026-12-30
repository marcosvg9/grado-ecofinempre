import {codigos} from "./multimedia.js";

export const velocidades=[.75,1,1.15,1.25,1.5,1.75,2];
export const limiteListas=20;
export function validarPodcast(dato){
  const listas=[];
  let omitidos=0;
  if(!dato||!Array.isArray(dato.listas))return {omitidos:1};
  for(const l of dato.listas){
    const nombre=typeof l?.nombre==="string"?l.nombre.trim():"";
    if(!nombre||nombre.length>48||listas.length>=limiteListas||!Array.isArray(l.pistas)||
       listas.some(x=>x.nombre.toLowerCase()===nombre.toLowerCase())){
      omitidos++;continue;
    }
    const pistas=[...new Set(l.pistas.filter(k=>codigos.includes(k)))];
    omitidos+=l.pistas.length-pistas.length;
    listas.push({nombre,pistas});
  }
  const velocidad=velocidades.includes(dato.velocidad)?dato.velocidad:1;
  return {podcast:{listas,velocidad},omitidos};
}
export function ordenar(pistas,i,delta){
  const j=i+delta;
  if(i<0||j<0||i>=pistas.length||j>=pistas.length)return pistas;
  const copia=pistas.slice();
  [copia[i],copia[j]]=[pistas[j],pistas[i]];
  return copia;
}
export function retomar(pistas,medios){
  return pistas.filter(k=>medios[k]?.pos>0).sort((a,b)=>(medios[b].ultima||0)-(medios[a].ultima||0))[0]
    ||pistas.find(k=>!medios[k]?.fin)||pistas[0];
}
export function tiempoPendiente(pistas,medios,guiones){
  const desde=retomar(pistas,medios);
  return pistas.slice(pistas.indexOf(desde)).reduce((s,k)=>s+Math.max(0,guiones[k].duracion-(medios[k]?.pos||0)),0);
}
