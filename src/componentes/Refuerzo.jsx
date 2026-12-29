import {balance} from "../recorridos.js";
import {nombres} from "../casosRecorridos.js";
import React,{useState} from "react";
import {BLOQUES} from "../datos/temario.js";
import {conexiones,temasPorCodigo} from "../conexiones.js";
import {prepararRonda,pendientes,origenes} from "../refuerzo.js";
import {transferencia,catalogoRetos} from "../transferencia.js";
import {enLinea} from "./secciones.jsx";
import {Icono} from "./Navegacion.jsx";

const motivos={corregir:"Por corregir",comprobar:"Comprobar hoy",esperar:"Desde mañana",confirmada:"Superadas"};
const etiqueta=e=>e.fase==="confirmada"?"Superada":motivos[e.fase];
const fecha=s=>s.split("-").reverse().join("/");
const enCurso=r=>r&&r.pos<r.items.length;
const disponible=e=>e.fase==="comprobar"||e.fase==="corregir";
const delTema=(codigo,lista)=>lista.filter(e=>e.codigo===codigo&&e.fase!=="confirmada").length;

function Enlaces({vistas,estudiados,lista}){
  return <div className="pasarela">
    {vistas.map(({codigo,tema,tipo,motivo})=>{
      const n=delTema(codigo,lista);
      return <a key={codigo} href={"#/ficha/"+codigo}>
        <small>{tipo} · {codigo} {n?"· En revisión":estudiados?.[codigo]?"· Estudiada":""}</small>
        <b>{tema.t}</b>
        <span>{motivo}</span>
      </a>;
    })}
  </div>;
}

export function Conexiones({codigo,estudiados,refuerzo}){
  const vistas=conexiones(codigo);
  if(!vistas.length)return null;
  const lista=pendientes(refuerzo),n=delTema(codigo,lista);
  return <details className="puentesFicha">
    <summary><Icono id="ruta"/>Conecta esta ficha <span>{vistas.length} temas relacionados</span></summary>
    <Enlaces vistas={vistas} estudiados={estudiados} lista={lista}/>
    <div className="filaCampus">
      <a className="cta" href={"#/reto/"+codigo}>Reto entre asignaturas →</a>
      {n>0&&<a href="#/refuerzo">{n===1?"1 pregunta en revisión":n+" preguntas en revisión"}</a>}
    </div>
  </details>;
}

export function ResumenRefuerzo({refuerzo}){
  const lista=pendientes(refuerzo);
  const recuento=f=>lista.filter(e=>e.fase===f).length;
  return <section className="resumenRefuerzo">
    <div className="lineaLab"><h2>Cuaderno de errores</h2><a href="#/refuerzo">Abrir cuaderno →</a></div>
    {lista.length?<><div className="recuentoRefuerzo">
      {Object.entries(motivos).map(([k,t])=><div key={k}><strong>{recuento(k)}</strong>{t}</div>)}
    </div>
    <p>Una pregunta se supera al acertarla en dos días distintos después del último error. Las notas originales se conservan.</p></>:
    <p>Aquí verás qué preguntas necesitas volver a practicar tras un test, un examen o un diagnóstico.</p>}
    {enCurso(refuerzo?.ronda)&&<a href="#/refuerzo/sesion">Continuar práctica guardada →</a>}
  </section>;
}

function Correccion({p,r}){
  return <div className="solucionCampus">
    <b>{r===p.correcta?"Respuesta correcta":r===-1?"Sin responder":"Revisa tu elección"}</b>
    {r!==p.correcta&&r!==-1&&<p>Elegiste «{enLinea(p.opciones[r])}». {enLinea(p.porque[r])}</p>}
    <p><strong>{enLinea(p.opciones[p.correcta])}</strong> · {enLinea(p.porque[p.correcta])}</p>
    <a href={"#/ficha/"+p.codigo}>Estudiar {p.codigo} · {p.titulo} →</a>
  </div>;
}

function RetosResueltos(){
  const [bloque,elegir]=useState(1);
  const retos=React.useMemo(()=>catalogoRetos(conexiones),[]);
  const visibles=retos.filter(({codigo,otro})=>[codigo,otro].some(c=>temasPorCodigo.get(c).bloque===bloque));
  return <details className="puentesFicha">
    <summary>Retos con solución razonada <span>{retos.length} casos</span></summary>
    <p>Elige un bloque. Después de las tres preguntas podrás escribir tu argumento y compararlo con la solución. Los datos de los enunciados son ejemplos didácticos.</p>
    <div className="filtrosRefuerzo">
      <select aria-label="Bloque de los retos resueltos" value={bloque} onChange={e=>elegir(+e.target.value)}>
        {BLOQUES.map(b=><option key={b.id} value={b.id}>{b.id} · {b.nombre}</option>)}
      </select>
    </div>
    <div className="pasarela casosRefuerzo">
      {visibles.map(({codigo,otro,pregunta})=><a key={codigo} href={"#/reto/"+codigo}>
        <small>{codigo} y {otro} · Abrir reto →</small>
        <b>{temasPorCodigo.get(codigo).t}</b>
        <span>{pregunta}</span>
      </a>)}
    </div>
  </details>;
}

