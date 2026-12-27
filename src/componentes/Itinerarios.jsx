import React,{useState} from "react";
import {ITINERARIOS,porItinerario,nivelInicial,pruebaDeNivel,evaluar,pasosDeRuta} from "../itinerarios.js";
import {TEMAS} from "../datos/temario.js";
import {porId,sumar,nivelDe,fechaLocal} from "../practica.js";
import {enLinea} from "./secciones.jsx";

const titulos=Object.fromEntries(TEMAS.map(t=>[t.codigo,t.t]));
const enlace=paso=>"#/"+paso.tipo+"/"+paso.codigo;
const titulo=p=>p.tipo==="ficha"?titulos[p.codigo]:porId[p.codigo].titulo;

export function AccesoRuta({perfil,estudiados,historial}){
  const ruta=porItinerario[perfil?.activo];
  const paso=ruta&&pasosDeRuta(ruta,perfil.resultados[ruta.id],estudiados,historial)[0];
  return <section className="panelLab accesoRuta">
    <p className="eyebrow">Itinerarios personalizados</p>
    {ruta?<><h2>{ruta.titulo}</h2>
      {paso?<p>{paso.motivo} · <a href={enlace(paso)}>{paso.codigo} {titulo(paso)} →</a></p>:<p>Has terminado los pasos disponibles de este itinerario.</p>}</>:
      <p>Elige un objetivo y responde a seis preguntas. Obtendrás una secuencia de lecturas y prácticas adaptada a tus resultados.</p>}
    <a className="boton" href={ruta?"#/ruta/"+ruta.id:"#/ruta/nivel"}>{ruta?"Ver mi itinerario":"Hacer la prueba de nivel"} →</a>
  </section>;
}

function Diagnostico({ruta,banco,guardar,cancelar}){
  const [lista]=useState(()=>pruebaDeNivel(ruta,banco));
  const [i,I]=useState(0),[respuestas,R]=useState([]);
  const p=lista[i];
  const elegir=k=>{const copia=[...respuestas];copia[i]=k;R(copia);};
  function avanzar(e){
    e.preventDefault();
    if(respuestas[i]===undefined)return;
    if(i===lista.length-1) guardar(evaluar(lista,respuestas),lista,respuestas);
    else I(i+1);
    window.scrollTo(0,0);
  }
  return <section className="panelLab">
    <p className="eyebrow" aria-live="polite">Prueba de nivel · {i+1} de {lista.length}</p>
    <progress max={lista.length} value={i} aria-label="Preguntas anteriores"/>
    <form onSubmit={avanzar}>
      <fieldset key={p.id} className="respuestasLab"><legend>{enLinea(p.q)}</legend>
        {p.opciones.map((op,k)=><label key={k}><input type="radio" name="nivel" checked={respuestas[i]===k} onChange={()=>elegir(k)}/><span>{enLinea(op)}</span></label>)}
        <label><input type="radio" name="nivel" checked={respuestas[i]===-1} onChange={()=>elegir(-1)}/>No lo sé</label>
      </fieldset>
      <div className="opcionesLab">
        <button className="boton" disabled={respuestas[i]===undefined}>{i===5?"Ver mi itinerario":"Siguiente →"}</button>
        {i>0&&<button type="button" className="botonMini" onClick={()=>I(i-1)}>Anterior</button>}
        <button type="button" className="botonMini" onClick={cancelar}>Cancelar prueba</button>
      </div>
    </form>
    <small>Solo se guarda el último resultado de este itinerario al entregar. Si sales antes, se descartan las respuestas. «No lo sé» cuenta como fallo.</small>
  </section>;
}

