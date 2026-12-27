import {programa} from "./programa.js";
import {ctnfsi,ipv} from "./datos5.js";

const fmt=x=>x.toLocaleString("es-ES",{maximumFractionDigits:2});
const csv=(cab,filas)=>[cab,...filas.map(f=>f.join(","))].join("\n");
const tabla=id=>["INE · tabla "+id,"https://www.ine.es/jaxiT3/Tabla.htm?t="+id];
const suma=(filas,i)=>filas.reduce((s,f)=>s+f[i],0);

const cabFiscal="periodo,ingresos,gastos,intereses,b9,pib";
export function escenarioFiscal(primario,g){
  const objetivo=100*(4-g)/(100+g);
  return [objetivo,100+objetivo-primario];
}
const anuales=[2023,2024,2025].map(a=>{
  const filas=ctnfsi.filter(f=>f[0].startsWith(String(a)));
  const [i,g,r,b,y]=[1,2,3,4,5].map(j=>suma(filas,j));
  if(filas.length!==4 || i-g!==b) throw Error("Revisar el cierre fiscal de "+a);
  const primario=100*(b+r)/y;
  return [a,i-g,b+r,100*b/y,primario,...escenarioFiscal(primario,3)];
});
const [,saldo,sp,ratio,primario,objetivo,deuda]=anuales.at(-1);
const fiscal={
  numero:"08",titulo:"¿Qué saldo primario estabilizaría la deuda?",area:"Política fiscal",
  fichas:["3.11","12.09","13.10","18.01","18.04","18.09"],
  encargo:"La oficina presupuestaria te pide separar la mejora del saldo de las Administraciones Públicas del efecto de los intereses. Redacta una nota que distinga el cierre histórico de una prueba de tensión a un año.",
  decision:"Con los dos primeros años, elige qué indicador usarías para comparar el esfuerzo presupuestario. Explica qué parte del ciclo económico podría confundir tu lectura.",
  opciones:["Saldo nominal en millones","B.9 sobre el PIB","Saldo primario sobre el PIB"],
  descripcion:"INE · CTNFSI de España, series trimestrales sin ajuste, millones de euros corrientes. Ingresos, gastos, intereses pagados y B.9 de S.13. PIB de la economía total. El saldo positivo indica capacidad de financiación. Deuda inicial, coste y crecimiento del escenario son supuestos.",
  campos:["Trimestre","Ingresos","Gastos","Intereses","B.9","PIB"],filas:ctnfsi,inicial:8,base:csv(cabFiscal,ctnfsi.slice(0,8)),
  instrucciones:"Suma los flujos de cada año y contrasta ingresos menos gastos con B.9. Añade los intereses pagados para obtener el saldo primario. Calcula los cinco controles de 2025. En el año siguiente supone deuda inicial del 100 % del PIB, coste efectivo del 4 %, crecimiento nominal del 3 %, ausencia de ajustes stock-flujo y saldo primario constante en porcentaje del PIB.",
  guia:"Divide sumas anuales. Si d es la ratio inicial en puntos de PIB e i y g están en tanto por uno, el saldo primario estabilizador es p* = d(i − g)/(1 + g). La deuda final es d + p* − p. Al usar intereses brutos pagados, los recibidos permanecen en ingresos.",
  ejercicios:[
    ["B.9 calculado (M€)",saldo,"Resta los gastos anuales de los ingresos."],
    ["Saldo primario (M€)",sp,"Elimina el gasto por intereses del déficit."],
    ["Saldo primario (% PIB)",primario,"Usa el PIB de los cuatro trimestres."],
    ["Primario estabilizador (% PIB)",objetivo,"Divide la diferencia de tipos por 1,03 y aplica la deuda inicial."],
    ["Deuda final (% PIB)",deuda,"Suma a 100 la distancia entre el primario requerido y el observado."]
  ],
  control:["Crecimiento nominal del PIB (%)",-3,8,3],
  simular:g=>{
    const [p,d]=escenarioFiscal(primario,g);
    return `Primario estabilizador de ${fmt(p)} % del PIB y deuda final del ${fmt(d)} %. La brecha respecto al saldo observado es de ${fmt(p-primario)} puntos.`;
  },
  entrega:"Compara 2024 y 2025. Explica la diferencia entre estabilizar deuda y equilibrar las cuentas. Prueba también crecimiento cero y señala dos límites de la simulación.",
  solucion:`En 2025, 725.655 − 766.296 = ${fmt(saldo)} M€ (${fmt(ratio)} % del PIB). Al devolver 40.432 M€ de intereses resulta un saldo primario de ${fmt(sp)} M€, el ${fmt(primario)} % del PIB frente al ${fmt(anuales[1][4])} % de 2024. Con crecimiento del 3 % haría falta un primario de ${fmt(objetivo)} %, una distancia de ${fmt(objetivo-primario)} puntos. Mantener el saldo lleva la deuda al ${fmt(deuda)} %. Sin crecimiento llegaría al ${fmt(escenarioFiscal(primario,0)[1])} %. El crecimiento permite cierto déficit total con deuda estable. Un cambio cíclico puede mejorar el primario y una adquisición de activos puede elevar la deuda sin modificar B.9.`,
  criterios:["He conciliado B.9, intereses y PIB anual.","He separado observaciones y supuestos en los dos escenarios.","He distinguido el efecto del ciclo y los ajustes stock-flujo."],
  fuentes:[tabla(62265),tabla(62266),["FMI · dinámica de la deuda","https://www.imf.org/external/region/tlm/rr/pdf/aug7.pdf#page=15"]],
  resultados:anuales,
  replica:programa("INE CTNFSI 62265 y 62266, M EUR. Escenario hipotético d=100, i=4%, g=3%.",csv(cabFiscal,ctnfsi),"anio b9 primario b9_pct primario_pct objetivo deuda",
`anios = {}
for t, *fila in datos:
    anios.setdefault(t[:4], []).append(list(map(float, fila)))
for anio, filas in sorted(anios.items()):
    i, g, r, b, y = map(sum, zip(*filas))
    assert len(filas) == 4 and i-g == b
    p = 100*(b+r)/y
    objetivo = 100*(4-3)/103
    deuda = 100+objetivo-p
    print(anio, i-g, b+r, 100*b/y, p, objetivo, deuda)
print("control", b, b+r, p, objetivo, deuda)`,
`for (anio in 2023:2025) {
  f <- d[substr(d$periodo,1,4)==anio, -1]
  s <- colSums(f)
  b <- s["ingresos"]-s["gastos"]
  stopifnot(nrow(f)==4, b==s["b9"])
  prim <- b+s["intereses"]
  p <- 100*prim/s["pib"]
  objetivo <- 100*(4-3)/103
  deuda <- 100+objetivo-p
  cat(anio,b,prim,100*b/s["pib"],p,objetivo,deuda,"\\n")
}
cat("control",b,prim,p,objetivo,deuda,"\\n")`)
};

