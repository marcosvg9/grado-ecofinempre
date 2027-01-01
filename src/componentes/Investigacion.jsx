import Contrastes,{resumenTaller} from "./Contrastes.jsx";
import {baseTaller} from "../opcionesTaller.js";
import React from "react";
import {estudios,fechas,series,revisiones,empleo,ingresos} from "../investigacion.js";
import {programas} from "../replicaInvestigacion.js";
import {fmt} from "../practica.js";
import {corregir} from "../avanzado/correccion.js";
import {Ajuste} from "./Controles.jsx";
import {Replica} from "./Seminario.jsx";
import {ModeloCNTR,resumenCNTR} from "./ModeloCNTR.jsx";
import Nowcasting,{resumenNow} from "./Nowcasting.jsx";
import "./investigacion.css";

import {opciones} from "../opcionesMetodos.js";
const Metodos=React.lazy(()=>import("./Metodos.jsx"));
const Cierre=React.lazy(()=>import("./CierreRamas.jsx"));
const Benchmarking=React.lazy(()=>import("./Benchmarking.jsx"));
const raiz="#/laboratorio/investigacion";
const fecha=d=>d.split("-").reverse().join("/");
const fondos=["#176d60","#985224","#426699"];
const configuraciones={
  minimo:{panel:"Panel equilibrado",cero:"Panel con cierres temporales a cero",disponibles:"Todas las observaciones disponibles"},
  formacion:{re78:"Ingresos de 1978",re74:"Placebo de 1974",re75:"Placebo de 1975",cambio:"Cambio de 1975 a 1978"},
  se:{comun:"Varianza común",separada:"Varianzas por grupo"}
};
const inicial={...baseTaller,minimo:["panel",50],formacion:["re78","comun"],pib:[fechas.at(-1),4],nowcasting:["2026T3",2,0,1],ajuste:[2,1,4,16],conciliacion:[0,0,1,0]};
function resumen(id,config){
  if(baseTaller[id])return resumenTaller(id,config);
  if(id==="ajuste"||id==="conciliacion")return resumenCNTR(id,config);
  if(id==="nowcasting")return resumenNow(config);
  const [op,v]=config;
  if(id==="pib"){
    const r=revisiones(op,v);
    return {r,metodo:`Corte del ${fecha(op)} · Al menos ${v} pares previos`,
      cifras:[["Pares completos",r.pares.length],["Evaluados",r.evaluacion.length],
        ["MAE sin ajuste",r.mae0==null?"—":fmt(r.mae0,4)+" pp"],["MAE con ajuste",r.mae1==null?"—":fmt(r.mae1,4)+" pp"]],
      archivos:programas.pib(op,v)};
  }
  const card=id==="minimo",r=card?empleo(v/100,op):ingresos(op,v);
  return {r,metodo:configuraciones[id][op]+" · "+(card?"Peso parcial "+v+" %":configuraciones.se[v]),
    cifras:[[card?"Diferencia en ETC":"Diferencia en USD",fmt(r.b,card?4:2)],["Error estándar",r.se==null?"—":fmt(r.se,2)],
      ["Intervalo orientativo del 95 %",r.ic?r.ic.map(n=>fmt(n)).join(" a "):"—"]],
    archivos:card?programas.minimo(v/100,op):programas.formacion(op,v)};
}
function Tabla({titulo,cab,filas}){
  return <div className="magTabla" tabIndex={0} role="region" aria-label={titulo}>
    <table><caption>{titulo}</caption><thead><tr>{cab.map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
    <tbody>{filas.map(([t,...datos])=><tr key={t}><th scope="row">{t}</th>{datos.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>
  </div>;
}
function Selector({titulo,valor,cambiar,opciones}){
  return <label>{titulo}<select value={valor} onChange={e=>cambiar(e.target.value)}>
    {Object.entries(opciones).map(([v,nombre])=><option key={v} value={v}>{nombre}</option>)}
  </select></label>;
}
function Barras({filas,unidad}){
  const max=Math.max(1,...filas.map(([,x])=>Math.abs(x)));
  return <div className="invBarras">{filas.map(([nombre,x],k)=><div key={nombre}>
    <span>{nombre}</span><div aria-hidden="true"><i style={{width:100*Math.abs(x)/max+"%",background:fondos[k]}}/></div>
    <b>{fmt(x,unidad==="pp"?4:2)} {unidad}</b>
  </div>)}</div>;
}

function Salarios({r,op}){
  return <>
    <Tabla titulo="Empleo por local · ETC" cab={["Estado","N inicial","N final","Antes","Después","Cambio"]} filas={r.grupos.map((g,i)=>[i?"Pensilvania":"Nueva Jersey",g.n1,g.n2,fmt(g.antes,4),fmt(g.despues,4),fmt(g.cambio,4)])}/>
    <p>DiD = cambio en Nueva Jersey − cambio en Pensilvania. Usamos las medias sin redondear.</p>
    {op==="disponibles"?<p>Cambia la composición entre olas. Se omite el error estándar porque calcularlo como si fueran dos muestras independientes ignoraría los locales que se repiten.</p>:<p>El error estándar se obtiene sumando las varianzas muestrales de los cambios divididas por sus tamaños de grupo y tomando la raíz. El intervalo normal supone independencia entre locales y no recoge perturbaciones comunes por estado.</p>}
    <details><summary>Auditar la tabla 3 del artículo</summary>
      <Tabla titulo="Peso del 50 % para cada empleo parcial" cab={["Fila","Publicado","Recalculado","Diferencia"]} filas={[["3 · Disponibles",2.76,"disponibles"],["4 · Panel",2.75,"panel"],["5 · Temporales a cero",2.51,"cero"]].map(([t,x,m])=>{
        const y=empleo(.5,m).b;
        return [t,fmt(x),fmt(y,4),fmt(Math.abs(y-x)<1e-10?0:y-x,4)];
      })}/>
      <p>Las filas 4 y 5 coinciden a dos decimales. En la fila 3, 2,7536 se redondea a 2,75 y el artículo muestra 2,76. El archivo público no permite atribuir con certeza la diferencia a una causa concreta. Conserva la discrepancia en tu informe.</p>
    </details>
  </>;
}
function Programa({r,op}){
  return <>
    {op!=="cambio"?<Barras unidad="USD" filas={r.grupos.map((g,i)=>[i?"Control":"Tratamiento",g.m])}/>:null}
    <Tabla titulo="Resultados por grupo · dólares de 1982" cab={["Grupo","N","Media","Desv. típica"]} filas={r.grupos.map((g,i)=>[i?"Control":"Tratamiento",g.n,fmt(g.m),fmt(Math.sqrt(g.v))])}/>
    <p>Con varianzas separadas se suma la varianza muestral de cada grupo dividida por su tamaño y se toma la raíz cuadrada. Ambas opciones muestran el intervalo normal aproximado de ±1,96 errores estándar.</p>
    <p>{op==="re78"?"La diferencia de 1978 mide el contraste experimental de referencia. El error estándar varía con la hipótesis sobre las varianzas.":op==="cambio"?"Restar los ingresos de 1975 equivale a imponer un coeficiente de uno al nivel inicial. El cambio puede ser menos preciso que la comparación de niveles.":"Estás comparando ingresos anteriores al programa. Una diferencia en esta fecha no puede ser consecuencia de una intervención posterior."}</p>
    <details><summary>Auditar el resultado de la tabla 3</summary>
      <p>La fila NSW, columna 1, publica 1.794 dólares con un error estándar de 633. Los datos dan {fmt(ingresos().b)} y {fmt(ingresos().se)} con varianza común. La réplica cubre la referencia experimental del artículo. Las estimaciones por emparejamiento quedan fuera de este ejercicio.</p>
    </details>
  </>;
}

function Archivo({r}){
  const ultimo=r.visibles.at(-1);
  return <>
    <p><b>Última publicación visible · </b>{ultimo.periodo} · {series[ultimo.k]} · {fmt(ultimo.valor,1)} %. Pulsa una cifra para abrir la nota original del INE. Un guion indica que el dato aún no estaba disponible.</p>
    <Tabla titulo={r.visibles.length+" publicaciones disponibles · tasas en %"} cab={["Periodo",...series]} filas={r.filas.slice().reverse().map(f=>[f.periodo,...f.datos.map((e,k)=>e?<a key={k} href={e.url} rel="noreferrer" target="_blank" aria-label={series[k]+" de "+f.periodo+" · "+fmt(e.valor,1)+" % · "+fecha(e.fecha)}>{fmt(e.valor,1)}<small>{fecha(e.fecha)}</small></a>:"—")])}/>
    <p>{r.pares.length?"Revisión media observada · "+fmt(r.promedio,4)+" pp.":"Todavía no hay dos entregas de un mismo trimestre."} Solo se usan pares completos.</p>
    {r.evaluacion.length?<>
      <Barras unidad="pp" filas={[["MAE sin ajuste",r.mae0],["MAE con ajuste",r.mae1]]}/>
      <p>{Math.abs(r.mae0-r.mae1)<1e-10?"Las dos reglas empatan.":(r.mae0<r.mae1?"Conservar el avance":"Añadir la revisión media previa")+" reduce el MAE en "+fmt(Math.abs(r.mae1-r.mae0),4)+" pp en esta muestra."} El error se mide frente a la segunda entrega. Cambiar el mínimo puede cambiar las fechas evaluadas.</p>
      <details><summary>Reconstruir las previsiones trimestre a trimestre</summary>
        <Tabla titulo="Revisiones y errores absolutos en pp" cab={["Periodo","Avance del","Pares previos","Revisión","Previsión","Error sin ajuste","Error con ajuste"]} filas={r.evaluacion.map(f=>[f.periodo,fecha(f.fecha),f.n,fmt(f.r,4),fmt(f.pronostico,4),fmt(Math.abs(f.r),4),fmt(Math.abs(f.r-f.pronostico),4)])}/>
      </details>
    </>:<p>Avanza el corte para observar suficientes revisiones previas y una segunda entrega con la que evaluar la previsión.</p>}
  </>;
}

function Modelo({id,config,cambiar,salida,apuesta,guardar}){
  if(baseTaller[id])return <Contrastes {...{id,config,cambiar,salida,Selector,Tabla}}/>;
  if(id==="ajuste"||id==="conciliacion")return <ModeloCNTR {...{id,config,cambiar,salida,Selector,Tabla}} inicial={inicial[id]} aviso={estudios[id].amenaza}/>;
  if(id==="nowcasting")return <section className="mmPapel invModelo">
    <Nowcasting {...{salida,cambiar,Selector,Tabla,apuesta,guardar}} inicial={inicial[id]}/>
    <div className="invAviso"><b>Alcance del resultado</b><p>{estudios[id].amenaza}</p></div>
  </section>;
  const [op,v]=config;
  return <section className="mmPapel invModelo">
    <div className="mmFila"><p className="selloCampus">{id==="pib"?"Archivo por fecha":"Prueba de robustez"}</p><button onClick={()=>cambiar(inicial[id])}>Restablecer modelo</button></div>
    <h2>{id==="pib"?"¿Qué se podía saber ese día?":"Cambia un supuesto y compara"}</h2>
    <div className="invAjustes">
      {id==="pib"?<>
        <Selector titulo="Fecha de corte incluida" valor={op} cambiar={x=>cambiar([x,v])} opciones={Object.fromEntries(fechas.map(t=>[t,fecha(t)]))}/>
        <Selector titulo="Mínimo de pares previos" valor={v} cambiar={x=>cambiar([op,+x])} opciones={{3:"3 pares",4:"4 pares",5:"5 pares",6:"6 pares"}}/>
      </>:<>
        <Selector titulo={id==="minimo"?"Muestra":"Variable de resultado"} valor={op} cambiar={x=>cambiar([x,v])} opciones={configuraciones[id]}/>
        {id==="minimo"?<Ajuste nombre="Peso del empleo parcial" v={v} set={x=>cambiar([op,x])} min={0} max={100} paso={5}/>:<Selector titulo="Error estándar" valor={v} cambiar={x=>cambiar([op,x])} opciones={configuraciones.se}/>}
      </>}
    </div>
    {id==="pib"&&<div className="mmFila"><button disabled={op===fechas[0]} onClick={()=>cambiar([fechas[fechas.indexOf(op)-1],v])}>← Anterior</button><small>{fechas.indexOf(op)+1} / {fechas.length}</small><button disabled={op===fechas.at(-1)} onClick={()=>cambiar([fechas[fechas.indexOf(op)+1],v])}>Siguiente →</button></div>}
    <div className="invCifras" role="status">{salida.cifras.map(([t,x])=><div key={t}><small>{t}</small><strong>{x}</strong></div>)}</div>
    {id==="pib"?<Archivo r={salida.r}/>:id==="minimo"?<Salarios r={salida.r} op={op}/>:<Programa r={salida.r} op={op}/>}
    <div className="invAviso"><b>Alcance del resultado</b><p>{estudios[id].amenaza}</p></div>
  </section>;
}

const campos=["Hipótesis y signo esperado","Interpretación y límites","Extensión propia"];
const rubrica=["He identificado la unidad de observación y reconstruido la muestra.","He contrastado los cálculos y explicado diferencias de precisión.","He separado evidencia, supuestos y causalidad.","He propuesto una prueba que podría refutar mi conclusión."];
const opcion=(id,s)=>{
  if(!s)return inicial[id];
  if(baseTaller[id]||id==="ajuste"||id==="conciliacion")return s.split("|").map(Number);
  if(id==="nowcasting")return s.split("|").map((x,i)=>i?Number(x):x);
  const [a,b]=s.split("|");
  return [a,id==="formacion"?b:+b];
};
function Estudio({id,borradores,redactar}){
  const c=estudios[id],pref="inv-"+id+"-",leer=k=>borradores[pref+k]||"",poner=(k,x)=>redactar(pref+k,x);
  const modelo=leer("modelo"),conf=opcion(id,modelo);
  const salida=React.useMemo(()=>resumen(id,opcion(id,modelo)),[id,modelo]);
  const [comprobar,mostrar]=React.useState(false);
  const resultados=c.respuestas.map((x,i)=>corregir(leer("valor"+i),x));
  const marcas=leer("lista")||"0000",numero=[...marcas].filter(x=>x==="1").length;
  const clave="prevision-"+conf.join("|"),apuesta=leer(clave);
  const texto=[c.titulo,c.referencia,c.encargo,c.instrucciones,c.diccionario,
    ...c.preguntas.map((p,i)=>p+" · "+(leer("valor"+i)||"Sin respuesta")),
    "Configuración del análisis · "+salida.metodo,...salida.cifras.map(v=>v.join(" · ")),...(apuesta?["Mi previsión · "+apuesta+" %"]:[]),c.amenaza,
    ...campos.map((t,i)=>t+"\n"+leer("nota"+i)),c.extension,
    ...rubrica.map((t,i)=>(marcas[i]==="1"?"[x] ":"[ ] ")+t),
    ...c.fuentes.map(v=>v.join(" · ")),...(salida.anexos||[]),...(id==="pib"?salida.r.visibles.map(e=>[e.periodo,e.fecha,series[e.k],e.url].join(" · ")):[])
  ].join("\n\n");
  function nota(i,ayuda){
    return <label className="invNota">{campos[i]}<small>{ayuda}</small>
      <textarea rows={3} maxLength={2000} value={leer("nota"+i)} onChange={e=>poner("nota"+i,e.target.value)}/>
    </label>;
  }
  return <main className="envoltorio multimedia mag inv">
    <a className="mmVolver" href={raiz}>← Máster e investigación</a>
    <p className="selloCampus">{c.tipo} · {c.muestra}</p>
    <h1 className="titular">{c.titulo}</h1>
    <p className="invPregunta">{c.encargo}</p>
    {["ajuste","conciliacion"].includes(id)&&<a className="accesoMedios" href={raiz+"/conjunto"}>Ajuste estacional y benchmarking conjunto →</a>}
    {id==="conciliacion"&&<a className="accesoMedios" href={raiz+"/benchmarking"}>Taller avanzado · Reconciliar diez ramas, servicios y total →</a>}
    <p>{c.referencia}</p>
    <div className="invEnlaces">{c.fuentes.map(([t,url])=><a target="_blank" rel="noreferrer" key={t} href={url}>{t} ↗</a>)}</div>
    <section className="mmPapel">
      <p className="selloCampus">01 · Diseña el contraste</p>
      <h2>Antes de calcular</h2>
      <p>{c.diccionario}</p>
      {nota(0,"Define qué compararás, qué resultado esperas y cómo interpretarías el signo contrario.")}
      <p>{c.instrucciones}</p>
      {c.csv&&<a download={id+"-muestra.csv"} href={"data:text/csv;charset=utf-8,"+encodeURIComponent(c.csv+"\n")}>Descargar muestra inicial en CSV ↓</a>}
      <details className="invPractica">
        <summary>Resolver dos cálculos antes de ver los resultados</summary>
        <p>Usa dos decimales para las estimaciones y ningún separador de miles. {id==="nowcasting"?"Usa las cifras de 2023T4 del enunciado.":"Estas preguntas se refieren a la especificación inicial."}</p>
        {c.preguntas.map((p,i)=><label key={p}>{p}
          <input value={leer("valor"+i)} maxLength={24} inputMode="decimal" onChange={e=>{poner("valor"+i,e.target.value);mostrar(false);}}/>
        </label>)}
        <button onClick={()=>mostrar(true)}>Comprobar cálculos</button>
        {comprobar&&<div role="status">{resultados.map((x,i)=><p key={i}>{i+1} · {x==="acierto"?"Correcto":x==="formato"?"Introduce un número.":"Revisa el cálculo. "+(i===0?c.instrucciones.split(". ")[0]+".":c.instrucciones.split(". ").at(-1))}</p>)}</div>}
        <details><summary>Ver solución razonada</summary>
          <p>{c.solucion?c.solucion:id==="minimo"?"Hay 309 locales de Nueva Jersey y 75 de Pensilvania en ambas olas. El cambio medio de 0,4667 menos el cambio de −2,2833 da 2,75 ETC por local.":id==="formacion"?"La media de tratamiento es 6.349,14 y la de control 4.554,80. La diferencia es 1.794,34 dólares. Ponderando las varianzas por 184 y 259 grados de libertad obtenemos un error estándar de 632,85.":"El 30 de octubre de 2026 había diez pares y un avance pendiente. En diciembre hay once pares. Los cuatro iniciales sirven de entrenamiento y quedan siete para evaluar."}</p>
        </details>
      </details>
    </section>
    <Modelo {...{id,salida,apuesta}} guardar={v=>poner(clave,v)} config={conf} cambiar={x=>poner("modelo",x.join("|"))}/>
    <section className="mmPapel">
      <p className="selloCampus">02 · Verifica la estimación</p>
      <h2>Reproduce tu configuración</h2>
      {baseTaller[id]?<p>{salida.metodo}. El CSV conserva la muestra original. Los programas aplican los supuestos seleccionados{ id==="incertidumbre"?" e incluyen los totales poblacionales y las dos tasas de horas":""}. Tus notas se guardan por separado.</p>:id==="ajuste"?<><p>{salida.metodo}. R y Python recalculan las tasas y sus revisiones a partir de niveles ya ajustados con JDemetra+. Para volver a estimar TRAMO-SEATS desde las horas brutas, usa el generador y las instrucciones del repositorio.</p>
        <div className="invEnlaces"><a href="https://github.com/marcosvg9/grado-ecofinempre#ajuste-estacional">Instrucciones →</a><a href="https://github.com/marcosvg9/grado-ecofinempre/blob/main/herramientas/AjusteCNTR.java">Código Java →</a><a href="https://github.com/marcosvg9/grado-ecofinempre/blob/main/practicas/datos/Horas-CNTR7857.csv">Serie bruta →</a></div></>:id==="conciliacion"?<p>{salida.metodo}. Los programas resuelven los sistemas completos y devuelven las 48 estimaciones separadas y las 48 conjuntas, en orden de rama y trimestre. La columna d1_anual se informa solo en T1.</p>:<p>{salida.metodo}. Al modificar los controles se actualizan los dos programas y la muestra de partida{ id==="pib"||id==="nowcasting"?" disponible en esa fecha":", antes de aplicar los filtros"}. Los programas no incluyen tus notas.</p>}
      <Replica nombre={"investigacion-"+id} archivos={salida.archivos} bloque={null}/>
    </section>
    <section className="mmPapel">
      <p className="selloCampus">03 · Cuaderno de investigación</p>
      <h2>Defiende los resultados</h2>
      {nota(1,id==="incertidumbre"?"Escribe una frase sobre el error estándar y otra sobre la revisión. Identifica periodo y unidad en cada una.":"Compara tu estimación con la referencia y describe una amenaza a la identificación.")}
      {nota(2,c.extension)}
      <p><b>Autoevaluación · {numero} de 4 criterios</b></p>
      {rubrica.map((t,i)=><label key={i} className="invCheck"><input type="checkbox" checked={marcas[i]==="1"} onChange={e=>poner("lista",marcas.slice(0,i)+(e.target.checked?"1":"0")+marcas.slice(i+1))}/>{t}</label>)}
      <p>El navegador conserva el borrador y la configuración con tu progreso. Esta autoevaluación es independiente del examen.</p>
      <a className="invBoton" download={"cuaderno-"+id+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto)}>Descargar cuaderno y referencias ↓</a>
    </section>
    {id==="formacion"&&<a className="accesoMedios" href={raiz+"/anticipacion"}>Poner a prueba la doble diferencia →</a>}
    {["pib","nowcasting","conciliacion","incertidumbre"].includes(id)&&<a className="accesoMedios" href="#/laboratorio/datos/ediciones">Qué sabíamos ese día · Contrastar ediciones de la CNTR →</a>}
    {id==="pib"&&<a className="accesoMedios" href={raiz+"/nowcasting"}>Antes del avance · Anticipar el PIB con frecuencias mixtas →</a>}
    <div className="mmPie">{c.fichas.map(k=><a key={k} href={"#/ficha/"+k}>Ficha {k} →</a>)}<a href={c.proyecto[0]}>{c.proyecto[1]} →</a></div>
  </main>;
}

export default function Investigacion({id,borradores={},redactar}){
  if(Object.hasOwn(opciones,id))return <React.Suspense fallback={<p role="status">Abriendo el estudio…</p>}><Metodos key={id} {...{id,Tabla,borradores,redactar}}/></React.Suspense>;
  if(id==="cierre")return <React.Suspense fallback={<p role="status">Abriendo el cierre…</p>}><Cierre {...{Tabla,borradores,redactar}}/></React.Suspense>;
  if(id==="benchmarking")return <React.Suspense fallback={<p role="status">Abriendo el taller…</p>}><Benchmarking {...{Tabla,borradores,redactar}}/></React.Suspense>;
  if(id)return <Estudio key={id} {...{id,borradores,redactar}}/>;
  return <main className="envoltorio multimedia mag inv">
    <a className="mmVolver" href="#/laboratorio">← Laboratorio</a>
    <p className="selloCampus">Estudios empíricos · R y Python</p>
    <h1 className="titular">Máster e investigación</h1>
    <a className="cta" href="#/especializaciones">Especializaciones con proyecto y defensa →</a>
    <p className="invPregunta">Replica estudios, anticipa el PIB o planifica la producción de una fábrica. Cambia un supuesto y explica qué parte de la conclusión se mantiene.</p>
    <a className="abrirPractica" href={raiz+"/mesa"}><span>Investigación libre · R y Python</span><b>Comparar modelos, bootstrap y Monte Carlo →</b></a>
    <a className="abrirPractica" href={raiz+"/espacial"}><span>Itinerario · Economía aplicada en España</span><b>Del mapa regional al control sintético y la desigualdad →</b></a>
    <div className="invEstudios">{Object.entries(estudios).map(([k,c],j)=>{
      const estado=borradores["inv-"+k+"-lista"]||"";
      const abierto=Object.keys(borradores).some(x=>x.startsWith("inv-"+k+"-"));
      return <a key={k} href={raiz+"/"+k}>
        <span className="invNumero">0{j+1}</span><div>
          <span className="selloCampus">{c.tipo}</span>
          <h2>{c.titulo}</h2><p>{c.encargo}</p>
          <small>{c.muestra} · {estado.split("1").length-1} de 4 criterios revisados</small>
        </div><span>{abierto?"Continuar":"Empezar"} →</span>
      </a>;
    })}
      <a href={raiz+"/benchmarking"}>
        <span className="invNumero">09</span><div>
          <span className="selloCampus">Contabilidad nacional · Taller avanzado</span>
          <h2>Benchmarking y reconciliación multivariante</h2>
          <p>Compara Denton proporcional y Chow-Lin. Sigue una revisión desde el total hasta las diez ramas sin perder el cierre anual.</p>
          <small>120 estimaciones · {(borradores["inv-benchmarking-lista"]||"").split("1").length-1} de 4 criterios revisados</small>
        </div><span>{Object.keys(borradores).some(k=>k.startsWith("inv-benchmarking-"))?"Continuar":"Empezar"} →</span>
      </a>
      <a href={raiz+"/cierre"}>
        <span className="invNumero">10</span><div>
          <span className="selloCampus">Simulador de producción · CSV local</span>
          <h2>El cierre trimestral, rama a rama</h2>
          <p>Compara Denton y Cholette-Dagum con cuatro niveles, ramas correlacionadas y pesos por antigüedad.</p>
          <small>240 estimaciones · {(borradores["inv-cierre-lista"]||"").split("1").length-1} de 4 criterios revisados</small>
        </div><span>{Object.keys(borradores).some(k=>k.startsWith("inv-cierre-"))?"Continuar":"Empezar"} →</span>
      </a>
      {Object.entries(opciones).map(([k,c],j)=><a key={k} href={raiz+"/"+k}>
        <span className="invNumero">{11+j}</span><div>
          <span className="selloCampus">{c.tipo}</span>
          <h2>{c.titulo}</h2><p>{c.texto}</p>
          <small>{c.muestra} · {(borradores["inv-"+k+"-lista"]||"").split("1").length-1} de 4 criterios revisados</small>
        </div><span>{Object.keys(borradores).some(x=>x.startsWith("inv-"+k+"-"))?"Continuar":"Empezar"} →</span>
      </a>)}
    </div>
    <div className="mmPie"><a href="#/proyectos">Proyectos profesionales →</a><a href="#/laboratorio/tfg">Trabajos de fin de grado →</a></div>
  </main>;
}
