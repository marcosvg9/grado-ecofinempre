import React,{useEffect,useState} from "react";
import {AREAS,BLOQUES,TEMAS,NIVELES} from "../datos/temario.js";
import {cargarFicha} from "../datos/fichas/index.js";
import {enLinea} from "./secciones.jsx";
import {siguientePregunta,longitud,casoDe,puntuar} from "../aula.js";

function Diagnostico({estado,banco,guardar,registrarTest}){
  const prueba=estado.aula?.prueba;
  const [area,elegir]=useState(prueba?.area||"");
  const [nuevo,preparar]=useState(false);
  const items=prueba?.items||[];
  const siguiente=(zona,previas)=>{
    const item=siguientePregunta(banco,zona,previas,estado.examenes);
    guardar({prueba:{area:zona,items:[...previas,item],fin:false}});
    preparar(false);
    window.scrollTo(0,0);
  };
  if(!prueba||nuevo)return <section className="papelAula">
    <h2>¿Qué quieres explorar?</h2>
    <p>Responde a ocho preguntas de fichas distintas. Tras cada acierto buscaremos un nivel superior y tras cada error, uno inferior. Si faltan temas de ese nivel, usaremos el más cercano y daremos prioridad a errores de tus exámenes tipo test.</p>
    <p>El nivel es el de la ficha. El resultado orienta tu estudio y queda separado de las notas del examen.</p>
    <label>Área del diagnóstico<select value={area} onChange={e=>elegir(e.target.value)}>
      <option value="">Todas las áreas</option>{AREAS.map(a=><option key={a.id} value={a.id}>{a.nombre}</option>)}
    </select></label>
    {prueba&&<p>Al empezar se sustituye el diagnóstico anterior.</p>}
    <div className="filaCampus"><button className="cta" onClick={()=>siguiente(area,[])}>Empezar diagnóstico</button>
    {prueba&&<button className="cta suave" onClick={()=>preparar(false)}>Volver al resultado</button>}</div>
  </section>;
  const detalle=items.map(i=>({...i,p:banco.find(p=>p.id===i.id)}));
  const {p,r}=detalle.at(-1),respondida=r!==null;
  const fallos=detalle.filter(i=>i.r!==null&&i.r!==i.p.correcta);
  if(prueba.fin)return <section className="papelAula">
    <p className="selloCampus">{AREAS.find(a=>a.id===prueba.area)?.nombre||"Todas las áreas"}</p>
    <h2>{longitud-fallos.length} de {longitud} aciertos</h2>
    {fallos.length?<><p>Empieza por los conceptos de base y vuelve a practicar antes de repetir.</p>
      <div className="enlacesCampus">{fallos.sort((a,b)=>a.p.nivel-b.p.nivel).map(({p})=><a href={"#/ficha/"+p.codigo} key={p.id}>{p.codigo} · {p.titulo} →</a>)}</div></>:
      <p>Has acertado esta selección. Prueba a justificar tus respuestas en un <a href="#/desarrollo">examen de desarrollo</a>.</p>}
    {!!fallos.length&&<a href="#/refuerzo">Practicar en el cuaderno de errores →</a>}
    <h3>Revisa las respuestas</h3>
    {detalle.map(({p,r})=><details key={p.id}><summary>{r===p.correcta?"Acierto":"Revisar"} · {p.codigo} · {enLinea(p.q)}</summary>
      <p>Elegiste «{enLinea(p.opciones[r])}». {enLinea(p.porque[r])}</p>
      {r!==p.correcta&&<p>{enLinea(p.a)}</p>}<a href={"#/ficha/"+p.codigo}>Estudiar la ficha →</a></details>)}
    <button className="cta" onClick={()=>{preparar(true);window.scrollTo(0,0);}}>Nuevo diagnóstico</button>
  </section>;
  const responder=i=>{
    registrarTest?.(p,i,"diagnostico");
    const copia=[...items.slice(0,-1),{id:p.id,r:i}];
    const fin=copia.length===longitud;
    guardar({prueba:{...prueba,items:copia,fin}});
    if(fin)window.scrollTo(0,0);
  };
  return <section className="papelAula" key={p.id}>
    <p className="selloCampus">Pregunta {items.length} de {longitud} · {NIVELES[p.nivel].nombre}</p>
    <progress max={longitud} value={items.length-Number(!respondida)} aria-label="Preguntas respondidas"/>
    <h2 aria-live="polite">{enLinea(p.q)}</h2>
    {p.opciones.map((op,i)=><button key={i} className="respuestaCampus" disabled={respondida}
      data-resultado={respondida?i===p.correcta?"bien":i===r?"mal":undefined:undefined} onClick={()=>responder(i)}>
      <b>{String.fromCharCode(65+i)}</b><span>{enLinea(op)}{respondida&&i===p.correcta?" ✓":respondida&&i===r?" ✗":""}</span>
    </button>)}
    {respondida&&<div role="status"><p><b>{r===p.correcta?"Correcto. ":"Revisa tu respuesta. "}</b>{enLinea(p.porque[r])}</p>
      {r!==p.correcta&&<p>{enLinea(p.a)}</p>}
      <button className="cta" onClick={()=>siguiente(prueba.area,items)}>Siguiente pregunta →</button></div>}
  </section>;
}

