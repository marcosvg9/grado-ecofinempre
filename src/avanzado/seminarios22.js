import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto from "./proyecto22.js";
import {fuentes22} from "./prevision22.js";

export default [
{
  titulo:"De los grupos a la predicción de contratación",
  objetivo:"Comprobar con una muestra independiente si segmentar empresas mejora las probabilidades de contratación.",
  modelo:[
    "Una partición puede ser muy compacta y resultar inútil para anticipar altas. Para darle uso predictivo, estima en entrenamiento la proporción de empresas que contratan en cada grupo y asígnala a cada nuevo miembro. Congela los centros, la escala y las tasas antes de abrir la muestra de evaluación.",
    "Para una etiqueta binaria y y una probabilidad p, la pérdida de Brier es (y − p)². Si la frecuencia observada en un grupo es r, su media se descompone en r(1 − r) + (p − r)². El primer término es la dispersión de las etiquetas y el segundo mide el desajuste de la probabilidad común.",
    "Al agregar grupos pondera por su tamaño de evaluación. Un grupo diminuto con tasa histórica del 100 % puede necesitar suavizado hacia la media general. Elige la intensidad de ese ajuste dentro del entrenamiento."
  ],
  aplicacion:"¿Conviene conservar la segmentación?",
  analisis:[
    ["Forma los grupos","Con 100 empresas pequeñas y 20 grandes, fija los centros usando solo información disponible al cierre."],
    ["Abre las etiquetas","En una nueva cohorte, si contratan 4 de 10 y habías asignado 0,7, la pérdida media es 0,24 + 0,09 = 0,33."],
    ["Compara con una regla sencilla","Una tasa histórica común de 0,5 obtiene 0,25 en esa cohorte. Repite el contraste en el resto de grupos antes de descartar el modelo."]
  ],
  casos:taller(["Bien calibrado","Exceso de confianza","Cambio de ciclo"],[[8,80],[6,90],[2,70]],(n,p)=>[
    `De diez empresas del mismo grupo contratan ${n}. A todas se les asignó un ${p} %. Calcula la pérdida media de Brier y su exceso sobre la referencia fija del 50 %.`,
    ["Brier medio",(n/10)*(1-n/10)+(p/100-n/10)**2,"Separa los aciertos positivos de los negativos."],
    ["Exceso de pérdida",(n/10)*(1-n/10)+(p/100-n/10)**2-.25,"Resta la pérdida de la referencia."],
    "Un pronóstico de 0,5 pierde 0,25 con cualquier etiqueta.",
    `Promedia ${n} errores cuadrados de (1 − ${fmt(p/100)}) y ${10-n} de (0 − ${fmt(p/100)}).`,
    "Un exceso negativo favorece al grupo. Una tasa alta puede ser demasiado optimista incluso si contrata la mayoría."
  ]),
  preguntas:[
    ["¿Cómo asignas una empresa nueva sin conocer sus altas?","Transformo sus variables con la escala aprendida y busco el centro más cercano. Uso después la tasa histórica de ese grupo."],
    ["¿Qué oculta un Brier agregado estable?","La mejora de un grupo puede compensar el deterioro de otro. Desglosaría tamaños, tasas y errores por estrato."]
  ],
  test:[
    ["¿Qué minimiza la pérdida cuadrática media dentro de un grupo binario?",2,["La etiqueta mayoritaria","Minimiza el error de clasificación 0–1."],["La mayor distancia al centro","Describe la geometría del grupo."],["La frecuencia de unos","La media minimiza la pérdida cuadrática."],["La mediana de la plantilla","Es otra variable."]],
    ["Si todos reciben p = 0,8 y nadie contrata, ¿cuál es el Brier?",0,["0,64","Cada residuo es −0,8."],["0,04","Correspondería a que todos contratasen."],["0,80","Falta elevar al cuadrado."],["0,16","Es la varianza Bernoulli supuesta."]]
  ]
},
{
  titulo:"Umbral de selección y contracción simultánea",
  objetivo:"Derivar una actualización de Elastic Net y distinguir la anulación de un coeficiente de su contracción.",
  modelo:[
    "Aísla un predictor centrado con suma de cuadrados uno y resta del objetivo la contribución de los demás. Llama z al producto escalar del predictor con ese residuo parcial. Con la convención del desarrollo, el coste relevante es (b − z)² + λ(1 − α)b² + λα|b|.",
    "Para b positivo iguala la derivada a cero y comprueba el signo. Para b negativo cambia el signo de la derivada del valor absoluto. Entre ambos casos, cuando |z| ≤ λα/2, las pendientes laterales en cero encierran al cero.",
    "Resulta b = signo(z) × máximo(|z| − λα/2, 0) / [1 + λ(1 − α)]. Si los predictores están correlacionados, recalcula el residuo parcial al recorrer las coordenadas y repite hasta converger. Las bibliotecas que dividen la pérdida por 2n usan otra escala de λ."
  ],
  aplicacion:"Dos señales de empleo casi duplicadas",
  analisis:[
    ["Normaliza dentro del corte","Centra afiliaciones y horas en cada muestra de entrenamiento. Guarda los parámetros para transformar el mes siguiente."],
    ["Actualiza una coordenada","Con z = 3, λ = 4 y α = 0,5, el umbral vale 1 y el divisor 3. La pendiente queda en 2/3."],
    ["Evalúa estabilidad","Repite con datos revisados. Compara tanto el conjunto de entradas activas como el error fuera de muestra. Dos sustitutos cercanos pueden intercambiarse sin variar el pronóstico."]
  ],
  casos:taller(["Señal positiva","Señal débil","Señal inversa"],[[5,4],[.4,2],[-4,6]],(z,l)=>[
    `Usa suma de cuadrados unitaria, z = ${fmt(z)}, λ = ${l} y α = 0,5. Calcula el umbral y la nueva pendiente. Como coste usa la suma de cuadrados sin dividir por n.`,
    ["Umbral",l/4,"Divide λα entre dos."],["Pendiente",Math.sign(z)*Math.max(0,Math.abs(z)-l/4)/(1+l/2),"Recupera el signo tras truncar y dividir."],
    "La parte cuadrática solo modifica el divisor en esta actualización.",
    `Resta ${fmt(l/4)} a ${fmt(Math.abs(z))} y trunca el resultado en cero.`,
    `Divide la magnitud restante por ${1+l/2} y conserva el signo de z cuando siga activa.`
  ]),
  preguntas:[
    ["¿Por qué aparece un dos en el umbral?","La derivada de la suma de cuadrados aporta un factor dos que no acompaña al término absoluto."],
    ["¿Qué cambia al duplicar toda la muestra sin modificar λ en el coste sin normalizar?","Se duplica la pérdida de ajuste y la penalización relativa se reduce a la mitad."]
  ],
  test:[
    ["Con λ = 6 y α = 1, ¿qué z queda anulado bajo esta convención?",1,["−4","Su magnitud supera tres."],["−2","Está dentro del umbral."],["3,5","Queda una pendiente positiva."],["6","Coincide con λ, no con el umbral."]],
    ["Al actualizar un predictor correlacionado, ¿qué se proyecta sobre él?",3,["El vector de unos","No recoge el objetivo."],["Solo el otro predictor","Falta la respuesta."],["El error del conjunto de prueba","Introduciría información reservada."],["El residuo parcial","Retira las demás contribuciones."]]
  ]
},
{
  titulo:"El límite de diversificar árboles",
  objetivo:"Cuantificar cuánto riesgo de estimación permanece cuando las predicciones se mueven juntas.",
  modelo:[
    "Considera un punto fijo y repite el muestreo y la construcción del bosque. Supón B predicciones intercambiables con varianza v y correlación común ρ. La varianza de su media suma B varianzas y B(B − 1) covarianzas ordenadas y divide por B².",
    "El resultado es v[ρ + (1 − ρ)/B]. Con correlación positiva queda un suelo ρv incluso al aumentar indefinidamente el número de árboles. Si todos usan la misma señal dominante, añadir árboles puede aportar muy poco.",
    "La aleatorización de variables también puede empeorar cada árbol. Compara el error de predicción completo, que incluye sesgo y ruido. Una evaluación fuera de bolsa puede mezclar meses de la misma empresa y resultar optimista al predecir empresas nuevas."
  ],
  aplicacion:"Predecir ventas de tiendas nuevas",
  analisis:[
    ["Define la unidad que quedará fuera","Reserva establecimientos completos. Compartir la misma tienda entre ambos conjuntos facilita reconocer su nivel de ventas."],
    ["Calcula el suelo","Si v = 25 y ρ = 0,4, incluso una media de muchísimos árboles conserva varianza 10. Con 15 árboles llega a 11."],
    ["Compara políticas","Ensaya subconjuntos de variables más pequeños y controla el cambio de error por tamaño de comercio antes de ampliar el bosque."]
  ],
  casos:taller(["Señales diversas","Señal dominante","Árboles idénticos"],[[10,.1],[50,.7],[100,1]],(b,r)=>[
    `Cada árbol tiene varianza 100 en unidades cuadradas y correlación común ${fmt(r)}. Calcula la varianza del pronóstico agregado de ${b} árboles y su límite al crecer B.`,
    ["Varianza de la media",100*(r+(1-r)/b),"Incluye los pares de árboles diferentes."],["Varianza límite",100*r,"Solo se anula la parte que divide por B."],
    "Separa la parte común y la diversificable.",
    `El componente común vale ${fmt(100*r)}. La aportación restante es ${fmt(100*(1-r))} dividida por ${b}.`,
    "La expresión describe la variabilidad del ajuste. El error irreducible de las ventas futuras seguiría presente."
  ]),
  preguntas:[
    ["¿Cómo acercarías la evaluación al despliegue en una provincia nueva?","Reservaría provincias enteras y comprobaría si las covariables de la nueva zona están representadas."],
    ["¿Basta reducir la correlación para elegir el bosque?","También pueden cambiar el sesgo y la varianza individual. Compararía la pérdida final en idénticas particiones."]
  ],
  test:[
    ["¿Cuántas covarianzas fuera de la diagonal suma una matriz de cuatro árboles contando ambos órdenes?",3,["Cuatro","Es la diagonal."],["Seis","Solo cuenta un triángulo."],["Dieciséis","Incluye la diagonal."],["Doce","Cuatro por tres."]],
    ["Si ρ es cero y B se duplica con igual v, ¿qué sucede con la varianza de la media?",1,["Queda igual","Eso ocurre con correlación uno."],["Cae a la mitad","Es v dividida por B."],["Cae a una cuarta parte","La suma de varianzas también crece."],["Se anula exactamente","B sigue siendo finito."]]
  ]
},
{
  titulo:"La curvatura que decide el peso de una hoja",
  objetivo:"Calcular una actualización de segundo orden y determinar cuándo merece la pena dividir una hoja.",
  modelo:[
    "Alrededor de la predicción actual aproxima la pérdida por su desarrollo de Taylor de segundo orden. En una hoja de peso w suma las primeras derivadas G y las segundas H. Con penalización cuadrática λw²/2, el incremento aproximado es Gw + (H + λ)w²/2.",
    "Si H + λ es positivo, el mínimo se alcanza en −G/(H + λ). La reducción bruta es G²/[2(H + λ)]. Con pérdida logística y puntuación en logaritmo de odds, las derivadas por fila son p − y y p(1 − p). Una probabilidad extrema aporta poca curvatura.",
    "Para valorar una división suma las reducciones de las dos hijas, resta la del padre y descuenta el coste de una hoja adicional. Después de elegir la estructura, la tasa de aprendizaje amortigua el peso que entra en el predictor."
  ],
  aplicacion:"¿Separar dos tipos de impago?",
  analisis:[
    ["Obtén los estadísticos","Con G de −6 y 6, H de 2 en cada hija y λ = 1, ambas reducciones son 36/6 = 6."],
    ["Descuenta el padre","Los gradientes opuestos se compensan en la raíz y su reducción vale cero. Si la hoja adicional cuesta 9, la ganancia es 3."],
    ["Comprueba la generalización","Una mejora aproximada en entrenamiento puede concentrarse en una cohorte. Selecciona las rondas en promociones de crédito posteriores."]
  ],
  casos:taller(["Infrapredicción","Sobrepredicción","Gradiente nulo"],[[-8,2],[6,4],[0,1]],(g,h)=>[
    `Una hoja tiene G = ${g}, H = ${h} y λ = 2. Calcula el peso óptimo y la reducción bruta antes de costes fijos y de amortiguar la actualización.`,
    ["Peso de la hoja",-g/(h+2),"Avanza en dirección opuesta al gradiente."],["Reducción",g*g/(2*(h+2)),"Usa el cuadrado de la suma de gradientes."],
    "Deriva el coste cuadrático respecto de w.",
    `La curvatura regularizada es ${h+2}. Divide el gradiente cambiado de signo por esa cifra.`,
    "Al sustituir el óptimo en el coste, la reducción equivale a −G por el peso óptimo dividido entre dos."
  ]),
  preguntas:[
    ["¿Qué evita λ cuando H es muy pequeña?","Estabiliza el denominador y limita el tamaño del paso si el gradiente sigue siendo apreciable."],
    ["¿Cuándo pierde una división con hijas que mejoran la pérdida?","Cuando la suma de ambas mejoras no supera lo ya conseguido por el padre más el coste adicional."]
  ],
  test:[
    ["Con p = 0,5 e y = 1, ¿qué gradiente logístico corresponde a la puntuación?",0,["−0,5","Es p menos y."],["0,25","Es la curvatura."],["0,5","Es el gradiente con signo opuesto."],["−1,0","Omite la probabilidad."]],
    ["Si las hijas ahorran 8 y 5, el padre 10 y la división cuesta 4, ¿cuál es la ganancia?",2,["13","Falta descontar la alternativa."],["3","Falta el coste adicional."],["−1","Trece menos diez menos cuatro."],["9","Falta restar el padre."]]
  ]
},
{
  titulo:"Retropropagación en una red con umbral",
  objetivo:"Seguir el gradiente desde un error de demanda hasta el peso de entrada y detectar neuronas inactivas.",
  modelo:[
    "Sea z = wx + b y h = máximo(0, z). Una salida lineal p = vh + c produce pérdida (p − y)²/2. Al derivar respecto de w, el error de salida atraviesa el peso v, la derivada de la activación y la entrada x.",
    "Con z positivo, el gradiente es (p − y)vx. Con z negativo la unidad bloquea esa ruta. En z = 0 adoptamos derivada cero como convención de cálculo. La derivada respecto a v es (p − y)h y la de c es p − y.",
    "Calcula todos los gradientes con los parámetros anteriores al paso. Si modificas primero v y empleas su valor nuevo para actualizar w, dejas de evaluar el gradiente en un único punto. Una unidad inactiva para un ejemplo puede seguir aprendiendo de otros."
  ],
  aplicacion:"Auditoría de una actualización manual",
  analisis:[
    ["Propaga hacia delante","Con x = 2, w = 1, b = −1, v = 3 y c = 0 se obtiene h = 1 y p = 3."],
    ["Propaga hacia atrás","Para y = 5, el error es −2 y el gradiente de w vale −12. Una tasa de 0,01 llevaría w a 1,12."],
    ["Verifica por diferencias","Perturba solo w en ±0,001 y divide la diferencia de pérdidas por 0,002. Si el intervalo evita el umbral debe aproximar −12."]
  ],
  casos:taller(["Activación","Exceso de demanda prevista","Unidad inactiva"],[[3,6],[4,2],[1,8]],(x,y)=>{
    const p=2*Math.max(x-2,0),g=x>2?(p-y)*2*x:0;
    return [`Para x = ${x} e y = ${y}, usa p = 2 máximo(0, wx − 2), w inicial 1 y pérdida (p − y)²/2. Actualiza solo w con tasa 0,01.`,
      ["Gradiente de w",g,"Incluye la derivada de la activación."],["Nuevo peso",1-.01*g,"Resta el producto de tasa y gradiente al valor inicial."],
      "Comprueba primero si wx supera dos.",
      `La predicción vale ${p} y el error firmado es ${p-y}.`,
      x>2?`La ruta está activa. Multiplica el error por 2 y por ${x} antes del paso de descenso.`:"Aunque haya error, la salida local es constante respecto de w y su gradiente se anula."];
  }),
  preguntas:[
    ["¿Por qué comprobar el gradiente lejos del umbral?","Una diferencia centrada que cruce el quiebro combina pendientes de dos regiones."],
    ["¿Qué parámetro aún recibe señal si h vale cero y hay error?","El sesgo de salida c, puesto que la predicción cambia una unidad por cada unidad de c."]
  ],
  test:[
    ["Si h = 3 y el residuo p − y vale 2, ¿cuánto vale la derivada respecto de v?",2,["Dos","Es la derivada respecto de c."],["Tres","Es la activación."],["Seis","Multiplica residuo por activación."],["Doce","La mitad de la pérdida cancela el dos."]],
    ["¿Qué conserva una actualización simultánea?",1,["El valor de la pérdida","El entrenamiento pretende cambiarlo."],["Un punto de derivación común","Las derivadas usan los pesos previos."],["Todas las activaciones positivas","Pueden cruzar un umbral."],["La escala original de cada peso","Los pesos cambian."]]
  ]
},
{
  titulo:"Máscara causal, temperatura y evidencia",
  objetivo:"Reconstruir una lectura por atención y separar el peso interno de una prueba documental.",
  modelo:[
    "Cada consulta se compara con las claves mediante productos escalares divididos por la raíz de la dimensión de la clave. En un decodificador causal, las posiciones futuras reciben puntuación menos infinito antes de normalizar. Así quedan fuera del denominador.",
    "Con dos puntuaciones permitidas s₁ y s₂ y temperatura experimental T positiva, el peso de la segunda es 1/[1 + exp((s₁ − s₂)/T)]. El contexto combina los vectores de valor con esos pesos. Restar el máximo a todas las puntuaciones estabiliza las exponenciales y conserva las razones.",
    "Aquí variamos la temperatura de la atención para estudiar su sensibilidad. En generación suele variarse la temperatura sobre las puntuaciones del vocabulario de salida. Son operaciones en etapas distintas. Ni una concentración alta ni una frase fluida verifican una cifra."
  ],
  aplicacion:"Leer dos ediciones de un indicador",
  analisis:[
    ["Ordena los documentos","Si la revisión de junio se incorpora al contexto antes de preguntar por abril, la máscara por posición puede permitir verla. Filtra por fecha de disponibilidad antes de crear la secuencia."],
    ["Interpreta la mezcla","Con valores 2 y 8 y pesos 0,25 y 0,75, el contexto escalar vale 6,5. Es una representación interna."],
    ["Exige evidencia","Solicita edición, tabla, serie y unidad. Comprueba el dato recuperado contra la celda original antes de redactar el comentario."]
  ],
  casos:taller(["Empate","Segunda clave","Primera clave"],[[1,1],[1,4],[3,1]],(a,b)=>[
    `Tras aplicar la máscara quedan dos exponenciales ${a} y ${b}. Una tercera posición futura habría aportado 10. Los valores visibles son 2 y 8. Calcula el peso de la segunda posición y el contexto escalar.`,
    ["Peso de la segunda",b/(a+b),"Normaliza sobre las posiciones permitidas."],["Contexto",(2*a+8*b)/(a+b),"Pondera los valores, no las claves."],
    "La masa de la posición futura es cero después de enmascarar.",
    `El denominador es ${a+b}. Divide cada masa visible por ese total.`,
    `El numerador del contexto es 2 × ${a} + 8 × ${b}. La media debe quedar entre 2 y 8.`
  ]),
  preguntas:[
    ["¿Qué ocurre con dos puntuaciones finitas al crecer T sin límite?","La diferencia dividida por T tiende a cero y ambas posiciones permitidas comparten el peso por igual."],
    ["¿Por qué una máscara causal puede dejar pasar una revisión posterior?","Controla posiciones de la secuencia. La fecha económica de los documentos se debe filtrar por separado."]
  ],
  test:[
    ["Si sumas 100 a todas las puntuaciones permitidas, ¿qué cambia en el softmax exacto?",3,["Se invierte el orden","Las diferencias se conservan."],["Gana la última posición","No cambia el orden temporal."],["Disminuye la temperatura","La escala relativa sigue igual."],["Nada","El factor común se cancela."]],
    ["¿Qué operación recupera el contexto de una cabeza de atención?",0,["Ponderar los valores","Las ponderaciones proceden de consultas y claves."],["Sumar los índices temporales","Codifican posición."],["Elegir el documento más largo","La longitud no define la selección."],["Eliminar la consulta antes de puntuar","Es necesaria para puntuar."]]
  ]
},
{
  titulo:"Del vocabulario a un índice de incertidumbre",
  objetivo:"Separar la intensidad del lenguaje de los cambios en la composición de los medios.",
  modelo:[
    "Clasifica los documentos con una regla congelada y calcula por medio la fracción de artículos que mencionan conjuntamente economía e incertidumbre. Exige coincidencia en la misma frase cuando quieras reducir asociaciones accidentales. Ese cambio también puede perder menciones válidas.",
    "El índice bruto pondera las tasas por las cuotas de artículos del mes. El estandarizado utiliza las cuotas del periodo base. La diferencia es la suma de las variaciones de cuota multiplicadas por las tasas actuales. Esta descomposición atribuye la interacción al cambio de mezcla.",
    "Aun con cuotas constantes queda deriva lingüística. Etiqueta una muestra aleatoria por fecha y medio con dos revisores, resuelve discrepancias y vuelve a medir precisión y sensibilidad. Conserva el vocabulario aprendido solo con los textos disponibles en cada corte."
  ],
  aplicacion:"Una nueva cabecera altera el índice",
  analisis:[
    ["Comprueba denominadores","Una agencia reproduce la misma noticia en 30 diarios. Define si mides historias únicas o exposición antes de eliminar duplicados."],
    ["Fija las ponderaciones","Con tasas del 10 y 30 %, pesos iguales producen 20 %. Si el segundo medio pasa al 80 % de los artículos, el índice bruto sube al 26 %."],
    ["Interpreta el salto","Seis puntos proceden de la mezcla aun con tasas constantes. Repite el cálculo con una regla de proximidad más estricta."]
  ],
  casos:taller(["Prensa económica","Panel equilibrado","Prensa general"],[[80],[50],[20]],w=>[
    `Los medios A y B tienen tasas del 40 % y 10 %. A aporta el ${w} % de los textos actuales y el 50 % en la base. Calcula el índice bruto y su diferencia con el estandarizado.`,
    ["Índice bruto (%)",10+.3*w,"Usa la cuota complementaria de B."],["Mezcla (puntos porcentuales)",.3*(w-50),"Resta el índice con pesos iguales."],
    "Combina tasas porcentuales y cuotas en tanto por uno.",
    `El bruto suma 10 puntos de partida y 30 × ${fmt(w/100)} puntos adicionales.`,
    "Con ponderaciones fijas el nivel es 25 %. Una diferencia negativa indica menor representación del medio con tasa alta."
  ]),
  preguntas:[
    ["¿Qué ocurre si desaparece una cabecera con peso base positivo?","Falta su tasa contemporánea. Documentaría una imputación o construiría una serie comparable con el panel común."],
    ["¿Qué sesgo introduce preparar el vocabulario con textos futuros?","La selección de términos puede anticipar temas cuya importancia se desconocía en el origen de la previsión."]
  ],
  test:[
    ["Si ambos medios registran un 12 %, ¿cuánto aporta la mezcla al cambiar sus cuotas?",1,["Doce puntos","Es el nivel."],["Cero puntos","La tasa común elimina el efecto."],["Seis puntos","No hay que dividir la tasa."],["Depende del número de palabras","Aquí se ponderan artículos."]],
    ["¿Qué evidencia detecta mejor un cambio de significado de un término?",2,["El tamaño del archivo","Solo informa del volumen."],["El número de cabeceras","Mide cobertura."],["Reetiquetar por periodo","Permite observar falsos positivos nuevos."],["El total de caracteres del corpus","No comprueba el significado."]]
  ]
},
{
  titulo:"Priorizar revisiones por pérdida evitable",
  objetivo:"Traducir una probabilidad calibrada de error en una decisión de edición con costes y tiempo limitados.",
  modelo:[
    "Una puntuación de rareza ordena observaciones. Para decidir si merece la pena llamar estima, con auditorías representativas, la probabilidad p de error, la pérdida media D si el dato está mal y la fracción recuperable q de esa pérdida.",
    "La ganancia esperada neta de revisar es pDq − c, donde c mide el coste en las mismas unidades. Si Dq es positivo, el umbral de rentabilidad es c/(Dq). Una observación poco rara con mucho peso muestral puede pasar delante de un extremo pequeño.",
    "Con llamadas de duración idéntica ordena las ganancias positivas. Con duraciones heterogéneas e intervenciones indivisibles, la razón por minuto es una heurística. Evalúa combinaciones bajo el presupuesto y reserva auditorías aleatorias para medir errores fuera de la cola."
  ],
  aplicacion:"Distribuir una hora de edición",
  analisis:[
    ["Valora una empresa grande","Con p = 0,1, D = 500, q = 0,8 y c = 8, quedan 32 unidades esperadas."],
    ["Compara una declaración extrema","Con p = 0,9 y D = 20, manteniendo q y c, solo quedan 6,4. A igual duración revisarías primero la grande."],
    ["Audita el resultado","Registra por separado anomalías legítimas y correcciones. Entrenar solo con declaraciones revisadas perpetuaría la selección inicial."]
  ],
  casos:taller(["Bajo impacto","Punto de equilibrio","Gran contribuyente"],[[20],[50],[200]],d=>[
    `Una revisión cuesta 10 puntos y recupera el 80 % de una pérdida de ${d} puntos si hay error. La probabilidad estimada es 25 %. Obtén la ganancia neta y la probabilidad mínima para cubrir el coste.`,
    ["Ganancia (puntos)",.2*d-10,"Descuenta el coste aunque la declaración sea correcta."],["Umbral (%)",1000/(.8*d),"Iguala el beneficio esperado con diez y expresa p en porcentaje."],
    "Multiplica primero la pérdida condicional por la eficacia.",
    `Si hay error se recuperan ${fmt(.8*d)} puntos. Solo ocurre en un cuarto de los casos esperados.`,
    "En el umbral la ganancia se anula. Por encima conviene revisar si queda presupuesto."
  ]),
  preguntas:[
    ["¿Cómo influye una menor tasa de respuesta telefónica?","Si reduce la pérdida recuperable, disminuye q y sube el umbral requerido para justificar la llamada."],
    ["¿Para qué registrar la probabilidad de inclusión en la auditoría?","Permite corregir la sobrerrepresentación de estratos revisados con mayor intensidad, si todos tienen probabilidad positiva."]
  ],
  test:[
    ["A igual coste y recuperación, ¿qué orden maximiza el beneficio con llamadas de igual duración?",0,["Producto pD","Es proporcional al beneficio bruto."],["Probabilidad de error exclusivamente","Ignora el tamaño del daño."],["Orden de llegada de la declaración","No prioriza pérdida."],["Distancia respecto a la media","No refleja necesariamente un error."]],
    ["Si q vale cero y revisar cuesta cinco, ¿qué ganancia neta se espera?",3,["Cinco","Es el coste con signo opuesto."],["Cero","Falta descontar el coste."],["La pérdida completa","No se recupera nada."],["−5","Solo se incurre en el coste."]]
  ]
},
{
  titulo:"Repartir una interacción entre dos indicadores",
  objetivo:"Derivar los valores de Shapley a mano y analizar cómo influye la población de referencia.",
  modelo:[
    "Para una observación concreta define v(S) como la predicción media cuando se conocen las variables de S y se completan las demás según una regla explícita. Con dos indicadores A y B, el valor de A es la media de v(A) − v(∅) y v(AB) − v(B).",
    "El término de interacción I = v(AB) − v(A) − v(B) + v(∅) recoge el exceso conjunto sobre una suma aditiva. En este juego de dos variables, cada una recibe su contribución aislada más I/2. Al sumar recuperas la predicción menos la base.",
    "Integrar respecto a la distribución marginal puede combinar horas y puestos incompatibles. Condicionar en los datos observados respeta mejor la dependencia, pero puede atribuir información a una variable que el predictor ignora directamente. Especifica el juego antes de interpretar el signo."
  ],
  aplicacion:"Una revisión de horas y puestos",
  analisis:[
    ["Establece la escala","En puntos de crecimiento, usa base 1, predicción con horas 1,6, con puestos 1,4 y conjunta 1,8."],
    ["Separa la interacción","Las señales aisladas suman 1 punto y la mejora conjunta es 0,8. La interacción vale −0,2. Horas recibe 0,5 y puestos 0,3."],
    ["Cambia la referencia","Vuelve a integrar con trimestres recesivos. Documenta qué predicción permaneció fija y qué expectativa de referencia cambió."]
  ],
  casos:taller(["Complementariedad","Aditividad","Solapamiento"],[[20],[16],[11]],v=>[
    `En unidades de índice, la base es 10 y los valores aislados son 14 para A y 12 para B. La predicción conjunta es ${v}. Reparte la diferencia mediante Shapley.`,
    ["A (puntos)",4+(v-16)/2,"Promedia 14 − 10 y la mejora sobre 12."],["B (puntos)",2+(v-16)/2,"Promedia 12 − 10 y la mejora sobre 14."],
    "Los dos órdenes de entrada tienen el mismo peso.",
    `El nivel aditivo es 16 y la interacción vale ${v-16}. Reparte su mitad sobre las aportaciones aisladas de 4 y 2.`,
    `Ambas atribuciones deben sumar ${v-10}. Una interacción negativa puede invertir el signo de una contribución.`
  ]),
  preguntas:[
    ["¿Una contribución de 0,3 en logaritmo de odds equivale a treinta puntos de probabilidad?","La transformación logística es no lineal. La diferencia de probabilidad depende del nivel inicial."],
    ["¿Cuándo coinciden las dos aportaciones marginales de A?","Cuando la interacción es cero, incluir B antes de A no cambia el incremento de A."]
  ],
  test:[
    ["Si A aporta 6 al entrar primero y −2 al entrar después, ¿qué valor recibe?",3,["Ocho","Es la diferencia entre órdenes."],["Cuatro","Es la suma sin promediar."],["Seis","Solo recoge un orden."],["Dos","Es el promedio de ambos incrementos."]],
    ["Si solo cambia la población de fondo, ¿qué puede variar para una entrada fija del mismo predictor?",1,["Los pesos ya estimados","No se reentrena."],["El valor base","La expectativa usa otra distribución."],["La entrada observada","Se mantiene fija."],["La salida completa del predictor","No cambia el modelo."]]
  ]
},
{
  titulo:"Selección anidada con el reloj de publicación",
  objetivo:"Definir una evaluación en la que cada transformación y cada decisión de selección respeten el calendario.",
  modelo:[
    "Distingue la fecha del fenómeno, la de publicación y la de predicción. Para cada origen reconstruye qué observaciones podían consultarse. Si una etiqueta tarda dos meses en conocerse, un predictor fechado ayer puede estar disponible aunque aún no exista su respuesta.",
    "En la ventana interna eliges hiperparámetros comparando errores a un mismo horizonte. En la externa mides el rendimiento de la regla ya elegida. Reajustar los parámetros con nuevas etiquetas disponibles es compatible con congelar la regla de selección. Consultar repetidamente el resultado externo para modificarla agota la independencia de la prueba.",
    "Mide el MAE como la media de errores absolutos y el sesgo como la media de observado menos previsto. Para comparar con una referencia de MAE positivo usa 100 × (1 − MAE del candidato / MAE de referencia). La mejora puede ser negativa y depende del periodo y del horizonte."
  ],
  aplicacion:"Reconstruir una fecha de decisión",
  analisis:[
    ["Fija el corte","Si al 31 de marzo la última respuesta publicada es enero, conserva febrero como predictor solo si esa información ya se difundió."],
    ["Repite transformaciones","Imputa y normaliza dentro de cada ventana. Un percentil calculado con toda la historia anticiparía la distribución futura."],
    ["Separa los horizontes","Pronosticar doce veces a un mes incorpora novedades. Pronosticar los doce meses en enero obliga a mantener la información de enero o a simular las entradas futuras."]
  ],
  casos:taller(["Errores compensados","Deriva positiva","Peor que la referencia"],[[2,-2],[1,5],[-4,-6]],(a,b)=>[
    `Los errores observado menos previsto son ${a} y ${b} miles. La referencia tiene MAE de 4 miles. Calcula sesgo medio y mejora porcentual del MAE.`,
    ["Sesgo (miles)",(a+b)/2,"Conserva el signo para medir sesgo."],["Mejora (%)",100*(1-(Math.abs(a)+Math.abs(b))/8),"Para el MAE toma valores absolutos antes de promediar."],
    "Divide la reducción absoluta del MAE por el MAE de referencia.",
    `Los dos errores suman ${a+b}. En magnitud suman ${Math.abs(a)+Math.abs(b)}. Divide cada suma entre dos.`,
    "Un sesgo nulo puede coexistir con errores importantes. Si la mejora sale negativa la referencia es más precisa según el MAE."
  ]),
  preguntas:[
    ["¿Qué reservarías tras consultar la prueba para modificar k?","Un periodo posterior intacto o una evaluación prospectiva de la nueva regla."],
    ["¿Por qué guardar la edición inicial de una serie?","Permite reconstruir qué conocía realmente el analista y distinguir el error de previsión de la revisión posterior."]
  ],
  test:[
    ["¿Qué fase permite elegir la complejidad antes de evaluar el sistema final?",2,["La prueba definitiva","Contaminaría la estimación final."],["La revisión futura del objetivo","Puede no estar disponible."],["La validación interna","Compara candidatos antes de la prueba."],["El registro del último error externo","Ya forma parte de la prueba."]],
    ["Si el MAE baja de 10 a 8, ¿qué mejora relativa supone?",0,["20 %","La base es diez."],["25 %","Usa ocho como base."],["80 %","Es la fracción de error restante."],["2 %","Dos es la caída en niveles."]]
  ],
  proyecto,fuentes:fuentes22
},
{
  titulo:"Experimentos emparejados con agentes simulados",
  objetivo:"Separar el efecto medio de una regla dentro del simulador de la variabilidad entre ejecuciones.",
  modelo:[
    "Una réplica genera un mercado completo con shocks y decisiones interdependientes. Si varios hogares se enfrentan al mismo precio endógeno, tratarlos como observaciones independientes infravalora la incertidumbre. Repite mercados independientes y usa el mercado como unidad de análisis.",
    "En cada réplica aplica la política y el control a las mismas condiciones iniciales y perturbaciones exógenas. Calcula D como consumo con política menos consumo de control. La varianza de D es la suma de varianzas menos dos veces su covarianza. El emparejamiento gana precisión si induce covarianza positiva.",
    "El error estándar de la media es la desviación típica muestral de D dividida por la raíz del número de pares independientes. Mide incertidumbre de simulación condicionada al modelo. Para estudiar validez externa contrasta elasticidades y distribuciones con datos ajenos a la calibración."
  ],
  aplicacion:"Ensayo de una transferencia",
  analisis:[
    ["Fija el mecanismo","Mantén las rentas iniciales y el shock energético en ambos mundos. Registra la versión del modelo y las respuestas para poder reconstruir decisiones."],
    ["Aplica restricciones","Valida precios positivos, presupuesto y existencias fuera del generador. Define de antemano qué sucede si una decisión es inviable."],
    ["Compara pares","Si los incrementos de tres mercados son 2, 4 y 6, la media es 4 y la desviación muestral 2. El error estándar es 2/√3 ≈ 1,15."]
  ],
  casos:taller(["Política expansiva","Sin diferencia media","Efecto adverso"],[[4,2],[0,3],[-2,1]],(m,s)=>[
    `Tres pares de mercados independientes dan diferencias de consumo de ${m-s}, ${m} y ${m+s} euros por hogar. Estima la media y su error estándar usando varianza muestral.`,
    ["Media (euros)",m,"Promedia las tres diferencias firmadas."],["Error estándar (euros)",s/Math.sqrt(3),"Divide la desviación muestral por la raíz de tres."],
    "En la varianza muestral usa dos grados de libertad.",
    `Las diferencias respecto de la media son −${s}, 0 y ${s}. La suma de cuadrados es ${2*s*s}.`,
    `Dividir por dos da la varianza muestral ${s*s}. La varianza de la media estimada se obtiene dividiendo de nuevo por tres.`
  ]),
  preguntas:[
    ["¿Por qué más réplicas no corrigen un agente mal calibrado?","Reducen el ruido de Monte Carlo alrededor de una conducta que puede estar sistemáticamente equivocada."],
    ["¿Cómo compararías un generador con una regla sencilla?","Usaría los mismos mercados y shocks y contrastaría ambas distribuciones con momentos reservados de datos observados."]
  ],
  test:[
    ["Si se cuadruplica el número de pares independientes y se mantiene la dispersión, el error estándar…",1,["Se cuadruplica","La precisión aumenta."],["Se reduce a la mitad","Depende de la raíz del tamaño."],["Se divide entre cuatro","Eso ocurre con la varianza."],["No cambia","Hay nuevas réplicas independientes."]],
    ["¿Qué covarianza favorece la comparación emparejada frente a dos muestras independientes de igual tamaño?",3,["Negativa","Aumenta la varianza de la diferencia."],["Nula","No produce ganancia."],["Siempre unitaria","No se exige tal valor."],["Positiva","Se resta dos veces."]]
  ]
},
{
  titulo:"Auditoría probabilística de una clasificación automática",
  objetivo:"Estimar el sesgo de un total publicado mediante una submuestra de revisión humana.",
  modelo:[
    "Para estimar el empleo de una rama, una actividad mal codificada desplaza toda la plantilla de la empresa. Define el residuo como empleo asignado por el revisor menos empleo asignado por el modelo a esa rama. Un falso positivo resta y un falso negativo suma.",
    "Sobre un registro completo, suma al total automático los residuos auditados divididos por sus probabilidades de inclusión. Es un estimador de diferencias. Condicionado a predicciones fijas, recupera en esperanza el total revisado si todas las unidades tienen probabilidad positiva y se observa el criterio de referencia.",
    "Con muestreo aleatorio simple por estratos, cada corrección es el tamaño del estrato por su residuo medio. La varianza estimada suma N²(1 − n/N)s²/n por estrato independiente. El factor de población finita anula la incertidumbre de muestreo en un estrato censado. Los errores del propio revisor requieren control aparte."
  ],
  aplicacion:"Revisar confianza alta y baja",
  analisis:[
    ["Diseña la auditoría","Revisa aleatoriamente 20 de 200 empresas dudosas y 10 de 1000 seguras. Las primeras pesan 10 y las segundas 100."],
    ["Expande diferencias","Si los residuos suman +12 y −2 empleos respectivamente, la corrección total es 120 − 200 = −80. La suma sin ponderar tendría signo opuesto."],
    ["Documenta la calidad","Separa el error de clasificación por unidad del sesgo del total. Reserva una muestra de doble codificación y publica únicamente resultados agregados compatibles con el secreto estadístico."]
  ],
  casos:taller(["Omisiones","Compensación","Inclusiones indebidas"],[[6,-1],[10,-1],[-5,2]],(a,b)=>[
    `El modelo asigna 5000 empleos. En dos estratos se audita al azar el 10 % y el 1 % respectivamente. Las sumas auditadas de empleo revisado menos automático son ${a} y ${b}.`,
    ["Corrección (empleos)",10*a+100*b,"Usa el inverso de cada fracción de muestreo."],["Total corregido (empleos)",5000+10*a+100*b,"Suma el ajuste firmado al total inicial."],
    "Son sumas en la muestra, así que basta expandir cada una.",
    `El primer estrato aporta ${10*a} empleos y el segundo ${100*b}.`,
    "Un residuo pequeño en un estrato con poca auditoría puede dominar el ajuste. Comunica también su incertidumbre."
  ]),
  preguntas:[
    ["¿Por qué fijar el clasificador antes de extraer la auditoría?","Si aprende de las mismas etiquetas auditadas, los residuos observados pueden ser artificialmente pequeños y cambia la justificación del estimador."],
    ["¿Cómo puede ser nulo el ajuste con muchos fallos?","Las entradas y salidas ponderadas se compensan. Inspeccionaría por separado los flujos brutos y su distribución por tamaño."]
  ],
  test:[
    ["Si se revisa el 4 % de un estrato al azar, ¿qué factor expande sus residuos?",0,["25","Es el inverso de 0,04."],["4","Es el porcentaje sin invertir."],["0,04","Reduciría la suma observada."],["96","Es el porcentaje restante."]],
    ["¿Qué componente desaparece al revisar todas las unidades de un estrato?",2,["El error del revisor","Puede persistir."],["La discrepancia entre clasificadores","Puede observarse directamente."],["La varianza de muestreo","La fracción es uno."],["La necesidad de confidencialidad","Sigue vigente."]]
  ]
}
];
