import React,{useState} from "react";
import {casos,porBloque,escenario,archivos,fmt} from "../avanzado/modelos.js";
import {numero} from "../practica.js";
import {resultadoTaller} from "../coyuntura.js";
import {BLOQUES,TEMAS} from "../datos/temario.js";

const inicio="#/laboratorio/avanzado";
const bloque=c=>BLOQUES.find(t=>t.id===c.id);
const contextoGrafico={
  20:"Cambios mensuales frente al año anterior",
  21:"Dos medidas del crecimiento interanual",
  22:"Pronóstico frente al dato observado",
  23:"Predicción antes de cada actualización",
  24:"Al variar el peso de los vehículos en la cesta",
  31:"Error según el primer estado de la muestra",
};
const colores=["#087268","#a45021","#60427d"];

function Catalogo({historial}){
  const vistos=casos.filter(c=>historial[c.id]);
  return <main className="envoltorio laboratorio avanzado">
    <div className="lineaLab migasLab"><a href="#/laboratorio">← Laboratorio</a><a href="#/progreso">Mi progreso →</a></div>
    <p className="eyebrow">Datos reales · R y Python</p>
    <h1 className="titular">Especialización aplicada</h1>
    <p className="lede">Elige un caso, modifica los supuestos y comprueba tus cálculos. Cada programa incluye los datos y la selección que ves en pantalla.</p>
    <div className="lineaLab avanceAv"><span>{vistos.length} de {casos.length} casos intentados</span>
      <progress value={vistos.length} max={casos.length} aria-label="Casos intentados"/>
      <b>{vistos.reduce((s,c)=>s+historial[c.id].mejor,0)} / {4*casos.length} puntos</b></div>
    <div className="tarjetasAv">{casos.map(c=>{
      const h=historial[c.id],s=escenario(c);
      return <article key={c.id}>
        <a href={inicio+"/"+c.id}>
          <div className="lineaLab"><span className="eyebrow">Bloque {c.id}</span><small>{h?"Mejor nota · "+h.mejor+"/4":"Sin intentar"}</small></div>
          <h2>{c.titulo}</h2><p>{c.metodo}</p>
          <div className="miniAv"><Grafico c={c} s={s} mini/></div>
          <span className="lineaLab"><small>{s.fuente[0]}</small><b>Abrir caso →</b></span>
        </a>
        <a className="temasAv" href={"#/bloque/"+c.id}>{bloque(c).temas.length} fichas · {bloque(c).nombre} →</a>
      </article>;
    })}</div>
  </main>;
}

function Tabla({cab,filas}){
  return <div className="tablaAv" tabIndex={0}><table>
    <thead><tr>{cab.map(k=><th key={k} scope="col">{k}</th>)}</tr></thead>
    <tbody>{filas.map((f,i)=><tr key={i}>{f.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{typeof v==="number"?fmt(v):v}</td>)}</tr>)}</tbody>
  </table></div>;
}

function Grafico({c,s,mini=false}){
  const {filas,cab}=s;
  const foco={21:s.seleccion[0]-5,24:s.seleccion[1]/10,31:0}[c.id]??filas.length-1;
  const [indice,seleccionar]=useState(null);
  const i=indice??foco;
  const series=cab.slice(1).map((_,j)=>filas.map(f=>f[j+1]));
  const barras=c.id===31||c.id===20;
  const todos=series.flat(),plana=todos.every(v=>Math.abs(v)<1e-8);
  const min=plana?-1:Math.min(0,...todos),max=plana?1:Math.max(0,...todos);
  const izq=mini?5:74,ancho=mini?550:510,alto=mini?82:196;
  const x=k=>izq+ancho*(k+(barras ? 0.5 : 0))/(filas.length-(barras?0:1));
  const y=v=>14+alto*(max-v)/(max-min||1);
  const punto=filas[i];
  const marcas=[0,Math.floor((filas.length-1)/2),filas.length-1];
  return <div className="figuraAv">
    {!mini&&<><h2>{contextoGrafico[c.id]}</h2><p>{c.unidad} · {punto[0]}</p></>}
    <svg viewBox={mini?"0 0 560 108":"0 0 625 255"} role="img" aria-label={contextoGrafico[c.id]+". "+cab.join(", ")}>
      {(!mini?[0,.25,.5,.75,1]:[0,.5,1]).map(frac=>{
        const v=min+frac*(max-min);
        return <g key={frac}><line x1={izq} x2={izq+ancho} y1={y(v)} y2={y(v)} stroke="#d4e0db"/>
          {!mini&&<text x={izq-7} y={y(v)+5} textAnchor="end">{fmt(v,max-min<10?1:0)}</text>}</g>;
      })}
      <line x1={izq} x2={izq+ancho} y1={y(0)} y2={y(0)} stroke="#94aca4"/>
      {series.map((serie,j)=>barras?<g key={j} fill={colores[j]}>{serie.map((v,k)=>
        <rect key={k} x={x(k)+(j-1)*13+1} y={Math.min(y(v),y(0))} width="11" height={Math.abs(y(0)-y(v))} opacity={mini||k===i?1:.55}/>
      )}</g>:<polyline key={j} stroke={colores[j]} strokeWidth={mini?4:3} strokeLinejoin="round" fill="none" strokeDasharray={["","8 4","2 5"][j]} points={serie.map((v,k)=>x(k)+","+y(v)).join(" ")}/>)}
      {!mini&&<>
        {marcas.map((k,j)=><text key={k} textAnchor={["start","middle","end"][j]} x={x(k)} y={239}>{filas[k][0]}</text>)}
        <line x1={x(i)} x2={x(i)} y1="8" y2="215" stroke="#38534d" strokeDasharray="3 4"/>
        {!barras&&series.map((serie,j)=><circle key={j} cx={x(i)} cy={y(serie[i])} r={5} stroke={colores[j]} strokeWidth="3" fill="white"/>)}
        {filas.map((f,k)=><rect key={k} x={x(k)-(x(1)-x(0))/2} width={x(1)-x(0)} y={8} height={207} fill="transparent" onPointerEnter={()=>seleccionar(k)} onClick={()=>seleccionar(k)}/>)}
      </>}
    </svg>
    {!mini&&<>
      <div className="leyendaAv">{series.map((v,j)=><span key={j} style={{borderColor:colores[j]}}>{cab[j+1]} <b>{fmt(v[i])}</b></span>)}</div>
      <label className="cursorAv">Explorar · {punto[0]}<input type="range" min="0" max={filas.length-1} aria-valuetext={punto[0]} value={i} onChange={ev=>seleccionar(+ev.target.value)}/></label>
      <details><summary>Ver tabla del gráfico</summary><Tabla cab={cab} filas={filas}/></details>
    </>}
  </div>;
}

