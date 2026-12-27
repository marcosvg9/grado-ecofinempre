import {entregas} from "./entregasCSV.js";
import {seminario,integrar} from "./seminarioNumerico.js";
import {cesta,rentas} from "./datos34.js";
import {ctnfsi} from "./datos5.js";
import {ensayo} from "./datos27.js";
import {emisiones} from "./datos29.js";
import {ENLACES,EURIBOR} from "../datos/coyuntura.js";
import {pib,exportaciones} from "./datosHistoria.js";

const ine=(ref,t)=>({ref:"INE · "+ref,url:"https://www.ine.es/jaxiT3/Tabla.htm?t="+t});
const epf=ine("EPF, cantidades y valores unitarios por hogar",73844);
const experimento={ref:"Blumenstock, Callen y Ghani (2018) · Tabla 1, panel A",url:"https://www.jblumenstock.com/files/papers/bcg_2018_aer.pdf#page=11"};
const cesta3=cesta.slice(0,3);
const datos=(fuente,filas,...enlaces)=>({fuente,filas,enlaces,nota:"La variación es hipotética. Se mantienen los otros datos de la fila."});
const num=n=>n.toLocaleString("es-ES",{maximumFractionDigits:2});
const aceites=(fn,nota)=>datos("INE · EPF, aceite de oliva por hogar. "+nota,cesta3.map(([a,,,,,q,p])=>["A"+a,...fn(q,p)]),epf);

// El mismo comentario se calcula para la solución y para cada posición del control.
function taller(titulo,marco,pregunta,respuesta,base,entradas,salidas,formulas,calcular,leer){
  const t=seminario(titulo,marco,pregunta,respuesta,base,entradas,salidas,formulas,calcular);
  t.escenarios.forEach((s,i)=>{
    const [,x,...resto]=base.filas[i];
    const comentario=p=>leer(...s.calcular(p),x*(p/100),...resto);
    t.casos[i].solucion.splice(2,0,comentario(100));
    s.interpretar=p=>`${s.caso} · ${entradas.split("|")[0]} = ${num(x*(p/100))}. ${comentario(p)} ${respuesta}`;
  });
  return t;
}

