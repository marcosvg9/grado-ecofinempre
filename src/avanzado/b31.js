import seminarios from "./seminarios31.js";
const temas=[
  {
    titulo: "Encuestas y muestreo complejo",
    nucleo: "Dos empresas de la misma muestra pueden representar cantidades muy distintas de empresas del país.",
    requiere: "4.03 Probabilidad e inferencia",
    texto: [
      "El diseño de una encuesta identifica población objetivo, marco, unidades y mecanismo de selección. Si la unidad i tiene probabilidad de inclusión πᵢ positiva y conocida, su peso de diseño es dᵢ = 1/πᵢ. Con respuesta completa, el estimador de Horvitz y Thompson del total suma dᵢyᵢ sobre la muestra.",
      "La **estratificación** selecciona muestras separadas en grupos de población. Permite asegurar representación de ramas pequeñas. El muestreo por conglomerados selecciona grupos, como secciones censales, y puede reducir desplazamientos a costa de observar unidades parecidas.",
      "La varianza debe respetar estratos, unidades primarias y etapas. El efecto de diseño compara esa varianza con la del muestreo aleatorio simple de igual tamaño para el mismo estimador o magnitud."
    ],
    caso: "Grandes empresas sobrerrepresentadas",
    pasos: [
      ["Reconstruye el diseño", "Se sortean sin reemplazo 90 de 900 empresas pequeñas y 50 de 100 grandes, con igual probabilidad dentro de cada grupo. Sus medias de empleo son 4 y 40. Estima el empleo total y medio."],
      ["Expande por estrato", "Los pesos son 10 y 2. El total estimado es 90 × 10 × 4 + 50 × 2 × 40 = 7.600 puestos. Al dividir por 1.000 empresas se obtienen 7,6."],
      ["Compara", "La media sin pesos es 2.360/140 ≈ 16,86. Las grandes pesan demasiado. Para calcular la precisión faltan las dispersiones dentro de cada estrato."]
    ],
    errores: [["Usar la fracción de muestreo como peso", "El factor de expansión es su inverso."], ["Suponer observaciones independientes", "Las unidades de un conglomerado pueden compartir perturbaciones."]],
    puente: "Antes de trasladar a la CNTR una tasa de ventas de una encuesta, comprueba los pesos de las ramas y si ha cambiado la composición de la muestra.",
    preguntas: [["¿Qué peso de diseño tiene una empresa incluida con certeza?", "Uno, porque su probabilidad de inclusión es uno."], ["¿Qué indica un efecto de diseño de 1,44?", "La varianza es un 44 % mayor y el error estándar es 1,2 veces el de referencia."]],
    test: [
      ["Una unidad tiene probabilidad de inclusión 0,04. ¿Cuál es su peso inicial?", 1, ["4", "Es el porcentaje de inclusión."], ["25", "1/0,04 = 25."], ["96", "Es el porcentaje excluido."], ["0,04", "Es la probabilidad."]],
      ["Se sortean escuelas y se entrevista a todo su alumnado. ¿Cuál es la unidad primaria?", 3, ["Cada estudiante", "Es la unidad final."], ["Cada aula", "No se sortearon aulas."], ["Cada hogar", "El diseño parte de centros."], ["La escuela", "Es el grupo seleccionado."]]
    ],
    fuentes: [
      ["Statistics Canada · Survey Methods and Practices", "https://www150.statcan.gc.ca/n1/pub/12-587-x/12-587-x2003001-eng.pdf", "Capítulos 6 y 7 sobre diseños y estimación."],
      ["Penn State · STAT 506, Stratified Sampling", "https://online.stat.psu.edu/stat506/Lesson06", "Compara afijación proporcional y de Neyman con el mismo tamaño total. Explica qué cambia si las entrevistas cuestan distinto según el estrato."]
    ]
  },
  {
    titulo: "Calibrado de pesos y estimador GREG",
    nucleo: "Si conocemos cuántas empresas hay de cada tamaño, podemos exigir que la muestra expandida reproduzca esas cifras.",
    requiere: "31.01 Encuestas y muestreo complejo",
    texto: [
      "El **calibrado** busca pesos wᵢ próximos a los pesos iniciales dᵢ sujetos a Σwᵢxᵢ = X, donde X contiene totales auxiliares conocidos. La distancia elegida y los límites admisibles determinan cuánto puede cambiar cada peso.",
      "Llama Y₀ y X₀ a los totales de la variable de interés y de los auxiliares estimados con los pesos de diseño. El estimador de regresión generalizada es GREG = Y₀ + (X − X₀)ᵀβ̂. Las pendientes estimadas valoran la discrepancia auxiliar. Con distancia cuadrática adecuada coincide con el calibrado lineal.",
      "Al usar indicadores de grupos excluyentes, la postestratificación ajusta cada grupo a su tamaño conocido. La precisión mejora si los auxiliares explican la variable de interés. Un grupo vacío con población positiva impide ese ajuste exacto."
    ],
    caso: "Actualizar el peso de dos grupos",
    pasos: [
      ["Compara controles", "Una encuesta expandida representa 600 comercios y 400 talleres. El directorio cuenta 700 y 300. Las medias ponderadas son 5 y 10 empleos. ¿Cómo cambia la estimación al postestratificar?"],
      ["Ajusta los pesos", "Multiplica los pesos de comercios por 700/600 y los de talleres por 300/400. El empleo pasa de 600 × 5 + 400 × 10 = 7.000 a 700 × 5 + 300 × 10 = 6.500."],
      ["Interpreta la corrección", "La corrección es 100 × 5 − 100 × 10 = −500. Si faltan sistemáticamente talleres con mucho empleo, el recuento correcto de talleres puede coexistir con sesgo."]
    ],
    errores: [["Calibrar contra otra población", "Las diferencias de cobertura se trasladan a la estimación."], ["Recortar pesos y dar por cerrado el ajuste", "El recorte puede romper los totales impuestos."]],
    puente: "Al revisar un indicador de la CNTR, compara la estimación con pesos antiguos y nuevos sobre las mismas respuestas para aislar el efecto del calibrado.",
    preguntas: [["¿Qué sucede si X coincide con X₀?", "El término de corrección del GREG es cero."], ["¿Por qué revisar los pesos extremos?", "Unas pocas respuestas pueden dominar el total y aumentar su varianza."]],
    test: [
      ["Un grupo representa 80 unidades y debe representar 100. ¿Por qué factor multiplicas sus pesos?", 2, ["0,80", "Invierte la relación."], ["0,25", "Es el incremento relativo."], ["1,25", "100/80 = 1,25."], ["20,00", "Es la diferencia absoluta."]],
      ["Con una discrepancia auxiliar de 12 y pendiente 3, ¿qué corrección aplica GREG?", 0, ["+36", "Multiplica 12 por 3."], ["+4", "Divide por la pendiente."], ["−36", "Invierte el signo de la discrepancia."], ["+15", "Suma magnitudes con unidades distintas."]]
    ],
    fuentes: [
      ["Statistics Canada · Estimation issues in surveys", "https://www150.statcan.gc.ca/n1/pub/12-206-x/2026001/03-eng.htm", "Estimación por regresión generalizada, calibrado y varianza."],
      ["Lumley · survey para R, calibrate", "https://rdrr.io/cran/survey/man/calibrate.html", "Compara pesos iniciales y calibrados. Verifica los totales auxiliares y examina si los límites de los pesos permiten cumplir las restricciones."]
    ]
  },
  {
    titulo: "Imputación de datos ausentes",
    nucleo: "Una casilla vacía deja abierta la cifra de ventas. Un cero afirma que la empresa no vendió nada.",
    requiere: "31.01 Encuestas y muestreo complejo",
    texto: [
      "La falta de respuesta de una unidad completa suele abordarse ajustando pesos o recuperando información de otras fuentes. Cuando faltan partidas concretas, la **imputación** permite completar registros manteniendo relaciones contables y reglas de validez.",
      "Un donante aporta valores observados de una unidad comparable. Una imputación por razón aplica a la unidad incompleta una relación estimada entre dos variables. En ambos casos interesa que, dadas las variables auxiliares, los informantes orienten bien sobre quienes faltan.",
      "Guarda el dato original, el indicador de imputación y el método. La imputación determinista puede reducir artificialmente la dispersión. Para medir incertidumbre pueden emplearse réplicas que repitan el tratamiento o imputación múltiple con modelos adecuados."
    ],
    caso: "Ventas de una tienda pendiente",
    pasos: [
      ["Define la razón", "Dos tiendas comparables venden 120 y 180 miles de euros con 4 y 6 empleados. Una tercera declara 5 empleados pero omite ventas. Imputa sus ventas mediante la razón de totales."],
      ["Completa el registro", "La razón es (120 + 180)/(4 + 6) = 30 miles por empleado. La tienda recibe 5 × 30 = 150 y el total del grupo asciende a 450 miles."],
      ["Evalúa sensibilidad", "Si las tiendas sin respuesta vendieran un 20 % menos por empleado, la imputación sería 120 y el total 420. El escenario cuantifica la dependencia del supuesto."]
    ],
    errores: [["Imputar una pregunta que no procede", "El filtro del cuestionario puede justificar la ausencia."], ["Sobrescribir el dato recibido", "Se pierde la posibilidad de reconstruir el tratamiento."]],
    puente: "Al comparar dos estimaciones de la CNTR, mide qué parte del indicador inicial procedía de imputaciones y cuánto cambia al llegar las respuestas tardías.",
    preguntas: [["¿Qué comprobar antes de elegir donante?", "Que actividad, tamaño, periodo y reglas de coherencia sean compatibles."], ["¿Qué porcentaje del total inicial se ha imputado?", "150/450 ≈ 33,3 %. Es una proporción de ventas."]],
    test: [
      ["Una empresa confirma que estuvo cerrada todo el mes y no vendió. ¿Cómo registrar las ventas?", 3, ["Media del sector", "Sustituye información observada."], ["Dato pendiente", "La empresa respondió."], ["Ventas del mes previo", "Ignora el cierre."], ["Cero observado", "Es la cifra confirmada."]],
      ["¿Qué riesgo introduce reemplazar ausencias por la misma media de clase?", 1, ["Duplicar la muestra", "El número de registros se mantiene."], ["Reducir la dispersión", "Los sustitutos se concentran en la media."], ["Suprimir los donantes", "Se conservan los informantes."], ["Elevar todos los pesos", "Se modifica el valor imputado."]]
    ],
    fuentes: [
      ["Statistics Canada · Survey Methods and Practices", "https://www150.statcan.gc.ca/n1/pub/12-587-x/12-587-x2003001-eng.pdf", "Tratamiento de la falta de respuesta e imputación durante el procesamiento."],
      ["Van Buuren · Flexible Imputation of Missing Data", "https://stefvanbuuren.name/fimd/sec-nutshell", "Separa la variación dentro de cada imputación de la dispersión de las estimaciones entre imputaciones. Comprueba qué se pierde al conservar una sola."]
    ]
  },
  {
    titulo: "Estimación en áreas pequeñas",
    nucleo: "Una comarca puede aportar suficientes respuestas para el total nacional y muy pocas para estimar bien su propia tasa.",
    requiere: "31.01 Encuestas y muestreo complejo",
    texto: [
      "Un área pequeña es un dominio con información muestral insuficiente para alcanzar la precisión deseada mediante estimación directa. Puede ser una comarca, una ocupación poco frecuente o el cruce entre edad y actividad.",
      "El modelo de **Fay y Herriot** separa la estimación directa yᵢ = θᵢ + eᵢ, con varianza muestral Dᵢ, del valor del área θᵢ = xᵢᵀβ + uᵢ, con varianza entre áreas A para uᵢ. Ambos términos tienen media cero y se suponen independientes entre sí y entre áreas.",
      "Con parámetros conocidos, el predictor lineal combina γᵢyᵢ + (1 − γᵢ)xᵢᵀβ, donde γᵢ = A/(A + Dᵢ). Cuando se estiman los parámetros, la evaluación del error cuadrático medio debe recoger esa incertidumbre adicional."
    ],
    caso: "Una tasa comarcal inestable",
    pasos: [
      ["Pondera las señales", "La tasa directa es del 18 % y el modelo con auxiliares predice un 12 %. Las varianzas en puntos porcentuales al cuadrado son A = 4 y D = 12. Calcula la estimación combinada."],
      ["Aplica la contracción", "El peso directo es 4/16 = 0,25. La combinación da 0,25 × 18 + 0,75 × 12 = 13,5 %."],
      ["Cambia la precisión", "Con D = 4, el peso sube a 0,5 y la estimación al 15 %. Conviene investigar si el modelo omite un cierre empresarial local."]
    ],
    errores: [["Usar el error estándar como D", "La fórmula requiere su cuadrado."], ["Publicar solo el valor suavizado", "El lector necesita una medida de precisión y conocer la dependencia del modelo."]],
    puente: "Si desagregas un indicador de la CNTR por territorios, verifica la coherencia con el total nacional por separado. El modelo por áreas no la impone automáticamente.",
    preguntas: [["¿Qué ocurre si D se acerca a cero con A positiva?", "El peso directo se acerca a uno."], ["¿Qué aporta el registro auxiliar?", "Información comparable entre dominios que puede explicar parte de la heterogeneidad."]],
    test: [
      ["Si A = 9 y D = 1, ¿qué peso recibe la estimación directa?", 0, ["0,90", "9/(9 + 1) = 0,9."], ["0,10", "Es el peso sintético."], ["0,50", "Requeriría varianzas iguales."], ["9,00", "Falta normalizar."]],
      ["¿Qué dato local aumenta la dependencia del modelo si A permanece fija?", 2, ["Una D más pequeña", "Favorece el dato directo."], ["Una tasa directa mayor", "Modifica el nivel."], ["Una D más alta", "Reduce el peso directo."], ["Una predicción más baja", "Modifica el centro de contracción."]]
    ],
    fuentes: [
      ["Statistics Canada · Comparison of unit level and area level small area estimators", "https://www150.statcan.gc.ca/n1/pub/12-001-x/2016001/article/14540/03-eng.htm", "Apartado 3 sobre el modelo de área de Fay y Herriot."],
      ["Molina y Marhuenda · The R Journal, sae", "https://journal.r-project.org/articles/RJ-2015-007/", "Contrasta la estimación directa con la de Fay-Herriot y examina cómo interviene la varianza de muestreo del área en la contracción."]
    ]
  },
  {
    titulo: "Integración de registros administrativos",
    nucleo: "Un alta administrativa, una empresa activa y un establecimiento abierto pueden corresponder a tres recuentos distintos.",
    requiere: "31.01 Encuestas y muestreo complejo",
    texto: [
      "Un registro se crea para gestionar un procedimiento. Para usarlo con fines estadísticos identifica qué hecho origina el alta, quién queda exento, cuándo se comunica una baja y cuál es la unidad registrada. Contrasta cada definición con la población objetivo.",
      "La **integración** exige armonizar periodos, unidades y conceptos antes de combinar importes. Varias cuentas administrativas pueden pertenecer a la misma empresa. A su vez, un grupo empresarial puede consolidar operaciones de varias unidades estadísticas.",
      "Conserva la fecha de extracción y las reglas de prioridad cuando dos fuentes discrepen. Distingue las revisiones retrospectivas del proveedor de los cambios en el procedimiento estadístico. Mide cobertura por rama y tamaño para detectar ausencias concentradas."
    ],
    caso: "Dos directorios de actividad",
    pasos: [
      ["Delimita el universo", "Tras depurar duplicados y armonizar el trimestre, un directorio contiene 900 empresas y otro 750. Comparten 650. ¿Cuántas distintas se observan y cuántas añade el segundo?"],
      ["Calcula la unión", "Se observan 900 + 750 − 650 = 1.000 empresas. El segundo añade 750 − 650 = 100. Solo en el primero aparecen 250."],
      ["Distingue cobertura y unión", "El primer directorio representa el 90 % de la unión. Las empresas ausentes de ambas fuentes siguen sin observarse, así que falta una referencia externa de cobertura."]
    ],
    errores: [["Sumar las dos listas completas", "Se contarían dos veces las empresas comunes."], ["Usar la fecha de declaración como periodo económico", "Puede existir un retraso entre operación y comunicación."]],
    puente: "En un avance de la CNTR, compara registros con el mismo retraso de recepción. Una entrega más completa puede confundirse con crecimiento de la actividad.",
    preguntas: [["¿Qué revisar si aumentan las altas de golpe?", "Cambios en obligaciones de registro, umbrales, plazos y depuración de bajas."], ["¿Cómo tratar dos cuentas de una empresa?", "Verifica su vigencia y agrega solo operaciones distintas dentro de la unidad objetivo."]],
    test: [
      ["Dos fuentes contienen 500 y 400 unidades, con 300 comunes. ¿Cuántas aparecen solo en la primera?", 1, ["100", "Son exclusivas de la segunda."], ["200", "Se restan 300 de 500."], ["600", "Es la unión."], ["900", "Duplica las comunes."]],
      ["¿Qué permite reproducir las cifras disponibles en el avance?", 0, ["La extracción archivada", "Preserva el estado informativo de entonces."], ["La última descarga revisada", "Puede contener rectificaciones posteriores."], ["El nombre del organismo", "No distingue versiones."], ["El número de variables", "No conserva los valores."]]
    ],
    fuentes: [
      ["CEPE de las Naciones Unidas · Using Administrative and Secondary Sources for Official Statistics", "https://unece.org/statistics/mos/using-administrative-and-secondary-sources-official-statistics", "Conceptos, cobertura y tratamiento de fuentes administrativas."],
      ["Eurostat · ESS Handbook for Quality and Metadata Reports", "https://ec.europa.eu/eurostat/documents/3859598/13925930/KS-GQ-21-021-EN-N.pdf", "Distingue cobertura de la fuente y cobertura de la población objetivo. Documenta qué unidades pueden faltar simultáneamente en ambos registros."]
    ]
  },
  {
    titulo: "Enlace de microdatos",
    nucleo: "Enlazar más registros puede recuperar parejas verdaderas y, a la vez, atribuir datos a la unidad equivocada.",
    requiere: "31.05 Integración de registros administrativos",
    texto: [
      "El **enlace determinista** acepta parejas que satisfacen reglas explícitas de coincidencia. El probabilístico pondera la evidencia de concordancias y discrepancias según su frecuencia entre parejas verdaderas y falsas. Un acuerdo poco frecuente por azar suele aportar más evidencia.",
      "La generación de candidatos restringe las comparaciones a grupos plausibles. Si una pareja real queda fuera, el clasificador posterior no puede recuperarla. Evalúa todo el proceso con datos de referencia y revisa casos ambiguos bajo condiciones de acceso controlado.",
      "La precisión mide qué proporción de las parejas aceptadas es correcta. La sensibilidad mide qué proporción de las parejas verdaderas se recupera. Desglosa ambas por grupo, pues los errores pueden concentrarse en unidades que cambian de domicilio o razón social."
    ],
    caso: "Auditoría de enlaces empresariales",
    pasos: [
      ["Construye los recuentos", "En una muestra de validación hay 100 parejas verdaderas. El sistema acepta 90 parejas y acierta en 81. Calcula precisión y sensibilidad."],
      ["Usa dos denominadores", "Hay 9 enlaces falsos y 19 verdaderos omitidos. La precisión es 81/90 = 90 % y la sensibilidad es 81/100 = 81 %."],
      ["Examina el sesgo", "Si las 19 omisiones se concentran en empresas jóvenes, el panel puede infrarrepresentar nuevas actividades. Contrasta resultados por antigüedad antes de fijar el umbral."]
    ],
    errores: [["Llamar precisión a la tasa de enlace", "Saber cuántas unidades enlazan deja abierta la corrección del enlace."], ["Validar solo parejas aceptadas", "Se pierden los verdaderos enlaces omitidos."]],
    puente: "Al construir un panel para un indicador de la CNTR, separa desapariciones económicas de rupturas de identificador. Ambas pueden parecer bajas de actividad.",
    preguntas: [["¿Qué coste tiene exigir coincidencia perfecta?", "Puede excluir parejas verdaderas con errores de captura."], ["¿Por qué comprobar la cardinalidad?", "Una relación de uno a varios puede duplicar importes al unir ficheros."]],
    test: [
      ["De 50 parejas aceptadas, 5 son falsas. ¿Cuál es la precisión?", 2, ["10 %", "Es la proporción falsa."], ["45 %", "Confunde el recuento con la tasa."], ["90 %", "45/50 = 0,9."], ["95 %", "Resta cinco puntos sin dividir."]],
      ["Una regla de candidatos excluye a veinte parejas reales. ¿Qué magnitud limita directamente?", 3, ["El número de columnas", "La estructura sigue intacta."], ["El peso de diseño", "Depende del muestreo."], ["El total de parejas reales", "Su existencia es independiente de la regla."], ["La sensibilidad máxima", "Esas parejas ya no podrán recuperarse."]]
    ],
    fuentes: [
      ["Gobierno del Reino Unido · Quality assessment in data linkage", "https://www.gov.uk/government/publications/joined-up-data-in-government-the-future-of-data-linking-methods/quality-assessment-in-data-linkage", "Errores de enlace, precisión, sensibilidad y sesgo."],
      ["Sariyar y Borg · The RecordLinkage Package, The R Journal", "https://journal.r-project.org/articles/RJ-2010-017/", "Compara la evidencia de un acuerdo en un apellido frecuente y en otro raro. Explica cómo verificarías los pares dudosos."]
    ]
  },
  {
    titulo: "Clasificaciones CNAE y matrices de transición",
    nucleo: "Una rama puede perder empleo en la tabla porque ha cambiado la frontera de su código.",
    requiere: "31.05 Integración de registros administrativos",
    texto: [
      "La **CNAE** clasifica unidades según la actividad económica que realizan. Para determinar la actividad principal de una unidad con varias actividades se sigue la jerarquía de la clasificación, tomando como referencia la contribución al valor añadido o aproximaciones adecuadas.",
      "Las correspondencias entre CNAE-2009 y CNAE-2025 identifican destinos posibles. Cuando un código se divide entre varios, se necesitan datos adicionales para cuantificar el reparto. Un periodo con doble codificación permite estimar esas cuotas manteniendo fija la actividad.",
      "Si las filas de P son códigos antiguos y las columnas nuevos, cada fila suma uno para un reparto exhaustivo. Si e es el vector fila del empleo por códigos antiguos, el vector por códigos nuevos es eP. Para repartir ventas conviene estimar cuotas específicas de ventas."
    ],
    caso: "Un reparto con doble codificación",
    pasos: [
      ["Construye la transición", "Dos ramas ficticias A y B tienen 200 y 100 empleos. A se reparte al 70 % en X y al 30 % en Y. B pasa íntegra a Y. Calcula el empleo en la nueva clasificación."],
      ["Combina orígenes", "X recibe 200 × 0,7 = 140. Y recibe 200 × 0,3 + 100 = 160. El total se conserva en 300."],
      ["Valora la estabilidad", "Si años atrás solo el 20 % de A correspondía a Y, la misma estructura inicial daría 140 en Y. Aplicar una matriz fija habría añadido 20 empleos a esa rama."]
    ],
    errores: [["Repartir a partes iguales por defecto", "La correspondencia indica destinos admisibles, pero falta su peso."], ["Aplicar cuotas de empresas al empleo", "El tamaño medio puede variar entre destinos."]],
    puente: "Para enlazar ramas de la CNTR entre clasificaciones, compara un periodo común doblemente codificado y revisa la continuidad del agregado y de sus componentes.",
    preguntas: [["¿Por qué puede no existir una transformación inversa única?", "Al fusionar dos códigos se pierde su distribución interna."], ["¿Qué conserva una matriz con filas que suman uno?", "El total de una magnitud aditiva sobre la misma población."]],
    test: [
      ["Una clase con ventas de 80 se divide al 25 % y al 75 %. ¿Qué recibe el segundo destino?", 3, ["20", "Es el primero."], ["40", "Supone un reparto uniforme."], ["75", "Confunde porcentaje e importe."], ["60", "80 × 0,75 = 60."]],
      ["¿Qué evidencia permite estimar cuotas de empleo entre códigos?", 2, ["El orden alfabético de las clases", "No informa del tamaño."], ["La fecha de aprobación de la CNAE", "Identifica una versión."], ["Empleo con doble código", "Permite sumar por origen y destino."], ["El número de destinos admitidos", "Solo delimita combinaciones."]]
    ],
    fuentes: [
      ["INE · Notas introductorias de la CNAE-2025", "https://www.ine.es/daco/daco42/clasificaciones/cnae25/notas_introductorias_CNAE_2025.pdf", "Actividad principal, método descendente y tablas de correspondencia."],
      ["Eurostat · NACE, Backcasting", "https://ec.europa.eu/eurostat/web/nace/backcasting", "Compara una correspondencia entre categorías con pesos de reparto estimados. Justifica qué variable conservar al reconstruir la serie histórica."]
    ]
  },
  {
    titulo: "Economía no observada y exhaustividad",
    nucleo: "Antes de añadir producción omitida, comprueba cuánto se ha estimado ya por otra vía.",
    requiere: "10.07 Producción, VAB y PIB",
    texto: [
      "La **economía no observada** reúne actividades dentro de la frontera de producción que escapan a las fuentes básicas. Puede incluir producción oculta, informal, ilegal, para uso final propio o ausente por deficiencias estadísticas. Estas categorías pueden solaparse.",
      "El método del insumo de trabajo compara el empleo u horas que declaran los hogares con los que recogen las fuentes empresariales. Armoniza territorio, actividad, pluriempleo y periodo antes de valorar una diferencia mediante productividad comparable.",
      "Una brecha puede reflejar errores de medida o diferencias conceptuales. Contrasta los ajustes con balances de bienes y servicios y lleva un registro de qué parte ya está incluida en otras estimaciones. Si aplicas producción por hora, aún debes deducir consumos intermedios para obtener VAB."
    ],
    caso: "Horas de trabajo sin cobertura",
    pasos: [
      ["Delimita la brecha", "Tras armonizar fuentes, los hogares aportan 12.000 horas y las empresas 10.000. Otro ajuste ya cubre 500 de las horas de diferencia. Estima el VAB adicional a 18 euros de VAB por hora."],
      ["Evita solapamientos", "Las horas pendientes son 12.000 − 10.000 − 500 = 1.500. El ajuste asciende a 1.500 × 18 = 27.000 euros."],
      ["Da un intervalo de escenarios", "Con productividades de 15 a 21 euros, el ajuste iría de 22.500 a 31.500 euros. El rango refleja supuestos de productividad y carece de una probabilidad de cobertura asignada."]
    ],
    errores: [["Identificar toda brecha con fraude", "También puede deberse a diferencias de cobertura o clasificación."], ["Descontar insumos dos veces", "El VAB por hora ya recoge la deducción de consumos intermedios."]],
    puente: "Al distribuir un ajuste anual entre trimestres de la CNTR, documenta el indicador elegido y comprueba que las cuatro estimaciones corrientes recuperan el total anual.",
    preguntas: [["¿Por qué trabajar con horas en vez de personas?", "Permiten comparar jornadas parciales y completas y sumar varios empleos."], ["¿Qué información reduce el riesgo de doble cómputo?", "Un inventario de ajustes por actividad, fuente y población ya cubierta."]],
    test: [
      ["Faltan 100 horas con producción de 30 e insumos de 12 euros por hora. ¿Qué VAB falta?", 0, ["1.800 euros", "100 × (30 − 12)."], ["3.000 euros", "Es la producción."], ["1.200 euros", "Son los insumos."], ["4.200 euros", "Suma producción e insumos."]],
      ["¿Qué conviene hacer antes de comparar empleo de hogares y empresas?", 1, ["Aplicar una productividad media", "Primero hay que delimitar la brecha."], ["Armonizar cobertura", "Ambas fuentes deben referirse al mismo ámbito."], ["Sumar los dos recuentos", "Muchas unidades están en ambos."], ["Excluir todo el tiempo parcial", "Eliminaría trabajo productivo."]]
    ],
    fuentes: [
      ["OCDE y otros · Measuring the Non-Observed Economy. A Handbook", "https://www.oecd.org/content/dam/oecd/en/publications/reports/2002/05/measuring-the-non-observed-economy-a-handbook_g1ghge7e/9789264175358-en.pdf", "Capítulo 5 sobre métodos indirectos y ajustes de exhaustividad."],
      ["Naciones Unidas · SCN 2025, exhaustividad y economía no observada", "https://unstats.un.org/unsd/nationalaccount/docs/2025_SNA_Pre-edit.pdf", "Busca el apartado sobre economía no observada. Separa producción omitida, diferencias de cobertura y actividad ya imputada antes de ampliar el VAB."]
    ]
  },
  {
    titulo: "Calidad estadística y análisis de revisiones",
    nucleo: "Una revisión media de cero puede ocultar cambios grandes que se compensan.",
    requiere: "10.10 Cuentas trimestrales, revisiones y datos en tiempo real",
    texto: [
      "Publicar pronto aumenta la utilidad coyuntural, aunque parte de las fuentes llegue después. La calidad también abarca precisión, coherencia, comparabilidad y accesibilidad. Una revisión puede proceder de nuevas respuestas, de una actualización estacional o de cambios metodológicos.",
      "Un **triángulo de revisiones** organiza las estimaciones por periodo de referencia y edición de publicación. Para comparar avances con estimaciones posteriores fija el mismo horizonte para todos los trimestres y conserva la definición de la tasa.",
      "Define rₜ como tasa posterior menos tasa inicial. La revisión media resume la dirección y la media de |rₜ| mide la magnitud habitual sin compensar signos. Una edición posterior sigue siendo una estimación, de modo que estas medidas describen estabilidad entre publicaciones."
    ],
    caso: "Tres avances del PIB",
    pasos: [
      ["Ordena las ediciones", "Los avances de tres trimestres muestran tasas intertrimestrales del 0,3 %, 0,6 % y 0,2 %. Un año después de cada avance se publican 0,5 %, 0,4 % y 0,2 %. Calcula ambas revisiones medias."],
      ["Conserva el signo", "Las revisiones son +0,2, −0,2 y 0 puntos porcentuales. Su media es cero. La media absoluta es (0,2 + 0,2 + 0)/3 ≈ 0,13 puntos."],
      ["Delimita la conclusión", "Tres trimestres permiten ver la compensación de signos. Para estudiar un sesgo persistente, amplía el periodo y separa revisiones extraordinarias de las ordinarias."]
    ],
    errores: [["Combinar horizontes distintos", "Un trimestre antiguo puede acumular muchas más revisiones."], ["Medir en porcentajes una resta de tasas", "La diferencia directa se expresa en puntos porcentuales."]],
    puente: "Archiva cada avance de la CNTR con su fecha. Para evaluar una previsión en tiempo real, reconstruye solo la información disponible cuando se formuló.",
    preguntas: [["¿Qué indica una revisión media positiva con esta convención?", "Las tasas posteriores superan en promedio a las iniciales."], ["¿Por qué separar una revisión de referencia?", "Puede cambiar simultáneamente métodos y niveles de toda la serie."]],
    test: [
      ["Una tasa pasa de −0,4 % a −0,1 %. ¿Qué revisión registra?", 1, ["−0,3 puntos", "Invierte el orden."], ["+0,3 puntos", "−0,1 − (−0,4) = 0,3."], ["−0,5 puntos", "Suma las tasas."], ["+0,1 puntos", "Usa solo el último valor absoluto."]],
      ["¿Qué medida evita que dos revisiones de signo contrario se compensen?", 2, ["La media de tasas iniciales", "Omite los cambios."], ["El promedio de diferencias", "Conserva los signos."], ["La media absoluta de revisiones", "Toma el valor absoluto antes de promediar."], ["La diferencia entre medias de ambas ediciones", "Equivale a la revisión media con signo."]]
    ],
    fuentes: [["Eurostat · Data revisions. National accounts", "https://ec.europa.eu/eurostat/en/web/national-accounts/database/data-revisions", "Triángulos de revisiones del crecimiento del PIB."], ["Eurostat · Data revision policy", "https://ec.europa.eu/eurostat/en/web/main/data/data-revision-policy", "Tipos de revisión y política de difusión."]]
  },
  {
    titulo: "Secreto estadístico y control de la divulgación",
    nucleo: "Ocultar una cifra en una tabla sirve de poco si se puede deducir restando las demás del total.",
    requiere: "31.05 Integración de registros administrativos",
    texto: [
      "El secreto estadístico protege la información confidencial de las unidades informantes. Al preparar la difusión se evalúa si una persona o empresa puede ser identificada o si se puede inferir un atributo confidencial mediante combinaciones de datos publicados.",
      "En tablas de magnitudes, pocas unidades o una aportación dominante pueden hacer sensible una celda. La **supresión primaria** oculta esa celda. La complementaria retira otras cifras para evitar su reconstrucción mediante sumas, subtotales o tablas relacionadas.",
      "También cabe agrupar categorías o perturbar los datos. Valora la pérdida de utilidad para el análisis y audita la publicación conjunta de tablas y ediciones. En microdatos hay que considerar combinaciones de atributos indirectamente identificativos y condiciones de acceso."
    ],
    caso: "Auditar una tabla ficticia",
    pasos: [
      ["Detecta el problema", "Una tabla simulada publica ventas totales de 100 y dos categorías de 55 y 40. La tercera, sensible, aparece en blanco. ¿Está protegida?"],
      ["Comprueba la resta", "El valor queda determinado por 100 − 55 − 40 = 5. Si se oculta también el 40, las dos celdas ocultas suman 45 y esta fila aislada deja de fijar cada importe."],
      ["Revisa el conjunto", "Comprueba si otros márgenes o tablas restringen en exceso los valores posibles. El número de celdas ocultas por sí solo no garantiza protección suficiente."]
    ],
    errores: [["Borrar únicamente los nombres", "Otros atributos combinados pueden identificar una unidad."], ["Publicar el blanco como cero", "Altera los cálculos del usuario y confunde protección con ausencia de actividad."]],
    puente: "Antes de divulgar un desglose adicional de la CNTR, evalúa si su cruce con totales y ramas previamente publicados revela aportaciones confidenciales.",
    preguntas: [["¿Por qué puede ser sensible una celda con muchas empresas?", "Una sola puede aportar casi todo su importe."], ["¿Qué coste tiene agrupar categorías?", "Reduce detalle y puede ocultar diferencias entre actividades."]],
    test: [
      ["¿Qué finalidad tiene la supresión complementaria?", 2, ["Imputar importes ausentes", "La cifra original se conserva internamente."], ["Cambiar los pesos muestrales", "Se actúa en la difusión."], ["Evitar deducciones", "Protege la celda sensible frente a relaciones contables."], ["Aumentar el tamaño de muestra", "La muestra permanece igual."]],
      ["¿Qué riesgo surge al combinar tablas que por separado parecen seguras?", 3, ["Sesgo de no respuesta", "Surge durante la recogida."], ["Error de selección muestral", "Procede del diseño o su ejecución."], ["Error de codificación", "Se produce al clasificar registros."], ["Divulgación por cruce", "Los márgenes comunes pueden revelar información."]]
    ],
    fuentes: [["Eurostat · Statistical Disclosure Control", "https://cros.ec.europa.eu/book-page/statistical-disclosure-control", "Riesgo de divulgación en tablas y microdatos."], ["Statistics Canada · G-Confid", "https://www150.statcan.gc.ca/n1/en/catalogue/10H0109", "Supresión de celdas sensibles y complementarias."]]
  },
  {
    titulo: "El modelo de proceso estadístico GSBPM",
    nucleo: "Para explicar una revisión conviene localizar la operación que cambió y saber qué productos dependen de ella.",
    requiere: "31.09 Calidad estadística y análisis de revisiones",
    texto: [
      "El **GSBPM** proporciona un vocabulario común para describir la producción estadística. Sus ocho fases son especificar necesidades, diseñar, construir, recoger, procesar, analizar, difundir y evaluar. Los subprocesos permiten situar tareas como la integración, el cálculo de agregados o la validación de resultados.",
      "Las fases admiten iteraciones y trabajo en paralelo. Una incoherencia detectada en el análisis puede exigir volver al procesamiento o aclarar la fuente recibida. En una operación periódica cabe reutilizar lo construido y revisar el diseño cuando cambian los requisitos.",
      "La gestión de calidad y de metadatos atraviesa el proceso. Para cada actividad registra entradas, responsable, versión, controles y salida. Así se puede determinar qué resultados deben regenerarse cuando cambia una fuente."
    ],
    caso: "Una entrega que retrasa la publicación",
    pasos: [
      ["Traza las dependencias", "Dos fuentes se recogen en paralelo durante 3 y 5 días. Procesarlas juntas requiere 2 días y después analizarlas requiere 1. ¿Cuándo termina el análisis y cuánto se gana reduciendo la segunda recogida a 4 días?"],
      ["Calcula la duración", "El análisis termina tras máx(3, 5) + 2 + 1 = 8 días. Con la mejora se necesitan máx(3, 4) + 2 + 1 = 7 días."],
      ["Revisa el supuesto", "Se gana un día si las fases posteriores arrancan de inmediato y no hay reprocesamiento. El GSBPM clasifica las tareas y el calendario concreto fija sus dependencias."]
    ],
    errores: [["Forzar una ejecución lineal", "Los controles pueden devolver el trabajo a una fase previa."], ["Reservar toda la calidad para la evaluación", "Detectar un error de formato al recibir la fuente evita propagarlo."]],
    puente: "Para cada edición de la CNTR, vincula las entradas recibidas, las transformaciones y los controles de coherencia con las tablas difundidas y su posterior evaluación.",
    preguntas: [["¿Dónde situarías la imputación de partidas?", "En procesamiento, una vez comprobados los registros."], ["¿Qué conservar al repetir un cálculo?", "La versión anterior, la causa del cambio y las nuevas entradas y salidas."]],
    test: [
      ["¿En qué fase se acuerdan las necesidades de los usuarios?", 3, ["En difusión", "Se entregan los resultados."], ["Al procesar los registros", "Se transforman los datos."], ["En recogida", "Se reciben las fuentes."], ["En especificación", "Se delimitan los objetivos."]],
      ["¿Qué actividad atraviesa varias fases?", 0, ["Gestionar metadatos", "Las definiciones y versiones acompañan a los datos."], ["Enviar el cuestionario", "Es una tarea de recogida."], ["Imputar partidas omitidas", "Pertenece al procesamiento."], ["Publicar la tabla final", "Forma parte de la difusión."]]
    ],
    fuentes: [
      ["CEPE de las Naciones Unidas · Generic Statistical Business Process Model, versión 5.2", "https://unece.org/sites/default/files/2025-07/GSBPM%20v5.2%20%28CES%20endorsed%29.pdf", "Sección IV, fases, subprocesos y actividades transversales."],
      ["Naciones Unidas · National Quality Assurance Frameworks Manual", "https://unstats.un.org/unsd/methodology/dataquality/un-nqaf-manual/", "Asigna a cada fase crítica un control, una persona responsable y una evidencia de que el control se ejecutó antes de difundir."]
    ]
  },
  {
    titulo: "Modernización de la producción estadística mediante IA",
    nucleo: "Un clasificador puede acertar casi todos los registros y equivocarse precisamente en las empresas que más pesan en el agregado.",
    requiere: "31.11 El modelo de proceso estadístico GSBPM",
    texto: [
      "La inteligencia artificial puede proponer códigos de actividad a partir de descripciones, priorizar revisiones o detectar anomalías. Define la decisión que se automatiza, el criterio de derivación a revisión humana y una referencia sencilla con la que comparar el modelo.",
      "Separa entrenamiento, selección del umbral y evaluación final. Reserva periodos posteriores para comprobar la generalización temporal y evita que registros duplicados filtren información entre conjuntos. Mide los errores por clase y su impacto en los agregados ponderados.",
      "En producción, vigila cambios del vocabulario, de las clases y de la calidad de las predicciones. Conserva versiones de datos, modelo y reglas, audita una muestra de aceptaciones automáticas y prepara un procedimiento de reversión. El acceso a los datos debe respetar la confidencialidad."
    ],
    caso: "Clasificación automática de actividad",
    pasos: [
      ["Mide la cobertura", "De 1.000 descripciones, el modelo acepta automáticamente 800 y deriva 200. Al auditar todas las automáticas se detectan 16 errores. Calcula la cobertura automática, el acierto en ese grupo y la carga manual inicial."],
      ["Separa las métricas", "La cobertura es 800/1.000 = 80 %. El acierto automático es 784/800 = 98 %. Se deriva el 20 % a revisión, sin contar el trabajo extraordinario de auditoría."],
      ["Contrasta el agregado", "Si una empresa mal clasificada aporta el 15 % de las ventas de una rama, revisa el efecto en esa rama. Para medir el acierto global faltan los resultados de la vía manual."]
    ],
    errores: [["Elegir el umbral sobre el conjunto final", "La evaluación queda condicionada por las decisiones de ajuste."], ["Auditar únicamente rechazos", "Los errores aceptados quedan invisibles."]],
    puente: "Antes de incorporar códigos automáticos a un indicador de la CNTR, ejecuta ambos procesos en paralelo y compara tasas y contribuciones por rama sobre idénticos registros.",
    preguntas: [["¿Qué señal justificaría revisar el modelo?", "Por ejemplo, una caída sostenida del acierto auditado en descripciones nuevas."], ["¿Por qué guardar la regla de derivación?", "El mismo modelo produce mezclas distintas de decisiones automáticas y humanas según el umbral."]],
    test: [
      ["Se aceptan 600 de 1.200 casos y se aciertan 570. ¿Cuál es la cobertura automática?", 0, ["50 %", "600/1.200 = 0,5."], ["95 %", "Es el acierto condicionado."], ["47,5 %", "Es la fracción correcta automática sobre el total."], ["5 %", "Es el error entre aceptados."]],
      ["¿Qué prueba detecta mejor una pérdida de calidad por vocabulario nuevo?", 1, ["Repetir el entrenamiento original", "Mantiene el vocabulario antiguo."], ["Auditar casos recientes", "Contrasta predicciones actuales con etiquetas revisadas."], ["Contar parámetros del modelo", "El tamaño del modelo puede mantenerse aunque cambie la calidad."], ["Duplicar ejemplos ya evaluados", "Repite la información antigua."]]
    ],
    fuentes: [
      ["CEPE de las Naciones Unidas · Machine Learning for Official Statistics", "https://unece.org/sites/default/files/2022-09/ECECESSTAT20216.pdf", "Aplicaciones de clasificación y marco de calidad para algoritmos estadísticos."],
      ["Scikit-learn · Post-tuning the decision threshold for cost-sensitive learning", "https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html", "Separa entrenamiento y elección del umbral. Compara los costes de omitir un error y revisar una observación correcta con capacidad limitada."]
    ]
  }
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
});
