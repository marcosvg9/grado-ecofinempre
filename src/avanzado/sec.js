import {CNTR,CNTR_OCTUBRE} from "../datos/coyuntura.js";
import {cuentas,epa,ecv} from "./seriesSEC.js";
import {industria} from "./replicas10.js";
import {programa} from "./programa.js";

const ine=n=>({ref:"INE · Tabla "+n,url:"https://www.ine.es/jaxiT3/Tabla.htm?t="+n});
const sectores=(...ids)=>({
  fuente:"INE · CTNFSI sin ajuste estacional ni de calendario. Millones de euros corrientes. Series "+ids.map(id=>"CTNFSI"+id).join(", ")+".",
  enlaces:[62265,62266].map(ine),
  filas:["2026T2","2026T1","2025T4"].map((p,i)=>[p,...ids.map(id=>cuentas["CTNFSI"+id][i])])
});
const trimestral=(valores,...tablas)=>({
  fuente:"INE · CNTR ajustada, 23/12/2026. Importes en millones de euros, cantidades de empleo en miles.",
  enlaces:tablas.map(ine),
  filas:[1,2,3].map(j=>[CNTR.at(-j).periodo,...valores(CNTR.at(-j),CNTR.at(-j-4),CNTR_OCTUBRE.at(-j))])
});
const manufacturas={
  fuente:"Eurostat · nama_10_a64 · Manufacturas en 2024, millones de euros corrientes. Extracción del 18/12/2026.",
  enlaces:[{ref:"Eurostat · Cuentas por rama",url:"https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table?lang=en"}],
  filas:industria.csv.trim().split("\n").slice(1).map(l=>{
    const [pais,,,p,ci]=l.split(",");
    return [{DE:"Alemania",PT:"Portugal",FR:"Francia"}[pais],+p,+ci];
  })
};
const num=x=>x.toLocaleString("es-ES",{useGrouping:false,maximumFractionDigits:8});
const resultado=x=>x.toLocaleString("es-ES",{maximumFractionDigits:2});
const letras=["x","y","z","w"];
function seminario(titulo,marco,pregunta,respuesta,datos,variables,salidas,formulas,calcular){
  const {fuente,enlaces,filas}=datos;
  const entradas=variables.split("|"),etiquetas=salidas.split("|"),[f,g]=formulas.split("|");
  const args=letras.slice(0,entradas.length);
  const dic=entradas.map((v,i)=>args[i]+" = "+v).join(", ");
  const casos=filas.map(([nombre,...v])=>{
    const [a,b]=calcular(...v);
    const paso=(expr,y)=>expr.replace(/[xyzw]/g,k=>"("+num(v[letras.indexOf(k)])+")").replace(/a/g,()=>"("+num(y)+")");
    return {nombre:String(nombre),negativos:true,
      enunciado:`${nombre} · ${entradas.map((t,i)=>t+" ("+args[i]+") = "+num(v[i])).join(" · ")}. ${fuente}`,
      campos:[[etiquetas[0],a,"Revisa la primera identidad. Calcula "+f+"."],[etiquetas[1],b,"Usa el primer resultado a sin redondear. Calcula "+g+"."]],
      pista:`${dic}. Calcula a = ${f} y después b = ${g}.`,
      solucion:[`${etiquetas[0]} · ${paso(f)} ≈ ${resultado(a)}.`,`${etiquetas[1]} · ${paso(g,a)} ≈ ${resultado(b)}.`,respuesta]};
  });
  const [base,x,...fijos]=filas[0];
  const modeloSEC={
    esSEC:true,
    texto:`Partimos de ${base}. Cambia solo ${entradas[0]} como porcentaje del valor de partida (${num(x)}). El resto se mantiene fijo. Es una sensibilidad aritmética. Otros saldos podrían tener que ajustarse para cerrar las cuentas.`,
    control:entradas[0]+" respecto a la base",min:90,max:110,inicio:100,etiquetas,
    calcular:t=>calcular(x*(t/100),...fijos),
    interpretar:t=>`Con x = ${num(x*(t/100))}, el primer resultado cambia en ${resultado(calcular(x*(t/100),...fijos)[0]-casos[0].campos[0][1])} respecto a la base. ${respuesta}`
  };
  const archivos=programa(fuente+" "+dic+". a = "+etiquetas[0]+", b = "+etiquetas[1],
    [["caso",...args],...filas].map(v=>v.join(",")).join("\n"),"caso a b",
    `for caso, *fila in datos:
    ${args.join(", ")} = map(float, fila)
    a = ${f}
    b = ${g}
    print(caso, a, b)`,
    `for (i in seq_len(nrow(d))) {
${args.map(k=>"  "+k+" <- d$"+k+"[i]").join("\n")}
  a <- ${f}
  b <- ${g}
  cat(d$caso[i], a, b, "\\n")
}`);
  return {titulo,marco,pregunta,respuesta,casos,modeloSEC,archivos,fuente,enlaces,dic,etiquetas};
}

