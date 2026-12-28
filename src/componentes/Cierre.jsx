import {python,rBase} from "../replicarCierre.js";
import React,{useEffect,useRef,useState} from "react";
import {edicionLocal,inicial,indicadores,consultarINE,cierre,descomponer,periodosComunes,rotulos,filasEdicion,ejercicios,evaluar} from "../cierre.js";
import {fmt,numero} from "../practica.js";
import {Descargar,Lineas} from "./Controles.jsx";

const inicio="#/laboratorio/datos";
const cifra=(v,d=2)=>fmt(Math.abs(v)<.5*10**(-d)?0:v,d);
const pp=x=>(x>.00005?"+":"")+cifra(x,4)+" pp";
function FichaDatos({edicion,periodo}){
  const pos=edicion.datos.findIndex(t=>t.periodo===periodo);
  const ts=[pos-4,pos-1,pos].map(i=>edicion.datos[i]);
  return <section className="panelLab">
    <h2>Expediente de trabajo</h2>
    <div className="tablaLab" tabIndex={0}><table>
      <caption>España · Datos ajustados de estacionalidad y calendario</caption>
      <thead><tr><th>Magnitud</th>{ts.map(t=><th key={t.periodo}>{t.periodo}</th>)}</tr></thead>
      <tbody>{[["volumen","PIB en volumen · índice",4],["horas","Horas totales · miles",1],["d1","D.1 · millones de €",0],["etcAsa","ETC asalariados · miles",1]].map(([k,t,d])=>
        <tr key={k}><th scope="row">{t}</th>{ts.map(x=><td key={x.periodo}>{cifra(x[k],d)}</td>)}</tr>)}</tbody>
    </table></div>
    <div className="enlacesCaso"><Descargar nombre={"CNTR-"+periodo} filas={filasEdicion(edicion)}>Descargar esta edición en CSV ↓</Descargar>
      {indicadores.map(s=><a href={s.url} key={s.id}>{s.codigo} ↗</a>)}</div>
    <p className="nota">El CSV conserva los datos de trabajo. Los enlaces del INE muestran las últimas observaciones disponibles y pueden haber cambiado desde el corte elegido.</p>
  </section>;
}

function Informe({edicion,periodo,nota,redactar}){
  const [entradas,editar]=useState(["","",""]),[resultado,corregir]=useState(null);
  const [decision,elegir]=useState(null);
  const [recuperado]=useState(!!nota);
  const r=cierre(edicion.datos,periodo);
  const puntos=resultado?.filter(Boolean).length||0;
  const alternativas=[
    ["Atribuir el cambio de productividad a una mejora tecnológica.","El cociente no identifica la causa. El cambio puede reflejar composición sectorial, utilización de capacidad u otros factores."],
    ["Distinguir el PIB por hora del conjunto de la economía y la remuneración por ETC asalariado.","Las horas corresponden a todos los ocupados. El denominador de D.1 se limita a asalariados. Mantén también las frecuencias separadas."],
    ["Restar el crecimiento trimestral del PIB por hora a la tasa anual de D.1 por ETC para calcular el CLU.","Mezclarías períodos y unidades de trabajo. Usa tasas del mismo período y una definición coherente de productividad y remuneración."]
  ];
  return <section className="panelLab">
    <p className="eyebrow">Simulación · Reunión de cierre</p>
    <h2>1. Prepara tres cifras</h2>
    <p>La dirección quiere saber si creció la actividad por hora y cuánto varió la remuneración por puesto equivalente. Calcula las tasas con dos decimales antes de ver la nota de referencia.</p>
    <form className="mmFormulario" onSubmit={e=>{e.preventDefault();corregir(evaluar(r,entradas.map(numero)));}}>
      {ejercicios.map(([k,t],i)=><label key={k}>{t} (%)
        <input required inputMode="text" value={entradas[i]} onChange={e=>{editar(entradas.map((v,j)=>j===i?e.target.value:v));corregir(null);}}/>
        {resultado&&<span>{resultado[i]?"✓ Correcto":"Revisa el cálculo"} · {cifra(r[k])} %</span>}
      </label>)}
      <button className="boton">Contrastar cifras</button>
    </form>
    <details><summary>Ayuda con los denominadores</summary>
      <p>Usa 100 × (actual / anterior − 1). Para productividad, divide el índice de volumen por las horas en ambos trimestres y compara los cocientes. Para la remuneración media divide D.1 por los ETC asalariados y compara con el mismo trimestre de hace un año. Los factores de escala se cancelan al calcular las tasas.</p>
    </details>
    {resultado&&<>
      <p role="status">Cálculos correctos · {puntos} de 3. {puntos<3?"Puedes corregirlos y volver a contrastar.":"Tus tasas coinciden con la edición seleccionada."}</p>
      <h2>2. Elige el mensaje que defenderías</h2>
      <div className="multimedia mmPregunta">{alternativas.map(([t],i)=><button key={i} aria-pressed={i===decision} onClick={()=>elegir(i)}>{t}</button>)}
      {decision!==null&&<p role="status">{decision===1?"Mensaje defendible. ":"La dirección pide una rectificación. "}{alternativas[decision][1]}</p>}</div>
    </>}
    {((resultado&&decision===1)||recuperado||nota)&&<>
      <h2>3. Redacta la nota para dirección</h2>
      <p>En tres frases, separa tasas trimestrales y anuales, explica una diferencia y menciona una limitación. El borrador se guarda por trimestre. Revisa las cifras si cambias de edición.</p>
      <textarea rows={5} aria-label="Nota para dirección" value={nota} maxLength={1200} onChange={e=>redactar(e.target.value)}/>
      <div className="enlacesCaso">{nota.trim()&&<a download={"Nota-CNTR-"+periodo+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(["CNTR · "+periodo,edicion.etiqueta,"España · Serie ajustada",nota,"",...Object.entries(rotulos).map(([k,t])=>t+" "+cifra(r[k])+" %"),...indicadores.map(s=>s.codigo+" · "+s.url)].join("\n"))}>Descargar mi nota y cifras de referencia ↓</a>}</div>
      <details><summary>Comparar con la nota de referencia</summary>
        <p>En {periodo}, el PIB español en volumen registró una variación trimestral del {cifra(r.pib)} % y las horas trabajadas del {cifra(r.horas)} %. El PIB por hora varió un {cifra(r.productividad)} % en el trimestre. En comparación interanual, la remuneración por ETC asalariado varió un {cifra(r.remuneracion)} %, una media que también puede verse afectada por cambios de composición.</p>
      </details>
    </>}
  </section>;
}

