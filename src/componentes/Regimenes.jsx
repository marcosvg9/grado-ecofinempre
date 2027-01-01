import Ampliable from "./Ampliable.jsx";
import React from "react";
import {Replica} from "./Seminario.jsx";
import {costes} from "../avanzado/validacionCiclo.js";
import {metodologia,parametros,rejilla,nombres,periodos} from "../avanzado/regimenes.js";
import {replicaRegimenes} from "../avanzado/replicaRegimenes.js";
import {fmt} from "../practica.js";
import "./regimenes.css";

const tintas=["#006459","#ab4b13","#514591"];
const porcentaje=p=>p>.99995?"> 99,99 %":p<.00005?"< 0,01 %":fmt(100*p)+" %";
function Trayectoria({filas,umbrales}){
  const [indice,mover]=React.useState(()=>filas.findIndex(f=>f.y));
  const f=filas[indice],ultimo=filas.length-1;
  const x=i=>48+542*i/ultimo,y=p=>201-184*p;
  const fechas=[0,Math.floor(ultimo/2),ultimo];
  const inicio=filas.findIndex(v=>v.y),fin=filas.findLastIndex(v=>v.y);
  const panel=<>
    <label>Explorar mes · <strong>{f.mes} · {f.y?"Recesión":"Expansión"}</strong>
      <input type="range" min="0" max={ultimo} value={indice} aria-valuetext={f.mes} onChange={e=>mover(+e.target.value)}/>
    </label>
    <div className="mesesReg">
      <button type="button" className="botonMini" disabled={!indice} onClick={()=>mover(indice-1)}>← Anterior</button>
      <button type="button" className="botonMini" onClick={()=>mover(inicio)}>Inicio de recesión</button>
      <button type="button" className="botonMini" disabled={indice===ultimo} onClick={()=>mover(indice+1)}>Siguiente →</button>
    </div>
    <div className="lecturaReg" role="status">{nombres.map((nombre,j)=><div key={j} style={{borderTopColor:tintas[j]}}>
      <b>{nombre}</b><strong>{porcentaje(f.prob[j])}</strong>
      <small>{f.prob[j]>=umbrales[j]/100?"Aviso":"Sin aviso"} · {umbrales[j]} %</small>
    </div>)}</div>
    <p>Δ paro <b>{fmt(f.d[0])} pp</b> · Caída industrial <b>{fmt(f.d[1])} %</b>. Una caída negativa indica crecimiento.</p>
    <p>Markov asignaba <b>{porcentaje(f.previa)}</b> al régimen adverso antes de observar el mes. Con los dos datos, la probabilidad filtrada pasa a <b>{porcentaje(f.prob[0])}</b>.</p>
  </>;
  return <figure className="serieReg">
    <figcaption>Probabilidad mensual · La franja sombreada indica recesión según USREC</figcaption>
    <Ampliable titulo="Probabilidad de recesión · USREC" panel={panel}>
    <svg viewBox="-8 0 660 240" aria-hidden="true">
      <rect x={x(inicio-.5)} y="17" width={x(fin+.5)-x(inicio-.5)} height="184" fill="#e2dbce"/>
      {[0,.25,.5,.75,1].map(p=><g key={p}><path stroke="#b6c8c0" d={"M48 "+y(p)+"H590"}/><text x="40" y={y(p)+5} textAnchor="end">{p*100}</text></g>)}
      {fechas.map(i=><text x={x(i)} key={i} y="227" textAnchor="middle">{filas[i].mes}</text>)}
      {tintas.map((color,j)=><polyline key={j} stroke={color} fill="none" strokeWidth={j?2.8:3.3}
        strokeDasharray={["","8 4","2 4"][j]} points={filas.map((v,i)=>x(i)+","+y(v.prob[j])).join(" ")}/>)}
      <path d={"M"+x(indice)+" 10V209"} stroke="#1b3030" strokeWidth="1.5"/>
      {tintas.map((color,j)=><circle key={j} cx={x(indice)} cy={y(f.prob[j])} r={7-2*j} stroke={color} strokeWidth="2" fill="white"/>)}
    </svg>
    </Ampliable>
    {panel}
    </figure>;
}

