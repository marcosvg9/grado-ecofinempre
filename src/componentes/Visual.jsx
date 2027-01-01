import Ampliable from "./Ampliable.jsx";
import React,{useEffect,useState} from "react";
import {episodios,calcular,formato} from "../multimedia.js";

const verde="#096957",ocre="#ae5724",gris="#748884";
const ejes={
  "1.02":[[0,25,50,75,100],[10,15,20,25,30,35],"Entradas","Precio (€)","Demanda","Oferta"],
  "3.05":[[1400,1550,1700,1850,2000],[-1,0,1,2,3,4,5],"Renta (M€)","Interés (%)","IS · bienes","LM · dinero"],
  "4.05":[[1,2,3,4,5],[-500,0,500,1000,1500,2000],"Horas de promoción","Ventas (€)","Recta estimada","Residuo"],
  "10.09":[[0,.25,.5,.75,1],[85,90,95,100,105,110,115],"Fracción del cambio","Índice · base 100","Coste por hora","Productividad","Coste por pieza"],
  "15.09":[[1,2,3,4,5,6,7,8,9,10,11,12],[-4,-2,0,2,4],"Trimestre","Ajuste (M€)","Denton","Uniforme"]
};
const escala=(ticks,a,b)=>z=>a+(b-a)*(z-ticks[0])/(ticks.at(-1)-ticks[0]);
// Comparación en una escala común por magnitud, con cero visible incluso si cambia el signo.
function Comparacion({codigo,m}){
  const f=episodios[codigo],ref=calcular(codigo,f.base).datos;
  const extremos=f.controles.map(([,min,max])=>[min,max]);
  const limites=extremos[0].flatMap(a=>extremos[1].map(b=>calcular(codigo,[a,b]).datos));
  return <div className="mmComparar">
    <div className="mmLeyenda"><span>○ Referencia</span><span>● Escenario</span></div>
    {m.datos.map(([nombre,valor,u],i)=>{
      const base=ref[i][1],valores=limites.map(t=>t[i][1]);
      // Los empates pueden tener su máximo en el interior del dominio.
      const porcentaje=codigo==="4.03"&&u==="%";
      const min=porcentaje?0:Math.min(0,...valores),max=porcentaje?100:Math.max(0,...valores);
      const x=v=>100*(v-min)/(max-min||1);
      return <div key={nombre} className="mmMagnitud">
        <div className="mmFila"><b>{nombre}</b><span>{formato(base)} → <strong>{formato(valor)} {u}</strong></span></div>
        <div className="mmEscala" aria-hidden="true">
          <i style={{left:x(0)+"%"}}/>
          <span style={{left:Math.min(x(0),x(valor))+"%",width:Math.abs(x(valor)-x(0))+"%",background:valor<0?ocre:verde}}/>
          <b style={{left:x(base)+"%"}}/>
        </div>
      </div>;
    })}
    <small>Cada fila tiene su propia escala. El círculo marca el valor inicial.</small>
  </div>;
}
function Grafico({codigo,valores,m}){
  const recorte=React.useId();
  if(!ejes[codigo])return <Comparacion codigo={codigo} m={m}/>;
  const [xt,yt,xlabel,ylabel,...leyenda]=ejes[codigo];
  const [a,b]=valores,x=escala(xt,57,446),y=escala(yt,210,29);
  const linea=(p,q,r,s,color=gris,discontinua=false)=> <line x1={x(p)} y1={y(q)} x2={x(r)} y2={y(s)} stroke={color} strokeWidth={discontinua?1.6:3} strokeDasharray={discontinua?"5 4":undefined}/>;
  const punto=(p,q,color=verde)=> <circle cx={x(p)} cy={y(q)} r={5} fill={color} stroke="white" strokeWidth="1.6"/>;
  const curva=(serie,color,discontinua=false)=><polyline fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeDasharray={discontinua?"6 4":undefined} points={serie.map(([u,v])=>[x(u),y(v)].join(",")).join(" ")}/>;
  const guia=(p,q)=><>{linea(xt[0],q,p,q,gris,true)}{linea(p,yt[0],p,q,gris,true)}{punto(p,q,"#16312d")}</>;
  const fracciones=Array.from({length:51},(_,i)=>i/50);
  return <>
    <div className="mmLeyenda">{leyenda.map((nombre,i)=><span key={nombre} style={{color:[verde,ocre,"#364573"][i]}}>● {nombre}</span>)}</div>
    <svg className="mmGrafico" viewBox="0 0 472 265" role="img" aria-label={ylabel+" según "+xlabel+". "+m.datos.map(([k,v,u])=>k+" "+formato(v)+" "+u).join(". ")}>
      <defs><clipPath id={recorte}><rect x="50" y="23" width="403" height="194"/></clipPath></defs>
      <text x="12" y="15">{ylabel}</text>
      {yt.map(v=><g key={v}><line x1="57" x2="446" y1={y(v)} y2={y(v)} stroke={v===0?"#9daea7":"#dce4dd"}/><text x="48" y={y(v)+5} textAnchor="end">{v}</text></g>)}
      {xt.map(v=><text key={v} x={x(v)} y="231" textAnchor="middle">{codigo==="10.09"?v*100+"%":v}</text>)}
      <text x="252" y="257" textAnchor="middle">{xlabel}</text>
      <g clipPath={"url(#"+recorte+")"}>
        {codigo==="1.02"&&<>
          {linea(b-70,35,b-20,10,verde)}{linea(10,10,85,35,ocre)}
          {linea(0,a,100,a,gris,true)}{punto(m.cantidadLibre,m.equilibrio,"#173b32")}
          {m.escasez>0&&<>{linea(m.vendida,a,m.solicitada,a,"#354574")}{punto(m.vendida,a,ocre)}{punto(m.solicitada,a)}</>}
        </>}
        {codigo==="3.05"&&<>
          {linea(1550,5,1850,-1,gris,true)}{linea(1400,-1,2000,5,gris,true)}
          {linea(m.intercepto-250,5,m.intercepto+50,-1,verde)}
          {linea(2*b-100,-1,2*b+500,5,ocre)}{punto(1700,2,gris)}{guia(m.renta,m.tipo)}
        </>}
        {codigo==="4.05"&&<>
          {linea(1,200,5,1000,gris,true)}{linea(1,m.estimar(1),5,m.estimar(5),verde)}
          {m.ventas.map((v,i)=><g key={i}>{linea(i+1,v,i+1,m.estimar(i+1),ocre)}{punto(i+1,v,i===4?ocre:verde)}</g>)}
        </>}
        {codigo==="10.09"&&<>
          {linea(0,100,1,100,gris,true)}{linea(0,100,1,100+a,verde)}{linea(0,100,1,100+b,ocre)}
          {curva(fracciones.map(t=>[t,100*(100+t*a)/(100+t*b)]),"#364573",true)}
          {punto(1,100+a)}{punto(1,100+b,ocre)}{punto(1,100+m.tasa,"#364573")}
        </>}
        {codigo==="15.09"&&<>
          {[4.5,8.5].map(v=><g key={v}>{linea(v,-4,v,4,gris,true)}</g>)}
          {curva(m.uniforme.map((v,i)=>[i+1,v]),ocre,true)}
          {curva(m.ajuste.map((v,i)=>[i+1,v]),verde)}
          {m.ajuste.map((v,i)=><g key={i}>{punto(i+1,v)}</g>)}
        </>}
      </g>
    </svg>
  </>;
}

