import React,{useState} from "react";
import {codigos,episodios,tiempo} from "../multimedia.js";
import {limiteListas,ordenar,retomar,tiempoPendiente} from "../podcast.js";
import guiones from "../datos/guiones.js";

export default function Listas({podcast,configurar,medios,escuchar}){
  const listas=podcast?.listas||[];
  const [indice,elegir]=useState(0),[nombre,nombrar]=useState(""),[aviso,avisar]=useState("");
  const actual=listas[indice],pistas=actual?.pistas||[],seguir=retomar(pistas,medios);
  function crear(e){
    e.preventDefault();
    const texto=nombre.trim();
    if(!texto||listas.some(l=>l.nombre.toLowerCase()===texto.toLowerCase()))return avisar("Elige otro nombre para la lista.");
    configurar({listas:[...listas,{nombre:texto,pistas:[]}]});
    elegir(listas.length);nombrar("");avisar("Lista creada. Añade tu primer episodio.");
  }
  function editar(nuevas,mensaje){
    configurar({listas:listas.map((l,i)=>indice===i?{...l,pistas:nuevas}:l)});
    avisar(mensaje);
  }
  return <section className="mmListas">
    <div className="mmPapel">
      <h2>Mis listas</h2>
      <p>Combina temporadas y ordena los episodios. Las listas se guardan en este navegador y viajan en tu copia de progreso.</p>
      {listas.length<limiteListas&&<form onSubmit={crear} className="mmFila">
        <input aria-label="Nombre de la nueva lista" placeholder="Ej. Camino al trabajo" value={nombre} maxLength={48} onChange={e=>nombrar(e.target.value)}/>
        <button className="mmAccion" disabled={!nombre.trim()}>Crear lista</button>
      </form>}
      <p role="status">{aviso}</p>
      {actual&&<>
        <div className="mmFila">
          <select aria-label="Lista activa" value={indice} onChange={e=>{elegir(+e.target.value);avisar("");}}>
            {listas.map((l,i)=><option value={i} key={l.nombre}>{l.nombre} ({l.pistas.length})</option>)}
          </select>
          <button onClick={()=>{if(window.confirm("¿Eliminar la lista «"+actual.nombre+"»? Conservarás el progreso de los episodios.")){
            configurar({listas:listas.filter((_,i)=>indice!==i)});elegir(0);avisar("Lista eliminada.");
          }}}>Eliminar lista</button>
        </div>
        {seguir&&<div className="mmPlayer">
          <small>Hasta el final · {tiempo(tiempoPendiente(pistas,medios,guiones)/(podcast.velocidad||1))} min</small>
          <h2>{episodios[seguir].titulo}</h2>
          <button onClick={()=>escuchar(seguir,pistas,actual.nombre)}>▶ {medios[seguir]?.pos?"Continuar en "+tiempo(medios[seguir].pos):"Escuchar"}</button>
          <small>La cola conserva el orden con el que inicias la escucha.</small>
        </div>}
        <ol>{pistas.map((k,i)=><li key={k}>
          <a href={"#/multimedia/"+k}>{episodios[k].titulo}</a> · {tiempo(guiones[k].duracion)}
          <div className="mmFila">
            <button onClick={()=>escuchar(k,pistas,actual.nombre)}>▶ Desde aquí</button>
            {[-1,1].map(d=><button key={d} disabled={!pistas[i+d]} aria-label={(d<0?"Subir ":"Bajar ")+episodios[k].titulo} onClick={()=>editar(ordenar(pistas,i,d),"Posición "+(i+d+1)+" de "+pistas.length)}>{d<0?"↑":"↓"}</button>)}
            <button aria-label={"Quitar "+episodios[k].titulo} onClick={()=>editar(pistas.filter(x=>x!==k),"Episodio retirado.")}>Quitar</button>
          </div>
        </li>)}</ol>
      </>}
    </div>
    {actual&&<div className="mmPapel"><h2>Añadir episodios</h2>
      {codigos.map(k=><button className="mmSumar" key={k} disabled={pistas.includes(k)} onClick={()=>editar([...pistas,k],"Añadido · "+episodios[k].titulo)}>
        <small>{k} · {tiempo(guiones[k].duracion)} min {guiones[k].lectura?"· Lectura inicial":""}</small>
        {pistas.includes(k)?"✓ ":"＋ "}{episodios[k].titulo}
      </button>)}
    </div>}
  </section>;
}
