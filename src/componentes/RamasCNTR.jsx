import React,{useState} from "react";
import {Ajuste,Lineas} from "./Controles.jsx";
import {Tabla,Cifras} from "./TablasEmpleo.jsx";
import {Replica} from "./Seminario.jsx";
import {fmt} from "../practica.js";
import {numero} from "../mesaFuentes.js";
import {nuevaMesa,paso,validarMesa,listo} from "../mesaRamas.js";
import {escenario,enlace,periodos,ramas,principal} from "../ramasCNTR.js";
import {replicaRamas} from "../replicaRamas.js";
import "./ediciones.css";
import "./ramasCNTR.css";

const pct=(v,n=2)=>fmt(v,n)+" %";
const pp=(v,n=3)=>(v>=.5*10**(-n)?"+":"")+fmt(v,n)+" pp";
const nombres=["Enlazar","Estimar","Descomponer","Informe"];
const acciones=["Comprobar el enlace","Fijar y abrir la CNTR","Corregir y cerrar"];
const fuentes=[[65190,"EPA · CNAE 2009"],[79309,"EPA · CNAE 2025"],[6039,"ETCL · Secciones"],[67825,"CNTR · Rentas"],[67827,"CNTR · Empleo"]];
const url=id=>"https://www.ine.es/jaxiT3/Tabla.htm?t="+id;
function Auditoria({r}){
  const [indice,cambiar]=useState(3),f=r.filas[indice];
  return <div className="edPrueba">
    <label>Auditar una rama<select value={indice} onChange={e=>cambiar(+e.target.value)}>
      {ramas.map(([k,n],i)=><option key={k} value={i}>{k} · {n}</option>)}</select></label>
    <p>La EPA pasa de {fmt(f.base,1)} a {fmt(f.personas,1)} miles de asalariados. La D.11 de partida es de {fmt(r.a.d11[indice],0)} millones de euros.</p>
    {f.secciones.length>0?<><Tabla titulo="Coste salarial de la ETCL en euros por trabajador y mes" cab={["Sección","EPA base (miles)",r.a.t,r.t]}
      filas={f.secciones.map(z=>[z.c,fmt(z.n,1),fmt(z.v0),fmt(z.v1)])}/>
      <p>Para cada columna de coste multiplica las cifras por los asalariados EPA de la base y suma. La tasa entre los dos gastos teóricos es {pct(f.salarial,4)}. Mantener las ponderaciones fijas aísla el cambio salarial entre secciones.</p>
      {f.id==="R-T"&&<p>La señal salarial de R y S se extiende a T, hogares empleadores, por falta de cobertura de la ETCL. El empleo sí incluye T.</p>}</>:
      <p>La ETCL no cubre agricultura. Aplicamos la tasa interanual de la D.11 por puesto de la CNTR del trimestre previo, {pct(f.salarial,4)}. Es un supuesto de continuidad.</p>}
    <p>Señal directa · (1 + {fmt(f.empleo,4)}/100) × (1 + {fmt(f.salarial,4)}/100) equivale a crecer un {pct(f.directa,4)}. Al combinarla con la inercia de {pct(f.inercia,4)}, la rama aporta {pp(f.prevista*f.w,4)} al crecimiento estimado del total.</p>
  </div>;
}
function Grafico({filas}){
  const max=Math.max(...filas.map(f=>Math.abs(f.error)),.001);
  return <figure className="ramGraf">
    <figcaption>Contribución al error agregado · CNTR menos estimación</figcaption>
    <div className="ramLeyenda"><span>← Sobreestimación</span><span>Infraestimación →</span></div>
    {filas.map(f=><div key={f.id} title={f.nombre}>
      <strong>{f.id}</strong><span aria-hidden="true"><i style={{width:50*Math.abs(f.error)/max+"%",[f.error<0?"right":"left"]:"50%",background:f.error<0?"#ae4e2d":"#09695c"}}/></span>
      <b>{pp(f.error)}</b></div>)}
  </figure>;
}
function Contraste({r}){
  return <>
    <Cifras items={[["Estimación",pct(r.prevista)],["D.11 observada",pct(r.real)],["Brecha",pp(r.brecha)]]}/>
    <Grafico filas={r.filas}/>
    <details><summary>Comprobar las aportaciones y las tasas observadas</summary>
      <Tabla titulo="D.11 sin ajustar · Millones de euros corrientes" cab={["Rama",r.a.t,r.t,"Tasa real","Estimación","Aporte real","Error ponderado"]}
        filas={r.filas.map((f,i)=>[f.id,fmt(r.a.d11[i],0),fmt(r.b.d11[i],0),pct(f.real),pct(f.prevista),pp(f.aporte),pp(f.error)])}/>
      <p>La rama con mayor tasa puede tener poco peso. La aportación al error se calcula multiplicando la tasa observada menos la estimada por la cuota inicial de la rama en la D.11 total.</p>
    </details>
    <h3>¿Sube el salario por puesto porque cambia el empleo?</h3>
    <p>La D.11 media por puesto asalariado crece un <b>{pct(r.medio,5)}</b>. A los cambios del salario medio dentro de las ramas les corresponden <b>{pp(r.interno,5)}</b>. El resto procede de la redistribución de puestos entre ramas.</p>
    <details><summary>Descomposición simétrica con las cuotas de puestos</summary>
      <p>Para cada rama, divide la D.11 por los puestos y llama m al resultado. Llama p a su fracción de puestos totales y M₀ a la media nacional inicial. Las dos contribuciones, en pp, se calculan así.</p>
      <p>Dentro de la rama · 100 × (m₁ − m₀) × (p₁ + p₀) / (2 M₀)</p>
      <p>Composición · 100 × (p₁ − p₀) × (m₁ + m₀) / (2 M₀)</p>
      <Tabla titulo="Puestos en miles · D.11 por puesto en euros trimestrales" cab={["Rama","Puestos base","Puestos actuales","Media base","Media actual","Dentro","Composición"]}
        filas={r.filas.map((f,i)=>[f.id,fmt(r.a.puestos[i],1),fmt(r.b.puestos[i],1),fmt(f.m0*1000),fmt(f.m1*1000),pp(f.interno,5),pp(f.mezcla,5)])}/>
      <p>Las contribuciones se suman sin redondear. Este reparto describe el cambio de la media. Dentro de cada rama también pueden variar las jornadas y la composición de la plantilla.</p>
    </details>
  </>;
}

