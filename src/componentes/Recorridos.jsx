import React,{useEffect,useRef,useState} from "react";
import {casosRecorridos,nombres,capital,laborales,presupuesto} from "../casosRecorridos.js";
import {refuerzoDe,ids,criterioEscrito,criterioDefensa,blanco,empezar,avanzar,situacion,resultados,completo,revisado,balance,informe,disponible} from "../recorridos.js";
import {hoyISO,sumarDias} from "../repaso.js";
import {fechaES} from "../tfg.js";
import {replica} from "../replicaRecorridos.js";
import {Descargar,Lineas} from "./Controles.jsx";
import {Replica} from "./Seminario.jsx";
import Oral from "./Oral.jsx";
import "./recorridos.css";

const raiz="#/recorridos";
const numero=(n,d=4)=>typeof n==="number"?n.toLocaleString("es-ES",{maximumFractionDigits:d}):n;
const rotulo=i=>i===4?"Segunda prueba":"Semana "+(i+1);
const perfil={
  cierre:["Empleo y rentas","¿Pueden subir a la vez el coste por hora y la productividad? Lleva dos ediciones del PIB desde el primer control hasta una nota para dirección.","INE · CNTR"],
  consejo:["Finanzas y operaciones","Una fábrica vende más y se queda sin caja. Decide si puede automatizar la producción cuando caen los pedidos y sube el dólar.","Empresa simulada"]
};
function Tabla({filas,titulo}){
  return <div className="recTabla" tabIndex={0} role="region" aria-label={titulo}>
    <table><caption>{titulo}</caption><thead><tr>{filas[0].map((v,i)=><th key={i} scope="col">{v}</th>)}</tr></thead>
    <tbody>{filas.slice(1).map(([k,...vs],i)=><tr key={i}><th scope="row">{k}</th>{vs.map((v,j)=><td key={j}>{numero(v,6)}</td>)}</tr>)}</tbody></table>
  </div>;
}
function Catalogo({registros}){
  return <>
    <p className="selloCampus">Práctica transversal · Nivel avanzado</p>
    <h1 className="titular">Recorridos profesionales</h1>
    <p className="lede">Cuatro semanas para tomar una decisión y defenderla. Siete días después, resuelve un caso distinto sin pistas.</p>
    <div className="tribCasos">{ids.map((k,i)=>{
      const r=registros[k],s=r&&situacion(r);
      return <a key={k} href={raiz+"/"+k}>
        <span className="selloCampus">0{i+1} · {perfil[k][0]}</span>
        <h2>{nombres[k]}</h2><p>{perfil[k][1]}</p>
        <ol>{casosRecorridos[k].slice(0,4).map(c=><li key={c.titulo}>{c.titulo}</li>)}</ol>
        <div className="mmFila">{s?s.paso:perfil[k][2]} →</div>
      </a>;
    })}</div>
    <h2>Qué se evalúa</h2>
    <p>En cada etapa quedan registrados tres cálculos, un control conceptual, tu confianza y el uso de pistas. Si algo falla, resuelves un ejercicio breve antes de continuar. La revisión escrita y la defensa tienen rúbricas independientes. Nunca sustituyen los controles técnicos.</p>
    <p>Cuenta con 60–90 minutos por semana. Avanza a tu ritmo. El calendario usa la fecha local y el plazo de siete días empieza al cerrar la cuarta entrega.</p>
  </>;
}

function Sensibilidad({id,i,c}){
  const [valor,cambiar]=useState(id==="cierre"?0:i===1?25:c.tabla[3][1]);
  if(id==="consejo"&&i===1){
    const a=presupuesto(0),b=presupuesto(valor);
    return <section className="recEnsayo"><h3>¿Cuánto crédito habría hecho falta?</h3>
      <label>Retraso del cobro en miles de euros · {valor}
        <input type="range" min="0" max="30" value={valor} onChange={e=>cambiar(+e.target.value)}/></label>
      <Lineas a={a.saldos} b={b.saldos} eje={["S1","S2","S3","S4"]} leyenda={["Caja prevista","Caja con retraso"]}/>
      <p>Saldo antes de financiación · Línea necesaria para mantener 20 de reserva <b>{b.linea} mil €</b>.</p>
    </section>;
  }
  if(i<3)return null;
  const esCN=id==="cierre",f=c.tabla.map(f=>f[1]);
  const v=esCN?laborales(c.tabla.slice(1).map(([,d1,horasAsa,horas,volumen])=>({d1,horasAsa,horas,volumen})),valor):
    capital(f[1]+f[2],valor,f[4],f[5],f[6]);
  return <section className="recEnsayo"><h3>Prueba otro supuesto</h3>
    <label>{esCN?"Revisión de horas totales del último trimestre (%)":"Flujo anual (miles de €)"} · {numero(valor)}
      <input type="range" min={esCN?-2:20} max={esCN?2:75} step={esCN?0.1:1} value={valor} onChange={e=>cambiar(+e.target.value)}/></label>
    <p>{esCN?"Sin alterar las horas asalariadas, la productividad varía un "+numero(v[1])+" % y el CLU horario un "+numero(v[2])+" %.":
      "VAN de "+numero(v[0],2)+" mil €. "+(v[0]>=0?"Cubre el coste de capital. ":"Destruye valor. ")+"La línea "+(v[2]<=f[7]?"cubre":"no cubre")+" la necesidad inicial de caja."}</p>
  </section>;
}

