import {emisiones,replica} from "./datos29.js";
export const fuentes29=[
  ["INE · Cuenta de Emisiones a la Atmósfera, avance 2024","https://www.ine.es/dyngs/Prensa/CEA2024.htm","Cuadro por tipo de gas, ramas y hogares. Se conserva la edición de avance."],
  ["INE · Nota de resultados en PDF","https://www.ine.es/dyngs/Prensa/CEA2024.pdf","Contrasta las cifras del cuadro de la página 3 con las magnitudes del texto."]
];
export default {
  titulo:"Proyecto · ¿Dónde pesa más una reducción de emisiones?",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "Prepara una nota sobre dos propuestas. La primera reduce en un 20 % el metano de la agricultura, ganadería, selvicultura y pesca. La segunda reduce en un 20 % el CO₂ directo de los hogares. Compara su alcance nacional y asigna un valor hipotético de 50 euros a cada tonelada evitada.",
      "Trabaja con la cuenta por residencia del avance de 2024. Las emisiones de las centrales que producen la electricidad comprada por los hogares se registran en las ramas productoras. El resultado mide emisiones directas y deja fuera la huella indirecta de las compras."
    ]},
    {tipo:"pasos",items:[
      ["Audita la unidad","El encabezado del cuadro dice millones, pero su total de 279.909,0 corresponde a los 279,9 millones de toneladas del texto. El CO₂ manufacturero de 62.840,4 también coincide con los 62,8 millones descritos. Por eso el CSV interpreta las celdas como miles de toneladas de CO₂ equivalente. Los gases ya están convertidos."],
      ["Reconcilia","Suma las seis filas sin incluir el total y compara cada columna con su agregado. Admite diferencias de redondeo. Conserva los totales publicados para calcular las proporciones. Energía y agua incluye también gas, vapor y aire acondicionado."],
      ["Simula","Multiplica la celda por la fracción de reducción. Resta el ahorro al total nacional y divídelo por el total inicial para expresar su alcance. Multiplicar kilotoneladas por euros por tonelada y dividir por mil da millones de euros."],
      ["Dictamina","Repite con todos los gases de cada grupo. ¿Se mantiene el orden? Discute por qué el tamaño de una celda no informa del coste marginal de evitar una tonelada."]
    ]},
    {tipo:"cuentaGEI",filas:emisiones},
    {tipo:"replica",archivos:replica,nombre:"emisiones-residentes",bloque:29,etiqueta:"Laboratorio de generación eléctrica"},
    {tipo:"acordeon",items:[
      {t:"Solución · Dos porcentajes iguales",d:"El metano agrario parte de 25.335,2 kt. Se evitan 5067,04 kt, el 1,810 % del total, valoradas en 253,352 millones de euros. El CO₂ de hogares parte de 61.866,7 kt. Se evitan 12.373,34 kt, el 4,420 % del total, valoradas en 618,667 millones."},
      {t:"Solución · Cambio de cobertura",d:"Con todos los gases se evitan 9286,20 kt en el grupo agrario y 12.835,30 kt en hogares. Se mantiene el orden, con una distancia menor. El escenario congela actividad y resto de emisiones. No puede inferirse la eficiencia de una medida sin sus costes y posibles desplazamientos."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Auditoría de unidades y residencia (3), reproducción del cuadro (2), escenarios en R o Python (3) y límites económicos (2). Las réplicas numeran las filas y columnas numéricas desde uno, en el orden del CSV."]}
  ]
};
