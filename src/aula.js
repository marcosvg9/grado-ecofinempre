import {TEMAS,AREAS} from "./datos/temario.js";
import estructura from "./datos/estructuraTest.js";
import {corregir} from "./avanzado/correccion.js";

const temas=new Map(TEMAS.map(t=>[t.codigo,t]));
export const longitud=8;

// El nivel pertenece a la ficha. No es una dificultad psicométrica estimada.
export function siguientePregunta(banco,area,items,examenes=[],azar=Math.random){
  const indice=new Map(banco.map(p=>[p.id,p]));
  const anteriores=items.map(i=>indice.get(i.id));
  const usadas=new Set(anteriores.map(p=>p.codigo));
  const bloques=new Set(anteriores.map(p=>p.bloque));
  const ultima=anteriores.at(-1);
  const objetivo=ultima?Math.min(4,Math.max(1,ultima.nivel+(ultima.correcta===items.at(-1).r?1:-1))):2;
  const debiles=new Map();
  for(const e of examenes){
    if(e.fin===null)continue;
    for(const i of e.items){
      const p=indice.get(i.id);
      if(p&&i.r>=0&&!debiles.has(p.codigo))debiles.set(p.codigo,p.correcta!==i.r);
    }
  }
  let mejor=Infinity,candidatas=[];
  for(const p of banco){
    if(!p.opciones||usadas.has(p.codigo)||area&&temas.get(p.codigo)?.area!==area)continue;
    const coste=Math.abs(p.nivel-objetivo)*4+(debiles.get(p.codigo)?0:2)+Number(bloques.has(p.bloque));
    if(coste<mejor){mejor=coste;candidatas=[];}
    if(coste===mejor)candidatas.push(p);
  }
  const p=candidatas[Math.floor(azar()*candidatas.length)];
  return {id:p.id,r:null};
}

export function casoDe(ficha,indice){
  const i=ficha.secciones.findIndex(s=>s.contenido.some(b=>b.tipo==="seminario"));
  const anterior=ficha.secciones[i-1]?.contenido[0];
  return {contexto:anterior?.tipo==="parrafos"?anterior.items[0]:"",
    caso:ficha.secciones[i].contenido.find(b=>b.tipo==="seminario").casos[indice]};
}

export function puntuar(caso,escrito){
  const aciertos=caso.campos.map(([,valor],i)=>corregir(escrito.datos[i]||"",valor)==="acierto");
  const calculo=4*aciertos.filter(Boolean).length/aciertos.length;
  const redaccion=escrito.rubrica.filter((v,i)=>v&&(i<3?escrito.teoria:escrito.interpretacion).trim()).length;
  return {aciertos,calculo,redaccion,total:calculo+redaccion};
}

const texto=(s,n)=>typeof s==="string"&&s.length<=n;
function pruebaValida({area,items,fin}){
  if(area!==""&&!AREAS.some(a=>a.id===area))return false;
  if(!Array.isArray(items)||items.length<1||items.length>longitud||typeof fin!=="boolean")return false;
  const vistas=new Set();
  for(const [k,item] of items.entries()){
    if(!item||!texto(item.id,25))return false;
    const [,codigo,pos]=/^(\d{1,2}\.\d{2})#t(0|[1-9]\d*)$/.exec(item.id)||[];
    const n=estructura[codigo]?.[pos];
    if(!n||vistas.has(codigo)||area&&temas.get(codigo)?.area!==area)return false;
    vistas.add(codigo);
    if(item.r===null?k!==items.length-1:!Number.isInteger(item.r)||item.r<0||item.r>=n)return false;
  }
  return fin===(items.length===longitud&&items.at(-1).r!==null);
}

export function validarAula(datos){
  const aula={};
  if(typeof datos?.grande==="boolean")aula.grande=datos.grande;
  const p=datos?.prueba,e=datos?.escrito;
  if(p&&pruebaValida(p))aula.prueba={area:p.area,items:p.items.map(({id,r})=>({id,r})),fin:p.fin};
  if(e&&temas.has(e.codigo)&&[0,1,2].includes(e.caso)&&typeof e.fin==="boolean"&&
    texto(e.teoria,8000)&&texto(e.interpretacion,8000)&&Array.isArray(e.datos)&&e.datos.length<=2&&
    e.datos.every(v=>texto(v,48))&&Array.isArray(e.rubrica)&&e.rubrica.length===6&&e.rubrica.every(v=>typeof v==="boolean")){
    const {codigo,caso,teoria,datos,interpretacion,rubrica,fin}=e;
    aula.escrito={codigo,caso,teoria,datos,interpretacion,rubrica,fin};
  }
  return aula;
}
