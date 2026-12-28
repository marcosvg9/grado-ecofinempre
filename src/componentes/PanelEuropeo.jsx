import React,{useEffect,useRef,useState} from "react";
import {fuentes,enlaces,guardado,consulta,compararCortes,mediasComunes} from "../panelEuropeo.js";
import {fmt} from "../practica.js";
import {Lineas,Descargar,Datos} from "./Controles.jsx";

const fecha=s=>s.length===10?s.split("-").reverse().join("/"):new Date(s).toLocaleString("es-ES");
function Tabla({cab,filas,d=2}){
  return <div className="magTabla" tabIndex={0}><table><thead><tr>{cab.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{filas.slice().reverse().map(([t,...vs])=><tr key={t}><th scope="row">{t}</th>{vs.map((v,i)=><td key={i}>{typeof v==="number"?fmt(v,d):v||"—"}</td>)}</tr>)}</tbody>
  </table></div>;
}
function Contraste({datos,pib}){
  const filas=pib?compararCortes(datos.ue.filas):mediasComunes(datos.bce.filas,datos.bde.filas).map(f=>[f.periodo,...f.valores]);
  const cab=pib?["Trimestre","30/10/26","07/12/26","Panel","Revisión (pp)"]:["Mes","Euríbor (%)","Depósito (%)","Diferencia (pb)"];
  const f=filas.at(-1);
  return <section className="mmPapel magContraste">
    <p className="selloCampus">{pib?"Archivo de Eurostat · España":"Banco de España y BCE · meses completos"}</p>
    <h2>{pib?"¿Qué se sabía en cada fecha?":"¿Cuánto separa a los dos tipos?"}</h2>
    {!f?<p>Sin periodos en común. Recupera la copia de diciembre para reproducir el ejemplo.</p>:<>
      <p>{pib?"Compara tasas trimestrales en %. La revisión es la diferencia entre el panel y el corte del 7 de diciembre. Las dos primeras columnas se conservan al consultar la fuente.":"Restamos al euríbor mensual a un año la media del tipo de depósito de todos los días naturales del mes. Un punto porcentual son 100 puntos básicos (pb). Son plazos y mecanismos de fijación distintos. La diferencia no mide un efecto causal."}</p>
      {!pib&&<small>Consultas del euríbor y del depósito · {fecha(datos.bde.consulta)} y {fecha(datos.bce.consulta)}</small>}
      <p><strong>{f[0]} · {fmt(f.at(-1),1)} {pib?"puntos porcentuales de revisión":"puntos básicos de diferencia"}</strong></p>
      <Tabla cab={cab} filas={filas} d={pib?1:3}/>
      <Descargar nombre={pib?"ediciones-PIB-ES":"tipos-mensuales"} filas={[cab,...filas]}>Descargar comparación en CSV ↓</Descargar>
    </>}
    <a className="accesoMedios" href={pib?"#/multimedia/clase/pib":"#/multimedia/clase/tipos"}>Aplicar en la clase de {pib?"PIB":"tipos"} →</a>
  </section>;
}
export default function PanelEuropeo(){
  const [id,elegir]=useState("ue"),[datos,cambiar]=useState(guardado);
  const [cargando,esperar]=useState(false),[mensaje,decir]=useState("");
  const ref=useRef(null);
  useEffect(()=>()=>{ref.current?.abort();ref.current=null;},[]);
  const fuente=fuentes[id],serie=datos[id],{filas}=serie,pib=id==="ue";
  const ultimo=filas.at(-1),d=pib?1:3;
  const cab=["Periodo",...fuente.leyenda.map(t=>t+" (%)"),...(pib?["Marca ES","Marca EA21"]:[])];
  const tabla=filas.map(f=>[f.periodo,...f.valores,...(f.marcas||[])]);
  async function actualizar(){
    const ctrl=new AbortController();
    ref.current=ctrl;
    esperar(true);decir("Consultando la fuente…");
    const reloj=setTimeout(()=>ctrl.abort(),20000);
    try{
      const data=await consulta(id,ctrl.signal);
      if(ref.current!==ctrl)return;
      if(data.filas.at(-1).periodo<ultimo.periodo)throw Error();
      cambiar({...datos,[id]:data});
      decir("Consulta completada. Puedes descargar esta edición antes de salir.");
    }catch{
      if(ref.current===ctrl)decir("No se pudo validar una edición igual o más reciente. Sigues viendo los datos anteriores.");
    }finally{
      clearTimeout(reloj);
      if(ref.current===ctrl)esperar(false);
    }
  }
  return <main className="envoltorio multimedia mag">
    <a className="mmVolver" href="#/laboratorio/datos">← Datos reales</a>
    <p className="selloCampus">Laboratorio · Series oficiales</p><h1 className="titular">Panel europeo</h1>
    <nav className="magPasos" aria-label="Fuente">{Object.entries(fuentes).map(([k,f])=><button key={k} disabled={cargando} aria-pressed={id===k} onClick={()=>{elegir(k);decir("");}}>{f.nombre}</button>)}</nav>
    <div className="mmColumnas">
      <section className="mmPlayer">
        <p className="selloCampus">{serie===guardado[id]?"Copia incluida":"Consulta en línea"} · {fecha(serie.consulta)}</p>
        <h2>{fuente.titulo}</h2><p>{fuente.unidad}</p>
        <strong>{ultimo.periodo} · {ultimo.valores.map((v,j)=>fuente.leyenda[j]+" "+fmt(v,d)+" %").join(" · ")}</strong>
        <small>{fuente.serie}{serie.actualizacion&&" · Actualización de la fuente "+fecha(serie.actualizacion)}</small>
        <div className="magPasos"><button onClick={actualizar} disabled={cargando}>Consultar {fuente.nombre}</button>
          {serie!==guardado[id]&&<button disabled={cargando} onClick={()=>{cambiar({...datos,[id]:guardado[id]});decir("Copia recuperada.");}}>Recuperar copia</button>}</div>
        <p role="status">{mensaje}</p>
        <a href={enlaces[id]} target="_blank" rel="noreferrer">Abrir datos originales ↗</a>
        <small>Solo se actualiza esta fuente. Al salir del panel se recupera la copia incluida del 28/12/2026.</small>
      </section>
      <section className="mmPapel" key={id}>
        <h2>{pib?"Crecimiento trimestral":"Evolución del tipo anual"} · %</h2>
        <Lineas a={filas.map(f=>f.valores[0])} b={pib?filas.map(f=>f.valores[1]):[]} leyenda={fuente.leyenda} eje={[filas[0].periodo,ultimo.periodo]} d={d}/>
        {pib&&<><Datos filas={[["España menos zona euro · "+ultimo.periodo,fmt(ultimo.valores[0]-ultimo.valores[1],1)+" pp"]]}/>
          <small>Es una diferencia de tasas. Para estimar la aportación española se necesitan ponderaciones. Se omiten {serie.omitidas} trimestres sin ambas cifras.</small></>}
        <details><summary>Ver las {filas.length} observaciones</summary>
          {pib&&<p>Marcas de Eurostat · p provisional, e estimado, — sin marca.</p>}
          <Tabla cab={cab} filas={tabla} d={d}/>
        </details>
        <Descargar nombre={id+"-"+serie.consulta.slice(0,10)} filas={[[...cab,"Serie","Consultada"],...tabla.map(r=>[...r,fuente.serie,serie.consulta])]}>Descargar serie en CSV ↓</Descargar>
      </section>
    </div>
    <Contraste datos={datos} pib={pib}/>
    <div className="mmPie"><a href="#/laboratorio/datos/cierre">Cierre trimestral del INE →</a><a href="#/laboratorio/datos/comite">Comité monetario →</a></div>
  </main>;
}
