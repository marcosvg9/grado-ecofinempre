import Ampliable from "./Ampliable.jsx";
import React from "react";
import {fmt} from "../practica.js";
import "./impulsoMonetario.css";

const colores=["#176d60","#bd612b","#415990"];
const etiquetas=["Paro","Industria","Tipo"];
const marcas=[1,6,12,18,24];
export default function ImpulsoMonetario({r,config,cambiar}){
  const H=config[5],i=H-1,seleccion=r.serie[i];
  const mover=h=>cambiar([...config.slice(0,5),h].join("|"));
  const v=r.serie.flatMap((f,k)=>[f.lo,f.ir,f.hi,r.otra[k].ir]);
  const top=Math.max(0,...v),bottom=Math.min(0,...v);
  const x=k=>65+21*k,y=z=>18+158*(top-z)/(top-bottom||1);
  // Una cota casi nula no debe solaparse con la etiqueta de referencia.
  const marcasY=[0,...[top,bottom].filter(z=>Math.abs(y(z)-y(0))>=26)];
  const linea=p=>r.serie.map((f,k)=>x(k)+","+y(p(f,k)));
  const puntos=linea(f=>f.lo).concat(linea(f=>f.hi).reverse()).join(" ");
  const nombres=[...r.etiquetas,"Banda del 90 %"];
  const clave=<div className="impClave">{nombres.map(t=><span key={t}>{t}</span>)}</div>;
  const cuotas=<div className="impCuotas">
      {etiquetas.map((t,j)=><span key={t}><i style={{background:colores[j]}}/>{t} · {fmt(seleccion.partes[j])} %</span>)}
    </div>;
  const aviso=<small>Cada columna suma el 100 %. El cursor actualiza ambos gráficos y el escenario del cuaderno. Al cambiarlo se reinician tus cálculos y la autoevaluación.</small>;
  const cursor=<label>Horizonte · H = {H}{H===1?" (impacto)":""}
      <input type="range" min="1" max="24" value={H} onChange={e=>mover(+e.target.value)}/>
    </label>;
  const control=<>{cursor}<output aria-live="polite">
      <strong>{r.etiquetas[0]} · {fmt(seleccion.ir,4)}</strong>
      <span>{r.etiquetas[1]} · {fmt(r.otra[i].ir,4)}</span>
      <span>Banda · [{fmt(seleccion.lo,4)} a {fmt(seleccion.hi,4)}]</span>
    </output></>;
  return <figure className="impMon">
    <figcaption>{etiquetas[config[4]]} · respuesta en {r.unidadRespuesta}</figcaption>
    {clave}
    <Ampliable titulo={"Respuesta al impulso · "+etiquetas[config[4]]} panel={<>{clave}{control}{aviso}</>}>
      <svg viewBox="-22 0 610 210" role="img" aria-label="Respuesta a la perturbación en ambos órdenes. Usa el control de horizonte para leer los valores.">
      <polygon fill="#c6e3da" points={puntos}/>
      {marcasY.map(z=><g key={z}>
        <path d={"M60 "+y(z)+" H579"} stroke={z===0?"#49645b":"#b3c9c4"} strokeDasharray={z===0?"":"3 4"}/>
        <text x="54" y={y(z)+5} textAnchor="end">{fmt(z,2)}</text>
      </g>)}
      <path d={"M"+x(i)+" 10v171"} stroke="#435c54"/>
      {[r.serie,r.otra].map((s,j)=><g key={j} stroke={colores[j]} strokeWidth="3" fill="none">
        <polyline strokeDasharray={j?"6 4":undefined} points={linea((_,k)=>s[k].ir).join(" ")}/>
        <circle cx={x(i)} cy={y(s[i].ir)} r="5" fill="white"/>
      </g>)}
      {marcas.map(h=><text key={h} x={x(h-1)} y="202" textAnchor="middle">{h}</text>)}
    </svg>
    </Ampliable>
    {control}
    <h3>Origen de la varianza del error</h3>
    {cuotas}
    <Ampliable titulo={"Varianza del error · "+etiquetas[config[4]]} panel={<>{cursor}{cuotas}{aviso}</>}>
      <svg viewBox="-22 0 610 141" role="img" aria-label="Cada columna suma el cien por cien de la varianza del error en ese horizonte.">
      <text x="54" y="20" textAnchor="end">100 %</text>
      <text x="54" y="111" textAnchor="end">0 %</text>
      {r.serie.map(({partes},k)=><g key={k} opacity={i===k?1:.72}>
        {partes.map((p,j)=><rect key={j} fill={colores[j]} width="18" x={x(k)-9} y={110-partes.slice(0,j+1).reduce((a,b)=>a+b,0)} height={p}/>)}
        {i===k&&<rect fill="none" stroke="#132e28" strokeWidth="2" x={x(k)-10} y="8" width="20" height="104"/>}
      </g>)}
      {marcas.map(h=><text key={h} x={x(h-1)} y="134" textAnchor="middle">{h}</text>)}
    </svg>
    </Ampliable>
    {aviso}
  </figure>;
}
