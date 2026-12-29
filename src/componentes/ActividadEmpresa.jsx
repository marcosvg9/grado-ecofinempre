import React,{useState} from "react";
import {casosEmpresa} from "../empresaAudio.js";
import {formato} from "../multimedia.js";
import guiones from "../datos/guionesEmpresa.js";

export default function ActividadEmpresa({codigo,escena,borradores={},redactar,exponer}){
  const f=casosEmpresa[codigo],tfg=codigo==="8.05";
  const [voto,votar]=useState(null);
  const [ajuste,cambiar]=useState(null);
  const valores=ajuste||f.escenas[escena];
  const {datos,tabla,nota}=f.calcular(...valores);
  return <section className="mmPapel mmVisual mmEmpresa">
    <p className="selloCampus">{tfg?"TFG · Datos históricos":"Caso simulado"} · Antes de calcular</p>
    <h2>{f.reto}</h2>
    <div className="mmPregunta">
      {f.opciones.map((op,i)=><button key={i} aria-pressed={i===voto} onClick={()=>votar(i)}>{op}</button>)}
      {voto!==null&&<p role="status"><b>{voto===f.correcta?"Correcto. ":"Revisa el supuesto. "}</b>{f.razon}</p>}
    </div>
    {voto===null?<p>Elige una respuesta para abrir el simulador. Puedes hacer una pausa en el audio o resolver el caso sin escucharlo.</p>:<>
      <h3>Cambia el supuesto</h3>
      <label>Escenario
        <select value={ajuste?String(f.escenas.findIndex(a=>a.every((x,j)=>x===ajuste[j]))):"auto"}
          onChange={e=>cambiar(e.target.value==="auto"?null:f.escenas[Number(e.target.value)])}>
          <option value="auto">Seguir el audio · {escena+1}/6</option>
          {f.escenas.map((a,i)=>f.escenas.findIndex(v=>v.every((x,j)=>a[j]===x))===i&&
            <option key={i} value={i}>{guiones[codigo].capitulos[i].titulo}</option>)}
          <option value="-1" disabled>Personalizado</option>
        </select>
      </label>
      {f.controles.map(([nombre,min,max,step,u],i)=><label key={nombre}>
        <b>{formato(valores[i])} {u}</b>{nombre}
        <input aria-label={nombre} aria-valuetext={formato(valores[i])+" "+u} type="range" min={min} max={max} step={step} value={valores[i]}
          onChange={e=>cambiar(valores.map((x,j)=>j===i?Number(e.target.value):x))}/>
      </label>)}
      <div className="mmDatos" aria-live="polite">{datos.map(([k,x,u])=><div key={k}><small>{k}</small><strong>{formato(x,tfg?3:2)}</strong><small>{u}</small></div>)}</div>
      {tabla&&<div className="mmDesglose"><table aria-label="Detalle del escenario"><thead><tr>{tabla[0].map(x=><th key={x}>{x}</th>)}</tr></thead>
        <tbody>{tabla.slice(1).map(([k,...fila])=><tr key={k}><th scope="row">{k}</th>{fila.map((v,j)=><td key={j}>{formato(v,tfg?3:2)}</td>)}</tr>)}</tbody>
      </table></div>}
      <p>{nota}</p>
      <details><summary>Cómo se calcula</summary><p>{f.reglas}</p></details>
    </>}
    {f.objeciones&&<>
      <h3>Cuaderno del consejo</h3>
      {f.objeciones.map((q,i)=>{
        const id="audio-consejo-"+(i+1);
        return <label key={id}>{q}<textarea rows={4} maxLength={1200} value={borradores[id]||""} onChange={e=>redactar(id,e.target.value)}/></label>;
      })}
      <small>Las respuestas se guardan en este navegador y se incluyen en tu copia de progreso. <a href="#/trabajos">Mis trabajos →</a></small>
    </>}
    <div className="mmFila">
      <button className="mmAccion" onClick={exponer}>Defender mi decisión · 60 s</button>
      {tfg?<a href="#/laboratorio/tfg/cartera">Replicar en R y Python →</a>:
        ["6.11","7.03","9.01"].includes(codigo)&&<a href="#/recorridos/consejo">Consejo financiero →</a>}
    </div>
  </section>;
}
