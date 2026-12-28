import React,{useEffect,useMemo,useRef,useState} from "react";
import {BLOQUES} from "../datos/temario.js";
import {enLinea} from "./secciones.jsx";
import {nombreBloque,indiceTest,tamanos,preparar,tiempo,restante,puntuar,vence} from "../evaluacion.js";

export const notaTexto=n=>n.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2});
export const fechaBreve=t=>new Date(t).toLocaleDateString("es-ES",{day:"2-digit",month:"short",year:"numeric"});
export const verIntento=e=>"#/examen/intento/"+e.inicio;
const letra=i=>"ABCD"[i];
const primero=()=>window.scrollTo(0,0);
const activas=e=>e.items.filter(i=>i.r!==-1).length;
const rotulo=e=>(e.reintento?"Reintento · ":"")+nombreBloque(e.bloque);

export function Historial({lista,indice}){
  const [mostrar,todos]=useState(false);
  if(!lista.length)return null;
  return <section className="panelLab">
    <h2>Últimas entregas</h2>
    <div className="entregas">{lista.slice(0,mostrar?lista.length:5).map(e=>{
      const r=puntuar(e,indice);
      return <a key={e.inicio} href={verIntento(e)}>
        <span><b>{rotulo(e)}</b><small>{fechaBreve(e.fin)} · {r.aciertos} de {e.items.length} aciertos · {tiempo(Math.floor((e.fin-e.inicio)/1000))} min</small></span>
        <strong>{notaTexto(r.nota)} <span>→</span></strong>
      </a>;
    })}</div>
    {lista.length>5&&<button className="botonMini" onClick={()=>todos(!mostrar)}>{mostrar?"Ver menos":"Ver todas las entregas"}</button>}
  </section>;
}

function Configurar({bloqueInicial,iniciar}){
  const [bloque,elegir]=useState(bloqueInicial);
  const [n,cambiar]=useState(0),[reloj,modo]=useState(90);
  const opciones=tamanos(bloque),cantidad=n||(bloque?Math.min(20,opciones.at(-1)):2*BLOQUES.length);
  const segundos=reloj*cantidad;
  return <section className="panelLab configurarEx">
    <p className="eyebrow">01 · Contenido</p>
    <label>Materia
      <select value={bloque} onChange={ev=>{elegir(+ev.target.value);cambiar(0);}}>
        <option value="0">General · Los {BLOQUES.length} bloques</option>
        {BLOQUES.map(b=><option key={b.id} value={b.id}>{b.id} · {b.nombre}</option>)}
      </select>
    </label>
    <p>{bloque?"Las preguntas se reparten entre las fichas del bloque antes de repetir tema.":`Cada bloque aporta ${cantidad/BLOQUES.length} ${cantidad===BLOQUES.length?"pregunta":"preguntas"} y pesa un ${(100/BLOQUES.length).toLocaleString("es-ES",{maximumFractionDigits:2})} % de la nota, independientemente de cuántas fichas contenga. Puedes examinarte de temas que aún no hayas marcado como estudiados.`}</p>
    <div className="ajustesEx">
      <label>Preguntas
        <select value={cantidad} onChange={ev=>cambiar(+ev.target.value)}>
          {opciones.map(k=><option key={k} value={k}>{k}{bloque>0&&k===opciones.at(-1)?" · Bloque completo":""}</option>)}
        </select>
      </label>
      <label>Tiempo por pregunta
        <select value={reloj} onChange={ev=>modo(+ev.target.value)}>
          <option value={60}>1 minuto</option><option value={90}>1 min 30 s</option>
          <option value={120}>2 minutos</option><option value={0}>Sin límite</option>
        </select>
      </label>
    </div>
    <div className="resumenEx">
      <p className="eyebrow">02 · Condiciones</p>
      <h2>{cantidad} preguntas · {segundos?tiempo(segundos)+" min":"Sin límite"}</h2>
      <p>Nota sobre 10. Cada acierto suma lo mismo. Los errores y las preguntas en blanco valen cero. Verás las soluciones al entregar.</p>
      <p>{segundos?"El tiempo es común a toda la prueba. Sigue corriendo aunque cierres la página y, al agotarse, se entrega lo que hayas respondido.":"Puedes salir y continuar más tarde en este navegador. El tiempo transcurrido incluye las pausas."}</p>
      <button className="boton" onClick={()=>iniciar({bloque,cantidad,limite:segundos})}>Empezar examen →</button>
    </div>
  </section>;
}

function Reloj({e}){
  const [ahora,actualizar]=useState(Date.now);
  useEffect(()=>{
    const id=setInterval(()=>actualizar(Date.now()),500);
    return ()=>clearInterval(id);
  },[]);
  const queda=restante(e,ahora);
  return <strong className="relojEx" role="timer" data-urgente={queda<=60}>
    {e.limite?"Quedan ":"Tiempo "}{tiempo(e.limite?queda:Math.max(0,Math.floor((ahora-e.inicio)/1000)))}
  </strong>;
}

