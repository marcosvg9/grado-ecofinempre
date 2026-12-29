import React,{useState} from "react";
import {listarTrabajos} from "../trabajos.js";
import {campos,csvSeguro,faltan,filas,informe,nueva,seleccion,tablaValida,vacia} from "../evidencias.js";
import {prepararEvidencia} from "../prepararEvidencia.js";
import {analizar} from "../analisisTFG.js";
import {temasTFG} from "../lineasTFG.js";
import {protocolo} from "../calidadTFG.js";
import {hoyISO} from "../repaso.js";
import {fechaES} from "../tfg.js";
import {ArchivoTexto} from "./CalidadTFG.jsx";
import "./evidencias.css";

function Tabla({texto}){
  const [cab,...datos]=filas(texto);
  return <div className="evTabla" tabIndex={0}><table>
    <thead><tr>{cab.map((x,i)=><th key={i} scope="col">{x}</th>)}</tr></thead>
    <tbody>{datos.map((f,i)=><tr key={i}>{f.map((v,j)=>j?<td key={j}>{v}</td>:<th key={j} scope="row">{v}</th>)}</tr>)}</tbody>
  </table></div>;
}

function Anexos({id}){
  const ambos=[analizar(id),analizar(id,true)];
  return <div className="evAnexos">
    <ArchivoTexto nombre={"Protocolo-"+id+".txt"} texto={protocolo(id,temasTFG[id],ambos)}>Protocolo de réplica ↓</ArchivoTexto>
    {ambos.map((a,i)=><div key={i}><strong>{i?"Alternativa":"Principal"}</strong>
      {["csv","R","py"].map(ext=><ArchivoTexto key={ext} nombre={"TFG-"+id+(i?"-alternativa":"-principal")+"."+ext} texto={a.archivos[ext]}>{ext==="py"?"Python":ext.toUpperCase()} ↓</ArchivoTexto>)}
    </div>)}
    <small>Los programas reproducen la comparación original del TFG. Si editaste la tabla, documenta las diferencias.</small>
  </div>;
}

export function Portada({c,volver}){
  const piezas=seleccion(c),fecha=fechaES(hoyISO());
  return <>
    <div className="evAcciones evPantalla">
      <button className="cta suave" onClick={volver}>← Editar selección</button>
      <button className="cta" onClick={()=>window.print()}>Imprimir o guardar PDF</button>
      <ArchivoTexto nombre="Evidencias.txt" texto={informe(c,fecha)}>Descargar informe TXT ↓</ArchivoTexto>
    </div>
    <div className="evInforme">
      <header><p>Grado autodidacta · Economía, Finanzas y Empresa</p>
        <h1 className="titular">{c.titulo}</h1>
        {c.autor&&<p>{c.autor}</p>}
        <p>{fecha} · {piezas.length} {piezas.length===1?"evidencia":"evidencias"}</p>
        <ol>{piezas.map((p,i)=><li key={i}>{p.titulo}</li>)}</ol>
      </header>
      {piezas.map((p,i)=><article key={i}>
        <p className="selloCampus">Evidencia {i+1} de {piezas.length}</p>
        <h2>{p.titulo}</h2>
        {campos.map(([k,label])=><section key={k}>
          <h3>{label}</h3>{k==="tabla"?<Tabla texto={p.tabla}/>:<p>{p[k]}</p>}
        </section>)}
        {p.referencias&&<><h3>Referencias por afirmación</h3><p>{p.referencias}</p></>}
        {p.anexo&&<p>Anexo de réplica · {temasTFG[p.anexo].titulo}</p>}
        <div className="evPantalla">
          <a download={"Tabla-"+(i+1)+".csv"} href={"data:text/csv;charset=utf-8,"+encodeURIComponent(csvSeguro(p.tabla).toWellFormed?.()??csvSeguro(p.tabla))}>Descargar tabla CSV ↓</a>
          {p.anexo&&<Anexos id={p.anexo}/>}
        </div>
      </article>)}
    </div>
  </>;
}

