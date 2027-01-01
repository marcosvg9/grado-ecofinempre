import React,{useLayoutEffect,useRef,useState} from "react";
import {centroNuevo,escalas,zoomInicial} from "../lectura.js";
import "./ampliable.css";

const useDisposicion=typeof window==="undefined"?React.useEffect:useLayoutEffect;

// Los estados del modelo viven en el padre. Al mover la figura al diálogo
// solo existe una copia de sus marcadores, ejes y controles en el documento.
export default function Ampliable({titulo,children,panel}){
  const [zoom,escala]=useState(null);
  const abierto=zoom!==null,indice=escalas.indexOf(zoom);
  const visor=useRef(null),caja=useRef(null),hueco=useRef(null),previo=useRef(null);
  const id=React.useId();
  function abrir(){
    hueco.current.style.height=hueco.current.getBoundingClientRect().height+"px";
    visor.current.showModal();
    escala(zoomInicial(window.innerWidth));
  }
  function ampliar(n){
    const c=caja.current;
    previo.current=[c.scrollLeft,c.scrollTop,c.scrollWidth,c.scrollHeight];
    escala(n);
  }
  useDisposicion(()=>{
    if(!abierto){
      hueco.current.style.height="";
      return;
    }
    const c=caja.current;
    if(previo.current){
      const [x,y,w,h]=previo.current;
      c.scrollLeft=centroNuevo(x,c.clientWidth,w,c.scrollWidth);
      c.scrollTop=centroNuevo(y,c.clientHeight,h,c.scrollHeight);
      previo.current=null;
    }else{
      c.scrollLeft=0;
      c.scrollTop=0;
    }
  },[zoom]);
  const contenido=typeof children==="function"?children(abierto):children;
  return <>
    <div className="graficoEnLinea" ref={hueco}>{!abierto&&contenido}</div>
    <button className="abrirVisor" type="button" aria-haspopup="dialog" aria-label={"Ampliar gráfico · "+titulo} onClick={abrir}>
      <i aria-hidden="true"/> Ampliar gráfico
    </button>
    <dialog className="visorGrafico" ref={visor} aria-labelledby={id} onClose={()=>escala(null)}
      onKeyDown={e=>{if(e.key==="Escape")e.stopPropagation();}}>
      <div className="barraVisor">
        <strong id={id}>{titulo}</strong>
        <div>
          <button type="button" aria-label="Reducir gráfico" disabled={indice<=0} onClick={()=>ampliar(escalas[indice-1])}>−</button>
          <b aria-live="polite">{zoom} %</b>
          <button type="button" aria-label="Acercar gráfico" disabled={indice===escalas.length-1} onClick={()=>ampliar(escalas[indice+1])}>+</button>
          <button type="button" disabled={zoom===100} onClick={()=>ampliar(100)}>Ajustar</button>
          <button type="button" className="cerrarVisor" onClick={()=>visor.current.close()}>Cerrar</button>
        </div>
      </div>
      <div className="lienzoVisor" ref={caja} tabIndex={0} role="region" aria-label="Gráfico ampliado. Desplázate con el dedo o las flechas.">
        <div style={{width:zoom+"%"}}>{abierto&&contenido}</div>
      </div>
      {abierto&&panel&&<div className="controlesVisor">{panel}</div>}
    </dialog>
  </>;
}
