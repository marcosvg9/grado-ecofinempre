import {numero} from "./practica.js";

export const areas=["pib","rentas","empresa","politica"];
export const limiteEntregas=10;
export const enBlanco=()=>({
  valores:Array(6).fill(""),informe:"",replica:"",modo:"",fase:"informe",rubrica:Array(6).fill(null)
});

export function expediente(id,registros={},borradores={}){
  if(registros[id])return registros[id];
  const actual=enBlanco();
  if(id==="pib"){
    actual.valores=actual.valores.map((_,i)=>borradores["integrador-"+i]||"");
    actual.informe=borradores["integrador-nota"]||"";
  }
  return {actual,historial:[]};
}

export function actualizarIntegrador(estado,id,registro){
  const copia={...estado,integradores:{...estado.integradores,[id]:registro}};
  if(id==="pib"&&estado.borradores){
    const restantes=Object.entries(estado.borradores).filter(([k])=>!/^integrador-(?:[0-5]|nota)$/.test(k));
    if(restantes.length)copia.borradores=Object.fromEntries(restantes);
    else delete copia.borradores;
  }
  return copia;
}

export const listo=d=>d.valores.every(x=>numero(x)!==null)&&!!d.informe.trim();
export const defendido=d=>d.modo==="oral"||d.modo==="texto"&&!!d.replica.trim();
const serie=(v,ok)=>Array.isArray(v)&&v.length===6&&Array.from(v).every(ok);
const texto=(s,max)=>typeof s==="string"&&s.length<=max;
const puntos=n=>[0,1,2].includes(n);
function intento(d,cerrado){
  if(!d||!serie(d.valores,x=>texto(x,24))||!texto(d.informe,2400)||!texto(d.replica,1200)||
    !["","oral","texto"].includes(d.modo)||!["informe","defensa","revision"].includes(d.fase)||
    !serie(d.rubrica,n=>puntos(n)||(!cerrado&&n===null)))return null;
  if(d.fase!=="informe"&&!listo(d))return null;
  if(d.fase==="revision"&&!defendido(d))return null;
  if(cerrado&&(d.fase!=="revision"||!Number.isSafeInteger(d.fecha)||d.fecha<=0||d.fecha>8640000000000000))return null;
  const {valores,informe,replica,modo,fase,rubrica}=d;
  return {valores,informe,replica,modo,fase,rubrica,...(cerrado?{fecha:d.fecha}:{})};
}

export function registrar(registro,fecha){
  const entrega=intento({...registro.actual,fecha},true);
  if(!entrega)return registro;
  return {actual:null,historial:[entrega,...registro.historial].slice(0,limiteEntregas)};
}

export function validarIntegradores(datos){
  const validos={};
  let omitidos=0;
  if(!datos||typeof datos!=="object"||Array.isArray(datos))return {validos,omitidos:1};
  for(const [id,r] of Object.entries(datos)){
    if(!areas.includes(id)||!Array.isArray(r?.historial)){omitidos++;continue;}
    const historial=r.historial.slice(0,limiteEntregas).map(d=>intento(d,true)).filter(Boolean);
    const actual=intento(r.actual,false);
    omitidos+=r.historial.length-historial.length+Number(!actual&&r.actual!==null);
    if(actual||historial.length)validos[id]={actual,historial};
  }
  return {validos,omitidos};
}