function Cuaderno({lista,ronda,indice,empezar,recorridos}){
  const [bloque,filtrar]=useState(0),[fase,ver]=useState("todas"),[limite,ampliar]=useState(10);
  const porBloque=lista.filter(e=>!bloque||indice.get(e.id).bloque===bloque);
  const visibles=porBloque.filter(e=>fase==="todas"||e.fase===fase);
  const practicar=visibles.filter(disponible).slice(0,5);
  const bloques=new Set(lista.map(e=>indice.get(e.id).bloque));
  return <>
    <p className="selloCampus">Evaluación · Aprendizaje continuo</p>
    <h1 className="titular">Cuaderno de errores</h1>
    <p className="lede">Corrige cada fallo y comprueba otro día si lo recuerdas. Si vuelves a fallar, la pregunta pasa de nuevo a «Por corregir». La práctica conserva tus notas y el calendario de repaso.</p>
    {Object.entries(recorridos||{}).filter(([id,r])=>balance(id,r).some(n=>n.pendiente)).map(([id])=>
      <div className="retomarRefuerzo" key={id}><a href={"#/recorridos/"+id}>Refuerzo pendiente · {nombres[id]} →</a></div>)}
    {ronda&&<div className="retomarRefuerzo"><a href="#/refuerzo/sesion">{enCurso(ronda)?"Continuar práctica guardada":"Ver última práctica"} →</a></div>}
    <RetosResueltos/>
    {!lista.length?<section className="papelAula">
      <h2>¿Por dónde empezar?</h2>
      <p>Elige una prueba de ocho preguntas o combina tres fichas de distintas asignaturas. Aquí se guardarán los errores y las preguntas en blanco de las pruebas tipo test.</p>
      <div className="filaCampus"><a className="cta" href="#/diagnostico">Abrir diagnóstico</a>
        <a className="cta suave" href="#/reto/3.14">Reto sobre el PIB</a></div>
    </section>:<>
      <div className="filtrosRefuerzo">
        <select aria-label="Filtrar por bloque" value={bloque} onChange={e=>{filtrar(+e.target.value);ver("todas");ampliar(10);}}>
          <option value="0">Todos los bloques</option>
          {BLOQUES.filter(b=>bloques.has(b.id)).map(b=><option key={b.id} value={b.id}>{b.id} · {b.nombre}</option>)}
        </select>
        <div className="filaCampus modosCampus">
          {Object.entries({todas:"Todas",...motivos}).map(([k,t])=><button key={k} aria-pressed={fase===k} onClick={()=>{ver(k);ampliar(10);}}>
            {t} · {k==="todas"?porBloque.length:porBloque.filter(e=>e.fase===k).length}
          </button>)}
        </div>
      </div>
      {practicar.length>0?<button className="cta" onClick={()=>empezar(null,practicar)}>Practicar {practicar.length===1?"1 pregunta":practicar.length+" preguntas"} →</button>:
        <p role="status">{!visibles.length?"No hay preguntas en esta categoría.":visibles.some(e=>e.fase==="esperar")?"Ya has corregido las preguntas de hoy. Vuelve mañana para comprobarlas.":"Has superado estas preguntas. Elige un reto para seguir practicando."}</p>}
      <div className="listaRefuerzo">{visibles.slice(0,limite).map(e=>{
        const p=indice.get(e.id);
        return <details key={e.id} className="falloRefuerzo">
          <summary>
            <span className="estadoRefuerzo"><span data-fase={e.fase}>{etiqueta(e)}</span>{p.codigo} · {origenes[e.origen]} {e.r===-1?"· En blanco":""}</span>
            <strong>{enLinea(p.q)}</strong>
            <small>{e.veces===1?"1 fallo o blanco":e.veces+" fallos o blancos"}{e.fecha&&" · Último "+fecha(e.fecha)}
              {e.corregida&&" · Corregida "+fecha(e.corregida)}{e.confirmada&&" · Superada "+fecha(e.confirmada)}</small>
          </summary>
          <Correccion p={p} r={e.r}/>
          <div className="filaCampus">
            {disponible(e)&&<button className="cta suave" onClick={()=>empezar(null,[e])}>Practicar esta pregunta</button>}
            <a href={"#/reto/"+p.codigo}>Conectar con otras asignaturas →</a>
          </div>
        </details>;
      })}</div>
      {visibles.length>limite&&<button className="cta suave" onClick={()=>ampliar(limite+10)}>Mostrar más preguntas</button>}
    </>}
    <details className="metodoRefuerzo"><summary>¿Qué se registra?</summary>
      <p>El cuaderno recoge los test de las fichas, el diagnóstico, las primeras respuestas tipo test del repaso, los exámenes entregados y los retos. Las preguntas abiertas y la rúbrica de desarrollo quedan fuera.</p>
      <p>Se conserva el último fallo de cada pregunta. Al estrenar el cuaderno se recuperan los exámenes guardados y las preguntas del último diagnóstico que no aparezcan en ellos. Los antiguos test de ficha y repasos no guardaban la opción elegida.</p>
      <p>Primero se proponen las comprobaciones pendientes y después las preguntas con más fallos. Cada sesión incluye hasta cinco. La información se guarda en este navegador y se incluye en <a href="#/ajustes">tu copia de progreso</a>.</p>
    </details>
  </>;
}

