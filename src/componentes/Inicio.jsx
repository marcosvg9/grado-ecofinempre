import {proximos,fechaES} from "../tfg.js";
import {codigos} from "../multimedia.js";
import {pendientes} from "../refuerzo.js";
import React from "react";
import {TEMAS,BLOQUES_POR_AREA,BLOQUES} from "../datos/temario.js";
import {porItinerario,pasosDeRuta} from "../itinerarios.js";
import {construirSesion,hoyISO} from "../repaso.js";
import {recomendar,fechaLocal} from "../practica.js";
import {Icono} from "./Navegacion.jsx";
import Campus from "./Campus.jsx";

function Actividad({icono,tono,titulo,detalle,url,accion}){
  return <a className="actividad" data-tono={tono} href={url}>
    <span className="pictograma"><Icono id={icono} tam={22}/></span>
    <h3>{titulo}</h3><p>{detalle}</p>
    <span className="accionHoy">{accion}<Icono id="ir" tam={16}/></span>
  </a>;
}

export default function Inicio({estado,banco}){
  const {estudiados,practicas={},perfil,repaso,borradores={},aula={}}=estado;
  const ruta=porItinerario[perfil?.activo];
  const paso=ruta&&pasosDeRuta(ruta,perfil.resultados[ruta.id],estudiados,practicas)[0];
  const pendiente=TEMAS.find(t=>!estudiados[t.codigo]);
  const borrador=Object.keys(borradores).reverse().map(k=>k.split("#")[0]).find(k=>!estudiados[k]&&TEMAS.some(t=>t.codigo===k));
  const continuar=paso|| (borrador&&{tipo:"ficha",codigo:borrador}) || (pendiente&&{tipo:"ficha",codigo:pendiente.codigo});
  const empezado=!!paso||!!borrador||Object.keys(estudiados).length>0;
  const entrega=proximos(estado.tfg,borradores)[0];
  const caso=recomendar(practicas,fechaLocal());
  const cola=banco?construirSesion({preguntas:banco,repaso,estudiados,hoy:hoyISO()}).cola.length:0;
  const prueba=aula.prueba,examen=aula.escrito;
  const ronda=estado.refuerzo?.ronda;
  const enCurso=ronda&&ronda.pos<ronda.items.length;
  const revisar=pendientes(estado.refuerzo).find(e=>e.fase==="comprobar"||e.fase==="corregir");
  const fecha=new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"});
  return <main className="portadaCampus">
    <section className="cabeceraCampus">
      <Campus/>
      <div className="tituloCampus">
        <p className="selloCampus"><i/>Grado autodidacta</p>
        <h1>Economía, Finanzas,<br/>Contabilidad y Empresa</h1>
        <p className="cifrasCampus">{BLOQUES.length} bloques <i/> {TEMAS.length} fichas <i/> {3*TEMAS.length} ejercicios</p>
        <div className="filaCampus">
          <a className="cta" href={continuar?"#/"+continuar.tipo+"/"+continuar.codigo:"#/progreso"}>{continuar?empezado?"Continuar estudiando":"Empezar a estudiar":"Ver mis resultados"}<Icono id="ir" tam={18}/></a>
          <a className="cta suave" href="#/plan">Ver plan de estudios</a>
        </div>
      </div>
    </section>
    <div className="titFila"><h2>Tu sesión de hoy</h2><span><Icono id="calendario" tam={16}/>{fecha}</span></div>
    <div className="tresCampus">
      {enCurso?<Actividad tono="verde" icono="refuerzo" titulo={ronda.codigo?"Reto entre asignaturas":"Práctica de refuerzo"} detalle={"Pregunta "+(ronda.pos+1)+" de "+ronda.items.length+". Continúa donde lo dejaste."} url="#/refuerzo/sesion" accion="Continuar práctica"/>:
        revisar&&(!prueba||prueba.fin)?<Actividad tono="verde" icono="refuerzo" titulo={revisar.fase==="comprobar"?"Comprueba si lo recuerdas":"Refuerza este tema"} detalle={revisar.codigo+" · "+TEMAS.find(t=>t.codigo===revisar.codigo)?.t} url="#/refuerzo" accion="Abrir mis errores"/>:
        <Actividad tono="verde" icono="diagnostico" titulo="Diagnóstico adaptativo" detalle={prueba?prueba.fin?"Consulta los temas que conviene reforzar o inicia otra prueba.":"Retoma la prueba desde tu última respuesta.":"Descubre qué dominas y por dónde empezar con 8 preguntas."} url="#/diagnostico" accion={prueba?prueba.fin?"Ver diagnóstico":"Continuar prueba":"Evaluar mi nivel"}/>}
      {cola?<Actividad tono="azul" icono="repaso" titulo="Repaso de hoy" detalle={cola+" "+(cola===1?"pregunta preparada":"preguntas preparadas")+" a partir de tus sesiones anteriores."} url="#/repaso" accion="Empezar repaso"/>:
        <Actividad tono="azul" icono="lab" titulo="Práctica recomendada" detalle={caso.objetivo} url={"#/laboratorio/"+caso.id} accion="Ir al laboratorio"/>}
      <Actividad tono="ocre" icono="examen" titulo="Examen de desarrollo" detalle={examen?.fin?"Contrasta tu respuesta con la solución y revisa la rúbrica de la ficha "+examen.codigo+".":examen?"Tienes respuestas guardadas. Continúa por donde lo dejaste.":"Resuelve un caso, interpreta los datos y defiende tu conclusión."} url="#/desarrollo" accion={examen?examen.fin?"Revisar entrega":"Continuar examen":"Elegir materia"}/>
    </div>
    {entrega&&<a className="accesoMedios" href={"#/laboratorio/tfg/"+entrega.id}>Retomar TFG · {({pib:"PIB",rentas:"Rentas",formacion:"Formación",cartera:"Cartera"})[entrega.id]} · {entrega.nombre}{entrega.fecha?" · "+fechaES(entrega.fecha):""} →</a>}
    <div className="titFila"><h2>Áreas de estudio</h2><a href="#/plan">Ver los {BLOQUES.length} bloques <Icono id="ir" tam={16}/></a></div>
    <div className="tresCampus areasCampus">
      {BLOQUES_POR_AREA.map(a=>{
        const temas=TEMAS.filter(t=>t.area===a.id),n=temas.filter(t=>estudiados[t.codigo]).length;
        return <a key={a.id} href={"#/plan/"+a.id} data-tono={a.id}><span className="pictograma"><Icono id={a.id} tam={23}/></span>
          <span><b>{a.nombre}</b><small>{a.bloques.length} bloques · {n?n+" de ":""}{temas.length} fichas{n?" estudiadas":""}</small></span><Icono id="mas" tam={15}/></a>;
      })}
    </div>
    <div className="titFila"><h2>Aprendizaje aplicado</h2></div>
    <div className="enlacesCampus">
      <a href="#/multimedia"><Icono id="audio"/> Economía en voz alta · {codigos.length} episodios</a>
      <a href="#/proyectos/pib">Previsión del PIB trimestral</a><a href="#/laboratorio/datos">Datos del INE, Eurostat y Banco de España</a>
      <a href="#/laboratorio/avanzado">Simuladores con R y Python</a><a href="#/laboratorio/arlanza">Dirige una empresa durante cinco años</a>
      <a href="#/laboratorio/tfg">Trabajos de fin de grado · Calendario y defensa</a>
      <a href="#/laboratorio/investigacion">Máster e investigación · Réplicas, previsión y ajuste de la CNTR</a>
      <a href="#/laboratorio/simulaciones">Simulaciones profesionales · Tres rondas de decisiones</a>
      <a href="#/ruta/nivel">Itinerarios y prueba de nivel</a><a href="#/ajustes">Borradores y copias de seguridad</a>
    </div>
  </main>;
}
