/* Ficha 10.02 — Mercado de trabajo español: EPA, afiliación y dualidad. */

import {ampliarSEC} from "../../avanzado/sec.js";
export default ampliarSEC({
  codigo: "10.02",
  titulo: "Mercado de trabajo español: EPA, afiliación y dualidad",
  nivel: 2,
  bloque: "Economía española y contabilidad nacional",
  tiempo: "4 h",
  nucleo:
    "La EPA, la afiliación y el paro registrado miden aspectos distintos del mercado laboral. Para compararlos hay que alinear la unidad, la cobertura y el período. La segmentación contractual puede concentrar las pérdidas de empleo durante una recesión.",
  requiere: "10.01 Estructura productiva española · 3.03 Desempleo e inflación · 4.03 Probabilidad e inferencia",
  abre: "10.04 Gasto público y pensiones · 10.09 Coste laboral unitario · 2.09 Mercados de factores",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "**Tres fuentes complementarias.** La EPA es una encuesta continua de hogares que estima personas ocupadas, paradas e inactivas. La afiliación en alta laboral es un registro de situaciones de alta. Una persona puede generar más de una según las reglas de cómputo. El paro registrado se obtiene de las demandas de empleo pendientes al cierre del mes tras aplicar exclusiones administrativas.",
            "**De personas a volumen de trabajo.** Una persona con dos empleos cuenta una vez en la EPA y puede ocupar dos puestos. Para pasar al empleo interior, integrar registros y estimar puestos equivalentes y horas efectivas, trabaja la ficha 10.15.",
            "**Definiciones de la EPA.** Entre las personas de 16 o más años, la ocupación incluye a quien trabajó al menos una hora a cambio de remuneración o beneficio en la semana de referencia, a ayudas familiares y a ciertos ausentes con vínculo laboral. El paro exige, en general, no tener empleo, buscarlo activamente en las últimas cuatro semanas y estar disponible en las dos siguientes. Hay una excepción a la búsqueda para quien ya ha encontrado trabajo que empezará en los próximos tres meses. Una persona desanimada sin empleo que no busca ni tiene uno acordado queda fuera de los activos.",
            "**El rasgo estructural del mercado laboral español es la dualidad**, y conviene enunciarlo con precisión: no es que haya empleo temporal —lo hay en todas partes—, sino que existe **una brecha muy grande en el coste de despido y en la protección entre dos tipos de contrato** que se aplican a trabajadores que hacen tareas equivalentes. Esa brecha convierte el contrato temporal en el margen por el que las empresas ajustan cuando cambia la demanda, con dos consecuencias directas: **el ajuste del empleo es rapidísimo** y puede recaer **en mayor medida sobre una parte de la plantilla**, mientras el resto apenas nota el ciclo.",
            "**Ley de Okun.** La reacción del paro al crecimiento puede ser intensa cuando se ajusta por número de trabajadores. El coeficiente estimado cambia con el período, la composición sectorial, la participación laboral y las medidas de mantenimiento del empleo.",
            "**Los efectos de la dualidad van más allá del ciclo y se acumulan en el tiempo.** Un trabajador que encadena contratos cortos recibe **menos formación** —ni la empresa ni él tienen incentivo a invertir en una relación que va a terminar—, acumula **menos antigüedad** y por tanto menor salario, tiene **más dificultad de acceso al crédito** y, cuando llega la jubilación, una carrera de cotización más corta e irregular, con el efecto sobre la pensión que estudia la ficha 10.04. Es un mecanismo por el que una institución laboral acaba generando desigualdad de renta a lo largo de toda la vida, y una de las razones de que la productividad española sea baja según el argumento de formación de la ficha 10.01.",
            "**La dualidad no es la única segmentación relevante.** Existe una **brecha generacional** muy marcada, con tasas de paro juvenil que duplican largamente la media; una **brecha territorial** persistente entre comunidades autónomas que ninguna década de convergencia ha cerrado; y una **parcialidad involuntaria** concentrada en mujeres, que es una forma de infrautilización que la tasa de paro no capta. La tasa de paro agregada, como cualquier media de la ficha 4.02, **oculta una distribución muy desigual** y no describe a nadie en particular.",
            "**Un apunte final sobre reformas, porque es donde el análisis suele volverse ideológico.** Reducir la dualidad puede hacerse por dos vías opuestas: **acercando la protección del temporal a la del indefinido** —encareciendo o restringiendo la temporalidad— o **acercando la del indefinido a la del temporal**, y también mediante un contrato único con indemnización creciente que elimine el escalón. Cuál funciona mejor es una pregunta empírica difícil, porque las reformas se aprueban en momentos concretos del ciclo y sus efectos se confunden con la coyuntura: es el problema de identificación de la ficha 4.07 aplicado a un caso donde todos tienen una opinión previa muy firme.",
          ],
        },
      ],
    },
    {
      titulo: "Formalización",
      contenido: [
        {
          tipo: "rejilla",
          modo: "dos",
          filas: [
            { nom: "Población activa", sub: "El desanimado que deja de buscar sale del denominador.", cols: ["Activos = Ocupados + Parados"] },
            { nom: "Tasa de paro", sub: "Sobre activos, no sobre población.", cols: ["$u = \\dfrac{\\text{Parados}}{\\text{Activos}}$"] },
            { nom: "Tasa de actividad", sub: "El total EPA usa 16 o más años. El ejercicio restringe ambos términos a 16–64.", cols: ["$\\dfrac{\\text{Activos}}{\\text{Población en edad de trabajar}}$"] },
            { nom: "Tasa de empleo", sub: "Más informativa que el paro en comparaciones.", cols: ["$\\dfrac{\\text{Ocupados}}{\\text{Población en edad de trabajar}}$"] },
            { nom: "EPA", sub: "Personas, definición OIT, con error muestral.", cols: ["encuesta de hogares"] },
            { nom: "Afiliación", sub: "Situaciones de alta según la serie.", cols: ["registro censal, sin error de muestreo"] },
            { nom: "Tasa de temporalidad", sub: "El margen sobre el que recae el ajuste.", cols: ["$\\dfrac{\\text{Temporales}}{\\text{Asalariados}}$"] },
            { nom: "Ley de Okun", sub: "Relación empírica simplificada. El coeficiente depende del período.", cols: ["$\\Delta u = -\\beta\\,(\\text{crecimiento del PIB} - \\text{tendencia})$"] },
            { nom: "Precisión de la variación", sub: "Usar el error estándar de la diferencia.", cols: ["Var(u₂ − u₁) = Var(u₂) + Var(u₁) − 2 Cov(u₂,u₁)"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: tres fuentes y un ciclo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "**Primero, la reconciliación de fuentes.** Una economía estilizada con 31,5 millones de personas de 16 a 64 años, intervalo al que restringimos todas las cifras. La EPA cuenta **21,0 millones de ocupados** y **24,0 millones de activos**. La Seguridad Social registra **21,4 millones de afiliaciones**. Las cifras no coinciden y no tienen por qué.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Indicador", "Valor", "Qué cuenta exactamente"],
          filas: [
            ["Ocupados EPA", "21,0 M", "Personas ocupadas, incluidas ausencias que cumplen los requisitos"],
            ["Afiliaciones", "21,4 M", "Situaciones de alta laboral"],
            ["Diferencia", "+1,9 %", "Pluriempleo, cobertura y momento de medición"],
            ["Parados EPA", "3,0 M", "Sin empleo, buscan activamente y disponibles"],
            ["Tasa de paro", "12,5 %", "Parados / activos, no / población"],
            ["Tasa de actividad", "76,2 %", "Activos / población de 16 a 64"],
            { celdas: ["Tasa de empleo", "66,7 %", "Ocupados / población de 16 a 64"], clase: "total" },
          ],
          nota: "La tasa de empleo y la de paro se complementan. Si un parado deja de buscar y pasa a inactivo, la tasa de paro puede caer con el empleo constante. **21,4 / 21,0 − 1 = 1,90 %** mide la diferencia relativa entre fuentes. Para atribuirla al pluriempleo habría que controlar también cobertura, fechas y unidades.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Segundo, la dualidad en un ciclo completo.** Veinte millones de asalariados, de los que **cinco son temporales y quince indefinidos**: una tasa de temporalidad del 25 %. Simulamos una recesión seguida de una recuperación, con el ajuste concentrado casi por completo en el contrato temporal.",
          ],
        },
        {
          tipo: "grafico",
          alto: 360,
          ejes: { x: "Trimestre", y: "Índice" },
          dominio: { x: [1, 8], y: [65, 118] },
          marcasX: [1, 2, 3, 4, 5, 6, 7, 8],
          marcasY: [70, 80, 90, 100, 110],
          series: [
            {
              nombre: "Temporales",
              color: "alerta",
              grosor: 2.4,
              etiquetaEn: [8, 112],
              puntos: [[1, 100], [2, 100], [3, 92], [4, 80], [5, 72], [6, 84], [7, 100], [8, 112]],
            },
            {
              nombre: "Indefinidos",
              color: "acento",
              grosor: 2.4,
              etiquetaEn: [8, 100],
              puntos: [[1, 100], [2, 100], [3, 100], [4, 100], [5, 98.7], [6, 98.7], [7, 99.3], [8, 100]],
            },
          ],
          nota: "Las dos líneas describen **el mismo mercado de trabajo en el mismo ciclo**. El empleo temporal cae un **28 %** y después se recupera hasta superar el nivel de partida; el indefinido apenas se mueve un punto. La recesión existe para una cuarta parte de la plantilla y prácticamente no existe para las otras tres cuartas partes. Esa es la definición operativa de dualidad, y explica a la vez la velocidad del ajuste español y por qué el coste de las crisis se reparte de forma tan desigual entre trabajadores que hacen tareas equivalentes.",
        },
        {
          tipo: "tabla",
          cabecera: ["Trimestre", "Asalariados", "Tasa de temporalidad", "Variación neta desde T1"],
          filas: [
            ["1 — punto de partida", "20,00 M", "25,0 %", "—"],
            ["4 — recesión", "19,00 M", "21,1 %", "Temporal −20 % · Indefinido 0 %"],
            ["5 — fondo del ciclo", "18,41 M", "19,6 %", "Temporal −28 % · Indefinido −1,3 %"],
            { celdas: ["8 — recuperación", "20,60 M", "27,2 %", "Temporal +12 % · Indefinido 0 %"], clase: "total" },
          ],
          nota: "En T5 hay 5 × 0,72 = 3,60 millones de temporales y 15 × 0,987 = 14,805 millones de indefinidos. La tasa baja al **19,6 %** y el total cae un **7,98 %**. La variación de los efectivos combina entradas y salidas. Para medir el riesgo individual harían falta datos de transiciones. En T8, 5,60 / 20,60 = 27,2 %.",
        },
      ],
    },
    {
      titulo: "Caso práctico: por qué el paro español sube más que el de sus vecinos",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Que España tenga un paro estructuralmente superior al de sus vecinos, y que además suba mucho más en cada recesión, es el hecho estilizado más discutido de la economía española. Merece la pena separar las explicaciones que la aritmética sostiene de las que no.",
            "**El primer factor es la composición sectorial**, y viene de la ficha 10.01. Construcción, hostelería y comercio son sectores muy sensibles al ciclo y con mucha rotación, y pesan más en España que en Alemania o Francia. Una recesión de igual intensidad golpea con más fuerza donde la estructura productiva es más cíclica, **antes de considerar ninguna institución laboral**.",
            "**La dualidad puede amplificar el ciclo.** La empresa puede dejar que expiren los contratos temporales válidamente celebrados. La extinción por expiración da derecho, como regla general, a la parte proporcional de doce días de salario por año de servicio, con las excepciones de los contratos formativos y de sustitución y sin perjuicio de la normativa específica (art. 49.1.c del Estatuto de los Trabajadores).",
            "**El tercero es la comparación con los esquemas de mantenimiento del empleo.** Alemania afrontó la crisis de 2008 con reducciones de jornada subvencionadas que conservaron la relación laboral, y su paro apenas se movió pese a una caída del PIB mayor que la española. España aplicó un instrumento parecido durante la pandemia de 2020, con un resultado muy distinto al de crisis anteriores: **la caída del empleo fue mucho menor de lo que la ley de Okun habría predicho**. El carácter común del choque no garantiza grupos comparables ni identifica por sí solo el efecto causal de las medidas.",
            "**El cuarto es la histéresis**, y es el más preocupante a largo plazo. Un paro prolongado deteriora las capacidades y la empleabilidad, de modo que **una recesión puede elevar el paro estructural** y no solo el cíclico. Combinado con la dualidad, produce un mecanismo desagradable: los mismos trabajadores encadenan episodios de paro, acumulan menos experiencia y menos formación, y su empleabilidad se degrada al ritmo de los ciclos. Es el argumento de la ficha 3.03 sobre por qué la NAIRU no es una constante de la naturaleza.",
            "**Qué se puede concluir con honestidad.** Que la comparación con países de estructura productiva distinta es tramposa si no se ajusta por composición. Que la dualidad amplifica el ajuste y concentra su coste, lo cual está bien documentado. Que las reformas laborales son difíciles de evaluar porque coinciden con puntos del ciclo, y que la evidencia sobre cuál funciona mejor es más débil de lo que la contundencia del debate público sugiere. Y que **la tasa de paro agregada oculta la desigualdad de su reparto**, que es donde está casi todo el daño: no lo sufre un 12 % de la población de forma difusa, lo sufren personas concretas, casi siempre las mismas.",
          ],
        },
      ],
    },
    {
      titulo: "Errores típicos",
      contenido: [
        {
          tipo: "acordeon",
          items: [
            { t: "Comparar el paro registrado con el paro de la EPA", d: "Miden cosas distintas: uno cuenta inscripciones en oficinas de empleo, dependientes de incentivos administrativos, y el otro aplica la definición internacional de desempleo con una encuesta. Pueden moverse en sentidos opuestos el mismo mes sin que ninguno se equivoque, y sumarlos o restarlos no tiene sentido." },
            { t: "Interpretar las afiliaciones como personas empleadas", d: "Una persona puede tener varias altas. También hay diferencias por cobertura y período. La brecha observada no identifica un único mecanismo." },
            { t: "Comentar variaciones de una décima en la tasa de paro", d: "Una décima es el cambio observado. Para valorar su precisión se necesita el error estándar de la variación y el nivel de confianza. La muestra rota y las estimaciones pueden estar correlacionadas." },
            { t: "Leer una caída de la tasa de temporalidad en recesión como una mejora", d: "En el ejemplo baja del 25 % al 19,6 % precisamente porque se ha destruido empleo temporal. El indicador mejora mientras el mercado empeora. Hay que mirar los niveles de empleo temporal e indefinido por separado antes de interpretar el cociente." },
            { t: "Usar la tasa de paro para comparar países sin mirar la de empleo", d: "El paro se calcula sobre activos, así que un país donde los desanimados dejan de buscar mejora su tasa sin que nadie encuentre trabajo. La tasa de empleo, calculada sobre la población en edad de trabajar, no tiene ese problema y suele ser más informativa en comparaciones internacionales." },
            { t: "Confundir dualidad con existencia de contratos temporales", d: "El problema no es que haya temporalidad, que la hay en todas partes, sino que exista una brecha muy grande de protección y de coste de despido entre dos contratos aplicados a tareas equivalentes. Es la brecha, y no la figura contractual, la que concentra el ajuste y genera los efectos acumulativos." },
            { t: "Atribuir la anomalía del paro español a una sola causa", d: "Intervienen la composición sectorial, la dualidad, la ausencia histórica de esquemas de mantenimiento del empleo y la histéresis, y todas interactúan. Cualquier explicación monocausal —sea institucional o estructural— deja fuera una parte del fenómeno que las descomposiciones detectan sin dificultad." },
            { t: "Evaluar una reforma laboral por lo que pasó después", d: "Las reformas se aprueban en momentos concretos del ciclo, casi siempre en el peor, así que su efecto se confunde con la coyuntura. Sin un grupo de comparación creíble o una fuente de variación exógena, lo ocurrido después no identifica nada, por muy claro que parezca el gráfico." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          parrafos: [
            "El empleo aparece en la contabilidad nacional con una definición propia, distinta de las tres anteriores, y esa cuarta cifra es la que se usa para casi todo el análisis macroeconómico.",
          ],
          lista: [
            "Las **cuentas nacionales estiman su propio empleo** en puestos de trabajo equivalentes a tiempo completo, conciliando EPA, afiliación y otras fuentes. Es la cifra que se emplea para calcular productividad y coste laboral unitario, y **no coincide con ninguna de las tres** que se comentan en los medios. Al comparar productividades hay que asegurarse de qué numerador y qué denominador se están usando.",
            "La **remuneración de asalariados** de la cuenta de explotación —ficha 10.06— incluye las cotizaciones sociales a cargo del empleador, de modo que no es el salario que percibe nadie. Su cociente con el empleo asalariado da la remuneración por asalariado que entra en el coste laboral unitario de la ficha 10.09.",
            "La **participación de las rentas del trabajo en el PIB** se lee directamente de la cuenta de explotación, pero está distorsionada por los autónomos: su renta figura como excedente de explotación aunque en buena parte remunere su trabajo. Las correcciones habituales imputan a los autónomos la remuneración media de los asalariados, y cambian el resultado varios puntos.",
            "Las **horas trabajadas** son la medida preferible frente a las personas porque neutralizan jornada parcial y temporalidad, y las cuentas nacionales las publican. En un país con parcialidad involuntaria significativa, la productividad por hora y la productividad por ocupado cuentan historias distintas.",
            "Y la **economía sumergida** afecta a las tres fuentes de forma desigual: no aparece en la afiliación, aparece parcialmente en la EPA porque los encuestados declaran trabajar, y las cuentas nacionales la estiman e incorporan al PIB según obliga el SEC 2010. De ahí que el empleo de contabilidad nacional supere al de afiliación de forma sistemática.",
          ],
          cierre:
            "La regla práctica que conviene fijar: **para el ciclo, la EPA y la afiliación; para la productividad y los costes, el empleo de contabilidad nacional; y nunca mezclar numeradores y denominadores de fuentes distintas**. Buena parte de las comparaciones internacionales sobre productividad española que circulan cometen exactamente ese error.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "La EPA dice 21,0 millones de ocupados y la Seguridad Social 21,4 de afiliaciones. ¿Cuál está mal?", a: "La discrepancia del 1,9 % puede deberse a diferencias de unidad, cobertura y referencia temporal. La EPA estima personas y el registro cuenta altas. No permite estimar directamente el pluriempleo." },
            { q: "¿Por qué baja la tasa de temporalidad en la recesión simulada?", a: "Porque el ajuste recae sobre el empleo temporal, que desaparece. En el ejemplo cae del 25 % al 19,6 % mientras se destruyen 1,6 millones de empleos. El indicador mejora precisamente porque el mercado empeora, y leer esa caída como un avance es uno de los errores más frecuentes al comentar datos laborales." },
            { q: "¿Por qué la tasa de empleo es mejor que la de paro para comparar países?", a: "Porque la de paro se calcula sobre los activos, y quien se desanima y deja de buscar sale del denominador, mejorando la tasa sin que nadie haya encontrado trabajo. La tasa de empleo se calcula sobre toda la población en edad de trabajar y no es manipulable por ese margen." },
            { q: "¿Qué explica que el paro español suba más que el de sus vecinos ante caídas de PIB similares?", a: "La combinación de una estructura productiva más cíclica —construcción, hostelería, comercio— con un margen de ajuste barato y concentrado en el contrato temporal. Donde ese margen no existe con esa amplitud, el ajuste se reparte entre horas y salarios, preservando empleo a costa de renta. Ninguna de las dos respuestas es gratis." },
            { q: "Tras la recuperación hay más empleo que al principio y más temporalidad. ¿Por qué importa?", a: "Porque el margen sobre el que recaerá el próximo ajuste es mayor, de modo que la economía queda más frágil ante el siguiente choque que ante el anterior. A eso se suma la histéresis: quienes encadenan episodios de paro acumulan menos experiencia y formación, y su empleabilidad se degrada al ritmo de los ciclos." },
            { q: "¿Qué cifra de empleo hay que usar para calcular la productividad?", a: "La de contabilidad nacional, en puestos equivalentes a tiempo completo o mejor en horas trabajadas, porque es la que resulta coherente con el VAB del numerador. Mezclar el VAB de las cuentas con el empleo de la EPA produce cifras que no significan nada, y es un error muy común en comparaciones internacionales." },
          ],
        },
      ],
    },
    {
      titulo: "Test",
      contenido: [
        {
          tipo: "test",
          items: [
            {
              q: "El paro registrado y el paro de la EPA dan cifras distintas. ¿Cuál está mal?",
              opciones: [
                "El registrado, porque solo recoge a quienes cobran prestación",
                "Ninguno: miden cosas distintas con métodos distintos",
                "La EPA, por tratarse de una encuesta con margen de error",
                "El registrado, porque depende de incentivos administrativos",
              ],
              correcta: 1,
              porque: [
                "El registro no exige cobrar prestación: son cosas distintas.",
                "Ninguno: miden cosas distintas —inscripciones en oficinas de empleo frente a la definición internacional de desempleo—. El registro aplica exclusiones a las demandas pendientes. La EPA aplica el criterio internacional de buscar activamente empleo y estar disponible. Compararlos directamente no tiene sentido.",
                "El margen de error de la encuesta es real y no invalida su definición, que es la homologable internacionalmente.",
                "Depender de incentivos administrativos lo hace poco comparable, no incorrecto: mide exactamente lo que dice medir.",
              ],
            },
            {
              q: "Hay 21,4 millones de afiliaciones a la Seguridad Social. ¿Hay 21,4 millones de personas trabajando?",
              opciones: [
                "Sí, descontando a los autónomos, que se cuentan aparte",
                "Sí: cada afiliación corresponde a un trabajador dado de alta",
                "No puede deducirse, pues una misma persona puede tener varias altas",
                "No: la cifra incluye también a los pensionistas",
              ],
              correcta: 2,
              porque: [
                "Los autónomos están incluidos en el total de afiliación, en su propio régimen.",
                "Lo que se cuenta son relaciones laborales, no personas, y una persona puede sostener varias.",
                "La estadística de situaciones de alta puede contar más de una por persona. Su cobertura y el período también pueden diferir de los de la EPA.",
                "Percibir una pensión por sí solo no genera un alta laboral.",
              ],
            },
            {
              q: "La tasa de paro cae una décima en un trimestre. ¿Qué cabe decir?",
              opciones: [
                "Que el mercado laboral ha mejorado ligeramente",
                "Que confirma la tendencia si va en la misma dirección que el trimestre anterior",
                "Que hay que conocer el error estándar de la variación para valorar su significación",
                "Que la mejora es pequeña pero estadísticamente sólida",
              ],
              correcta: 2,
              porque: [
                "Una estimación puntual no demuestra por sí sola una mejora del mercado.",
                "Encadenar variaciones no significativas no las convierte en tendencia si cada una es ruido.",
                "Debe construirse un intervalo para la diferencia con su propio error estándar. La rotación de la muestra hace relevante la covarianza entre las estimaciones.",
                "Sin la precisión de la diferencia y un nivel de confianza no se puede afirmar que sea significativa.",
              ],
            },
            {
              q: "En el ejemplo, los temporales bajan de 5 a 3,6 millones y la tasa del 25 % al 19,6 %. ¿Prueba esto que haya mejorado la estabilidad?",
              opciones: [
                "Sí, si además crece la afiliación",
                "No se puede saber sin conocer el sector",
                "Sí: menos temporalidad significa empleo de más calidad",
                "No: baja porque se destruyó empleo temporal",
              ],
              correcta: 3,
              porque: [
                "Si creciera la afiliación no estaríamos en el caso descrito, que es de destrucción de empleo.",
                "El mecanismo es el mismo en cualquier sector: lo que engaña es leer un cociente sin mirar sus componentes.",
                "El cociente puede caer sin que ningún temporal haya pasado a indefinido: basta con que desaparezcan del empleo.",
                "El numerador cae un 28 % y el denominador cerca del 8 %. El cambio de composición basta para reducir la tasa, sin necesidad de conversiones a indefinido.",
              ],
            },
          ],
          nota: "Ninguna opción falsa es relleno: cada una recoge un error documentado en «Errores típicos». Si alguna te ha parecido plausible, ese es el apartado al que volver.",
        },
      ],
    },

    {
      titulo: "Para profundizar",
      contenido: [
        {
          tipo: "fuentes",
          items: [
            { ref: "INE, metodología de la Encuesta de Población Activa", nota: "las definiciones exactas de ocupado, parado e inactivo, y los errores de muestreo por celda; imprescindible antes de citar cualquier tasa." },
            { ref: "Myro y García Delgado, Lecciones de Economía Española", nota: "el capítulo de mercado de trabajo sitúa la dualidad en su contexto histórico e institucional." },
            { ref: "Bentolila, Dolado y Jimeno, trabajos sobre dualidad en España", nota: "la referencia académica sobre el contrato dual y sus efectos en el ciclo y en la formación; el argumento del contrato único sale de aquí." },
            { ref: "Banco de España, Informe Anual, capítulo de mercado de trabajo", nota: "análisis actualizado con microdatos de la MCVL y evaluación de las reformas recientes." },
            { ref: "Muestra Continua de Vidas Laborales, Seguridad Social", nota: "el panel administrativo que permite seguir trayectorias individuales; es lo que hace evaluable buena parte de lo que aquí se afirma." },
          ],
        },
      ],
    },
  ],
});
