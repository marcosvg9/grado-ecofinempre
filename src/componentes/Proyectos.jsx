import CasoTransversal,{Catalogo,IndiceProyectos} from "./Expediente.jsx";
import React,{useEffect,useMemo,useRef,useState} from "react";
import {archivo,preparar,balance,fuentes,nombres,periodos,ejercicios,resultados} from "../avanzado/mesaPIB.js";
import {replicaMesa} from "../avanzado/replicaMesa.js";
import {corregir} from "../avanzado/correccion.js";
import {Replica} from "./Seminario.jsx";
import "./proyectos.css";

const fmt=(x,n=2)=>(Math.abs(x)<1e-10?0:x).toLocaleString("es-ES",{minimumFractionDigits:n,maximumFractionDigits:n});
const fecha=s=>s.split("-").reverse().join("/");
const etapas=["Previsión","Avance","Revisión","Dictamen"];
const criterios=[
  "He justificado el método con la validación previa y su escaso tamaño muestral.",
  "He distinguido el error de previsión de la revisión posterior.",
  "He reconciliado la demanda nacional, la exterior y el residuo de redondeo.",
  "He interpretado las horas y la productividad sin atribuirles causalidad."
];
const nuevo=()=>({paso:0,metodo:3,ajuste:0,motivo:"",avance:"",nota:"",valores:Array(6).fill(""),rubrica:Array(4).fill(false)});
const clave=t=>"grado.proyecto.pib.v1."+t;
function recuperar(t){
  try{
    const x=JSON.parse(sessionStorage.getItem(clave(t)));
    if(x && etapas[x.paso] && nombres[x.metodo] && Number.isFinite(x.ajuste) &&
       Array.isArray(x.valores) && x.valores.length===6 && x.valores.every(v=>typeof v==="string") &&
       Array.isArray(x.rubrica) && x.rubrica.length===4 && x.rubrica.every(v=>typeof v==="boolean") &&
       [x.motivo,x.avance,x.nota].every(v=>typeof v==="string") &&
       Number.isInteger(x.ajuste) && Math.abs(x.ajuste)<=30 && Number.isInteger(x.paso) && Number.isInteger(x.metodo))return x;
  }catch{ /* El navegador puede bloquear el almacenamiento. */ }
  return nuevo();
}
function Tabla({titulo,campos,filas}){
  return <div className="tablaCaja" tabIndex={0}><table className="tabla">
    <caption>{titulo}</caption><thead><tr>{campos.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{filas.map(([k,...v])=><tr key={k}><th scope="row">{k}</th>{v.map((e,i)=><td key={i}>{e}</td>)}</tr>)}</tbody>
  </table></div>;
}
function Vinculos(){
  return <div className="enlacesCaso enlacesFicha">
    {[["4.05","Regresión"],["4.06","Diagnóstico"],["10.09","Productividad"],["15.08","Revisiones"],["23.11","Predicción"],["31.09","Auditoría CNTR"]].map(([k,t])=><a href={"#/ficha/"+k} key={k}>{k} · {t}</a>)}
  </div>;
}

export default function Proyectos({id}){
  const [periodo,cambiar]=useState("2026T2");
  if(id && id!=="pib")return <CasoTransversal key={id} id={id} Tabla={Tabla}/>;
  if(!id)return <main className="envoltorio estrecho mesa">
    <p className="eyebrow">Aplicación transversal · Datos reales</p>
    <h1 className="titular">Proyectos profesionales</h1>
    <p className="nucleo">Recibe un encargo, toma decisiones con la información disponible en cada fecha y entrega una nota técnica que otra persona pueda reproducir.</p>
    <IndiceProyectos/>
    <a className="accesoMedios" href="#/laboratorio/investigacion">Máster e investigación · Replicar estudios empíricos →</a>
    <a className="accesoMedios" href="#/laboratorio/datos/investigacion">TFG 01 · Investigación sobre revisiones del PIB →</a>
    <article className="portadillaPIB">
      <p className="eyebrow">01 · Economía española · 3–4 horas</p>
      <h2>Estimar y revisar el PIB trimestral</h2>
      <p>¿Puede cambiar el diagnóstico de la economía aunque se mantenga la tasa del PIB? Prepara una previsión, contrástala con el avance del INE y explica qué se revisa en la siguiente entrega.</p>
      <ol>{["Diseña el modelo y audita el corte de datos · 75 min","Explica el error del avance · 30 min","Reconcilia demanda, horas y productividad · 60 min","Entrega la nota y contrasta la solución · 45 min"].map(v=><li key={v}>{v}</li>)}</ol>
      <a className="boton" href="#/proyectos/pib">Abrir el proyecto del PIB →</a>
    </article>
    <Catalogo/>
    <h2>Preparación para el proyecto del PIB</h2><Vinculos/>
    <p>Dispones de cinco trimestres, programas en R y Python, archivos CSV y una rúbrica sobre diez. Es una simulación docente con publicaciones históricas del INE.</p>
  </main>;
  return <main className="envoltorio estrecho mesa">
    <a className="eyebrow" href="#/proyectos">← Proyectos profesionales</a>
    <h1 className="titular">Estimar y revisar el PIB trimestral</h1>
    <p>Tu equipo de coyuntura necesita una nota sobre el crecimiento intertrimestral del PIB español en volumen, ajustado de estacionalidad y calendario. Fijarás una previsión antes de consultar las dos entregas de la CNTR.</p>
    <label className="periodoMesa">Trimestre de referencia <select value={periodo} onChange={e=>cambiar(e.target.value)}>
      {periodos.map(t=><option key={t}>{t}</option>)}</select></label>
    <Expediente key={periodo} periodo={periodo}/>
  </main>;
}
function DatosCorte({x}){
  return <>
    <div className="panelPIB">{[["IPI",x.actual.ipi,x.actual.fechaIPI],["Comercio minorista",x.actual.icm,x.actual.fechaICM]].map(([k,v,t])=>
      <div key={k}><span>{k}</span><strong>{fmt(v,1)} %</strong><small>Publicado el {fecha(t)}</small></div>)}</div>
    <p>Son las primeras tasas mensuales del segundo mes del trimestre, ajustadas de calendario y estacionalidad. El ICM mide ventas a precios constantes. Los dos indicadores son señales parciales, con una frecuencia distinta de la tasa que se quiere prever.</p>
    <Tabla titulo={"Resultados con "+x.historico.length+" cortes anteriores · puntos porcentuales"}
      campos={["Método","Error medio","MAE","RECM","Previsión (%)"]}
      filas={nombres.map((n,i)=>[n,...x.medidas[i].map(v=>fmt(v,3)),fmt(x.pred[i],3)])}/>
    <details><summary>Reconstruir los modelos y comprobar la validación</summary>
      <p>El objetivo es el primer avance. En cada fecha utiliza exclusivamente los primeros avances ya publicados. Compara el último y la media con una regresión de PIB sobre IPI e ICM con constante, por mínimos cuadrados y con penalización ridge.</p>
      <p>Ridge minimiza la suma de cuadrados de los residuos más β₁² + β₂². El parámetro vale uno, las tasas se expresan en porcentaje y el intercepto queda libre. La escala importa. Al centrar las columnas X y la respuesta y, las pendientes son (X′X + λI)⁻¹ X′y.</p>
      <Tabla titulo={"Ajuste actual · "+x.base.length+" observaciones"} campos={["Modelo","Constante","IPI","ICM"]}
        filas={x.modelos.map((m,i)=>[nombres[2+i],fmt(m.b0,4),fmt(m.b1,4),fmt(m.b2,4)])}/>
      <p>La validación comienza con cuatro trimestres de entrenamiento y amplía la muestra uno a uno. En cada fila el error es avance menos previsión. MAE es la media de errores absolutos y RECM la raíz de la media de errores al cuadrado. Con tan pocos cortes, una pequeña ventaja puede ser inestable.</p>
      <Tabla titulo="Validación cronológica · previsiones y avance (%)" campos={["Corte","Último","Media","MCO","Ridge","Avance"]}
        filas={x.historico.map(f=>[f.periodo,...f.pred.map(p=>fmt(p,3)),fmt(f.avance,1)])}/>
    </details>
  </>;
}
function Documentos({x,f,paso}){
  const actual=fuentes(f);
  return <details>
    <summary>Datos de partida y publicaciones disponibles en este corte</summary>
    <p>Las fechas marcan la primera publicación. Para comprobar un dato abre la nota original del trimestre correspondiente. Los enlaces históricos llevan al sitio del INE y requieren conexión.</p>
    <Tabla titulo="Base de entrenamiento · primeras tasas (%)" campos={["Periodo","ICM","IPI","PIB","Fecha PIB"]}
      filas={x.base.map(d=>{
        const u=fuentes(d);
        return [d.periodo,...[d.icm,d.ipi,d.avance].map((v,i)=><a href={u[i]}>{fmt(v,1)}</a>),fecha(d.fechaAvance)];
      })}/>
    <p>{f.periodo} · {["ICM","IPI","Avance","Segunda entrega"].slice(0,2+Math.min(paso,2)).map((k,i)=><a key={k} href={actual[i]}>{k} ↗ </a>)}</p>
  </details>;
}
function Ediciones({f,segunda}){
  const filas=[["PIB (%)",f.avance,f.posterior],["Demanda nacional (pp)",f.n1,f.n2],["Demanda exterior (pp)",f.e1,f.e2],["Horas (%)",f.h1,f.h2]];
  return <><Tabla titulo={f.periodo+" · CNTR ajustada · variación intertrimestral"}
    campos={["Magnitud",fecha(f.fechaAvance),...(segunda?[fecha(f.fechaPosterior)]:[])]}
    filas={filas.map(([k,a,b])=>[k,fmt(a,1),...(segunda?[fmt(b,1)]:[])])}/>
    <small>Las aportaciones se publican en puntos porcentuales y las tasas en porcentaje. Las cifras se redondean por separado. Una contribución descrita como prácticamente nula se codifica como 0,0.</small></>;
}
function Expediente({periodo}){
  const [s,guardar]=useState(()=>recuperar(periodo));
  const [local,almacenar]=useState(true);
  const [aviso,avisar]=useState("");
  const cab=useRef(null);
  const x=useMemo(()=>preparar(archivo,periodo),[periodo]);
  const f=archivo.find(a=>a.periodo===periodo);
  const p=s.paso;
  const replica=useMemo(()=>replicaMesa(p===3?undefined:x),[x,p]);
  useEffect(()=>{
    try{sessionStorage.setItem(clave(periodo),JSON.stringify(s));}
    catch{almacenar(false);}
  },[s,periodo]);
  const actualizar=parcial=>{avisar("");guardar(v=>({...v,...parcial}));};
  const cambiarPaso=parcial=>{
    actualizar(parcial);
    requestAnimationFrame(()=>{cab.current?.focus();cab.current?.scrollIntoView?.({block:"start"});});
  };
  const texto=(k,label,ayuda)=><label className="escritoMesa">{label}
    <small>{ayuda}</small>
    <textarea rows={4} value={s[k]} onChange={e=>actualizar({[k]:e.target.value})} readOnly={p===3}/>
  </label>;
  const pred=+(x.pred[s.metodo]+s.ajuste/100).toFixed(3);
  const b=balance(f,pred);
  const claves=resultados(b);
  const estados=claves.map((v,i)=>corregir(s.valores[i],v));
  const aciertos=estados.filter(v=>v==="acierto").length;
  const campo=i=><label key={i}>{ejercicios[i][0]}
    <input type="text" value={s.valores[i]} onChange={e=>actualizar({valores:s.valores.map((v,k)=>k===i?e.target.value:v)})}/>
    <small>{ejercicios[i][1]}</small>
  </label>;
  const avanzar=e=>{
    e.preventDefault();
    if(!s[["motivo","avance","nota"][p]].trim())return avisar("Añade tu razonamiento antes de pasar a la siguiente entrega.");
    if((p===1 && estados[0]==="formato")||(p===2 && estados.includes("formato")))return avisar("Introduce cada cálculo en números, con coma o punto y sin unidades.");
    cambiarPaso({paso:p+1});
  };
  const resumen=<>Previsión fijada · <b>{fmt(pred,3)} %</b> · {nombres[s.metodo]} · ajuste de {fmt(s.ajuste/100)} pp</>;
  const nota=`# Nota de coyuntura · ${periodo}
Simulación docente · PIB español en volumen, tasa intertrimestral ajustada

## Previsión a ${fecha(f.fechaIPI)}
${nombres[s.metodo]} con ${x.base.length} avances previos. Previsión del modelo ${fmt(x.pred[s.metodo],3)} %, ajuste ${fmt(s.ajuste/100)} pp. Previsión fijada ${fmt(pred,3)} %.
MAE previo ${fmt(x.medidas[s.metodo][1],3)} pp en ${x.historico.length} cortes.
${s.motivo}

## Avance de ${fecha(f.fechaAvance)} · ${fmt(f.avance,1)} %
${s.avance}

## Segunda entrega de ${fecha(f.fechaPosterior)} · ${fmt(f.posterior,1)} %
${s.nota}

| Indicador | Avance | Segunda entrega |
|---|---:|---:|
| Demanda nacional (pp) | ${fmt(f.n1,1)} | ${fmt(f.n2,1)} |
| Demanda exterior (pp) | ${fmt(f.e1,1)} | ${fmt(f.e2,1)} |
| Horas (%) | ${fmt(f.h1,1)} | ${fmt(f.h2,1)} |
| PIB por hora aproximado (%) | ${fmt(b.p1,3)} | ${fmt(b.p2,3)} |

## Comprobaciones
${ejercicios.map(([k],i)=>"- "+k+" · respuesta "+s.valores[i]+" · referencia "+fmt(claves[i],3)).join("\n")}

Cálculos correctos · ${aciertos}/6
Autoevaluación de la nota · ${s.rubrica.filter(Boolean).length}/4
${criterios.map((c,i)=>"- ["+(s.rubrica[i]?"x":" ")+"] "+c).join("\n")}

## Fuentes INE
${fuentes(f).join("\n")}
`;
  return <>
    <p className="estadoMesa">{local?"El borrador de cada trimestre se conserva en esta pestaña durante la sesión.":"El almacenamiento está bloqueado. Si sales ahora se perderá el borrador."}</p>
    <ol className="pasosMesa" ref={cab} tabIndex={-1}>{etapas.map((n,i)=><li key={n} aria-current={p===i?"step":undefined}>{i<p?"✓":i+1} · {n}</li>)}</ol>
    <h2>{["Decide antes del avance","Contrasta la primera cifra","Reconcilia la segunda entrega","Evalúa y entrega tu nota"][p]}</h2>
    {p>0 && <div className="resumenMesa">{resumen}</div>}
    {p===0?<><p>Hoy es el {fecha(x.actual.fechaIPI)}. Elige un método y justifica si ajustarías su previsión. Se ocultarán los resultados del trimestre hasta que fijes tu decisión.</p>
      <DatosCorte x={x}/></>:<>
      <details><summary>Consultar tu previsión y el razonamiento anterior</summary>
        <p>{s.motivo}</p>{p>=2 && <p>{s.avance}</p>}<DatosCorte x={x}/>
      </details><Ediciones f={f} segunda={p>=2}/></>}
    <Documentos x={x} f={f} paso={p}/>
    {p<3 && <details><summary>Descargar el corte previo al avance · R, Python y CSV</summary>
      <p>La última fila solo contiene las señales disponibles. Los programas numeran los cuatro métodos según la tabla y calculan las métricas usando únicamente errores anteriores.</p>
      <Replica archivos={replica} nombre={"corte-"+periodo} bloque={null}/>
    </details>}
    {p<3?<form onSubmit={avanzar} className="formMesa">
      {p===0 && <>
        <label>Método de previsión<select value={s.metodo} onChange={e=>actualizar({metodo:+e.target.value})}>
          {nombres.map((n,i)=><option key={i} value={i}>{n}</option>)}</select></label>
        <label>Ajuste de criterio · {fmt(s.ajuste/100)} pp
          <input type="range" min="-30" max="30" step="1" value={s.ajuste} onChange={e=>actualizar({ajuste:+e.target.value})}/></label>
        <div className="resumenMesa" role="status">Tu previsión · <b>{fmt(pred,3)} %</b> intertrimestral</div>
        {texto("motivo","Justificación para el equipo","Compara el error histórico con el de otra regla. Explica el ajuste o por qué lo dejas en cero y menciona un riesgo.")}
      </>}
      {p===1 && <>
        <p>Evalúa la previsión fijada a tres decimales. Responde en puntos porcentuales, redondeando al final a dos decimales.</p>
        <div className="camposTaller">{campo(0)}</div>
        {texto("avance","Comentario del avance","Indica si te quedaste por encima o por debajo. Explica el papel de la demanda y qué comprobarás al llegar la siguiente publicación.")}
      </>}
      {p===2 && <>
        <p>Calcula segunda menos avance. Para cada entrega aproxima la variación porcentual de la productividad como 100 × (PIB − horas)/(100 + horas), usando ambas tasas en porcentaje. Redondea solo las respuestas finales a dos decimales.</p>
        <div className="camposTaller">{[1,2,3,4,5].map(campo)}</div>
        {texto("nota","Nota final para dirección","Sintetiza el cambio de diagnóstico, el reparto entre demanda nacional y exterior y el papel de las horas. Indica una limitación.")}
      </>}
      {aviso && <p role="alert">{aviso}</p>}
      <button className="boton">{["Fijar previsión y abrir el avance","Cerrar avance y ver segunda entrega","Entregar y contrastar la solución"][p]} →</button>
    </form>:<>
      <p className="notaMesa">{s.nota}</p>
      <h3>Cálculos · {aciertos} de 6 puntos</h3>
      <Tabla titulo="Corrección · cifras de referencia a tres decimales" campos={["Concepto","Respuesta","Clave","Puntos"]}
        filas={ejercicios.map(([k],i)=>[k,s.valores[i],fmt(claves[i],3),estados[i]==="acierto"?"1":"0"])}/>
      <h3>Solución de referencia</h3>
      <p>El avance del {fmt(f.avance,1)} % deja un error de {fmt(b.error,3)} pp. Al sumar la revisión de {fmt(b.revision,1)} pp, la diferencia entre segunda cifra y previsión es {fmt(b.final,3)} pp. Son dos etapas distintas.</p>
      <p>La contribución nacional cambia {fmt(b.nacional,1)} pp y la exterior {fmt(b.exterior,1)} pp. {Math.abs(b.residuo)>.0001?"Queda un residuo de "+fmt(b.residuo,1)+" pp compatible con redondeos independientes. Repartirlo entre las demandas inventaría precisión.":"La suma reproduce la revisión a la precisión publicada."}</p>
      <p>La tasa de horas pasa del {fmt(f.h1,1)} al {fmt(f.h2,1)} %. El PIB por hora pasa aproximadamente del {fmt(b.p1,3)} al {fmt(b.p2,3)} %, un cambio de {fmt(b.delta,3)} pp. Los cocientes de tasas redondeadas pueden diferir de las series oficiales de productividad.</p>
      <p>El menor MAE previo correspondía a {nombres[x.medidas.findIndex(a=>a[1]===Math.min(...x.medidas.map(m=>m[1])))]}. Solo había {x.historico.length} cortes para comparar. Esta simulación usa dos señales y no reproduce el procedimiento de estimación del INE.</p>
      <fieldset><legend>Autoevaluación de la nota · hasta 4 puntos</legend>
        {criterios.map((c,i)=><label key={c}><input type="checkbox" checked={s.rubrica[i]} onChange={()=>actualizar({rubrica:s.rubrica.map((v,k)=>k===i?!v:v)})}/>{c}</label>)}
      </fieldset>
      <div className="resumenMesa" role="status">Resultado orientativo · {aciertos} de cálculo + {s.rubrica.filter(Boolean).length} de autoevaluación = <b>{aciertos+s.rubrica.filter(Boolean).length}/10</b></div>
      <a className="boton" download={"Nota-PIB-"+periodo+".md"} href={"data:text/markdown;charset=utf-8,"+encodeURIComponent(nota)}>Descargar nota y corrección ↓</a>
      <h3>Réplica completa · los cinco trimestres</h3>
      <p>Incluye los datos de las dos entregas de todos los casos. Las réplicas usan las previsiones de los modelos sin el ajuste personal ni el redondeo a tres decimales. Las columnas finales contienen los seis cálculos y el error frente a la segunda entrega.</p>
      <Replica archivos={replica} nombre="auditoria-pib" bloque={null}/>
    </>}
    {p>0 && <div className="accionesTaller"><button className="botonMini" onClick={()=>{if(window.confirm("¿Reiniciar solo el borrador de "+periodo+"? Se perderán sus respuestas."))cambiarPaso(nuevo());}}>Reiniciar este trimestre</button></div>}
    <h3>Fichas de apoyo</h3><Vinculos/>
  </>;
}
