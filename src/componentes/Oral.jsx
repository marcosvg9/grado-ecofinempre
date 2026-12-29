import React,{useEffect,useRef,useState} from "react";
import {tiempo} from "../multimedia.js";

const criterios=["Rigor","Estructura","Claridad","Síntesis"];
export default function Oral({visible,bloquear,ficha,registro={},guardar,alEmpezar,tribunal,duracion=120}){
  const [fase,fijar]=useState("inicio"),[segundos,contar]=useState(30);
  const [audio,escucha]=useState(null),[error,avisar]=useState("");
  const [puntos,puntuar]=useState(registro.rubrica||[null,null,null,null]);
  const stream=useRef(),grabador=useRef(),vence=useRef(0),version=useRef(0);
  const grabacion=useRef(null);
  useEffect(()=>{bloquear(["preparar","exponer","permiso"].includes(fase));},[fase,bloquear]);
  useEffect(()=>{if(!visible)grabacion.current?.pause();},[visible]);
  const soltar=()=>{
    if(grabador.current?.state==="recording")grabador.current.stop();
    stream.current?.getTracks().forEach(t=>t.stop());
    stream.current=null;grabador.current=null;
  };
  useEffect(()=>{
    const salir=()=>{parar();escucha(null);};
    window.addEventListener("pagehide",salir);
    return ()=>{window.removeEventListener("pagehide",salir);version.current++;soltar();};
  },[]);
  useEffect(()=>()=>{if(audio)URL.revokeObjectURL(audio.url);},[audio]);
  const parar=()=>{version.current++;soltar();fijar("inicio");contar(30);};
  const fin=()=>{soltar();tribunal?.(true);fijar("fin");contar(0);};
  const hablar=()=>{
    if(stream.current){
      try{
        const r=new MediaRecorder(stream.current);
        grabador.current=r;
        const partes=[],id=version.current;
        r.ondataavailable=e=>{if(e.data.size)partes.push(e.data);};
        r.onstop=()=>{
          if(version.current!==id)return;
          if(!partes.length){avisar("No se recibió audio. Puedes repetir el ensayo.");return;}
          const tipo=partes[0].type||r.mimeType;
          escucha({url:URL.createObjectURL(new Blob(partes,{type:tipo})),ext:tipo.includes("mp4")?"m4a":tipo.includes("ogg")?"ogg":"webm"});
        };
        r.onerror=()=>{if(version.current===id){avisar("Se interrumpió la grabación. Puedes seguir con el cronómetro.");soltar();}};
        r.start();
      }catch{soltar();avisar("Este navegador no pudo grabar. Sigue con el cronómetro.");}
    }
    vence.current=Date.now()+duracion*1000;contar(duracion);fijar("exponer");
  };
  useEffect(()=>{
    if(!["preparar","exponer"].includes(fase))return;
    const paso=()=>{
      const s=Math.max(0,Math.ceil((vence.current-Date.now())/1000));
      contar(s);
      if(!s){if(fase==="preparar")hablar();else fin();}
    };
    const timer=setInterval(paso,200);
    return ()=>clearInterval(timer);
  },[fase]);
  const empezar=async micro=>{
    alEmpezar?.();
    const id=++version.current;
    avisar("");
    if(micro){
      fijar("permiso");
      try{
        const entrada=await navigator.mediaDevices.getUserMedia({audio:true});
        if(id!==version.current){entrada.getTracks().forEach(t=>t.stop());return;}
        stream.current=entrada;
      }catch{
        if(id!==version.current)return;
        avisar("No se ha podido abrir el micrófono. Revisa los permisos o usa el cronómetro.");
        fijar("inicio");return;
      }
    }
    puntuar([null,null,null,null]);contar(30);vence.current=Date.now()+30000;fijar("preparar");
  };
  const conMicro=typeof MediaRecorder!=="undefined"&&typeof navigator!=="undefined"&&navigator.mediaDevices?.getUserMedia;
  const preguntas=[ficha.clave,"¿He presentado la conclusión, explicado el mecanismo y cerrado con una recomendación?","¿He indicado las unidades y explicado los términos técnicos?","¿He respondido en "+(duracion===60?"un minuto":"dos minutos")+" con una cifra clave y una limitación?"];
  return <section className="mmPapel mmOral">
    <p className="selloCampus">Entrenador oral · 30 s de preparación · {duracion/60} min de exposición</p>
    <h2>{ficha.pregunta}</h2>
    <div className="mmFila">
      <strong className="mmTiempo">{tiempo(segundos)}</strong>
      <b role="status">{{inicio:"Elige cómo ensayar",permiso:"Esperando permiso",preparar:"Prepara tu argumento",exponer:grabador.current?"Grabando tu respuesta":"Expón tu respuesta",fin:"Ensayo terminado"}[fase]}</b>
    </div>
    {fase==="inicio"?<>
      <p>Con micrófono, la grabación comienza tras la preparación. Puedes escucharla y descargarla antes de salir de esta actividad. El audio permanece en memoria y se excluye de la copia de progreso.</p>
      <div className="mmFila">
        {conMicro?<button className="mmAccion" onClick={()=>empezar(true)}>Preparar y grabar</button>:<small>Grabación no disponible en este navegador.</small>}
        <button onClick={()=>empezar(false)}>Solo cronómetro</button>
      </div>
      {registro.rubrica&&<p>Última autoevaluación · {registro.rubrica.reduce((a,b)=>a+b,0)}/8</p>}
    </>:fase==="fin"?<>
      {audio&&<><audio ref={grabacion} controls src={audio.url} aria-label="Tu ensayo"/><div className="mmFila"><a href={audio.url} download={"ensayo."+audio.ext}>Descargar ensayo</a><button onClick={()=>escucha(null)}>Eliminar grabación</button></div></>}
      {!tribunal&&<><details><summary>Comparar con una respuesta profesional</summary><p>{ficha.modelo}</p></details>
      <h3>Evalúa tu exposición</h3>
      <p>0 · Falta trabajar este punto. 1 · Lo he explicado en parte. 2 · Lo he explicado con precisión.</p>
      {preguntas.map((p,i)=><fieldset key={i}><legend><b>{criterios[i]}</b> · {p}</legend>
        {[0,1,2].map(n=><label key={n}><input type="radio" name={"criterio"+i} checked={puntos[i]===n} onChange={()=>{
          const nuevos=puntos.map((v,j)=>i===j?n:v);puntuar(nuevos);
          if(!nuevos.includes(null))guardar({rubrica:nuevos});
        }}/>{n}</label>)}
      </fieldset>)}
      {!puntos.includes(null)&&<p role="status">Autoevaluación · {puntos.reduce((a,b)=>a+b,0)}/8. {puntos.every(n=>n===2)?"Prueba a defender otro escenario.":"En el siguiente ensayo trabaja "+criterios[puntos.indexOf(Math.min(...puntos))].toLowerCase()+"."}</p>}
      </>}
      <button onClick={()=>{if(audio&&!window.confirm("Se eliminará el audio de este ensayo. ¿Repetir?"))return;escucha(null);tribunal?.(false);parar();}}>Nuevo ensayo</button>
    </>:<div className="mmFila">
      {fase==="preparar"&&<button onClick={hablar}>Empezar a hablar</button>}
      {fase==="exponer"?<button className="mmAccion" onClick={fin}>Terminar exposición</button>:<button onClick={parar}>Cancelar</button>}
    </div>}
    {error&&<p role="alert">{error}</p>}
  </section>;
}
