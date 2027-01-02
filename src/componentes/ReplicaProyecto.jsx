import React from "react";
import {Replica} from "./Seminario.jsx";
import {archivosProyecto,compararProyecto} from "../avanzado/comparacionEspecialidad.js";
import {estratos} from "../avanzado/disenosEspecialidad.js";
import Ampliable from "./Ampliable.jsx";

const notas={
  crecimiento:"En las filas g_pct = 3, lee fcff4 y ev para roic_pct = 6 y 12. La columna terminal_actual ya descuenta tres años. El CSV contiene las cuentas de partida.",
  afijacion:"Filtra n = 20. La columna optima vale 0 para el reparto proporcional y 1 para el óptimo. Compara ee y sur. Para la reducción de varianza calcula 100 × (1 − (EE óptimo / EE proporcional)²). Python busca el óptimo por programación dinámica y R asigna unidades sucesivas.",
  sintetico:"Lee el primer número (RMSPE previo) y el cuarto (brecha media) de cada salida.",
  estructural:"Filtra H = 4 y variable = 1. Usa las columnas observado, sin_monetaria y monetaria.",
  desigualdad:"En la salida numérica toma el sexto valor (Gini final) y el octavo (S80/S20 final) de cada escenario. Las filas de percentiles siguen a los cinco grupos.",
  riesgo:"Los programas calculan todas las carteras. Filtra peso = 60 y nivel = 95. Para cada ventana toma total_excepciones y LR una sola vez. Se repiten en las 500 filas de sesión."
};
const n=v=>v.toLocaleString("es-ES",{maximumFractionDigits:4});
function Comparacion({datos,nombres}){
  const {filas,titulo,eje,inicio,unidad}=datos;
  const [indice,mover]=React.useState(Math.max(0,inicio));
  const f=filas[indice],riesgo=!!f.limites,ultimo=filas.length-1;
  const empresa=unidad==="M€",muestra=unidad==="USD";
  const limite=datos.max||(riesgo?Math.ceil(Math.max(...filas.at(-1).y)/5)*5:100);
  const x=i=>48+520*i/ultimo,y=z=>222-z*198/limite;
  const colores=["#096958","#a34517"];
  const saltar=paso=>{
    for(let i=indice+paso;i>=0&&i<=ultimo;i+=paso)if(filas[i].distintas)return i;
    return -1;
  };
  const ant=saltar(-1),sig=saltar(1);
  const panel=<>
    <div className="espPares">{nombres.map((t,j)=><div key={t} style={{borderColor:colores[j]}}>
      <b>{t} · {n(f.y[j])} {unidad}</b>
      <small>{empresa?"Flujo 4 · "+n(f.modelos[j].flujo)+" M€":muestra?"Reparto · "+f.modelos[j].a.join(" · "):riesgo?"VaR del día · "+n(f.limites[j])+" %":"Antes · "+n(f.previos[j])+" %"}</small>
    </div>)}</div>
    <label>{eje} · {n(f.x)}<input type="range" min="0" max={ultimo} value={indice} aria-valuetext={n(f.x)} onChange={ev=>mover(+ev.target.value)}/></label>
    {empresa?<p role="status">Diferencia de valor al pasar del 6 al 12 % de rentabilidad · {n(f.y[1]-f.y[0])} M€</p>:
      muestra?<p role="status">{f.x===50?"Censo completo. La varianza de muestreo es cero en ambos diseños.":"Reducción de varianza · "+n(100*(1-(f.y[1]/f.y[0])**2))+" %"}</p>:
      riesgo?<><p role="status">Pérdida diaria · {n(f.perdida)} % · {f.distintas?"Los modelos discrepan":f.perdida>f.limites[0]?"Ambos registran excepción":"Ninguno registra excepción"}</p>
      <div className="espFila"><button type="button" className="cta suave" disabled={ant<0} onClick={()=>mover(ant)}>← Discrepancia anterior</button>
      <button type="button" className="cta suave" disabled={sig<0} onClick={()=>mover(sig)}>Siguiente discrepancia →</button></div></>:
      <p role="status">Diferencia de cuota tras el reparto (raíz menos por persona) · {n(f.y[0]-f.y[1])} pp</p>}
  </>;
  return <figure className="espGraf">
    <figcaption>{titulo}</figcaption>
    <p>{empresa?"El eje vertical muestra miles de millones de euros. Las cifras del panel están en millones. Desliza hasta el crecimiento cero para localizar el punto común.":muestra?"Error estándar en dólares. El reparto sigue el orden Centro Norte, Noreste, Sur y Oeste. Mueve el selector para comprobar el efecto del redondeo.":riesgo?"Compara el recuento desde la sesión 1361. Salta a los días en que solo una ventana detecta una excepción.":"La diagonal indica igualdad. Cada curva ordena los hogares según su propia escala. Un mismo percentil puede reunir hogares distintos."}</p>
    <Ampliable titulo={titulo} panel={panel}>
      <svg viewBox="0 0 615 281" role="img" aria-label={titulo+" por "+eje+". Verde continuo para "+nombres[0]+", ocre discontinuo para "+nombres[1]}>
        {[0,1,2,3,4].map(k=>{
          const i=Math.round(ultimo*k/4),v=limite*k/4;
          return <g key={k}><path d={"M48 "+y(v)+"H568"} stroke="#b3c9c4"/>
            <text x="41" y={y(v)+5} textAnchor="end">{n(empresa?v/1000:v)}</text>
            <text x={x(i)} y="246" textAnchor="middle">{n(filas[i].x)}</text></g>;
        })}
        <text x="308" y="273" textAnchor="middle">{eje}</text>
        {!riesgo&&!datos.max&&<path d="M48 222L568 24" stroke="#829790" strokeDasharray="4 4"/>}
        <path d={"M"+x(indice)+" 14V223"} stroke="#334741"/>
        {colores.map((c,j)=><g key={c} stroke={c} strokeWidth="2.8" fill="none">
          <path strokeDasharray={j?"6 4":undefined} d={filas.map((r,i)=>(i?(riesgo?"H":"L"):"M")+x(i)+(i&&riesgo?"V":" ")+y(r.y[j])).join(" ")}/>
          <circle cx={x(indice)} cy={y(f.y[j])} r={j?4:7} fill="white"/>
        </g>)}
      </svg>
    </Ampliable>
    {panel}
    {empresa&&<details>
      <summary>Del beneficio operativo al valor de hoy</summary>
      <p>Beneficio operativo después de impuestos del año 4 = 7.554 × 0,75 × 1,04³ × 1,02. Multiplica por (1 − g/ROIC) para obtener el flujo libre del año 4. Usa tasas en tanto por uno.</p>
      <p>Valor terminal hoy = flujo 4 / (0,08 − g) / 1,08³. Añade el valor actual de los tres primeros flujos, {n(f.modelos[0].ev-f.modelos[0].terminal)} M€. El modelo supone riesgo constante y retornos sostenibles a perpetuidad.</p>
      {f.modelos.map((m,j)=><p key={j}><b>{nombres[j]}</b> · Terminal descontado de {n(m.terminal)} M€, el {n(100*m.terminal/m.ev)} % del valor total.</p>)}
    </details>}
    {muestra&&<details>
      <summary>Reconstruir el reparto regional y su varianza</summary>
      <p><a href="https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/state.html" target="_blank" rel="noreferrer">R · state.x77 y state.region ↗</a>. La columna Income es la renta por habitante de 1974. Esta población histórica permite calcular las varianzas de antemano.</p>
      <div className="espTabla"><table>
        <caption>Estados seleccionados con n = {f.x}</caption>
        <thead><tr>{["Región","N","S (USD)","Prop.","Ópt."].map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead>
        <tbody>{estratos.map(({region,N,s2},i)=><tr key={region}><th scope="row">{["Centro Norte","Noreste","Sur","Oeste"][i]}</th><td>{N}</td><td>{n(Math.sqrt(s2))}</td>{f.modelos.map((m,j)=><td key={j}>{m.a[i]}</td>)}</tr>)}</tbody>
      </table></div>
      <p>Para cada región, calcula S² con divisor N − 1 y llama m al número seleccionado. Suma (N/50)² × S² × (1/m − 1/N) y toma la raíz cuadrada del total para obtener el error estándar.</p>
      <p>En el reparto proporcional redondea n × N/50 hacia abajo con un mínimo de dos. Asigna cada plaza restante al mayor déficit respecto a la cuota exacta, desempatando en el orden de la tabla.</p>
      <p>Para el óptimo, empieza con dos por región. Añade cada plaza donde más baje la varianza, entre regiones aún sin completar. La reducción es (N/50)² × S² / [m(m + 1)]. Como las ganancias sucesivas decrecen, esta regla alcanza el mínimo entero con costes iguales.</p>
    </details>}
  </figure>;
}
export default function ReplicaProyecto({proyecto}){
  const [indice,seleccionar]=React.useState(0);
  const {lab,disenos,nombres}=proyecto;
  const datos=React.useMemo(()=>compararProyecto(proyecto),[proyecto]);
  const archivos=React.useMemo(()=>archivosProyecto(lab,disenos[indice]),[indice,lab,disenos]);
  return <>
    {datos&&<Comparacion datos={datos} nombres={nombres}/>}
    <details className="espReplica">
      <summary>Replicar los dos escenarios en R y Python</summary>
      <p>{notas[lab]}</p>
      {!["riesgo","afijacion","crecimiento"].includes(lab)&&<label>Escenario <select value={indice} onChange={ev=>seleccionar(+ev.target.value)}>{nombres.map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label>}
      <Replica key={indice} archivos={archivos} nombre={lab==="riesgo"?"auditoria-var":lab+"-"+(indice+1)} bloque={null}/>
    </details>
  </>;
}
