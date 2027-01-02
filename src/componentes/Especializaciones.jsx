import React,{useState} from "react";
import {especializaciones,etapas,avance,caracteres} from "../especializaciones.js";
import {programa} from "../seminariosEspecialidad.js";
import {TEMAS} from "../datos/temario.js";
import Oral from "./Oral.jsx";
import "./especializaciones.css";

const ReplicaProyecto=React.lazy(()=>import("./ReplicaProyecto.jsx"));
const destino=id=>id.startsWith("#/")?id:"#/laboratorio/investigacion/"+id;
const ficha=c=><a key={c} href={"#/ficha/"+c}>{c} · {TEMAS.find(f=>f.codigo===c).t}</a>;
const sustituir=(a,i,x)=>a.map((v,j)=>i===j?x:v);
function Senda({id}){
  if(id==="empresa"||id==="estadistica"){
    const empresa=id==="empresa";
    return <svg viewBox="0 0 360 94" aria-hidden="true" className="espSenda" fill="none">
      <path d="M0 22H360M0 47H360M0 72H360M55 0V94M120 0V94M185 0V94M250 0V94M315 0V94" stroke="white" opacity=".14"/>
      <path d={empresa?"M8 42Q235 41 352 86Q235 4 8 42":"M8 7Q48 62 352 87Q42 83 8 7"} fill="#f1c783" opacity=".22"/>
      <path d={empresa?"M8 42Q225 37 352 86":"M8 7Q48 62 352 87"} stroke="white" strokeWidth="2.5"/>
      <path d={empresa?"M8 42Q225 39 352 4":"M8 7Q42 83 352 87"} stroke="#f1c783" strokeWidth="3" strokeDasharray="7 4"/>
    </svg>;
  }
  if(id==="finanzas"||id==="politicas")return <svg viewBox="0 0 360 94" aria-hidden="true" className="espSenda">
    <path d="M0 22H360M0 47H360M0 72H360M55 0V94M120 0V94M185 0V94M250 0V94M315 0V94" stroke="white" opacity=".14"/>
    {id==="finanzas"?<>
      <path d="M0 53H360" stroke="white" opacity=".4"/>
      <path d="M0 31H93V22H251V27H360" fill="none" stroke="#f1c783" strokeWidth="2"/>
      {[12,-9,19,6,36,-16,11,8,-11,15,23,-12,-19,8,16,24,44,12,39,-20,26,12,-15,6,9,21,-4,18,8,-25,19,11,17,32,14,9].map((h,i)=>
        <path key={i} d={"M"+(i*10+5)+" 53v"+(-h)} stroke={h>30?"#f1c783":"white"} strokeWidth="3"/>)}
    </>:<>
      <path d="M16 86L344 7" stroke="white" strokeDasharray="5 4" opacity=".65"/>
      <path d="M16 86Q236 86 344 7Q178 75 16 86" fill="#f1c783" opacity=".3"/>
      <path d="M16 86Q236 86 344 7" stroke="white" strokeWidth="2.6" fill="none"/>
      <path d="M16 86Q178 75 344 7" stroke="#f1c783" strokeWidth="2" fill="none"/>
    </>}
  </svg>;
  const macro=id==="macro";
  return <svg viewBox="0 0 360 94" aria-hidden="true" className="espSenda">
    <path d="M0 22H360M0 47H360M0 72H360M55 0V94M120 0V94M185 0V94M250 0V94M315 0V94" stroke="white" opacity=".14"/>
    <path d={macro?"M0 48H40C62 80 74 94 109 88S174 45 231 58S295 66 360 74V22C287 46 263 14 219 21S135 68 93 47L40 48Z":"M152 45L185 53L216 48L249 58L273 49L310 54L360 33L360 7L310 20L273 13L249 29L216 23L185 35Z"} fill="#e5b55d" opacity=".28"/>
    <path d={macro?"M0 48H360":"M0 80L40 70L70 72L101 54L122 57L152 45L185 35L216 23L249 29L273 13L310 20L360 7"} stroke="#f1c783" strokeWidth="2" fill="none" strokeDasharray="5 4"/>
    <path d={macro?"M0 48H40C71 77 94 88 127 69S178 30 225 39S277 56 360 48":"M0 78L40 73L70 70L101 57L122 54L152 45L185 53L216 48L249 58L273 49L310 54L360 33"} fill="none" stroke="white" strokeWidth="2.6"/>
    <circle cx={macro?40:152} cy={macro?48:45} r="4" fill="#ffe2af"/>
  </svg>;
}
function Catalogo({registros}){
  return <main className="portadaCampus esp">
    <p className="selloCampus"><i/>Campus · Nivel avanzado</p>
    <h1>Especializaciones</h1>
    <p className="espIntro">Elige una pregunta de investigación. Contrasta los datos en cuatro seminarios, supera el examen y defiende tus resultados en dos minutos.</p>
    <div className="espGrid">{Object.entries(especializaciones).map(([id,e],i)=>{
      const r=registros[id],a=avance(id,r);
      return <article className="espCard" key={id}>
        <header><span>0{i+1}　/　{e.fuente}</span><Senda id={id}/></header>
        <div><h2>{e.titulo}</h2><p>{e.pregunta}</p>
          <strong>Proyecto · {e.tema}</strong>
          <progress aria-label={e.titulo} max={5} value={a.n}/><small>{a.paso}</small>
          <div className="espFila"><a className="cta" href={"#/especializaciones/"+id}>{r?"Continuar":"Empezar"} →</a>
          <a href={"#/multimedia/"+e.serie}>Escuchar temporada</a></div>
        </div>
      </article>;
    })}</div>
    <p>Aprendizaje autónomo, sin acreditación oficial. Tus respuestas se guardan en este navegador. Puedes retomarlas en <a href="#/trabajos">Mis trabajos</a> e incluirlas en tu copia de progreso.</p>
  </main>;
}
function Prueba({e,p,a,r,cambiar,ir,final}){
  const preguntas=final?p.examen:p.entrada,sol=final?e.soluciones:e.claves;
  const campo=final?"examen":"entrada",flag=final?"corregido":"diagnostico";
  const respuestas=r[campo]||preguntas.map(()=>null),nota=final?a.examen:a.diagnostico,hecho=nota!==null;
  const revisar=[...new Set(preguntas.map((q,i)=>sol[i]!==respuestas[i]?q[5]??i:null).filter(n=>n!==null))];
  return <section className="espCaja">
    <h2>{final?"Examen integrador":"Punto de partida"}</h2>
    <p>{final?"Resuelve sin consultar los apuntes. Necesitas cinco aciertos de seis.":"Contesta antes de estudiar. Tus errores te indicarán qué seminarios priorizar. El diagnóstico no exige nota mínima."}</p>
    {preguntas.map(([q,...resto],i)=><fieldset key={q}><legend>{i+1}. {q}</legend>
      {resto.slice(0,3).map((x,j)=><label key={j} className="espOpcion"><input type="radio" name={campo+i} disabled={hecho} checked={respuestas[i]===j} onChange={()=>cambiar({[campo]:sustituir(respuestas,i,j)})}/>{x}</label>)}
      {hecho&&<p className="espInfo"><b>{sol[i]===respuestas[i]?"Correcto":"Revisa · "+resto[sol[i]]}</b> {resto[3]}</p>}
    </fieldset>)}
    {hecho?<><h3 role="status">{nota}/{sol.length} · {final?nota>=5?"Examen superado":"Conviene repasar":"Diagnóstico completado"}</h3>
      {revisar.map(i=><p key={i}>Repasa el seminario {i+1} · {p.seminarios[i][0]} → {ficha(e.fichas[i*2])}</p>)}
      <div className="espFila"><button className="cta" onClick={()=>ir(final&&nota>=5?3:1)}>{final&&nota>=5?"Ir al proyecto":"Ver seminarios"}</button>
      <button className="cta suave" onClick={()=>cambiar({[campo]:undefined,[flag]:undefined})}>Repetir y sustituir resultado</button></div>
    </>:<button className="cta" disabled={respuestas.includes(null)} onClick={()=>cambiar({[flag]:true})}>Corregir · {respuestas.filter(x=>x!==null).length}/{sol.length}</button>}
  </section>;
}
function Seminarios({e,p,r,a,cambiar}){
  const notas=r.notas||p.seminarios.map(()=>"");
  return <section><h2>Cuaderno de seminarios</h2>
    <p>Lee el artículo y realiza la práctica. Anota un resultado con unidades y una limitación. Cada nota cuenta a partir de 80 caracteres. Tú valoras la calidad del argumento.</p>
    {p.seminarios.map(([titulo,id,autor,url,pregunta,reto,audio],i)=><article className="espCaja" key={id}>
      <p className="selloCampus">Seminario 0{i+1} {a.notas[i]?"· ✓ Registrado":a.diagnostico!==null&&r.entrada[i]!==e.claves[i]?"· Refuerzo recomendado":""}</p>
      <h3>{titulo}</h3><div className="espFichas">{e.fichas.slice(i*2,i*2+2).map(ficha)}</div>
      <p><b>Lectura</b> · <a href={url} target="_blank" rel="noreferrer">{autor} ↗</a></p><p>{pregunta}</p>
      <p><b>Práctica</b> · {reto}</p>
      <div className="espFila"><a className="cta suave" href={destino(id)}>{id.startsWith("#/proyectos")?"Abrir proyecto":id.startsWith("#/ficha")?"Abrir ficha":"Abrir laboratorio"} →</a>{audio&&<a href={"#/multimedia/"+audio}>Escuchar el caso</a>}</div>
      <label>Nota de investigación · {caracteres(notas[i])}/80 mínimo<textarea rows="4" maxLength={1500} value={notas[i]} onChange={ev=>cambiar({notas:sustituir(notas,i,ev.target.value)})}/></label>
    </article>)}
  </section>;
}
function Proyecto({e,p,r,a,cambiar}){
  const d=p.proyecto,vs=r.valores||d.campos.map(()=>"");
  return <section className="espCaja"><p className="selloCampus">{e.fuente}</p><h2>{e.tema}</h2>
    <ol>{d.pasos.map(s=><li key={s}>{s}</li>)}</ol>
    <a className="cta" href={destino(d.url||d.lab)}>{d.acceso||(d.url?"Ver la auditoría en la ficha 26.04":"Abrir laboratorio")} →</a>
    <React.Suspense fallback={<p>Preparando réplicas…</p>}><ReplicaProyecto proyecto={d}/></React.Suspense>
    <h3>Contrasta los dos escenarios</h3><p>Usa enteros para recuentos y al menos tres decimales para los demás resultados. Se admite coma o punto y una desviación de 0,00051 por redondeo.</p>
    <div className="espGrid">{d.campos.map((t,i)=><label key={t}>{t}
      <input type="text" maxLength={22} value={vs[i]} onChange={ev=>cambiar({valores:sustituir(vs,i,ev.target.value),comprobado:undefined,rubrica:undefined})}/>
      {r.comprobado&&<small>{a.cifras[i]?"✓ Coincide":"Revisa el signo, la columna y el escenario"}</small>}
    </label>)}</div>
    <button className="cta suave" disabled={vs.some(x=>!x.trim())} onClick={()=>cambiar({comprobado:true})}>Comprobar cálculos</button>
    <p role="status">{r.comprobado&&a.cifras.filter(Boolean).length+" de 4 resultados correctos"}</p>
    <label>{d.informe}<textarea rows="9" maxLength={5000} value={r.informe||""} onChange={ev=>cambiar({informe:ev.target.value,rubrica:undefined})}/></label>
    <small>{caracteres(r.informe)}/300 caracteres mínimos · Los cálculos se corrigen automáticamente. El texto se revisa en la defensa. Si lo modificas tendrás que volver a evaluarte.</small>
  </section>;
}
function resumen(e,p,r,a){
  return [e.titulo,a.paso,"Diagnóstico · "+(a.diagnostico??"—")+"/4",...p.seminarios.map(([t],i)=>t+"\n"+(r.notas?.[i]||"—")),
    "Examen · "+(a.examen??"—")+"/6",e.tema+" · "+e.fuente,...p.proyecto.campos.map((x,i)=>x+" · "+(r.valores?.[i]||"—")),
    r.informe,p.proyecto.pregunta,"Autoevaluación oral · "+(a.defensa??"—")+"/8","Documento personal de estudio sin validez académica oficial."].join("\n\n");
}
export default function Especializaciones({id,registros={},guardar}){
  const [ocupado,bloquear]=useState(false);
  if(!id)return <Catalogo registros={registros}/>;
  const r=registros[id]||{},p=programa[id],e=especializaciones[id],a=avance(id,r),i=r.etapa??0;
  function cambiar(datos){guardar(Object.fromEntries(Object.entries({...r,...datos}).filter(([,v])=>v!==undefined)));}
  function ir(etapa){cambiar({etapa});window.scrollTo(0,0);}
  return <main className="portadaCampus esp">
    <div className="espFila"><a href="#/especializaciones">← Especializaciones</a><a href={"#/multimedia/"+e.serie}>Escuchar temporada</a></div>
    <h1>{e.titulo}</h1>
    <p className="espIntro">{e.pregunta}</p>
    <div className="espFila"><b>{a.paso}</b><a href={"data:text/plain;charset=utf-8,"+encodeURIComponent(resumen(e,p,r,a).replace(/[\uD800-\uDFFF]/gu,"�"))} download={"cuaderno-"+id+".txt"}>Descargar cuaderno ↓</a></div>
    <nav aria-label="Etapas de la especialización">{etapas.map((t,j)=><button key={t} disabled={ocupado} aria-current={i===j?"step":undefined} onClick={()=>ir(j)}>{a.hitos[j]?"✓":j+1} {t}</button>)}</nav>
    {(i===0||i===2)&&<Prueba {...{p,e,a,r,cambiar,ir}} final={i===2}/>}
    {i===1&&<Seminarios {...{p,e,a,r,cambiar}}/>}
    {i===3&&<Proyecto {...{p,e,a,r,cambiar}}/>}
    {i===4&&<><h2>Defensa ante el tribunal</h2>
      <p>Para cerrar esta etapa necesitas al menos 6 de 8 puntos en tu autoevaluación y un punto en cada criterio. Puedes practicar sin micrófono.</p>
      {a.hitos[3]?<><details><summary>Consultar tu informe</summary><p style={{whiteSpace:"pre-wrap"}}>{r.informe}</p></details>
        <div className="multimedia"><Oral visible bloquear={bloquear} ficha={p.proyecto} registro={r} guardar={cambiar}/></div></>:
        <button className="cta" onClick={()=>ir(3)}>Completar los cálculos y el informe →</button>}</>}
    {a.n===5?<p className="espInfo">Has completado las cinco etapas. Descarga el cuaderno y guarda tu ensayo antes de salir.</p>:
    i!==0&&i!==2&&a.hitos[i]&&!ocupado&&<button className="cta" onClick={()=>ir(a.pendiente)}>Continuar · {etapas[a.pendiente]} →</button>}
  </main>;
}
