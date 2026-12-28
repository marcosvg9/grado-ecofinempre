import React,{useState} from "react";
import {muestraRevisiones,resumenRevisiones} from "../integrador.js";
import {fmt} from "../practica.js";
import {Descargar} from "./Controles.jsx";

const enlace="#/laboratorio/datos/cierre";
const descarga=(nombre,texto)=><a download={nombre+".txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(texto)}>Descargar {nombre} ↓</a>;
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

export default function Integrador(props){
  return <main className="envoltorio laboratorio datos mmCierre">
    <div className="lineaLab"><a href={enlace}>← Cierre trimestral</a><a href="#/proyectos">Proyectos →</a></div>
    <Investigacion {...props}/>
  </main>;
}
