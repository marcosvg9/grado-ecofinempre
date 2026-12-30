import React,{useState} from "react";
import {orientar,nuevaPregunta,problema,corregir,planSemanal} from "../tutor.js";
import {hoyISO} from "../repaso.js";
import {episodios} from "../multimedia.js";
import "./tutor.css";

const dia=f=>new Date(f+"T12:00:00").toLocaleDateString("es-ES",{weekday:"short",day:"numeric",month:"short"});
const niveles=["","Base","Aplicación"];
export default function Tutor({estado,registrar}){
  const hoy=hoyISO(),grupos=orientar(estado,hoy);
  const [sesion,cambiar]=useState(null),[texto,escribir]=useState(""),[ayuda,ayudar]=useState(false);
  const [resultado,mostrar]=useState(null),[aviso,avisar]=useState("");
  const siguiente=grupos[0],actual=sesion?.items[sesion.i],c=actual&&problema(actual.id,actual.nivel,actual.semilla);
  const grupo=id=>grupos.find(g=>g.id===id);
  const listo=resultado!==null;
  const iniciar=s=>{cambiar(s);escribir("");ayudar(false);mostrar(null);avisar("");};
  function empezar(id){
    const seleccion=id?[grupo(id)]:grupos.slice(0,5);
    iniciar({items:seleccion.map(g=>nuevaPregunta(g)),i:0,bien:0,guiadas:0});
  }
  function enviar(e){
    e.preventDefault();
    if(listo)return;
    const acierto=corregir(c,texto);
    if(acierto===null)return avisar("Introduce un número sin unidad ni separador de miles.");
    registrar({...actual,acierto,pista:ayuda,fecha:hoy});
    mostrar(acierto);avisar("");
    cambiar({...sesion,bien:sesion.bien+Number(acierto&&!ayuda),guiadas:sesion.guiadas+Number(acierto&&ayuda)});
  }
  const historial=estado.tutor||[];
  return <main className="envoltorio estrecho aulaCampus tutor">
    <p className="selloCampus">Tutor · Diez competencias</p>
    <h1 className="titular">Tu próxima práctica</h1>
    {!sesion?<section className="papelAula destacado">
      <small>Primera recomendación · {siguiente.tema.codigo}</small>
      <h2>{siguiente.tema.t}</h2><p>{siguiente.motivo}</p>
      <div className="filaCampus"><a className="cta" href={siguiente.destino}>Abrir actividad →</a>
      <button className="cta suave" onClick={()=>empezar(null)}>Prueba adaptativa · 5 cálculos</button></div>
      <p>La prueba plantea un caso por competencia prioritaria. Cada respuesta ajusta la próxima práctica y se guarda por separado de tus exámenes.</p>
    </section>:<section className="papelAula" aria-live="polite">
      <small>{sesion.i+1} de {sesion.items.length} · {niveles[actual.nivel]} · {grupo(actual.id).nombre}</small>
      <h2>{c.enunciado}</h2>
      <form onSubmit={enviar}>
        <label>Respuesta en {c.unidad}<input type="text" autoComplete="off" disabled={listo} value={texto} onChange={e=>escribir(e.target.value)}/></label>
        <p>Usa coma o punto decimal. Redondea a dos decimales si hace falta.</p>
        {!listo&&<div className="filaCampus"><button className="cta">Comprobar</button>
          <button type="button" className="cta suave" disabled={ayuda} onClick={()=>ayudar(true)}>Ver pista</button></div>}
        {ayuda&&<p><b>Pista</b> · {c.pista}</p>}
        {aviso&&<p role="alert">{aviso}</p>}
      </form>
      {listo&&<div className="correccionTutor">
        <h3>{resultado?ayuda?"Acierto con pista":"Acierto autónomo":"Revisa el cálculo"}</h3>
        <p>{c.formula} ≈ <strong>{c.valor.toLocaleString("es-ES",{maximumFractionDigits:2})} {c.unidad}</strong></p>
        {!ayuda&&<p>{c.pista}</p>}
        <div className="enlacesCampus"><a href={"#/ficha/"+c.codigo}>Revisar ficha {c.codigo}</a>
        {episodios[c.codigo]&&<a href={"#/multimedia/"+c.codigo}>Escuchar el caso</a>}</div>
        {sesion.i+1<sesion.items.length?<button className="cta" onClick={()=>iniciar({...sesion,i:sesion.i+1})}>Siguiente cálculo →</button>:<>
          <p>Fin de la práctica · {sesion.bien} sin ayuda · {sesion.guiadas} con pista · {sesion.items.length-sesion.bien-sesion.guiadas} por revisar.</p>
          <button className="cta" onClick={()=>empezar(actual.id)}>Otros datos · {niveles[grupo(actual.id).nivel]}</button>
        </>}
      </div>}
      <button className="cta suave" onClick={()=>iniciar(null)}>Volver al plan</button>
    </section>}
    {!sesion&&<>
      <section className="papelAula"><h2>Los próximos siete días</h2>
        <p>El plan se recalcula al volver según tus resultados. Empieza por los errores recurrentes, las preguntas pendientes y los cálculos que necesitaron ayuda.</p>
        {planSemanal(grupos,hoy).map(p=><a key={p.fecha} href={p.url} className="diaTutor">
          <time dateTime={p.fecha}>{dia(p.fecha)}</time><span><b>{p.codigo}</b> · {p.tarea}</span><span>→</span>
        </a>)}
      </section>
      <section className="papelAula"><h2>Entrenar por competencia</h2>
        <p>Un acierto autónomo da paso al nivel de aplicación. Si fallas o pides ayuda, la siguiente práctica vuelve a la base. También puedes empezar en aplicación si ya has resuelto dos casos de una ficha.</p>
        {grupos.map(g=><div key={g.id} className="filaTutor">
          <div><b>{g.nombre}</b><br/><small>{g.fallos} preguntas por revisar · {g.intentos} intentos de cálculo</small></div>
          <button className="cta suave" aria-label={"Practicar "+g.nombre} onClick={()=>{empezar(g.id);window.scrollTo(0,0);}}>{niveles[g.nivel]} →</button>
        </div>)}
      </section>
      <details className="papelAula"><summary>Historial de cálculos · {historial.length} de 120</summary>
        <p>Se guardan los últimos 120 intentos en tu navegador y en tu copia de progreso. Las recomendaciones se calculan aquí, sin enviar respuestas a un servidor.</p>
        {historial.slice().reverse().map((t,i)=>{
          const p=problema(t.id,t.nivel,t.semilla);
          return <div key={i} className="entradaTutor"><small>{dia(t.fecha)} · {grupo(t.id).nombre} · {t.acierto?t.pista?"Con pista":"Sin ayuda":"Por revisar"}</small>
            <p>{p.enunciado}</p><a href={"#/ficha/"+p.codigo}>{p.formula} ≈ {p.valor.toLocaleString("es-ES",{maximumFractionDigits:2})} {p.unidad}</a></div>;
        })}
      </details>
      <div className="enlacesCampus"><a href="#/diagnostico">Diagnóstico general</a><a href="#/refuerzo">Mis errores</a><a href="#/competencias">Mapa de competencias</a></div>
    </>}
  </main>;
}