function Origen({estado,agregar}){
  const trabajos=listarTrabajos(estado).filter(t=>t.clave!=="carpeta");
  const [clave,elegir]=useState(""),[incluir,marcar]=useState({});
  const origen=trabajos.find(t=>t.clave===clave);
  const {p,opciones}=origen?prepararEvidencia(origen,estado):{p:nueva(),opciones:[]};
  const truncadas=opciones.filter(o=>incluir[o.k]&&o.v.length>3000&&o.k!=="referencias");
  return <section className="evOrigen">
    <h2>Añadir evidencia</h2>
    <label>Trabajo de origen
      <select value={clave} onChange={e=>{elegir(e.target.value);marcar({});}}>
        <option value="">Empezar en blanco</option>
        {trabajos.map(t=><option key={t.clave} value={t.clave}>{t.tipo} · {t.titulo}</option>)}
      </select>
    </label>
    {origen&&<p>Se copiarán los datos públicos disponibles. Puedes editar esta copia sin cambiar el trabajo original. <a href={origen.url}>Abrir original →</a></p>}
    {origen?.tipo==="TFG"&&!p.anexo&&<p>Para adjuntar la comparación y el código, abre primero los resultados en el TFG.</p>}
    {!!opciones.length&&<fieldset><legend>Contenido personal opcional</legend>
      {opciones.map(o=><label key={o.k}><input type="checkbox" checked={!!incluir[o.k]} onChange={e=>marcar({...incluir,[o.k]:e.target.checked})}/> {o.label}</label>)}
      {!!truncadas.length&&<p>Se copiarán los primeros 3.000 caracteres de {truncadas.map(o=>o.label).join(", ")}. Revisa el resumen al editar.</p>}
    </fieldset>}
    <button className="cta" onClick={()=>{
      const pieza={...p};
      for(const o of opciones)if(incluir[o.k])pieza[o.k]=o.v.slice(0,o.k==="referencias"?12000:3000);
      agregar(pieza);elegir("");marcar({});
    }}>Añadir a la carpeta</button>
    {!trabajos.length&&<p>Puedes empezar en blanco o preparar un <a href="#/laboratorio/tfg">trabajo de fin de grado</a>.</p>}
  </section>;
}

function Editor({p,editar,quitar}){
  const pendientes=faltan(p);
  return <section className="evEditor">
    <p className="selloCampus">Control de estructura · {7-pendientes.length}/7</p>
    <progress value={7-pendientes.length} max="7" aria-label="Apartados completos"/>
    <p role="status">{pendientes.length?"Falta revisar · "+pendientes.join(", "):"Estructura completa. Comprueba los cálculos, las unidades y el origen de los datos antes de compartir."}</p>
    <label>Título del trabajo<input value={p.titulo} maxLength={160} onChange={e=>editar({titulo:e.target.value})}/></label>
    {campos.map(([k,label,ayuda],i)=><div key={k}>
      <label htmlFor={"ev-"+k}>{i+1}. {label}</label>
      <small id={"ayuda-"+k}>{ayuda}</small>
      <textarea id={"ev-"+k} aria-describedby={"ayuda-"+k} rows={k==="tabla"?5:3} value={p[k]} maxLength={3000} onChange={e=>editar({[k]:e.target.value})}
        placeholder={k==="tabla"?"Indicador;Principal;Alternativa\nVariación (pp);0,15;0,08":""}/>
      {k==="tabla"&&(tablaValida(p.tabla)?<Tabla texto={p.tabla}/>:<small>Usa entre 2 y 8 columnas sin celdas vacías y al menos una cifra por fila. Escribe la unidad en la cabecera.</small>)}
    </div>)}
    {p.referencias!==undefined&&<label>Referencias por afirmación<textarea rows={5} value={p.referencias} maxLength={12000} onChange={e=>editar({referencias:e.target.value})}/></label>}
    {p.anexo&&<p>Anexo de referencia · {temasTFG[p.anexo].titulo} <button className="botonMini" onClick={()=>editar({anexo:undefined})}>Desvincular réplica</button></p>}
    <div className="evAcciones">
      <label><input type="checkbox" checked={p.incluir} onChange={e=>editar({incluir:e.target.checked})}/> Incluir en la entrega</label>
      <button className="botonMini" onClick={quitar}>Eliminar de la carpeta</button>
    </div>
  </section>;
}

