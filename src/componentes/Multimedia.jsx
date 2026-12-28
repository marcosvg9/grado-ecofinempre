import React,{useEffect,useRef,useState} from "react";
import {codigos,episodios,tiempo} from "../multimedia.js";
import guiones from "../datos/guiones.js";
import Visual from "./Visual.jsx";
import Oral from "./Oral.jsx";
import {Icono} from "./Navegacion.jsx";

function Biblioteca({medios}){
  return <main className="envoltorio multimedia">
    <p className="selloCampus">Aula multimedia · 5 episodios</p>
    <h1 className="titular">Economía en voz alta</h1>
    <p className="lede">Escucha el caso, cambia los supuestos y defiende una decisión en dos minutos.</p>
    <div className="mmBiblioteca">{codigos.map((k,i)=>{
      const f=episodios[k],r=medios[k]||{};
      return <a key={k} href={"#/multimedia/"+k}>
        <span className="mmNumero">0{i+1}</span>
        <span><small>{k} · {f.materia}</small><strong>{f.titulo}</strong>
          <small>{tiempo(guiones[k].duracion)} min{r.fin?" · Llegaste al final":""}{r.pos?" · Seguir desde "+tiempo(r.pos):""}{r.rubrica?" · Exposición "+r.rubrica.reduce((a,b)=>a+b,0)+"/8":""}</small>
        </span>
        <Icono id="ir"/>
      </a>;
    })}</div>
    <p>Voz sintética en español de España. Puedes descargar cada repaso para escucharlo sin conexión.</p>
  </main>;
}

function Clase({codigo,registro,actualizar}){
  const ficha=episodios[codigo],{capitulos,duracion}=guiones[codigo];
  const audio=useRef(null),inicio=useRef(registro.pos<duracion?registro.pos:0),marca=useRef(inicio.current);
  const [pos,mover]=useState(inicio.current),[velocidad,ritmo]=useState(1),[error,avisar]=useState(false);
  const [ensayando,bloquear]=useState(false);
  const [modo,elegir]=useState("modelo");
  const enlace=globalThis.audiosGrado?.[codigo]||"./audio/"+codigo+".mp3";
  const guardar=parcial=>actualizar(codigo,parcial);
  const capitulo=t=>capitulos.reduce((i,c,j)=>c.inicio<=t?j:i,0);
  const indice=capitulo(pos);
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
  const modos=[["modelo","Visualizar"],["guion","Transcripción"],["oral","Exponer"]];
  return <main className="envoltorio multimedia">
    <a className="mmVolver" href="#/multimedia">← Todos los episodios</a>
    <p className="selloCampus">{codigo} · {ficha.materia}</p>
    <h1 className="titular">{ficha.titulo}</h1>
    <div className="mmColumnas">
      <div>
        <section className="mmPlayer">
          <div className="mmFila"><span className="selloCampus">Repaso · {tiempo(duracion)} min</span><Icono id="audio" tam={24}/></div>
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
            onRateChange={e=>ritmo(e.currentTarget.playbackRate)}/>
          {error&&<p role="alert">No se pudo cargar el audio. Puedes leer la transcripción y usar el modelo.</p>}
          <div className="mmFila">
            <label>Velocidad <select value={velocidad} onChange={e=>{ritmo(+e.target.value);audio.current.playbackRate=+e.target.value;}}>
              {[.75,1,1.15,1.25,1.5,1.75,2].map(n=><option key={n} value={n}>{String(n).replace(".",",")}×</option>)}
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
        {modo==="modelo"&&<Visual key={indice} codigo={codigo} escena={indice}/>}
        {modo==="guion"&&<section className="mmPapel mmGuion"><h2>Transcripción</h2>{capitulos.map((c,i)=>
          <div key={i} data-actual={indice===i}>
            <button onClick={()=>saltar(c.inicio)}>{tiempo(c.inicio)} · {c.titulo}</button>
            <p>{c.texto}</p>
          </div>)}</section>}
        <div hidden={modo!=="oral"}><Oral visible={modo==="oral"} bloquear={bloquear} ficha={ficha} registro={registro} guardar={guardar} alEmpezar={()=>audio.current.pause()}/></div>
      </div>
    </div>
    <div className="mmPie"><a href={"#/ficha/"+codigo}>Leer la ficha →</a><a href={"#/practicar/"+codigo}>Resolver casos →</a><a href={"#/reto/"+codigo}>Evaluarme →</a></div>
  </main>;
}
export default function Multimedia({episodio,medios={},actualizar}){
  return episodio?<Clase key={episodio} codigo={episodio} registro={medios[episodio]||{}} actualizar={actualizar}/>:<Biblioteca medios={medios}/>;
}
