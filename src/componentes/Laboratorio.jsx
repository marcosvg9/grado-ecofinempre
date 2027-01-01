import {pasosDeRuta,porItinerario} from "../itinerarios.js";
import {TEMAS} from "../datos/temario.js";
import Integradores from "./Integradores.jsx";
import DatosReales from "./DatosReales.jsx";
import {TALLERES} from "../coyuntura.js";
import {casos as avanzadosDisponibles} from "../avanzado/modelos.js";
import Avanzado from "./Avanzado.jsx";
import Arlanza from "./Arlanza.jsx";
import React,{useState} from "react";
import {CASOS,porId,correcta,reto,numero,nivelDe,recomendar,fmt,fechaLocal} from "../practica.js";
import {sumarDias} from "../repaso.js";
const TFG=React.lazy(()=>import("./TFG.jsx"));
const Investigacion=React.lazy(()=>import("./Investigacion.jsx"));
const Simulaciones=React.lazy(()=>import("./Simulaciones.jsx"));
import Simuladores from "./Simuladores.jsx";

export function Invitacion({historial,perfil,estudiados}){
  const hoy=fechaLocal(),reco=recomendar(historial,hoy);
  const ruta=porItinerario[perfil?.activo];
  const paso=ruta&&pasosDeRuta(ruta,perfil.resultados[ruta.id],estudiados,historial,hoy)[0];
  const vistos=CASOS.filter(({id})=>historial[id]).length;
  return <section className="invitacion">
    {paso?<div>
      <p className="eyebrow">{ruta.titulo} · {paso.motivo}</p>
      <h2>{TEMAS.find(t=>t.codigo===paso.codigo).t}</h2>
      <a href={"#/"+paso.tipo+"/"+paso.codigo}>{paso.tipo==="ficha"?"Leer ficha":"Practicar caso"} {paso.codigo} →</a>
    </div>:<div><p className="eyebrow">Práctica de hoy · {vistos} de {CASOS.length} casos intentados</p>
      <h2>{reco.objetivo}</h2><a href={"#/laboratorio/"+reco.id}>{reco.titulo} · {reco.id} →</a>
    </div>}
    <div className="atajos"><a className="boton" href="#/laboratorio">Abrir laboratorio →</a>
      <a href={ruta?"#/ruta/"+ruta.id:"#/ruta/nivel"}>{ruta?"Mi itinerario":"Prueba de nivel e itinerarios"}</a>
      <a href="#/proyectos/pib">Proyecto profesional · Prever y revisar el PIB</a>
      <a href="#/laboratorio/datos/cnae">Estimación por ramas y cambio de CNAE</a>
      <a href="#/laboratorio/datos/fuentes">Integrar EPA, afiliación, ETCL y CNTR</a>
      <a href="#/laboratorio/datos/produccion">Cierre de empleo y rentas · CNTR</a>
      <a href="#/laboratorio/datos/ediciones">Ediciones de la CNTR y control de calidad</a>
      <a href="#/laboratorio/datos">Datos reales · INE, Eurostat y Banco de España</a>
      <a href="#/laboratorio/avanzado">Especialización · Simuladores con R y Python</a>
      <a href="#/laboratorio/arlanza">Dirigir Arlanza durante cinco años</a></div>
  </section>;
}
function Seleccion({historial,rutaPersonal,talleres,avanzados}){
  const hoy=fechaLocal();
  const dominados=CASOS.filter(c=>nivelDe(historial[c.id],hoy)==="Dominado").length;
  return <main className="envoltorio laboratorio">
    <p className="eyebrow">Aprendizaje aplicado · {dominados} de {CASOS.length} casos dominados</p>
    <h1 className="titular">Laboratorio</h1>
    <p className="lede">Experimenta con los datos y resuelve un caso nuevo. Para dominarlo, acierta sin ayuda dos veces con al menos tres días de separación.</p>
    <a className="portadaDatos" href="#/laboratorio/investigacion/mesa"><span><b>Mesa de análisis estadístico →</b>Compara 20 ecuaciones en datos reservados y simula la incertidumbre con bootstrap y Monte Carlo.</span><strong>3<small>bases de datos</small></strong></a>
    <a className="portadaDatos" href="#/laboratorio/investigacion"><span><b>Máster e investigación →</b>Estudia la desigualdad, explora un mapa regional, construye un control sintético y contrasta tus conclusiones con datos publicados.</span><strong>28<small>estudios</small></strong></a>
    <a className="portadaDatos portadaAv" href="#/laboratorio/simulaciones"><span><b>Simulaciones profesionales →</b>Seis mandatos de cinco rondas con evaluación y contrafactual, y cuatro casos breves de tres decisiones.</span><strong>10<small>simulaciones</small></strong></a>
    <a className="portadaDatos" href="#/laboratorio/integradores"><span><b>Exámenes integradores →</b>Resuelve un encargo profesional, redacta un informe y defiéndelo ante el tribunal.</span><strong>4<small>pruebas</small></strong></a>
    <a className="portadaDatos portadaAv" href="#/laboratorio/tfg"><span><b>Trabajos de fin de grado →</b>Elige una pregunta, reproduce el análisis y defiende tus resultados.</span><strong>5<small>líneas</small></strong></a>
    <a className="portadaDatos" href="#/proyectos"><span><b>Proyectos profesionales →</b>Prepara informes reproducibles sobre economía, empresa y finanzas.</span><strong>10<small>proyectos</small></strong></a>
    <a className="portadaDatos" href="#/laboratorio/datos">
      <span><b>Datos reales →</b>Resuelve casos con cifras del INE, Eurostat y el Banco de España. Descarga las series y comprueba tus cálculos.</span>
      <strong>{Object.keys(talleres).length} / {TALLERES.length}<small>casos intentados</small></strong>
    </a>
    <a className="portadaDatos portadaAv" href="#/laboratorio/avanzado"><span><b>Especialización aplicada →</b>{avanzadosDisponibles.length} simuladores con datos reales. Descarga cada escenario en R y Python.</span><strong>{Object.keys(avanzados).length} / {avanzadosDisponibles.length}<small>casos intentados</small></strong></a>
    <div className="destinosLab">
      <a href="#/laboratorio/arlanza"><b>Distribuciones Arlanza →</b>Dirige la empresa durante cinco años y comprueba el efecto de tus decisiones en la caja.</a>
      {rutaPersonal?<a href={"#/ruta/"+rutaPersonal.id}><b>Mi itinerario →</b>{rutaPersonal.titulo}. Consulta tu diagnóstico y los pasos que te quedan.</a>:<a href="#/ruta/nivel"><b>Prueba de nivel →</b>Elige un itinerario y descubre por dónde empezar en seis preguntas.</a>}
    </div>
    <InvitacionExamen/>
    {[
      ["Microeconomía y macroeconomía",["1.02","2.07","3.05","3.09"]],
      ["Empresa y mercados financieros",["5.14","7.03","8.02","8.05"]],
      ["Contabilidad nacional y series",["13.04","10.09","15.09","16.04"]],
      ["Criptografía aplicada",["19.01","19.02","19.03"]],
    ].map(([titulo,ids],i)=><section key={i}>
      <h2 className="zonaLab">{titulo}</h2>
      <div className="listaLabs">{ids.map(id=>porId[id]).map(c=>{
        const h=historial[c.id],nivel=nivelDe(h,hoy);
        return <a className="casoLink" key={c.id} href={"#/laboratorio/"+c.id}>
          <div className="lineaLab"><span className="eyebrow">{c.id} · {c.area}</span><small data-nivel={nivel}>{nivel}</small></div>
          <h3>{c.titulo}</h3><span>{c.objetivo}</span>
          <div className="lineaLab"><small>{h?`${h.aciertos} de ${h.intentos} sin ayuda`:"Abrir caso"}</small><b aria-hidden="true">→</b></div>
        </a>;
      })}</div>
    </section>)}
    <p className="nota">El progreso de prácticas se guarda con el del plan en este navegador. Puedes exportarlo desde <a href="#/ajustes">Preferencias</a>. Las lecturas y los casos se registran por separado.</p>
  </main>;
}
function InvitacionExamen(){
  return <div className="examenLab"><div><b>Prueba mixta</b><span>{CASOS.length} casos sin pistas · Corrección al terminar</span></div><a className="boton" href="#/laboratorio/examen">Empezar prueba →</a></div>;
}
function Entrada({p,valor,cambiar,bloqueado}){
  return p.opciones?<fieldset className="respuestasLab" disabled={bloqueado}><legend>Elige tu respuesta</legend>
    {p.opciones.map(o=><label key={o}><input type="radio" name="eleccion" checked={o===valor} onChange={()=>cambiar(o)}/>{o}</label>)}
  </fieldset>:<label className="cifraLab">Tu resultado en {p.unidad}
    <input type="text" inputMode="text" value={valor} placeholder="0,00" disabled={bloqueado} onChange={e=>cambiar(e.target.value)} autoComplete="off"/>
    <small>Usa dos decimales y escribe sin separador de miles.</small></label>;
}
function Correccion({p,valor,ayuda}){
  const bien=correcta(p,valor);
  return <div className="lectura" data-error={!bien} role="status"><b>{bien?ayuda?"Correcto con ayuda":"Correcto":"Revisa tu respuesta"}</b>
    <p>Tu respuesta · {valor} {p.unidad}</p>
    {!bien&&<p>Solución · {p.opciones?p.respuesta:fmt(p.respuesta)+" "+p.unidad}</p>}
    <span>{p.solucion}</span></div>;
}
function Ejercicio({id,anotar}){
  const [p,P]=useState(()=>reto(id)),[s,S]=useState(""),[ayuda,A]=useState(false),[hecho,H]=useState(false);
  const invalida=p.opciones?!s:numero(s)===null;
  function enviar(e){
    e.preventDefault();
    if(invalida||hecho)return;
    H(true);anotar(id,correcta(p,s)?ayuda?"ayuda":"acierto":"error");
  }
  function nuevo(){
    let proximo=reto(id);
    for(let i=0;i<20&&proximo.q===p.q;i++)proximo=reto(id);
    P(proximo);S("");A(false);H(false);
  }
  return <section className="panelLab ejercicioLab"><p className="eyebrow">Práctica independiente · Datos simulados</p>
    <h2>Resuélvelo tú</h2><p>{p.q}</p>
    <form onSubmit={enviar}><Entrada p={p} valor={s} cambiar={S} bloqueado={hecho}/>
      {ayuda&&<p className="pistaLab">Pista · {p.pista}</p>}
      {!hecho&&<div className="opcionesLab">
        <button className="boton" disabled={invalida}>Corregir respuesta</button>
        {!ayuda&&<button className="botonMini" type="button" onClick={()=>A(true)}>Dame una pista</button>}
      </div>}
      {invalida&&s&&!p.opciones&&<small role="alert">Escribe una cifra válida, por ejemplo −125,40.</small>}
    </form>
    {hecho&&<><Correccion p={p} valor={s} ayuda={ayuda}/><button className="boton" onClick={nuevo}>Otro ejercicio</button></>}
  </section>;
}

