import React,{useEffect,useRef,useState} from "react";
import {expedientes} from "../avanzado/expedientes.js";
import {corregir} from "../avanzado/correccion.js";
import {Replica} from "./Seminario.jsx";

const formato=x=>typeof x==="number"?x.toLocaleString("es-ES",{maximumFractionDigits:8,useGrouping:false}):x;
const url=(texto,tipo="text/plain")=>"data:"+tipo+";charset=utf-8,"+encodeURIComponent(texto);
const clave=id=>"grado.proyecto."+id+".v1";
const crear=p=>({fase:0,eleccion:"",motivo:"",nota:"",valores:p.ejercicios.map(()=>""),rubrica:p.criterios.map(()=>false),x:p.control[3]});
function recuperar(id,p){
  try{
    const b=JSON.parse(sessionStorage.getItem(clave(id)));
    if(b && [0,1,2].includes(b.fase) && [...p.opciones,""].includes(b.eleccion) &&
      typeof b.motivo==="string" && typeof b.nota==="string" && Number.isInteger(b.x) && b.x>=p.control[1] && b.x<=p.control[2] &&
      Array.isArray(b.valores) && b.valores.length===p.ejercicios.length && b.valores.every(x=>typeof x==="string") &&
      Array.isArray(b.rubrica) && b.rubrica.length===p.criterios.length && b.rubrica.every(x=>typeof x==="boolean"))return b;
  }catch{ /* Sesión no disponible. */ }
  return crear(p);
}
export function IndiceProyectos(){
  return <nav className="enlacesCaso enlacesFicha" aria-label="Acceso rápido a los proyectos">
    <a href="#/proyectos/pib">01 · PIB trimestral</a>
    {Object.entries(expedientes).map(([id,p])=><a key={id} href={"#/proyectos/"+id}>{p.numero} · {p.area}</a>)}
  </nav>;
}
export function Catalogo(){
  return Object.entries(expedientes).map(([id,p])=><article key={id} className="portadillaPIB">
    <p className="eyebrow">{p.numero} · {p.area} · 2–3 horas</p>
    <h2>{p.titulo}</h2><p>{p.encargo}</p>
    <a className="boton" href={"#/proyectos/"+id}>Abrir proyecto {p.numero} →</a>
  </article>);
}
function informe(p,b,aciertos){
  return ["# "+p.titulo,p.encargo,"## Decisión inicial",b.eleccion,b.motivo,"## Datos y método",p.descripcion,p.instrucciones,
    "## Resultados",...p.ejercicios.map(([t],i)=>t+" · "+b.valores[i]),p.control[0]+" · "+b.x,p.simular(b.x),
    "## Dictamen",b.nota,"## Evaluación",aciertos+" de 5 cálculos correctos",
    ...p.criterios.map((c,i)=>(b.rubrica[i]?"[x] ":"[ ] ")+c),
    "## Fuentes",...p.fuentes.map(([t,u])=>t+" · "+u)].join("\n\n")+"\n";
}
export default function Expediente({id,Tabla}){
  const p=expedientes[id];
  const [b,set]=useState(()=>recuperar(id,p));
  const [guardado,guardar]=useState(true);
  const [revisado,revisar]=useState(false);
  const [error,alertar]=useState("");
  const ref=useRef(null);
  const cambiar=val=>{set(b=>({...b,...val}));alertar("");};
  const actualizar=(k,i,v)=>cambiar({[k]:b[k].map((x,j)=>i===j?v:x)});
  useEffect(()=>{
    try{sessionStorage.setItem(clave(id),JSON.stringify(b));guardar(true);}catch{guardar(false);}
  },[b,id]);
  function avanzar(){
    if(!b.fase && (!b.eleccion || !b.motivo.trim()))return alertar("Selecciona una estrategia y justifícala antes de abrir los datos.");
    if(b.fase===1 && estados.includes("formato")){revisar(true);return alertar("Completa los cinco resultados con números.");}
    if(b.fase===1 && !b.nota.trim())return alertar("Escribe tu dictamen antes de consultar la solución.");
    cambiar({fase:b.fase+1});
    ref.current?.focus();
  }
  const estados=p.ejercicios.map(([,v],i)=>corregir(b.valores[i],v));
  const aciertos=estados.filter(x=>x==="acierto").length;
  const [control,min,max]=p.control;
  const filas=b.fase?p.filas:p.filas.slice(0,p.inicial);
  const largas=filas.length>30;
  const muestra=largas?[...filas.slice(0,3),...filas.slice(-3)]:filas;
  return <main className="envoltorio estrecho mesa">
    <a className="eyebrow" href="#/proyectos">← Proyectos profesionales</a>
    <h1 className="titular">{p.titulo}</h1>
    <p className="nucleo">{p.encargo}</p>
    {["valoracion","cartera","reforma"].includes(id)&&<a className="accesoMedios" href={"#/laboratorio/simulaciones/"+({valoracion:"tesoreria",cartera:"cartera",reforma:"politicas"})[id]}>Practicar con estos datos en tres rondas →</a>}
    <div className="enlacesCaso enlacesFicha">{p.fichas.map(k=><a href={"#/ficha/"+k} key={k}>Ficha {k}</a>)}</div>
    <h2 ref={ref} tabIndex={-1}>{["1 · Decisión inicial","2 · Estudio y dictamen","3 · Solución y evaluación"][b.fase]}</h2>
    <small role="status">{guardado?"Borrador guardado en esta pestaña hasta que la cierres.":"Almacenamiento bloqueado. Conserva la nota antes de salir."}</small>
    <p>{p.descripcion}</p>
    <Tabla titulo={largas?"Primeras y últimas tres de "+filas.length+" observaciones":b.fase?"Panel de trabajo":"Información inicial"} campos={p.campos} filas={muestra.map(f=>f.map(formato))}/>
    {largas && <details key={b.fase}><summary>Consultar las {filas.length} observaciones</summary>
      <div className="serieLarga"><Tabla titulo="Serie completa del corte" campos={p.campos} filas={filas.map(f=>f.map(formato))}/></div>
    </details>}
    {!b.fase?<div className="formMesa">
      <a download={id+"-inicial.csv"} href={url(p.base,"text/csv")}>Descargar muestra inicial CSV ↓</a>
      <p>{p.decision}</p>
      <fieldset><legend>Estrategia inicial</legend>{p.opciones.map(o=><label key={o}>
        <input type="radio" name="estrategia" checked={o===b.eleccion} onChange={()=>cambiar({eleccion:o})}/>{o}
      </label>)}</fieldset>
      <label>Justificación inicial<textarea rows="4" value={b.motivo} onChange={e=>cambiar({motivo:e.target.value})}/></label>
      <small>Al abrir los datos se fija esta decisión para compararla con el dictamen.</small>
    </div>:<>
      <div className="resumenMesa"><strong>{b.eleccion}</strong>{"\n"}{b.motivo}</div>
      <h2>Protocolo de análisis</h2><p>{p.instrucciones}</p>
      <details><summary>Orientación metodológica</summary><p>{p.guia}</p></details>
      <details><summary>Documentación de origen</summary><ul>{p.fuentes.map(([t,u])=><li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul></details>
      <p>La última fila de los programas muestra las cinco respuestas de control en el orden del formulario.</p>
      <Replica archivos={p.replica} nombre={id} bloque={null}/>
      {b.fase===1?<div className="formMesa">
        <h3>Cinco comprobaciones</h3>
        <p>Redondea al final a dos decimales. Usa coma o punto, sin unidades ni separadores de miles.</p>
        <div className="camposTaller">{p.ejercicios.map(([t,,pista],i)=><label key={t}>{t}
          <input type="text" autoComplete="off" value={b.valores[i]} onChange={e=>{actualizar("valores",i,e.target.value);revisar(false);}}/>
          {revisado && <span className={estados[i]}>{estados[i]==="acierto"?"Correcto":estados[i]==="formato"?"Introduce un número.":pista}</span>}
        </label>)}</div>
        <button className="botonMini" onClick={()=>revisar(true)}>Comprobar cálculos</button>
        {revisado && <p role="status">{aciertos} de 5 cálculos correctos</p>}
        <h3>Sensibilidad</h3>
        <label>{control} · {b.x}<input type="range" min={min} max={max} value={b.x} onChange={e=>cambiar({x:+e.target.value})}/></label>
        <p role="status">{p.simular(b.x)}</p>
        <h3>Nota para la dirección</h3><p>{p.entrega}</p>
        <label>Dictamen<textarea rows="7" value={b.nota} onChange={e=>cambiar({nota:e.target.value})}/></label>
        <small>Al consultar la solución se cierra el intento. Después podrás descargarlo o empezar de nuevo.</small>
      </div>:<>
        <h2>Tu dictamen</h2><div className="notaMesa">{b.nota}</div>
        <p>{control} · {b.x}. {p.simular(b.x)}</p>
        <Tabla titulo="Contraste numérico" campos={["Medida","Tu cálculo","Referencia","Resultado"]} filas={p.ejercicios.map(([t,v],i)=>[t,b.valores[i],formato(+v.toFixed(2)),estados[i]==="acierto"?"Correcto":"Revisar"])}/>
        <h2>Resolución propuesta</h2><p>{p.solucion}</p>
        <fieldset><legend>Autoevaluación del informe · 5 puntos</legend>
          {p.criterios.map((c,i)=><label key={c}><input type="checkbox" checked={b.rubrica[i]} onChange={e=>actualizar("rubrica",i,e.target.checked)}/>{c} ({[2,2,1][i]} pt)</label>)}
        </fieldset>
        <p role="status">Cálculos · {aciertos}/5. Total con autoevaluación · {aciertos+b.rubrica.reduce((s,v,i)=>s+(v?[2,2,1][i]:0),0)}/10.</p>
        <a className="boton" download={id+"-informe.md"} href={url(informe(p,b,aciertos))}>Descargar mi informe ↓</a>
      </>}
    </>}
    {error && <p role="alert">{error}</p>}
    {b.fase<2 && <button className="boton" onClick={avanzar}>{b.fase?"Entregar y contrastar":"Fijar decisión y abrir datos"}</button>}
    {b.fase>0 && <p><button className="botonMini" onClick={()=>{
      if(window.confirm("¿Borrar solo este intento y empezar de nuevo?")){cambiar(crear(p));revisar(false);ref.current?.focus();}
    }}>Reiniciar proyecto</button></p>}
  </main>;
}
