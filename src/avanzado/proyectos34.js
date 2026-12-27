import {programa} from "./programa.js";
import recursos from "./recursos.js";
import {indices} from "./datos26.js";

const fmt=x=>x.toLocaleString("es-ES",{maximumFractionDigits:2});
const csv=(cab,filas)=>[cab,...filas.map(f=>f.join(","))].join("\n");
const electrica=recursos[29].csv.trim().split("\n").at(-1).split(",").slice(1).map(Number);
const supuestos=[["Central",25,10,950],["Adverso",20,15,1150],["Favorable",30,5,850]];
const parque=supuestos.map(([k,...v])=>[k,...electrica,...v]);
const cabEnergia="escenario,renovables_gwh,cuota_pct,ciclos_pct,factor_pct,vertido_pct,capex_eur_kw";
export function sustituir([k,r,s,c,f,v,p]){
  const total=r/(s/100),objetivo=total*(c/100)*.25;
  const gw=objetivo/(8784*(f/100)*(1-v/100));
  const millones=gw*p;
  const coste=1000*millones*(.05/(1-1.05**(-25))+.02)/objetivo;
  return [k,total,objetivo,gw,millones,coste,s+100*objetivo/total];
}
const escenarios=parque.map(sustituir);
const [,total,objetivo,gw,inversion,coste,cuota]=escenarios[0];

const energia={
  numero:"05",titulo:"Sustituir generación de gas por renovables",area:"Transición energética",
  fichas:["2.10","5.15","7.03","7.12","29.01","29.03","29.04","29.07"],
  encargo:"Una agencia regional estudia cubrir con nueva generación renovable el equivalente al 25 % de la producción anual española de ciclos combinados de 2024. Prepara una prefactibilidad nacional y explica qué necesitarías para decidir sobre la red local.",
  decision:"Elige un criterio de decisión y anticipa un riesgo que no pueda resolverse con un balance anual.",
  opciones:["Minimizar el coste por MWh entregado","Limitar la inversión inicial a 5.000 M€","Condicionar la decisión a una simulación horaria"],
  descripcion:"Red Eléctrica, España 2024. La generación renovable y las dos cuotas son observadas y están redondeadas. El factor de capacidad antes de vertidos, el porcentaje de producción que se vierte y la inversión por kW son supuestos. Todos los escenarios mantienen fija la energía anual entregada.",
  campos:["Escenario","Renovables (GWh)","Cuota renovable (%)","Ciclos (%)","Factor (%)","Vertido (%)","€/kW"],filas:parque,inicial:1,
  base:csv(cabEnergia,parque.slice(0,1)),
  instrucciones:"Resuelve el escenario central. Recupera la producción total dividiendo la renovable por su cuota. Sustituye una cuarta parte de los ciclos. Usa las 8.784 horas de 2024, un horizonte de 25 años, coste de capital real del 5 % y operación anual igual al 2 % de la inversión. Anualiza con una renta constante vencida. Supón un año representativo de igual producción durante toda la vida útil. Calcula el coste por MWh entregado sin red, respaldo ni almacenamiento.",
  guia:"Un GW durante una hora produce un GWh. Multiplica las horas por factor y por uno menos vertido. Un GW equivale a un millón de kW. El factor de recuperación del capital es r / [1 − (1+r)^(−n)]. Divide la suma anualizada en M€ por los GWh útiles y multiplica por 1.000 para obtener €/MWh.",
  ejercicios:[
    ["Generación total estimada (GWh)",total,"Usa 0,568 como cuota."],
    ["Energía a sustituir (GWh)",objetivo,"El 25 % se aplica a los ciclos."],
    ["Potencia instalada (GW)",gw,"Descuenta las pérdidas de producción una sola vez."],
    ["Inversión inicial (M€)",inversion,"Multiplica GW por €/kW."],
    ["Coste anualizado (€/MWh)",coste,"Añade operación y revisa la conversión de unidades."]
  ],
  control:["Vertido en el escenario central (%)",0,35,10],
  simular:x=>{
    const f=parque[0].slice();f[5]=x;
    const [,,,pot,inv,c]=sustituir(f);
    return `${fmt(pot)} GW · ${fmt(inv)} M€ · ${fmt(c)} €/MWh entregado.`;
  },
  entrega:"Compara las tres inversiones con el límite de 5.000 M€. Estima la nueva cuota renovable y especifica qué condiciones horarias impedirían ejecutar la sustitución.",
  solucion:`El objetivo útil es ${fmt(objetivo)} GWh. Con ${fmt(gw)} GW se alcanza una cuota aproximada del ${fmt(cuota)} % manteniendo constante el total. La inversión central de ${fmt(inversion)} M€ y la favorable de ${fmt(escenarios[2][4])} M€ caben en el límite. La adversa asciende a ${fmt(escenarios[1][4])} M€. Recomendaría financiar primero el estudio horario. El coste central de ${fmt(coste)} €/MWh solo cubre la planta. Falta valorar congestión, potencia firme, perfil de demanda y combustible realmente desplazado antes de calcular emisiones evitadas.`,
  criterios:["He distinguido GWh, GW y energía útil tras vertidos.","He contrastado los tres escenarios y el límite de gasto.","He identificado los datos horarios que faltan."],
  fuentes:[["Red Eléctrica · Balance de 2024","https://www.ree.es/es/sala-de-prensa/actualidad/nota-de-prensa/2025/03/la-produccion-renovable-crece-en-Espana-un-10-3-por-ciento-2024-alcanza-mayores-registros"]],
  resultados:escenarios,
  replica:programa("Red Eléctrica 2024. Factor, vertido y capex simulados.",csv(cabEnergia,parque),"escenario total_gwh objetivo_gwh gw inversion_meur eur_mwh cuota_pct",
`for k,*fila in datos:
    r,s,c,f,v,p = map(float,fila)
    total = r/(s/100)
    meta = total*c/400
    gw = meta/(8784*f/100*(1-v/100))
    inversion = gw*p
    coste = inversion*(.05/(1-1.05**(-25))+.02)*1000/meta
    print(k,total,meta,gw,inversion,coste,s+c/4)
    if k=="Central":
        control = total,meta,gw,inversion,coste
print("control",*control)`,
`total <- d$renovables_gwh*100/d$cuota_pct
meta <- total*d$ciclos_pct/400
gw <- meta/(8784*d$factor_pct/100*(1-d$vertido_pct/100))
inv <- gw*d$capex_eur_kw
coste <- 1000*inv*(0.05/(1-1.05^(-25))+0.02)/meta
for (i in seq_len(nrow(d))) cat(d$escenario[i],total[i],meta[i],gw[i],inv[i],coste[i],d$cuota_pct[i]+d$ciclos_pct[i]/4,"\\n")
cat("control",total[1],meta[1],gw[1],inv[1],coste[1],"\\n")`)
};

