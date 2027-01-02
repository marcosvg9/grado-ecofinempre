import Ampliable from "./Ampliable.jsx";
import React,{useState,useMemo} from "react";
import {tension,auditoria,reservas,reposiciones,pesos,ventanas,niveles} from "../avanzado/calculos2526.js";
const num=(x,d=2)=>x.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d});

function Selector({titulo,valor,cambiar,opciones}){
  return <label>{titulo}<select value={valor} onChange={e=>cambiar(+e.target.value)}>
    {opciones.map(n=><option key={n} value={n}>{n}</option>)}
  </select></label>;
}

export function SuministroGas({origenes}){
  const [periodo,periodizar]=useState("diciembre");
  const [pais,elegir]=useState("DZ");
  const [porcentaje,reponer]=useState(50);
  const [dias,almacenar]=useState(3);
  const activos=origenes.filter(f=>f[periodo]>0).sort((a,b)=>b[periodo]-a[periodo]);
  const t=tension(origenes,periodo,pais,porcentaje,dias);
  return <div className="seminario previsionPIB proyectoAplicado">
    <div className="controlesProyecto">
      <label>Periodo del corte<select value={periodo} onChange={e=>{
        const p=e.target.value;
        if(!origenes.find(f=>f.id===pais)[p])elegir("DZ");
        periodizar(p);
      }}><option value="diciembre">Diciembre de 2025</option><option value="anual">Año 2025</option></select></label>
      <label>Origen retirado<select value={pais} onChange={e=>elegir(e.target.value)}>
        {activos.map(x=><option value={x.id} key={x.id}>{x.pais}</option>)}
      </select></label>
      <Selector titulo="Reposición (%)" valor={porcentaje} cambiar={reponer} opciones={reposiciones}/>
      <Selector titulo="Reserva (días)" valor={dias} cambiar={almacenar} opciones={reservas}/>
    </div>
    <p>{activos.length} orígenes activos · HHI {num(t.hhi,5)} · {num(t.efectivos)} orígenes efectivos</p>
    <div role="status" className="saldoProyecto">
      <b>{num(t.falta)} GWh sin cubrir</b> · {num(t.porcentaje)} % de {num(t.total,0)} GWh
      <div>Reserva necesaria tras reponer · {num(t.diasMinimos,3)} días en total</div>
    </div>
    <div className="tablaCaja"><table className="tabla">
      <caption>Destino del volumen retirado · {num(t.corte)} GWh</caption>
      <thead><tr><th>Concepto</th><th>GWh</th><th>% del corte</th></tr></thead>
      <tbody>{[["Alternativa",t.alternativa],["Reserva usada",t.stock],["Déficit",t.falta]].map(([k,v])=>
        <tr key={k}><th>{k}</th><td>{num(v)}</td><td>{num(100*v/t.corte)}</td></tr>)}</tbody>
    </table></div>
    <details><summary>Cuotas de importación antes del corte</summary>
      {activos.map(x=><div key={x.id} className="cuotaOrigen">
        <span>{x.pais}</span><meter min={0} max={1} value={x[periodo]/t.total} aria-label={x.pais}/>
        <span>{num(100*x[periodo]/t.total,3)} %</span>
      </div>)}
    </details>
  </div>;
}

