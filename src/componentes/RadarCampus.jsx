import React from "react";
import {Icono} from "./Navegacion.jsx";
import {catalogo} from "../miCampus.js";
import {siguientePaso} from "../competencias.js";

export function Huella({grupo}){
 return <div className="huellaCasos">
  <div className="mallaCasos">{grupo.filas.map(f=><a key={f.tema.codigo} href={"#/practicar/"+f.tema.codigo} data-casos={f.casos}
   title={f.tema.codigo+" · "+f.tema.t+" · "+f.casos+"/3"} aria-label={f.tema.codigo+" · "+f.tema.t+" · "+f.casos+" casos resueltos"}><span>{f.tema.codigo}</span><b>{f.casos}/3</b></a>)}</div>
  <div className="leyendaMalla"><span>Casos por ficha</span>{[0,1,2,3].map(n=><span key={n}><i data-casos={n}/>{n}</span>)}</div>
 </div>;
}
export function PanelObjetivo({grupo,campus}){
 const casos=grupo.filas.reduce((s,f)=>s+f.casos,0);
 const datos=[[casos,grupo.total*3,"Casos"],[grupo.aplicada,grupo.total,"Aplicadas"],[grupo.retenida,grupo.total,"Retenidas"]];
 const paso=siguientePaso(grupo.filas);
 const favorita=catalogo.get(campus.favoritos.at(-1));
 return <aside className="panelObjetivo">
  <a className="cabPanel" href={"#/competencias"+(grupo.id?"/"+grupo.id:"")}><span>Mi dominio</span><Icono id="ir"/></a>
  <div className="roscaCampus">
   <svg viewBox="0 0 124 124" aria-hidden="true">
    {datos.map(([n,d],i)=><g key={i} fill="none" strokeWidth="8" transform="rotate(-90 62 62)">
     <circle cx="62" cy="62" r={55-i*13} stroke="#ffffff26"/>
     {n>0&&<circle cx="62" cy="62" r={55-i*13} stroke={["#ffc380","#99d3be","#fff9e6"][i]} pathLength="100" strokeDasharray={100*n/d+" 100"}/>}
    </g>)}
    <text x="62" y="68" textAnchor="middle" fill="white" fontSize="18">{Math.floor(100*grupo.aplicada/grupo.total)}%</text>
   </svg>
   <div>{datos.map(([n,d,t])=><div key={t}><i/>{t}<b>{n}/{d}</b></div>)}</div>
  </div>
  <small>El porcentaje indica las fichas con dos o más casos resueltos sin consultar la solución.</small>
  <a href={"#/mapa"+(paso?"/"+paso.tema.codigo:"")}><Icono id="red" tam={17}/>Explorar conexiones</a>
  <a href="#/colecciones"><Icono id="marca" tam={17}/>{favorita?"Favoritos · "+campus.favoritos.length:"Crear una colección"}</a>
 </aside>;
}