function Examen({anotar}){
  const [lista]=useState(()=>CASOS.map(c=>({...c,p:reto(c.id)})));
  const [i,I]=useState(0),[respuestas,R]=useState({});
  const c=lista[i],s=respuestas[i]||"";
  if(!c){
    const nota=lista.filter((x,j)=>correcta(x.p,respuestas[j])).length;
    return <><h1 className="titular">{nota} de {lista.length} aciertos</h1>
      <p className="lede">Cada respuesta cuenta como un intento en el caso correspondiente.</p>
      {lista.map(({id,titulo,p},j)=><section key={id} className="panelLab">
        <h2>{titulo}</h2><p>{p.q}</p><Correccion p={p} valor={respuestas[j]}/>
        <a href={"#/laboratorio/"+id}>Practicar este caso →</a>
      </section>)}<a className="boton" href="#/laboratorio">Volver al laboratorio</a></>;
  }
  const enviar=e=>{
    e.preventDefault();
    if(!s||(!c.p.opciones&&numero(s)===null))return;
    if(i===lista.length-1)lista.forEach((item,j)=>anotar(item.id,correcta(item.p,respuestas[j])?"acierto":"error"));
    I(i+1);window.scrollTo(0,0);
  };
  return <section className="panelLab">
    <p className="eyebrow">Prueba mixta · {i+1} de {lista.length}</p>
    <progress max={lista.length} value={i} aria-label="Preguntas respondidas"/>
    <h2>{c.titulo}</h2><p>{c.p.q}</p>
    <form onSubmit={enviar}><Entrada p={c.p} valor={s} cambiar={valor=>R({...respuestas,[i]:valor})}/>
      <div className="opcionesLab"><button className="boton" disabled={!s||(!c.p.opciones&&numero(s)===null)}>{i===lista.length-1?"Entregar y corregir":"Siguiente →"}</button>
      {i>0&&<button type="button" className="botonMini" onClick={()=>I(i-1)}>Anterior</button>}</div>
    </form><small>La prueba se registra al entregarla. Si sales antes, se descartan las respuestas de esta sesión.</small>
  </section>;
}

