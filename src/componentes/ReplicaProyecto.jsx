import React from "react";
import {Replica} from "./Seminario.jsx";
import {replica} from "../avanzado/replicaTerritorio.js";
import {estudioEstructural} from "../avanzado/estructural.js";

export default function ReplicaProyecto({proyecto}){
  const [indice,seleccionar]=React.useState(0);
  const {lab,disenos,nombres}=proyecto;
  const archivos=React.useMemo(()=>lab==="sintetico"?replica(lab,disenos[indice]):estudioEstructural(disenos[indice]).archivos,[indice,lab,disenos]);
  return <details className="espReplica">
    <summary>Replicar los dos escenarios en R y Python</summary>
    <p>{lab==="sintetico"?"Lee el primer número (RMSPE previo) y el cuarto (brecha media) de cada salida.":"Filtra H = 4 y variable = 1. Usa las columnas observado, sin_monetaria y monetaria."}</p>
    <label>Escenario <select value={indice} onChange={ev=>seleccionar(+ev.target.value)}>{nombres.map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label>
    <Replica key={indice} archivos={archivos} nombre={lab+"-"+(indice+1)} bloque={null}/>
  </details>;
}
