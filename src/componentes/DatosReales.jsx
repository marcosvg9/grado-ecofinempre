import PanelEuropeo from "./PanelEuropeo.jsx";
import Comite from "./Comite.jsx";
import Cierre from "./Cierre.jsx";
import React,{useEffect,useRef,useState} from "react";
import {TALLERES,TALLER,archivoINE,ediciones,compararCNTR,ARCHIVOS,FUENTES,NOTAS,filasCSV,diccionarioINE,resultadoTaller} from "../coyuntura.js";
import {fmt,numero} from "../practica.js";
import {TEMAS} from "../datos/temario.js";
import {Descargar} from "./Controles.jsx";

const Ramas=React.lazy(()=>import("./RamasCNTR.jsx"));
const Integracion=React.lazy(()=>import("./IntegracionEmpleo.jsx"));
const Produccion=React.lazy(()=>import("./ProduccionCNTR.jsx"));
const Ediciones=React.lazy(()=>import("./Ediciones.jsx"));
const TallerSQL=React.lazy(()=>import("./TallerSQL.jsx"));
const inicio="#/laboratorio/datos";
const orden=t=>String(t.orden).padStart(2,"0");
const enlace=t=>inicio+"/"+t.id;
const descarga=(id,titulo)=> <Descargar nombre={ARCHIVOS[id].nombre} filas={filasCSV(id)}>{titulo} ↓</Descargar>;

function Revisiones(){
  const periodos=TALLER.pib.controles.find(c=>c.clave==="periodo").valores;
  const [periodo,cambiar]=useState(periodos[0][0]);
  const [precision,detallar]=useState(false);
  const dec=precision?4:1;
  const filas=compararCNTR(periodo);
  const mostrar=n=>fmt(Math.abs(n)<.5*10**(-dec)?0:n,dec);
  return <details className="panelLab revisionEdiciones">
    <summary>Comparar ediciones de la CNTR · octubre y diciembre de 2026</summary>
    <div className="lineaLab">
      <label>Trimestre de comparación <select value={periodo} onChange={e=>cambiar(e.target.value)}>
        {periodos.map(([p])=><option key={p}>{p}</option>)}
      </select></label>
      <label><input type="checkbox" checked={precision} onChange={e=>detallar(e.target.checked)}/> Ver cuatro decimales</label>
    </div>
    <div className="tablaLab" tabIndex={0}>
      <table>
        <caption>{periodo} · España · Tasas ajustadas de estacionalidad y calendario</caption>
        <thead><tr><th scope="col">Indicador</th><th scope="col">30 oct. (%)</th><th scope="col">23 dic. (%)</th><th scope="col">Revisión (pp)</th></tr></thead>
        <tbody>{filas.map(([k,a,b,d])=><tr key={k}><th scope="row">{k}</th><td>{mostrar(a)}</td><td>{mostrar(b)}</td><td>{mostrar(d)}</td></tr>)}</tbody>
      </table>
    </div>
    <p className="nota">Cada tasa utiliza la base de su propia edición. La revisión se calcula antes de redondear. Por eso puede diferir de la resta de las cifras visibles. Las dos primeras tasas se calculan con los niveles de las tablas 67822 y 67825. Las demás proceden de la tabla 67828.</p>
    <div className="enlacesCaso">{["octubre","cntr"].map(k=><a key={k} href={FUENTES[k].at(-1).url}>{FUENTES[k].at(-1).titulo} ↗</a>)}</div>
    <div className="enlacesCaso">{descarga("octubre","CSV de octubre")}{descarga("cntr","CSV de diciembre")}
      <Descargar nombre={"Revisiones-CNTR-"+periodo} filas={[[periodo,"30/10/2026 (%)","23/12/2026 (%)","Revisión (pp)"],...filas]}>Comparación en CSV ↓</Descargar>
    </div>
  </details>;
}

