import {planGuardado,taquilla} from "../festival.js";
import {colecciones,serieDe} from "../radioEconomia.js";
import {causal} from "../causaAudio.js";
import {retomar} from "../podcast.js";
import Listas from "./Listas.jsx";
import {empresa} from "../empresaAudio.js";
import React,{useState} from "react";
import {codigos,episodios,tiempo} from "../multimedia.js";
import guiones from "../datos/guiones.js";
import {temporada,clases} from "../temporada.js";
import {Icono} from "./Navegacion.jsx";

export function PreguntaClase({clase}){
  const [opcion,marcar]=useState(null);
  return <section className="mmPregunta">
    <p className="selloCampus">Ponlo a prueba</p>
    <p>{clase.pregunta}</p>
    {clase.opciones.map((op,i)=><button key={i} onClick={()=>marcar(i)} aria-pressed={i===opcion}>{op}</button>)}
    {opcion!==null&&<p role="status"><b>{opcion===clase.correcta?"Correcto. ":"Revisa la comparación. "}</b>{clase.razon}</p>}
  </section>;
}
function Lista({lista,medios}){
  return <div className="mmBiblioteca">{lista.map((k,i)=>{
    const f=episodios[k],r=medios[k]||{},g=guiones[k];
    const n=temporada.includes(k)?temporada.indexOf(k)+1:i+1;
    return <a key={k} href={"#/multimedia/"+k}>
      <span className="mmNumero">{String(n).padStart(2,"0")}</span>
      <span><small>{k} · {f.materia}</small><strong>{f.titulo}</strong>
        <small>{g.lectura?"Lectura + audio · ":""}{tiempo(g.duracion)} min{r.fin?" · Llegaste al final":""}{r.pos?" · Seguir desde "+tiempo(r.pos):""}{r.rubrica?" · Exposición "+r.rubrica.reduce((a,b)=>a+b,0)+"/8":""}</small>
      </span>
      <Icono id="ir"/>
    </a>;
  })}</div>;
}

