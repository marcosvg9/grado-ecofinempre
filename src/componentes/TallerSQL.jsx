import React,{useState} from "react";
import {EDICION_INE} from "../datos/coyuntura.js";
import {fechaES} from "../tfg.js";
import {duplicados,comprobar,sqlite,tablasSQL,prueba,total,exceso,sectores,escenario} from "../sqlEdiciones.js";
import {Descargar} from "./Controles.jsx";
import "./ediciones.css";

const num=x=>x.toLocaleString("es-ES",{maximumFractionDigits:2});
const fecha=fechaES(EDICION_INE);
const escapar=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
function Grafico({k,escrito,cambio}){
  const {serie,nuevo,robusto}=escenario(k,cambio);
  const max=Math.ceil(Math.max(...serie.map(x=>x.valor),nuevo)/5)*5;
  const ancho=x=>310*x/max;
  const pie=sectores[k]+" · España · 2023–2025 · Corte "+fecha;
  const titular=escrito.trim().replace(/[\u0000-\u001f]/g," ")||"Remuneración por hora asalariada";
  const lineas=titular.match(/.{1,40}(?:\s|$)|.{1,40}/gu)||[];
  const alto=90+lineas.length*24;
  const barras=serie.map((f,i)=>`<text x="22" y="${alto+23+55*i}">${f.a}</text><rect x="83" y="${alto+55*i}" width="${ancho(f.valor)}" height="31" rx="4" fill="#10695d"/><text x="${94+ancho(f.valor)}" y="${alto+22+55*i}">${num(f.valor)}</text>`).join("");
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 510 ${alto+253}" width="510" height="${alto+253}" font-family="sans-serif" font-size="16" fill="#123932">
  <title>${escapar(titular)} · ${pie} · €/h</title>
  <rect width="100%" height="100%" fill="#f3f8f6" rx="12"/>
  ${lineas.map((s,i)=>`<text x="22" y="${31+24*i}" font-weight="bold" font-size="17">${escapar(s)}</text>`).join("")}
  <text x="22" y="${alto-33}">${pie}</text><text x="22" y="${alto-12}">D.1 por hora asalariada · €/h · Series ajustadas</text>
  ${barras}
  <text x="22" y="${alto+185}">Prueba ficticia en 2025T4 · ${num(cambio)} M€ → ${num(nuevo)} €/h en 2025</text>
  <text x="22" y="${alto+221}" font-size="14">Fuente · INE, CNTR, tablas 67825 y 67827. Barras desde cero.</text></svg>`;
  const uri="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg.toWellFormed?.()??svg);
  return <>
    <img className="edGrafico" src={uri} alt={titular+". "+pie+". D.1 por hora asalariada en euros. "+serie.map(f=>f.a+" · "+num(f.valor)).join(", ")}/>
    <p role="status">{robusto?"Se mantiene":"Cambia"} la dirección de la variación de 2023 a 2025. En el escenario, 2025 pasa de {num(serie[2].valor)} a {num(nuevo)} €/h. Comprueba también cualquier cifra concreta que cites.</p>
    {escrito.trim()&&<a download={"remuneracion-"+k+".svg"} href={uri}>Descargar gráfico con mi titular ↓</a>}
  </>;
}
export default function TallerSQL({borradores={},redactar}){
  const [clave,elegir]=useState(""),[suma,escribir]=useState(""),[aviso,avisar]=useState("");
  const porcentaje=Number(borradores["ed-sql-cambio"]??-5);
  const paso=Number(borradores["ed-sql-paso"]||0),k=borradores["ed-sql-rama"]||"servicios";
  const escrito=borradores["ed-sql-titulo"]||"";
  const cambio=Math.round(tablasSQL.rentas.find(f=>f[0]==="2025T4"&&f[1]===k)[2]*porcentaje/100);
  const guardar=(campo,x)=>redactar("ed-sql-"+campo,x);
  function avanzar(ok,pista){
    avisar(ok?"":pista);
    if(ok)guardar("paso",String(paso+1));
  }
  const cab=["periodo","rama","valor","serie"];
  return <main className="envoltorio laboratorio datos mmCierre edLab">
    <div className="lineaLab"><a href="#/laboratorio/datos/ediciones">← Ediciones de la CNTR</a><a href="#/trabajos">Mis trabajos →</a></div>
    <p className="selloCampus">Taller de SQL y visualización · 2023–2025</p>
    <h1 className="titular">La fila que cambia el total</h1>
    <p className="lede">Une la remuneración de cuatro ramas con sus horas asalariadas. Antes de calcular euros por hora, comprueba si alguna fila se cuenta dos veces.</p>
    <section className="panelLab">
      <h2>1. Comprueba la clave antes de unir</h2>
      <p>INE · CNTR del {fecha}. Datos ajustados de estacionalidad y calendario. Cada par trimestre y rama debe aparecer una sola vez. Las tablas originales tienen 48 filas cada una. La carga de práctica introduce un duplicado intencionado.</p>
      <div className="enlacesCampus">
        <Descargar nombre="rentas" filas={[cab,...tablasSQL.rentas]}>D.1 en M€ ↓</Descargar>
        <Descargar nombre="horas" filas={[cab,...tablasSQL.tiempo]}>Horas en miles ↓</Descargar>
        <Descargar nombre="carga_horas" filas={[cab,...prueba]}>Carga con incidencia ↓</Descargar>
        <a download="taller-cntr.sql" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(sqlite)}>Programa SQLite ↓</a>
      </div>
      <p>Ejecuta el programa autocontenido en una base temporal con <code>sqlite3 :memory: &lt; taller-cntr.sql</code> o inspecciona el CSV de práctica. Las preguntas se pueden resolver sin instalar nada.</p>
      <pre tabIndex={0}>{duplicados}</pre>
      {!paso?<><label>¿Qué clave devuelve la consulta?<select value={clave} onChange={ev=>elegir(ev.target.value)}>
        <option value="">Elige una clave</option>{["2025T4 · Industria","2025T3 · Servicios","2025T4 · Servicios","Ninguna"].map(t=><option key={t}>{t}</option>)}
      </select></label>
        <button className="cta" disabled={!clave} onClick={()=>avanzar(clave==="2025T4 · Servicios","Agrupa por las dos columnas a la vez. Compara la última fila con las anteriores.")}>Verificar clave</button></>:
        <p>2025T4 · Servicios aparece dos veces. Una unión directa daría 49 filas y añadiría {num(exceso)} M€ de remuneración. Aquí ambas copias coinciden. Si discreparan, habría que verificar la fuente.</p>}
    </section>
    {paso>=1&&<section className="panelLab">
      <h2>2. Demuestra que conservas el agregado</h2>
      <p>Vuelve a las horas originales. Con claves únicas en ambos orígenes, compara el número de filas de la unión con cada tabla y suma D.1 antes y después. Usar DISTINCT sobre los importes eliminaría también importes iguales que correspondieran a claves distintas.</p>
      <pre tabIndex={0}>{comprobar}</pre>
      {paso===1?<><label>¿Cuántos millones de euros suma D.1 después de la unión correcta?
        <input inputMode="numeric" value={suma} onChange={e=>escribir(e.target.value)} placeholder="Sin puntos de miles"/></label>
        <button className="cta" onClick={()=>avanzar(suma.trim()===String(total),"Suma los tres años de rentas una sola vez, sin redondear a miles de millones.")}>Comprobar el agregado</button></>:
        <p>48 claves antes y después · {num(total)} M€ en ambos casos. Es el acumulado de doce trimestres.</p>}
    </section>}
    {aviso&&<p role="status">{aviso}</p>}
    {paso===2&&<section className="panelLab">
      <h2>3. Publica un titular que resista una revisión</h2>
      <p>Para cada año divide la suma de D.1 en millones por la de horas en miles y multiplica por mil. Las barras conservan los datos originales. Prueba a revisar únicamente D.1 del último trimestre de 2025.</p>
      <div className="edFiltros"><label>Rama<select value={k} onChange={ev=>guardar("rama",ev.target.value)}>{Object.entries(sectores).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
        <label>Revisión simulada · {porcentaje} %<input type="range" min="-50" max="25" value={porcentaje} onChange={ev=>guardar("cambio",ev.target.value)}/></label></div>
      <label>Titular para el gráfico<input value={escrito} maxLength={96} onChange={ev=>guardar("titulo",ev.target.value)}/></label>
      <Grafico {...{k,escrito,cambio}}/>
      <p>Tu titular y la rama se conservan en este navegador. El control comprueba la dirección del cambio. Revisa tú si el texto sigue siendo válido al cambiar la rama o el supuesto.</p>
    </section>}
    <div className="enlacesCampus"><a href="https://www.ine.es/jaxiT3/Tabla.htm?t=67825">INE · Rentas ↗</a><a href="https://www.ine.es/jaxiT3/Tabla.htm?t=67827">INE · Empleo ↗</a><a href="#/laboratorio/tfg/rentas">TFG de rentas →</a></div>
  </main>;
}
