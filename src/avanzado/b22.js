import {grupos} from "./temasCiclo.js";
import seminarios from "./seminarios22.js";
const temas=[
  {
    titulo: "Aprendizaje supervisado y no supervisado",
    nucleo: "Agrupar empresas por tamaño y anticipar cuáles contratarán son problemas distintos, aunque partan del mismo fichero.",
    requiere: "4.02 Estadística descriptiva",
    texto: [
      "El **aprendizaje supervisado** utiliza ejemplos con una respuesta conocida. Predecir cuántos empleos creará una empresa es regresión. Predecir si ampliará plantilla es clasificación y puede dar una probabilidad para cada categoría.",
      "En el **aprendizaje no supervisado** se busca estructura en los predictores. El algoritmo de k medias asigna cada observación al centro más cercano y recalcula los centros como medias. Repite ambos pasos hasta estabilizar la partición.",
      "La distancia depende de las unidades. Si mezclas facturación en euros y plantilla, estandariza cuando quieras dar un peso comparable a ambas dimensiones. Examina después si los grupos se mantienen al cambiar la muestra."
    ],
    caso: "Cuatro establecimientos y dos centros",
    pasos: [
      ["Plantea","Para plantillas de 2, 4, 10 y 12 personas, ejecuta una iteración de k medias con centros iniciales 2 y 10."],
      ["Asigna","El punto medio es 6. Las dos primeras empresas quedan juntas y las otras dos forman el segundo grupo."],
      ["Actualiza","Los centros pasan a 3 y 11. El nuevo corte es 7 y mantiene los grupos. Falta observar la contratación para evaluar una predicción de empleo."]
    ],
    errores: [
      ["Equiparar grupo y resultado","La similitud actual no garantiza un comportamiento futuro común."],
      ["Elegir k por el menor error interno","Con un centro por empresa ese error sería cero."]
    ],
    puente: "Para anticipar el empleo de la CNTR, usa como respuesta una serie de empleo definida con precisión y comprueba su fecha de publicación.",
    preguntas: [
      ["¿Qué falta para entrenar un clasificador de contratación?","Ejemplos con el resultado observado en un plazo fijado."],
      ["¿Cómo comprobarías la estabilidad de los grupos?","Repetiría el ajuste con distintas semillas y submuestras y compararía las asignaciones."]
    ],
    test: [
      ["¿Qué tarea admite entrenamiento sin etiqueta de respuesta?",1,["Predecir ventas observadas","Las ventas son la respuesta."],["Agrupar perfiles","Basta una medida de similitud."],["Clasificar impagos históricos","Se conocen los impagos."],["Estimar salarios individuales por regresión","El salario guía el ajuste."]],
      ["¿Qué criterio minimiza el centro situado en la media de un grupo fijo?",3,["Suma de desviaciones absolutas","En una dimensión la minimiza la mediana."],["Número de observaciones del grupo","La asignación ya está fijada."],["Mayor distancia al centro elegido","Este criterio busca un centro minimax."],["Suma de distancias cuadráticas","Es la propiedad del centroide."]]
    ],
    fuentes: [
      ["James et al. · An Introduction to Statistical Learning","https://www.statlearning.com/","Capítulos 2 y 12 sobre predicción y aprendizaje sin supervisión."],
      ["Scikit-learn · Clustering", "https://scikit-learn.org/stable/modules/clustering.html", "Compara la silueta de dos agrupaciones. Explica por qué una buena separación de los grupos no demuestra capacidad predictiva fuera de muestra."]
    ]
  },
  {
    titulo: "Regularización con Ridge, Lasso y Elastic Net",
    nucleo: "Cuando dos indicadores cuentan casi lo mismo, una pequeña penalización puede estabilizar el pronóstico.",
    requiere: "4.05 Regresión lineal",
    texto: [
      "Con predictores correlacionados, pequeñas revisiones de los datos pueden mover mucho los coeficientes de mínimos cuadrados. La **regularización** admite cierto sesgo para reducir la variación del ajuste entre muestras.",
      "Una convención minimiza la suma de cuadrados residual más λ[(1−α)Σβⱼ² + αΣ∣βⱼ∣]. Con λ positivo, **Ridge** usa α = 0 y contrae suavemente. **Lasso** usa α = 1 y puede anular términos. **Elastic Net** mezcla ambas penalizaciones para 0 < α < 1.",
      "Deja la constante fuera de la penalización y calcula las escalas dentro de cada muestra de entrenamiento. Elige λ y α por validación. Comprueba la definición de la pérdida antes de trasladar parámetros entre programas."
    ],
    caso: "Una pendiente penalizada",
    pasos: [
      ["Plantea","Con variables centradas, Σx² = 8 y Σxy = 12, calcula la pendiente de Ridge para λ = 4 con la convención anterior."],
      ["Deriva","La condición de mínimo es (8 + 4)β = 12. Resulta β = 1 frente a 12/8 = 1,5 por mínimos cuadrados."],
      ["Evalúa","La pendiente cae un tercio. Solo el error en observaciones posteriores dirá si mejora la previsión."]
    ],
    errores: [
      ["Penalizar en escalas arbitrarias","Cambiar euros por miles modifica la pendiente y su coste."],
      ["Leer un cero como irrelevancia económica","Lasso puede elegir un sustituto correlacionado."]
    ],
    puente: "En una previsión de la CNTR con numerosos índices industriales, compara Ridge con una regresión pequeña usando las mismas fechas de corte.",
    preguntas: [
      ["¿Por qué puede mejorar un estimador sesgado?","La reducción de varianza puede superar el aumento del sesgo al cuadrado."],
      ["¿Qué recuperas con λ = 0?","El criterio ordinario de mínimos cuadrados."]
    ],
    test: [
      ["¿Qué penalización tiene una esquina en cero?",2,["Cuadrado de la pendiente","Tiene derivada continua."],["Cuarta potencia del coeficiente","Es suave en el origen."],["Valor absoluto","Facilita soluciones exactamente nulas."],["Cuadrado de la media residual","Solo depende del error medio."]],
      ["¿Dónde estimas la escala de cada predictor al validar?",0,["En cada entrenamiento","Así respetas la información disponible."],["En toda la serie publicada","Incluye información futura."],["Solo en la ventana de prueba","La prueba ya influiría en el proceso."],["En el trimestre más reciente","Podría quedar fuera del corte."]]
    ],
    fuentes: [
      ["Scikit-learn · Linear Models","https://scikit-learn.org/stable/modules/linear_model.html","Objetivos y parametrizaciones de Ridge, Lasso y Elastic Net."],
      ["James y otros · An Introduction to Statistical Learning, cap. 6", "https://www.statlearning.com/", "Compara las penalizaciones de Ridge y Lasso sobre predictores estandarizados y elige su intensidad dentro de la validación."]
    ]
  },
  {
    titulo: "Árboles de decisión y Random Forest",
    nucleo: "Si varios árboles se equivocan de manera distinta, su promedio puede resultar más estable.",
    requiere: "22.01 Aprendizaje supervisado y no supervisado",
    texto: [
      "Un **árbol de regresión** divide la muestra mediante preguntas sobre un predictor y un umbral. Con pérdida cuadrática, cada corte busca reducir la suma de errores cuadrados dentro de las ramas. La hoja final predice la media de sus casos.",
      "Un árbol profundo puede cambiar mucho al retirar unas pocas observaciones. **Random Forest** suele entrenar árboles sobre muestras con reemplazo y sortea predictores candidatos en cada división para reducir la correlación entre árboles.",
      "El bosque de regresión promedia las salidas. Si todos los árboles repiten el mismo error, aumentar su número aporta poco. La profundidad y el mínimo de casos por hoja siguen condicionando la capacidad de generalizar."
    ],
    caso: "La demanda de un comercio",
    pasos: [
      ["Plantea","Tres árboles estiman ventas de 80, 110 y 110 unidades. Calcula la previsión conjunta y su error absoluto si se venden 105."],
      ["Promedia","La previsión es 300/3 = 100 unidades y el error absoluto es 5."],
      ["Contrasta","Los errores individuales son 25, 5 y 5. El bosque iguala al mejor en este caso. Repite en otras fechas antes de comparar métodos."]
    ],
    errores: [
      ["Promediar los umbrales","Las rutas difieren entre árboles y se agregan sus predicciones."],
      ["Extrapolar una tendencia indefinidamente","Las medias de las hojas quedan dentro del recorrido observado de la respuesta."]
    ],
    puente: "Al prever consumo de la CNTR, compara tasas y niveles para comprobar cómo afectan al bosque los máximos históricos.",
    preguntas: [
      ["¿Para qué se sortean predictores?","Para diversificar las divisiones cuando domina una variable."],
      ["¿Qué cambia al exigir hojas mayores?","Se suavizan las predicciones y pueden perderse patrones de grupos pequeños."]
    ],
    test: [
      ["¿Qué predice una hoja con casos 2, 2 y 8 bajo pérdida cuadrática y pesos iguales?",3,["2","Es la mediana de la hoja."],["8","Es el máximo observado."],["6","Es la amplitud del grupo."],["4","Es la media de los tres valores."]],
      ["¿Qué limita el beneficio de añadir árboles?",1,["Umbrales distintos entre ramas","Pueden aportar diversidad."],["Errores muy correlacionados","El componente común persiste al promediar."],["Muestreo aleatorio de variables","Busca reducir la dependencia."],["Diferentes muestras de entrenamiento","Pueden estabilizar el conjunto."]]
    ],
    fuentes: [
      ["Scikit-learn · Ensembles","https://scikit-learn.org/stable/modules/ensemble.html","Aleatorización de árboles y agregación de predicciones."],
      ["James y otros · An Introduction to Statistical Learning, cap. 8", "https://www.statlearning.com/", "Revisa la diferencia entre bagging y bosques aleatorios. Explica qué parte de la varianza persiste al añadir árboles correlacionados."]
    ]
  },
  {
    titulo: "Boosting y XGBoost",
    nucleo: "Cada árbol nuevo intenta corregir los fallos que aún conserva el conjunto.",
    requiere: "22.03 Árboles de decisión y Random Forest",
    texto: [
      "El **boosting por gradiente** construye una función aditiva Fₘ = Fₘ₋₁ + ηhₘ. El árbol hₘ aproxima una dirección que reduce la pérdida y la tasa de aprendizaje η modera el cambio.",
      "Con la mitad del error cuadrático, el gradiente negativo respecto a la predicción es y − F. En una clasificación con pérdida logística cambia la expresión. La pérdida elegida decide qué errores reciben mayor atención.",
      "**XGBoost** aprovecha primeras y segundas derivadas de la pérdida y penaliza la complejidad de los árboles. La parada temprana utiliza una muestra de validación para decidir cuándo las nuevas rondas dejan de aportar mejoras."
    ],
    caso: "Una ronda de corrección",
    pasos: [
      ["Plantea","La previsión inicial de pedidos es 90 y se observan 110. El nuevo árbol asigna a esa hoja una corrección de 15. Actualiza con η = 0,2."],
      ["Calcula","El residuo inicial es 20. Se añaden 0,2 × 15 = 3 pedidos. La nueva previsión es 93."],
      ["Interpreta","Queda un residuo de 17. El árbol comparte una corrección entre casos de la hoja y el resultado corresponde al entrenamiento."]
    ],
    errores: [
      ["Sumar el residuo entero","El árbol aproxima la corrección y η regula su peso."],
      ["Parar mirando la prueba final","La prueba participaría en la elección del modelo."]
    ],
    puente: "En la CNTR reserva varios trimestres finales para evaluar el modelo una vez elegido el número de rondas.",
    preguntas: [
      ["¿Por qué puede necesitar más rondas una tasa menor?","Cada actualización recorre una fracción menor de la corrección."],
      ["¿Qué coste puede tener un árbol demasiado profundo?","Puede ajustar particularidades de muy pocos trimestres."]
    ],
    test: [
      ["¿De qué depende la siguiente ronda de boosting?",0,["Del ajuste acumulado","Sus errores orientan el siguiente árbol."],["Solo del primer árbol","Ya hay otras correcciones incorporadas."],["Del promedio de umbrales","Los cortes no son las predicciones."],["De los resultados de la prueba final","Se reservan para evaluar."]],
      ["¿Qué cambio añade una hoja de valor −8 con η = 0,25?",2,["−8","Falta aplicar la tasa."],["2","Se ha invertido el signo."],["−2","Se multiplica el valor por la tasa."],["−32","Se ha dividido por la tasa."]]
    ],
    fuentes: [
      ["XGBoost · Introduction to Boosted Trees","https://xgboost.readthedocs.io/en/stable/tutorials/model.html","Objetivo regularizado y construcción aditiva."],
      ["Chen y Guestrin · XGBoost, sección 2", "https://arxiv.org/abs/1603.02754", "Localiza los términos de gradiente y curvatura. Sustituye sus sumas en el peso óptimo de la hoja antes de aplicar la tasa de aprendizaje."]
    ]
  },
  {
    titulo: "Redes neuronales",
    nucleo: "Una neurona puede representar un umbral de actividad a partir del cual cambia la pendiente de una previsión.",
    requiere: "22.02 Regularización",
    texto: [
      "Cada unidad combina entradas mediante z = wᵀx + b y aplica una **activación**. La función ReLU devuelve el mayor entre cero y z. Varias unidades permiten construir respuestas diferentes según la zona de los datos.",
      "Al encadenar capas, la salida de una alimenta la siguiente. Sin activaciones no lineales, una sucesión de transformaciones afines equivale a una sola transformación afín. La capa de salida depende del objetivo económico.",
      "La **retropropagación** usa la regla de la cadena para calcular derivadas de la pérdida. El optimizador emplea esas derivadas para cambiar los pesos. Conviene vigilar el error de validación porque una red grande puede memorizar muestras pequeñas."
    ],
    caso: "Demanda por encima de un umbral",
    pasos: [
      ["Plantea","Un índice x entra en h = ReLU(2x − 6). La demanda prevista es 20 + 5h. Calcula la salida para x = 2 y x = 4."],
      ["Propaga","Con 2, la activación es 0 y se prevén 20 unidades. Con 4, vale 2 y se prevén 30."],
      ["Interpreta","Por encima de 3, cada punto del índice añade 10 unidades previstas. El umbral pertenece al modelo y requiere contraste empírico."]
    ],
    errores: [
      ["Confundir activación y probabilidad","ReLU puede superar uno."],
      ["Aumentar siempre las capas","La flexibilidad adicional puede elevar el error fuera de muestra."]
    ],
    puente: "Antes de usar una red para la CNTR, cuenta los trimestres disponibles y mide la ganancia sobre una regresión regularizada.",
    preguntas: [
      ["¿Qué hace el sesgo b?","Desplaza el punto de activación de la unidad."],
      ["¿Cómo detectarías sobreajuste?","El error de entrenamiento sigue cayendo mientras empeora el de validación."]
    ],
    test: [
      ["¿Qué devuelve ReLU para −3?",2,["−3","Sería una identidad."],["3","Sería el valor absoluto."],["0","Trunca la entrada negativa."],["1","Una entrada negativa no activa esta unidad."]],
      ["¿Qué calcula la retropropagación?",3,["El tamaño óptimo de la red","Es una decisión de diseño."],["La calidad en nuevas muestras","Se estima con datos reservados."],["El número de series disponibles","Se conoce antes del ajuste."],["Gradientes de la pérdida","Aplica la regla de la cadena."]]
    ],
    fuentes: [
      ["Scikit-learn · Neural network models (supervised)","https://scikit-learn.org/stable/modules/neural_networks_supervised.html","Perceptrón multicapa y retropropagación."],
      ["James y otros · An Introduction to Statistical Learning, cap. 10", "https://www.statlearning.com/", "Sigue la señal desde la capa oculta hasta la pérdida. Comprueba qué derivada desaparece cuando una unidad ReLU queda inactiva."]
    ]
  },
  {
    titulo: "Transformers y grandes modelos de lenguaje (LLM)",
    nucleo: "La palabra «banco» adquiere significados distintos junto a «crédito» y junto a «parque».",
    requiere: "22.05 Redes neuronales",
    texto: [
      "Un **transformer** representa fragmentos de texto o tokens mediante vectores e incorpora información sobre su posición. La autoatención permite que cada posición combine información de otras posiciones del mismo texto.",
      "Cada consulta se compara con claves mediante productos escalares ajustados por la dimensión. La función softmax convierte las puntuaciones permitidas en pesos que suman uno. Esos pesos promedian vectores de valor. Varias cabezas aprenden combinaciones distintas.",
      "Un **LLM autorregresivo** asigna probabilidades al token siguiente usando el contexto anterior. La máscara causal impide mirar posiciones futuras durante el entrenamiento. Una continuación probable puede incluir una cifra inexistente."
    ],
    caso: "Atención entre dos posiciones",
    pasos: [
      ["Plantea","Una cabeza obtiene puntuaciones escaladas 0 y ln 3 para valores escalares 2 y 10. Calcula la salida previa a la proyección final."],
      ["Normaliza","Las exponenciales son 1 y 3. Al dividir por 4, los pesos son 0,25 y 0,75."],
      ["Combina","La salida es 0,25 × 2 + 0,75 × 10 = 8. El segundo peso describe esta cabeza y esta consulta, sin medir la fiabilidad de la fuente."]
    ],
    errores: [
      ["Contar palabras como tokens","Una palabra puede dividirse en varios fragmentos."],
      ["Interpretar atención como prueba causal","La salida depende también de otras cabezas y capas."]
    ],
    puente: "Al resumir la CNTR, contrasta cada cifra generada con la celda original, su período y el tipo de tasa.",
    preguntas: [
      ["¿Para qué se incorpora la posición?","Para que el orden pueda cambiar la representación."],
      ["¿Qué representa una clave?","La información que se compara con una consulta para asignar peso."]
    ],
    test: [
      ["¿Qué pesos reciben dos posiciones permitidas con igual puntuación si son las únicas?",1,["1 y 1","Su suma excede uno."],["0,5 y 0,5","Las exponenciales son iguales."],["0 y 0","Softmax distribuye una unidad."],["1 y 0","No hay preferencia entre ambas."]],
      ["¿Qué impide la máscara causal?",0,["Atender al futuro","Oculta posiciones posteriores."],["Dividir palabras en fragmentos","Esa es tarea del tokenizador."],["Generar una cifra errónea","La máscara solo restringe el contexto."],["Consultar posiciones anteriores","El pasado sigue disponible."]]
    ],
    fuentes: [
      ["Vaswani et al. · Attention Is All You Need","https://arxiv.org/abs/1706.03762","Atención escalada, máscaras y posición."],
      ["Jurafsky y Martin · Speech and Language Processing","https://web.stanford.edu/~jurafsky/slp3/","Modelos de lenguaje y generación autorregresiva."]
    ]
  },
  {
    titulo: "Procesamiento del lenguaje natural",
    nucleo: "Para convertir noticias en un indicador económico hay que decidir qué se cuenta y qué documentos representan el período.",
    requiere: "22.01 Aprendizaje supervisado y no supervisado",
    texto: [
      "En **procesamiento del lenguaje natural** se delimita primero el corpus. La unidad puede ser una noticia, una frase o una respuesta de encuesta. Los duplicados y los cambios de cobertura modifican el indicador aunque el fenómeno permanezca estable.",
      "Una bolsa de palabras registra frecuencias sin conservar el orden. Los bigramas recogen pares consecutivos y distinguen «sin crecimiento» de otras menciones. Conservar las negaciones importa al estudiar expectativas.",
      "La ponderación **TF-IDF** combina frecuencia local y rareza en el corpus. Una versión sin suavizado usa tf × ln(N/df), donde df cuenta documentos que contienen el término. Ajusta el vocabulario con textos disponibles al cierre."
    ],
    caso: "Una palabra en los informes",
    pasos: [
      ["Plantea","En 100 informes, 10 mencionan «escasez». Aparece tres veces en el informe analizado. Calcula TF-IDF sin suavizar, con frecuencia bruta y sin normalización."],
      ["Pondera","El peso inverso vale ln(100/10) ≈ 2,303. El resultado es 3 ln 10 ≈ 6,91."],
      ["Compara","Un término presente en todos recibe peso cero con esta fórmula. La rareza por sí sola no indica gravedad económica."]
    ],
    errores: [
      ["Sumar menciones para obtener df","Cada documento cuenta una vez."],
      ["Olvidar la longitud del documento","Los informes extensos ofrecen más ocasiones de repetir términos."]
    ],
    puente: "Contrasta un índice de noticias con el crecimiento de la CNTR usando las fechas reales de publicación de los artículos.",
    preguntas: [
      ["¿Por qué eliminar noticias sindicadas repetidas?","Para evitar que una sola noticia domine el indicador."],
      ["¿Qué pierde una bolsa de palabras simple?","El orden y parte del contexto de cada término."]
    ],
    test: [
      ["¿Qué constituye un bigrama de palabras en «cae la demanda»?",0,["La demanda","Son dos palabras contiguas."],["Cae demanda","Se ha omitido la palabra intermedia."],["Cae la demanda","Son tres palabras."],["Demanda","Es una sola palabra."]],
      ["¿Cómo cambia ln(N/df) si df aumenta con N fijo?",1,["Permanece constante","El denominador varía."],["Disminuye","El cociente es menor."],["Crece proporcionalmente","La relación es inversa y logarítmica."],["Se vuelve siempre negativo","df nunca supera N."]]
    ],
    fuentes: [
      ["Scikit-learn · Feature extraction","https://scikit-learn.org/stable/modules/feature_extraction.html","Frecuencias de términos y ponderación TF-IDF."],
      ["Baker, Bloom y Davis · Economic Policy Uncertainty, metodología", "https://www.policyuncertainty.com/methodology.html", "Reproduce la normalización por volumen de noticias y señala cómo afectaría al índice un cambio en el conjunto de periódicos."]
    ]
  },
  {
    titulo: "Detección de anomalías",
    nucleo: "Una observación extraña puede revelar un fallo de captura o ser la primera señal de un cambio económico.",
    requiere: "22.03 Árboles de decisión y Random Forest",
    texto: [
      "La **detección de valores atípicos** busca casos inusuales dentro de una muestra potencialmente contaminada. La detección de novedades aprende el patrón en una referencia depurada y puntúa datos posteriores.",
      "Isolation Forest separa observaciones mediante cortes aleatorios. Los casos que se aíslan en pocos pasos suelen resultar más anómalos. La puntuación ordena registros y el umbral decide cuáles pasan a revisión.",
      "Con etiquetas de auditoría puedes medir precisión, la fracción de alertas acertadas, y sensibilidad, la fracción de errores reales detectados. Para estimar omisiones necesitas revisar también casos sin alerta."
    ],
    caso: "Auditar declaraciones empresariales",
    pasos: [
      ["Plantea","Una auditoría completa detecta 12 errores en 200 declaraciones. El sistema señaló 20 casos, de los que 9 eran errores. Calcula precisión y sensibilidad."],
      ["Cuenta","Hay 11 falsas alarmas y 3 omisiones. La precisión es 9/20 = 45 % y la sensibilidad 9/12 = 75 %."],
      ["Decide","Rebajar el umbral de una puntuación creciente de anomalía amplía la revisión. Valora el coste de las omisiones y el personal disponible."]
    ],
    errores: [
      ["Eliminar toda alerta","Puede ser una operación extraordinaria válida."],
      ["Evaluar solo alertas","Quedan ocultos los falsos negativos."]
    ],
    puente: "Revisa los registros que más alteran un agregado de la CNTR y conserva evidencia de cada corrección.",
    preguntas: [
      ["¿Qué ocurre si todos los casos reciben alerta?","La sensibilidad alcanza el 100 % si existen errores y la precisión coincide con su prevalencia."],
      ["¿Por qué revisar la estacionalidad?","Un pico recurrente en diciembre puede ser esperable."]
    ],
    test: [
      ["¿Qué significa un aislamiento rápido en promedio?",3,["Error contable confirmado","Hace falta verificación."],["Dato necesariamente ausente","Se está evaluando una observación."],["Mayor peso en el agregado","El algoritmo mide aislamiento."],["Caso poco habitual","Pocos cortes bastan para separarlo."]],
      ["¿Qué recuento falta si solo se verifican alertas?",2,["Total de casos señalados","Lo registra el sistema."],["Aciertos entre las alertas","Se observan en la revisión."],["Errores omitidos","Están fuera del grupo revisado."],["Alertas sin error real","También se comprueban al revisar."]]
    ],
    fuentes: [
      ["Scikit-learn · Novelty and Outlier Detection","https://scikit-learn.org/stable/modules/outlier_detection.html","Aislamiento y detección de novedades."],
      ["Scikit-learn · Precision-Recall", "https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html", "Compara la proporción de alertas útiles y la proporción de anomalías detectadas. Elige un umbral con una capacidad de revisión limitada."]
    ]
  },
  {
    titulo: "Explicabilidad y valores SHAP",
    nucleo: "Para explicar por qué una predicción se aparta de la media, primero define qué población sirve de referencia.",
    requiere: "22.03 Árboles de decisión y Random Forest",
    texto: [
      "Los valores **SHAP** reparten la diferencia entre una salida del modelo y un valor base. En la escala explicada se cumple f(x) = φ₀ + Σφⱼ. Si la salida está en logaritmos de razones de probabilidades, las contribuciones también.",
      "Para cada predictor se calcula qué añade al incorporarse a distintos subconjuntos de variables. El valor de Shapley promedia esas aportaciones marginales sobre todos los órdenes de entrada.",
      "El tratamiento de predictores ausentes importa cuando las variables están correlacionadas. Integrar usando distribuciones condicionales o romper dependencias puede cambiar el reparto. Documenta cómo se construyó la referencia."
    ],
    caso: "Repartir una revisión prevista",
    pasos: [
      ["Plantea","Un modelo predice ventas de 100 sin información adicional, 108 con renta, 104 con empleo y 116 con ambos. Calcula las atribuciones de los dos predictores."],
      ["Promedia","La renta añade 8 si entra primero y 12 después del empleo. Su valor es 10. El empleo aporta (4 + 8)/2 = 6."],
      ["Verifica","100 + 10 + 6 = 116. El reparto explica el pronóstico. Para medir el efecto de una política de empleo haría falta identificar una intervención."]
    ],
    errores: [
      ["Sumar valores absolutos para reconstruir","Las contribuciones negativas deben restar."],
      ["Comparar bases distintas sin advertirlo","La población de referencia modifica el punto de partida."]
    ],
    puente: "Explica una previsión de la CNTR con una base fija y separa esas atribuciones de las aportaciones contables al crecimiento.",
    preguntas: [
      ["¿Qué indica una contribución negativa?","Que reduce la salida frente al valor base en el reparto elegido."],
      ["¿Qué resume la media de valores absolutos SHAP?","La magnitud habitual de la atribución, sin conservar su dirección."]
    ],
    test: [
      ["¿Cuánto falta para una salida de 9 si la base es 7 y una de dos aportaciones vale 5?",3,["2","Es la diferencia total con la base."],["3","El signo debe ser negativo."],["−5","Volvería al valor base."],["−3","7 + 5 − 3 = 9."]],
      ["¿Qué compara una aportación marginal en SHAP?",0,["Dos conjuntos que difieren en una variable","Mide lo añadido al conjunto."],["Predicción y dato observado fuera de la muestra","Así medirías el error y no la atribución."],["Valores máximo y medio de un mismo predictor","La atribución se define sobre la salida del modelo."],["Importancia media de dos predictores distintos","Se evalúa un predictor cada vez."]]
    ],
    fuentes: [
      ["SHAP · An introduction to explainable AI with Shapley values","https://shap.readthedocs.io/en/latest/example_notebooks/overviews/An%20introduction%20to%20explainable%20AI%20with%20Shapley%20values.html","Atribuciones aditivas y límites causales."],
      ["Lundberg y Lee · A Unified Approach to Interpreting Model Predictions", "https://papers.nips.cc/paper/2017/file/8a20a8621978632d76c43dfd28b67767-Paper.pdf", "Reconstruye la predicción a partir del valor de referencia y las contribuciones. Explica por qué repartir una interacción depende del conjunto de referencia."]
    ]
  },
  {
    titulo: "Validación temporal y fugas de información",
    nucleo: "En una previsión histórica, cada dato tiene dos fechas relevantes, el período al que se refiere y el día en que se conoció.",
    requiere: "22.02 Regularización",
    texto: [
      "Una **fuga de información** aparece cuando el ajuste aprovecha datos que no habrían estado disponibles al predecir. Una serie revisada años después puede introducirla incluso si todas las filas están ordenadas.",
      "En la validación con origen móvil, elige una fecha de corte, entrena con la información disponible y predice al horizonte fijado. Avanza la fecha y repite. Una ventana expansiva conserva el inicio y una deslizante mantiene la longitud.",
      "Reestima imputaciones, escalas y selección de variables en cada entrenamiento. Si la respuesta se publica con retraso, excluye filas cuya etiqueta aún se desconoce. Separa además una prueba final de la selección de parámetros."
    ],
    caso: "Una previsión al cierre de marzo",
    pasos: [
      ["Plantea","Al 31 de marzo, el índice de enero vale 98 y el de febrero 102. El de marzo, 109, se publicará el 15 de abril. Calcula la media de los dos últimos meses disponibles."],
      ["Reconstruye","La media admisible es (98 + 102)/2 = 100. Usar febrero y marzo daría 105,5."],
      ["Delimita","La diferencia de 5,5 puntos mide cuánto cambia el predictor. Para medir el sesgo en el error de previsión hacen falta varios cortes y sus resultados."]
    ],
    errores: [
      ["Mezclar fechas al azar","El entrenamiento puede incluir observaciones posteriores."],
      ["Normalizar antes de separar","La media global incorpora datos futuros."]
    ],
    puente: "Archiva las ediciones de la CNTR y especifica si puntúas contra el avance o una revisión posterior.",
    preguntas: [
      ["¿Qué conserva una ventana expansiva?","Las observaciones iniciales, mientras incorpora datos nuevos."],
      ["¿Cuándo conviene separar entrenamiento y prueba con un intervalo?","Cuando hay retrasos de publicación o etiquetas que abarcan períodos futuros."]
    ],
    test: [
      ["¿Qué edición reproduce una previsión histórica?",2,["La última descargada hoy","Puede contener revisiones."],["La edición con menor error","Se elegiría con el resultado conocido."],["La disponible al corte","Respeta la información del analista."],["La primera del año siguiente","Puede incorporar datos posteriores."]],
      ["¿Qué debe permanecer fuera de la elección de λ?",1,["La validación temporal","Sirve para comparar valores."],["La prueba final","Mide el desempeño tras elegir."],["Los entrenamientos iniciales","Permiten ajustar los modelos."],["El horizonte previsto","Define qué error se optimiza."]]
    ],
    fuentes: [
      ["Hyndman y Athanasopoulos · Forecasting: Principles and Practice","https://otexts.com/fpp3/toolbox.html","Capítulo 5 sobre precisión y validación temporal."],
      ["Scikit-learn · Common pitfalls and recommended practices","https://scikit-learn.org/stable/common_pitfalls.html","Preprocesamiento y fugas de información."]
    ]
  },
  {
    titulo: "IA generativa y agentes económicos",
    nucleo: "Un agente que consulta precios y elige una cesta puede producir una decisión verosímil y aun así exceder el presupuesto.",
    requiere: "22.06 Transformers y grandes modelos de lenguaje",
    texto: [
      "Un **agente económico simulado** necesita recursos, información, preferencias y reglas de decisión. Un modelo generativo puede proponer acciones a partir de ese contexto. Las instrucciones que recibe forman parte de los supuestos del experimento.",
      "En un agente con herramientas, una acción produce una observación que actualiza el contexto. Una calculadora puede verificar el presupuesto y devolver un rechazo. Registra las propuestas fallidas además de la elección final.",
      "Repite los escenarios variando semillas e instrucciones y compara con una regla sencilla. Para extrapolar a hogares reales hay que contrastar decisiones y distribuciones con datos independientes."
    ],
    caso: "Compra con presupuesto limitado",
    pasos: [
      ["Plantea","Un hogar simulado dispone de 50 €. El agente propone 3 unidades de A a 12 € y 4 de B a 5 €. Calcula el gasto y corrige la cesta manteniendo A."],
      ["Verifica","El gasto asciende a 36 + 20 = 56 €. Quedan 14 € tras comprar A, suficientes para 2 unidades enteras de B."],
      ["Evalúa","La cesta corregida cuesta 46 €. Es viable, pero para afirmar que maximiza utilidad habría que conocer preferencias y comparar alternativas."]
    ],
    errores: [
      ["Contar solo propuestas aceptadas","Oculta la frecuencia de infracciones."],
      ["Tratar réplicas como hogares independientes","Comparten modelo e instrucciones y pueden repetir sesgos."]
    ],
    puente: "Compara la composición del gasto simulado con agregados de consumo de la CNTR y examina además la heterogeneidad con microdatos adecuados.",
    preguntas: [
      ["¿Qué guardarías para reproducir una simulación?","Versión, instrucciones, parámetros, herramientas y registro de acciones."],
      ["¿Qué aporta una regla de referencia?","Permite medir si la complejidad adicional mejora un criterio definido."]
    ],
    test: [
      ["¿Qué garantiza comprobar el presupuesto con precios conocidos?",1,["Elección óptima del consumidor","Faltan las preferencias."],["Viabilidad del gasto aceptado","El gasto cabe en los recursos."],["Representatividad de los hogares","Depende del diseño de la simulación."],["Estabilidad ante otras instrucciones","Requiere repetir el experimento."]],
      ["¿Qué mide repetir un escenario cambiando la semilla?",2,["Renta media de la población","Se necesitan datos de hogares."],["Efecto causal de nuevos precios","Los precios siguen fijos."],["Variabilidad de las respuestas","Aísla la aleatoriedad bajo esa configuración."],["Validez de las preferencias supuestas","Exige evidencia externa."]]
    ],
    fuentes: [
      ["Yao et al. · ReAct","https://arxiv.org/abs/2210.03629","Alternancia de acciones y observaciones en modelos de lenguaje."],
      ["Jurafsky y Martin · Speech and Language Processing","https://web.stanford.edu/~jurafsky/slp3/","Modelos de lenguaje y generación autorregresiva."]
    ]
  },
  {
    titulo: "IA en la estadística oficial",
    nucleo: "Un clasificador puede acertar en casi todos los registros y desplazar una parte sustancial del total de una rama.",
    requiere: "22.08 Detección de anomalías",
    texto: [
      "La producción de **estadística oficial** utiliza clasificación, imputación y depuración para transformar registros en estimaciones. Define la unidad, la población y el agregado que debe preservarse antes de elegir una métrica.",
      "En la codificación de actividades conviene cruzar la asignación automática con una referencia revisada. Examina errores por rama, tamaño y territorio. Ponderar por facturación responde a una pregunta distinta de contar establecimientos.",
      "La implantación exige trazabilidad de las versiones, control de acceso y criterios de revisión humana. Una ejecución paralela permite medir rupturas y decidir cuándo reentrenar o recuperar el procedimiento anterior."
    ],
    caso: "Un error entre cien empresas",
    pasos: [
      ["Plantea","Una rama tiene 100 empresas. Una factura 40 millones y las otras 99 suman 60 millones. Solo la mayor se asigna a otra rama y no hay entradas erróneas. Calcula acierto y error relativo en el total."],
      ["Compara","El acierto es 99/100 = 99 %. La facturación asignada queda en 60 millones frente a 100 reales."],
      ["Interpreta","El error relativo es −40 %. Una realización mide la desviación observada. Estimar el sesgo medio requiere estudiar más casos o repeticiones."]
    ],
    errores: [
      ["Validar solo la tasa global","Puede ocultar errores concentrados en una rama."],
      ["Sustituir el modelo sin solapamiento","Se confunden cambios metodológicos con evolución económica."]
    ],
    puente: "Antes de incorporar una fuente recodificada a la CNTR, cuantifica los trasvases entre ramas y documenta las posibles rupturas.",
    preguntas: [
      ["¿Por qué auditar también casos de alta confianza?","Para descubrir equivocaciones sistemáticas que el modelo puntúa como seguras."],
      ["¿Qué revela una matriz de confusión?","En qué categorías terminan los registros de cada clase real."]
    ],
    test: [
      ["¿Qué indicador evalúa directamente el efecto sobre una cifra de negocio sectorial?",0,["Error del total por rama","Compara importes agregados."],["Porcentaje global de aciertos","Cuenta registros por igual."],["Tiempo medio de clasificación","Mide eficiencia operativa."],["Número de variables utilizadas","Describe el modelo."]],
      ["¿Qué facilita comparar dos métodos en el mismo período?",3,["Eliminar todo error de cobertura","Las unidades ausentes pueden seguir faltando."],["Garantizar acierto en años posteriores","La población puede cambiar."],["Prescindir de una referencia revisada","Ambos métodos podrían equivocarse."],["Separar el cambio metodológico","Ambos procesan la misma realidad temporal."]]
    ],
    fuentes: [
      ["UNECE · Machine Learning for Official Statistics","https://unece.org/statistics/publications/machine-learning-official-statistics","Calidad, evaluación y paso a producción."],
      ["Naciones Unidas · Fundamental Principles of Official Statistics","https://unstats.un.org/fpos","Confidencialidad, transparencia e independencia profesional."]
    ]
  }
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
}).concat([grupos]);
