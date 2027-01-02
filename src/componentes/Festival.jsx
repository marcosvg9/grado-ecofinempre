import React,{useState} from "react";
import {precios,ajustes,taquilla,financiar,mejorPlan,planGuardado,clasesFestival} from "../festival.js";
import {formato} from "../multimedia.js";
import guiones from "../datos/guiones.js";
import {replicaFestival} from "../replicaFestival.js";
import {Replica} from "./Seminario.jsx";
import Ampliable from "./Ampliable.jsx";
import "./festival.css";

const eur=x=>formato(x)+" €";
const verde="#096957",ocre="#ae5724";
const titulo=["Ingresos y costes según la asistencia","Beneficio según el precio","Cómo cubrir la factura de hoy"];
function Curvas({precio,ajuste,cantidad,comparar}){
  const puntos=comparar?precios:[0,200,400,600,800];
  const x=v=>66+450*(comparar?(v-18)/6:v/800);
  const y=v=>comparar?164-v*.052:238-v*.011;
  const ticks=comparar?[-1000,0,1000,2000]:[0,5000,10000,15000,20000];
  const lineas=comparar?[p=>taquilla(p,ajuste).beneficio]:[n=>precio*n,n=>6000+8*n];
  const v=comparar?precio:cantidad;
  const umbral=6000/(precio-8);
  return <svg viewBox="0 0 565 291" role="img" aria-label={comparar?"Beneficio en euros. "+precios.map(p=>p+" € → "+eur(lineas[0](p))).join(", "):"Ingresos y costes en euros. Equilibrio en "+formato(umbral)+" entradas."}>
    {ticks.map(t=><g key={t}><path stroke={t?"#d1dfd7":"#82978c"} d={"M66 "+y(t)+"h450"}/><text x="58" y={y(t)+5} textAnchor="end">{formato(t)}</text></g>)}
    {puntos.map(p=><text key={p} x={x(p)} y="258" textAnchor="middle">{p}</text>)}
    <text x="290" y="284" textAnchor="middle">{comparar?"Precio de entrada (€)":"Entradas vendidas"}</text>
    <path d={"M"+x(v)+" 14V239"} stroke="#567066" strokeDasharray="3 5"/>
    {lineas.map((fn,i)=><g key={i} stroke={i?ocre:verde} strokeWidth="3" fill="white">
      <path d={puntos.map(p=>x(p)+" "+y(fn(p))).join(" ").replace(/^/,"M")} fill="none" strokeDasharray={i?"7 4":undefined}/>
      {(comparar?puntos:[v]).map(p=><circle key={p} cx={x(p)} cy={y(fn(p))} r={p===v?6:3.5} fill={p===v?(i?ocre:verde):"white"}/>)}
    </g>)}
    {!comparar&&<circle cx={x(umbral)} cy={y(precio*umbral)} r="6" fill="white" stroke="#1b3835" strokeWidth="3"/>}
  </svg>;
}
function Factura({f}){
  const filas=[["Caja inicial",4000,verde],["Anticipo neto",f.anticipo,"#36758a"],["Crédito usado",f.credito,"#895f30"],["Sin cubrir",f.deficit,"#b3492d"]];
  const x=v=>186+270*v/16000;
  return <svg viewBox="0 0 565 252" role="img" aria-label={"Pago de "+eur(f.coste)+". "+filas.map(([t,v])=>t+" "+eur(v)).join(", ")}>
    <text x="10" y="21">Factura de hoy</text>
    <text x="551" y="21" textAnchor="end" fontWeight="bold">{eur(f.coste)}</text>
    {filas.map(([t,v,c],i)=>{
      const inicio=filas.slice(0,i).reduce((a,r)=>a+r[1],0),ancho=525/f.coste;
      return <g key={t}>
        <rect x={14+ancho*Math.min(inicio,f.coste)} y="38" width={ancho*Math.max(0,Math.min(v,f.coste-inicio))} height="32" fill={c}/>
        <text x="10" y={111+41*i}>{t}</text>
        <rect x="186" y={95+41*i} width="270" height="17" rx="3" fill="#ecf1ed"/>
        <rect x="186" y={95+41*i} width={x(v)-186} height="17" rx="3" fill={c}/>
        <text x="552" y={111+41*i} textAnchor="end">{eur(v)}</text>
      </g>;
    })}
  </svg>;
}
function Resumen({p,d,a}){
  const actual=financiar(p,d,a),lluvia=financiar(p,d-100,a),mejor=mejorPlan(p,d);
  return <div className="festBalance">
    <h3>Tu informe de cierre</h3>
    <p>{actual.deficit?"Faltan "+eur(actual.deficit)+" para poder celebrar el festival.":"Tras liquidar la taquilla y devolver el crédito quedan "+eur(actual.final)+". Al descontar los 4.000 € iniciales, el resultado es "+eur(actual.neto)+"."}</p>
    <p><b>Con cien ventas menos</b> · {lluvia.ventas} entradas. {lluvia.deficit?"Faltan "+eur(lluvia.deficit)+".":"Pides "+eur(lluvia.credito)+" y el resultado es "+eur(lluvia.neto)+"."}</p>
    <p><b>Menor coste viable</b> · Anticipo del {mejor.porcentaje} % y crédito de {eur(mejor.credito)}. {actual.deficit?"Prueba esta combinación.":"Frente a esta opción, tu financiación cuesta "+eur(Math.max(0,mejor.neto-actual.neto))+" más."}</p>
  </div>;
}

