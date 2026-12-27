import estructura from "./datos/estructuraTest.js";
import {hoyISO} from "./repaso.js";
import {conexiones,temasPorCodigo} from "./conexiones.js";

export const origenes={ficha:"Test de ficha",examen:"Examen",reintento:"Reintento",diagnostico:"Diagnóstico",repaso:"Repaso",reto:"Reto",cuaderno:"Cuaderno"};
const fecha=f=>typeof f==="string"&&/^[1-9]\d{3}-\d\d-\d\d$/.test(f)&&Number.isFinite(Date.parse(f))&&new Date(f).toISOString().slice(0,10)===f;
function opciones(id){
  if(typeof id!=="string")return 0;
  const [,codigo,i]=/^(\d{1,2}\.\d\d)#t(0|[1-9]\d*)$/.exec(id)||[];
  return estructura[codigo]?.[i]||0;
}
const opcion=(n,r)=>Number.isInteger(r)&&r>=-1&&r<n;
const vacio=()=>({errores:{},cierre:null});

export function validarRefuerzo(dato){
  const salida=vacio();
  let descartados=0;
  if(!dato?.errores||typeof dato.errores!=="object"||Array.isArray(dato.errores))return {descartados:1};
  if(Number.isSafeInteger(dato.cierre)&&dato.cierre>0)salida.cierre=dato.cierre;
  for(const [id,e] of Object.entries(dato.errores)){
    const n=opciones(id);
    if(!n||!e||!opcion(n,e.r)||typeof e.origen!=="string"||!Object.hasOwn(origenes,e.origen)||
       !Number.isSafeInteger(e.veces)||e.veces<1||
       !(fecha(e.fecha)||e.fecha===null&&e.origen==="diagnostico")||
       !(e.corregida===null||fecha(e.corregida)&&(!e.fecha||e.corregida>=e.fecha))||
       !(e.confirmada===null||e.corregida&&fecha(e.confirmada)&&e.confirmada>e.corregida)){
      descartados++;continue;
    }
    const {origen,r,veces,fecha:f,corregida,confirmada}=e;
    salida.errores[id]={origen,r,veces,fecha:f,corregida,confirmada};
  }
  if(dato.ronda){
    const {codigo,items,pos,texto=""}=dato.ronda;
    const validos=typeof texto==="string"&&texto.length<=3000&&Array.isArray(items)&&items.length>=1&&items.length<=5&&
      (codigo===null||temasPorCodigo.has(codigo)&&items.length===3&&typeof items[0]?.id==="string"&&items[0].id.split("#")[0]===codigo)&&
      Number.isInteger(pos)&&pos>=0&&pos<=items.length&&
      new Set(items.map(i=>i?.id)).size===items.length&&items.every((i,j)=>{
        const n=opciones(i?.id);
        return n&&Array.isArray(i.orden)&&i.orden.length===n&&new Set(i.orden).size===n&&
          i.orden.every(v=>Number.isInteger(v)&&v>=0&&v<n)&&
          [null,"duda","segura"].includes(i.confianza)&&
          (i.r===null?j>=pos:j<=pos&&opcion(n,i.r));
      })&&(codigo===null||new Set(items.map(i=>i.id.split("#")[0])).size===3&&
        new Set(items.map(i=>i.id.split(".")[0])).size>=2);
    if(validos)salida.ronda={codigo,pos,texto,items:items.map(({id,r,orden,confianza})=>({id,r,orden,confianza}))};
    else descartados++;
  }
  return {refuerzo:salida,descartados};
}

// Cada entrada conserva el último error original, incluso al barajar las opciones.
// Una respuesta acertada hoy puede corregirlo, pero no confirmarlo el mismo día.
function aplicar(errores,p,r,origen,dia){
  if(!p?.opciones||r===null||!opcion(p.opciones.length,r))return;
  const e=errores[p.id];
  if(r!==p.correcta){
    errores[p.id]={origen,r,veces:(e?.veces||0)+1,fecha:dia,corregida:null,confirmada:null};
  }else if(e&&dia&&!e.confirmada&&(!e.fecha||dia>=e.fecha)){
    if(!e.corregida)errores[p.id]={...e,corregida:dia};
    else if(dia>e.corregida)errores[p.id]={...e,confirmada:dia};
  }
}
export function registrarRespuesta(refuerzo=vacio(),p,r,origen,dia){
  const errores={...refuerzo.errores};
  aplicar(errores,p,r,origen,dia);
  return {...refuerzo,errores};
}

