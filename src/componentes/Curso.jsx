import React,{useState} from "react";
import {agenda,balanceMes,calendario,prepararCurso,registros} from "../curso.js";
import {hoyISO} from "../repaso.js";
import {Descargar} from "./Controles.jsx";
import {TEMAS} from "../datos/temario.js";

const cantidad=(n,uno,varios)=>n+" "+(n===1?uno:varios);
const fecha=f=>f.split("-").reverse().join("/");
const nombres=new Map(TEMAS.map(t=>[t.codigo,t.t]));
const tituloMes=m=>new Date(m+"-01T12:00:00").toLocaleDateString("es-ES",{month:"long",year:"numeric"});

export function Curso({curso,guardarCurso,estudiados}){
  const hoy=hoyISO();
  const [inicio,fechar]=useState(curso?.inicio||hoy),[ritmo,ajustar]=useState(curso?.ritmo||2);
  const [editando,editar]=useState(!curso);
  const previsto=editando?prepararCurso(estudiados,inicio,ritmo):curso;
  const semanas=calendario(previsto,estudiados);
  const actual=semanas.find(s=>s.hasta>=hoy);
  const completadas=previsto?.codigos.filter(c=>estudiados[c]).length;
  return <section className="planCurso">
    <p className="selloCampus">Calendario personal · Hasta dos semestres</p>
    <h2>Organiza tu curso</h2>
    {editando&&<>
      <p>Elige cuántas fichas puedes trabajar cada semana. Cada semestre reserva diez semanas para temas y dos para repaso y defensa. Si quedan pocas fichas, el plan se acorta.</p>
      <div className="ajusteCurso">
        <label>Primer día<input type="date" min="1000-01-01" max="9998-12-31" value={inicio} onChange={e=>fechar(e.target.value)}/></label>
        <label>Fichas por semana<select value={ritmo} onChange={e=>ajustar(Number(e.target.value))}>{[1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label>
      </div>
      <p>Se eligen las siguientes fichas pendientes en el orden de requisitos de la ruta. Al guardar se fijan las fechas y los temas en tu copia de progreso. Replanificar sustituye el calendario y conserva tus resultados.</p>
      <button className="boton" disabled={!previsto} onClick={()=>{guardarCurso(previsto);editar(false);}}>{curso?"Sustituir calendario":"Guardar calendario"}</button>
      {curso&&<button className="boton" onClick={()=>{editar(false);fechar(curso.inicio);ajustar(curso.ritmo);}}>Cancelar</button>}
    </>}
    {!previsto?<p>{inicio&&TEMAS.every(t=>estudiados[t.codigo])?"Ya has marcado todas las fichas. Practica con el tutor.":"Indica una fecha válida."}</p>:<>
      <p aria-live="polite"><b>{editando?"Vista previa":"Calendario guardado"} · {completadas}/{previsto.codigos.length} {previsto.codigos.length===1?"ficha leída":"fichas leídas"}</b><br/>{fecha(previsto.inicio)} – {fecha(semanas.at(-1).hasta)} · {semanas.length} semanas</p>
      {!editando&&<div className="enlacesCampus">
        <button className="boton" onClick={()=>{fechar(hoy);editar(true);}}>Replanificar</button>
        <a download="curso.ics" href={"data:text/calendar;charset=utf-8,"+encodeURIComponent(agenda(semanas))}>Inicio de cada semana · ICS ↓</a>
        <Descargar nombre="curso" filas={[["semestre","semana","inicio","fin","actividad","fichas","leidas"],...semanas.map(s=>[s.semestre,s.numero,s.desde,s.hasta,s.tipo,s.lista.join(" · "),s.leidas])]}>Plan en CSV ↓</Descargar>
      </div>}
      {actual&&<p><b>{actual.desde>hoy?"Próxima semana de estudio":"Esta semana"} · {actual.tipo}</b> · {actual.lista.join(" · ")}</p>}
      {[1,2].map(n=>{
        const bloque=semanas.filter(s=>s.semestre===n);
        return bloque.length>0&&<details key={n}>
          <summary>Semestre {n} · {fecha(bloque[0].desde)} – {fecha(bloque.at(-1).hasta)}</summary>
          {bloque.map(s=><div key={s.numero} className="semanaCurso" aria-current={actual===s&&s.desde<=hoy?"date":undefined}>
            <strong>Semana {s.numero} · {fecha(s.desde)} · {s.tipo}</strong>
            {s.tipo==="Estudio"?s.lista.map(c=><a key={c} href={"#/ficha/"+c}>{estudiados[c]?"Leída · ":""}{c} · {nombres.get(c)} →</a>):
              <p>{s.tipo==="Repaso"?"Recupera dos ideas sin consultar los apuntes y contrástalas.":"Explica en tres minutos una decisión, una cifra y una limitación."} <a href={"#/reto/"+s.lista.at(-1)}>Practica con la ficha {s.lista.at(-1)} →</a></p>}
          </div>)}
        </details>;
      })}
    </>}
  </section>;
}

export function BalanceMensual({estado}){
  const hoy=hoyISO(),filas=registros(estado,hoy);
  const meses=[...new Set([hoy.slice(0,7),...filas.map(f=>f.fecha.slice(0,7))])].sort().reverse();
  const [eleccion,elegir]=useState("");
  const mes=meses.includes(eleccion)?eleccion:meses[0];
  const b=balanceMes(filas,mes);
  return <section className="panelLab planCurso">
    <div className="lineaLab"><h2>Balance mensual</h2>
      <select aria-label="Mes del balance" value={mes} onChange={e=>elegir(e.target.value)}>{meses.map(m=><option key={m} value={m}>{tituloMes(m)}</option>)}</select>
    </div>
    <p aria-live="polite">{b.dias?<b>{cantidad(b.dias,"día","días")} con registros · {cantidad(b.lecturas,"ficha leída","fichas leídas")} · {cantidad(b.casos,"caso autónomo","casos autónomos")} · {cantidad(b.examenes,"examen terminado","exámenes terminados")}</b>:"No hay actividad registrada este mes."}</p>
    {b.grupos.map(g=><div key={g.id} className="semanaCurso">
      <a href={"#/competencias/"+g.id}>{g.nombre} →</a>
      <span>{cantidad(g.lecturas,"lectura","lecturas")} · {cantidad(g.casos,"caso","casos")}{g.intentos>0&&" · Tutor · "+cantidad(g.autonomos,"acierto","aciertos")+" sin pista en "+cantidad(g.intentos,"intento","intentos")}</span>
    </div>)}
    <p className="nota">Se cuentan las fechas guardadas en este dispositivo. Cada ficha y cada caso conservan una fecha de logro. Al cambiar las marcas puede variar el balance anterior. El historial conserva hasta 60 exámenes y 120 respuestas del tutor, incluidas las guiadas.</p>
    <div className="enlacesCampus">
      {b.dias>0&&<Descargar nombre={"balance-"+mes} filas={[["fecha","actividad","competencia","referencia"],...b.datos.map(f=>[f.fecha,f.tipo,f.id||"",f.ref])]}>Descargar registros del mes ↓</Descargar>}
      <a href="#/ruta">Calendario del curso →</a><a href="#/tutor">Practicar con el tutor →</a>
    </div>
  </section>;
}
