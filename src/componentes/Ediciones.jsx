import React,{useState} from "react";
import {fechaES} from "../tfg.js";
import {archivo,fuentes} from "../avanzado/mesaPIB.js";
import {aFecha,anuales,auditar,claves,cna,comparar,compatibles,control,cortes,cobertura,fechaCNA,metadatos,niveles,resumenPares,tablaComparacion,variables} from "../ediciones.js";
import {balanceNota,casoNota,listo,nuevoEnsayo,pasoNota,validarEnsayo} from "../notasEdiciones.js";
import {replicaCalidad,replicaCambio,replicaPares} from "../replicaEdiciones.js";
import {Replica} from "./Seminario.jsx";
import {Descargar,Lineas} from "./Controles.jsx";
import {edicion,soloNota,magnitudes,triangulo,replicarTriangulo} from "../triangulo.js";
import "./ediciones.css";

const raiz="#/laboratorio/datos/";
const num=(x,d=4)=>x==null?"—":(Math.abs(x)<.5*10**(-d)?0:x).toLocaleString("es-ES",{maximumFractionDigits:d});
const pp=x=>(x>.00005?"+":"")+num(x)+" pp";
const dia=c=>c.orden+" · "+fechaES(c.fecha);
const enlace=(url,t)=> <a href={url} target="_blank" rel="noreferrer">{t} ↗</a>;
function Tabla({titulo,cab,filas}){
  return <div className="edTabla" tabIndex={0} role="region" aria-label={titulo}>
    <table><caption>{titulo}</caption><thead><tr>{cab.map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
    <tbody>{filas.map(([k,...vs],i)=><tr key={i}><th scope="row">{k}</th>{vs.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table>
  </div>;
}
function Indicadores({items}){
  return <dl className="edCifras">{items.map(([t,v])=><div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}</dl>;
}
function Triangulo({fecha,cambiar}){
  const [k,seleccionar]=useState("pib"),[elegida,elegir]=useState("");
  const {filas,fechas,n,resumen:r,unidad}=triangulo(fecha,k);
  const fila=filas.find(f=>f.periodo===elegida)||filas.at(-1);
  const nombre="revisiones-"+k+"-"+fecha;
  const csv=[["periodo",k+"_unidad",...fechas],...filas.map(f=>[f.periodo,unidad,...fechas.map(d=>f.celdas[d]??"")])];
  const mayores=r&&filas.filter(f=>f.fin&&Math.abs(Math.abs(f.revision)-r.maximo)<1e-10);
  return <section className="panelLab">
    <p className="selloCampus">CNTR · Empleo, rentas y producción · Series ajustadas</p>
    <h2>Triángulo de revisiones</h2>
    <p>Elige una fecha y comprueba cuánto cambió cada trimestre. La revisión se calcula restando el avance a la segunda publicación.</p>
    <div className="edFiltros">
      <label>Información disponible hasta<input type="date" value={fecha} onChange={e=>cambiar(e.target.value)}/></label>
      <label>Magnitud<select value={k} onChange={e=>seleccionar(e.target.value)}>{Object.entries(magnitudes).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
    </div>
    <p><b>{k.endsWith("A")?"Variación interanual":"Variación intertrimestral"}</b> · {fechas.length} publicaciones disponibles. El empleo total incluye el trabajo por cuenta propia. Para la remuneración media se usan solo los ETC asalariados.</p>
    {k==="productividad"&&<p>Estimación con tasas redondeadas a una décima. Si g es el crecimiento del PIB y h el de horas en %, el PIB por hora varía un 100 × (g − h) / (100 + h) por ciento. El cálculo con niveles puede diferir.</p>}
    {unidad==="pp"&&<p>Aportación al crecimiento trimestral del PIB en puntos porcentuales. Las dos demandas pueden compensarse y la suma puede diferir del PIB por redondeo.</p>}
    <div aria-live="polite">
      {r?<Indicadores items={[["Pares completos",n],["Media con signo",pp(r.media)],["Media absoluta",pp(r.absoluta)],["Raíz cuadrática media",pp(r.rms)]]}/>:
        <p>{filas.length?"Aún falta la segunda publicación.":"No hay avances archivados para esta fecha."}</p>}
    </div>
    {r&&<p>{r.maximo>0?<>Mayor cambio absoluto · {mayores.map(f=>f.periodo+" ("+pp(f.revision)+")").join(", ")}.</>:"Los valores publicados coinciden a la precisión disponible."} La media con signo puede ocultar cambios opuestos. La raíz cuadrática media da más peso a los cambios grandes. Con pocos pares evita concluir que existe un sesgo sistemático.</p>}
    {filas.length>0&&<>
      <Tabla titulo={magnitudes[k]+" · Pulsa cada valor para abrir su nota del INE"} cab={["Trimestre","Avance ("+unidad+")","Segunda ("+unidad+")","Revisión"]}
        filas={filas.slice().reverse().map(f=>[f.periodo,enlace(f.url,num(f.avance)),f.fin?enlace(f.enlace,num(f.segunda)):"Pendiente",
          f.fin?<b className={f.revision>0?"edSube":f.revision<0?"edBaja":""}>{pp(f.revision)}</b>:"—"])}/>
      <h3>Una columna por publicación</h3>
      <p>Lee una fila para seguir el mismo trimestre en el tiempo. El punto indica que aún no se había publicado. El guion indica que la fuente de la matriz no incluye esa observación. Puedes consultar los niveles de octubre y diciembre en «Explorar el archivo».</p>
      <p>{soloNota(k)?"La fuente es el texto de cada nota. Solo se recoge la cifra del trimestre de referencia.":"Cada anexo aporta las observaciones que publicó para ese trimestre. Las ediciones posteriores no entran en la media de pares. La ventana de las tablas cambia y las revisiones anuales pueden introducir cambios metodológicos."}</p>
      <div className="edPrueba">
        <label>Seguir un trimestre<select value={fila.periodo} onChange={e=>elegir(e.target.value)}>{filas.map(f=><option key={f.periodo}>{f.periodo}</option>)}</select></label>
        <Tabla titulo={magnitudes[k]+" · "+fila.periodo+" · Evolución documentada"} cab={["Fecha","Publicación","Valor","Desde avance","Fuente"]}
          filas={Object.entries(fila.celdas).map(([d,v])=>[fechaES(d),d===fila.inicio?"Avance":d===fila.fin?"Segunda":"Posterior",num(v)+" "+unidad,pp(v-fila.avance),
            soloNota(k)?enlace(d===fila.inicio?fila.url:fila.enlace,"Nota"):enlace(edicion(d).anexo,"XLSX")])}/>
      </div>
      <div className="edMatriz">
        <Tabla titulo={magnitudes[k]+" ("+unidad+") · Fechas de publicación"} cab={["Trimestre",...fechas.map(fechaES)]}
          filas={filas.map(f=>[f.periodo,...fechas.map(d=>d<f.inicio?"·":f.celdas[d]==null?"—":
            <span className={d===f.inicio?"edPrimera":d===f.fin?"edSegunda":""}>{num(f.celdas[d])}</span>)])}/>
      </div>
      <Descargar nombre={nombre+"-matriz"} filas={csv}>Matriz completa en CSV ↓</Descargar>
      {r&&<details><summary>Replicar los {n} pares con R y Python</summary>
        <p>MR es la media con signo, MAR la media absoluta y RMS la raíz de la media de los cuadrados de las revisiones.</p>
        <Replica archivos={replicarTriangulo(fecha,k)} nombre={nombre} bloque={null}/></details>}
    </>}
    <div className="edPrueba">
      <h3>Práctica de cierre</h3>
      <p>Compara el PIB y las horas antes y después de la segunda nota de 2026T3. Si la tasa de horas se mantiene y la del PIB sube, ¿qué ocurre con el crecimiento del PIB por hora?</p>
      <details><summary>Comprobar el razonamiento</summary><p>Sube. Divide la revisión del PIB por 1 + h/100, manteniendo h fijo. Que las tasas de horas coincidan a una décima no garantiza que los niveles sean idénticos. Contrástalos en «Explorar el archivo».</p></details>
    </div>
  </section>;
}

function Pares({notas}){
  const {n,media,absoluta}=resumenPares(notas);
  const csv=[["trimestre","fecha_avance","avance_pct","fuente_avance","fecha_segunda","segunda_pct","fuente_segunda","revision_pp"],
    ...notas.map(f=>[f.periodo,f.inicio,f.avance,f.url,f.fin||"",f.segunda??"",f.enlace||"",f.fin?f.segunda-f.avance:""])];
  return <section className="panelLab">
    <p className="selloCampus">Histórico de notas de prensa · INE</p>
    <h2>¿Se revisó al alza el PIB?</h2>
    <p>Compara el avance de cada trimestre con su segunda publicación. Solo entran pares completos de tasas trimestrales de volumen ajustadas, redondeadas a una décima.</p>
    <Indicadores items={[["Pares completos","n = "+n],["Revisión media",n?pp(media):"—"],["Media absoluta",n?pp(absoluta):"—"]]}/>
    <p>{n?"El signo mide la dirección media en esta muestra. El redondeo puede ocultar revisiones pequeñas. La media observada por sí sola no demuestra un sesgo sistemático.":"Todavía no hay pares para estimar la revisión media."}</p>
    {notas.length>0&&<>
      <Tabla titulo="Tasa del PIB en % · Enlaces a cada publicación" cab={["Trimestre","Avance","Segunda","Revisión"]}
        filas={notas.slice().reverse().map(f=>[f.periodo,enlace(f.url,fechaES(f.inicio)+" · "+num(f.avance)+" %"),
          f.fin?enlace(f.enlace,fechaES(f.fin)+" · "+num(f.segunda)+" %"):"Sin publicar",f.fin?pp(f.segunda-f.avance):"—"])}/>
      <Descargar nombre="notas-PIB" filas={csv}>Tasas, fechas y fuentes ↓</Descargar>
      {n>0&&<details><summary>Replicar la revisión media</summary><Replica archivos={replicaPares(notas)} nombre="pares-pib" bloque={null}/></details>}
    </>}
  </section>;
}
function Comparacion({lista}){
  const [k,serie]=useState("d1"),[lag,frecuencia]=useState(1),[p,trimestre]=useState("2026T3");
  const [desde,anterior]=useState(lista[0].fecha),[hasta,actual]=useState(lista.at(-1).fecha);
  const a=lista.find(c=>c.fecha===desde),b=lista.find(c=>c.fecha===hasta);
  const filas=compatibles(a,b,k)?comparar(a,b,k,lag):[];
  const z=filas.find(r=>r.periodo===p)||filas.at(-1);
  const unidad=b.diccionario[k].unidad;
  return <section className="panelLab">
    <p className="selloCampus">Dos ediciones · Misma definición</p>
    <h2>¿Qué parte cambió en la base?</h2>
    <div className="edFiltros">
      <label>Primer corte<select value={desde} onChange={e=>anterior(e.target.value)}>{lista.filter(c=>c.fecha<hasta).map(c=><option key={c.fecha} value={c.fecha}>{dia(c)}</option>)}</select></label>
      <label>Segundo corte<select value={hasta} onChange={e=>actual(e.target.value)}>{lista.filter(c=>c.fecha>desde).map(c=><option key={c.fecha} value={c.fecha}>{dia(c)}</option>)}</select></label>
      <label>Indicador<select value={k} onChange={e=>serie(e.target.value)}>{claves.map(v=><option key={v} value={v}>{variables[v]}</option>)}</select></label>
      <label>Variación<select value={lag} onChange={e=>frecuencia(+e.target.value)}><option value="1">Trimestral</option><option value="4">Interanual</option></select></label>
      {z&&<label>Trimestre de análisis<select value={z.periodo} onChange={e=>trimestre(e.target.value)}>{filas.slice().reverse().map(f=><option key={f.periodo}>{f.periodo}</option>)}</select></label>}
    </div>
    {!z?<p role="status">No hay bases comunes o cambió la definición. Comparación suspendida hasta disponer de un enlace documentado.</p>:<>
      <Indicadores items={[["Efecto de "+z.periodo,pp(z.corriente)],["Base · "+z.previo,pp(z.base)],["Revisión de la tasa",pp(z.revision)]]}/>
      <Tabla titulo={variables[k]+" · "+unidad+" · Datos ajustados"} cab={["Corte",z.previo,z.periodo,"Tasa"]}
        filas={[[fechaES(a.fecha),num(z.y),num(z.x),num(z.anterior)+" %"],[fechaES(b.fecha),num(z.v),num(z.u),num(z.actual)+" %"],["Cambio",num(z.v-z.y),num(z.u-z.x),pp(z.revision)]]}/>
      {k==="volumen"&&lag===1&&z.periodo===casoNota.periodo&&a.fecha===casoNota.fechaAvance&&b.fecha===casoNota.fechaPosterior&&<p className="edPrueba">Las notas publican {num(casoNota.avance)} % y {num(casoNota.posterior)} %. Restar esas cifras da {pp(casoNota.posterior-casoNota.avance)}. Al partir de los índices se obtienen {pp(z.revision)}. La diferencia se debe al redondeo de las tasas.</p>}
      <p>{z.u===z.x&&z.v===z.y?"Los dos niveles coinciden en ambas ediciones.":z.corriente*z.base<0?"Los dos efectos se compensan parcialmente.":"Los efectos no se contrarrestan."} Las tasas se calculan antes de redondear. Un cambio de base aquí significa que se ha revisado el trimestre de comparación.</p>
      {filas.length>1&&<><h3>{variables[k]} · Tasas {lag===1?"trimestrales":"interanuales"} (%)</h3>
        <Lineas a={filas.map(f=>f.anterior)} b={filas.map(f=>f.actual)} leyenda={[dia(a),dia(b)]} eje={[filas[0].periodo,filas.at(-1).periodo]} marca={filas.indexOf(z)} d={2}/></>}
      <details><summary>Cómo se reparte la revisión y tabla accesible</summary>
        <p>Calcula g = 100 × (nivel actual / base − 1). Sustituye primero el nivel actual y luego la base. Repite en orden inverso y promedia las dos contribuciones de cada nivel. Este reparto de Shapley evita que el orden decida la atribución. Puede diferir del orden fijo de la semana 3 del recorrido.</p>
        <p>Los dos efectos suman la revisión antes de redondear. La identidad no revela por sí sola si cambió el ajuste, la fuente o la conciliación.</p>
        <Tabla titulo="Tasas en % y contribuciones en pp" cab={["Período","Anterior","Nueva","Actual","Base","Revisión"]} filas={filas.map(f=>[f.periodo,...[f.anterior,f.actual,f.corriente,f.base,f.revision].map(v=>num(v))])}/>
      </details>
      <Descargar filas={tablaComparacion(a,b,k,lag)} nombre={"revision-"+k+"-"+lag}>Comparación completa ↓</Descargar>
      <details><summary>Reproducir la descomposición</summary><p>x e y son el nivel corriente y la base del primer corte. u y v son sus equivalentes en el segundo corte.</p>
        <Replica nombre={"revision-"+k+"-"+lag} archivos={replicaCambio(a,b,k,lag)} bloque={null}/>
      </details>
    </>}
  </section>;
}
function Calidad({c}){
  const [delta,mover]=useState(0);
  const {filas,fallos,ok}=auditar(c);
  const f=c.datos.at(-1),r=control("D.1",f.periodo,f.d1-f.d11-delta-f.d12,1.5);
  const tabla=xs=>xs.map(g=>[g.periodo,g.nombre,num(g.d),num(g.limite),g.estado]);
  const cab=["Período","Control","Residuo","Tolerancia ±","Resultado"];
  return <section className="panelLab">
    <p className="selloCampus">Validación · {fechaES(c.fecha)}</p>
    <h2>{ok?"Los controles están dentro de tolerancia":"Hay controles pendientes"}</h2>
    <Indicadores items={[["Identidades y contrastes",filas.length],["Con redondeo",filas.filter(f=>f.estado.startsWith("Compatible")).length],["Incidencias",fallos.length+filas.filter(f=>f.estado==="Revisar"||f.estado==="Falta dato").length]]}/>
    {fallos.map(x=><p key={x}>{x}</p>)}
    <p>Se verifican unidades, códigos, períodos, población y ajuste. D.1 se compara con D.11 + D.12 y con cuatro ramas. Servicios se contrasta con sus siete componentes. Los índices de volumen encadenado no se suman entre ramas.</p>
    <Tabla titulo="Cuatro trimestres menos el total anual publicado" cab={cab} filas={tabla(filas.filter(f=>typeof f.periodo==="number"))}/>
    <p>Referencia independiente de la suma calculada aquí · {enlace(cna,"CNA del "+fechaES(fechaCNA))}. D.1 y horas son flujos. Para los ETC se usaría un promedio. El último año parcial queda fuera.</p>
    <p>Las diferencias se calculan antes de redondear. Una suma de horas puede diferir en menos de un millar aunque las cifras sean coherentes.</p>
    <p>La tolerancia suma media unidad de la última cifra de cada término. Para las horas son 4 × 0,05 + 0,5 = 0,7 miles. Una diferencia dentro de ese margen es compatible con redondeo.</p>
    <details><summary>Examinar los controles trimestrales en millones de euros</summary>
      <Tabla titulo="D.1 y ramas de actividad" cab={cab} filas={tabla(filas.filter(f=>typeof f.periodo==="string"))}/>
    </details>
    <div className="edPrueba">
      <h3>Introduce una incidencia en {f.periodo}</h3>
      <label>Modificación ficticia de D.11 · {delta} M€<input type="range" min="-5" max="5" value={delta} onChange={e=>mover(+e.target.value)}/></label>
      <p role="status">D.1 − D.11 − D.12 = {r.d} M€ · <b>{r.estado}</b>. Margen ±1,5 M€.</p>
      <button className="botonMini" onClick={()=>mover(0)}>Restablecer el ejemplo</button>
    </div>
    <p>Las descargas conservan los datos originales.</p>
    <div className="enlacesCampus"><Descargar nombre={"resultados-controles-"+c.fecha} filas={[cab,...filas.map(f=>[f.periodo,f.nombre,f.d,f.limite,f.estado])]}>Resultados ↓</Descargar>
      <Descargar nombre="contraste-cna" filas={[["año","d1_MEUR","horas_miles","publicacion","fuente"],...anuales.map(f=>[...f,fechaCNA,cna])]}>Totales anuales ↓</Descargar></div>
    <details><summary>Reproducir las identidades y el contraste anual</summary><Replica nombre={"controles-"+c.fecha} archivos={replicaCalidad(c)} bloque={null}/></details>
  </section>;
}
export function Archivo({fecha,cambiar}){
  const {disponibles,notas}=aFecha(fecha);
  const [elegida,elegir]=useState(""),[p,trimestre]=useState("2026T3");
  const c=disponibles.find(c=>c.fecha===elegida)||disponibles.at(-1);
  const f=c&&(c.datos.find(f=>f.periodo===p)||c.datos.at(-1));
  const info=c&&cobertura(c.datos);
  return <>
    <section className="panelLab">
      <div className="edFiltros">
        <label>Información disponible hasta<input type="date" value={fecha} onChange={e=>{cambiar(e.target.value);elegir("");}}/></label>
        {c&&<label>Edición de niveles<select value={c.fecha} onChange={e=>elegir(e.target.value)}>{disponibles.map(v=><option key={v.fecha} value={v.fecha}>{dia(v)}</option>)}</select></label>}
        {c&&<label>Período de referencia<select value={f.periodo} onChange={e=>trimestre(e.target.value)}>{c.datos.slice().reverse().map(v=><option key={v.periodo}>{v.periodo}</option>)}</select></label>}
      </div>
      <div className="edAcciones">{[casoNota.fechaIPI,...cortes.map(c=>c.fecha)].map((v,j)=><button key={v} className="botonMini" aria-pressed={fecha===v} onClick={()=>{cambiar(v);elegir("");}}>{["Antes del avance","Primer corte","Último corte"][j]}</button>)}</div>
      <Indicadores items={[["Ediciones de niveles",disponibles.length],["Último trimestre común",info?.ultimo||"—"],["Trimestres con huecos",info?info.huecos.length:"—"]]}/>
      {!c?<p role="status">{fecha?"El archivo aún no contiene una tabla de niveles para ese día. Solo se muestran las tasas publicadas hasta la fecha elegida.":"Elige una fecha válida."}</p>:<>
        <p>{dia(c)} · {f.periodo} · {f.estado==="D"?"Definitivo":"Provisional"} · España · Ajuste de estacionalidad y calendario · {c.metodo}.</p>
        <Tabla titulo="Ocho series de la CNTR · Los códigos enlazan con las tablas actuales del INE" cab={["Magnitud","Nivel","Unidad","Serie"]}
          filas={claves.map(k=>[variables[k],num(f[k]),c.diccionario[k].unidad,enlace(c.diccionario[k].url,c.diccionario[k].codigo)])}/>
        <p>El archivo de niveles abarca {c.datos[0].periodo}–{c.datos.at(-1).periodo}. El estado corresponde a la observación en esa edición. ETC significa puestos equivalentes a tiempo completo.</p>
        <div className="enlacesCampus"><Descargar nombre={"CNTR-"+c.fecha} filas={niveles([c])}>Niveles y ramas ↓</Descargar>
          <Descargar nombre={"series-"+c.fecha} filas={metadatos(c)}>Metadatos ↓</Descargar>
          {disponibles.length>1&&<Descargar nombre={"CNTR-hasta-"+fecha} filas={niveles(disponibles)}>Todos los cortes visibles ↓</Descargar>}</div>
      </>}
      <p className="nota">Una nota de prensa no permite reconstruir la tabla completa de aquel día. Las ediciones ausentes se dejan sin cubrir. La <a href={raiz+"cierre"}>consulta en vivo de cuatro series</a> se abre por separado y nunca sustituye el archivo.</p>
    </section>
    {disponibles.length>1?<Comparacion key={"comparar-"+fecha} lista={disponibles}/>:<p>La comparación de niveles requiere dos cortes completos disponibles en esa fecha.</p>}
    {c&&<Calidad c={c} key={"auditar-"+c.fecha}/>}
    <Pares notas={notas}/>
  </>;
}

function Nota({borradores,redactar}){
  const raw=borradores["ed-nota"],e=validarEnsayo(raw)?JSON.parse(raw):nuevoEnsayo();
  const guardar=(k,v)=>redactar("ed-nota",JSON.stringify(pasoNota(e,k,v)));
  const f=casoNota,b=balanceNota(e),urls=fuentes(f);
  const preguntas=["Escribe el titular previsto y justifica tu cifra con una señal y una limitación.",
    "Evalúa tu nota. ¿Qué mantienes y qué cambiarías al conocer el avance?",
    "Reescribe el titular. Distingue la parte del error inicial de la revisión posterior."];
  const etiquetas=["Fijar previsión y abrir el avance","Fijar evaluación y abrir la segunda publicación","Cerrar y guardar mi nota"];
  const criterios=["He identificado período, frecuencia y unidad.","He separado el error de previsión y la revisión con sus signos.","He explicado qué permite concluir el cambio y qué sigue sin conocerse."];
  const texto=(k,i)=>e.fase===i?<label>{preguntas[i]}<textarea rows={4} maxLength={1200} value={e[k]} onChange={ev=>guardar(k,ev.target.value)}/></label>:<blockquote>{e[k]}</blockquote>;
  const informe=e.fase===3?[f.periodo+" · PIB en volumen ajustado · Previsión al "+fechaES(f.fechaIPI)+" · "+e.tasa+" %",e.nota,
    fechaES(f.fechaAvance)+" · Avance "+num(f.avance)+" % · Error "+pp(b.error),e.avance,
    fechaES(f.fechaPosterior)+" · Segunda "+num(f.posterior)+" % · Revisión "+pp(b.revision)+" · Diferencia final "+pp(b.final),e.revision,
    "Autoevaluación",...criterios,...urls].join("\n\n"):"";
  return <section className="panelLab">
    <p className="selloCampus">Redacción económica · {f.periodo} · España</p>
    <h2>¿Qué titular habrías defendido?</h2>
    <p>Simulación retrospectiva con información del {fechaES(f.fechaIPI)}. Cada paso fija tu respuesta y abre la siguiente publicación. Si ya consultaste el archivo, úsala como práctica de revisión.</p>
    <Tabla titulo="Señales disponibles · Variaciones mensuales ajustadas de agosto" cab={["Señal","Publicación","Tasa"]} filas={[
      ["Comercio minorista",enlace(urls[0],fechaES(f.fechaICM)),num(f.icm)+" %"],
      ["Producción industrial",enlace(urls[1],fechaES(f.fechaIPI)),num(f.ipi)+" %"]]}/>
    <p>El avance del trimestre anterior fue del {num(archivo.at(-2).avance)} %. Las tasas mensuales sirven de indicio y no se suman para obtener el PIB.</p>
    {e.fase===0?<label>Tu previsión del PIB en volumen · Tasa trimestral (%)<input type="text" maxLength={9} value={e.tasa} onChange={ev=>guardar("tasa",ev.target.value)} placeholder="Hasta cuatro decimales"/></label>:<h3>Previsión fijada · {e.tasa} %</h3>}
    {texto("nota",0)}
    {e.fase>=1&&<>
      <h3>{enlace(urls[2],"Avance del "+fechaES(f.fechaAvance))} · {num(f.avance)} %</h3>
      <p>Avance menos previsión · <b>{pp(b.error)}</b>. {Math.abs(b.error)<1e-8?"Has reproducido la tasa publicada.":b.error>0?"Tu previsión se quedó corta.":"Tu previsión fue superior al avance."}</p>
      {texto("avance",1)}
    </>}
    {e.fase>=2&&<>
      <h3>{enlace(urls[3],"Segunda publicación del "+fechaES(f.fechaPosterior))} · {num(f.posterior)} %</h3>
      <Indicadores items={[["Avance menos previsión",pp(b.error)],["Revisión posterior",pp(b.revision)],["Segunda menos previsión",pp(b.final)]]}/>
      <p>El último resultado suma los dos primeros. La revisión del INE no es un error adicional del analista al anticipar el avance. Se usa la precisión de las notas.</p>
      {texto("revision",2)}
      <fieldset disabled={e.fase===3}><legend>Autoevaluación de la nota</legend>
        {criterios.map((q,j)=><label key={q}><input type="checkbox" checked={e.criterios[j]==="1"} onChange={ev=>guardar("criterios",e.criterios.slice(0,j)+(ev.target.checked?"1":"0")+e.criterios.slice(j+1))}/> {q}</label>)}
      </fieldset>
    </>}
    {e.fase<3?<button className="cta" disabled={!listo(e)} onClick={()=>guardar("abrir")}>{etiquetas[e.fase]}</button>:
      <a className="cta" download="nota-PIB-2026T3.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(informe.toWellFormed?.()??informe)}>Descargar nota y evaluación ↓</a>}
    <p className="nota">El borrador se guarda en este navegador en «Mis trabajos». La aplicación calcula los errores numéricos. Tú evalúas el texto.</p>
  </section>;
}
export default function Ediciones({borradores={},redactar,revisiones}){
  const [modo,elegir]=useState(revisiones?"triangulo":"nota"),[fecha,cambiar]=useState(cortes.at(-1).fecha);
  return <main className="envoltorio laboratorio datos mmCierre edLab">
    <div className="lineaLab"><a href={raiz.slice(0,-1)}>← Datos reales</a><a href={raiz+"sql"}>Taller de SQL →</a></div>
    <p className="selloCampus">CNTR · Laboratorio de ediciones y control de calidad</p>
    <h1 className="titular">Qué sabíamos ese día</h1>
    <p className="lede">Prepara una nota antes de ver el dato. Después, reconstruye cada publicación y explica por qué cambió la tasa.</p>
    <a className="accesoMedios" href={raiz+"produccion"}>Simular el cierre de empleo y rentas →</a>
    <div className="edAcciones" role="group" aria-label="Modo de trabajo">
      <button aria-pressed={modo==="nota"} onClick={()=>elegir("nota")}>Redactar a ciegas</button>
      <button aria-pressed={modo==="archivo"} onClick={()=>elegir("archivo")}>Explorar el archivo</button>
      <button aria-pressed={modo==="triangulo"} onClick={()=>elegir("triangulo")}>Triángulo de revisiones</button>
    </div>
    {modo==="nota"?<Nota {...{borradores,redactar}}/>:modo==="triangulo"?<Triangulo {...{fecha,cambiar}}/>:<Archivo {...{fecha,cambiar}}/>}
    <div className="enlacesCampus"><a href="#/laboratorio/investigacion/nowcasting">Previsión del PIB →</a><a href="#/laboratorio/investigacion/pib">Seminario de revisiones →</a><a href="#/recorridos/cierre">Mesa de cierre →</a></div>
  </main>;
}
