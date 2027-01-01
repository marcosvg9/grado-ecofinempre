import React,{useEffect,useRef,useState} from "react";
import {TEMAS} from "../datos/temario.js";

const trazos={
  audio:"M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z",
  inicio:"M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  libro:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  ruta:"M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0h8a3.5 3.5 0 0 1 0 7H8a3.5 3.5 0 0 0 0 7h8m0 0a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0",
  repaso:"M3 5v6h6M3 11a9 9 0 1 1 2 7m7-11v5l3 2",
  lab:"M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15q3-2 5 0t5 0",
  datos:"M3 6a9 3 0 1 1 18 0 9 3 0 1 1-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0",
  recorridos:"M4 21V3m0 1h14l-3 5 3 5H4",
  trabajos:"M3 5h7l2 3h9v12H3zM7 12h10M7 16h6",
  proyectos:"M3 7h18v13H3zM8 7V4h8v3M3 12q9 3 18 0m-9 0v3",
  diagnostico:"M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4",
  examen:"M8 5H5v16h14V5h-3M8 3h8v4H8zM8 11h8m-8 4h6",
  refuerzo:"M6 3h14v18H6zM3 7h5M3 12h5M3 17h5M10 12l2 2 5-5",
  marca:"M6 3h12v18l-6-4-6 4ZM9 8h6",
  red:"M12 9V6m0 3L6 15m6-6 6 6M9 3h6v4H9zM3 15h6v5H3zM15 15h6v5h-6z",
  competencias:"M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 18l2 2 5-6",
  progreso:"M3 20h18M5 16v-4m6 4V8m6 8V5",
  buscar:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  calendario:"M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m3 0h1M7 17h2m3 0h2",
  abrir:"M3 6h18M3 12h18M3 18h18",cerrar:"M5 5l14 14m0-14L5 19",
  ir:"M4 12h16m-7-7 7 7-7 7",mas:"M9 5l7 7-7 7",
  ajustes:"M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0m6 10a2 2 0 1 1 4 0 2 2 0 1 1-4 0",
  nucleo:"M2 9h20L12 3ZM3 21h18M4 18h16M6 12v6m4-6v6m4-6v6m4-6v6",
  metodo:"M3 3v18h18M6 15l5-6 4 3 6-8m-6 0h6v6",
  empresa:"M3 21h18M5 21V6l10-3v18m0-12h5v12M8 9h3m-3 4h3m-3 4h3",
  nacional:"M4 3h16v18H4zM4 9h16M4 15h16M10 9v12",
  publico:"M12 3v18m-5 0h10M4 7l8-2 8 2M5 7l-4 8h8zm14 0-4 8h8zM1 15q4 5 8 0m6 0q4 5 8 0",
  avance:"M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m4-3v8",
};
export function Icono({id,tam=20}){
  return <svg aria-hidden="true" width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={trazos[id]}/></svg>;
}
const menu=[
  ["Estudio",[["inicio","Inicio",""],["libro","Plan de estudios","plan"],["red","Mapa de temas","mapa"],["marca","Colecciones","colecciones"],["ruta","Mi ruta","ruta"],["avance","Tutor","tutor"],["repaso","Repaso","repaso"],["audio","Multimedia","multimedia"]]],
  ["Práctica",[["lab","Laboratorio","laboratorio"],["empresa","Estudios de caso","estudios"],["datos","Datos reales","laboratorio/datos"],["proyectos","Proyectos","proyectos"],["recorridos","Recorridos","recorridos"],["competencias","Especializaciones","especializaciones"],["trabajos","Mis trabajos","trabajos"]]],
  ["Evaluación",[["diagnostico","Diagnóstico","diagnostico"],["examen","Exámenes","examen"],["refuerzo","Mis errores","refuerzo"],["progreso","Mi progreso","progreso"],["competencias","Competencias","competencias"]]]
];
export default function Navegacion({ruta,estudiados,vencidas,guardar}){
  const [abierto,mostrar]=useState(false),toggle=useRef(null);
  const seccion=({evidencias:"trabajos",plan:"",temario:"plan",bloque:"plan",ficha:"plan",itinerario:"ruta",desarrollo:"examen"})[ruta.vista]??(ruta.vista==="laboratorio"&&ruta.id?.startsWith("datos")?"laboratorio/datos":ruta.vista);
  const nombre=ruta.vista==="evidencias"?"Carpeta de evidencias":ruta.tema?"Reto entre asignaturas":ruta.vista==="ajustes"?"Preferencias":ruta.vista==="desarrollo"?"Examen de desarrollo":menu.flatMap(([k,v])=>v).find(([,t,u])=>u===seccion)?.[1]||"Búsqueda";
  const hechos=TEMAS.filter(t=>estudiados[t.codigo]).length;
  useEffect(()=>{
    mostrar(false);
    document.title=(ruta.codigo?nombre+" · "+ruta.codigo:nombre)+" · Grado de Economía, Finanzas, Contabilidad y Empresa";
  },[ruta,nombre]);
  useEffect(()=>{
    if(!abierto)return;
    const salir=e=>{if(e.key==="Escape"){mostrar(false);toggle.current?.focus();}};
    window.addEventListener("keydown",salir);
    return ()=>window.removeEventListener("keydown",salir);
  },[abierto]);
  return <>
    <a className="saltar" href="#contenido" onClick={e=>{e.preventDefault();document.getElementById("contenido")?.focus();}}>Saltar al contenido</a>
    <header className="franja">
      <button className="abrirMenu" ref={toggle} onClick={()=>mostrar(!abierto)} aria-controls="menuCampus" aria-expanded={abierto} aria-label={abierto?"Cerrar menú":"Abrir menú"}><Icono id={abierto?"cerrar":"abrir"}/></button>
      <span className="migasCampus">{nombre}{ruta.codigo&&<><Icono id="mas" tam={14}/>Ficha {ruta.codigo}</>}</span>
      <a className="consultaCampus" href="#/buscar" aria-label="Buscar en el grado"><Icono id="buscar" tam={17}/><span>Buscar en el grado…</span><kbd>/</kbd></a>
      {guardar}
      <a className="configCampus" href="#/ajustes" title="Preferencias y copia de seguridad" aria-label="Preferencias y copia de seguridad"><Icono id="ajustes"/></a>
    </header>
    {abierto&&<button className="veloCampus" aria-label="Cerrar navegación" onClick={()=>mostrar(false)}/>}
    <aside id="menuCampus" className="lateral" data-abierto={abierto} onClick={e=>{if(e.target.closest("a"))mostrar(false);}}>
      <button className="cerrarCampus" aria-label="Cerrar panel" onClick={()=>{mostrar(false);toggle.current?.focus();}}><Icono id="cerrar"/></button>
      <a className="marcaCampus" href="#/">
        <svg viewBox="0 0 48 44" width="43" height="41" fill="none" aria-hidden="true">
          <path d="M24 13 5 4v26l19 9 19-9V4L24 13Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/>
          <path d="M24 39V13M10 12l9 4.5M10 18l9 4.5M10 24l9 4.5M29 28V18m5 7V15m5 7V12" stroke="currentColor" strokeWidth="2.4"/>
        </svg><span>Grado<small>Autodidacta</small></span>
      </a>
      <nav aria-label="Navegación principal">{menu.map(([titulo,items])=><div key={titulo}>
        <p>{titulo}</p>
        {items.map(([ico,t,url])=><a key={url} href={"#/"+url} aria-current={seccion===url?"page":undefined}>
          <Icono id={ico}/>{t}{ico==="repaso"&&vencidas>0&&<b>{vencidas}</b>}
        </a>)}
      </div>)}</nav>
      <a className="avanceMenu" href="#/progreso"><span>Progreso del grado <strong>{Math.floor(100*hechos/TEMAS.length)} %</strong></span>
        <progress value={hechos} max={TEMAS.length}/>{hechos} de {TEMAS.length} fichas estudiadas
      </a>
    </aside>
  </>;
}
