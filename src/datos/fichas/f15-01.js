/* Ficha 15.01 — El flujo del ajuste estacional: de la serie bruta a la publicada. */

import {ampliarSeries} from "../../avanzado/seriesPracticas.js";
export default ampliarSeries({
  codigo: "15.01",
  titulo: "El flujo del ajuste estacional: de la serie bruta a la publicada",
  nivel: 3,
  bloque: "Ajuste estacional y series oficiales",
  tiempo: "4 h",
  nucleo:
    "Una serie ajustada no sale de pulsar un botón. Atraviesa pre-ajuste, descomposición, diagnóstico y conciliación, y en cada etapa alguien ha tomado una decisión que el dato final no muestra. Saber cuáles son esas decisiones es la diferencia entre leer un dato y creérselo.",
  requiere: "1.07 Números índice, tasas de variación y deflactación · 4.02 Estadística descriptiva y distribuciones",
  abre: "15.02 Pre-ajuste RegARIMA · 15.05 X-11 frente a SEATS · 15.06 JDemetra+",

  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una tienda que vende más todos los diciembres puede batir su récord anual y aun así tener una campaña más débil de lo habitual. Para medir ese cambio, distingue el movimiento de fondo o **tendencia-ciclo**, la pauta que se repite cada año o **estacionalidad** y la parte **irregular**. La serie ajustada conserva las fluctuaciones irregulares.",
            "Primero se estudia la serie bruta. En el **preajuste** se pueden estimar los efectos de días laborables, festividades móviles y sucesos excepcionales. Un modelo ARIMA describe la dependencia temporal que queda tras incluir estos efectos. Permite extender la serie para aplicar filtros centrados en los extremos. También existen filtros asimétricos. La ficha 15.02 desarrolla la estimación.",
            "La **descomposición** estima los componentes de la serie. X-11 utiliza medias móviles y SEATS deriva los filtros de un modelo de series temporales. Antes de interpretar un cambio excepcional, comprueba qué efectos se han reincorporado a la serie ajustada. Las fichas 15.04 y 15.05 explican estas decisiones.",
            "En el **diagnóstico** se busca estacionalidad residual y se evalúan la estabilidad y las revisiones. Un gráfico suave puede ocultar un patrón anual. Comprueba además si la publicación exige **conciliación** con un total anual o con otras series. Las fichas 15.07, 15.09 y 15.11 desarrollan estos controles.",
            "La **política de revisiones** determina qué se recalcula al recibir un dato. Con factores fijados para el año, una observación nueva puede dejar intactos los periodos anteriores. Si se reestiman todos los factores, la misma observación puede cambiar la lectura del pasado. Compara los cortes de información en las fichas 15.08 y 10.10.",
            "Merece la pena decir por qué esto tiene consecuencias prácticas y no solo metodológicas. **La política económica se decide sobre series ajustadas.** El titular de una décima de PIB, la lectura de si una economía ha entrado en recesión, la reacción de un banco central: todo se apoya en una serie que es el resultado de este procedimiento, con sus supuestos y su incertidumbre, y que se publica sin intervalo de confianza. La cifra ajustada tiene apariencia de dato observado y es en realidad una **estimación**.",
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
            { nom: "Descomposición multiplicativa", sub: "La habitual cuando la amplitud crece con el nivel.", cols: ["Xt = TCt · St · It"] },
            { nom: "Descomposición aditiva", sub: "Cuando la amplitud es constante.", cols: ["Xt = TCt + St + It"] },
            { nom: "Etapa 1 · pre-ajuste", sub: "Limpia y extiende la serie.", cols: ["RegARIMA: calendario, atípicos y predicciones"] },
            { nom: "Etapa 2 · descomposición", sub: "Separa los componentes.", cols: ["X-11 (promedios móviles) o SEATS (basado en modelo)"] },
            { nom: "Etapa 3 · diagnóstico", sub: "Comprueba que el resultado vale.", cols: ["Estacionalidad residual, estabilidad, revisiones"] },
            { nom: "Etapa 4 · coherencia", sub: "Revisa las restricciones pertinentes.", cols: ["Control anual y entre componentes. Conciliar cuando proceda."] },
            { nom: "Serie ajustada", sub: "Lo que se publica.", cols: ["Ajustada = bruta / factor estacional (multiplicativo sin otros efectos que retirar)"] },
            { nom: "Normalización de factores", sub: "Condición que deben cumplir.", cols: ["En el ejercicio de factores fijos su media es 1. Los factores variables pueden apartarse de esta condición en años concretos."] },
          ],
        },
      ],
    },

    {
      titulo: "Ejemplo numérico: doce trimestres, de principio a fin",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un índice de producción industrial con doce trimestres, de 2023 a 2025. **Esta serie recorre todo el bloque**: las fichas siguientes volverán sobre ella para corregirle el calendario, detectarle atípicos, descomponerla por dos métodos distintos y conciliarla con sus totales anuales. Aquí se hace la versión más simple posible del procedimiento, la razón a media móvil, que es el esqueleto de lo que hace X-11.",
            "El primer paso es estimar la **tendencia** con una media móvil centrada de cuatro términos. Para datos trimestrales hace falta la versión 2×4 —medio peso a los extremos— porque cuatro es par y una media simple quedaría descentrada entre dos trimestres. El segundo paso es dividir la serie bruta por esa tendencia: el cociente recoge estacionalidad e irregular. El tercero es **promediar esos cocientes por trimestre**, lo que cancela el componente irregular y deja el estacional. El cuarto es normalizarlos para que promedien 1.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Trimestre", "Factor estacional", "Interpretación"],
          filas: [
            ["T1", "0,9711", "−2,9 % respecto a la tendencia"],
            ["T2", "1,0520", "+5,2 %"],
            ["T3", "0,8709", "−12,9 %: el trimestre de las vacaciones"],
            { celdas: ["T4", "1,1060", "+10,6 %: campaña de fin de año"], clase: "total" },
          ],
          nota: "Los cuatro factores promedian 1. Esta normalización fija la escala del componente estacional. Al dividir niveles trimestrales distintos por sus factores, las sumas anuales pueden variar.",
        },
        {
          tipo: "grafico",
          ejes: { x: "Trimestre", y: "Índice" },
          dominio: { x: [1, 12], y: [84, 126] },
          marcasX: [1, 4, 8, 12],
          marcasY: [90, 100, 110, 120],
          series: [
            {
              nombre: "Serie bruta",
              color: "alerta",
              etiquetaEn: [1.3, 122],
              puntos: [[1, 96.2], [2, 104.8], [3, 87.5], [4, 111.5], [5, 98.4], [6, 107.1], [7, 89.2], [8, 114.3], [9, 101.0], [10, 110.2], [11, 91.4], [12, 117.4]],
            },
            {
              nombre: "Serie ajustada",
              color: "acento",
              etiquetaEn: [5.4, 122],
              puntos: [[1, 99.06], [2, 99.62], [3, 100.47], [4, 100.82], [5, 101.33], [6, 101.81], [7, 102.42], [8, 103.35], [9, 104.0], [10, 104.75], [11, 104.95], [12, 106.15]],
            },
            {
              nombre: "Tendencia estimada",
              color: "tinta2",
              trazo: "discontinuo",
              etiquetaEn: [8.9, 122],
              puntos: [[3, 100.28], [4, 100.84], [5, 101.34], [6, 101.90], [7, 102.58], [8, 103.29], [9, 103.95], [10, 104.61]],
            },
          ],
          nota: "La serie bruta presenta diferencias de 24 a 26 puntos entre mínimos y máximos anuales. La ajustada crece con mayor regularidad. La media móvil centrada 2 × 4 pierde dos trimestres a cada extremo, a menos que se amplíe la serie.",
        },
        {
          tipo: "tabla",
          cabecera: ["", "T2 sobre T1", "T3 sobre T2", "T4 sobre T3", "T1 siguiente sobre T4"],
          filas: [
            ["Tasa con serie bruta", "+8,9 %", "−16,5 %", "+27,4 %", "−11,7 %"],
            { celdas: ["Tasa con serie ajustada", "+0,6 %", "+0,9 %", "+0,3 %", "+0,5 %"], clase: "total" },
          ],
          nota: "Tras retirar la estacionalidad estimada, la serie conserva la tendencia-ciclo y la irregularidad. En este ejercicio no se ha corregido por días hábiles.",
        },
        {
          tipo: "parrafos",
          items: [
            "Las sumas de los cuatro índices trimestrales brutos son **400,00**, **409,00** y **420,00**. Con los datos ajustados del gráfico redondeados a dos decimales se obtienen **399,97**, **408,91** y **419,85**. Para expresar el índice medio de cada año, divide esas sumas por cuatro. La diferencia entre ambas series puede ser legítima.",
            "**¿Conviene imponer una restricción anual?** Primero identifica el objetivo de la publicación y los efectos del calendario. Eurostat aconseja justificar la restricción por necesidades estadísticas o de los usuarios. Si hay efectos de calendario y se necesita coherencia, se toma como referencia la serie corregida de calendario. En 15.09 probaremos qué ocurre al imponer una referencia concreta.",
          ],
        },
      ],
    },

    {
      titulo: "Caso práctico: por qué dos institutos publican cifras distintas",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un mismo país puede tener dos estimaciones oficiales del mismo trimestre que no coinciden, y no por error de nadie. Ocurre porque el ajuste estacional acumula decisiones y basta con que dos de ellas difieran para que el resultado se separe unas décimas. Recorrer cuáles son esas decisiones es la mejor forma de entender el procedimiento.",
            "Primero, compara los **métodos de descomposición** y el tratamiento de los extremos. Después revisa los **atípicos**. Un impulso afecta a un periodo y un escalón representa un cambio persistente de nivel. La asignación del efecto a un componente y su reincorporación influyen en la lectura del dato ajustado.",
            "La tercera es la **corrección de calendario**. Cuántos regresores se incluyen —un solo indicador de días laborables o seis coeficientes de día de la semana—, si se corrige la Semana Santa y con qué ventana, si se trata el año bisiesto por separado. Estas opciones mueven décimas, y en un trimestre con Semana Santa cambiando de mes pueden mover más. Es la ficha 15.03.",
            "La cuarta decisión es la **agregación directa o indirecta**. Con dos series aditivas y el mismo filtro lineal fijo, filtrar la suma equivale a sumar las series filtradas. Si se eligen modelos, transformaciones o calendarios distintos, el resultado puede cambiar. La ficha 15.11 compara las dos vías mediante diagnósticos y revisiones.",
            "La conclusión práctica no es descreída sino operativa. Ante una discrepancia entre dos cifras ajustadas, la pregunta útil no es cuál está bien, sino **en qué punto del flujo se han separado**. Casi siempre se localiza, y casi siempre resulta que ambas son defendibles bajo su propio conjunto de decisiones. Eso también significa que comparar la serie ajustada de un país con la de otro exige comprobar que se han ajustado igual, y por eso Eurostat publica directrices comunes y recomienda una herramienta común, que es la que trata la ficha 15.06.",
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
            { t: "Tratar la serie ajustada como un dato observado", d: "Es una estimación producida por un procedimiento con supuestos, y se publica sin intervalo de confianza, lo que le da una apariencia de precisión que no tiene. Los valores de los últimos trimestres son además los más inciertos, porque dependen de predicciones y se revisarán cuando lleguen datos nuevos." },
            { t: "Creer que el ajuste es una operación única y mecánica", d: "Dos analistas competentes pueden producir series distintas del mismo dato bruto, según el método de descomposición, el tratamiento de atípicos, los regresores de calendario y la decisión de agregación. Ninguna es incorrecta: son decisiones distintas dentro de un margen defendible." },
            { t: "Comparar tasas de series bruta y ajustada", d: "Una tasa intertrimestral de la serie bruta y otra de la ajustada miden cosas distintas y sus magnitudes no son comparables: en el ejemplo, +27,4 % frente a +0,3 % para el mismo trimestre. Mezclarlas en una misma frase, o comparar la interanual bruta con la intertrimestral ajustada, es un error frecuente en prensa." },
            { t: "Suponer que el ajuste elimina el calendario", d: "Son dos correcciones distintas. La estacionalidad es el patrón que se repite cada año; los efectos de calendario dependen de cuántos días laborables tuvo el periodo concreto y de dónde cayó la Semana Santa, y varían de un año a otro. Una serie puede estar ajustada de estacionalidad y seguir contaminada por el calendario si no se corrigió en el pre-ajuste." },
            { t: "Confundir revisión del bruto con revisión del ajuste", d: "Compara dos ediciones del mismo trimestre. Si el nivel bruto coincide, revisa los factores, los modelos y la política de actualización antes de explicar la diferencia." },
            { t: "Pedirle al ajuste que separe el ciclo de la tendencia", d: "La descomposición estándar produce un componente conjunto de tendencia-ciclo, no dos separados. Separar tendencia de ciclo exige supuestos adicionales y bastante más discutibles, y ninguno de los métodos habituales de ajuste estacional lo hace por sí solo." },
            { t: "Ajustar series que no tienen estacionalidad", d: "Aplicar el procedimiento a una serie sin patrón estacional identificable no la deja igual: introduce ruido y puede crear estacionalidad espuria donde no la había. Por eso el flujo empieza siempre por un contraste de presencia de estacionalidad, y si no la hay, la serie se publica sin ajustar." },
            { t: "Dar por segura la igualdad o la discrepancia", d: "La media de dos sumas es la suma de las dos medias cuando se aplican los mismos pesos y periodos. Cambiar los filtros por rama puede romper esa igualdad. Comprueba además que la magnitud original sea aditiva." },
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
            "Para reconstruir una cifra del trimestre necesitas la serie de partida, el tipo de corrección y las restricciones que se decidieron mantener.",
          ],
          lista: [
            "Anota si la serie es bruta, corregida de calendario o ajustada de estacionalidad y calendario. Identifica también la fecha de publicación antes de comparar dos tasas.",
            "Distingue la coherencia de los flujos trimestrales originales con las cuentas anuales de la decisión de restringir la serie ajustada. Una diferencia de días laborables entre años puede cambiar legítimamente el total corregido. Documenta qué referencia has elegido y qué ocurre con las tasas trimestrales.",
            "En una **identidad aditiva** a precios corrientes, mide la discrepancia entre el agregado ajustado directamente y la suma de las partes ajustadas. Si se exige coherencia, documenta qué total se mantiene y cómo se distribuye cualquier diferencia.",
            "Buena parte de las series trimestrales **no se observan directamente**: se construyen distribuyendo un total anual conocido con la ayuda de indicadores de coyuntura que sí se miden con frecuencia trimestral. Esa operación es la desagregación temporal de la ficha 15.10, y es la columna vertebral de la contabilidad trimestral en la mayoría de los países. El dato trimestral es, en ese sentido, tanto una estimación como el ajuste que se le aplica después.",
            "Con **volúmenes encadenados**, comprueba primero si el agregado bruto ya difiere de la suma de las partes. La ficha 10.08 explica la pérdida de aditividad. Atribuir toda la diferencia al ajuste confundiría dos mecanismos.",
          ],
          cierre:
            "Entrega junto al dato una comprobación de la identidad pertinente. Si no procede sumar, explica la regla de agregación utilizada.",
        },
      ],
    },

    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            {
              q: "¿Por qué para datos trimestrales se usa una media móvil 2×4 y no una simple de cuatro términos?",
              a: "Porque cuatro es par y una media simple de cuatro trimestres queda centrada entre dos periodos, no sobre uno. La versión 2×4 da medio peso a los dos extremos y peso completo a los tres centrales, con lo que el resultado queda centrado sobre un trimestre concreto. Es el mismo motivo por el que con datos mensuales se usa una 2×12.",
            },
            {
              q: "Los factores estacionales estimados son 0,9711 · 1,0520 · 0,8709 · 1,1060. ¿Qué condición cumplen y por qué importa?",
              a: "Su media es 1. Esta normalización identifica la escala de los factores y deja abierta la posibilidad de que cambie el total anual.",
            },
            {
              q: "La serie bruta crece un 27,4 % en un trimestre y la ajustada un 0,3 %. ¿Cuál es correcta?",
              a: "Las dos tasas son compatibles. El 27,4 % incluye la pauta recurrente de fin de año. El 0,3 % describe la variación una vez retirados los efectos especificados. Incluso en la comparación interanual bruta puede influir un calendario distinto.",
            },
            {
              q: "¿Por qué la tendencia estimada por media móvil no cubre los primeros ni los últimos trimestres?",
              a: "La media móvil centrada 2 × 4 necesita dos observaciones a cada lado. En el ejercicio se pierden dos puntos al principio y dos al final. Para estimar el extremo podrían usarse predicciones o filtros asimétricos. Compara sus revisiones al recibir datos reales.",
            },
            {
              q: "La serie ajustada suma 399,97 en el año y la bruta 400,0. ¿Es un error de cálculo?",
              a: "La diferencia es compatible con el ajuste multiplicativo. Antes de conciliar, comprueba los efectos de calendario y si existe una necesidad justificada de coherencia anual.",
            },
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
              q: "Se publica que el PIB creció un 0,3 % en el trimestre, dato ajustado de estacionalidad. ¿Qué tipo de cifra es?",
              opciones: [
                "Un dato provisional que se convertirá en observado con la próxima publicación",
                "Un dato observado, medido directamente por el instituto de estadística",
                "Una previsión revisable hasta el cierre del ejercicio",
                "Una estimación basada en supuestos, sin intervalo publicado",
              ],
              correcta: 3,
              porque: [
                "Nunca pasa a ser observada: seguirá siendo el resultado de aplicar un procedimiento, y de hecho cambiará al reestimarse los factores.",
                "Lo observado es la serie bruta; la ajustada resulta de descomponerla con un método concreto.",
                "No es una previsión: se refiere a un trimestre ya transcurrido.",
                "Una estimación producida por un procedimiento con supuestos, publicada sin intervalo de confianza. Publicarla sin intervalo le da una apariencia de precisión que el procedimiento no respalda, y esa apariencia es la fuente de la mayoría de las malas lecturas.",
              ],
            },
            {
              q: "¿Elimina el ajuste estacional los efectos de calendario?",
              opciones: [
                "No: los efectos de calendario se corrigen únicamente en las series mensuales",
                "Sí, salvo la Semana Santa, que se corrige aparte por ser móvil",
                "Sí: la Semana Santa y los días laborables forman parte de la estacionalidad",
                "Solo si se incorpora también la corrección de los efectos de calendario pertinentes",
              ],
              correcta: 3,
              porque: [
                "Las series trimestrales también pueden estar afectadas por el calendario.",
                "La Semana Santa es el caso más visible de efecto de calendario, y no el único: los días laborables y el año bisiesto también lo son.",
                "El patrón estacional regular y los cambios de composición del calendario pueden requerir tratamientos distintos.",
                "Comprueba qué efectos se han estimado y retirado. Un día laborable adicional puede cambiar la producción industrial y tener un efecto distinto en el ocio.",
              ],
            },
            {
              q: "¿Coincide necesariamente la suma de las series ajustadas por separado con el ajuste directo de su total?",
              opciones: [
                "No, pero solo si los componentes tienen estacionalidades de signo contrario",
                "Sí: el ajuste conserva la aditividad",
                "Sí, salvo diferencias de redondeo",
                "No necesariamente. Los modelos y filtros pueden diferir",
              ],
              correcta: 3,
              porque: [
                "No es necesario que los patrones tengan signos contrarios.",
                "Cada serie tiene su propio patrón estacional, su propio modelo y sus propios atípicos: no hay razón para que el procedimiento conmute con la suma.",
                "La diferencia excede con mucho el redondeo y obliga a los institutos a decidir explícitamente qué enfoque publican.",
                "Un filtro lineal idéntico aplicado a todas las series sí conmuta con la suma. En la práctica los filtros, transformaciones o regresores seleccionados por serie pueden diferir.",
              ],
            },
            {
              q: "¿Puede el ajuste estacional separar la tendencia del ciclo?",
              opciones: [
                "Sí, aplicando después un filtro de medias móviles más largo",
                "Sí: son los dos componentes que quedan tras extraer la estacionalidad",
                "No: la descomposición estándar produce un componente conjunto de tendencia-ciclo",
                "No, salvo en series con más de treinta años de historia",
              ],
              correcta: 2,
              porque: [
                "Alargar el filtro suaviza más la serie, y no resuelve qué parte de esa suavidad es tendencia y qué parte es ciclo.",
                "Lo que queda tras extraer estacionalidad e irregular es un solo componente, no dos.",
                "Separar tendencia de ciclo exige supuestos adicionales sobre qué se considera potencial, que el ajuste estacional no hace ni pretende hacer.",
                "La longitud de la serie ayuda a estimar mejor, y no convierte un componente conjunto en dos separables sin supuestos.",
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
            { ref: "Eurostat · ESS Guidelines on Seasonal Adjustment, 2024", url: "https://ec.europa.eu/eurostat/documents/3859598/19355229/KS-GQ-24-012-EN-N.pdf/be954db6-64f5-c1a2-a0b8-0b4de2a5c707", nota: "Consulta los apartados 5.3 a 5.6. Distingue restricciones anuales, ajuste directo e indirecto y agregación de volúmenes encadenados." },
            { ref: "INE, notas metodológicas de la Contabilidad Nacional Trimestral", nota: "cómo se aplica todo esto al caso español, con las opciones concretas elegidas y su justificación." },
            { ref: "Ladiray y Quenneville, Seasonal Adjustment with the X-11 Method", nota: "el tratamiento detallado de los promedios móviles y de por qué se eligieron los filtros que se eligieron; más legible de lo que sugiere el tema." },
            { ref: "Banco de España, documentos ocasionales sobre análisis de coyuntura", nota: "el uso práctico de las series ajustadas para el seguimiento en tiempo real y las cautelas al interpretar el último dato." },
          ],
        },
      ],
    },
  ],
});
