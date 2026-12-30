import {BalanceMensual} from "./Curso.jsx";
import {balance,situacion} from "../recorridos.js";
import {nombres} from "../casosRecorridos.js";
import {ResumenCompetencias} from "./Competencias.jsx";
import {ResumenRefuerzo} from "./Refuerzo.jsx";
import React,{useMemo,useState} from "react";
import {BLOQUES,TEMAS,AREAS} from "../datos/temario.js";
import {diagnostico,indiceTest,nombreBloque} from "../evaluacion.js";
import {hoyISO} from "../repaso.js";
import {Historial,notaTexto,fechaBreve,verIntento} from "./Examen.jsx";

const porcentaje=v=>v==null?"—":Math.round(v)+" %";
const ficha=k=>TEMAS.find(t=>t.codigo===k);
const idBloque=b=>String(b.id).padStart(2,"0");

function Consejo({datos:d}){
  const peor=d.prioridades[0],practica=d.casos.find(c=>c.h&&c.h.ultimo<4);
  const escaso=d.filas.filter(f=>f.n<5).sort((a,b)=>b.leidas-a.leidas)[0];
  const mejor=d.fuertes[0];
  let propuesta;
  if(peor){
    const k=peor.revisar[0];
    propuesta=<><h2>{peor.nombre}</h2><p>{porcentaje(peor.tasa)} de aciertos en {peor.n} preguntas distintas. Repasa el último tema con errores y vuelve a examinarte.</p>
      <a href={"#/ficha/"+k}>{k} · {ficha(k).t} →</a></>;
  }else if(d.pendientes){
    propuesta=<><h2>Recupera lo aprendido</h2><p>Tienes {d.pendientes} preguntas de repaso pendientes.</p><a href="#/repaso">Empezar repaso →</a></>;
  }else if(practica){
    propuesta=<><h2>{practica.titulo}</h2><p>En tu último caso de {practica.fuente} acertaste {practica.h.ultimo} de 4. Prueba otra selección de datos.</p>
      <a href={"#/laboratorio/datos/"+practica.id}>Repetir caso →</a></>;
  }else if(escaso&&(escaso.leidas||d.notas.length)){
    propuesta=<><h2>{escaso.nombre}</h2><p>Has leído {escaso.leidas} de {escaso.temas.length} fichas. Para valorar el resultado faltan al menos {5-escaso.n} preguntas nuevas.</p>
      <a href={"#/examen/"+escaso.id}>Preparar examen del bloque →</a></>;
  }else propuesta=<><h2>{d.notas.length?"Comprueba tu evolución":"Haz tu primer examen tipo test"}</h2>
    <p>Un examen general de {5*BLOQUES.length} preguntas cubre cinco por bloque. También puedes empezar con una prueba breve de una materia.</p><a href="#/examen">Elegir examen →</a></>;
  return <section className="consejoEx"><div><p className="eyebrow">Próximo paso</p>{propuesta}</div>
    <div><p className="eyebrow">Fortalezas</p>
      {!mejor?<p>Con cinco preguntas distintas en un bloque y al menos un 80 % de aciertos, aparecerá aquí.</p>:
        d.fuertes.slice(0,3).map(f=><a key={f.id} href={"#/bloque/"+f.id}><span>{f.nombre}</span><b>{porcentaje(f.tasa)}</b></a>)}
      {d.fuertes.length>3&&<small>Y otros {d.fuertes.length-3} bloques en la tabla.</small>}
    </div>
  </section>;
}

function Evolucion({datos}){
  const [id,elegir]=useState(0);
  const serie=(id?datos.filas.find(f=>f.id===id).serie:datos.notas).slice(0,8).reverse();
  return <section className="panelLab">
    <div className="lineaLab"><h2>Evolución de la nota</h2>
      <select aria-label="Filtrar evolución por bloque" value={id} onChange={ev=>elegir(+ev.target.value)}>
        <option value="0">Todos los exámenes</option>
        {BLOQUES.map(b=><option key={b.id} value={b.id}>{b.id} · {b.nombre}</option>)}
      </select>
    </div>
    {serie.length?<><p>Últimas {serie.length} entregas de más antigua a más reciente. {id?"La nota usa solo las preguntas de este bloque, también en exámenes generales.":"Cada nota corresponde a una prueba completa."} Pulsa una barra para revisar la entrega.</p>
      <div className="serieEx">{serie.map((e,i)=><a key={e.inicio} href={verIntento(e)} title={fechaBreve(e.fin)+" · "+(id?nombreBloque(id):nombreBloque(e.bloque))}>
        <span>{i+1} · {fechaBreve(e.fin)}</span>
        <span className="pistaEx"><i style={{width:10*e.nota+"%"}}/></span>
        <b>{notaTexto(e.nota)}</b><small>{e.total} preg.</small>
      </a>)}</div></>:<p>Al entregar un examen {id?"con preguntas de este bloque ":""}verás aquí la nota sobre 10.</p>}
    <small>Los reintentos de fallos y blancos no entran en la evolución. El número de preguntas y su dificultad pueden variar.</small>
  </section>;
}

