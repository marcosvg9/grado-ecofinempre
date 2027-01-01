import React,{useState,useRef} from "react";
import {catalogo,limiteColecciones,buscarCatalogo,alternarUrl,resumenColeccion} from "../miCampus.js";
import {Icono} from "./Navegacion.jsx";

function Nueva({listas,crear}){
 const [nombre,escribir]=useState("");
 const texto=nombre.trim(),existe=listas.some(l=>l.nombre.toLowerCase()===texto.toLowerCase());
 if(listas.length>=limiteColecciones)return <small>Has llegado al máximo de {limiteColecciones} colecciones.</small>;
 return <form className="nuevaCarpeta" onSubmit={e=>{e.preventDefault();if(texto&&!existe){crear(texto);escribir("");}}}>
  <input aria-label="Nueva colección" maxLength={56} placeholder="Ej. Riesgo bancario" value={nombre} onChange={e=>escribir(e.target.value)}/>
  <button className="cta" disabled={existe||!texto}>Crear</button>{existe&&<small>Ya tienes una colección con ese nombre.</small>}
 </form>;
}
export function Guardar({url,campus,cambiar,compacto=false}){
 const modal=useRef(null);
 const {favoritos,listas}=campus,esFavorito=favoritos.includes(url),tema=catalogo.get(url);
 if(!tema)return null;
 const n=listas.filter(l=>l.urls.includes(url)).length;
 const editar=i=>cambiar({listas:listas.map((l,j)=>j===i?{...l,urls:alternarUrl(l.urls,url)}:l)});
 const favorito=<button type="button" className="guardaRecurso" aria-pressed={esFavorito} onClick={()=>cambiar({favoritos:alternarUrl(favoritos,url)})}>
  <Icono id="marca" tam={17}/>{esFavorito?"En favoritos":"Añadir a favoritos"}</button>;
 return <div className={"filaGuardar"+(compacto?" enFranja":"")}>
  {!compacto&&favorito}
  <button type="button" className="guardaRecurso" data-lleno={esFavorito||n>0} onClick={()=>modal.current.showModal()} aria-haspopup="dialog" aria-label="Guardar en colecciones" title="Guardar en colecciones">
   <Icono id={compacto?"marca":"trabajos"} tam={18}/>{!compacto&&("Colecciones"+(n?" · "+n:""))}
  </button>
  {!compacto&&tema.codigo&&<a href={"#/mapa/"+tema.codigo}><Icono id="red" tam={17}/>Ver conexiones</a>}
  <dialog ref={modal} className="modalCarpeta" aria-label="Guardar recurso">
   <div className="filaTrabajo"><p className="selloCampus">{tema.tipo}</p><button aria-label="Cerrar" type="button" onClick={()=>modal.current.close()}><Icono id="cerrar"/></button></div>
   <h2>{tema.titulo}</h2>{favorito}
   <h3>Mis colecciones</h3>
   {listas.map((l,i)=><label className="listaMarca" key={l.nombre}><input type="checkbox" checked={l.urls.includes(url)} onChange={()=>editar(i)}/>{l.nombre}</label>)}
   <p>Crea una colección para incluir este recurso. Cada cambio se guarda al instante.</p>
   <Nueva listas={listas} crear={nombre=>cambiar({listas:[...listas,{nombre,nota:"",urls:[url]}]})}/>
   <div className="filaTrabajo"><a href="#/colecciones">Abrir colecciones →</a><button type="button" className="cta" onClick={()=>modal.current.close()}>Listo</button></div>
  </dialog>
 </div>;
}

