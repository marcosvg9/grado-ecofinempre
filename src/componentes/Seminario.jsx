import React, { useState } from "react";
import { corregir } from "../avanzado/correccion.js";

const formato = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2, useGrouping: false });

function Intento({ caso, prefijo, borradores={}, redactar }) {
  const datos=caso.campos.map((_,i)=>borradores[prefijo+i]??"");
  const [revisado, revisar] = useState(false);
  const [ver, mostrar] = useState(false);
  const estados = caso.campos.map(([,valor], i) => corregir(datos[i] ?? "", valor));
  const completo = estados.every(x => x === "acierto");
  return <>
    <p className="parrafo">{caso.enunciado}</p>
    <p className="instruccionTaller">Redondea solo al final a dos decimales. Usa coma o punto, sin unidades ni separador de miles.</p>
    <form onSubmit={e => { e.preventDefault(); revisar(true); }}>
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
        <button className="botonMini" type="button" aria-expanded={ver} onClick={() => mostrar(!ver)}>{ver ? "Ocultar solución" : "Ver solución razonada"}</button>
      </div>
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

export default function Seminario({ casos, codigo, borradores, redactar, sinGuardar }) {
  const [indice, elegir] = useState(0);
  return <div className="seminario">
    <div className="accionesTaller" role="group" aria-label="Elige un caso">
      {casos.map(({nombre},i) => <button type="button" className="botonMini" key={nombre}
        aria-pressed={i===indice} onClick={()=>elegir(i)}>{nombre}</button>)}
    </div>
    <Intento key={codigo+"-"+indice} caso={casos[indice]} prefijo={codigo+"#s"+indice+"."} borradores={borradores} redactar={redactar} />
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
