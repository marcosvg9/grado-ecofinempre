import Ampliable from "./Ampliable.jsx";
import React from "react";
import {ecuacion,paneles,cortes} from "../disenoEstadistico.js";
import {fmt} from "../avanzado/comun.js";
import "./mesaEstadistica.css";

export function GuardarMesa({r,config,guardar,cambiar}){
 const formula=c=>{const [y,...x]=ecuacion(c);return y+" ~ "+x.join(" + ")};
 const igual=r.guardado?.join("|")===config.join("|");
 return <section className="mesGuardado" aria-label="Comparador de modelos">
   <small>Modelo actual · {paneles[config[0]][0]}</small>
   <strong>{formula(config)}</strong>
   {r.guardado&&<p><b>A · </b>{formula(r.guardado)} · {r.guardado[0]===2?"Años":"Meses"} de reserva · {cortes(r.guardado[0])[r.guardado[7]]}</p>}
   <div><button className="boton" disabled={igual} onClick={()=>guardar(config.join("|"))}>{r.guardado?"Sustituir modelo A":"Guardar como modelo A"}</button>
   {r.guardado&&<button className="boton" disabled={igual} onClick={()=>cambiar(r.guardado.join("|"))}>Recuperar A</button>}</div>
   <p role="status">{r.comparacion}</p>
 </section>;
}
export function GraficoMesa({r}){
 const [modo,elegir]=React.useState(0),[i,ver]=React.useState(0);
 const filas=r.mesa.prueba;
 const nombres=modo?["Error actual",...r.a?["Error A"]:[]]:["Observado","Actual",...r.a?["Modelo A"]:[]];
 const valores=filas.map((f,j)=>[...modo?[f[3]]:[f[1],f[2]],...r.a?[r.a.prueba[j][modo?3:2]]:[]]);
 const top=Math.max(...valores.flat(),...modo?[0]:[]),min=Math.min(...valores.flat(),...modo?[0]:[]);
 const x=j=>82+516*j/(filas.length-1),y=v=>218-196*(v-min)/(top-min||1);
 const colores=["#155950","#ac4a12","#54439a"];
 const panel=<>
   <div>{["Predicciones","Errores"].map((n,j)=><button type="button" key={j} aria-pressed={modo===j} onClick={()=>elegir(j)}>{n}</button>)}</div>
   <label>Periodo de prueba · <b>{filas[i][0]}</b><input type="range" min="0" max={filas.length-1} value={i} aria-valuetext={filas[i][0]} onChange={e=>ver(+e.target.value)}/></label>
   <output>{nombres.map((t,j)=><span key={t} style={{color:colores[j],borderTop:"3px "+["solid","dashed","dotted"][j]}}>{t} · <b>{fmt(valores[i][j],5)}</b></span>)}</output>
 </>;
 return <figure className="mesGrafico">
   <figcaption>{r.eje}</figcaption>
   <Ampliable titulo={r.eje} panel={panel}>
   <svg viewBox="0 0 640 266" aria-hidden="true">
    {[0,.5,1].map(t=>{const v=min+t*(top-min);return <g key={t}>
     <path d={"M82 "+y(v)+"H598"} stroke="#c1d9d3"/><text x="74" textAnchor="end" y={y(v)+5} fontSize="17" fill="currentColor">{fmt(v,2)}</text></g>})}
    {modo===1&&<path d={"M82 "+y(0)+"H598"} stroke="#4b6261" strokeWidth="1.5"/>}
    {[0,filas.length-1].map(j=><text key={j} x={x(j)} y="251" textAnchor="middle" fill="currentColor" fontSize="17">{filas[j][0]}</text>)}
    <path d={"M"+x(i)+" 22V218"} stroke="#314c48"/>
    {nombres.map((t,j)=><g key={t} stroke={colores[j]}>
     <polyline strokeWidth="3" strokeDasharray={["","8 4","3 4"][j]} fill="none" points={valores.map((f,k)=>x(k)+","+y(f[j])).join(" ")}/>
     <circle cx={x(i)} cy={y(valores[i][j])} r="5" strokeWidth="2" fill="white"/>
    </g>)}
   </svg>
   </Ampliable>
   {panel}
 </figure>;
}
