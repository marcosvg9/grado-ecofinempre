import Ampliable from "./Ampliable.jsx";
import React from "react";
import {fmt} from "../practica.js";
import "./estructural.css";

const f=x=>fmt(Math.abs(x)<.00005?0:x,4);
const marcas=[1,6,12,18,24];
function Trazado({serie,i,lineas,limites,titulo}){
  const campos=[...lineas,...limites];
  const valores=serie.flatMap(v=>campos.map(k=>v[k]));
  const max=Math.max(0,...valores),min=Math.min(0,...valores);
  const x=k=>86+21*k,y=v=>20+166*(max-v)/(max-min||1);
  const puntos=k=>serie.map((v,h)=>x(h)+","+y(v[k]));
  const ticks=[0,...[min,max].filter(z=>Math.abs(y(z)-y(0))>27)];
  return <svg viewBox="0 0 596 224" role="img" aria-label={titulo}>
    {limites.length>0&&<polygon fill="#c6e3da" points={puntos(limites[0]).concat(puntos(limites[1]).reverse()).join(" ")}/>}
    {ticks.map(v=><g key={v}><path d={"M82 "+y(v)+" H578"} stroke={v===0?"#49645b":"#b3c9c4"} strokeDasharray={v===0?"":"3 4"}/>
      <text x="74" y={y(v)+6} textAnchor="end">{fmt(v,2)}</text></g>)}
    <path d={"M"+x(i)+" 12v180"} stroke="#435c54"/>
    {lineas.map((k,j)=><g key={k} stroke={j?"#ab4b20":"#00685d"} strokeWidth="3" fill="none">
      <polyline strokeDasharray={j?"7 4":undefined} points={puntos(k).join(" ")}/>
      <circle cx={x(i)} cy={y(serie[i][k])} r="5" fill="white"/>
    </g>)}
    {marcas.map(h=><text key={h} x={x(h-1)} y="216" textAnchor="middle">{h}</text>)}
  </svg>;
}

export default function Estructural({r,config,cambiar}){
  const [signos,mostrar]=React.useState(false);
  const H=config[5],i=H-1,{serie}=r,a=serie[i];
  const limites=signos?["min","max"]:["lo","hi"];
  const mover=h=>cambiar([...config.slice(0,5),h].join("|"));
  const modos=<div className="estModos" role="group" aria-label="Zona sombreada">
        <button type="button" aria-pressed={!signos} onClick={()=>mostrar(false)}>IC del 95 % de Jordà</button>
        <button type="button" aria-pressed={signos} onClick={()=>mostrar(true)}>Rango por signos</button>
      </div>;
  const panel0=<> <output aria-live="polite">
        <span>BVAR · {f(a.bvar)}</span><span>Jordà · {f(a.lp)}</span>
        <small>{!signos&&H===1?"Impacto fijado por construcción":(signos?"Mínimo y máximo de la malla":"Intervalo puntual de Jordà")+" · "+f(a[limites[0]])+" a "+f(a[limites[1]])}</small>
      </output>
      <label>Horizonte · H = {H} {H===1?"(impacto)":""}
        <input type="range" min="1" max="24" value={H} onChange={e=>mover(+e.target.value)}/>
      </label>
      <small>El horizonte también selecciona el mes del episodio. Al moverlo se reinician los cálculos del cuaderno y la autoevaluación.</small></>;
  const panel1=<> <output aria-live="polite"><span>Observado · {f(a.observado)}</span><span>Sin monetaria · {f(a.sin)}</span></output>
      <label>Mes del episodio · {a.fecha}
        <input type="range" min="1" max="24" value={H} aria-valuetext={a.fecha} onChange={e=>mover(+e.target.value)}/>
      </label>
      <div className="estPartes">{[["Base",a.base],["Monetaria",a.mon],["Otras",a.otras]].map(([t,v])=>
        <div key={t}><small>{t}</small><b>{v>0?"+":""}{f(v)}</b></div>)}</div>
      <small>La suma de los tres componentes reproduce el cambio observado, salvo redondeo.</small></>;
  return <section className="estComparar">
    <figure>
      <figcaption>{r.variable} · {r.un}</figcaption>
      {modos}
      <Ampliable titulo={"Respuesta dinámica · "+r.variable+" · "+r.un} panel={<> {modos}{panel0}</>}>
        <Trazado {...{serie,i,limites}} lineas={["bvar","lp"]} titulo="Respuesta del BVAR y de las proyecciones locales a 24 meses"/>
      </Ampliable>
      {panel0}
    </figure>
    <h3>¿Qué habría ocurrido sin las sorpresas monetarias?</h3>
    <p>La curva discontinua conserva las demás innovaciones. Cada punto mide el cambio desde diciembre de {config[3]-1}. El tamaño del impulso hipotético no modifica esta reconstrucción.</p>
    <figure>
      <figcaption>{a.fecha} · {r.variable} en {r.un}</figcaption>
      <Ampliable titulo={"Descomposición histórica · "+r.variable+" · "+r.un} panel={<> <small>Al cambiar de mes se reinician los cálculos del cuaderno y la autoevaluación.</small>{panel1}</>}>
        <Trazado {...{serie,i}} limites={[]} lineas={["observado","sin"]} titulo="Variación observada y trayectoria sin las perturbaciones monetarias"/>
      </Ampliable>
      {panel1}
    </figure>
  </section>;
}
