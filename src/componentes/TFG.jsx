import React,{useMemo,useState} from "react";
import {analizar} from "../analisisTFG.js";
import {temasTFG} from "../lineasTFG.js";
import {hoyISO} from "../repaso.js";
import {fmt} from "../practica.js";
import {alDia,calendario,clases,defendido,entregar,escalas,exportarTFG,fechaES,fechaValida,hitos,lineas,modificar,pesos,proyecto,proximos,puntuacion,realizadas,semanas,completo} from "../tfg.js";
import {Descargar} from "./Controles.jsx";
import {Replica} from "./Seminario.jsx";
import Oral from "./Oral.jsx";
import {Fuentes,Historial,Registro,Revision} from "./CalidadTFG.jsx";
import "./tfg.css";

const raiz="#/laboratorio/tfg";
const saltar=id=>document.getElementById(id)?.focus();
const valor=x=>Number.isInteger(x)?fmt(x,0):fmt(x,5);
function Catalogo({trabajos,borradores}){
  const plazos=proximos(trabajos,borradores);
  return <>
    <p className="eyebrow">Seminario de investigación · {lineas.length} líneas</p>
    <h1 className="titular">Trabajos de fin de grado</h1>
    <p className="lede">Elige una pregunta, contrasta tu hipótesis con datos reales y defiende el resultado. Cada línea tiene su propio calendario y cuaderno.</p>
    {!!plazos.length&&<section className="tfgAgenda"><h2>Próximas entregas</h2>
      {plazos.map(p=><a key={p.id} href={raiz+"/"+p.id}><strong>{p.fecha?fechaES(p.fecha):"Sin fecha"}</strong> · {temasTFG[p.id].area} · {p.nombre} →</a>)}
    </section>}
    <div className="tribCasos">{lineas.map(id=>{
      const c=temasTFG[id],t=proyecto(id,trabajos,borradores),n=puntuacion(t);
      return <a key={id} href={raiz+"/"+id}>
        <div className="mmFila"><span>{c.num} · {c.area}</span><small>{realizadas(t)}/6 entregas</small></div>
        <h2>{c.titulo}</h2><p>{c.objetivo}</p>
        <div className="mmFila"><b>{n!==null?"Revisar · "+fmt(n)+"/100":trabajos?.[id]||t.notas.some(Boolean)?"Continuar":"Empezar"} →</b><small>R y Python</small></div>
      </a>;
    })}</div>
    <p>Las entregas y la evaluación son personales. Exporta una copia desde <a href="#/ajustes">Preferencias</a> para cambiar de navegador o de dispositivo.</p>
  </>;
}

function Plan({t,guardar}){
  const [aviso,avisar]=useState(false);
  return <section className="panelLab">
    <div className="mmFila"><h2>Plan de trabajo</h2><strong>{realizadas(t)} de 6 entregas</strong></div>
    <progress max={6} value={realizadas(t)} aria-label="Entregas al día"/>
    <div className="mmFila">
      <label>Fecha de inicio <input type="date" min="1900-01-01" max="9998-12-31" value={t.inicio} onChange={e=>{
        const inicio=e.target.value;
        avisar(!!inicio&&!fechaValida(inicio));
        if(!inicio||fechaValida(inicio))guardar({...t,inicio});
      }}/></label>
      <button className="botonMini" onClick={()=>{avisar(false);guardar({...t,inicio:hoyISO()});}}>Empezar hoy</button>
      <label>Duración <select value={t.duracion} onChange={e=>guardar({...t,duracion:Number(e.target.value)})}>{semanas.map(n=><option key={n} value={n}>{n} semanas</option>)}</select></label>
    </div>
    {aviso&&<p role="alert">Indica una fecha válida entre 1900 y 9998.</p>}
    <div className="tfgLista">{calendario(t).map(({nombre,fecha,estado},i)=><button key={nombre} onClick={()=>saltar("hito"+i)}>
      <b>{i+1}. {nombre} ↓</b><span>{fecha?fechaES(fecha):"Sin fecha"}</span><span data-estado={estado}>{estado}</span>
    </button>)}</div>
    <small>Los plazos son orientativos. Cambiar el calendario conserva las fechas reales de las entregas. Puedes trabajar sin fijar una fecha.</small>
  </section>;
}

