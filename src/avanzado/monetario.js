import {fmt} from "./comun.js";
import {ajustarMonetario,escenarioMonetario,filasMonetarias,shocks,extracciones} from "./motorMonetario.js";
import {replicaMonetaria,cabecera} from "./replicaMonetaria.js";

const nombres=["Paro","Industria","Tipo efectivo"];
const unidades=["pp","puntos logarítmicos","pp"];
const ordenes=["Tipo al final","Tipo al principio"];
const dec=x=>fmt(Math.abs(x)<.00005?0:x,4);
const intervalo=x=>"["+dec(x.lo)+" · "+dec(x.hi)+"]";
export function estudioMonetario([fin,lambda,s,o,j,H]){
  const a=ajustarMonetario(fin,lambda),pb=shocks[s];
  const modelos=escenarioMonetario(a,pb),filas=filasMonetarias(modelos);
  const serie=modelos[o].map(f=>f[j]),otra=modelos[1-o].map(f=>f[j]);
  const actual=serie[H-1],alternativa=otra[H-1],unidad=unidades[j];
  const parte=actual.partes[2],diferencia=actual.ir-alternativa.ir;
  const cambioIndustrial=100*Math.expm1(modelos[o][H-1][1].ir/100);
  const meses=[...new Set([1,3,6,12,18,24,H])].sort((a,b)=>a-b);
  const fred="https://fred.stlouisfed.org/series/";
  const fijo=actual.lo===0&&actual.hi===0;
  const lecturaBanda=fijo?"En el impacto, el cero de esta respuesta viene impuesto por el orden.":j===2&&H===1?
    "La respuesta del tipo en el impacto está fijada por el tamaño de la sorpresa.":
    "La banda central del 90 % "+(actual.lo<=0&&actual.hi>=0?"incluye":"excluye")+" el cero en el horizonte elegido.";
  return {
    perfil:serie.map((f,i)=>["H = "+(i+1),f.ir,otra[i].ir]),indiceInicial:H-1,
    filas,vector:filas.flat(),serie,otra,etiquetas:[ordenes[o],ordenes[1-o]],unidadRespuesta:unidad,
    fuente:`EE. UU. · FRED, enero de 1989 a diciembre de ${fin}. Tasa de paro, índice de producción industrial y tipo efectivo de los fondos federales. ${a.n} observaciones útiles tras calcular cambios y tres retardos.`,
    links:[["BLS · UNRATE",fred+"UNRATE"],["Reserva Federal · INDPRO",fred+"INDPRO"],["Reserva Federal · FEDFUNDS",fred+"FEDFUNDS"],["Banco de Inglaterra · BVAR","https://www.bankofengland.co.uk/-/media/boe/files/ccbs/resources/applied-bayesian-econometrics-for-central-bankers-updated-2017.pdf"],["Impulsos y varianza","https://www.statsmodels.org/stable/vector_ar.html#impulse-response-analysis"]],
    contexto:"Introduce una sorpresa única en el tipo efectivo. En los meses siguientes deja que las tres variables se ajusten sin nuevas sorpresas. La referencia es la trayectoria del mismo modelo sin ese impulso. H = 1 es el mes de impacto.",
    hipotesis:"Si el tipo se decide después de observar la actividad del mes, ¿qué variables pueden reaccionar al impulso inmediatamente? Anticipa el signo a un año.",
    cifras:[["Sorpresa inicial",(pb>0?"+":"")+pb+" pb"],[nombres[j]+" · H = "+H,fmt(actual.ir,3)+(j===1?" p. log.":" pp")],["Respuesta con el otro orden",fmt(alternativa.ir,3)+(j===1?" p. log.":" pp")],["Cuota del tipo en el error",fmt(parte)+" %"]],
    leyenda:"¿Qué parte de la varianza del error de previsión explica cada innovación?",
    barras:nombres.map((x,k)=>[x,actual.partes[k]]),unidad:"%",escalaBarras:100,
    lectura:`${nombres[j]} a H = ${H}. El modelo asigna al tipo el ${fmt(parte)} % de la varianza del error. Con el otro orden asignaría el ${fmt(alternativa.partes[2])} %. Esta descomposición (FEVD) usa innovaciones de varianza unitaria. Si duplicas el impulso, la respuesta se duplica y estas cuotas se mantienen.`,
    tablas:[{titulo:"Respuesta frente a la referencia en H = "+H,cab:["Variable","Unidad",ordenes[o],"Banda del 90 %",ordenes[1-o]],filas:nombres.map((t,k)=>{
      const x=modelos[o][H-1][k];
      return [t,unidades[k],dec(x.ir),intervalo(x),dec(modelos[1-o][H-1][k].ir)];
    })}],
    detalle:"¿Cuánto cambia la respuesta al invertir el orden?",
    explicacion:[`${ordenes[o]}. ${o?"El tipo puede afectar al paro y a la industria en el mismo mes. Se excluye que responda de inmediato a sus innovaciones.":"El tipo puede reaccionar dentro del mes al paro y a la industria. Estas dos variables solo responden a su sorpresa a partir del mes siguiente."} En ambos casos el paro precede a la industria.`,
      `La línea continua representa la respuesta con las medias posteriores de los parámetros. La banda recoge los percentiles 5 y 95 de ${extracciones} simulaciones posteriores para ese orden en cada horizonte. ${lecturaBanda}`,
      `${Math.abs(cambioIndustrial)<1e-10?"El índice industrial coincide con la referencia.":"El índice industrial queda un "+fmt(Math.abs(cambioIndustrial),3)+" % "+(cambioIndustrial>0?"por encima":"por debajo")+" de la referencia."} Para pasar de puntos logarítmicos a porcentaje se calcula 100 × (exp(respuesta / 100) − 1).`],
    datos:[{titulo:nombres[j]+" · respuesta acumulada en "+unidad,cab:["H",ordenes[o],"P5","P95",ordenes[1-o]],filas:meses.map(h=>{
      const v=serie[h-1];
      return [h,...[v.ir,v.lo,v.hi,otra[h-1].ir].map(dec)];
    })},{titulo:"Varianza del error y reparto porcentual · "+nombres[j],cab:["H","Varianza","Paro (%)","Industria (%)","Tipo (%)"],filas:meses.map(h=>{
      const v=serie[h-1];
      return [h,dec(v.varianza),...v.partes.map(dec)];
    })}],
    tituloEjemplo:"Caso resuelto · una subida seguida de más actividad",
    ejemplo:"Usa datos hasta 2019, λ = 10, +50 pb, tipo al final e industria a H = 12. La respuesta es +0,4484 puntos logarítmicos y la cuota del tipo es 1,11 %. Pasa el tipo al principio. La respuesta sube a +0,6702 y la cuota al 2,67 %. El banco central podría reaccionar a buenas noticias sobre la actividad futura que faltan en este sistema. Los dos órdenes comparten esa posible omisión.",
    limite:"Ejercicio retrospectivo con series revisadas. Un residuo del tipo efectivo puede recoger anticipaciones, información sobre inflación o cambios de régimen. Cholesky impone restricciones contemporáneas que los datos por sí solos no validan. La banda mide incertidumbre paramétrica condicional al modelo y al orden. No cubre nuevos shocks, revisiones ni incertidumbre sobre la identificación.",
    metodo:[
      "BVAR(3) en cambios mensuales del paro y del tipo en puntos porcentuales y en 100 × Δ log del índice industrial. Y = XB + E. X incluye constante y tres retardos. Las innovaciones son normales con covarianza Σ. Una sorpresa de 100 puntos básicos equivale a un punto porcentual.",
      "Σ sigue una Wishart inversa con escala diag(0,04, 1, 0,04) y 6 grados de libertad. B dada Σ es normal matricial de media cero, covarianza de filas Λ⁻¹ y de columnas Σ. La precisión es 0,01 para la constante y λ × l² para cada retardo l en las unidades indicadas.",
      "V = (Λ + X′X)⁻¹ y M = VX′Y. S = S₀ + (Y − XM)′(Y − XM) + M′ΛM. La posterior usa M, V, S y ν = n + 6. El cálculo central usa M y S/(ν − 4). Para las bandas se sortean conjuntamente Σ y B por Bartlett y normal matricial, con semilla 231003 y sin excluir sorteos por estabilidad. Se estudian solo 24 meses.",
      "Tras ordenar las variables, factoriza Σ = PP′ por Cholesky y devuelve ambas dimensiones al orden original. D₀ = P y Dₕ = Σₗ AₗDₕ₋ₗ, con matrices de retardos Aₗ y términos negativos nulos. Gₕ suma D₀ hasta Dₕ para obtener niveles. La respuesta al tipo es la columna monetaria de G en H − 1 multiplicada por (pb/100)/P₃₃. Normaliza también cada sorteo.",
      "La contribución de k a la varianza del error de j suma los cuadrados de Gₕ[j,k] desde h = 0 hasta H − 1. Divide por la suma de las tres contribuciones para obtener las cuotas. Se utilizan los parámetros centrales sin reescalar P. La varianza se expresa en unidades de respuesta al cuadrado.",
      "Los programas y el CSV incluyen ambos órdenes, todas las variables y los 24 horizontes. Orden 0 sitúa el tipo al final y 1 al principio. Variable 0 corresponde a paro, 1 a industria y 2 a tipo. "+cabecera],
    preguntas:[["¿Cuánto da la respuesta de "+nombres[j]+" menos la respuesta del orden alternativo en H = "+H+"?",diferencia,"Resta la respuesta del orden alternativo a la del seleccionado para "+nombres[j]+" en "+unidad+"."],["¿Qué porcentaje de la varianza queda atribuido conjuntamente al paro y a la industria?",100-parte,"Resta a 100 la cuota correspondiente al tipo."]],
    reto:"Cambia el signo del impulso y verifica qué magnitudes permanecen iguales. Después compara la industria en 2019 y 2024. ¿Qué información adicional necesitarías para identificar una sorpresa monetaria exógena?",
    csv:cabecera.replaceAll(" ",",")+"\n"+filas.map(f=>f.join(",")).join("\n")+"\n",
    nombreCSV:"respuestas-bvar-"+fin+"-lambda"+lambda+"-"+(pb<0?"bajada":"subida")+Math.abs(pb)+"pb.csv",textoCSV:"Descargar respuestas, bandas y varianzas",
    archivos:replicaMonetaria(a.csv,lambda,pb),siguiente:["#/ficha/23.04","Descomposición de la varianza"],otro:["#/laboratorio/investigacion/bvar","Volver al BVAR predictivo"]
  };
}
