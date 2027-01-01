import Ampliable from "./Ampliable.jsx";
import React from "react";
import {nombres} from "../avanzado/motorTerritorio.js";
import {fmt} from "../avanzado/comun.js";
import "./territorio.css";

const zonas={
  13:["GAL",1,1],4:["AST",2,1],7:["CAN",3,1],17:["PV",4,1],16:["NAV",5,1],
  8:["CYL",2,2],18:["RIO",4,2],3:["ARA",5,2],10:["CAT",6,2],
  12:["EXT",2,3],14:["MAD",3,3],9:["CLM",4,3],11:["VAL",5,3],
  2:["AND",3,4],15:["MUR",5,4]
};
function Mapa({r}){
 const [i,ver]=React.useState(0);
 const [id,z,w,I]=r.filas[i];
 const nombre=id=>nombres[id-2];
 return <figure className="mtPerfil terMapa">
   <figcaption>Mapa esquemático · Log del PIB por habitante respecto a la media</figcaption>
   <div className="terRed">{r.filas.map(([k,a],j)=>{
     const [t,x,y]=zonas[k];
     return <button key={k} type="button" aria-pressed={i===j} aria-label={nombre(k)+" · "+fmt(a,3)} title={nombre(k)}
       data-vecino={r.red[i].includes(j)} data-alto={a>=0}
       style={{gridColumn:x,gridRow:y}} onClick={()=>ver(j)}>{t}<small>{a>=0?"+":"−"}</small></button>;
   })}</div>
   <small>Verde (+) por encima · Ocre (−) por debajo · Borde discontinuo para las vecinas seleccionadas</small>
   <section role="status"><h3>{nombre(id)}</h3>
   <p>{r.red[i].length} vecinas · {r.red[i].map(j=>nombre(r.filas[j][0])).join(", ")}</p>
   <b>z = {fmt(z,4)} · Wz = {fmt(w,4)} · I local = {fmt(I,4)}</b>
   <p>{z>=0?"Por encima":"Por debajo"} de la media, con vecinas en promedio {w>=0?"por encima":"por debajo"}. Su aportación al índice global es {fmt(I/15,4)}.</p></section>
 </figure>;
}
export default function GraficoTerritorio({r}){
 const [i,ver]=React.useState(r.graficoES==="sintetico"?15:20);
 if(r.graficoES==="espacial")return <Mapa r={r.r}/>;
 const lorenz=r.graficoES==="desigualdad",datos=r.r.perfil;
 const [t,a,b]=datos[i],x=j=>46+486*j/(datos.length-1);
 const max=lorenz?100:Math.ceil(Math.max(...datos.flatMap(f=>f.slice(1))));
 const y=v=>234-210*v/max;
 const etiquetas=lorenz?["Antes","Después"]:["País Vasco","Sintético"];
 const label=lorenz?"Gasto acumulado (%)":"PIB por habitante · Miles de dólares de 1986";
 const panel=<>
  <label>{lorenz?"Hogares acumulados":"Año"} · <b>{t}{lorenz?" %":""}</b>
   <input type="range" min="0" max={datos.length-1} value={i} aria-valuetext={t+(lorenz?" %":"")} onChange={e=>ver(+e.target.value)}/>
  </label>
  <output><span>{etiquetas[0]} · {fmt(a,4)}</span><span>{etiquetas[1]} · {fmt(b,4)}</span></output>
  <p role="status">{lorenz?"Cambio en la cuota · "+fmt(b-a,4)+" pp. La diagonal indica igualdad.":"Brecha · "+fmt(a-b,4)+". La vertical discontinua marca el corte de 1970."}</p>
 </>;
 return <figure className="mtPerfil">
  <figcaption>{label}</figcaption>
  <Ampliable titulo={label} panel={panel}>
   <svg viewBox="0 0 558 270" aria-hidden="true">
   {[0,.25,.5,.75,1].map(k=><g key={k}><path d={"M46 "+y(k*max)+"H532"} stroke="#c1d9d3"/><text x="39" textAnchor="end" y={y(k*max)+5} fontSize="16" fill="currentColor">{fmt(k*max,k*max%1?2:0)}</text></g>)}
   {lorenz?<path d="M46 234L532 24" stroke="#829790" strokeWidth="2"/>:<path d={"M"+x(15)+" 24V234"} stroke="#455664" strokeDasharray="4 4" strokeWidth="2"/>}
   {(lorenz?[0,25,50,75,100]:[0,15,30,42]).map(j=><text key={j} x={x(j)} y="258" textAnchor="middle" fill="currentColor" fontSize="16">{datos[j][0]}</text>)}
   <path d={"M"+x(i)+" 24V234"} stroke="#314c48"/>
   {[1,2].map(k=><g key={k} stroke={k===1?"#00685d":"#a14b1c"}>
    <polyline strokeWidth="3" strokeDasharray={k===1?undefined:"7 4"} fill="none" points={datos.map((f,j)=>x(j)+","+y(f[k])).join(" ")}/>
    <circle cx={x(i)} cy={y(datos[i][k])} r={k===1?6:3} fill="white" strokeWidth="2.5"/>
   </g>)}
  </svg>
   </Ampliable>
   {panel}
   </figure>;
}