function Evidencia({id,c,t,guardar,ambos}){
  const a=ambos[Number(t.alternativa)],nombre="TFG-"+id+(t.alternativa?"-alternativa":"-principal");
  return <section className="panelLab" id="evidencia" tabIndex={-1}>
    <p className="eyebrow">Datos y método</p>
    <h2>Contraste de sensibilidad</h2>
    <strong>{c.fuente}</strong>
    <div className="enlacesCaso">{c.fuentes.map(([titulo,url])=><a key={url} href={url} target="_blank" rel="noreferrer">{titulo} ↗</a>)}</div>
    <p>{c.metodo}</p>
    <Registro t={t} guardar={guardar}/>
    {t.apertura&&<div><h3>Comparar resultados y descargar los programas</h3>
      <div className="tablaLab" tabIndex={0}><table>
        <caption>Comparación de especificaciones</caption>
        <thead><tr><th>Indicador</th>{c.opciones.map(o=><th key={o}>{o}</th>)}</tr></thead>
        <tbody>{c.medidas.map((m,i)=><tr key={m}><th scope="row">{m}</th>{ambos.map((v,j)=><td key={j}>{valor(v.valores[i])}</td>)}</tr>)}</tbody>
      </table></div>
      <fieldset><legend>Muestra y código para replicar</legend>{c.opciones.map((op,i)=><label key={op}>
        <input type="radio" name="variante" checked={Number(t.alternativa)===i} onChange={()=>guardar({...t,alternativa:!!i})}/> {op}
      </label>)}</fieldset>
      <div className="tablaLab" tabIndex={0}><table>
        <caption>{c.opciones[Number(t.alternativa)]}</caption>
        <thead><tr>{a.tabla[0].map(v=><th key={v}>{v}</th>)}</tr></thead>
        <tbody>{a.tabla.slice(1).map(([v,...fila])=><tr key={v}><th scope="row">{v}</th>{fila.map((x,j)=><td key={j}>{typeof x==="string"?x:valor(x)}</td>)}</tr>)}</tbody>
      </table></div>
      <Descargar nombre={nombre+"-resultados"} filas={a.tabla}>Descargar resultados seleccionados ↓</Descargar>
      <p>El CSV de datos contiene la muestra original. El código aplica la selección y calcula los indicadores de arriba en el mismo orden.</p>
      <Replica nombre={nombre} archivos={a.archivos} bloque={null}/>
    </div>}
    <a href={c.enlace[0]}>{c.enlace[1]} →</a>
    {id==="pib"&&<div className="enlacesCaso"><a href="#/laboratorio/investigacion/pib">Consultar el archivo por fechas →</a><a href="#/multimedia/15.08">Ensayar el caso de revisiones →</a></div>}
  </section>;
}

function Tribunal({c,t,editar}){
  const [i,turno]=useState(0),[ocupado,bloquear]=useState(false);
  const [pregunta,respuesta]=c.tribunal[i];
  return <div id="tribunal" tabIndex={-1}>
    <h2>Defensa ante el tribunal</h2>
    <p>Responde a cada vocal con el cronómetro o por escrito. Descarga el audio opcional antes de cambiar de pregunta. Solo se conserva en esta pantalla.</p>
    <div className="tfgTurnos">{clases.map((k,j)=><button className="botonMini" key={k} disabled={ocupado} aria-pressed={i===j} onClick={()=>turno(j)}>{defendido(t,j)?"✓ ":""}{k}</button>)}</div>
    <Oral key={i} visible bloquear={bloquear} ficha={{pregunta}} tribunal={fin=>editar("orales",i,fin)}/>
    <label htmlFor="respuestaTFG">Respuesta escrita o notas del turno de {clases[i].toLowerCase()}</label>
    <textarea id="respuestaTFG" rows={4} maxLength={1500} value={t.replicas[i]} onChange={e=>editar("replicas",i,e.target.value)}/>
    {defendido(t,i)&&!t.apertura&&<button className="botonMini" onClick={()=>saltar("evidencia")}>Abre los resultados antes de contrastar la respuesta ↑</button>}
    {defendido(t,i)&&t.apertura&&<details key={i}><summary>Contrastar con la respuesta de referencia</summary><p>{respuesta}</p></details>}
    <p role="status">{clases.filter((_,j)=>defendido(t,j)).length} de 3 preguntas respondidas{t.orales[i]?" · Exposición completada":""}</p>
  </div>;
}