function Aplicacion({ronda,actuar,indice}){
  const base=temasPorCodigo.get(ronda.codigo);
  const otra=temasPorCodigo.get(indice.get(ronda.items[1].id).codigo);
  const caso=transferencia(base.codigo,otra.codigo);
  return <section className="papelAula">
    <p className="selloCampus">Aplicación · {base.codigo} y {otra.codigo}</p>
    <h2>Explica la conexión</h2>
    <p>{caso?.pregunta||<>Relaciona «{base.t}» con «{otra.t}». Propón una decisión en la que necesites ambos conceptos, indica el dato que pedirías y explica qué podría cambiar tu conclusión.</>}</p>
    <label>Tu argumento
      <textarea rows={4} maxLength={3000} value={ronda.texto} onChange={e=>actuar({tipo:"redactar",texto:e.target.value})}/>
    </label>
    <details><summary>{caso?"Comparar con la solución":"Contrastar las ideas clave"}</summary>
      {caso?<p>{caso.modelo}</p>:<><p><b>{base.codigo}</b> · {enLinea(base.k)}</p><p><b>{otra.codigo}</b> · {enLinea(otra.k)}</p></>}
      <p>Comprueba si has justificado la relación, identificado el dato relevante y expresado una limitación.</p>
    </details>
    <small>Reflexión sin nota. El texto se conserva hasta que empieces otra práctica en este cuaderno.</small>
  </section>;
}

