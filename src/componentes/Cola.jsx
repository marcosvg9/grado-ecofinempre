import React,{useEffect,useRef,useState} from "react";
import {episodios} from "../multimedia.js";
import {velocidades} from "../podcast.js";
import guiones from "../datos/guiones.js";

export default function Cola({codigo,pistas,nombre,seleccionar,medios,actualizar,velocidad,configurar}){
  const audio=useRef(null),marca=useRef(0);
  const [aviso,avisar]=useState("");
  const i=pistas.indexOf(codigo);
  const siguiente=()=>seleccionar(pistas[i+1]||null);
  const saltar=s=>{
    const a=audio.current;
    if(Number.isFinite(a.duration))a.currentTime=Math.max(0,Math.min(a.duration,a.currentTime+s));
  };
  // Conservamos el elemento y la sesión al cambiar de pista.
  useEffect(()=>{
    const a=audio.current;
    const pos=medios[codigo]?.pos||0;
    marca.current=pos;
    avisar("");
    let listo=false,vivo=true,fin=false;
    function guardar(forzar){
      if(!listo||fin||a.ended)return;
      const t=Math.round(a.currentTime*100)/100;
      if(forzar||Math.abs(t-marca.current)>=3){
        marca.current=t;
        actualizar(codigo,{pos:t});
      }
    }
    const salida=()=>guardar(true);
    function cargar(){
      if(pos>0&&pos<a.duration)a.currentTime=pos;
      listo=true;
      a.play().catch(()=>{if(vivo&&a.paused&&!a.error)avisar("Pulsa reproducir para seguir.");});
    }
    const eventos={loadedmetadata:cargar,playing:()=>avisar(""),timeupdate:()=>guardar(false),
      pause:salida,seeked:salida,error:()=>avisar("Audio no disponible. Abre la clase para leerla."),
      ended:()=>{fin=true;actualizar(codigo,{pos:0,fin:true});siguiente();}};
    window.addEventListener("pagehide",salida);
    for(const [k,f] of Object.entries(eventos))a.addEventListener(k,f);
    a.defaultPlaybackRate=velocidad;
    a.src=globalThis.audiosGrado?.[codigo]||"./audio/"+codigo+".mp3";
    a.playbackRate=velocidad;
    return ()=>{
      vivo=false;
      window.removeEventListener("pagehide",salida);
      for(const [k,f] of Object.entries(eventos))a.removeEventListener(k,f);
      salida();a.pause();
    };
  },[codigo,pistas]);
  useEffect(()=>{
    const session=navigator.mediaSession;
    if(!session)return;
    const acciones={play:()=>audio.current.play().catch(()=>avisar("Pulsa reproducir para seguir.")),
      pause:()=>audio.current.pause(),seekbackward:()=>saltar(-15),seekforward:()=>saltar(15),
      previoustrack:i?()=>seleccionar(pistas[i-1]):null,nexttrack:pistas[i+1]?siguiente:null};
    if(window.MediaMetadata)session.metadata=new MediaMetadata({title:episodios[codigo].titulo,artist:"Economía en voz alta",album:nombre});
    const asignar=(k,f)=>{try{session.setActionHandler(k,f);}catch{/* Control no disponible en este navegador. */}};
    for(const [k,f] of Object.entries(acciones))asignar(k,f);
    return ()=>{for(const k of Object.keys(acciones))asignar(k,null);session.metadata=null;};
  },[codigo,pistas,nombre]);
  return <aside className="mmCola multimedia" aria-label="Reproducción continua">
    <div><small className="mmSerie">{i+1} de {pistas.length} · {nombre}{guiones[codigo].lectura?" · Lectura en la clase":""}</small>
      <a href={"#/multimedia/"+codigo} onClick={()=>seleccionar(null)}>{episodios[codigo].titulo}</a>
      {aviso&&<small role="status">{aviso}</small>}
    </div>
    <audio controls preload="auto" ref={audio} aria-label="Escucha continua" onRateChange={e=>{
      const v=e.currentTarget.playbackRate;
      if(velocidades.includes(v)&&v!==velocidad)configurar({velocidad:v});
    }}/>
    <div className="mmTransporte">
      <button disabled={!i} aria-label="Episodio anterior" onClick={()=>seleccionar(pistas[i-1])}>❮</button>
      <button aria-label="Retroceder 15 segundos" onClick={()=>saltar(-15)}>−15 s</button>
      <button aria-label="Avanzar 15 segundos" onClick={()=>saltar(15)}>+15 s</button>
      <button disabled={!pistas[i+1]} aria-label="Episodio siguiente" onClick={siguiente}>❯</button>
      <select aria-label="Velocidad del pódcast" value={velocidad} onChange={e=>{audio.current.playbackRate=+e.target.value;}}>
        {velocidades.map(n=><option value={n} key={n}>{String(n).replace(".",",")}×</option>)}
      </select>
      <button onClick={()=>seleccionar(null)}>Cerrar</button>
    </div>
  </aside>;
}