function Bloques({filas}){
  const [area,seleccionar]=useState(""),[orden,ordenar]=useState("curso");
  const lista=filas.filter(f=>!area||f.area===area);
  if(orden==="necesidad")lista.sort((a,b)=>(a.n<5?101:a.tasa)-(b.n<5?101:b.tasa));
  if(orden==="pendientes")lista.sort((a,b)=>b.pendientes-a.pendientes);
  return <section className="panelLab porMateria">
    <div className="lineaLab"><h2>Resultados por bloque</h2>
      <div className="filtrosEx">
        <select value={area} onChange={ev=>seleccionar(ev.target.value)} aria-label="Área de estudio">
          <option value="">Todas las áreas</option>{AREAS.map(a=><option key={a.id} value={a.id}>{a.nombre}</option>)}
        </select>
        <select value={orden} onChange={ev=>ordenar(ev.target.value)} aria-label="Ordenar los bloques">
          <option value="curso">Orden del plan</option><option value="necesidad">Menor acierto</option><option value="pendientes">Más repasos pendientes</option>
        </select>
      </div>
    </div>
    <p>Despliega una materia para ver los temas que debes revisar y acceder a sus prácticas.</p>
    <div className="cabFilaEx"><span>Materia</span><span>Lectura</span><span>Examen</span><span>Diagnóstico</span></div>
    {lista.map(f=><details key={f.id}>
      <summary>
        <span><b>{idBloque(f)}</b> {f.nombre}</span>
        <span><small>Lectura </small>{f.leidas} / {f.temas.length}<span className="pistaEx"><i style={{width:100*f.leidas/f.temas.length+"%"}}/></span></span>
        <span><small>Examen </small>{porcentaje(f.tasa)}</span>
        <span className="nivelEx" data-nivel={f.nivel}>{f.nivel}</span>
      </summary>
      <div className="detalleEx">
        <p>Exámenes · {f.n} preguntas distintas de {f.temasExamen.size} fichas. {f.n<5&&"Faltan datos para emitir un diagnóstico."}</p>
        <p>Repaso · {f.vistas?`${f.vistas-f.fallos} de ${f.vistas} aciertos en respuestas tipo test.`:"Aún sin test respondidos."} Pendientes de cualquier tipo · {f.pendientes}.</p>
        {f.revisar.length>0&&<><b>Temas con fallos o blancos</b>{f.revisar.map(c=><a key={c} href={"#/ficha/"+c}>{c} · {ficha(c).t} →</a>)}</>}
        {f.practicas.map(c=><a key={c.id} href={"#/laboratorio/"+c.id}>Práctica · {c.titulo} · {c.nivel} →</a>)}
        <div className="opcionesLab">
          <a className="boton" href={"#/examen/"+f.id}>Examinarme del bloque</a>
          {f.area==="avance"&&<a href={"#/laboratorio/avanzado/"+f.id}>Simular con datos reales →</a>}
          <a href={"#/bloque/"+f.id}>Ver fichas →</a>
        </div>
      </div>
    </details>)}
    <p className="nota">En cada pregunta cuenta la última respuesta de examen, incluidos los blancos. A partir de cinco preguntas distintas, menos del 60 % indica «Reforzar», del 60 % a menos del 80 % indica «En progreso» y desde el 80 % indica «Fortaleza». Es una orientación. La lectura y la autoevaluación no modifican la nota.</p>
  </section>;
}