export default function Evidencias({estado,guardar}){
  const c=estado.carpeta||vacia(),[indice,abrir]=useState(0),[previa,mostrar]=useState(false);
  const lista=c.piezas,p=lista[indice];
  const elegidas=seleccion(c);
  const valido=!!c.titulo.trim()&&elegidas.length>0&&elegidas.every(x=>x.titulo&&!faltan(x).length);
  const cambiar=x=>guardar({...c,...x});
  const editar=cambios=>cambiar({piezas:lista.map((v,j)=>j===indice?{...v,...cambios}:v)});
  const enfocar=id=>requestAnimationFrame(()=>document.getElementById(id)?.focus());
  return <main className="envoltorio evidencias" id="carpeta" tabIndex={-1}>
    {previa&&valido?<Portada c={c} volver={()=>{mostrar(false);enfocar("carpeta");}}/>:<div className="evPantalla">
      <a href="#/trabajos">← Mis trabajos</a>
      <header className="evCabecera">
        <p className="selloCampus">Entrega profesional · {elegidas.length} de {lista.length} seleccionadas</p>
        <h1 className="titular">Carpeta de evidencias</h1>
        <p>Prepara una entrega para otra persona. Solo se imprimen la portada y las piezas que marques. Los audios y los borradores privados se quedan fuera.</p>
        <div className="evAcciones"><button className="cta" disabled={!valido} onClick={()=>{mostrar(true);enfocar("carpeta");}}>Vista previa y descarga →</button>
          <small>{valido?"Revisa la entrega antes de imprimir.":"Completa la portada y los siete apartados de cada pieza seleccionada. Marca al menos una."}</small>
        </div>
      </header>
      <div className="evColumnas">
        <div>
          <section><h2>Portada</h2>
            <label>Título de la carpeta<input maxLength={160} value={c.titulo} onChange={e=>cambiar({titulo:e.target.value})}/></label>
            <label>Autor o alias (opcional)<input maxLength={100} value={c.autor} onChange={e=>cambiar({autor:e.target.value})}/></label>
          </section>
          {!!lista.length&&<section><h2>Contenido · {lista.length}/12</h2>
            {lista.map((x,i)=><button key={i} className="evPieza" aria-pressed={i===indice} onClick={()=>{abrir(i);enfocar("edicion");}}>
              <strong>{i+1}. {x.titulo||"Sin título"}</strong>
              <small>{x.incluir?"Seleccionada":"Privada"} · {7-faltan(x).length}/7</small>
            </button>)}
          </section>}
          {lista.length<12&&<Origen estado={estado} agregar={x=>{cambiar({piezas:[...lista,x]});abrir(lista.length);enfocar("edicion");}}/>}
        </div>
        <div id="edicion" tabIndex={-1}>
          {p?<Editor p={p} editar={editar} quitar={()=>{
            if(window.confirm("¿Eliminar solo esta copia de la carpeta? El trabajo original se conserva.")){
              cambiar({piezas:lista.filter((_,i)=>i!==indice)});abrir(Math.max(0,indice-1));
            }
          }}/>:<section className="evVacia"><p className="selloCampus">Del cálculo a la decisión</p><h2>¿Podría alguien repetir tu cifra?</h2>
            <ol>{campos.map(([k,n,ayuda])=><li key={k}><strong>{n}</strong><small>{ayuda}</small></li>)}</ol>
            <a href="#/laboratorio/tfg/rentas">Practicar con empleo y rentas →</a>
          </section>}
        </div>
      </div>
      <p>Se guarda en este navegador. La copia de progreso incluye también tus piezas privadas. <a href="#/ajustes">Gestionar copia →</a></p>
    </div>}
  </main>;
}
