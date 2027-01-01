import React,{useEffect,useRef,useState} from "react";
import {listarTrabajos,fechaCorta,agrupar,conflictos,combinar} from "../trabajos.js";
import {normalizar} from "../buscar.js";
import {Icono} from "./Navegacion.jsx";

const cantidad=(n,singular,plural=singular+"s")=>n+" "+(n===1?singular:plural);
const grupos=["Todos","En curso","Para revisar","Terminados"];
export default function Trabajos({estado,exportar}){
  const [filtro,filtrar]=useState("Todos"),[busqueda,buscar]=useState("");
  const trabajos=listarTrabajos(estado);
  const coincidencias=trabajos.filter(t=>normalizar([t.tipo,t.titulo,t.paso,t.temas].join(" ")).includes(normalizar(busqueda.trim())));
  const visibles=coincidencias.filter(t=>filtro==="Todos"||filtro===t.fase);
  return <main className="envoltorio misTrabajos">
    <p className="selloCampus">Espacio personal · En este navegador</p>
    <div className="filaTrabajo"><h1 className="titular">Mis trabajos</h1>
      <a className="cta" href="#/evidencias">Carpeta de evidencias →</a>
      <button className="cta suave" onClick={exportar}>Exportar progreso ↓</button></div>
    <p>Recupera el cuaderno del consejo, talleres de ediciones y SQL, recorridos, especializaciones, proyectos, estudios, simulaciones, exámenes integradores y TFG. Cada trimestre del PIB se guarda por separado.</p>
    {trabajos.length>0?<><div className="filaTrabajo">
      <div className="opcionesTiempo" role="group" aria-label="Estado del trabajo">{grupos.map(g=>
        <button key={g} aria-pressed={g===filtro} onClick={()=>filtrar(g)}>{g} · {coincidencias.filter(t=>g==="Todos"||g===t.fase).length}</button>
      )}</div>
      <input type="search" aria-label="Buscar en mis trabajos" placeholder="Buscar en mis trabajos" value={busqueda} onChange={e=>buscar(e.target.value)}/>
    </div>
    {!visibles.length&&<p role="status">No hay trabajos con esos filtros. <button className="botonMini" onClick={()=>{filtrar("Todos");buscar("");}}>Ver todos</button></p>}
    <div className="listaTrabajos">{visibles.map(t=><a href={t.url} key={t.clave}>
      <div><small>{t.tipo} · {fechaCorta(t.fecha)}</small><h2>{t.titulo}</h2><p>{t.paso}</p></div>
      <span data-fase={t.fase}>{t.fase}</span><Icono id="ir"/>
    </a>)}</div></>:<section className="panelLab"><h2>Empieza tu primer trabajo</h2><p>Al escribir una respuesta o tomar una decisión aparecerá aquí. Si ya tienes una copia, puedes recuperarla en Preferencias.</p></section>}
    <div className="enlacesCampus"><a href="#/especializaciones">Especializaciones →</a><a href="#/recorridos">Recorridos profesionales →</a><a href="#/proyectos">Proyectos profesionales →</a><a href="#/laboratorio/investigacion">Investigación →</a>
      <a href="#/laboratorio/simulaciones">Simulaciones →</a><a href="#/laboratorio/integradores">Integradores →</a>
      <a href="#/laboratorio/tfg">Trabajos de fin de grado →</a><a href="#/ajustes">Borradores e importación →</a></div>
    <p className="nota">Última edición en hora local. Solo se recuperan los borradores antiguos que sigan disponibles en esta pestaña. Las versiones antiguas pueden carecer de fecha. «Terminados» indica que has completado la actividad, con independencia de la nota.</p>
  </main>;
}