function Entrega({c,e,i,poner}){
  const [ocupado,bloquear]=useState(false);
  const listo=completo(c,e);
  return <section className="panelLab">
    <h2>Tu primera respuesta</h2>
    <p>Admite coma o punto decimal, sin unidades ni separador de miles. Redondea solo al final a dos o más decimales. Tolerancia ±0,005.</p>
    {c.preguntas.map((p,j)=><label className="tribDato" key={p}>{p}
      <input type="text" maxLength={28} autoComplete="off" value={e.valores[j]}
        onChange={ev=>poner("valores",e.valores.map((v,k)=>k===j?ev.target.value:v))}/>
    </label>)}
    <fieldset><legend>{c.control}</legend>{c.opciones.map((op,j)=><label key={op} className="recRadio">
      <input type="radio" name="control" checked={e.opcion===j} onChange={()=>poner("opcion",j)}/>{op}
    </label>)}</fieldset>
    {i<4&&(e.pista?<p className="recPista">Pista consultada · {c.pista}</p>:<button className="botonMini" onClick={()=>poner("pista")}>Pedir una pista · Se registrará</button>)}
    <label className="tribDato">Confianza en tu respuesta · 0 a 100 %
      <input type="text" inputMode="numeric" maxLength={3} value={e.confianza} onChange={ev=>poner("confianza",ev.target.value)}/>
    </label>
    <label>{c.escribir}<textarea rows={c.defensa?9:4} maxLength={2400} value={e.texto} onChange={ev=>poner("texto",ev.target.value)}/></label>
    <small>{e.texto.length} / 2400 caracteres</small>
    {c.defensa&&<>
      <h2>Defiende tu decisión</h2>
      <p>Responde en dos minutos o por escrito. Descarga la grabación opcional antes de entregar o salir. Solo se conserva en esta pantalla.</p>
      <Oral visible bloquear={bloquear} ficha={{pregunta:c.defensa}} tribunal={valor=>poner("oral",valor)}/>
      <label>{e.oral?"Exposición completada · Notas opcionales":"Alternativa escrita a la exposición"}
        <textarea rows={4} maxLength={1200} value={e.replica} onChange={ev=>poner("replica",ev.target.value)}/></label>
    </>}
    <p>{listo?"Al entregar se fija tu primera respuesta. Después podrás corregirla por escrito.":"Completa los tres números, el control, la confianza entera y la interpretación"+(c.defensa?" y termina la defensa oral o escrita":"")+"."}</p>
    <button className="cta" disabled={ocupado||!listo} onClick={()=>poner("enviar")}>Entregar y ver corrección</button>
  </section>;
}

