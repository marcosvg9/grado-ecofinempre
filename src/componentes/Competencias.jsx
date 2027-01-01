import React,{useState} from "react";
import {Huella} from "./RadarCampus.jsx";
import {mapa,siguientePaso} from "../competencias.js";
import {hoyISO} from "../repaso.js";
import {Icono} from "./Navegacion.jsx";

const ejes=[
  ["estudiada","Estudiadas","Marcadas al terminar la lectura"],
  ["aplicada","Aplicadas","Dos casos distintos resueltos"],
  ["retenida","Retenidas","Dos preguntas con repaso a largo plazo"]
];
const fecha=iso=>iso.split("-").reverse().join("/");

function Cifras({datos,breve}){
  return <div className="cifrasMapa">{ejes.map(([k,t,d])=>
    <div key={k} data-eje={k}>
      <span>{t}</span>
      <strong>{datos[k]} <small>/ {datos.total}</small></strong>
      <div className="barraMapa" aria-hidden="true"><i style={{width:100*datos[k]/datos.total+"%"}}/></div>
      {!breve&&<small>{d}</small>}
    </div>)}</div>;
}

export function ResumenCompetencias({estado}){
  const datos=mapa(estado);
  return <section className="resumenMapa">
    <div className="estadoCaso"><h2>Dominio por competencias</h2><a href="#/competencias">Abrir mapa →</a></div>
    <Cifras datos={datos} breve/>
  </section>;
}

function Criterios(){
  return <details className="criteriosMapa">
    <summary>Cómo se cuenta cada ficha</summary>
    <p>Los tres indicadores son independientes. Una ficha puede aparecer en varios. Cada ficha tiene una competencia principal y se cuenta una sola vez por indicador.</p>
    <p><b>Estudiada.</b> Has pulsado «Marcar como estudiada» al final de la ficha.</p>
    <p><b>Aplicada.</b> Has comprobado todos los cálculos de al menos dos de los tres casos de la ficha sin abrir la solución durante esos intentos. Puedes usar pistas. Repetir el mismo caso solo cuenta una vez. Los borradores antiguos por sí solos no cuentan.</p>
    <p><b>Retenida.</b> En dos preguntas tipo test distintas has superado el intervalo de 21 días del repaso espaciado. La secuencia de aciertos más corta abarca 31 días. Una pregunta deja de contar si vence, la fallas o queda en revisión en «Mis errores». Los reintentos inmediatos y las respuestas abiertas no adelantan este indicador.</p>
    <p>Son señales de aprendizaje para organizar tu estudio. No cambian tus notas ni certifican el dominio profesional.</p>
  </details>;
}

function Propuesta({filas}){
  const paso=siguientePaso(filas);
  if(!paso)return <p className="propuestaMapa">Todo al día. Puedes practicar con un <a href="#/proyectos">proyecto profesional →</a></p>;
  return <a className="propuestaMapa" href={paso.url}>
    <span><small>Siguiente paso · {paso.tema.codigo}</small><b>{paso.accion}</b>{paso.tema.t}</span>
    <Icono id="ir" tam={24}/>
  </a>;
}

function Lista({datos}){
  const [filtro,elegir]=useState("todo"),[texto,buscar]=useState("");
  const normalizar=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const filas=datos.filas.filter(f=>(filtro==="todo"||filtro==="aplicar"&&f.estudiada&&!f.aplicada||
    filtro==="hoy"&&(f.vencidas||f.nuevas)||filtro==="retener"&&f.aplicada&&!f.retenida||
    filtro==="completas"&&f.estudiada&&f.aplicada&&f.retenida)&&
    normalizar(f.tema.codigo+" "+f.tema.t+" "+f.tema.bloqueNombre).includes(normalizar(texto.trim())));
  return <section className="listaMapa">
    <div className="filtrosMapa">
      <input type="search" aria-label="Buscar ficha o bloque" placeholder="Buscar ficha o bloque" value={texto} onChange={e=>buscar(e.target.value)}/>
      <select aria-label="Filtrar por evidencia" value={filtro} onChange={e=>elegir(e.target.value)}>
        <option value="todo">Todas las fichas</option>
        <option value="aplicar">Estudiadas sin aplicar</option>
        <option value="hoy">Con repaso disponible</option>
        <option value="retener">Aplicadas sin retención</option>
        <option value="completas">Con las tres evidencias</option>
      </select>
    </div>
    <p role="status">{filas.length?`${filas.length} de ${datos.total} fichas`:"Ninguna ficha coincide. Prueba otro filtro o cambia la búsqueda."}</p>
    {filas.map(({tema:t,estudiada,casos,retenidas,vencidas,nuevas,proxima,pendientes})=>
      <article key={t.codigo}>
        <small>{t.codigo} · {t.bloqueNombre}</small>
        <h2><a href={"#/ficha/"+t.codigo}>{t.t}</a></h2>
        <div className="marcasMapa">
          <span data-ok={estudiada}>{estudiada?"✓ Estudiada":"Sin marcar"}</span>
          <span data-ok={casos>=2}>{casos>=2?"✓ Aplicada · ":""}{casos}/3 casos</span>
          <span data-ok={retenidas>=2}>{retenidas>=2?"✓ Retenida":`Retención · ${retenidas}/2`}</span>
        </div>
        {!!pendientes&&<p>{pendientes} en revisión en <a href="#/refuerzo">Mis errores</a>.</p>}
        <div className="accionesMapa">
          <a href={"#/mapa/"+t.codigo}>Ver conexiones</a>
          <a href={"#/practicar/"+t.codigo}>Resolver casos →</a>
          {vencidas+nuevas>0?<a href={"#/repaso/"+t.codigo}>Repasar test ({vencidas+nuevas}) →</a>:
           <small>{proxima?"Próximo repaso · "+fecha(proxima):"Marca la ficha para activar el repaso."}</small>}
        </div>
      </article>)}
  </section>;
}

export default function Competencias({estado,grupo}){
  const datos=mapa(estado,hoyISO());
  const seleccion=datos.grupos.find(c=>c.id===grupo);
  const foco=seleccion||datos;
  return <main className="envoltorio mapaCompetencias">
    {seleccion?<a className="volverMapa" href="#/competencias">← Todas las competencias</a>:<p className="selloCampus">Mi progreso · {datos.grupos.length} competencias</p>}
    <h1 className="titular">{seleccion?.nombre||"Mapa de competencias"}</h1>
    <p className="lede">{seleccion?.objetivo||"Compara lo que has estudiado con lo que sabes aplicar y lo que recuerdas semanas después."}</p>
    <Cifras datos={foco}/>
    <Criterios/>
    {seleccion&&<section className="detalleCasos"><h2>Práctica por ficha</h2>
      <p>Un cuadro por ficha, en orden de temario. Abre cualquiera para practicar. Cada caso distinto resuelto sin consultar la solución suma una unidad.</p>
      <Huella grupo={seleccion}/>
    </section>}
    <Propuesta filas={foco.filas}/>
    {seleccion?<Lista datos={seleccion}/>:<section className="gruposMapa">
      <h2>Explora tus competencias</h2>
      {datos.grupos.map((c,i)=><a key={c.id} href={"#/competencias/"+c.id}>
        <span className="ordinalMapa">{String(i+1).padStart(2,"0")}</span>
        <span className="nombreMapa"><b>{c.nombre}</b><small>{c.objetivo}</small></span>
        <Cifras datos={c} breve/>
        <Icono id="mas"/>
      </a>)}
    </section>}
    <a className="volverMapa" href="#/progreso">Ver mi progreso →</a>
  </main>;
}