export default function Regimenes({a,r,abierto,guardar,Tabla}){
  const {coste,manual}=r;
  const periodo=Number(abierto);
  const archivos=React.useMemo(()=>abierto?replicaRegimenes(coste,manual):null,[abierto,coste,manual]);
  const res=r.resultados[periodo];
  const min=Math.min(...res.map(m=>m.perdida));
  return <section className="mmPapel comparadorReg">
    <p className="selloCampus">Modelos probabilísticos · Estados Unidos</p>
    <h2>¿Qué probabilidad de recesión sugieren los datos?</h2>
    <p>Markov identifica un régimen de deterioro sin ver las fechas de recesión. Logit y probit aprenden de la cronología de USREC. Los tres usan los cambios mensuales del paro y de la producción industrial, con parámetros estimados en 1990–2006.</p>
    <div className="invAjustes">
      <label>Penalización por omisión
        <select value={coste} onChange={e=>guardar(+e.target.value,manual,false)}>{costes.map(k=><option key={k} value={k}>{k} {k===1?"punto":"puntos"}</option>)}</select>
      </label>
      <label>Umbral de probabilidad
        <select value={manual} onChange={e=>guardar(coste,+e.target.value,false)}>
          <option value="0">Automático por modelo</option>
          {rejilla.map(k=><option key={k} value={k}>{k} % para los tres</option>)}
        </select>
      </label>
    </div>
    <p>Cada falsa alarma cuesta un punto. {manual?"El umbral común permite comparar las tres señales con la misma exigencia.":"Se elige para cada modelo el umbral de menor coste en 2007–2019 entre 19 opciones del 5 % al 95 %."} Cambiar los controles cierra la prueba.</p>
    <Tabla {...r.tablas[0]}/>
    <div className="accionReg">
      <button type="button" className="boton" onClick={()=>guardar(coste,manual,!abierto)}>{abierto?"Volver a 2007–2019":"Probar los tres modelos en 2020–2024"}</button>
      <small>Los parámetros y umbrales quedan fijos al abrir la prueba. Si cambias la regla tras ver el resultado, interprétalo como sensibilidad.</small>
    </div>
    {abierto&&<Tabla {...r.tablas[1]}/>}
    <h3>{periodos[periodo]} · {abierto?"Prueba fuera de muestra":"Selección de umbrales"}</h3>
    <p role="status">Menor coste entre los tres modelos · <b>{nombres.filter((_,j)=>res[j].perdida===min).join(" y ")} ({min} {min===1?"punto":"puntos"})</b>. Sin emitir avisos el coste sería {coste*(res[0].vp+res[0].fn)} puntos.</p>
    <p>El índice de Brier mide el error cuadrático medio de las probabilidades. Cuanto menor, mejor. Asignar siempre la frecuencia histórica del {fmt(a.frecuencia*100)} % da {fmt(r.base[periodo],4)} en este periodo. Cambiar solo el umbral modifica las alertas y conserva el Brier.</p>
    <Trayectoria key={periodo} filas={r.tramos[periodo]} umbrales={r.umbrales}/>
    <p className="invAviso">El estado de deterioro de Markov es una aproximación a la recesión. Cada periodo contiene un solo episodio y las series están revisadas. Las señales clasifican el mes de referencia. Para conocerlas habría que esperar a la publicación de ambos indicadores.</p>
    <details><summary>Cómo se estiman los modelos y qué significan los parámetros</summary>
      {metodologia.map(t=><p key={t}>{t}</p>)}
      {parametros(a).map(t=><Tabla key={t.titulo} {...t}/>)}
      <p>La duración media es 1 / (1 − probabilidad de permanecer en el estado). Las probabilidades de transición son constantes. Un cambio de régimen puede producirse antes o después de esa duración.</p>
      <p><a href="#/ficha/4.12">Logit, probit y efectos marginales</a> · <a href="#/ficha/23.06">Modelos en espacio de estados</a></p>
    </details>
    <details><summary>Ejercicio resuelto · ¿Qué aporta el dato del mes?</summary>
      <p>Supón que el mes anterior terminó con un 20 % de probabilidad de deterioro. Multiplica el 80 % favorable por la probabilidad de entrar en deterioro y el 20 % restante por la de permanecer en él.</p>
      <p>0,80 × {fmt(a.markov.q[0],5)} + 0,20 × {fmt(a.markov.q[1],5)} = {fmt(100*(.8*a.markov.q[0]+.2*a.markov.q[1]))} % antes de observar los indicadores. Si los nuevos datos son igual de verosímiles bajo ambos estados, la actualización conserva esa probabilidad.</p>
    </details>
    {abierto&&<details><summary>Descargar probabilidades y reproducir los tres modelos</summary>
      <p>El CSV incluye las probabilidades de 216 meses, los umbrales y los avisos. Los programas muestran las probabilidades y después los resultados por periodo (0 selección, 1 prueba) y modelo (0 Markov, 1 logit, 2 probit). Si falta el aviso, el retraso vale −1.</p>
      <a className="invBoton" download="probabilidades-recesion.csv" href={"data:text/csv;charset=utf-8,"+encodeURIComponent(r.csv)}>Descargar probabilidades CSV ↓</a>
      <Replica nombre="regimenes-recesion" archivos={archivos} bloque={null}/>
    </details>}
  </section>;
}
