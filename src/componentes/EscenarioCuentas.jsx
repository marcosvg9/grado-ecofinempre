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
    {modelo.balance&&<BalanceContrato tabla={modelo.balance(x)}/>}
    <button className="botonMini" type="button" onClick={()=>cambiar(modelo.inicio)}>{modelo.subasta?"Restablecer tope":"Restablecer ejemplo"}</button>
    {modelo.subasta&&<Puja subasta={modelo.subasta} tope={x}/>}
  </div>;
}

function Puja({subasta,tope}){
  const {operadores,costes,comparar}=subasta;
  const [i,elegir]=useState(0);
  const [oferta,ofertar]=useState(costes[0]);
  const {umbral,gana,sincera,segundo,primero}=comparar(tope,i,oferta);
  return <section className="ensayoPuja">
    <h3>Ahora pujas tú</h3>
    <p>Elige tu origen. Los rivales mantienen las ofertas de la tabla y los empates se resuelven por orden de fila. Este ensayo conserva el tope de arriba y compara ambos mecanismos con las mismas pujas.</p>
    <div role="group" aria-label="Tu empresa de transporte" className="accionesTaller">
      {operadores.map((nombre,j)=><button type="button" key={nombre} className="botonMini"
        aria-pressed={i===j} onClick={()=>{elegir(j);ofertar(costes[j]);}}>{nombre}</button>)}
    </div>
    <p>Tu coste es <b>{costes[i]} €</b>. El precio crítico es <b>{umbral} €</b>.</p>
    <label>Tu oferta desde {operadores[i]} · <b>{oferta} €</b>
      <input type="range" min="0" max="2000" value={oferta} aria-valuetext={oferta+" euros"}
        onChange={e=>ofertar(+e.target.value)}/>
    </label>
    <div className="accionesTaller">
      <button type="button" className="botonMini" onClick={()=>ofertar(costes[i])}>Declarar mi coste</button>
      <button type="button" className="botonMini" disabled={umbral===0} onClick={()=>ofertar(umbral-1)}>Pedir un euro menos que el umbral</button>
      <button type="button" className="botonMini" onClick={()=>ofertar(umbral+1)}>Superar el umbral en un euro</button>
    </div>
    <BalanceContrato tabla={{titulo:"Tu resultado con la oferta elegida · euros",cab:["Regla","Cobro","Beneficio"],
      filas:[["Primer precio",gana?oferta:0,primero],["Segundo precio",gana?umbral:0,segundo]]}}/>
    <p role="status">{gana?"Te adjudican la entrega. ":"No te adjudican la entrega. "}
      Tu beneficio con segundo precio es de {segundo} €. Declarar tu coste te daría {sincera} €.
      {sincera>segundo?" Tu oferta te cuesta "+(sincera-segundo)+" € frente a declarar tu coste.":" Tu oferta iguala el beneficio de declarar tu coste."}</p>
    <small>En primer precio los rivales también podrían adaptar sus ofertas. Esta comparación mantiene sus cifras fijas para aislar el efecto de la regla de pago.</small>
  </section>;
}

function BalanceContrato({tabla}){
  return <div className="tablaCaja" role="region" aria-label={tabla.titulo} tabIndex={0}>
    <table className="tabla">
      <caption>{tabla.titulo}</caption>
      <thead><tr>{tabla.cab.map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
      <tbody>{tabla.filas.map(([nombre,...valores])=><tr key={nombre}>
        <th scope="row">{nombre}</th>
        {valores.map((v,i)=><td key={tabla.cab[i+1]}>{typeof v==="number"?numero(v):v}</td>)}
      </tr>)}</tbody>
    </table>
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

const indicadores={"21.12":1,"2.16":1,"2.17":1,"4.16":1,"4.17":1,"9.14":1,"9.16":1,"9.17":1,"3.14":1,"3.15":1,"9.12":1,"9.13":1,"10.15":1,"4.12":1,"3.12":1,"3.13":1,"13.11":2};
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
