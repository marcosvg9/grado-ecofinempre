import {validarMesa} from "./mesaRamas.js";
import {valido as validarFuentes} from "./mesaFuentes.js";
import {validarExpediente} from "./expedienteCNTR.js";
import {archivo} from "./avanzado/mesaPIB.js";

export const casoNota=archivo.at(-1);
export const nuevoEnsayo=()=>({fase:0,tasa:"",nota:"",avance:"",revision:"",criterios:"000"});
const numero=s=>Number(s.replace(",",".").replace("−","-"));
const tasa=s=>/^[+−-]?\d{1,2}([,.]\d{1,4})?$/.test(s);
export function listo(e){
  return [tasa(e.tasa)&&!!e.nota.trim(),!!e.avance.trim(),!!e.revision.trim()&&e.criterios==="111",false][e.fase];
}
// Solo cambia el campo abierto. El primer dictamen queda fijo al abrir el avance.
export function pasoNota(e,k,x){
  if(k==="abrir")return listo(e)?{...e,fase:e.fase+1}:e;
  if(![["tasa","nota"],["avance"],["revision","criterios"],[]][e.fase].includes(k))return e;
  const r={...e,[k]:x};
  return validarEnsayo(JSON.stringify(r))?r:e;
}
export function validarEnsayo(s){
  if(typeof s!=="string"||s.length>30000)return false;
  try{
    const e=JSON.parse(s);
    return [0,1,2,3].includes(e.fase)&&Object.keys(e).length===6&&
      ["tasa","nota","avance","revision","criterios"].every(k=>typeof e[k]==="string"&&e[k].length<=(k==="tasa"?9:1200))&&
      /^[01]{3}$/.test(e.criterios)&&(e.fase>=1||!e.avance)&&(e.fase>=2||!e.revision&&e.criterios==="000")&&
      Array.from({length:e.fase},(_,fase)=>listo({...e,fase})).every(Boolean);
  }catch{return false;}
}
export function balanceNota(e){
  const f=casoNota;
  if(!e.fase)return {};
  const error=f.avance-numero(e.tasa);
  if(e.fase===1)return {error};
  return {error,revision:f.posterior-f.avance,final:f.posterior-numero(e.tasa)};
}
export function validarTaller(id,x){
  if(id==="ed-ramas")return validarMesa(x);
  if(id==="ed-fuentes")return validarFuentes(x);
  if(id==="ed-produccion")return validarExpediente(x);
  if(id==="ed-nota")return validarEnsayo(x);
  if(id==="ed-sql-titulo")return typeof x==="string"&&x.length>0&&x.length<=96;
  if(id==="ed-sql-paso")return ["1","2"].includes(x);
  if(id==="ed-sql-cambio")return Number.isInteger(+x)&&String(+x)===x&&+x>=-50&&+x<=25;
  if(id==="ed-sql-rama")return ["a","be","f","servicios"].includes(x);
  return false;
}
