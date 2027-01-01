import {fuentes} from "./datos/fuentesCasos.js";
import {avance} from "./especializaciones.js";
import {situacion} from "./recorridos.js";
import {esquemas,recursos} from "./datos/recursosCampus.js";
import {periodos,nombres} from "./avanzado/mesaPIB.js";
import {corregir} from "./avanzado/correccion.js";
import {proyecto,realizadas,calendario,puntuacion,fechaES} from "./tfg.js";
import {expediente} from "./registroIntegradores.js";

export const idsProyecto=[...Object.keys(esquemas),...periodos.map(t=>"pib/"+t)];
const esPIB=id=>id.startsWith("pib/");
export function nuevoProyecto(id){
  if(esPIB(id))return {paso:0,metodo:3,ajuste:0,motivo:"",avance:"",nota:"",valores:Array(6).fill(""),rubrica:Array(4).fill(false)};
  const e=esquemas[id];
  return {fase:0,eleccion:"",motivo:"",nota:"",valores:Array(e.valores).fill(""),rubrica:Array(e.rubrica).fill(false),x:e.control[2]};
}
const texto=(s,n=30000)=>typeof s==="string"&&s.length<=n;
const lista=(a,n,fn)=>Array.isArray(a)&&a.length===n&&Array.from(a).every(fn);
const entero=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
function validarProyecto(id,v){
  if(!idsProyecto.includes(id)||!v||typeof v!=="object")return null;
  const pib=esPIB(id),e=esquemas[id],fase=pib?v.paso:v.fase;
  if(!entero(fase,0,pib?3:2)||!texto(v.motivo)||!texto(v.nota)||
     !lista(v.valores,pib?6:e.valores,x=>texto(x,128))||
     !lista(v.rubrica,pib?4:e.rubrica,x=>typeof x==="boolean"))return null;
  if(pib){
    if(!texto(v.avance)||!entero(v.metodo,0,nombres.length-1)||!entero(v.ajuste,-30,30))return null;
    if(fase>=2&&(!v.avance.trim()||corregir(v.valores[0],0)==="formato"))return null;
  }else if(![...e.opciones,""].includes(v.eleccion)||!entero(v.x,e.control[0],e.control[1])||fase&&!v.eleccion)return null;
  if(fase&&!v.motivo.trim())return null;
  if(fase===(pib?3:2)&&(!v.nota.trim()||v.valores.some(x=>corregir(x,0)==="formato")))return null;
  return Object.fromEntries(Object.keys(nuevoProyecto(id)).map(k=>[k,v[k]]));
}
export function validarProyectos(datos){
  const validos={};
  let omitidos=0;
  if(!datos||typeof datos!=="object"||Array.isArray(datos))return {validos,omitidos:1};
  for(const [k,v] of Object.entries(datos)){
    const limpio=validarProyecto(k,v);
    if(limpio)validos[k]=limpio;
    else omitidos++;
  }
  return {validos,omitidos};
}
function iguales(a,b){
  if(a===b)return true;
  if(!a||!b||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
  const claves=Object.keys(a);
  return claves.length===Object.keys(b).length&&claves.every(k=>Object.hasOwn(b,k)&&iguales(a[k],b[k]));
}
export function conFecha(estado,clave,ms){
  if(!clave)return estado;
  return {...estado,ediciones:{...estado.ediciones,[clave]:ms}};
}
export function actualizarProyecto(estado,id,b,ms){
  const proyectos={...estado.proyectos};
  if(!b||iguales(b,nuevoProyecto(id)))delete proyectos[id];
  else proyectos[id]=b;
  return conFecha({...estado,proyectos},"proyectos/"+id,ms);
}
const claveAnterior=id=>esPIB(id)?"grado.proyecto.pib.v1."+id.slice(4):"grado.proyecto."+id+".v1";
// Las claves antiguas pertenecen solo a la pestaña que está abierta.
// No retirarlas hasta que la copia duradera se haya escrito correctamente.
export function leerSesion(anterior){
  const proyectos={},claves=[];
  for(const id of idsProyecto){
    const clave=claveAnterior(id);
    try{
      const valor=anterior.getItem(clave);
      if(!valor)continue;
      const b=validarProyecto(id,JSON.parse(valor));
      if(!b)continue;
      if(!iguales(b,nuevoProyecto(id)))proyectos[id]=b;
      claves.push([clave,valor]);
    }catch{ /* Una entrada dañada no debe impedir leer el resto. */ }
  }
  return {proyectos,claves};
}
export function limpiarSesion(anterior,claves){
  for(const [k,v] of claves){
    try{if(anterior.getItem(k)===v)anterior.removeItem(k);}catch{ /* Se reintentará al abrir. */ }
  }
}
export function grupoBorrador(k){
  if(/^audio-consejo-[12]$/.test(k))return "multimedia/9.01";
  if(k.startsWith("caso-")&&Object.hasOwn(fuentes,k.split("-")[1]))return "estudios/"+k.split("-")[1];
  if(k.startsWith("pge-"))return "estudios/pge";
  if(k.startsWith("nike-"))return "estudios/nike";
  if(/^tfg-[0-5]$/.test(k))return "tfg/pib";
  if(k.startsWith("integrador-"))return "integradores/pib";
  if(k==="ed-ramas")return "datos/cnae";
  if(k==="ed-fuentes")return "datos/fuentes";
  if(k==="ed-produccion")return "datos/produccion";
  if(k==="ed-nota")return "datos/ediciones";
  if(k.startsWith("ed-sql-"))return "datos/sql";
  if(k.startsWith("comite-"))return "datos/comite";
  const m=/^(inv|sim)-([a-z]+)-/.exec(k);
  if(m)return (m[1]==="inv"?"investigacion/":"simulaciones/")+m[2];
}
const grupos=["especializaciones","recorridos","proyectos","tfg","integradores"];
const clavesFecha=new Set(["estudios/pge","estudios/nike",...Object.keys(fuentes).map(id=>"estudios/"+id),...recursos.filter(r=>["Especialización","Recorrido"].includes(r.tipo)).map(r=>r.url.slice(2)),...idsProyecto.map(id=>"proyectos/"+id),...recursos.filter(r=>["TFG","Estudio","Integrador","Simulación"].includes(r.tipo)).map(r=>r.url.slice(14))]);
for(const id of ["carpeta","datos/cnae","datos/fuentes","datos/produccion","datos/ediciones","datos/sql","multimedia/9.01"])clavesFecha.add(id);
export function validarEdiciones(datos){
  return Object.fromEntries(Object.entries(datos||{}).filter(([k,v])=>clavesFecha.has(k)&&entero(v,1,8640000000000000)));
}

// Unidad indivisible de importación. Un estudio incluye hipótesis, parámetros y notas.
export function agrupar(estado){
  const mapa=new Map();
  if(estado.carpeta)mapa.set("carpeta",estado.carpeta);
  if(estado.empresa)mapa.set("arlanza",estado.empresa);
  for(const grupo of grupos)for(const [id,v] of Object.entries(estado[grupo]||{}))mapa.set(grupo+"/"+id,v);
  const borradores=estado.borradores||{};
  for(const [k,v] of Object.entries(borradores)){
    const g=grupoBorrador(k);
    if(!g)continue;
    if(g==="tfg/pib")mapa.set(g,proyecto("pib",estado.tfg,borradores));
    else if(g==="integradores/pib")mapa.set(g,expediente("pib",estado.integradores,borradores));
    else mapa.set(g,{...mapa.get(g),[k]:v});
  }
  return mapa;
}
export function conflictos(local,archivo){
  const a=agrupar(local),b=agrupar(archivo);
  return [...b.keys()].filter(k=>a.has(k)&&!iguales(a.get(k),b.get(k)));
}
export function combinar(local,archivo,elegidas={},soloTrabajos=false){
  const salida={...(soloTrabajos?local:archivo)};
  const a=agrupar(local),b=agrupar(archivo),ediciones={};
  const borradores=Object.fromEntries(Object.entries(salida.borradores||{}).filter(([k])=>!grupoBorrador(k)));
  for(const g of grupos)delete salida[g];
  for(const clave of new Set([...a.keys(),...b.keys()])){
    const desdeArchivo=!a.has(clave)||b.has(clave)&&elegidas[clave]==="archivo";
    const v=(desdeArchivo?b:a).get(clave);
    const fecha=(desdeArchivo?archivo:local).ediciones?.[clave];
    if(fecha)ediciones[clave]=fecha;
    const pos=clave.indexOf("/"),g=clave.slice(0,pos),id=clave.slice(pos+1);
    if(clave==="carpeta")salida.carpeta=v;
    else if(clave==="arlanza")salida.empresa=v;
    else if(grupos.includes(g)) (salida[g]??={})[id]=v;
    else Object.assign(borradores,v);
  }
  if(Object.keys(borradores).length)salida.borradores=borradores;
  else delete salida.borradores;
  salida.ediciones=ediciones;
  return salida;
}
const porURL=new Map(recursos.map(r=>[r.url,r]));
export const fechaCorta=ms=>ms?new Date(ms).toLocaleString("es-ES",{dateStyle:"medium",timeStyle:"short"}):"Sin fecha registrada";
export function listarTrabajos(estado){
  const filas=[];
  for(const [clave,v] of agrupar(estado)){
    if(clave==="carpeta"){
      const n=v.piezas.filter(p=>p.incluir).length;
      filas.push({clave,tipo:"Carpeta",titulo:v.titulo||"Carpeta de evidencias",url:"#/evidencias",fecha:estado.ediciones?.carpeta,
        fase:n?"Para revisar":"En curso",paso:n+" de "+v.piezas.length+" evidencias seleccionadas"});
      continue;
    }
    const [grupo,id,periodo]=clave.split("/");
    const base=grupo==="especializaciones"||grupo==="multimedia"||grupo==="estudios"||grupo==="proyectos"||grupo==="recorridos"?"#/"+grupo+"/":"#/laboratorio/"+grupo+"/";
    const recurso=porURL.get(grupo==="arlanza"?"#/laboratorio/arlanza":base+id);
    if(!recurso)continue;
    let fase="En curso",paso,plazo=null;
    if(grupo==="especializaciones"){
      const {n,paso}=avance(id,v);
      filas.push({...recurso,clave,fecha:estado.ediciones?.[clave],fase:n===5?"Terminados":"En curso",paso});
      continue;
    }
    if(grupo==="recorridos"){
      const estadoRuta=situacion(v);
      filas.push({...recurso,clave,...estadoRuta,fecha:estado.ediciones?.[clave]});
      continue;
    }
    if(grupo==="proyectos"){
      const final=periodo?v.paso===3:v.fase===2;
      if(final)fase="Terminados";
      paso=periodo?["Fijar previsión","Contrastar el avance","Revisar la segunda entrega","Consultar nota y rúbrica"][v.paso]:
        ["Justificar la decisión","Completar cálculos y dictamen","Consultar informe y rúbrica"][v.fase];
    }else if(grupo==="tfg"){
      const p=calendario(v).find(x=>x.estado!=="Entregada");
      if(!p)fase=puntuacion(v)===null?"Para revisar":"Terminados";
      plazo=p?.fecha;
      paso=realizadas(v)+"/6 · "+(p?.nombre||(fase==="Terminados"?"Ver memoria":"Valorar la rúbrica"))+(plazo?" · "+fechaES(plazo):"");
    }else if(grupo==="integradores"){
      const d=v.actual;
      if(!d&&!v.historial.length)continue;
      fase=!d?"Terminados":d.fase==="revision"?"Para revisar":"En curso";
      paso=d?({informe:"Cálculos e informe",defensa:"Preparar defensa",revision:"Completar la rúbrica"})[d.fase]:"Consultar actas";
    }else if(grupo==="investigacion"){
      const pref="inv-"+id+"-",n=[0,1,2].filter(j=>v[pref+"nota"+j]?.trim()).length;
      const criterios=(v[pref+"lista"]||"").split("1").length-1;
      const calculos=[0,1].every(j=>corregir(v[pref+"valor"+j]||"",0)!=="formato");
      if(n===3&&calculos)fase=criterios===4?"Terminados":"Para revisar";
      const siguiente=n===0?"Plantear la hipótesis":!calculos?"Completar los cálculos":n<3?"Defender los resultados":criterios<4?"Revisar los criterios":"Ver cuaderno";
      paso=siguiente+" · "+n+" de 3 notas · "+criterios+" de 4 criterios";
    }else if(grupo==="estudios"&&Object.hasOwn(fuentes,id)){
      const pref="caso-"+id+"-";
      const fin=v[pref+"fin"],test=v[pref+"test"]!==undefined;
      fase=fin?(test?"Terminados":"Para revisar"):"En curso";
      paso=!test?"Contestar la pregunta final":fin?"Consultar el caso":"Revisar la decisión";
      if(id==="svb"||v[pref+"lecturas"]||v[pref+"prueba"]||v[pref+"hipotesis"]){
        const leidos=(v[pref+"lecturas"]||"").split("1").length-1;
        const respuestas=id==="svb"?(v[pref+"examen"]||"").replaceAll("-","").length:(v[pref+"prueba"]||"").replaceAll("-","").length+Number(test);
        if(id!=="svb"&&fin&&(respuestas<6||leidos<10||!v[pref+"nota"]?.trim()))fase="Para revisar";
        paso=leidos+"/10 apartados · "+respuestas+"/6 respuestas · "+paso;
      }
    }else if(clave==="estudios/pge"){
      const n=Object.keys(v).filter(k=>k.startsWith("pge-leido-")).length;
      const informe=!!v["pge-nota-14"]?.trim();
      const respuestas=(v["pge-test"]||"").replaceAll("-","").length;
      if(n===14)fase=informe&&respuestas===14?"Terminados":"Para revisar";
      paso=n+"/14 capítulos · "+respuestas+"/14 respuestas · "+(informe?"Ver informe":"Redactar el informe");
    }else if(clave==="estudios/nike"){
      const n=Object.keys(v).filter(k=>k.startsWith("nike-leido-")).length;
      const informe=!!v["nike-nota-10"]?.trim();
      const evaluado=v["nike-test"]&&!v["nike-test"].includes("-");
      if(n===10)fase=informe&&evaluado?"Terminados":"Para revisar";
      paso=n+" de 10 capítulos · "+(!informe?"Redactar el informe":!evaluado?"Completar evaluación":"Consultar el informe");
    }else if(clave==="multimedia/9.01"){
      const n=Object.values(v).filter(t=>t.trim()).length;
      if(n===2)fase=estado.medios?.["9.01"]?.rubrica?"Terminados":"Para revisar";
      paso=n+" de 2 objeciones · "+(n<2?"Escribir respuestas":fase==="Terminados"?"Consultar la defensa":"Defender la decisión");
    }else if(clave==="datos/cnae"){
      const {fase:j,t}=JSON.parse(v["ed-ramas"]);
      fase=j===3?"Terminados":j===2?"Para revisar":"En curso";
      paso=t+" · "+["Enlazar CNAE","Estimar por ramas","Separar los efectos","Consultar informe"][j];
    }else if(clave==="datos/fuentes"){
      const j=JSON.parse(v["ed-fuentes"]).fase;
      fase=j===4?"Terminados":j===3?"Para revisar":"En curso";
      paso=["Contrastar unidades","Elegir pesos","Incorporar la ETCL","Defender la estimación","Consultar informe"][j];
    }else if(clave==="datos/produccion"){
      const j=JSON.parse(v["ed-produccion"]).fase;
      fase=j===5?"Terminados":j===4?"Para revisar":"En curso";
      paso=["Depurar lote","Elegir ajuste","Estimar la D.1","Explicar revisión","Firmar nota","Consultar informe"][j];
    }else if(clave==="datos/ediciones"){
      const n=JSON.parse(v["ed-nota"]).fase;
      fase=n===3?"Terminados":n>0?"Para revisar":"En curso";
      paso=["Fijar la previsión","Evaluar el avance","Revisar el titular","Descargar la nota"][n];
    }else if(clave==="datos/sql"){
      const n=Number(v["ed-sql-paso"]||0);
      fase=n===2?(v["ed-sql-titulo"]?.trim()?"Terminados":"Para revisar"):"En curso";
      paso=fase==="Terminados"?"Consultar el gráfico":["Detectar el duplicado","Comprobar el agregado","Redactar el titular"][n];
    }else if(grupo==="arlanza"){
      paso="Contrastar el escenario de caja y valoración";
      fase="Para revisar";
    }else{
      const n=(grupo==="datos"?v["comite-votos"]:v["sim-"+id+"-pasos"])?.length||0;
      const total=/^(bce|airef|cnmc|supervision|direccion|fondo)$/.test(id)?5:3;
      if(n===total)fase="Terminados";
      paso=n===total?"Ver el balance":"Tomar la decisión "+(n+1)+" de "+total;
    }
    const fecha=estado.ediciones?.[clave]||v.historial?.[0]?.fecha;
    filas.push({...recurso,clave,titulo:recurso.titulo+(periodo?" · "+periodo:""),url:recurso.url+(periodo?"/"+periodo:""),fecha,fase,paso,plazo});
  }
  return filas.sort((a,b)=>(b.fecha||0)-(a.fecha||0)||a.titulo.localeCompare(b.titulo,"es"));
}

// El acceso a sessionStorage también puede lanzar una excepción.
export function recuperarSesion(local){
  let sesion;
  try{sesion=leerSesion(window.sessionStorage);}catch{return {estado:local,claves:[],copia:null};}
  const {proyectos,claves}=sesion;
  if(!Object.keys(proyectos).length)return {estado:local,claves,copia:null};
  const distintas=new Set(conflictos(local,{proyectos}));
  const pendientes=Object.fromEntries(Object.entries(proyectos).filter(([id])=>distintas.has("proyectos/"+id)));
  return {estado:combinar(local,{proyectos},{},true),claves,
    copia:distintas.size?{estado:{proyectos:pendientes},sesion:true}:null};
}
