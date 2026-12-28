import React,{useState,useRef} from "react";
import {areas,enBlanco,expediente,registrar,listo,defendido,limiteEntregas} from "../registroIntegradores.js";
import {casosTribunal,evaluar,fechaTribunal,acta} from "../tribunal.js";
import {fmt,numero} from "../practica.js";
import {Descargar} from "./Controles.jsx";
import Oral from "./Oral.jsx";

const inicio="#/laboratorio/integradores";
const fases={informe:"Informe",defensa:"Defensa",revision:"Rúbrica",acta:"Resultado"};
const cambio=(lista,i,x)=>lista.map((v,j)=>i===j?x:v);
const iniciado=d=>d&&(d.valores.some(Boolean)||d.informe||d.fase!=="informe");

function Portada({registros}){
  const n=areas.filter(k=>registros[k].historial.length).length;
  return <>
    <p className="eyebrow">Evaluación aplicada · {n} de 4 casos evaluados</p>
    <h1 className="titular">Exámenes integradores</h1>
    <p className="lede">Del dato a la decisión. Prepara un informe y defiende tu recomendación cuando el tribunal cambie un supuesto.</p>
    <div className="tribEscala"><span><b>6</b> cálculos autocorregidos</span><span><b>2</b> puntos de informe</span><span><b>2</b> puntos de defensa</span></div>
    <div className="tribCasos">{areas.map(id=>{
      const c=casosTribunal[id],{actual,historial}=registros[id];
      return <a key={id} href={inicio+"/"+id}>
        <div className="mmFila"><span>{c.num} · {c.area}</span><small>{c.tiempo} min</small></div>
        <h2>{c.titulo}</h2>
        <p>{c.fuente}</p>
        <div className="mmFila"><b>{iniciado(actual)?"Continuar · "+fases[actual.fase]:historial.length?"Ver resultados":"Abrir caso"} →</b>
          {!!historial.length&&<small>Último · {fmt(evaluar(id,historial[0]).total)}/10</small>}</div>
      </a>;
    })}</div>
    <p>El informe y la defensa se autoevalúan con criterios específicos. Puedes hablar con o sin grabación o responder por escrito. La nota es orientativa e independiente del test.</p>
    <p className="nota">Se conservan el borrador y las últimas {limiteEntregas} entregas de cada caso en este navegador. Para guardarlas fuera del dispositivo, <a href="#/ajustes">exporta tu progreso</a>. Las grabaciones no se incluyen.</p>
  </>;
}

