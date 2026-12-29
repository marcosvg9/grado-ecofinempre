import React from "react";
import {fmt} from "../practica.js";
import {baseTaller,opcionesTaller} from "../opcionesTaller.js";
import {taller} from "../contrastes.js";
import {talleres,etiquetas} from "../talleresInvestigacion.js";
import {fechaES} from "../tfg.js";

export function resumenTaller(id,config){
  const r=taller(id,config);
  const cifras=r.valores.map((v,i)=>[etiquetas[id][i],fmt(v,id==="anticipacion"&&i===4?0:3)]);
  const anexos=r.f?[...r.urls,`Tasas de horas · ${r.f.h1} % y ${r.f.h2} %`]:[];
  return {r,metodo:r.metodo,archivos:r.archivos,cifras,anexos};
}

function Brechas({r,config,Tabla}){
  const [a]=config,[,did,base,seleccion,n]=r.valores;
  const x=[50,150,350],max=Math.max(2000,...r.medias.flatMap(m=>[Math.abs(m.brecha),Math.abs(m.base)]));
  const y=v=>90-66*v/max;
  return <>
    <p>Simula un aumento de los ingresos de cada tratado en 1975. Después, solo en 1978, retira las {r.omitidos} observaciones tratadas de mayor ingreso que indica el selector. Redondeamos el número de bajas hacia abajo. El control sigue completo.</p>
    <figure className="invBrechas">
      <figcaption><b>Brecha entre grupos · USD de 1982</b><br/>Línea discontinua para los datos originales y continua para tu escenario.</figcaption>
      <svg viewBox="0 0 400 205" role="img" aria-label="Brechas de ingresos. Los valores numéricos figuran en la tabla siguiente.">
        <path d="M20 90 H380" stroke="currentColor" opacity=".4"/>
        <text x="4" y="95">0</text>
        {["base","brecha"].map((k,j)=><g key={k} stroke={j?"#11655b":"#a54c19"} fill="none">
          <polyline strokeWidth={j?3:5} strokeDasharray={j?"none":"6 6"} points={r.medias.map((m,i)=>x[i]+","+y(m[k])).join(" ")}/>
          {r.medias.map((m,i)=><circle key={i} cx={x[i]} cy={y(m[k])} r={j?4:7} fill={j?"#11655b":"white"} strokeWidth="2"/>)}
        </g>)}
        {r.medias.map((m,i)=><g textAnchor="middle" key={i}>
          <text x={x[i]} y={y(m.brecha)-12}>{fmt(m.brecha,0)}</text>
          <text x={x[i]} y="194">{[1974,1975,1978][i]}</text>
        </g>)}
      </svg>
    </figure>
    <Tabla titulo="Medias y brechas de ingresos · USD de 1982" cab={["Año","N tratado","Tratados","Control","Brecha simulada","Brecha original"]} filas={r.medias.map((m,i)=>[[1974,1975,1978][i],i===2?n:185,...[m.trat,m.control,m.brecha,m.base].map(v=>fmt(v,3))])}/>
    <h3>De la referencia al escenario</h3>
    <p>{fmt(base)} − {fmt(a)} + ({fmt(seleccion)}) = <b>{fmt(did)} dólares</b>. El adelanto se resta porque eleva el punto de partida. La selección solo modifica la media final. Calculamos antes de redondear.</p>
    <p>{did<0?"La estimación cambia de signo respecto al panel completo.":"La estimación sigue siendo positiva."} {r.omitidos?"Las dos brechas previas son idénticas a las que obtendrías con esta anticipación y sin bajas.":"Mantén la anticipación en cero y retira el 10 % superior para poner a prueba la conclusión."}</p>
  </>;
}

function Precision({r,config,Tabla}){
  const [est,ee,li,ls,error,rev]=r.valores,{f}=r;
  return <>
    <h3>1 · Precisión de la encuesta</h3>
    <Tabla titulo="Población, muestra y pesos por tipo de centro" cab={["Tipo","Población","Muestra","Peso por centro","Media API"]} filas={r.grupos.map(g=>[g.tipo,g.m,g.n,fmt(g.peso,4),fmt(g.media,2)])}/>
    <p>{config[1]?"Cada peso es Nₕ/nₕ. La suma de los pesos de cada tipo reproduce su población exacta.":"Cada centro representa 6.194/200 = 30,97 centros. Comprueba qué totales por tipo se obtienen al multiplicar ese peso por cada tamaño muestral."}</p>
    <p>La media estimada es <b>{fmt(est,3)}</b> puntos. El intervalo normal aproximado del 95 % va de {fmt(li,3)} a {fmt(ls,3)}. Se obtiene sumando y restando 1,96 veces el error estándar de {fmt(ee,3)}.</p>
    <details><summary>Derivar la varianza y contrastar con el censo</summary>
      <p>Con muestreo simple usamos (1 − n/N) s²/n. Si condicionamos a los tamaños de muestra por tipo, sumamos (Nₕ/N)² (1 − nₕ/Nₕ) sₕ²/nₕ. Las varianzas muestrales llevan divisor n − 1 en su grupo. Extrae la raíz cuadrada del resultado.</p>
      <p>En el marco completo, la media es {fmt(r.verdad,3)}. El error observado es estimación menos media poblacional, {fmt(error,3)} puntos. Puede tener signo negativo. El error estándar mide dispersión entre muestras y siempre es no negativo.</p>
    </details>
    <h3>2 · Revisión de las horas en España · {f.periodo}</h3>
    <Tabla titulo="Horas trabajadas · variación interanual ajustada" cab={["Publicación","Fecha","Tasa"]} filas={[["Avance",f.fechaAvance,f.h1],["Segunda",f.fechaPosterior,f.h2]].map(([tipo,fecha,tasa],i)=>[tipo,<a href={r.urls[i]} key={fecha} target="_blank" rel="noreferrer">{fechaES(fecha)} ↗</a>,fmt(tasa,1)+" %"])}/>
    <p>La segunda tasa menos el avance da <b>{fmt(rev,1)} pp</b>. {rev===0?"La coincidencia a una décima deja abierta la posibilidad de cambios de menor tamaño.":"Esta diferencia resume el cambio publicado. Para atribuirlo a una fuente concreta haría falta descomponer la revisión."}</p>
  </>;
}

export default function Contrastes({id,config,cambiar,salida,Selector,Tabla}){
  const causal=id==="anticipacion";
  const nombres=causal?["Anticipación simulada en 1975","Pérdida selectiva en 1978"]:["Índice por centro","Ponderación de la encuesta","Trimestre de horas"];
  return <section className="mmPapel invModelo">
    <div className="mmFila"><p className="selloCampus">Análisis de sensibilidad</p><button onClick={()=>cambiar(baseTaller[id])}>Restablecer modelo</button></div>
    <h2>{causal?"Cambia el año base o la composición":"Cambia la encuesta y la edición por separado"}</h2>
    <div className="invAjustes">{nombres.map((t,i)=><Selector key={t} titulo={t} opciones={opcionesTaller[id][i]} valor={config[i]} cambiar={v=>cambiar(config.map((n,j)=>i===j?+v:n))}/>)}</div>
    <div className="invCifras" role="status">{(causal?[0,1,2]:[0,1,5]).map(i=><div key={i}><small>{salida.cifras[i][0]}</small><strong>{salida.cifras[i][1]}</strong></div>)}</div>
    {causal?<Brechas r={salida.r} {...{config,Tabla}}/>:<Precision r={salida.r} {...{config,Tabla}}/>}
    <div className="invAviso"><b>Alcance del resultado</b><p>{talleres[id].amenaza}</p></div>
  </section>;
}
