import React from "react";
import {fases,expediente,editarExpediente,validarExpediente,listo} from "../expedienteCNTR.js";
import {entradas,modelos,avance,segunda,revision,salarios,cotizaciones,evaluar,replicaProduccion} from "../produccionCNTR.js";
import {Replica} from "./Seminario.jsx";
import {fechaES} from "../tfg.js";
import "./ediciones.css";

const cifras=(v,d=4)=>v.toLocaleString("es-ES",{maximumFractionDigits:d});
const tasa=v=>cifras(v)+" %";
const formatoP=p=>p<.0001?"< 0,0001":cifras(p);
const rubrica=["Distingo horas totales de ETC asalariados e identifico la frecuencia.","Explico qué componente revisa la D.1 y en qué unidades.","Diferencio el ajuste docente de la cifra oficial y menciono una limitación."];
const etiquetas=["Validar lote","Fijar modelo","Abrir el avance","Contrastar la revisión","Cerrar y revisar informe"];
const tabla=(titulo,cab,filas)=><div className="edTabla" tabIndex={0} role="region" aria-label={titulo}>
  <table><caption>{titulo}</caption><thead><tr>{cab.map(v=><th key={v} scope="col">{v}</th>)}</tr></thead>
  <tbody>{filas.map(([t,...datos])=><tr key={t}><th scope="row">{t}</th>{datos.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>
</div>;

export default function ProduccionCNTR({borradores={},redactar}){
  const guardado=borradores["ed-produccion"];
  const x=validarExpediente(guardado)?JSON.parse(guardado):expediente();
  const j=x.fase,m=modelos[x.modo],a=avance.actual,b=segunda.actual,pruebas=evaluar(x);
  const guardar=(k,v)=>redactar("ed-produccion",JSON.stringify(editarExpediente(x,k,v)));
  const elegir=(k,t,ops)=><label>{t}<select value={x[k]} onChange={e=>guardar(k,e.target.value)}>
    <option value="">Elige una opción</option>{ops.map(([id,n])=><option key={id} value={id}>{n}</option>)}</select></label>;
  const entrada=(k,t,max=1200)=> <label>{t}{max===1200?
    <textarea rows={3} maxLength={max} value={x[k]} onChange={e=>guardar(k,e.target.value)}/>:
    <input type="text" inputMode="text" maxLength={max} value={x[k]} onChange={e=>guardar(k,e.target.value)}/>}</label>;
  const puntos=pruebas.slice(1).filter(Boolean).length;
  const informe=j===5?[
    "CNTR · Simulación de empleo y rentas · 2026T3","Horas brutas CNTR7857 · Edición de diciembre de 2026. Duplicado docente retirado.",
    m.nombre,"Horas ajustadas en el ejercicio · "+tasa(m.horas)+" interanual. Valor p · "+formatoP(m.p),x.motivo,
    "Mi estimación de D.1 · "+x.d1+" M€ · "+x.tasa+" %",x.dictamen,
    "Mi revisión · "+x.revision+" pp · Hipótesis elegida · "+x.causa,
    ...[avance,segunda].map(v=>fechaES(v.fecha)+" · D.1 "+v.d1+" M€ · "+tasa(v.masa)+" · ETC asalariados "+tasa(v.puestos)+" · D.1 por ETC asalariado "+tasa(v.media)+" · Horas "+tasa(v.horas)),
    "Revisión de la tasa · "+cifras(revision)+" pp. D.11 "+salarios+" M€ y D.12 +"+cotizaciones+" M€.",
    "Comprobaciones técnicas · "+puntos+"/4. Revisión propia del texto · 3/3.","Nota de cierre",x.nota,
    "Fuentes · INE, CNTR, series ajustadas y notas de 2026T3","https://www.ine.es/dyngs/Prensa/avCNTR3T26.htm","https://www.ine.es/dyngs/Prensa/CNTR3T26.htm"
  ].join("\n\n"):"";
  return <main className="envoltorio laboratorio datos mmCierre edLab">
    <div className="lineaLab"><a href="#/laboratorio/datos">← Datos reales</a><a href="#/trabajos">Mis trabajos →</a></div>
    <p className="selloCampus">España · CNTR · 2026T3 · Simulación retrospectiva</p>
    <h1 className="titular">Cierra el trimestre de empleo y rentas</h1>
    <p className="lede">Recibe un lote de horas, elige el ajuste y estima la remuneración de los asalariados. Después llega una segunda publicación y tendrás que explicar el cambio.</p>
    <div className="cnFases">{fases.map((f,i)=><span key={f} aria-current={j===i?"step":undefined}>{i<j?"✓":i+1} {f}</span>)}</div>
    <section className="panelLab" key={j}>
      <p className="selloCampus" role="status">{j+1} de 6 · {fases[j]}</p>
      {j===0&&<>
        <h2>¿Qué fila entra dos veces?</h2>
        <p>La serie bruta de horas de todos los ocupados procede de la edición de diciembre. El lote de entrenamiento contiene un duplicado introducido para esta práctica. Las claves son serie y trimestre.</p>
        {tabla("Extracto de entrada · Sin ajuste",["Fila","Serie","Periodo","Miles de horas"],entradas.map(([t,v],i)=>[i+1,"CNTR7857",t,cifras(v)]))}
        {elegir("duplicado","Tratamiento del último trimestre",[["sumar","Sumar ambas filas"],["retirar","Conservar una copia tras verificar que coinciden"],["eliminar","Eliminar ambas observaciones"]])}
        {x.duplicado&&<p role="status">{x.duplicado==="retirar"?"Clave y valor coinciden. El trimestre se conserva una sola vez.":"Necesitas exactamente una observación para cada trimestre. Si los valores difirieran tendrías que consultar la fuente."}</p>}
      </>}
      {j===1&&<>
        <h2>Defiende una especificación</h2>
        <p>TRAMO-SEATS sobre 99 trimestres brutos de 2002T1 a 2026T3. Se usa una sola edición histórica. Los seis ajustes se estimaron con JDemetra+ y calendario genérico. El valor p contrasta la autocorrelación conjunta de los residuos hasta el retardo ocho.</p>
        {tabla("Horas totales · Evaluación retrospectiva",["Modelo","Valor p","Revisión abs. media¹","Interanual"],modelos.map(z=>[z.nombre,formatoP(z.p),cifras(z.mar)+" pp",tasa(z.horas)]))}
        <p>¹ Reestimación a cuatro trimestres en 23 cierres previos. Una revisión baja puede coexistir con residuos autocorrelacionados. Un valor p inferior a 0,05 invita a investigar el modelo.</p>
        {elegir("modo","Modelo de trabajo",modelos.map((v,i)=>[i,v.nombre]))}
        {m&&<p className="edPrueba">Tu estimación ajustada es {cifras(m.nivel,1)} miles de horas. {m.p<.05?"Revisa la autocorrelación antes de publicar.":"Explica qué efecto del calendario o qué atípico revisarías."}</p>}
        {entrada("motivo","Justifica la elección frente a una alternativa y señala una limitación.")}
      </>}
      {j===2&&<>
        <h2>Reconstruye el avance</h2>
        <p>Ahora recibes los componentes ajustados del avance como insumos. Las horas cubren a todos los ocupados. La D.1 corresponde a asalariados y se estima aquí sumando dos componentes nominales.</p>
        {tabla("Millones de euros corrientes · Datos ajustados",["Concepto","Periodo","Importe"],[
          ["D.1 · Remuneración","2025T3",cifras(avance.base.d1)],["D.11 · Sueldos y salarios","2026T3",cifras(a.d11)],["D.12 · Cotizaciones empresariales","2026T3",cifras(a.d12)]])}
        <div className="edFiltros">{entrada("d1","D.1 de 2026T3 en M€ sin separador de miles",7)}{entrada("tasa","Variación interanual en % · Dos decimales",11)}</div>
        {entrada("dictamen","Escribe un titular provisional y explica el denominador elegido.")}
        <p>Calcula la variación con los importes completos. Al abrir el avance quedan fijadas tus respuestas.</p>
      </>}
      {j===3&&<>
        <h2>Reabre el cierre con los nuevos componentes</h2>
        <p>Tu avance fue {x.d1} M€ y {x.tasa} %. El publicado suma {cifras(avance.d1)} M€ y crece un {tasa(avance.masa)} con los niveles del ejercicio. {pruebas[1]&&pruebas[2]?"Los dos cálculos coinciden.":"Divide la suma de D.11 y D.12 por la D.1 del mismo trimestre del año anterior, resta uno y multiplica por cien."}</p>
        {tabla("Valores ajustados · Dos ediciones",["Magnitud","30/10/2026","23/12/2026"],[
          ["Base D.1 · 2025T3 (M€)",avance.base.d1,segunda.base.d1],["D.11 (M€)",a.d11,b.d11],["D.12 (M€)",a.d12,b.d12],
          ["ETC asalariados (miles)",a.etcAsa,b.etcAsa],["Horas totales (miles)",a.horas,b.horas]
        ].map(([t,u,v])=>[t,cifras(u),cifras(v)]))}
        {entrada("revision","Revisión interanual de D.1 en pp · Segunda menos avance publicado, dos decimales a partir de niveles",11)}
        {elegir("causa","¿Qué explica contablemente el movimiento?",[["horas","Caen las horas totales"],["salarios","Bajan los salarios agregados y suben las cotizaciones"],["plantilla","Descienden los ETC asalariados"]])}
      </>}
      {j>=4&&<>
        <h2>{j===4?"Redacta la nota para dirección":"Informe de cierre"}</h2>
        <p>{puntos}/4 comprobaciones correctas al primer envío. La elección del modelo y la redacción se revisan por separado.</p>
        {tabla("Revisión calculada con niveles de cada edición",["Tasa interanual","Avance","Segunda","Revisión"],[["D.1","masa"],["ETC asalariados","puestos"],["D.1 por ETC asalariado","media"],["Horas totales","horas"]].map(([t,k])=>[t,tasa(avance[k]),tasa(segunda[k]),cifras(segunda[k]-avance[k])+" pp"]))}
        <p>Los salarios agregados cambian en {salarios} M€ y las cotizaciones en +{cotizaciones} M€. La suma explica los {segunda.d1-avance.d1} M€ de revisión. La base interanual permanece fija. Las tasas de prensa se publican a una décima.</p>
        <p>Tu modelo de horas da {tasa(m.horas)} frente al {tasa(segunda.horas)} oficial calculado con niveles. La diferencia de {cifras(m.horas-segunda.horas)} pp corresponde a dos ajustes distintos. La revisión oficial de horas fue cero a la precisión disponible.</p>
        <details><summary>Comprobar mis cuatro respuestas</summary>
          {tabla("Tolerancia en tasas de 0,005 pp",["Control","Tu envío","Referencia","Resultado"],[
            ["D.1 (M€)",x.d1,avance.d1],["Tasa (%)",x.tasa,cifras(avance.masa)],["Revisión (pp)",x.revision,cifras(revision)],["Componente",x.causa,"salarios"]
          ].map((v,i)=>[...v,pruebas[i+1]?"Correcto":"Revisar"]))}
          <p>Tu modelo · {m.nombre}. {x.motivo}</p><p>Tu primera nota · {x.dictamen}</p>
        </details>
        {j===4?<>{entrada("nota","Explica la revisión, diferencia empleo y remuneración media y señala una cautela.")}
          <fieldset><legend>Autoevaluación de la nota</legend>{rubrica.map((t,i)=><label key={i}><input type="checkbox" checked={x.firma[i]==="1"} onChange={e=>guardar("firma",x.firma.slice(0,i)+(e.target.checked?"1":"0")+x.firma.slice(i+1))}/> {t}</label>)}</fieldset></>:
          <><blockquote>{x.nota}</blockquote><a className="cta" download="cierre-empleo-2026T3.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(informe.toWellFormed?.()??informe)}>Descargar informe ↓</a></>}
        <details><summary>Replicar los cálculos de rentas y empleo</summary><Replica archivos={replicaProduccion()} nombre="cierre-empleo-2026T3" bloque={null}/></details>
        <div className="enlacesCampus"><a href="https://www.ine.es/dyngs/Prensa/avCNTR3T26.htm">Avance del INE ↗</a><a href="https://www.ine.es/dyngs/Prensa/CNTR3T26.htm">Segunda publicación ↗</a></div>
      </>}
      {j<5&&<button className="cta" disabled={!listo(x)} onClick={()=>{guardar("cerrar");window.scrollTo(0,0);}}>{etiquetas[j]}</button>}
      <p className="nota">El borrador queda en este navegador y en tu copia de progreso. Cada paso fija lo enviado. El ejercicio recrea una parte del proceso con cifras publicadas, sin acceso a los ficheros internos del INE.</p>
      {guardado&&<button className="boton" onClick={()=>{if(window.confirm("¿Reiniciar el ejercicio y borrar este borrador de cierre?"))redactar("ed-produccion","");}}>Empezar de nuevo</button>}
    </section>
    <div className="enlacesCampus"><a href="#/laboratorio/datos/triangulo">Triángulo de revisiones →</a><a href="#/laboratorio/investigacion/ajuste">Diagnóstico del ajuste →</a><a href="#/laboratorio/investigacion/conciliacion">Conciliar las ramas →</a></div>
  </main>;
}