const cabIPV="trimestre,indice";
const pico=ipv.findIndex(f=>f[1]===Math.max(...ipv.map(v=>v[1])));
const valle=pico+ipv.slice(pico).findIndex(f=>f[1]===Math.min(...ipv.slice(pico).map(v=>v[1])));
const interes=.04/12;
const cuota=160000*interes/(1-(1+interes)**(-360));
const trayectoria=ipv.slice(pico).map(([t,n],j)=>{
  const meses=j*3;
  const factor=n/ipv[pico][1],valor=200000*factor;
  const capital=cuota*(1-(1+interes)**(meses-360))/interes;
  return [t,meses,100*(factor-1),valor,capital,100*capital/valor];
});
const [fecha,meses,variacion,valor,capital,ltv]=trayectoria[valle-pico];
const vivienda={
  numero:"09",titulo:"Una hipoteca durante la crisis inmobiliaria",area:"Crisis inmobiliaria",
  fichas:["7.02","8.10","28.02","28.03","28.05"],
  encargo:"El comité de riesgos quiere reconstruir la exposición de una hipoteca concedida en el máximo del índice nacional. Determina si el inmueble cubría el saldo del préstamo en el mínimo posterior y qué información falta para estimar pérdidas.",
  decision:"Solo ves 2007. Antes de conocer el resto de la trayectoria, elige una alerta temprana y explica qué necesitarías para observarla.",
  opciones:["Caída del precio desde la compra","Deuda superior al valor de la garantía","Esfuerzo mensual sobre la renta familiar"],
  descripcion:"INE · IPV general nacional, índice trimestral. El préstamo y la vivienda son ficticios. La vivienda sigue exactamente al índice, sin gastos de venta. El máximo y el mínimo se identifican retrospectivamente dentro de 2007–2015.",
  campos:["Trimestre","IPV"],filas:ipv,inicial:4,base:csv(cabIPV,ipv.slice(0,4)),
  instrucciones:"Compra al cierre del trimestre máximo por 200.000 €. Financia el 80 % con cuotas francesas mensuales vencidas a 30 años y TIN fijo del 4 %. Localiza el mínimo posterior y calcula la variación con signo, la cuota, el valor de la vivienda, el principal pendiente tras la última cuota del trimestre mínimo y la ratio préstamo/valor (LTV).",
  guia:"Cada salto trimestral representa tres pagos. Con i = 0,04/12, la cuota es 160.000 i / [1 − (1+i)^(−360)]. Descuenta las cuotas que quedan en el mínimo. Para el valor multiplica el precio inicial por el cociente de índices. Conserva todos los decimales.",
  ejercicios:[
    ["Variación pico a valle (%)",variacion,"Divide el mínimo posterior por el máximo y resta uno antes de multiplicar por cien."],
    ["Cuota mensual (€)",cuota,"Convierte el TIN a tipo mensual."],
    ["Valor en el mínimo (€)",valor,"Aplica la variación al precio de compra."],
    ["Capital pendiente (€)",capital,"Calcula el valor actual de los pagos pendientes."],
    ["LTV en el mínimo (%)",ltv,"El denominador es el valor de la vivienda en el mínimo."]
  ],
  control:["Variación adicional de la garantía en el mínimo (%)",-30,30,0],
  simular:x=>{
    const v=valor*(1+x/100);
    return `Garantía de ${fmt(v)} € · LTV del ${fmt(100*capital/v)} % · patrimonio neto de ${fmt(v-capital)} €. La cuota se mantiene.`;
  },
  entrega:"Indica los dos trimestres y el número de cuotas. Cuantifica la parte sin cubrir y la recuperación de precio que anularía la brecha. Distingue solvencia patrimonial, capacidad de pago y riesgo de impago.",
  solucion:`Del máximo de ${ipv[pico][0]} al mínimo de ${fecha} pasan ${meses} pagos de ${fmt(cuota)} €. El IPV cambia un ${fmt(variacion)} %. La vivienda vale ${fmt(valor)} € y quedan ${fmt(capital)} € de deuda. La brecha es de ${fmt(capital-valor)} €. Con LTV del ${fmt(ltv)} %, el precio tendría que subir un ${fmt(ltv-100)} % manteniendo fijo el saldo. El hogar podría seguir pagando con su renta. Faltan ingresos, mora, costes de ejecución y valoración local para estimar pérdidas. Elegir el máximo a posteriori agrava deliberadamente el escenario.`,
  criterios:["He identificado los extremos y contado solo las cuotas vencidas.","He separado caída de precio, amortización y patrimonio.","He distinguido pérdida de cobertura e impago y explicado el sesgo retrospectivo."],
  fuentes:[tabla(80270)],resultados:trayectoria,
  replica:programa("INE IPV1209. Hipoteca simulada, TIN 4%, 360 meses.",csv(cabIPV,ipv),"trimestre meses variacion valor capital ltv",
`serie = [(t, float(x)) for t, x in datos]
pico = max(range(len(serie)), key=lambda j: serie[j][1])
valle = min(range(pico, len(serie)), key=lambda j: serie[j][1])
i = .04/12
cuota = 160000*i/(1-(1+i)**(-360))
for j in range(pico, len(serie)):
    t, indice = serie[j]
    m = 3*(j-pico)
    factor = indice/serie[pico][1]
    valor = 200000*factor
    capital = cuota*(1-(1+i)**(m-360))/i
    ltv = 100*capital/valor
    print(t, m, 100*(factor-1), valor, capital, ltv)
    if j == valle:
        control = [100*(factor-1), cuota, valor, capital, ltv]
print("control", *control)`,
`pico <- which.max(d$indice)
valle <- pico-1+which.min(d$indice[pico:nrow(d)])
i <- .04/12
cuota <- 160000*i/(1-(1+i)^(-360))
for (j in pico:nrow(d)) {
  m <- 3*(j-pico)
  factor <- d$indice[j]/d$indice[pico]
  valor <- 200000*factor
  capital <- cuota*(1-(1+i)^(m-360))/i
  ltv <- 100*capital/valor
  cat(d$trimestre[j],m,100*(factor-1),valor,capital,ltv,"\\n")
  if (j==valle) control <- c(100*(factor-1),cuota,valor,capital,ltv)
}
cat("control",control,"\\n")`)
};

