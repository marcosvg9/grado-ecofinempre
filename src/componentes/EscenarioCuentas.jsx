import {modelos4} from "../avanzado/metodos4.js";
import React, {useState} from "react";
import {escenarios} from "../avanzado/escenarios10.js";
import {modelos} from "../avanzado/escenariosUniversidad.js";

export default function EscenarioCuentas({nombre,modeloSEC,variantes}){
  if(variantes)return <Escenarios key={nombre} nombre={nombre} variantes={variantes}/>;
  return <Simulacion key={nombre} nombre={nombre} modelo={modeloSEC ?? escenarios[nombre] ?? modelos[nombre] ?? modelos4[nombre]} />;
}

function Escenarios({nombre,variantes}){
  const [indice,elegir]=useState(0);
  return <>
    <div className="accionesTaller" role="group" aria-label="Base de la simulación">
      {variantes.map(({caso},i)=><button type="button" className="botonMini" key={caso}
        aria-pressed={i===indice} onClick={()=>elegir(i)}>{caso}</button>)}
    </div>
    <Simulacion key={indice} modelo={variantes[indice]} nombre={nombre}/>
  </>;
}

function Simulacion({modelo,nombre}){
  const decimales=nombre==="3.13"?3:2;
  const unidad=modelo.unidad ?? "%";
  const [x,cambiar]=useState(modelo.inicio);
  return <div className="seminario simulacionCuentas">
    <strong>Simulación con datos didácticos</strong>
    <p className="parrafo">{modelo.texto}</p>
    <label>{modelo.control} · <b>{x} {unidad}</b>
      <input type="range" min={modelo.min} max={modelo.max} value={x} aria-valuetext={x+" "+unidad}
        onChange={e=>cambiar(Number(e.target.value))}/>
    </label>
    {nombre==="12.11" ? <Matriz bonos={x}/> :
      (modelos[nombre] || modelos4[nombre] || modelo.esSEC) && <Curva modelo={modelo} unidad={unidad} x={x} indice={indicadores[nombre] ?? 0}/>}
    <div aria-live="polite">
      <dl>{modelo.calcular(x).map((v,i)=><div key={i}>
        <dt>{modelo.etiquetas[i]}</dt>
        <dd>{(Math.abs(v)<1e-10?0:v).toLocaleString("es-ES",{minimumFractionDigits:decimales,maximumFractionDigits:decimales})}</dd>
      </div>)}</dl>
      <p className="parrafo">{modelo.interpretar(x)}</p>
    </div>
    <button className="botonMini" type="button" onClick={()=>cambiar(modelo.inicio)}>Restablecer ejemplo</button>
  </div>;
}

function Matriz({bonos}){
  const depositos=100-bonos;
  return <div className="tablaCaja">
    <table className="tabla">
      <caption>Acreedor en filas y deudor en columnas · millones de euros</caption>
      <thead><tr><th scope="col">Sector</th><th scope="col">Hogares</th><th scope="col">Banca</th><th scope="col">Empresas</th><th scope="col">Activos</th></tr></thead>
      <tbody>
        <tr><th scope="row">Hogares</th><td>0</td><td>{depositos}</td><td>{bonos}</td><td>100</td></tr>
        <tr><th scope="row">Banca</th><td>0</td><td>0</td><td>{depositos}</td><td>{depositos}</td></tr>
        <tr><th scope="row">Empresas</th><td>0</td><td>0</td><td>0</td><td>0</td></tr>
      </tbody>
      <tfoot><tr><th scope="row">Pasivos</th><td>0</td><td>{depositos}</td><td>100</td><td>{100+depositos}</td></tr></tfoot>
    </table>
  </div>;
}

const indicadores={"4.16":1,"4.17":1,"9.14":1,"9.16":1,"9.17":1,"3.14":1,"3.15":1,"9.12":1,"9.13":1,"10.15":1,"4.12":1,"3.12":1,"3.13":1,"13.11":2};
const numero=n=>n.toLocaleString("es-ES",{maximumFractionDigits:2});
const eje=n=>Math.abs(n)>=100000?n.toLocaleString("es-ES",{notation:"compact",maximumFractionDigits:1}):numero(n);
function Curva({modelo,unidad,x,indice}){
  const {min,max,calcular,control,etiquetas}=modelo;
  const serie=React.useMemo(()=>{
    const puntos=Array.from({length:max-min+1},(_,i)=>calcular(min+i)[indice]);
    const bajo=Math.min(...puntos),alto=Math.max(...puntos);
    const X=t=>58+284*(t-min)/(max-min);
    const Y=v=>alto===bajo?66:15+102*(alto-v)/(alto-bajo);
    const linea=puntos.map((v,i)=>X(min+i)+","+Y(v)).join(" ");
    return {bajo,alto,X,Y,linea};
  },[min,max,calcular,indice]);
  const {bajo,alto,X,Y,linea}=serie;
  const y=calcular(x)[indice];
  return <figure className="curvaCurso">
    <figcaption>{etiquetas[indice]} según {control.toLowerCase()}</figcaption>
    <svg viewBox="0 0 355 149" role="img" aria-label={etiquetas[indice]+" para "+x+" "+unidad+" · "+numero(y)}>
      {(alto===bajo?[alto]:[alto,bajo]).map(v=><g key={v}>
        <text x="50" y={Y(v)+4} textAnchor="end">{eje(v)}</text>
        <path d={"M58 "+Y(v)+" H342"} stroke="currentColor" opacity=".28"/>
      </g>)}
      {bajo<0 && alto>0 && <path d={"M58 "+Y(0)+" H342"} stroke="currentColor" strokeDasharray="4 4"/>}
      <polyline points={linea} fill="none" stroke="var(--acento)" strokeWidth="2.6"/>
      <path d={"M"+X(x)+" 117 V"+Y(y)} stroke="currentColor" strokeDasharray="3 3"/>
      <circle cx={X(x)} cy={Y(y)} r="5" fill="var(--tinta)" stroke="var(--papel)" strokeWidth="1.5"/>
      <text x="58" y="139">{min} {unidad}</text>
      <text x="342" y="139" textAnchor="end">{max} {unidad}</text>
    </svg>
  </figure>;
}
