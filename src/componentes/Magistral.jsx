import React,{useRef,useState} from "react";
import {audios,cursos,union} from "../magistrales.js";
import {taylor,transmision} from "../panelEuropeo.js";
import {tiempo} from "../multimedia.js";
import {fmt} from "../practica.js";
import {Ajuste,Datos} from "./Controles.jsx";
import {casosEmpresa} from "../empresaAudio.js";
import Visual from "./Visual.jsx";

const modelos={
  europa:{titulo:"Una unión a precios comunes",base:[10,2,0],
    controles:[["Peso inicial de A",0,100,5],["Crecimiento de A",-3,5,.1],["Crecimiento de B",-3,5,.1]],
    ver:(...p)=>{
      const {aporte,total,distancia}=union(...p);
      return [["Crecimiento conjunto",fmt(total,2)+" %"],["Aportación de A",fmt(aporte,2)+" pp"],["Ventaja de A sobre la unión",fmt(distancia,2)+" pp"]];
    },nota:"Prueba un peso del 90 %. El crecimiento conjunto es la suma de las dos tasas ponderadas por sus pesos iniciales."},
  decision:{titulo:"¿Qué movería tu voto?",base:[3,-2,1],
    controles:[["Inflación",0,6,.1],["Brecha de producción",-5,5,.1],["Tipo real neutral",-1,3,.1]],
    ver:(p,x,r)=>[["Respuesta a los precios",fmt(1.5*(p-2),2)+" pp"],["Respuesta a la actividad",fmt(.5*x,2)+" pp"],["Tipo de referencia",fmt(taylor(p,x,r),2)+" %"]],
    nota:"Tipo nominal = tipo real neutral + 2 + 1,5 × (inflación − 2) + 0,5 × brecha. Todas las tasas se expresan en porcentaje."},
  hogar:{titulo:"Del recibo al consumo",base:[3,100000,20,60],
    controles:[["Nuevo TIN",0,7,.1],["Capital pendiente",25000,400000,5000,"€"],["Plazo restante",1,35,1,"años"],["Ajuste del consumo",0,100,5]],
    ver:(i,c,n,p)=>{
      const {antes,ahora,consumo}=transmision(2,i,c,n,p/100);
      return [["Cuota al 2 %",fmt(antes,2)+" €"],["Cuota revisada",fmt(ahora,2)+" €"],["Cambio de consumo al mes",fmt(consumo,2)+" €"]];
    },nota:"Sistema francés sin comisiones. Para un tipo mensual r = TIN / 1200, la cuota es capital × r / [1 − (1 + r)⁻ⁿ], con n mensualidades. Al 0 % se divide el capital entre n."}
};
function Modelo({id}){
  const m=modelos[id], [x,editar]=useState(m.base);
  return <section className="magModelo">
    <h2>{m.titulo}</h2>
    {m.controles.map(([nombre,min,max,paso,unidad],j)=><Ajuste key={nombre} {...{nombre,min,max,paso,unidad}} v={x[j]} set={v=>editar(x.map((a,i)=>i===j?v:a))}/>)}
    <Datos filas={m.ver(...x)}/>
    <p>{m.nota}</p><button onClick={()=>editar(m.base)}>Restablecer ejemplo</button>
  </section>;
}
function EscenarioEmpresa({paso}){
  const caso=casosEmpresa[paso.id],base=paso.inicio||caso.escenas[paso.corte];
  const [x,editar]=useState(base);
  const {datos,nota}=caso.calcular(...x);
  return <section className="magModelo">
    <h2>Cambia el supuesto</h2>
    {caso.controles.map(([nombre,min,max,paso,unidad],j)=><Ajuste key={nombre} {...{nombre,min,max,paso,unidad}} d={paso===.01?2:0} v={x[j]} set={v=>editar(x.map((a,i)=>i===j?v:a))}/>)}
    <Datos filas={datos.map(([k,v,u])=>[k,fmt(v,3)+" "+u])}/>
    <p>{nota}</p><details><summary>Supuestos y cálculo</summary>{caso.reglas}</details>
    <button onClick={()=>editar(base)}>Restablecer ejemplo</button>
  </section>;
}
function Tramo({paso,respuesta,elegir,seguir,siguiente}){
  const {id,titulo,pregunta,opciones,bien,razon,corte}=paso;
  const {capitulos}=audios[id],limite=capitulos[corte].inicio;
  const audio=useRef(null),[pausa,parar]=useState(false),[error,avisar]=useState(false);
  const hecho=respuesta!=null,correcta=+respuesta===bien;
  function comprobar({currentTarget:a}){
    if(hecho||a.currentTime<limite-.25)return;
    a.pause();
    if(a.currentTime>limite+.1)a.currentTime=limite;
    parar(true);
  }
  function responder(valor){
    audio.current.pause();
    elegir(valor);
    parar(false);
  }
  function escuchar(){
    const a=audio.current;
    a.currentTime=limite;
    a.play().catch(()=>avisar(true));
  }
  return <div className="mmColumnas">
    <div>
      <section className="mmPlayer">
        <p className="selloCampus">{hecho?"Explicación disponible":"Pausa para decidir · "+tiempo(limite)}</p>
        <h2>{titulo}</h2>
        <audio ref={audio} controls preload="metadata" aria-label={titulo} src={globalThis.audiosGrado?.[id]||"./audio/"+id+".mp3"}
          onTimeUpdate={comprobar} onSeeking={comprobar} onPlay={comprobar} onError={()=>avisar(true)}/>
        <div role="status">{error?"Usa la transcripción para continuar.":hecho?<button onClick={escuchar}>Escuchar desde la solución</button>:pausa?"Audio en pausa. Elige una respuesta para continuar.":"Escucha o lee el caso. También puedes responder directamente."}</div>
        <small>Voz sintética · {paso.ficha?"Nueva narración":"Del aula · "+id}</small>
      </section>
      <details className="mmPapel magTexto"><summary>Leer la transcripción{hecho?" completa":" del caso"}</summary>
        {capitulos.slice(0,hecho?undefined:corte).map(c=><p key={c.inicio}><strong>{tiempo(c.inicio)} · {c.titulo}</strong><br/>{c.texto}</p>)}
      </details>
      <a className="mmVolver" href={"#/ficha/"+(paso.ficha||id)}>Consultar la ficha {paso.ficha||id} →</a>
    </div>
    <section className="mmPapel">
      <p className="selloCampus">Tu predicción</p>
      <h2>{pregunta}</h2>
      <div className="magOpciones">{opciones.map((op,i)=><button key={op} aria-pressed={+respuesta===i} disabled={hecho&&+respuesta!==i} onClick={()=>responder(String(i))}>{op}</button>)}</div>
      {hecho&&<>
        <div className="mmPregunta" role="status"><strong>{correcta?"Correcto":"Solución · "+opciones[bien]}</strong><p>{razon}</p>
          <button onClick={()=>responder("")}>Volver a intentarlo</button>
        </div>
        {casosEmpresa[id]?<EscenarioEmpresa paso={paso}/>:modelos[id]?<Modelo id={id}/>:<Visual codigo={id} escena={corte}/>}
        <div className="mmPie">{siguiente&&<button className="mmAccion" onClick={seguir}>Continuar · {siguiente.titulo} →</button>}</div>
      </>}
    </section>
  </div>;
}
export default function Magistral({id,borradores={},redactar}){
  const {titulo,pasos,destino,accion}=cursos[id],prefijo="mag-"+id+"-";
  const pendientes=pasos.map((_,j)=>j).filter(j=>borradores[prefijo+j]==null);
  const [indice,cambiar]=useState(pendientes[0]??0),cabecera=useRef(null);
  const ir=j=>{cambiar(j);cabecera.current.focus();cabecera.current.scrollIntoView({block:"start"});};
  const proxima=pendientes.find(j=>j>indice)??pendientes[0];
  return <main className="envoltorio multimedia mag">
    <a className="mmVolver" href="#/multimedia">← Aula multimedia</a>
    <p className="selloCampus">Clase magistral · {tiempo(pasos.reduce((s,p)=>s+audios[p.id].duracion,0))} de audio · {pasos.length-pendientes.length} de {pasos.length} respuestas</p>
    <h1 className="titular" ref={cabecera} tabIndex={-1}>{titulo}</h1>
    <nav className="magPasos" aria-label="Partes de la clase">{pasos.map((p,j)=><button key={p.id} aria-pressed={j===indice} onClick={()=>ir(j)}>{j+1}. {p.titulo}{borradores[prefijo+j]!=null?" ✓":""}</button>)}</nav>
    <Tramo key={indice} paso={pasos[indice]} respuesta={borradores[prefijo+indice]} elegir={v=>redactar(prefijo+indice,v)} siguiente={pasos[proxima]} seguir={()=>ir(proxima)}/>
    {!pendientes.length&&<div className="mmPregunta"><h2>Defiende tu conclusión</h2><p>{cursos[id].defensa||(id==="pib"?"En 60 segundos, separa previsión, avance y revisión. ¿Qué titular cambiarías después de consultar la última edición?":"¿Cómo explicarías que el euríbor baje el día de una subida de tipos? Distingue expectativas, plazo y fecha de revisión.")}</p>
      <a className="accesoMedios" href={cursos[id].url||"#/laboratorio/datos/"+destino}>{accion} →</a></div>}
    <div className="mmPie"><span>Las respuestas se guardan en este navegador, fuera del examen.</span>{cursos[id].url?<a href="#/multimedia/empresa">Volver a los episodios de empresa →</a>:<a href="#/laboratorio/datos/europa">Contrastar las series oficiales →</a>}</div>
  </main>;
}