function Informe({id,c,d,editar,ir}){
  return <>
    <section className="panelLab">
      <div className="mmFila"><b>{c.fuente}</b><Descargar nombre={"Datos-"+id} filas={c.tabla}>Datos en CSV ↓</Descargar></div>
      <div className="tablaLab" tabIndex={0}><table aria-label={c.fuente}>
        <thead><tr>{c.tabla[0].map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody>{c.tabla.slice(1).map(([k,...fila])=><tr key={k}><th scope="row">{k}</th>{fila.map((x,j)=><td key={j}>{fmt(x,c.decimales?.[j+1]||0)}</td>)}</tr>)}</tbody>
      </table></div>
      <p>{c.nota}</p>
    </section>
    <form className="panelLab" onSubmit={e=>{e.preventDefault();if(listo(d))ir("defensa");}}>
      <h2>Hoja de cálculo · 6 puntos</h2>
      <p>Un punto por respuesta. Redondea solo al final a dos decimales. Usa coma o punto decimal, sin separador de miles.</p>
      {c.preguntas.map(([p],i)=>{
        const x=d.valores[i],error=x!==""&&numero(x)===null;
        return <label className="tribDato" key={p}><span>{i+1}. {p}</span>
          <input required autoComplete="off" maxLength={24} aria-invalid={error} value={x} onChange={e=>editar({valores:cambio(d.valores,i,e.target.value)})}/>
          {error&&<small>Introduce un número.</small>}
        </label>;
      })}
      <h2>Informe técnico · 2 puntos</h2>
      <label htmlFor="dictamen">{c.informe}</label>
      <textarea id="dictamen" rows={6} required maxLength={2400} value={d.informe} onChange={e=>editar({informe:e.target.value})}/>
      <div className="mmFila"><small>{d.informe.length} / 2400 caracteres</small><button className="boton" disabled={!listo(d)}>Pasar a la defensa →</button></div>
    </form>
  </>;
}

function Defensa({c,d,editar,ir}){
  const [ocupado,bloquear]=useState(false);
  return <>
    <details className="panelLab"><summary>Consultar mi informe y mis cálculos</summary>
      <p className="tribTexto">{d.informe}</p>
      {c.preguntas.map(([p],i)=><p key={p}>{p} · <b>{d.valores[i]}</b></p>)}
    </details>
    <div className="mmFila"><h2>Pregunta del tribunal · 2 puntos</h2>
      <button className="botonMini" disabled={ocupado} onClick={()=>ir("informe",{modo:d.modo==="oral"?"":d.modo})}>Revisar el informe</button>
    </div>
    {d.modo==="texto"?<section className="mmPapel"><h2>{c.pregunta}</h2>
      <label htmlFor="replica">Réplica escrita · hasta 1200 caracteres</label>
      <textarea id="replica" required rows={6} maxLength={1200} value={d.replica} onChange={e=>editar({replica:e.target.value})}/>
    </section>:<Oral visible bloquear={bloquear} ficha={c} tribunal={fin=>editar({modo:fin?"oral":""})}/>}
    <div className="mmFila">
      <button className="botonMini" disabled={ocupado} onClick={()=>editar({modo:d.modo==="texto"?"":"texto"})}>{d.modo==="texto"?"Usar el entrenador oral":"Responder por escrito"}</button>
      {d.modo==="oral"&&<b role="status">Exposición completada</b>}
    </div>
    <p>Descarga tu audio antes de cambiar de modalidad o salir de la defensa. Al entregar se bloquean las respuestas y se muestran las soluciones.</p>
    <button className="boton" disabled={ocupado||!defendido(d)} onClick={()=>ir("revision",{replica:d.modo==="texto"?d.replica:""})}>Entregar y ver la corrección →</button>
  </>;
}

function Nota({r}){
  return <div className="tribEscala">
    <span><b>{r.calculo}/6</b> Cálculo</span>
    <span><b>{fmt(r.informe)}/2</b> Informe</span>
    <span><b>{fmt(r.defensa)}/2</b> Defensa</span>
    {r.total!==null&&<span><b>{fmt(r.total)}/10</b> Orientativa</span>}
  </div>;
}

function Revision({id,d,editar,finalizar}){
  const c=casosTribunal[id],r=evaluar(id,d);
  const flojo=d.rubrica.findIndex(v=>v<2);
  return <>
    <h2>Corrección automática · {r.calculo}/6</h2>
    <section className="panelLab">{c.preguntas.map(([p,exp],i)=>
      <div className="tribSol" key={p}><b>{r.detalle[i].acierto?"✓ Correcto":"Revisar"} · {p}</b>
        <p>Tu respuesta · {d.valores[i]}　 Referencia · {fmt(r.detalle[i].meta,4)}</p>{exp}
      </div>)}</section>
    <section className="panelLab"><h2>Informe técnico</h2>
      <p className="tribTexto">{d.informe}</p><b>Informe de referencia</b><p>{c.modelo}</p>
      <h2>Defensa {d.modo==="texto"?"escrita":"oral"}</h2><p>{c.pregunta}</p>
      {d.replica&&<p className="tribTexto">{d.replica}</p>}<b>Respuesta de referencia</b><p>{c.respuesta}</p>
    </section>
    <section className="panelLab"><h2>Autoevaluación razonada</h2>
      <p>Compara tus argumentos con las referencias. Una conclusión distinta es válida si la justificas. Cada criterio de informe vale hasta 0,5 puntos y cada criterio de defensa hasta 1 punto.</p>
      {c.criterios.map((v,i)=><fieldset key={v}><legend>{i<4?"Informe":"Defensa"} · {v}</legend>
        <div className="tribOpciones">{["0 · Ausente","1 · Parcial","2 · Justificado"].map((t,j)=>
          <label key={j}><input type="radio" name={"r"+i} checked={d.rubrica[i]===j} onChange={()=>editar({rubrica:cambio(d.rubrica,i,j)})}/>{t}</label>)}</div>
      </fieldset>)}
      <div role="status">{r.total===null?<p>Has revisado {d.rubrica.filter(n=>n!==null).length} de 6 criterios.</p>:<><Nota r={r}/>{flojo>=0&&<p>Objetivo para el siguiente intento · {c.criterios[flojo]}</p>}</>}</div>
      <button className="boton" disabled={r.total===null} onClick={finalizar}>Guardar resultado</button>
    </section>
  </>;
}

function Resultados({id,historial}){
  return <>
    <h2>Historial de entregas</h2>
    {historial.map((d,i)=>{
      const r=evaluar(id,d),prev=historial[i+1],delta=prev?r.total-evaluar(id,prev).total:null;
      const texto=acta(id,d);
      return <section key={i} className="panelLab">
        <div className="mmFila"><b>{fechaTribunal(d.fecha)} · {d.modo==="texto"?"Réplica escrita":"Defensa oral"}</b>
          <a download={"Acta-"+id+"-"+d.fecha+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto.toWellFormed?.()??texto)}>Descargar acta ↓</a></div>
        <Nota r={r}/>
        {prev&&<p>Cambio respecto al intento anterior · {delta>0?"+":""}{fmt(delta)} puntos</p>}
        <details><summary>Revisar entrega, soluciones y rúbrica</summary><div className="tribTexto">{texto}</div></details>
      </section>;
    })}
  </>;
}

