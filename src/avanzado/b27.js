import seminarios from "./seminarios27.js";
const temas=[
{
  titulo: "Tasas base, composición y paradoja de Simpson",
  nucleo: "¿Cómo puede una academia superar a otra en cada examen y quedar por detrás en la clasificación general?",
  requiere: "4.02 Estadística descriptiva y distribuciones",
  texto: [
    "Al comparar dos porcentajes, pregunta quién integra cada denominador. La **tasa base** resume la frecuencia en una población de referencia. Para un grupo repartido entre varias pruebas, la tasa global es la media de sus tasas por prueba ponderada por las proporciones de presentados.",
    "La **paradoja de Simpson** aparece cuando la comparación agregada se invierte respecto de las comparaciones dentro de los estratos. Si un grupo se concentra en pruebas de baja aprobación, el resultado global puede ocultar su ventaja dentro de cada una. La inversión es aritmética. El error de juicio consiste en interpretar automáticamente esa cifra como rendimiento comparable.",
    "Para estandarizar, aplica la misma distribución de pruebas a ambos grupos. Justifica qué población representa esa mezcla. Si el tipo de prueba depende de la intervención, condicionar por él puede excluir parte del efecto que interesa medir."
  ],
  caso: "Una clasificación engañosa",
  pasos: [
    ["Cuenta","En la prueba fácil A aprueba a 9 de 10 y B a 72 de 90. En la difícil A aprueba a 27 de 90 y B a 2 de 10. Compara tasas brutas y tasas con mitad de alumnado en cada prueba."],
    ["Repondera","A gana 90 % frente a 80 % y 30 % frente a 20 %. En conjunto A obtiene 36 % y B 74 %. Con pesos comunes A alcanza (90 + 30)/2 = 60 % y B (80 + 20)/2 = 50 %."],
    ["Interpreta","La brecha A menos B pasa de −38 a +10 puntos. La segunda cifra responde a una mezcla común. Para atribuirla a la enseñanza falta conocer cómo se distribuyó el alumnado."]
  ],
  errores: [
    ["Promediar porcentajes sin pesos","La media simple equivale a elegir igual peso por prueba."],
    ["Atribuir una intención al cambio de signo","La inversión por composición no identifica por sí misma trato discriminatorio ni su ausencia."]
  ],
  puente: "El salario por hora agregado pondera las tarifas de cada rama por su cuota de horas. Recalcular con pesos comunes permite separar cambios internos y cambios de composición en una comparación descriptiva.",
  preguntas: [
    ["¿Qué impide la inversión si un grupo gana en todos los estratos?","Usar exactamente las mismas ponderaciones positivas en ambos grupos."],
    ["¿Qué mide la tasa bruta?","El resultado observado para la mezcla concreta de personas y pruebas de cada grupo."]
  ],
  test: [
    ["Se aprueba el 80 % en un examen y el 20 % en otro. Con pesos 25 % y 75 %, ¿qué tasa resulta?",0,["35 %","0,25 × 80 + 0,75 × 20 = 35."],["50 %","Usa pesos iguales."],["65 %","Invierte las ponderaciones."],["60 %","Es una diferencia en puntos."]],
    ["¿Qué mantiene fijo una estandarización directa por departamento?",2,["La cantidad de aprobados observados","Los recuentos implícitos pueden cambiar."],["La tasa interna de todos los grupos en un mismo valor","Se conservan las diferencias internas."],["El peso de cada departamento","Se aplica una composición común a las tasas propias."],["El efecto causal de estudiar en cada centro","El ajuste es descriptivo."]]
  ],
  fuentes: [
    ["R · UCBAdmissions","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UCBAdmissions.html","Admisiones por departamento en Berkeley. Contrasta los datos reales del simulador con la inversión estricta del ejemplo didáctico."],
    ["Stanford Encyclopedia of Philosophy · Simpson’s Paradox", "https://plato.stanford.edu/entries/paradox-simpson/", "Recalcula las tasas con una distribución común. Explica qué población debería tener más peso para responder a la pregunta planteada."]
  ]
},
{
  titulo: "Representatividad y actualización bayesiana",
  nucleo: "Una alerta acierta en el 90 % de los casos problemáticos. ¿Qué proporción de las alertas revela un problema?",
  requiere: "27.01 Tasas base, composición y paradoja de Simpson",
  texto: [
    "La **representatividad** lleva a juzgar la probabilidad por el parecido con un caso típico. Al evaluar alertas es fácil fijarse en la capacidad para reconocer problemas y olvidar cuántas observaciones normales podrían generar alertas por error.",
    "Sean p la proporción de incidencias, s la probabilidad de alerta ante incidencia y f la probabilidad de alerta sin incidencia. La regla de Bayes da P(incidencia | alerta) = sp/[sp + f(1 − p)], siempre que se produzcan alertas.",
    "Expresa la información como **frecuencias naturales** sobre un mismo total. Así se ven los dos grupos que llegan a revisión. Si el detector se aplica en otro sector, pueden variar tanto la frecuencia inicial como las tasas condicionales."
  ],
  caso: "Auditar una recogida de precios",
  pasos: [
    ["Organiza","En 10.000 registros hay 100 errores. El sistema detecta el 90 % y marca también al 2 % de los registros correctos. Estima la proporción de errores entre los señalados."],
    ["Actualiza","Hay 90 alertas verdaderas y 0,02 × 9.900 = 198 falsas. Entre las 288 alertas, 90/288 = 31,25 % corresponden a errores reales."],
    ["Decide","Revisar las 288 alertas aún dejaría diez errores fuera. Para medir ese riesgo se necesita una comprobación independiente entre los registros no señalados."]
  ],
  errores: [
    ["Invertir condicionales","Detectar un error dado que existe y encontrarlo dada una alerta usan denominadores distintos."],
    ["Aplicar el 2 % al total","La tasa de falsos positivos se refiere a registros correctos."]
  ],
  puente: "Un filtro de valores atípicos puede señalar cambios genuinos en precios o producción. La validación necesita distinguir incidencias de medición y movimientos económicos antes de imputar un dato.",
  preguntas: [
    ["¿Qué ocurre al bajar p con s y f positivos y constantes?","Disminuye la proporción de alertas que corresponde a incidencias."],
    ["¿Qué debes muestrear para estimar omisiones?","También los registros que el filtro deja pasar."]
  ],
  test: [
    ["Sobre 500 registros correctos hay un 4 % de falsos positivos. ¿Cuántas alertas falsas se esperan?",3,["4","Es la cifra porcentual."],["480","Son los correctos sin alerta."],["125","Divide el total por cuatro."],["20","0,04 × 500 = 20."]],
    ["Se detectan 40 de 50 errores y se producen 60 alertas falsas. ¿Cuál es la precisión entre las alertas?",1,["80 %","Es la sensibilidad."],["40 %","40/(40 + 60) = 0,40."],["60 %","Es la proporción de falsas alertas entre las alertas."],["50 %","Usa el total de errores como numerador."]]
  ],
  fuentes: [
    ["Comprehension and computation in Bayesian problem solving","https://pmc.ncbi.nlm.nih.gov/articles/PMC4515557/","Frecuencias naturales y conjuntos anidados."],
    ["Tversky y Kahneman · Judgment under Uncertainty","https://pubmed.ncbi.nlm.nih.gov/17835457/","Representatividad y uso de probabilidades previas."]
  ]
},
{
  titulo: "Anclaje, disponibilidad y formación de expectativas",
  nucleo: "¿Cuánto cambia una previsión cuando la primera cifra que se muestra se elige al azar?",
  requiere: "27.02 Representatividad y actualización bayesiana",
  texto: [
    "El **anclaje** describe la dependencia de una estimación respecto a un valor inicial. Una primera cifra puede guiar la búsqueda de argumentos compatibles con ella. Si contiene información relevante, acercarse a ella también puede ser una actualización razonable.",
    "La **disponibilidad** interviene cuando la facilidad para recordar casos influye en la frecuencia que se les atribuye. Una subida muy visible en un producto de compra diaria puede pesar mucho en las expectativas de inflación de un hogar.",
    "Para aislar el efecto del número inicial, asigna al azar dos cifras irrelevantes y mantén iguales las demás instrucciones. La diferencia de medias estima el efecto de presentar una u otra cifra. Añade un grupo sin cifra inicial para medir cada desplazamiento por separado."
  ],
  caso: "Dos versiones de un cuestionario",
  pasos: [
    ["Asigna","Dos muestras aleatorias independientes de 100 personas ven una referencia arbitraria del 2 % o del 8 %. Las previsiones medias son 3,4 % y 4,6 %. La desviación típica de cada grupo es 2 puntos."],
    ["Compara","La diferencia es 4,6 − 3,4 = 1,2 puntos. Su error estándar estimado es √(4/100 + 4/100) ≈ 0,283 puntos. Un intervalo normal aproximado al 95 % va de 0,65 a 1,75 puntos."],
    ["Delimita","El contraste informa del efecto de la versión asignada. Para evaluar la exactitud de cada previsión se necesita la realización posterior del índice."]
  ],
  errores: [
    ["Confundir diferencia y error de previsión","El contraste solo compara las respuestas entre versiones."],
    ["Cambiar a la vez número y fuente","Si una cifra se atribuye al banco central, también cambia la credibilidad."]
  ],
  puente: "Una encuesta de expectativas y el deflactor del consumo miden objetos diferentes. El orden de preguntas puede modificar el primero aunque los precios registrados permanezcan intactos.",
  preguntas: [
    ["¿Qué añade una versión sin ancla?","Una referencia para estimar por separado el desplazamiento causado por cada cifra."],
    ["¿Qué mecanismo sugiere recordar sobre todo la última subida de carburantes?","Disponibilidad, si la facilidad de recuerdo domina la valoración de frecuencias."]
  ],
  test: [
    ["El grupo alto prevé 5,1 % y el bajo 3,8 %. ¿Cuál es la diferencia en puntos?",1,["8,9","Suma las previsiones."],["1,3","5,1 − 3,8 = 1,3."],["34,2","Expresa una variación porcentual relativa."],["−1,3","Invierte alto y bajo."]],
    ["¿Qué diseño separa mejor el efecto de una cifra arbitraria de las diferencias entre personas?",0,["Asignarla al azar","En promedio equilibra las características previas."],["Permitir que cada persona elija la cifra","Introduce selección."],["Dar la cifra alta a quienes pagan más alquiler","Confunde el efecto con la exposición al alquiler."],["Comparar encuestas de dos años distintos","Pueden cambiar a la vez las condiciones económicas."]]
  ],
  fuentes: [
    ["Tversky y Kahneman · Judgment under Uncertainty","https://pubmed.ncbi.nlm.nih.gov/17835457/","Anclaje, ajuste y disponibilidad en juicios bajo incertidumbre."],
    ["Kahneman · Conferencia del Premio de Economía de 2002", "https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf", "Distingue accesibilidad mental y anclaje. Propón una comparación aleatoria que separe un cambio de previsión de una diferencia entre participantes."]
  ]
},
{
  titulo: "Teoría prospectiva y aversión a las pérdidas",
  nucleo: "Dos trayectorias que terminan con el mismo saldo pueden sentirse como una ganancia o una pérdida.",
  requiere: "2.01 Preferencias, utilidad y restricción presupuestaria",
  texto: [
    "La **teoría prospectiva** valora variaciones respecto a una referencia. Un empleado que esperaba 1.500 € puede evaluar un pago de 1.400 € como una pérdida, mientras que quien esperaba 1.300 € lo evalúa como una ganancia.",
    "La función de valor suele presentar sensibilidad decreciente a medida que nos alejamos de la referencia y mayor pendiente para las pérdidas cercanas a ella. Para aislar la segunda propiedad utiliza v(x) = x si x ≥ 0 y v(x) = λx si x < 0, con λ > 1.",
    "El modelo completo también transforma probabilidades en pesos de decisión. El ejercicio mantiene probabilidades objetivas y linealidad por tramos. Así separa la asimetría ganancia-pérdida de la curvatura de la utilidad y de la ponderación probabilística."
  ],
  caso: "Una prima incierta",
  pasos: [
    ["Fija","Respecto a la retribución habitual, una opción gana 120 € o pierde 80 € con la misma probabilidad. La alternativa mantiene el sueldo. Valora con λ = 2."],
    ["Valora","La esperanza monetaria es (120 − 80)/2 = 20 €. El valor medio por tramos es (120 − 2 × 80)/2 = −20 unidades. Mantener el sueldo da cero."],
    ["Busca el umbral","Con probabilidades iguales, la ganancia tendría que alcanzar 160 € para compensar exactamente la pérdida ponderada. La conclusión depende de la referencia y del parámetro elegido."]
  ],
  errores: [
    ["Interpretar el valor como saldo bancario","Las unidades de valor resumen preferencias."],
    ["Identificar λ con una sola negativa","La referencia, la curvatura y la percepción de probabilidades también afectan a la elección."]
  ],
  puente: "La remuneración de asalariados registra derechos económicos devengados. Una subida menor de la esperada puede percibirse como pérdida aun cuando la remuneración nominal aumente.",
  preguntas: [
    ["¿Qué hace λ = 1 en este ejemplo?","Elimina la asimetría y deja la esperanza monetaria con los pesos especificados."],
    ["¿Qué cambia si se eleva la referencia manteniendo fijo el resultado?","Disminuye la ganancia relativa o aumenta la pérdida percibida."]
  ],
  test: [
    ["Con λ = 1,5, ¿qué valor toma una pérdida de 40 en el modelo lineal por tramos?",2,["−40","Ignora el peso de las pérdidas."],["60","Cambia el signo."],["−60","1,5 × (−40) = −60."],["−26,67","Divide entre el parámetro."]],
    ["Con λ = 2 y dos resultados equiprobables, ¿qué ganancia compensa una pérdida de 30?",3,["30","Solo equilibraría euros."],["15","Divide por λ."],["90","Incluye una pérdida adicional."],["60","La pérdida ponderada vale −60."]]
  ],
  fuentes: [
    ["Daniel Kahneman · Conferencia Nobel","https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf#page=14","Referencias, decisiones bajo riesgo y valoración de cambios."],
    ["Kahneman y Tversky · Prospect Theory, An Analysis of Decision under Risk", "https://www.cambridge.org/core/books/abs/decision-probability-and-utility/prospect-theory-an-analysis-of-decision-under-risk/129C051568E9B45F2DB47BB1B1A86E1B", "Fija un punto de referencia y compara dos resultados simétricos. Identifica qué parámetro cambia el valor relativo de una pérdida."]
  ]
},
{
  titulo: "Sesgo de presente e inconsistencia temporal",
  nucleo: "¿Por qué cambia una decisión cuando la primera recompensa pasa a estar disponible hoy?",
  requiere: "27.04 Teoría prospectiva y aversión a las pérdidas",
  texto: [
    "El descuento exponencial multiplica la utilidad de cada periodo futuro t por δᵗ, con 0 < δ ≤ 1. Retrasar las dos alternativas el mismo número de periodos conserva su orden si las recompensas y las condiciones se mantienen.",
    "El descuento **cuasihiperbólico** asigna peso uno al presente y βδᵗ al futuro. Con 0 < β < 1 hay un descuento adicional al cruzar la frontera de hoy. Al comparar dos fechas futuras, β multiplica a ambas y se cancela en el cociente.",
    "Una persona consciente de su futura tentación podría demandar un compromiso previo. Para contrastar el mecanismo comprueba si cambian la liquidez, el riesgo de cobro o los costes de esperar. Esos factores también pueden producir elecciones distintas."
  ],
  caso: "Una recompensa que se adelanta",
  pasos: [
    ["Sitúa","Con utilidad lineal, β = 0,7 y δ = 0,95 mensual, compara recibir 80 € en un mes o 100 € en dos. Repite al pasar un mes sin haber cobrado."],
    ["Descuenta","Hoy los valores son 0,7 × 0,95 × 80 = 53,2 y 0,7 × 0,95² × 100 = 63,175. Un mes después, 80 inmediatos compiten con 0,7 × 0,95 × 100 = 66,5."],
    ["Contrasta","La elección se invierte a favor de cobrar los 80 €. Si β fuese uno, en ambas fechas se preferirían los 100 € bajo estos supuestos."]
  ],
  errores: [
    ["Elevar β a cada periodo","Solo δ se eleva al número de periodos."],
    ["Inferir sesgo de cualquier demora","Retrasar una tarea puede ser razonable si se espera información nueva."]
  ],
  puente: "El calendario de cobros puede modificar el consumo de los hogares. La fecha de cobro y el momento de devengo de los salarios pueden diferir, por lo que conviene separar renta, liquidez y gasto.",
  preguntas: [
    ["¿Qué mide δ?","El factor de descuento por periodo entre fechas futuras."],
    ["¿Qué coste puede tener un compromiso?","Perder flexibilidad ante una necesidad inesperada."]
  ],
  test: [
    ["En el descuento cuasihiperbólico con β = 0,8 y δ = 0,9, ¿cuál es el peso del segundo periodo futuro?",3,["0,72","Es el peso del primer periodo."],["0,81","Omite β."],["0,5184","Eleva ambos factores al cuadrado."],["0,648","0,8 × 0,9² = 0,648."]],
    ["¿Qué parámetro desaparece al comparar únicamente dos recompensas futuras aisladas?",0,["β","Escala por igual ambos valores."],["δ","Su potencia depende de cada fecha."],["La cuantía del cobro","Sigue afectando a la utilidad."],["La duración de la espera entre ambas fechas","Determina el descuento relativo."]]
  ],
  fuentes: [
    ["NBER · Time-Inconsistency and Welfare Program Participation","https://www.nber.org/system/files/working_papers/w13375/w13375.pdf#page=10","Modelo de descuento y papel de los parámetros β y δ."],
    ["Laibson · Hyperbolic Discount Functions, Undersaving, and Savings Policy, NBER 5635", "https://ideas.repec.org/p/nbr/nberwo/5635.html", "Compara la elección de hoy con la que querrías tomar mañana. Calcula qué coste de compromiso anularía la ventaja de restringir la elección futura."]
  ]
},
{
  titulo: "Contabilidad mental y costes hundidos",
  nucleo: "¿Cambiaría tu decisión si un gasto irrecuperable apareciera en otra partida del presupuesto?",
  requiere: "27.05 Sesgo de presente e inconsistencia temporal",
  texto: [
    "La **contabilidad mental** organiza ingresos y gastos en categorías. Dos euros con idéntico poder adquisitivo pueden recibir un uso distinto si proceden de una devolución inesperada o del salario ordinario. Las etiquetas pueden ayudar a controlar gastos y también dificultar reasignaciones valiosas.",
    "Un coste hundido se ha soportado y es irrecuperable dadas las opciones actuales. Para decidir si continuar, compara beneficios y costes futuros que cambian entre alternativas. Si puedes revender la entrada o recibir un reembolso, su valor recuperable sí forma parte de la comparación.",
    "Para estudiar el efecto de una etiqueta, mantén idénticas las restricciones y asigna aleatoriamente descripciones distintas al mismo recurso. Si una ayuda solo se puede usar en transporte, el propio conjunto de opciones cambia."
  ],
  caso: "La segunda sesión de un curso",
  pasos: [
    ["Separa","Ya pagaste 120 € por un curso sin reembolso ni reventa. La segunda sesión te aporta un beneficio valorado en 35 €, cuesta 10 € de viaje y desplaza una actividad valorada en 30 €. Decide si asistir."],
    ["Compara","El beneficio incremental es 35 − 10 − 30 = −5 €. El pago inicial aparece en ambos planes y se cancela. Bajo estas valoraciones conviene faltar."],
    ["Cambia un supuesto","Si el viaje se abarata a 2 €, la diferencia pasa a +3 €. Si además pudieras revender la plaza por 8 €, asistir implicaría renunciar a esa suma y volvería a dar −5 €."]
  ],
  errores: [
    ["Repartir el coste inicial entre sesiones para decidir","El coste medio histórico no mide el coste evitable de asistir hoy."],
    ["Tratar el tiempo como gratuito","Incluye el valor de la mejor alternativa desplazada."]
  ],
  puente: "Las categorías del presupuesto doméstico pueden diferir de las funciones de consumo utilizadas en contabilidad nacional. La transferencia de dinero entre dos cuentas del hogar tampoco constituye por sí misma consumo final.",
  preguntas: [
    ["¿Cuándo deja de ser hundido un pago previo?","La parte recuperable si cancelas influye en la elección actual."],
    ["¿Qué consigue un presupuesto por categorías?","Puede facilitar el autocontrol a costa de reducir la flexibilidad entre usos."]
  ],
  test: [
    ["Una sesión aporta 45, requiere un viaje de 9 y sustituye una alternativa de 20. ¿Cuál es la ventaja incremental?",2,["36","Ignora la alternativa perdida."],["25","Omite el viaje."],["16","45 − 9 − 20 = 16."],["74","Suma los costes al beneficio."]],
    ["¿Qué importe cambia la decisión de utilizar hoy una entrada ya pagada?",1,["El pago inicial íntegramente irrecuperable","Es común a ambas opciones."],["Su precio neto de reventa disponible","Es ingreso al que se renuncia si se utiliza."],["El coste histórico del viaje de ayer","No depende de la decisión actual."],["El antiguo precio de catálogo ya retirado","No genera ingresos disponibles hoy."]]
  ],
  fuentes: [
    ["Richard Thaler · Mental Accounting Matters","https://onlinelibrary.wiley.com/doi/10.1002/%28SICI%291099-0771%28199909%2912%3A3%3C183%3A%3AAID-BDM318%3E3.0.CO%3B2-F","Fungibilidad, presupuestos y evaluación de resultados."],
    ["Arkes y Blumer · The Psychology of Sunk Cost", "https://www.sciencedirect.com/science/article/abs/pii/0749597885900494", "Compara el experimento de las entradas con una entrada revendible. Indica qué parte del precio sigue siendo recuperable al decidir."]
  ]
},
{
  titulo: "Opciones predeterminadas, inercia y participación",
  nucleo: "¿Puede una inscripción automática aumentar la participación sin elevar en igual proporción el ahorro medio?",
  requiere: "20.03 Experimentos aleatorizados y cumplimiento",
  texto: [
    "Una **opción predeterminada** es el resultado que recibe quien no actúa. La inercia puede reflejar costes de atención, aplazamiento o una interpretación de la alternativa inicial como recomendación. Observar permanencia por sí sola no distingue esos mecanismos.",
    "Compara una invitación a inscribirse con una inscripción automática que permita salir con facilidad. La asignación aleatoria permite estimar el efecto de ofrecer cada diseño. Incluye a todas las personas asignadas aunque después cambien de opción.",
    "El margen extensivo mide quién participa. El intensivo mide cuánto aporta quien participa. Con aportaciones nulas fuera del plan, la media por persona asignada es la tasa de participación multiplicada por la aportación media entre participantes. Esta última compara colectivos cuya composición puede cambiar."
  ],
  caso: "Una aportación predeterminada moderada",
  pasos: [
    ["Compara","En dos grupos aleatorios de 200 trabajadores participan 80 con inscripción voluntaria y 140 con automática. Los participantes aportan de media 100 € y 60 € mensuales respectivamente. Los demás aportan cero."],
    ["Descompón","La participación pasa del 40 % al 70 %, una subida de 30 puntos. Por persona asignada las medias son 0,40 × 100 = 40 € y 0,70 × 60 = 42 €."],
    ["Interpreta","La diferencia media es +2 € mensuales por trabajador. El descenso de la media entre inscritos podría deberse a la entrada de personas con menor propensión al ahorro."]
  ],
  errores: [
    ["Atribuir la media condicional a cada persona","Pueden cambiar tanto las aportaciones individuales como el perfil de quienes participan."],
    ["Equiparar aportaciones y ahorro adicional","Un ingreso en el plan puede sustituir otros activos o financiarse mediante deuda."]
  ],
  puente: "El ahorro de los hogares depende de la renta disponible, el consumo y el ajuste por derechos de pensión que proceda. La adquisición de un activo financiero puede ser una mera recomposición de cartera.",
  preguntas: [
    ["¿Qué grupo sirve de denominador para la participación?","Todas las personas asignadas al diseño correspondiente."],
    ["¿Cómo investigar el mecanismo de atención?","Por ejemplo, cruzando la asignación del diseño con un recordatorio aleatorio de las opciones."]
  ],
  test: [
    ["Participa el 60 % y aporta 50 € de media. Los demás aportan cero. ¿Cuál es la media global?",0,["30 €","0,60 × 50 = 30."],["50 €","Es la media de participantes."],["20 €","Aplica la fracción de no inscritos."],["83,33 €","Divide por la tasa."]],
    ["¿Qué comparación conserva la asignación aleatoria?",3,["Solo inscritos automáticos frente a inscritos voluntarios","Condiciona por la decisión posterior."],["Solo quienes siguieron la opción inicial","Selecciona por cumplimiento."],["Quienes ahorraron más que la media de cada grupo","Selecciona por el propio resultado."],["Todos los asignados a cada diseño","Respeta los grupos originales."]]
  ],
  fuentes: [
    ["Madrian y Shea · The Power of Suggestion","https://www.nber.org/papers/w7682","Inscripción automática, participación y persistencia de la opción inicial."],
    ["Beshears et al. · The Limitations of Defaults","https://www.nber.org/programs-projects/projects-and-centers/retirement-and-disability-research-center/center-papers/rrc-nb10-02","Límites de la influencia de las opciones predeterminadas."]
  ]
},
{
  titulo: "Intervenciones conductuales y bienestar social",
  nucleo: "Un recordatorio reduce el consumo eléctrico. ¿Compensa el ahorro de recursos el coste de la intervención y las molestias?",
  requiere: "27.07 Opciones predeterminadas, inercia y participación",
  texto: [
    "Una intervención conductual puede modificar la presentación de una elección preservando alternativas. Evalúa por separado la respuesta observable y el **bienestar**. Un cambio de conducta puede coexistir con costes de atención, presión social o pérdida de comodidad.",
    "Define la perspectiva antes de sumar. Para una evaluación social, valora los recursos ahorrados, el daño ambiental evitado y los costes reales de ejecución y adaptación. Si ya incluyes la misma externalidad en el coste marginal social, sumarla otra vez duplica beneficios.",
    "Un ensayo aleatorio puede medir el consumo frente a un control. Para monetizar molestias o pérdida de confort hacen falta datos extra y supuestos. Examina la distribución de efectos entre hogares y la persistencia tras retirar los mensajes."
  ],
  caso: "El coste de una comparación vecinal",
  pasos: [
    ["Valora","Una campaña para 1.000 hogares ahorra 20 kWh por hogar en un mes frente al control. El coste real evitable es 0,08 €/kWh y el daño ambiental adicional evitado 0,02 €/kWh. La campaña cuesta 600 € y la molestia media equivale a 1 € por hogar."],
    ["Suma","Los beneficios ascienden a 1.000 × 20 × (0,08 + 0,02) = 2.000 €. Los costes son 600 + 1.000 = 1.600 €. El saldo social estimado es +400 €."],
    ["Comprueba","Con una molestia de (2.000 − 600)/1.000 = 1,40 € por hogar el saldo se anula. La conclusión cambia si los hogares valoran más el confort perdido."]
  ],
  errores: [
    ["Sumar factura y ahorro de recursos","El pago evitado tiene una contrapartida para la empresa y puede incluir impuestos."],
    ["Confundir resultado medio con mejora universal","Puede haber hogares perjudicados con un saldo agregado positivo."]
  ],
  puente: "Las cuentas nacionales registran el gasto en electricidad y los servicios empleados en la campaña. Una evaluación del bienestar puede añadir externalidades y costes subjetivos que quedan fuera de esas transacciones.",
  preguntas: [
    ["¿Qué comparación sirve para medir el ahorro atribuible?","El consumo de un grupo de control comparable durante el mismo periodo."],
    ["¿Qué revela el umbral de molestias?","La valoración media máxima compatible con un saldo social no negativo, dados los demás supuestos."]
  ],
  test: [
    ["Si el beneficio social es 900 € y la campaña cuesta 300 €, ¿qué molestia media máxima admiten 200 hogares para un saldo no negativo?",1,["4,50 €","Omite el coste de campaña."],["3 €","(900 − 300)/200 = 3."],["1,50 €","Es el coste de campaña por hogar."],["6 €","Suma la campaña al beneficio."]],
    ["¿Qué indica una reducción causal del consumo con costes de confort desconocidos?",2,["Todos los hogares mejoran necesariamente","El efecto medio no describe a cada persona."],["El beneficio social coincide con la factura evitada","Faltan contrapartidas y costes de bienestar."],["El efecto físico está estimado","El balance social sigue dependiendo de los costes omitidos."],["La campaña genera siempre ahorro presupuestario","Depende de quién financia y de los gastos."]]
  ],
  fuentes: [
    ["Allcott y Kessler · The Welfare Effects of Nudges","https://www.nber.org/system/files/working_papers/w21671/w21671.pdf","Comparaciones sociales en energía y medición del bienestar."],
    ["Using Machine Learning to Target Treatment · NBER 26531", "https://ideas.repec.org/p/nbr/nberwo/26531.html", "Compara un recordatorio universal con otro dirigido a los hogares de mayor respuesta prevista. Incluye el coste y la posible molestia."]
  ]
}
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