// Reconstruye el historial disponible una vez. Los exámenes en curso nunca se corrigen aquí.
export function sincronizar(estado,indice){
  const prev=estado.refuerzo;
  const cerrados=(estado.examenes||[]).filter(e=>e.fin!==null);
  const cierre=cerrados[0]?.inicio??null;
  if(prev&&prev.cierre===cierre)return prev;
  const errores={...prev?.errores};
  const hasta=cerrados.findIndex(e=>e.inicio===prev?.cierre);
  const nuevos=prev?cerrados.slice(0,hasta<0?1:hasta):cerrados;
  for(const e of nuevos.reverse()){
    const dia=hoyISO(new Date(e.fin));
    for(const i of e.items)aplicar(errores,indice.get(i.id),i.r,e.reintento?"reintento":"examen",dia);
  }
  // Los diagnósticos anteriores no tenían fecha. No inventamos un orden frente a un examen.
  if(!prev){
    const conocidos=new Set(cerrados.flatMap(e=>e.items.map(i=>i.id)));
    for(const i of estado.aula?.prueba?.items||[]){
      if(!conocidos.has(i.id))aplicar(errores,indice.get(i.id),i.r,"diagnostico",null);
    }
  }
  return {...prev,cierre,errores};
}

export function pendientes(refuerzo,hoy=hoyISO()){
  const lista=Object.entries(refuerzo?.errores||{}).map(([id,e])=>({
    ...e,id,codigo:id.split("#")[0],
    fase:e.confirmada?"confirmada":!e.corregida?"corregir":e.corregida<hoy?"comprobar":"esperar"
  }));
  const prioridad={comprobar:0,corregir:1,esperar:2,confirmada:3};
  return lista.sort((a,b)=>prioridad[a.fase]-prioridad[b.fase]||b.veces-a.veces||
    (a.fecha||"").localeCompare(b.fecha||"")||a.id.localeCompare(b.id));
}

function barajar(lista,azar){
  const orden=lista.slice();
  for(let i=orden.length-1;i>0;i--){
    const j=Math.floor(azar()*(i+1));
    [orden[i],orden[j]]=[orden[j],orden[i]];
  }
  return orden;
}

export function prepararRonda(indice,lista,codigo=null,azar=Math.random){
  const ids=codigo?[codigo,...conexiones(codigo).slice(0,2).map(v=>v.codigo)].map(k=>{
    const fallo=lista.find(e=>e.codigo===k&&["corregir","comprobar"].includes(e.fase));
    if(fallo)return fallo.id;
    const candidatas=[...indice.values()].filter(p=>p.codigo===k);
    return candidatas[Math.floor(azar()*candidatas.length)].id;
  }):lista.filter(e=>["corregir","comprobar"].includes(e.fase)).slice(0,5).map(e=>e.id);
  if(!ids.length)return null;
  return {codigo,pos:0,texto:"",items:ids.map(id=>({id,r:null,confianza:null,
    orden:barajar(indice.get(id).opciones.map((_,i)=>i),azar)}))};
}

export function actualizarRonda(refuerzo,accion,indice,dia){
  if(accion.tipo==="empezar")return {...refuerzo,ronda:accion.ronda};
  const ronda=refuerzo?.ronda;
  if(accion.tipo==="redactar"&&ronda?.codigo&&ronda.pos===ronda.items.length)
    return {...refuerzo,ronda:{...ronda,texto:accion.texto.slice(0,3000)}};
  const actual=ronda?.items[ronda.pos];
  if(!actual||actual.id!==accion.id)return refuerzo;
  if(accion.tipo==="avanzar"&&actual.r!==null)return {...refuerzo,ronda:{...ronda,pos:ronda.pos+1}};
  if(actual.r!==null)return refuerzo;
  const items=ronda.items.slice();
  if(accion.tipo==="confianza"){
    items[ronda.pos]={...actual,confianza:accion.valor};
  }else if(accion.tipo==="responder"&&opcion(actual.orden.length,accion.r)){
    items[ronda.pos]={...actual,r:accion.r};
    refuerzo=registrarRespuesta(refuerzo,indice.get(actual.id),accion.r,ronda.codigo?"reto":"cuaderno",dia);
  }else return refuerzo;
  return {...refuerzo,ronda:{...ronda,items}};
}