function EnCurso({e,indice,accion}){
  const [confirmacion,confirmar]=useState(false);
  const encabezado=useRef(null);
  const actual=e.items[e.pos],p=indice.get(actual.id);
  const respondidas=activas(e),marcadas=e.items.filter(i=>i.marca).length;
  const actuar=(tipo,datos={})=>accion({tipo,inicio:e.inicio,...datos});
  function ir(pos){
    confirmar(false);actuar("ir",{pos});primero();
  }
  useEffect(()=>{encabezado.current?.focus({preventScroll:true});},[e.pos,confirmacion]);
  return <>
    <div className="lineaLab barraEx">
      <span>{respondidas} de {e.items.length} respondidas</span>
      <Reloj e={e}/>
    </div>
    <progress className="avanceEx" value={respondidas} max={e.items.length} aria-label="Preguntas respondidas"/>
    <section className="panelLab preguntaEx">
      {confirmacion?<div>
        <h2 ref={encabezado} tabIndex="-1">¿Entregar el examen?</h2>
        <p>Has respondido {respondidas} de {e.items.length}. Quedan {e.items.length-respondidas} en blanco y {marcadas} marcadas para revisar. Al entregar se cierra el intento.</p>
        <div className="opcionesLab">
          <button className="boton" onClick={()=>{actuar("entregar");primero();}}>Entregar y ver la nota</button>
          <button className="botonMini" onClick={()=>confirmar(false)}>Seguir revisando</button>
        </div>
      </div>:<>
        <div className="lineaLab"><span className="eyebrow">Pregunta {e.pos+1} de {e.items.length}</span>
          <button className="botonMini" aria-pressed={actual.marca} onClick={()=>actuar("marcar")}>{actual.marca?"★ Quitar marca":"☆ Marcar para revisar"}</button></div>
        <h2 ref={encabezado} id="enunciado" tabIndex="-1">{enLinea(p.q)}</h2>
        <fieldset key={actual.id} className="respuestasLab" aria-labelledby="enunciado">
          {actual.orden.map((k,j)=><label key={k}>
            <input type="radio" name="opcion" checked={actual.r===k} onChange={()=>actuar("responder",{r:k})}/>
            <span><b>{letra(j)} · </b>{enLinea(p.opciones[k])}</span>
          </label>)}
        </fieldset>
        <div className="lineaLab">
          <button className="botonMini" disabled={!e.pos} onClick={()=>ir(e.pos-1)}>← Anterior</button>
          <button className="botonMini" disabled={actual.r===-1} onClick={()=>actuar("responder",{r:-1})}>Dejar en blanco</button>
          {e.pos+1<e.items.length?<button className="boton" onClick={()=>ir(e.pos+1)}>Siguiente →</button>:
            <button className="boton" onClick={()=>confirmar(true)}>Finalizar</button>}
        </div>
      </>}
    </section>
    <section className="panelLab">
      <div className="lineaLab"><h2>Revisión</h2>
        <small>{marcadas} con estrella · {e.items.length-respondidas} en blanco</small></div>
      <div className="numerosEx">{e.items.map((i,j)=><button key={i.id} data-contestada={i.r!==-1}
        aria-current={e.pos===j?"step":undefined}
        aria-label={`Pregunta ${j+1}, ${i.r===-1?"en blanco":"respondida"}${i.marca?", marcada":""}`}
        onClick={()=>ir(j)}>{j+1}{i.marca&&<sup>★</sup>}</button>)}</div>
      <div className="lineaLab">
        <a href="#/examen">Salir y conservar respuestas</a>
        {!confirmacion&&<button className="boton" onClick={()=>{confirmar(true);primero();}}>Revisar entrega</button>}
      </div>
    </section>
  </>;
}

