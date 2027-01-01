import React,{useRef,useState} from "react";
import {casosSim,evidencia,fuentesSim,trayectoria} from "../simulaciones.js";
import {replicaSim} from "../replicaSim.js";
import {fmt} from "../practica.js";
import {Replica} from "./Seminario.jsx";
import {Descargar,Lineas} from "./Controles.jsx";
import "./simulaciones.css";
import Mandato,{Misiones} from "./Mandato.jsx";
import {mandatos} from "../mandatos.js";

const raiz="#/laboratorio/simulaciones";
const pasos=id=>"sim-"+id+"-pasos";
const nota=(id,j)=>"sim-"+id+"-nota-"+j;
const valor=(c,x)=>fmt(x)+" "+c.unidad;
const numero=n=>String(n).padStart(2,"0");
const destinos=[...Object.entries(casosSim).map(([id,c])=>[id,c.tema,c.titulo,raiz+"/"+id,pasos(id)]),
  ["comite","Política monetaria","¿Subes o bajas los tipos?","#/laboratorio/datos/comite","comite-votos"]];

function Indice({borradores}){
  const n=destinos.filter(d=>borradores[d[4]]?.length===3).length+Object.keys(mandatos).filter(id=>borradores[pasos(id)]?.length===5).length;
  return <main className="envoltorio multimedia sim">
    <a className="mmVolver" href="#/laboratorio">← Laboratorio</a>
    <p className="selloCampus">Práctica aplicada · {n} de 10 completas</p>
    <h1 className="titular">Simulaciones profesionales</h1>
    <p>En cada ronda decides con la información disponible. Después se abre el siguiente periodo y puedes contrastar tu decisión con una alternativa.</p>
    <Misiones borradores={borradores}/>
    <h2>Casos breves · tres rondas</h2>
    <div className="simLista">{destinos.map(([id,tema,titulo,url,clave],i)=>{
      const j=borradores[clave]?.length||0;
      return <a key={id} href={url}>
        <span className="selloCampus">{numero(i+1)} · {tema}</span>
        <strong>{titulo}</strong>
        <span>{["Administra la liquidez sin agotar el crédito.","Ajusta los pesos del DAX y el CAC durante 150 sesiones.","Examina la temporalidad con siete años de EPA.","Controla la inflación ante datos que se revisan."][i]}</span>
        <span className="simIndicador">{j===3?"Ver balance":j?"Reanudar":"Empezar"} → <small>{j} / 3 rondas</small></span>
      </a>;
    })}</div>
    <p>Las decisiones se guardan en este navegador y viajan con tu copia de progreso. Puedes volver a practicar sin cambiar la nota del examen.</p>
  </main>;
}