const fundamentos={
"1.01":taller("¿Cuánto pan cuesta un litro de leche?",
  "Reconstruye el gasto anual de un hogar en pan y leche entera multiplicando las cantidades medias por sus valores unitarios. Mantén ese presupuesto fijo y calcula los kilos de pan a los que tendría que renunciar para comprar diez litros más de leche. Supón bienes divisibles y precios constantes.",
  "¿Esta recta es una frontera de producción?",
  "La pendiente recoge un intercambio de mercado para el hogar. Una frontera productiva exigiría observar tecnología y recursos. Las medias de la encuesta permiten construir una cesta representativa, sin identificar las preferencias de una familia.",
  datos("INE · EPF. Cantidades y valores unitarios medios de pan y leche. El incremento de leche es hipotético.",cesta3.map(([a,q,p,l,r])=>["A"+a,p,q,r,l,10]),epf),
  "Pan (€/kg)|Pan (kg)|Leche (€/l)|Leche (l)|Leche adicional (l)","Presupuesto reconstruido (€)|Pan sacrificado (kg)","x*y+z*w|z*u/x",
  (x,y,z,w,u)=>[x*y+z*w,z*u/x],(a,b,x,y)=>`Tras el cambio quedan ${num(y-b)} kg de pan. El ahorro de ${num(b*x)} € financia exactamente la leche adicional.`),
"1.02":taller("Desplazar la oferta y volver a equilibrar el mercado",
  "Haz pasar una demanda y una oferta lineales por el par de cantidad y valor unitario de cada año. Por cada euro de subida, la demanda baja dos litros y la oferta sube tres. Una pérdida de cosecha retira x litros a cualquier precio. Calcula el nuevo precio de equilibrio y la cantidad por hogar.",
  "¿Por qué la caída de las compras es menor que la pérdida inicial?",
  "Al subir el precio también aumenta la cantidad ofrecida sobre la nueva curva. El ajuste reparte la escasez entre esa respuesta y el recorte de demanda. Un solo par observado admite muchas pendientes posibles.",
  aceites((q,p)=>[3,q,p,2,3],"El choque y las dos pendientes son supuestos de aula."),
  "Pérdida (l)|Cantidad inicial (l)|Precio inicial (€/l)|Pendiente absoluta de demanda (l/€)|Pendiente de oferta (l/€)","Nuevo precio (€/l)|Cantidad de equilibrio (l)","z+x/(w+u)|y-w*(a-z)",
  (x,y,z,w,u)=>[z+x/(w+u),y-w*x/(w+u)],(a,b,x,y,z)=>`El precio sube ${num(a-z)} €/l. Las compras bajan ${num(y-b)} l y la respuesta de oferta cubre ${num(x-y+b)} l.`),
"1.03":taller("¿El gasto cambia en la dirección del precio?",
  "Calcula la elasticidad arco con signo del consumo de aceite entre dos años. Divide cada diferencia por la media de sus dos extremos antes de obtener el cociente de variaciones. Calcula después la variación porcentual del gasto reconstruido sobre el año inicial.",
  "¿Se puede usar directamente esta elasticidad para predecir una subida del IVA?",
  "La renta, la composición de los hogares, la calidad y los productos sustitutivos también cambian. Aquí se describe el movimiento entre dos observaciones. Para aislar la demanda haría falta una variación del precio independiente de esos factores.",
  datos("INE · EPF, aceite de oliva. Cada fila termina en el año indicado y empieza un año antes.",cesta3.map(([a,,,,,q,p],i)=>["A"+a,q,cesta[i+1][5],p,cesta[i+1][6]]),epf),
  "Litros finales|Litros iniciales|Valor final (€/l)|Valor inicial (€/l)","Elasticidad arco|Cambio del gasto (%)","(x-y)/(x+y)*(z+w)/(z-w)|100*(x*z/(y*w)-1)",
  (x,y,z,w)=>[(x-y)*(z+w)/((x+y)*(z-w)),100*(x*z/(y*w)-1)],(a,b)=>`La cantidad cambia proporcionalmente ${Math.abs(a)>1?"más":Math.abs(a)<1?"menos":"igual"} que el valor unitario. El gasto ${b<0?"baja":"sube"} un ${num(Math.abs(b))} %.`),
"1.04":taller("Separar recaudación y pérdida de excedente",
  "Vuelve al equilibrio inicial de 1.02, sin pérdida de cosecha. Añade un impuesto específico por litro que separa el precio al consumidor del que recibe el productor. Con curvas lineales calcula la recaudación por hogar y el área del triángulo de pérdida de bienestar. Supón competencia, ausencia de externalidades y transferencias sin coste.",
  "¿Por qué no se pierde toda la recaudación?",
  "El ingreso público forma parte del excedente agregado con ponderación unitaria. La pérdida procede de las transacciones que dejan de realizarse. Obtén la reducción de litros dividiendo la cuña entre la suma de las pendientes inversas en valor absoluto.",
  aceites(q=>[.8,q,2,3],"Tributo y pendientes hipotéticos. Se utiliza únicamente la cantidad observada."),
  "Cuña (€/l)|Litros iniciales|Pendiente absoluta de demanda (l/€)|Pendiente de oferta (l/€)","Recaudación (€)|Pérdida de bienestar (€)","x*(y-x/(1/z+1/w))|0.5*x**2/(1/z+1/w)",
  (x,y,z,w)=>{const dq=x*z*w/(z+w);return [x*(y-dq),x*dq/2];},(a,b,x)=>`Se venden ${num(a/x)} l. Duplicar el impuesto cuadruplicaría la pérdida mientras el equilibrio siga siendo interior.`),
"1.05":taller("¿Hasta dónde compensa reducir emisiones?",
  "La empresa representativa de una rama afronta un precio por tonelada evitada. Su coste marginal de reducción es k veces el porcentaje ya reducido, medido de 0 a 100. Calcula el porcentaje óptimo y el ahorro neto anual agregado de la rama. El coste total es el triángulo bajo la recta marginal que parte de cero.",
  "¿Se debe igualar el precio al coste medio?",
  "La última tonelada se decide por coste marginal. Las anteriores son más baratas, de modo que el coste medio en el óptimo interior es la mitad del marginal. Una kilotonelada a un euro por tonelada equivale a mil euros.",
  datos("INE · Cuenta de Emisiones a la Atmósfera, avance 2024. Precios y costes simulados.",emisiones.slice(0,3).map(({valores},i)=>[["Manufacturas","Agro","Energía"][i],60,valores[0],[3,5,2][i]]),{ref:"INE · Emisiones por actividad",url:"https://www.ine.es/dyngs/Prensa/CEA2024.htm"}),
  "Incentivo (€/t)|Emisiones (kt de CO₂ equivalente)|Pendiente k (€/t por punto)","Reducción óptima (%)|Ahorro neto (M€)","min(100,x/z)|y*a/100*(x-z*a/2)/1000",
  (x,y,z)=>{const r=Math.min(100,x/z);return [r,y*r*(x-z*r/2)/1e5];},(a,b,x,y)=>`Se evitarían ${num(a*y/100)} kt. En el óptimo, el incentivo de ${num(x)} €/t cubre justo el coste de la última tonelada.`),
"1.06":taller("Seguir un euro de remuneración en las cuentas",
  "Reconstruye la remuneración de asalariados sumando sueldos y salarios D.11 y cotizaciones a cargo de los empleadores D.12. Calcula su peso en el PIB a precios corrientes y el importe del PIB que queda para las demás rentas y los impuestos netos. Usa datos trimestrales sin ajuste.",
  "¿Puede llamarse beneficio empresarial al resto?",
  "El resto incluye excedente bruto de explotación, renta mixta e impuestos netos sobre producción e importaciones. D.12 tampoco equivale a dinero ingresado en la cuenta del asalariado. El simulador mantiene el PIB fijo y reasigna rentas.",
  datos("INE · CNTR y cuentas trimestrales de sectores institucionales. España, magnitudes nominales en millones.",ctnfsi.slice(9,12).map(([k,,,,,p])=>[k,...rentas.find(r=>r[0]===k).slice(2),p]),ine("CNTR, rentas",67825),ine("Cuentas trimestrales de sectores",62265),ine("Cuentas trimestrales de sectores",62266)),
  "D.11 (M€)|D.12 (M€)|PIB (M€)","Remuneración sobre PIB (%)|Resto del PIB (M€)","100*(x+y)/z|z-x-y",
  (x,y,z)=>[100*(x+y)/z,z-x-y],(a,b,x,y)=>`La remuneración es ${num(x+y)} M€. Si aumenta un millón con PIB constante, el resto disminuye en un millón.`),
"1.07":taller("Deflactar una cesta de dos alimentos",
  "Compara pan y leche con el año anterior. Usa las cantidades del primer año en ambos costes y calcula el índice de Laspeyres, con base 100. Deflacta después un presupuesto que crece un 4 % nominal para obtener el cambio porcentual de su capacidad de compra.",
  "¿Cuándo pierde capacidad de compra el hogar?",
  "El punto de equilibrio es un índice de 104. Divide los factores de variación antes de restar uno. Mantener las cantidades aísla el cambio de los valores unitarios, aunque estos aún reflejan cambios de calidad. La cesta parcial no reproduce el IPC.",
  datos("INE · EPF. Cada año se compara con el anterior. El incremento presupuestario es supuesto.",cesta3.map(([a,,p,,r],i)=>{const [,q,p0,l,r0]=cesta[i+1];return ["A"+a,p,q,r,l,p0,r0];}),epf),
  "Pan final (€/kg)|Pan inicial (kg)|Leche final (€/l)|Leche inicial (l)|Pan inicial (€/kg)|Leche inicial (€/l)","Índice de coste|Cambio real (%)","100*(x*y+z*w)/(u*y+v*w)|100*(104/a-1)",
  (x,y,z,w,u,v)=>{const i=100*(x*y+z*w)/(u*y+v*w);return [i,100*(104/i-1)];},(a,b)=>`Por cada cien cestas que compraba antes, el presupuesto alcanza ahora para ${num(100+b)}.`),
"1.08":taller("Intentar refutar una predicción sobre el ahorro",
  "Un modelo predice que activar el ahorro por defecto eleva la participación exactamente 40 puntos porcentuales en cada nivel de complemento. Compara los efectos experimentales publicados con esa predicción. Calcula el estadístico normal con signo y el margen que queda hasta 1,96 en valor absoluto. Un margen negativo indica rechazo bilateral individual al 5 %.",
  "¿Basta con que un grupo rechace y otro no para demostrar heterogeneidad?",
  "Para comparar directamente dos efectos hay que contrastar su diferencia con el error estándar correspondiente. Tres contrastes individuales tampoco controlan el error familiar al 5 %. La referencia de 40 puntos es un supuesto docente.",
  datos("M-Pasandaz, Afganistán. Estimaciones redondeadas del panel A. Complemento sobre el ahorro en porcentaje.",ensayo.filter(r=>r.panel==="A"&&r.complemento!=="total").map(r=>["Extra"+r.complemento,r.efecto,40,r.error]),experimento),
  "Efecto (pp)|Predicción (pp)|Error estándar (pp)","Estadístico z|Margen hasta el umbral","(x-y)/z|1.96-abs(a)",
  (x,y,z)=>[(x-y)/z,1.96-Math.abs((x-y)/z)],(a,b)=>b<0?"La predicción queda fuera del intervalo individual aproximado.":"Los datos son compatibles con la predicción al nivel elegido. Eso no demuestra que sea exacta."),
"1.09":taller("Leer a Ricardo como un problema de intercambio",
  "Inglaterra entrega una unidad de paño a Portugal a cambio de x unidades de vino. Calcula los años de trabajo que ambos países ahorran en su propio territorio frente a producir allí lo que importan. Conserva el signo. Prueba tres precios internacionales con las necesidades de trabajo del ejemplo clásico.",
  "¿Por qué puede ganar el país que usa menos trabajo en ambos bienes?",
  "Cada país compara el precio externo con su propio coste de oportunidad. Inglaterra gana si recibe más de 100/120 unidades de vino. Portugal gana si entrega menos de 90/80. En los extremos uno de los dos queda indiferente.",
  datos("Ricardo · Principios, capítulo VII. Ejemplo teórico, con dos precios alternativos añadidos.",[["Bajo",.8,100,120,90,80],["Paridad",1,100,120,90,80],["Alto",1.2,100,120,90,80]],{ref:"Econlib · El ejemplo de las cuatro cifras de Ricardo",url:"https://www.econlib.org/book-chapters/chapter-chapter-8/"}),
  "Vino por paño|Paño inglés|Vino inglés|Paño portugués|Vino portugués","Ahorro inglés (años de trabajo)|Ahorro portugués (años de trabajo)","x*z-y|w-x*u",
  (x,y,z,w,u)=>[x*z-y,w-x*u],(a,b)=>a>0&&b>0?"El intercambio ahorra trabajo a ambos países.":a<0?"Inglaterra preferiría producir el vino.":b<0?"Portugal preferiría fabricar el paño.":"Uno de los países queda indiferente."),
"1.10":taller("El juicio de valor detrás de una transferencia",
  "Una ayuda alimentaria cubre diez litros de aceite al valor unitario de 2025. Financiarla cuesta al contribuyente el importe de la ayuda más 8 € de gestión. Calcula el bienestar ponderado y el saldo monetario conjunto si cada euro ganado por el receptor pesa x y cada euro perdido por el contribuyente pesa uno. Supón valoración íntegra de la ayuda y coste administrativo real.",
  "¿Qué dato cambiaría la recomendación y qué cambio sería ético?",
  "Medir mejor el coste de gestión cambia la evidencia. Modificar el peso relativo cambia el criterio normativo. El saldo ponderado se anula con un peso igual al coste total dividido por el valor de la ayuda.",
  datos("INE · EPF 2025, aceite de oliva. Transferencia, gestión y ponderaciones ficticias.",[1,1.16,1.5].map((x,i)=>[["Igual","Medio","Alto"][i],x,cesta[0][6],10,8]),epf),
  "Peso del receptor|Valor unitario (€/l)|Litros|Gestión (€)","Saldo ponderado (unidades)|Saldo conjunto (€)","x*y*z-(y*z+w)|-w",
  (x,y,z,w)=>[(x-1)*y*z-w,-w],(a,b,x,y,z,w)=>`Con estos costes hace falta un peso superior a 1 + gestión / ayuda (aprox. ${num(1+w/(y*z))}) para obtener un saldo ponderado positivo. El saldo monetario sigue siendo ${num(b)} €.`),
"1.11":taller("Fragilidad financiera y necesidad de refinanciación",
  "Una empresa tiene deuda a tipo variable con revisión anual. Suma el diferencial al euríbor y calcula la caja que queda después de intereses y la que queda tras amortizar también el principal exigible. Supón saldo constante hasta el pago final y flujos anuales conocidos.",
  "¿Qué añade la lectura de Minsky a un balance solvente?",
  "Una empresa puede tener activos suficientes y carecer de caja a vencimiento. Si solo cubre intereses depende de renovar principal. Si tampoco cubre intereses, el déficit exige financiación o venta de activos. Un año aislado no identifica la trayectoria futura.",
  datos("Banco de España · Euríbor a doce meses. La deuda, el diferencial y la caja son simulados.",EURIBOR.map(({periodo,tipo})=>[periodo,tipo,1,1000000,43000,10000]),{ref:"Banco de España · Noviembre de 2025",url:ENLACES.tipos25},{ref:"Banco de España · Noviembre de 2026",url:ENLACES.tipos}),
  "Euríbor (%)|Diferencial (pp)|Deuda (€)|Caja disponible (€)|Principal exigible (€)","Caja tras intereses (€)|Caja tras servicio completo (€)","w-z*(x+y)/100|a-u",
  (x,y,z,w,u)=>[w-z*(x+y)/100,w-z*(x+y)/100-u],(a,b)=>b>=0?"La caja cubre el servicio completo.":a>=0?`Cubre intereses pero debe refinanciar ${num(-b)} € de principal.`:`Faltan ${num(-a)} € incluso antes de devolver principal.`)
};

