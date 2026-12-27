/* Ficha 11.10 — Divergencia y convergencia: por qué unos países son ricos. */

import {ampliarBases} from "../../avanzado/fundamentosHistoria.js";
export default ampliarBases({
  codigo: "11.10",
  titulo: "Divergencia y convergencia: por qué unos países son ricos",
  nivel: 4,
  bloque: "Historia económica",
  tiempo: "5 h",
  nucleo:
    "Es la pregunta más importante de la disciplina y la que peor sabemos contestar. Geografía, cultura e instituciones compiten como explicación, todas tienen evidencia a favor y ninguna resuelve el problema de que las causas candidatas son también consecuencias.",
  requiere: "11.01 De la economía orgánica a la industrial · 11.07 La segunda globalización · 4.07 Variables instrumentales",
  abre: "3.09 Crecimiento y productividad · 1.11 Escuelas heterodoxas · 1.10 Economía normativa · 10.01 Estructura productiva española",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Cierra el bloque la pregunta que lo motiva entero: **por qué unos países son ricos y otros no**. Lucas escribió que, una vez que uno empieza a pensar en ello, es difícil pensar en otra cosa, y la razón es de magnitud: las diferencias de nivel de vida entre países son mucho mayores que cualquier ganancia que pueda obtenerse mejorando la política económica dentro de uno. Nada de lo que estudian los otros bloques tiene un impacto comparable.",
            "**La primera cosa que hay que entender es la potencia del crecimiento compuesto, porque reencuadra el problema.** Dos países idénticos hoy, uno creciendo al 2 % y otro al 6 % anual, tardan cincuenta años en separarse por un factor de **casi siete a uno**. Eso significa que la pregunta relevante **no es por qué un país es pobre hoy** —hace tres siglos todos lo eran— sino **por qué unos empezaron a crecer antes o más deprisa y por qué otros no consiguen engancharse**. La divergencia moderna es el resultado acumulado de diferencias de tasa sostenidas durante generaciones.",
            "**La convergencia depende del punto de comparación.** En el modelo de Solow, con iguales determinantes del estado estacionario y en la misma senda tecnológica, un país más alejado por debajo de ese estado tiende a crecer más deprisa. La convergencia beta absoluta se estudia preguntando si, en promedio, las economías inicialmente más pobres crecieron más sin introducir controles. Los resultados dependen del periodo y de la muestra. Hay estudios que encuentran convergencia desde 2000, aunque algunos países se rezaguen. La convergencia condicional tiene en cuenta diferencias en los determinantes del estado estacionario. La reducción de la dispersión de la renta, llamada convergencia sigma, es otra cuestión.",
            "**La primera respuesta candidata es la geografía.** Clima, enfermedades endémicas, acceso al mar, calidad de los suelos y dotación de recursos afectan de forma directa a la productividad. La malaria reduce la esperanza de vida y la inversión en capital humano; estar sin salida al mar encarece todo el comercio; el trópico es agrícolamente más difícil de lo que parece. La correlación entre latitud y renta es fuerte y real. Su debilidad como explicación es que **la geografía no cambia y la posición relativa de los países sí**: Corea del Sur era pobre hace sesenta años con la misma geografía que hoy.",
            "**La segunda es la cultura.** Valores, confianza social, actitud ante el trabajo y el ahorro, cohesión y normas de reciprocidad influyen sin duda en el funcionamiento de una economía, y hay evidencia de que la confianza generalizada correlaciona con el desarrollo. El problema es doble: **la cultura es difícil de medir sin circularidad** —se acaba definiendo por sus resultados— y **cambia con la prosperidad tanto como la causa**. Las explicaciones culturales han envejecido especialmente mal: los mismos rasgos que se citaban para explicar el atraso de un país se han citado después para explicar su éxito.",
            "**La tercera, hoy dominante, son las instituciones.** La idea es que lo decisivo son las reglas del juego: derechos de propiedad seguros, cumplimiento de contratos, límites al poder arbitrario y acceso amplio a las oportunidades económicas. Acemoglu y Robinson distinguen entre instituciones **inclusivas**, que reparten el poder y permiten que mucha gente invierta e innove, y **extractivas**, diseñadas para que una minoría capture la renta. Su argumento es que las segundas pueden generar crecimiento durante un tiempo pero no sostenerlo, porque bloquean la destrucción creativa que amenaza a quien manda.",
            "**Y aquí aparece el problema metodológico que hace tan difícil zanjar la discusión.** Las instituciones no son exógenas: los países ricos pueden permitirse mejores instituciones, así que la correlación no identifica nada. Es endogeneidad de manual, la de la ficha 4.07. Las estrategias empleadas para resolverlo —usar la mortalidad de los colonos europeos como instrumento del tipo de colonización, o comparar zonas fronterizas con historias coloniales distintas— son ingeniosas y **han sido intensamente discutidas**, tanto por la calidad de los datos históricos como por la restricción de exclusión. Conviene por tanto tratar el consenso institucionalista como **la mejor hipótesis disponible y no como un resultado establecido**.",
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
            { nom: "Potencia del compuesto", sub: "Pequeñas diferencias de tasa, enormes de nivel.", cols: ["$\\text{ratio}_t = \\text{ratio}_0 \\left(\\dfrac{1+g_1}{1+g_2}\\right)^t$"] },
            { nom: "Regla del 70", sub: "Aproximación mental suficiente.", cols: ["años para duplicar $\\approx \\dfrac{70}{g\\,(\\%)}$"] },
            { nom: "Convergencia beta absoluta", sub: "Relación media sin controles adicionales.", cols: ["A menor renta inicial, mayor crecimiento medio posterior."] },
            { nom: "Convergencia beta condicional", sub: "Se controla por los determinantes del estado estacionario.", cols: ["Mayor crecimiento si se parte más abajo, a igualdad de condiciones."] },
            { nom: "Hipótesis geográfica", sub: "Fuerte correlación, mal explica los cambios.", cols: ["clima · enfermedad · acceso al mar"] },
            { nom: "Hipótesis cultural", sub: "Difícil de medir sin circularidad.", cols: ["confianza · normas · actitudes"] },
            { nom: "Hipótesis institucional", sub: "La dominante hoy, con reservas.", cols: ["inclusivas frente a extractivas"] },
            { nom: "Problema de identificación", sub: "Por qué la discusión sigue abierta.", cols: ["instituciones ⟷ renta: causalidad en ambos sentidos"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: lo que hacen unos pocos puntos de crecimiento",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Antes de discutir causas conviene fijar la magnitud del fenómeno que hay que explicar. Cuatro países parten del mismo nivel de renta por habitante y solo difieren en su tasa de crecimiento sostenida. Esto es lo que ocurre en cincuenta años, es decir, en una vida laboral.",
          ],
        },
        {
          tipo: "grafico",
          alto: 380,
          ejes: { x: "Años", y: "Índice" },
          dominio: { x: [0, 50], y: [0, 1950] },
          marcasX: [0, 10, 20, 30, 40, 50],
          marcasY: [0, 500, 1000, 1500],
          series: [
            {
              nombre: "6 % anual",
              color: "alerta",
              grosor: 2.6,
              etiquetaEn: [50, 1842],
              puntos: [[0, 100], [10, 179], [20, 321], [30, 574], [40, 1029], [50, 1842]],
            },
            {
              nombre: "3 %",
              color: "acento",
              grosor: 2.4,
              etiquetaEn: [50, 438],
              puntos: [[0, 100], [10, 134], [20, 181], [30, 243], [40, 326], [50, 438]],
            },
            {
              nombre: "2 %",
              color: "tinta2",
              grosor: 2.2,
              etiquetaEn: [50, 269],
              puntos: [[0, 100], [10, 122], [20, 149], [30, 181], [40, 221], [50, 269]],
            },
            {
              nombre: "1 %",
              color: "tinta",
              trazo: "discontinuo",
              grosor: 2,
              etiquetaEn: [50, 164],
              puntos: [[0, 100], [10, 110], [20, 122], [30, 135], [40, 149], [50, 164]],
            },
          ],
          nota: "Con el mismo nivel inicial y tasas anuales constantes, en 50 años la renta del país que crece al 6 % alcanza 11,2 veces la del que crece al 1 %. Una diferencia de un punto anual entre el 3 % y el 2 % se traduce en una renta aproximadamente un 63 % mayor al final del periodo. Los índices se redondean después de aplicar el crecimiento compuesto.",
        },
        {
          tipo: "tabla",
          cabecera: ["Crecimiento anual", "Duplica la renta cada", "Multiplicador en 50 años", "Frente al 1 %"],
          filas: [
            ["1 %", "70 años", "×1,6", "—"],
            ["2 %", "35 años", "×2,7", "×1,6"],
            ["3 %", "23 años", "×4,4", "×2,7"],
            { celdas: ["6 %", "12 años", "×18,4", "×11,2"], clase: "total" },
          ],
          nota: "La **regla del 70** aproxima los años de duplicación dividiendo 70 por la tasa anual expresada en porcentaje. Al 4 % da 17,5 años frente a unos 17,7 con logaritmos. Para comparar una mejora de nivel y otra de tasa hay que fijar una trayectoria de referencia y un horizonte. Con renta inicial 100 y crecimiento de referencia cero, un salto inmediato del 5 % deja la renta en 105. Crecer al 1 % anual lleva a 104,06 al cuarto año y a 105,10 al quinto.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Y una advertencia sobre el otro extremo.** El crecimiento del 6 % sostenido durante cincuenta años es **rarísimo**: unos pocos países del este asiático lo han conseguido, y hacerlo desde muy atrás es más fácil que hacerlo desde delante, por el mecanismo de convergencia de la ficha 11.05. Ningún país líder ha crecido nunca a ese ritmo durante tanto tiempo, porque el líder tiene que inventar lo que los demás copian. **Convergencia y frontera son dos problemas distintos**, y confundirlos lleva a exportar recetas de países que estaban alcanzando a otros que ya están arriba, donde no funcionan del mismo modo.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: por qué esta pregunta se resiste",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Cerramos el bloque con una reflexión metodológica, porque la dificultad de esta pregunta enseña más sobre los límites de la economía empírica que cualquier respuesta concreta que se pueda dar.",
            "**El primer obstáculo es que no hay muestra.** Hay unos doscientos países, muchos de ellos no independientes durante buena parte del periodo relevante, y las observaciones no son independientes entre sí: comparten historia colonial, se copian políticas y se afectan mutuamente. Con doscientas observaciones correlacionadas y decenas de variables candidatas, la multiplicidad de la ficha 4.04 es abrumadora. No sorprende que las regresiones de crecimiento entre países de los años noventa hayan resistido tan mal el paso del tiempo: se probaron centenares de variables y siempre alguna salía significativa.",
            "**El segundo es que todo es endógeno con todo.** Las instituciones afectan a la renta y la renta permite mejores instituciones. La educación eleva la productividad y los países productivos invierten en educación. La confianza social facilita el comercio y el comercio genera confianza. Ninguna de las variables candidatas es exógena, y las estrategias de identificación de la ficha 4.07 —instrumentos históricos, fronteras artificiales, experimentos naturales coloniales— son las mejores disponibles y **descansan en restricciones de exclusión que no se pueden contrastar**.",
            "**El tercero es que el efecto que interesa opera en escalas de siglos.** Se puede evaluar con rigor el efecto de un programa de transferencias sobre la escolarización en cinco años. No se puede evaluar del mismo modo el efecto de un marco institucional sobre el crecimiento durante doscientos años, porque en ese plazo cambian todas las demás variables. **La econometría causal moderna es potentísima en preguntas pequeñas y sigue siendo débil en la pregunta grande**, y esa es una tensión real de la disciplina que conviene conocer.",
            "**El cuarto es la selección de casos.** Los éxitos son visibles y se estudian; los fracasos con las mismas políticas se olvidan. Varios países aplicaron políticas industriales parecidas a las de Corea del Sur sin resultados comparables, y esos casos rara vez aparecen en la discusión. Sin contarlos, cualquier lección extraída de los ganadores está sesgada, con el mismo mecanismo del sesgo de publicación de la ficha 4.04.",
            "**Qué se puede afirmar razonablemente, pese a todo.** Que las instituciones importan, aunque no sepamos con precisión cuáles ni cuánto. Que la apertura al comercio y a la tecnología ayuda, como muestran las fichas 11.05 y 11.09. Que la estabilidad macroeconómica es una condición necesaria y no suficiente. Que el capital humano importa, aunque su efecto medido sea menor de lo que la intuición sugiere. Y que **no existe una receta transferible**: los casos de éxito difieren mucho entre sí y varios violaron el consenso de política de su época. La modestia es aquí una conclusión empírica, no una pose retórica, y es probablemente el mejor cierre para un plan de estudios entero.",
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
            { t: "Preguntar por qué unos países son pobres", d: "Hace tres siglos lo eran todos. La pregunta correcta es por qué algunos empezaron a crecer y otros no consiguen engancharse, porque la divergencia moderna es el resultado acumulado de diferencias de tasa sostenidas durante generaciones, no un estado de partida." },
            { t: "Esperar convergencia automática de los países pobres", d: "Una relación media negativa entre renta inicial y crecimiento posterior es compatible con países que se alejan de la media. Hay que precisar los años, las economías incluidas y los controles utilizados." },
            { t: "Explicarlo todo con la geografía", d: "La correlación entre latitud y renta es fuerte y real, pero la geografía no cambia y la posición relativa de los países sí. Corea del Sur era pobre hace sesenta años con la geografía que tiene hoy. Sirve para explicar condiciones de partida, no trayectorias." },
            { t: "Recurrir a explicaciones culturales sin control de circularidad", d: "Si se mide una norma cultural a partir del mismo resultado que se quiere explicar, hay circularidad. Incluso con mediciones independientes cabe causalidad inversa, ya que el desarrollo también puede cambiar las normas." },
            { t: "Tomar el consenso institucionalista como resultado establecido", d: "Las instituciones no son exógenas: los países ricos pueden permitirse mejores instituciones. Las estrategias de identificación empleadas son ingeniosas y han sido intensamente discutidas, tanto por la calidad de los datos históricos como por la restricción de exclusión. Es la mejor hipótesis disponible, no un hecho probado." },
            { t: "Exportar recetas de países que estaban convergiendo a países que ya están en la frontera", d: "Crecer alcanzando a otro es más fácil que crecer inventando, porque se adopta en lugar de descubrir. Ningún país líder ha crecido nunca al 6 % durante cincuenta años. Convergencia y frontera son problemas distintos y admiten políticas distintas." },
            { t: "Fijarse en efectos de nivel e ignorar los de tasa", d: "Con una base estancada, cinco años de crecimiento al 1 % producen un nivel ligeramente superior al de una subida única del 5 %. La comparación del bienestar exige examinar también los costes y la renta de los años anteriores." },
            { t: "Aprender solo de los casos de éxito", d: "Varios países aplicaron políticas parecidas a las de los casos célebres sin resultados comparables, y esos fracasos rara vez se estudian. Sin contarlos, cualquier lección extraída de los ganadores está sesgada, con el mismo mecanismo del sesgo de publicación de la ficha 4.04." },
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
            "Toda esta discusión descansa en comparar niveles de renta entre países, que es exactamente lo que la contabilidad nacional hace peor.",
          ],
          lista: [
            "Comparar el PIB per cápita de dos países exige **paridad de poder adquisitivo**, porque los tipos de cambio de mercado no reflejan lo que cuesta vivir en cada sitio. Las estimaciones proceden del Programa de Comparación Internacional, y sus revisiones han movido en ocasiones la renta relativa de países enteros en porcentajes de dos cifras sin que nada real cambiara. Es el aviso de la ficha 10.07 llevado a su extremo.",
            "La **economía no observada** pesa mucho más en países de renta baja, donde buena parte de la actividad es autoconsumo o informal. Las cuentas nacionales la estiman con métodos indirectos y muy discutidos, de modo que la brecha medida entre países ricos y pobres es en parte una brecha de **cobertura estadística**.",
            "La **capacidad estadística** correlaciona con la renta, lo que introduce un sesgo incómodo: los países peor medidos son los que más se discuten en esta literatura. Varios episodios de revisión han cambiado el PIB de un país africano en porcentajes enormes de un año para otro al actualizar la metodología, sin que hubiera ocurrido nada económicamente.",
            "El **PIB per cápita es una media**, con todo lo que la ficha 4.02 advertía: no dice nada sobre distribución, y dos países con la misma media pueden tener realidades muy distintas. De ahí que la literatura de desarrollo use además indicadores de salud, educación y pobreza, que miden cosas que el agregado no capta.",
            "Y las **series históricas largas** que sostienen el gráfico de esta ficha son reconstrucciones con márgenes de error grandes, según la ficha 11.01. Sirven para formas de curva y órdenes de magnitud, y afirmaciones finas sobre cuándo exactamente un país adelantó a otro exceden lo que los datos aguantan.",
          ],
          cierre:
            "Con esto se cierra el bloque y, en cierto modo, el plan entero: **la pregunta más importante de la economía se investiga con los datos menos fiables de que dispone**. No es un motivo para renunciar a hacerla, sino para exigir a cualquier respuesta —incluida la propia— la modestia que sus fuentes imponen.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "Dos países iguales hoy crecen al 2 % y al 6 %. ¿Cómo están en cincuenta años?", a: "El segundo es casi siete veces más rico que el primero, y once veces más que uno que hubiera crecido al 1 %. Ninguno ha hecho nada visible en un año concreto: la diferencia entre el 2 % y el 3 % es imperceptible en cualquier momento y produce una brecha del 63 % en medio siglo. Ahí está la magnitud del fenómeno que hay que explicar." },
            { q: "¿Por qué puede cambiar la evidencia sobre convergencia beta absoluta?", a: "La relación media entre renta inicial y crecimiento posterior depende de la muestra y del periodo. La convergencia condicional, además, controla por determinantes del estado estacionario." },
            { q: "¿Cuál es la debilidad principal de la explicación geográfica?", a: "Que la geografía no cambia y la posición relativa de los países sí. La correlación entre latitud y renta es fuerte y real, y explica condiciones de partida, pero no trayectorias: Corea del Sur era pobre hace sesenta años con la misma geografía que tiene hoy." },
            { q: "¿Por qué es tan difícil demostrar que las instituciones causan el desarrollo?", a: "Porque son endógenas: afectan a la renta y la renta permite mejores instituciones, de modo que la correlación no identifica nada. Las estrategias de identificación empleadas —mortalidad de los colonos como instrumento, comparaciones fronterizas— son ingeniosas y descansan en restricciones de exclusión que no se pueden contrastar, y han sido intensamente discutidas." },
            { q: "¿Cuándo supera el crecimiento al 1 % anual a una mejora única del 5 % sobre una renta estancada?", a: "Al cabo de cinco años completos, porque 100 × 1,01 elevado a 5 da 105,10. Hasta el cuarto año el nivel de renta es mayor con la mejora inmediata." },
            { q: "¿Por qué las lecciones de los casos de éxito hay que tomarlas con cautela?", a: "Por selección: los éxitos se estudian y los fracasos con políticas parecidas se olvidan. Varios países aplicaron estrategias similares sin resultados comparables. Es el mismo mecanismo del sesgo de publicación de la ficha 4.04, y sin contar los fracasos cualquier receta extraída de los ganadores está sesgada." },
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
              q: "¿Cuál es la pregunta correcta sobre la desigualdad entre países?",
              opciones: [
                "Por qué la ayuda al desarrollo no ha funcionado",
                "Por qué unos países son pobres, dado que la mayoría lo es",
                "Por qué la renta mundial se concentra en tan pocos países",
                "Por qué algunos empezaron a crecer y otros no consiguen engancharse",
              ],
              correcta: 3,
              porque: [
                "La eficacia de la ayuda es una cuestión importante y muy posterior a la pregunta de fondo.",
                "Hace tres siglos lo eran todos: la pobreza es el estado por defecto y no requiere explicación especial.",
                "La concentración es la descripción del hecho, no la pregunta sobre su origen.",
                "La divergencia moderna es el fenómeno que hay que explicar, y formular la pregunta al revés lleva a buscar causas del estancamiento en lugar de causas del despegue.",
              ],
            },
            {
              q: "¿El modelo de Solow garantiza que todos los países pobres alcanzarán la renta de los ricos aunque difieran sus estados estacionarios?",
              opciones: [
                "Sí, aunque a un ritmo muy lento",
                "Sí: el modelo de crecimiento predice rendimientos decrecientes del capital",
                "No, y tampoco se observa convergencia condicional",
                "No, pueden acercarse a estados estacionarios diferentes",
              ],
              correcta: 3,
              porque: [
                "No es cuestión de ritmo: para muchos países la brecha no se ha reducido en absoluto.",
                "El rendimiento decreciente del capital por sí solo no garantiza que las economías compartan una trayectoria de largo plazo.",
                "Puede haber convergencia condicional aunque los países tiendan a estados estacionarios diferentes.",
                "El ahorro, la demografía y la tecnología condicionan la senda de largo plazo. Incluso cuando los países más pobres crecen más en promedio, no todos tienen que alcanzar el mismo nivel.",
              ],
            },
            {
              q: "¿Qué dificulta inferir causalidad de una correlación entre confianza social y desarrollo?",
              opciones: [
                "El desarrollo también puede modificar la confianza social",
                "Que no se pueden cuantificar",
                "Que solo se han aplicado a países europeos",
                "Que ignoran el papel de la geografía",
              ],
              correcta: 0,
              porque: [
                "Puede existir causalidad inversa. Una correlación aislada no permite distinguir los dos sentidos del efecto.",
                "La confianza puede medirse mediante encuestas, aunque la comparabilidad entre países sea difícil.",
                "Se han aplicado a todas las regiones del mundo.",
                "Compiten con la geografía como explicación; ignorarla no es su defecto principal.",
              ],
            },
            {
              q: "La renta parte de 100 y sin reformas seguiría constante. La primera la eleva un 5 % hoy y la mantiene en ese nivel. La segunda genera un crecimiento anual del 1 % desde hoy. ¿Cuál da mayor renta anual al final del quinto año?",
              opciones: [
                "Depende de la duración del mandato del gobierno",
                "La segunda, con una renta de aproximadamente 105,10",
                "La primera, porque su efecto se produce de inmediato",
                "Ambas dan exactamente 105",
              ],
              correcta: 1,
              porque: [
                "El ejercicio fija el horizonte en cinco años.",
                "Con crecimiento compuesto, 100 × (1,01)⁵ ≈ 105,10. La subida inmediata deja la renta en 105. La pregunta compara el nivel final, no la renta acumulada.",
                "La primera opción mantiene la ventaja durante los cuatro primeros años. Al quinto, la segunda la supera.",
                "Sumar cinco veces un punto ignora que el 1 % se aplica cada año sobre una base mayor.",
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
            { ref: "Acemoglu y Robinson, Por qué fracasan los países", nota: "la exposición divulgativa de la hipótesis institucional; conviene leerla junto a sus críticas." },
            { ref: "Diamond, Armas, gérmenes y acero", nota: "la defensa más ambiciosa de la explicación geográfica en escala milenaria; el contrapunto natural al anterior." },
            { ref: "Rodrik, Una economía, muchas recetas", nota: "por qué no existe una fórmula transferible y varios casos de éxito violaron el consenso de su época." },
            { ref: "Banerjee y Duflo, Repensar la pobreza", nota: "el giro hacia preguntas pequeñas y evaluables; ilustra bien la tensión entre rigor causal y relevancia de la pregunta." },
            { ref: "Acemoglu, Johnson y Robinson, «The Colonial Origins of Comparative Development», 2001", nota: "el artículo del instrumento de la mortalidad de los colonos; leer también el intercambio posterior sobre la calidad de esos datos." },
          ],
        },
      ],
    },
  ],
});
