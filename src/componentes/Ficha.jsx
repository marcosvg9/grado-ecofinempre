import {puntosDePartida} from "../datos/puntoPartida.js";
import {temasPorCodigo} from "../conexiones.js";
import {episodios} from "../multimedia.js";
import {Icono} from "./Navegacion.jsx";
import {Conexiones} from "./Refuerzo.jsx";
import {TALLERES} from "../coyuntura.js";
import {ETAPAS} from "../arlanza.js";
import React from "react";
import BloqueContenido, { enLinea } from "./secciones.jsx";
import { porId } from "../practica.js";
import { NIVELES,TEMAS } from "../datos/temario.js";
const TEMAS_AVANZADOS=new Set(TEMAS.filter(t=>t.area==="avance").map(t=>t.codigo));

function PuntoPartida({codigo}){
  const paso=puntosDePartida[codigo];
  if(!paso)return null;
  return <details className="puntoPartida">
    <summary>Antes de empezar · Comprueba tu base</summary>
    <p>{paso.pregunta}</p>
    <details>
      <summary>Ver solución razonada</summary>
      <p>{paso.solucion}</p>
    </details>
    <p><strong>Para profundizar después.</strong> {paso.uso}</p>
    <ul>{paso.ampliaciones.map(c=><li key={c}><a href={"#/ficha/"+c}>
      {c} · {temasPorCodigo.get(c).t}
    </a></li>)}</ul>
  </details>;
}

