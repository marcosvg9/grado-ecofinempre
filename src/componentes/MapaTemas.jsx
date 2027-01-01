import React,{useState} from "react";
import {entorno} from "../conexiones.js";
import {mapa,porTema,siguientePaso} from "../competencias.js";
import {buscarCatalogo} from "../miCampus.js";
import {recursos} from "../datos/recursosCampus.js";
import {Guardar} from "./Estanteria.jsx";

function Rama({nombre,temas,filas,vacio}){
 const [abierta,mostrar]=useState(false);
 const visibles=abierta?temas:temas.slice(0,4);
 return <section className="rama" data-unica={temas.length<=1}>
  <h2>{nombre} · {temas.length}</h2>
  {!temas.length&&<p>{vacio}</p>}
  {visibles.map(t=>{
   const f=filas.get(t.codigo);
   return <a key={t.codigo} href={"#/mapa/"+t.codigo}><small>{t.codigo} · {f.aplicada?"Aplicada":f.estudiada?"Estudiada":"Por estudiar"} · {f.casos}/3</small>{t.t}</a>;
  })}
  {temas.length>4&&<button aria-expanded={abierta} onClick={()=>mostrar(!abierta)}>{abierta?"Ver menos":"Ver "+(temas.length-4)+" más"}</button>}
 </section>;
}
export default function MapaTemas({estado,codigo,campus,cambiar}){
 const datos=mapa(estado),objetivo=datos.grupos.find(c=>c.id===campus.objetivo);
 const id=codigo||(objetivo&&siguientePaso(objetivo.filas)?.tema.codigo)||"4.11";
 const {tema,antes,despues,enlaces}=entorno(id),competencia=porTema.get(id);
 const filas=new Map(datos.filas.map(f=>[f.tema.codigo,f])),f=filas.get(id);
 const [texto,buscar]=useState(""),[n,ampliar]=useState(8);
 const resultados=texto.trim()?buscarCatalogo(texto,"Ficha"):[];
 const relacionados=recursos.filter(r=>r.fichas.includes(id));
 return <main className="portadaCampus atlas">
  <p className="selloCampus">Plan de estudios · {datos.total} fichas</p>
  <h1>Mapa de temas</h1>
  <div className="buscaAtlas">
   <input type="search" aria-label="Buscar ficha en el mapa" placeholder="Busca un tema o código…" value={texto} onChange={e=>{buscar(e.target.value);ampliar(8);}}/>
   <select aria-label="Tema central" value={id} onChange={e=>{buscar("");window.location.hash="#/mapa/"+e.target.value;}}>
    {datos.filas.map(({tema:t})=><option key={t.codigo} value={t.codigo}>{t.codigo} · {t.t}</option>)}
   </select>
  </div>
  {texto.trim()&&<div className="opcionesAtlas"><p role="status">{resultados.length} coincidencias</p>
   {resultados.slice(0,n).map(t=><a href={"#/mapa/"+t.codigo} key={t.codigo} onClick={()=>buscar("")}>{t.codigo} · {t.t}</a>)}
   {resultados.length>n&&<button onClick={()=>ampliar(n+12)}>Ver más</button>}
  </div>}
  <p>Selecciona un tema para centrar el mapa. Cada ficha muestra cuántos de sus tres casos has resuelto sin consultar la solución.</p>
  <div className="diagrama" key={id}>
   <Rama nombre="Bases previas" temas={antes} filas={filas} vacio="Puedes empezar aquí. No se piden conocimientos previos."/>
   <section className="nodoAtlas">
    <small>Ficha {id} · {tema.bloqueNombre}</small><h2>{tema.t}</h2>
    <div className="medidorCasos"><span>{f.casos} de 3 casos</span><span>{f.retenida?"Retenida":f.aplicada?"Aplicada":f.estudiada?"Estudiada":""}</span></div>
    <div className="tramosCasos" aria-hidden="true">{[0,1,2].map(j=><i key={j} data-ok={j<f.casos}/>)}</div>
    <div className="filaTrabajo"><a href={"#/ficha/"+id}>Leer ficha →</a><a href={"#/practicar/"+id}>Practicar →</a></div>
   </section>
   <Rama nombre="Temas que la usan" temas={despues} filas={filas} vacio="Esta ficha no es requisito directo de otra."/>
  </div>
  <div className="alPieAtlas"><a href={"#/competencias/"+competencia.id}>{competencia.nombre} →</a><Guardar url={"#/ficha/"+id} campus={campus} cambiar={cambiar} compacto/></div>
  {enlaces.length>0&&<><div className="titFila"><h2>Conexiones entre asignaturas</h2></div>
   <div className="puentesAtlas">{enlaces.map(({tema:t,motivo})=><a key={t.codigo} href={"#/mapa/"+t.codigo}>
    <small>{t.codigo} · {t.bloqueNombre}</small><strong>{t.t} →</strong><span>{motivo}</span>
   </a>)}</div></>}
  {relacionados.length>0&&<><div className="titFila"><h2>Del tema a la práctica</h2></div>
   <div className="enlacesCampus">{relacionados.map(r=><a href={r.url} key={r.url}>{r.tipo} · {r.titulo} →</a>)}</div></>}
 </main>;
}
