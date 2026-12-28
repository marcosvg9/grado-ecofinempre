import React,{useState} from "react";
import {votos,reuniones,taylor} from "../panelEuropeo.js";
import {fmt} from "../practica.js";
import {Descargar,Datos,Lineas} from "./Controles.jsx";

const etiquetas={s:"Subir",m:"Mantener",b:"Bajar"};
const pct=n=>fmt(n)+" %";
export default function Comite({borradores={},redactar}){
  const [voto,seleccionar]=useState(null),[reinicio,preguntar]=useState(false);
  const cadena=borradores["comite-votos"]||"",j=cadena.length,fin=j===3;
  const h=reuniones(cadena),actual=h.at(-1),base=reuniones("m".repeat(j));
  const {p,x,i,perdida}=actual,diferencia=perdida-base.at(-1).perdida;
  const nota=n=>borradores["comite-nota-"+n]||"";
  function confirmar(){
    if(!voto||fin)return;
    redactar("comite-votos",cadena+voto);
    seleccionar(null);preguntar(false);
  }
  function reiniciar(){
    redactar("comite-votos","");
    for(let n=0;n<3;n++)redactar("comite-nota-"+n,"");
    seleccionar(null);preguntar(false);
  }
  const acta=h.slice(1).map((r,n)=>[n+1,h[n].p,h[n].x,etiquetas[cadena[n]],r.i,r.revision,r.demanda,r.costes,r.p,r.x,r.perdida,base[n+1].perdida,"Nota · "+nota(n)]);
  return <main className="envoltorio multimedia mag">
    <a className="mmVolver" href="#/laboratorio/datos">← Datos reales</a>
    <p className="selloCampus">Simulación didáctica · Economía ficticia</p>
    <h1 className="titular">Comité monetario</h1>
    <p>En tres reuniones, intenta acercar la inflación al 2 % y la producción a su potencial. Conocerás las revisiones y los nuevos shocks después de votar. El tipo afecta antes a la actividad que a los precios.</p>
    <div className="mmColumnas">
      <div>
        <section className="mmPlayer" aria-live="polite">
          <p className="selloCampus">{fin?"Cierre del ejercicio":"Reunión "+(j+1)+" de 3"}</p>
          <h2>Inflación del {pct(p)}</h2>
          <div className="magCifras"><span>Brecha de producción<strong>{pct(x)}</strong></span><span>Tipo vigente<strong>{pct(i)}</strong></span></div>
          <p>{actual.texto}</p>
          {j>0&&<small>Revisión de la brecha anterior {fmt(actual.revision,1)} pp · Demanda {fmt(actual.demanda,1)} pp · Costes {fmt(actual.costes,1)} pp</small>}
        </section>
        <details className="mmPapel magTexto" key={j}><summary>Contrastar con la regla de Taylor</summary>
          <p>Con los datos actuales, 3 + 1,5 × (inflación − 2) + 0,5 × brecha da un {pct(taylor(p,x))}. Esta regla orientativa usa una estimación del potencial que puede revisarse.</p>
          <a href="#/ficha/3.13">Revisar el modelo →</a>
        </details>
      </div>
      {!fin?<section className="mmPapel" key={j}>
        <p className="selloCampus">Decisión {j+1} · Pasos de 50 puntos básicos</p>
        <h2>¿Qué tipo eliges?</h2>
        <div className="magOpciones">{Object.entries(votos).map(([v,d])=><button key={v} aria-pressed={v===voto} onClick={()=>seleccionar(v)}>{etiquetas[v]} · {pct(i+d)}</button>)}</div>
        <label>¿Qué dato te haría cambiar de opinión?
          <textarea maxLength={500} rows={3} value={nota(j)} placeholder="Anota tu argumento (opcional)" onChange={e=>redactar("comite-nota-"+j,e.target.value)}/>
        </label>
        <button className="mmAccion" disabled={!voto} onClick={confirmar}>Confirmar voto y ver {j===2?"el balance":"los nuevos datos"} →</button>
        <small>El acta se guarda en este navegador. El voto se cierra al confirmar.</small>
      </section>:<section className="mmPapel">
        <p className="selloCampus">Mismos shocks · Menor pérdida es mejor</p>
        <h2>{Math.abs(diferencia)<1e-8?"Empate con el tipo constante":diferencia<0?"Has reducido la pérdida":"Mantener el tipo habría reducido la pérdida"}</h2>
        <Datos filas={[["Tu pérdida acumulada",fmt(perdida,3)],["Tipo constante al 3 %",fmt(base.at(-1).perdida,3)]]}/>
        <Lineas a={h.map(r=>r.perdida)} b={base.map(r=>r.perdida)} eje={["Inicio","1","2","3"]} leyenda={["Tus votos","Tipo constante"]} d={2}/>
        <p>El último voto ya afecta a la producción. Su efecto sobre los precios queda fuera del horizonte. ¿Defenderías la misma estrategia con una cuarta reunión?</p>
      </section>}
    </div>
    {j>0&&<section className="mmPapel magContraste">
      <h2>Acta de decisiones</h2>
      {h.slice(1).map((r,n)=><div className="magActa" key={n}>
        <strong>{n+1} · {etiquetas[cadena[n]]} al {pct(r.i)}</strong>
        <p>Inflación {pct(h[n].p)} → {pct(r.p)} · Brecha {pct(h[n].x)} → {pct(r.x)} · Pérdida de la ronda {fmt(r.perdida-h[n].perdida,3)}</p>
        {nota(n)&&<p>«{nota(n)}»</p>}
        <small>Frente a mantener el tipo en esa reunión con la misma información posterior, tu voto {cadena[n]==="m"?"deja igual la brecha":cadena[n]==="b"?"eleva la brecha en 0,30 puntos":"reduce la brecha en 0,30 puntos"}. La inflación de esta ronda aún no cambia por este voto.</small>
      </div>)}
      <Descargar nombre="acta-comite" filas={[["Ronda","Inflación inicial (%)","Brecha observada (%)","Voto","Tipo (%)","Revisión (pp)","Demanda (pp)","Costes (pp)","Inflación (%)","Brecha (%)","Pérdida acumulada","Pérdida con tipo fijo","Argumento"],...acta]}>Descargar acta en CSV ↓</Descargar>
    </section>}
    <details className="mmPapel magTexto"><summary>Cómo se calcula el resultado</summary>
      <p>Escenario ilustrativo con expectativas ancladas y tipo nominal neutral del 3 %. Los coeficientes son supuestos. No reproduce decisiones oficiales del BCE.</p>
      <p>Primero se suma la revisión a la brecha observada para obtener x. Con el tipo votado i y la inflación anterior π, se calculan los nuevos datos sin redondear.</p>
      <p>Brecha siguiente = 0,65 × x − 0,6 × (i − 3) + demanda.</p>
      <p>Inflación siguiente = 2 + 0,7 × (π − 2) + 0,25 × x + costes.</p>
      <p>La pérdida de cada ronda es (inflación siguiente − 2)² + 0,5 × (brecha siguiente)². Se suman las tres pérdidas según se observaron. La comparación mantiene el tipo al 3 % con las mismas perturbaciones y revisiones.</p>
    </details>
    <a className="accesoMedios" href="#/laboratorio/simulaciones">Todas las simulaciones profesionales →</a>
    <div className="mmPie"><a href="#/multimedia/clase/tipos">Volver a la clase de tipos →</a>
      {reinicio?<div><p>Se borrarán los votos y las notas de este ejercicio.</p><button onClick={()=>preguntar(false)}>Cancelar</button> <button onClick={reiniciar}>Borrar acta y reiniciar</button></div>:j>0&&<button onClick={()=>preguntar(true)}>Reiniciar simulación</button>}
    </div>
  </main>;
}
