/* Ficha 11.09 — España: del atraso al desarrollismo y la integración europea. */

import {ampliarBases} from "../../avanzado/fundamentosHistoria.js";
export default ampliarBases({
  codigo: "11.09",
  titulo: "España: del atraso al desarrollismo y la integración europea",
  nivel: 2,
  bloque: "Historia económica",
  tiempo: "5 h",
  nucleo:
    "Un siglo largo de divergencia, quince años de convergencia acelerada al abrirse la economía, y después un país que se acerca a Europa a trompicones. La historia económica española es, en buena medida, la historia de cuándo decidió dejar de estar cerrada.",
  requiere: "11.05 Bretton Woods · 11.06 El giro de los ochenta · 10.01 Estructura productiva española",
  abre: "10.01 Estructura productiva · 10.02 Mercado de trabajo · 11.10 Divergencia y convergencia",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La pregunta clásica de la historiografía económica española es **por qué España no se industrializó al ritmo de sus vecinos** en el siglo XIX. Las respuestas apuntan a un conjunto de factores que se refuerzan: un mercado interior fragmentado por una orografía difícil y unas comunicaciones caras, una agricultura de baja productividad que no liberaba mano de obra ni generaba demanda, la pérdida temprana del imperio americano, una inestabilidad política crónica y un Estado con escasa capacidad recaudatoria. El resultado es un siglo en el que la brecha con Europa occidental **se ensancha en lugar de cerrarse**.",
            "Tras el auge exportador de la Primera Guerra Mundial, la Guerra Civil y la posguerra frenaron la recuperación. Durante la **autarquía**, el control de precios, divisas y comercio exterior coincidió con racionamiento, mercado negro y una industria muy protegida. La fecha exacta de recuperación de la renta por habitante de preguerra varía según la reconstrucción utilizada.",
            "**El Plan de Estabilización de 1959** se preparó en colaboración con el Fondo Monetario Internacional y la Organización Europea de Cooperación Económica (OECE, antecesora de la OCDE). Con las reservas de divisas bajo presión, España devaluó la peseta, introdujo medidas de estabilización y liberalizó parcialmente el comercio y la inversión. Al ajuste inicial le siguió una etapa de rápido crecimiento, favorecida también por la expansión europea.",
            "**El desarrollismo de los sesenta descansó en tres pilares que conviene nombrar**, porque los tres eran externos y ninguno permanente. El **turismo** aportó las divisas que financiaban las importaciones de bienes de equipo. Las **remesas** de los emigrantes que se fueron a Alemania, Francia y Suiza —cerca de dos millones de personas— hicieron lo propio y aliviaron la presión sobre el mercado de trabajo. Y la **inversión extranjera** trajo tecnología y capital. A eso se sumó un factor interno de enorme potencia: el **trasvase de trabajadores de la agricultura a la industria y los servicios**, que eleva la productividad agregada sin que mejore nada dentro de cada sector.",
            "**La crisis del petróleo coincidió con la transición política.** Los costes de la energía, la inflación y el deterioro del empleo complicaron el ajuste. Los **Pactos de la Moncloa de 1977** combinaron medidas de estabilización, moderación salarial y reformas. Ilustran cómo un acuerdo de rentas puede repartir los costes del ajuste.",
            "**La adhesión a la Comunidad Europea en 1986 fue el segundo gran movimiento de apertura**, y actuó por tres vías. Abrió el mercado y expuso a la industria a la competencia, lo que forzó una reconversión dura en siderurgia, naval y minería. Trajo **fondos estructurales** que financiaron una transformación de infraestructuras sin precedentes. Y aportó lo que suele llamarse **ancla institucional**: la disciplina de unas reglas externas que ningún gobierno podía relajar unilateralmente, primero para el mercado único y después para el euro.",
            "**Y de ahí al presente, con dos episodios que el bloque 10 estudia con detalle.** El largo ciclo expansivo desde mediados de los noventa hasta 2007 fue real en creación de empleo y muy sesgado hacia la construcción, con un crecimiento del crédito que encaja punto por punto en el patrón de la ficha 11.08. La crisis posterior fue más profunda y más larga que la europea, con la amplificación que produce la combinación de estructura productiva cíclica y dualidad laboral de la ficha 10.02, y el ajuste tuvo que hacerse sin tipo de cambio, es decir, por la vía de la devaluación interna de la ficha 10.09.",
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
            { nom: "Posición relativa", sub: "PIB real por habitante en paridad de poder adquisitivo.", cols: ["$100 \\cdot \\dfrac{y_{\\mathrm{ESP}}}{y_{\\mathrm{EUR}}}$"] },
            { nom: "Diferencial de crecimiento", sub: "Lo que mueve el ratio.", cols: ["$\\text{ratio}_t = \\text{ratio}_0 \\left(\\dfrac{1+g_{\\mathrm{ESP}}}{1+g_{\\mathrm{EUR}}}\\right)^t$"] },
            { nom: "Efecto del trasvase sectorial", sub: "Con productividades sectoriales constantes, solo cambia la composición del empleo.", cols: ["$\\Delta\\pi = \\sum_i \\pi_i \\Delta w_i$"] },
            { nom: "Restricción exterior", sub: "El límite real del desarrollismo.", cols: ["importar bienes de equipo exige divisas"] },
            { nom: "Fuentes de divisas", sub: "Las tres patas del modelo de los sesenta.", cols: ["turismo + remesas + inversión extranjera"] },
            { nom: "Ancla institucional", sub: "Reglas externas que nadie puede relajar solo.", cols: ["adhesión $\\Rightarrow$ compromiso creíble"] },
            { nom: "Ajuste sin tipo de cambio", sub: "Lo que quedó tras entrar en el euro.", cols: ["devaluación interna (ficha 10.09)"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: siglo y medio de acercarse y alejarse",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Usaremos una **serie didáctica** del PIB real por habitante de España como porcentaje del de Europa occidental, en paridad de poder adquisitivo. El ejercicio mantiene la misma referencia geográfica y de precios. Los valores ilustran el cálculo y no reproducen una serie oficial. Para comparaciones empíricas hay que fijar los países, la ponderación y la edición de las reconstrucciones históricas.",
          ],
        },
        {
          tipo: "grafico",
          alto: 380,
          ejes: { x: "Año", y: "% de Europa" },
          dominio: { x: [1950, 2020], y: [35, 100] },
          marcasX: [1950, 1960, 1975, 1985, 2000, 2020],
          marcasY: [40, 60, 80, 100],
          series: [
            {
              nombre: "España",
              color: "acento",
              grosor: 2.6,
              etiquetaEn: [2020, 89],
              puntos: [[1950, 43], [1955, 48], [1959, 52], [1960, 57], [1965, 66], [1970, 73], [1975, 79], [1980, 74], [1985, 70], [1986, 71], [1990, 76], [1995, 78], [2000, 84], [2007, 93], [2010, 89], [2013, 86], [2019, 89], [2020, 89]],
            },
            {
              nombre: "Europa",
              color: "tinta",
              trazo: "discontinuo",
              grosor: 1.6,
              etiquetaEn: [2020, 100],
              puntos: [[1950, 100], [2020, 100]],
            },
          ],
          puntos: [
            { x: 1959, y: 52, etiqueta: "Plan de Estabilización", guias: false },
            { x: 1975, y: 79, etiqueta: "1975", guias: false },
            { x: 1986, y: 71, etiqueta: "CEE", guias: false },
            { x: 2007, y: 93, etiqueta: "2007", guias: false },
          ],
          nota: "En el ejercicio, la posición relativa sube del 43 % al 52 % entre 1950 y 1959 y alcanza el 79 % en 1975. Retrocede nueve puntos hasta 1985, recupera terreno hasta 2007 y vuelve a caer siete puntos hasta 2013. La coincidencia temporal con aperturas y crisis orienta la explicación histórica. Aislar el efecto causal de cada política requeriría una comparación adicional.",
        },
        {
          tipo: "tabla",
          cabecera: ["Periodo", "Posición inicial", "Posición final", "Crecimiento anual compuesto de la posición relativa"],
          filas: [
            ["1960-1975 — desarrollismo", "57 %", "79 %", "+2,20 %"],
            ["1975-1985 — crisis y transición", "79 %", "70 %", "−1,20 %"],
            ["1985-2007 — integración europea", "70 %", "93 %", "+1,30 %"],
            { celdas: ["2007-2013 — crisis financiera", "93 %", "86 %", "−1,30 %"], clase: "total" },
          ],
          nota: "La primera fila muestra cómo pasar del 57 % al 79 % de la referencia europea. La ganancia total es de **22 puntos porcentuales** y la tasa anual compuesta del cociente es (79/57) elevado a 1/15, menos uno, aproximadamente **2,20 %**. Si el PIB real por habitante europeo creciese un 4 % anual, el español crecería un 6,29 % anual (1,04 × 1,022 − 1). El diferencial sería de 2,29 puntos anuales. Las filas segunda y cuarta ilustran retrocesos.",
        },
        {
          tipo: "parrafos",
          items: [
            "**El cambio en la composición del empleo** contribuyó al aumento de la productividad agregada. Para aislar este mecanismo, supongamos que, inicialmente, la agricultura concentra el 40 % del empleo y el resto de las ramas el 60 %.",
            "Con productividades sectoriales de 40 y 140, la media inicial es 0,40 × 40 + 0,60 × 140 = 100. Si el peso agrícola baja al 30 % y el resto sube al 70 %, la media pasa a 110. La **productividad agregada crece un 10 %** con productividades sectoriales constantes. Medir su contribución histórica exige datos de productividad y empleo por rama.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: 1959 y 1986, dos aperturas y una lección",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Los dos episodios de convergencia española siguen a los dos momentos en que el país decidió abrirse. Compararlos permite ver qué tienen en común y en qué se diferencian, y extraer algo más útil que la consigna de que abrirse es bueno.",
            "**El Plan de Estabilización de 1959 fue un ajuste de urgencia.** España había agotado sus reservas de divisas y no podía pagar sus importaciones: no era una elección estratégica sino una situación sin salida. Se devaluó la peseta, se liberalizaron parcialmente el comercio y la inversión extranjera, se contuvo el gasto público y se unificó el tipo de cambio. El coste inmediato fue una **recesión con caída del consumo y aumento del paro** que empujó a mucha gente a emigrar. El resultado a medio plazo fue quince años de crecimiento sin precedentes.",
            "**La adhesión de 1986 fue una decisión política de largo plazo con un componente económico.** No había urgencia de balanza de pagos: había una voluntad de anclar el país a un marco institucional europeo tras la dictadura. El coste también fue real —la reconversión industrial de siderurgia, naval y minería destruyó empleo concentrado en comarcas concretas, con el patrón de perdedores geográficamente localizados de la ficha 11.07— y el beneficio llegó por tres vías: mercado, fondos estructurales y disciplina institucional.",
            "**Lo que ambos comparten es el mecanismo.** Abrirse expone a la competencia, obliga a reasignar recursos desde actividades protegidas e improductivas hacia otras que pueden competir, y esa reasignación es la fuente del crecimiento. Es exactamente el término «entre sectores» de la descomposición de la ficha 10.01. Y en ambos casos **el coste llegó primero y concentrado, y el beneficio después y difuso**, que es la estructura temporal que hace estas decisiones políticamente tan difíciles.",
            "**Lo que los diferencia es la existencia de una red de compensación.** En 1959 no había ninguna: el ajuste lo pagaron los que perdieron su empleo y los que emigraron, sin prestaciones ni recolocación. En 1986 sí hubo fondos de reconversión, prejubilaciones y ayudas regionales — insuficientes según casi todos los análisis, pero existentes. Y la diferencia importa porque, como argumentaba la ficha 11.07, **una apertura sin compensación es eficiente y políticamente frágil**, y su reversión acaba costando más de lo que se ahorró.",
            "**La lección que dejan los dos episodios juntos.** Que el coste de estar cerrado se acumula sin que se note desde dentro, porque no hay término de comparación; y que se paga de golpe cuando la restricción exterior aprieta. Que abrirse funciona, pero funciona **con un coste real, concentrado y anterior al beneficio**. Y que la parte del proceso que España hizo peor las dos veces no fue la apertura sino **el acompañamiento**: la reconversión sin política industrial que reconstruyera el tejido de las comarcas afectadas dejó cicatrices que siguen visibles en el mapa económico del país.",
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
            { t: "Atribuir el desarrollismo a la planificación del régimen", d: "Los Planes de Desarrollo llegaron después del giro de 1959 y su eficacia es muy discutida. Lo que desató el crecimiento fue la apertura al exterior —divisas del turismo, remesas de emigrantes e inversión extranjera— y el trasvase de trabajadores del campo a la industria, no la planificación indicativa." },
            { t: "Confundir crecimiento con mejora de eficiencia", d: "Buena parte del avance de los sesenta vino de mover gente de un sector de productividad 40 a otro de 140, lo que eleva la media un 10 % sin que mejore nada dentro de ninguno. Ese motor se agota cuando el campo se vacía, y a partir de ahí crecer exige mejorar dentro de cada sector, que es mucho más difícil." },
            { t: "Atribuir todo el retraso a una sola política", d: "La destrucción de la guerra, las restricciones exteriores y la autarquía condicionaron la recuperación. La trayectoria de la renta por sí sola no identifica la contribución de cada factor." },
            { t: "Dar la convergencia por irreversible", d: "En la tabla se pierden nueve puntos entre 1975 y 1985 y siete entre 2007 y 2013. El crecimiento de la renta puede ser positivo y, a la vez, menor que el de la referencia." },
            { t: "Explicar la crisis española de los setenta solo por el petróleo", d: "El choque fue común a toda Europa y España lo sufrió peor porque coincidió con el final del franquismo y la transición: ningún gobierno en construcción podía imponer un ajuste. Se trasladó el encarecimiento a los precios internos y se sostuvo el empleo con deuda, y por eso los Pactos de la Moncloa llegan en 1977 y no en 1974." },
            { t: "Juzgar la reconversión industrial solo por el empleo destruido", d: "La comparación relevante no es con la situación previa sino con lo que habría ocurrido manteniendo sectores que no podían competir en un mercado abierto. Dicho esto, la crítica seria no es a la reconversión sino a su acompañamiento: sin política industrial que reconstruyera el tejido, las comarcas afectadas quedaron con cicatrices permanentes." },
            { t: "Tratar 1959 y 1986 como el mismo tipo de decisión", d: "El Plan de Estabilización fue un ajuste de urgencia con las reservas agotadas y sin ninguna red de compensación. La adhesión fue una decisión política de largo plazo, con fondos estructurales y ayudas de reconversión. Comparten mecanismo económico y difieren en margen de elección y en acompañamiento." },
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
            "La historia estadística española acompaña a la económica, y saber cuándo empieza cada serie evita comparaciones imposibles.",
          ],
          lista: [
            "Las **series históricas del PIB español** anteriores a los años cincuenta son reconstrucciones académicas, no estadística oficial. La contabilidad nacional española propiamente dicha arranca a mediados del siglo XX y se sistematiza después, con lo que cualquier comparación que cruce esa frontera mezcla naturalezas distintas, con el aviso de la ficha 11.01.",
            "Las **fuentes del desarrollismo** son especialmente reveladoras de qué importaba entonces: turismo, remesas de emigrantes e inversión extranjera se vigilaban con detalle porque eran las divisas que permitían importar bienes de equipo. Son partidas de la balanza de pagos de la ficha 3.10 elevadas a variable central de la política económica.",
            "La **adhesión a la Comunidad Europea** obligó a adoptar el sistema estadístico comunitario, precedente del SEC 2010 de la ficha 10.06, y por tanto a hacer las cuentas españolas comparables con las del resto. Buena parte de la homogeneidad que hoy damos por supuesta es consecuencia directa de 1986.",
            "El **peso de la construcción** en el ciclo previo a 2008 se lee directamente en el VAB por ramas y en la formación bruta de capital fijo, y las series muestran una proporción muy superior a la de los países del entorno. Es el dato que la ficha 10.01 usa para hablar de asignación del capital y la ficha 11.08, de auge de crédito.",
            "Y las **revisiones de las series españolas** han sido considerables, en parte por incorporación de la economía no observada y en parte por cambios metodológicos sucesivos. Comparar hoy la cifra de 1995 con la que se publicó entonces es un buen ejercicio para interiorizar el problema de los datos en tiempo real de la ficha 10.10.",
          ],
          cierre:
            "El punto práctico es que **la calidad de los datos españoles mejora justo cuando mejora la economía**, y por la misma razón: apertura, integración institucional y exigencias externas. Eso significa que los periodos peor medidos son precisamente los que más se discuten, y conviene tenerlo presente al leer cualquier cifra anterior a los años sesenta.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "¿Qué factores favorecieron el crecimiento del desarrollismo?", a: "La apertura de 1959, la expansión de la demanda europea, las divisas del turismo y las remesas, la inversión extranjera y la reasignación sectorial del empleo." },
            { q: "¿Cuánto creció España respecto a Europa entre 1960 y 1975?", a: "En la tabla se pasa del 57 % al 79 % de la referencia, un aumento de 22 puntos porcentuales. La tasa anual compuesta de la posición relativa es del 2,20 %. Para calcular el diferencial de tasas hace falta conocer también el crecimiento europeo." },
            { q: "¿Puede subir la productividad media sin mejoras dentro de los sectores?", a: "Sí. En el ejemplo, reducir del 40 % al 30 % el empleo relativo del sector de productividad 40 y trasladarlo al de productividad 140 aumenta la media de 100 a 110." },
            { q: "¿Por qué España sufrió peor la crisis de los setenta?", a: "Porque el choque del petróleo coincidió con el final del franquismo y la transición, y ningún gobierno en construcción podía imponer el ajuste que la situación exigía. Se trasladó el encarecimiento a los precios internos y se sostuvo el empleo con endeudamiento, hasta que los Pactos de la Moncloa de 1977 repartieron el coste mediante un acuerdo amplio." },
            { q: "¿Qué aportó la adhesión de 1986 además de mercado?", a: "Fondos estructurales que financiaron una transformación de infraestructuras sin precedentes, y sobre todo un ancla institucional: la disciplina de reglas externas que ningún gobierno podía relajar unilateralmente. El coste fue una reconversión dura en siderurgia, naval y minería, concentrada en comarcas concretas." },
            { q: "¿Es irreversible la convergencia con Europa?", a: "La serie ilustrativa pierde nueve puntos de posición relativa entre 1975 y 1985 y siete entre 2007 y 2013. La convergencia puede revertirse." },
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
              q: "¿Qué cambio de política económica de 1959 facilitó el crecimiento posterior?",
              opciones: [
                "La apertura al exterior de 1959, con turismo, remesas e inversión",
                "El aumento de la población activa por la incorporación de las mujeres al mercado laboral",
                "Los Planes de Desarrollo del régimen, que planificaron la industrialización",
                "La inversión pública en infraestructuras de la década anterior",
              ],
              correcta: 0,
              porque: [
                "El Plan de Estabilización de 1959 facilitó la apertura comercial y financiera. El turismo, las remesas y la inversión extranjera aportaron divisas durante la expansión posterior.",
                "La evolución de la participación laboral femenina abarca varias décadas y no identifica una medida del Plan de Estabilización.",
                "Los Planes llegaron después del giro de 1959 y su eficacia es muy discutida: atribuirles el crecimiento invierte el orden de los hechos.",
                "La inversión previa pudo contribuir al crecimiento, pero la pregunta se refiere al cambio de política de 1959.",
              ],
            },
            {
              q: "En el ejemplo, se traslada empleo del campo a la industria manteniendo fija la productividad de cada sector. ¿Demuestra el aumento de la media una mejora dentro de las ramas?",
              opciones: [
                "Sí, porque la industria incorporaba tecnología más avanzada",
                "Sí: la productividad media del país subió",
                "No es lo mismo: la media sube sin que mejore ningún sector",
                "No: el traslado sectorial no afecta a la productividad agregada",
              ],
              correcta: 2,
              porque: [
                "La industria sí incorporaba mejor tecnología, y ese es un efecto distinto y adicional al puramente composicional.",
                "La media sube, y conviene saber si sube porque alguien produce más o porque ha cambiado la composición del empleo.",
                "No es lo mismo: mover gente de un sector de productividad 40 a otro de 140 eleva la media sin que mejore nada dentro de cada sector. Es un efecto composicional, y tiene un límite claro: se agota cuando ya no queda gente en el sector de baja productividad. Confundirlo con mejora de eficiencia lleva a esperar que el crecimiento continúe cuando el mecanismo se ha acabado.",
                "Sí la afecta, y mucho: es precisamente el mecanismo descrito.",
              ],
            },
            {
              q: "A la vista de la tabla ilustrativa, ¿puede darse por irreversible la convergencia con Europa?",
              opciones: [
                "Sí: la pertenencia a la Unión Europea garantiza la convergencia a largo plazo",
                "Sí, salvo en periodos de recesión mundial",
                "No, el indicador cae nueve puntos entre 1975 y 1985 y siete entre 2007 y 2013",
                "No, pero los retrocesos se han recuperado siempre en menos de cinco años",
              ],
              correcta: 2,
              porque: [
                "La pertenencia facilita el proceso y no lo garantiza: hay miembros que llevan décadas sin acercarse.",
                "No es solo cuestión del ciclo mundial: el retroceso de 1975-1985 tuvo causas en buena medida internas.",
                "Las restas 79 − 70 y 93 − 86 muestran los dos retrocesos. La posición relativa depende de la evolución de ambas economías.",
                "La recuperación de esos retrocesos llevó bastante más de cinco años.",
              ],
            },
            {
              q: "¿Fueron 1959 y 1986 el mismo tipo de decisión?",
              opciones: [
                "Sí, y ambas se tomaron bajo presión de organismos internacionales",
                "No: 1959 fue un ajuste de urgencia y 1986, una elección",
                "Sí: ambas abrieron la economía española al exterior",
                "No: 1959 fue política y 1986 puramente técnica",
              ],
              correcta: 1,
              porque: [
                "El Plan de Estabilización sí respondió a presión externa con las reservas exhaustas; la adhesión fue una elección con años de negociación por delante.",
                "La primera fue un ajuste de urgencia con las reservas agotadas y sin red de compensación; la segunda, una decisión política de largo plazo. Tratar ambas como el mismo tipo de decisión borra que una se tomó sin alternativa y la otra con alternativas sobre la mesa y fondos de compensación negociados.",
                "Ambas abrieron la economía y lo hicieron en circunstancias y con márgenes de elección incomparables.",
                "La adhesión de 1986 fue una decisión eminentemente política; lo técnico vino después.",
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
            { ref: "Carreras y Tafunell, Historia económica de la España contemporánea", nota: "el manual de referencia; cubre desde el siglo XIX hasta hoy con las series cuantitativas detrás." },
            { ref: "Prados de la Escosura, Spanish Economic Growth, 1850-2015", nota: "la reconstrucción cuantitativa más cuidadosa de la serie española; imprescindible para saber qué se puede afirmar y qué no." },
            { ref: "Myro y García Delgado, Lecciones de Economía Española", nota: "el enlace con el bloque 10: estructura productiva y política económica reciente." },
            { ref: "Fuentes Quintana, «El Plan de Estabilización, veinticinco años después»", nota: "escrito por uno de sus protagonistas; explica la situación de partida y por qué no había alternativa." },
            { ref: "Tortella, El desarrollo de la España contemporánea", nota: "la interpretación del atraso decimonónico y de sus causas; buen contrapunto a las lecturas más institucionalistas." },
          ],
        },
      ],
    },
  ],
});
