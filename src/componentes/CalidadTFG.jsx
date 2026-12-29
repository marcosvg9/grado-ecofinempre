import React from "react";
import {abrirResultados,citaCompleta,citaVacia,dictamenes,editarCitas,limites,protocolo,registrarHipotesis} from "../calidadTFG.js";
import {fechaES,fechaValida,hitos,modificar} from "../tfg.js";
import {hoyISO} from "../repaso.js";

const fecha=ms=>new Date(ms).toLocaleString("es-ES");
export function ArchivoTexto({nombre,texto,children}){
  return <a download={nombre} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto.toWellFormed?.()??texto)}>{children}</a>;
}
export function Registro({t,guardar}){
  return <div className="tfgRegistro">
    <h3>Antes de conocer el resultado</h3>
    {t.hipotesis?<details><summary>Hipótesis registrada · {fecha(t.hipotesis.ms)}</summary>
      <p className="tribTexto">{t.hipotesis.texto}</p>
      <p>{t.hipotesis.texto===t.notas[0]?"Coincide con tu texto actual.":"La redacción actual difiere del registro inicial."}</p>
    </details>:t.apertura?<p>Sin hipótesis previa registrada. Puedes seguir redactando tu pregunta.</p>:<>
      <p>Escribe arriba la predicción y qué observación la refutaría. Guarda una copia fija antes de consultar la comparación.</p>
      <button className="botonMini" disabled={!t.notas[0].trim()} onClick={()=>guardar(registrarHipotesis(t))}>Registrar hipótesis y fecha</button>
    </>}
    {t.apertura?<p>Primera apertura registrada · {fecha(t.apertura)}</p>:
      <button className="boton" onClick={()=>guardar(abrirResultados(t))}>{t.hipotesis?"Abrir resultados":"Abrir sin registrar hipótesis"}</button>}
    <p><small>La fecha procede del dispositivo. Solo consta la primera apertura con esta función, sin acreditar consultas previas ni la autoría. Al abrir se cierra el registro inicial.</small></p>
  </div>;
}
export function Fuentes({t,guardar,c}){
  const citas=t.citas||[];
  const actualizar=lista=>guardar(editarCitas(t,lista));
  const editar=(i,k,v)=>actualizar(citas.map((x,j)=>i===j?{...x,[k]:v}:x));
  return <section className="panelLab tfgFuentes">
    <h2>Fuentes por afirmación</h2>
    <p>Relaciona cada frase verificable con la edición y la página, fila o tabla que la respalda. Las referencias completas se incluirán en tu memoria privada.</p>
    {citas.map((r,i)=><fieldset key={i}><legend>Referencia {i+1} · {citaCompleta(r)?"Completa":"En preparación"}</legend>
      <label>Afirmación <textarea rows={2} maxLength={limites.afirmacion} value={r.afirmacion} onChange={e=>editar(i,"afirmacion",e.target.value)}/></label>
      <label>Fuente y edición <textarea rows={2} maxLength={limites.fuente} value={r.fuente} onChange={e=>editar(i,"fuente",e.target.value)}/></label>
      <div className="mmFila">{c.fuentes.map(([nombre,url])=><button key={url} className="botonMini" onClick={()=>editar(i,"fuente",c.fuente+" · "+url)}>Usar {nombre}</button>)}</div>
      <label>Localizador <input placeholder="Página, tabla o fila" value={r.localizador} maxLength={limites.localizador} onChange={e=>editar(i,"localizador",e.target.value)}/></label>
      <button className="botonMini" onClick={()=>{if(window.confirm("¿Quitar esta referencia del cuaderno?"))actualizar(citas.filter((_,j)=>i!==j));}}>Quitar referencia {i+1}</button>
    </fieldset>)}
    <button className="botonMini" disabled={citas.length>=10} onClick={()=>actualizar([...citas,citaVacia()])}>Añadir referencia · {citas.length}/10</button>
  </section>;
}
export function Historial({t,guardar}){
  return <details className="tfgHistorial"><summary>Historial de la memoria · {t.historial?.length||0} versiones anteriores de apartados</summary>
    <p>Se conservan las 18 actualizaciones más recientes, además de la última entrega de cada apartado. Recuperar un texto lo lleva al borrador.</p>
    {t.historial?.map((e,j)=><details key={j}><summary>{fechaES(e.fecha)} · {hitos[e.i]} · Versión anterior {j+1}</summary>
      <p className="tribTexto">{e.texto}</p>
      {e.replicas?.map((r,i)=><p key={i}>Turno {i+1} · {r||"Oral"}</p>)}
      <button className="botonMini" onClick={()=>{
        if(!window.confirm("¿Sustituir el borrador de este apartado por esta versión? Se conserva la última entrega."))return;
        const nuevo=modificar(t,"notas",e.i,e.texto);
        guardar(e.i===5?{...nuevo,replicas:e.replicas,orales:e.orales}:nuevo);
      }}>Recuperar en el borrador</button>
    </details>)}
  </details>;
}
export function Revision({id,c,t,guardar,ambos}){
  const v=t.revision||{revisor:"",fecha:"",nota:"",dictamen:"",anterior:false};
  const editar=(k,x)=>guardar({...t,revision:{...v,[k]:x}});
  return <section className="panelLab tfgFuentes">
    <h2>Revisión independiente</h2>
    <p>Entrega el protocolo y los programas de ambos escenarios a otra persona. Transcribe aquí su informe. Esta revisión es declarada y queda separada de tu autoevaluación.</p>
    {t.apertura?<ArchivoTexto nombre={"Protocolo-"+id+".txt"} texto={protocolo(id,c,ambos)}>Descargar protocolo de réplica ↓</ArchivoTexto>:<p>Abre los resultados para obtener el protocolo con cifras de control.</p>}
    <fieldset><legend>Dictamen externo</legend>
      <label>Revisor o alias <input maxLength={100} value={v.revisor} onChange={e=>editar("revisor",e.target.value)}/></label>
      <label>Fecha de revisión <input type="date" min="1900-01-01" max={hoyISO()} value={v.fecha} onChange={e=>{const x=e.target.value;if(!x||fechaValida(x)&&x<=hoyISO())editar("fecha",x);}}/></label>
      <label>Resultado <select value={v.dictamen} onChange={e=>editar("dictamen",e.target.value)}><option value="">Sin dictamen</option>{dictamenes.map(d=><option key={d}>{d}</option>)}</select></label>
      <label>Programa, cifra obtenida, diferencia y observaciones <textarea rows={4} maxLength={1800} value={v.nota} onChange={e=>editar("nota",e.target.value)}/></label>
      <p role="status">{v.anterior?"La memoria ha cambiado desde la revisión.":v.revisor.trim()&&v.nota.trim()&&v.fecha&&v.dictamen?"Dictamen declarado · "+v.dictamen:"Faltan datos de la revisión."}</p>
      {v.anterior&&<button className="botonMini" onClick={()=>{if(window.confirm("¿Vaciar el dictamen anterior para registrar una nueva revisión?"))guardar({...t,revision:{...v,anterior:false,fecha:"",dictamen:"",nota:""}});}}>Iniciar nueva revisión y vaciar el dictamen anterior</button>}
    </fieldset>
    <a className="accesoMedios" href="#/evidencias">Preparar una versión para compartir →</a>
  </section>;
}
