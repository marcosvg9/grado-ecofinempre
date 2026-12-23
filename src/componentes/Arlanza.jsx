import React,{useState} from "react";
import {Ajuste, Datos, Descargar, Lineas} from "./Controles.jsx";
import {NEUTRO, ETAPAS, simularEmpresa} from "../arlanza.js";
import {fmt} from "../practica.js";

const grupos=[
  ["Resultados y SEC",[
    ["ventas","Ventas"],["coste","Coste de ventas"],["produccion","P.1 · Margen comercial"],
    ["servicios","P.2 · Servicios"],["vab","VAB"],["personal","D.1 · Personal"],
    ["ebitda","EBE / EBITDA"],["amortizacion","Amortización"],["ebit","Resultado operativo"],
    ["intereses","Intereses"],["impuesto","Impuesto"],["beneficio","Resultado neto"]]],
  ["Flujos de efectivo",[
    ["beneficio","Resultado neto"],["amortizacion","Amortización"],["incremento","Aumento de NOF"],
    ["explotacion","Flujo de explotación"],["inversion","Inversión"],["credito","Nuevos préstamos"],
    ["dividendo","Dividendos"],["caja","Caja final"],["libre","Flujo libre sin apalancar¹"]]],
  ["Balance",[
    ["fijo","Inmovilizado neto"],["existencias","Existencias"],["clientes","Clientes"],
    ["caja","Caja"],["activo","Total activo"],["deuda","Deuda financiera"],
    ["proveedores","Proveedores"],["patrimonio","Patrimonio neto"],["pasivoPN","Pasivo y patrimonio neto"],["nof","NOF"]]],
];
const euros = n=>fmt(n,0)+" €";
const porAnio = i=>i?"N+"+i:"N";
const referencia=simularEmpresa(NEUTRO);
const explicaciones=[
  "Con demanda elástica, una subida de precio reduce las ventas en euros. También se venden menos unidades y baja el coste de las mercancías. Aquí ese ahorro supera a la pérdida de facturación.",
  "La primera reducción del plazo libera el saldo acumulado de clientes. Después solo cambia la financiación del crecimiento adicional de las ventas. Los plazos de cobro no entran en la cuenta de resultados de forma directa.",
  "Al pagar el equipo baja la caja y, si falta liquidez, entra un préstamo. El coste del equipo se distribuye desde el año siguiente mediante la amortización. Los intereses se calculan sobre la deuda inicial.",
  "Si producción y consumos intermedios se mantienen, el VAB también. Cada euro adicional de remuneración reduce el excedente bruto en un euro en este supuesto.",
  "El dividendo es un flujo de financiación. Reduce la caja o aumenta la deuda y disminuye el patrimonio. El flujo libre antes de financiación y su valor descontado permanecen iguales con el mismo WACC.",
];