function Catalogo({historial}){
  const [filtro,setFiltro]=useState("Todos");
  const lista=TALLERES.filter(t=>filtro==="Todos"||t.fuente.includes(filtro));
  const vistos=TALLERES.filter(t=>historial[t.id]);
  const suma=vistos.reduce((s,t)=>s+historial[t.id].mejor,0);
  return <main className="envoltorio laboratorio datos">
    <div className="lineaLab migasLab"><a href="#/laboratorio">← Laboratorio</a><small>CNTR · {ediciones[0][1]}</small></div>
    <div className="cabeceraDatos">
      <div>
        <p className="eyebrow">Economía aplicada · {TALLERES.length} casos</p>
        <h1 className="titular">Datos reales</h1>
        <p className="lede">Elige una publicación, haz tres cálculos e interpreta el resultado. Después podrás contrastar tu respuesta con la solución paso a paso.</p>
      </div>
      <div className="avanceDatos">
        <span>Tu mejor puntuación acumulada</span><strong>{suma} / {4*TALLERES.length}</strong>
        <progress value={suma} max={4*TALLERES.length} aria-label="Puntos acumulados"/>
        <small>{vistos.length} de {TALLERES.length} casos intentados</small>
      </div>
    </div>
    <a className="accesoMedios" href="#/laboratorio/datos/cierre">Cierre trimestral · Consultar el INE y preparar una nota para dirección →</a>
    <div className="magOfertas">
      <a href={inicio+"/cnae"}><small>CNTR · Diez ramas de actividad</small><strong>La masa salarial, rama a rama →</strong>Enlaza las dos CNAE, estima los salarios y separa el efecto composición.</a>
      <a href={inicio+"/fuentes"}><small>EPA · TGSS · ETCL · CNTR</small><strong>Integrar las fuentes de empleo →</strong>Estima la masa salarial y defiende el resultado ante el comité.</a>
      <a href={inicio+"/produccion"}><small>CNTR · Simulación de 2026T3</small><strong>Cierre de empleo y rentas →</strong>Depura el lote, elige el ajuste, reconstruye la D.1 y explica la revisión.</a>
      <a href={inicio+"/triangulo"}><small>CNTR · 22 publicaciones</small><strong>Triángulo de revisiones →</strong>Sigue la historia de un trimestre en los anexos del INE.</a>
      <a href={inicio+"/ediciones"}><small>CNTR · Ediciones y control de calidad</small><strong>Qué sabíamos ese día →</strong>Anticipa el dato y explica las revisiones de ocho series.</a>
      <a href={inicio+"/sql"}><small>SQL y visualización</small><strong>La fila que cambia el total →</strong>Audita dos tablas, comprueba el agregado y descarga tu gráfico.</a>
      <a href="#/laboratorio/datos/europa"><small>Series oficiales · 3 fuentes</small><strong>Panel europeo →</strong>Compara el PIB y los tipos de interés por fecha.</a>
      <a href="#/laboratorio/datos/comite"><small>Simulación · 3 reuniones</small><strong>Comité monetario →</strong>Vota, recibe nuevos datos y defiende tu decisión.</a>
    </div>
    <div className="opcionesLab" role="group" aria-label="Filtrar por fuente">
      {["Todos","INE","Eurostat","Banco de España"].map(f=><button key={f} type="button" className="pestana" aria-pressed={filtro===f} data-activo={filtro===f} onClick={()=>setFiltro(f)}>{f}</button>)}
    </div>
    {["Todos","INE"].includes(filtro)&&<Revisiones/>}
    <div className="listaLabs casosDatos">{lista.map(t=>{
      const h=historial[t.id];
      return <a key={t.id} href={enlace(t)} className="casoLink">
        <div className="lineaLab"><span className="eyebrow">{orden(t)} · {t.fuente}</span>
          {h&&<small data-nivel={h.mejor===4?"Dominado":"Intentado"}>Mejor {h.mejor}/4</small>}
        </div>
        <h3>{t.titulo}</h3><span>{t.linea}</span>
        <div className="lineaLab"><small>{h?`Último resultado · ${h.ultimo}/4 · ${h.intentos} ${h.intentos===1?"intento":"intentos"}`:"Resolver el caso"}</small><b aria-hidden="true">→</b></div>
      </a>;
    })}</div>
    <p className="nota">Las cifras de esta edición están incluidas en la aplicación. Puedes trabajar sin conexión y descargar los CSV. Las fuentes enlazadas pueden incorporar revisiones posteriores. Los resultados se guardan en este navegador y se exportan con el progreso del plan.</p>
  </main>;
}

function Referencias({t,edicion}){
  return <details className="fuentesDatos">
    <summary>Fuentes, fechas y descargas</summary>
    {t.archivos.map(k=>k==="cntr"?archivoINE(edicion):k).map(k=><div key={k}>
      <b>{ARCHIVOS[k].descripcion}</b>
      <p>{NOTAS[k]}</p>
      {FUENTES[k].filter(f=>!f.id||t.tablas.includes(f.id)).map(f=><div key={f.url}>
        <a href={f.url} target="_blank" rel="noopener noreferrer">{f.titulo} ↗</a>
        {f.filtros&&<small>Filtros de la consulta · {f.filtros}</small>}
      </div>)}
      <div className="enlacesCaso">
        {descarga(k,ARCHIVOS[k].nombre+".csv")}
        {(k==="cntr"||k==="octubre")&&<Descargar nombre="Diccionario-INE" filas={diccionarioINE}>Diccionario-INE.csv ↓</Descargar>}
      </div>
    </div>)}
  </details>;
}

