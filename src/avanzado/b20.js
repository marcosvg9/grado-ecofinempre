import seminarios from "./seminarios20.js";

const temas = [
{
  titulo: 'Resultados potenciales y efectos causales',
  nucleo: '¿Qué habría ganado la misma persona, en el mismo mes, sin asistir al curso?',
  requiere: '4.03 Probabilidad e inferencia',
  texto: [
    'Define la intervención, su alternativa y el horizonte. Para cada persona, Y(1) representa sus ingresos con el curso e Y(0) los que tendría sin él. El **efecto individual** es Y(1) − Y(0). Solo observamos el resultado correspondiente a la opción realizada.',
    'El efecto medio poblacional, ATE, promedia esas diferencias en toda la población. El efecto medio sobre los tratados, ATT, las promedia entre quienes participaron. Pueden diferir si las personas con más que ganar solicitan antes la formación.',
    'La brecha observada suma el ATT y la diferencia entre lo que ambos grupos habrían ganado sin curso. Identificar el ATT exige justificar cómo estimar esa segunda parte. Además, el tratamiento debe estar bien definido y la participación ajena podría afectar a quienes compiten por los mismos empleos.'
  ],
  caso: 'Ingresos mensuales tras un curso',
  pasos: [
    ['Compara', 'Los participantes cobran en promedio 1.600 € y los demás, 1.400 €. Supón que sin curso los participantes habrían ganado 1.530 €. Descompón la brecha.'],
    ['Calcula', 'La brecha es 200 €. El ATT vale 1.600 − 1.530 = 70 € y la selección aporta 1.530 − 1.400 = 130 €.'],
    ['Delimita', 'Los 1.530 € son una hipótesis del ejercicio. Si fueran 1.650 €, el ATT sería −50 € con idénticos datos observados.']
  ],
  errores: [['Usar el sueldo anterior como Y(0)', 'Entre meses también cambian precios y demanda.'], ['Generalizar el ATT', 'Los no participantes pueden responder de otra manera.']],
  puente: 'El crecimiento de la remuneración por asalariado en la CNTR describe el entorno del curso. Para construir el contrafactual hace falta justificar que los participantes habrían seguido esa evolución.',
  preguntas: [['¿Qué dato falta para cada tratado?', 'Su ingreso en el mismo periodo sin el curso.'], ['¿Cuándo coinciden ATE y ATT?', 'Por ejemplo, cuando todas las personas tienen el mismo efecto.']],
  test: [
    ['¿Qué parámetro interesa para valorar a quienes ya hicieron el curso?', 0, ['ATT', 'Promedia los efectos en quienes recibieron el tratamiento.'], ['ATE', 'Incluye a toda la población.'], ['Media tratada', 'Falta el contrafactual.'], ['Brecha bruta', 'Puede incluir selección.']],
    ['Con una brecha de 90 € y selección de −20 €, ¿cuánto vale el ATT?', 2, ['70 €', 'Has sumado la selección.'], ['90 €', 'Ignoras la selección.'], ['110 €', '90 − (−20) = 110.'], ['−20 €', 'Ese es el componente de selección.']]
  ],
  fuentes: [
    ['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/03-potential_outcomes_and_randomization', 'Capítulo 3. Resultados potenciales y selección.'],
    ["Huntington-Klein · The Effect, cap. 10", "https://www.theeffectbook.net/ch-TreatmentEffects.html", "Escribe el resultado potencial que falta para cada persona y explica cuándo el promedio de los tratados identifica otra población objetivo."]
  ]
},
{
  titulo: 'Grafos causales dirigidos acíclicos (DAG)',
  nucleo: 'Una variable puede eliminar una asociación espuria o crearla al introducirla en la regresión.',
  requiere: '20.01 Resultados potenciales',
  texto: [
    'Un **DAG** representa hipótesis causales mediante flechas. En D ← X → Y, la experiencia X influye en la formación D y en el salario Y. Comparar personas de experiencia similar bloquea esa vía de confusión.',
    'Si D → M → Y, las competencias M transmiten parte del efecto. Ajustar por ellas bloquea ese mecanismo. Para medir el efecto total interesa conservar abiertas las rutas causales de D a Y.',
    'En D → S ← U → Y, tanto la formación como la motivación U favorecen la selección S para una entrevista. S es un **colisionador**. Restringir la muestra a entrevistados puede asociar D y U aunque fueran independientes al inicio.'
  ],
  caso: 'La entrevista como filtro',
  pasos: [
    ['Dibuja', 'Hay 100 candidatos, 25 por combinación de curso y motivación, ambos binarios. Basta tener uno de los dos atributos para pasar. Calcula la proporción motivada por grupo entre entrevistados.'],
    ['Cuenta', 'Pasan los 50 formados, 25 motivados. Sin curso pasan únicamente los 25 motivados. Las proporciones son 50 % y 100 %.'],
    ['Interpreta', 'Antes del filtro ambos grupos registraban 50 %. Si la motivación eleva el salario, comparar solo entrevistados puede perjudicar al curso en la estimación.']
  ],
  errores: [['Controlar todo lo disponible', 'Un colisionador puede abrir una vía de asociación.'], ['Deducir flechas de correlaciones', 'La dirección requiere conocimiento del proceso y su cronología.']],
  puente: 'Si una ayuda afecta a la supervivencia empresarial, limitar el análisis a empresas supervivientes puede sesgar la comparación con el VAB sectorial de la CNTR.',
  preguntas: [['¿Cómo representarías una retroalimentación?', 'Separa los momentos, por ejemplo salario hoy, formación mañana y salario futuro.'], ['¿Qué distingue mediador y confusor?', 'El primero transmite el efecto y el segundo actúa como causa común.']],
  test: [
    ['En D ← X → Y, ¿qué papel tiene X?', 1, ['Mediador', 'D no causa X.'], ['Confusor', 'Es causa común.'], ['Colisionador', 'Las flechas salen de X.'], ['Resultado final', 'El resultado es Y.']],
    ['Si D → M → Y es la única ruta, ¿qué bloquea ajustar por M?', 3, ['La selección inicial', 'No figura aquí.'], ['Una causa común', 'M es consecuencia de D.'], ['Una vía inversa', 'Las flechas avanzan hacia Y.'], ['El efecto total', 'Todo el efecto pasa por M.']]
  ],
  fuentes: [
    ['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/04-directed_acyclical_graphs', 'Capítulo 4. Caminos causales y ajuste.'],
    ["Huntington-Klein · The Effect, cap. 6", "https://www.theeffectbook.net/ch-CausalDiagrams.html", "Dibuja una causa común y un colisionador. Comprueba qué camino abres al condicionar por el segundo."]
  ]
},
{
  titulo: 'Experimentos aleatorizados y cumplimiento',
  nucleo: 'Sortear una oferta de formación permite medir qué consigue ofrecerla, incluso si hay plazas vacías.',
  requiere: '20.01 Resultados potenciales',
  texto: [
    'En un experimento con asignación aleatoria simple, el sorteo hace que los grupos sean comparables en expectativa. Una muestra concreta puede presentar desequilibrios. Conviene fijar antes el resultado principal, la fecha de medición y el análisis.',
    'La **intención de tratar** (ITT) compara medias según la oferta asignada. Mantiene a quienes rechazaron su plaza en el grupo original. Comparar asistentes con ausentes reintroduciría diferencias de disponibilidad o motivación.',
    'Dividir la ITT por el cambio en participación estima el efecto medio en quienes participan gracias a la oferta si esta solo influye a través de la asistencia, nadie reacciona en sentido contrario, hay un cambio real de participación y no hay interferencia.'
  ],
  caso: 'Plazas sorteadas y empleo posterior',
  pasos: [
    ['Plantea', 'De 200 personas invitadas trabajan 130 y asisten 160. Entre 200 controles trabajan 110 y nadie asiste. Calcula la ITT y el efecto local bajo los supuestos anteriores.'],
    ['Estima', 'La ITT es 130/200 − 110/200 = 0,10, diez puntos porcentuales. La asistencia aumenta 0,80. El cociente es 0,10/0,80 = 0,125.'],
    ['Discute', 'Los 12,5 puntos corresponden a quienes asisten gracias al sorteo. Si la invitación incluye ofertas de empleo, podría actuar por una vía adicional.']
  ],
  errores: [['Eliminar a quienes rechazan', 'La aceptación es una decisión posterior al sorteo.'], ['Ignorar abandonos del seguimiento', 'Perder más desempleados en un grupo puede distorsionar su tasa.']],
  puente: 'Una ITT positiva puede coexistir con empleo agregado estable en la CNTR si los participantes desplazan a otros candidatos.',
  preguntas: [['¿Qué estima directamente el sorteo?', 'El efecto de recibir la oferta.'], ['¿Qué cambia si se sortean centros?', 'La inferencia debe respetar la asignación y dependencia dentro de cada centro.']],
  test: [
    ['Un invitado rechaza la plaza. ¿Dónde cuenta para la ITT?', 2, ['Entre controles', 'Cambiaría la asignación.'], ['Fuera del estudio', 'Seleccionaría por cumplimiento.'], ['Entre invitados', 'Se conserva el sorteo.'], ['En ambos grupos', 'Duplicaría su observación.']],
    ['La ITT son 6 puntos y la asistencia aumenta 50 puntos. ¿Qué cociente resulta?', 0, ['12 puntos', '0,06/0,50 = 0,12.'], ['3 puntos', 'Has multiplicado.'], ['6 puntos', 'Es la ITT.'], ['56 puntos', 'Sumar mezcla dos resultados.']]
  ],
  fuentes: [['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/03-potential_outcomes_and_randomization', 'Capítulo 3. Asignación aleatoria.'], ['Scott Cunningham · Instrumental Variables', 'https://mixtape.scunning.com/07-instrumental_variables', 'Capítulo 7. Cumplimiento y efecto local.']]
},
{
  titulo: 'Diferencias en diferencias',
  nucleo: 'El grupo de comparación aporta el cambio que habríamos esperado en ausencia de la intervención.',
  requiere: '20.01 Resultados potenciales',
  texto: [
    'Con dos grupos y dos periodos, calcula primero el cambio de cada grupo. La **doble diferencia** es ΔY tratado − ΔY control. Elimina las diferencias de nivel constantes y los cambios aditivos comunes.',
    'La hipótesis de **tendencias paralelas** exige que, sin intervención, las medias hubieran cambiado igual en la escala elegida. Dos grupos pueden partir de niveles muy distintos y cumplirla en puntos, pero incumplirla en logaritmos.',
    'Descarta respuestas anticipadas, efectos sobre el control y cambios diferenciales de composición. Examinar varios periodos previos ayuda a detectar divergencias, aunque nunca revela por completo qué habría pasado después sin la política.'
  ],
  caso: 'Contratación tras una bonificación local',
  pasos: [
    ['Compara', 'El empleo de los elegibles sube del 60 % al 68 % en la ciudad con ayuda y del 50 % al 53 % en otra sin ayuda. Estima el efecto en puntos.'],
    ['Reconstruye', 'Con el cambio de la segunda ciudad, la primera habría llegado al 63 %. La doble diferencia es (68 − 60) − (53 − 50) = 5 puntos.'],
    ['Cuestiona', 'Una nueva fábrica abierta solo en la primera ciudad también podría elevar su empleo. Con dos ciudades resulta difícil cuantificar la incertidumbre entre territorios.']
  ],
  errores: [['Atribuir los ocho puntos a la ayuda', 'Tres puntos también aparecen en el control.'], ['Exigir niveles iguales', 'El supuesto se refiere a cambios contrafactuales.']],
  puente: 'Para comparar dos ramas de la CNTR, comprueba si el ciclo y la estacionalidad afectan de forma parecida a sus horas trabajadas. La existencia de datos trimestrales por sí sola resulta insuficiente.',
  preguntas: [['¿Qué sesgo introduce una mejora exclusiva del control?', 'Al restar un crecimiento excesivo, el efecto estimado se reduce.'], ['¿Por qué fijar antes la escala?', 'El paralelismo en cambios absolutos y en tasas implica contrafactuales distintos.']],
  test: [
    ['Una variable cae 9 unidades en tratados y 4 en controles. ¿Cuál es la doble diferencia?', 3, ['−13', 'Sumas las dos caídas.'], ['+5', 'Inviertes los grupos.'], ['−9', 'Omites el control.'], ['−5', '−9 − (−4) = −5.']],
    ['¿Qué amenaza la identificación aunque las tendencias previas coincidan?', 1, ['Distinto nivel inicial', 'Una brecha fija se elimina.'], ['Un choque local simultáneo', 'Se confunde con el tratamiento.'], ['Una diferencia fija entre grupos', 'Desaparece al diferenciar.'], ['Un aumento aditivo común', 'Se cancela en la segunda resta.']]
  ],
  fuentes: [['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/09-difference_in_differences', 'Capítulo 9. Identificación con dos grupos y dos periodos.']]
},
{
  titulo: 'Estudios de eventos y adopción escalonada',
  nucleo: 'El trimestre de una reforma puede ser el primero de exposición en una región y el cuarto en otra.',
  requiere: '20.04 Diferencias en diferencias',
  texto: [
    'El **tiempo relativo** k = t − g mide la distancia entre el periodo observado t y la primera intervención g. La cohorte g reúne las unidades que empiezan a la vez. Con k = −1 como referencia, cada coeficiente expresa un cambio relativo a la víspera.',
    'Compara cada cohorte con unidades nunca tratadas o todavía sin tratamiento ni anticipación. Si los efectos varían por cohorte y duración, una regresión convencional con efectos fijos de unidad y fecha puede usar controles ya afectados y mezclar horizontes.',
    'Agrega las estimaciones por k e indica qué cohortes y pesos intervienen. Un aumento tardío puede deberse a que solo persisten cohortes tempranas. Examina la precisión conjunta de los coeficientes previos y la sensibilidad a una ventana común.'
  ],
  caso: 'El segundo trimestre de una ayuda',
  pasos: [
    ['Alinea', 'La reforma empieza en T2. En T1, T2 y T3 la rama afectada registra índices 100, 105 y 112, y el control 90, 92 y 95. Calcula los efectos relativos a T1.'],
    ['Diferencia', 'En k = 0, (105 − 100) − (92 − 90) = 3. En k = 1, (112 − 100) − (95 − 90) = 7 puntos de índice.'],
    ['Interpreta', 'El efecto estimado aumenta cuatro puntos entre horizontes. Una sola observación previa impide examinar tendencias anteriores y los efectos comparten referencia.']
  ],
  errores: [['Sumar 3 y 7 como efecto en T3', 'El siete ya mide la diferencia con respecto a T1.'], ['Dar por probado el paralelismo', 'Un contraste previo poco preciso puede pasar por alto divergencias relevantes.']],
  puente: 'Al apilar reformas sobre series de la CNTR, conserva el trimestre natural y el tiempo relativo. El primero identifica perturbaciones comunes y el segundo mide la exposición.',
  preguntas: [['¿Por qué puede cambiar la mezcla de cohortes?', 'Las reformas recientes carecen de seguimiento largo.'], ['¿Qué harías si hay anticipación?', 'Escogería una referencia anterior a las primeras respuestas y revisaría los controles disponibles.']],
  test: [
    ['El tratamiento empieza en 2022 con datos anuales. ¿Qué k corresponde a 2024?', 0, ['2', '2024 − 2022 = 2.'], ['3', 'El inicio es cero.'], ['−2', 'El signo indica un periodo anterior.'], ['1', 'Corresponde a 2023.']],
    ['¿Qué grupo conviene evitar como control si hay efectos persistentes?', 3, ['Nunca expuestos comparables', 'Podrían seguir la tendencia pertinente.'], ['Futuros tratados sin anticipación', 'Aún pueden aportar controles.'], ['Regiones exentas comparables', 'Pueden servir si no hay contagio.'], ['Ya tratados', 'Su trayectoria ya incorpora la política.']]
  ],
  fuentes: [
    ['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/10-complex_diff_in_diff', 'Capítulo 10. Adopción escalonada y efectos por cohorte.'],
    ["Difference-in-Differences Designs · A Practitioner’s Guide", "https://psantanna.com/files/DiD_JEL.pdf", "Separa la cohorte de adopción del tiempo transcurrido y comprueba qué grupos siguen sin tratar en cada comparación."]
  ]
},
{
  titulo: 'Regresión discontinua',
  nucleo: 'Cuando una regla cambia en un umbral, las observaciones próximas al corte permiten una comparación local.',
  requiere: '20.01 Resultados potenciales',
  texto: [
    'Una puntuación X determina la elegibilidad a partir de c. En un diseño **nítido** todas las unidades cumplen la regla. Si los resultados potenciales medios son continuos en c, la diferencia entre los límites derecho e izquierdo identifica el efecto en el corte.',
    'Ajusta rectas locales a cada lado y evalúalas en c. Una ventana amplia aporta precisión a costa de incorporar curvatura. Examina varias ventanas, la densidad de X, el equilibrio de características previas y posibles políticas con el mismo corte.',
    'En un diseño **difuso** cambia la probabilidad de tratamiento. Dividir el salto del resultado por el salto de participación identifica un efecto local para quienes responden al umbral bajo continuidad, exclusión, monotonía y un salto de participación distinto de cero.'
  ],
  caso: 'Una beca a partir de 70 puntos',
  pasos: [
    ['Identifica', 'Al cruzar 70, la asistencia prevista pasa del 40 % al 70 % y la graduación del 60 % al 66 %. Calcula el efecto local de asistir.'],
    ['Divide', 'La elegibilidad cambia la graduación en 6 puntos y la asistencia en 30. El cociente es 0,06/0,30 = 0,20, equivalente a 20 puntos.'],
    ['Acota', 'Si la beca también financia tutorías que impulsan la graduación directamente, el cociente deja de aislar el efecto de asistir.']
  ],
  errores: [['Comparar todos los aprobados con todos los demás', 'Las puntuaciones lejanas añaden diferencias de preparación.'], ['Extrapolar al alumnado completo', 'El diseño informa sobre el entorno del umbral.']],
  puente: 'Una subvención por tamaño empresarial requiere datos de empresas alrededor del corte. Los agregados de empleo de la CNTR permiten contextualizar la evolución sectorial.',
  preguntas: [['¿Qué sugiere una acumulación justo sobre el corte?', 'Posible manipulación o redondeo de la puntuación que requiere investigar la regla.'], ['¿Por qué permitir pendientes distintas?', 'La relación con la puntuación puede variar a ambos lados.']],
  test: [
    ['Si la participación salta de cero a uno por regla exacta, ¿qué diseño corresponde?', 2, ['Difuso', 'El cumplimiento es completo.'], ['Aleatorio simple', 'Asigna la puntuación.'], ['Nítido', 'El corte determina el tratamiento.'], ['Control sintético', 'No se combinan donantes.']],
    ['El resultado salta 4 unidades y la participación 0,25. ¿Qué efecto local se estima?', 1, ['1', 'Has multiplicado.'], ['16', '4/0,25 = 16.'], ['4', 'Es el salto del resultado sin ajustar por participación.'], ['0,0625', 'El cociente está invertido.']]
  ],
  fuentes: [
    ['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/06-regression_discontinuity', 'Capítulo 6. Identificación y estimación en el umbral.'],
    ["Huntington-Klein · The Effect, cap. 20", "https://theeffectbook.net/ch-RegressionDiscontinuity.html", "Compara dos anchos de banda alrededor del umbral. Justifica por qué el salto identifica un efecto local."]
  ]
},
{
  titulo: 'Control sintético',
  nucleo: 'Varias unidades sin intervención pueden reproducir juntas una trayectoria que ninguna imita por separado.',
  requiere: '20.04 Diferencias en diferencias',
  texto: [
    'Cuando una política afecta a un único territorio, el **control sintético** clásico combina territorios donantes mediante pesos no negativos que suman uno. Se eligen para reproducir resultados y predictores del territorio tratado antes de la política.',
    'Con los pesos fijados, la brecha posterior estima cuánto se aparta la unidad de su trayectoria prevista. La interpretación causal exige que la combinación siga siendo válida sin intervención y que los donantes permanezcan libres de efectos indirectos.',
    'Reserva algunos periodos previos para validar el ajuste. Después asigna ficticiamente la política a cada donante. Compara las brechas placebo teniendo en cuenta sus errores previos y repite el ejercicio sin el donante de mayor peso.'
  ],
  caso: 'El índice industrial de una región',
  pasos: [
    ['Construye', 'En la víspera, la región marca 100 y los donantes A y B marcan 90 y 115. Tras la política registran 121, 100 y 120, respectivamente. Busca pesos que igualen el dato inicial.'],
    ['Proyecta', 'Con 0,6 para A y 0,4 para B se obtiene 54 + 46 = 100. Después, el sintético vale 60 + 48 = 108. La brecha es 121 − 108 = 13 puntos.'],
    ['Valida', 'Igualar un único valor previo resulta fácil. Solicita más historia para evaluar si los pesos también reproducen los ciclos industriales.']
  ],
  errores: [['Elegir pesos viendo el resultado final', 'Se puede fabricar una brecha por selección.'], ['Incluir una región que recibe producción desplazada', 'La política modifica al propio control.']],
  puente: 'Para construir un sintético nacional con cuentas trimestrales de otros países, armoniza definiciones, bases de los índices y ajustes estacionales con la CNTR española.',
  preguntas: [['¿Qué ocurre si todos los donantes están por debajo del tratado?', 'Una media convexa no puede alcanzar su nivel en ese periodo.'], ['¿Qué revelan los placebos?', 'Si brechas de magnitud similar también aparecen donde no hubo intervención.']],
  test: [
    ['¿Qué pesos acepta el control sintético clásico?', 1, ['1,2 y −0,2', 'Hay un peso negativo.'], ['0,3 y 0,7', 'Son no negativos y suman uno.'], ['0,6 y 0,6', 'Suman 1,2.'], ['0,1 y 0,8', 'Suman 0,9.']],
    ['Con donantes de 80 y 120 a partes iguales y tratado de 94, ¿qué brecha hay?', 0, ['−6', '94 − 100 = −6.'], ['+6', 'Inviertes la comparación.'], ['14', 'Usas solo al primer donante.'], ['−26', 'Usas solo al segundo donante.']]
  ],
  fuentes: [
    ['Scott Cunningham · Causal Inference: The Remix', 'https://mixtape.scunning.com/11-synthetic_control', 'Capítulo 11. Selección de donantes y placebos.'],
    ["Huntington-Klein · The Effect, cap. 22", "https://theeffectbook.net/ch-TheEdge.html", "Selecciona los donantes antes de observar el efecto. Compara el ajuste previo de la unidad tratada con el de cada placebo."]
  ]
},
{
  titulo: 'Emparejamiento y soporte común',
  nucleo: 'Sin unidades comparables en el grupo de control, el efecto depende de lo que estemos dispuestos a extrapolar.',
  requiere: '20.02 Grafos causales',
  texto: [
    'El **emparejamiento** o matching busca controles con características previas similares a cada tratado. Para estimar el ATT, el resultado medio sin tratamiento debe ser comparable entre ambos grupos una vez condicionamos por esas características.',
    'La puntuación de propensión e(X) = P(D = 1 | X) resume la probabilidad de participación. Se puede fijar una distancia máxima para aceptar parejas. El **soporte común** exige disponer de controles comparables allí donde hay tratados de interés.',
    'Compara las distribuciones de las covariables después del emparejamiento, incluidas sus diferencias de medias estandarizadas. Un buen equilibrio observable deja abierta la posibilidad de confusión por factores ausentes, como la motivación.'
  ],
  caso: 'Dos parejas y una empresa sin control',
  pasos: [
    ['Selecciona', 'Tres empresas tratadas tienen propensiones de 0,20, 0,50 y 0,90 y ventas de 110, 150 y 200 mil euros. Dos controles tienen 0,22 y 0,47 y venden 100 y 130. Admite distancias de hasta 0,05.'],
    ['Promedia', 'Las dos primeras distancias son 0,02 y 0,03. Sus diferencias de ventas son 10 y 20. El promedio es 15 mil euros.'],
    ['Redefine', 'La tercera empresa queda fuera. La estimación describe a las tratadas emparejadas, que quizá sean menores que las excluidas.']
  ],
  errores: [['Emparejar por ventas posteriores', 'Podrían incorporar el efecto que se pretende medir.'], ['Maximizar solo el acierto predictivo', 'Una clasificación perfecta deja grupos sin solapamiento.']],
  puente: 'Antes de trasladar resultados empresariales a una rama de la CNTR, mide qué proporción del empleo sectorial representan las empresas emparejadas.',
  preguntas: [['¿Qué gana el emparejamiento con reemplazo?', 'Permite reutilizar un buen control, aunque concentra el peso y genera dependencia.'], ['¿Qué informarías al descartar tratados?', 'Cuántos quedan fuera y qué características los distinguen.']],
  test: [
    ['¿Qué mide e(X)?', 3, ['El salario esperado', 'Es otro resultado.'], ['El efecto individual', 'Requeriría dos resultados potenciales.'], ['La precisión de la muestra', 'Depende del diseño.'], ['La probabilidad de tratamiento', 'Condicionada a X.']],
    ['Con tolerancia 0,02, ¿qué control admite un tratado con e = 0,75?', 2, ['0,71', 'Dista 0,04.'], ['0,78', 'Dista 0,03.'], ['0,74', 'Dista 0,01.'], ['0,85', 'Dista 0,10.']]
  ],
  fuentes: [
    ['Nick Huntington-Klein · The Effect', 'https://theeffectbook.net/ch-Matching.html', 'Capítulo 14. Emparejamiento y diagnóstico de equilibrio.'],
    ["Facure · Propensity Score, cap. 11", "https://matheusfacure.github.io/python-causality-handbook/11-Propensity-Score.html", "Traza la distribución de propensiones por grupo. Identifica qué observaciones quedarían fuera al exigir soporte común."]
  ]
},
{
  titulo: 'Efectos heterogéneos y población objetivo',
  nucleo: 'El mismo programa puede ofrecer medias distintas en dos territorios solo porque cambia la composición de sus habitantes.',
  requiere: '20.03 Experimentos aleatorizados',
  texto: [
    'El **efecto medio condicional**, CATE(x) = E[Y(1) − Y(0) | X = x], resume la respuesta de un subgrupo definido antes del tratamiento. Dentro de cada subgrupo siguen existiendo diferencias individuales.',
    'Con un indicador de grupo G y tratamiento aleatorio D, el modelo Y = a + bD + cG + d(D × G) + u estima efectos b y b + d. El coeficiente d contrasta directamente la diferencia entre ambos.',
    'Preespecifica los grupos y ajusta la inferencia si exploras muchos cortes. Para trasladar resultados a otra población, pondera por sus proporciones siempre que los efectos sean transportables dentro de cada grupo y exista representación suficiente.'
  ],
  caso: 'Ampliar una tutoría de inserción',
  pasos: [
    ['Pondera', 'Una tutoría aumenta el empleo en 12 puntos para principiantes y en 2 para veteranos. Los principiantes son el 30 % del ensayo y el 70 % del municipio. Calcula ambos promedios.'],
    ['Compara', 'El ensayo da 0,3 × 12 + 0,7 × 2 = 5 puntos. En el municipio se proyectan 0,7 × 12 + 0,3 × 2 = 9 puntos.'],
    ['Evalúa', 'La proyección supone tutores y oportunidades comparables. Si la ampliación satura las plazas, incluso el efecto dentro de cada grupo puede cambiar.']
  ],
  errores: [['Comparar dos valores p por separado', 'Que solo un grupo alcance significación no prueba una diferencia entre efectos.'], ['Dividir según asistencia final', 'La propia asignación puede determinar ese grupo.']],
  puente: 'Los pesos por horas trabajadas de la CNTR sirven para agregar cambios por hora entre ramas. Para efectos por persona habría que buscar los pesos demográficos apropiados.',
  preguntas: [['¿Qué hipótesis contrasta d = 0?', 'Igualdad de efectos medios entre los dos grupos.'], ['¿Por qué reservar una muestra de validación?', 'Permite evaluar diferencias descubiertas al explorar otros datos.']],
  test: [
    ['Si b = 4 y d = −3, ¿cuál es el efecto para G = 1?', 2, ['−3', 'Es la diferencia de efectos.'], ['4', 'Corresponde a G = 0.'], ['1', '4 − 3 = 1.'], ['7', 'Cambias el signo de d.']],
    ['¿Qué pesos se usan para proyectar el promedio municipal?', 1, ['Tamaños del ensayo', 'Reproducen la muestra.'], ['Cuotas municipales', 'Representan al destino.'], ['Errores de estimación', 'Miden incertidumbre.'], ['Costes de las tutorías', 'Ponderarían por gasto.']]
  ],
  fuentes: [['Nick Huntington-Klein · The Effect', 'https://theeffectbook.net/ch-TreatmentEffects.html', 'Capítulo 10. Heterogeneidad y promedios causales.']]
},
{
  titulo: 'Evaluación social de costes y beneficios',
  nucleo: '¿Qué aporta el proyecto una vez descontado el valor de los recursos en su mejor uso alternativo?',
  requiere: '20.09 Efectos heterogéneos',
  texto: [
    'El análisis **coste-beneficio** parte de una alternativa explícita sin proyecto. Mide efectos incrementales, valora el tiempo y las externalidades e incluye el coste de oportunidad de los recursos, incluso si se reciben gratis.',
    'El valor actual neto social es VAN = Σₜ (Bₜ − Cₜ)/(1 + r)ᵗ. Bₜ y Cₜ son beneficios y costes del periodo t. Con flujos a precios constantes utiliza una tasa social real r. El desembolso inicial entra sin descuento.',
    'Una transferencia entre agentes incluidos se compensa al agregar sus cuentas, aunque importa quién gana y quién pierde. Separa los costes administrativos, los impactos difíciles de monetizar y la incertidumbre sobre la duración del efecto.'
  ],
  caso: '¿Cuánto debe durar el ahorro de tiempo?',
  pasos: [
    ['Valora', 'Una ventanilla cuesta hoy 10.000 € y ahorra 600 horas anuales durante dos años, a 10 € por hora, sin otros costes. Usa una tasa real ilustrativa del 5 % y ahorros a final de año.'],
    ['Descuenta', 'El ahorro anual es 6.000 €. El VAN vale −10.000 + 6.000/1,05 + 6.000/1,05² = 1.156,46 €.'],
    ['Prueba sensibilidad', 'Si el ahorro dura un año, el VAN cae a −4.285,71 €. La persistencia del efecto cambia la decisión según este criterio.']
  ],
  errores: [['Contar el tiempo y su valor monetario dos veces', 'Son dos expresiones del mismo beneficio.'], ['Mezclar euros corrientes con tasa real', 'La inflación se trataría de forma incoherente.']],
  puente: 'Los deflactores de la CNTR ayudan a expresar ciertos flujos en euros de un año común. Selecciona el agregado cuyos precios correspondan al recurso valorado.',
  preguntas: [['¿Por qué incluir tiempo voluntario?', 'Puede destinarse a otra actividad valiosa.'], ['¿Qué oculta un VAN agregado positivo?', 'Puede haber colectivos perjudicados y efectos relevantes sin monetizar.']],
  test: [
    ['¿Cuánto valen hoy 110 € dentro de un año al 10 %?', 3, ['121 €', 'Capitalizas hacia delante.'], ['99 €', 'Restas el 10 % del valor futuro.'], ['110 €', 'Omites el descuento.'], ['100 €', '110/1,10 = 100.']],
    ['¿Qué recurso real se utiliza al tramitar una transferencia entre residentes?', 0, ['El trabajo de gestión', 'Tiene coste de oportunidad.'], ['La transferencia completa', 'El receptor obtiene la misma suma.'], ['El saldo del beneficiario', 'Es una posición financiera.'], ['El importe por duplicado', 'Se contabilizaría dos veces.']]
  ],
  fuentes: [
    ['HM Treasury · The Green Book', 'https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026', 'Análisis social, descuento y sensibilidad.'],
    ["Comisión Europea · Economic Appraisal Vademecum 2021–2027", "https://www.ciencia.gob.es/dam/jcr%3A12f62220-ff27-4f84-9b3b-2a0330a1f40b/economic-appraisal-vademecum-2021-2027.pdf", "Distingue los flujos financieros de los costes de oportunidad sociales. Recalcula el valor actual cambiando la tasa de descuento."]
  ]
},
]

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