// Ejercicios fiscales terminados en enero del año siguiente. Millones de euros.
const cuentas=[[2023,35947,6809,6934,1872,11406,4123,1428,30],[2024,38632,7554,7486,2672,11495,4180,1542,0]];
const cabEmpresa="ejercicio,ventas,ebit,caja_operaciones,inversion,posicion_neta,arrend_lp,arrend_cp,minoritarios";
export function descontar(wacc){
  if(wacc<=.02)throw new RangeError("El coste de capital debe superar el crecimiento perpetuo");
  const [,ventas,ebit,caja,inv,neta,lp,cp,minor]=cuentas[1];
  const flujo=ebit*.75*.7;
  const explicito=[1,2,3].reduce((s,t)=>s+flujo*(1.04/(1+wacc))**t,0);
  const terminal=flujo*1.04**3*1.02/(wacc-.02)/(1+wacc)**3;
  const ev=explicito+terminal;
  return [100*wacc,100*ebit/ventas,caja-inv,flujo,explicito,terminal,ev,ev+neta-lp-cp-minor];
}
const valoraciones=[.07,.08,.09].map(descontar);
const [,margen,libre,normal,explicito,terminal,ev,patrimonio]=valoraciones[1];
const valoracion={
  numero:"06",titulo:"Valoración de Inditex al cierre de 2024",area:"Contabilidad y finanzas corporativas",
  fichas:["5.10","6.08","6.11","7.04","7.05","7.08","7.09","8.04","9.03"],
  encargo:"Prepara una nota histórica de valoración para un comité de análisis. Compara el crecimiento operativo y la caja publicada de Inditex, construye un flujo normalizado y explica cuánto depende el resultado del valor terminal.",
  decision:"Escoge la comprobación prioritaria y explica qué incertidumbre te impediría defender una cifra única.",
  opciones:["Reconciliar caja e inversión","Contrastar el múltiplo EV/EBIT","Estresar el coste de capital"],
  descripcion:"Consolidado en millones de euros. El ejercicio 2024 termina el 31 de enero de 2025. La caja operativa del cuadro de gestión ya descuenta los pagos fijos de arrendamientos. La posición financiera neta positiva representa caja neta y excluye esos pasivos. Se usa el cierre como fecha de valoración retrospectiva.",
  campos:["Ejercicio","Ventas","EBIT","Caja operativa","Inversión","Posición neta","Alquiler LP","Alquiler CP","Minoritarios"],filas:cuentas,inicial:1,base:csv(cabEmpresa,cuentas.slice(0,1)),
  instrucciones:"Calcula el margen EBIT y el flujo libre publicado de 2024. Para la valoración, parte del EBIT, aplica un impuesto hipotético del 25 % y reinvierte el 30 % del resultado operativo después de impuestos, incluyendo la renovación de derechos de uso. Proyecta ese flujo libre de la empresa (FCFF) con crecimiento nominal del 4 % durante tres años. Desde el cuarto año crece al 2 % perpetuo. Descuenta a fin de año al 8 % nominal. Añade toda la caja neta y deduce los pasivos por arrendamiento y minoritarios para aproximar el patrimonio de la dominante. Omite otros ajustes.",
  guia:"Obtén FCFF₀ = EBIT × 0,75 × 0,70. El terminal en el año 3 es FCFF₃ × 1,02 / (WACC − 0,02). Descuéntalo tres periodos y suma los tres flujos explícitos descontados. No apliques el puente de deuda por alquileres al flujo de caja de gestión, que ya incorpora sus pagos.",
  ejercicios:[
    ["Margen EBIT de 2024 (%)",margen,"Divide EBIT entre ventas."],
    ["Caja libre publicada de 2024 (M€)",libre,"Resta inversión a la caja operativa."],
    ["FCFF normalizado inicial (M€)",normal,"Aplica la reinversión al resultado después de impuestos."],
    ["Valor de empresa al 8 % (M€)",ev,"El año 4 solo entra en el valor terminal."],
    ["Patrimonio aproximado (M€)",patrimonio,"Añade posición neta y deduce los dos pasivos por arrendamiento y minoritarios."]
  ],
  control:["Coste de capital nominal (puntos básicos)",500,1200,800],
  simular:x=>{
    const [,,,,,t,e,p]=descontar(x/10000);
    return `WACC del ${fmt(x/100)} % · Patrimonio de ${fmt(p)} M€ · Terminal del ${fmt(100*t/e)} % del valor de empresa.`;
  },
  entrega:"Compara 2023 con 2024. Defiende un intervalo usando el 7 % y el 9 %, calcula el múltiplo central EV/EBIT y explica el tratamiento de los arrendamientos. Identifica dos supuestos que auditarías.",
  solucion:`El EBIT crece un ${fmt(100*(7554/6809-1))} %, pero la caja libre de gestión baja de 5.062 a 4.814 M€ porque la inversión aumenta más que la caja operativa. El FCFF normalizado se construye por separado. Al 8 %, la fase explícita aporta ${fmt(explicito)} M€ y el terminal descontado ${fmt(terminal)} M€ (${fmt(100*terminal/ev)} % del total). El múltiplo implícito es ${fmt(ev/7554)} veces EBIT. Al considerar la financiación por alquileres se restan 5.722 M€ en el puente. Entre el 9 % y el 7 %, el patrimonio va de ${fmt(valoraciones[2][7])} a ${fmt(valoraciones[0][7])} M€. Revisaría la reinversión a largo plazo y la caja realmente excedentaria. Es una valoración docente condicionada a estos supuestos.`,
  criterios:["He distinguido la caja publicada del FCFF normalizado.","He conciliado el puente al patrimonio sin doble descuento de alquileres.","He cuantificado el riesgo terminal y el intervalo."],
  fuentes:[["CNMV · Resultados anuales 2024 de Inditex","https://www.cnmv.es/webservices/verdocumento/ver?t=%7B97b08ff7-fe8c-4419-8726-52d3d715e7ea%7D"],["Inditex · Cuentas consolidadas 2024","https://www.inditex.com/itxcomweb/api/media/d2407831-0359-41b2-ba3e-654383b27ffb/Cuentasanualeseinformedegestion2024consolidado.pdf?t=1742203269059"]],
  resultados:valoraciones,
  replica:programa("Inditex 2023-2024, M€. Supuestos docentes, flujos nominales a cierre.",csv(cabEmpresa,cuentas),"wacc margen caja_libre fcff0 explicito terminal ev patrimonio",
`_,ventas,ebit,caja,inv,neta,lp,cp,minor = map(float,list(datos)[-1])
f = ebit*.75*.70
for tipo in (7,8,9):
    w = tipo/100
    a = sum(f*(1.04/(1+w))**j for j in (1,2,3))
    b = f*1.04**3*1.02/(w-.02)/(1+w)**3
    e = a+b
    p = e+neta-lp-cp-minor
    print(tipo,100*ebit/ventas,caja-inv,f,a,b,e,p)
    if tipo==8:
        control = 100*ebit/ventas,caja-inv,f,e,p
print("control",*control)`,
`options(digits=16)
u <- tail(d,1)
m <- 100*u$ebit/u$ventas
l <- u$caja_operaciones-u$inversion
f <- u$ebit*.75*.7
for (tipo in 7:9) {
  w <- tipo/100
  flujos <- f*1.04^(1:3)
  a <- sum(flujos/(1+w)^(1:3))
  b <- flujos[3]*1.02/(w-.02)/(1+w)^3
  e <- a+b
  p <- e+u$posicion_neta-u$arrend_lp-u$arrend_cp-u$minoritarios
  cat(tipo,m,l,f,a,b,e,p,"\\n")
  if (tipo==8) control <- c(m,l,f,e,p)
}
cat("control",control,"\\n")`)
};