function GraficoRiesgo({filas,actual,panel}){
  const max=Math.ceil(Math.max(...filas.map(f=>Math.max(f.perdida,f.umbral))));
  const min=Math.floor(Math.min(0,...filas.map(f=>f.perdida)));
  const y=v=>12+150*(max-v)/(max-min);
  const x=i=>36+i*520/(filas.length-1);
  return <figure className="serieRiesgo">
    <Ampliable titulo="Pérdida diaria y VaR histórico · DAX y CAC" panel={panel}>
    <svg viewBox="0 0 568 192" role="img" aria-label="Pérdida diaria y VaR histórico en porcentaje. Los puntos indican excepciones.">
      {[max,0,min].map(v=><g key={v}><text x="30" y={y(v)+4} textAnchor="end">{v}%</text>
        <line x1="36" x2="556" y1={y(v)} y2={y(v)} stroke="var(--linea)"/></g>)}
      <path d={filas.map((f,i)=>"M"+x(i)+" "+y(0)+"V"+y(f.perdida)).join("")} stroke="var(--tinta2)" opacity=".55"/>
      <polyline points={filas.map((f,i)=>x(i)+","+y(f.umbral)).join(" ")} fill="none" stroke="var(--acento)" strokeWidth="2"/>
      {filas.map((f,i)=>f.excepcion?<circle key={i} cx={x(i)} cy={y(f.perdida)} r="2.7" fill="var(--alerta)"/>:null)}
      <line x1={x(actual)} x2={x(actual)} y1="8" y2="166" stroke="currentColor" strokeDasharray="3 2"/>
      <text x="36" y="185">1361</text><text x="296" y="185" textAnchor="middle">Sesión</text><text x="556" y="185" textAnchor="end">1860</text>
    </svg>
    </Ampliable>
    <figcaption>Barras de pérdidas · línea de VaR · puntos de excepción · marca vertical de la sesión elegida</figcaption>
  </figure>;
}

export function RiesgoDiario({indices}){
  const [peso,ponderar]=useState(60);
  const [ventana,ampliar]=useState(200);
  const [nivel,fijar]=useState(95);
  const [i,ver]=useState(0);
  const a=useMemo(()=>auditoria(indices,peso,ventana,nivel),[indices,peso,ventana,nivel]);
  const f=a.filas[i];
  const siguiente=a.filas.findIndex((v,j)=>j>i && v.excepcion);
  const anterior=a.filas.slice(0,i).map(v=>v.excepcion).lastIndexOf(1);
  const panel=<>
    <label>Auditar sesión {f.sesion}
      <input type="range" min={1361} max={1860} value={f.sesion} onChange={e=>ver(+e.target.value-1361)} style={{width:"100%",accentColor:"var(--acento)"}}/>
    </label>
    <div className="accionesTaller">
      <button type="button" className="botonMini" disabled={anterior<0} onClick={()=>ver(anterior)}>Excepción anterior</button>
      <button type="button" className="botonMini" disabled={siguiente<0} onClick={()=>ver(siguiente)}>Siguiente excepción</button>
      <button type="button" className="botonMini" onClick={()=>ver(0)}>Inicio</button>
    </div>
    <div aria-live="polite">
      <p>Sesión {f.sesion} · <b>{f.excepcion?"Supera el VaR":"Dentro del umbral"}</b></p>
      <p>Estimación con pérdidas de {f.sesion-ventana} a {f.sesion-1}. Pesos DAX y CAC de {peso} % y {100-peso} %.</p>
      <div className="tablaCaja"><table className="tabla">
        <thead><tr><th>Pérdida</th><th>VaR</th><th>ES</th></tr></thead>
        <tbody><tr>{[f.perdida,f.umbral,f.es].map((v,j)=><td key={j}>{num(v,3)} %</td>)}</tr></tbody>
      </table></div>
    </div>
    <small>Los signos negativos corresponden a ganancias. Se compara antes de redondear.</small>
  </>;
  return <div className="seminario previsionPIB proyectoAplicado">
    <div className="controlesProyecto">
      <Selector titulo="Peso del DAX (%)" valor={peso} cambiar={ponderar} opciones={pesos}/>
      <Selector titulo="Ventana (sesiones)" valor={ventana} cambiar={ampliar} opciones={ventanas}/>
      <Selector titulo="Confianza (%)" valor={nivel} cambiar={fijar} opciones={niveles}/>
    </div>
    <div role="status" className="saldoProyecto">
      <b>{a.x} excepciones en 500 sesiones</b> · {num(a.x/5)} % observado frente a {100-nivel} % nominal
      <div>Esperadas al nivel nominal · {a.esperadas} · Racha máxima · {a.maxima}</div>
      <div>Kupiec · {num(a.lr,3)} · {a.lr>3.841459?"Supera":"No supera"} el umbral asintótico al 5 %</div>
    </div>
    <GraficoRiesgo filas={a.filas} actual={i} panel={panel}/>
    {panel}
  </div>;
}
