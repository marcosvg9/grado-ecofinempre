import React,{useState} from "react";
import {edicionLocal,inicial} from "../cierre.js";
import {preguntas,criterios,corregirIntegrador,muestraRevisiones,resumenRevisiones} from "../integrador.js";
import {fmt} from "../practica.js";
import {Descargar} from "./Controles.jsx";

const enlace="#/laboratorio/datos/cierre";
const descarga=(nombre,texto)=><a download={nombre+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto)}>Descargar {nombre} ↓</a>;
function Tabla(){
  return <div className="tablaLab" tabIndex={0}><table>
    <caption>España · INE · CNTR ajustada de estacionalidad y calendario</caption>
    <thead><tr><th>Período</th><th>PIB oct. (índice)</th><th>PIB dic. (índice)</th><th>Horas dic. (miles)</th><th>D.1 dic. (M€)</th><th>ETC asal. dic. (miles)</th></tr></thead>
    <tbody>{["2025T3","2026T2","2026T3"].map(p=>{
      const a=inicial.datos.find(d=>d.periodo===p),b=edicionLocal.datos.find(d=>d.periodo===p);
      return <tr key={p}><th>{p}</th>{[a.volumen,b.volumen,b.horas,b.d1,b.etcAsa].map((x,i)=><td key={i}>{fmt(x,[4,4,1,0,1][i])}</td>)}</tr>;
    })}</tbody>
  </table></div>;
}
function Examen({borradores={},redactar}){
  const [entregado,entregar]=useState(false);
  const [marcas,marcar]=useState([]);
  const valores=preguntas.map((_,i)=>borradores["integrador-"+i]||"");
  const nota=borradores["integrador-nota"]||"";
  const revisado=corregirIntegrador(valores);
  const puntos=revisado.filter(x=>x.acierto).length;
  return <>
    <p className="eyebrow">Examen integrador 01 · 35 minutos orientativos</p>
    <h1 className="titular">¿Se equivocó el equipo de previsión?</h1>
    <p className="lede">El equipo estimó un crecimiento trimestral del 0,50 % para 2026T3. Dirección compara esa previsión con la publicación de diciembre. Separa el error inicial de la revisión posterior y explica qué dicen las horas y las rentas.</p>
    <section className="panelLab">
      <Tabla/>
      <p>Octubre corresponde al avance del 30/10/2026 y diciembre a la segunda publicación del 23/12/2026. Los índices son de volumen encadenado. Para el error usa observado menos previsto.</p>
      <form className="mmFormulario" onSubmit={e=>{e.preventDefault();entregar(true);}}>
        <h2>Cálculo · 6 puntos</h2>
        <p>Redondea solo las respuestas finales a dos decimales. Usa el punto o la coma decimal.</p>
        {preguntas.map(([t,ayuda],i)=><React.Fragment key={t}>
          <label>{i+1}. {t}<input required maxLength={24} readOnly={entregado} value={valores[i]} onChange={e=>redactar("integrador-"+i,e.target.value)}/></label>
          {entregado&&<p>{revisado[i].acierto?"✓ Correcto":"Revisar"} · {fmt(revisado[i].meta,4)}. {ayuda}</p>}
        </React.Fragment>)}
        <h2>Dictamen · 4 puntos de autoevaluación</h2>
        <label htmlFor="dictamen">Justifica la diferencia con la previsión. Interpreta el PIB por hora y la remuneración media. Añade una limitación.</label>
        <textarea required id="dictamen" rows={6} maxLength={1800} readOnly={entregado} value={nota} onChange={e=>redactar("integrador-nota",e.target.value)}/>
        {!entregado&&<button className="boton" disabled={!nota.trim()}>Corregir y ver referencia</button>}
      </form>
      {entregado&&<>
        <h2 role="status">Cálculo · {puntos}/6</h2>
        <p>El avance superó la previsión en 0,1346 pp. La revisión añadió 0,0659 pp. Atribuir los 0,2005 pp al error frente al avance penalizaría al equipo por información posterior. El PIB por hora del conjunto de ocupados creció un 0,18 % trimestral y D.1 por ETC asalariado un 3,82 % interanual. Las bases y los períodos difieren. Estos resultados no prueban que los salarios causasen el cambio en productividad.</p>
        <fieldset><legend>Valora tu texto · {marcas.length}/4</legend>
          {criterios.map((c,i)=><label key={c}><input type="checkbox" checked={marcas.includes(i)} onChange={e=>marcar(e.target.checked?[...marcas,i]:marcas.filter(j=>i!==j))}/> {c}</label>)}
        </fieldset>
        <p>Las respuestas se conservan como borrador local. Descarga la corrección antes de salir para conservar tu autoevaluación. Este simulacro es independiente de las notas del grado.</p>
        <div className="enlacesCaso">
          {descarga("Examen-CNTR",["Examen de previsión · 2026T3","Cálculo "+puntos+"/6",...preguntas.map(([t],i)=>t+" · "+valores[i]+" · Referencia "+fmt(revisado[i].meta,4)),nota,"Autoevaluación "+marcas.length+"/4",...marcas.map(i=>criterios[i])].join("\n"))}
          <button className="boton" onClick={()=>{entregar(false);marcar([]);}}>Revisar respuestas</button>
        </div>
      </>}
    </section>
    <a className="accesoMedios" href="#/laboratorio/datos/investigacion">Investigar las revisiones en el TFG →</a>
  </>;
}

