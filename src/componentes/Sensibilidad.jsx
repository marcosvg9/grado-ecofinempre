import React, { useState } from "react";

const numero = new Intl.NumberFormat("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2});
const metodos = [["aditivo","Cambio absoluto"],["multiplicativo","Cambio proporcional"]];
const meses = ["Mayo","Julio","Octubre","Diciembre"];

export default function Sensibilidad({contrastes}) {
  const [metodo,elegir]=useState("aditivo");
  const [n,ventana]=useState(11);
  const duraciones=[...new Set(contrastes.map(c=>c.n))];
  const seleccion=contrastes.filter(c=>c.n===n);
  const escala=Math.ceil(Math.max(...contrastes.flatMap(c=>metodos.map(([k])=>Math.abs(c[k]))))/50)*50;
  const [a,b,c,d]=seleccion.at(-1).medias;
  const prediccion=metodo==="aditivo"?a+(d-b):a*d/b;
  return <figure className="seminario contrasteCausal">
    <figcaption>¿Cambia el resultado al cambiar el supuesto?</figcaption>
    <p>Compara cada año con el anterior. Los dos primeros simulan una reforma que aún no había ocurrido.</p>
    <div className="accionesTaller" role="group" aria-label="Tendencia supuesta sin reforma">
      {metodos.map(([k,t])=><button type="button" className="botonMini" key={k} aria-pressed={metodo===k} onClick={()=>elegir(k)}>{t}</button>)}
    </div>
    <p>Desde febrero hasta</p>
    <div className="accionesTaller" role="group" aria-label="Mes final">
      {duraciones.map((v,i)=><button type="button" className="botonMini" key={v} aria-pressed={n===v} onClick={()=>ventana(v)}>{meses[i]}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <strong>Brecha en casos por mes · {n} meses</strong>
      <div className="escalaCausal" aria-hidden="true"><span>−{escala}</span><span>0</span><span>+{escala}</span></div>
      {seleccion.map(f=>{
        const valor=f[metodo];
        const w=Math.abs(valor)/escala*50;
        return <div key={f.inicio} className="filaCausal">
          <span>{f.inicio} · {f.inicio===1983?"Reforma":"Placebo"}</span>
          <b>{valor>0?"+":""}{numero.format(valor)}</b>
          <div className="ejeCausal" aria-hidden="true">
            <i style={{left:(valor<0?50-w:50)+"%",width:w+"%",background:f.inicio===1983?"var(--acento)":"var(--tinta2)"}}/>
          </div>
        </div>;
      })}
      <p>En 1983 se observan <b>{numero.format(c)}</b> casos al mes delante. Sin reforma, el supuesto elegido predice <b>{numero.format(prediccion)}</b> al aplicar {metodo==="aditivo"?"la diferencia entre las medias traseras":"el cociente de las medias traseras"} a la media delantera inicial.</p>
    </div>
    <small>Una brecha negativa indica menos casos que los previstos. La escala es fija y las barras representan diferencias, sin intervalos de confianza.</small>
  </figure>;
}
