import React,{useState,useEffect,useMemo,useRef} from "react";
import {enLinea} from "./secciones.jsx";
import {extracto} from "../buscar.js";
import {buscarRecursos,formatos} from "../buscarRecursos.js";
import {cargarFicha} from "../datos/fichas/index.js";
import {NIVELES,TEMAS} from "../datos/temario.js";
import {recursos} from "../datos/recursosCampus.js";

const ejemplos=["D.1","horas","tesorería","VAN","diferencias en diferencias","revisiones","10.15"];
export default function Buscador({indiceBusqueda,estado,inicial=""}){
  const [texto,setTexto]=useState(inicial),[tipo,formato]=useState(""),[nivel,dificultad]=useState("");
  const [limite,ampliar]=useState(20),[foco,setFoco]=useState(0);
  const [extractos,setExtractos]=useState({});
  const campo=useRef(null),lista=useRef(null);
  const ver=texto.trim().length>=2||tipo||nivel;
  const {terminos,resultados,cobertura,total}=useMemo(()=>ver?
    buscarRecursos(indiceBusqueda,texto,estado,tipo,nivel):{resultados:[],terminos:[]},
    [indiceBusqueda,texto,estado,tipo,nivel,ver]);
  useEffect(()=>{campo.current?.focus();},[]);
  useEffect(()=>{setFoco(0);ampliar(20);},[texto,tipo,nivel]);
  useEffect(()=>{
    let vivo=true;
    setExtractos({});
    if(!terminos.length)return;
    const primeras=resultados.filter(r=>r.codigo).slice(0,8);
    Promise.all(primeras.map(async r=>{
      try{
        const f=await cargarFicha(r.codigo);
        return [r.codigo,f?extracto(f,terminos):null];
      }catch{return [r.codigo,null];}
    })).then(pares=>{if(vivo)setExtractos(Object.fromEntries(pares));});
    return ()=>{vivo=false;};
  },[resultados,terminos]);
  // El enlace de vuelta conserva la consulta, sin crear una entrada por letra.
  useEffect(()=>{
    if(texto===inicial&&window.location.hash==="#/buscar")return;
    if(window.location.hash.startsWith("#/buscar"))
      window.history.replaceState(null,"","#/buscar"+(texto?"?"+encodeURIComponent(texto.toWellFormed?.()??texto):""));
  },[texto,inicial]);
  const limpiar=()=>{setTexto("");formato("");dificultad("");campo.current?.focus();};
  function teclas(e){
    if(e.key==="Escape"){e.preventDefault();limpiar();return;}
    if(!resultados.length)return;
    if(e.key==="Enter"&&resultados[foco]){
      e.preventDefault();window.location.hash=resultados[foco].url;
    }else if(["ArrowDown","ArrowUp"].includes(e.key)){
      e.preventDefault();
      const i=Math.max(0,Math.min(foco+(e.key==="ArrowDown"?1:-1),resultados.length-1));
      setFoco(i);
      if(i>=limite)ampliar(limite+20);
      requestAnimationFrame(()=>lista.current?.children[i]?.scrollIntoView({block:"nearest"}));
    }
  }
  return <section className="buscador">
    <h1 className="titular">Buscar en el grado</h1>
    <input ref={campo} className="buscadorCampo" type="search" value={texto} maxLength={120}
      placeholder="Concepto, fuente o código…" aria-label="Buscar en el grado"
      onChange={e=>setTexto(e.target.value)} onKeyDown={teclas} autoComplete="off" spellCheck="false"/>
    <div className="filtrosCampus">
      <label>Formato<select value={tipo} onChange={e=>formato(e.target.value)}>
        <option value="">Todos los formatos</option>{["Mis trabajos",...formatos].map(t=><option key={t}>{t}</option>)}
      </select></label>
      <label>Nivel<select value={nivel} onChange={e=>dificultad(e.target.value)}>
        <option value="">Todos los niveles</option>{Object.entries(NIVELES).map(([k,v])=><option key={k} value={k}>{v.nombre}</option>)}
      </select></label>
      {ver&&<button className="botonMini" onClick={limpiar}>Limpiar</button>}
    </div>
    {!ver?<div className="buscadorVacio">
      <p className="buscadorAviso">Explora {TEMAS.length} fichas y {recursos.length} recursos. Los trabajos iniciados se identifican por su estado. Tus textos personales quedan fuera del índice.</p>
      <p className="buscadorEjemplos">{ejemplos.map(e=><button className="chipEjemplo" key={e} onClick={()=>{setTexto(e);campo.current.focus();}}>{e}</button>)}</p>
    </div>:<>
      <p role="status" className="buscadorAviso">{!indiceBusqueda?"Cargando índice…":
        resultados.length?resultados.length+(resultados.length===1?" resultado":" resultados")+" · Tiempos y niveles orientativos.":"Sin resultados. Prueba otro término o quita algún filtro."}
        {cobertura<total&&` Las fichas coinciden en ${cobertura} de ${total} términos.`}</p>
      <ol className="buscadorLista" ref={lista}>{resultados.slice(0,limite).map((r,i)=>{
        const ex=extractos[r.codigo];
        return <li key={r.url}><a href={r.url} className="buscadorItem" data-foco={i===foco}
          onMouseEnter={()=>setFoco(i)} onFocus={()=>setFoco(i)}>
          <span className="buscadorCod">{r.codigo||r.tipo}</span>
          <span className="buscadorCuerpo">
            <span className="buscadorTitulo">{r.titulo}</span>
            <span className="buscadorMeta">{r.paso&&<strong>Mis trabajos · {r.fase} · {r.paso} · </strong>}
              {r.codigo&&"Ficha · "}{NIVELES[r.nivel]?.nombre} · {r.duracion} · {r.fuente}
            </span>
            {ex&&<span className="buscadorExtracto">{ex.seccion} · {enLinea(ex.texto)}</span>}
          </span>
        </a></li>;
      })}</ol>
      {limite<resultados.length&&<button className="cta suave" onClick={()=>ampliar(limite+20)}>Mostrar más resultados</button>}
    </>}
    <p className="buscadorPie"><kbd>↑</kbd><kbd>↓</kbd> para moverse · <kbd>Enter</kbd> para abrir · <kbd>Esc</kbd> para limpiar</p>
  </section>;
}