const cabEPA="grupo,epa,filas,duplicadas,excluidas,temporales,temporales_epa";
const grupos=[
  ["Privado-H",8270.9,8200,200,100,850,948.6],
  ["Privado-M",7116.5,6550,200,150,820,976.9],
  ["Público-H",1485.6,1300,50,50,255,334.4],
  ["Público-M",2063.1,1510,70,40,405,638.3]
];
const estimaciones=grupos.map(([k,n,r,d,x,a])=>{
  const e=r-d-x;
  return [k,e,100*e/n,n/e,n*a/e];
});
const N=suma(grupos,1),E=suma(estimaciones,1),T=suma(estimaciones,4);
const referencia=100*suma(grupos,6)/N;
const cruda=100*suma(grupos,5)/E,ajustada=100*T/N;
export const sensibilidad=delta=>100*grupos.reduce((s,[,n,r,d,x,a])=>{
  const e=r-d-x;
  return s+a+(n-e)*Math.min(1,Math.max(0,a/e+delta/100));
},0)/N;
const registros={
  numero:"10",titulo:"Integrar un registro con la EPA",area:"Registros y encuestas",
  fichas:["10.02","10.15","21.05","31.01","31.02","31.05","31.06","31.10"],
  encargo:"Una unidad estadística estudia estimar la temporalidad asalariada a partir de un registro incompleto. Define el tratamiento de la cobertura antes de abrir el panel completo y contrasta el resultado con una referencia que no usarás para calibrar.",
  decision:"Observa el sector privado. Elige un tratamiento y explica qué tendría que cumplirse para trasladarlo al sector público.",
  opciones:["Usar la proporción entre personas enlazadas","Aplicar un factor global de expansión","Calibrar por sexo y sector"],
  descripcion:"Media anual de 2025 en miles de personas de 16 y más años. Solo las columnas EPA y Temp. EPA son observadas. H indica hombres y M mujeres. Las filas, duplicados sobrantes, exclusiones y temporales enlazados son simulados. Las exclusiones se aplican tras deduplicar. No se han enlazado personas reales.",
  campos:["Grupo","EPA","Filas","Duplicados","Exclusiones","Temp. enlace","Temp. EPA"],filas:grupos,inicial:2,base:csv(cabEPA,grupos.slice(0,2)),
  instrucciones:"En cada grupo resta duplicados y exclusiones para obtener personas enlazadas E. Calcula la cobertura conjunta frente al total EPA N y la tasa bruta entre enlazados. Expande los temporales de cada grupo por Nₕ/Eₕ y agrega. Reserva Temp. EPA para el contraste final. Expresa la brecha como tasa calibrada menos tasa EPA.",
  guia:"El factor global multiplica tanto numerador como denominador y deja intacta la tasa. Con cuatro factores cambia el peso de cada grupo. Para la sensibilidad conserva los temporales observados en el enlace y cambia solo la tasa de quienes quedan fuera, limitada al intervalo del 0 al 100 %.",
  ejercicios:[
    ["Cobertura total (%)",100*E/N,"Divide la suma de personas depuradas por la suma de los cuatro totales EPA."],
    ["Temporalidad bruta (%)",cruda,"Divide temporales del enlace por personas enlazadas."],
    ["Temporales calibrados (miles)",T,"Suma cuatro estimaciones expandidas."],
    ["Temporalidad calibrada (%)",ajustada,"Divide por el total de asalariados de la EPA."],
    ["Brecha frente a EPA (puntos)",ajustada-referencia,"Resta la tasa de referencia a la calibrada, sin redondear previamente."]
  ],
  control:["Temporalidad de no enlazados menos enlazados por grupo (puntos)",-15,20,0],
  simular:x=>`Temporalidad conjunta del ${fmt(sensibilidad(x))} %. Diferencia frente a EPA de ${fmt(sensibilidad(x)-referencia)} puntos.`,
  entrega:"Compara el ajuste global y el ajuste por grupos. Revisa el dictamen suponiendo cinco puntos más de temporalidad entre no enlazados. Propón una comprobación de calidad del enlace y una salvaguarda de confidencialidad.",
  solucion:`Las ${fmt(E)} mil personas enlazadas cubren el ${fmt(100*E/N)} %. El factor global conserva la tasa del ${fmt(cruda)} %. El grupo de mujeres del sector público tiene menor cobertura y alta temporalidad. Al recuperar el peso de cada grupo se estiman ${fmt(T)} mil temporales (${fmt(ajustada)} %), frente al ${fmt(referencia)} % reconstruido con los agregados EPA redondeados. Con cinco puntos adicionales fuera del enlace se obtiene el ${fmt(sensibilidad(5))} %. Ajustar los márgenes no elimina la selección interna. Auditaría falsos enlaces y omisiones por grupo con una muestra autorizada y publicaría solo agregados tras revisar el riesgo de identificación. La EPA también tiene error de muestreo.`,
  criterios:["He depurado el registro y reservado el contraste externo.","He comparado la tasa bruta, la calibrada y el escenario de selección.","He propuesto controles de enlace y protección estadística."],
  fuentes:[tabla(65979),tabla(65980)],resultados:estimaciones,
  replica:programa("EPA 2025, INE 65979 y 65980. Solo epa y temporales_epa son datos reales. Miles.",csv(cabEPA,grupos),"grupo enlazados cobertura peso temporales_calibrados",
`N = E = A = T = B = 0
for k, *fila in datos:
    n, r, d, x, a, b = map(float, fila)
    e = r-d-x
    assert 0 <= a <= e <= n and e > 0
    print(k, e, 100*e/n, n/e, n*a/e)
    N += n
    E += e
    A += a
    T += n*a/e
    B += b
print("control", 100*E/N, 100*A/E, T, 100*T/N, 100*(T-B)/N)`,
`e <- d$filas-d$duplicadas-d$excluidas
stopifnot(all(e>0 & e<=d$epa & d$temporales>=0 & d$temporales<=e))
w <- d$epa/e
tcal <- w*d$temporales
for (j in seq_len(nrow(d))) {
  cat(d$grupo[j],e[j],100/w[j],w[j],tcal[j],"\\n")
}
N <- sum(d$epa)
cat("control",100*sum(e)/N,100*sum(d$temporales)/sum(e),sum(tcal),100*sum(tcal)/N,100*(sum(tcal)-sum(d$temporales_epa))/N,"\\n")`)
};
export const finales={fiscal,vivienda,registros};