export default function Integradores({id,integradores,guardarIntegrador,borradores}){
  const titulo=useRef(null);
  const registros=Object.fromEntries(areas.map(k=>[k,expediente(k,integradores,borradores)]));
  const registro=registros[id],c=casosTribunal[id],d=registro?.actual;
  const fase=d?.fase||"acta";
  const guardar=r=>{
    guardarIntegrador(id,r);
    if(r.actual?.fase!==d?.fase){titulo.current.focus();titulo.current.scrollIntoView({block:"start"});}
  };
  const editar=cambios=>guardar({...registro,actual:{...d,...cambios}});
  const ir=(fase,cambios)=>editar({...cambios,fase});
  return <main className="envoltorio laboratorio datos mmCierre tribunal">
    <div className="lineaLab"><a href={id?inicio:"#/laboratorio"}>← {id?"Exámenes integradores":"Laboratorio"}</a>
      <a href="#/examen">Exámenes tipo test →</a></div>
    {!c?<Portada registros={registros}/>:<>
      <p className="eyebrow">Prueba {c.num} · {c.area} · {c.tiempo} min orientativos</p>
      <h1 className="titular" ref={titulo} tabIndex={-1}>{c.titulo}</h1>
      <ol className="tribPasos">{Object.entries(fases).map(([k,t],i)=><li key={k} aria-current={fase===k?"step":undefined}>{i+1} · {t}</li>)}</ol>
      {d&&<p className="lede">{c.encargo}</p>}
      {fase==="informe"&&<Informe {...{id,c,d,editar,ir}}/>}
      {fase==="defensa"&&<Defensa {...{c,d,editar,ir}}/>}
      {fase==="revision"&&<Revision {...{id,d,editar}} finalizar={()=>guardar(registrar(registro,Date.now()))}/>}
      {fase==="acta"&&<>
        <div className="mmFila"><button className="boton" onClick={()=>guardar({...registro,actual:enBlanco()})}>Nuevo intento</button>
          <a href={c.enlace[0]}>{c.enlace[1]} →</a></div>
        <p>La nota combina cálculo automático y autoevaluación. Se guardan las últimas {limiteEntregas} entregas de este caso.</p>
        <Resultados id={id} historial={registro.historial}/>
      </>}
      {d&&<div className="mmFila"><a href={inicio}>Salir y continuar después</a>
        {!!registro.historial.length&&<button className="botonMini" onClick={()=>{
          if(!iniciado(d)||window.confirm("¿Descartar este borrador y volver al historial?"))guardar({...registro,actual:null});
        }}>Descartar intento y ver historial</button>}</div>}
      {id==="pib"&&<a className="accesoMedios" href="#/laboratorio/datos/cierre">Volver al cierre trimestral →</a>}
    </>}
  </main>;
}