function Revision({id,i,c,e,poner}){
  const bien=resultados(c,e),n=bien.filter(Boolean).length;
  const [aviso,avisar]=useState(false);
  const criterios=c.defensa?[...criterioEscrito,...criterioDefensa]:criterioEscrito;
  const pendiente=n<4&&!e.superado,rescate=pendiente?refuerzoDe(id,i,e):null;
  return <>
    <section className="panelLab">
      <p className="selloCampus">Primer intento · {fechaES(e.envio)}</p>
      <h2>{n} de 4 controles correctos</h2>
      <p>Confianza declarada · {e.confianza} % · {i===4?"Prueba sin pistas":e.pista?"Con pista":"Sin pista"}</p>
      {c.preguntas.map((p,j)=><div className="tribSol" key={p}>
        <b>{bien[j]?"Correcto":"Revisar"} · {p}</b>
        <p>Tu respuesta · {e.valores[j]} / Referencia · {numero(c.metas[j],6)}</p>{c.metodo[j]}
      </div>)}
      <p><b>{bien[3]?"Control superado":"Revisa el concepto"} · {c.control}</b></p>
      {!bien[3]&&<p>Elegiste «{c.opciones[e.opcion]}».</p>}
      <p>Respuesta de referencia · {c.opciones[c.correcta]}</p>
      <div className="tribTexto">{e.texto}</div>
      <p>{c.modelo}</p>
      {c.defensa&&<><h3>Objeción de dirección</h3><p>{c.defensa}</p>
        <div className="tribTexto">{e.oral?"Exposición completada. ":""}{e.replica}</div><p>{c.replica}</p></>}
    </section>
    {pendiente?<section className="panelLab recAlerta">
      <h2>Refuerzo pendiente</h2>
      <p>Resuelve este control antes de continuar. El primer intento se conserva.</p>
      <label>{rescate[0]}<input type="text" maxLength={28} value={e.refuerzo} onChange={ev=>{avisar(false);poner("refuerzo",ev.target.value);}}/></label>
      <button className="cta" onClick={()=>{avisar(true);poner("comprobar");}}>Comprobar el refuerzo</button>
      {aviso&&<p role="status">Revisa la cifra y escribe solo el número. {rescate[2]}</p>}
    </section>:<>
      {e.superado&&<p role="status">Refuerzo superado · Intentos {e.intentos}</p>}
      <section className="panelLab"><h2>Reproducción y contraste</h2>
        <Replica nombre={id+"-"+(i+1)} archivos={replica(id,i)} bloque={null}/>
        <Sensibilidad id={id} i={i} c={c}/>
      </section>
      <section className="panelLab">
        <h2>Revisión y autoevaluación</h2>
        {e.cierre?<div className="tribTexto">{e.revision}</div>:<label>{id==="cierre"&&i===1?"Reproduce la descomposición. Anota el lenguaje, el residuo antes de redondear y tu interpretación.":"¿Qué mantienes o rectificas después del contraste? Cita el control que lo justifica."}
          <textarea maxLength={1200} rows={4} value={e.revision} onChange={ev=>poner("revision",ev.target.value)}/></label>}
        <p>0 · Ausente. 1 · Parcial. 2 · Justificado con evidencia.</p>
        {criterios.map((q,j)=><fieldset key={q} disabled={!!e.cierre}>
          <legend>{j<2?"Informe":"Defensa"} · {q}</legend>
          <div className="tribOpciones">{[0,1,2].map(n=><label key={n}>
            <input type="radio" name={"escala-"+i+"-"+j} checked={e.rubrica[j]===n}
              onChange={()=>poner("rubrica",e.rubrica.map((x,k)=>k===j?n:x))}/>{n}
          </label>)}</div>
        </fieldset>)}
        {e.cierre?<p>Entrega cerrada el {fechaES(e.cierre)}</p>:<>
          {i===3&&<p>Al cerrar esta entrega se programará un caso nuevo para dentro de siete días.</p>}
          <button className="cta" disabled={!revisado(c,e)} onClick={()=>poner("cerrar")}>{i===4?"Finalizar recorrido":i===3?"Cerrar informe y programar la prueba":"Cerrar semana y continuar"}</button>
        </>}
      </section>
    </>}
  </>;
}

