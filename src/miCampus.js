import {TEMAS} from "./datos/temario.js";
import {recursos} from "./datos/recursosCampus.js";
import {competencias,siguientePaso} from "./competencias.js";
import {normalizar} from "./buscar.js";

export const catalogo=new Map([...TEMAS.map(t=>({tipo:"Ficha",titulo:t.t,codigo:t.codigo,temas:t.bloqueNombre,url:"#/ficha/"+t.codigo})),...recursos].map(r=>[r.url,r]));
export const limiteColecciones=24;
export const baseCampus={objetivo:"",minutos:25,favoritos:[],listas:[]};
export function validarCampus(v){
 if(!v||typeof v!=="object"||Array.isArray(v))return {omitidos:1};
 let omitidos=0;
 function urls(arr){
  const lista=new Set();
  if(!Array.isArray(arr)){omitidos++;return [];}
  for(const u of arr)if(catalogo.has(u)&&!lista.has(u))lista.add(u);else omitidos++;
  return [...lista];
 }
 const listas=[],favoritos=urls(v.favoritos);
 const objetivo=competencias.some(c=>c.id===v.objetivo)?v.objetivo:"";
 const minutos=[10,25,50,90].includes(v.minutos)?v.minutos:25;
 if(objetivo!==v.objetivo)omitidos++;
 if(minutos!==v.minutos)omitidos++;
 if(!Array.isArray(v.listas))omitidos++;
 else for(const l of v.listas){
  const nombre=typeof l?.nombre==="string"&&l.nombre.trim();
  if(!nombre||nombre.length>56||listas.length>=limiteColecciones||
   listas.some(c=>c.nombre.toLowerCase()===nombre.toLowerCase())||!Array.isArray(l.urls)){
   omitidos++;continue;
  }
  const nota=typeof l.nota==="string"&&l.nota.length<=3000?l.nota:"";
  if(nota!==l.nota)omitidos++;
  listas.push({nombre,nota,urls:urls(l.urls)});
 }
 return {campus:objetivo||minutos!==25||listas.length||favoritos.length?{objetivo,minutos,listas,favoritos}:undefined,omitidos};
}
export function buscarCatalogo(q,tipo=""){
 const partes=normalizar(q).trim().split(/ +/);
 return [...catalogo.values()].filter(r=>{
  if(tipo&&r.tipo!==tipo)return false;
  const texto=normalizar([r.codigo,r.tipo,r.titulo,r.temas,r.fuente].join(" "));
  return partes.every(p=>texto.includes(p));
 });
}
export function alternarUrl(lista,url){
 if(!catalogo.has(url))return lista;
 return lista.includes(url)?lista.filter(u=>u!==url):[...lista,url];
}
export function propuestasObjetivo(opciones,grupo,minutos){
 if(!grupo)return opciones;
 const ficha=siguientePaso(grupo.filas);
 const nuevas=[];
 const ids=new Set(grupo.filas.map(f=>f.tema.codigo));
 const elegir=tipos=>recursos.map(r=>({r,n:r.fichas.filter(k=>ids.has(k)).length}))
  .filter(x=>x.n&&tipos.includes(x.r.tipo))
  .sort((a,b)=>b.n-a.n)[0]?.r;
 const caso=grupo.filas.find(f=>f.casos===1)||grupo.filas.find(f=>!f.aplicada&&(f.estudiada||f.tema.codigo===ficha?.tema.codigo));
 const proponer=(r,accion,motivo)=>{if(r)nuevas.push({titulo:r.titulo,accion,motivo,url:r.url});};
 if(minutos===10)proponer(elegir(["Audio"]),"Escuchar","Resume de memoria el argumento del episodio y contrástalo con la transcripción.");
 if(minutos>=50)proponer(elegir(minutos===90?["Estudio","Proyecto","TFG"]:["Simulación","Taller","Simulador","Práctica"]),"Abrir actividad",
  minutos===90?"Reproduce el resultado y defiende cómo cambiaría al variar un supuesto.":"Toma una decisión, mide el efecto y explica una alternativa.");
 if(minutos>=25&&caso)proponer({titulo:caso.tema.t,url:"#/practicar/"+caso.tema.codigo},"Resolver casos",
  caso.casos?"Ya has resuelto un caso. Prueba otro sin abrir la solución.":"Resuelve el primer caso sin abrir la solución. Puedes usar pistas.");
 if(ficha)proponer({titulo:ficha.tema.t,url:ficha.url},ficha.accion,grupo.objetivo);
 if(!nuevas.length)proponer({titulo:grupo.nombre,url:"#/competencias/"+grupo.id},"Ver evidencias","Examina tus casos y las fechas de repaso.");
 const i=opciones.findIndex(p=>!["reloj","plazo","errores"].includes(p.prioridad));
 const k=i===-1?opciones.length:i;
 return [...opciones.slice(0,k),...nuevas,...opciones.slice(k)].filter((p,i,a)=>a.findIndex(x=>x.url===p.url)===i);
}
export function resumenColeccion(lista,base){
 return [lista.nombre,lista.nota,...lista.urls.map((u,i)=>{
  const r=catalogo.get(u);
  return (i+1)+". "+r.tipo+" · "+r.titulo+"\n"+base+u;
 })].join("\n\n");
}
