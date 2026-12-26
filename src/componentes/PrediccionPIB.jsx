import React, {useState} from "react";
import {datos,enlaces} from "../avanzado/pib23.js";

const fmt=(x,n=3)=>x.toLocaleString("es-ES",{minimumFractionDigits:n,maximumFractionDigits:n});
const fecha=s=>s.split("-").reverse().join("/");
const opciones=[["avance","Avance"],["posterior","Segunda publicación"]];

function Archivo(){
  return <details>
    <summary>Consultar las 33 publicaciones del INE</summary>
    <div className="tablaCaja"><table className="tabla">
      <thead><tr><th>Periodo</th><th>IPI</th><th>Avance</th><th>Segunda</th></tr></thead>
      <tbody>{datos.map(f=><tr key={f.periodo}><th>{f.periodo}</th>
        {enlaces(f.periodo).map((href,i)=><td key={href}><a className="refFicha" href={href} target="_blank" rel="noopener noreferrer">{fecha([f.fechaIPI,f.fechaAvance,f.fechaPosterior][i])} ↗</a></td>)}
      </tr>)}</tbody>
    </table></div>
  </details>;
}

function Corte({f,metodos,puntuaciones}){
  const [entrada,escribir]=useState("");
  const [abierto,mostrar]=useState(false);
  const [objetivo,cambiar]=useState("avance");
  const texto=entrada.trim().replace(",",".").replace("−","-");
  const propia=/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(texto)&&Number.isFinite(Number(texto));
  const cifras=propia?{...f,usuario:Number(texto)}:f;
  const [a,b]=[f.avance,f.posterior];
  return <>
    <p>Al cierre del <b>{fecha(f.fechaIPI)}</b> conoces {f.n} avances anteriores. El IPI del segundo mes del trimestre varía un <b>{fmt(f.ipi,1)} %</b> mensual.</p>
    <div className="modelosPIB">
      {metodos.map(([k,t])=><div key={k}><span>{t}</span><b>{fmt(f[k])} %</b></div>)}
    </div>
    {!abierto?<form onSubmit={e=>{e.preventDefault();if(!texto||propia)mostrar(true);}}>
      <div className="camposTaller">
        <label>Tu previsión del PIB (%) · opcional
          <input type="text" maxLength={14} placeholder="Ej. 0,65" value={entrada} onChange={e=>escribir(e.target.value)} aria-invalid={Boolean(texto&&!propia)}/>
          {texto&&!propia&&<span>Escribe un número sin el signo de porcentaje.</span>}
        </label>
      </div>
      <button className="boton" disabled={Boolean(texto&&!propia)}>Revelar el PIB y comparar</button>
    </form>:<>
      <div className="accionesTaller" role="group" aria-label="Publicación de referencia">
        {opciones.map(([k,t])=><button type="button" className="botonMini" aria-pressed={objetivo===k} key={k} onClick={()=>cambiar(k)}>{t}</button>)}
      </div>
      <div aria-live="polite">
        <p>Dato del {fecha(objetivo==="avance"?f.fechaAvance:f.fechaPosterior)} · <b>{fmt(f[objetivo],1)} %</b>. La revisión entre publicaciones es de {fmt(b-a,1)} puntos.</p>
        <div className="tablaCaja"><table className="tabla">
          <caption>{f.periodo} · Error en puntos porcentuales</caption>
          <thead><tr><th>Método</th><th>Previsión</th><th>Error</th></tr></thead>
          <tbody>{[...metodos,...(propia?[["usuario","Tu previsión"]]:[])].map(([k,t])=><tr key={k}><td>{t}</td><td className="dato">{fmt(cifras[k])} %</td><td className="dato">{fmt(f[objetivo]-cifras[k])}</td></tr>)}</tbody>
        </table></div>
        <p><b>Evaluación conjunta</b> · 2025T1 a 2026T3</p>
        <div className="tablaCaja"><table className="tabla">
          <caption>Siete errores por método · Puntos porcentuales</caption>
          <thead><tr><th>Método</th><th>Media</th><th>MAE</th><th>RMSE</th></tr></thead>
          <tbody>{metodos.map(([k,t],i)=><tr key={k}><td>{t}</td>{puntuaciones[objetivo][i].map((x,j)=><td key={j} className="dato">{fmt(x)}</td>)}</tr>)}</tbody>
        </table></div>
        <p>La media conserva el signo del error. El MAE promedia su magnitud y el RMSE penaliza más los errores grandes. Tu previsión se compara solo en el trimestre elegido.</p>
      </div>
      <button className="botonMini" onClick={()=>{mostrar(false);escribir("");cambiar("avance");}}>Repetir trimestre</button>
    </>}
  </>;
}

export default function PrediccionPIB({origenes,metodos,puntuaciones}){
  const [indice,elegir]=useState(origenes.length-1);
  return <div className="seminario previsionPIB">
    <label>Trimestre de previsión
      <select value={indice} onChange={e=>elegir(+e.target.value)}>
        {origenes.map((f,i)=><option key={f.periodo} value={i}>{f.periodo}</option>)}
      </select>
    </label>
    <Corte key={indice} f={origenes[indice]} metodos={metodos} puntuaciones={puntuaciones}/>
    <small>Práctica sin nota. Cambiar de trimestre borra tu previsión.</small>
    <Archivo/>
  </div>;
}
