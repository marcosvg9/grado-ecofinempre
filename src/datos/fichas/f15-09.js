/* Ficha 15.09 — Benchmarking y conciliación: Denton y Cholette-Dagum. */

import {ampliarSeries} from "../../avanzado/seriesPracticas.js";
export default ampliarSeries({
  codigo: "15.09",
  titulo: "Benchmarking y conciliación: Denton y Cholette-Dagum",
  nivel: 4,
  bloque: "Ajuste estacional y series oficiales",
  tiempo: "5 h",
  nucleo:
    "¿Cómo respetar una referencia anual cuando hay que preservar el perfil trimestral? Compara el reparto uniforme con Denton y mide cuánto cambia el crecimiento entre el cuarto trimestre y el primero.",
  requiere: "15.08 Política de revisiones · 15.01 El flujo del ajuste estacional · 4.01 Álgebra y optimización",
  abre: "15.10 Desagregación temporal · 15.11 Agregación directa e indirecta · 10.10 Cuentas trimestrales",

  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Para un flujo trimestral y una referencia anual con igual definición y cobertura, la suma de cuatro trimestres puede diferir del dato anual más completo. Si este último es vinculante, el objetivo es reproducirlo preservando la evolución del indicador trimestral. En una serie ajustada hay que justificar primero la restricción y decidir cómo tratar el calendario.",
            "El **benchmarking** es el procedimiento que impone la coincidencia. Toma la serie de alta frecuencia como **indicador de perfil** —dice cómo se reparte la actividad dentro del año— y el dato de baja frecuencia como **referencia de nivel** —dice cuánto hubo en total—. La operación consiste en modificar la serie trimestral lo menos posible para que sume el total anual, y la clave está en qué significa *lo menos posible*.",
            "Repartir el desfase en cuatro partes iguales cumple la restricción. Si la discrepancia cambia de un año al siguiente, esa corrección también cambia de golpe entre T4 y T1. Conviene medir el efecto sobre la tasa intertrimestral.",
            "**Denton de primeras diferencias** elige la trayectoria que minimiza la suma de los cambios al cuadrado de la corrección, sujeta a las restricciones anuales. La variante aditiva trabaja con diferencias de nivel. La proporcional suaviza los cocientes entre la serie conciliada y el indicador, lo que resulta útil para series positivas con tendencia.",
            "**Cholette y Dagum** generalizaron el planteamiento en dos direcciones útiles. Primera: admitir que el **indicador tenga sesgo** además de ruido, y estimarlo en lugar de suponer que solo hay que corregir el nivel. Segunda: admitir que la **referencia anual también tenga error**, lo que permite un benchmarking no vinculante en el que la serie trimestral no está obligada a sumar exactamente el total, sino a acercarse ponderando la fiabilidad de cada fuente. En cuentas nacionales suele usarse la versión vinculante, porque el dato anual es autoridad, pero la generalización importa cuando ambas fuentes son comparables.",
            "Conviene entender que el benchmarking **es una revisión más**, y de naturaleza distinta a las de la ficha 15.08. Cuando llega un dato anual nuevo, cambian trimestres ya publicados aunque su dato bruto y su ajuste no se hayan tocado: ha cambiado el ancla. Es una revisión contable, no estadística, y al documentar el origen de los movimientos de una serie conviene contabilizarla por separado.",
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
            { nom: "El problema", sub: "Dos estadísticas del mismo año.", cols: ["La suma de los trimestres no coincide con el dato anual"] },
            { nom: "Reparto de papeles", sub: "Cada fuente aporta lo suyo.", cols: ["Indicador: el perfil · referencia: el nivel"] },
            { nom: "Restricción", sub: "Lo que hay que cumplir.", cols: ["Para flujos aditivos, suma trimestral = total anual. En índices y saldos hay que definir la agregación apropiada."] },
            { nom: "Reparto uniforme", sub: "Control de referencia.", cols: ["Discrepancia $/\\,4$: puede crear saltos entre años"] },
            { nom: "Denton aditivo", sub: "Suaviza los cambios de la corrección.", cols: ["$\\min \\sum_t (d_t - d_{t-1})^2$ sujeto a la restricción anual"] },
            { nom: "Denton proporcional", sub: "Preferible con tendencia acusada.", cols: ["Para indicador positivo I, minimiza la suma de cuadrados de las diferencias sucesivas de x/I, respetando las restricciones."] },
            { nom: "Cholette-Dagum", sub: "La generalización.", cols: ["Admite sesgo del indicador y error en la referencia"] },
            { nom: "Vinculante o no", sub: "Cuánta autoridad tiene el dato anual.", cols: ["Vinculante: cuadra exacto · no vinculante: pondera fiabilidad"] },
            { nom: "Naturaleza contable", sub: "Qué tipo de revisión produce.", cols: ["La referencia condiciona el nivel. El método también puede modificar las tasas trimestrales."] },
          ],
        },
      ],
    },

    {
      titulo: "Ejemplo numérico: repartir 0,03, 0,09 y 0,15",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Usamos los doce índices redondeados de 15.01. Sus sumas ajustadas son **399,97**, **408,91** y **419,85**. Por hipótesis, no hay efecto de calendario y necesitamos conservar las medias anuales originales. Multiplicadas por cuatro, las referencias son **400,00**, **409,00** y **420,00**. Los desfases son **0,03**, **0,09** y **0,15**. Aquí aplicamos Denton aditivo sin penalización inicial.",
          ],
        },
        {
          tipo: "grafico",
          ejes: { x: "Trimestre", y: "Corrección aplicada" },
          dominio: { x: [1, 12], y: [0, 0.052] },
          marcasX: [1, 4, 8, 12],
          marcasY: [0, 0.01, 0.02, 0.03, 0.04],
          series: [
            {
              nombre: "Denton",
              color: "acento",
              etiquetaEn: [1.3, 0.047],
              puntos: [[1, 0.0047], [2, 0.0058], [3, 0.0081], [4, 0.0114], [5, 0.0158], [6, 0.0203], [7, 0.0247], [8, 0.0292], [9, 0.0336], [10, 0.0369], [11, 0.0392], [12, 0.0403]],
            },
            {
              nombre: "Reparto a partes iguales",
              color: "alerta",
              trazo: "discontinuo",
              etiquetaEn: [1.3, 0.0395],
              puntos: [[1, 0.0075], [2, 0.0075], [3, 0.0075], [4, 0.0075], [5, 0.0225], [6, 0.0225], [7, 0.0225], [8, 0.0225], [9, 0.0375], [10, 0.0375], [11, 0.0375], [12, 0.0375]],
            },
          ],
          nota: "El reparto a partes iguales es una **escalera**: constante dentro de cada año y con dos saltos verticales, entre los trimestres 4 y 5 y entre el 8 y el 9. Justo en los enlaces de ejercicio. La corrección de Denton **crece de forma continua**, de 0,0047 a 0,0403, sin un solo escalón. Ambas cumplen la restricción anual con idéntica exactitud: la diferencia está enteramente en el perfil.",
        },
        {
          tipo: "tabla",
          cabecera: ["Enlace de año", "Tasa en la serie ajustada", "Tras Denton", "Tras reparto igual", "Distorsión Denton", "Distorsión reparto"],
          filas: [
            ["2023 T4 → 2024 T1", "0,506 %", "0,510 %", "0,521 %", "0,004 pp", "0,015 pp"],
            { celdas: ["2024 T4 → 2025 T1", "0,629 %", "0,633 %", "0,643 %", "0,004 pp", "0,014 pp"], clase: "total" },
          ],
          nota: "En estos dos enlaces, el reparto uniforme altera la tasa más que Denton. El tamaño y el signo del efecto dependen de cómo cambien las discrepancias entre ejercicios.",
        },
        {
          tipo: "parrafos",
          items: [
            "Merece la pena ver por qué Denton produce esa curva. El problema es **minimizar la suma de los cuadrados de las diferencias sucesivas de la corrección**, sujeto a que las correcciones de cada año sumen la discrepancia correspondiente. Es un problema cuadrático con restricciones lineales, y su solución se obtiene resolviendo un sistema de ecuaciones que combina la condición de suavidad con los multiplicadores de las tres restricciones. No hay nada iterativo ni aproximado: es álgebra lineal directa, del tipo que trata la ficha 4.01.",
            "Un detalle técnico que sorprende al implementarlo. La función objetivo tiene un **núcleo no trivial**: sumar una constante a todas las correcciones no cambia la suma de sus diferencias. Eso hace que la matriz del sistema sea singular por sí sola, y solo las restricciones anuales la vuelven resoluble. En la práctica conviene añadir una regularización mínima para que el sistema sea numéricamente estable, y comprobar después que las sumas anuales cuadran exactamente, que es la verificación que no se puede saltar.",
            "La variante aditiva controla los cambios en unidades del indicador. Una corrección de un punto equivale al 2 % sobre 50 y al 0,5 % sobre 200. La variante proporcional trabaja con cambios relativos y exige especial cuidado ante ceros y cambios de signo.",
          ],
        },
      ],
    },

    {
      titulo: "Caso práctico: cuando el indicador y la referencia discrepan mucho",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El benchmarking se plantea como una operación mecánica, y lo es mientras la discrepancia sea pequeña. El caso interesante es el contrario: cuando la suma de los trimestres se aparta mucho del dato anual, la operación deja de ser inocua y **la pregunta correcta ya no es cómo repartir sino por qué discrepan tanto**.",
            "Una discrepancia grande y **estable en el tiempo** —el indicador siempre queda un 3 % por debajo— apunta a un problema de cobertura: el indicador mide una parte del fenómeno, no todo. Ahí el benchmarking funciona bien, porque lo que hace es precisamente reescalar el perfil al nivel correcto, y la generalización de Cholette-Dagum permite además estimar ese sesgo explícitamente en lugar de absorberlo en la corrección.",
            "Una discrepancia grande y **errática** es otra cosa. Significa que el indicador no está capturando bien el perfil intraanual, y entonces el benchmarking lo que hace es **imponer un perfil sobre otro** hasta que la suma cuadre. El resultado cumple la restricción y no significa nada: se está publicando un perfil trimestral que no procede de ninguna observación. La respuesta correcta no es un método de conciliación mejor sino **cambiar el indicador**, y así lo recogen las recomendaciones metodológicas.",
            "Existe un síntoma útil para distinguir ambos casos. Si se calcula la corrección de Denton y su magnitud es del orden de la variabilidad trimestral de la propia serie, el indicador está siendo sobrescrito. Si es un orden de magnitud menor, como en el ejemplo —correcciones de cuatro centésimas sobre variaciones trimestrales de medio punto—, la conciliación está haciendo lo que debe: retocar sin reescribir.",
            "Hay por último un caso que aparece con regularidad en cuentas nacionales y que conviene reconocer: la discrepancia **concentrada en un año concreto**. Suele deberse a un cambio metodológico en la estadística anual, a una revisión de referencia o a un cambio de perímetro. Ahí el benchmarking repartiría por toda la serie un desajuste que tiene una fecha y una causa conocidas, y lo correcto es tratarlo como lo que es —un escalón documentado, en el sentido de la ficha 15.04— antes de conciliar, no después.",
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
            { t: "Repartir por igual sin examinar los enlaces", d: "Si la corrección media cambia mucho entre años, comprueba su efecto sobre la tasa de T1." },
            { t: "Confundir Denton aditivo con un reparto uniforme", d: "Denton aditivo permite que la corrección varíe dentro del año. Penaliza sus cambios en unidades absolutas." },
            { t: "Conciliar sin mirar la magnitud de la corrección", d: "Si la corrección es del orden de la variabilidad trimestral de la serie, el benchmarking está sobrescribiendo el perfil del indicador en lugar de retocarlo. El resultado cumple la restricción y no informa de nada. La comprobación es comparar la corrección con la variación trimestral típica." },
            { t: "Aplicar benchmarking a una discrepancia con causa conocida", d: "Cuando el desajuste se concentra en un año por un cambio metodológico o de perímetro, repartirlo por toda la serie disuelve un problema que tiene fecha y explicación. Lo correcto es tratarlo antes como un escalón documentado y conciliar después." },
            { t: "Olvidar que el benchmarking es una revisión", d: "Al llegar un dato anual nuevo cambian trimestres ya publicados aunque su dato bruto y su ajuste no se hayan tocado: ha cambiado el ancla. Es una revisión de naturaleza contable, distinta de las estadísticas de la ficha anterior, y conviene contabilizarla por separado al explicar los movimientos de la serie." },
            { t: "Suponer que la referencia anual es infalible", d: "El planteamiento vinculante da autoridad total al dato anual, lo que es razonable en cuentas nacionales pero no siempre. La generalización de Cholette-Dagum admite error en la referencia y pondera la fiabilidad de ambas fuentes, y es lo apropiado cuando anual y trimestral tienen calidad comparable." },
            { t: "Verificar el resultado por su aspecto", d: "Una serie conciliada tiene siempre buen aspecto, porque el procedimiento suaviza. La verificación imprescindible es aritmética: comprobar que las sumas anuales coinciden exactamente con las referencias, cifra a cifra, y no fiarse de que el gráfico parezca correcto." },
            { t: "Conciliar cada serie por separado en un cuadro contable", d: "Aplicar Denton a cada partida del PIB de forma independiente hace que cada una cuadre con su total anual, pero no garantiza que la identidad entre partidas se mantenga trimestre a trimestre. La conciliación de un cuadro contable es un problema de más dimensiones que la de una serie aislada." },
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
            "En las cuentas trimestrales, la conciliación permite combinar información de diferentes frecuencias preservando movimientos a corto plazo.",
          ],
          lista: [
            "En los flujos originales, la referencia anual puede incorporar fuentes más completas. Para una serie desestacionalizada valora por separado si la restricción está justificada. Cuando hay efectos de calendario, Eurostat recomienda usar la referencia corregida de calendario si se impone la coherencia.",
            "La conciliación en cuentas nacionales tiene **dos dimensiones a la vez**, y esta ficha solo trata una. La temporal —que los trimestres sumen el año— es la que resuelve Denton. La **contable** —que el PIB siga siendo la suma de sus componentes en cada trimestre, según la identidad de la ficha 13.02— es un problema distinto y simultáneo. Resolverlas por separado no garantiza que ambas se cumplan, y el planteamiento completo es un problema de conciliación multidimensional.",
            "Cuando se trabaja con **volúmenes encadenados** aparece una dificultad de fondo. Los índices encadenados de la ficha 10.08 **no son aditivos**: la suma de los componentes en volumen no da el agregado en volumen, ni siquiera antes de conciliar. Imponer coherencia sobre magnitudes que son intrínsecamente no aditivas obliga a decidir dónde se coloca la discrepancia, y la práctica habitual es conciliar sobre valores nominales y derivar después los volúmenes.",
            "El benchmarking es también la operación que cierra la **desagregación temporal** de la ficha 15.10. Ahí no se concilia una serie observada con un total, sino que se construye la serie trimestral desde cero a partir del total anual y de un indicador; la restricción de suma es la misma y el instrumental, también. Denton aparece en ambos problemas porque en el fondo son el mismo con distinto punto de partida.",
            "Por último, una consecuencia sobre las **revisiones de referencia**. Cuando una revisión de referencia cambia los datos anuales de varias décadas, el benchmarking propaga ese cambio a todos los trimestres correspondientes. Una revisión que el usuario percibe como un cambio de nivel del PIB de un año concreto se traduce, por esta vía, en una modificación de toda la serie trimestral histórica.",
          ],
          cierre:
            "La consecuencia práctica: la coherencia entre frecuencias no sale gratis ni sale sola. Es una operación con criterio propio, y elegir mal el criterio deja huella justo en los enlaces de año.",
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
              q: "¿Por qué no se reparte la discrepancia anual a partes iguales entre los cuatro trimestres?",
              a: "Porque la corrección queda constante dentro de cada año y salta entre ejercicios, creando un escalón artificial en el enlace de año. En el ejemplo, con discrepancias de 0,03, 0,09 y 0,15, la corrección pasa de 0,0075 a 0,0225 de un trimestre al siguiente. Eso distorsiona la tasa del primer trimestre entre tres y cuatro veces más que Denton, y de forma sistemática.",
            },
            {
              q: "¿Qué minimiza exactamente el método de Denton?",
              a: "No la magnitud de la corrección, sino la suma de los cuadrados de las diferencias sucesivas de la corrección, sujeto a que las correcciones de cada año sumen la discrepancia correspondiente. Es decir, busca que la corrección evolucione lo más suavemente posible, lo que elimina los escalones en los saltos de año. Es un problema cuadrático con restricciones lineales que se resuelve con álgebra directa.",
            },
            {
              q: "¿Cuándo conviene la variante proporcional en lugar de la aditiva?",
              a: "Suele ser útil para un indicador positivo cuyo nivel varía mucho. Penalizar cambios de los cocientes permite comparar ajustes relativos en distintos puntos de la serie.",
            },
            {
              q: "La corrección de Denton resulta ser del mismo orden que la variación trimestral de la serie. ¿Qué indica?",
              a: "Puede señalar una discrepancia fuerte entre referencia e indicador. Hay que revisar unidades, cobertura, rupturas y fiabilidad antes de interpretar el perfil.",
            },
            {
              q: "¿Por qué conciliar cada partida del PIB por separado no basta en contabilidad nacional?",
              a: "Porque hay dos restricciones simultáneas y esa solo resuelve una. Aplicar Denton a cada partida hace que cada una sume su total anual, pero no garantiza que el PIB siga siendo la suma de sus componentes en cada trimestre. La conciliación temporal y la contable forman un problema multidimensional, y resolverlas por separado no asegura que ambas se cumplan.",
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
              q: "La discrepancia anual se concentra en un solo año por un cambio de perímetro. ¿Debe repartirse con Denton?",
              opciones: [
                "No, salvo que el cambio de perímetro afecte a más de un ejercicio",
                "Sí, aplicando la variante proporcional en lugar de la aditiva",
                "Sí: el método está diseñado para repartir cualquier discrepancia",
                "No: hay que tratar la causa, no disolverla en la serie",
              ],
              correcta: 3,
              porque: [
                "La duración del cambio no altera que su causa sea conocida.",
                "La variante no cambia el problema de fondo: se estaría repartiendo algo que no es una discrepancia estadística.",
                "Está diseñado para discrepancias sin causa conocida, procedentes de que indicador y referencia miden con fuentes distintas.",
                "Repartirlo por toda la serie disuelve un problema que tiene una causa identificada y debe tratarse como tal. Suavizar un salto real lo esconde en lugar de documentarlo, y deja una serie que no describe ni lo de antes ni lo de después.",
              ],
            },
            {
              q: "¿Por qué la variante aditiva de Denton es problemática en series con tendencia fuerte?",
              opciones: [
                "Porque exige que la serie sea estacionaria",
                "Porque no garantiza que se cumpla la restricción anual",
                "Porque genera correcciones negativas al principio de la serie",
                "Porque controla cambios absolutos y su peso relativo varía",
              ],
              correcta: 3,
              porque: [
                "Ninguna de las dos variantes exige estacionariedad.",
                "La restricción se cumple en ambas variantes: es lo que las define.",
                "El signo de las correcciones depende de la discrepancia, no de la variante.",
                "La variante aditiva suaviza diferencias en unidades absolutas. En una magnitud que se ha multiplicado por tres a lo largo de la serie, la misma corrección absoluta es un porcentaje muy distinto al principio que al final.",
              ],
            },
            {
              q: "Llega el dato anual definitivo y cambian trimestres ya publicados cuyo dato bruto no se ha tocado. ¿Qué ha pasado?",
              opciones: [
                "Que se ha reestimado el modelo ARIMA con el dato nuevo",
                "Que ha cambiado el ancla anual del benchmarking",
                "Un error en la publicación anterior",
                "Un cambio en el método de ajuste estacional",
              ],
              correcta: 1,
              porque: [
                "La reestimación del ARIMA es otra fuente de revisión, distinta de esta.",
                "Que el benchmarking es una revisión: ha cambiado el ancla, no el dato ni el ajuste. Es una revisión de naturaleza contable, y conviene distinguirla de las que proceden del ajuste estacional o de los datos brutos.",
                "No hay error: el procedimiento funciona exactamente como está previsto.",
                "El método no ha cambiado; lo que ha cambiado es la referencia anual con la que hay que cuadrar.",
              ],
            },
            {
              q: "Con referencias anuales vinculantes para una serie de flujos, ¿qué comprobación aritmética es necesaria aunque por sí sola no acredita la calidad del perfil?",
              opciones: [
                "Comprobando que la serie no presenta saltos visibles entre ejercicios",
                "Comparando con la serie sin conciliar",
                "Comparando la suma de los cuatro trimestres con la referencia anual, antes de redondear",
                "Contrastando la estacionalidad residual",
              ],
              correcta: 2,
              porque: [
                "Una serie conciliada tiene siempre buen aspecto, porque el procedimiento suaviza por construcción.",
                "La comparación es informativa y no prueba que se haya cumplido la restricción.",
                "Es la verificación imprescindible y la única que no admite discusión: o cuadra o no cuadra.",
                "La estacionalidad residual diagnostica el ajuste estacional, no la conciliación.",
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
            { ref: "Eurostat · ESS Guidelines on Seasonal Adjustment, 2024", url: "https://ec.europa.eu/eurostat/documents/3859598/19355229/KS-GQ-24-012-EN-N.pdf#page=24", nota: "Coherencia anual, efectos de calendario y elección de la referencia." },
            { ref: "Denton, «Adjustment of Monthly or Quarterly Series to Annual Totals»", nota: "el planteamiento original de 1971 como problema de minimización cuadrática con restricciones; breve y sorprendentemente legible." },
            { ref: "Dagum y Cholette, Benchmarking, Temporal Distribution and Reconciliation Methods for Time Series", nota: "el tratamiento sistemático del problema, con la generalización que admite sesgo del indicador y error en la referencia." },
            { ref: "Fondo Monetario Internacional, Quarterly National Accounts Manual", nota: "cómo se aplica todo esto en la producción de cuentas trimestrales, con las recomendaciones sobre qué hacer cuando la discrepancia es grande." },
            { ref: "Eurostat, Handbook on Quarterly National Accounts", nota: "el marco europeo, incluida la interacción entre conciliación temporal, coherencia contable y volúmenes encadenados." },
          ],
        },
      ],
    },
  ],
});
