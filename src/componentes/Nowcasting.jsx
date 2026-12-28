import React from "react";
import {nowcast,panel,objetivos,opciones,etapas,nombres,modelos} from "../nowcasting.js";
import {replicaNowcasting} from "../replicaNowcasting.js";
import {fmt} from "../practica.js";

const fecha=d=>d.split("-").reverse().join("/");
const tasa=x=>fmt(x,3)+" %";
const pp=x=>fmt(x,3)+" pp";
export function resumenNow(config){
  const r=nowcast(...config);
  const metodo=`${r.t} · ${fecha(r.fecha)} · ${r.ventana?"Últimos ocho trimestres":"Ventana expansiva"} · λ = ${r.lambda}`;
  const cifras=modelos.map((m,i)=>[m,tasa(r.pred[i])]);
  const anexos=[...r.rondas.map(a=>[fecha(a.fecha),...modelos.map((m,i)=>m+" · "+tasa(a.pred[i])+" · MAE "+pp(a.errores[i].mae))].join("\n")),
    ...r.filas.flatMap(f=>f.celdas.map((c,i)=>[f.t,nombres[i],c.fecha,c.url].join(" · ")))];
  return {r,metodo,cifras,anexos,archivos:replicaNowcasting(...config)};
}

function Desenlace({r,apuesta,guardar}){
  const [valor,escribir]=React.useState("");
  const v=valor.trim().replace(",",".").replace("−","-");
  const valido=/^[+-]?\d{1,2}(\.\d{1,4})?$/.test(v);
  const avance=panel.find(f=>f.t===r.t).celdas[4];
  return <div className="invJuicio">
    <h3>Tu previsión para {r.t}</h3>
    {apuesta?<>
      <p role="status">Registraste {tasa(+apuesta)} para este corte y estos ajustes.</p>
      {avance&&<p>El <a target="_blank" rel="noreferrer" href={avance.url}>avance del {fecha(avance.fecha)} ↗</a> fue del <b>{fmt(avance.x,1)} %</b>. Tu error fue de {pp(avance.x-apuesta)}. El de U-MIDAS fue de {pp(avance.x-r.pred[3])}. Este resultado queda fuera del entrenamiento y de las descargas de datos.</p>}
      <button onClick={()=>{escribir("");guardar("");}}>Repetir el reto</button>
    </>:<>
      <label>Tasa intertrimestral en % <input inputMode="text" maxLength={8} placeholder="Ej. 0,45" value={valor} onChange={e=>escribir(e.target.value)}/></label>
      <button disabled={!valido} onClick={()=>guardar(String(+v))}>{avance?"Guardar y revelar el avance":"Guardar previsión"}</button>
      {valor&&!valido&&<p role="status">Escribe una tasa entre −99,9999 y 99,9999 sin el símbolo %.</p>}
    </>}
    {!avance&&<p>Trimestre abierto. El archivo termina con los indicadores de octubre. La previsión es un ejercicio docente y aún no hay avance para puntuarla.</p>}
  </div>;
}

function Comparacion({r,Tabla}){
  const mejor=Math.min(...r.errores.map(e=>e.mae));
  const ganadores=modelos.filter((_,i)=>Math.abs(r.errores[i].mae-mejor)<1e-10);
  const delta=r.errores[3].mae-r.rondas[0].errores[3].mae;
  const max=Math.max(...r.errores.map(e=>e.mae));
  return <>
    <h3>¿Qué habría funcionado mejor?</h3>
    <p>En cada trimestre desde 2024T1 repetimos el mismo corte y volvemos a estimar con los avances anteriores. Los cuatro modelos se evalúan sobre los mismos {r.pruebas.length} {r.pruebas.length===1?"trimestre":"trimestres"}. El error es avance menos previsión.</p>
    <div className="invErrores" aria-label="Error absoluto medio en puntos porcentuales">{modelos.map((m,i)=><div key={m}>
      <span>{m}</span><div aria-hidden="true"><i style={{width:100*r.errores[i].mae/max+"%"}}/></div><b>{pp(r.errores[i].mae)}</b>
    </div>)}</div>
    <p><b>Menor error absoluto medio (MAE) · {ganadores.join(" y ")}.</b> {r.k?<>Frente al primer corte, el MAE de U-MIDAS {delta<0?"baja":"sube"} {pp(Math.abs(delta))}.</>:"Con un solo mes por indicador, agrupar o separar produce el mismo resultado."} {r.pruebas.length<5&&"Hay menos de cinco errores. Avanza varios trimestres antes de sacar conclusiones."}</p>
    <details><summary>Comparar todos los cortes y auditar cada error</summary>
      <Tabla titulo="MAE de cada corte en pp" cab={["Información",...modelos]} filas={r.rondas.map((a,i)=>[etapas[i],...a.errores.map(e=>fmt(e.mae,4))])}/>
      <Tabla titulo="Precisión en el corte elegido · pp" cab={["Modelo","Error medio","MAE","RMSE"]} filas={modelos.map((m,i)=>[m,...["sesgo","mae","rmse"].map(v=>fmt(r.errores[i][v],4))])}/>
      <p>El error medio positivo indica infrapredicción. El MAE promedia los valores absolutos. La raíz del error cuadrático medio (RMSE) penaliza más los errores grandes.</p>
      <Tabla titulo="Avance en % y errores con signo en pp" cab={["Trimestre","Corte","Avance",...modelos]} filas={r.pruebas.map(p=>[p.t,fecha(p.fecha),fmt(p.y,1),...p.e.map(e=>fmt(e,4))])}/>
    </details>
  </>;
}