function Descargar({nombre,texto,children}){
  return <a className="descargaAv" download={nombre} href={"data:"+(nombre.endsWith(".csv")?"text/csv":"text/plain")+";charset=utf-8,"+encodeURIComponent(texto)}>{children} ↓</a>;
}

function Reproducir({c,ficheros}){
  const [lengua,elegir]=useState("py");
  const nombre=lengua==="py"?"Python":"R";
  const archivo=`caso-${c.id}.${lengua}`;
  return <section className="panelLab">
    <p className="eyebrow">Reproducción independiente</p><h2>Obtén las mismas cifras en tu equipo</h2>
    <p>Los programas incluyen la tabla original y tus dos ajustes. Ejecútalos con Python 3.9 o posterior o con R base. Devuelven los tres resultados en el orden del ejercicio, antes del redondeo.</p>
    <div className="descargasAv">
      <Descargar nombre={"caso-"+c.id+".py"} texto={ficheros.py}>Python</Descargar>
      <Descargar nombre={"caso-"+c.id+".R"} texto={ficheros.R}>R</Descargar>
      <Descargar nombre={c.id+".csv"} texto={ficheros.csv}>Datos CSV</Descargar>
    </div>
    <details><summary>Inspeccionar el código y los parámetros</summary>
      <div className="selectorAv">{["py","R"].map(l=><button key={l} aria-pressed={lengua===l} onClick={()=>elegir(l)}>{l==="py"?"Python":"R"}</button>)}</div>
      <p>Desde la carpeta de descarga, ejecuta <code>{lengua==="py"?"python3 ":"Rscript --vanilla "}{archivo}</code>.</p>
      <pre tabIndex={0} aria-label={"Código en "+nombre}><code>{ficheros[lengua]}</code></pre>
    </details>
  </section>;
}

function Entrega({c,s,guardar,solucion,mostrar}){
  const [entradas,poner]=useState(["","",""]),[elegida,elegir]=useState(null);
  const completa=entradas.every(v=>numero(v)!==null)&&elegida!=null;
  function enviar(ev){
    ev.preventDefault();
    if(!completa||solucion)return;
    const r=resultadoTaller(s,entradas,elegida);
    guardar(c.id,r.puntos);mostrar(r);
  }
  return <section className="panelLab">
    <p className="eyebrow">Ejercicio · 4 puntos</p><h2>{solucion?"Resultado":"Calcula antes de ver la solución"}</h2>
    <p>{c.reto}</p>
    {!solucion?<form onSubmit={enviar}>
      <p className="nota">Redondea solo al final a dos decimales. Usa coma o punto decimal, sin separadores de miles.</p>
      <div className="entradasAv">{s.preguntas.map(({label,unidad},j)=><label key={j}>{label} ({unidad})
        <input type="text" inputMode="text" autoComplete="off" placeholder="0,00" value={entradas[j]} onChange={ev=>poner(entradas.map((v,k)=>j===k?ev.target.value:v))}/>
        {entradas[j]&&numero(entradas[j])===null&&<small role="alert">Introduce una cifra válida.</small>}
      </label>)}</div>
      <fieldset><legend>{s.lectura.q}</legend>
        {s.lectura.opciones.map((op,j)=><label key={j}><input type="radio" name="lectura" checked={elegida===j} onChange={()=>elegir(j)}/>{op}</label>)}
      </fieldset>
      <div className="opcionesLab"><button className="boton" disabled={!completa}>Corregir y guardar</button>
        <button type="button" className="botonMini" onClick={()=>mostrar({ayuda:true})}>Ver solución sin puntuar</button></div>
    </form>:<div role="status">
      <h3>{solucion.ayuda?"Solución guiada · sin puntuar":solucion.puntos+" de 4 aciertos"}</h3>
      <div className="resultadosAv">{s.preguntas.map(({label,valor,unidad},j)=><div key={j}>{label}
        <strong>{fmt(valor)} <small>{unidad}</small></strong>
        {!solucion.ayuda&&<small>{solucion.aciertos[j]?"✓ Correcto":"Revisar"} · Tu respuesta {entradas[j]}</small>}
      </div>)}</div>
      <ol>{s.pasos.map(v=><li key={v}>{v}</li>)}</ol>
      {s.detalle&&<p>{s.detalle}</p>}
      <p><b>{s.lectura.q}</b></p>
      {!solucion.ayuda&&<p>{solucion.aciertos[3]?"✓ Correcto":"Tu respuesta · "+s.lectura.opciones[elegida]}</p>}
      <p>{s.lectura.opciones[s.lectura.correcta]}. {c.limite}</p>
    </div>}
  </section>;
}

