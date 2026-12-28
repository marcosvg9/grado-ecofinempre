import React, { useState } from "react";
import { rutaMapa } from "../competencias.js";
import { corregir } from "../avanzado/correccion.js";

const formato = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2, useGrouping: false });

function Intento({ caso, id, registro, anotarCaso, borradores={}, redactar }) {
  const prefijo=id+".";
  const guiado=registro?.guiado;
  const reiniciar=()=>{
    if(datos.some(Boolean)&&!window.confirm("Se vaciarán solo los cálculos de este caso para empezar de nuevo. Se conservan los casos ya resueltos. ¿Continuar?"))return;
    mostrar(false);
    revisar(false);
    anotarCaso(id,"reiniciar");
  };
  const datos=caso.campos.map((_,i)=>borradores[prefijo+i]??"");
  const [revisado, revisar] = useState(false);
  const [ver, mostrar] = useState(false);
  const estados = caso.campos.map(([,valor], i) => corregir(datos[i] ?? "", valor));
  const completo = estados.every(x => x === "acierto");
  return <>
    <p className="parrafo">{caso.enunciado}</p>
    <p className="instruccionTaller">Redondea solo al final a dos decimales. Usa coma o punto, sin unidades ni separador de miles.</p>
    <form onSubmit={e => { e.preventDefault();
      revisar(true);
      if(completo&&!guiado)anotarCaso?.(id,"resolver"); }}>
      <div className="camposTaller">
        {caso.campos.map(([nombre,,ayuda],i) =>
          <label key={i}>{nombre}
            <input type="text" inputMode={caso.negativos ? "text" : "decimal"} autoComplete="off"
              aria-invalid={revisado && estados[i] !== "acierto"}
              value={datos[i] ?? ""} onChange={e => {
                redactar(prefijo+i,e.target.value);
                revisar(false);
              }}/>
            {revisado && <span className={estados[i]}>{estados[i] === "acierto" ? "Correcto" :
              estados[i] === "formato" ? "Introduce un número." : ayuda}</span>}
          </label>)}
      </div>
      <div className="accionesTaller">
        <button className="boton" type="submit">Comprobar cálculos</button>
        <button className="botonMini" type="button" aria-expanded={ver} onClick={() => {
          if(!ver)anotarCaso?.(id,"solucion");
          mostrar(!ver);
        }}>{ver ? "Ocultar solución" : "Ver solución razonada"}</button>
        {guiado&&<button className="botonMini" type="button" onClick={reiniciar}>Reiniciar sin solución</button>}
      </div>
      {guiado&&<p className="avisoGuiado">Práctica guiada. Has abierto la solución. Para que cuente un nuevo intento, reinicia este caso y resuélvelo con los campos vacíos.</p>}
      <div role="status">{revisado && (completo ? "Todos los cálculos cuadran. Contrasta tu interpretación con la solución." :
        "Revisa las indicaciones bajo cada respuesta.")}</div>
    </form>
    <details><summary>Pista</summary><p>{caso.pista}</p></details>
    {ver && <div className="solucionTaller">
      {caso.campos.map(([nombre,valor]) => <div key={nombre}>{nombre} · <b>{formato.format(valor)}</b></div>)}
      {caso.solucion.map(p => <p key={p}>{p}</p>)}
    </div>}
  </>;
}

export default function Seminario({ casos, codigo, borradores, redactar, sinGuardar, casosGuardados={}, anotarCaso }) {
  const id=i=>codigo+"#s"+i;
  const resueltos=casos.filter((_,i)=>casosGuardados[id(i)]?.logro).length;
  const [indice, elegir] = useState(()=>Math.max(0,casos.findIndex((_,i)=>!casosGuardados[id(i)]?.logro)));
  return <div className="seminario">
    <div className="estadoCaso">
      <span role="status"><b>{resueltos} de {casos.length} casos resueltos</b> · {resueltos>=2?"Objetivo de aplicación cumplido":"Resuelve dos casos sin abrir la solución"}</span>
      <a href={rutaMapa(codigo)}>Ver competencia →</a>
    </div>
    <div className="accionesTaller" role="group" aria-label="Elige un caso">
      {casos.map(({nombre},i) => <button type="button" className="botonMini" key={nombre}
        aria-label={casosGuardados[id(i)]?.logro?nombre+", resuelto":nombre} aria-pressed={i===indice} onClick={()=>elegir(i)}>{nombre}{casosGuardados[id(i)]?.logro&&<span aria-hidden="true"> ✓</span>}</button>)}
    </div>
    <Intento key={codigo+"-"+indice} caso={casos[indice]} id={id(indice)} registro={casosGuardados[id(indice)]} anotarCaso={anotarCaso} borradores={borradores} redactar={redactar} />
    <small>Práctica sin nota. {sinGuardar?"Respuestas en memoria hasta cerrar.":"Los cálculos de cada caso se guardan con tu progreso."}</small>
  </div>;
}

export function Replica({ archivos, nombre="proyecto-cntr", bloque=21, etiqueta="Abrir simulador" }) {
  return <div className="replicaTaller">
    <p className="parrafo">Los dos programas incluyen todos los datos del ejercicio. Puedes ejecutarlos sin conexión con Python {["logit-probit","cartera"].includes(nombre) ? "3.8 o posterior" : "3"} o R base.</p>
    <div className="descargasAv">
      {["py","R","csv"].map(ext=><a key={ext} className="descargaAv" download={nombre+"."+ext}
        href={"data:"+(ext==="csv"?"text/csv":"text/plain")+";charset=utf-8,"+encodeURIComponent(archivos[ext])}>
        {{py:"Python",R:"R",csv:"Datos CSV"}[ext]} ↓</a>)}
      {bloque && <a href={"#/laboratorio/avanzado/"+bloque}>{etiqueta} →</a>}
    </div>
    {["py","R"].map(ext=><details key={ext}>
      <summary>Ver código en {ext==="py"?"Python":"R"}</summary>
      <p>Ejecuta <code>{ext==="py"?"python3 ":"Rscript --vanilla "}{nombre}.{ext}</code> en la carpeta de descarga.</p>
      <pre tabIndex={0}><code>{archivos[ext]}</code></pre>
    </details>)}
  </div>;
}