const criterios=[
  "He definido los conceptos centrales con precisión.",
  "He razonado la respuesta paso a paso.",
  "Mi conclusión responde a la pregunta y concuerda con la solución.",
  "He explicado qué significan los resultados y en qué unidades se expresan.",
  "He identificado un supuesto y una limitación concreta.",
  "He justificado una decisión con los resultados obtenidos."
];

function Entrega({escrito,guardar,banco,preparar}){
  const [ficha,cargar]=useState(null), [error,fallo]=useState(false);
  const {codigo,datos,rubrica,fin}=escrito;
  useEffect(()=>{
    let vigente=true;
    cargarFicha(codigo).then(f=>{if(vigente)cargar(f);}).catch(()=>{if(vigente)fallo(true);});
    return ()=>{vigente=false;};
  },[codigo]);
  if(error)return <p role="alert">No se pudo abrir la ficha. Recarga la página para volver a intentarlo.</p>;
  if(!ficha)return <p role="status">Abriendo el caso…</p>;
  const abiertas=banco.filter(p=>p.codigo===codigo&&!p.opciones);
  const pregunta=abiertas[escrito.caso%abiertas.length];
  const {contexto,caso}=casoDe(ficha,escrito.caso);
  const {aciertos,calculo,redaccion,total}=puntuar(caso,escrito);
  const editar=cambios=>guardar({escrito:{...escrito,...cambios}});
  const entregar=()=>{
    if(window.confirm("¿Entregar para ver las soluciones? Se cerrará la edición, incluso si hay respuestas en blanco.")){
      editar({fin:true});
      window.scrollTo(0,0);
    }
  };
  const texto=(campo,rotulo)=><label>{rotulo}<textarea maxLength={8000} rows="6" readOnly={fin} value={escrito[campo]} onChange={e=>editar({[campo]:e.target.value})}/></label>;
  return <>
    <p className="lede">{codigo} · {ficha.titulo} · Variante {escrito.caso+1}</p>
    {fin&&<section className="papelAula" aria-live="polite"><h2>Resultado orientativo · {total} / 10</h2>
      <p>Cálculos corregidos automáticamente · {calculo} / 4<br/>Argumentación autoevaluada · {redaccion} / 6</p>
      <a href="#rubrica" onClick={e=>{e.preventDefault();document.getElementById("rubrica")?.focus();}}>Completar la rúbrica ↓</a></section>}
    <section className="papelAula"><h2>1. Desarrollo · 3 puntos</h2>
      <p>{enLinea(pregunta.q)}</p>{texto("teoria","Explica y justifica tu respuesta.")}
      {fin&&<div className="solucionCampus"><b>Respuesta de referencia</b><p>{enLinea(pregunta.a)}</p></div>}
    </section>
    <section className="papelAula"><h2>2. Caso práctico · 4 puntos</h2>
      {contexto&&<p>{enLinea(contexto)}</p>}
      <p>{enLinea(caso.enunciado)}</p>
      <p className="nota">Usa dos decimales, coma o punto y sin separador de miles. Cada resultado vale {4/caso.campos.length} puntos.</p>
      {caso.campos.map(([nombre,valor,pista],i)=><div key={i}>
        <label>{nombre}<input type="text" maxLength={48} readOnly={fin} value={datos[i]||""} onChange={e=>{
          const copia=[...datos];copia[i]=e.target.value;editar({datos:copia});
        }}/></label>
        {fin&&<p><b>{aciertos[i]?"Correcto":"Revisar"} · {valor.toLocaleString("es-ES",{maximumFractionDigits:2})}</b> {aciertos[i]?"":pista}</p>}
      </div>)}
      {fin&&<div className="solucionCampus"><b>Solución razonada</b>{caso.solucion.map((s,i)=><p key={i}>{enLinea(s)}</p>)}</div>}
    </section>
    <section className="papelAula"><h2>3. Interpretación · 3 puntos</h2>
      {texto("interpretacion","Interpreta las cifras y recomienda una decisión. ¿De qué supuesto depende y qué limitación advertirías?")}
      {!fin&&<button className="cta" onClick={entregar}>Entregar y ver soluciones</button>}
    </section>
    {fin&&<section className="papelAula" id="rubrica" tabIndex={-1}><h2>Rúbrica de autoevaluación</h2>
      <p>Contrasta tu texto con las soluciones. Marca un punto por cada criterio cumplido. Una respuesta vacía puntúa cero.</p>
      {criterios.map((c,i)=><label className="criterioCampus" key={c}><input type="checkbox" checked={rubrica[i]} disabled={!(i<3?escrito.teoria:escrito.interpretacion).trim()}
        onChange={()=>editar({rubrica:rubrica.map((v,k)=>i===k?!v:v)})}/>{i<3?"Desarrollo":"Interpretación"} · {c}</label>)}
      <h3 aria-live="polite">Nota con autoevaluación · {total} / 10</h3>
      <a href={"#/ficha/"+codigo}>Volver a la ficha {codigo} →</a></section>}
    <button className="cta suave" onClick={()=>{preparar(true);window.scrollTo(0,0);}}>Elegir otro examen</button>
  </>;
}

