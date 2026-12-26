import {validacion,prueba,replica} from "./prevision22.js";

export default {
  titulo:"Proyecto · ¿Cuántos pasajeros habrá el mes que viene?",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "Trabajas en planificación de capacidad. Antes de cada mes debes prever la demanda internacional en miles de pasajeros. Utiliza los 144 registros mensuales de AirPassengers entre 1949 y 1960. Suponemos que al cerrar un mes ya conoces su total. Es un ejercicio retrospectivo con una serie fija, sin archivo de revisiones.",
      "Entrega una nota de decisión con la regla elegida, el error medio absoluto (MAE) de ambas estrategias, un mes en que falla tu propuesta y una limitación. Una diferencia de una unidad equivale a mil pasajeros."
    ]},
    {tipo:"pasos",items:[
      ["Construye la referencia","Para el mes t repite el nivel del mismo mes del año anterior. Para el modelo de vecinos calcula el crecimiento logarítmico g de cada mes como ln(y actual / y de hace doce meses). Compara cada mes por el par de crecimientos de los dos meses inmediatamente anteriores."],
      ["Busca precedentes","Suma los cuadrados de las diferencias entre los pares. Ordena de menor a mayor distancia y desempata por fecha más antigua. Solo admites candidatos desde marzo de 1950 hasta t − 1. Para los k más cercanos promedia sus g contemporáneos. Multiplica el nivel de hace doce meses por la exponencial de esa media. Así aplicas la media geométrica de los factores de crecimiento."],
      ["Fija la regla","Evalúa enero de 1957 a diciembre de 1958 a un paso, incorporando cada observación tras predecirla. Minimiza el MAE en niveles y elige el menor k en caso de empate. Mantén ese k durante los siguientes 24 meses. Actualiza la historia disponible en cada origen."],
      ["Audita un mes","Localiza la fecha más reciente entre los vecinos y comprueba que precede al objetivo. Calcula el error como observado menos previsto. Examina un cambio brusco de crecimiento y explica por qué las tasas recientes podrían engañar al modelo."]
    ]},
    {tipo:"viajeros",validacion:validacion.map(({k,mae})=>({k,mae})),prueba},
    {tipo:"replica",archivos:replica,nombre:"pasajeros",bloque:22,etiqueta:"Laboratorio de Ridge"},
    {tipo:"acordeon",items:[
      {t:"Solución · Selección y primer origen reservado",d:"Con 12 vecinos el MAE de validación es 8,155 miles. Para enero de 1959 el punto de partida es 340. El factor estimado es 1,026927 y la previsión 349,155. Se observan 360, así que faltan 10,845 miles frente a los 20 que faltan con la referencia estacional."},
      {t:"Solución · Recomendación",d:"El MAE de prueba baja de 47,583 a 13,477 miles. Una parte de la ventaja puede deberse a que la referencia ignora el crecimiento tendencial. Antes de atribuir la mejora a la búsqueda de vecinos, competiría contra una deriva estacional sencilla en otro periodo intacto. Los errores consecutivos comparten información y 24 meses solo cubren dos ciclos anuales."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Cronología y variables disponibles (3), elección reproducible de k (2), contraste de los 24 errores con los programas (3) y recomendación que identifique un riesgo de generalización (2). Las réplicas imprimen 96 filas de validación V y 24 de prueba P."]}
  ]
};