const cotizaciones=indices.slice(-401).map(f=>[f.sesion,f.dax,f.cac]);
const cabCartera="sesion,dax,cac";
const media=a=>a.reduce((s,x)=>s+x,0)/a.length;
const cov=(a,b)=>{
  const x=media(a),y=media(b);
  return a.reduce((s,v,i)=>s+(v-x)*(b[i]-y),0)/(a.length-1);
};
export function estimarPeso(precios){
  const retornos=k=>precios.slice(1,301).map((fila,i)=>fila[k]/precios[i][k]-1);
  const a=retornos(1),b=retornos(2),va=cov(a,a),vb=cov(b,b),c=cov(a,b);
  if(va+vb-2*c<=1e-14)throw Error("Falta variación en el diferencial");
  return Math.min(1,Math.max(0,(vb-c)/(va+vb-2*c)));
}
const peso=estimarPeso(cotizaciones);
export function evaluarPeso(w){
  const r=cotizaciones.slice(301).map((fila,i)=>{
    const anterior=cotizaciones[i+300];
    return w*(fila[1]/anterior[1]-1)+(1-w)*(fila[2]/anterior[2]-1);
  });
  const volatilidad=100*Math.sqrt(252*cov(r,r));
  const acumulada=100*(r.reduce((s,v)=>s*(1+v),1)-1);
  const cola=-100*media([...r].sort((a,b)=>a-b).slice(0,5));
  return [100*w,volatilidad,acumulada,cola];
}
const evaluaciones=[peso,.5,1,0].map(evaluarPeso);
const [[porcentaje,vol,ret,es],[,refVol,refRet,refEs]]=evaluaciones;
const cartera={
  numero:"07",titulo:"¿Resiste fuera de muestra la cartera de mínima varianza?",area:"Gestión de carteras",
  fichas:["4.06","8.05","8.10","16.05","16.08","26.01","26.03","26.04"],
  encargo:"Un comité de riesgos quiere sustituir una mezcla equiponderada de dos índices europeos. Compara la regla actual con una cartera de varianza mínima, estima el peso sin ver la ventana de evaluación y comprueba la pérdida media en las peores sesiones.",
  decision:"Predefine una regla de selección para evitar elegir el objetivo después de ver la prueba. Registra el peso que obtienes con la muestra inicial y justifica tus límites.",
  opciones:["Priorizar menor volatilidad","Exigir también menor pérdida en cola","Mantener 50/50 salvo mejora material"],
  descripcion:"EuStockMarkets, sesiones 1460 a 1860. Primero usa los 301 cierres hasta 1760. Calcula 300 rendimientos simples y las varianzas muestrales vD y vC y covarianza c. El peso DAX es (vC−c)/(vD+vC−2c), limitado a [0,1]. La otra parte se asigna al CAC. Son series históricas en moneda local, sin conversión de divisas, sin costes ni homogeneización de dividendos.",
  campos:["Sesión","DAX","CAC"],filas:cotizaciones,inicial:301,base:csv(cabCartera,cotizaciones.slice(0,301)),
  instrucciones:"Congela el peso estimado. Evalúa desde el cierre 1760 hasta el 1860 con 100 retornos simples y rebalanceo diario al peso fijo. Usa desviación típica muestral por √252, rendimiento compuesto del periodo y pérdida media de los cinco peores días (ES al 95 %). Repite para la cartera 50/50 y resta su volatilidad a la de mínima varianza.",
  guia:"El primer rendimiento de prueba usa 1761 sobre 1760. Calcula cada retorno como w·rD + (1−w)·rC. Compón los factores diarios del conjunto. La cola se calcula sobre retornos diarios de la cartera, con signo cambiado para mostrar pérdidas. No anualices ese ES.",
  ejercicios:[
    ["Peso DAX estimado (%)",porcentaje,"Ajusta solo con las 300 primeras variaciones."],
    ["Volatilidad anualizada de prueba (%)",vol,"Usa 99 en el denominador de la varianza."],
    ["Rentabilidad acumulada en 100 sesiones (%)",ret,"Multiplica factores diarios y resta uno."],
    ["ES diario al 95 % (%)",es,"Promedia las cinco peores pérdidas con el peso congelado."],
    ["Volatilidad mínima estimada menos 50/50 (pp)",vol-refVol,"Compara volatilidades anualizadas en la misma ventana."]
  ],
  control:["Peso alternativo del DAX (%)",0,100,50],
  simular:x=>{
    const [,v,r,e]=evaluarPeso(x/100);
    return `En las 100 sesiones de prueba, volatilidad anualizada del ${fmt(v)} %, rendimiento acumulado del ${fmt(r)} % y ES diario del ${fmt(e)} %. Ajustar el peso aquí es un análisis posterior.`;
  },
  entrega:"Redacta una recomendación para el caso histórico aplicando tu regla inicial. Compara riesgo, cola y rentabilidad. Explica qué pasaría si eligieras el peso con la ventana de prueba y qué costes faltan.",
  solucion:`El entrenamiento asigna ${fmt(porcentaje)} % al DAX. En prueba, la volatilidad es ${fmt(vol)} % frente a ${fmt(refVol)} % con la regla simple. El ES diario es ${fmt(es)} % frente a ${fmt(refEs)} % y la rentabilidad acumulada es ${fmt(ret)} % frente a ${fmt(refRet)} %. ${vol<refVol&&es<refEs?"Las dos medidas de riesgo respaldan la alternativa en este tramo.":"La alternativa no mejora ambas medidas de riesgo en este tramo."} Exigiría más ventanas sucesivas y una prueba con costes, divisa común y series de retorno total comparables. Seleccionar ahora el mejor peso contaminaría la prueba. El ES depende de solo cinco días.`,
  criterios:["He congelado la estimación antes del primer retorno de prueba.","He comparado ambas reglas en la misma ventana y con las mismas unidades.","He identificado riesgos de implementación y de selección retrospectiva."],
  fuentes:[["R datasets · EuStockMarkets","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html"]],
  resultados:evaluaciones,
  replica:programa("EuStockMarkets, 301 niveles de entrenamiento y 100 retornos de prueba. Python 3.8+.",csv(cabCartera,cotizaciones),"peso_dax volatilidad rentabilidad es",
`from statistics import mean, stdev
from math import sqrt, prod
p = [list(map(float,f)) for f in datos]
a,b = [[y[j]/x[j]-1 for x,y in zip(p,p[1:])] for j in (1,2)]
d = [x-y for x,y in zip(a[:300],b[:300])]
m = mean(d)
w = -sum((x-m)*y for x,y in zip(d,b[:300]))/sum((x-m)**2 for x in d)
salida = []
for k in (min(1,max(0,w)),.5,1,0):
    r = [k*x+(1-k)*y for x,y in zip(a[300:],b[300:])]
    fila = (100*k,100*sqrt(252)*stdev(r),100*(prod(1+x for x in r)-1),-100*mean(sorted(r)[:5]))
    salida.append(fila)
    print(*fila)
print("control",*salida[0],salida[0][1]-salida[1][1])`,
`tasas <- function(x) diff(x)/head(x,-1)
r <- cbind(tasas(d$dax),tasas(d$cac))
v <- cov(r[1:300,])
w <- max(0,min(1,(v[2,2]-v[1,2])/(sum(diag(v))-2*v[1,2])))
evaluar <- function(k) {
  x <- drop(r[301:400,] %*% c(k,1-k))
  100*c(k,sd(x)*sqrt(252),prod(1+x)-1,-mean(sort(x)[1:5]))
}
for (k in c(w,.5,1,0)) cat(evaluar(k),"\\n")
cat("control",evaluar(w),evaluar(w)[2]-evaluar(.5)[2],"\\n")`)
};
export const nuevos={energia,valoracion,cartera};
