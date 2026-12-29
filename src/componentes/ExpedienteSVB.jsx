import React,{useState} from "react";
import {balanceSVB,resultadosSVB,carterasSVB,escenariosSVB,tensionSVB} from "../svb.js";

const fmt=(x,d=2)=>x.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:"always"});
const sec="https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm";
const fed="https://www.federalreserve.gov/publications/2023-April-SVB-Evolution-of-Silicon-Valley-Bank.htm";
function Tabla({titulo,filas}){
 return <div className="ecTabla" role="region" aria-label={titulo} tabIndex={0}><table>
 <caption>{titulo} · Millones de USD</caption>
 <thead><tr><th scope="col">Partida</th><th scope="col">2021</th><th scope="col">2022</th><th scope="col">Cambio</th></tr></thead>
 <tbody>{filas.map(([k,a,b])=><tr key={k}><th scope="row">{k}</th><td>{fmt(a,0)}</td><td>{fmt(b,0)}</td><td>{fmt(b-a,0)}</td></tr>)}</tbody>
 </table></div>;
}
const controles=[
 ["Retirada del primer día (%)",0,40,1],
 ["Retirada adicional del segundo día (%)",0,60,1],
 ["Efectivo reservado para operar (millones)",0,13000,500],
 ["Cartera HTM admitida en garantía (%)",0,100,5],
 ["Descuento aplicado a esa garantía (%)",0,50,5],
 ["Día de acceso al crédito",1,2,1]
];
function Tension(){
 const [p,cambiar]=useState(escenariosSVB["Retirada rápida"]);
 const t=tensionSVB(p);
 return <section className="ecModelo">
  <h3>Prueba de liquidez · Dos días</h3>
  <div className="ecFila">{Object.entries(escenariosSVB).map(([k,a])=><button key={k} aria-pressed={a.every((x,i)=>x===p[i])} onClick={()=>cambiar(a)}>{k}</button>)}</div>
  <div className="ecGrid">{controles.map(([n,min,max,step],i)=><label key={n}>{n} · <strong>{fmt(p[i],0)}</strong>
   <input type="range" min={min} max={max} step={step} value={p[i]} onChange={e=>cambiar(p.map((x,j)=>j===i?Number(e.target.value):x))}/></label>)}</div>
  <div className="ecValor" aria-live="polite">
   <strong>{t.faltante>0?"Faltan "+fmt(t.faltante)+" millones de USD":"Pagos cubiertos en ambos días"}</strong>
   {t.saldos[0]<0?"El primer día ya falta efectivo. Un crédito posterior no evita ese impago.":t.saldos[1]<0?"El primer déficit aparece el segundo día.":"El margen mínimo disponible es de "+fmt(Math.min(...t.saldos))+" millones."}
  </div>
  <div className="ecTabla" role="region" tabIndex={0} aria-label="Cobertura diaria de retiradas"><table>
   <caption>Recursos y pagos acumulados · Millones de USD</caption>
   <thead><tr><th scope="col">Concepto</th><th scope="col">Día 1</th><th scope="col">Día 2</th></tr></thead>
   <tbody>{[
    ["Caja utilizable",t.caja,t.caja],["Venta AFS",t.venta,t.venta],
    ["Crédito disponible",p[5]===1?t.credito:0,t.credito],
    ["Retiradas acumuladas",...t.salidas],["Saldo teórico",...t.saldos]
   ].map(([n,a,b])=><tr key={n}><th scope="row">{n}</th><td>{fmt(a)}</td><td>{fmt(b)}</td></tr>)}</tbody>
  </table></div>
  <p>Depósitos iniciales de {fmt(t.depositos,0)}. Se retira el {p[0]+p[1]} % acumulado. El crédito máximo resulta de multiplicar 76.169 por {p[3]} % y por {100-p[4]} % tras el descuento.</p>
  <p>Lee las columnas por separado. La segunda incluye lo sucedido en la primera. Un saldo negativo representa una necesidad de financiación pendiente. El modelo permite calcular el día siguiente aunque el banco ya hubiera incumplido el anterior.</p>
 </section>;
}
const csv="\ufeff"+[["Partida (millones USD)","2021","2022"],...balanceSVB,...carterasSVB,...resultadosSVB].map(r=>r.join(";")).join("\r\n");
const exam=[
 ["¿Qué magnitud cayó en 16.094 millones en 2022?",["Depósitos totales","Activo total","Préstamos netos"],0,"Los depósitos pasan de 189.203 a 173.109. El activo crece 485."],
 ["¿Qué cartera figura ya por su valor razonable en el balance de 2022?",["HTM","AFS","Ambas al coste de adquisición"],1,"La cartera AFS figura por 26.069. Restarle otra vez 2.533 duplicaría el ajuste."],
 ["El día 1 faltan 6.405,25 y el segundo sobran 104,21. ¿Qué línea puente habría evitado el primer déficit?",["104,21","6.301,04","6.405,25"],2,"Se necesita cubrir el máximo déficit acumulado, con fondos disponibles antes de los pagos."],
 ["¿Cuál de estas cifras fue una expectativa de la dirección?",["Más de 100.000 millones de retiradas adicionales el día 10","El saldo de depósitos a diciembre de 2022","La pérdida neta de la venta anunciada el 8 de marzo"],0,"La previsión para el día 10 y las retiradas observadas el día 9 tienen distinto grado de certeza."],
 ["Una ampliación de capital anunciada pero pendiente de suscripción aporta hoy…",["El importe anunciado","Cero efectivo por la mera comunicación","La diferencia entre el anuncio y la pérdida"],1,"La disponibilidad depende de cerrar la operación y cobrarla. Un anuncio modifica expectativas."],
 ["¿Qué restaura directamente el patrimonio tras una pérdida, sin aumentar la deuda?",["Un préstamo con garantías","Una transferencia de un depositante","Una aportación de capital desembolsada"],2,"El préstamo y el depósito aportan caja con un pasivo asociado. El capital refuerza el patrimonio."]
];
function Prueba({notas,guardar}){
 const r=notas["caso-svb-examen"]||"------";
 return <section><p role="status">{exam.filter((a,i)=>a[2]===Number(r[i])).length} aciertos de 6 · {r.split("-").length-1} sin contestar</p>
 {exam.map(([q,op,bien,texto],i)=><fieldset key={q}><legend>{i+1}. {q}</legend>
 {op.map((opcion,j)=><label key={opcion}><input type="radio" name={"svb"+i} checked={r[i]===String(j)} onChange={()=>guardar("caso-svb-examen",r.slice(0,i)+j+r.slice(i+1))}/> {opcion}</label>)}
 {r[i]!=="-"&&<p><b>{Number(r[i])===bien?"Correcto. ":"Revísalo. "}</b>{texto}</p>}
 </fieldset>)}
 <button onClick={()=>guardar("caso-svb-examen","")}>Repetir prueba del expediente</button></section>;
}
function Capitulo({n,titulo,children,notas,guardar}){
 const id="caso-svb-lecturas";
 const registro=notas[id]||"0000000000";
 const marcado=registro[n-1]==="1";
 return <details className="ecPaso"><summary>{n}. {titulo} {marcado?"✓":""}</summary>
 {children}
 <label className="ecMarca"><input type="checkbox" checked={marcado} onChange={()=>guardar(id,registro.slice(0,n-1)+(marcado?"0":"1")+registro.slice(n))}/> He trabajado este apartado</label>
 </details>;
}
export default function ExpedienteSVB({notas,guardar}){
 const datos={notas,guardar};
 const hechos=(notas["caso-svb-lecturas"]||"").split("1").length-1;
 return <section className="ecBanco">
 <h2>Expediente · La semana en que el banco se quedó sin tiempo</h2>
 <p>Empieza como analista el 31 de diciembre de 2022. Reconstruye las cuentas publicadas después de ese cierre y redacta una advertencia antes de leer el desenlace. Al llegar al apartado 8 pasarás a los hechos de marzo de 2023. Si prefieres empezar con un solo bono, encontrarás el ejercicio al terminar el expediente.</p>
 <div className="ecProgreso"><progress aria-label="Apartados de SVB estudiados" value={hechos} max="10"/>{hechos} de 10 estudiados</div>
 <a href={"data:text/csv;charset=utf-8,"+encodeURIComponent(csv)} download="SVB-Financial-Group-2021-2022.csv">Descargar las tres tablas en CSV</a>
 <Capitulo {...datos} n={1} titulo="Qué hace un banco con el dinero de una ronda de inversión">
 <p>Imagina que un fondo aporta 12 millones de dólares a una empresa de software. Los accionistas reciben títulos de la empresa y esta recibe un depósito bancario. Para la empresa es un activo que puede gastar. Para el banco es una obligación que tendrá que devolver. Si el dinero llega de otra entidad, el banco recibe también medios de liquidación por la transferencia.</p>
 <p>La empresa utiliza un millón cada mes para nóminas, servidores y alquiler. Sin nuevas ventas ni financiación, su depósito durará doce meses. Al banco le interesa obtener rentabilidad mientras el dinero permanezca allí. Puede conservar efectivo, prestar a otra empresa o comprar títulos que prometen pagos futuros. Cada opción combina de forma distinta rentabilidad, plazo y posibilidad de convertirla en dinero.</p>
 <p>Ahora piensa en cien empresas similares. Si gastan un millón cada una al mes, sus saldos bajan cien millones mensuales. El efecto sobre el banco depende de dónde cobren los destinatarios. Pagar a un proveedor de la misma entidad mueve el saldo entre cuentas. Pagar a un proveedor de otra entidad exige transferir fondos al exterior. Si todos reciben nuevas rondas en las mismas fechas y las pierden a la vez, tener cien clientes puede ofrecer menos diversificación de la que sugiere el número.</p>
 <p>La <a href={fed} target="_blank" rel="noreferrer">revisión de la Reserva Federal</a> documenta la desaceleración de la inversión de capital riesgo en la segunda mitad de 2022 y el uso de saldos para sostener operaciones. Se combinaron menos entradas y más necesidades de efectivo de los clientes.</p>
 <details><summary>Ejercicio · ¿Cuánto sale realmente del banco?</summary><p>Si las cien empresas gastan cien millones y el 35 % termina en otras cuentas internas, salen 65. Si llegan 40 de otros bancos por nuevas inversiones, la salida neta es 25. Los clientes originales han gastado cien, pero la entidad solo pierde 25 de financiación neta bajo estos supuestos.</p></details>
 </Capitulo>
 <Capitulo {...datos} n={2} titulo="Leer un balance bancario sin confundir al grupo con su filial">
 <p>Abre el <a href={sec} target="_blank" rel="noreferrer">10-K de SVB Financial Group</a> y busca Consolidated Balance Sheets. El grupo incluía al banco Silicon Valley Bank y otras actividades. La Reserva Federal distingue unos 212.000 millones de activos del grupo y unos 209.000 del banco. Usaremos las cuentas consolidadas en las tres tablas. Las retiradas de marzo se refieren al banco. Conservar esta distinción evita atribuir a la filial toda la liquidez del grupo.</p>
 <Tabla titulo="Balance resumido de SVB Financial Group" filas={balanceSVB}/>
 <p>Empieza por las seis primeras filas. A 13.803 de efectivo suma 26.069, 91.321 y 2.664 de inversiones. Obtienes 133.857. Añade 73.614 de préstamos netos y 4.322 de otros activos. El total es 211.793. Los préstamos ya descuentan 636 de correcciones sobre los 74.250 brutos. No vuelvas a restar esa corrección.</p>
 <p>Ahora lee la financiación. Las dos clases de depósitos suman 173.109. Añade 13.565 de financiación corta, 5.370 de deuda larga y 3.454 de otras obligaciones. El pasivo asciende a 195.498. La diferencia entre 211.793 y 195.498 son los 16.295 de patrimonio, incluidos 291 de participaciones no dominantes. Los accionistas de la matriz tienen atribuidos 16.004.</p>
 <p className="ecCalc">Patrimonio total ÷ activo = 16.295 ÷ 211.793 = 7,69 %. Activos por dólar de patrimonio ≈ 13.</p>
 <p>Esta es una razón contable bruta. Para calcular capital regulatorio harían falta ajustes, clases de instrumentos y ponderaciones de riesgo. No deduzcas un incumplimiento regulatorio a partir de este cociente.</p>
 <details><summary>Ejercicio · Una pérdida del 1 % del activo</summary><p>Si pasivos e impuestos no cambian, una pérdida de 2.117,93 reduce el patrimonio a 14.177,07. La pérdida para el patrimonio alcanza el 13 % aproximadamente. El activo nuevo sería 209.675,07 y el cociente patrimonial rondaría el 6,76 %.</p></details>
 </Capitulo>
 <Capitulo {...datos} n={3} titulo="Detectar la financiación que desaparece bajo un total estable">
 <p>El activo creció solo 485 millones entre ambos cierres, aproximadamente un 0,23 %. Esa aparente estabilidad oculta una sustitución de fuentes. Los depósitos sin remunerar cayeron 45.098. Los que sí generaban intereses subieron 29.004. Suma ambos movimientos y obtendrás una caída total de 16.094.</p>
 <p className="ecCalc">Peso de depósitos sin remunerar en 2021 → 125.851 ÷ 189.203 = 66,52 %. En 2022 → 80.753 ÷ 173.109 = 46,65 %.</p>
 <p>La financiación a corto plazo aumentó 13.494 y la deuda larga 2.800. Juntas aumentaron 16.294, casi el importe perdido en depósitos. Para cerrar la conciliación, añade 599 de variación del resto del pasivo y resta 314 de patrimonio. El aumento de 485 coincide con el activo. La igualdad contable no prueba que cada dólar de deuda nueva sustituyera a un depósito concreto.</p>
 <p>Un depósito sin remuneración puede tener un coste operativo para el banco. Un préstamo mayorista añade intereses y un vencimiento que habrá que negociar. Si sustituyes 10.000 millones de saldos gratuitos por deuda al 4 % durante un año completo, el coste adicional simple alcanza 400 millones anuales. No apliques ese supuesto a todos los saldos de cierre para estimar gastos históricos. Las posiciones cambiaron durante el año.</p>
 <p>La Reserva Federal estimó en torno al 94 % de depósitos sin asegurar a finales de 2022. El 10-K también presenta estimaciones sobre oficinas estadounidenses y saldos extranjeros. Antes de dividir o sumar cifras entre fuentes, identifica el perímetro y las definiciones. Una cuenta corporativa que paga nóminas puede tener incentivos para mover fondos rápidamente ante la incertidumbre.</p>
 </Capitulo>
 <Capitulo {...datos} n={4} titulo="Cómo aumentó el margen de intereses mientras caía el beneficio">
 <Tabla titulo="Cuenta de resultados consolidada" filas={resultadosSVB}/>
 <p>En una empresa industrial empiezas por ventas y coste de producto. En un banco compara primero lo que devengan préstamos y valores con el coste de financiarse. Las partidas de gasto de la tabla son importes positivos que se restan.</p>
 <p className="ecCalc">2022 → 5.673 − 1.188 = 4.485 de margen de intereses. Después de provisiones quedan 4.485 − 420 = 4.065.</p>
 <p>Los ingresos financieros aumentaron en 2.384 y los gastos por intereses en 1.078. La diferencia de 1.306 explica el crecimiento del margen de intereses. Dentro del gasto financiero, los intereses de depósitos pasaron de 62 a 862 y los de préstamos recibidos de 48 a 326. El encarecimiento de la financiación ya era visible.</p>
 <p>Incorpora comisiones y otros resultados netos. En 2022 se suman 1.728 y se restan 3.621 de gastos distintos de intereses. Quedan 2.172 antes de impuestos. Tras deducir 563 se obtienen 1.609 de resultado consolidado. La parte de pérdidas correspondiente a minoritarios añade 63 al resultado atribuible a la matriz y los dividendos preferentes descuentan 163. Para las acciones ordinarias quedan 1.509.</p>
 <details><summary>Ejercicio · Reconcilia la caída del beneficio consolidado</summary><p>El margen mejora 1.306. Empeoran las provisiones en 297, los demás ingresos en 1.010 y los gastos no financieros en 551. Se ahorran 88 en impuestos. El cambio es 1.306 − 297 − 1.010 − 551 + 88 = −464. Partiendo de 2.073 se llega a 1.609. En otros ingresos, las ganancias netas en valores de 761 en 2021 dieron paso a pérdidas de 285 en 2022. Esa línea sola empeoró 1.046, parcialmente compensados por el resto.</p></details>
 <p>Un beneficio positivo resume doce meses. Una orden de transferencia exige dinero a una hora concreta. El ejercicio de liquidez que sigue utiliza saldos y plazos, sin sumar automáticamente el beneficio pasado a la caja disponible.</p>
 </Capitulo>
 <Capitulo {...datos} n={5} titulo="La diferencia de 15.152 millones en la cartera de bonos">
 <Tabla titulo="Dos carteras y dos criterios de valoración" filas={carterasSVB}/>
 <p>Un bono fija una serie de cobros futuros. Si su precio de mercado baja, el valor al que puedes venderlo hoy cae aunque el emisor siga pagando. El coste amortizado parte del precio de adquisición y va reconociendo durante la vida del título las diferencias entre aquel precio y el importe a reembolsar. El valor razonable intenta representar el precio de una transacción ordenada en la fecha de valoración.</p>
 <p>Los títulos disponibles para la venta, AFS por sus siglas en inglés, aparecen en este balance por su valor razonable. La distancia entre 28.602 de coste y 26.069 de valor razonable es de 2.533. Como la cifra de activo utilizada ya es 26.069, descontar de nuevo los 2.533 del patrimonio duplicaría el ajuste. Los cambios de valoración pueden aparecer fuera del resultado ordinario, en otro resultado integral.</p>
 <p>Los títulos clasificados para mantener hasta vencimiento, HTM, figuran a coste amortizado neto de su corrección crediticia. En 2022 los 91.327 de coste amortizado bruto menos 6 de corrección dan 91.321 en libros. La nota de inversiones muestra un valor razonable de 76.169. Para comparar con el balance usa el importe neto.</p>
 <p className="ecCalc">91.321 − 76.169 = 15.152. Equivale al 16,59 % del saldo HTM y al 92,99 % del patrimonio consolidado, redondeando.</p>
 <p>En 2021 la distancia neta era 98.195 − 97.227 = 968. Un año después había aumentado en 14.184. El riesgo se hizo más importante respecto al capital a pesar de que el saldo contable de la cartera disminuyó.</p>
 <details><summary>Ejercicio · ¿Sería correcto anunciar que quedaban exactamente 1.143 millones de capital?</summary>
 <p>16.295 − 15.152 = 1.143 es correcto como sensibilidad de una sola partida antes de impuestos. Para estimar el patrimonio económico global habría que valorar también los préstamos, pasivos, coberturas y fiscalidad. El valor de una venta forzosa puede diferir del valor razonable. Además, capital contable consolidado, capital regulatorio del banco y dinero disponible son magnitudes diferentes.</p></details>
 </Capitulo>
 <Capitulo {...datos} n={6} titulo="Duración, hipotecas y el riesgo de una subida de tipos">
 <p>Supón que compras por 100 un bono a dos años con cupón anual de 2. Recibes 2 al acabar el primero y 102 al acabar el segundo, incluyendo la devolución del principal. Si la rentabilidad exigida es el 2 %, el precio es 2 ÷ 1,02 + 102 ÷ 1,02² = 100. Si al momento siguiente el mercado exige el 5 %, el precio baja a 2 ÷ 1,05 + 102 ÷ 1,05² = 94,42 aproximadamente. El comprador nuevo necesita pagar menos para que los mismos cobros le rindan más.</p>
 <p>La duración permite aproximar la sensibilidad a un pequeño cambio de tipos. Una duración efectiva de 6,2 años sugiere que un incremento paralelo de un punto porcentual, es decir, 0,01, reduce aproximadamente un 6,2 % el valor de la cartera. La duración de la cartera HTM pasó de 4,1 a 6,2 años entre los dos cierres. Para AFS pasó de 3,5 a 3,6 antes de considerar las coberturas.</p>
 <p className="ecCalc">Impacto aproximado de otra subida de 100 puntos básicos al cierre de 2022 → −6,2 × 0,01 × 76.169 = −4.722,48 millones en HTM.</p>
 <p>Usamos el valor de mercado como punto de partida porque queremos estimar un cambio de precio adicional. Aplicar la duración final a toda la subida de tipos anterior introduciría información que no conocíamos al principio. Además, los rendimientos de plazos diferentes pueden moverse en distinta medida y los flujos de las hipotecas pueden cambiar.</p>
 <p>Un título respaldado por hipotecas reúne pagos de muchos prestatarios. Si bajan los tipos, algunos refinancian y devuelven antes su préstamo. Si suben, conservar una hipoteca antigua barata resulta atractivo. Los cobros pueden tardar más precisamente cuando el banco preferiría recuperar el dinero y reinvertirlo a tipos más altos. Este alargamiento de los plazos es el riesgo de extensión.</p>
 <details><summary>Ejercicio · Diseña una cobertura parcial</summary><p>Una cartera de 1.000 con duración de 6,2 pierde aproximadamente 6,2 millones por diez puntos básicos. Para reducir la sensibilidad a la mitad, busca una posición que gane 3,1 en ese escenario. Comprueba qué pasaría si bajan los tipos, si cambia el calendario de amortizaciones o si se exige depositar garantías. Reducir el riesgo de mercado no asegura el acceso a efectivo.</p></details>
 </Capitulo>
 <Capitulo {...datos} n={7} titulo="Simular dos días de retiradas con los saldos reales del grupo">
 <aside data-tipo="Supuesto"><b>Experimento a 31 de diciembre de 2022</b>Usamos el cierre del grupo como punto de partida hipotético. Los porcentajes de fuga, el efectivo reservado y el crédito son supuestos de clase. El resultado no reconstruye la tesorería efectiva de marzo ni constituye una ratio regulatoria.</aside>
 <p>Restamos una caja de seguridad que no se destina a retiradas. Para simplificar suponemos que toda la cartera AFS se puede convertir en efectivo inmediatamente al valor de cierre. Esta es una hipótesis optimista. El 10-K informa de títulos comprometidos y las operaciones tienen plazos de liquidación. Suponemos que pueden liberarse y liquidarse a tiempo. Excluimos entradas de negocio, ventas de créditos y otras fuentes nuevas de financiación.</p>
 <p>Solo utilizamos HTM como garantía de un préstamo. El porcentaje admitido limita el volumen utilizable. El descuento protege al prestamista frente a cambios de precio. Por ejemplo, con garantía admitida por 100 y recorte del 10 %, se reciben 90. Los bonos siguen en el activo y nace una deuda por 90. Contar también una venta de esos mismos bonos duplicaría la liquidez.</p>
 <p>Las dos retiradas se expresan como porcentaje de los depósitos del inicio. Si indicas 25 % y 20 %, salen en total 45 de cada 100 originales. El crédito del día elegido se supone disponible antes de pagar. Considera la financiación por su capacidad máxima disponible, sin calcular intereses de dos días.</p>
 <Tension/>
 <details><summary>Resolución · Retirada rápida frente a acceso inmediato</summary>
 <p>Con 3.000 reservados, la caja útil es 13.803 − 3.000 = 10.803. Sumando la venta de 26.069, el grupo reúne 36.872. La primera salida es 173.109 × 25 % = 43.277,25. El déficit inmediato es 6.405,25.</p>
 <p>El día 2, el crédito añade 76.169 × 60 % × 90 % = 41.131,26. Los recursos acumulados son 78.003,26. La salida acumulada alcanza 173.109 × 45 % = 77.899,05. Sobrarían 104,21 al final, pero se necesitaba financiación puente el primer día. Pulsa «Acceso inmediato». Solo cambia la fecha del crédito y desaparece el déficit anterior.</p>
 <p>Para calcular el porcentaje mínimo de cartera admisible con acceso inmediato, resta 36.872 a 77.899,05 y divide por 76.169 × 0,90. El umbral es aproximadamente 59,85 %. La primera posición del control que lo cubre es el 60 %. Este escaso colchón es sensible a comisiones, errores de valoración y retrasos.</p></details>
 </Capitulo>
 <Capitulo {...datos} n={8} titulo="Del anuncio del miércoles al cierre del viernes">
 <p>Antes de continuar, escribe qué recomendarías con las cifras de diciembre. Incluye una necesidad de caja en el primer día, una posible fuente de financiación y una condición que haría fallar tu propuesta. El objetivo es evitar que el conocimiento del desenlace haga parecer inevitable cada decisión.</p>
 <label className="ecNota">Tu advertencia al comité de diciembre<textarea rows={4} maxLength={5000} value={notas["caso-svb-alerta"]||""} onChange={e=>guardar("caso-svb-alerta",e.target.value)}/></label>
 <details><summary>Abrir la cronología de marzo de 2023</summary>
 <p><b>Miércoles 8.</b> El grupo comunicó la venta de unos 21.000 millones de valores AFS, con una pérdida después de impuestos de 1.800 millones, y la intención de captar capital por 2.250 millones. Observa los tiempos verbales. La venta se había realizado. La emisión todavía era un proyecto. Restar ambos importes para afirmar que ya se habían ganado 450 millones de patrimonio resultaría engañoso.</p>
 <p><b>Jueves 9.</b> Los depositantes retiraron más de 40.000 millones del banco. Como referencia de escala, 40.000 equivalen aproximadamente al 23,11 % de los depósitos consolidados de diciembre. Ese cociente no es una tasa diaria exacta. Han transcurrido más de dos meses y estamos comparando dos perímetros distintos.</p>
 <p><b>Viernes 10.</b> La dirección esperaba más de 100.000 millones de salidas adicionales. Las autoridades estatales cerraron el banco y nombraron a la FDIC como administradora de la entidad intervenida. La cifra prevista no debe sumarse a la observada para presentar una fuga consumada de 140.000 millones.</p>
 <p>Vuelve al simulador y selecciona la retirada extrema. Compara el efecto de anticipar el crédito con el de aumentar la garantía. Una respuesta operativa tiene un límite cuantitativo. Incluso un préstamo disponible temprano puede ser insuficiente cuando el volumen de pagos supera el de todos los activos movilizables.</p>
 </details>
 </Capitulo>
 <Capitulo {...datos} n={9} titulo="Qué protegieron las autoridades y qué ocurrió con el banco">
 <p>El <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm" target="_blank" rel="noreferrer">comunicado conjunto del 12 de marzo</a> anunció medidas para proteger a todos los depositantes de SVB. Los accionistas y determinados acreedores sin garantía quedaron fuera de esa protección. Distingue a quien conserva un saldo en cuenta de quien aportó capital esperando participar en los beneficios. La medida respondió a ese episodio concreto y no autoriza a suponer que cualquier depósito futuro recibirá el mismo trato.</p>
 <p>La función del banco puente fue mantener servicios mientras se organizaba una transferencia. La <a href="https://www.fdic.gov/system/files/2024-07/silicon-valley-faq.pdf" target="_blank" rel="noreferrer">FDIC explica el acuerdo del 26 de marzo</a> para que First-Citizens Bank &amp; Trust Company asumiera todos los depósitos y préstamos del banco puente. Un prestatario que debía una cuota seguía teniendo una obligación. El cierre de su prestamista no extinguía la deuda.</p>
 <p>Piensa en una empresa que debe pagar nóminas de 2 millones el lunes y tiene 2,5 en cuenta. Si solo puede acceder temporalmente al 40 % dispone de un millón. Necesita otro millón para no retrasar salarios aunque finalmente recupere el saldo completo. Esta diferencia entre disponibilidad hoy y recuperación final ayuda a entender por qué la continuidad operativa importa fuera del sector financiero.</p>
 <details><summary>Debate · Incentivos y coste de la protección</summary><p>Una garantía extraordinaria puede reducir la presión para retirar dinero de otras entidades. Si los grandes clientes anticipan que siempre estarán protegidos, pueden dedicar menos recursos a vigilar el riesgo. Defiende una alternativa que preserve pagos críticos y mantenga incentivos para controlar la concentración. Especifica qué pérdidas soportan accionistas, acreedores y el mecanismo de garantía bajo tu propuesta. No traslades automáticamente las reglas estadounidenses al caso español.</p></details>
 <p>Compara con <a href="#/estudios/popular">Banco Popular</a> y <a href="#/estudios/lehman">Lehman Brothers</a>. En cada caso identifica quién exigía dinero a corto plazo, qué activos podían movilizarse y qué autoridad actuó.</p>
 </Capitulo>
 <Capitulo {...datos} n={10} titulo="Decisión del comité y prueba de comprensión">
 <p>Vuelve a tu advertencia del apartado 8. En el cuaderno al final del caso escribe una propuesta de máximo 250 palabras. Distingue una medida preventiva que habría requerido meses, una medida ejecutable en 24 horas y una señal de que ambas resultarían insuficientes. Cita un importe del balance y un resultado del simulador.</p>
 <details><summary>Comparar con un informe razonado</summary>
 <p>En diciembre habría propuesto limitar la duración de las reinversiones y diversificar las fuentes de financiación. La cuota de depósitos sin remunerar cayó del 66,52 % al 46,65 % y una parte importante del activo estaba en títulos a largo plazo. Financiar activos de rentabilidad fija con pasivos cada vez más caros podía comprimir el margen y hacer más costosa una retirada.</p>
 <p>A corto plazo habría exigido una prueba real de movilización de garantías y un calendario de pagos por horas. En el escenario rápido, conseguir 41.131,26 al día siguiente deja un déficit inmediato de 6.405,25. Adelantar la disponibilidad evita ese déficit bajo los supuestos, aunque apenas sobran 104,21 al segundo cierre. Exigiría comprobar garantías libres y capacidad para liquidarlas antes de comunicar una cifra disponible.</p>
 <p>Si las retiradas previstas superan los recursos movilizables, comunicaría el déficit al supervisor sin presentar una captación pendiente como dinero recibido. La aportación de capital puede reforzar el balance, pero no garantiza por sí sola que los fondos lleguen a tiempo. No podemos saber si esta combinación habría evitado el cierre real.</p>
 </details>
 <p>Evalúa el informe sobre diez puntos. Asigna dos por cada elemento verificable. Debe distinguir grupo y filial, usar las cifras de cierre, evitar duplicar pérdidas, localizar el primer déficit y explicar un límite de la propuesta.</p>
 <Prueba {...datos}/>
 </Capitulo>
 <p>Los apartados marcados, el examen y la advertencia se incluyen en tu copia de progreso. Los parámetros del simulador se restablecen al salir del caso.</p>
 </section>;
}