function Tabla({caso,t,config}){
  const destacada=t.controles.find(c=>c.clave==="rama"||c.clave==="zona");
  const seleccion=destacada?.valores.find(([v])=>v===config[destacada.clave])?.[1];
  return <section className="panelLab tablaDatos">
    <p className="eyebrow">01 · Datos de partida</p>
    <h2>{caso.titular}</h2>
    <div className="tablaLab">
      <table>
        <caption>{config.edicion&&<strong>CNTR · {ediciones.find(([id])=>id===config.edicion)[1]}. </strong>}{caso.nota}</caption>
        <thead><tr>{caso.columnas.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{caso.filas.map(([etiqueta,...valores])=>
          <tr data-elegida={etiqueta===seleccion} key={etiqueta}>
            <th scope="row">{etiqueta}</th>{valores.map((v,i)=><td key={i}>{v}</td>)}
          </tr>)}</tbody>
      </table>
    </div>
    <Referencias t={t} edicion={config.edicion}/>
  </section>;
}

function Barras({grafico}){
  const valores=grafico.filas.map(([,n])=>n);
  const min=Math.min(0,...valores),max=Math.max(0,...valores);
  const ancho=n=>100*n/(max-min||1)+"%";
  return <figure className="barrasDatos">
    <figcaption>{grafico.titulo} · {grafico.unidad}</figcaption>
    {grafico.filas.map(([nombre,n])=><div key={nombre}>
      <span>{nombre}</span>
      <div className="escalaDatos" aria-hidden="true">
        <i style={{left:ancho(-min)}}/>
        <b data-negativa={n<0} style={{left:ancho(Math.min(n,0)-min),width:ancho(Math.abs(n))}}/>
      </div>
      <strong>{fmt(Math.abs(n)<1e-10?0:n)}</strong>
    </div>)}
  </figure>;
}

function Solucion({t,caso,envio,nuevo}){
  const {resultado,entradas,elegida}=envio;
  const {lectura}=caso;
  const titulo=useRef(null);
  useEffect(()=>{titulo.current?.focus();},[]);
  const pasos=caso.preguntas.map((p,i)=>({
    ...p,solucion:fmt(Math.abs(p.valor)<1e-10?0:p.valor)+" "+p.unidad,respuesta:entradas[i]+" "+p.unidad,
  }));
  pasos.push({...lectura,solucion:lectura.opciones[lectura.correcta],respuesta:lectura.opciones[elegida]});
  const siguiente=TALLERES[t.orden];
  return <section className="panelLab solucionDatos">
    <p className="eyebrow">02 · Corrección</p>
    <h2 tabIndex="-1" ref={titulo}>{resultado?`${resultado.puntos} de 4 aciertos`:"Solución sin puntuar"}</h2>
    {pasos.map((p,i)=><div className="pasoDatos" key={p.texto} data-error={!!resultado&&!resultado.aciertos[i]}>
      <span>{i+1}. {p.texto}</span>
      <b>{resultado&&(resultado.aciertos[i]?"✓ Correcto · ":"Revisa · ")}{p.solucion}</b>
      {resultado&&!resultado.aciertos[i]&&<small>Tu respuesta · {p.respuesta}</small>}
      <p>{p.explicacion}</p>
    </div>)}
    <Barras grafico={caso.grafico}/>
    <div className="lectura"><b>Lectura económica</b><p>{caso.resumen}</p></div>
    <div className="lineaLab">
      <button className="botonMini" onClick={nuevo}>Repetir el caso</button>
      {siguiente?<a href={enlace(siguiente)}>Siguiente caso →</a>:<a href={inicio}>Ver mis resultados →</a>}
    </div>
  </section>;
}

function Respuestas({t,caso,guardar}){
  const [entradas,setEntradas]=useState(["","",""]);
  const [elegida,elegir]=useState(null);
  const [envio,enviar]=useState(null);
  const incompleto=elegida===null||entradas.some(v=>numero(v)===null);
  function corregir(e){
    e.preventDefault();
    if(incompleto||envio)return;
    const resultado=resultadoTaller(caso,entradas,elegida);
    enviar({resultado,entradas,elegida});
    guardar(t.id,resultado.puntos);
  }
  function reiniciar(){
    setEntradas(["","",""]);elegir(null);enviar(null);
  }
  if(envio)return <Solucion t={t} caso={caso} envio={envio} nuevo={reiniciar}/>;
  return <form className="panelLab calculosDatos" onSubmit={corregir}>
    <p className="eyebrow">02 · Tu análisis</p>
    <h2>Calcula e interpreta</h2>
    <small>Redondea solo al final a dos decimales. Usa coma o punto, sin separador de miles. «p. p.» significa puntos porcentuales.</small>
    {caso.preguntas.map((p,i)=><label className="cifraLab" key={i}>
      <span>{i+1}. {p.texto}</span>
      <span className="respuestaDatos">
        <input type="text" value={entradas[i]} autoComplete="off" placeholder="0,00" maxLength={24}
          onChange={e=>setEntradas(entradas.map((v,j)=>j===i?e.target.value:v))}/>
        <span>{p.unidad}</span>
      </span>
      {entradas[i]&&numero(entradas[i])===null&&<small role="alert">Escribe una cifra válida, por ejemplo −1,25.</small>}
    </label>)}
    <fieldset className="respuestasLab"><legend>4. {caso.lectura.texto}</legend>
      {caso.lectura.opciones.map((op,i)=><label key={i}>
        <input type="radio" name="interpretacion" checked={elegida===i} onChange={()=>elegir(i)}/>{op}
      </label>)}
    </fieldset>
    <a className="accesoMedios" href="#/laboratorio/datos/cierre">Cierre trimestral · Consultar el INE y preparar una nota para dirección →</a>
    <div className="opcionesLab">
      <button className="boton" disabled={incompleto}>Corregir y guardar</button>
      <button type="button" className="botonMini" onClick={()=>enviar({entradas,elegida})}>Ver solución sin puntuar</button>
    </div>
  </form>;
}

function Taller({t,h,guardar}){
  const [config,configurar]=useState(t.inicial);
  const caso=t.calcular(config);
  return <main className="envoltorio laboratorio datos">
    <div className="lineaLab migasLab">
      <a href={inicio}>← Datos reales</a>
      {h&&<small>Último · {h.ultimo}/4　Mejor · {h.mejor}/4　Intentos · {h.intentos}</small>}
    </div>
    <p className="eyebrow">Caso {orden(t)} de {TALLERES.length} · {t.fuente}</p>
    <h1 className="titular">{t.titulo}</h1>
    <div className="controlesDatos">
      {t.controles.map(c=><label key={c.clave}>{c.nombre}
        <select value={config[c.clave]} onChange={e=>{
          const [valor]=c.valores.find(([v])=>String(v)===e.target.value);
          configurar({...config,[c.clave]:valor});
        }}>
          {c.valores.map(([v,nombre])=><option key={v} value={v}>{nombre}</option>)}
        </select>
      </label>)}
    </div>
    <small>Cambiar la selección inicia un ejercicio nuevo y descarta las respuestas sin corregir.</small>
    <div className="mesaDatos">
      <Tabla caso={caso} t={t} config={config}/>
      <Respuestas key={JSON.stringify(config)} t={t} caso={caso} guardar={guardar}/>
    </div>
    <p className="eyebrow">Para repasar</p>
    <div className="enlacesCaso">{t.fichas.map(k=><a key={k} href={"#/ficha/"+k}>{k} · {TEMAS.find(f=>f.codigo===k).t} ↗</a>)}</div>
  </main>;
}

export default function DatosReales({borradores,redactar,id,historial,guardar}){
  if(id==="europa")return <PanelEuropeo/>;
  if(id==="comite")return <Comite borradores={borradores} redactar={redactar}/>;
  if(["ediciones","triangulo","produccion","cnae","fuentes","sql"].includes(id)){
    const TallerDatos=id==="cnae"?Ramas:id==="fuentes"?Integracion:id==="produccion"?Produccion:id==="sql"?TallerSQL:Ediciones;
    return <React.Suspense fallback={<p role="status">Abriendo el taller…</p>}><TallerDatos key={id} revisiones={id==="triangulo"} borradores={borradores} redactar={redactar}/></React.Suspense>;
  }
  if(id==="cierre")return <Cierre borradores={borradores} redactar={redactar}/>;
  return Object.hasOwn(TALLER,id)?<Taller key={id} t={TALLER[id]} h={historial[id]} guardar={guardar}/>:<Catalogo historial={historial}/>;
}
