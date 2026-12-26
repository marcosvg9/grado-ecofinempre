import React, {useState} from "react";
import {escenarios} from "../avanzado/escenarios10.js";

export default function EscenarioCuentas({nombre}){
  return <Simulacion key={nombre} modelo={escenarios[nombre]} />;
}

function Simulacion({modelo}){
  const [x,cambiar]=useState(modelo.inicio);
  return <div className="seminario simulacionCuentas">
    <strong>Simulación con datos didácticos</strong>
    <p className="parrafo">{modelo.texto}</p>
    <label>{modelo.control} · <b>{x} %</b>
      <input type="range" min={modelo.min} max={modelo.max} value={x} aria-valuetext={x+" %"}
        onChange={e=>cambiar(Number(e.target.value))}/>
    </label>
    <div aria-live="polite">
      <dl>{modelo.calcular(x).map((v,i)=><div key={i}>
        <dt>{modelo.etiquetas[i]}</dt>
        <dd>{v.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})}</dd>
      </div>)}</dl>
      <p className="parrafo">{modelo.interpretar(x)}</p>
    </div>
    <button className="botonMini" type="button" onClick={()=>cambiar(modelo.inicio)}>Restablecer ejemplo</button>
  </div>;
}
