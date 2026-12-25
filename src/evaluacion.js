import estructura from "./datos/estructuraTest.js";
import {BLOQUES,TEMAS} from "./datos/temario.js";
import {CASOS,nivelDe} from "./practica.js";
import {TALLERES} from "./coyuntura.js";

export const MAX_HISTORIAL=60;
export const nombreBloque=id=>BLOQUES.find(b=>b.id===id)?.nombre||"Examen general";
export const tamanos=bloque=>{
  if(!bloque)return [1,2,3,5].map(n=>n*BLOQUES.length);
  const n=BLOQUES.find(b=>b.id===bloque)?.temas.reduce((s,_,i)=>s+estructura[bloque+"."+String(i+1).padStart(2,"0")].length,0);
  return n?[5,10,20,30].filter(x=>x<n).concat(n):[];
};
export const indiceTest=banco=>new Map(banco.filter(p=>p.opciones).map(p=>[p.id,p]));
const mezclar=(lista,rnd)=>{
  const a=lista.slice();
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(rnd()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
};

// Tomar una pregunta por grupo en cada vuelta evita que pesen más los bloques largos.
function repartir(lista,campo,rnd){
  const grupos=new Map(),resultado=[];
  for(const p of mezclar(lista,rnd)){
    if(!grupos.has(p[campo]))grupos.set(p[campo],[]);
    grupos.get(p[campo]).push(p);
  }
  // Las colas se consumen por el final. Dentro de cada bloque se rota primero por fichas.
  const colas=[...grupos.values()].map(grupo=>
    campo==="bloque"?repartir(grupo,"codigo",rnd).reverse():grupo
  );
  while(resultado.length<lista.length)for(const cola of mezclar(colas,rnd))if(cola.length)resultado.push(cola.pop());
  return resultado;
}

export function preparar(indice,{bloque=0,cantidad=2*BLOQUES.length,limite=0,falladas=null},inicio=Date.now(),rnd=Math.random){
  const elegibles=[...indice.values()].filter(p=>!bloque||p.bloque===bloque);
  const lista=falladas ? mezclar(falladas.map(id=>indice.get(id)),rnd) :
    repartir(elegibles,bloque?"codigo":"bloque",rnd).slice(0,cantidad);
  if(!lista.length)throw Error("Faltan preguntas de test");
  const items=lista.map(p=>({id:p.id,orden:mezclar(p.opciones.map((_,i)=>i),rnd),r:-1,marca:false}));
  return {inicio,fin:null,bloque,limite,reintento:!!falladas,pos:0,items};
}

export const vence=e=>e.limite?e.inicio+e.limite*1000:Infinity;
export const agotado=(e,ahora)=>ahora>=vence(e);
export const restante=(e,ahora)=>Math.max(0,Math.ceil((vence(e)-ahora)/1000));
export const tiempo=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");

// El temporizador no depende de la frecuencia de repintado ni de que el examen esté abierto.
export function avanzar(historial=[],accion,ahora=Date.now()){
  const [e,...anteriores]=historial;
  if(accion.tipo==="iniciar"){
    if((e&&e.fin===null)||historial.some(h=>h.inicio===accion.examen.inicio))return historial;
    return [accion.examen,...historial].slice(0,MAX_HISTORIAL);
  }
  if(!e||e.fin!==null||accion.inicio!==e.inicio)return historial;
  if(agotado(e,ahora)||accion.tipo==="entregar")
    return [{...e,fin:Math.max(e.inicio,Math.min(ahora,vence(e)))},...anteriores];
  if(accion.tipo==="descartar")return anteriores;
  if(accion.tipo==="ir"&&Number.isInteger(accion.pos)&&e.items[accion.pos])
    return [{...e,pos:accion.pos},...anteriores];
  const item=e.items[e.pos];
  let nuevo;
  if(accion.tipo==="marcar")nuevo={...item,marca:!item.marca};
  else if(accion.tipo==="responder"&&(accion.r===-1||item.orden.includes(accion.r)))nuevo={...item,r:accion.r};
  else return historial;
  return [{...e,items:e.items.map((p,i)=>i===e.pos?nuevo:p)},...anteriores];
}

export function puntuar(e,indice){
  const detalle=e.items.map(i=>{
    const p=indice.get(i.id);
    return {...i,p,estado:i.r===-1?"En blanco":i.r===p.correcta?"Acierto":"Error"};
  });
  const aciertos=detalle.filter(p=>p.estado==="Acierto").length;
  const blancas=detalle.filter(p=>p.r===-1).length;
  return {detalle,aciertos,blancas,errores:detalle.length-aciertos-blancas,nota:10*aciertos/detalle.length};
}

function validarIntento(e){
  if(!e||!Number.isSafeInteger(e.inicio)||e.inicio<1||e.inicio>253402300799999||
    !Number.isInteger(e.bloque)||(e.bloque!==0&&!BLOQUES.some(b=>b.id===e.bloque))||
    !Number.isInteger(e.limite)||e.limite<0||e.limite>Math.max(14400,120*5*BLOQUES.length)||
    typeof e.reintento!=="boolean"||!Array.isArray(e.items)||e.items.length<1||e.items.length>Math.max(95,5*BLOQUES.length)||
    !Number.isInteger(e.pos)||e.pos<0||e.pos>=e.items.length||
    (e.fin!==null&&(!Number.isSafeInteger(e.fin)||e.fin<e.inicio||e.fin>vence(e)||e.fin>253402300799999)))return null;
  const vistos=new Set(),items=[];
  for(const i of e.items){
    if(typeof i?.id!=="string"||!/^\d{1,2}\.\d{2}#t\d+$/.test(i.id)||vistos.has(i.id))return null;
    const [codigo,k]=i.id.split("#t"),n=estructura[codigo]?.[+k];
    if(!n||String(+k)!==k||(e.bloque&&parseInt(codigo,10)!==e.bloque)||
      !Number.isInteger(i.r)||i.r< -1||i.r>=n||typeof i.marca!=="boolean"||
      !Array.isArray(i.orden)||i.orden.length!==n||new Set(i.orden).size!==n||
      i.orden.some(x=>!Number.isInteger(x)||x<0||x>=n))return null;
    vistos.add(i.id);
    items.push({id:i.id,r:i.r,marca:i.marca,orden:i.orden});
  }
  const {inicio,fin,bloque,limite,reintento,pos}=e;
  return {inicio,fin,bloque,limite,reintento,pos,items};
}

export function validarExamenes(lista){
  if(!Array.isArray(lista))return {validos:[],descartados:1};
  const validos=[],ids=new Set();
  for(const dato of lista){
    if(validos.length>=MAX_HISTORIAL)break;
    const e=validarIntento(dato);
    if(!e||ids.has(e.inicio)||(e.fin===null&&validos.length))continue;
    ids.add(e.inicio);validos.push(e);
  }
  return {validos,descartados:lista.length-validos.length};
}

export function diagnostico(estado,banco,hoy){
  const indice=indiceTest(banco);
  const terminados=(estado.examenes||[]).filter(e=>e.fin!==null);
  const oficiales=terminados.filter(e=>!e.reintento);
  const filas=BLOQUES.map(b=>({
    ...b,leidas:0,vistas:0,fallos:0,pendientes:0,serie:[],temasExamen:new Set(),
  }));
  const porBloque=new Map(filas.map(f=>[f.id,f]));
  for(const t of TEMAS)if(estado.estudiados?.[t.codigo])porBloque.get(t.bloque).leidas++;
  for(const p of banco){
    const r=estado.repaso?.[p.id];
    if(!r)continue;
    const f=porBloque.get(p.bloque);
    if(r.prox<=hoy)f.pendientes++;
    // El acierto del test es observable. Las preguntas abiertas son autoevaluaciones.
    if(!p.opciones)continue;
    const vistas=Number.isSafeInteger(r.vistas)?Math.max(0,r.vistas):0;
    f.vistas+=vistas;
    f.fallos+=Number.isSafeInteger(r.fallos)?Math.min(vistas,Math.max(0,r.fallos)):0;
  }
  const notas=oficiales.map(e=>{
    const {detalle,nota}=puntuar(e,indice),subgrupos=new Map();
    for(const {p,estado} of detalle){
      const f=porBloque.get(p.bloque);
      f.temasExamen.add(p.codigo);
      if(!subgrupos.has(f))subgrupos.set(f,{inicio:e.inicio,fin:e.fin,total:0,bien:0,fallos:[]});
      const g=subgrupos.get(f);
      g.total++;
      if(estado==="Acierto")g.bien++;
      else g.fallos.push(p.codigo);
    }
    for(const [f,g] of subgrupos)f.serie.push({...g,nota:10*g.bien/g.total});
    return {inicio:e.inicio,fin:e.fin,nota,total:detalle.length,bloque:e.bloque};
  });
  for(const f of filas){
    // Para el diagnóstico cuenta solo la respuesta más reciente a cada pregunta distinta.
    const distintas=new Map();
    for(const e of oficiales)for(const i of e.items){
      const p=indice.get(i.id);
      if(p.bloque===f.id&&!distintas.has(i.id))distintas.set(i.id,{bien:i.r===p.correcta,codigo:p.codigo});
    }
    f.n=distintas.size;
    const mal=[...distintas.values()].filter(v=>!v.bien);
    f.tasa=f.n?100*(f.n-mal.length)/f.n:null;
    f.revisar=[...new Set(mal.map(x=>x.codigo))];
    f.nivel=f.n<5?"Sin diagnóstico":f.tasa>=80?"Fortaleza":f.tasa<60?"Reforzar":"En progreso";
    f.practicas=CASOS.filter(c=>parseInt(c.id,10)===f.id).map(c=>({...c,nivel:nivelDe(estado.practicas?.[c.id],hoy)}));
  }
  const casos=TALLERES.map(t=>({...t,h:estado.talleres?.[t.id]}));
  const prioridades=filas.filter(f=>f.n>=5&&f.tasa<80).sort((a,b)=>a.tasa-b.tasa);
  const fuertes=filas.filter(f=>f.nivel==="Fortaleza").sort((a,b)=>b.tasa-a.tasa);
  return {filas,notas,prioridades,fuertes,casos,leidas:filas.reduce((s,f)=>s+f.leidas,0),
    pendientes:filas.reduce((s,f)=>s+f.pendientes,0),terminados};
}