function Revisar({edicion,periodo}){
  const todos=periodosComunes(inicial.datos,edicion.datos);
  const serie=edicion.datos.slice(4).map(t=>cierre(edicion.datos,t.periodo));
  const [k,seleccionar]=useState("pib");
  const comparar=todos.includes(periodo);
  const pts=comparar?todos:serie.map(r=>r.periodo);
  const valores=datos=>pts.map(p=>cierre(datos,p)[k]);
  const actual=valores(edicion.datos),base=comparar?valores(inicial.datos):actual.map(()=>0);
  const m=pts.indexOf(periodo);
  const d=comparar?descomponer(inicial.datos,edicion.datos,periodo):null;
  return <section className="panelLab">
    <h2>Explora las revisiones</h2>
    <label>Indicador (%) <select value={k} onChange={e=>seleccionar(e.target.value)}>{Object.entries(rotulos).map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></label>
    {pts.length>1&&<Lineas a={base} b={actual} leyenda={[comparar?inicial.etiqueta:"Cero",edicion.etiqueta]} eje={[pts[0],pts.at(-1)]} marca={m} d={2}/>}
    <p>{periodo} · {cifra(actual[m],4)} % {comparar?"frente a "+cifra(base[m],4)+" % en octubre. Diferencia de "+pp(actual[m]-base[m])+".":"· Sin trimestre comparable en el archivo de octubre."}</p>
    {comparar&&<>
      <Descargar nombre={"Contraste-"+k} filas={[[rotulos[k],inicial.etiqueta+" (%)",edicion.etiqueta+" (%)","Cambio (pp)"],...pts.map((p,i)=>[p,base[i],actual[i],actual[i]-base[i]])]}>Exportar comparación del indicador ↓</Descargar>
      <details><summary>Nivel avanzado · Descomponer la revisión del PIB trimestral</summary>
        <p>En {periodo}, el cambio del nivel de cierre aporta {pp(d.cierre)} y el de la base aporta {pp(d.base)}. En conjunto explican {pp(d.revision)} antes de redondear.</p>
        <p>Calcula g(x,y) = 100 × (x / y − 1) con el nivel de cierre x y la base y. Sustituye primero el cierre y después la base. Repite en orden inverso. La contribución de cada nivel es la media de sus dos efectos marginales, una descomposición de Shapley. Los cocientes mixtos son contrafactuales auxiliares.</p>
        <p>¿En qué trimestre se compensan más los dos efectos? Repite el cálculo con el CSV de cada edición. Esta identidad contable no identifica qué fuente causó la revisión.</p>
        <Descargar nombre="Avance-CNTR" filas={filasEdicion(inicial)}>Descargar el archivo de octubre ↓</Descargar>
      </details>
    </>}
  </section>;
}

export default function Cierre({borradores={},redactar}){
  const [edicion,usar]=useState(edicionLocal),[periodo,cambiar]=useState(edicionLocal.datos.at(-1).periodo);
  const [mensaje,avisar]=useState(""),[ocupado,esperar]=useState(false);
  const controlador=useRef(null);
  useEffect(()=>()=>controlador.current?.abort(),[]);
  const cargar=e=>{usar(e);cambiar(e.datos.at(-1).periodo);};
  async function consultar(){
    const c=new AbortController();
    controlador.current=c;
    esperar(true);avisar("Comprobando las cuatro series del INE…");
    const limite=setTimeout(()=>c.abort(),20000);
    try{
      const e=await consultarINE(c.signal);
      cargar(e);avisar("Consulta completa. Último trimestre común · "+e.datos.at(-1).periodo+".");
    }catch{
      avisar("No se han podido verificar las cuatro series. Se conserva la edición seleccionada.");
    }finally{
      clearTimeout(limite);c.abort();esperar(false);
    }
  }
  return <main className="envoltorio laboratorio datos mmCierre">
    <div className="lineaLab"><a href={inicio}>← Datos reales</a><a href="#/multimedia">Escuchar la temporada →</a></div>
    <p className="eyebrow">Laboratorio · Contabilidad Nacional Trimestral</p>
    <h1 className="titular">Cierre trimestral</h1>
    <p className="lede">Prepara una nota sobre actividad, empleo y rentas. Puedes trabajar con la edición guardada o consultar las series que publica el INE.</p>
    <section className="panelLab">
      <b>{edicion.etiqueta}</b>
      <p>La consulta se hace al pulsar el botón y solo afecta a esta sesión. El momento de consulta no es la fecha de publicación. La nota se conserva por trimestre en el progreso local.</p>
      <div className="mmFila">
        <label>Trimestre <select disabled={ocupado} value={periodo} onChange={e=>cambiar(e.target.value)}>{edicion.datos.slice(4).reverse().map(t=><option key={t.periodo}>{t.periodo}</option>)}</select></label>
        <button className="boton" disabled={ocupado} onClick={consultar}>Consultar INE</button>
        {edicion!==edicionLocal&&<button className="boton" disabled={ocupado} onClick={()=>{cargar(edicionLocal);avisar("");}}>Volver al corte guardado</button>}
      </div>
      <p role="status">{mensaje}</p>
    </section>
    <a className="accesoMedios" href={inicio+"/ediciones"}>Auditar ocho series y explicar las revisiones por fecha →</a>
    <FichaDatos edicion={edicion} periodo={periodo}/>
    <Informe nota={borradores["cierre-"+periodo]||""} redactar={texto=>redactar("cierre-"+periodo,texto)} key={edicion.etiqueta+periodo} edicion={edicion} periodo={periodo}/>
    <Revisar edicion={edicion} periodo={periodo}/>
    <details className="panelLab">
      <summary>Reproducir el análisis en R y Python</summary>
      <p>Guarda el CSV de trabajo y el programa en una carpeta. Ejecuta uno de estos comandos desde esa carpeta. Para obtener también la descomposición, añade al final un espacio y <code>Avance-CNTR.csv</code> si has descargado el avance y el trimestre figura en ambas ediciones.</p>
      {[["python3","cierre.py",python],["Rscript","cierre.R",rBase]].map(([cmd,nombre,contenido])=><p key={nombre}>
        <a download={nombre} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(contenido)}>{nombre} ↓</a>
        <code style={{display:"block",overflowWrap:"anywhere"}}>{cmd} {nombre} CNTR-{periodo}.csv {periodo}</code>
      </p>)}
    </details>
    <div className="enlacesCampus"><a href="#/laboratorio/datos/integrador">Examen integrador →</a><a href="#/laboratorio/datos/investigacion">Cuaderno de TFG →</a></div>
  </main>;
}