export default function Progreso({estado,banco}){
  const d=useMemo(()=>diagnostico(estado,banco,hoyISO()),[estado,banco]);
  const indice=useMemo(()=>indiceTest(banco),[banco]);
  const practicas=d.filas.flatMap(f=>f.practicas),dominadas=practicas.filter(p=>p.nivel==="Dominado");
  const aplicados=d.casos.filter(c=>c.h),suma=aplicados.reduce((s,c)=>s+c.h.mejor,0);
  return <main className="envoltorio laboratorio evaluacion">
    <div className="lineaLab">
      <div><p className="eyebrow">Balance de aprendizaje · {fechaBreve(Date.now())}</p><h1 className="titular">Mi progreso</h1></div>
      <a href="#/examen" className="boton">{estado.examenes?.[0]?.fin===null?"Continuar examen":"Preparar examen"} →</a>
    </div>
    <div className="enlacesCampus">
      <a href="#/diagnostico">{estado.aula?.prueba?.fin?"Diagnóstico · Ver recomendaciones":estado.aula?.prueba?"Continuar diagnóstico":"Obtén tu primer diagnóstico"}</a>
      <a href="#/laboratorio/integradores">Integradores · {Object.values(estado.integradores||{}).filter(r=>r.historial.length).length}/4 casos evaluados</a>
      <a href="#/laboratorio/tfg">TFG · Calendario y entregas</a>
      <a href="#/desarrollo">Desarrollo · {estado.aula?.escrito?.fin?"Ver autoevaluación":estado.aula?.escrito?"Retomar borrador":"Elegir materia"}</a>
    </div>
    <div className="indicadoresEx">{[
      ["Fichas leídas",d.leidas+" / "+TEMAS.length,"#/plan"],
      ["Última nota de test",d.notas.length?notaTexto(d.notas[0].nota)+" / 10":"Sin examen","#/examen"],
      ["Prácticas dominadas",dominadas.length+" / "+practicas.length,"#/laboratorio"],
      ["Datos reales · mejor suma",suma+" / "+4*d.casos.length,"#/laboratorio/datos"],
    ].map(([label,value,url])=><a key={label} href={url}>{label}<strong>{value}</strong></a>)}</div>
    <section className="panelLab">
      <div className="lineaLab"><h2>Recorridos profesionales</h2><a href="#/recorridos">Ver recorridos →</a></div>
      <p>Los aciertos técnicos se cuentan en el primer intento. Las rúbricas de informe y defensa se consultan por separado.</p>
      {Object.entries(estado.recorridos||{}).map(([id,r])=>{
        const notas=balance(id,r),base=notas.slice(0,4);
        return <p key={id}><a href={"#/recorridos/"+id}>{nombres[id]} · {situacion(r).paso} →</a>
          {base.length>0&&<><br/>Aciertos · {base.reduce((s,n)=>s+n.aciertos,0)}/{4*base.length} · Pistas · {base.filter(n=>n.pista).length} · Refuerzos pendientes · {notas.filter(n=>n.pendiente).length}</>}
          {notas[4]&&<> · Caso nuevo · {notas[4].aciertos}/4</>}</p>;
      })}
    </section>
    <BalanceMensual estado={estado}/>
    <ResumenCompetencias estado={estado}/>
    <ResumenRefuerzo refuerzo={estado.refuerzo}/>
    <Consejo datos={d}/>
    <Evolucion datos={d}/>
    <Bloques filas={d.filas}/>
    <section className="panelLab"><h2>Casos con datos reales</h2>
      <p>Has intentado {aplicados.length} de {d.casos.length}. La mejor puntuación de cada caso se cuenta una sola vez.</p>
      <div className="entregas">{d.casos.map(c=><a key={c.id} href={"#/laboratorio/datos/"+c.id}>
        <span><b>{c.titulo}</b><small>{c.fuente}{c.h&&` · Último resultado ${c.h.ultimo}/4 · Intentos ${c.h.intentos}`}</small></span>
        <strong>{c.h?c.h.mejor+" / 4":"—"} →</strong>
      </a>)}</div>
    </section>
    <section className="panelLab"><h2>Especialización aplicada</h2>
      <p>Tres cálculos y una pregunta de interpretación por caso. Los ensayos con la solución abierta quedan fuera de la nota.</p>
      <div className="entregas">{BLOQUES.filter(b=>b.area==="avance").map(b=>{
        const h=estado.avanzados?.[b.id];
        return <a key={b.id} href={"#/laboratorio/avanzado/"+b.id}><span>{b.nombre}<small>{h?`Último resultado ${h.ultimo}/4 · ${h.intentos} intentos`:"Sin intentos"}</small></span><strong>{h?h.mejor+" / 4":"—"} →</strong></a>;
      })}</div></section>
    <Historial lista={d.terminados} indice={indice}/>
    <p className="nota">Este panel usa los datos de este navegador y hasta 60 intentos de examen. Para llevarlos a otro dispositivo, usa «Exportar progreso» e «Importar progreso» en <a href="#/ajustes">Preferencias</a>.</p>
  </main>;
}
