import React,{useEffect,useState} from "react";
import {ampliaciones} from "../datos/ampliaciones.js";
import {cargarFicha} from "../datos/fichas/index.js";
import Bloque,{enLinea} from "./secciones.jsx";
import "./expediente.css";

const fmt=x=>x.toLocaleString("es-ES",{maximumFractionDigits:4,useGrouping:"always"});
const uri=(s,t="plain")=>"data:text/"+t+";charset=utf-8,"+encodeURIComponent("\ufeff"+s);
const csv=filas=>uri(filas.map(f=>f.map(v=>typeof v==="number"?String(v).replace(".",","):'"'+v.replaceAll('"','""')+'"').join(";")).join("\r\n"),"csv");
const parrafos=s=>s.split("\n").map((p,i)=>p.startsWith("=")?<p key={i} className="ecCalc">{p.slice(1)}</p>:p.startsWith("#")?<h3 key={i}>{p.slice(1)}</h3>:<p key={i}>{p}</p>);
const material=import.meta.glob("../expedientes/*.js");
export const disponible=id=>!!material["../expedientes/"+id+".js"];
export default function Expediente(props){
 const {c}=props;
 const [info,asignar]=useState(null);
 useEffect(()=>{
  let vigente=true;
  Promise.all([material["../expedientes/"+c.id+".js"](),...c.temas.map(cargarFicha)])
   .then(([mod,...fichas])=>{if(vigente)asignar({d:mod.default,fichas})})
   .catch(()=>{if(vigente)asignar(false)});
  return ()=>{vigente=false};
 },[c]);
 if(info===false)return <p role="alert">No se pudo abrir el expediente. <button onClick={()=>location.reload()}>Volver a cargar</button></p>;
 if(!info)return <p role="status">Abriendo documentos y ejercicios…</p>;
 return <Contenido {...props} {...info}/>;
}