export default function Festival({codigo,indice,medios,guardar,pausar,saltar}){
  const segunda=codigo==="7.08",plan=planGuardado(medios);
  const [libre,cambiar]=useState(!!plan&&!medios[codigo]?.pos);
  const [precio,fijar]=useState(plan?.precio??20);
  const [ajuste,prever]=useState(plan?.ajuste??0);
  const [anticipo,pedir]=useState(plan?.porcentaje??0);
  const [x,y]=clasesFestival[codigo].escenas[indice];
  const p=libre?precio:segunda?20:x,d=libre?ajuste:segunda?x:y,a=libre?anticipo:segunda?y:0;
  const f=financiar(p,d,a);
  const cantidad=!libre&&!segunda&&indice===4?501:f.ventas;
  const comparar=segunda?2:!libre&&indice<6?0:1;
  const guardado=plan&&plan.precio===precio&&plan.ajuste===ajuste&&(!segunda||plan.porcentaje===anticipo);
  const caps=guiones[codigo].capitulos;
  const probar=()=>{pausar();cambiar(true);};
  const datos=segunda?[["Crédito usado",eur(f.credito)],["Falta hoy",eur(f.deficit)],["Resultado neto",f.deficit?"Inviable":eur(f.neto)]]:
    [["Entradas",cantidad],["Facturación",eur(cantidad*p)],["Beneficio",eur(cantidad*(p-8)-6000)]];
  const panel=<>
    <div className="festDatos">{datos.map(([t,v])=><div key={t}><small>{t}</small><b>{v}</b></div>)}</div>
    {!libre?<div className="mmFila"><span>{p} €/entrada · {cantidad} ventas{segunda?" · "+a+" % anticipado":""}</span><button onClick={probar}>Probar mi caso</button></div>:
      segunda?<label>Anticipo · {a} %<input type="range" min="0" max="100" step="10" value={a} onChange={ev=>pedir(+ev.target.value)}/></label>:
      <div className="festCambios"><label>Precio<select value={p} onChange={ev=>fijar(+ev.target.value)}>{precios.map(v=><option key={v} value={v}>{v} €</option>)}</select></label>
        <label>Demanda<select value={d} onChange={ev=>prever(+ev.target.value)}>{ajustes.map(v=><option key={v} value={v}>{v===0?"Central":(v>0?"+":"")+v+" entradas"}</option>)}</select></label></div>}
  </>;
  return <section className="mmPapel fest">
    <div className="festModo"><button aria-pressed={!libre} onClick={()=>cambiar(false)}>Seguir el audio</button>
      <button aria-pressed={libre} onClick={probar}>Mi decisión</button></div>
    {libre&&<small className="festAyuda">El audio explica el ejemplo de 600 ventas a 20 €. Pulsa «Seguir el audio» para sincronizar el gráfico sin perder tus cambios.</small>}
    {!libre&&<div className="mmFila festPasos">
      <button aria-label="Capítulo anterior" disabled={!indice} onClick={()=>saltar(caps[indice-1].inicio)}>←</button>
      <small>{indice+1}/12 · {caps[indice].titulo}</small>
      <button aria-label="Capítulo siguiente" disabled={indice===11} onClick={()=>saltar(caps[indice+1].inicio)}>→</button>
    </div>}
    {segunda&&libre&&<p>{plan?"Tu precio":"Ejemplo sin guardar"} · {p} € × {f.ventas} entradas. <a href="#/multimedia/6.04">Cambiar en la primera clase →</a></p>}
    <h2>{titulo[comparar]}</h2>
    <small>{segunda?"La franja superior muestra la parte de la factura que cubre cada fuente.":comparar?"Beneficio antes de financiar, en euros. El punto verde señala tu precio.":"Ingresos en verde, costes en trazo discontinuo. El círculo blanco marca el equilibrio."}</small>
    <Ampliable titulo={titulo[comparar]} panel={panel}>
      {segunda?<Factura f={f}/>:<Curvas precio={p} ajuste={d} cantidad={cantidad} comparar={comparar}/>}
    </Ampliable>
    {panel}
    <p>{segunda?"Comisión de "+eur(f.comision)+" y "+(f.deficit?"crédito insuficiente.":"pago de intereses de "+eur(f.intereses)+". Quedan "+eur(f.pendiente)+" por cobrar mañana."):"Margen por entrada de "+eur(p-8)+". Necesitas "+Math.ceil(f.umbral)+" ventas para cubrir los costes."}</p>
    {libre&&<div aria-live="polite">
      {segunda&&!plan?<a className="accesoMedios" href="#/multimedia/6.04">Guarda primero tu precio y demanda →</a>:
        guardado?<p><b>Decisión guardada en este navegador.</b> {!segunda&&<a href="#/multimedia/7.08">Financiar mis {f.ventas} ventas →</a>}</p>:
        <button className="mmAccion" onClick={()=>guardar({plan:segunda?{precio,ajuste,porcentaje:anticipo}:{precio,ajuste}})}>{segunda?"Evaluar y guardar mi anticipo":"Guardar precio y previsión"}</button>}
      {segunda&&guardado&&<Resumen p={precio} d={ajuste} a={anticipo}/>}
    </div>}
    {!libre&&<p className="festGuia">{caps[indice].texto}</p>}
    {!libre&&indice===11&&<button className="mmAccion" onClick={probar}>{segunda?"Resolver la financiación":"Elegir precio y guardar mi previsión"} →</button>}
    <details><summary>Supuestos y cálculo</summary>
      <p>Caso ficticio en euros, sin impuestos. Ventas = 600 − 50 × (precio − 20) + ajuste. Beneficio operativo = ventas × (precio − 8) − 6.000. Sin costes escalonados ni límite de aforo en este intervalo.</p>
      <p>Las entradas se cobran mañana. Hoy hay 4.000 € y hasta 5.000 € de crédito. Pedir un anticipo entrega hoy el 98 % del importe adelantado. Se usa solo el crédito necesario. Mañana se paga el principal más un 1 % por la operación. Si hoy no se cubre la factura, el resultado queda sin calcular.</p>
    </details>
    <details><summary>Reproducir los 220 escenarios en R y Python</summary>
      <p>Filtra por precio, ajuste de demanda y porcentaje anticipado. NA indica que no se puede pagar hoy. El ensayo con cien ventas menos puede salir del intervalo del CSV.</p>
      <Replica archivos={replicaFestival} nombre="festival" bloque={null}/>
    </details>
  </section>;
}
