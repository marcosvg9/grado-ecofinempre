import {empresas} from "../consejo.js";
import {historicos} from "../datos/historicos.js";
import Expediente,{disponible} from "./ExpedienteCaso.jsx";
import ExpedienteSVB from "./ExpedienteSVB.jsx";
import React,{useState} from "react";
import {ampliaciones} from "../datos/ampliaciones.js";
import {casos,grupos} from "../datos/biblioteca.js";
import {TEMAS} from "../datos/temario.js";
import {normalizar} from "../buscar.js";

const ruta=id=>"#/estudios/"+id;
const numero=n=>n.toLocaleString("es-ES",{maximumFractionDigits:2,useGrouping:"always"});
const prefijo=id=>"caso-"+id+"-";

function Avance({notas,id}){
 const k=prefijo(id);
 const n=(notas[k+"lecturas"]||"").replaceAll("0","").length;
 const estado=notas[k+"fin"]?" · ✓ Estudiado":Object.keys(notas).some(x=>x.startsWith(k))?" · En curso":"";
 return <small>Expediente · {n}/10 apartados{estado}</small>;
}
export function Historicos({notas}){
 return <main className="ec"><a href="#/estudios">← Todos los casos</a>
 <h1>Casos históricos</h1>
 <p>Doce decisiones entre 1999 y 2023. Las fechas indican el periodo que estudias. Antes de leer el desenlace, anota qué información tenías entonces y cuál solo se conoció después.</p>
 {historicos.map(([id,fecha,detalle])=><a className="ecCaso" key={id} href={ruta(id)}>
 <small>{fecha}</small> · {casos.find(c=>c.id===id).titulo} →<span>{detalle}</span><Avance notas={notas} id={id}/></a>)}
 </main>;
}

export function Catalogo({notas,children}){
 const [grupo,elegir]=useState("");
 const [texto,buscar]=useState("");
 const coincide=(g,s)=>(!grupo||grupo===g)&&normalizar(s).includes(normalizar(texto.trim()));
 const lista=casos.filter(c=>coincide(grupos[c.grupo],[c.id,c.titulo,c.pregunta,c.concepto,c.variable,c.hechos,historicos.find(([id])=>id===c.id)?.join(" ")].join(" ")));
 const consejos=Object.entries(empresas).filter(([,e])=>coincide(grupos[0],e.nombre+" "+e.titulo+" "+e.concepto));
 const pge=coincide("Hacienda pública","PGE Presupuestos Generales del Estado 2023 Hacienda pública presupuesto ingresos gasto ejecución impuestos becas pensiones vivienda deuda déficit PIB SEC 2010");
 const nike=coincide(grupos[0],"Nike y el precio de crecer ventas estrategia valoración zapatillas");
 return <main className="ec"><h1>Estudios de caso</h1>
 <p>29 casos con ejercicios y simuladores. Los expedientes de diez apartados incluyen documentos, lecciones del grado y una evaluación. Elige una decisión y comprueba con números qué cambiaría tu respuesta.</p>
 <p><a href="#/estudios/historicos">Casos históricos · Recorrer doce decisiones de 1999 a 2023 →</a></p>
 <div className="ecGrid ecFiltro"><label>Buscar un caso<input type="search" placeholder="Empresa o concepto" value={texto} onChange={e=>buscar(e.target.value)}/></label>
 <label>Área<select value={grupo} onChange={e=>elegir(e.target.value)}><option value="">Todas las áreas</option><option>Hacienda pública</option>{grupos.map(g=><option key={g}>{g}</option>)}</select></label></div>
 <p role="status">{lista.length+consejos.length+Number(nike)+Number(pge)} de 29 casos</p>
 {consejos.map(([id,e])=><a key={id} className="ecCaso" href={ruta(id)}>{e.nombre} · {e.titulo} →
 <span>Comité de presupuesto · Datos de 2024, escenario y defensa con R y Python</span><small>{notas["consejo-"+id+"-nota"]?"Acta guardada":"Preparar acta"}</small></a>)}
 {pge&&<a className="ecCaso" href={ruta("pge")}>Presupuestos Generales del Estado · 2023 →
 <span>¿Qué pasó con el dinero de vivienda? Sigue una beca desde el BOE hasta el pago y reconstruye el déficit de España.</span>
 <small>Hacienda pública · {Object.keys(notas).filter(k=>k.startsWith("pge-leido-")).length} de 14 capítulos leídos</small></a>}
 {nike&&lista.some(c=>c.id==="svb")&&<p><a href="#/estudios/svb">Silicon Valley Bank · Abrir el expediente bancario de diez apartados →</a></p>}
 {nike&&children}
 {grupos.map((g,i)=>{
  const items=lista.filter(c=>c.grupo===i);
  return items.length>0&&<section key={g}><h3>{g}</h3>
   {items.map(c=><a className="ecCaso" key={c.id} href={ruta(c.id)}>{c.titulo} →<span>{c.pregunta}</span>
    <Avance notas={notas} id={c.id}/></a>)}
  </section>;
 })}
 {!lista.length&&!nike&&!pge&&<button onClick={()=>{buscar("");elegir("")}}>Mostrar todos los casos</button>}
 </main>;
}

