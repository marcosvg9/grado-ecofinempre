import {decision,ine} from "../../avanzado/decisiones.js";
import {ctnfsi} from "../../avanzado/datos5.js";

const filas=[2023,2024,2025].map((a,i)=>{
  const sumar=k=>ctnfsi.filter(r=>r[0].startsWith(String(a))).reduce((s,r)=>s+r[k],0);
  return ["A"+a,[-50,50,150][i],sumar(4),sumar(3),sumar(5),0.5,0];
});
export default decision("3.15",{
  requiere:"3.04 Multiplicador · 3.11 Deuda pública",
  texto:[
    "La recaudación puede crecer y las prestaciones por desempleo bajar sin que se haya aprobado una sola medida. También puede mejorar el déficit por un ingreso irrepetible. Para valorar la orientación de la política fiscal hay que reconstruir qué habría pasado en condiciones cíclicas normales.",
    "Parte de la capacidad o necesidad de financiación de las Administraciones Públicas, B.9 de S.13, con superávit positivo. El saldo primario excluye el gasto en intereses. Suma por tanto los intereses pagados al saldo, registrando ese gasto como magnitud positiva.",
    "La brecha de producción aproxima la distancia del PIB real a su potencial en porcentaje del potencial. El segundo es una estimación. Una revisión de la tendencia puede modificar el saldo ajustado de varios años sin cambiar un euro de ingresos o gastos."
  ],
  metodo:"Del saldo observado a una medida del impulso",
  modelo:[
    "Expresa las ratios en puntos de PIB nominal. Si S es B.9, I el gasto en intereses y Y el PIB, el saldo primario p vale 100(S+I)/Y. Para un año suma los cuatro trimestres antes de dividir. El promedio simple de ratios trimestrales ignora sus pesos.",
    "Aproxima el componente cíclico por ε × g. La semielasticidad ε recoge cuántos puntos de PIB varía la ratio presupuestaria al crecer la brecha g un punto. Una brecha de −2 % con ε = 0,5 aporta −1 punto al saldo.",
    "Define el saldo primario estructural simplificado s = p − εg − u. La variable u recoge el efecto neto sobre el saldo de operaciones temporales, positivo si aumentan los ingresos netos. Se supone que el componente cíclico se aplica íntegramente al primario.",
    "Usa la convención impulso = s anterior − s actual. Una cifra positiva indica relajación según este indicador. Importan la composición del gasto, los desfases y la reacción monetaria para pasar del impulso al efecto sobre la actividad. La estimación causal requeriría aislar medidas exógenas."
  ],
  caso:"Mejora el saldo y se relaja la política",
  pasos:[
    ["Año inicial","Saldo primario −1,5 % del PIB y brecha −2 %. Sin operaciones temporales y con ε = 0,5, el estructural es −1,5 − (−1) = −0,5 %."],
    ["Año final","El primario mejora hasta −0,8 % con brecha cero. Un ingreso puntual aporta 0,2 puntos. El saldo estructural baja a −1,0 %."],
    ["Interpreta","El primario mejora 0,7 puntos mientras el impulso es +0,5. El ciclo y el ingreso puntual explican una mejora conjunta de 1,2 puntos, compensada en parte por la caída estructural."]
  ],
  taller:"España · sensibilidad del diagnóstico al producto potencial",
  marco:"Calcula el saldo primario en porcentaje del PIB y su aproximación estructural. Convierte la brecha en puntos básicos a porcentaje dividiéndola por 100. Resta el componente cíclico y los ingresos temporales netos. Para comparar años resta el saldo estructural final al inicial.",
  pregunta:"¿Qué revisión de la brecha modifica el signo del impulso?",
  respuesta:"Lo que importa es el cambio de la brecha entre las dos fechas. Con semielasticidad fija, una revisión igual en ambos años altera los niveles y se cancela en la diferencia.",
  datos:{filas,fuente:"INE · CTNFSI hasta 2026T2, flujos anuales sin ajuste. B.9 e intereses de S.13 y PIB observados. Brechas, semielasticidad y temporales hipotéticos.",enlaces:[ine(62265),ine(62266)]},
  entradas:"Brecha (pb)|B.9 (M€)|Intereses (M€)|PIB (M€)|Semielasticidad|Temporales (pp)",
  salidas:"Primario (% PIB)|Primario estructural (% PIB)",formulas:"100*(y+z)/w|a-u*x/100-v",
  calcular:(x,y,z,w,u,v)=>{const a=100*(y+z)/w;return [a,a-u*x/100-v];},
  control:["Brecha de producción","pb",-400,400,(a,b,x)=>x===0?"Con estos temporales nulos coinciden los dos saldos.":b>a?"Al descontar la debilidad cíclica mejora el saldo estimado.":"El auge sostiene parte del saldo. Al descontarlo empeora la lectura estructural."],
  experimento:"Fija la brecha de 2024 en 50 pb y cambia solo la de 2025. Localiza el cambio de orientación.",
  encargo:"Compara 2024 y 2025. Firma una nota que distinga las cifras del INE de tu escenario y comprueba la sensibilidad a una brecha de 2025 del 2,5 %.",
  dictamen:"Con los supuestos iniciales el estructural pasa de −0,99 % a −0,76 % del PIB. El impulso es −0,23 puntos. Si la brecha de 2025 sube al 2,5 %, el saldo estimado cae a −1,26 % y el impulso pasa a +0,27 puntos. Estas cifras son una simulación docente, ajena a la estimación oficial.",
  errores:[["Restar dos veces los intereses","El gasto ya reduce B.9. Súmalo para obtener el saldo antes de intereses."],["Interpretar el saldo como una variación","Puede haber déficit estructural y endurecimiento fiscal simultáneos si el déficit se reduce."],["Usar el impulso como multiplicador","Una variación de la posición fiscal requiere otro modelo para traducirse en una respuesta del PIB."]],
  puente:"La ficha 12.09 lleva de las cuentas de acumulación a B.9. La 18.09 explica el paso del presupuesto a las cuentas nacionales. En el proyecto 08 puedes seguir el efecto de los intereses sobre el endeudamiento.",
  preguntas:[
    ["¿Por qué puede caer el déficit sin consolidación discrecional?","Una recuperación eleva las bases tributarias y reduce gastos cíclicos sin modificar tipos ni prestaciones."],
    ["¿Cómo tratas un gasto excepcional de 0,4 puntos?","Entra como u = −0,4. Al restarlo se mejora el saldo estructural en 0,4 puntos."],
    ["¿Cuándo se cancela una revisión común de la brecha?","Si la variación estimada es igual en ambos periodos y la semielasticidad se mantiene fija."],
    ["¿Por qué un déficit estructural creciente no prueba un efecto expansivo causal?","Puede reflejar errores de estimación, una respuesta endógena a la actividad o medidas con multiplicadores diferentes."]
  ],
  test:[
    ["Con B.9 de −30 e intereses pagados de 12, el primario vale…",2,["−42","Vuelves a restar el gasto."],["18","Has cambiado el signo."],["−18","Elimina los intereses sumando 12."],["−30","Ese es el saldo total."]],
    ["Con brecha −3 % y ε = 0,4, la aportación cíclica es…",0,["−1,2 puntos","Multiplica −3 por 0,4."],["+1,2 puntos","Falta el signo de la brecha."],["−7,5 puntos","Has dividido por ε."],["−0,12 puntos","Revisa la escala."]],
    ["El estructural primario pasa de −1 a −0,6. ¿Qué impulso resulta?",3,["+0,4 puntos","Es la mejora del saldo."],["−1,6 puntos","Se comparan niveles por diferencia."],["+0,6 puntos","Has usado el último nivel."],["−0,4 puntos","Resta el saldo final al inicial."]],
    ["Un ingreso temporal positivo se elimina…",1,["Sumándolo al saldo","Duplicaría su efecto."],["Restándolo del saldo","Aísla el ingreso recurrente."],["Aumentando la brecha","Ciclo y temporales son ajustes distintos."],["Restándolo del PIB","No es el denominador que se corrige."]]
  ],
  fuentes:[["Comisión Europea · Vade Mecum on the Stability and Growth Pact, 2018","https://economy-finance.ec.europa.eu/system/files/2018-03/ip075_en.pdf#page=143","Referencia metodológica sobre ajuste cíclico. El ejercicio utiliza parámetros propios y no evalúa el cumplimiento de reglas fiscales."]]
});
