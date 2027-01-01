import React,{useState} from "react";
import {codigos} from "../multimedia.js";
import {TEMAS,BLOQUES_POR_AREA,BLOQUES} from "../datos/temario.js";
import {porItinerario,pasosDeRuta} from "../itinerarios.js";
import {construirSesion,hoyISO} from "../repaso.js";
import {Icono} from "./Navegacion.jsx";
import {listarTrabajos} from "../trabajos.js";
import {propuestas,tiempos} from "../sesion.js";
import {mapa} from "../competencias.js";
import {baseCampus,propuestasObjetivo} from "../miCampus.js";
import {PanelObjetivo} from "./RadarCampus.jsx";
import Campus from "./Campus.jsx";

export default function Inicio({estado,banco,cambiar}){
  const {estudiados,practicas={},perfil,repaso,borradores={},aula={}}=estado;
  const ruta=porItinerario[perfil?.activo];
  const paso=ruta&&pasosDeRuta(ruta,perfil.resultados[ruta.id],estudiados,practicas)[0];
  const pendiente=TEMAS.find(t=>!estudiados[t.codigo]);
  const borrador=Object.keys(borradores).reverse().map(k=>k.split("#")[0]).find(k=>!estudiados[k]&&TEMAS.some(t=>t.codigo===k));
  const campus=estado.campus||baseCampus;
  const {minutos,objetivo}=campus,[indice,rotar]=useState(0);
  const datos=mapa(estado),grupo=datos.grupos.find(c=>c.id===objetivo);
  const trabajos=listarTrabajos(estado);
  const cola=banco?construirSesion({preguntas:banco,repaso,estudiados,hoy:hoyISO()}).cola.length:0;
  const opciones=propuestasObjetivo(propuestas({estado,minutos,trabajos,paso,cola}),grupo,minutos);
  const seleccion=opciones[indice%opciones.length];
  const ultimo=trabajos.find(t=>!t.espera&&t.fase!=="Terminados"&&t.url!==seleccion.url);
  const codigo=borrador||pendiente?.codigo;
  const fecha=new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"});
  return <main className="portadaCampus">
    <section className="cabeceraCampus">
      <Campus/>
      <div className="tituloCampus">
        <p className="selloCampus"><i/>Grado autodidacta</p>
        <h1>Economía, Finanzas,<br/>Contabilidad y Empresa</h1>
        <p className="cifrasCampus">{BLOQUES.length} bloques <i/> {TEMAS.length} fichas <i/> {3*TEMAS.length} ejercicios</p>
        <div className="filaCampus">
          <a className="cta suave" href="#/plan">Plan de estudios</a>
          <a className="cta suave" href="#/trabajos"><Icono id="trabajos" tam={16}/>Mis trabajos{trabajos.length?" · "+trabajos.length:""}</a>
        </div>
      </div>
    </section>
    <div className="titFila hoyCampus"><h2>Tu sesión de hoy</h2><span><Icono id="calendario" tam={16}/>{fecha}</span></div>
    <div className="zonaObjetivo">
    <section className="miSesion" aria-label="Actividad recomendada">
      <div className="filaTrabajo">
        <label className="eligeObjetivo"><span className="selloCampus">Objetivo de estudio</span>
         <select value={objetivo} onChange={e=>{cambiar({objetivo:e.target.value});rotar(0);}}>
          <option value="">Seguir mi plan general</option>
          {datos.grupos.map(g=><option key={g.id} value={g.id}>{g.nombre}</option>)}
         </select>
        </label>
        <div className="opcionesTiempo" role="group" aria-label="Tiempo disponible">
          {tiempos.map(t=><button key={t} aria-pressed={t===minutos} onClick={()=>{cambiar({minutos:t});rotar(0);}}>{t} min</button>)}
        </div>
      </div>
      <div className="filaTrabajo propuesta" aria-live="polite">
        <div><h3>{seleccion.titulo}</h3><p>{seleccion.motivo}</p></div>
        <div><a className="cta" href={seleccion.url}>{seleccion.accion}<Icono id="ir" tam={16}/></a>
          <button className="otraSesion" onClick={()=>rotar((indice+1)%opciones.length)}>Otra propuesta</button></div>
      </div>
    </section>
    <PanelObjetivo grupo={grupo||datos} campus={campus}/>
    </div>
    {ultimo&&<a className="accesoMedios" href={ultimo.url}>Retomar · {ultimo.titulo} · {ultimo.paso} →</a>}
    <div className="enlacesCampus accesosHoy">
      {codigo&&<a href={"#/ficha/"+codigo}>{borrador?"Retomar ficha":"Siguiente ficha"} · {codigo}</a>}
      <a href="#/tutor">Tutor · Plan semanal</a>
      <a href="#/diagnostico">Diagnóstico</a>
      <a href="#/repaso">Repaso{cola?" · "+cola:""}</a>
      <a href="#/desarrollo">{aula.escrito?aula.escrito.fin?"Revisar entrega":"Continuar examen":"Examen de desarrollo"}</a>
      <a href="#/especializaciones">Especializaciones avanzadas</a>
      <a href="#/recorridos">Recorridos profesionales</a>
      <a href="#/buscar">Buscar recursos</a>
    </div>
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
      <a href="#/multimedia/prediccion">Predicción · Dos episodios para comparar modelos</a>
      <a href="#/proyectos/pib">Previsión del PIB trimestral</a><a href="#/laboratorio/datos">Datos del INE, Eurostat y Banco de España</a>
      <a href="#/laboratorio/avanzado">Simuladores con R y Python</a><a href="#/laboratorio/arlanza">Dirige una empresa durante cinco años</a>
      <a href="#/laboratorio/tfg">Trabajos de fin de grado · Calendario y defensa</a>
      <a href="#/laboratorio/investigacion">Máster e investigación · Modelos y datos</a>
      <a href="#/laboratorio/simulaciones">Simulaciones profesionales · Decisiones y resultados</a>
      <a href="#/laboratorio/investigacion/mesa">Mesa de análisis · Robustez e incertidumbre</a><a href="#/ruta/nivel">Itinerarios y prueba de nivel</a><a href="#/ajustes">Borradores y copias de seguridad</a>
    </div>
  </main>;
}
