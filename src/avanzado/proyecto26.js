import {indices,replica} from "./datos26.js";

export const fuentes26=[
  ["R datasets · EuStockMarkets","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html","Cierres de índices europeos de 1991 a 1998, cedidos por Erste Bank. Se utilizan las filas 1160 a 1860."],
  ["MathWorks · Overview of VaR Backtesting","https://www.mathworks.com/help/risk/overview-of-var-backtesting.html","Cobertura incondicional y dependencia entre excepciones."]
];
export default {
  titulo:"Proyecto · Auditoría del riesgo diario del DAX y el CAC",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "Evalúa si un modelo histórico anticipó las pérdidas de una cartera simulada durante 500 sesiones. Usa los 701 cierres del archivo EuStockMarkets de R que van de la fila 1160 a la 1860. Son posiciones en la serie original, sin asignar fechas artificiales a días festivos. El periodo histórico termina en 1998.",
      "Es un índice sintético de rendimientos en moneda local, con pesos diarios constantes, sin conversión cambiaria, comisiones ni ajustes adicionales de dividendos. Entrega una tabla de cobertura y un dictamen sobre los límites de la prueba. Mantén las mismas 500 sesiones al comparar configuraciones."
    ]},
    {tipo:"pasos",items:[
      ["Construye las pérdidas","Calcula cada rendimiento simple como cierre actual dividido por cierre previo menos uno. Combina los rendimientos con los pesos elegidos y multiplica por −100. Una pérdida positiva indica una caída. El primer rendimiento termina en la sesión 1161."],
      ["Congela la ventana","Empieza a evaluar en la sesión 1361. Para cada día ordena las últimas m pérdidas anteriores de mayor a menor. Si k = m(1 − c), el VaR empírico de tipo 1 es la posición k + 1 contando desde uno y el ES es la media de las k mayores pérdidas. Aquí k siempre es entero."],
      ["Cuenta y contrasta","Marca la excepción si la pérdida supera estrictamente el VaR. Calcula la racha máxima y el estadístico de Kupiec con p = 1 − c. Bajo independencia y calibración nominal, el umbral asintótico al 5 % es 3,841. Compara también qué ocurre en la primera excepción. El recuento por sí solo no valida el ES."],
      ["Investiga el efecto del tamaño","Incluso con pérdidas independientes, idénticamente distribuidas y continuas, el rango de la siguiente pérdida es uniforme entre m + 1 posiciones. Supera el umbral si entra entre las k + 1 mayores del conjunto ampliado. Por tanto, la frecuencia teórica de este estimador es (k + 1)/(m + 1). Esta referencia ayuda a separar discretización y dinámica. El contraste mostrado usa la cobertura nominal."]
    ]},
    {tipo:"riesgoDiario",indices},
    {tipo:"replica",archivos:replica,nombre:"auditoria-var",bloque:26,etiqueta:"Laboratorio de riesgo histórico"},
    {tipo:"acordeon",items:[
      {t:"Solución · Primera excepción con 60 % DAX, 200 sesiones y 95 %",d:"La primera previsión usa pérdidas de 1161 a 1360. El VaR de la sesión 1361 es 1,071 % y el ES 1,469 %. Se observa una ganancia de 0,473 %. En la sesión 1388 la pérdida alcanza 1,436 % frente a un VaR de 1,019 % y un ES de 1,378 %. El ES es una media de cola y puede ser superado."},
      {t:"Solución · Cobertura y rachas",d:"Se registran 36 excepciones de 500, un 7,2 % frente al 5 % nominal. La racha máxima es dos. El estadístico 4,511 supera 3,841. Con una ventana de 100 sesiones hay 38 excepciones y el estadístico sube a 6,181. La evidencia frente al nivel nominal debe matizarse por el solapamiento de ventanas y la posible dependencia temporal."},
      {t:"Solución · El aparente exceso al 99 %",d:"Con ventana de 100 sesiones se observan 14 excepciones frente a 5 nominales. El umbral es la segunda mayor pérdida histórica y el rango finito sugiere 500 × 2/101 ≈ 9,90 excepciones bajo el supuesto ideal. A 200 sesiones se observan 11 frente a 500 × 3/201 ≈ 7,46 por rangos. Para atribuir el resto a cambios de volatilidad habría que evaluar un modelo alternativo en otra muestra."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Cronología y signos (2), reproducción de los umbrales y excepciones (3), contraste de cobertura y lectura de rachas (3), discusión del rango finito y del ES (2). Los programas imprimen 12 configuraciones de 500 filas. Las tres últimas columnas repiten el resumen de cada configuración."]}
  ]
};
