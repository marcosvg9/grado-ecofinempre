import {revisiones,replica} from "./datos31.js";
export const fuentes31=[
  ["INE · Avance de la CNTR, segundo trimestre de 2024","https://www.ine.es/dyngs/Prensa/avCNTR2T24.htm","PIB en volumen y horas, tasas interanuales ajustadas."],
  ["INE · CNTR, segundo trimestre de 2024","https://www.ine.es/dyngs/Prensa/CNTR2T24.htm","Segunda estimación del mismo trimestre. El simulador enlaza las dieciséis notas."]
];
export default {
  titulo:"Proyecto · Auditoría de las revisiones de la CNTR",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "Prepara una nota de calidad para ocho trimestres, de 1T24 a 4T25. ¿En qué trimestre se revisa el PIB al alza y la productividad por hora a la baja? ¿Qué cambia en el diagnóstico si miras solo la revisión media?",
      "Usa las tasas interanuales de PIB en volumen y horas trabajadas, ajustadas de efectos estacionales y de calendario. Cada fila empareja el avance del trimestre con la publicación inmediatamente posterior para ese mismo trimestre. Las ediciones históricas se conservan aunque las series actuales hayan cambiado."
    ]},
    {tipo:"pasos",items:[
      ["Reconstruye el par","Abre ambas notas del trimestre. Copia las tasas de los resultados principales referidas al trimestre en estudio. Evita la comparación con el trimestre precedente que figura en la misma frase."],
      ["Calcula por edición","Para tasas y de PIB y h de horas en porcentaje, la variación del PIB por hora es 100 × [(100 + y)/(100 + h) − 1]. Calcula dos cocientes completos y resta segunda menos avance. La aproximación usa cifras redondeadas y puede diferir del indicador oficial."],
      ["Resume sin compensar signos","Para cada magnitud calcula la media de revisiones, la media de sus valores absolutos y la raíz de la media de sus cuadrados. Todas se expresan en puntos porcentuales. La última da más peso a revisiones grandes."],
      ["Evalúa la evidencia","Repite por año. La segunda estimación sigue sujeta a revisión. Una tasa estable a un decimal puede ocultar cambios pequeños. Ocho observaciones con horizontes interanuales solapados son insuficientes para atribuir un sesgo estructural."]
    ]},
    {tipo:"revisionCNTR",filas:revisiones},
    {tipo:"replica",archivos:replica,nombre:"revisiones-cntr",bloque:31,etiqueta:"Laboratorio de ponderación"},
    {tipo:"acordeon",items:[
      {t:"Solución · Segundo trimestre de 2024",d:"El PIB pasa del 2,9 al 3,1 % y las horas del 2,1 al 2,4 %. La productividad aproximada pasa del 0,784 al 0,684 %. La revisión de −0,100 puntos se explica por la mayor corrección del denominador."},
      {t:"Solución · Balance de los ocho trimestres",d:"Para el PIB la revisión media es +0,0625 puntos, la absoluta 0,1125 y la raíz cuadrática 0,1458. Hay cuatro subidas, dos bajadas y dos empates visibles. En horas solo cambia 2T24. Para productividad la media es +0,0245 y la absoluta 0,0986 puntos."},
      {t:"Solución · Estabilidad",d:"En 2024 las revisiones del PIB suman 0,1 puntos y en 2025 suman 0,4. Las medias respectivas son +0,025 y +0,100. Conviene ampliar la ventana, separar cambios metodológicos y conservar el mismo horizonte de revisión."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Trazabilidad de ediciones (3), cálculo por hora (2), reproducción y métricas (3), cautelas (2). Las réplicas codifican las variables y los periodos desde uno según el orden de los selectores."]}
  ]
};