export default function Ficha({ ficha, casosGuardados, anotarCaso, practicar, registrarTest, refuerzo, estudiados, borradores, redactar, sinGuardar, rutaPersonal, estudiado, alternar, volver, siguiente, irA }) {
  const [foco,cambiarFoco]=React.useState(false);
  React.useEffect(()=>{
    if(!foco)return;
    const salir=e=>{if(e.key==="Escape"&&!e.defaultPrevented)cambiarFoco(false);};
    window.addEventListener("keydown",salir);
    return ()=>window.removeEventListener("keydown",salir);
  },[foco]);
  const talleres=TALLERES.filter(t=>t.fichas.includes(ficha.codigo));
  const arlanza=ETAPAS.some(e=>e.fichas.includes(ficha.codigo));
  const volverRuta=rutaPersonal?.tramos.some(tramo=>tramo.includes(ficha.codigo));
  const nivel = NIVELES[ficha.nivel];
  const caso = porId[{"13.07":"13.04","15.01":"15.09"}[ficha.codigo] || ficha.codigo];

  const posicion=(...tipos)=>ficha.secciones.findIndex(s=>s.contenido.some(b=>tipos.includes(b.tipo)));
  const saltar=i=>{
    const seccion=document.getElementById("seccion-"+i);
    seccion?.focus({preventScroll:true});
    seccion?.scrollIntoView();
  };
  const practicas=posicion("seminario");
  React.useEffect(()=>{
    if(practicar&&practicas>=0)saltar(practicas);
  },[practicar,practicas]);
  const simulacion=posicion("escenarioCuentas","sensibilidad","replica");
  const evaluar=posicion("preguntas","test");
  return (
    <div className="envoltorio estrecho lecturaCampus" data-foco={foco}>
      <div className="metaFicha">
        <span>Ficha {ficha.codigo}</span>
        <span>·</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <i className="punto" style={{ background: nivel.color }} />
          Nivel {ficha.nivel} · {nivel.nombre}
        </span>
        <span>·</span>
        <a href={"#/bloque/"+parseInt(ficha.codigo,10)}>{ficha.bloque}</a>
        {ficha.tiempo && (
          <>
            <span>·</span>
            <span>≈ {ficha.tiempo}</span>
          </>
        )}
      </div>

      <h1 className="titular">{ficha.titulo}</h1>
      <p className="nucleo">{enLinea(ficha.nucleo)}</p>
      {episodios[ficha.codigo]&&<a className="accesoMedios" href={"#/multimedia/"+ficha.codigo}>
        <Icono id="audio"/><span>Escuchar, visualizar y exponer · {episodios[ficha.codigo].titulo}</span><Icono id="ir"/>
      </a>}
      <nav className="pasosFicha" aria-label="Guía de lectura">
        <select aria-label="Índice de la ficha" value="" onChange={e=>saltar(+e.target.value)}>
          <option value="" disabled>Índice de la ficha</option>
          {ficha.secciones.map((s,i)=><option key={i} value={i}>{i+1} · {s.atajo&&s.atajo!==s.titulo?s.atajo+" · ":""}{s.titulo}</option>)}
        </select>
        <button className="focoFicha" aria-pressed={foco} onClick={()=>cambiarFoco(!foco)}
          title={foco?"Salir del modo estudio (Esc)":"Ocultar la navegación del campus"}>{foco?"Salir":"Modo estudio"}</button>
        {!foco&&<button onClick={()=>saltar(0)}>Teoría</button>}
        {practicas>=0&&<button onClick={()=>saltar(practicas)}>Practicar</button>}
        {simulacion>=0?<button onClick={()=>saltar(simulacion)}>Simular</button>:
          TEMAS_AVANZADOS.has(ficha.codigo)&&<a href={"#/laboratorio/avanzado/"+parseInt(ficha.codigo,10)}>Simular</a>}
        {evaluar>=0&&<button onClick={()=>saltar(evaluar)}>Evaluar</button>}
      </nav>
      {(ficha.requiere || ficha.abre) && (
        <p className="requisitos">
          {ficha.requiere && <>Requiere: {enLinea(ficha.requiere)}. </>}
          {ficha.abre && <>Abre paso a: {enLinea(ficha.abre)}.</>}
        </p>
      )}

      <PuntoPartida codigo={ficha.codigo} key={ficha.codigo}/>
      {["3.11","3.15","12.09","13.10","18.01","18.04","18.09"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/fiscal"><span>Proyecto profesional 08</span><b>Política fiscal →</b></a>}
      {["3.16","7.02","8.10","28.02","28.03","28.05"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/vivienda"><span>Proyecto profesional 09</span><b>Crisis inmobiliaria →</b></a>}
      {["10.02","10.15","21.05","31.01","31.02","31.05","31.06","31.10"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/registros"><span>Proyecto profesional 10</span><b>Registros y encuestas →</b></a>}
      {["2.10","5.15","7.03","7.12","29.01","29.03","29.04","29.07"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/energia"><span>Proyecto profesional 05</span><b>Transición energética →</b></a>}
      {["5.10","6.08","6.11","7.04","7.05","7.08","7.09","8.04","9.03"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/valoracion"><span>Proyecto profesional 06</span><b>Valoración de Inditex →</b></a>}
      {["4.06","8.05","8.10","16.05","16.08","26.01","26.03","26.04"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/cartera"><span>Proyecto profesional 07</span><b>Gestión de carteras →</b></a>}
      {ficha.codigo==="20.04"&&<a className="abrirPractica" href="#/laboratorio/investigacion/anticipacion"><span>Máster e investigación</span><b>Simular anticipación y pérdidas de seguimiento →</b></a>}
      {["31.01","31.02","31.09","10.10"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/incertidumbre"><span>Máster e investigación</span><b>Separar error muestral y revisión de horas →</b></a>}
      {ficha.codigo==="7.08"&&<a className="abrirPractica" href="#/laboratorio/tfg/circulante"><span>Trabajo de fin de grado</span><b>Ventas y circulante de Nike →</b></a>}
      {["15.02","15.03","15.04","15.07","15.08"].includes(ficha.codigo) && <a className="abrirPractica" href="#/laboratorio/investigacion/ajuste"><span>Máster e investigación</span><b>Reestimar horas con TRAMO-SEATS →</b></a>}
      {["15.09","15.10","10.09","16.04"].includes(ficha.codigo) && <a className="abrirPractica" href="#/laboratorio/investigacion/conciliacion"><span>Máster e investigación</span><b>Conciliar la remuneración de las ramas →</b></a>}
      {["4.13","4.14","9.09","9.12","9.14","9.15","9.16","9.17"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/fabrica"><span>Laboratorio de empresa</span><b>Dirigir una fábrica de muebles →</b></a>}
      {["15.09","15.10","16.04"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/benchmarking"><span>Taller avanzado</span><b>Reconciliar diez ramas con restricciones simultáneas →</b></a>}
      {["15.12","23.09","23.11","23.12"].includes(ficha.codigo) && <a className="abrirPractica" href="#/laboratorio/investigacion/nowcasting"><span>Máster e investigación</span><b>Anticipar el PIB con indicadores mensuales →</b></a>}
      {["4.05","10.10","15.08","15.12","23.11"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/prevision"><span>Proyecto profesional 02</span><b>¿Compensa esperar al IPI? →</b></a>}
      {["10.02","10.15","20.04","21.05"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/reforma"><span>Proyecto profesional 03</span><b>Evaluar la temporalidad →</b></a>}
      {["10.04","13.07","30.05","30.08"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/pensiones"><span>Proyecto profesional 04</span><b>Pensiones y demografía →</b></a>}
      {["3.14","4.01","4.02","4.03","4.04","4.05","4.06","4.07","4.08","4.09","4.10","10.09","15.08","23.11","31.09"].includes(ficha.codigo) && <a className="abrirPractica" href="#/proyectos/pib"><span>Proyecto profesional · CNTR</span><b>Estimar y revisar el PIB →</b></a>}
      {["21.05","21.06","21.11","21.12"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/duracion"><span>Laboratorio de empleo</span><b>Duración del desempleo →</b></a>}
      {["17.03","17.11","17.12"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/reformairpf"><span>Laboratorio fiscal</span><b>Reforma del IRPF en Madrid →</b></a>}
      {["2.02","2.07","2.08","7.10"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/fusiones"><span>Organización industrial</span><b>Demanda, poder de mercado y fusiones →</b></a>}
      {["4.05","4.06","4.09","4.16","23.12"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/mesa"><span>Mesa de análisis estadístico</span><b>Estimar y comparar mis modelos →</b></a>}
      {["4.06","10.13","11.10"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/espacial"><span>Econometría espacial</span><b>Explorar las comunidades vecinas →</b></a>}
      {["20.07","10.13"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/sintetico"><span>Evaluación causal</span><b>Construir el País Vasco sintético →</b></a>}
      {["10.11","12.06","2.14"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/desigualdad"><span>Desigualdad del gasto</span><b>Simular una redistribución →</b></a>}
      {["3.08","23.01","23.03","23.04","23.05","23.10"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/estructural"><span>Macroeconometría estructural</span><b>Jordà, signos y descomposición histórica →</b></a>}
      {["3.08","3.13","3.16","23.01","23.03","23.04","23.10"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/monetario"><span>BVAR estructural</span><b>Impulsos monetarios y descomposición de la varianza →</b></a>}
      {["4.15","23.01","23.10","23.12"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/bvar"><span>Econometría bayesiana</span><b>Predicción con un VAR bayesiano →</b></a>}
      {["8.02","8.03","23.12"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/curva"><span>Economía financiera</span><b>Curva de tipos y alertas de recesión →</b></a>}
      {["4.12","22.01","22.13","23.06","23.12","23.13"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/recesiones"><span>Laboratorio mensual</span><b>Detección de recesiones →</b></a>}
      {["8.10","26.10","26.11","26.12","26.13","26.14"].includes(ficha.codigo)&&<a className="abrirPractica" href="#/laboratorio/investigacion/banca"><span>Laboratorio bancario</span><b>Comité de riesgos bancarios →</b></a>}
      {TEMAS_AVANZADOS.has(ficha.codigo)&&!["22.13","23.13","24.09","24.10","21.11","21.12","21.13","21.14","26.11","26.12","26.13","26.14"].includes(ficha.codigo)&&<a className="abrirPractica" href={"#/laboratorio/avanzado/"+parseInt(ficha.codigo,10)}><span>Datos reales · R y Python</span><b>Simulador del bloque →</b></a>}
      {caso && <a className="abrirPractica" href={"#/laboratorio/"+caso.id}>
        <span>{caso.objetivo}</span><b>Practicar en el laboratorio →</b>
      </a>}
      {(arlanza||volverRuta||talleres.length>0)&&<div className="enlacesCaso enlacesFicha">
        {talleres.map(t=><a key={t.id} href={"#/laboratorio/datos/"+t.id}>{t.fuente} · {t.titulo} →</a>)}
        {arlanza&&<a href="#/laboratorio/arlanza">Caso Arlanza →</a>}
        {volverRuta&&<a href={"#/ruta/"+rutaPersonal.id}>Mi itinerario →</a>}
      </div>}
      <Conexiones codigo={ficha.codigo} estudiados={estudiados} refuerzo={refuerzo}/>
      {ficha.secciones.map((sec, i) => (
        <section className="seccion" key={ficha.codigo+"-"+i} id={"seccion-"+i} tabIndex={-1}>
          <div className="seccionCab">
            <span className="seccionNum">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="seccionTit">{sec.titulo}</h2>
          </div>
          {sec.contenido.map((bl, j) => (
            <BloqueContenido casosGuardados={casosGuardados} anotarCaso={anotarCaso} registrarTest={registrarTest} bloque={bl} codigo={ficha.codigo} key={j} borradores={borradores} redactar={redactar} sinGuardar={sinGuardar} />
          ))}
        </section>
      ))}

      <div className="pieFicha">
        <button className="boton" data-secundario={estudiado ? "true" : undefined} onClick={() => alternar(ficha.codigo)}>
          {estudiado ? "Marcar como pendiente" : "Marcar como estudiada"}
        </button>
        <button className="botonMini" style={{ marginLeft: 0 }} onClick={volver}>
          Volver al plan
        </button>
        {volverRuta&&<a className="navEnlace" href={"#/ruta/"+rutaPersonal.id}>Mi itinerario →</a>}
        {siguiente && (
          <button className="botonMini" onClick={() => irA(siguiente.codigo)}>
            Siguiente: {siguiente.codigo} {siguiente.t} →
          </button>
        )}
      </div>
    </div>
  );
}