function Caso({c,h,guardar}){
  const base=c.controles.map(t=>t.defecto);
  const [params,cambiar]=useState(base);
  const [solucion,mostrar]=useState(null);
  const [intento,reiniciar]=useState(0);
  const s=escenario(c,params), ficheros=archivos(c,s.seleccion);
  const clave=params.join("/");
  const filas=ficheros.csv.trim().split("\n").map(row=>row.split(","));
  const tema=TEMAS.find(t=>t.codigo===c.tema);
  const siguiente=casos[(casos.indexOf(c)+1)%casos.length];
  function configurar(p){
    cambiar(p);
    if(solucion)mostrar({ayuda:true});
  }
  return <main className="envoltorio laboratorio avanzado estrecho">
    <div className="lineaLab migasLab"><a href={inicio}>← Seis simuladores</a><a href={"#/bloque/"+c.id}>Bloque {c.id} · Ver fichas →</a></div>
    <p className="eyebrow">{c.metodo}</p>
    <h1 className="titular">{c.titulo}</h1>
    <p className="lede">{c.contexto}</p>
    <a href={"#/ficha/"+c.tema}>Repasar {c.tema} · {tema.t} →</a>
    <section className="panelLab">
      <div className="lineaLab"><h2>Configura el escenario</h2>
        <button className="botonMini" onClick={()=>configurar(base)} disabled={params.every((v,i)=>v===base[i])}>Restablecer</button>
      </div>
      <div className="controlesAv">{c.controles.map((t,j)=><label key={j}>{t.nombre}
        <select value={params[j]} onChange={ev=>configurar(params.map((v,k)=>j===k?+ev.target.value:v))}>
          {t.valores.map(v=><option key={v} value={v}>{t.etiqueta(v)}</option>)}
        </select>
      </label>)}</div>
      <p className="nota">{solucion?"Si cambias el escenario, la solución se actualiza sin guardar otra nota.":"Cambiar los parámetros borra las respuestas sin entregar."}</p>
      <Grafico key={clave} c={c} s={s}/>
      {s.desglose&&<details><summary>Pesos por región para esta muestra</summary>
        <Tabla cab={s.desglose[0]} filas={s.desglose.slice(1)}/></details>}
      <p>{c.datos}</p>
      <a href={s.fuente[1]} target="_blank" rel="noopener noreferrer">{s.fuente[0]} ↗</a>
      {c.id===21&&<> · <a href="https://www.ine.es/jaxiT3/Tabla.htm?t=67827" target="_blank" rel="noopener noreferrer">INE · Empleo ↗</a></>}
      <details><summary>Ver datos originales · {filas.length-1} filas</summary>
        <Tabla cab={filas[0]} filas={filas.slice(1)}/></details>
    </section>
    <Entrega key={clave+'/'+intento} c={c} s={s} guardar={guardar} solucion={solucion} mostrar={mostrar}/>
    <div className="lineaLab">
      {solucion&&<button className="boton" onClick={()=>{reiniciar(n=>n+1);mostrar(null);}}>Nuevo intento</button>}
      <a href="#/progreso">{h?"Mejor nota "+h.mejor+"/4 · "+h.intentos+(h.intentos===1?" intento":" intentos"):"Mi progreso"} →</a>
    </div>
    <Reproducir c={c} ficheros={ficheros}/>
    <div className="lineaLab"><a href={"#/examen/"+c.id}>Examen del bloque {c.id}</a>
      <a href={inicio+"/"+siguiente.id}>Siguiente caso · {siguiente.metodo} →</a></div>
  </main>;
}

export default function Avanzado({id,historial={},guardar}){
  const c=porBloque[id];
  return c?<Caso key={c.id} c={c} h={historial[id]} guardar={guardar}/>:<Catalogo historial={historial}/>;
}