export default function Itinerarios({id,banco,perfil,guardar,estudiados,historial}){
  const ruta=porItinerario[id];
  const [enPrueba,probar]=useState(false),[revision,revisar]=useState(null);
  const resultados=perfil?.resultados||{};
  if(!ruta)return <main className="envoltorio laboratorio">
    <a href="#/ruta">← Ruta de estudio</a>
    <h1 className="titular">Elige tu itinerario</h1>
    <p className="lede">Cada prueba tiene seis preguntas, dos por tema. La recomendación prioriza los fallos y se actualiza al estudiar y resolver casos. El diagnóstico es orientativo y se guarda aparte del repaso.</p>
    <div className="listaLabs">{ITINERARIOS.map(r=>{
      const resultado=resultados[r.id];
      return <a key={r.id} className="casoLink" href={"#/ruta/"+r.id}>
        <div className="lineaLab"><span className="eyebrow">{resultado?sumar(resultado.puntos)+" de 6 · "+nivelInicial(sumar(resultado.puntos)):"6 preguntas"}</span></div>
        <h3>{r.titulo}</h3><span>{r.meta}</span>
        <div className="lineaLab">{resultado?"Consultar resultados":"Preparar prueba"} →</div>
      </a>;
    })}</div>
  </main>;

  const resultado=resultados[id];
  const pasos=resultado&&pasosDeRuta(ruta,resultado,estudiados,historial);
  const nota=resultado&&sumar(resultado.puntos);
  function terminar(r,lista,respuestas){
    guardar({activo:id,resultados:{...resultados,[id]:r}});
    revisar({lista,respuestas});probar(false);
  }
  return <main className="envoltorio estrecho laboratorio itinerario">
    <a href="#/ruta/nivel">← Todos los itinerarios</a>
    <h1 className="titular">{ruta.titulo}</h1>
    {enPrueba?<Diagnostico ruta={ruta} banco={banco} guardar={terminar} cancelar={()=>probar(false)}/>:<>
      {resultado?<section className="panelLab">
        <p className="eyebrow">Diagnóstico del {resultado.fecha.split("-").reverse().join("/")}</p>
        <h2>{nivelInicial(nota)} · {nota} de 6 aciertos</h2>
        <div className="tablaLab"><table><thead><tr><th>Tema</th><th>Prueba</th><th>Práctica</th></tr></thead>
          <tbody>{ruta.tramos.map(([,codigo],i)=><tr key={codigo}><th><a href={"#/laboratorio/"+codigo}>{porId[codigo].titulo}</a></th>
            <td>{resultado.puntos[i]} / 2</td><td>{nivelDe(historial[codigo],fechaLocal())}</td></tr>)}</tbody></table></div>
        <p>Con 0 aciertos en un tema, empieza por sus fundamentos cuando los haya. Con 1, revisa el ejemplo. Con 2, pasa directamente a la práctica. El diagnóstico permite saltar una lectura sin marcarla como estudiada. Para acreditar el dominio en la aplicación, resuelve el caso sin ayuda en dos fechas separadas por al menos tres días.</p>
        {pasos.length?<><ol className="pasosLab">{pasos.map(p=><li key={enlace(p)}>
          <div><small>{p.motivo} · {p.tipo==="ficha"?"Lectura":"Práctica"}</small>
            <a href={enlace(p)}>{p.codigo} {titulo(p)}</a></div></li>)}</ol>
          <a className="boton" href={enlace(pasos[0])}>Continuar con {pasos[0].codigo} →</a></>:
          <p className="lectura">Has resuelto los tres casos sin ayuda. Para confirmar un caso aplicado, repítelo cuando hayan pasado tres días desde el primer acierto.</p>}
        {perfil.activo!==id&&<button className="botonMini" onClick={()=>guardar({activo:id,resultados})}>Usar esta ruta como principal</button>}
      </section>:<p className="lede">{ruta.meta}. Responde sin consultar las fichas. Obtendrás la corrección al finalizar y podrás revisar cada respuesta antes de empezar a estudiar.</p>}
      {revision&&<details className="calculoLab"><summary>Revisar las seis respuestas de esta sesión</summary>
        {revision.lista.map((p,i)=><div className="lectura" key={p.id} data-error={revision.respuestas[i]!==p.correcta}>
          <b>{i+1}. {enLinea(p.q)}</b><p>Tu respuesta · {enLinea(p.opciones[revision.respuestas[i]]||"No lo sé")}</p>
          <p>Correcta · {enLinea(p.opciones[p.correcta])}</p>{enLinea(p.a)}</div>)}</details>}
      <div className="opcionesLab"><button className="boton" data-secundario={!!resultado} disabled={!banco} onClick={()=>probar(true)}>{!banco?"Cargando preguntas…":resultado?"Repetir prueba":"Empezar prueba de nivel"}</button>
        <a href="#/ruta">Ruta por prerrequisitos</a></div>
      <small>0–2 aciertos · Fundamentos. 3–4 · Aplicación. 5–6 · Profundización. La puntuación orienta el estudio sin modificar tus fichas ni tus intentos.</small>
    </>}
  </main>;
}
