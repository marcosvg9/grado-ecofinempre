import {textoCSV} from "../csv.js";
import React from "react";
import {fmt} from "../practica.js";

export function Ajuste({nombre,v,set,min,max,paso=1,unidad="%",d=paso<1?1:0}){
  return <label className="ajuste"><span>{nombre}</span><b>{fmt(v,d)} {unidad}</b>
    <input type="range" aria-label={nombre} aria-valuetext={fmt(v,d)+" "+unidad} min={min} max={max} step={paso} value={v} onChange={e=>set(+e.target.value)}/>
  </label>;
}
export function Datos({filas}){
  return <dl className="pares">{filas.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}
export function Lineas({a,b,leyenda,eje,marca,d=0}){
  const max=Math.max(...a,...b,0), min=Math.min(...a,...b,0);
  const x=i=>64+440*i/(a.length-1), y=v=>max===min?103.5:20+167*(max-v)/(max-min);
  return <figure className="curvas"><svg viewBox="0 0 530 228" role="img" aria-label={leyenda.join(" y ")+". "+eje.join(", ")}>
    {(max===min?[0]:[0,1,2,3,4]).map(i=>{
      const v=min+(max-min)*i/4;
      return <g key={i}><line x1="64" x2="504" y1={y(v)} y2={y(v)} stroke="#d7e3df"/><text x="54" textAnchor="end" y={y(v)+4}>{fmt(v,d)}</text></g>;
    })}
    <line x1="64" x2="504" y1={y(0)} y2={y(0)} stroke="#8ba7a0"/>
    {[a,b].map((p,j)=>p.length>0&&<g key={j} stroke={j?"#a25427":"#09695c"} fill="none">
      <polyline strokeWidth="3" strokeLinejoin="round" strokeDasharray={j?"7 4":undefined} points={p.map((v,i)=>x(i)+","+y(v)).join(" ")}/>
      {marca!=null&&<circle cx={x(marca)} cy={y(p[marca])} r="5" strokeWidth="3" fill="white"/>}
    </g>)}
    {marca!=null&&<line x1={x(marca)} x2={x(marca)} y1="13" y2="192" stroke="#10312b" strokeDasharray="2 4"/>}
    {eje.map((t,i)=><text key={t} textAnchor="middle" x={x(i*(a.length-1)/(eje.length-1))} y="211">{t}</text>)}
  </svg><figcaption><span>{leyenda[0]}</span>{leyenda[1]&&<span>{leyenda[1]}</span>}</figcaption></figure>;
}
export function Descargar({nombre,filas,children}){
  return <a className="descargaLab" download={nombre+".csv"}
    href={"data:text/csv;charset=utf-8,"+encodeURIComponent(textoCSV(filas))}>
    {children||"Descargar escenario en CSV ↓"}
  </a>;
}