const mpd={ref:"Bolt y Van Zanden · Maddison Project Database 2023",url:"https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023"};
const owid={ref:"Our World in Data · Serie de PIB por habitante",url:"https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database"};
const bls={ref:"BLS · CPI-U, medias anuales de Estados Unidos",url:"https://www.bls.gov/cpi/tables/supplemental-files/historical-cpi-u-202111.pdf"};
const serie=(periodo,filas,...refs)=>datos(periodo+" · PIB real por habitante en dólares internacionales de 2011. Estimaciones MPD 2023 vía Our World in Data.",filas,mpd,owid,...refs);
const varPct=(fin,inicio)=>100*(fin/inicio-1);
const anual=(fin,inicio,n)=>100*((fin/inicio)**(1/n)-1);
const paises=(lista,a,b)=>lista.map(([nombre,id])=>[nombre,pib[id][b],pib[id][a]]);
const etapas=(id,anios)=>anios.slice(1).map((b,i)=>{
  const a=anios[i];
  return [a+"–"+b,pib[id][b],pib[id][a],b-a];
});

const historia={
"11.01":taller("¿Cuándo se acelera la industrialización británica?",
  "Compara tres etapas del Reino Unido. Calcula el crecimiento acumulado de la renta real por habitante y su tasa anual compuesta. Ordena los periodos con ambas medidas. Para pasar de los extremos al ritmo anual usa el número de intervalos entre fechas.",
  "¿Basta una fecha de despegue para explicar el cambio?",
  "Los cortes temporales condicionan el ritmo medio. Compara 1750–1820 con 1820–1870 y pregunta qué oculta cada promedio. Los niveles tempranos se reconstruyen con evidencias parciales y el PIB por habitante no mide por sí solo el salario real.",
  serie("Reino Unido, 1700–1870",etapas("GBR",[1700,1750,1820,1870])),
  "Nivel final|Nivel inicial|Años","Crecimiento acumulado (%)|Ritmo anual (%)","100*(x/y-1)|100*((x/y)**(1/z)-1)",
  (x,y,z)=>[varPct(x,y),anual(x,y,z)],(a,b,x,y,z)=>`Con un ritmo anual del ${num(b)} % durante ${z} años, cada 100 unidades iniciales pasan a ${num(100+a)}. Usa el ritmo sin redondear para comprobarlo.`),
"11.02":taller("¿Quién ganó terreno al Reino Unido antes de 1914?",
  "Toma al Reino Unido como referencia de la primera globalización. Expresa la renta por habitante de cada país en 1913 como porcentaje del nivel británico. Calcula después el cambio en puntos porcentuales respecto a 1870, actualizando también el denominador.",
  "¿Atribuirías el avance al patrón oro?",
  "La posición relativa mezcla el crecimiento propio y el británico. Para aislar el régimen monetario habría que estudiar fechas de adhesión, comercio, migraciones y selección de países. Una mejora relativa puede incluir un adelantamiento.",
  serie("1870 y 1913",paises([["Argentina","ARG"],["EEUU","USA"],["Países_Bajos","NLD"]],1870,1913).map(r=>[...r,pib.GBR[1913],pib.GBR[1870]])),
  "País 1913|País 1870|Reino Unido 1913|Reino Unido 1870","Posición en 1913 (%)|Cambio desde 1870 (pp)","100*x/z|a-100*y/w",
  (x,y,z,w)=>[100*x/z,100*(x/z-y/w)],(a,b)=>`La posición inicial era ${num(a-b)} %. En 1913 ${a>100?"supera":"no supera"} el nivel británico.`),
"11.03":taller("De la inflación de guerra a la deflación",
  "Un acreedor estadounidense presta 100 dólares al comienzo de cada intervalo y recupera 100 al final, sin intereses. Usa medias anuales del IPC urbano para calcular la inflación acumulada y la rentabilidad real del acreedor en cada intervalo. Respeta las duraciones diferentes.",
  "¿Permite este cálculo diagnosticar una hiperinflación?",
  "La inflación acumulada durante varios años no identifica la tasa mensual. Para analizar una hiperinflación se necesitan datos de mayor frecuencia y del país afectado. Este caso estadounidense sirve de contraste con la experiencia alemana.",
  datos("BLS · Estados Unidos, CPI-U general, media anual, 1982–84 = 100. Préstamo hipotético.",[["1914–1918",15.1,10],["1918–1920",20,15.1],["1920–1921",17.9,20]],bls,{ref:"Bundesbank · La experiencia alemana de 1923",url:"https://www.bundesbank.de/en/tasks/topics/inflation-lessons-learnt-from-history-666006"}),
  "IPC final|IPC inicial","Inflación acumulada (%)|Rendimiento real (%)","100*(x/y-1)|100*(y/x-1)",
  (x,y)=>[varPct(x,y),varPct(y,x)],(a,b)=>`Los 100 dólares devueltos compran el equivalente a ${num(100+b)} dólares iniciales. La deflación eleva el valor real del crédito.`),
"11.04":taller("El tamaño de la recuperación pendiente en 1933",
  "Calcula el cambio porcentual de la renta real por habitante entre 1929 y 1933. Mide después el crecimiento que, desde el nivel de 1933, devolvería a cada país al de 1929. Si ya lo supera, conserva el signo de la corrección necesaria.",
  "¿Mide esta comparación la profundidad máxima de la Gran Depresión?",
  "Los años de mínimo difieren por país. Fijar fechas comunes facilita comparar, pero puede omitir el fondo de la crisis. La recuperación parte de una base distinta y exige invertir el factor de crecimiento.",
  serie("1929–1933",paises([["EEUU","USA"],["Alemania","DEU"],["ReinoUnido","GBR"]],1929,1933)),
  "Nivel de 1933|Nivel de 1929","Variación observada (%)|Variación de retorno (%)","100*(x/y-1)|100*(y/x-1)",
  (x,y)=>[varPct(x,y),varPct(y,x)],(a,b)=>a<0?`La recuperación necesaria supera la caída absoluta en ${num(b+a)} puntos. Comprueba que ambos factores multiplicados dan uno.`:"El nivel final ya alcanza o supera el inicial."),
"11.05":taller("Reconstrucción europea y japonesa en la edad de oro",
  "Calcula el crecimiento anual compuesto de 1950 a 1973 para Japón, Francia e Italia. Estima la renta final que habría resultado de crecer al ritmo alemán desde el nivel propio de 1950. Expresa el nivel realmente observado como diferencia porcentual respecto a esa referencia.",
  "¿Qué supuesto exige la comparación?",
  "El ejercicio traslada un factor de crecimiento entre países. La reconstrucción, la inversión y el punto de partida difieren. Alemania aporta una referencia descriptiva para la etapa, sin identificar el efecto de Bretton Woods.",
  serie("1950–1973",paises([["Japón","JPN"],["Francia","FRA"],["Italia","ITA"]],1950,1973).map(r=>[...r,pib.DEU[1973],pib.DEU[1950],23])),
  "País 1973|País 1950|Alemania 1973|Alemania 1950|Años","Ritmo anual (%)|Desviación relativa (%)","100*((x/y)**(1/u)-1)|100*(x/(y*z/w)-1)",
  (x,y,z,w,u)=>[anual(x,y,u),varPct(x,y*z/w)],(a,b,x,y,z,w)=>`Al ritmo alemán, el nivel final habría sido ${num(y*z/w)}. La renta observada queda ${b>=0?"por encima":"por debajo"} de esa referencia.`),
"11.06":taller("Precios al alza y renta real a la baja",
  "Cruza dos series de Estados Unidos. Calcula la inflación entre medias anuales del IPC y el crecimiento real por habitante en el mismo año. Compara los episodios de 1974, 1980 y 1982. El segundo indicador ya está corregido de precios.",
  "¿Permite la coincidencia identificar un choque de oferta?",
  "Inflación positiva y retroceso real son compatibles con varios mecanismos. Para distinguir energía, política monetaria y demanda se necesitan más indicadores. El IPC mide precios de consumo y volver a deflactar la serie real produciría un error.",
  serie("EE. UU. · CPI-U del BLS, base 1982–84 = 100",[[1974,49.3,44.4],[1980,82.4,72.6],[1982,96.5,90.9]].map(([a,p,q])=>["A"+a,p,q,pib.USA[a],pib.USA[a-1]]),bls),
  "IPC del año|IPC anterior|Renta real del año|Renta real anterior","Inflación (%)|Crecimiento real por habitante (%)","100*(x/y-1)|100*(z/w-1)",
  (x,y,z,w)=>[varPct(x,y),varPct(z,w)],(a,b)=>a>0&&b<0?"En este punto coexisten encarecimiento de la cesta y caída de la renta real por habitante.":"Este escenario ya no combina inflación y contracción real."),
"11.07":taller("China y el peso de las exportaciones",
  "Compara el peso de las exportaciones de bienes y servicios en el PIB chino al principio y al final de cada etapa. Calcula el cambio en puntos porcentuales y el ritmo anual compuesto de la renta real por habitante. Distingue el cociente nominal de la medida real.",
  "¿Una cuota menor implica que China exporta menos?",
  "Las exportaciones pueden crecer y perder peso si el PIB nominal crece más. Además, las ventas brutas incorporan insumos importados. Para estudiar el ingreso nacional vinculado a las cadenas globales necesitarías el valor añadido doméstico exportado.",
  serie("China · Banco Mundial, NE.EXP.GNFS.ZS, cuotas en %",etapas("CHN",[2001,2006,2019,2022]).map(([k,x,y,n])=>{const [a,b]=k.split("–");return [k,exportaciones[b],exportaciones[a],x,y,n];}),{ref:"Banco Mundial · Exportaciones sobre PIB, China",url:"https://data.worldbank.org/indicator/NE.EXP.GNFS.ZS?locations=CHN"}),
  "Cuota final (%)|Cuota inicial (%)|Renta final|Renta inicial|Años","Cambio de cuota (pp)|Ritmo real anual (%)","x-y|100*((z/w)**(1/u)-1)",
  (x,y,z,w,u)=>[x-y,anual(z,w,u)],(a,b)=>a<0&&b>0?"El peso exportador cae a la vez que aumenta la renta real por habitante.":"Compara las dos direcciones y comprueba qué denominador utiliza cada indicador."),
"11.08":taller("Una crisis, dos medidas de la brecha",
  "Expresa la renta por habitante de 2013 como índice con 2007 igual a cien. Compárala después con una senda hipotética que parte de 2007 y crece el 2 % compuesto durante seis años. Calcula la desviación porcentual sobre el nivel final de la senda.",
  "¿Se puede presentar esa brecha como coste causal de la crisis?",
  "La tendencia del 2 % es un supuesto y el nivel de 2007 pudo ser excepcional. Para medir una pérdida acumulada harían falta los niveles de cada año y una referencia defendible, además de justificar por qué sería comparable entre países.",
  serie("2007–2013 · Senda alternativa simulada",paises([["España","ESP"],["Irlanda","IRL"],["Grecia","GRC"]],2007,2013).map(r=>[...r,2,6])),
  "Renta 2013|Renta 2007|Tendencia anual (%)|Años","Índice 2007 = 100|Brecha frente a tendencia (%)","100*x/y|a/(1+z/100)**w-100",
  (x,y,z,w)=>[100*x/y,varPct(x,y*(1+z/100)**w)],(a,b)=>`El índice de la senda alternativa es 112,62. La diferencia respecto a 100 es ${num(a-100)} puntos de índice, distinta de la brecha frente a la senda.`),
"11.09":taller("España desde el Plan de Estabilización hasta 2022",
  "Ordena tres etapas españolas por crecimiento anual compuesto y por aumento absoluto de renta real por habitante y año. Usa los años transcurridos entre extremos. Comprueba si la etapa con mayor porcentaje añadió también más unidades anuales.",
  "¿Se puede leer el último intervalo como el efecto de la integración europea?",
  `La comparación mezcla integración, ciclos, demografía y cambios tecnológicos. Como contraste, Portugal pasó de ${num(pib.PRT[1959])} a ${num(pib.PRT[1973])} entre 1959 y 1973, un ${num(anual(pib.PRT[1973],pib.PRT[1959],14))} % anual. Ambos entraron en la Comunidad Europea en 1986. Para aislar la adhesión haría falta una referencia sin ese mismo cambio.`,
  serie("España, 1959–2022",etapas("ESP",[1959,1973,1986,2022])),
  "Nivel final|Nivel inicial|Años","Ritmo anual (%)|Aumento medio anual (dólares internacionales)","100*((x/y)**(1/z)-1)|(x-y)/z",
  (x,y,z)=>[anual(x,y,z),(x-y)/z],(a,b,x,y,z)=>`La ganancia total de ${num(x-y)} se distribuye entre ${z} intervalos. La tasa compuesta tiene en cuenta el nivel inicial.`),
"11.10":taller("Acercarse en porcentaje y alejarse en dólares",
  "Compara Corea del Sur, India y Argentina con Estados Unidos en 1950 y 2022. Calcula el cambio en la posición relativa (país dividido por EE. UU., en puntos porcentuales) y el cambio en la distancia absoluta (EE. UU. menos país, en dólares internacionales). Interpreta cada signo.",
  "¿Qué significa que las dos diferencias sean positivas?",
  "El país aumenta su porcentaje de la renta estadounidense, pero le separan más dólares que al inicio. Medir convergencia de toda la distribución requeriría más economías y una medida de dispersión. Estos tres casos solo permiten comparaciones bilaterales.",
  serie("1950 y 2022",paises([["Corea_sur","KOR"],["India","IND"],["Argentina","ARG"]],1950,2022).map(r=>[...r,pib.USA[2022],pib.USA[1950]])),
  "País 2022|País 1950|EE. UU. 2022|EE. UU. 1950","Cambio relativo (pp)|Cambio de distancia (dólares internacionales)","100*(x/z-y/w)|(z-x)-(w-y)",
  (x,y,z,w)=>[100*(x/z-y/w),z-x-w+y],(a,b)=>`${a>0?"Gana":"Pierde"} terreno relativo y la brecha en dólares ${b>0?"aumenta":"disminuye"}.`)
};