function Desarrollo({estado,banco,guardar}){
  const escrito=estado.aula?.escrito;
  const [codigo,elegir]=useState(escrito?.codigo||TEMAS[0].codigo);
  const [caso,cambiar]=useState(0),[nuevo,preparar]=useState(false);
  const bloque=parseInt(codigo,10);
  if(escrito&&!nuevo)return <Entrega {...{escrito,guardar,banco,preparar}}/>;
  const empezar=()=>{
    if(escrito&&!window.confirm("Se sustituirá tu última entrega o borrador. ¿Empezar otro examen?"))return;
    guardar({escrito:{codigo,caso,teoria:"",datos:["",""],interpretacion:"",rubrica:Array(6).fill(false),fin:false}});
    preparar(false);
    window.scrollTo(0,0);
  };
  return <section className="papelAula">
    <h2>Prepara tu examen</h2>
    <p>Desarrolla una cuestión teórica, resuelve un caso e interpreta los resultados. El cálculo aporta 4 puntos. Los otros 6 los asignas tú con una rúbrica al entregar.</p>
    <p>Sin límite de tiempo. Se conserva el último examen en este navegador, por separado del historial de tipo test.</p>
    <label>Bloque<select value={bloque} onChange={e=>elegir(TEMAS.find(t=>t.bloque===+e.target.value).codigo)}>
      {BLOQUES.map(b=><option key={b.id} value={b.id}>{b.id} · {b.nombre}</option>)}</select></label>
    <label>Ficha<select value={codigo} onChange={e=>elegir(e.target.value)}>
      {TEMAS.filter(t=>t.bloque===bloque).map(t=><option key={t.codigo} value={t.codigo}>{t.codigo} · {t.t}</option>)}</select></label>
    <label>Variante<select value={caso} onChange={e=>cambiar(+e.target.value)}>
      {[0,1,2].map(n=><option key={n} value={n}>Caso {n+1}</option>)}</select></label>
    <div className="filaCampus"><button className="cta" onClick={empezar}>Empezar examen</button>
      {escrito&&<button className="cta suave" onClick={()=>preparar(false)}>Volver a mi examen</button>}</div>
  </section>;
}

export default function EvaluacionGuiada(props){
  const diagnostico=props.vista==="diagnostico";
  return <main className="envoltorio estrecho aulaCampus">
    <p className="selloCampus">Evaluación · {diagnostico?"Orientación":"Práctica escrita"}</p>
    <h1 className="titular">{diagnostico?"Diagnóstico adaptativo":"Examen de desarrollo"}</h1>
    {diagnostico?<Diagnostico {...props}/>:<Desarrollo {...props}/>}
  </main>;
}
