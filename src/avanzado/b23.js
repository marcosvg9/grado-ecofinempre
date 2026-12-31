import {ruptura} from "./temasCiclo.js";
import seminarios from "./seminarios23.js";

const temas = [
  {
    titulo: "Vectores autorregresivos (VAR) y modelos estructurales (SVAR)",
    nucleo: "Predecir juntas la inflación y la actividad exige menos supuestos que atribuir sus movimientos a una perturbación de oferta.",
    requiere: "4.09 Series temporales",
    texto: [
      "Un **VAR** de orden p explica cada variable mediante sus propios retardos y los de las demás. Con un retardo se escribe yₜ = c + A yₜ₋₁ + uₜ. Cada fila de A corresponde a una ecuación.",
      "Los residuos de la forma reducida pueden estar correlacionados en el mismo trimestre. Un **SVAR** busca representar uₜ = Bεₜ mediante perturbaciones estructurales. Si su covarianza es la identidad, la de los residuos es BBᵀ.",
      "Varias matrices B producen la misma covarianza. Una identificación recursiva impone ceros contemporáneos según un orden que debe justificarse económicamente. Examina la estabilidad y la autocorrelación residual antes de interpretar el sistema."
    ],
    caso: "Actividad e inflación",
    pasos: [
      ["Plantea","Un VAR predice crecimiento g mediante 0,5g₋₁ − 0,2π₋₁ e inflación π mediante 0,1g₋₁ + 0,7π₋₁. Con g₋₁ = 2 y π₋₁ = 1, ambos en porcentaje, calcula las previsiones."],
      ["Multiplica","El crecimiento previsto es 1 − 0,2 = 0,8 % y la inflación prevista es 0,2 + 0,7 = 0,9 %."],
      ["Delimita","El coeficiente −0,2 describe una relación predictiva condicional. Medir un choque monetario exige información o restricciones adicionales."]
    ],
    errores: [
      ["Confundir correlación residual e identificación","Distintas perturbaciones pueden generar idéntica covarianza."],
      ["Añadir retardos sin coste","Con k variables cada retardo añade k² pendientes."]
    ],
    puente: "Combina crecimiento de la CNTR e inflación en frecuencias compatibles y documenta cualquier exclusión contemporánea.",
    preguntas: [
      ["¿Qué representa una fila de A?","Los efectos predictivos de todos los primeros retardos en una ecuación."],
      ["¿Por qué ensayar otro orden recursivo?","Para evaluar la dependencia de los resultados respecto a las restricciones."]
    ],
    test: [
      ["¿Cuántas pendientes tiene un VAR de tres variables y dos retardos?",3,["6","Solo cuenta una ecuación."],["9","Solo cuenta un retardo."],["21","Incluye tres constantes adicionales."],["18","Son 3² × 2."]],
      ["¿Qué fija BBᵀ si los choques tienen covarianza identidad?",1,["Orden económico de las variables","Se justifica externamente."],["Covarianza residual","Resulta de transformar los choques."],["Número óptimo de retardos","Se determina por otros criterios."],["Media de largo plazo del sistema","Depende de la constante y la dinámica."]]
    ],
    fuentes: [
      ["Pfaff · VAR, SVAR and SVEC Models","https://www.jstatsoft.org/article/view/v027i04","Forma reducida, restricciones estructurales y análisis dinámico."],
      ["Statsmodels · Vector Autoregressions","https://www.statsmodels.org/stable/vector_ar.html","Respuestas al impulso y descomposición de la varianza."]
    ]
  },
  {
    titulo: "Cointegración y modelo de corrección del error (VECM)",
    nucleo: "Dos series pueden alejarse de sus niveles iniciales y conservar una diferencia estable a largo plazo.",
    requiere: "23.01 VAR y SVAR",
    texto: [
      "En series integradas de orden uno, las primeras diferencias son estacionarias. Hay **cointegración** si alguna combinación lineal no trivial de los niveles también es estacionaria. Esa combinación mide una desviación respecto de una relación de largo plazo.",
      "El **VECM** reúne diferencias retardadas y el término αβᵀyₜ₋₁. Las columnas de β definen relaciones estacionarias y α recoge cómo responde cada serie al desequilibrio anterior. El rango de αβᵀ indica cuántas relaciones independientes hay.",
      "La constante, la tendencia y los retardos influyen en las pruebas de rango. Fija una normalización antes de interpretar signos. Si inviertes el signo de β y el de α a la vez, la corrección permanece igual."
    ],
    caso: "Consumo y renta en logaritmos",
    pasos: [
      ["Plantea","La desviación de consumo respecto a su relación con la renta es 0,04 en logaritmos. El coeficiente de ajuste del consumo es −0,25. Calcula la corrección si los demás términos y el cambio en renta son cero."],
      ["Aplica","La contribución a Δln C es −0,25 × 0,04 = −0,01, aproximadamente un −1 % de consumo."],
      ["Actualiza","La desviación queda en 0,03. Si la renta también se ajustara, la velocidad de cierre dependería de ambas ecuaciones."]
    ],
    errores: [
      ["Diferenciar y olvidar el equilibrio","Se pierde la información de la combinación estacionaria."],
      ["Interpretar α sin normalización","El signo depende de cómo se defina la desviación."]
    ],
    puente: "Para estudiar consumo y renta con la CNTR, usa conceptos compatibles de precios y población y contrasta primero su integración.",
    preguntas: [
      ["¿Qué implica rango cero en este modelo?","Desaparece el término de corrección y queda la dinámica en diferencias."],
      ["¿Qué representa β?","Los vectores que generan combinaciones estacionarias de niveles."]
    ],
    test: [
      ["¿Qué debe ser estacionario en una relación cointegrante?",0,["La combinación de niveles","Es la condición definitoria."],["Cada nivel por separado","Se parte de variables integradas."],["La suma de todos los niveles","Los pesos dependen de la relación."],["El acumulado de las diferencias","Reconstruye niveles salvo una constante."]],
      ["Con desviación −0,06 y ajuste −0,5, ¿cuánto aporta la corrección?",2,["−0,03","Se pierde un signo."],["0,12","Resulta de dividir."],["0,03","El producto es positivo."],["−0,56","Resulta de sumar."]]
    ],
    fuentes: [
      ["Statsmodels · VECM","https://www.statsmodels.org/stable/generated/statsmodels.tsa.vector_ar.vecm.VECM.html","Rango, términos deterministas y corrección del error."],
      ["Pfaff · VAR, SVAR and SVEC Models","https://www.jstatsoft.org/article/view/v027i04","Forma reducida, restricciones estructurales y análisis dinámico."]
    ]
  },
  {
    titulo: "Funciones de impulso-respuesta",
    nucleo: "Una función de impulso-respuesta compara dos trayectorias que difieren en una perturbación inicial.",
    requiere: "23.01 VAR y SVAR",
    texto: [
      "En un VAR lineal identificado, una **respuesta al impulso** mide el cambio esperado en una variable h períodos después de un choque. En un VAR de orden uno, la respuesta es Aʰb, donde b recoge los impactos contemporáneos del choque.",
      "El horizonte cero describe el impacto inmediato. Las potencias de A propagan los efectos directos e indirectos a través de todas las ecuaciones. En un sistema estable, una perturbación transitoria se va disipando en las variables modelizadas.",
      "Fija el tamaño y el signo del choque y comunica bandas de incertidumbre. Si la variable es la diferencia logarítmica de un nivel, la suma de respuestas recupera el cambio en el logaritmo del nivel."
    ],
    caso: "De tasas a niveles",
    pasos: [
      ["Plantea","Un choque reduce 100Δln PIB en 0,4 puntos al impacto. La respuesta se multiplica por 0,5 cada trimestre. Calcula la respuesta en h = 2 y la acumulada hasta entonces."],
      ["Propaga","Las respuestas son −0,4, −0,2 y −0,1 puntos. En h = 2 queda una cuarta parte del impacto."],
      ["Acumula","La suma es −0,7. El nivel difiere en 100[exp(−0,007) − 1] ≈ −0,698 % de la trayectoria de referencia."]
    ],
    errores: [
      ["Sumar respuestas de niveles como si fueran tasas","La suma tendría otra dimensión temporal."],
      ["Comparar choques de distinto tamaño","Las amplitudes dependen de la normalización."]
    ],
    puente: "Con la CNTR distingue el impacto sobre el crecimiento intertrimestral de la distancia acumulada en el nivel del PIB.",
    preguntas: [
      ["¿Qué representa b?","La columna de impactos iniciales asociada al choque."],
      ["¿Para qué sirven las bandas?","Para mostrar incertidumbre de estimación bajo los supuestos adoptados."]
    ],
    test: [
      ["¿Qué matriz multiplica a b en el impacto de un VAR de orden uno?",1,["La matriz A","Corresponde al primer retardo."],["La identidad","A⁰ = I."],["La matriz A²","Corresponde al segundo horizonte."],["La covarianza residual","Resume innovaciones reducidas."]],
      ["Si se duplica un choque en un VAR lineal fijo, ¿qué ocurre con la respuesta?",3,["Queda igual por estabilidad","La estabilidad afecta a la persistencia."],["Se reduce a la mitad","El choque aumenta de tamaño."],["Se eleva al cuadrado","El sistema es lineal."],["Se duplica","La propagación es lineal."]]
    ],
    fuentes: [
      ["Statsmodels · Vector Autoregressions","https://www.statsmodels.org/stable/vector_ar.html","Respuestas al impulso y descomposición de la varianza."],
      ["Pfaff · VAR, SVAR and SVEC Models","https://www.jstatsoft.org/article/view/v027i04","Forma reducida, restricciones estructurales y análisis dinámico."]
    ]
  },
  {
    titulo: "Descomposición de la varianza del error de previsión",
    nucleo: "Un choque de impacto moderado puede explicar buena parte del error de previsión si sus efectos persisten.",
    requiere: "23.03 Funciones de impulso-respuesta",
    texto: [
      "La **FEVD** reparte la varianza del error de predicción de una variable a un horizonte H entre las perturbaciones identificadas. Una previsión a un paso solo queda expuesta a la innovación inmediata.",
      "Con choques ortogonales de varianza unidad, suma para cada choque los cuadrados de sus respuestas desde h = 0 hasta H − 1. Divide por la suma correspondiente a todos los choques. La ortogonalidad elimina términos cruzados.",
      "La cuota depende de la variable, el horizonte y el modo de identificación. Elevar al cuadrado elimina el signo. Para saber si la perturbación eleva o reduce la actividad hace falta consultar las respuestas originales."
    ],
    caso: "Dos fuentes de incertidumbre",
    pasos: [
      ["Plantea","Para H = 2, las respuestas de la producción a dos choques ortogonales unitarios son (2, 1) y (−1, 2). Calcula las cuotas a uno y dos pasos."],
      ["Compara","A un paso, el primer choque aporta 4/(4 + 1) = 80 %. A dos, cada choque suma 5 unidades de varianza."],
      ["Normaliza","Las cuotas a dos pasos son 50 % y 50 %. Describen incertidumbre bajo el modelo y no atribuyen la caída de un trimestre concreto."]
    ],
    errores: [
      ["Cuadrar la suma de respuestas","Introduce productos cruzados entre innovaciones de distintas fechas."],
      ["Omitir la identificación","Otro orden recursivo puede redistribuir cuotas."]
    ],
    puente: "Describe qué perturbaciones explican la incertidumbre de una previsión de PIB de la CNTR a uno y cuatro trimestres.",
    preguntas: [
      ["¿Por qué una respuesta negativa aporta varianza positiva?","Su contribución entra al cuadrado."],
      ["¿Qué distingue la FEVD de una descomposición histórica?","La segunda atribuye una trayectoria observada a perturbaciones realizadas."]
    ],
    test: [
      ["¿Qué horizontes de respuesta intervienen al prever tres pasos?",2,["1, 2 y 3","Omite el impacto."],["Solo el horizonte 3","Ignora innovaciones posteriores al primer paso."],["0, 1 y 2","Incluye tres innovaciones futuras."],["Desde 0 hasta 3","Contaría cuatro términos."]],
      ["¿Qué cuota corresponde a una contribución de 3 frente a otra de 9 en unidades de varianza?",0,["25 %","3/(3 + 9) = 0,25."],["33,3 %","Divide solo por la otra contribución."],["75 %","Es la cuota del otro choque."],["10 %","Vuelve a cuadrar las varianzas."]]
    ],
    fuentes: [
      ["Statsmodels · Vector Autoregressions","https://www.statsmodels.org/stable/vector_ar.html","Respuestas al impulso y descomposición de la varianza."],
      ["Pfaff · Implementación de VAR, SVAR y SVEC en R", "https://www.jstatsoft.org/article/view/v027i04", "Contrasta la descomposición del error de predicción a dos horizontes y repite el cálculo con otro orden de identificación."]
    ]
  },
  {
    titulo: "Proyecciones locales",
    nucleo: "Una regresión para cada horizonte permite estimar respuestas sin imponer que todas sigan la misma dinámica autorregresiva.",
    requiere: "23.03 Funciones de impulso-respuesta",
    texto: [
      "Las **proyecciones locales** estiman yₜ₊ₕ = aₕ + βₕsₜ + γₕᵀXₜ₋₁ + eₜ,ₕ para varios valores de h. La secuencia de pendientes βₕ mide la respuesta al impulso sₜ condicionada a los controles previos.",
      "La interpretación causal exige que la variación del impulso sea exógena dados los controles o contar con una estrategia de identificación válida. Un tipo de interés observado puede responder a las mismas noticias que mueven la producción.",
      "A horizontes largos quedan menos observaciones útiles y los errores pueden solaparse entre fechas. Justifica un método de inferencia que contemple esa dependencia y distingue las bandas puntuales de una banda conjunta."
    ],
    caso: "Una sorpresa de tipos",
    pasos: [
      ["Plantea","La regresión para h = 4 estima β₄ = −0,8 puntos de crecimiento por punto porcentual de sorpresa monetaria. Calcula la respuesta a 25 puntos básicos y su error estándar si el de β₄ es 0,3."],
      ["Convierte","25 puntos básicos equivalen a 0,25 puntos porcentuales. La respuesta estimada es −0,8 × 0,25 = −0,2 puntos."],
      ["Escala","El error estándar es 0,3 × 0,25 = 0,075 puntos. Es una respuesta a cuatro trimestres y no la suma de cuatro respuestas."]
    ],
    errores: [
      ["Interpretar cualquier variación como sorpresa","La parte anticipada puede reflejar la coyuntura previa."],
      ["Controlar por una reacción posterior","Puede bloquear un canal de transmisión del choque."]
    ],
    puente: "Para estudiar la CNTR fija si la respuesta es crecimiento en h o variación acumulada del PIB desde el trimestre anterior al choque.",
    preguntas: [
      ["¿Cómo estimarías una respuesta acumulada del logaritmo?","Usaría como resultado ln Yₜ₊ₕ − ln Yₜ₋₁."],
      ["¿Qué se pierde al ampliar h?","Observaciones al final de la muestra y, a menudo, precisión."]
    ],
    test: [
      ["¿Qué se estima directamente para cada h?",0,["Una pendiente del impulso","Cada horizonte tiene su ecuación."],["Una potencia del mismo VAR","Sería propagación recursiva."],["Una única media histórica","Se omite el impulso."],["Una restricción contable nueva","La ecuación es estadística."]],
      ["¿Por qué pueden estar correlacionados los errores de horizontes solapados?",1,["Los coeficientes se miden en porcentajes","La escala no explica la dependencia temporal."],["Comparten innovaciones futuras","Varios períodos previstos coinciden."],["Los controles están centrados en su media","Centrar desplaza el origen."],["Los resultados se publican con decimales","El redondeo no implica que compartan perturbaciones."]]
    ],
    fuentes: [
      ["Jordà · Estimation and Inference of Impulse Responses by Local Projections","https://www.aeaweb.org/articles?id=10.1257/0002828053828518","Regresiones independientes para cada horizonte."],
      ["Local Projections or VARs? A Primer for Macroeconomists · NBER 33871", "https://ideas.repec.org/p/nbr/nberwo/33871.html", "Fija la misma perturbación, escala y horizonte. Compara la precisión de las respuestas y la sensibilidad a la especificación dinámica."]
    ]
  },
  {
    titulo: "Modelos en espacio de estados",
    nucleo: "Una medición imprecisa de la actividad y un cambio genuino de tendencia tienen consecuencias distintas para la previsión.",
    requiere: "4.10 Desestacionalización y extracción de señal",
    texto: [
      "Un modelo en **espacio de estados** relaciona una variable observada yₜ con un vector latente aₜ mediante yₜ = Zaₜ + εₜ. La ecuación de observación recoge qué parte del estado mide cada indicador y con cuánto ruido.",
      "La transición aₜ = Taₜ₋₁ + ηₜ describe la evolución del estado. En un modelo de nivel local, Z y T valen uno. Una innovación del nivel persiste y un error de medida independiente solo afecta a la observación actual.",
      "El filtrado estima el estado con datos hasta t. El suavizado incorpora observaciones posteriores para reconstruir el pasado. Si faltan mediciones, la transición permite seguir proyectando y reflejar la incertidumbre adicional."
    ],
    caso: "Dos explicaciones para el mismo dato",
    pasos: [
      ["Plantea","Un nivel local parte de 100 y se observa 104. Compara dos escenarios, un error de medida de 4 sin cambio de nivel y una innovación del nivel de 4 sin error. Supón innovaciones futuras de media cero."],
      ["Proyecta","El primer escenario mantiene el nivel en 100 y el segundo lo eleva a 104. Esas son las previsiones para el período siguiente."],
      ["Interpreta","La misma observación admite ambos relatos. Para ponderarlos hacen falta supuestos sobre varianzas e información previa."]
    ],
    errores: [
      ["Identificar estado con observación","La medición puede contener ruido."],
      ["Usar estados suavizados como estimaciones contemporáneas","Incorporan información que llegó después."]
    ],
    puente: "Al estimar la tendencia del PIB de la CNTR conserva tanto el dato filtrado en tiempo real como la reconstrucción posterior.",
    preguntas: [
      ["¿Qué matriz conecta estados y datos?","Z determina qué combinación de estados observa cada serie."],
      ["¿Qué ocurre sin medición nueva?","Se propaga la distribución prevista del estado mediante la transición."]
    ],
    test: [
      ["¿Dónde entra una innovación persistente del nivel local?",3,["Solo en la medición","Su efecto sería transitorio."],["En el calendario de difusión","Ese calendario determina disponibilidad."],["En la unidad de presentación","La escala no explica la persistencia."],["En la transición","Modifica el estado que se propaga."]],
      ["¿Qué información usa un filtro al estimar el estado en t?",2,["Solo datos anteriores a t","Eso corresponde a la predicción previa."],["Toda la serie posterior","Sería suavizado retrospectivo."],["Datos hasta t","Incluye la medición contemporánea disponible."],["Solo la observación en t","Se desaprovecha el estado previo."]]
    ],
    fuentes: [
      ["Statsmodels · Time Series Analysis by State Space Methods","https://www.statsmodels.org/stable/statespace.html","Representación, filtrado y suavizado."],
      ["QuantEcon · A First Look at the Kalman Filter", "https://dle.quantecon.org/kalman.html", "Distingue el estado latente de su medición. Anticipa cómo cambia el peso de la observación al aumentar la varianza del ruido."]
    ]
  },
  {
    titulo: "Filtro de Kalman",
    nucleo: "El filtro revisa más la estimación cuando la medición es precisa en relación con la incertidumbre previa.",
    requiere: "23.06 Modelos en espacio de estados",
    texto: [
      "En un modelo de nivel local, parte de una estimación filtrada m y su varianza P. La predicción previa es m y su varianza P⁻ = P + Q, donde Q representa la varianza de la innovación del nivel.",
      "Si la medición y tiene ruido independiente de varianza R, la **ganancia de Kalman** es K = P⁻/(P⁻ + R). El estado actualizado vale m + K(y − m). La sorpresa y − m se pondera por la precisión relativa.",
      "La varianza posterior se reduce a (1 − K)P⁻. Con supuestos lineales y gaussianos e inicialización gaussiana se obtiene la distribución condicional exacta. La estimación depende de cómo se especifiquen los ruidos."
    ],
    caso: "Revisar el nivel de un índice",
    pasos: [
      ["Plantea","El nivel previo filtrado es 100, P = 3 y Q = 1. Llega una medición de 106 con R = 8. Halla la nueva estimación y su varianza."],
      ["Predice","P⁻ = 3 + 1 = 4. La ganancia vale 4/(4 + 8) = 1/3."],
      ["Actualiza","El nivel sube a 100 + 6/3 = 102 y la varianza queda en 8/3. La revisión de dos puntos depende de las varianzas supuestas."]
    ],
    errores: [
      ["Usar desviaciones en la ganancia","La fórmula requiere varianzas."],
      ["Confundir sorpresa y revisión","Solo una fracción K de la sorpresa pasa al nivel."]
    ],
    puente: "En una señal de actividad para la CNTR comprueba cómo cambia la revisión cuando aumenta el ruido de un indicador temprano.",
    preguntas: [
      ["¿Qué pasa si R crece mucho con P⁻ fija?","K se aproxima a cero y domina la predicción previa."],
      ["¿Por qué sumar Q antes de medir?","El estado pudo cambiar desde la última actualización."]
    ],
    test: [
      ["Si P⁻ y R son iguales y positivos, ¿cuál es K?",2,["0","Ignoraría la medición."],["1","Ignoraría la estimación previa."],["0,5","Ambas varianzas pesan igual."],["2","Excede el rango de este caso."]],
      ["Si la medición coincide con la predicción y K y P⁻ son positivas, ¿qué ocurre?",3,["Sube la media estimada","La sorpresa es cero."],["Desaparece todo ruido futuro","La transición conserva Q."],["Se duplica la innovación","La innovación observada es nula."],["Baja la varianza","La medición aporta precisión."]]
    ],
    fuentes: [
      ["QuantEcon · A First Look at the Kalman Filter","https://python.quantecon.org/kalman.html","Predicción y actualización lineal."],
      ["Statsmodels · Time Series Analysis by State Space Methods","https://www.statsmodels.org/stable/statespace.html","Representación, filtrado y suavizado."]
    ]
  },
  {
    titulo: "Modelos de factores dinámicos",
    nucleo: "Decenas de indicadores pueden compartir un ciclo y conservar movimientos propios de cada sector.",
    requiere: "23.07 Filtro de Kalman",
    texto: [
      "Un **modelo factorial dinámico** representa cada indicador como xᵢₜ = λᵢfₜ + eᵢₜ en el caso de un factor. La carga λᵢ relaciona la serie con el componente común y eᵢₜ recoge su movimiento específico.",
      "El factor sigue una dinámica temporal, por ejemplo fₜ = ρfₜ₋₁ + uₜ. Su representación en espacio de estados permite actualizarlo aunque algunos indicadores aún no se hayan publicado. Conviene transformar y estandarizar las series de forma coherente.",
      "La escala y el signo del factor requieren normalización. Multiplicar el factor por dos y dividir cada carga por dos conserva los valores ajustados. Para traducirlo a crecimiento del PIB se necesita una relación estimada."
    ],
    caso: "Una señal común en dos ramas",
    pasos: [
      ["Plantea","Un factor estimado vale 1,5. Industria y servicios tienen cargas 0,8 y 0,4 y datos estandarizados 1,6 y 0,5. Calcula sus componentes específicos."],
      ["Descompón","Los componentes comunes valen 1,2 y 0,6. Los residuos respectivos son 1,6 − 1,2 = 0,4 y 0,5 − 0,6 = −0,1."],
      ["Interpreta","La industria supera la señal compartida y los servicios quedan algo por debajo. Los resultados están en unidades estandarizadas."]
    ],
    errores: [
      ["Llamar puntos de PIB al factor","La escala depende de la normalización."],
      ["Sumar series sin transformar","Las unidades y tendencias pueden dominar la señal común."]
    ],
    puente: "Relaciona la señal mensual con el PIB trimestral de la CNTR mediante una ecuación de medición que respete la agregación temporal.",
    preguntas: [
      ["¿Qué mide una carga negativa?","Una asociación inversa con la orientación elegida del factor."],
      ["¿Por qué admitir componentes específicos?","Una rama puede experimentar cambios que las demás no comparten."]
    ],
    test: [
      ["¿Qué operación conserva λᵢfₜ?",1,["Duplicar ambos términos","El producto se cuadruplica."],["Invertir ambos signos","El producto se mantiene."],["Cambiar solo el signo del factor","Se invierte la parte común."],["Reducir solo la carga a la mitad","Se reduce la contribución."]],
      ["¿Qué introduce dinámica en el factor?",0,["Su ecuación de transición","Relaciona estados sucesivos."],["La carga contemporánea","Vincula el indicador y el factor en la misma fecha."],["La escala de los indicadores","Afecta a las unidades de las cargas."],["La media muestral de cada serie","Resume el centro de los datos."]]
    ],
    fuentes: [
      ["Statsmodels · Dynamic factors and coincident indices","https://www.statsmodels.org/stable/examples/notebooks/generated/statespace_dfm_coincident.html","Factor común y componentes específicos."],
      ["BCE · Now-casting and the real-time data flow", "https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1564.pdf", "Anota las fechas de publicación de los indicadores. Explica qué información incorpora la actualización del factor común en cada corte."]
    ]
  },
  {
    titulo: "MIDAS y regresiones con frecuencias mixtas",
    nucleo: "El último mes del trimestre puede aportar más información que el primero. Una media simple impone que ambos pesen igual.",
    requiere: "4.09 Series temporales",
    texto: [
      "Una regresión **MIDAS** explica una variable de baja frecuencia mediante retardos de indicadores más frecuentes. Por ejemplo, yₜ = a + bΣwⱼx₃ₜ₋ⱼ + uₜ relaciona una tasa trimestral con una secuencia mensual indexada desde el último mes.",
      "Los pesos pueden seguir una función de pocos parámetros, como un polinomio exponencial normalizado. Así se incorporan numerosos retardos sin estimar una pendiente independiente para cada uno. La versión sin restricciones permite pesos más flexibles.",
      "El calendario de publicación determina el primer retardo disponible. Para prever antes del cierre, estima una especificación con los meses conocidos o pronostica los ausentes y reconoce la incertidumbre de esa etapa."
    ],
    caso: "Tres meses con distinta información",
    pasos: [
      ["Plantea","Desde el mes más reciente al más antiguo, un indicador toma valores 4, 2 y 1. Usa pesos 0,5, 0,3 y 0,2, constante 0,1 y pendiente 0,4 para prever una tasa en porcentaje."],
      ["Agrega","El indicador ponderado vale 2 + 0,6 + 0,2 = 2,8. La tasa prevista es 0,1 + 0,4 × 2,8 = 1,22 %."],
      ["Contrasta","Con pesos iguales se obtendría aproximadamente 1,03 % manteniendo los coeficientes. La comparación solo aísla el efecto de los pesos."]
    ],
    errores: [
      ["Invertir el orden mensual","El peso mayor recaería sobre el dato más antiguo."],
      ["Rellenar ausencias con ceros","Se introduce una medición ficticia."]
    ],
    puente: "Estima una ecuación para el avance de la CNTR con las publicaciones industriales disponibles en cada mes del trimestre.",
    preguntas: [
      ["¿Qué ahorra una función paramétrica de pesos?","Reduce el número de coeficientes libres."],
      ["¿Qué riesgo introduce la restricción?","Puede ocultar un patrón de retardos diferente del supuesto."]
    ],
    test: [
      ["Si los pesos suman uno y todos los valores son 3, ¿cuánto vale el indicador ponderado?",1,["1","Es la suma de pesos."],["3","La media ponderada conserva constantes."],["9","Sería la suma de tres datos brutos."],["0","Solo si se hubieran diferenciado constantes."]],
      ["¿Qué caracteriza a U-MIDAS?",2,["Pesos iguales por construcción","Es una restricción concreta."],["Ausencia de variables mensuales","Se mantienen las frecuencias mixtas."],["Pendientes libres por retardo","Se relajan las restricciones de forma."],["Una tasa trimestral observada cada mes","Cambiaría la información disponible."]]
    ],
    fuentes: [
      ["Ghysels, Kvedaras y Zemlys · Mixed Frequency Data Sampling Regression Models","https://www.jstatsoft.org/article/view/v072i04","Regresiones MIDAS con restricciones de pesos."],
      ["Nowcasting with Mixed Frequency Data Using Gaussian Processes · seminario del BCE", "https://www.ecb.europa.eu/press/conferences/shared/pdf/20241127_macroeconomic_modelling/Stelzer_presentation.pdf", "Compara el esquema MIDAS de retardos con una media trimestral. Identifica qué meses estaban disponibles el día de la previsión."]
    ]
  },
  {
    titulo: "Vectores autorregresivos bayesianos (BVAR)",
    nucleo: "En un sistema con muchos retardos, expresar qué coeficientes parecen pequeños antes de ver la muestra puede estabilizar las previsiones.",
    requiere: "23.01 VAR y SVAR",
    texto: [
      "Un **BVAR** combina una distribución previa sobre parámetros con la verosimilitud de los datos. La distribución posterior recoge ambas fuentes de información. Su concentración depende de la precisión relativa de cada una.",
      "Una previa de tipo Minnesota suele contraer hacia cero los efectos cruzados y los retardos lejanos. Para series persistentes en niveles puede centrar el primer retardo propio en uno. Con tasas estacionarias conviene reconsiderar ese centro.",
      "La distribución predictiva integra incertidumbre de parámetros e innovaciones futuras. Compara previsiones con distintas intensidades de contracción. Un esquema jerárquico puede aprender sobre esos hiperparámetros a partir de los datos."
    ],
    caso: "Una pendiente con información previa",
    pasos: [
      ["Plantea","En una aproximación normal escalar, la previa tiene media 0 y varianza 0,04. La verosimilitud es proporcional a una normal centrada en 0,6 con varianza 0,09. Obtén media y varianza posteriores."],
      ["Combina","Las precisiones son 25 y 100/9. La media es [25 × 0 + (100/9) × 0,6]/(25 + 100/9) ≈ 0,185."],
      ["Interpreta","La varianza es 1/(25 + 100/9) ≈ 0,0277. La previa pesa más por su menor varianza. En un sistema completo importan también las covarianzas."]
    ],
    errores: [
      ["Ponderar por varianza","La información más precisa tendría menos peso."],
      ["Fijar siempre persistencia unitaria","La transformación de las series cambia el centro razonable."]
    ],
    puente: "En un BVAR de la CNTR revisa las previas al pasar de niveles de volumen a tasas de crecimiento.",
    preguntas: [
      ["¿Qué representa un hiperparámetro de contracción?","Regula cuánto pueden alejarse los coeficientes de su centro previo."],
      ["¿Cómo evaluarías la sensibilidad?","Compararía predicciones y bandas bajo varias previas plausibles."]
    ],
    test: [
      ["¿Qué expresa una previa más concentrada en cero?",0,["Mayor contracción hacia cero","Penaliza más las desviaciones."],["Mayor dispersión de coeficientes","La dispersión previa disminuye."],["Más observaciones disponibles","La muestra sigue igual."],["Menos retardos por definición","Se preserva la dimensión."]],
      ["¿Qué añade una distribución predictiva frente a fijar parámetros en su media y simular solo innovaciones?",3,["Nuevos datos observados","Se condiciona a la misma muestra."],["Identificación causal automática","Aún hacen falta restricciones."],["Una frecuencia temporal distinta","El calendario permanece fijo."],["Incertidumbre paramétrica","Integra valores posteriores distintos."]]
    ],
    fuentes: [
      ["Kuschnig y Vashold · Bayesian Vector Autoregressions with Hierarchical Prior Selection in R","https://www.jstatsoft.org/article/view/v100i14","Distribuciones previas y ajuste jerárquico."],
      ["BCE · The BEAR toolbox", "https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1934.en.pdf", "Contrasta la distribución previa y la posterior. Examina qué coeficientes se contraen más al endurecer la prior."]
    ]
  },
  {
    titulo: "Nowcasting y estimación en tiempo real",
    nucleo: "Un indicador que sube puede reducir la previsión de actividad si el modelo esperaba una subida mayor.",
    requiere: "23.08 Modelos de factores dinámicos",
    texto: [
      "El **nowcasting** estima una magnitud del período en curso o recién terminado antes de su publicación. Los indicadores llegan en días distintos, de modo que cada serie puede tener un último dato disponible diferente.",
      "Una noticia se mide como la observación recién publicada menos su previsión con la información anterior. Con parámetros fijos y actualización lineal, la revisión por noticias se calcula multiplicando esas sorpresas por sus pesos de actualización.",
      "Al comparar ediciones, separa las noticias de las revisiones de datos antiguos y los cambios de parámetros. Para evaluar el ejercicio guarda las instantáneas de información y el valor objetivo de referencia, por ejemplo el primer avance."
    ],
    caso: "Una sorpresa industrial",
    pasos: [
      ["Plantea","El crecimiento trimestral previsto es 0,6 %. La producción industrial aumenta un 1 % frente al 1,5 % esperado. El peso de actualización es 0,2 puntos de PIB por punto de sorpresa. Obtén la nueva estimación."],
      ["Calcula","La noticia es 1 − 1,5 = −0,5 puntos. Su contribución es 0,2 × (−0,5) = −0,1 puntos."],
      ["Revisa","La previsión baja al 0,5 % si nada más cambia. Otras revisiones simultáneas podrían modificar el resultado final."]
    ],
    errores: [
      ["Usar el crecimiento observado como noticia","Se omite lo que ya se esperaba."],
      ["Reconstruir el pasado con series definitivas","Se atribuye al analista información posterior."]
    ],
    puente: "Antes de cada avance de la CNTR guarda fecha, indicadores disponibles, estimación y aportación de las novedades.",
    preguntas: [
      ["¿Por qué cambia el peso de una publicación?","Su valor informativo depende de lo que ya se sabe y de las covarianzas del modelo."],
      ["¿Cómo aislarías el efecto de reestimar?","Aplicaría parámetros viejos y nuevos al mismo conjunto de datos actualizado."]
    ],
    test: [
      ["Si el dato publicado coincide con lo previsto, ¿qué noticia aporta?",3,["El nivel publicado","Falta restar la previsión."],["La tasa interanual","Es una transformación diferente."],["El peso de actualización","Es el multiplicador de la sorpresa."],["Cero","El dato ya estaba anticipado."]],
      ["¿Por qué puede variar el último mes disponible entre indicadores mensuales?",0,["Retrasos de publicación","Cada indicador tiene su calendario."],["Diferentes unidades de medida","La escala no fija las fechas."],["El signo de las sorpresas","Se conoce después de publicar."],["La normalización del factor","Determina su escala."]]
    ],
    fuentes: [
      ["Reserva Federal de Nueva York · New York Fed Staff Nowcast","https://www.newyorkfed.org/research/policy/nowcast","Seguimiento del PIB a medida que llegan indicadores."],
      ["Statsmodels · Forecasting, updating datasets, and the “news”","https://www.statsmodels.org/stable/examples/notebooks/generated/statespace_news.html","Sorpresas, revisiones y actualización de previsiones."]
    ]
  },
  {
    titulo: "Combinación y evaluación de previsiones",
    nucleo: "Dos modelos modestos pueden formar una buena previsión conjunta si sus errores se compensan.",
    requiere: "23.11 Nowcasting y estimación en tiempo real",
    texto: [
      "Una **combinación lineal** de dos previsiones es w f₁ + (1 − w)f₂. Con pesos iguales evita estimar parámetros adicionales. Su error es la misma combinación de errores si ambos modelos predicen el mismo objetivo.",
      "La varianza del error conjunto incluye 2w(1 − w)Cov(e₁,e₂). Los errores poco correlacionados ofrecen margen de diversificación. Un sesgo común puede persistir aunque disminuya la varianza.",
      "Compara fechas, horizontes y ediciones idénticos. El error absoluto medio (MAE) promedia magnitudes y la raíz del error cuadrático medio (RMSE) penaliza más los fallos grandes. Elige la pérdida según el uso de la previsión."
    ],
    caso: "Dos modelos para dos trimestres",
    pasos: [
      ["Plantea","Las tasas observadas son 1 y 2 %. A prevé 0 y 3 %, B prevé 2 y 2 %. Calcula MAE y RMSE del promedio simple y compara el MAE individual."],
      ["Combina","Las medias son 1 y 2,5 %. Sus errores en valor absoluto son 0 y 0,5 puntos. MAE = 0,25 y RMSE = √(0,25/2) ≈ 0,354 puntos."],
      ["Compara","El MAE de A es 1 y el de B es 0,5 puntos. El promedio mejora ambos en estas dos fechas. Amplía la prueba antes de elegir pesos."]
    ],
    errores: [
      ["Promediar los MAE individuales","Se pierde la compensación entre errores de signos opuestos."],
      ["Optimizar pesos en la prueba final","La evaluación deja de ser independiente de la selección."]
    ],
    puente: "Compara un BVAR, un modelo factorial y su promedio contra el mismo avance de la CNTR en cada origen.",
    preguntas: [
      ["¿Por qué empezar por pesos iguales?","Evitan la incertidumbre de estimar pesos con pocas previsiones históricas."],
      ["¿Cuándo coinciden MAE y RMSE?","Cuando todas las magnitudes de error son iguales."]
    ],
    test: [
      ["¿Qué error produce el promedio simple si los individuales son +2 y −2 en una fecha?",2,["2","Es la media de magnitudes."],["4","Es la distancia entre errores."],["0","Ambos se compensan."],["−2","Se estaría usando solo el segundo."]],
      ["¿Qué medida expresa en puntos el error cuadrático medio de una tasa al tomar su raíz?",1,["Error cuadrático medio","Mantiene la unidad al cuadrado."],["RMSE","La raíz recupera la unidad inicial."],["Varianza de los errores","También se expresa en unidades cuadradas."],["Correlación entre errores","Es adimensional."]]
    ],
    fuentes: [
      ["Hyndman y Athanasopoulos · Forecasting: Principles and Practice","https://otexts.com/fpp3/practical.html","Capítulo 13 sobre combinación de previsiones."],
      ["Hyndman y Athanasopoulos · Forecasting: Principles and Practice","https://otexts.com/fpp3/toolbox.html","Capítulo 5 sobre precisión y validación temporal."]
    ]
  }
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
}).concat([ruptura]);
