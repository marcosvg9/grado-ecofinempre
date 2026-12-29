import React,{useEffect,useRef,useState} from "react";
import {empresa} from "../empresaAudio.js";
import {temporada as nacional} from "../temporada.js";
import {episodios} from "../multimedia.js";

export default function Cola({codigo,seleccionar,registro,actualizar}){
  const audio=useRef(null),inicio=useRef(registro?.fin?0:registro?.pos||0),marca=useRef(inicio.current);
  const [aviso,avisar]=useState("");
  const segunda=empresa.includes(codigo),temporada=segunda?empresa:nacional;
  const i=temporada.indexOf(codigo);
  function guardar(a,forzar=false){
    if(!a.readyState||a.ended)return;
    const pos=Math.round(a.currentTime*100)/100;
    if(forzar||Math.abs(pos-marca.current)>=3){
      marca.current=pos;
      actualizar(codigo,{pos});
    }
  }
  useEffect(()=>{
    const a=audio.current;
    const salida=()=>guardar(a,true);
    window.addEventListener("pagehide",salida);
    return ()=>{window.removeEventListener("pagehide",salida);a.pause();salida();};
  },[]);
  return <aside className="mmCola multimedia" aria-label="Reproducción continua">
    <div><small>Temporada {segunda?"02":"01"} · {i+1} de {temporada.length}{codigo==="15.03"?" · Lee la introducción en la clase":""}</small>
      <a href={"#/multimedia/"+codigo} onClick={()=>seleccionar(null)}>{episodios[codigo].titulo}</a>
      {aviso&&<small role="status">{aviso}</small>}
    </div>
    <audio controls autoPlay ref={audio} aria-label="Escucha continua" src={globalThis.audiosGrado?.[codigo]||"./audio/"+codigo+".mp3"}
      onLoadedMetadata={e=>{
        const a=e.currentTarget;
        if(inicio.current>0&&inicio.current<a.duration)a.currentTime=inicio.current;
        a.play().catch(()=>{if(audio.current===a)avisar("Pulsa reproducir para seguir.");});
      }}
      onPlaying={()=>avisar("")}
      onError={()=>avisar("Audio no disponible. Abre la clase para leerla.")}
      onTimeUpdate={e=>guardar(e.currentTarget)} onPause={e=>guardar(e.currentTarget,true)}
      onEnded={()=>{
        actualizar(codigo,{pos:0,fin:true});
        seleccionar(temporada[i+1]||null);
      }}/>
    <div className="mmFila">
      <button disabled={!i} onClick={()=>seleccionar(temporada[i-1])}>Anterior</button>
      <button disabled={i===temporada.length-1} onClick={()=>seleccionar(temporada[i+1])}>Siguiente</button>
      <button onClick={()=>seleccionar(null)}>Cerrar</button>
    </div>
  </aside>;
}