const csvRef={ref:"Repositorio · CSV originales del laboratorio",url:"https://github.com/marcosvg9/grado-ecofinempre/tree/767e328b18a6cc27434716d64460065397246866/practicas/avanzado"};
const seguridad={
"19.01":taller("Preparar un manifiesto de integridad",
  "Un equipo archiva cien ediciones del mismo tamaño que el CSV indicado. Conserva una huella SHA-256 por edición. Calcula el volumen de los originales y el ahorro al guardar las huellas en binario en lugar de hexadecimal ASCII. Excluye nombres y separadores. En el laboratorio de 19.01 verifica la huella de una copia real.",
  "¿Dos archivos del mismo tamaño deben tener la misma huella?",
  "El tamaño no permite decidirlo. Cada huella ocupa 32 bytes en binario o 64 caracteres ASCII en hexadecimal. Compara los bytes con una referencia de procedencia conocida. La coincidencia con una referencia incluida en el propio paquete no acredita la identidad del editor.",
  datos("Tamaños reales de 20.csv, indices1998.csv y tio2022.csv en UTF-8. Número de ediciones simulado.",entregas.map(f=>[f.id,100,f.bytes,256]),csvRef,{ref:"NIST · FIPS 180-4",url:"https://csrc.nist.gov/pubs/fips/180-4/upd1/final"}),
  "Ediciones|Bytes por CSV|Bits por huella","Originales (bytes)|Ahorro en huellas (bytes)","x*y|x*(z/4-z/8)",
  (x,y,z)=>[x*y,x*z/8],(a,b)=>`Las huellas hexadecimales ocupan ${num(2*b)} bytes y las binarias ${num(b)}. Ambas representan el mismo resumen.`),
"19.02":taller("Auditar la aceptación de entregas firmadas",
  "Examina un registro de entregas. Primero retira las firmas que no verifican. Entre las restantes, excluye claves sin identidad acreditada y después ediciones caducadas. Las incidencias son disjuntas porque cada fichero se contabiliza en el primer control que falla. Calcula las entregas admisibles y qué porcentaje de las firmas matemáticamente válidas queda finalmente fuera.",
  "¿Qué demuestra la firma válida del laboratorio?",
  "Prueba la correspondencia con los bytes y la clave temporal del ejercicio. Para aceptar una entrega real hacen falta además la vinculación de la clave al emisor autorizado y la vigencia de la edición. El denominador de la segunda tasa excluye los fallos de firma.",
  datos("Registro simulado de una oficina estadística. Los programas reproducen la auditoría de recuentos. El laboratorio realiza la verificación con Web Crypto.",[["Avance",500,12,8,7],["Revisión",800,16,0,18],["Cierre",1000,4,0,0]],{ref:"NIST · Digital Signature Standard",url:"https://csrc.nist.gov/pubs/fips/186-5/final"},{ref:"MDN · Verificación de la firma",url:"https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify"}),
  "Recibidas|Firma inválida|Identidad pendiente|Fuera de edición","Entregas admisibles|Exclusiones posteriores (%)","x-y-z-w|100*(z+w)/(x-y)",
  (x,y,z,w)=>[x-y-z-w,100*(z+w)/(x-y)],(a,b,x,y,z,w)=>`Verifican ${num(x-y)} firmas. Aceptarlas directamente incorporaría ${z+w} entregas sin completar los otros controles.`),
"19.03":taller("Presupuestar una entrega cifrada por fragmentos",
  "Divide un CSV en cien fragmentos sin relleno. Cada uno se entrega con AES-GCM, un IV de 12 bytes único para la clave y una etiqueta de 16 bytes. Calcula el tamaño total transmitido y los bytes adicionales respecto a cifrar el archivo entero una sola vez. Excluye cabeceras, claves y metadatos externos.",
  "¿Basta con validar cada fragmento para dar por completa la entrega?",
  "El receptor debe comprobar también identidad del lote, posición, total esperado y ausencia de duplicados antes de usarlo. Esos datos deben quedar autenticados. El laboratorio ilustra el rechazo de un trimestre distinto. Los scripts solo calculan tamaños.",
  datos("Tamaños UTF-8 de los archivos del ejercicio 19.01. Formato de entrega simulado con los parámetros del laboratorio.",entregas.map(f=>[f.id,100,f.bytes,12,16]),csvRef,{ref:"NIST · SP 800-38D",url:"https://csrc.nist.gov/pubs/sp/800/38/d/final"},{ref:"MDN · Parámetros AES-GCM",url:"https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams"}),
  "Fragmentos|Contenido (bytes)|IV (bytes)|Etiqueta (bytes)","Tamaño total (bytes)|Exceso frente a envío único (bytes)","y+x*(z+w)|a-(y+z+w)",
  (x,y,z,w)=>[y+x*(z+w),(x-1)*(z+w)],(a,b,x,y)=>`El coste de IV y etiquetas equivale al ${num(100*(a-y)/y)} % del original. Se ahorran ${num(b)} bytes con una sola entrega.`)
};

export const fundamentosHistoria={...fundamentos,...historia,...seguridad};
export const ampliarBases=f=>integrar(f,fundamentosHistoria);
