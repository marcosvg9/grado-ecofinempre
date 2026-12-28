import React,{useState} from "react";
import {BLOQUES_POR_AREA,TEMAS,NIVELES,AREAS} from "../datos/temario.js";
import {Icono} from "./Navegacion.jsx";

const normalizar=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export function Copias({estado,importar,exportar,reiniciar,guardar}){
  const borradores=new Set(Object.keys(estado.borradores||{}).map(k=>k.split("#")[0]).filter(k=>TEMAS.some(t=>t.codigo===k)));
  const grande=estado.aula?.grande||false;
  return <main className="envoltorio estrecho laboratorio">
    <p className="eyebrow">Este navegador</p><h1 className="titular">Preferencias y progreso</h1>
    <section className="panelLab"><h2>Lectura</h2>
      <label><input type="checkbox" checked={grande} onChange={()=>guardar({grande:!grande})}/> Ampliar el texto de las fichas</label>
    </section>
    <section className="panelLab"><h2>Copia de seguridad</h2>
      <p>El progreso se guarda en este navegador. Exporta una copia para continuar en otro dispositivo. Antes de importar podrás comparar los trabajos que tienen dos versiones y guardar una copia anterior. Las grabaciones de voz se descargan por separado.</p>
      <div className="filaCampus"><button className="cta" onClick={exportar}>Exportar progreso</button>
        <label className="cta suave">Importar progreso<input className="ocultoCampus" type="file" accept=".json,application/json" onChange={e=>{const f=e.target.files?.[0];e.target.value="";if(f)importar(f);}}/></label>
      </div>
    </section>
    <a className="accesoMedios" href="#/trabajos">Mis trabajos · Proyectos, estudios, simulaciones, exámenes integradores y TFG →</a>
    <section className="panelLab"><h2>Borradores de fichas · {borradores.size}</h2>
      {!borradores.size&&<p>Aquí aparecerán tus respuestas escritas y cálculos guardados.</p>}
      <div className="enlacesCampus">{TEMAS.filter(t=>borradores.has(t.codigo)).map(t=><a href={"#/ficha/"+t.codigo} key={t.codigo}>{t.codigo} · {t.t}</a>)}</div>
    </section>
    <details className="panelLab"><summary>Restablecer el progreso</summary><p>Se borrarán los resultados y los borradores locales. Guarda una copia si quieres recuperarlos después.</p><button className="botonMini" onClick={reiniciar}>Empezar de cero</button></details>
  </main>;
}

export default function Plan({estudiados,perfil,area=""}){
  const [nivel,elegir]=useState(0),[vista,cambiar]=useState("Por bloques"),[q,buscar]=useState("");
  const consulta=normalizar(q.trim());
  const temas=TEMAS.filter(t=>(!area||t.area===area)&&(!nivel||t.n===nivel)&&
    (!consulta||normalizar([t.codigo,t.t,t.k,t.b,t.bloqueNombre].join(" ")).includes(consulta)));
  const grupos=vista==="Por nivel"?Object.entries(NIVELES).map(([id,n])=>({
    nombre:n.nombre,desc:n.desc,items:temas.filter(t=>t.n===+id)
  })):BLOQUES_POR_AREA.map(a=>({...a,items:temas.filter(t=>t.area===a.id)}));
  const filas=lista=>lista.map(t=><a key={t.codigo} className="temaCampus" href={"#/ficha/"+t.codigo}>
    <i style={{background:NIVELES[t.n].color}} title={NIVELES[t.n].nombre}/><small>{t.codigo}</small>{t.t}
    <span>{estudiados[t.codigo]?"✓":<Icono id="mas" tam={15}/>}</span></a>);
  return <main className="envoltorio indiceCampus">
    <div className="titFila"><h1 className="titular">Plan de estudios</h1><a href="#/ajustes">Borradores y copias <Icono id="ir" tam={16}/></a></div>
    <div className="recursosPlan">
      {perfil?.activo&&<a href={"#/ruta/"+perfil.activo}>Continuar mi itinerario →</a>}
      <a href="#/laboratorio">Abrir laboratorio →</a>
      <a href="#/laboratorio/datos">Datos reales →</a>
    </div>
    <div className="filtrosCampus">
      <input type="search" placeholder="Buscar tema, idea o fuente…" aria-label="Buscar en el plan" value={q} onChange={e=>buscar(e.target.value)}/>
      <select aria-label="Área" value={area} onChange={e=>{window.location.hash="#/plan"+(e.target.value?"/"+e.target.value:"");}}>
        <option value="">Todas las áreas</option>{AREAS.map(a=><option key={a.id} value={a.id}>{a.nombre}</option>)}
      </select>
      <select aria-label="Nivel" value={nivel} onChange={e=>elegir(+e.target.value)}>
        <option value="0">Todos los niveles</option>{Object.entries(NIVELES).map(([k,v])=><option key={k} value={k}>{v.nombre}</option>)}
      </select>
    </div>
    <div className="filaCampus modosCampus">{["Por bloques","Por nivel","Mapa"].map(v=><button key={v} onClick={()=>cambiar(v)} aria-pressed={vista===v}>{v}</button>)}<span aria-live="polite">{temas.length} fichas</span></div>
    {!temas.length&&<p>Ninguna ficha coincide. Prueba con otra búsqueda o cambia los filtros.</p>}
    {vista==="Mapa"&&<div className="leyendaCampus">{Object.values(NIVELES).map(n=><span key={n.nombre}><i style={{background:n.color}}/>{n.nombre}</span>)}<span>✓ Estudiada</span></div>}
    {grupos.filter(a=>a.items.length).map(a=><section className="grupoCampus" key={a.nombre}>
      <h2>{a.nombre}</h2><p>{a.desc}</p>
      {vista==="Por nivel"?filas(a.items):a.bloques.map(b=>{
        const lista=a.items.filter(t=>t.bloque===b.id);
        if(!lista.length)return null;
        const n=lista.filter(t=>estudiados[t.codigo]).length;
        if(vista==="Mapa")return <div className="mapaCampus" key={b.id}>
          <a href={"#/bloque/"+b.id}>{b.id} · {b.nombre}</a>
          <div>{lista.map(t=><a key={t.codigo} href={"#/ficha/"+t.codigo} data-nivel={t.n} style={{"--nivel":NIVELES[t.n].color}} title={t.codigo+" · "+t.t} aria-label={t.codigo+" · "+t.t+(estudiados[t.codigo]?" · Estudiada":"")}>{estudiados[t.codigo]?"✓":t.codigo.split(".")[1]}</a>)}</div>
        </div>;
        return <details className="bloqueCampus" key={b.id} open={consulta!==""||!!nivel||undefined}>
          <summary><small>{String(b.id).padStart(2,"0")}</small><b>{b.nombre}</b><progress value={n} max={lista.length}/><span>{n} / {lista.length}</span><Icono id="mas" tam={17}/></summary>
          <a className="aBloque" href={"#/bloque/"+b.id}>Abrir bloque y recursos <Icono id="ir" tam={16}/></a>
          {filas(lista)}
        </details>;
      })}
    </section>)}
  </main>;
}
