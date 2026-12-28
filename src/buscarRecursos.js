import {consultar,normalizar,trocear} from "./buscar.js";
import {recursos} from "./datos/recursosCampus.js";
import {TEMAS} from "./datos/temario.js";
import {listarTrabajos} from "./trabajos.js";

export const formatos=["Ficha",...new Set(recursos.map(r=>r.tipo))];
const temas=new Map(TEMAS.map(t=>[t.codigo,t]));
const ampliar=s=>normalizar(s).replace(/\bd[. ]?1\b/g,"remuneracion");
function indexar(r){
  const titulo=ampliar(r.titulo);
  const contenido=[titulo,r.tipo,r.fuente,r.temas,...r.fichas.map(k=>temas.get(k)?.t)].join(" ");
  return {r,titulo,palabras:trocear(ampliar(contenido))};
}
const catalogo=recursos.map(indexar);
const destacados={"d.1":["13.04","10.09","12.03"],horas:["10.15","10.09"],tesoreria:["7.08","6.08"],van:["7.03"],"diferencias en diferencias":["20.04"],revisiones:["15.08","10.10"]};
const personal=t=>t.url.replace(/(\/proyectos\/pib)\/\d{4}T\d$/,"$1");
export function buscarRecursos(indice,texto,estado={},tipo="",nivel=""){
  const consulta=ampliar(texto.trim().slice(0,120));
  const codigo=/^\d{1,2}\.\d{2}$/.test(consulta);
  const trabajos=listarTrabajos(estado);
  const visibles=catalogo.flatMap(x=>{
    const iniciados=trabajos.filter(t=>personal(t)===x.r.url);
    return iniciados.length?iniciados.map(indexar):[x];
  });
  const vale=r=>(!nivel||r.nivel===Number(nivel))&&(!tipo||(tipo==="Mis trabajos"?!!r.clave:tipo===r.tipo));
  const terminos=trocear(consulta);
  const actividades=visibles.filter(({r,palabras,titulo})=>vale(r)&&(
    codigo?r.fichas.includes(consulta):
    terminos.length?terminos.every(t=>palabras.some(p=>p.startsWith(t))):titulo.includes(consulta)
  )).map(({r,titulo})=>({r,peso:(r.clave?10:0)+(titulo.includes(consulta)?5:0)+
      (normalizar(r.temas).includes(normalizar(texto.trim()))?2:0)}))
    .sort((a,b)=>b.peso-a.peso).map(x=>x.r);
  let base={terminos,resultados:[]};
  if(indice&&(!tipo||tipo==="Ficha")){
    if(codigo||!consulta)base.resultados=indice.DOCS.filter(d=>!consulta||d.codigo===consulta);
    else if(terminos.length)base=consultar({indice:indice.INDICE,claves:indice.CLAVES,docs:indice.DOCS,consulta,limite:indice.DOCS.length});
    else base.resultados=indice.DOCS.filter(d=>normalizar(d.titulo).includes(consulta));
  }
  const fichas=base.resultados.map(d=>({...d,tipo:"Ficha",duracion:"25 min",fuente:temas.get(d.codigo)?.b,
    url:"#/ficha/"+d.codigo})).filter(vale);
  // Mostrar formatos distintos desde la primera pantalla sin perder el orden de relevancia.
  const q=normalizar(texto.trim());
  const codigos=Object.hasOwn(destacados,q)?destacados[q]:[];
  const puntos=k=>codigos.includes(k)?codigos.length-codigos.indexOf(k):0;
  fichas.sort((a,b)=>puntos(b.codigo)-puntos(a.codigo));
  const resultados=[];
  for(let i=0;i<Math.max(fichas.length,actividades.length);i++){
    if(fichas[i])resultados.push(fichas[i]);
    if(actividades[i])resultados.push(actividades[i]);
  }
  return {...base,resultados};
}
