import React,{useState} from "react";
import {TEMAS} from "../datos/temario.js";
import {capitulos,fuentesPGE} from "../datos/leccionesPGE.js";
import {tablas,csvPGE,suma,balances,ajustes,sectores,serie,simularFiscal} from "../pge.js";
import "./pge.css";

const url=n=>"#/estudios/pge"+(n?"/"+n:"");
const fmt=(x,d=0)=>x.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:"always"});
const millones=x=>fmt(x/1e6,3);
const porcentaje=(x,y)=>fmt(100*x/y,2)+" %";
const datos=(texto,tipo)=>"data:"+tipo+";charset=utf-8,"+encodeURIComponent(texto);

function Tabla({titulo,cols,filas}){
 return <div className="ecTabla" role="region" tabIndex={0} aria-label={titulo}>
  <table><caption>{titulo}</caption><thead><tr>{cols.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
  <tbody>{filas.map(([k,...val])=><tr key={k}><th scope="row">{k}</th>{val.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>
 </div>;
}
function CSV({tipo}){
 return <a download={"PGE-2023-"+tipo+"-euros.csv"} href={datos(csvPGE(tipo),"text/csv")}>Descargar {tipo==="ley"?"la ley por políticas":tipo==="politicas"?"ejecución por políticas":tipo+" por capítulos"} · CSV en euros</a>;
}
function Original({tipo}){
 const [titulo,cols,filas]=tablas[tipo];
 const plan=tipo==="ley";
 const total=(grupo,nombre)=>[nombre,...cols.slice(1).map((_,i)=>suma(grupo,i+1))];
 const cuerpo=[...filas];
 if(plan)cuerpo.sort((a,b)=>b[1]-a[1]);
 if(tipo==="gastos"||tipo==="ingresos")cuerpo.push(total(filas.slice(0,7),"I–VII"));
 cuerpo.push(total(filas,plan?"Total I–VIII":"Total I–IX"));
 return <>
  <Tabla titulo={titulo+" · 2023 · M€"} cols={plan?[...cols,"De cada 100 €"]:cols}
   filas={cuerpo.map(([nombre,...v])=>[nombre,...v.map(millones),...(plan?[fmt(100*v[0]/suma(filas,1),2)+" €"]:[])])}/>
  <CSV tipo={tipo}/>
  <p><small>{plan?"Ordenado por importe. Los códigos facilitan la búsqueda en la Cuenta General.":"Desplázate horizontalmente para ver todas las fases. Los guiones sin importe se tratan como cero."} Los cálculos usan euros antes de redondear a M€.</small></p>
 </>;
}
function Politicas(){
 const filas=tablas.politicas[2];
 const [seleccion,elegir]=useState("26");
 const [modo,cambiar]=useState(0);
 const [nombre,i,m,d,c,o,p,pendiente,remanente]=filas.find(f=>f[0].startsWith(seleccion));
 const cocientes=[["Obligaciones / definitivo",o,d],["Pagos / obligaciones",p,o],["Pagos / definitivo",p,d],["Obligaciones / inicial",o,i]];
 const [titulo,a,b]=cocientes[modo];
 const etapas=[["Crédito inicial",i],["Crédito definitivo",d],["Compromisos",c],["Obligaciones",o],["Pagos",p]];
 const max=Math.max(i,d,c,o,p);
 return <>
 <section className="ecModelo">
  <h3>De la dotación al pago</h3>
  <label>Política de gasto<select className="ecRespuesta" value={seleccion} onChange={e=>elegir(e.target.value)}>
   {filas.map(([k])=><option key={k} value={k.slice(0,2)}>{k}</option>)}</select></label>
  <figure><figcaption>{nombre} · M€</figcaption>
   {etapas.map(([k,x])=><div key={k}>{k}<strong>{millones(x)}</strong><span style={{width:100*x/max+"%"}}/></div>)}
  </figure>
  <p>Modificación neta de {millones(m)} M€. El remanente de {millones(remanente)} M€ incluye {millones(d-c)} sin comprometer y {millones(c-o)} comprometidos sin reconocer. Quedan {millones(pendiente)} M€ reconocidos pendientes de pago.</p>
  <div className="ecFila">{cocientes.map(([k],j)=><button key={k} aria-pressed={modo===j} onClick={()=>cambiar(j)}>{k}</button>)}</div>
  <div aria-live="polite" className="ecValor">{titulo}<strong>{porcentaje(a,b)}</strong>{millones(a)} / {millones(b)} × 100</div>
 </section>
 <details><summary>Comparar las 28 filas y descargar la ejecución</summary><Original tipo="politicas"/></details></>;
}
function Puente(){
 const [incluidos,marcar]=useState(()=>ajustes.map(()=>true));
 const total=suma(ajustes.filter((_,i)=>incluidos[i]),1);
 const todos=incluidos.every(Boolean);
 return <section className="ecModelo"><h3>Conciliación del Estado · M€</h3>
 <div className="ecFila"><button onClick={()=>marcar(ajustes.map(()=>false))}>Quitar ajustes</button><button onClick={()=>marcar(ajustes.map(()=>true))}>Aplicar todos</button></div>
 {ajustes.map(([k,v],i)=><label className="pgeAjuste" key={k}>
  <input type="checkbox" checked={incluidos[i]} onChange={()=>marcar(incluidos.map((b,j)=>i===j?!b:b))}/>{k}<b>{v>0?"+":""}{fmt(v)}</b></label>)}
 <div className="ecValor" aria-live="polite">{todos?"Saldo publicado":"Simulación parcial"}<strong>{fmt(-40799+total)} M€</strong>Base de −40.799 M€ y ajustes de {fmt(total)} M€.</div></section>;
}
const parametros=[["Variación de ingresos · M€",-20000,20000,100],["Variación de gasto · M€",-20000,20000,100],["Crecimiento nominal del PIB · %",-5,10,0.5],["Otros ajustes de deuda · M€",-20000,20000,100]];
const escenarios=[["Sin cambios",[0,0,0,0]],["Más gasto",[0,2000,0,0]],["Con financiación tributaria",[2000,2000,0,0]],["PIB un 4 % mayor",[0,0,4,0]]];
function Laboratorio(){
 const [valores,cambiar]=useState(escenarios[0][1]);
 const {pib,saldo,deuda,ratioSaldo,ratioDeuda}=simularFiscal(valores);
 return <section className="ecModelo"><h3>Escenarios a un año · hipótesis</h3>
 <p>Empiezas el año con la deuda del cierre de 2023. Sin cambios, repites el saldo de 2023 con PIB constante y sin otros ajustes. La deuda se acumula.</p>
 <div className="ecFila">{escenarios.map(([k,v])=><button key={k} aria-pressed={v.every((x,j)=>x===valores[j])} onClick={()=>cambiar(v)}>{k}</button>)}</div>
 <div className="ecGrid">{parametros.map(([k,min,max,step],i)=><label key={k}>{k}<b>{fmt(valores[i],i===2?1:0)}</b>
 <input type="range" min={min} max={max} step={step} value={valores[i]} onChange={e=>cambiar(valores.map((x,j)=>i===j?Number(e.target.value):x))}/></label>)}</div>
 <div className="ecValor" aria-live="polite">Saldo anual · {fmt(ratioSaldo,2)} % del PIB<strong>{fmt(saldo)} M€</strong>Deuda al cierre · {fmt(ratioDeuda,2)} % del PIB<strong>{fmt(deuda)} M€</strong>PIB nominal de {fmt(pib,1)} M€</div>
 <p>Saldo = −52.669 + ({fmt(valores[0])}) − ({fmt(valores[1])})</p>
 <p>Deuda = 1.575.374 − ({fmt(saldo)}) + ({fmt(valores[3])})</p>
 </section>;
}
function Examen({notas,guardar}){
 const respuestas=notas["pge-test"]||"-".repeat(capitulos.length);
 const aciertos=capitulos.filter(({test},i)=>respuestas[i]===String(test[2])).length;
 const contestadas=respuestas.replaceAll("-","").length;
 return <section><h3>Comprueba lo aprendido</h3>
 <p>Puedes corregir cada respuesta y volver al capítulo que necesites.</p>
 {capitulos.map(({test:[q,opciones,correcta,feedback]},i)=>{
  const elegida=respuestas[i];
  return <fieldset key={q}><legend>{i+1}. {q}</legend>
   {opciones.map((op,j)=><label key={op}><input type="radio" name={"pregunta"+i} checked={elegida===String(j)}
    onChange={()=>guardar("pge-test",respuestas.slice(0,i)+j+respuestas.slice(i+1))}/> {op}</label>)}
   {elegida!=="-"&&<p role="status"><b>{Number(elegida)===correcta?"Correcto. ":"Revísalo. "}</b>{feedback} {i<13&&<a href={url(i+1)}>Repasar capítulo {i+1}</a>}</p>}
  </fieldset>;
 })}
 <div className="ecValor" aria-live="polite"><strong>{aciertos} de 14 aciertos</strong>{contestadas} respuestas guardadas</div>
 <button disabled={!contestadas} onClick={()=>guardar("pge-test","")}>Reiniciar solo el test</button></section>;
}
function Recurso({tipo,notas,guardar}){
 if(tipo==="politicas")return <Politicas/>;
 if(tablas[tipo])return <Original tipo={tipo}/>;
 if(tipo==="laboratorio")return <Laboratorio/>;
 if(tipo==="puente")return <Puente/>;
 if(tipo==="examen")return <Examen notas={notas} guardar={guardar}/>;
 if(tipo==="becas")return <Tabla titulo="Estado · 323M · M€ a tres decimales" cols={["Ámbito","Inicial","Definitivo","Obligaciones","Pagos"]} filas={[
  ["Programa completo","2.599,719","2.642,345","2.641,263","2.641,190"],["Servicio 18.08 · 323M","2.490,974","2.583,536","2.582,580","Sin dato aquí"],["18.08 · 323M · 48200","1.734,526","1.823,797","2.123,191","Sin dato aquí"]]}/>;
 if(tipo==="saldos")return <Tabla titulo="Cuenta General · M€ · los subtotales se solapan" cols={["Bloque","Derechos","Obligaciones","Saldo"]} filas={balances.map(([k,...v])=>[k,...v.map(millones)])}/>;
 if(tipo==="caja")return <Tabla titulo="Estado · operaciones no financieras de 2023 · M€" cols={["Criterio","Ingresos","Gastos","Saldo"]} filas={[["Reconocido","198.308,774","239.108,352","−40.799,578"],["Cobrado y pagado","190.036,580","222.448,053","−32.411,473"]]}/>;
 if(tipo==="administraciones")return <Tabla titulo="Contabilidad nacional · 2023" cols={["Subsector","Saldo en M€","% del PIB"]} filas={[...sectores,["Total",suma(sectores,1)]].map(([k,x])=>[k,fmt(x),porcentaje(x,serie.at(-1)[1])])}/>;
 if(tipo==="deuda")return <Tabla titulo="España · todas las administraciones · M€" cols={["Año","PIB nominal","Saldo","Deuda final","Deuda / PIB"]} filas={serie.map(([a,p,s,d])=>[a,fmt(p),fmt(s),fmt(d),fmt(100*d/p,1)+" %"])}/>;
 if(tipo==="resumen")return <Tabla titulo="Mapa de saldos · 2023 · M€" cols={["Pregunta","Saldo","Volver"]} filas={[
  ["Cuenta General · I–IX","−290,499",9],["Cuenta General · I–VII","−46.375,115",9],["Estado · presupuesto I–VII","−40.799,578",10],
  ["Estado · caja no financiera","−39.654,994",10],["Estado · SEC","−34.681",11],["Administración central · SEC","−30.270",12],
  ["España · administraciones públicas","−52.669",12]].map(([k,v,n])=>[k,v,<a href={url(n)}>Cap. {n}</a>])}/>;
}
function Fuentes({ids}){
 return <ul>{ids.map(id=><li key={id}><a target="_blank" rel="noreferrer" href={fuentesPGE[id][1]}>{fuentesPGE[id][0]} ↗</a></li>)}</ul>;
}

export default function PGE({cap,notas,guardar}){
 const leido=n=>notas["pge-leido-"+n]==="1";
 const avance=capitulos.filter((_,i)=>leido(i+1)).length;
 const siguiente=capitulos.findIndex((_,i)=>!leido(i+1))+1||14;
 const indice=<ol>{capitulos.map((l,i)=><li key={l.titulo}><a href={url(i+1)} aria-current={cap===i+1?"page":undefined}>{l.titulo} {leido(i+1)&&<span aria-label="Leído">✓</span>}</a></li>)}</ol>;
 const progreso=<div className="ecProgreso"><progress max="14" value={avance} aria-label="Capítulos leídos"/>{avance} de 14 leídos</div>;
 const descarga=<a download="Cuaderno-PGE-2023.txt" href={datos(capitulos.map(({titulo},i)=>(i+1)+". "+titulo+"\n"+(notas["pge-nota-"+(i+1)]||"")).join("\n\n"),"text/plain")}>Descargar mi cuaderno e informe</a>;
 if(!cap)return <main className="ec pge">
  <p><a href="#/estudios">← Estudios de caso</a></p>
  <header><small>Hacienda pública · España · 2023</small>
   <h1>Presupuestos Generales del Estado</h1>
   <p>En vivienda se ejecutó menos de la mitad del crédito y se pagó casi todo lo reconocido. ¿Cómo encajan las dos cifras?</p>
   <a href={url(siguiente)}>{avance===14?"Revisar el informe":avance?"Continuar en el capítulo "+siguiente:"Empezar desde cero"} →</a>
  </header>
  {progreso}
  <p>Sigue una beca desde la ley hasta el pago, compara 28 filas de gasto y reconstruye el déficit de España. Solo necesitas saber sumar, restar y calcular porcentajes. Cada capítulo incluye un ejercicio, una solución y las fuentes originales.</p>
  <div className="pgeAtajos">{[[8,"Vivienda","49,42 % ejecutado"],[11,"Conciliación","+6.118 M€"],[13,"Simulador","Déficit y deuda"]].map(([n,k,d])=><a key={k} href={url(n)}>{k} →<small>{d}</small></a>)}</div>
  <h2>Los 14 capítulos</h2>{indice}
  <p>{descarga}</p>
  <details><summary>Cuatro tablas descargables en euros</summary>
   <p>Archivos CSV en UTF-8 con punto y coma y coma decimal. En la tabla de la ley se han convertido los miles de euros a euros. Las tres tablas de la Cuenta General conservan los céntimos.</p>
   {Object.keys(tablas).map(k=><p key={k}><CSV tipo={k}/></p>)}
  </details>
  <details><summary>Documentos oficiales y ediciones</summary><p>Ejercicio histórico de 2023. Los enlaces requieren conexión. Los datos nacionales pueden revisarse después de las publicaciones utilizadas.</p><Fuentes ids={Object.keys(fuentesPGE)}/></details>
 </main>;
 const l=capitulos[cap-1],id="pge-nota-"+cap;
 return <main className="ec pge">
  <div className="ecFila"><a href={url()}>← Presupuestos Generales del Estado</a><span>2023 · {cap} / 14</span></div>
  {progreso}<details><summary>Índice del caso</summary>{indice}</details>
  <h1>{l.titulo}</h1><h2>{l.pregunta}</h2>
  {l.texto.split("\n").map((s,i)=>{
   const t=s.slice(1);
   if(s.startsWith("#"))return <h3 key={i}>{t}</h3>;
   if(s.startsWith("="))return <p key={i} className="ecCalc">{t}</p>;
   if(s.startsWith("!")){const [k,v]=t.split("|");return <aside key={i} data-tipo={k}><b>{k}</b>{v}</aside>}
   if(s.startsWith("@"))return <Recurso key={i} tipo={t} notas={notas} guardar={guardar}/>;
   return <p key={i}>{s}</p>;
  })}
  <section className="ecReto"><b>{cap===14?"Entrega final":"Resuélvelo tú"}</b><p>{l.reto}</p>
   <label className="ecNota">{cap===14?"Tu informe ante la comisión":"Cuaderno del capítulo"}
    <textarea rows={cap===14?12:4} maxLength={5000} value={notas[id]||""} onChange={e=>guardar(id,e.target.value)}/>
    <small>{notas[id]?.length||0} / 5.000 · Incluido en la copia de progreso del grado</small></label>
   <details><summary>{cap===14?"Leer un informe de ejemplo":"Consultar solución"}</summary>{l.sol.split("\n\n").map(p=><p key={p}>{p}</p>)}</details>
   {cap===14&&<p>{descarga}</p>}
  </section>
  <h3>Comprueba las cifras</h3><Fuentes ids={l.fuentes}/>
  <details><summary>Para profundizar en el grado</summary>{l.temas.map(c=><p key={c}><a href={"#/ficha/"+c}>{c} · {TEMAS.find(t=>t.codigo===c).t}</a></p>)}</details>
  <label className="ecMarca"><input type="checkbox" checked={leido(cap)} onChange={e=>guardar("pge-leido-"+cap,e.target.checked?"1":"")}/> He estudiado este capítulo</label>
  <div className="ecFila">{cap>1&&<a href={url(cap-1)}>← Anterior</a>}<a href={cap===14?url():url(cap+1)}>{cap===14?"Volver al caso":capitulos[cap].titulo} →</a></div>
 </main>;
}
