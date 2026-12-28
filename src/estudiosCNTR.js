export const nuevos={
  ajuste:{
    titulo:"Horas trabajadas y ajuste estacional",tipo:"TRAMO-SEATS · Estabilidad de las tasas",muestra:"99 trimestres · 162 estimaciones",
    encargo:"¿Cuánto cambiaría la lectura del empleo si volvieras a ajustar las mismas horas con un año más de información?",
    referencia:"CNTR del INE, operación 237, tabla 67827, serie CNTR7857. Ejercicio propio con JDemetra+ 2.2.6. Edición de diciembre de 2026.",
    fuentes:[["Empleo por ramas de actividad","https://www.ine.es/jaxiT3/Tabla.htm?t=67827"],["Manual del INE","https://www.ine.es/clasifi/manual_jdemetra.pdf"],["Especificaciones de JDemetra+","https://doc.jdemetra.org/a-sa-pre-treatment"]],
    fichas:["15.02","15.03","15.04","15.07","15.08"],proyecto:["#/laboratorio/investigacion/conciliacion","Conciliar las ramas con el total"],
    diccionario:"Horas trabajadas por el conjunto de ocupados, total nacional y total CNAE, en miles, sin ajustar. La serie arranca en 2002T1. Se corta en 27 finales de muestra desde 2020T1 hasta 2026T3. TRAMO estima el modelo y los efectos deterministas. SEATS extrae la señal ajustada.",
    instrucciones:"Calcula la variación de 2024T1 como 100 × (nivel actual / nivel previo − 1). Al cerrar ese trimestre los niveles ajustados pasaron de 8.935.824,79 a 8.951.496,78. Con información hasta 2025T1, esos mismos niveles pasan de 8.906.755,10 a 8.972.952,10. Resta la tasa inicial a la nueva sin redondear los pasos intermedios.",
    preguntas:["¿Cuánto crecieron las horas ajustadas en la primera estimación (%)?","¿De cuánto fue la revisión a cuatro trimestres (pp)?"],
    respuestas:[.17538374,.56783860],
    solucion:"La tasa inicial es 0,1754 % y la posterior 0,7432 %. Su diferencia es +0,5678 puntos. Mezclar el numerador nuevo con el denominador antiguo atribuiría a 2024T1 parte de la revisión del trimestre anterior.",
    extension:"Contrasta 2020T1 y 2024T1. Mantén el calendario y cambia la detección de atípicos. Después fija la detección y quita Pascua. Identifica qué observaciones cambian de clasificación y qué evidencia pedirías para conservar el regresor.",
    amenaza:"El ejercicio simula cierres con una única edición de la serie bruta. Aísla la reestimación al ampliar la muestra y excluye las revisiones de la fuente. El calendario genérico omite festivos nacionales y autonómicos. Las tasas calculadas son docentes y pueden diferir del ajuste oficial."
  },
  conciliacion:{
    titulo:"De las horas a la remuneración",tipo:"Benchmarking · Denton y Chow-Lin",muestra:"4 ramas · 12 trimestres · 48 estimaciones",
    encargo:"¿Cómo recuperarías la remuneración trimestral de cada rama si solo conocieras las horas, los importes anuales por rama y el total trimestral?",
    referencia:"CNTR del INE, operación 237, edición de diciembre de 2026. Ejercicio retrospectivo de desagregación y conciliación simultánea.",
    fuentes:[["Empleo por ramas de actividad","https://www.ine.es/jaxiT3/Tabla.htm?t=67827"],["PIB a precios corrientes · rentas","https://www.ine.es/jaxiT3/Tabla.htm?t=67825"],["Manual trimestral del FMI · cap. 6","https://www.elibrary.imf.org/display/book/9781475589870/ch006.xml"],["Métodos de desagregación","https://journal.r-project.org/articles/RJ-2013-028/index.html"]],
    fichas:["15.09","15.10","10.09","16.04"],proyecto:["#/laboratorio/investigacion/ajuste","Examinar el ajuste de las horas"],
    diccionario:"Usamos las horas trabajadas por asalariados en miles como indicador y la remuneración de asalariados (D.1) en millones de euros corrientes como objetivo. Ambas series están ajustadas. Agregamos los trimestres publicados de 2023 a 2025 para obtener controles anuales coherentes. Reservamos el detalle trimestral por rama para evaluar.",
    instrucciones:"Suma las cuatro ramas estimadas de forma independiente en 2023T1 con Denton proporcional. Agricultura aporta 1.967,042 millones, industria 24.634,780, construcción 11.460,345 y servicios 137.751,155. Resta la suma estimada al total de 172.616 millones para hallar la corrección.",
    preguntas:["¿Cuánto suman las estimaciones separadas en millones?","¿Cuántos millones hay que añadir al conjunto de ramas para cerrar el trimestre?"],
    respuestas:[175813.32296483,-3197.32296483],
    solucion:"Las estimaciones suman 175.813,323 millones. El descuadre es positivo. La corrección agregada debe ser 172.616 − 175.813,323 = −3.197,323 millones. Para preservar cada suma anual, las correcciones de los cuatro trimestres de cada rama deben sumar cero.",
    extension:"Aumenta el peso de servicios de 1 a 16. Identifica las ramas que absorben la corrección. Repite con Chow-Lin y ρ = 0,90. Compara coherencia y precisión frente al detalle publicado y justifica una elección para producción.",
    amenaza:"Los controles anuales se construyen sumando la CNTR y no constituyen una fuente anual independiente. El ejercicio mide reconstrucción con restricciones conocidas. La coherencia contable no garantiza menor error por rama. Las horas omiten cambios en remuneración por hora y composición."
  }
};
