import {CNTR,EURIBOR,IPCA,ENLACES} from "../datos/coyuntura.js";
import {cesta,poblacion} from "./datos34.js";
import {cuentas} from "./seriesSEC.js";
import {industria} from "./replicas10.js";
import {emisiones} from "./datos29.js";
import {seminario,integrar} from "./seminarioNumerico.js";

const ine=t=>({ref:"INE · Tabla "+t,url:"https://www.ine.es/jaxiT3/Tabla.htm?t="+t});
const nota="El resto de entradas queda fijo. Es una simulación parcial. Los parámetros de comportamiento son supuestos del ejercicio.";
const datos=(filas,fuente,...enlaces)=>({filas,fuente,enlaces,nota});
const epf=(fn)=>datos(cesta.slice(0,3).map((fila,i)=>[fila[0],...fn(fila,cesta[i+1])]),
  "INE · EPF, cantidades anuales por hogar y valores unitarios medios en euros. Modelos hipotéticos.",ine(73844));
const mercado=epf(([t,q,p])=>[p,q]);
const comercio=epf(([t,q,p,l,m,a,r])=>[r,a]);
const precios="Valor unitario del pan (€)|Cantidad de pan";
const ramas=fn=>datos(industria.csv.trim().split("\n").slice(1).map(l=>{
  const [pais,...v]=l.split(",");
  return [pais,...fn(...v.map(Number))];
}),"Eurostat · Manufacturas 2024, DE Alemania, FR Francia y PT Portugal. Millones de euros corrientes salvo indicación.",{ref:"Eurostat · nama_10_a64",url:"https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table?lang=en"});
const trimestres=fn=>[14,13,12].map(i=>[CNTR[i].periodo,...fn(CNTR[i],CNTR[i-4])]);
const cntr=(fn,...ids)=>datos(trimestres(fn),"INE · CNTR ajustada, 23/12/2026. Magnitudes monetarias en M€ y empleo en miles.",...ids.map(ine));
const sectores=(...ids)=>datos(["2026T2","2026T1","2025T4"].map((t,i)=>[t,...ids.map(k=>cuentas["CTNFSI"+k][i])]),
  "INE · Cuentas trimestrales de sectores, sin ajuste. Millones de euros corrientes.",ine(62265),ine(62266));
const tipos=datos(EURIBOR.slice().reverse().map(f=>[f.periodo,f.tipo]),"Banco de España · Euríbor a un año, media mensual en %. Supuestos de transmisión docentes.",
  {ref:"Banco de España · Noviembre 2026",url:ENLACES.tipos},{ref:"Banco de España · Noviembre 2025",url:ENLACES.tipos25});