function Simulador({c}){
 const [x,mover]=useState(c.base);
 const [respuesta,escribir]=useState("");
 const [ver,corregir]=useState(false);
 const puntos=Array.from({length:5},(_,i)=>c.min+Math.round(i*(c.max-c.min)/(4*c.paso))*c.paso);
 const escala=Math.max(...puntos.map(v=>Math.abs(c.modelo(v))),0.01);
 const prueba=puntos.find(v=>v>c.base)??c.min;
 const valor=Number(respuesta.trim().replace(",","."));
 const correcto=Number.isFinite(valor)&&Math.abs(valor-Number(c.modelo(prueba).toFixed(2)))<0.005001;
 return <section className="ecModelo">
 <h3>Comprueba el cálculo</h3>
 <label>{c.variable} · <strong>{numero(x)}</strong>
 <input type="range" min={c.min} max={c.max} step={c.paso} value={x} onChange={e=>mover(Number(e.target.value))}/></label>
 <div className="ecValor" aria-live="polite"><strong>{numero(c.modelo(x))} {c.unidad}</strong>
 Diferencia con el ejemplo inicial de {numero(c.base)} → {numero(c.modelo(x)-c.modelo(c.base))}</div>
 <button onClick={()=>mover(c.base)}>Restablecer ejemplo</button>
 <details><summary>Comparar cinco escenarios</summary>
 <p>La longitud representa la magnitud del resultado. Los valores negativos se muestran en marrón.</p>
 <figure>{puntos.map(v=><div key={v}>{numero(v)} → <strong>{numero(c.modelo(v))}</strong>
 <span style={{width:100*Math.abs(c.modelo(v))/escala+"%",background:c.modelo(v)<0?"#a75026":"var(--acento)"}}/></div>)}</figure></details>
 <p>Calcula ahora el resultado con «{c.variable}» en {numero(prueba)}. Mantén los demás supuestos y redondea solo al final.</p>
 <label>Tu resultado en {c.unidad}<input className="ecRespuesta" inputMode="decimal" placeholder="Sin separador de miles" value={respuesta} onChange={e=>{escribir(e.target.value);corregir(false)}}/></label>
 <button disabled={!respuesta.trim()} onClick={()=>corregir(true)}>Comprobar cálculo</button>
 {ver&&<p role="status">{correcto?"Correcto. ":"Revisa la sustitución en la fórmula. "}Con {numero(prueba)} se obtienen {numero(c.modelo(prueba))} {c.unidad}. Comprueba las unidades y el signo con el control superior.</p>}
 </section>;
}
export function TallerCaso({id,notas,guardar}){
 const c=casos.find(t=>t.id===id);
 const pasos=ampliaciones[id].split("\n");
 const k=prefijo(id);
 const epoca=historicos.findIndex(([uid])=>uid===id);
 const nota=notas[k+"nota"]||"";
 const eleccion=notas[k+"test"];
 const otros=casos.filter(t=>t.grupo===c.grupo);
 const siguiente=otros[(otros.indexOf(c)+1)%otros.length];
 return <main className="ec">
 <div className="ecFila"><a href="#/estudios">← Estudios de caso</a><span>{grupos[c.grupo]}</span></div>
 {epoca>=0&&<a href="#/estudios/historicos">Casos históricos · {historicos[epoca][1]}</a>}
 <h1>{c.titulo}</h1><h2>{c.pregunta}</h2>
 <aside data-tipo="Dato"><b>Contexto documentado</b>{c.hechos}
 <p><a href={c.fuente} target="_blank" rel="noreferrer">Consultar la fuente · {new URL(c.fuente).hostname}</a></p>
 {id==="anthropic"&&<a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm" target="_blank" rel="noreferrer">Folleto S-1 · SEC</a>}</aside>
 {id==="svb"&&<><ExpedienteSVB notas={notas} guardar={guardar}/><h2>Práctica complementaria · Un bono sin cupones</h2></>}
 {disponible(id)?<Expediente c={c} notas={notas} guardar={guardar} practica={practica(c)}/>:<>
 <h3>Cómo funciona</h3><p>{c.concepto}</p>
 {practica(c)}
 <h2>Análisis en profundidad</h2>
 <p>Abre cada apartado para seguir los cálculos. Las cifras de los ejercicios son supuestos de clase salvo cuando se atribuyen al documento citado.</p>
 {pasos.map((t,i)=>i%2===0&&<details className="ecPaso" key={t}><summary>{i/2+1}. {t}</summary><p>{pasos[i+1]}</p></details>)}
 <h3>Defiende tu decisión</h3><p>{c.decision}</p>
 <label className="ecNota">Cuaderno del caso<textarea value={nota} rows={6} maxLength={5000} placeholder="Anota tu cálculo, tu decisión y qué dato te haría cambiarla." onChange={e=>guardar(k+"nota",e.target.value)}/>
 <small>{nota.length} / 5.000 · La nota, la pregunta final y la lectura se guardan en el grado. El simulador vuelve al ejemplo inicial al salir.</small></label>
 <fieldset><legend>{c.control}</legend>{c.opciones.map((op,i)=><label key={op}><input type="radio" name={id} checked={eleccion===String(i)} onChange={()=>guardar(k+"test",String(i))}/> {op}</label>)}
 {eleccion!==undefined&&<p role="status"><strong>{Number(eleccion)===c.correcta?"Correcto. ":"Revisa tu elección. "}</strong>{c.razon}</p>}</fieldset>
 </>}
 <h3>Temas relacionados</h3>
 {c.temas.map(t=><p key={t}><a href={"#/ficha/"+t}>{t} · {TEMAS.find(f=>f.codigo===t).t}</a></p>)}
 <label className="ecMarca"><input type="checkbox" checked={notas[k+"fin"]==="1"} onChange={e=>guardar(k+"fin",e.target.checked?"1":"")}/> He estudiado este caso</label>
 {epoca>=0&&epoca+1<historicos.length&&<p><a href={ruta(historicos[epoca+1][0])}>Siguiente caso histórico · {casos.find(t=>t.id===historicos[epoca+1][0]).titulo} →</a></p>}
 <div className="ecFila"><a href="#/estudios">← Biblioteca</a><a href={ruta(siguiente.id)}>{siguiente.titulo} →</a></div>
 </main>;
}

function practica(c){
 return <> <aside data-tipo="Supuesto"><b>Ejercicio con cifras simuladas</b>{c.supuesto}</aside>
 <h3>Del dato al resultado</h3><p>{c.calculo}</p>
 <Simulador c={c}/>
 <section className="ecReto"><b>Resuélvelo tú</b><p>{c.reto}</p>
 <details><summary>Consultar solución razonada</summary><p>{c.solucion}</p></details></section>
 </>;
}
