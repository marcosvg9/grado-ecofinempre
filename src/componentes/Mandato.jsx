import React,{useState,useRef} from "react";
import {mandatos,resolver,etapas,cierres} from "../mandatos.js";
import {replicaMandato} from "../replicaMandato.js";
import {fmt} from "../practica.js";
import {Replica} from "./Seminario.jsx";
import {Lineas,Descargar} from "./Controles.jsx";
import "./mandato.css";

const raiz="#/laboratorio/simulaciones";
const suma=v=>v.reduce((a,b)=>a+b,0);
const firmado=v=>(v>0?"+":"")+fmt(v);
const serie=(c,r,i)=>[c.inicio[i],...r.historial.map(h=>h.estado[i])];
const fuente=id=>id==="fondo"?"DAX observado · cartera simulada":"Escenario ficticio · cifras docentes";

export function Misiones({borradores}){
 return <>
  <h2>Cinco decisiones encadenadas</h2>
  <p>Asume un mandato y deja constancia de tu criterio antes de conocer cada noticia. Al cierre podrás volver a decidir bajo los mismos acontecimientos y medir qué ha cambiado.</p>
  <div className="simLista">{Object.entries(mandatos).map(([id,c])=>{
   const cadena=borradores["sim-"+id+"-pasos"]||"",j=cadena.length;
   return <a key={id} href={raiz+"/"+id}>
    <span className="selloCampus">{c.rol} · {j}/5</span>
    <strong>{c.titulo}</strong><span>{c.mision}</span>
    <span className="simIndicador">{j===5?"Balance · "+fmt(resolver(id,cadena).puntos,1)+" / 100":j?"Reanudar":"Empezar"} → <small>{fuente(id)}</small></span>
   </a>;
  })}</div>
 </>;
}
function Desglose({c,r}){
 return <dl>{c.riesgos.map((nombre,i)=><div key={i}><dt>{nombre}</dt><dd>{fmt(r.medias[i])}</dd></div>)}</dl>;
}
function Balance({id,c,cadena,r}){
 const [ensayo,cambiar]=useState("11111"),[i,elegir]=useState(0);
 const b=resolver(id,ensayo),coste=Math.max(...r.medias),k=r.medias.indexOf(coste);
 return <>
  <section className="mmPapel">
   <p className="selloCampus">Evaluación del mandato</p>
   <h2>{fmt(r.puntos)} / 100 puntos</h2>
   <p>{coste>0?"El mayor coste medio corresponde a «"+c.riesgos[k]+"». Prueba a reducirlo y comprueba qué sacrificas.":"Has evitado todos los costes de esta rúbrica."}</p>
   <Desglose c={c} r={r}/>
   <p>{c.debate}</p>
  </section>
  <section className="mmPapel simEnsayo">
   <p className="selloCampus">Contrafactual · mismos acontecimientos</p>
   <h2>¿Qué cambiarías hoy?</h2>
   <p>Parte de la segunda opción en las cinco rondas o copia tus decisiones y cambia una sola. El acta se conserva. La comparación es retrospectiva.</p>
   <button onClick={()=>cambiar(cadena)} disabled={ensayo===cadena}>Copiar mi acta</button>{" "}
   <button onClick={()=>cambiar("11111")} disabled={ensayo==="11111"}>Referencia</button>
   {etapas.map(j=><label key={j}>{c.periodo} {j+1}
    <select value={ensayo[j]} onChange={e=>cambiar(ensayo.slice(0,j)+e.target.value+ensayo.slice(j+1))}>
     {c.opciones.map((op,k)=><option key={k} value={k}>{op}</option>)}
    </select>
   </label>)}
   <div role="status" className="mmPregunta">
    <strong>Alternativa · {fmt(b.puntos)} / 100 ({firmado(b.puntos-r.puntos)} puntos)</strong>
    <Desglose c={c} r={b}/>
   </div>
   <label>Indicador del gráfico
    <select value={i} onChange={e=>elegir(+e.target.value)}>{c.nombres.map((t,n)=><option key={n} value={n}>{t}</option>)}</select>
   </label>
   <Lineas a={serie(c,r,i)} b={serie(c,b,i)} eje={["Inicio","1","2","3","4","5"]} d={1} leyenda={["Tu acta","Alternativa"]}/>
   <p role="status">{c.nombres[i]} · Cierre original {fmt(r.estado[i])}. Alternativa {fmt(b.estado[i])}. Diferencia {firmado(b.estado[i]-r.estado[i])}.</p>
  </section>
  <details className="mmPapel magTexto"><summary>Descargar la alternativa</summary><Replica nombre={"alternativa-"+id} archivos={replicaMandato(id,ensayo)} bloque={null}/></details>
 </>;
}
function Noticia({c,h,j,completa=true}){
 return <>
  {completa&&<><strong>{c.noticias[j]}</strong>
  <p>{c.impactos.map((t,i)=>t+" · "+fmt(c.choques[j][i])).join(" / ")}</p></>}
  <dl>{c.nombres.map((t,i)=><div key={t}><dt>{t}</dt><dd>{fmt(h.antes[i])} → {fmt(h.estado[i])}</dd></div>)}</dl>
  <p>Coste de la ronda · {fmt(suma(h.perdidas))}</p>
  <Desglose c={c} r={{medias:h.perdidas}}/>
 </>;
}
export default function Mandato({id,borradores,redactar}){
 const c=mandatos[id],clave="sim-"+id+"-",cadena=borradores[clave+"pasos"]||"",j=cadena.length,fin=j===5;
 const [op,elegir]=useState(null),[borrar,confirmar]=useState(false),inicio=useRef(null);
 const nota=k=>borradores[clave+"nota-"+k]||"";
 const r=resolver(id,cadena);
 function guardar(nueva){
  if(!nueva)for(const k of etapas)redactar(clave+"nota-"+k,"");
  redactar(clave+"pasos",nueva);
  elegir(null);confirmar(false);inicio.current.focus();inicio.current.scrollIntoView({block:"start"});
 }
 const filas=[["Ronda","Decisión",...c.impactos,...c.nombres,...c.riesgos,"Motivo"],...r.historial.map((h,k)=>[k+1,c.opciones[cadena[k]],...c.choques[k],...h.estado,...h.perdidas,"Nota · "+nota(k)])];
 return <main className="envoltorio multimedia mag sim mandato">
  <a className="mmVolver" href={raiz}>← Simulaciones profesionales</a>
  <p className="selloCampus">{c.rol} · {fuente(id)}</p>
  <h1 className="titular" ref={inicio} tabIndex={-1}>{c.titulo}</h1>
  <p>{c.mision}</p>
  <div className="simProgreso" aria-label={j+" de 5 decisiones confirmadas"}>{etapas.map(k=><span key={k} data-estado={k<j?"lista":k===j?"actual":"pendiente"}>0{k+1} {k<j?"✓":k===j?"· Ahora":""}</span>)}</div>
  {j>0&&<section className="mmPregunta simCierre" role="status">
   <p className="selloCampus">Ronda {j} · {c.opciones[cadena[j-1]]}</p>
   <strong>{c.noticias[j-1]}</strong>
   <p>{c.impactos.map((t,i)=>t+" · "+fmt(c.choques[j-1][i])).join(" / ")}. {c.nombres[0]} pasa de {fmt(r.historial[j-1].antes[0])} a {fmt(r.estado[0])}.</p>
   <details><summary>Explicar el cierre · coste {fmt(suma(r.historial[j-1].perdidas))}</summary><Noticia c={c} h={r.historial[j-1]} j={j-1} completa={false}/></details>
  </section>}
  <div className="mmColumnas">
   <div>
    <section className="mmPlayer">
     <p className="selloCampus">{fin?"Balance final":c.periodo+" "+(j+1)+" de 5"}</p>
     <h2>{c.nombres[0]}</h2><strong className="simValor">{fmt(r.estado[0])}</strong>
     <dl>{c.nombres.slice(1).map((t,i)=><div key={t}><dt>{t}</dt><dd>{fmt(r.estado[i+1])}</dd></div>)}</dl>
     {id==="fondo"&&<p>DAX · sesión {1810+j*10} · {fmt(cierres[j*10][1])}</p>}
    </section>
    <details className="mmPapel magTexto">
     <summary>Modelo y puntuación</summary>
     <p>{c.metodo}</p><p>{c.regla}</p>
     <p>Suma los tres costes y toma la media de las cinco rondas. Puntuación = 100 / (1 + coste medio / 50). Menos coste da más puntos. Compara estrategias dentro de este caso. La puntuación depende del escenario y no afecta al examen.</p>
     <p>{id==="fondo"?"Solo los cierres son observados. Las operaciones y los costes son simulados.":"Los parámetros y acontecimientos son supuestos pedagógicos. No representan previsiones ni decisiones oficiales."}</p>
     {c.enlace&&<a href={c.enlace[1]} target="_blank" rel="noreferrer">{c.enlace[0]} ↗</a>}
     <div className="simEnlaces">{c.fichas.map(k=><a key={k} href={"#/ficha/"+k}>Ficha {k} →</a>)}</div>
    </details>
   </div>
   <div>{fin?<Balance {...{id,c,cadena,r}}/>:<section className="mmPapel" key={j}>
    <p className="selloCampus">Decisión {j+1} de 5</p>
    <h2>{c.pregunta}</h2>
    {c.vista&&<p>{c.vista(c.anuncios[j])}</p>}
    <div className="magOpciones">{c.opciones.map((t,k)=><button key={k} aria-pressed={op===k} onClick={()=>elegir(k)}>{t}</button>)}</div>
    <div role="status">{op!==null&&<div className="simPista">{c.pistas[op]}{id==="airef"&&" Previsión real para el año · "+fmt(1.5+.3*(r.estado[1]-1.5)-.6*(op-1))+" %."}</div>}</div>
    <label>Justificación para el acta
     <textarea maxLength={500} rows={3} value={nota(j)} placeholder="¿Qué dato cambiaría tu decisión? (opcional)" onChange={e=>redactar(clave+"nota-"+j,e.target.value)}/>
    </label>
    <button className="mmAccion" disabled={op===null} onClick={()=>guardar(cadena+op)}>Confirmar y abrir {j===4?"el balance":"el cierre"} →</button>
    <small>Al confirmar, la decisión queda cerrada y se revela la noticia.</small>
   </section>}</div>
  </div>
  {j>0&&<section className="mmPapel magContraste">
   <h2>Acta de decisiones</h2>
   {r.historial.map((h,k)=><details key={k} className="simRonda">
    <summary>{k+1} · {c.opciones[cadena[k]]} · {fmt(suma(h.perdidas))} de coste</summary>
    {c.vista&&<p>{c.vista(c.anuncios[k])}</p>}
    {nota(k)&&<blockquote>{nota(k)}</blockquote>}
    <Noticia c={c} h={h} j={k}/>
   </details>)}
   <Descargar nombre={"acta-"+id} filas={filas}>Descargar acta en CSV ↓</Descargar>
  </section>}
  {fin&&<section className="mmPapel magContraste">
   <h2>Reproduce tu mandato</h2>
   <p>Las opciones se numeran del 0 al 2. Cada fila muestra el estado, los tres costes y la puntuación acumulada. Los programas excluyen tus notas.</p>
   <Replica nombre={"mandato-"+id} archivos={replicaMandato(id,cadena)} bloque={null}/>
  </section>}
  <div className="mmPie"><a href={raiz}>Todas las simulaciones →</a>
   {borrar?<div><p>Se borrarán solo las decisiones y notas de este mandato. Descarga el acta antes de continuar.</p>
    <button onClick={()=>confirmar(false)}>Cancelar</button> <button onClick={()=>guardar("")}>Borrar acta y reiniciar</button></div>:j>0&&<button onClick={()=>confirmar(true)}>Reiniciar simulación</button>}
  </div>
 </main>;
}