function Expediente({id,r}){
  const notas=balance(id,r);
  if(!notas.length)return null;
  const filas=[["Entrega","Aciertos","Confianza","Pista","Refuerzo","Escrito","Defensa"],...notas.map((s,i)=>[rotulo(i),s.aciertos+"/4",s.confianza+" %",s.pista?"Sí":"No",s.pendiente?"Pendiente":s.intentos?"Superado":"—",s.escrito==null?"—":s.escrito+"/4",s.defensa==null?"—":s.defensa+"/4"])];
  const controles=[["Entrega","Control","Respuesta","Referencia","Correcto"],...notas.flatMap((s,i)=>{
    const c=casosRecorridos[id][i],e=r.etapas[i],bien=resultados(c,e);
    return [...c.preguntas,c.control].map((p,j)=>[rotulo(i),p,j<3?Number(e.valores[j].trim().replace("−","-").replace(",",".")):c.opciones[e.opcion],j<3?c.metas[j]:c.opciones[c.correcta],bien[j]?"Sí":"No"]);
  })];
  const texto=informe(id,r);
  return <section className="panelLab">
    <h2>Registro de resultados</h2>
    <Tabla filas={filas} titulo="Aciertos del primer intento y rúbricas independientes"/>
    {notas.length===5&&<p>En la semana 4 acertaste {notas[3].aciertos}/4 y en el caso nuevo {notas[4].aciertos}/4. Compara tus dos decisiones y la confianza que declaraste. Son dos casos distintos y una única repetición.</p>}
    <div className="enlacesCampus">
      <a download={"informe-"+id+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto.toWellFormed?.()??texto)}>Descargar informe y revisión ↓</a>
      <Descargar nombre={"controles-"+id} filas={controles}>Tabla de controles ↓</Descargar>
      <Descargar nombre={"resultados-"+id} filas={filas}>Resultados ↓</Descargar>
    </div>
  </section>;
}
function Ruta({id,r,guardar}){
  const [hoy,fecha]=useState(hoyISO),[elegida,elegir]=useState(null);
  const titulo=useRef(null);
  useEffect(()=>{
    const actualizar=()=>fecha(hoyISO());
    const reloj=setInterval(actualizar,30000);
    window.addEventListener("focus",actualizar);
    return ()=>{clearInterval(reloj);window.removeEventListener("focus",actualizar);};
  },[]);
  const s=r&&situacion(r,hoy),casos=casosRecorridos[id];
  const ir=i=>{elegir(i);requestAnimationFrame(()=>titulo.current?.focus());};
  const i=elegida??s?.indice??0,c=casos[i],e=r?.etapas[i]||blanco();
  const poner=(campo,valor)=>{
    const nuevo=avanzar(id,r,{i,campo,valor});
    if(nuevo===r)return;
    guardar(nuevo);
    if(campo==="cerrar")ir(null);
    if(campo==="enviar")ir(i);
  };
  return <>
    <p className="selloCampus">{perfil[id][0]} · {perfil[id][2]}</p>
    <h1 className="titular">{nombres[id]}</h1>
    <p className="lede">{perfil[id][1]}</p>
    {!r?<section className="panelLab">
      <h2>Plan de cuatro semanas</h2>
      <ol>{casos.slice(0,4).map(f=><li key={f.titulo}>{f.titulo}</li>)}</ol>
      <p>Dedica entre 60 y 90 minutos por semana. Los plazos son orientativos. Guarda una frase de interpretación antes de ver cada solución. El último informe incluye una defensa de dos minutos o una réplica escrita.</p>
      <p>El progreso se guarda en este navegador. Siete días después del cierre recibirás un caso nuevo en la portada.</p>
      <button className="cta" onClick={()=>{guardar(empezar());ir(null);}}>Empezar el recorrido</button>
    </section>:<>
      <nav className="recPasos" aria-label="Calendario del recorrido">{casos.map((v,j)=>{
        const fecha=j<4?sumarDias(r.inicio,7*(j+1)-1):disponible(r);
        const cerrada=r.etapas[j]?.cierre;
        return <button key={j} disabled={j>s.indice} aria-current={j===i&&!(elegida===null&&(s.espera||s.fin))?"step":undefined} onClick={()=>ir(j)}>
          <b>{rotulo(j)}</b><span>{cerrada?"✓ Cerrada":fecha?fechaES(fecha):"+7 días"}</span>
        </button>;
      })}</nav>
      <div tabIndex={-1} ref={titulo} className="recAncla">
        {elegida===null&&(s.espera||s.fin)?<section className="panelLab recFinal">
          <h2>{s.fin?"Recorrido completado":"Informe y defensa entregados"}</h2>
          <p>{s.fin?"Puedes volver a consultar las cinco entregas y descargar tu informe.":"El nuevo caso se abrirá el "+fechaES(disponible(r))+". Puedes consultar tus entregas anteriores en el calendario."}</p>
        </section>:<div key={i}>
          {elegida!==null&&e.cierre&&<button className="botonMini" onClick={()=>ir(null)}>Volver al punto actual →</button>}
          <p className="selloCampus">{rotulo(i)} · {e.cierre?"Entrega cerrada":e.envio?"Revisión":i===4?"Sin pistas":"Encargo"}</p>
          <h2>{c.titulo}</h2>
          <p>{c.encargo}</p>
          <Tabla filas={c.tabla} titulo={c.fuente}/>
          {id==="cierre"&&<p className="recFuentes">Tablas del INE · {[67822,67825,67827].map(k=><a key={k} href={"https://www.ine.es/jaxiT3/Tabla.htm?t="+k} target="_blank" rel="noreferrer">{k} ↗ </a>)} · El ejercicio conserva el corte indicado.</p>}
          <div className="enlacesCampus"><Descargar nombre={id+"-datos-"+(i+1)} filas={c.tabla}>Datos del caso ↓</Descargar>
            {c.enlaces.map(([url,t])=><a href={url} key={url}>{t} →</a>)}</div>
          {e.envio?<Revision {...{id,i,c,e,poner}}/>:<Entrega {...{i,c,e,poner}}/>}
        </div>}
      </div>
      <Expediente id={id} r={r}/>
    </>}
  </>;
}
export default function Recorridos({id,registros={},guardar}){
  return <main className="envoltorio laboratorio datos mmCierre tribunal recorridos">
    <div className="lineaLab"><a href={id?raiz:"#/laboratorio"}>← {id?"Recorridos profesionales":"Laboratorio"}</a><a href="#/trabajos">Mis trabajos →</a></div>
    {id?<Ruta key={id} id={id} r={registros[id]} guardar={r=>guardar(id,r)}/>:<Catalogo registros={registros}/>}
  </main>;
}