function Resultado({e,indice,iniciar,activo}){
  const {aciertos,errores,blancas,detalle,nota}=puntuar(e,indice);
  const [filtro,cambiar]=useState(errores+blancas?"Revisar":"Todas");
  const falladas=detalle.filter(i=>i.estado!=="Acierto").map(i=>i.id);
  return <>
    <section className="balanceEx">
      <div><p className="eyebrow">{e.fin===vence(e)?"Tiempo agotado · Entrega automática":"Examen entregado"}</p>
        <h2>{notaTexto(nota)} <span>/ 10</span></h2>
        <span>{fechaBreve(e.fin)} · {tiempo(Math.floor((e.fin-e.inicio)/1000))} min</span>
      </div>
      <div className="totalesEx">{[["Aciertos",aciertos],["Errores",errores],["En blanco",blancas]].map(([k,v])=><div key={k}><b>{v}</b>{k}</div>)}</div>
    </section>
    {e.reintento&&<p className="nota">Esta repetición se guarda en tu historial y se excluye del diagnóstico de nivel.</p>}
    <div className="opcionesLab">
      {!!falladas.length&&!activo&&<button className="boton" onClick={()=>iniciar({bloque:e.bloque,falladas})}>Practicar fallos y blancos ({falladas.length}) sin límite de tiempo</button>}
      {!!falladas.length&&<a href="#/refuerzo">Cuaderno de errores →</a>}
      <a href="#/progreso">Ver mi progreso →</a>
    </div>
    <p className="eyebrow">Revisión de respuestas</p>
    <div className="opcionesLab">{["Revisar","Todas","Acierto"].map((k,j)=>
      <button className="pestana" key={k} data-activo={filtro===k} aria-pressed={filtro===k}
        disabled={(!j&&!falladas.length)||(j===2&&!aciertos)} onClick={()=>cambiar(k)}>
        {["Fallos y blancos","Todas","Aciertos"][j]}
      </button>)}</div>
    {detalle.map(({id,r,p,estado},j)=>{
      if(filtro==="Revisar"&&estado==="Acierto"||filtro==="Acierto"&&estado!=="Acierto")return null;
      return <section className="panelLab desgloseEx" key={id}>
        <p className="eyebrow">Pregunta {j+1} · {estado}</p>
        <h2>{enLinea(p.q)}</h2>
        {r!==p.correcta&&<div className="lectura" data-error="true">
          <b>{r===-1?"Sin responder":"Tu respuesta"}</b>
          {r!==-1&&<><p>{enLinea(p.opciones[r])}</p><p>{enLinea(p.porque[r])}</p></>}
        </div>}
        <div className="lectura"><b>Respuesta correcta</b><p>{enLinea(p.opciones[p.correcta])}</p><p>{enLinea(p.porque[p.correcta])}</p></div>
        <a href={"#/ficha/"+p.codigo}>{p.codigo} · {p.titulo} →</a>
      </section>;
    })}
    <a href="#/examen">Volver a exámenes →</a>
  </>;
}

export default function Examen({banco,lista=[],accion,bloque=0,intento}){
  const indice=useMemo(()=>indiceTest(banco),[banco]);
  const activo=lista[0]?.fin===null?lista[0]:null;
  const e=lista.find(x=>x.inicio===intento);
  const iniciar=config=>{
    if(activo)return;
    const nuevo=preparar(indice,config);
    accion({tipo:"iniciar",examen:nuevo});
    window.location.hash=verIntento(nuevo);
    primero();
  };
  return <main className="envoltorio laboratorio estrecho evaluacion">
    <div className="lineaLab migasLab">
      <a href={e?"#/examen":"#/plan"}>← {e?"Exámenes":"Plan"}</a>
      <a href="#/progreso">Mi progreso →</a>
    </div>
    <p className="eyebrow">{e?e.fin===null?"Examen en curso":"Resultados":`${indice.size} preguntas tipo test · ${BLOQUES.length} bloques`}</p>
    <h1 className="titular">{e?rotulo(e):"Exámenes"}</h1>
    {!e&&<div className="enlacesCampus"><a href="#/laboratorio/datos/integrador">Examen integrador · PIB, empleo y previsiones →</a><a href="#/desarrollo">Examen de desarrollo · caso y argumentación →</a><a href="#/diagnostico">Diagnóstico adaptativo →</a></div>}
    {e?e.fin===null?<EnCurso e={e} indice={indice} accion={accion}/>:<Resultado key={e.inicio} e={e} indice={indice} activo={activo} iniciar={iniciar}/>:<>
      {intento&&<p role="status">Este intento ya no está en el historial de este navegador.</p>}
      {activo?<section className="panelLab">
        <p className="eyebrow">Examen en curso</p><h2>{rotulo(activo)}</h2>
        <p>{activas(activo)} de {activo.items.length} respondidas · <Reloj e={activo}/></p>
        <div className="opcionesLab"><a className="boton" href={verIntento(activo)}>Continuar examen →</a>
          <button className="botonMini" onClick={()=>{if(window.confirm("¿Descartar el intento sin guardar una nota? Se perderán estas respuestas."))accion({tipo:"descartar",inicio:activo.inicio});}}>Descartar intento</button></div>
      </section>:<Configurar key={bloque} bloqueInicial={bloque} iniciar={iniciar}/>}
      <Historial lista={lista.filter(x=>x.fin!==null)} indice={indice}/>
      <p className="nota">Se guardan hasta 60 intentos en este navegador, incluido el que esté en curso. Puedes exportarlos desde <a href="#/ajustes">Preferencias</a>. El examen es independiente del calendario de repaso. Las notas se calculan con las soluciones de la edición actual.</p>
    </>}
  </main>;
}