function Comparacion({fila,dato}){
  const resumen=dato.etapas?.at(-1)??dato.actual??dato.historial?.[0]??dato;
  const texto=(dato["ed-nota"]&&JSON.parse(dato["ed-nota"]).nota)||dato["ed-sql-titulo"]||resumen.texto||resumen.nota||resumen.motivo||resumen.informe||resumen.notas?.find(Boolean)||Object.entries(resumen).find(([k,v])=>k.includes("-nota")&&v)?.[1];
  return <div><b>{fechaCorta(fila?.fecha)}</b><p>{fila?.paso}</p>
    {typeof texto==="string"&&<p>{texto.slice(0,200)}</p>}
    <details><summary>Ver todos los campos</summary><pre tabIndex={0}>{JSON.stringify(dato,null,2)}</pre></details>
  </div>;
}
export function RevisarCopia({local,copia,aplicar,cancelar,exportar}){
  const anterior=copia.sesion,archivo=copia.estado;
  const [seleccion,elegir]=useState({});
  const modal=useRef(null);
  useEffect(()=>{
    const d=modal.current;
    d.showModal();
    return ()=>d.close();
  },[]);
  const a=agrupar(local),b=agrupar(archivo),ambos=conflictos(local,archivo);
  const filas=[listarTrabajos(local),listarTrabajos(archivo)];
  const todos=ambos.every(k=>seleccion[k]);
  const resumen=copia.resumen;
  return <dialog className="modalTrabajos" ref={modal} aria-labelledby="tituloCopia" onCancel={e=>{e.preventDefault();cancelar();}}>
    <h2 id="tituloCopia">{anterior?"Borradores de la sesión anterior":"Revisar copia de progreso"}</h2>
    {!anterior&&<>
      <p>El archivo contiene {cantidad(resumen.estudiados,"ficha estudiada","fichas estudiadas")}, {cantidad(resumen.repaso,"pregunta","preguntas")} de repaso, {cantidad(archivo.examenes?.length||0,"examen","exámenes")} tipo test y {cantidad(b.size,"trabajo")}. Entradas inválidas descartadas · {resumen.descartados}.</p>
      <ul>{[...new Set(filas[1].map(t=>t.tipo))].map(tipo=><li key={tipo}>{tipo} · {filas[1].filter(t=>t.tipo===tipo).length}</li>)}</ul>
      <p>Prácticas · {Object.keys(archivo.practicas||{}).length} / Talleres · {Object.keys(archivo.talleres||{}).length} / Simuladores avanzados · {Object.keys(archivo.avanzados||{}).length} / Itinerarios · {Object.keys(archivo.perfil?.resultados||{}).length}</p>
      <p>Se combinarán los trabajos de ambas copias. El resto del progreso se sustituirá por el del archivo, incluidos los tests, el repaso, las notas de fichas, las preferencias, las colecciones, los favoritos y los audios en curso.</p>
      <button className="cta suave" onClick={exportar}>Guardar copia actual antes de importar ↓</button></>}
    <p>{ambos.length? "Hay versiones distintas. Selecciona la que quieras conservar en cada trabajo.":"No hay versiones en conflicto."}</p>
    {ambos.map(k=>{
      const versiones=filas.map(lista=>lista.find(t=>t.clave===k));
      return <fieldset key={k}><legend>{versiones[0]?.titulo||versiones[1]?.titulo||k}</legend>
        <div className="versiones">{["local","archivo"].map((valor,i)=><div key={valor}>
          <label><input type="radio" name={k} checked={seleccion[k]===valor} onChange={()=>elegir({...seleccion,[k]:valor})}/> {i?anterior?"Pestaña anterior":"Archivo":"Este navegador"}</label>
          <Comparacion fila={versiones[i]} dato={(i?b:a).get(k)}/>
        </div>)}</div>
      </fieldset>;
    })}
    <div className="filaTrabajo"><button className="cta suave" onClick={cancelar}>{anterior?"Revisar después":"Cancelar"}</button>
      <button className="cta" disabled={!todos} onClick={()=>aplicar(combinar(local,archivo,seleccion,anterior))}>{anterior?"Conservar selección":"Confirmar importación"}</button></div>
  </dialog>;
}