export default function Arlanza({escenario=NEUTRO,guardar}){
  const [indice,seleccionar]=useState(0),[tabla,ver]=useState(0);
  const etapa=ETAPAS[indice], anio=indice+1;
  const {anios,valor,explicito,residual,fondos}=simularEmpresa(escenario);
  const actual=anios[anio], final=anios[5];
  const alternativa=simularEmpresa({...escenario,[etapa.clave]:NEUTRO[etapa.clave]}).anios[anio];
  const ajustar=(k,v)=>guardar({...escenario,[k]:v});
  const columnas=Object.keys(anios[0]);
  return <main className="envoltorio laboratorio empresa">
    <div className="lineaLab migasLab"><a href="#/laboratorio">← Laboratorio</a>
      <button className="botonMini" onClick={()=>{if(window.confirm("¿Volver a los valores iniciales de Arlanza? Se conservarán el resto de prácticas y las lecturas.")){guardar({...NEUTRO});seleccionar(0);ver(0);}}}>Restablecer Arlanza</button></div>
    <p className="eyebrow">Caso transversal · Distribución mayorista</p>
    <h1 className="titular">Cinco años al frente de Arlanza</h1>
    <p className="lede">La empresa gana 48.000 € y termina el año N con solo 30.000 € en caja. Decide qué hacer a partir de ese cierre. Cada cambio recalcula los años siguientes y se guarda en tu progreso.</p>
    <div className="aniosLab">{ETAPAS.map((e,i)=><button key={e.clave} aria-label={porAnio(i+1)+" · "+e.nombre} aria-pressed={i===indice} onClick={()=>seleccionar(i)}>
      <b>{porAnio(i+1)}</b><span>{e.nombre}</span></button>)}</div>
    <section className="panelLab" key={indice}>
      <div className="lineaLab"><h2>{porAnio(anio)} · {etapa.nombre}</h2><button className="botonMini" onClick={()=>ajustar(etapa.clave,NEUTRO[etapa.clave])}>Deshacer esta decisión</button></div>
      <p>{etapa.texto}</p>
      <div className="modelos">
        <div><Ajuste nombre={etapa.ajuste} {...etapa} v={escenario[etapa.clave]} set={v=>ajustar(etapa.clave,v)}/>
          <Datos filas={[["Beneficio",euros(actual.beneficio)],["Flujo de explotación",euros(actual.explotacion)],["Caja final",euros(actual.caja)],["Nuevo crédito",euros(actual.credito)]]}/></div>
        <Lineas a={anios.map(a=>a.caja/1000)} b={referencia.anios.map(a=>a.caja/1000)}
          marca={anio} eje={anios.map((a,i)=>porAnio(i))} leyenda={["Tu caja · mil €","Caja de referencia · mil €"]}/>
      </div>
      <div className="lectura" aria-live="polite">Efecto de esta decisión en {porAnio(anio)} frente a mantener {fmt(NEUTRO[etapa.clave],0)} {etapa.unidad}, conservando las demás decisiones. La caja cambia en <b>{euros(actual.caja-alternativa.caja)}</b> y la deuda en <b>{euros(actual.deuda-alternativa.deuda)}</b>.</div>
      <details className="calculoLab"><summary>{etapa.pregunta}</summary><p>{explicaciones[indice]}</p></details>
      <div className="lineaLab"><div className="enlacesCaso">{etapa.fichas.map(f=><a key={f} href={"#/ficha/"+f}>Ficha {f}</a>)}</div>
        {anio<5?<button className="boton" onClick={()=>seleccionar(anio)}>Decidir en N+{anio+1} →</button>:<button className="boton" onClick={()=>document.getElementById("valoracion").scrollIntoView()}>Ver valoración ↓</button>}</div>
    </section>
    <h2>Cuentas de la empresa</h2>
    <div className="opcionesLab">{grupos.map(([titulo],i)=><button className="pestana" key={i} data-activo={tabla===i} aria-pressed={tabla===i} onClick={()=>ver(i)}>{titulo}</button>)}</div>
    <div className="tablaLab" tabIndex="0" role="region" aria-label="Cuentas anuales">
      <table><caption>Euros redondeados · Año N según las fichas 6.06 a 6.08 · Proyección simulada desde N+1</caption>
        <thead><tr><th>Concepto</th>{anios.map((a,i)=><th key={i} data-elegido={anio===i}>{porAnio(i)}</th>)}</tr></thead>
        <tbody>{grupos[tabla][1].map(([k,t])=><tr key={k}><th scope="row">{t}</th>
          {anios.map((a,i)=><td key={i} data-elegido={anio===i}>{fmt(a[k],0)}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="nota">{[
      "En la distribución comercial la producción es el margen de reventa. Se supone que el coste de ventas equivale al coste de reposición y que no hay ganancias de tenencia, otros impuestos sobre la producción ni subvenciones. En este caso EBE y EBITDA coinciden.",
      "Las salidas se muestran por su importe positivo. Resta el aumento de necesidades operativas de fondos (NOF) al beneficio más amortización. ¹ El flujo libre parte del resultado operativo después de su impuesto teórico. Excluye intereses, préstamos y dividendos.",
      "Las NOF equivalen a existencias más clientes menos proveedores. Se muestran como indicador adicional. Activo y pasivo más patrimonio cuadran antes del redondeo.",
    ][tabla]}</p>
    <section className="panelLab" id="valoracion">
      <h2>¿Cuánto vale hoy Arlanza?</h2>
      <div className="modelos"><div>
        <Ajuste nombre="WACC" min={5} max={14} paso={.01} d={2} v={escenario.wacc} set={v=>ajustar("wacc",v)}/>
        <p>En N+5 la deuda neta es de <b>{euros(final.deuda-final.caja)}</b>. Para valorar las participaciones hoy se resta la deuda neta de N, que es de 242.000 €.</p>
      </div><Datos filas={[["Valor actual de cinco flujos",euros(explicito)],["Valor residual descontado",euros(residual)],["Valor de empresa",euros(valor)],["Valor de los fondos propios",euros(fondos)]]}/></div>
      <p className="lectura">Frente a la referencia sin decisiones y con el mismo WACC, el valor de los fondos propios varía en {euros(fondos-simularEmpresa({...NEUTRO,wacc:escenario.wacc}).fondos)}.</p>
      <details className="calculoLab"><summary>Supuestos y conciliación con las fichas</summary>
        <p>En N se separan los 292.000 € de gastos operativos previos a amortización en 200.000 € de D.1 y 92.000 € de servicios. Este desglose y las proyecciones son ficticios. La referencia mantiene precios y salarios, cobra a 73 días y no añade instalación ni reparte dividendos.</p>
        <p>El volumen relativo en el año t es 1,03 elevado a t por (1 + variación de precio) elevado a −1,6. El coste unitario es constante. Se reponen 52.000 € anuales de inmovilizado. Se aplica un impuesto didáctico del 25 % al resultado positivo, sin créditos fiscales. Se paga el 4,5 % sobre la deuda inicial de cada año y se pide crédito al cierre para conservar 20.000 € de caja, sin devolver principal en los cinco años.</p>
        <p>Se descuentan los flujos libres al cierre de cada año. Desde N+6 se mantiene el resultado operativo de N+5 sin crecimiento, se repone la amortización y las NOF permanecen fijas. El valor residual en N+5 es el beneficio operativo después de impuestos dividido por el WACC. La <a href="#/ficha/7.09">ficha 7.09</a> plantea otra hipótesis de crecimiento.</p>
      </details>
      <Descargar nombre="Arlanza-cinco-ejercicios" filas={[["periodo",...columnas,...Object.keys(NEUTRO),"valor_empresa_N","fondos_N"],...anios.map((a,i)=>[porAnio(i),...columnas.map(k=>a[k]),...Object.keys(NEUTRO).map(k=>escenario[k]),valor,fondos])]}/>
    </section>
    <a href="#/laboratorio">Volver a los casos del laboratorio →</a>
  </main>;
}
