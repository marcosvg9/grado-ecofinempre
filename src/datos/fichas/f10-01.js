/* Ficha 10.01 — Estructura productiva y especialización de la economía española. */

import {ampliarSEC} from "../../avanzado/sec.js";
export default ampliarSEC({
  codigo: "10.01",
  titulo: "Estructura productiva y especialización de la economía española",
  nivel: 2,
  bloque: "Economía española y contabilidad nacional",
  tiempo: "4 h",
  nucleo:
    "La productividad por ocupado es una media de las productividades de las empresas ponderada por su empleo. La diferencia entre dos países puede deberse tanto a la productividad de cada grupo como al reparto del empleo entre grupos.",
  requiere: "2.04 Tecnología, función de producción y rendimientos a escala · 3.01 PIB, renta nacional y agregados macroeconómicos",
  abre: "10.02 Mercado de trabajo español · 10.07 Producción, VAB y PIB · 10.09 Coste laboral unitario",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La estructura productiva de un país es el reparto de su producción y su empleo entre ramas de actividad, y la de España tiene rasgos que explican una parte considerable de su comportamiento macroeconómico. Conviene empezar con las magnitudes de orden: **los servicios generan alrededor de tres cuartas partes del valor añadido**, la industria manufacturera se mueve en torno a la décima parte, la construcción ronda el 6 % y la agricultura no llega al 3 %. Ese perfil no es anómalo —todas las economías avanzadas se han terciarizado—, pero España lo alcanzó **con un peso industrial menor y una construcción mayor** que la media europea, y esa combinación tiene consecuencias.",
            "**Los servicios son heterogéneos.** La consultoría y la ingeniería suelen ser intensivas en conocimiento. La hostelería y el comercio minorista requieren mucho trabajo presencial. La productividad varía también dentro de cada rama. Una prestación local puede ser una exportación, como el alojamiento de un visitante no residente.",
            "**El turismo merece un párrafo propio porque es la especialización más característica.** Aporta alrededor de un 12 % del PIB contando efectos indirectos, es una fuente estructural de ingresos exteriores y ha sido el amortiguador de varias crisis. Su contrapartida es conocida: **empleo estacional, salarios bajos, productividad difícil de elevar** y una fuerte exposición a acontecimientos que el país no controla. Que sea una ventaja comparativa genuina en el sentido de la ficha 1.01 no significa que sea indiferente en qué se especialice una economía: **distintas especializaciones tienen distintas sendas de productividad**, y eso es un argumento de política industrial que la teoría del comercio clásica no captura.",
            "**También importa el tamaño empresarial.** El DIRCE del INE permite distinguir las empresas sin asalariados y las que tienen de uno a nueve. La cuota de empresas pequeñas y su cuota de empleo son indicadores distintos. Una asociación positiva entre tamaño y productividad puede reflejar diferencias de capital, selección de empresas o especialización.",
            "**Por qué las empresas españolas no crecen es la pregunta relevante, y hay varias respuestas parciales.** Existen **umbrales regulatorios** —obligaciones contables, laborales y fiscales que se activan al superar cierto número de empleados o cierta facturación— que crean un incentivo a quedarse justo por debajo, algo detectable estadísticamente como una acumulación anómala de empresas en el umbral y contrastable con la regresión discontinua de la ficha 4.07. Hay también fragmentación regulatoria entre comunidades autónomas, un mercado de capitales menos desarrollado y una estructura de propiedad familiar reacia a diluirse. Ninguna explica el fenómeno entera, y conviene desconfiar de quien afirme lo contrario.",
            "**La estructura productiva también determina cómo se comporta el país en el ciclo.** Un peso alto de construcción y turismo genera **empleo muy sensible a la coyuntura** y, combinado con la dualidad laboral de la ficha 10.02, produce la amplificación característica del paro español: las recesiones destruyen mucho más empleo que en otros países con caídas de producción similares. Y una especialización exportadora concentrada en bienes de gama media hace la competitividad más dependiente del coste que de la calidad, lo que traslada el ajuste a los salarios en lugar de a los márgenes, que es el asunto de la ficha 10.09.",
            "**Cambio estructural y efecto Baumol.** Si los salarios crecen de forma parecida en sectores con avances desiguales de productividad, sube el coste relativo del sector más lento. Que aumente además su peso en el empleo depende de la demanda. Para medir el efecto de reasignación hay que comparar niveles de productividad, no basta con comparar tasas de crecimiento.",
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
            { nom: "Productividad agregada", sub: "Media ponderada por empleo, no por empresa.", cols: ["$\\Pi = \\sum_i w_i \\pi_i$, con $w_i =$ participación en el empleo"] },
            { nom: "Descomposición del crecimiento", sub: "Separa el rendimiento del cambio estructural.", cols: ["$\\Delta\\Pi = \\sum_i w_{i,0}\\Delta\\pi_i + \\sum_i \\pi_{i,1}\\Delta w_i$ (pesos iniciales y niveles finales, con producción aditiva)"] },
            { nom: "Efecto Baumol", sub: "Si el salario crece por igual en ambas ramas.", cols: ["El coste laboral por unidad crece más en la rama que mejora menos su productividad."] },
            { nom: "Prima de tamaño", sub: "Asociación empírica que puede variar entre sectores.", cols: ["Diferencia de productividad entre tramos de empleo"] },
            { nom: "Umbral regulatorio", sub: "Detectable como acumulación en el umbral.", cols: ["coste discreto al superar n empleados"] },
            { nom: "Ventaja comparativa", sub: "Explica el qué, no el con qué productividad.", cols: ["ficha 1.01: costes de oportunidad relativos"] },
            { nom: "Amplificación cíclica", sub: "Estructura sectorial más dualidad laboral.", cols: ["$\\dfrac{\\Delta \\text{empleo}}{\\Delta \\mathrm{PIB}}$ elevado"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: la aritmética de la brecha de productividad",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Dos países con **exactamente las mismas empresas**: la productividad por trabajador es idéntica en cada tramo de tamaño. Lo único que difiere es **cómo se reparte el empleo** entre esos tramos. El país A tiene el perfil español estilizado; el país B, el centroeuropeo.",
          ],
        },
        {
          tipo: "grafico",
          alto: 360,
          ejes: { x: "Tamaño", y: "Productividad" },
          dominio: { x: [0, 4], y: [0, 220] },
          marcasX: [],
          marcasY: [0, 50, 100, 150, 200],
          areas: [
            { puntos: [[0.12, 0], [0.12, 100], [0.88, 100], [0.88, 0]], color: "n2" },
            { puntos: [[1.12, 0], [1.12, 130], [1.88, 130], [1.88, 0]], color: "n2" },
            { puntos: [[2.12, 0], [2.12, 160], [2.88, 160], [2.88, 0]], color: "n2" },
            { puntos: [[3.12, 0], [3.12, 200], [3.88, 200], [3.88, 0]], color: "n2" },
          ],
          series: [
            { nombre: "País A: 140", color: "alerta", trazo: "discontinuo", grosor: 1.8, etiquetaEn: [4, 140], puntos: [[0, 140], [4, 140]] },
            { nombre: "País B: 154", color: "acento", trazo: "discontinuo", grosor: 1.8, etiquetaEn: [4, 154.2], puntos: [[0, 154.2], [4, 154.2]] },
          ],
          notas: [
            { x: 0.5, y: -18, texto: "< 10", ancla: "middle" },
            { x: 1.5, y: -18, texto: "10-49", ancla: "middle" },
            { x: 2.5, y: -18, texto: "50-249", ancla: "middle" },
            { x: 3.5, y: -18, texto: "250 +", ancla: "middle" },
          ],
          nota: "Los dos países hipotéticos tienen idénticas productividades por tramo. Cambia el empleo que pondera cada barra. Las medias son 140 y 154,2.",
        },
        {
          tipo: "tabla",
          cabecera: ["Tramo de empleo", "Productividad", "País A: empleo", "Aporta", "País B: empleo", "Aporta"],
          filas: [
            ["Menos de 10", "100", "40 %", "40,0", "25 %", "25,0"],
            ["De 10 a 49", "130", "20 %", "26,0", "20 %", "26,0"],
            ["De 50 a 249", "160", "15 %", "24,0", "17 %", "27,2"],
            ["250 o más", "200", "25 %", "50,0", "38 %", "76,0"],
            { celdas: ["Productividad agregada", "—", "100 %", "140,0", "100 %", "154,2"], clase: "total" },
          ],
          nota: "B supera a A en un **10,1 % respecto a A**. Con las productividades de cada tramo fijas, la única vía para modificar la brecha es cambiar el reparto del empleo. En la práctica, también podrían aumentar las productividades de A dentro de cada tramo.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Y ahora la otra mitad: el efecto Baumol, que va en dirección contraria.** Una economía con dos sectores, industria con productividad 120 que crece al 3 % anual, y servicios con productividad 90 que crece al 0,5 %. El empleo se desplaza un punto porcentual al año desde la industria hacia los servicios, por hipótesis del ejercicio.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Situación", "Productividad agregada", "Crecimiento anual"],
          filas: [
            ["Punto de partida (30 % industria)", "99,0", "—"],
            ["Diez años después (20 % industria)", "107,9", "0,87 %"],
            { celdas: ["Contrafactual: mismos pesos que al principio", "114,6", "1,47 %"], clase: "total" },
          ],
          nota: "La productividad industrial final es 161,27 y la de servicios 94,60. Trasladar diez puntos de empleo a servicios resta 6,67 unidades. Las tasas anuales compuestas sin redondear son 0,868 % y 1,474 %. Su diferencia es **0,61 puntos anuales**. Con niveles finales iguales, el efecto de la reasignación sería cero.",
        },
      ],
    },
    {
      titulo: "Caso práctico: el diagnóstico de la productividad española",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El estancamiento de la productividad española es uno de los pocos diagnósticos en los que hay consenso amplio, y aun así se comenta habitualmente con explicaciones incompatibles entre sí. Recorrer las candidatas con la aritmética de esta ficha permite ordenarlas.",
            "**La primera candidata es la composición sectorial.** Para medir su peso se aplica la descomposición a datos comparables. Al usar volúmenes encadenados hay que respetar su falta de aditividad y recurrir a contribuciones calculadas con ponderaciones compatibles.",
            "**La segunda es el tamaño empresarial.** La diferencia del 10,1 % es un ejemplo construido. Para interpretar una acumulación de empresas justo por debajo de un umbral legal hay que estudiar la selección alrededor del umbral y si cambian otras reglas al cruzarlo.",
            "**La tercera es la asignación del capital.** Durante la expansión previa a 2008, una fracción muy alta del crédito se dirigió a construcción y actividades inmobiliarias, sectores de productividad baja y decreciente. El resultado fue una economía que crecía mucho con productividad total de los factores prácticamente estancada, un fenómeno inusual que la contabilidad del crecimiento de la ficha 3.09 detecta como un residuo nulo o negativo pese a un fuerte crecimiento del producto. **No es que se invirtiera poco: es que se invirtió en lo que menos rendía a largo plazo**, y eso es un fallo de asignación, no de esfuerzo.",
            "**La cuarta es la calidad del empleo y de la formación.** El peso del empleo temporal —ficha 10.02— reduce los incentivos de la empresa a formar a quien va a marcharse en seis meses y los del trabajador a invertir en capital humano específico. A esto se suma un desajuste entre la formación adquirida y la demandada, con una distribución educativa muy polarizada entre titulados superiores y personas sin estudios postobligatorios, y una formación profesional históricamente pequeña en comparación con los países que sirven de referencia.",
            "**Cómo se ordenan las cuatro.** Ninguna es suficiente por sí sola, y las cuatro interactúan: la dualidad laboral facilita que sobrevivan empresas pequeñas de baja productividad, que a su vez forman poco, que a su vez usan más temporalidad. Lo que la aritmética de esta ficha aporta al debate es un criterio de **descarte**: cualquier explicación que no pase por la ponderación —por dónde trabaja la gente y con qué capital— no puede dar cuenta de una brecha agregada, por convincente que suene aplicada a una empresa concreta. Y cualquier política que mejore el interior de las empresas sin permitir que las buenas crezcan deja intacta la mitad del problema.",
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
            { t: "Confundir la productividad media de las empresas con la agregada", d: "La agregada es una media ponderada por empleo, no por número de empresas. Dos países con empresas idénticas tramo a tramo pueden diferir un 10 % en productividad agregada solo por dónde trabaja la gente. Por eso las comparaciones empresa a empresa y las macroeconómicas dan mensajes distintos y ambas son correctas." },
            { t: "Decir «España es una economía de servicios» sin distinguir cuáles", d: "La intensidad en conocimiento y el crecimiento de la productividad difieren entre ramas. El turismo receptor muestra que un servicio presencial también puede exportarse." },
            { t: "Atribuir todo el estancamiento de la productividad a mala gestión", d: "En el ejemplo, la reasignación resta 0,61 puntos anuales porque el empleo se desplaza a la rama con menor nivel de productividad al final del período." },
            { t: "Tratar el tamaño empresarial como causa exclusiva", d: "Las empresas grandes son más productivas y las productivas tienden a crecer: la relación va en ambos sentidos. Sin una estrategia de identificación, la correlación entre tamaño y productividad no autoriza a concluir que agrandar empresas eleve la productividad. Estudiar un umbral exige justificar los supuestos de identificación." },
            { t: "Creer que invertir mucho garantiza crecer en productividad", d: "España invirtió intensamente antes de 2008 con una productividad total de los factores estancada, porque el capital fue a construcción e inmobiliario. Lo que importa no es el volumen de inversión sino su asignación, y esa distinción es invisible en cualquier agregado de formación bruta de capital." },
            { t: "Leer el peso del turismo como un error de especialización", d: "Es una ventaja comparativa genuina y una fuente estable de ingresos exteriores. Lo que sí es cierto es que distintas especializaciones tienen distintas sendas de productividad, lo cual es un argumento sobre dinámica, no sobre si conviene o no explotar la ventaja que se tiene." },
            { t: "Comparar niveles de productividad entre países sin ajustar", d: "Los niveles dependen de la paridad de poder adquisitivo, de la composición sectorial, de cómo se mide el empleo —personas frente a horas— y de convenciones contables como los alquileres imputados. Las comparaciones fiables se hacen en variaciones y sobre sectores homogéneos, con la lógica de panel de la ficha 4.08." },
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
            "Todo lo dicho procede de operaciones concretas dentro del sistema de cuentas, y conviene saber cuáles para poder comprobarlo.",
          ],
          lista: [
            "El **valor añadido bruto por ramas de actividad** es la fuente directa de la estructura sectorial, y el **marco input-output** de la ficha 4.01 permite ver además la interdependencia: cuánto del turismo es realmente industria, transporte y agricultura arrastrados por la demanda final turística. Los porcentajes de peso sectorial cambian bastante según se midan de una forma o de otra.",
            "La **productividad por ocupado y por hora** se calcula dividiendo el VAB en volumen entre el empleo de las cuentas nacionales, que no coincide con el de la EPA ni con la afiliación. La medida por hora es preferible porque neutraliza la jornada parcial, y en España la diferencia entre ambas medidas no es despreciable. La ficha 10.02 explica de dónde viene cada cifra de empleo.",
            "La **cuenta satélite del turismo** es el instrumento oficial para medir un fenómeno que atraviesa muchas ramas y no constituye una por sí mismo. De ahí sale la cifra que se cita habitualmente, y su metodología —qué se imputa al turismo y qué no— determina el resultado más de lo que el debate público sugiere.",
            "La **contabilidad regional** ofrece el panel de comunidades autónomas con el que se estudian especialización y convergencia, con las advertencias sobre efectos fijos y errores agrupados de la ficha 4.08. Es donde mejor se ve que «la economía española» agrega realidades productivas muy distintas.",
            "Y los **alquileres imputados** de la vivienda en propiedad, que la ficha 1.01 mencionaba como el gran coste implícito registrado, engordan el sector servicios en varios puntos del PIB sin corresponder a ninguna transacción ni a ningún empleo. Al comparar el peso de los servicios entre países con distinta tasa de propiedad, esa convención importa.",
          ],
          cierre:
            "El aviso general es que **el peso de un sector no es un dato único, sino el resultado de decisiones de clasificación y de imputación**. Antes de construir un argumento sobre la especialización española conviene saber si la cifra utilizada incluye efectos indirectos, si mide empleo en personas o en horas y qué hace con los alquileres imputados.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "Dos países tienen empresas igual de productivas tramo a tramo. ¿Cómo puede diferir su productividad agregada en un 10 %?", a: "Porque la agregada es una media ponderada por el empleo de cada tramo. Si en uno el 40 % del empleo está en microempresas de productividad 100 y en el otro solo el 25 %, con más gente en empresas grandes de productividad 200, el agregado pasa de 140 a 154. Ninguna empresa es mejor: cambia dónde trabaja la gente." },
            { q: "¿Puede cerrarse la brecha sin reasignar empleo?", a: "Con las productividades fijas, no. Si cambia ese supuesto, un aumento proporcional del 10,14 % de las productividades de A aproxima su media a la de B sin modificar el empleo por tramos." },
            { q: "La productividad agregada crece un 0,87 % anual en lugar del 1,47 %. ¿Quién lo ha hecho mal?", a: "Ningún sector rinde peor en el segundo escenario. La mayor cuota de empleo de los servicios, cuya productividad final es menor, explica la diferencia." },
            { q: "España invirtió mucho antes de 2008 y su productividad total de los factores no creció. ¿Es contradictorio?", a: "No. Lo que importa no es cuánto capital se acumula sino en qué se coloca. Una fracción muy alta del crédito se dirigió a construcción e inmobiliario, sectores de productividad baja y decreciente, así que la economía crecía por acumulación de factores y no por eficiencia. La contabilidad del crecimiento de la ficha 3.09 lo detecta como un residuo nulo pese a un fuerte crecimiento del producto." },
            { q: "¿Por qué el tamaño empresarial no puede tomarse como causa sin más?", a: "Porque las empresas productivas también tienden a crecer, de modo que la relación es bidireccional y la correlación no identifica el efecto. Es endogeneidad de manual, y por eso los umbrales regulatorios son útiles: pueden aportar variación, aunque la selección en torno al corte puede invalidar el diseño de la ficha 4.07." },
            { q: "¿Por qué el peso de los servicios en el PIB no es un dato inequívoco?", a: "Porque depende de decisiones de clasificación e imputación. Los alquileres imputados de la vivienda en propiedad añaden varios puntos al sector servicios sin transacción ni empleo asociados, y el marco input-output revela que parte de lo atribuido al turismo es en realidad industria, transporte y agricultura arrastrados por su demanda final." },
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
              q: "Dos países tienen empresas igual de productivas en cada tramo de tamaño. ¿Pueden tener productividades agregadas distintas?",
              opciones: [
                "Sí: puede cambiar el peso del empleo en cada tramo de tamaño",
                "No: si las empresas son idénticas, la agregada es idéntica",
                "Solo si uno de ellos mide la productividad por hora y el otro por persona",
                "Sí, si sus tipos impositivos difieren",
              ],
              correcta: 0,
              porque: [
                "La agregada es una media ponderada por empleo, y basta con que la gente se distribuya distinto entre tramos. Dos países con empresas idénticas tramo a tramo pueden diferir un 10 % en productividad agregada solo por cómo se reparte el empleo entre esos tramos.",
                "La agregada no es la media de lo buenas que son las empresas: es esa media ponderada por cuánta gente trabaja en cada una.",
                "La unidad de medida es otra fuente de discrepancia distinta de la que plantea la pregunta.",
                "La fiscalidad puede influir en la distribución del empleo, pero no es lo que rompe la equivalencia en el enunciado.",
              ],
            },
            {
              q: "«España es una economía de servicios.» ¿Qué distinción permite estudiar la heterogeneidad tecnológica dentro de los servicios?",
              opciones: [
                "Nada: describe correctamente la estructura productiva",
                "Añadir que la industria conserva un peso mayor que en el resto de la UE",
                "Distinguir los intensivos en conocimiento de los que no lo son",
                "Precisar si se mide por empleo o por valor añadido",
              ],
              correcta: 2,
              porque: [
                "Describe un agregado que contiene realidades opuestas, y por eso no explica nada.",
                "La industria española pesa menos que la media de la UE, no más.",
                "La intensidad en conocimiento permite estudiar diferencias tecnológicas entre ramas. La exportabilidad es otra dimensión.",
                "La distinción entre empleo y valor añadido es pertinente, pero el problema de fondo es agregar servicios muy distintos.",
              ],
            },
            {
              q: "En el ejemplo, el empleo se desplaza a servicios de menor productividad final. ¿A qué se debe el menor crecimiento respecto al escenario con pesos constantes?",
              opciones: [
                "A la temporalidad del mercado de trabajo",
                "A un error de medición en la contabilidad nacional",
                "A la mala gestión de las empresas, que no invierten en tecnología",
                "Al cambio de composición del empleo",
              ],
              correcta: 3,
              porque: [
                "La temporalidad afecta a la formación y a la inversión específica, pero no es el mecanismo composicional que describe Baumol.",
                "No hay error de medición: el efecto es real y previsible.",
                "La gestión influye, y atribuirle todo el estancamiento ignora un efecto puramente composicional que opera sin que nadie gestione mal.",
                "El empleo se desplaza hacia la rama con menor productividad final. La diferencia entre las tasas anuales sin redondear es de 0,61 puntos.",
              ],
            },
            {
              q: "España invirtió intensamente entre 1999 y 2007 y su productividad total de los factores se estancó. ¿Cómo se explica?",
              opciones: [
                "El capital fue a construcción: importa en qué se invierte",
                "La productividad total de los factores no guarda relación con la inversión",
                "La inversión tarda unos quince años en trasladarse a la productividad",
                "La estadística de PTF no captura la inversión en vivienda",
              ],
              correcta: 0,
              porque: [
                "Una inversión elevada puede aumentar el producto por acumulación de capital sin elevar la PTF. Su asignación a construcción es una posible explicación, no una prueba causal.",
                "Sí la guarda, y estrecha: el problema del período no fue la cantidad invertida sino su destino.",
                "Quince años es un desfase inventado: parte de la inversión productiva rinde mucho antes.",
                "La cobertura del capital residencial depende de la serie. La PTF es un residuo, no una medida directa de inversión.",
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
            { ref: "Myro y García Delgado, Lecciones de Economía Española", nota: "el manual de referencia; los capítulos de estructura productiva y especialización son el complemento natural de esta ficha." },
            { ref: "Banco de España, Informe Anual", nota: "el capítulo sobre productividad y tamaño empresarial se actualiza cada año con microdatos; la mejor fuente de cifras vigentes." },
            { ref: "INE, Contabilidad Nacional Anual y Directorio Central de Empresas", nota: "el VAB por ramas y la distribución real de empresas por tamaño; conviene mirar los datos antes de aceptar ningún porcentaje." },
            { ref: "Baumol, «Macroeconomics of Unbalanced Growth», 1967", nota: "el artículo original del efecto que lleva su nombre; corto y sorprendentemente actual." },
            { ref: "Garicano, Lelarge y Van Reenen, «Firm Size Distortions and the Productivity Distribution», 2016", nota: "cómo los umbrales regulatorios deforman la distribución de tamaños y cuánto cuesta en productividad agregada." },
          ],
        },
      ],
    },
  ],
});
