import React from "react";
import {diagnostico,replicaDiagnostico} from "../diagnosticoCNTR.js";
import {calendarios,estacional} from "../ajuste.js";
import {Replica} from "./Seminario.jsx";
import {fmt} from "../practica.js";

const num=x=>fmt(x,4);
const valorP=p=>p<.0001?"< 0,0001":num(p);
export default function DiagnosticoCNTR({r,i,Tabla}){
  const a=diagnostico(r.cal,r.auto,i),b=diagnostico(r.cal,r.auto,i+r.h);
  const versiones=Array.from({length:6},(_,j)=>diagnostico(j%3,Math.floor(j/3),i));
  return <section className="cnDiagnostico">
    <h3>¿Queda estructura en los residuos?</h3>
    <p>En el primer cierre hay {a.n} residuos tras diferenciar. El contraste de Ljung–Box comprueba conjuntamente los retardos 1 a 8 del preajuste. Se descuentan los dos parámetros de media móvil. Con seis grados de libertad, el valor p es aproximado.</p>
    <Tabla titulo="Residuos del modelo y crecimiento de la serie ajustada" cab={["Corte","Q(8)","Valor p","ρ₄ residuos","ρ₄ crecimiento ajustado"]}
      filas={[a,b].map(x=>[x.fin,num(x.q),valorP(x.p),num(x.rho[3]),num(x.anual)])}/>
    <p><b>{a.fin} · {a.p<.05?"Se rechaza al 5 % la ausencia conjunta de autocorrelación.":"No se rechaza al 5 % la ausencia conjunta de autocorrelación."}</b> {a.p<.05?"Comprueba qué retardos destacan y revisa los atípicos.":"El resultado no demuestra que todos los efectos estacionales hayan desaparecido."} La selección automática de atípicos y la comparación de varios modelos aconsejan cautela.</p>
    <details><summary>Examinar los ocho retardos y las medias trimestrales</summary>
      <Tabla titulo="Autocorrelación de los residuos del preajuste" cab={["Retardo",a.fin,b.fin]} filas={a.rho.map((v,j)=>[j+1,num(v),num(b.rho[j])])}/>
      <Tabla titulo="Media de las variaciones logarítmicas ajustadas · 100 × Δ log(horas)" cab={["Corte","T1","T2","T3","T4"]} filas={[a,b].map(x=>[x.fin,...x.trimestres.map(num)])}/>
      <p>El retardo cuatro compara observaciones separadas por un año. Busca un trimestre que destaque sistemáticamente y contrástalo con la correlación anual del crecimiento ajustado. Son señales descriptivas que también pueden reflejar el ciclo o la pandemia. No equivalen a una prueba formal de estacionalidad residual.</p>
    </details>
    <details><summary>Comparar seis especificaciones a igual fecha</summary>
      <Tabla titulo={"Diagnóstico hasta "+a.fin+" y estabilidad retrospectiva en los 23 cierres comunes"} cab={["Calendario","Atípicos","Valor p","ρ₄ crecimiento","Revisión abs. media (pp)"]}
        filas={versiones.map((z,i)=>[(i+1)+" · "+calendarios[z.cal],z.auto?"Sí":"No",valorP(z.p),num(z.anual),num(estacional(z.cal,z.auto,r.h).resumen[1])])}/>
      <p>La última columna emplea cierres posteriores al primero. Sirve para evaluar a posteriori. Para tomar una decisión a fecha de corte, prescinde de ella y explica qué perderías al retirar el calendario o los atípicos.</p>
    </details>
    <details><summary>Reproducir ambos diagnósticos en R y Python</summary>
      <p>Los programas parten de las salidas guardadas de JDemetra+. Las cinco primeras filas carecen de residuo por la diferenciación ordinaria y estacional.</p>
      {[a,b].map(x=><div key={x.fin}><h4>{x.fin}</h4><Replica archivos={replicaDiagnostico(x)} nombre={"diagnostico-"+x.fin+"-"+x.cal+"-"+x.auto} bloque={null}/></div>)}
      <a href="https://otexts.com/fpp3/arima.html" target="_blank" rel="noreferrer">Hyndman y Athanasopoulos · Diagnóstico de modelos ARIMA ↗</a>
    </details>
  </section>;
}
