import React from "react";
import {costes,nombreRegla,replicaValidacion,tablasComparacion,metodoComparacion} from "../avanzado/validacionCiclo.js";
import {fmt} from "../practica.js";
import {Replica} from "./Seminario.jsx";
import "./validacionCiclo.css";

const inicio="2007-01";
const salto=[["2008-02","Febrero de 2008"],["2020-03","Marzo de 2020"],["2020-04","Abril de 2020"],["2024-07","Julio de 2024"]];
function MesSahm({r}){
  const [indice,seleccionar]=React.useState(r.datos.findIndex(f=>f.mes==="2008-02"));
  const f=r.datos[indice];
  const indicador=(nombre,v)=><div><small>{nombre}</small><strong>{fmt(v)} pp</strong>
    <b>{v>=.5?"Aviso":"Sin aviso"}</b></div>;
  return <div className="mesSahm">
    <h3>¿Qué indicaba el paro en ese momento?</h3>
    <p>Recorre las dos ediciones del indicador. La fecha corresponde al mes de los datos. El paro se publica después.</p>
    <div className="saltosSahm">{salto.map(([mes,t])=><button type="button" className="botonMini" key={mes}
      aria-pressed={mes===f.mes} onClick={()=>seleccionar(r.datos.findIndex(d=>d.mes===mes))}>{t}</button>)}</div>
    <label>Mes de referencia · <b>{f.mes}</b>
      <input type="range" min="0" max={r.datos.length-1} value={indice} aria-valuetext={f.mes} onChange={e=>seleccionar(+e.target.value)}/>
    </label>
    <div className="extremosSahm"><small>{inicio}</small><small>{r.datos.at(-1).mes}</small></div>
    <div role="status">
      <div className="parSahm">{indicador("Tiempo real",f.original)}{indicador("Serie revisada",f.brecha)}</div>
      <p>Con los datos revisados, la media de tres meses ({fmt(f.media,3)} %) menos el mínimo de las doce medias previas ({fmt(f.minimo,3)} %) da <b>{fmt(f.brecha)} pp</b>. El umbral es 0,50 pp.</p>
      <p><b>{f.aviso!==f.tiempoReal?"La revisión cambia la decisión.":"Ambas ediciones coinciden en la decisión."}</b> {f.modelo?"El modelo elegido avisa.":"El modelo elegido no avisa."} USREC clasifica el mes como {f.y?"recesión":"expansión"}.</p>
    </div>
  </div>;
}

export default function ValidacionCiclo({Tabla,r,abierto,guardar}){
  const {coste}=r;
  const tablas=tablasComparacion(r);
  const a=r.candidatas[0], [modelo,,,nunca]=r.periodos[1];
  const archivos=React.useMemo(()=>replicaValidacion(coste),[coste]);
  return <section className="mmPapel pruebaCiclo">
    <p className="selloCampus">Caso guiado · Validación temporal</p>
    <h2>¿Qué regla habrías elegido en diciembre de 2019?</h2>
    <p>Elige cuánto cuesta pasar por alto un mes de recesión. Con ese criterio se selecciona una de 18 reglas de k medias. Después comprueba cómo respondió durante la pandemia.</p>
    <ol className="tramosCiclo">
      <li><b>1990–2006</b> Ajustar los centros</li>
      <li><b>2007–2019</b> Elegir la regla</li>
      <li data-abierto={abierto}><b>2020–2024</b> {abierto?"Prueba abierta":"Prueba reservada"}</li>
    </ol>
    <fieldset><legend>Coste de omitir un mes recesivo</legend>
      <div className="pesosCiclo">{costes.map(k=><button type="button" aria-pressed={coste===k} key={k}
        onClick={()=>{if(k!==coste)guardar(k,false);}}>{k} {k===1?"punto":"puntos"}</button>)}</div>
      <small>Cada mes de falsa alarma cuesta un punto. Cambiar el coste inicia otra comparación.</small>
    </fieldset>
    <div className="elegidaCiclo" role="status">
      <strong>Regla elegida en 2007–2019</strong>
      <p>Cambios a {r.regla[0]} meses, umbral {fmt((r.regla[1]-1)/2,1)} y {r.regla[2]===1?"un mes":"dos meses"} de confirmación.</p>
      <b>{a.fp} falsas alarmas + {coste} × {a.fn} omisiones = {a.perdida} puntos</b>
    </div>
    <details><summary>Comparar las 18 reglas antes de 2020</summary>
      <p>{metodoComparacion[0]}</p>
      <Tabla titulo="De menor a mayor coste" cab={["Cambio · Umbral · Confirmación","Falsas alarmas","Omisiones","Coste"]}
        filas={r.candidatas.map(f=>[nombreRegla(f.regla),f.fp,f.fn,f.perdida])}/>
    </details>
    <p>{metodoComparacion[1]}</p>
    <Tabla {...tablas[0]}/>
    <p>Con los datos disponibles entonces, Sahm avisó por primera vez dentro de la recesión en <b>{r.periodos[0][2].primera}</b>. Con los revisados, la señal aparece en <b>{r.periodos[0][1].primera}</b>.</p>
    {!abierto?<div>
      <p>Antes de mirar la prueba, piensa qué ocurriría si el próximo episodio recesivo durase solo dos meses. ¿Cuánto margen quedaría para confirmar la señal?</p>
      <button className="boton" type="button" onClick={()=>guardar(coste,true)}>Fijar regla y abrir 2020–2024</button>
    </div>:<>
      <h3>La misma regla en la pandemia y la recuperación</h3>
      <Tabla {...tablas[1]}/>
      <p role="status">Con la regla elegida se detectan <b>{modelo.vp} de 2 meses</b>. Las {modelo.fp} falsas alarmas y la omisión suman <b>{modelo.perdida} puntos</b>. Nunca avisar cuesta {nunca.perdida}. {modelo.perdida<nunca.perdida?"Aquí compensa emitir avisos.":"Con estos costes habría salido más barato guardar silencio."}</p>
      <p>{metodoComparacion[2]}</p>
      <MesSahm r={r}/>
      <p className="invAviso">{metodoComparacion[3]} Si vuelves a elegir costes después de mirar estos resultados, estarás haciendo un análisis de sensibilidad.</p>
      <details><summary>Reproducir la selección y la prueba en R y Python</summary>
        <p>Se imprimen la regla (nivel 0, 1 o 2 para umbrales −0,5, 0 o +0,5) y los resultados en el orden de ambas tablas. Cada fila incluye aciertos recesivos, falsas alarmas, omisiones, aciertos en expansión, coste y retraso en meses (−1 si no hubo aviso). Siguen el número de revisiones que cambian la decisión, los 18 costes ordenados y los tres avisos mensuales en orden de tabla.</p>
        <Replica nombre="validacion-sahm" archivos={archivos} bloque={null}/>
      </details>
      <div className="saltosSahm">
        <a className="invBoton" download="comparacion-sahm.csv" href={"data:text/csv;charset=utf-8,"+encodeURIComponent(r.csv)}>Descargar 216 meses ↓</a>
        <button className="botonMini" type="button" onClick={()=>guardar(coste,false)}>Volver a la selección</button>
      </div>
    </>}
    <small>Este caso tiene periodos y costes propios. El simulador libre que sigue permite explorar otras reglas y conserva sus ajustes por separado.</small>
  </section>;
}
