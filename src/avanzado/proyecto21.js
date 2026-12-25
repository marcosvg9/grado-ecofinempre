import { obs, fmt } from "./comun.js";

import { replica } from "./replica21.js";

const filas = obs(21).filter(([p])=>["2025T3","2026T3"].includes(p));
export const fuentesCNTR = [
  ["INE · CNTR, PIB por rentas","https://www.ine.es/jaxiT3/Tabla.htm?t=67825","Sueldos y salarios D.11 y cotizaciones sociales a cargo de los empleadores D.12."],
  ["INE · CNTR, empleo","https://www.ine.es/jaxiT3/Tabla.htm?t=67827","Horas y puestos equivalentes de asalariados. Las series vivas pueden haber sido revisadas."]
];

export default {
  titulo:"Proyecto · Redacta una nota de coyuntura salarial",atajo:"Proyecto CNTR",
  contenido:[
    {tipo:"parrafos",items:[
      "**Encargo.** Una redacción prepara el titular «El trabajador medio cobra un 4,05 % más por hora». Entrega un cuadro con niveles y tasas interanuales, el código que lo reproduce y un texto de hasta 120 palabras que acepte o corrija el titular. Calcula primero a mano y comprueba después con el laboratorio.",
      "**Fuente.** CNTR del INE, datos ajustados de estacionalidad y calendario. Copia de la edición del 30/10/2026 incluida en el curso. Usa este corte para poder replicar los resultados aun cuando cambien las tablas en línea."
    ]},
    {tipo:"tabla",cabecera:["Serie y unidad",...filas.map(f=>f[0])],
      filas:["D.11 · millones de €","D.12 · millones de €","Puestos ETC asalariados · miles","Horas asalariadas · miles"].map((t,i)=>[t,...filas.map(f=>fmt(+f[i+1],i<2?0:1))]),
      nota:"ETC significa equivalente a tiempo completo. D.1 es la suma de D.11 y D.12."},
    {tipo:"pasos",items:[
      ["Reconstruye los niveles","Llama S a la masa salarial en millones, H a las horas en miles y P a los puestos ETC en miles. Calcula 1.000 S/H, H/P y 1.000 S/P. Comprueba las unidades y verifica en ambos trimestres que el producto de los dos primeros niveles coincide con el tercero."],
      ["Separa los efectos","Obtén las tasas en tanto por uno de cada cociente. Si llamas a y b a las dos primeras, la tercera es a + b + ab. Expresa el término cruzado en puntos porcentuales. Repite con las cotizaciones empresariales incluidas y explica qué cociente se conserva."],
      ["Replica y contrasta","Descarga los programas adjuntos y ejecuta ambos. Cada uno calcula las tasas y la interacción para D.11 y D.1 en once trimestres. Contrasta la fila de 2026T3 con tus resultados sin redondear y comprueba la coincidencia entre lenguajes con una tolerancia de 0,000001 puntos. Repite con 2026T2 e identifica su periodo de comparación."],
      ["Redacta el titular","Distingue salario y remuneración, puesto y persona, magnitudes nominales y reales. Propón una tabla adicional para medir el efecto composición de las ramas."]
    ]},
    {tipo:"replica",archivos:replica},
    {tipo:"acordeon",items:[
      {t:"Solución de referencia · Niveles y tasas",d:"D.11 por hora pasa de 20,8614 a 21,5417 € (+3,26 %). Las horas por ETC pasan de 429,2315 a 432,5029 (+0,76 %). D.11 por ETC pasa de 8.954,39 a 9.316,85 € (+4,05 %). El término cruzado aporta aproximadamente 0,0249 puntos. Con D.1 se obtienen 26,7568 y 27,5982 €/h (+3,14 %) y 11.484,85 y 11.936,30 €/ETC (+3,93 %). El numerador elegido no afecta a H/P. En 2026T2 la base interanual es 2025T2."},
      {t:"Solución de referencia · Nota para publicación",d:"En el tercer trimestre de 2026 los sueldos y salarios por hora asalariada aumentaron un 3,26 % interanual en la serie ajustada. Las horas por puesto equivalente crecieron un 0,76 %, lo que situó el avance salarial por puesto equivalente en el 4,05 %. Al incluir las cotizaciones empresariales, la remuneración por hora creció un 3,14 %. Estas cifras nominales agregadas pueden recoger cambios en la distribución sectorial del empleo. Para cuantificarlos compararíamos sueldos y horas por rama en ambos trimestres. La evolución del poder adquisitivo requiere además un índice de precios adecuado."}
    ]},
    {tipo:"destacado",parrafos:[
      "**Rúbrica de autocorrección · 10 puntos.** Datos y unidades (2) por identificar la edición y convertir correctamente las escalas. Cálculo (3) por los niveles, las tasas y la interacción. Reproducción (2) por entregar ambas salidas y comprobar el cambio de numerador. Interpretación (3) por corregir el titular, precisar el alcance nominal y proponer la desagregación pertinente. Asigna un punto por cada criterio cumplido."
    ]}
  ]
};