export default function Visual({codigo,escena}){
  const ficha=episodios[codigo];
  const [objetivo,cambiar]=useState(ficha.escenas[escena]||ficha.fin),[paso,mover]=useState(1),[activo,animar]=useState(false);
  useEffect(()=>{
    if(!activo)return;
    const inicio=performance.now()-paso*6000;
    let id;
    const cuadro=t=>{
      const v=Math.max(0,Math.min(1,(t-inicio)/6000));
      mover(v);
      if(v<1)id=requestAnimationFrame(cuadro);
      else animar(false);
    };
    id=requestAnimationFrame(cuadro);
    return ()=>cancelAnimationFrame(id);
  },[activo]);
  const valores=ficha.base.map((v,i)=>{
    const valor=v+(objetivo[i]-v)*paso;
    return (codigo==="10.15"&&i===0)||codigo==="15.03"?Math.round(valor):valor;
  });
  const m=calcular(codigo,valores);
  const ir=t=>{animar(false);mover(t);};
  const alternar=()=>{
    if(!activo&&objetivo.every((v,i)=>v===ficha.base[i]))cambiar(ficha.fin);
    if(paso===1)mover(0);
    animar(!activo);
  };
  const controles=<>
    {ejes[codigo]&&<div className="mmDatos">{m.datos.map(([k,v,u])=><div key={k}><small>{k}</small><strong>{formato(v)} <small>{u}</small></strong></div>)}</div>}
    <div className="mmVisualMandos">
    <div className="mmFila mmPasos">
      <button onClick={()=>ir(Math.max(0,paso-.25))} disabled={paso===0}>−25 %</button>
      <button onClick={alternar}>{activo?"Pausar":paso===1?"Animar cambio":"Continuar"}</button>
      <button onClick={()=>ir(Math.min(1,paso+.25))} disabled={paso===1}>+25 %</button>
    </div>
    <label>Avance del cambio <b>{Math.round(paso*100)} %</b>
      <input type="range" min="0" max="100" step="1" value={Math.round(paso*100)} onChange={e=>ir(+e.target.value/100)}/>
    </label>
    {ficha.controles.map(([titulo,min,max,step,u],i)=><label key={titulo}>{titulo} <b>{formato(objetivo[i])} {u}</b>
      <input type="range" min={min} max={max} step={step} value={objetivo[i]} onChange={e=>{ir(1);cambiar(objetivo.map((v,j)=>j===i?+e.target.value:v));}}/>
    </label>)}
    </div>
  </>;
  return <section className="mmPapel mmVisual">
    <h2>Explora el modelo</h2>
    <p>{ficha.reto}</p>
    <Ampliable titulo={ficha.titulo} panel={controles}>
      <Grafico {...{codigo,valores,m}}/>
    </Ampliable>
    {controles}
    <div className="mmFila"><button onClick={()=>{ir(1);cambiar(ficha.fin);}}>Restaurar ejemplo</button><small>Escenario didáctico</small></div>
    <details><summary>Supuestos y cálculo</summary><p>{ficha.reglas}</p>
      {codigo==="15.09"&&<p>Sumas ajustadas por año · {[0,4,8].map(i=>formato(400+m.ajuste.slice(i,i+4).reduce((s,z)=>s+z,0))).join(" · ")} M€</p>}
    </details>
  </section>;
}