export const material={
"10.01":seminario("Especialización y base de comparación",
"Para comparar dos ramas, normaliza su masa salarial por el total D.1. Si una cuota aumenta, la rama crece más que el agregado en términos relativos. Para hablar de especialización productiva contrasta después los pesos en VAB y en horas.",
"¿Demuestra una cuota salarial elevada que una rama es más productiva?",
"Una cuota alta también puede reflejar intensidad de trabajo, salarios o menor presencia de autónomos. G–I está dentro de servicios. Sumarlos duplicaría actividad.",
trimestral(r=>[r.gi,r.servicios,r.d1],67825),"D.1 comercio, transporte y hostelería|D.1 servicios|D.1 total","Peso G–I en servicios (%)|Peso G–I en la economía (%)","100*x/y|100*x/z",(x,y,z)=>[100*x/y,100*x/z]),

"10.02":seminario("Dualidad y composición del empleo asalariado",
"La EPA cuenta personas por su empleo principal. Para agregar dos sectores se pondera cada tasa por sus asalariados. Las afiliaciones pueden registrar varias relaciones por persona. Para llegar a la CNTR hay que abordar además residencia de la unidad productiva y actividad no registrada.",
"¿Puede caer la tasa agregada sin que cambie ninguna de las dos tasas sectoriales?",
"Sí, si aumenta el peso del sector de menor temporalidad. La media simple solo reproduce el agregado si los tamaños o las tasas coinciden. Un fijo discontinuo cuenta como indefinido.",
{fuente:"INE · EPA anual, ambos sexos y todas las edades. Miles de asalariados.",enlaces:[65979,65980].map(ine),filas:epa.slice(-3).reverse().map(([t,p,x,u,y])=>[t,x,p,y,u])},
"Temporales privados|Asalariados privados|Temporales públicos|Asalariados públicos","Temporalidad privada (%)|Temporalidad agregada (%)","100*x/y|100*(x+z)/(y+w)",(x,y,z,w)=>[100*x/y,100*(x+z)/(y+w)]),

"10.03":seminario("Suficiencia y perímetro de los ingresos",
"El SEC registra derechos devengados con ajustes por importes de cobro improbable. Separa los recursos D.2 y D.5 de S.13 del resto de ingresos públicos. En este ejercicio las cotizaciones quedan fuera del subtotal fiscal.",
"¿Es el cociente obtenido la presión fiscal?",
"El denominador son ingresos públicos, no PIB. Faltan, entre otras partidas, las cotizaciones y los impuestos sobre el capital. La estacionalidad de las liquidaciones también altera el peso trimestral.",
sectores(9598,9694,9706),"D.5 recibido|D.2 recibido|Ingresos de S.13","Dos familias tributarias (M€)|Peso en ingresos (%)","x+y|100*a/z",(x,y,z)=>[x+y,100*(x+y)/z]),

"10.04":seminario("Prestaciones, gasto total y necesidad de financiación",
"Con ingresos y gastos no financieros consolidados de S.13, el saldo es ingreso menos gasto. D.62 incluye pensiones y otras prestaciones distintas de las transferencias en especie. Su peso no identifica el presupuesto de jubilación.",
"¿Cuánto empeoraría el saldo si aumentase D.62 en un millón?",
"Con el resto constante, el gasto total subiría un millón y el saldo bajaría otro. No añadas D.62 dos veces. El déficit trimestral tampoco equivale a la emisión de deuda.",
sectores(9709,9706,9577),"Gasto S.13|Ingreso S.13|Prestaciones D.62","Saldo (M€)|Peso de D.62 en gasto (%)","y-x|100*z/x",(x,y,z)=>[y-x,100*z/x]),

"10.05":seminario("Umbral de financiación de un bien colectivo",
"Supón un proyecto adicional de coste igual al 1 % de los ingresos trimestrales de S.13. El coste marginal de fondos públicos es 1,20 por euro. Ambos parámetros son hipótesis. Compara el beneficio social agregado con el coste de oportunidad ampliado.",
"¿Basta con que el usuario medio acepte pagar el coste por persona?",
"Para un bien no rival se suman disposiciones marginales a pagar por la misma cantidad. La comparación debe incluir el coste de captar fondos y considerar a quienes quedan fuera de la encuesta.",
sectores(9706,9709),"Ingreso S.13|Gasto S.13","Coste social mínimo a cubrir (M€)|Coste presupuestario sobre gasto (%)","0.012*x|100*0.01*x/y",(x,y)=>[0.012*x,x/y]),

"10.06":seminario("Del interior al nacional y al disponible",
"El PIB sigue a las unidades productoras residentes. Para obtener RNB incorpora el saldo exterior de rentas primarias. Para llegar a renta disponible nacional añade las transferencias corrientes netas con el exterior.",
"¿Por qué puede aumentar la renta disponible sin variar el PIB?",
"Un cobro corriente del resto del mundo puede mejorar el segundo puente sin producción adicional. Una transferencia de capital entra más tarde y no modifica ninguno de estos dos saldos.",
sectores(10862,10870,10860),"RNB|PIB|Renta disponible nacional bruta","Saldo primario exterior de España (M€)|Transferencias corrientes netas (M€)","x-y|z-x",(x,y,z)=>[x-y,z-x]),

"10.07":seminario("Cierre del PIB por rentas",
"D.1, excedente bruto más renta mixta bruta e impuestos netos sobre producción e importaciones reconstruyen el PIB a precios de mercado. Al partir del VAB a precios básicos solo se añadirían impuestos netos sobre productos.",
"¿Qué revisarías ante un residuo pequeño?",
"Comprueba edición, ajuste, unidad y redondeo antes de asignar el residuo a una rama. La igualdad contable tampoco prueba que las tres estimaciones sean independientes.",
trimestral(r=>[r.d1,r.ebeMixta,r.netos,r.pib],67825),"D.1|B.2g más B.3g|D.2 menos D.3|PIB publicado","PIB reconstruido (M€)|Publicado menos reconstruido (M€)","x+y+z|w-a",(x,y,z,w)=>[x+y+z,w-x-y-z]),

"10.08":seminario("Deflactor implícito y enlace anual",
"Divide el factor de crecimiento del valor por el del volumen para aislar precios. Dos índices encadenados de la misma serie permiten medir volumen aunque el año de referencia sea arbitrario. Compara cada trimestre con el mismo de un año antes.",
"¿Qué se pierde al restar directamente las tasas?",
"El crecimiento nominal recoge también el producto de ambas tasas en tanto por uno. Una nueva referencia común se cancela en el cociente, pero los niveles encadenados de componentes no tienen por qué sumar el total.",
trimestral((r,p)=>[r.volumen,p.volumen,r.pib,p.pib],67822,67825),"Índice de volumen actual|Índice un año antes|PIB actual|PIB un año antes","Volumen interanual (%)|Deflactor interanual (%)","100*(x/y-1)|100*(z*y/(w*x)-1)",(x,y,z,w)=>[100*(x/y-1),100*(z*y/(w*x)-1)]),

"10.09":seminario("Auditar el coste laboral por unidad de producto",
"El CLU por equivalente a tiempo completo divide remuneración media de asalariados entre productividad de todos los ocupados. Compara la tasa exacta con el atajo de restar tasas. La brecha pedida es exacta menos aproximada.",
"¿Por qué los denominadores cubren colectivos distintos?",
"D.1 remunera asalariados y el PIB incluye producción de autónomos. La renta mixta contiene trabajo y capital. Imputar un salario a los autónomos exige una hipótesis sobre su remuneración.",
trimestral(r=>[r.remEtc,r.prodEtc],67828),"Remuneración por ETC asalariado, tasa anual (%)|Productividad por ETC, tasa anual (%)","CLU interanual (%)|Brecha (pp)","100*(x-y)/(100+y)|a-(x-y)",(x,y)=>[100*(x-y)/(100+y),100*(x-y)/(100+y)-(x-y)]),

"10.10":seminario("Atribuir una revisión sin cambiar de trimestre",
"Congela los niveles ajustados del 30 de octubre y del 23 de diciembre de 2026. Descompón el cambio del PIB nominal en revisión de D.1 y resto. El mismo procedimiento sirve para periodos anteriores al trimestre avanzado.",
"¿Un cambio de nivel obliga a revisar el crecimiento?",
"Si numerador y denominador se revisan en idéntica proporción, la tasa no cambia. Conserva los dos niveles de cada edición para reconstruir una tasa y no mezcles bases.",
{...trimestral((r,p,o)=>[r.pib,o.pib,r.d1,o.d1],67825),fuente:"INE · CNTR ajustada, M€. Diciembre frente a octubre de 2026."},
"PIB diciembre|PIB octubre|D.1 diciembre|D.1 octubre","Revisión del PIB (M€)|Revisión ajena a D.1 (M€)","x-y|a-(z-w)",(x,y,z,w)=>[x-y,x-y-z+w]),

"10.11":seminario("Colas de la distribución y curva de Lorenz",
"Compara cada encuesta con la anterior. S80/S20 relaciona las rentas agregadas del quintil superior y del inferior. El Gini resume diferencias de toda la distribución. La ECV española toma como referencia para los ingresos el año natural anterior.",
"¿Podemos deducir cuánto ganó en euros el quintil inferior?",
"No. Ambos índices son invariantes a multiplicar todas las rentas por la misma constante positiva. Una caída de la razón también podría proceder de una pérdida en la cola alta.",
{fuente:"INE · ECV, año de encuesta, población total, sin alquiler imputado.",enlaces:[ine(59970)],filas:[4,3,2].map(i=>[...ecv[i],...ecv[i-1].slice(1)])},
"S80/S20 actual|Gini actual (0–100)|S80/S20 anterior|Gini anterior","Variación de S80/S20 (%)|Cambio del Gini (puntos)","100*(x/z-1)|y-w",(x,y,z,w)=>[100*(x/z-1),y-w]),

"12.01":seminario("Residencia del empleador y del trabajador",
"Una persona residente en España que cruza a diario la frontera puede trabajar para una unidad productora no residente. Su remuneración aparece como empleo de S.2 y recurso nacional. En el trayecto inverso S.2 registra el recurso.",
"¿Por qué no puedes convertir el saldo en trabajadores fronterizos?",
"Los salarios medios y el tiempo trabajado difieren entre flujos. Además, estos pagos incluyen otras situaciones de residencia cruzada. Ni la nacionalidad ni la cuenta bancaria deciden la residencia.",
sectores(9073,9076),"D.1 empleo de S.2|D.1 recurso de S.2","D.1 neta de residentes frente a S.2 (M€)|Flujo en ambos sentidos (M€)","x-y|x+y",(x,y)=>[x-y,x+y]),

"12.02":seminario("Integración vertical y valor añadido manufacturero",
"En una rama, resta a la producción a precios básicos el consumo intermedio a precios de adquisición. Calcula qué fracción de cada cien euros de producción queda como VAB. Mantén precios corrientes y año comunes.",
"¿Una ratio alta identifica la fábrica más eficiente?",
"Externalizar etapas eleva las compras intermedias y reduce el VAB propio para una misma venta. Con idéntica tecnología, cambiar el perímetro empresarial puede alterar la ratio. Faltan además horas y capital.",
manufacturas,"Producción P.1|Consumo intermedio P.2","VAB (M€)|VAB por 100 € de producción","x-y|100*a/x",(x,y)=>[x-y,100*(x-y)/x]),

"12.03":seminario("Qué absorbe el residuo de explotación",
"Al partir del PIB a precios de mercado descuenta todos los impuestos netos sobre producción e importaciones y D.1. El residuo conjunto conserva el consumo de capital fijo. Compara su peso con la renta interior antes de esos impuestos netos.",
"¿Es un margen neto empresarial?",
"Incluye renta mixta de productores sin personalidad jurídica y consumo de capital fijo. Además, intereses y dividendos se registran en la asignación de rentas primarias. Llamarlo beneficio neto anticiparía esas operaciones.",
trimestral(r=>[r.d1,r.pib,r.netos],67825),"D.1|PIB|Impuestos netos","B.2g más B.3g (M€)|Peso sobre PIB sin impuestos netos (%)","y-z-x|100*a/(y-z)",(x,y,z)=>[y-z-x,100*(y-z-x)/(y-z)]),

"12.04":seminario("De la explotación a las rentas primarias",
"Para S.14 y S.15 juntos, calcula el saldo de rentas de la propiedad y retíralo del saldo bruto de rentas primarias. Quedan los componentes ajenos a D.4, entre ellos remuneraciones y renta mixta.",
"¿Dónde está la plusvalía por la venta de unas acciones?",
"La ganancia por cambios del precio se registra en revalorización. La venta es una operación financiera. Los dividendos ordinarios sí entran en D.4. No mezcles renta devengada y ganancias de tenencia.",
sectores(9334,9331,10782),"D.4 recibido|D.4 pagado|B.5g","D.4 neto (M€)|B.5g sin D.4 neto (M€)","x-y|z-a",(x,y,z)=>[x-y,z-x+y]),

"12.05":seminario("Reconstruir dos márgenes de intermediación",
"En hogares e ISFLSH, al pasar de intereses bancarios a intereses SEC, se eleva el recurso del depositante y se reduce el empleo del prestatario por la asignación de servicios financieros medidos indirectamente. Calcula ambos márgenes implícitos.",
"¿Todo el importe es consumo final de hogares?",
"La parte vinculada a actividad productiva puede ser consumo intermedio, por ejemplo en vivienda. En seguros no vida la producción requiere primas devengadas, suplementos e indemnizaciones ajustadas. Una indemnización aislada no mide el servicio.",
sectores(9328,9322,9319,9325),"Interés recibido SEC|Recibido antes de SIFMI|Pagado antes de SIFMI|Pagado SEC","Margen de depósitos (M€)|Margen de préstamos (M€)","x-y|z-w",(x,y,z,w)=>[x-y,z-w]),

"12.06":seminario("Auditar la redistribución monetaria",
"En S.14 más S.15, la diferencia B.6g menos B.5g recoge los saldos de D.5, D.61, D.62 y D.7. Una vez retirada la contribución neta de D.7, identifica conjuntamente el resto del puente.",
"¿Una contribución negativa implica una pérdida de bienestar?",
"El saldo agrega unidades distintas y deja fuera transferencias sociales en especie. Para evaluar bienestar se necesita distribución por hogares, servicios recibidos y una referencia contrafactual.",
sectores(10780,10782,9244,9241),"B.6g|B.5g|D.7 recibido|D.7 pagado","Redistribución corriente neta (M€)|Saldo excluido D.7 (M€)","x-y|a-z+w",(x,y,z,w)=>[x-y,x-y-z+w]),

"12.07":seminario("Separar el seguro no vida de las demás transferencias",
"Descompón D.7 de hogares e ISFLSH. Resta del saldo total el obtenido con indemnizaciones recibidas D.72 menos primas netas pagadas D.71. Conserva el signo incluso cuando los pagos excedan a los cobros.",
"¿Un saldo de seguro negativo es el beneficio de las aseguradoras?",
"No. La prima neta de servicio y la indemnización son transferencias. El margen de producción precisa otros conceptos y el sector asegurador también opera con otras contrapartes.",
sectores(9232,9235,9244,9241),"Indemnizaciones|Primas netas|D.7 recibido|D.7 pagado","Seguro neto para S.14 y S.15 (M€)|Resto de D.7 neto (M€)","x-y|z-w-a",(x,y,z,w)=>[x-y,z-w-x+y]),

"12.08":seminario("Dos cuentas de utilización, un mismo ahorro",
"En el agregado de hogares e ISFLSH calcula B.7g menos consumo efectivo P.4 y compáralo con B.6g menos gasto P.3. Las transferencias sociales en especie netas desplazan renta y consumo por igual.",
"¿El primer resultado ya es el ahorro bruto publicado?",
"Antes de llamarlo B.8g falta incorporar D.8, el ajuste por derechos de pensiones que se aplica en ambas cuentas. La diferencia entre los dos métodos debería ser nula salvo redondeo.",
sectores(10778,9475,10780,9499),"B.7g|P.4|B.6g|P.3","Excedente antes de D.8 (M€)|Vía ajustada menos ordinaria (M€)","x-y|a-(z-w)",(x,y,z,w)=>[x-y,x-y-z+w]),

"12.09":seminario("Cerrar la cuenta de capital en términos netos",
"B.10.1 recoge el cambio del patrimonio debido al ahorro neto y las transferencias de capital netas. Resta la formación neta de capital y las adquisiciones menos cesiones de activos no producidos de S.1.",
"¿Qué ocurre si descuentas la inversión bruta directamente?",
"El consumo de capital fijo ya se retiró al pasar al ahorro neto. Descontar la formación bruta en esa vía infravalora B.9 en el consumo de capital fijo. Una cesión neta de NP aumenta la capacidad.",
sectores(10711,10657,10854,10651),"P.5g|Consumo de capital fijo|B.10.1|NP netas","P.5 neta (M€)|B.9 de España (M€)","x-y|z-a-w",(x,y,z,w)=>[x-y,z-x+y-w]),

"12.10":seminario("Invertir la perspectiva exterior",
"Las exportaciones españolas son empleos del resto del mundo y las importaciones, recursos. Calcula el saldo comercial español de bienes y servicios y la parte de B.9 de España que queda por explicar.",
"¿Por qué la segunda cifra no mide por sí sola el saldo de rentas?",
"Incluye rentas primarias, transferencias corrientes y de capital y el efecto de NP. Al cotejar con balanza de pagos comprueba el punto de vista, la versión y los ajustes de valoración.",
sectores(9133,9118,10851),"Exportaciones|Importaciones|B.9 de España","Saldo de bienes y servicios (M€)|Resto hasta B.9 (M€)","x-y|z-a",(x,y,z)=>[x-y,z-x+y]),

"13.01":seminario("Leer B.8g, B.8n y B.10.1 como una secuencia",
"Para S.1, la letra B identifica un saldo y g o n distingue bruto de neto. El paso de B.8g a B.8n identifica el consumo de capital fijo. Compara después B.10.1 con B.8n para aislar las transferencias netas de capital.",
"¿Por qué B.10.1 puede ser positivo aunque el patrimonio caiga?",
"Las revalorizaciones y otros cambios de volumen modifican el patrimonio sin pasar por ese saldo. B.10.1 describe una parte del cambio entre balances.",
sectores(10856,10855,10854),"B.8g|B.8n|B.10.1","Consumo de capital fijo (M€)|Transferencias de capital netas (M€)","x-y|z-y",(x,y,z)=>[x-y,z-y]),

"13.02":seminario("Del equilibrio de productos a la demanda interna",
"Al agregar los equilibrios por producto se cancelan los consumos intermedios frente a la producción. A precios corrientes, PIB más importaciones cubre los usos finales internos y las exportaciones. Recupera el consumo final descontando también P.5g.",
"¿Podemos aplicar el mismo cálculo a los niveles de volumen encadenado?",
"En general se pierde aditividad fuera de las referencias pertinentes. Para un producto concreto habría que reincorporar consumo intermedio, márgenes e impuestos netos para alinear valoraciones.",
sectores(10870,9118,9133,10711),"PIB|Importaciones|Exportaciones|P.5g","Demanda interna (M€)|Consumo final (M€)","x+y-z|a-w",(x,y,z,w)=>[x+y-z,x+y-z-w]),

"13.03":seminario("Auditar una compra que genera un activo",
"Simula que el 1 % de P.2 de las manufacturas corresponde a software comprado que se usa repetidamente durante más de un año y cumple los requisitos de activo. Mantén P.1 fija y reclasifica la compra a formación de capital fijo.",
"¿Qué sucede si en realidad se compró acceso mensual al servicio?",
"El acceso sin control del activo seguiría como servicio corriente. Si se capitaliza, el VAB bruto gana el importe retirado de P.2. El efecto neto exige estimar el consumo de capital fijo adicional.",
manufacturas,"P.2 original|P.1","Reclasificación hipotética (M€)|VAB bruto corregido (M€)","0.01*x|y-x+a",(x,y)=>[0.01*x,y-x+0.01*x]),

"13.04":seminario("De sueldos y salarios a remuneración completa",
"D.11 recoge salarios brutos en dinero y especie. D.12 recoge cotizaciones efectivas e imputadas a cargo del empleador. Calcula la remuneración y el recargo que supone D.12 respecto a la masa salarial.",
"¿Podríamos leer el segundo resultado como tipo legal de cotización?",
"La base salarial, los topes, las exenciones y las cotizaciones imputadas separan ambas magnitudes. Las retenciones del asalariado ya forman parte del salario bruto.",
trimestral(r=>[r.d12,r.d11],67825),"D.12|D.11","D.1 (M€)|D.12 por 100 € de D.11","x+y|100*x/y",(x,y)=>[x+y,100*x/y]),

"13.05":seminario("El doble papel de las administraciones públicas",
"S.13 recauda D.2 y paga subvenciones D.3, expresadas aquí como empleos positivos. Además puede soportar impuestos como productor. Calcula primero los ingresos tributarios menos subvenciones y después descuenta D.2 pagado.",
"¿Este saldo sirve para convertir directamente VAB en PIB?",
"El puente exige impuestos menos subvenciones sobre productos de toda la economía. Aquí se incluyen otros impuestos sobre producción y el perímetro es el sector público administrativo.",
sectores(9694,9661,9691),"D.2 recurso|D.3 empleo|D.2 empleo","D.2 recibido menos D.3 pagado (M€)|Saldo tras D.2 pagado (M€)","x-y|a-z",(x,y,z)=>[x-y,x-y-z]),

"13.06":seminario("Comparar pagadores y perceptores de D.5",
"Compara D.5 recibido por S.13 y D.5 pagado por hogares e ISFLSH. La diferencia es una comprobación entre dos agregados que no informan del cruce exacto por contrapartida.",
"¿La diferencia es el impuesto de sociedades?",
"Para identificarlo necesitarías el desglose por impuesto y pagador, incluidos los flujos con no residentes. El cociente entre ambos importes tampoco es un tipo efectivo sobre la renta.",
sectores(9598,9283),"D.5 recibido por S.13|D.5 pagado por S.14 y S.15","Diferencia entre agregados (M€)|Pagos sobre ingresos observados (%)","x-y|100*y/x",(x,y)=>[x-y,100*y/x]),

"13.07":seminario("Dos direcciones de las prestaciones y cotizaciones",
"Calcula desde hogares e ISFLSH las prestaciones monetarias netas D.62 y añade el saldo de cotizaciones sociales netas D.61. Aunque la rúbrica se llame neta, aún hay que distinguir recursos y empleos.",
"¿Este saldo equivale al equilibrio del sistema público de pensiones?",
"Incluye otras prestaciones y regímenes, y el perímetro es el de los receptores. D.63 se registra después. El balance del sistema requeriría delimitar prestaciones, fuentes de financiación y entidades.",
sectores(9268,9265,9274,9271),"D.62 recurso|D.62 empleo|D.61 recurso|D.61 empleo","D.62 neto recibido (M€)|D.62 más D.61 en saldo (M€)","x-y|a+z-w",(x,y,z,w)=>[x-y,x-y+z-w]),

"13.08":seminario("Localizar la inversión fuera del capital fijo",
"Resta la formación bruta de capital fijo de la formación bruta de capital de S.1. El residuo agrupa variación de existencias y adquisiciones menos cesiones de objetos valiosos. Normalízalo por la inversión bruta.",
"¿Un residuo negativo prueba que bajaron las existencias?",
"Hay dos componentes y pueden compensarse. Además, para medir entradas y salidas de almacén se excluyen las ganancias por mantener bienes mientras cambia su precio.",
sectores(10711,10705),"P.5g|P.51g","P.52 más P.53 (M€)|Peso en P.5g (%)","x-y|100*a/x",(x,y)=>[x-y,100*(x-y)/x]),

"13.09":seminario("La contribución de activos no producidos",
"Parte de las adquisiciones menos cesiones NP y del saldo de financiación de S.1. Recupera el saldo que habría resultado si NP fuera cero, manteniendo las otras partidas. El suelo y las mejoras producidas del terreno se clasifican por separado.",
"¿Una venta de terreno entre dos residentes explica el saldo nacional?",
"Las dos anotaciones de NP se compensan para el total residente. Los costes de transferencia siguen su propio tratamiento. El agregado no permite atribuir el saldo a tierra, contratos o licencias concretas.",
sectores(10651,10851),"NP netas|B.9 observado","Aportación de NP a B.9 (M€)|B.9 con NP cero (M€)","-x|y-a",(x,y)=>[-x,y+x]),

"13.10":seminario("Reconciliar flujos de inversión y balances",
"Parte de P.51g menos consumo de capital fijo de S.1. Simula una pérdida de tenencia del 2 % de la formación bruta del trimestre, como escala didáctica. Supón nulos los otros cambios de volumen. Calcula el cambio de valor de los activos fijos.",
"¿Por qué una caída de precios no aumenta el consumo de capital fijo?",
"La obsolescencia normal se recoge en el consumo de capital fijo y el cambio puro de precio en revalorización. La pérdida simulada utiliza la inversión como referencia por falta de un stock inicial, no es una tasa sobre el balance.",
sectores(10705,10657),"P.51g|Consumo de capital fijo","Formación neta fija (M€)|Variación simulada del balance (M€)","x-y|a-0.02*x",(x,y)=>[x-y,x-y-0.02*x])
};