function Tabla({titulo,filas,archivo}){
 return <><div className="ecTabla" role="region" aria-label={titulo} tabIndex={0}><table>
 <caption>{titulo}</caption><thead><tr>{filas[0].map((k,i)=><th key={i} scope="col">{k}</th>)}</tr></thead>
 <tbody>{filas.slice(1).map(([k,...v],j)=><tr key={j}><th scope="row">{k}</th>{v.map((x,i)=><td key={i}>{typeof x==="number"?fmt(x):x}</td>)}</tr>)}</tbody>
 </table></div><a download={archivo+".csv"} href={csv(filas)}>Descargar {titulo.toLowerCase()} · CSV</a></>;
}
function Laboratorio({c,d}){
 const base=d.variables.map(v=>v[3]),otro=d.variables.map(v=>v[5]);
 const [p,mover]=useState(base);
 const [a,b]=p;
 const extremos=[base,[otro[0],base[1]],[base[0],otro[1]],otro];
 const planes=["Inicio","Solo A","Solo B","A y B"];
 const inicial=d.modelo(...base),v=d.modelo(...p);
 const filas=[["Magnitud",...planes],...[...d.variables.map(r=>r[0]),...d.salidas].map((k,i)=>[k,...extremos.map(e=>Number([...e,...d.modelo(...e)][i].toFixed(6)))])];
 const ultimo=v.at(-1),cambio=ultimo-inicial.at(-1);
 const [intento,escribir]=useState(""),[ver,mostrar]=useState(false);
 const meta=d.modelo(...otro).at(-1);
 return <>
  <aside data-tipo="Supuesto"><b>Simulación de clase</b>{d.supuesto}</aside>
  {parrafos(d.formula)}
  <p>Calcula la última línea si A pasa a {fmt(otro[0])} y B a {fmt(otro[1])}. Redondea a dos decimales al final.</p>
  <label>Tu estimación · {d.salidas.at(-1)}<input className="ecRespuesta" inputMode="decimal" placeholder="Sin separador de miles" value={intento} onChange={e=>{escribir(e.target.value);mostrar(false)}}/></label>
  <button disabled={!intento.trim()} onClick={()=>mostrar(true)}>Comprobar estimación</button>
  {ver&&<p role="status"><b>{Math.abs(Number(intento.replace(",","."))-meta)<0.005001?"Correcto. ":"Repasa los pasos. "}</b>Con ambos cambios, {d.salidas.at(-1).toLowerCase()} da {fmt(meta)}. Comprueba los importes intermedios en la columna «A y B».</p>}
  <section className="ecModelo">
   <h3>{d.escenario}</h3>
   <div className="ecFila">{extremos.map((e,j)=><button key={j} aria-pressed={a===e[0]&&b===e[1]} onClick={()=>mover(e)}>{planes[j]}</button>)}</div>
   <div className="ecGrid">{d.variables.map(([k,min,max,,step],i)=><label key={k}>{i?"B":"A"} · {k}<strong> {fmt(p[i])}</strong>
    <input type="range" min={min} max={max} step={step} value={p[i]} onChange={e=>mover(p.map((x,j)=>i===j?Number(e.target.value):x))}/></label>)}</div>
   <div aria-live="polite">
   {v.slice(0,-1).map((x,i)=><div className="ecFila" key={i}>{d.salidas[i]}<strong>{fmt(x)}</strong></div>)}
   <div className="ecValor">{d.salidas.at(-1)}<strong>{fmt(ultimo)}</strong>Cambio desde el inicio · {cambio>0?"+":""}{fmt(cambio)}</div>
   </div>
   <Tabla titulo="Comparación de escenarios" filas={filas} archivo={c.id+"-simulacion"}/>
   <p><small>La tabla mantiene las cuatro combinaciones de referencia. Los controles de arriba permiten ensayar valores intermedios.</small></p>
  </section>
  <details><summary>Solución e interpretación</summary>{parrafos(d.solucion)}</details>
 </>;
}
function Clase({f,puente}){
 return <div className="expClase">
  <aside data-tipo="Interpretación"><b>Aplicación al caso</b>{puente}</aside>
  <p><a href={"#/ficha/"+f.codigo}>Ficha {f.codigo} · {f.titulo}</a></p>
  <p>{enLinea(f.nucleo)}</p>
  <small>Los ejemplos de la ficha son ejercicios independientes. Conservan sus unidades y su ámbito original.</small>
  {f.secciones.slice(0,3).map((s,i)=><section key={i}><h3>{s.titulo}</h3>{s.contenido.map((b,j)=><Bloque key={j} bloque={b} codigo={f.codigo}/>)}</section>)}
 </div>;
}
function Examen({c,d,fichas,k,notas,guardar}){
 const preguntas=[...d.test.map(([q,opciones,correcta,r])=>({q,opciones,correcta,porque:opciones.map(()=>r)})),
 ...fichas.map((f,i)=>f.secciones.flatMap(s=>s.contenido).find(b=>b.tipo==="test").items[d.indices[i]]),
 {q:c.control,opciones:c.opciones,correcta:c.correcta,porque:c.opciones.map(()=>c.razon)}];
 const clave=k+"prueba",previo=notas[clave]||"-----";
 const r=previo+(notas[k+"test"]??"-");
 return <><p>Dos preguntas sobre los documentos y el modelo, tres sobre las fichas y una decisión final. Puedes revisar cualquier respuesta.</p>
 {preguntas.map(({q,opciones,correcta,porque},i)=><fieldset key={i}><legend>{i+1}. {enLinea(q)}</legend>
  {opciones.map((op,j)=><label key={j}><input type="radio" name={k+i} checked={r[i]===String(j)} onChange={()=>i===5?guardar(k+"test",String(j)):guardar(clave,previo.slice(0,i)+j+previo.slice(i+1))}/> {enLinea(op)}</label>)}
  {r[i]!=="-"&&<p role="status"><b>{Number(r[i])===correcta?"Correcto. ":"Revisa la respuesta. "}</b>{enLinea(porque[Number(r[i])])}</p>}
 </fieldset>)}
 <div className="ecValor" aria-live="polite"><strong>{preguntas.filter((p,i)=>p.correcta===Number(r[i])).length} de 6 aciertos</strong>{r.replaceAll("-","").length} respuestas guardadas</div></>;
}
export function Contenido({c,d,fichas,notas,guardar,practica}){
 const k="caso-"+c.id+"-",lecturas=notas[k+"lecturas"]||"0000000000";
 const numero=lecturas.replaceAll("0","").length;
 const cuaderno=(id,titulo)=><label className="ecNota">{titulo}<textarea rows={id==="nota"?8:4} maxLength={5000} value={notas[k+id]||""} onChange={e=>guardar(k+id,e.target.value)}/><small>{(notas[k+id]||"").length} / 5.000 · Guardado en el grado</small></label>;
 const pasos=ampliaciones[c.id].split("\n");
 const clase=i=>[fichas[i].titulo,<Clase f={fichas[i]} puente={d.puentes[i]}/>];
 const abrir=i=>{
  const panel=document.getElementById("paso-"+c.id+"-"+i);
  if(!panel)return;
  panel.open=true;
  panel.querySelector("summary").focus({preventScroll:true});
  panel.scrollIntoView({block:"start"});
 };
 const pendientes=lecturas.indexOf("0");
 const temas=[
  ["La decisión inicial",<>{parrafos(d.inicio)}<p>Escribe tu primera decisión y el dato que pedirías antes de comprometerte. Volverás a ella en el apartado 9.</p>{cuaderno("hipotesis","Mi hipótesis inicial")}</>],
  clase(0),
  [d.documento,<><p><a target="_blank" rel="noreferrer" href={d.fuente||c.fuente}>{d.localizador} ↗</a></p>
    <Tabla titulo={d.periodo} filas={[["Concepto","Valor","Unidad"],...d.datos]} archivo={c.id+"-datos"}/>{parrafos(d.lectura)}</>],
  [pasos[0],<>{pasos.map((t,i)=>i%2===0&&<React.Fragment key={i}>{i>0&&<h3>{t}</h3>}<p>{pasos[i+1]}</p></React.Fragment>)}</>],
  clase(1),
  [c.variable,practica],
  [d.escenario,<Laboratorio c={c} d={d}/>],
  clase(2),
  ["Defiende tu decisión",<><p>{c.decision}</p>
   <p>Incluye dos cifras del documento, un cálculo reproducible, el resultado al cambiar ambos supuestos y un límite que te haría cambiar de opinión.</p>
   {notas[k+"hipotesis"]&&<aside><b>Al empezar escribiste</b>{notas[k+"hipotesis"]}</aside>}
   {cuaderno("nota","Informe y notas del caso")}
   <details><summary>Contrastar con un dictamen razonado</summary>{parrafos(d.dictamen)}</details>
   <p><a download={c.id+"-cuaderno.txt"} href={uri([c.titulo,c.pregunta,d.localizador,d.fuente||c.fuente,"Hipótesis inicial",notas[k+"hipotesis"],"Informe",notas[k+"nota"]].join("\n\n"))}>Descargar mi cuaderno</a></p></>],
  ["Evaluación razonada",<Examen {...{c,d,fichas,k,notas,guardar}}/>]
 ];
 return <section className="ecBanco expCaso">
 <h2>{d.apertura}</h2><p>{c.concepto}</p>
 <div className="ecProgreso"><progress aria-label="Apartados estudiados" max={10} value={numero}/>{numero} de 10 estudiados</div>
 <p>Los apartados 2, 5 y 8 integran lecciones del grado. En el 3 puedes descargar los datos y en el 7 contrastar dos cambios simultáneos.</p>
 <div className="ecFila">
  {pendientes>=0&&<button onClick={()=>abrir(pendientes)}>Ir al apartado {pendientes+1}</button>}
  <button onClick={()=>abrir(2)}>Datos reales</button>
  <button onClick={()=>abrir(6)}>Simulador</button>
  <button onClick={()=>abrir(8)}>Informe</button>
  <button onClick={()=>abrir(9)}>Evaluación</button>
 </div>
 {temas.map(([t,contenido],i)=><details key={i} id={"paso-"+c.id+"-"+i} className="ecPaso" open={i===0||undefined}>
  <summary>{i+1}. {t} {lecturas[i]==="1"?"✓":""}</summary>
  {contenido}
  <label className="ecMarca"><input type="checkbox" checked={lecturas[i]==="1"} onChange={e=>guardar(k+"lecturas",lecturas.slice(0,i)+(e.target.checked?"1":"0")+lecturas.slice(i+1))}/> He estudiado el apartado {i+1}</label>
 {i<9&&<p><button onClick={()=>abrir(i+1)}>Siguiente · {temas[i+1][0]} →</button></p>}
 </details>)}</section>;
}
