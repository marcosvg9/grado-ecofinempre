import React from "react";
import {Replica} from "./Seminario.jsx";
import {archivosProyecto,compararProyecto} from "../avanzado/comparacionEspecialidad.js";
import Ampliable from "./Ampliable.jsx";

const notas={
  sintetico:"Lee el primer número (RMSPE previo) y el cuarto (brecha media) de cada salida.",
  estructural:"Filtra H = 4 y variable = 1. Usa las columnas observado, sin_monetaria y monetaria.",
  desigualdad:"En la salida numérica toma el sexto valor (Gini final) y el octavo (S80/S20 final) de cada escenario. Las filas de percentiles siguen a los cinco grupos.",
  riesgo:"Los programas calculan todas las carteras. Filtra peso = 60 y nivel = 95. Para cada ventana toma total_excepciones y LR una sola vez. Se repiten en las 500 filas de sesión."
};
const n=v=>v.toLocaleString("es-ES",{maximumFractionDigits:4});
function Comparacion({datos,nombres}){
  const {filas,titulo,eje,inicio,unidad}=datos;
  const [indice,mover]=React.useState(Math.max(0,inicio));
  const f=filas[indice],riesgo=!!f.limites,ultimo=filas.length-1;
  const limite=riesgo?Math.ceil(Math.max(...filas.at(-1).y)/5)*5:100;
  const x=i=>48+520*i/ultimo,y=z=>222-z*198/limite;
  const colores=["#096958","#a34517"];
  const saltar=paso=>{
    for(let i=indice+paso;i>=0&&i<=ultimo;i+=paso)if(filas[i].distintas)return i;
    return -1;
  };
  const ant=saltar(-1),sig=saltar(1);
  const panel=<>
    <div className="espPares">{nombres.map((t,j)=><div key={t} style={{borderColor:colores[j]}}>
      <b>{t} · {n(f.y[j])} {unidad}</b>
      <small>{riesgo?"VaR del día · "+n(f.limites[j])+" %":"Antes · "+n(f.previos[j])+" %"}</small>
    </div>)}</div>
    <label>{eje} · {f.x}<input type="range" min="0" max={ultimo} value={indice} aria-valuetext={String(f.x)} onChange={ev=>mover(+ev.target.value)}/></label>
    {riesgo?<><p role="status">Pérdida diaria · {n(f.perdida)} % · {f.distintas?"Los modelos discrepan":f.perdida>f.limites[0]?"Ambos registran excepción":"Ninguno registra excepción"}</p>
      <div className="espFila"><button type="button" className="cta suave" disabled={ant<0} onClick={()=>mover(ant)}>← Discrepancia anterior</button>
      <button type="button" className="cta suave" disabled={sig<0} onClick={()=>mover(sig)}>Siguiente discrepancia →</button></div></>:
      <p role="status">Diferencia de cuota tras el reparto (raíz menos por persona) · {n(f.y[0]-f.y[1])} pp</p>}
  </>;
  return <figure className="espGraf">
    <figcaption>{titulo}</figcaption>
    <p>{riesgo?"Compara el recuento desde la sesión 1361. Salta a los días en que solo una ventana detecta una excepción.":"La diagonal indica igualdad. Cada curva ordena los hogares según su propia escala. Un mismo percentil puede reunir hogares distintos."}</p>
    <Ampliable titulo={titulo} panel={panel}>
      <svg viewBox="0 0 615 281" role="img" aria-label={titulo+" por "+eje+". Verde continuo para "+nombres[0]+", ocre discontinuo para "+nombres[1]}>
        {[0,1,2,3,4].map(k=>{
          const i=Math.round(ultimo*k/4),v=limite*k/4;
          return <g key={k}><path d={"M48 "+y(v)+"H568"} stroke="#b3c9c4"/>
            <text x="41" y={y(v)+5} textAnchor="end">{n(v)}</text>
            <text x={x(i)} y="246" textAnchor="middle">{filas[i].x}</text></g>;
        })}
        <text x="308" y="273" textAnchor="middle">{eje}</text>
        {!riesgo&&<path d="M48 222L568 24" stroke="#829790" strokeDasharray="4 4"/>}
        <path d={"M"+x(indice)+" 14V223"} stroke="#334741"/>
        {colores.map((c,j)=><g key={c} stroke={c} strokeWidth="2.8" fill="none">
          <path strokeDasharray={j?"6 4":undefined} d={filas.map((r,i)=>(i?(riesgo?"H":"L"):"M")+x(i)+(i&&riesgo?"V":" ")+y(r.y[j])).join(" ")}/>
          <circle cx={x(indice)} cy={y(f.y[j])} r={j?4:7} fill="white"/>
        </g>)}
      </svg>
    </Ampliable>
    {panel}
  </figure>;
}
export default function ReplicaProyecto({proyecto}){
  const [indice,seleccionar]=React.useState(0);
  const {lab,disenos,nombres}=proyecto;
  const datos=React.useMemo(()=>compararProyecto(proyecto),[proyecto]);
  const archivos=React.useMemo(()=>archivosProyecto(lab,disenos[indice]),[indice,lab,disenos]);
  return <>
    {datos&&<Comparacion datos={datos} nombres={nombres}/>}
    <details className="espReplica">
      <summary>Replicar los dos escenarios en R y Python</summary>
      <p>{notas[lab]}</p>
      {lab!=="riesgo"&&<label>Escenario <select value={indice} onChange={ev=>seleccionar(+ev.target.value)}>{nombres.map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label>}
      <Replica key={indice} archivos={archivos} nombre={lab==="riesgo"?"auditoria-var":lab+"-"+(indice+1)} bloque={null}/>
    </details>
  </>;
}