const renta=sectores(9709,10870);
const euros="Gasto de S.13|PIB";
export const economia={
"2.01":seminario("La pendiente de una cesta doméstica",
"Construye un presupuesto anual solo para pan y leche entera. Multiplica las cantidades medias de cada producto por sus valores unitarios. Si el hogar dedica todo el presupuesto a leche, calcula cuántas unidades podría consumir. Admite bienes divisibles.",
"¿Por qué esta recta no revela las preferencias de un hogar concreto?",
"Los promedios agregan hogares con composiciones y calidades diferentes. La pendiente es menos el cociente de precios. Un valor unitario medio puede cambiar por composición aunque no cambie ningún precio individual.",
epf(([t,q,p,l,m])=>[p,q,m,l]),"Precio pan|Cantidad pan|Precio leche|Cantidad leche","Presupuesto aproximado (€)|Máximo de leche","x*y+z*w|a/z",(x,y,z,w)=>[x*y+z*w,(x*y+z*w)/z]),

"2.02":seminario("Demanda marshalliana y gasto óptimo",
"Supón utilidad Cobb-Douglas con exponente 0,3 en pan y 0,7 en el resto. Fija el presupuesto en 1.000 €. La condición de tangencia implica destinar el 30 % al pan. Calcula la demanda al valor unitario observado y su distancia firmada respecto a la cantidad media publicada.",
"¿Qué restringe esta especificación?",
"La elasticidad precio propia es −1 y la elasticidad renta es 1. El modelo fija la participación de gasto. Una discrepancia aislada con la EPF puede deberse al presupuesto elegido o a heterogeneidad de hogares.",
mercado,precios,"Demanda óptima|Óptimo menos observado","300/x|a-y",(x,y)=>[300/x,300/x-y]),

"2.03":seminario("Compensar la cesta de partida",
"Usa pan y leche. Fija el peso Cobb-Douglas del pan en su cuota de gasto inicial. Sube el precio del pan un 10 % y mantén fijo el de la leche. Compensa al hogar para que pueda comprar la cesta original. Calcula la transferencia de Slutsky y el cambio en pan tras reoptimizar con ella.",
"¿Coincide la transferencia de Slutsky con la de Hicks?",
"La primera mantiene asequible la cesta. Hicks mantiene la utilidad y permite sustituir antes de calcular el gasto mínimo. Para el efecto renta resta al cambio total, que aquí es la cantidad inicial dividida por 1,10 menos la inicial, el cambio compensado.",
epf(([t,q,p,l,m])=>[p,q,m,l]),"Precio pan|Cantidad pan|Precio leche|Cantidad leche","Transferencia (€)|Cambio compensado en pan","0.1*x*y|y*(1+a/(x*y+z*w))/1.1-y",(x,y,z,w)=>[.1*x*y,y*(1+.1*x*y/(x*y+z*w))/1.1-y]),

"2.04":seminario("Escala de producción y elasticidades",
"Calibra en la producción manufacturera de 2024 una tecnología de producto bruto con exponentes 0,25 para capital, 0,30 para trabajo y 0,50 para intermedios. A precios de producto fijos, aumenta todos los factores un 10 %. Calcula la producción simulada y el exceso sobre la expansión proporcional.",
"¿El ejercicio demuestra rendimientos crecientes en la industria?",
"La suma de elasticidades 1,05 impone rendimientos crecientes de antemano. El nivel observado solo fija la escala. Para estimarlos necesitarías cantidades de factores, precios y una estrategia ante la elección endógena de insumos.",
ramas((p,c,x)=>[x]),"Producción de referencia","Producción simulada (M€)|Exceso frente a escala constante (M€)","x*1.1**1.05|a-1.1*x",x=>[x*1.1**1.05,x*(1.1**1.05-1.1)]),

"2.05":seminario("Coste marginal frente a coste medio",
"Normaliza la actividad manufacturera a 100 lotes. Como ejercicio, trata el consumo intermedio como el único coste variable y modelízalo por C(q)=kq². Supón costes fijos del 5 % de la producción en euros. Recupera k implícitamente y calcula el coste marginal y el medio total en q=100.",
"¿Qué coste guía la decisión de producir un lote adicional?",
"Para una variación pequeña compara el ingreso marginal con 2kq. El coste fijo afecta al coste medio y a la decisión de entrada, pero desaparece de la derivada. El coste exacto de un lote indivisible sería k(2q+1).",
ramas((p,c,x,y)=>[y,x]),"Consumo intermedio|Producción","Marginal (M€ por lote)|Medio total (M€ por lote)","2*x/100|(x+0.05*y)/100",(x,y)=>[2*x/100,(x+.05*y)/100]),

"2.06":seminario("Incidencia con oferta creciente",
"Ancla una demanda inversa P = p(2 − Q/q) y una oferta inversa P = pQ/q en el valor unitario p y la cantidad q de pan. Se introduce una cuña de 0,20 € por unidad entre lo que paga el comprador y lo que cobra el productor. Recupera cantidad y precio final.",
"¿Cambiaría la incidencia si ingresa el impuesto el vendedor?",
"En este mercado competitivo las pendientes tienen igual magnitud. La cuña desplaza 0,10 € a cada lado con independencia de quién la ingrese. Cambiar una elasticidad rompería ese reparto.",
mercado,precios,"Cantidad con impuesto|Precio al comprador (€)","y*(1-0.1/x)|x+0.1",(x,y)=>[y*(1-.1/x),x+.1]),

"2.07":seminario("Monopolio y pérdida de excedente",
"En una demanda lineal P = p(2 − Q/q), fija el coste marginal constante en p. El punto competitivo sería (q,p). Iguala ingreso marginal y coste marginal para hallar el precio de monopolio. Calcula después el área triangular que pierde la sociedad por las unidades no vendidas.",
"¿Por qué la pérdida social no coincide con el beneficio del monopolio?",
"En Q=q/2 el precio es 1,5p. Parte del excedente del consumidor pasa al productor. Solo el triángulo entre demanda y coste marginal sobre las unidades excluidas desaparece del excedente conjunto.",
mercado,precios,"Precio monopolista (€)|Pérdida de eficiencia (€)","1.5*x|(a-x)*y/4",(x,y)=>[1.5*x,x*y/8]),

"2.08":seminario("Cournot y el incentivo a desviarse",
"Dos empresas con coste marginal p compiten en cantidades ante P = p(2 − Q/q). Simula el precio simétrico de Cournot. Si pactaran repartirse por mitades la producción monopolista q/2, calcula la mejor respuesta unilateral ante el rival que respeta el pacto.",
"¿Es estable el acuerdo en una única ronda?",
"La mejor respuesta es (q − cantidad rival)/2. Ante q/4 el desvío óptimo es 3q/8. Cada empresa prefiere desviarse y el acuerdo requiere algún mecanismo de disciplina. El precio de Cournot queda entre competencia y monopolio.",
mercado,precios,"Precio de Cournot (€)|Producción óptima al desviarse","4*x/3|3*y/8",(x,y)=>[4*x/3,3*y/8]),

"2.09":seminario("Remuneración por hora y coste de contratar",
"Calcula la remuneración de asalariados por hora asalariada. Como prueba de un mercado de trabajo con poder de compra, supón que el coste medio por hora sigue una oferta isoelástica de elasticidad 4. Obtén el gasto marginal de aumentar el trabajo cuando todas las horas reciben el mismo precio.",
"¿La diferencia obtenida mide poder de mercado real?",
"Se ha impuesto la elasticidad de oferta a la empresa. En esta especificación el gasto marginal multiplica el coste medio por 1+1/4. D.1 incorpora cotizaciones empresariales y el agregado nacional mezcla ramas y ocupaciones.",
cntr(r=>[r.d1,r.horasAsa],67825,67827),"D.1|Horas asalariadas","Remuneración (€/h)|Gasto marginal (€/h)","1000*x/y|1.25*a",(x,y)=>[1000*x/y,1250*x/y]),

"2.10":seminario("Precio del carbono y coste de abatimiento",
"Simula una reducción del 10 % de emisiones directas de cada agrupación. Supón que el coste marginal crece linealmente desde cero hasta 60 €/t en ese punto y el daño marginal evitado vale 80 €/t. Calcula toneladas evitadas en miles y beneficio social neto en millones de euros.",
"¿La meta del 10 % sería óptima con esos supuestos?",
"Al final del tramo el daño marginal evitado supera todavía al coste marginal. El coste medio es 30 €/t por el área triangular. El beneficio neto excluye transferencias fiscales y no determina por sí solo qué tecnología adoptar.",
datos(emisiones.slice(0,3).map((r,i)=>[["Manufacturas","Agro","Energía"][i],r.valores[0]]),"INE · CEA, avance 2024. Miles de t de CO₂ equivalente. Agro incluye pesca y Energía incluye agua.",
{ref:"INE · Cuenta de emisiones",url:"https://www.ine.es/dyngs/Prensa/CEA2024.htm"}),"Emisiones de partida","Reducción (miles de t)|Beneficio neto (M€)","0.1*x|a*(80-30)/1000",x=>[.1*x,.005*x]),

"2.11":seminario("Ventaja comparativa y términos de intercambio",
"Usa el valor unitario del aceite de oliva como precio de intercambio y el del pan como numerario. Dos economías hipotéticas sacrifican, respectivamente, 1 y 4 unidades de pan por una de aceite. Calcula el precio relativo y la ganancia en pan para el importador de coste 4 por unidad importada.",
"¿Qué determina si las dos economías ganan?",
"Debe cumplirse 1 < precio relativo < 4. El exportador gana el precio relativo menos 1 por unidad. Los valores medios de la EPF solo fijan un precio de ensayo. No identifican costes de oportunidad internacionales.",
epf(([t,q,p,l,m,a,r])=>[r,p]),"Precio del aceite|Precio del pan","Pan por aceite|Ahorro en pan del importador","x/y|4-a",(x,y)=>[x/y,4-x/y]),

"2.12":seminario("Arancel y renta de una cuota equivalente",
"Imagina que todo el aceite de la cesta se importa a su valor unitario p. No hay oferta local. La demanda es lineal y cae del nivel q a 0,9q ante un arancel del 20 % plenamente trasladado. Calcula recaudación y pérdida irrecuperable de consumo por hogar.",
"¿Qué cambia si las licencias gratuitas se entregan a proveedores extranjeros?",
"Una cuota de 0,9q reproduce precio y cantidad en este escenario. Si los proveedores externos capturan la renta, el país pierde también el rectángulo que habría recaudado la aduana. La hipótesis de importación total es ficticia.",
comercio,"Precio del aceite|Cantidad de aceite","Recaudación (€)|Pérdida de eficiencia (€)","0.2*x*0.9*y|0.5*0.2*x*0.1*y",(x,y)=>[.18*x*y,.01*x*y]),

"3.01":seminario("Renta nacional neta y capacidad de consumo",
"Descompón la diferencia entre lo producido dentro de la economía y la renta nacional neta. Recupera el saldo con el exterior de rentas primarias y descuenta de la renta nacional bruta el consumo de capital fijo. Trabaja siempre con la misma edición y sin mezclar series ajustadas.",
"¿Puede una economía con PIB mayor tener una renta nacional neta menor?",
"Sí. Puede pagar más rentas primarias netas al exterior o necesitar más reposición del capital. Para llegar a renta disponible faltan además transferencias corrientes. Dividir por habitantes exige una población de referencia compatible.",
sectores(10862,10870,10657),"RNB|PIB|Consumo de capital fijo","Rentas primarias netas exteriores (M€)|Renta nacional neta (M€)","x-y|x-z",(x,y,z)=>[x-y,x-z]),

"3.02":seminario("Inflación armonizada y precios relativos",
"Estudia cómo evolucionan los precios españoles respecto a la zona euro. Calcula el diferencial anual de IPCA y el cambio porcentual exacto del cociente de índices tomando como base el mismo mes del año anterior.",
"¿Por qué no equivale a una variación del deflactor del PIB?",
"El IPCA sigue precios de consumo y puede incorporar importaciones. El deflactor incluye producción final interior destinada también a inversión o exportación. Los pesos y el perímetro son distintos. Además, España forma parte del agregado europeo.",
datos(IPCA.filter(r=>r.codigo==="ES").slice(-3).reverse().map(r=>[r.periodo,r.tasa,IPCA.find(t=>t.codigo==="EA21"&&r.periodo===t.periodo).tasa]),
"Eurostat · IPCA, tasas interanuales en %.",{ref:"Eurostat · Noviembre de 2026",url:ENLACES.ipc}),
"España|Zona euro","Diferencial (pp)|Cambio de precios relativos (%)","x-y|100*a/(100+y)",(x,y)=>[x-y,100*(x-y)/(100+y)]),

"3.03":seminario("Holgura laboral y presión inflacionista",
"Calcula la tasa de paro de la EPA. Ensaya después una curva de Phillips con expectativas ancladas al 2 %, tasa de paro de referencia del 10 %, pendiente −0,3 y perturbación de oferta nula. Expresa todas las tasas en porcentaje.",
"¿Por qué no dividir los parados entre toda la población adulta?",
"Los inactivos quedan fuera de la fuerza laboral. La tasa de actividad se calcula como activos entre población de 16 o más años. La participación cambia con la coyuntura, por lo que la tasa de paro no agota la medición de holgura. El 10 % y la pendiente son hipótesis, no estimaciones de la NAIRU ni de la inflación.",
datos(poblacion.map(([t,total,activos,parados])=>[t,parados,activos,total]),"INE · EPA, ambos sexos y total nacional, miles de personas.",ine(65291)),
"Parados|Activos|Población de 16 o más años","Tasa de paro (%)|Inflación simulada (%)","100*x/y|2-0.3*(a-10)",(x,y)=>[100*x/y,2-.3*(100*x/y-10)]),

"3.04":seminario("Multiplicador con impuestos e importaciones",
"Simula compras públicas adicionales por valor del 1 % del gasto total de las administraciones. El consumo responde con 0,75 por euro disponible, el tipo proporcional es 0,2 y la propensión marginal a importar es 0,1. Sin reacción de tipos ni precios, calcula el incremento del producto y su tamaño respecto al PIB.",
"¿Se puede aplicar el mismo multiplicador a todas las partidas de S.13?",
"Las compras entran directamente en la demanda. Una transferencia solo eleva el gasto en la parte que el receptor consume. El gasto total publicado sirve aquí únicamente para fijar el tamaño de la intervención.",
renta,euros,"Expansión del PIB (M€)|Expansión sobre PIB (%)","0.01*x/(1-0.75*(1-0.2)+0.1)|100*a/y",(x,y)=>[.02*x,2*x/y]),

"3.05":seminario("Cuánto desplaza la inversión una expansión fiscal",
"Define s como nuevas compras iguales al 1 % del gasto de S.13, en porcentaje del PIB. Trabaja con variaciones. La IS cumple 0,5ΔY + 2Δi = s y la LM, Δi = 0,1ΔY. Mide ΔY en porcentaje del PIB y Δi en puntos porcentuales.",
"¿Qué ocurriría con un banco central que mantuviera fijo el tipo?",
"Al sustituir la LM, el denominador pasa de 0,5 a 0,7. Con el tipo fijo desaparece el desplazamiento inducido por el interés. Es un cierre teórico distinto al de una economía nacional dentro de una unión monetaria.",
renta,euros,"Variación de producción (%)|Cambio del tipo (pp)","(x/y)/0.7|0.1*a",(x,y)=>[x/y/.7,.1*x/y/.7]),

"3.06":seminario("Choque de costes con demanda descendente",
"Calibra un choque de oferta s igual al 20 % del crecimiento interanual de la remuneración por ETC asalariado. En desviaciones respecto al equilibrio, la oferta es π = 0,5h + s y la demanda h = −π. Obtén la desviación de inflación en puntos y la brecha de producción en porcentaje.",
"¿Por qué no atribuir a los salarios la inflación observada?",
"El coeficiente de transmisión es supuesto. La remuneración puede responder a inflación pasada, composición y productividad. La restricción de demanda genera aquí una caída de actividad junto con el alza de precios.",
cntr(r=>[r.remEtc],67828),"Remuneración por ETC, tasa anual (%)","Inflación adicional (pp)|Brecha de producción (%)","0.2*x/1.5|-a",x=>[.2*x/1.5,-.2*x/1.5]),

"3.07":seminario("Demanda de saldos líquidos y coste de oportunidad",
"Utiliza el euríbor como aproximación docente del rendimiento alternativo. Un agente realiza pagos uniformes por 24.000 € al año, soporta 4 € por conversión y mantiene un saldo medio igual a la mitad de cada retirada. Minimiza el coste anual de conversiones más el interés perdido, permitiendo un número continuo de operaciones.",
"¿Se puede inferir la cantidad de dinero que creará un banco?",
"El modelo de Baumol-Tobin describe saldos de transacción. La creación de depósitos al conceder crédito responde también a demanda solvente, financiación, capital y liquidez. El euríbor no es la remuneración efectiva del ahorrador.",
tipos,"Tipo de referencia (%)","Retirada óptima (€)|Saldo medio (€)","sqrt(2*4*24000/(x/100))|a/2",x=>{const a=Math.sqrt(19200000/x);return [a,a/2];}),

"3.08":seminario("Transmisión a una revisión de préstamo",
"Un préstamo hipotético de 100.000 € revisa el tipo a euríbor más 1,2 puntos. Quedan 240 mensualidades iguales con amortización francesa. Divide el tipo nominal por doce y calcula la cuota y los intereses del primer mes. Excluye gastos y revisiones posteriores.",
"¿Toda variación del euríbor representa una sorpresa del BCE?",
"El tipo a plazo incorpora expectativas y primas. El momento de revisión determina qué hogares reciben el impacto. La distancia entre cuota e interés amortiza principal. Esta simulación mantiene el capital inicial idéntico entre casos.",
tipos,"Euríbor (%)","Cuota mensual (€)|Interés inicial (€)","100000*((x+1.2)/1200)/(1-(1+(x+1.2)/1200)**(-240))|100000*(x+1.2)/1200",x=>{const i=(x+1.2)/1200;return [100000*i/(1-(1+i)**(-240)),100000*i];}),

"3.09":seminario("Solow y la sensibilidad al ahorro",
"Como calibración exploratoria toma la formación bruta de capital sobre PIB como tasa de inversión s. Con y=k^(1/3) y una necesidad de reposición y ampliación del 8 % por unidad de capital efectivo, resuelve s·y=0,08k. Obtén capital y producto por trabajador efectivo en estado estacionario.",
"¿El trimestre identifica el ahorro de largo plazo?",
"Es una referencia de escala. P.5g contiene existencias y objetos valiosos y una economía abierta puede invertir con ahorro exterior. Elevar s afecta al nivel estacionario y a la transición, sin garantizar mayor crecimiento permanente por trabajador.",
sectores(10711,10870),"P.5g|PIB","Capital estacionario|Producto estacionario","(x/(0.08*y))**1.5|a**(1/3)",(x,y)=>[(x/(.08*y))**1.5,Math.sqrt(x/(.08*y))]),

"3.10":seminario("Ajuste comercial tras una depreciación",
"Prueba una depreciación del 10 %. A corto plazo fija las cantidades y encarece las importaciones un 10 % en moneda nacional, con precio nacional de exportación constante. A medio plazo aumenta la cantidad exportada un 8 % y reduce la importada un 6 %. Calcula el cambio de saldo respecto al inicio en ambos horizontes.",
"¿Por qué puede aparecer una curva J?",
"El encarecimiento llega antes de que reaccionen volúmenes. El producto precio por cantidad exige multiplicar 1,10 por 0,94. Las elasticidades son hipotéticas y se aplica la perturbación a todos los flujos como simplificación, incluso al comercio dentro del euro.",
sectores(9118,9133),"Importaciones|Exportaciones","Cambio inmediato de saldo (M€)|Cambio tras el ajuste (M€)","-0.10*x|0.08*y-(1.10*0.94-1)*x",(x,y)=>[-.10*x,.08*y-(1.1*.94-1)*x]),

"3.11":seminario("Saldo primario de estabilización",
"Toma el crecimiento interanual del PIB nominal trimestral como escenario de crecimiento anual. Supón deuda inicial del 100 % del PIB, interés efectivo nominal del 4 % y ajustes déficit-deuda nulos. Calcula g en porcentaje y el superávit primario estabilizador como porcentaje del PIB del periodo final.",
"¿Qué implica un resultado negativo?",
"En ese escenario cabría un déficit primario sin aumentar la ratio. El término exacto es (i−g)/(1+g) por la deuda inicial. Conviene estresar el coste de refinanciación y el crecimiento. El supuesto de deuda y la extrapolación no son previsiones fiscales.",
{...cntr((r,p)=>[r.pib,p.pib],67825),min:98,max:102},"PIB actual|PIB de hace un año","Crecimiento nominal (%)|Saldo primario estabilizador (% PIB)","100*(x/y-1)|100*(4-a)/(100+a)",(x,y)=>{const a=100*(x/y-1);return [a,100*(4-a)/(100+a)];})
};
export const ampliarEconomia=f=>integrar(f,economia);