export default function Nowcasting({salida,cambiar,Selector,Tabla,apuesta,guardar,inicial}){
  const {r,cifras}=salida;
  const {t,k,ventana,lambda,libre}=r;
  const celdas=r.filas.at(-1).celdas;
  const enlace=c=><a target="_blank" rel="noreferrer" href={c.url}>{fmt(c.x,1)} %<small>{fecha(c.fecha)} ↗</small></a>;
  const fases=opciones(t);
  return <>
    <div className="mmFila"><p className="selloCampus">Mesa de previsión · España</p><button onClick={()=>cambiar(inicial)}>Restablecer modelo</button></div>
    <h2>Reconstruye la información del día</h2>
    <div className="invAjustes">
      <Selector titulo="Trimestre objetivo" valor={t} opciones={Object.fromEntries(objetivos.map(q=>[q,q+(opciones(q).length===1?" · abierto":"")]))} cambiar={q=>cambiar([q,Math.min(k,opciones(q).length-1),ventana,lambda])}/>
      <Selector titulo="Corte informativo" valor={k} opciones={fases} cambiar={v=>cambiar([t,+v,ventana,lambda])}/>
      <Selector titulo="Muestra de estimación" valor={ventana} opciones={{0:"Expansiva desde 2021T1",8:"Móvil de 8 trimestres"}} cambiar={v=>cambiar([t,k,+v,lambda])}/>
      <Selector titulo="Penalización de pendientes" valor={lambda} opciones={{0:"λ = 0 · Mínimos cuadrados",1:"λ = 1 · Ridge",10:"λ = 10 · Ridge"}} cambiar={v=>cambiar([t,k,ventana,+v])}/>
    </div>
    <div className="mmFila">
      <button disabled={k===0} onClick={()=>cambiar([t,k-1,ventana,lambda])}>← Anterior</button>
      <b>{fecha(r.fecha)}</b>
      <button disabled={k===fases.length-1} onClick={()=>cambiar([t,k+1,ventana,lambda])}>Siguiente →</button>
    </div>
    <div className="invMeses">{[0,1,2,3].map(i=><div key={i}><small>{nombres[i]}</small>{celdas[i]?enlace(celdas[i]):<span>Pendiente</span>}</div>)}</div>
    <p>Estimación con {r.n} avances desde {r.desde}. El primer corte espera a tener ambos indicadores del primer mes. Cada publicación posterior añade una columna también al entrenamiento.</p>
    <div className="invCifras" role="status">{cifras.map(([m,v])=><div key={m}><small>{m}</small><strong>{v}</strong></div>)}</div>
    {k>0&&<p>Al incorporar el {nombres[k+1]}, U-MIDAS pasa de {tasa(r.rondas[k-1].pred[3])} a {tasa(r.pred[3])}. El cambio de <b>{pp(r.pred[3]-r.rondas[k-1].pred[3])}</b> incluye la reestimación de todos los coeficientes.</p>}
    <details><summary>Reconstruir la ecuación y sus aportaciones</summary>
      <p>Las referencias repiten el último avance o la media de la muestra. El modelo agrupado toma la media de las tasas mensuales disponibles de cada indicador y estima dos pendientes. U-MIDAS deja una pendiente libre por indicador y mes, hasta cuatro. Ambos incorporan una constante.</p>
      <p>Para cada regresión minimizamos la suma de errores al cuadrado más λ por la suma de pendientes al cuadrado. Centramos las tasas en sus medias de entrenamiento, sin dividir por su desviación típica. La constante queda sin penalizar. Con λ positivo, el efecto depende de la escala y del número de observaciones.</p>
      <Tabla titulo="U-MIDAS · aportación = pendiente × (dato − media)" cab={["Variable","Dato (%)","Media (%)","Pendiente","Aporte (pp)"]} filas={celdas.map((c,i)=>[nombres[i],fmt(c.x,1),fmt(libre.m[i],4),fmt(libre.b[i],4),fmt(libre.aporte[i],4)])}/>
      <p>Media del PIB ({tasa(libre.base)}) + suma de aportaciones ({pp(libre.pred-libre.base)}) = {tasa(libre.pred)}. Calculamos antes de redondear. El aporte de una variable en la ecuación final puede diferir del cambio entre cortes.</p>
    </details>
    <Desenlace key={salida.metodo} {...{r,apuesta,guardar}}/>
    <Comparacion {...{r,Tabla}}/>
    <details><summary>Consultar las {r.filas.reduce((a,f)=>a+f.celdas.length,0)} publicaciones utilizadas hasta el corte</summary>
      <p>Abre cada cifra para comprobar la nota original del INE. La ventana móvil usa ocho filas anteriores en cada estimación. Se conserva el resto para reconstruir los ejercicios históricos.</p>
      <Tabla titulo="Archivo de primeras tasas en %" cab={["Trimestre",...nombres]} filas={[...r.filas].reverse().map(f=>[f.t,...nombres.map((_,i)=>f.celdas[i]?enlace(f.celdas[i]):"—")])}/>
    </details>
  </>;
}