const tipos=[...new Set([...catalogo.values()].map(r=>r.tipo))];
export function Estanteria({campus,cambiar}){
 const {listas,favoritos}=campus;
 const [i,abrir]=useState(-1),[q,buscar]=useState(""),[tipo,filtrar]=useState(""),[n,ver]=useState(6);
 const lista=listas[i]||{nombre:"Favoritos",urls:favoritos,nota:""};
 const editar=datos=>i<0?cambiar({favoritos:datos.urls}):cambiar({listas:listas.map((l,j)=>j===i?{...l,...datos}:l)});
 const poner=url=>editar({urls:alternarUrl(lista.urls,url)});
 const mover=(j,d)=>{const a=[...lista.urls];a.splice(j+d,0,...a.splice(j,1));editar({urls:a});};
 const resultados=buscarCatalogo(q,tipo);
 const base=typeof window!=="undefined"&&window.location.protocol==="https:"?window.location.href.split("#")[0]:"https://marcosvg9.github.io/grado-ecofinempre/";
 return <main className="portadaCampus miBiblioteca">
  <p className="selloCampus">Biblioteca personal</p><h1>Colecciones de investigación</h1>
  <p>Reúne las lecturas, los datos y las prácticas que necesitas para responder a una pregunta. Se guardan en este navegador y en tu copia de progreso.</p>
  <div className="mesaLibros">
   <aside>
    <button aria-pressed={i===-1} onClick={()=>abrir(-1)}><Icono id="marca"/>Favoritos <small>{favoritos.length}</small></button>
    {listas.map((l,j)=><button key={l.nombre} aria-pressed={i===j} onClick={()=>abrir(j)}><Icono id="trabajos"/>{l.nombre}<small>{l.urls.length}</small></button>)}
    <h3>Nueva colección</h3>
    <Nueva listas={listas} crear={nombre=>{cambiar({listas:[...listas,{nombre,nota:"",urls:[]}]});abrir(listas.length);}}/>
   </aside>
   <div><section className="papelLibros">
    <div className="filaTrabajo"><h2>{lista.nombre}</h2>{i>=0&&<button onClick={()=>{
     if(window.confirm("¿Eliminar «"+lista.nombre+"» y su nota? El progreso de los ejercicios se conserva.")){cambiar({listas:listas.filter((_,j)=>i!==j)});abrir(-1);}
    }}>Eliminar colección</button>}</div>
    {i>=0&&<label>Pregunta y notas de investigación<textarea rows="3" maxLength={3000} placeholder="¿Qué hipótesis voy a contrastar?" value={lista.nota} onChange={e=>editar({nota:e.target.value})}/></label>}
    {!lista.urls.length&&<p>Empieza buscando un recurso abajo o usa el marcador de una ficha o laboratorio.</p>}
    {lista.urls.map((u,j)=>{
     const r=catalogo.get(u);
     return <div key={u} className="libroFila"><a href={u}><small>{j+1} · {r.tipo} {r.codigo}</small>{r.titulo}</a>
      <div>{lista.urls.length>1&&<><button aria-label={"Subir "+r.titulo} disabled={j===0} onClick={()=>mover(j,-1)}>↑</button><button aria-label={"Bajar "+r.titulo} disabled={j===lista.urls.length-1} onClick={()=>mover(j,1)}>↓</button></>}
      <button aria-label={"Quitar "+r.titulo} onClick={()=>poner(u)}>Quitar</button></div></div>;
    })}
    {!!lista.urls.length&&<a className="exportaLista" download="coleccion-grado.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(resumenColeccion(lista,base).replace(/[\uD800-\uDFFF]/gu,"�"))}>Descargar índice con notas y enlaces ↓</a>}
   </section>
   <section className="papelLibros"><h2>Añadir a {lista.nombre}</h2>
    <div className="filtrosMapa"><input aria-label="Buscar en el catálogo" type="search" value={q} placeholder="Buscar por título, tema o código" onChange={e=>{buscar(e.target.value);ver(6);}}/>
     <select aria-label="Formato" value={tipo} onChange={e=>{filtrar(e.target.value);ver(6);}}><option value="">Todos los formatos</option>{tipos.map(t=><option key={t}>{t}</option>)}</select></div>
    <p role="status">{resultados.length} recursos encontrados</p>
    {resultados.slice(0,n).map(r=><div key={r.url} className="libroFila"><a href={r.url}><small>{r.tipo} {r.codigo}</small>{r.titulo}</a>
     <button aria-pressed={lista.urls.includes(r.url)} onClick={()=>poner(r.url)}>{lista.urls.includes(r.url)?"✓ Añadido":"+ Añadir"}</button></div>)}
    {resultados.length>n&&<button onClick={()=>ver(n+12)}>Mostrar más</button>}
   </section></div>
  </div>
 </main>;
}