export default function Biblioteca({serie,medios,escuchar,segunda,otros,listas,causa,podcast,configurar}){
  const coleccion=colecciones[serie];
  const plan=planGuardado(medios);
  const seccion=serie|| (listas?"listas":causa?"causal":segunda?"empresa":otros?"otros":"serie");
  const lista=coleccion?coleccion.lista:causa?causal:segunda?empresa:otros?codigos.filter(k=>!temporada.includes(k)&&!empresa.includes(k)&&!causal.includes(k)&&!serieDe(k)):temporada;
  const vistos=lista.filter(k=>medios[k]?.fin).length;
  const seguir=retomar(lista,medios);
  const iniciar=()=>escuchar(seguir,lista,coleccion?coleccion.nombre:causa?"Econometría causal":segunda?"Empresa y mercados":otros?"Fundamentos y modelos":"Contabilidad Nacional");
  return <main className="envoltorio multimedia">
    <p className="selloCampus">Aula multimedia · {codigos.length} episodios</p>
    <h1 className="titular">Economía en voz alta</h1>
    {seccion==="serie"&&<a className="accesoMedios" href="#/multimedia/festival">Caso en dos clases · ¿Podemos pagar el festival? →</a>}
    {seccion==="serie"&&<div className="magOfertas">
      <a href="#/multimedia/clase/pib"><small>Clase magistral 01 · 4 pausas</small><strong>Del indicador al titular del PIB →</strong>Anticipa el dato, explica la revisión y prepara una nota.</a>
      <a href="#/multimedia/clase/tipos"><small>Clase magistral 02 · 3 pausas</small><strong>De la reunión del BCE a la cuota →</strong>Decide un tipo y calcula el impacto en una familia.</a>
    </div>}
    <div className="mmFila mmNavegar" role="group" aria-label="Colección">
      {[["serie","Contabilidad Nacional"],["empresa","Empresa y mercados"],["causal","Econometría causal"],...Object.entries(colecciones).map(([k,c])=>[k,c.nombre]),["otros","Fundamentos y modelos"],["listas","Mis listas"]].map(([id,t])=><a key={id} aria-current={id===seccion?"page":undefined} href={"#/multimedia"+(id==="serie"?"":"/"+id)}>{t}</a>)}
    </div>
    {segunda&&<div className="magOfertas">
      <a href="#/multimedia/clase/consejo"><small>Clase 03 · 19 min · 3 pausas</small><strong>De la caja al consejo de administración →</strong>Combina los episodios 1, 2 y 6 y decide si firmas la compra.</a>
      <a href="#/multimedia/clase/riesgos"><small>Clase 04 · 19 min · 3 pausas</small><strong>Tres riesgos ante el comité de inversión →</strong>Conecta los episodios 3, 5 y 4. Explica la exposición y pon a prueba la cartera.</a>
    </div>}
    {listas?<Listas {...{podcast,configurar,medios,escuchar}}/>:coleccion||causa||otros?<section>
      <div className="mmPlayer mmPortada">
        <p className="selloCampus">{coleccion?coleccion.nombre:causa?"Serie 03":"Repasos"} · {tiempo(lista.reduce((s,k)=>s+guiones[k].duracion,0))} min</p>
        <h2>{coleccion?coleccion.titulo:causa?"¿Cuánto vale un curso de soldadura?":"Fundamentos y modelos"}</h2>
        <p>{coleccion?coleccion.descripcion:causa?"Tres historias de una misma fábrica. Descubre qué nómina falta, qué mide un sorteo y por qué una prima nocturna cambia la conclusión. Datos simulados.":"Del precio de una entrada a la pendiente de una regresión."}</p>
        <div className="mmFila"><button onClick={iniciar}>▶ {medios[seguir]?.pos?"Continuar":"Escuchar"} · {episodios[seguir].titulo}</button>
        <a href={"#/multimedia/"+seguir}>Abrir la actividad →</a></div>
        <progress value={vistos} max={lista.length} aria-label="Episodios finalizados"/>
        <small>{vistos} de {lista.length} finalizados</small>
      </div>
      {serie==="festival"&&plan&&<a className="accesoMedios" href="#/multimedia/7.08">Retomar mi caso · {taquilla(plan.precio,plan.ajuste).ventas} ventas a {plan.precio} €{plan.porcentaje!==null?" · Anticipo del "+plan.porcentaje+" %":""} →</a>}
      <Lista lista={lista} medios={medios}/>
      {serie==="inferencia"&&<p><a href="#/especializaciones/econometria">Especialización en Econometría avanzada →</a></p>}
      {serie==="bancos"&&<p><a href="#/especializaciones/macro">Especialización en Macroeconomía →</a></p>}
      {serie==="riesgo"&&<p><a href="#/especializaciones/finanzas">Especialización en Finanzas cuantitativas →</a></p>}
      {serie==="bienestar"&&<p><a href="#/especializaciones/politicas">Especialización en Políticas públicas →</a></p>}
      {serie==="festival"&&<p>Abre la primera clase y pulsa «Mi decisión» para guardar tus cifras. La segunda clase las utiliza para calcular el crédito. <a href="#/especializaciones/empresa">Profundizar en dirección financiera →</a></p>}
      {serie==="direccion"&&<p><a href="#/especializaciones/empresa">Valorar el crecimiento de Inditex →</a></p>}
      {serie==="encuestas"&&<p><a href="#/especializaciones/estadistica">Diseñar una muestra de veinte estados →</a></p>}
      {serie==="prediccion"&&<p><a href="#/laboratorio/investigacion/mesa">Continuar con la mesa de análisis y el bootstrap por bloques →</a></p>}
      {coleccion&&<p className="nota">Cada episodio incluye {coleccion?.capitulos||6} capítulos, una simulación con cifras didácticas, una pregunta de aplicación y una defensa oral. Puedes cambiar los supuestos o saltar a un capítulo desde la transcripción.</p>}
    </section>:segunda?<>
      <section className="mmPlayer mmPortada empresa">
        <p className="selloCampus">Temporada 02 · 38 min de audio</p>
        <h2>Empresa y mercados en voz alta</h2>
        <p>¿Firmarías la compra de una máquina si el banco te amplía el crédito? Escucha seis decisiones, pon a prueba tus cálculos y defiende cada respuesta en un minuto.</p>
        <div className="mmFila">
          <button onClick={iniciar}>▶ {medios[seguir]?.pos?"Continuar":"Escuchar"} desde el 0{lista.indexOf(seguir)+1}</button>
          <a href={"#/multimedia/"+seguir}>Abrir la actividad →</a>
        </div>
        <progress value={vistos} max={lista.length} aria-label="Episodios finalizados"/>
        <small>{vistos} de 6 audios finalizados · Pausa para responder en cada caso. Puedes descargar los episodios por separado.</small>
      </section>
      <Lista lista={empresa} medios={medios}/>
    </>:<>
      <section className="mmPlayer mmPortada">
        <p className="selloCampus">Temporada 01 · {tiempo(temporada.reduce((s,k)=>s+guiones[k].duracion,0))} min de audio</p>
        <h2>Cómo se cuenta la economía</h2>
        <p>Del primer parte de horas a la rueda de prensa del PIB. Trabaja con los modelos o escucha los casos seguidos mientras recorres la web.</p>
        <div className="mmFila">
          <button onClick={iniciar}>▶ {medios[seguir]?.pos?"Continuar":"Escuchar"} desde el {String(temporada.indexOf(seguir)+1).padStart(2,"0")}</button>
          <a href="#/laboratorio/datos/cierre">Caso final con datos del INE →</a>
        </div>
        <progress value={vistos} max={temporada.length} aria-label="Episodios finalizados"/>
        <small>{vistos} de {temporada.length} audios finalizados · El episodio 06 incluye una lectura inicial en su ficha.</small>
      </section>
      {clases.map((clase,i)=><section className="mmCurso" key={clase.titulo}>
        <p className="selloCampus">Clase 0{i+1} · {tiempo(clase.lista.reduce((s,k)=>s+guiones[k].duracion,0))} min</p>
        <h2>{clase.titulo}</h2>
        <Lista lista={clase.lista} medios={medios}/>
        <details><summary>Resolver la pregunta de la clase</summary><PreguntaClase clase={clase}/></details>
      </section>)}
    </>}
    <p>Voz sintética en español de España. Puedes descargar cada repaso para escucharlo sin conexión.</p>
  </main>;
}