function Informe({id,j}){
  const [campos,...filas]=evidencia(id,j);
  return <details className="mmPapel magTexto">
    <summary>{id==="tesoreria"?"Cuentas de referencia":id==="cartera"?"Cierres disponibles":"Temporalidad por sector"}</summary>
    <div className="magTabla" tabIndex={0}><table>
      <thead><tr>{campos.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{filas.map(([t,...datos])=><tr key={t}><th scope="row">{t}</th>{datos.map((d,k)=><td key={k}>{fmt(d,2)}</td>)}</tr>)}</tbody>
    </table></div>
    <p>{casosSim[id].origen}</p>
    <div className="simEnlaces">{fuentesSim(id).map(([t,url])=><a href={url} key={url} target="_blank" rel="noreferrer">{t} ↗</a>)}</div>
  </details>;
}
function Grafico({c,h,b,alternativa}){
  const j=h.length-1;
  return <Lineas a={h.map(x=>x.valor)} b={b.map(x=>x.valor)} eje={["Inicio","R1","R2","R3"].slice(0,j+1)}
    leyenda={["Tus decisiones",alternativa?"Alternativa":c.referencia]} d={c.unidad==="pp"?1:0}/>;
}
function Balance({id,c,cadena,h}){
  const [ensayo,probar]=useState(cadena),alt=trayectoria(id,ensayo);
  const a=h[3],b=trayectoria(id,c.patron);
  const diferencia=a.valor-b[3].valor;
  return <>
    <section className="mmPapel">
      <p className="selloCampus">Balance de tres rondas</p>
      <h2>{c.magnitud} · {valor(c,a.valor)}</h2>
      <p>{c.balance(a)}</p>
      <Grafico c={c} h={h} b={b}/>
      <p>Referencia · {c.referencia} · {valor(c,b[3].valor)}. Diferencia de cierre · {valor(c,diferencia)}.</p>
      {id==="politicas"&&<p>La magnitud del contraste no puntúa la calidad del análisis. Revisa el dictamen de la tercera ronda y sus supuestos.</p>}
    </section>
    <section className="mmPapel simEnsayo">
      <p className="selloCampus">Análisis de sensibilidad</p>
      <h2>¿Qué habría cambiado?</h2>
      <p>Modifica el escenario con la misma información posterior. Tu acta original permanece intacta.</p>
      {[0,1,2].map(j=><label key={j}>Ronda {j+1} · {c.preguntas[j]}
        <select value={ensayo[j]} onChange={e=>probar(ensayo.slice(0,j)+e.target.value+ensayo.slice(j+1))}>
          {c.opciones(j).map((t,k)=><option key={t} value={k}>{t}</option>)}
        </select>
      </label>)}
      <div className="mmPregunta" role="status">
        <strong>Alternativa · {valor(c,alt[3].valor)} · Diferencia con tu cierre {valor(c,alt[3].valor-a.valor)}</strong>
        <p>{id==="politicas"?alt[3].lectura:c.balance(alt[3])}</p>
      </div>
      <Grafico c={c} h={h} b={alt} alternativa/>
      <button onClick={()=>probar(cadena)} disabled={ensayo===cadena}>Volver a mis decisiones</button>
    </section>
  </>;
}

function Caso({id,borradores,redactar}){
  const c=casosSim[id],cadena=borradores[pasos(id)]||"",j=cadena.length,fin=j===3;
  const [seleccion,elegir]=useState(null),[reinicio,confirmar]=useState(false),inicio=useRef(null);
  const h=trayectoria(id,cadena),a=h[j],comentario=k=>borradores[nota(id,k)]||"";
  const acta=h.slice(1).map((r,k)=>[k+1,c.opciones(k)[cadena[k]],...r.registro,"Nota · "+comentario(k)]);
  function guardar(nueva){
    redactar(pasos(id),nueva);
    elegir(null);confirmar(false);
    inicio.current.focus();
    inicio.current.scrollIntoView({block:"start"});
  }
  function reiniciar(){
    for(let k=0;k<3;k++)redactar(nota(id,k),"");
    guardar("");
  }
  return <main className="envoltorio multimedia mag sim">
    <a className="mmVolver" href={raiz}>← Simulaciones profesionales</a>
    <p className="selloCampus">{c.tema} · {fin?"Balance final":"Ronda "+(j+1)+" de 3"}</p>
    <h1 className="titular" ref={inicio} tabIndex={-1}>{c.titulo}</h1>
    <p>{c.encargo}</p>
    <div className="simProgreso" aria-label={j+" de 3 decisiones confirmadas"}>{[0,1,2].map(k=><span key={k} data-estado={k<j?"lista":k===j?"actual":"pendiente"}>{numero(k+1)} · {k<j?"Cerrada":k===j?"Tu turno":"Pendiente"}</span>)}</div>
    {j>0&&<section className="mmPregunta simCierre" role="status">
      <p className="selloCampus">Resultado de la ronda {j} · {c.opciones(j-1)[cadena[j-1]]}</p>
      <strong>{a.noticia}</strong><p>{a.lectura}</p>
      <strong>{c.magnitud} · {valor(c,a.valor)}</strong>
    </section>}
    <div className="mmColumnas">
      <div>
        <section className="mmPlayer">
          <p className="selloCampus">{fin?"Cierre":id==="cartera"?"Sesión "+(1710+50*j):id==="politicas"?"EPA hasta "+(j?2022+j:2021):"Trimestre "+(j+1)}</p>
          <h2>{c.magnitud}</h2><strong className="simValor">{valor(c,a.valor)}</strong>
          <dl>{c.datos(a,j).map(([nombre,v])=><div key={nombre}><dt>{nombre}</dt><dd>{v}</dd></div>)}</dl>
          {id==="tesoreria"&&<small>Reserva mínima · 300 M€<br/>Crédito ordinario · 900 M€</small>}
          {id==="cartera"&&<small>Límite de caída desde máximos · 13 %</small>}
        </section>
        <Informe key={j} id={id} j={j}/>
        <details className="mmPapel magTexto"><summary>Supuestos y método de cálculo</summary>
          {c.reglas.map(p=><p key={p}>{p}</p>)}
          <div className="simEnlaces">{c.fichas.map(k=><a key={k} href={"#/ficha/"+k}>Ficha {k} →</a>)}</div>
        </details>
      </div>
      <div>{fin?<Balance id={id} {...{c,cadena,h}}/>:<section className="mmPapel" key={j}>
        <p className="selloCampus">Decisión {j+1} de 3</p>
        <h2>{c.preguntas[j]}</h2>
        <div className="magOpciones">{c.opciones(j).map((t,k)=><button key={t} aria-pressed={seleccion===k} onClick={()=>elegir(k)}>{t}</button>)}</div>
        <div role="status">{seleccion!==null&&<div className="simPista">{c.pista(a,seleccion,j)}</div>}</div>
        <label>¿En qué basas tu decisión?
          <textarea maxLength={500} rows={3} value={comentario(j)} placeholder="Anota tu hipótesis y el riesgo principal (opcional)" onChange={e=>redactar(nota(id,j),e.target.value)}/>
        </label>
        <button className="mmAccion" disabled={seleccion===null} onClick={()=>guardar(cadena+seleccion)}>Confirmar y ver {j===2?"el balance":"el resultado"} →</button>
        <small>Al confirmar se cierra la ronda. Las notas y decisiones confirmadas se conservan en este navegador.</small>
      </section>}</div>
    </div>
    {j>0&&<section className="mmPapel magContraste">
      <h2>Acta de decisiones</h2>
      {h.slice(1).map((r,k)=><details key={k} className="simRonda">
        <summary>{numero(k+1)} · {c.opciones(k)[cadena[k]]} · {valor(c,r.valor)}</summary>
        <strong>{r.noticia}</strong><p>{r.lectura}</p>
        {comentario(k)&&<blockquote>{comentario(k)}</blockquote>}
        <dl>{r.registro.map((v,n)=><div key={n}><dt>{c.cab[n]}</dt><dd>{fmt(v,4)}</dd></div>)}</dl>
      </details>)}
      <Descargar nombre={"acta-"+id} filas={[["Ronda","Decisión",...c.cab,"Argumento"],...acta]}>Descargar acta en CSV ↓</Descargar>
    </section>}
    {fin&&<section className="mmPapel magContraste">
      <p className="selloCampus">Comprobación independiente</p><h2>Reproduce tus tres decisiones</h2>
      <p>Los programas usan las opciones de tu acta original. Para probar otras, cambia la lista de decisiones en el código. Los comentarios del acta quedan fuera de los programas.</p>
      <Replica nombre={"sim-"+id} bloque={null} archivos={replicaSim(id,cadena)}/>
      <a className="accesoMedios" href={"#/proyectos/"+c.proyecto}>Profundizar en el proyecto profesional →</a>
    </section>}
    <div className="mmPie"><a href={raiz}>Todas las simulaciones →</a>
      {reinicio?<div><p>Se borrarán solo las decisiones y notas de esta simulación. Descarga el acta antes de continuar.</p>
        <button onClick={()=>confirmar(false)}>Cancelar</button> <button onClick={reiniciar}>Borrar acta y reiniciar</button></div>:j>0&&<button onClick={()=>confirmar(true)}>Reiniciar simulación</button>}
    </div>
  </main>;
}
export default function Simulaciones({id,borradores={},redactar}){
  if(Object.hasOwn(mandatos,id))return <Mandato key={id} {...{id,borradores,redactar}}/>;
  return id?<Caso key={id} {...{id,borradores,redactar}}/>:<Indice borradores={borradores}/>;
}
