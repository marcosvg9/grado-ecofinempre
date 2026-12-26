import {replica} from "./replica23.js";
import {origenes,metodos,evaluar,enlaces} from "./pib23.js";
import {fmt} from "./comun.js";

export const fuentesPIB=[
  ["INE · IPI de agosto de 2026",enlaces("2026T3")[0],"Variación mensual del índice general en la primera publicación."],
  ["INE · CNTR, avance del tercer trimestre de 2026",enlaces("2026T3")[1],"Crecimiento del PIB en volumen respecto al trimestre anterior."],
  ["INE · CNTR, tercer trimestre de 2026",enlaces("2026T3")[2],"Segunda publicación del mismo trimestre. Las ediciones posteriores pueden volver a revisar la cifra."],
  ["Hyndman y Athanasopoulos · Time series cross-validation","https://otexts.com/fpp3/tscv.html","Evaluación con origen móvil y entrenamiento cronológico."]
];

export default {
  titulo:"Proyecto · Prevé el PIB español antes del avance",atajo:"Proyecto PIB",
  contenido:[
    {tipo:"parrafos",items:[
      "**Encargo.** Estás preparando una nota para el día de difusión del IPI del segundo mes del trimestre. El trimestre ya ha terminado y aún no hay avance del PIB. Emite una previsión de su crecimiento intertrimestral en volumen y explica si incorporar el indicador industrial mejora la precisión. Entrega la tabla de siete previsiones y un dictamen de hasta 150 palabras.",
      "**Archivo histórico.** Las once filas recogen 33 notas del INE, de 2024T1 a 2026T3. Se conserva la primera tasa mensual publicada del IPI general de febrero, mayo, agosto o noviembre y las dos primeras tasas intertrimestrales publicadas del PIB. Todas están ajustadas de estacionalidad y calendario y redondeadas a una décima en origen. El corte de cada ejercicio es el día en que se publica el IPI, tras conocer su valor.",
      "Es una reconstrucción con reglas fijadas para el ejercicio. El modelo usa solo ese indicador y los avances anteriores. No intenta reconstruir la base completa disponible en cada fecha ni las previsiones de ninguna institución. Cada predictor histórico conserva su primera publicación, aunque ya existieran revisiones."
    ]},
    {tipo:"pasos",items:[
      ["Fija el objetivo","Define el error como dato publicado menos previsión. Un error positivo significa que te has quedado corto. Mide primero frente al avance y mantén congeladas las previsiones para evaluarlas también frente a la publicación posterior."],
      ["Construye la referencia","Calcula la media de todos los avances previos. En 2025T1 dispones de cuatro. Para cada nuevo origen amplía el entrenamiento con el avance que ya se ha publicado. No incluyas el PIB del trimestre que estás prediciendo."],
      ["Añade un indicador","Estima por mínimos cuadrados el avance sobre una constante y la tasa mensual del IPI. Usa únicamente las parejas anteriores. Sustituye el nuevo IPI en la recta y promedia esta previsión con la referencia al 50 %. La pendiente refleja asociación predictiva y puede cambiar de signo en muestras cortas."],
      ["Emite y evalúa","Prueba un trimestre antes de revelar los resultados. Cambia la publicación usada para puntuar y compara los errores de los tres métodos. Audita las fechas en las notas originales y reproduce las cifras sin redondear las previsiones intermedias."]
    ]},
    {tipo:"prediccionPIB",origenes,metodos,
      puntuaciones:Object.fromEntries(["avance","posterior"].map(k=>[k,metodos.map(([m])=>evaluar(origenes,m,k))]))},
    {tipo:"replica",archivos:replica,nombre:"proyecto-pib",bloque:23,etiqueta:"Laboratorio de Kalman"},
    {tipo:"acordeon",items:[
      {t:"Solución · Primera ventana de estimación",d:"El 4 de abril de 2025 el IPI de febrero arroja un 0,7 % mensual. En 2024 la media de los cuatro IPI elegidos fue −0,075 % y la de los avances, 0,775 %. Con pendiente −0,068736, la previsión industrial es 0,775 − 0,068736 × (0,7 + 0,075) ≈ 0,722 %. La combinación da 0,748 %. El avance del 29 de abril fue 0,6 %. El error combinado fue de −0,148 puntos."},
      {t:"Solución · Lectura de la revisión de 2026T3",d:"El 6 de octubre el IPI de agosto cayó un 0,7 % mensual. Con diez parejas previas, la media histórica predice 0,710 % y la regresión 0,732 %. La combinación da 0,721 %. El avance del 30 de octubre fue 0,6 % y el dato del 23 de diciembre, 0,7 %. El error combinado pasa de −0,121 a −0,021 puntos. La diferencia se debe a la revisión de la referencia. La predicción quedó fijada en octubre."},
      {t:"Solución · Dictamen para el equipo de coyuntura",d:"Entre 2025T1 y 2026T3 la media de avances previos obtiene el menor RMSE frente al avance (0,110 puntos), seguida por la combinación (0,115) y la regresión industrial (0,123). Frente a la segunda publicación mantiene la ventaja (0,104 frente a 0,111 y 0,122). Los tres métodos sobrestiman en promedio. Estos siete trimestres y un único dato mensual por trimestre aportan poca evidencia para generalizar. Antes de sustituir la referencia ampliaría el archivo, añadiría indicadores de servicios y repetiría el ejercicio en fases cíclicas distintas."}
    ]},
    {tipo:"destacado",parrafos:[
      "**Rúbrica de autocorrección · 10 puntos.** Cronología (2) por justificar el corte y excluir datos futuros. Estimación (3) por la media, la regresión y la combinación. Reproducción (2) por verificar las siete filas y las seis comparaciones de modelos en R y Python. Interpretación (3) por explicar el signo del error, aislar una revisión y razonar el límite de la muestra."
    ]}
  ]
};