export default function Laboratorio({trabajos,guardarTFG,integradores,guardarIntegrador,borradores,redactar,id,historial,anotar,empresa,guardarEmpresa,rutaPersonal,talleres={},anotarTaller,avanzados={},anotarAvanzado}){
  if(id==="tfg"||id?.startsWith("tfg/")||id==="datos/investigacion"){
    const tema=id==="datos/investigacion"?"pib":id.split("/")[1];
    return <React.Suspense fallback={<p role="status">Abriendo TFG…</p>}>
      <TFG key={tema} id={tema} trabajos={trabajos} guardarTFG={guardarTFG} borradores={borradores}/>
    </React.Suspense>;
  }
  if(id==="integradores"||id?.startsWith("integradores/")||id==="datos/integrador")
    return <Integradores id={id==="datos/integrador"?"pib":id.split("/")[1]} integradores={integradores} guardarIntegrador={guardarIntegrador} borradores={borradores}/>;
  if(id==="investigacion"||id?.startsWith("investigacion/"))return <React.Suspense fallback={<p role="status">Abriendo estudios…</p>}><Investigacion id={id.split("/")[1]} borradores={borradores} redactar={redactar}/></React.Suspense>;
  if(id==="simulaciones"||id?.startsWith("simulaciones/"))return <React.Suspense fallback={<p role="status">Abriendo simulaciones…</p>}><Simulaciones key={id} id={id.split("/")[1]} borradores={borradores} redactar={redactar}/></React.Suspense>;
  if(id==="avanzado"||id?.startsWith("avanzado/"))return <Avanzado id={id.split("/")[1]} historial={avanzados} guardar={anotarAvanzado}/>;
  if(id==="datos"||id?.startsWith("datos/"))return <DatosReales borradores={borradores} redactar={redactar} id={id.split("/")[1]} historial={talleres} guardar={anotarTaller}/>;
  if(id==="arlanza")return <Arlanza escenario={empresa} guardar={guardarEmpresa}/>;
  const examen=id==="examen",c=porId[id];
  if(!examen&&!c)return <Seleccion avanzados={avanzados} talleres={talleres} historial={historial} rutaPersonal={rutaPersonal}/>;
  const h=historial[id],nivel=nivelDe(h,fechaLocal());
  const siguiente=CASOS[CASOS.indexOf(c)+1];
  return <main className="envoltorio laboratorio estrecho">
    <div className="lineaLab migasLab"><a href="#/laboratorio">← Laboratorio</a>{c&&<a href={"#/ficha/"+id}>Leer ficha {id} ↗</a>}</div>
    {examen?<Examen anotar={anotar}/>:<>
      <p className="eyebrow">{c.area} · {c.id} · {nivel}</p>
      <h1 className="titular">{c.titulo}</h1>
      {id==="10.09"&&<div className="enlacesCaso"><a href="#/ficha/10.15">10.15 · Personas, puestos, ETC y horas →</a><a href="#/laboratorio/datos/clu">Calcular el CLU con la CNTR →</a></div>}
      <Simuladores id={id}/>
      <Ejercicio id={id} anotar={anotar}/>
      {rutaPersonal?.tramos.some(([,codigo])=>codigo===id)&&<a href={"#/ruta/"+rutaPersonal.id}>Volver a mi itinerario →</a>}
      {h&&<p className="nota">{h.aciertos} aciertos autónomos en {h.intentos} intentos. {nivel==="Aplicado"&&"Vuelve a probar el "+sumarDias(h.inicio,3).split("-").reverse().join("/")+" o más adelante para confirmar el dominio."}</p>}
      <div className="lineaLab"><a href="#/laboratorio">Todos los casos</a>{siguiente&&<a href={"#/laboratorio/"+siguiente.id}>{siguiente.titulo} →</a>}</div>
    </>}
  </main>;
}