function Practica({ronda,actuar,indice,lista,empezar}){
  if(!ronda)return <a href="#/refuerzo">Volver al cuaderno de errores →</a>;
  const {codigo,pos,items}=ronda;
  if(!enCurso(ronda)){
    const bien=i=>i.r===indice.get(i.id).correcta;
    const seguras=items.filter(i=>i.confianza==="segura"&&i.r!==-1);
    const riesgo=seguras.filter(i=>!bien(i));
    const dudosas=items.filter(i=>i.confianza==="duda"&&i.r!==-1);
    return <>
      <p className="selloCampus">{codigo?"Reto · "+codigo:"Práctica de refuerzo"}</p>
      <h1 className="titular">{items.filter(bien).length} de {items.length} aciertos</h1>
      {!!(seguras.length+dudosas.length)&&<div className="solucionCampus">
        <b>Confianza y precisión</b>
        {!!seguras.length&&<p>Con seguridad · {seguras.filter(bien).length} de {seguras.length} aciertos.</p>}
        {!!dudosas.length&&<p>Con dudas · {dudosas.filter(bien).length} de {dudosas.length} aciertos.</p>}
        {!!riesgo.length&&<p>Revisa primero las respuestas que creías seguras y fallaste. Intenta explicar por qué descartaste la opción correcta.</p>}
      </div>}
      {codigo&&<Aplicacion {...{ronda,actuar,indice}}/>}
      {items.map(i=>{
        const p=indice.get(i.id);
        return <details className="falloRefuerzo" key={p.id}>
          <summary><strong>{bien(i)?"Acierto":i.r===-1?"En blanco":"Error"} · {p.codigo} · {p.titulo}</strong>
            <small>{riesgo.includes(i)?"Prioridad alta · Fallaste con seguridad":enLinea(p.q)}</small></summary>
          <p>{enLinea(p.q)}</p><Correccion p={p} r={i.r}/>
        </details>;
      })}
      <div className="filaCampus">
        <a className="cta" href="#/refuerzo">Ver mi cuaderno →</a>
        {codigo&&<button className="cta suave" onClick={()=>empezar(codigo,lista)}>Repetir reto</button>}
        <a href="#/progreso">Mi progreso</a>
      </div>
    </>;
  }
  const i=items[pos],p=indice.get(i.id),respondida=i.r!==null;
  const accion=(tipo,datos={})=>actuar({tipo,id:i.id,...datos});
  const entrada=lista.find(e=>e.id===i.id);
  return <>
    <h1 className="titular">{codigo?"Reto entre asignaturas":"Práctica de refuerzo"}</h1>
    <section className="papelAula" key={p.id}>
      <p className="selloCampus">Pregunta {pos+1} de {items.length}</p>
      <progress aria-label="Preguntas respondidas" max={items.length} value={pos+Number(respondida)}/>
      <h2 aria-live="polite">{enLinea(p.q)}</h2>
      {!respondida&&<div className="filaCampus modosCampus confianza">
        <span>Confianza antes de responder · opcional</span>
        {[["duda","Tengo dudas"],["segura","Lo tengo claro"]].map(([k,n])=><button key={k} aria-pressed={i.confianza===k}
          onClick={()=>accion("confianza",{valor:i.confianza===k?null:k})}>{n}</button>)}
      </div>}
      {i.orden.map((k,j)=><button key={k} className="respuestaCampus" disabled={respondida}
        data-resultado={respondida?k===p.correcta?"bien":i.r===k?"mal":undefined:undefined}
        onClick={()=>accion("responder",{r:k})}>
        <b>{String.fromCharCode(65+j)}</b><span>{enLinea(p.opciones[k])}{respondida&&k===p.correcta?" ✓":respondida&&k===i.r?" ✗":""}</span>
      </button>)}
      {!respondida?<button className="cta suave" onClick={()=>accion("responder",{r:-1})}>No lo sé</button>:
      <div role="status">
        <Correccion p={p} r={i.r}/>
        {entrada&&<p>{entrada.fase==="confirmada"?"Pregunta superada en días distintos.":entrada.fase==="esperar"?"Corregida. Vuelve a comprobarla a partir de mañana.":"Guardada para practicar en el cuaderno."}</p>}
        <button className="cta" onClick={()=>{accion("avanzar");window.scrollTo(0,0);}}>{pos+1===items.length?"Ver balance":"Siguiente pregunta →"}</button>
      </div>}
    </section>
    <a href="#/refuerzo">Salir y conservar la práctica</a>
  </>;
}

export default function Refuerzo({ruta,indice,estudiados,refuerzo,actuar,recorridos}){
  const lista=pendientes(refuerzo),ronda=refuerzo?.ronda;
  const empezar=(codigo,elegidas)=>{
    if(enCurso(ronda)&&!window.confirm("Hay una práctica en curso. ¿Sustituirla? Las respuestas ya registradas se conservarán en el cuaderno."))return;
    if(ronda?.texto?.trim()&&!window.confirm("Al empezar otra práctica se sustituirá tu argumento escrito. ¿Continuar?"))return;
    const nueva=prepararRonda(indice,elegidas,codigo);
    if(!nueva)return;
    actuar({tipo:"empezar",ronda:nueva});
    window.location.hash="#/refuerzo/sesion";
    window.scrollTo(0,0);
  };
  const tema=temasPorCodigo.get(ruta.tema);
  return <main className="envoltorio estrecho aulaCampus refuerzoCampus">
    {tema?<><p className="selloCampus">Reto entre asignaturas · {tema.codigo}</p>
      <h1 className="titular">{tema.t}</h1>
      <p className="lede">Responde a una pregunta de cada una de las tres fichas y explica la conexión al final. El reto da prioridad a tus errores pendientes.</p>
      <Enlaces vistas={conexiones(tema.codigo).slice(0,2)} estudiados={estudiados} lista={lista}/>
      <div className="filaCampus">
        {enCurso(ronda)&&ronda.codigo===tema.codigo?<a className="cta" href="#/refuerzo/sesion">Continuar reto</a>:
          <button className="cta" onClick={()=>empezar(tema.codigo,lista)}>Empezar reto →</button>}
        <a href={"#/ficha/"+tema.codigo}>Volver a la ficha</a>
      </div>
    </>:ruta.sesion?<Practica {...{ronda,indice,actuar,lista,empezar}}/>:<Cuaderno {...{lista,ronda,indice,empezar,recorridos}}/>}
  </main>;
}