export default function RamasCNTR({borradores={},redactar}){
  const previo=borradores["ed-ramas"],x=validarMesa(previo)?JSON.parse(previo):nuevaMesa();
  const guardar=(k,v)=>redactar("ed-ramas",JSON.stringify(paso(x,k,v)));
  const j=x.fase,r=escenario(x.t,x.peso),pares=enlace(x.t),g=pares[0],mayor=principal(r.filas);
  const ok=[Math.abs(numero(x.salto)-g.salto)<=.0050001,x.criterio==="agrupar",x.rama===mayor.id,Math.abs(numero(x.composicion)-r.mezcla)<=.0005001];
  const nota=ok.filter(Boolean).length;
  const respuesta=(k,t,opciones)=><label>{t}<select value={x[k]} onChange={e=>guardar(k,e.target.value)}><option value="">Elige una opción</option>
    {opciones.map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>;
  const numeroCampo=(k,t)=><label>{t}<input type="text" maxLength={10} value={x[k]} onChange={e=>guardar(k,e.target.value)}/>
    {x[k]&&!Number.isFinite(numero(x[k]))&&<small>Escribe un número sin unidades. Puedes usar coma o punto.</small>}</label>;
  const texto=(k,t)=><label>{t}<textarea rows={4} maxLength={1600} value={x[k]} onChange={e=>guardar(k,e.target.value)}/></label>;
  const informe=j===3?[
    "España · D.11 por ramas · "+x.t+" · Series originales · Simulación retrospectiva",
    "Comercio · Crecimiento comparable "+pct(g.g)+" · Cruce sin enlace "+pct(g.mixta)+" · Diferencia "+pp(g.salto),
    "Peso de las señales directas "+x.peso+" % · MAE anterior "+fmt(r.mae)+" pp",x.justifica,
    "Estimación "+pct(r.prevista)+" · CNTR "+pct(r.real)+" · Brecha "+pp(r.brecha),
    ...r.filas.map(f=>f.id+" · "+f.nombre+" · Aporte real "+pp(f.aporte)+" · Error ponderado "+pp(f.error)),
    "Media por puesto "+pct(r.medio,5)+" · Dentro "+pp(r.interno,5)+" · Composición "+pp(r.mezcla,5),
    "Controles "+nota+"/4 · Nota técnica",x.nota,...fuentes.map(([id,n])=>n+" · "+url(id))
  ].join("\n\n"):"";
  return <main className="envoltorio laboratorio datos mmCierre edLab ramLab">
    <div className="lineaLab"><a href="#/laboratorio/datos">← Datos reales</a><a href="#/trabajos">Mis trabajos →</a></div>
    <p className="selloCampus">España · EPA, ETCL y CNTR · {x.t}</p>
    <h1 className="titular">La masa salarial, rama a rama</h1>
    <p className="lede">¿Qué parte del cambio salarial refleja un desplazamiento del empleo? Reconstruye diez ramas y comprueba cuánto cambia el diagnóstico al mezclar clasificaciones.</p>
    <div className="cnFases">{nombres.map((t,i)=><span key={t} aria-current={j===i?"step":undefined}>{i<j?"✓":i+1} {t}</span>)}</div>
    <section className="panelLab" key={j}>
      <p className="selloCampus" role="status">{j+1} de 4 · {nombres[j]}</p>
      {j===0&&<>
        <h2>¿Ha caído el empleo en el comercio?</h2>
        <label>Trimestre de análisis · Cambiarlo reinicia las respuestas<select value={x.t} onChange={e=>guardar("t",e.target.value)}>
          {periodos.map(t=><option key={t}>{t}</option>)}</select></label>
        <p>La EPA ofrece ambas CNAE para el mismo trimestre de 2026. La antigua sección G incluía la reparación de vehículos. Al cambiar de clasificación, parte de esa actividad sale del comercio. Compara los dos numeradores con la misma base.</p>
        <Cifras items={[[r.a.t+" · G 2009",fmt(g.base,1)],[x.t+" · G 2009",fmt(g.actual,1)],[x.t+" · G 2025",fmt(g.nueva,1)]]}/>
        <p>Asalariados EPA en miles. Con CNAE 2009 en ambos periodos, la tasa es <b>{pct(g.g,4)}</b>. Al mezclar la nueva sección con la base antigua, sale <b>{pct(g.mixta,4)}</b>.</p>
        {numeroCampo("salto","¿Cuántos pp introduce el cambio de clasificación? Tasa mixta menos comparable, con dos decimales.")}
        {respuesta("criterio","¿Cómo aproximarías en la CNAE 2025 el ámbito de la antigua J de información y comunicaciones?",[["igual","Conservar solo la letra J"],["agrupar","Sumar J y K nuevas y comprobar el solapamiento"],["ignorar","Aplicar el cambio del comercio a la antigua J"]])}
        <details><summary>Explorar siete correspondencias con la doble codificación</summary>
          <Tabla titulo="EPA · Miles de personas asalariadas · Mismo trimestre" cab={["CNAE 09","CNAE 25","Nivel 09","Nivel 25","Factor 09/25"]}
            filas={pares.map(z=>[z.id,z.destino,fmt(z.actual,1),fmt(z.nueva,1),fmt(z.cociente,5)])}/>
          <p>Son agrupaciones aproximadas. El cociente reproduce la cifra antigua en este trimestre por construcción. Los totales marginales no identifican una matriz de flujos ni garantizan que el factor sirva para otro periodo.</p>
          <a href="https://www.ine.es/daco/daco42/clasificaciones/cnae25/notas_introductorias_CNAE_2025.pdf" target="_blank" rel="noreferrer">INE · Cambios en la CNAE 2025 ↗</a>
        </details>
      </>}
      {j===1&&<>
        <h2>Estima la D.11 con la clasificación común de 2009</h2>
        <p className="edPrueba">{ok[0]?"Correcto.":"Revisa el signo y la base."} La diferencia en comercio es {pp(g.salto)}. {ok[1]?"Has identificado el desdoblamiento.":"La J antigua se aproxima con J y K nuevas."} La distancia entre ambos perímetros equivale a {pp(pares[1].salto)} de crecimiento interanual.</p>
        <p>Tu objetivo son los sueldos y salarios a precios corrientes sin ajustar. La señal directa combina el crecimiento interanual de asalariados EPA y el del coste salarial por trabajador de la ETCL, incluida su interacción. La inercia mantiene la tasa interanual de D.11 de la rama del trimestre previo.</p>
        <Ajuste nombre="Peso de la señal directa" v={x.peso} min={0} max={100} paso={5} set={v=>guardar("peso",v)}/>
        <Cifras items={[["Inercia",100-x.peso+" %"],["Crecimiento previsto",pct(r.prevista)],["D.11 en millones de €",fmt(r.millones,1)]]}/>
        <p>Se pondera cada tasa por la cuota de D.11 de {r.a.t}. Agricultura utiliza el salario por puesto rezagado. En R–T se extrapola el coste salarial de R y S a los hogares empleadores.</p>
        <Tabla titulo="Tasas interanuales · La última columna suma el crecimiento previsto" cab={["Rama","Peso D.11","EPA","Salario","Inercia","Previsión","Aporte"]}
          filas={r.filas.map(f=>[f.id,pct(100*f.w),pct(f.empleo),pct(f.salarial),pct(f.inercia),pct(f.prevista),pp(f.prevista*f.w)])}/>
        <Auditoria r={r}/>
        <h3>Contrasta tu decisión con el histórico</h3>
        <p>En los {r.historia.length} trimestres previos, de 2022T2 a {r.historia.at(-1).t}, el error absoluto medio de tu modelo es {fmt(r.mae,3)} pp. Solo con inercia resulta {fmt(escenario(x.t,0).mae,3)} pp y solo con la señal directa, {fmt(escenario(x.t,100).mae,3)} pp.</p>
        <Lineas a={r.historia.map(v=>v.real)} b={r.historia.map(v=>v.prevista)} leyenda={["D.11 real (%)","Estimación (%)"]} eje={[r.historia[0].t,r.historia.at(-1).t]} d={1}/>
        {texto("justifica","Justifica tu peso frente a los extremos y señala una limitación de cobertura.")}
      </>}
      {j===2&&<>
        <h2>Localiza la discrepancia y separa los efectos</h2>
        <Contraste r={r}/>
        {respuesta("rama","¿Qué rama aporta más al error en valor absoluto?",ramas)}
        {numeroCampo("composicion","Calcula el efecto composición en pp con tres decimales y su signo.")}
        {texto("nota","Redacta una nota para dirección. Distingue la ruptura de clasificación, el error de previsión y el efecto composición. Propón un contraste adicional.")}
      </>}
      {j===3&&<>
        <h2>Informe de ramas · {x.t}</h2>
        <p><b>{nota}/4 comprobaciones correctas.</b> Revisa tu argumentación por separado. Una explicación completa distingue una reclasificación de un cambio de actividad y evita atribuir todo el cambio de salario medio a subidas individuales.</p>
        <Tabla titulo="Corrección del primer envío" cab={["Control","Tu respuesta","Referencia","Resultado"]} filas={[
          ["G · Diferencia (pp)",x.salto,fmt(g.salto,2)],["Antigua J",({igual:"Solo J",agrupar:"J + K",ignorar:"Usar G"})[x.criterio],"J + K"],
          ["Mayor error absoluto",x.rama,mayor.id],["Composición (pp)",x.composicion,fmt(r.mezcla,3)]
        ].map((v,i)=>[...v,ok[i]?"Correcto":"Revisar"])}/>
        <p>La rama {mayor.id} aporta {pp(mayor.error)} al error. El efecto composición representa {pp(r.mezcla,5)} del crecimiento medio por puesto. La primera cifra depende de la previsión elegida. La segunda utiliza exclusivamente los niveles observados de la CNTR.</p>
        <blockquote>{x.nota}</blockquote>
        <a className="cta" download={"ramas-"+x.t+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(informe.toWellFormed?.()??informe)}>Descargar informe ↓</a>
        <details><summary>Revisar los cálculos y la decisión</summary><p>Señal directa · {x.peso} %. {x.justifica}</p><Contraste r={r}/><Auditoria r={r}/></details>
        <details><summary>Replicar los resultados con R y Python</summary>
          <p>Una fila por sección CNAE 2009 y trimestre. EPA y puestos en miles, ETCL en euros por trabajador y mes y D.11 en millones. Las dos magnitudes de la CNTR aparecen una vez por rama. G, J y K de 2025 se incluyen solo en los periodos de doble codificación. Un hueco indica que no se aplica o que falta cobertura.</p>
          <Replica archivos={replicaRamas(x.t,x.peso)} nombre={"ramas-"+x.t+"-"+x.peso} bloque={null}/>
        </details>
      </>}
      {j<3&&<button className="cta" disabled={!listo(x)} onClick={()=>{guardar("fijar");window.scrollTo(0,0);}}>{acciones[j]}</button>}
      <p className="nota">Simulación retrospectiva con series originales del INE consultadas el 30/12/2026. El histórico usa una sola edición revisada. Las secciones de la EPA y la ETCL aproximan las ramas de la CNTR y difieren en cobertura. Cada paso fija tu respuesta y se guarda en «Mis trabajos».</p>
      <details><summary>Fuentes de los datos</summary><ul>{fuentes.map(([id,n])=><li key={id}><a href={url(id)} target="_blank" rel="noreferrer">{n} · {id} ↗</a></li>)}</ul></details>
      {previo&&<button className="boton" onClick={()=>{if(window.confirm("¿Borrar este ejercicio para probar otro escenario?"))redactar("ed-ramas","");}}>Empezar de nuevo</button>}
    </section>
    <div className="enlacesCampus"><a href="#/laboratorio/datos/fuentes">Integrar las cuatro fuentes →</a><a href="#/laboratorio/investigacion/conciliacion">Conciliar las ramas →</a><a href="#/laboratorio/investigacion/benchmarking">Reconciliación multivariante →</a></div>
  </main>;
}
