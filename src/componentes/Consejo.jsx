import React,{useState} from "react";
import {empresas,escenario,replicarEmpresa} from "../consejo.js";
import {Replica} from "./Seminario.jsx";
import {Ajuste} from "./Controles.jsx";
const num=v=>v.toLocaleString("es-ES",{maximumFractionDigits:3,useGrouping:"always"});
export default function Consejo({id,notas,guardar}){
  const e=empresas[id],tel=id==="telefonica",k="consejo-"+id+"-",r=notas[k+"voto"];
  const [g,mover]=useState(tel?4:-3),[h,ajustar]=useState(0);
  const tipo=tel?"Inversión":"Costes",x=escenario(e,g,h);
  const filas=[["Ingresos",e.ingreso,x.ingresos], [tipo+" (aprox.)",x.base,x.importe],[e.concepto+" (%)",e.ratio,x.ratio]];
  const clave=k+"nota";
  return <main className="ec"><a href="#/estudios">← Estudios de caso</a>
    <header><small>{e.nombre} · Ejercicio 2024</small><h2>{e.titulo}</h2><p>{e.contexto}</p>
      <a href={e.fuente} target="_blank" rel="noreferrer">Resultados del grupo · {e.fecha} ↗</a></header>
    <h3>1. Antes de calcular</h3><p>Ingresos de {num(e.ingreso)} M€. {e.concepto} del {num(e.ratio)} %. {e.pregunta}</p>
    <div className="ecFila">{e.opciones.map((op,i)=><button key={i} aria-pressed={r===String(i)} onClick={()=>guardar(k+"voto",String(i))}>{op}</button>)}</div>
    {r!=null&&<>
      <aside role="status"><b>{Number(r)===e.bien?"Correcto":"Revisa el denominador"}</b>{e.explicacion}</aside>
      <h3>2. Negocia el presupuesto</h3>
      <p>Simulación docente en millones de euros. Reconstruimos el numerador multiplicando ingresos por la ratio redondeada. El resultado puede diferir del importe contable exacto.</p>
      <Ajuste nombre="Variación de ingresos" min={-10} max={10} paso={.1} v={g} set={mover}/>
      <Ajuste nombre={"Variación · "+tipo} min={-10} max={10} paso={.1} v={h} set={ajustar}/>
      <div className="ecTabla"><table><caption>Base y escenario · M€ salvo porcentajes</caption><thead><tr><th>Concepto</th><th>2024</th><th>Escenario</th></tr></thead>
      <tbody>{filas.map(([t,a,b])=><tr key={t}><th scope="row">{t}</th><td>{num(a)}</td><td>{num(b)}</td></tr>)}</tbody></table></div>
      <aside aria-live="polite"><b>{x.cumple?"Cumple":"No cumple"} · límite estricto del {num(e.limite)} %</b>
      El numerador debe quedar por debajo de {num(x.techo)} M€. La distancia al límite es {num(x.margen)} M€ (límite menos escenario). La variación del numerador debe ser inferior al {num(x.umbral)} % aproximadamente. La comparación usa cifras sin redondear.</aside>
      <button onClick={()=>{mover(tel?4:-3);ajustar(0);}}>Restablecer escenario inicial</button>
      <details><summary>Replicar los supuestos actuales en R y Python</summary><Replica archivos={replicarEmpresa(e,g,h)} nombre={"consejo-"+id} bloque={null}/></details>
      <h3>3. Defiende la decisión</h3><p>{e.objecion}</p>
      <label className="ecNota">Acta del comité · Incluye los supuestos y una limitación
        <textarea rows={5} value={notas[clave]||""} maxLength={3000} onChange={ev=>guardar(clave,ev.target.value)}/>
      </label>
      <button onClick={()=>guardar(clave,((notas[clave]||"")+"\nIngresos "+num(g)+" %, "+tipo.toLowerCase()+" "+num(h)+" %, ratio "+num(x.ratio)+" %, distancia "+num(x.margen)+" M€.").trim().slice(0,3000))}>Anotar escenario en el acta</button>
      <p>El voto y el acta se incluyen en tu copia de progreso. Los controles se reinician al salir.</p>
      <details><summary>Revisar el acta antes de firmar</summary><ul>
        <li>¿Distingo las cifras publicadas del supuesto y la estimación?</li><li>¿Indico cuánto pueden cambiar los ingresos o el gasto antes de cruzar el límite?</li>
        <li>¿Identifico una consecuencia económica que la ratio por sí sola oculta?</li></ul></details>
      <p><a href={"#/ficha/"+e.ficha}>Repasar {e.ficha}</a> · <a href={e.destino}>{e.paso} →</a></p>
      <p><a href={"#/estudios/"+(tel?"santander":"telefonica")}>Comparar con {tel?"Santander":"Telefónica"} →</a> Explica por qué renunciar a una inversión difiere de recortar un coste operativo.</p>
    </>}
  </main>;
}