export function ampliarSEC(f){
  const k=f.codigo,t=material[k];
  const i=f.secciones.findIndex(s=>s.titulo.startsWith("Errores"));
  if(!t || i<0)throw Error("Falta seminario o sección de errores en "+k);
  f.secciones.splice(i,0,
    {titulo:t.titulo,atajo:"Seminario",contenido:[
      {tipo:"parrafos",items:[t.marco]},
      {tipo:"acordeon",items:[{t:t.pregunta,d:t.respuesta}]}
    ]},
    {titulo:"Taller de cálculo",atajo:"Practicar",contenido:[{tipo:"seminario",casos:t.casos}]},
    {titulo:"Simulación y réplica",atajo:"Simular y replicar",contenido:[
      {tipo:"escenarioCuentas",nombre:k,modeloSEC:t.modeloSEC},
      {tipo:"parrafos",items:[t.fuente,t.dic+". Las columnas de salida son a ("+t.etiquetas[0]+") y b ("+t.etiquetas[1]+"). Reproduce las tres filas y explica qué necesitarías para interpretar el resultado."]},
      {tipo:"fuentes",items:[...t.enlaces,{ref:"SEC 2010 · Anexo A",url:"https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32013R0549"}]},
      {tipo:"replica",archivos:t.archivos,nombre:"sec-"+k.replace(".","-"),bloque:null},
      {tipo:"acordeon",items:[{t:"Resultados de control · a y b",d:t.casos.map(c=>c.nombre+" → "+c.campos.map(v=>resultado(v[1])).join(" y ")).join(". ")+". "+t.respuesta}]}
    ]});
  return f;
}
