import Consejo from "./Consejo.jsx";
import PGE from "./PGE.jsx";
import {Catalogo,TallerCaso,Historicos} from "./Biblioteca.jsx";
import React,{useState} from "react";
import {TEMAS} from "../datos/temario.js";
import {lecciones} from "../datos/nike.js";
import {cuentas,escenarios,valorar} from "../nike.js";
import "./estudios.css";

const url=n=>"#/estudios/nike/"+n;
const num=(n,d=2)=>n.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:"always"});
const informe="https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-25-000047/nke-20250531.htm";
function Fuentes(){
 return <details><summary>Fuentes, vídeo y método de lectura</summary>
 <p><a href={informe} target="_blank" rel="noreferrer">NIKE, Inc. · Formulario 10-K de 2025</a>. Busca con Ctrl o ⌘ + F las secciones Business (producción), Issuer Purchases (recompras), Gross Margin y NIKE Direct (canales y márgenes). En el apartado 8 consulta Statements of Income, Balance Sheets y Statements of Cash Flows. Las columnas del informe van del año más reciente al más antiguo. Aquí las leemos en orden cronológico.</p>
 <p><a href="https://about.nike.com/en/magazine/nike-swoosh-logo-history" target="_blank" rel="noreferrer">Archivo de Nike sobre sus orígenes</a>. La empresa cuenta su propia historia. Contrasta sus explicaciones comerciales con las cuentas.</p>
 <p>La pregunta inicial procede de <a href="https://podcasts.apple.com/es/podcast/el-colapso-de-nike-en-bolsa-paso-a-paso/id1596715587?i=1000808892733" target="_blank" rel="noreferrer">El colapso de Nike en bolsa paso a paso</a>, de <a href="https://www.youtube.com/@DesayunoRoyale/videos" target="_blank" rel="noreferrer">Desayuno Royale en YouTube</a>. El análisis es independiente y usa exclusivamente el periodo indicado. Puedes resolverlo sin reproducir el episodio. Los enlaces externos requieren conexión.</p>
 </details>;
}
function Tabla({titulo,cols,filas}){
 return <div className="ecTabla" role="region" aria-label={titulo} tabIndex={0}><table><caption>{titulo}</caption>
 <thead><tr>{cols.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
 <tbody>{filas.map(([k,...val])=><tr key={k}><th scope="row">{k}</th>{val.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div>;
}
function Cuentas(){
 const csv=["Concepto;2024;2025",...cuentas.map(f=>f.join(";").replaceAll(".",","))].join("\r\n");
 return <><Tabla titulo="NIKE, Inc. · Millones de USD salvo BPA" cols={["Partida","2024","2025","Variación"]} filas={cuentas.map(([k,a,b])=>[k,num(a,a%1?2:0),num(b,b%1?2:0),num((b/a-1)*100)+" %"])}/>
 <a download="Nike-2024-2025-millones-USD.csv" href={"data:text/csv;charset=utf-8,"+encodeURIComponent("\ufeff"+csv)}>Descargar la tabla en CSV</a></>;
}
function Barras({filas}){
 const max=Math.max(...filas.map(f=>Math.abs(f[1])),1);
 return <figure>{filas.map(([nombre,n])=><div key={nombre}>{nombre}<strong>{num(n)}</strong><span style={{width:Math.abs(n)*100/max+"%"}}/></div>)}</figure>;
}
const parametros=[
 ["Crecimiento anual de ventas",-5,10],["Margen bruto",40,53],["Gastos operativos / ventas",29,36],
 ["Tipo impositivo",10,30],["Reinversión neta / ventas",0,2.5],["WACC",6,13],["Crecimiento perpetuo",0,4]
];
function Modelo(){
 const [p,cambiar]=useState(escenarios.Central);
 const v=valorar(p);
 const ajustar=(i,x)=>p.map((a,j)=>i===j?x:a);
 return <section className="ecModelo">
 <h3>Tu escenario · USD nominales</h3>
 <div className="ecFila">{Object.entries(escenarios).map(([k,a])=><button key={k} aria-pressed={a.every((x,i)=>x===p[i])} onClick={()=>cambiar(a)}>{k}</button>)}</div>
 <div className="ecGrid">{parametros.map(([k,min,max],i)=><label key={k}>{k} <b>{num(p[i],1)} %</b>
 <input type="range" min={min} max={max} step={0.5} value={p[i]} onChange={e=>cambiar(ajustar(i,+e.target.value))}/></label>)}</div>
 <div className="ecValor" aria-live="polite"><strong>{num(v.accion)} USD por acción</strong>El valor terminal descontado aporta el {num(100*v.residual/v.negocio,1)} % del negocio.</div>
 <Tabla titulo="Proyección · Millones de USD" cols={["Año","Ventas","Operativo","Tras impuestos","FCFF","FCFF hoy"]} filas={v.filas.map((f,i)=>[i+1,...[f.ventas,f.operativo,f.neto,f.flujo,f.actual].map(n=>num(n))])}/>
 <p>Al cierre del año 5, el valor terminal es {num(v.terminal)} millones. Descontado a hoy, suma {num(v.residual)} a los {num(v.explicito)} de los primeros cinco años.</p>
 <p>Negocio de {num(v.negocio)} + caja neta de 1.185 = {num(v.capital)} millones para 1.476 millones de acciones.</p>
 <Barras filas={Object.entries(escenarios).map(([k,a])=>[k+" · USD",valorar(a).accion]).concat([["Tu cálculo · USD",v.accion]])}/>
 <Tabla titulo="Sensibilidad · USD por acción según WACC y crecimiento perpetuo" cols={["WACC ↓ / g →",...[p[6],p[6]+0.5,p[6]+1].map(g=>num(g,1)+" %")]} filas={[-0.5,0,0.5].map(d=>[num(p[5]+d,1)+" %",...[0,0.5,1].map(t=>num(valorar([...p.slice(0,5),p[5]+d,p[6]+t]).accion))])}/>
 <small>Los controles se reinician al salir del capítulo. Anota tus parámetros para reproducirlos. Las tasas se mantienen constantes durante cinco años. El modelo permite probar combinaciones cuya viabilidad económica debes justificar.</small>
 </section>;
}
const preguntas=[
 [2,"Al rebajar a 96 €, ¿cuánto aporta cada par antes de fijos?",["56 €","41 €","25 €"],1,"Resta tanto los 40 de producto como los 15 de entrega y comisión."],
 [3,"Las ventas de Direct caen más. ¿Qué podemos concluir?",["El canal destruye valor","La web es la causa","Hay que comparar costes y demanda"],2,"Los ingresos por canal no miden su contribución ni las ventas desplazadas."],
 [4,"¿Qué se resta de 19.790 para llegar a 3.702?",["16.088","26.519","666"],0,"Creación de demanda más gastos generales suman 4.689 + 11.399."],
 [5,"Pasar del 44 % al 42 % supone perder…",["2 puntos básicos","200 puntos básicos","2 % relativo"],1,"La diferencia de dos puntos porcentuales equivale a 200 puntos básicos."],
 [6,"¿Qué queda de la caja operativa tras inversión material y dividendos?",["968 millones","3.268 millones","919 millones"],0,"3.698 − 430 − 2.300 = 968 antes de recompras."],
 [7,"Si el precio baja un 10 % y el BPA baja un 25 %, el PER…",["Baja un 15 %","No cambia","Sube un 20 %"],2,"Divide 0,90 entre 0,75. El nuevo múltiplo es 1,20 veces el anterior."],
 [8,"Con flujos positivos fijos, si aumenta el WACC…",["Sube el valor","Baja el valor","Solo cambia la deuda"],1,"Aumentan los denominadores al descontar y se reduce el valor terminal."],
 [9,"¿Qué flujo inicia la perpetuidad al terminar el año 5?",["El del año 6","El del año 5","La suma de los cinco"],0,"El año 5 ya está incluido en el periodo explícito."]
];
function Test({notas,guardar}){
 const r=notas["nike-test"]||"--------";
 return <section><p role="status">{preguntas.filter((x,i)=>+r[i]===x[3]).length} aciertos de 8 · {r.split("-").length-1} sin responder</p>
 {preguntas.map(([n,q,op,ok,razon],i)=><fieldset key={q}><legend>{i+1}. {q}</legend>
 {op.map((o,j)=><label key={o}><input type="radio" name={"preg"+i} checked={+r[i]===j} onChange={()=>guardar("nike-test",r.slice(0,i)+j+r.slice(i+1))}/> {o}</label>)}
 {r[i]!=="-"&&<p><b>{+r[i]===ok?"Correcto. ":"Revisa tu respuesta. "}</b>{razon} <a href={url(n)}>Capítulo {n}</a></p>}</fieldset>)}
 <button onClick={()=>guardar("nike-test","")}>Repetir evaluación</button></section>;
}
function Linea({s,notas,guardar}){
 if(s==="@cuentas")return <Cuentas/>;
 if(s==="@modelo")return <Modelo/>;
 if(s==="@test")return <Test notas={notas} guardar={guardar}/>;
 if(s==="@puente")return <><Barras filas={[["Bruto 2024",22887],["Con ventas de 2025",22887*46309/51362],["Bruto 2025",19790]]}/><p className="ecCalc">−2.251,63 por ingresos − 845,37 por margen = −3.097 millones de USD</p></>;
 if(s==="@decision")return <details><summary>Ver la decisión razonada y comprobar tu informe</summary>
 <p>El mayorista deja hoy 10.000 × (68 − 3) = 650.000 €. Los 400.000 ya pagados son comunes a las dos opciones. Para medir el beneficio contable sí hay que reconocer el coste de los pares vendidos.</p>
 <p>Si p es la fracción a precio completo, se cobrarán 10.000 × [95p + 35(1 − p)]. Descuenta tres meses y resta la campaña actual. El valor hoy es (350.000 + 600.000p) ÷ 1,02 − 80.000.</p>
 <p>Con el 60 % salen 616.078,43 €. Con el 75 % salen 704.313,73 €. Para igualar al mayorista exigimos (650.000 + 80.000) × 1,02 = 744.600 futuros. Por tanto p = (744.600 − 350.000) ÷ 600.000 = 65,77 % aproximadamente.</p>
 <p>Defendería el mayorista si las reservas sugieren un 60 % o hay tensión de caja. Nike cerró con 7.489 millones de inventario y 3.698 de flujo operativo. Esas cifras justifican vigilar la liquidez, pero no predicen la demanda de este lote. Con preventas fiables del 75 % reconsideraría la campaña tras comprobar devoluciones y financiación.</p>
 <p>Asigna dos puntos a cada criterio hasta diez. ¿Has separado costes comunes, descontado los cobros, calculado el umbral, citado dos datos y explicado cuándo cambiarías de decisión?</p></details>;
 if(s.startsWith("#"))return <h3>{s.slice(1)}</h3>;
 if(s.startsWith("="))return <p className="ecCalc">{s.slice(1)}</p>;
 if(s.startsWith("!")){
  const [tipo,t]=s.slice(1).split("|");
  return <aside data-tipo={tipo}><b>{tipo}</b>{t}</aside>;
 }
 return <p>{s}</p>;
}
export default function Estudios({cap,idCaso,notas,guardar}){
 if(["telefonica","santander"].includes(idCaso))return <Consejo key={idCaso} id={idCaso} notas={notas} guardar={guardar}/>;
 if(idCaso==="historicos")return <Historicos notas={notas}/>;
 if(idCaso==="pge")return <PGE key={cap} cap={cap} notas={notas} guardar={guardar}/>;
 if(idCaso)return <TallerCaso key={idCaso} id={idCaso} notas={notas} guardar={guardar}/>;
 const leido=n=>notas["nike-leido-"+n]==="1";
 const avance=lecciones.filter((_,i)=>leido(i+1)).length;
 const continuar=lecciones.findIndex((_,i)=>!leido(i+1))+1||1;
 const l=lecciones[cap-1];
 const indice=<ol>{lecciones.map((x,i)=><li key={x.titulo}><a href={url(i+1)} aria-current={cap===i+1?"page":undefined}>{x.titulo} {leido(i+1)&&<span aria-label="Leído">✓</span>}</a></li>)}</ol>;
 const progreso=<div className="ecProgreso"><progress max="10" value={avance} aria-label="Capítulos leídos"/> {avance} de 10 leídos</div>;
 if(!l)return <Catalogo notas={notas}>
 <header><small>01 / Estrategia y finanzas · 2024–2025</small><h2>Nike y el precio de crecer</h2>
 <p>Las ventas cayeron un 9,84 % y el beneficio un 43,53 %. Sigue el recorrido de una zapatilla desde la fábrica hasta la bolsa y decide qué harías con 10.000 pares sin vender.</p>
 <a href={url(continuar)}>{avance===10?"Repasar":avance?"Continuar":"Empezar desde cero"} →</a></header>
 {progreso}<p>Diez capítulos con ejercicios resueltos, simulador de valoración e informe al consejo. Solo necesitas saber multiplicar y dividir. Usa el cuaderno de cada capítulo para guardar tus cálculos.</p>
 <details><summary>Ver los diez capítulos de Nike</summary>{indice}</details><Fuentes/></Catalogo>;
 const id="nike-nota-"+cap;
 const cuaderno=<label className="ecNota">{cap===10?"Tu informe al consejo":"Cuaderno del capítulo"}<textarea maxLength={5000} rows={cap===10?8:4} value={notas[id]||""} onChange={e=>guardar(id,e.target.value)}/><small>{notas[id]?.length||0} / 5.000 · Incluido en la copia de progreso del grado</small></label>;
 return <main className="ec" key={cap}>
 <div className="ecFila"><a href="#/estudios">← Estudios de caso</a><span>Nike · {cap} / 10</span></div>
 {progreso}<details><summary>Índice del caso</summary>{indice}</details>
 <h1>{l.titulo}</h1><h2>{l.pregunta}</h2>
 {l.texto.split("\n").map((s,i)=><React.Fragment key={i}>{s==="@decision"&&cuaderno}<Linea {...{s,notas,guardar}}/></React.Fragment>)}
 <section className="ecReto"><b>Resuélvelo tú</b><p>{l.reto}</p>
 {cap!==10&&cuaderno}<details><summary>Consultar solución</summary><p>{l.sol}</p></details></section>
 <h3>Para profundizar en el grado</h3>
 {l.temas.map(c=><p key={c}><a href={"#/ficha/"+c}>{c} · {TEMAS.find(t=>t.codigo===c).t}</a></p>)}
 <Fuentes/>
 <a className="accesoMedios" href="#/laboratorio/tfg/circulante">TFG · Reconstruir el circulante de Nike en cuatro ejercicios →</a>
 <label className="ecMarca"><input type="checkbox" checked={leido(cap)} onChange={e=>guardar("nike-leido-"+cap,e.target.checked?"1":"")}/> He estudiado este capítulo</label>
 <div className="ecFila">{cap>1&&<a href={url(cap-1)}>← Anterior</a>}<a href={cap===10?"#/estudios":url(cap+1)}>{cap===10?"Volver a estudios":lecciones[cap].titulo} →</a></div>
 </main>;
}
