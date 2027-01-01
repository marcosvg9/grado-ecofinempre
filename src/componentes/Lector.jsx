import React,{useEffect,useLayoutEffect,useRef,useState} from "react";
import {tonos,cuerpos,ubicacion,recuperarLectura,guardarLectura} from "../lectura.js";
import "./lector.css";

const useDisposicion=typeof window==="undefined"?React.useEffect:useLayoutEffect;

export function useLector(ficha){
  const [foco,cambiarFoco]=useState(false);
  const [{opciones:inicio,marca}]=useState(()=>recuperarLectura(ficha.codigo,ficha.secciones.length));
  const [opciones,cambiar]=useState(inicio);
  const nav=useRef(null),ancla=useRef(null),lectura=useRef(null);
  // Mantener a la vista el mismo párrafo al cambiar el ancho o el cuerpo.
  function recordar(){
    const y=nav.current.getBoundingClientRect().bottom+16;
    if(y>=window.innerHeight)return;
    const elemento=Array.from(lectura.current.querySelectorAll(".seccion > *")).find(el=>el.getBoundingClientRect().bottom>y);
    if(elemento&&elemento.getBoundingClientRect().top<=y+48)ancla.current=[elemento,elemento.getBoundingClientRect().top-y];
  }
  function modo(activo,indice){
    if(indice!=null)ancla.current=[document.getElementById("seccion-"+indice),0];
    else recordar();
    cambiarFoco(activo);
  }
  useDisposicion(()=>{
    if(!ancla.current)return;
    const [el,dy]=ancla.current;
    ancla.current=null;
    if(el)window.scrollBy(0,el.getBoundingClientRect().top-nav.current.offsetHeight-16-dy);
  },[foco,opciones]);
  useEffect(()=>{
    if(!foco)return;
    const salir=e=>{
      if(e.key==="Escape"&&!e.defaultPrevented&&!document.querySelector("dialog[open]"))modo(false);
    };
    window.addEventListener("keydown",salir);
    return ()=>window.removeEventListener("keydown",salir);
  },[foco]);
  const estilo=foco&&opciones.cuerpo!=="Auto"?{"--cuerpo":opciones.cuerpo+"px"}:undefined;
  const props={ref:lectura,"data-tono":foco?opciones.tono:undefined,"data-libro":foco&&opciones.libro,style:estilo};
  return {foco,modo,marca,opciones,nav,props,actualizar:ajustes=>{
    recordar();
    cambiar({...opciones,...ajustes});
  }};
}

export function GuiaLectura({lector,ficha,saltar,children}){
  const {foco,modo,opciones,actualizar,nav}=lector;
  const [actual,situar]=useState(-1);
  const ajustes=useRef(null);
  useEffect(()=>{
    const nodos=ficha.secciones.map((_,i)=>document.getElementById("seccion-"+i));
    const barra=nav.current;
    let id;
    function medir(){
      id=null;
      const tope=barra.offsetHeight+55;
      const final=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;
      situar(ubicacion(nodos.map(s=>s.getBoundingClientRect().top),tope,final));
    }
    function actualizarPosicion(){if(id==null)id=requestAnimationFrame(medir);}
    const observador=new ResizeObserver(actualizarPosicion);
    medir();
    observador.observe(barra.parentElement);
    window.addEventListener("scroll",actualizarPosicion,{passive:true});
    return ()=>{
      observador.disconnect();
      window.removeEventListener("scroll",actualizarPosicion);
      cancelAnimationFrame(id);
    };
  },[ficha]);
  useEffect(()=>{
    if(foco)guardarLectura(ficha.codigo,opciones,actual);
  },[opciones,foco,actual,ficha.codigo]);
  const total=ficha.secciones.length;
  return <nav className="pasosFicha guiaLectura" aria-label="Guía de lectura" ref={nav}>
    <select aria-label="Índice de la ficha" value={actual<0?"":actual} onChange={e=>saltar(+e.target.value)}>
      <option value="" disabled>Índice de la ficha</option>
      {ficha.secciones.map((s,i)=><option key={i} value={i}>{i+1}/{total} · {s.atajo&&s.atajo!==s.titulo?s.atajo+" · ":""}{s.titulo}</option>)}
    </select>
    {foco&&<button type="button" className="tipografia" aria-label="Ajustes de lectura" aria-haspopup="dialog" onClick={()=>ajustes.current.showModal()}>Aa</button>}
    <button className="focoFicha" aria-pressed={foco} onClick={()=>modo(!foco)}
      title={foco?"Salir del modo estudio (Esc)":"Lectura inmersiva con tamaño de texto y fondo personalizables"}>{foco?"Salir":"Modo estudio"}</button>
    {!foco&&children}
    <div aria-hidden="true" className="avanceLectura"><i style={{width:100*(actual+1)/total+"%"}}/></div>
    {foco&&<dialog className="tiposLectura" ref={ajustes} aria-label="Ajustes de lectura"
      onKeyDown={e=>{if(e.key==="Escape")e.stopPropagation();}}>
      <h2>Lectura inmersiva</h2>
      <fieldset><legend>Tamaño del texto</legend>
        {cuerpos.map(n=><button key={n} aria-pressed={opciones.cuerpo===n} onClick={()=>actualizar({cuerpo:n})}>{n}</button>)}
      </fieldset>
      <fieldset><legend>Tipografía</legend>
        {["Libro","Pantalla"].map((n,i)=><button key={n} aria-pressed={opciones.libro===!i} onClick={()=>actualizar({libro:!i})}>{n}</button>)}
      </fieldset>
      <fieldset><legend>Fondo</legend>
        {tonos.map(n=><button key={n} aria-pressed={opciones.tono===n} onClick={()=>actualizar({tono:n})}>{n}</button>)}
      </fieldset>
      <p className="muestraLectura">{ficha.titulo}</p>
      <p>Auto respeta el tamaño de letra del campus. Este navegador recuerda tus ajustes y el último apartado que visitas en modo estudio.</p>
      <button className="finLectura" onClick={()=>ajustes.current.close()}>Volver a la ficha</button>
    </dialog>}
  </nav>;
}
