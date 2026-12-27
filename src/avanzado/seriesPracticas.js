import recursos from "./recursos.js";
import {CNTR,CNTR_OCTUBRE} from "../datos/coyuntura.js";
import {rentas} from "./datos34.js";
import {seminario,integrar} from "./seminarioNumerico.js";

const ine={ref:"INE · CNTR · Rentas, tabla 67825",url:"https://www.ine.es/jaxiT3/Tabla.htm?t=67825"};
const manual={ref:"FMI · Manual de cuentas trimestrales, capítulos 6 y 7",url:"https://www.imf.org/external/pubs/ft/qna/pdf/2017/QNAManual2017text.pdf"};
const jerarquia={ref:"Hyndman y Athanasopoulos · Reconciliación de previsiones",url:"https://otexts.com/fpp3/reconciliation.html"};
const base="INE · CNTR, referencia del 23/12/2026, niveles en M€.";
const nota="Se mantienen los demás argumentos. Es un análisis de sensibilidad, sin reestimar filtros ni parámetros.";
const datos=(filas,detalle="",metodo=manual)=>({filas,fuente:base+" "+detalle,enlaces:[ine,metodo],nota});
const trimestre=(fn,detalle="D.1 ajustada.")=>datos([14,13,12].map(i=>[CNTR[i].periodo,...fn(CNTR[i],rentas[i],CNTR[i-1],rentas[i-1],CNTR_OCTUBRE[i])]),detalle);
const magnitudes=["D.1","D.11","D.12"];
const anuales=(fn,detalle,metodo)=>datos(magnitudes.map((t,j)=>{
  const serie=rentas.slice(8,12).map(r=>r[j+1]);
  return [t,...fn(serie,serie.reduce((s,v)=>s+v,0),j)];
}),"2025 sin ajuste. "+detalle,metodo);
const pares=fn=>datos([14,13,12].map(i=>[CNTR[i].periodo,...fn(CNTR[i],CNTR[i-1],CNTR_OCTUBRE[i],i)]),
  "D.1 = D.11 + D.12, datos ajustados. Se conservan las ediciones de octubre y diciembre de 2026.",jerarquia);