const apartados=[
  ["Pregunta e hipótesis","Formula una hipótesis sobre el peso de la base frente al cierre. Define una condición que la refutaría."],
  ["Datos y diseño","Registra las dos fechas, las tablas, las unidades y los trimestres comunes. Justifica qué puede medir este panel."],
  ["Método y reproducción","Calcula las dos tasas trimestrales, descompón su diferencia y verifica que las contribuciones suman. Documenta cada transformación."],
  ["Resultados y sensibilidad","Contrasta la media firmada y la absoluta. Retira el trimestre con mayor revisión absoluta. ¿Se sostiene la conclusión?"],
  ["Limitaciones y extensión","Explica la dependencia entre trimestres consecutivos y qué ediciones adicionales necesitarías para estudiar el sesgo del avance."],
  ["Defensa","Prepara una intervención de dos minutos. Anticipa la objeción de que un cambio en el denominador puede alterar el signo de la revisión."]
];
function Investigacion({borradores={},redactar}){
  const [excluir,cambiar]=useState(false);
  const todas=muestraRevisiones(),maximo=resumenRevisiones(todas).maximo.periodo;
  const muestra=todas.filter(d=>!excluir||d.periodo!==maximo);
  const r=resumenRevisiones(muestra);
  const notas=apartados.map((_,i)=>borradores["tfg-"+i]||"");
  return <>
    <p className="eyebrow">TFG 01 · Propuesta y cuaderno de investigación</p>
    <h1 className="titular">¿Cuánto cambia el pasado del PIB?</h1>
    <p className="lede">Investiga qué parte de las revisiones del crecimiento trimestral español se debe al cambio de la base. Entrega una memoria, los datos congelados, código reproducible y una defensa oral.</p>
    <section className="panelLab"><h2>Diseño de la investigación</h2>
      <p>Compara los cortes del 30 de octubre y el 23 de diciembre de 2026. Solo 2026T3 pasa de avance a segunda estimación. Los trimestres anteriores son observaciones históricas en dos cortes comunes. Evita interpretar su promedio como sesgo de primeras estimaciones.</p>
      <p><a href={enlace}>Obtén los dos CSV, el método y los programas en el laboratorio</a>. Usa el corte guardado para replicar este panel. En la tabla de revisiones de ese laboratorio, abre el apartado avanzado para descargar el archivo de octubre.</p>
      <h2>Contraste de sensibilidad</h2>
      <label><input type="checkbox" checked={excluir} onChange={e=>cambiar(e.target.checked)}/> Excluir {maximo}, el trimestre con mayor revisión absoluta</label>
      <p role="status">{r.n} trimestres · Revisión media {fmt(r.media,4)} pp · Media absoluta {fmt(r.absoluta,4)} pp · Efectos de signo opuesto en {r.compensadas} trimestres.</p>
      <Descargar nombre="TFG-revisiones" filas={[["Trimestre","Cierre (pp)","Base (pp)","Revisión (pp)"],...muestra.map(d=>[d.periodo,d.cierre,d.base,d.revision])]}>Descargar muestra seleccionada ↓</Descargar>
    </section>
    <section className="panelLab"><h2>Cuaderno · {notas.filter(n=>n.trim()).length} de 6 apartados iniciados</h2>
      <p>Guarda aquí tus decisiones de investigación. El borrador forma parte de tu progreso. Descárgalo para desarrollar la memoria fuera de la aplicación.</p>
      {apartados.map(([titulo,pista],i)=><div key={titulo}>
        <h3><label htmlFor={"tfg"+i}>{i+1}. {titulo}</label></h3>
        <p>{pista}</p>
        <textarea rows={4} maxLength={5000} id={"tfg"+i} value={notas[i]} onChange={e=>redactar("tfg-"+i,e.target.value)}/>
      </div>)}
      <p>{descarga("Cuaderno-TFG-PIB",["Revisiones del PIB · INE · octubre y diciembre de 2026",...apartados.map(([t],i)=>t+"\n"+notas[i])].join("\n\n"))}</p>
      <details><summary>Rúbrica orientativa sobre 100 puntos</summary><p>Pregunta falsable y alcance, 15. Trazabilidad de las fuentes, 15. Método y código reproducible, 25. Resultados y sensibilidad, 20. Discusión de límites y extensiones, 15. Defensa clara y respuesta a objeciones, 10.</p></details>
    </section>
    <a className="accesoMedios" href="#/laboratorio/investigacion/pib">Consultar el archivo por fechas y evaluar las revisiones →</a>
    <a className="accesoMedios" href="#/multimedia/15.08">Ensayar la defensa con el caso de revisiones →</a>
  </>;
}

export default function Integrador({id,...props}){
  return <main className="envoltorio laboratorio datos mmCierre">
    <div className="lineaLab"><a href={enlace}>← Cierre trimestral</a><a href={id==="integrador"?"#/examen":"#/proyectos"}>{id==="integrador"?"Exámenes":"Proyectos"} →</a></div>
    {id==="integrador"?<Examen {...props}/>:<Investigacion {...props}/>}
  </main>;
}
