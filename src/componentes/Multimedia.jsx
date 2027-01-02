import {colecciones,serieDe} from "../radioEconomia.js";
import {causal} from "../causaAudio.js";
import {velocidades} from "../podcast.js";
import React,{useEffect,useRef,useState} from "react";
import {episodios,tiempo,capituloActual} from "../multimedia.js";
import guiones from "../datos/guiones.js";
import Magistral from "./Magistral.jsx";
import ActividadEmpresa from "./ActividadEmpresa.jsx";
import {empresa} from "../empresaAudio.js";
import Festival from "./Festival.jsx";
import Visual from "./Visual.jsx";
import Oral from "./Oral.jsx";
import {Icono} from "./Navegacion.jsx";

import Biblioteca,{PreguntaClase} from "./Temporada.jsx";
import {temporada,clases} from "../temporada.js";

function Clase({medios,podcast,configurar,codigo,registro,actualizar,borradores,redactar}){
  const serie=serieDe(codigo),coleccion=colecciones[serie];
  const enlazada=serie==="festival";
  const segunda=empresa.includes(codigo),tercera=causal.includes(codigo),lista=coleccion?coleccion.lista:tercera?causal:segunda?empresa:temporada;
  const ficha=episodios[codigo],{capitulos,duracion,lectura}=guiones[codigo];
  const tramo=clases.find(c=>c.lista.at(-1)===codigo);
  const siguiente=lista.includes(codigo)?lista[lista.indexOf(codigo)+1]:null;
  const audio=useRef(null),inicio=useRef(registro.pos<duracion?registro.pos:0),marca=useRef(inicio.current);
  const [pos,mover]=useState(inicio.current),[velocidad,ritmo]=useState(podcast?.velocidad||1),[error,avisar]=useState(false);
  const [ensayando,bloquear]=useState(false);
  const [modo,elegir]=useState("modelo");
  const enlace=globalThis.audiosGrado?.[codigo]||"./audio/"+codigo+".mp3";
  const guardar=parcial=>actualizar(codigo,parcial);
  const indice=capituloActual(capitulos,pos);
  const tiempoActual=(a,forzar=false)=>{
    if(!a.readyState)return;
    const t=a.currentTime;
    mover(t);
    if(forzar||Math.abs(t-marca.current)>=3){
      marca.current=t;
      guardar({pos:a.ended?0:Math.round(t*100)/100,...(a.ended?{fin:true}:{})});
    }
  };
  useEffect(()=>{
    const a=audio.current;
    const guardarSalida=()=>tiempoActual(a,true);
    window.addEventListener("pagehide",guardarSalida);
    return ()=>{window.removeEventListener("pagehide",guardarSalida);a.pause();guardarSalida();};
  },[]);
  const saltar=t=>{
    const a=audio.current;
    if(!a.readyState){inicio.current=t;a.load();}
    else a.currentTime=t;
    mover(t);guardar({pos:t});
  };
  const modos=[["modelo",segunda?"Resolver":"Visualizar"],["guion","Transcripción"],["oral","Exponer"]];
  return <main className="envoltorio multimedia">
    <a className="mmVolver" href={serie?"#/multimedia/"+serie:tercera?"#/multimedia/causal":segunda?"#/multimedia/empresa":"#/multimedia"}>← {coleccion?coleccion.nombre:tercera?"Econometría causal":segunda?"Empresa y mercados en voz alta":"Todos los episodios"}</a>
    <p className="selloCampus">{codigo} · {ficha.materia}</p>
    <h1 className="titular">{ficha.titulo}</h1>
    {lectura&&<details className="mmPapel mmLectura" open>
      <summary>Primero lee el caso. El audio empieza con el cambio de supuesto.</summary>
      {lectura.map(c=><p key={c.titulo}><b>{c.titulo}. </b>{c.texto}</p>)}
    </details>}
    <div className="mmColumnas">
      <div>
        <section className="mmPlayer">
          <div className="mmFila"><span className="selloCampus">{enlazada?"Clase 0"+(lista.indexOf(codigo)+1)+" de 2":segunda?"Episodio 0"+(lista.indexOf(codigo)+1):"Repaso"} · {tiempo(duracion)} min</span><Icono id="audio" tam={24}/></div>
          <h2>{capitulos[indice].titulo}</h2>
          <audio controls preload="metadata" ref={audio} src={enlace} aria-label={"Escuchar "+ficha.titulo}
            onLoadedMetadata={e=>{
              const a=e.currentTarget;
              a.playbackRate=velocidad;
              if(inicio.current>0&&inicio.current<a.duration)a.currentTime=inicio.current;
              avisar(false);
            }}
            onError={()=>avisar(true)}
            onPlay={()=>{if(ensayando)audio.current.pause();}}
            onTimeUpdate={e=>tiempoActual(e.currentTarget)}
            onPause={e=>tiempoActual(e.currentTarget,true)}
            onSeeked={e=>tiempoActual(e.currentTarget,true)}
            onEnded={e=>tiempoActual(e.currentTarget,true)}
            onRateChange={e=>{const v=e.currentTarget.playbackRate;ritmo(v);if(velocidades.includes(v)&&v!==podcast?.velocidad)configurar({velocidad:v});}}/>
          {error&&<p role="alert">No se pudo cargar el audio. Puedes leer la transcripción y usar el modelo.</p>}
          <div className="mmFila">
            <label>Velocidad <select value={velocidad} onChange={e=>{ritmo(+e.target.value);audio.current.playbackRate=+e.target.value;}}>
              {velocidades.map(n=><option key={n} value={n}>{String(n).replace(".",",")}×</option>)}
            </select></label>
            <a href={enlace} download={"repaso-"+codigo+".mp3"}>Descargar MP3</a>
          </div>
          <small>Voz sintética · Español de España</small>
        </section>
        <details className="mmCaps" open={typeof window==="undefined"||!window.matchMedia?.("(max-width:980px)").matches}>
          <summary>Capítulos</summary>
          {capitulos.map((c,i)=><button key={i} aria-current={i===indice?"true":undefined} onClick={()=>saltar(c.inicio)}>
            <span>{tiempo(c.inicio)}</span>{c.titulo}
          </button>)}
        </details>
      </div>
      <div className="mmContenido">
        <div className="mmModos" role="group" aria-label="Actividad">
          {modos.map(([k,t])=><button key={k} disabled={ensayando&&k!=="oral"} aria-pressed={modo===k} onClick={()=>{if(k==="oral")audio.current.pause();elegir(k);}}>{t}</button>)}
        </div>
        {enlazada?<div hidden={modo!=="modelo"}><Festival codigo={codigo} indice={indice} medios={medios} guardar={guardar} pausar={()=>audio.current.pause()} saltar={saltar}/></div>:segunda?<div hidden={modo!=="modelo"}><ActividadEmpresa codigo={codigo} escena={indice} borradores={borradores} redactar={redactar} exponer={()=>{audio.current.pause();elegir("oral");}}/></div>:modo==="modelo"&&<Visual key={indice} codigo={codigo} escena={indice}/>}
        {modo==="guion"&&<section className="mmPapel mmGuion"><h2>Transcripción</h2>{capitulos.map((c,i)=>
          <div key={i} data-actual={indice===i}>
            <button onClick={()=>saltar(c.inicio)}>{tiempo(c.inicio)} · {c.titulo}</button>
            <p>{c.texto}</p>
          </div>)}</section>}
        <div hidden={modo!=="oral"}><Oral duracion={segunda||enlazada?60:120} visible={modo==="oral"} bloquear={bloquear} ficha={ficha} registro={registro} guardar={guardar} alEmpezar={()=>audio.current.pause()}/></div>
      </div>
    </div>
    {ficha.prueba&&<PreguntaClase clase={ficha.prueba}/>}
    {ficha.fuente&&<section className="mmPapel"><h2>Qué está documentado</h2><p>{ficha.fuente[2]}</p>
      <a href={ficha.fuente[1]} target="_blank" rel="noreferrer">{ficha.fuente[0]} ↗</a></section>}
    {tramo&&<PreguntaClase clase={tramo}/>}
    {siguiente&&<a className="accesoMedios" href={"#/multimedia/"+siguiente}>Siguiente episodio · {episodios[siguiente].titulo} →</a>}
    {temporada.includes(codigo)&&<a className="accesoMedios" href="#/laboratorio/datos/cierre">Aplicar lo aprendido · Cierre trimestral con datos del INE →</a>}
    <div className="mmPie"><a href={"#/ficha/"+codigo}>Leer la ficha →</a><a href={"#/practicar/"+codigo}>Resolver casos →</a><a href={"#/reto/"+codigo}>Evaluarme →</a></div>
  </main>;
}
export default function Multimedia({serie,podcast,configurar,listas,causa,otros,empresa:segunda,clase,borradores,redactar,episodio,medios={},actualizar,escuchar}){
  if(clase)return <Magistral key={clase} id={clase} borradores={borradores} redactar={redactar}/>;
  return episodio?<Clase medios={medios} podcast={podcast} configurar={configurar} borradores={borradores} redactar={redactar} key={episodio} codigo={episodio} registro={medios[episodio]||{}} actualizar={actualizar}/>:<Biblioteca serie={serie} podcast={podcast} configurar={configurar} listas={listas} causa={causa} otros={otros} segunda={segunda} medios={medios} escuchar={escuchar}/>;
}