const mezcla=(r,p,o)=>[o.d1,r.d11,r.d12];
const etiquetas="D.1 octubre|D.11 diciembre|D.12 diciembre";
const rama=(i,k)=>CNTR[i][k]-CNTR[i-1][k];
const meses=recursos[22].csv.trim().split("\n").slice(-12).map(l=>+l.split(",")[1]);
export const series={
"15.01":seminario("Auditar el paso de bruto a ajustado",
"Con una descomposición multiplicativa, divide el nivel bruto de D.1 por el ajustado para recuperar el factor conjunto implícito. Mide después el crecimiento trimestral ajustado. Conserva todas las cifras hasta el último paso.",
"¿Por qué puede caer la cifra bruta mientras sube la ajustada?",
"Una caída del factor conjunto puede dominar el aumento subyacente. El cociente mezcla estacionalidad y calendario. El irregular que permanece en la ajustada impide interpretarla como tendencia pura.",
trimestre((r,b,p)=>[b[1],r.d1,p.d1],"D.1 bruta y ajustada."),"Bruto actual|Ajustado actual|Ajustado anterior","Factor conjunto (base 100)|Crecimiento ajustado (%)","100*x/y|100*(y/z-1)",(x,y,z)=>[100*x/y,100*(y/z-1)]),

"15.02":seminario("Sesgo al deshacer el logaritmo",
"Usa como mediana condicional de un ejercicio RegARIMA el último nivel bruto de D.1 observado. Supón un error futuro normal en logaritmos, con desviación típica de 0,08. Recupera la media condicional en niveles y la corrección que separa ambas previsiones.",
"¿Cuándo deja de valer esta corrección?",
"El factor exp(σ²/2) se deriva de la normalidad condicional del error en logaritmos. Asimetría, varianza cambiante o parámetros inciertos aconsejan contrastar residuos y simular trayectorias. La dispersión aquí es supuesta.",
trimestre((r,b)=>[b[1],0.08],"Mediana anclada en D.1 bruta, σ hipotética."),"Mediana de referencia|σ logarítmica","Media condicional (M€)|Corrección (M€)","x*exp(y*y/2)|a-x",(x,y)=>[x*Math.exp(y*y/2),x*(Math.exp(y*y/2)-1)]),

"15.03":seminario("Separar calendario y estacionalidad",
"En una regresión logarítmica de ejemplo atribuye 0,004 por laborable equivalente por encima de la media. Prueba desviaciones de +2, −1 y +1 según el caso. Elimina exp(βd) de D.1 bruta y expresa el cociente entre ese nivel y la cifra oficial ajustada con base 100.",
"¿Por qué no puedes llamar factor estacional oficial al segundo resultado?",
"El efecto laboral se ha supuesto. En una aplicación habría que estimar calendario, fiestas móviles y año bisiesto conjuntamente, comprobar el centrado de los regresores y evitar corregir dos veces la misma festividad.",
trimestre((r,b)=>[b[1],[1,-1,2][+r.periodo.at(-1)-1],0.004,r.d1],"D.1. Días equivalentes y coeficiente simulados."),"Bruto|Desviación de días|β|Ajustado oficial","Corregido solo de calendario (M€)|Factor restante (base 100)","x/exp(y*z)|100*a/w",(x,y,z,w)=>[x/Math.exp(y*z),100*x/Math.exp(y*z)/w]),

"15.04":seminario("Tres perfiles para una misma innovación",
"Trata el cambio de D.1 ajustada como tamaño hipotético de una intervención en t. Con un cambio transitorio de persistencia 0,7, calcula lo que permanece en t+2 y el acumulado de t a t+2. Compara con un impulso y con un escalón.",
"¿Identifica un salto aislado la naturaleza del atípico?",
"En el extremo, impulso, escalón y cambio transitorio pueden encajar el salto inicial. A dos trimestres el impulso deja cero, el escalón conserva el salto completo y el transitorio conserva el 49 %. La clasificación exige nuevas observaciones.",
trimestre((r,b,p)=>[r.d1-p.d1,0.7],"Cambio de D.1 ajustada usado como choque docente."),"Choque inicial|Persistencia","Efecto en t+2 (M€)|Suma en tres trimestres (M€)","x*y*y|x*(1+y+y*y)",(x,y)=>[x*y*y,x*(1+y+y*y)]),

"15.05":seminario("Filtros centrales y estimaciones de extremo",
"Una media centrada 2×4 asigna pesos 1, 2, 2, 2 y 1 divididos por 8. Estima la tendencia local de D.1 bruta y calcula el cociente observado sobre tendencia. Para ubicar la ventana usa el trimestre central como etiqueta.",
"¿Este cálculo reproduce X-11 o SEATS?",
"Ilustra el primer suavizado de un esquema de medias móviles. X-11 itera filtros y controla extremos. SEATS extrae componentes a partir del modelo. El cociente contiene estacionalidad e irregular y exige dos observaciones futuras.",
datos([12,11,10].map(i=>[rentas[i][0],...[0,-2,-1,1,2].map(j=>rentas[i+j][1])]),"D.1 sin ajuste. Ventana centrada de cinco trimestres."),
"Centro|Dos antes|Uno antes|Uno después|Dos después","Media centrada (M€)|Observado sobre tendencia (base 100)","(y+2*z+2*x+2*w+u)/8|100*x/a",(x,y,z,w,u)=>{const a=(y+2*z+2*x+2*w+u)/8;return [a,100*x/a];}),

"15.06":seminario("Control de una exportación de JDemetra+",
"Antes de difundir una corrida multiplicativa conserva versión, especificación, dominio temporal, calendario y diagnósticos. Simula que se perdió precisión al exportar el factor bruto/ajustado con tres decimales. Reconstruye la serie y mide el error absoluto frente al valor de control.",
"¿Rechazarías una especificación si el error supera un millón?",
"Primero repetiría la exportación con precisión completa y comprobaría las unidades. Un fallo de serialización no demuestra un mal ajuste. Estas cifras prueban el control de salida y no proceden de una ejecución local de JDemetra+.",
trimestre((r,b)=>[b[1],+(b[1]/r.d1).toFixed(3),r.d1],"D.1 y factor implícito redondeado para la prueba."),"Bruto|Factor exportado|Ajustado de control","Ajustado reconstruido (M€)|Error absoluto (M€)","x/y|abs(a-z)",(x,y,z)=>[x/y,Math.abs(x/y-z)]),

"15.07":seminario("Buscar un patrón que sobreviva al ajuste",
"Para cada uno de los tres primeros trimestres compara el crecimiento intertrimestral de D.1 ajustada en 2026 con el del mismo trimestre de 2025. Calcula la media de ambas tasas y su diferencia, tomando primero 2026.",
"¿Un signo repetido acredita estacionalidad residual?",
"Con dos años, tendencia y perturbaciones pueden generar el mismo patrón. Amplía la muestra, elimina la dinámica esperada y contrasta conjuntamente efectos trimestrales, autocorrelación en el retardo cuatro y picos espectrales.",
datos([14,13,12].map(i=>[CNTR[i].periodo,...[0,-1,-4,-5].map(j=>CNTR[i+j].d1)]),"D.1 ajustada en niveles."),
"Actual|Anterior|Mismo trimestre de 2025|Precedente de 2025","Tasa trimestral media (%)|Tasa 2026 menos tasa 2025 (pp)","50*(x/y+z/w-2)|100*(x/y-z/w)",(x,y,z,w)=>[50*(x/y+z/w-2),100*(x/y-z/w)]),

"15.08":seminario("Revisión del numerador y arrastre del denominador",
"Compara las ediciones de diciembre y octubre del PIB nominal ajustado. Sustituye primero el numerador manteniendo fijo el denominador antiguo. Mide después la revisión total de la tasa trimestral. La diferencia entre ambas medidas es el efecto de actualizar el denominador.",
"¿Se conserva el reparto al cambiar el orden de sustitución?",
"El cambio total es invariante. En un cociente, el reparto de la interacción depende del orden. Para una atribución simétrica puedes promediar ambos caminos. Las ediciones no identifican por sí solas el efecto de reestimar parámetros.",
datos([14,13,12].map(i=>[CNTR[i].periodo,CNTR[i].pib,CNTR_OCTUBRE[i].pib,CNTR_OCTUBRE[i-1].pib,CNTR[i-1].pib]),"PIB a precios corrientes, 23/12 frente a 30/10/2026."),
"PIB nuevo|PIB antiguo|Previo antiguo|Previo nuevo","Efecto numerador (pp)|Revisión total (pp)","100*(x-y)/z|100*(x/w-y/z)",(x,y,z,w)=>[100*(x-y)/z,100*(x/w-y/z)]),

"15.09":seminario("Denton proporcional con una restricción",
"Considera 2025 como un tramo aislado sin condición inicial. Un nuevo control anual hipotético supera en un 2 % la suma de indicadores trimestrales positivos. Minimiza la suma de cuadrados de las diferencias entre ratios consecutivas de serie corregida e indicador. Obtén la ratio común en base 100 y el cuarto trimestre corregido.",
"¿Bastaría con repetirlo año a año?",
"En un solo año la ratio constante satisface la restricción con coste cero. En varios años, aplicar factores independientes crea saltos en enero. Denton enlaza las fronteras. Cholette-Dagum permite modelizar explícitamente el error de discrepancia.",
anuales((s,t)=>[+(1.02*t).toFixed(2),t,s[3]],"Control anual simulado al 102 %."),
"Control nuevo|Suma de indicadores|Indicador T4","Ratio común (base 100)|T4 corregido (M€)","100*x/y|x*z/y",(x,y,z)=>[100*x/y,x*z/y]),

"15.10":seminario("Cómo distribuye Chow-Lin la discrepancia",
"Usa los cuatro niveles de 2025 como predicción preliminar y eleva el control anual un 1 %. Con errores AR(1) de correlación 0,5, distribuye el residuo en proporción a las sumas por fila de la matriz de covarianzas. Calcula la corrección de un extremo y la de un trimestre interior.",
"¿Por qué la corrección interior supera a la de los extremos?",
"Los pesos de extremo e interior son 1,875 y 2,25 antes de normalizar. Los trimestres centrales tienen más vecinos cercanos. Se condiciona una predicción dada. Estimar una regresión con un único dato anual no permitiría identificar el modelo completo.",
anuales((s,t)=>[+(1.01*t).toFixed(2),t],"Control anual y correlación supuestos."),
"Control nuevo|Suma preliminar","Corrección de T1 (M€)|Corrección de T2 (M€)","(x-y)*1.875/8.25|(x-y)*2.25/8.25",(x,y)=>[(x-y)*1.875/8.25,(x-y)*2.25/8.25]),

"15.11":seminario("Qué rompe la aditividad del ajuste",
"Compara D.1 ajustada publicada con una alternativa indirecta de laboratorio. Divide D.11 bruta por un factor hipotético de 1,03 y D.12 bruta por 0,98. Suma y resta el resultado al agregado publicado. Mantén idéntico el perímetro.",
"¿Se puede deducir con este residuo qué estrategia utiliza el INE?",
"No. Los factores de los componentes son ficticios. El residuo cuantifica el coste de imponer esos dos filtros. Para seleccionar estrategia compara estacionalidad residual, revisiones y coherencia de las series publicadas bajo ambas especificaciones.",
trimestre((r,b)=>[b[2],b[3],r.d1],"D.11 y D.12 brutas, D.1 ajustada."),"Sueldos|Cotizaciones|D.1 de referencia","Suma ajustada simulada (M€)|Referencia menos suma (M€)","x/1.03+y/0.98|z-a",(x,y,z)=>[x/1.03+y/0.98,z-x/1.03-y/0.98]),

"15.12":seminario("Validar una predicción sin mirar el futuro",
"Usa un paseo aleatorio estacional sobre D.1 bruta. Desde el trimestre previo a cada objetivo, pronostica con el valor de hace cuatro trimestres. Si el primer mes observado sugiriera un crecimiento anual del 5 %, actualiza multiplicando la predicción por 1,05. Compara errores absolutos.",
"¿Qué validación falta para recomendar la actualización?",
"El 5 % es un escenario y la historia pertenece a una única edición revisada. Para evaluar en tiempo real hacen falta indicadores fechados, versiones disponibles entonces y orígenes sucesivos. La retropredicción cubriría huecos anteriores, con otra información disponible.",
datos([14,13,12].map(i=>[rentas[i][0],rentas[i-4][1],rentas[i][1]]),"D.1 bruta. Validación retrospectiva con señal simulada."),
"Nivel de hace un año|Realización","Error absoluto base (M€)|Reducción del error (M€)","abs(y-x)|a-abs(y-1.05*x)",(x,y)=>[Math.abs(y-x),Math.abs(y-x)-Math.abs(y-1.05*x)]),

"16.01":seminario("Dos clasificaciones para una misma masa salarial",
"D.1 se puede clasificar por rama de actividad o por componente de renta. Recupera servicios por diferencia frente a agricultura, industria y construcción. Después obtén el peso de los sueldos D.11 en la economía completa. Imagina una matriz de cuatro ramas y dos componentes.",
"¿Bastan los totales marginales para conocer los sueldos de servicios?",
"Hay ocho celdas y solo cinco restricciones independientes porque ambas clasificaciones suman lo mismo. Quedan tres grados de libertad. Multiplicar las cuotas impondría independencia sin contrastarla.",
pares(r=>[r.d1,r.a,r.be,r.f,r.d11]),"D.1|Agricultura|Industria|Construcción|Sueldos","Servicios (M€)|Cuota salarial D.11 en D.1 (%)","x-y-z-w|100*u/x",(x,y,z,w,u)=>[x-y-z-w,100*u/x]),

"16.02":seminario("Proyectar sobre el espacio coherente",
"Mezcla deliberadamente el total de octubre con las dos hojas de diciembre. La matriz de sumas tiene filas (1,1), (1,0) y (0,1). El vector (1,−1,−1) es ortogonal a ambas columnas. Calcula la discrepancia y el total reconciliado con errores de igual varianza e independientes.",
"¿Por qué se corrige un tercio en cada nodo?",
"La proyección euclídea descuenta el residuo multiplicado por el vector normal y dividido por su norma al cuadrado, tres. El total pierde un tercio y cada hoja gana un tercio con signo. La mezcla de ediciones es deliberada.",
pares(mezcla),etiquetas,"Residuo inicial (M€)|Total reconciliado (M€)","x-y-z|x-a/3",(x,y,z)=>[x-y-z,x-(x-y-z)/3]),

"16.03":seminario("Fijar un total o conservar sus componentes",
"Utiliza como referencia superior el total ajustado de octubre y como participaciones las del trimestre previo de la edición de diciembre. Distribuye el total desde arriba para estimar D.11. Desde abajo, arrastra los dos niveles del trimestre previo y calcula la diferencia del total superior respecto a su suma.",
"¿Es una comparación en tiempo real de dos algoritmos?",
"Las hojas proceden de una edición posterior. Es un ejercicio de reparto retrospectivo. Una comparación predictiva exigiría congelar los datos disponibles en el origen. En una jerarquía profunda también cabe fijar una rama intermedia y repartir solo dentro de ella.",
pares((r,p,o)=>[o.d1,p.d11,p.d12]),"Total superior|D.11 previa|D.12 previa","D.11 descendente (M€)|Total superior menos ascendente (M€)","x*y/(y+z)|x-y-z",(x,y,z)=>[x*y/(y+z),x-y-z]),

"16.04":seminario("MinT con una única restricción",
"Combina total y hojas de distintas ediciones como pronósticos base simulados. Supón errores independientes con varianzas relativas 4, 2 y 1 para D.1, D.11 y D.12. Bajo insesgadez, la proyección ponderada resta 4/7 de la discrepancia al total y distribuye el resto entre las hojas.",
"¿Qué control falta después de obtener las dos respuestas?",
"Suma a D.12 un séptimo de la discrepancia y comprueba la igualdad exacta antes de redondear. Cuando las covarianzas son relevantes, los pesos dependen de la matriz completa. La diagonal se ha supuesto, no estimado.",
pares(mezcla),etiquetas,"Total MinT (M€)|Sueldos MinT (M€)","x-4*(x-y-z)/7|y+2*(x-y-z)/7",(x,y,z)=>[x-4*(x-y-z)/7,y+2*(x-y-z)/7]),

"16.05":seminario("Estimar y regularizar una covarianza",
"Toma los errores de una previsión ingenua de un trimestre, observado menos dato anterior, en D.11 y D.12. Calcula la covarianza muestral centrada de tres pares consecutivos y contráela un 40 % hacia una matriz diagonal que conserva las varianzas. Las tres ventanas se solapan.",
"¿Por qué la matriz de tres nodos puede ser singular?",
"Con tres observaciones centradas el rango máximo es dos. Si el agregado cumple la identidad, hay además dependencia lineal. La contracción mejora el condicionamiento con varianzas positivas, pero la muestra sigue siendo muy pequeña.",
datos([14,13,12].map(i=>[CNTR[i].periodo,...["d11","d12"].flatMap(k=>[2,1,0].map(j=>rama(i-j,k)))]),"Errores en M€, ventana terminada en el trimestre indicado.",jerarquia),
"D.11 t−2|D.11 t−1|D.11 t|D.12 t−2|D.12 t−1|D.12 t","Covarianza (M€²)|Covarianza regularizada (M€²)","(x*w+y*u+z*v-(x+y+z)*(w+u+v)/3)/2|0.6*a",(x,y,z,w,u,v)=>{const a=(x*w+y*u+z*v-(x+y+z)*(w+u+v)/3)/2;return [a,0.6*a];}),

"16.06":seminario("De meses a trimestres y al año",
"Construye la fila trimestral de la matriz temporal con tres unos en los meses correspondientes. Suma el flujo de pasajeros y calcula su cuota en el año natural de 1960. Conserva fijo el total anual durante la simulación y piensa qué ajuste tendrían que absorber los otros nueve meses.",
"¿Cómo cambiaría la fila para un saldo al cierre?",
"En un stock al cierre seleccionarías el último mes. En un índice de precios puede corresponder una media con ponderaciones. Sumar observaciones mensuales solo es válido si representan flujos aditivos sin solapamiento.",
{nota,fuente:"R datasets · AirPassengers, miles de pasajeros mensuales, 1960.",enlaces:[{ref:"R · AirPassengers",url:"https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/AirPassengers.html"},jerarquia],
filas:[3,2,1].map(q=>["1960T"+(q+1),...meses.slice(q*3,q*3+3),meses.reduce((s,v)=>s+v,0)])},
"Primer mes|Segundo mes|Tercer mes|Año completo","Trimestre (miles)|Peso anual (%)","x+y+z|100*a/w",(x,y,z,w)=>[x+y+z,100*(x+y+z)/w]),

"16.07":seminario("Intervalos coherentes bajo dependencia",
"Centra dos predicciones normales de D.11 y D.12 en sus niveles publicados. Supón desviaciones típicas del 1 % y del 2 % del nivel, respectivamente, y correlación 0,5. Calcula la desviación del total y su percentil 95 unilateral con cuantil normal 1,644854.",
"¿Por qué no se suman los dos percentiles marginales?",
"La varianza del total incorpora dos veces la covarianza. Sumar extremos equivale aquí a correlación perfecta positiva. Para modelos no gaussianos, suma primero las hojas de cada trayectoria conjunta y toma después el cuantil.",
pares(r=>[r.d11,r.d12]),"Media D.11|Media D.12","Desviación del total (M€)|Percentil 95 (M€)","sqrt((0.01*x)**2+(0.02*y)**2+0.0002*x*y)|x+y+1.644854*a",(x,y)=>{const a=Math.sqrt((.01*x)**2+(.02*y)**2+.0002*x*y);return [a,x+y+1.644854*a];}),

"16.08":seminario("Pérdida por nivel y prioridad institucional",
"Evalúa la edición de octubre con diciembre como referencia. Toma los errores firmados de las tres series, calcula la media de errores absolutos en las hojas y combina esa media con el error absoluto del total asignando 50 % a cada nivel.",
"¿Es esto una evaluación de pronósticos fuera de muestra?",
"Mide distancia entre ediciones, sin asumir que diciembre sea el valor definitivo. Un total exacto puede ocultar errores de signo opuesto. La regla de ponderación debe elegirse antes de ver los resultados y reflejar el uso institucional.",
pares((r,p,o)=>[o.d11-r.d11,o.d12-r.d12,o.d1-r.d1]),"Error D.11|Error D.12|Error D.1","Error absoluto medio de hojas (M€)|Pérdida equilibrada (M€)","(abs(x)+abs(y))/2|(a+abs(z))/2",(x,y,z)=>[(Math.abs(x)+Math.abs(y))/2,(Math.abs(x)+Math.abs(y)+2*Math.abs(z))/4]),

"16.09":seminario("Conservar un agregado anual vinculante",
"Se fija el total anual bruto de cada rúbrica y se simula una revisión al alza del primer trimestre del 1 %. Mantén el total y reparte la compensación entre los restantes según sus pesos originales. Obtén el nuevo T1 y la variación porcentual común de T2 a T4.",
"¿Puedes exigir simultáneamente este reparto por separado a D.1 y sus dos componentes?",
"En general las ratios de compensación difieren y la suma horizontal puede romperse. Apila las restricciones anuales y trimestrales, elimina las redundantes y concilia conjuntamente. La restricción empleada aquí es didáctica.",
anuales((s,t)=>[s[0],t],"Revisión de T1 simulada.",jerarquia),"T1 original|Control anual","T1 revisado (M€)|Ajuste común restante (%)","1.01*x|100*(x-a)/(y-x)",(x,y)=>[1.01*x,-x/(y-x)]),

"16.10":seminario("Prueba de integridad tras el redondeo",
"Un sistema exporta el total y ambas hojas ajustadas en centenas de millones con redondeo independiente. Calcula el residuo del fichero y corrige solo la hoja de menor valor manteniendo fijos el total y los sueldos. Comprueba después el resultado contra el original en M€.",
"¿Cómo automatizarías la aceptación de una entrega?",
"Valida primero claves únicas, frecuencia, edición y unidad. Comprueba la igualdad en precisión completa antes de aplicar una política de redondeo acordada. Registra el ajuste y conserva el original. Si el origen del error es una edición mezclada, corrige el origen.",
pares(r=>[r.d1,r.d11,r.d12].map(v=>Math.round(v/100)*100)),
"Total redondeado|Sueldos redondeados|Cotizaciones redondeadas","Residuo (M€)|Cotizaciones conciliadas (M€)","x-y-z|z+a",(x,y,z)=>[x-y-z,x-y])
};
export const ampliarSeries=f=>integrar(f,series);