const criterios=[
  "Delimito población, período, variable y un resultado que refutaría mi hipótesis.",
  "Documento fuente, edición, unidades, exclusiones y un control de calidad.",
  "Otra persona puede ejecutar el análisis y reconstruir al menos un resultado desde los datos.",
  "Comparo los dos escenarios con cifras y explico qué cambia en mi conclusión.",
  "Identifico una amenaza concreta y propongo cómo comprobarla con otra muestra.",
  "Respondo a cada vocal con evidencia, una limitación y una implicación práctica."
];
function Cuaderno({id,c,t,guardar}){
  const editar=(campo,i,x)=>guardar(modificar(t,campo,i,x));
  const ambos=useMemo(()=>[analizar(id),analizar(id,true)],[id]);
  const nota=puntuacion(t);
  const memoria=t.apertura?exportarTFG(c,t,ambos):"";
  const siguiente=hitos.findIndex((_,i)=>!alDia(t,i));
  return <>
    <p className="eyebrow">TFG {c.num} · {c.area}</p>
    <h1 className="titular">{c.titulo}</h1>
    <p className="lede">{c.objetivo}</p>
    <div className="mmFila"><button className="boton" onClick={()=>saltar(siguiente<0?"rubrica":"hito"+siguiente)}>{siguiente<0?"Ver rúbrica":"Continuar con "+hitos[siguiente].toLowerCase()} ↓</button>
      <button className="botonMini" onClick={()=>saltar("evidencia")}>Datos y código</button>
      <button className="botonMini" onClick={()=>saltar("tribunal")}>Ensayar la defensa</button>
    </div>
    <Plan t={t} guardar={guardar}/>
    <h2>Cuaderno de investigación</h2>
    <p>Los borradores se conservan en este navegador. Al entregar guardas una copia local de ese apartado. La memoria privada incluye las dos especificaciones, los borradores y tus respuestas.</p>
    <Historial t={t} guardar={guardar}/>
    {hitos.map((h,i)=>{
      const e=t.entregas[i],listo=alDia(t,i);
      return <React.Fragment key={i}>
        {i===2&&<Fuentes {...{t,guardar,c}}/>}
        {i===1&&<Evidencia {...{id,c,t,guardar,ambos}}/>}
        <section className="mmPapel" id={"hito"+i} tabIndex={-1}>
          <div className="mmFila"><h2><label htmlFor={"tfg"+i}>{i+1}. {h}</label></h2><b>{pesos[i]} puntos</b></div>
          <p>{c.guias[i]}</p>
          <textarea id={"tfg"+i} rows={5} maxLength={5000} value={t.notas[i]} onChange={ev=>editar("notas",i,ev.target.value)}/>
          {i===5&&<Tribunal {...{c,t,editar}}/>}
          {e&&!listo&&<details><summary>Ver la última entrega del {fechaES(e.fecha)}</summary><p className="tribTexto">{e.texto}</p>
            {i===5&&clases.map((k,j)=><p key={k} className="tribTexto">{k} · {e.orales[j]?"Oral. ":""}{e.replicas[j]}</p>)}</details>}
          <div className="mmFila"><small role="status">{listo?"Entregada el "+fechaES(e.fecha):t.notas[i].length+" / 5000 caracteres"}</small>
            <button className="boton" disabled={listo||!t.notas[i].trim()||i===5&&!completo(t)} onClick={()=>guardar(entregar(t,i))}>{listo?"Entregada":e?"Actualizar entrega":"Entregar apartado "+(i+1)}</button>
          </div>
          {i===5&&<small>Para entregar la defensa redacta el guion y responde a las tres preguntas.</small>}
        </section>
      </React.Fragment>;
    })}
    <section className="panelLab" id="rubrica" tabIndex={-1}>
      <h2>Autoevaluación sobre 100 puntos</h2>
      <p>Valora cada criterio tras entregar su apartado. Cada nivel suma una cuarta parte de su peso. Si cambias el texto, vuelve a entregarlo y revisa ese criterio.</p>
      {criterios.map((v,i)=><div className="tfgNivel" key={v}><label htmlFor={"nivel"+i}><b>{hitos[i]} · {pesos[i]} puntos</b><br/>{v}</label>
        <select id={"nivel"+i} disabled={!alDia(t,i)} value={t.rubrica[i]??""} onChange={e=>editar("rubrica",i,e.target.value===""?null:Number(e.target.value))}>
          <option value="">{alDia(t,i)?"Valorar":"Sin entregar"}</option>{escalas.map((s,j)=><option key={s} value={j}>{j} · {s}</option>)}
        </select></div>)}
      <p role="status">{nota===null?realizadas(t)+" de 6 entregas al día · "+t.rubrica.filter(n=>n!==null).length+" criterios valorados":"Nota orientativa · "+fmt(nota)+"/100"}</p>
      <div className="mmFila">{t.apertura?<a className="boton" download={"Memoria-TFG-"+id+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(memoria.toWellFormed?.()??memoria)}>Descargar memoria y rúbrica ↓</a>:<button className="botonMini" onClick={()=>saltar("evidencia")}>Abre los resultados para descargar la memoria ↑</button>}
        <a href="#/ajustes">Exportar progreso →</a></div>
    </section>
    <Revision {...{id,c,t,guardar,ambos}}/>
  </>;
}

export default function TFG({id,trabajos,borradores,guardarTFG}){
  return <main className="envoltorio laboratorio datos mmCierre tribunal tfg">
    <div className="lineaLab"><a href={id?raiz:"#/laboratorio"}>← {id?"Trabajos de fin de grado":"Laboratorio"}</a><a href="#/proyectos">Proyectos →</a></div>
    {id?<Cuaderno id={id} c={temasTFG[id]} t={proyecto(id,trabajos,borradores)} guardar={t=>guardarTFG(id,t)}/>:<Catalogo {...{trabajos,borradores}}/>}
  </main>;
}
