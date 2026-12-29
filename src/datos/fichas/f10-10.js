/* Ficha 10.10 — Cuentas trimestrales, revisiones y datos en tiempo real. */

import {ampliarSEC} from "../../avanzado/sec.js";
export default ampliarSEC({
  codigo: "10.10",
  titulo: "Cuentas trimestrales, revisiones y datos en tiempo real",
  nivel: 4,
  bloque: "Economía española y contabilidad nacional",
  tiempo: "4 h",
  nucleo:
    "El primer dato de un trimestre y el definitivo pueden contar historias opuestas del mismo periodo. Y como las decisiones se toman con el primero, evaluar una política con la serie revisada es juzgar a alguien por información que no tenía.",
  requiere: "10.07 Producción, VAB y PIB · 4.10 Desestacionalización · 4.03 Probabilidad e inferencia",
  abre: "3.08 Política monetaria · 3.11 Deuda pública y sostenibilidad · 1.10 Economía normativa",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Las **cuentas nacionales trimestrales** existen porque la política económica no puede esperar dos años a saber qué está pasando. Su función es dar una estimación coherente y oportuna de los agregados, y para lograrlo **sacrifican precisión a cambio de rapidez**: se elaboran con una fracción de la información que estará disponible al final, se apoyan en indicadores parciales de frecuencia alta y se concilian después con la contabilidad anual. Ese compromiso es deliberado y está documentado, pero rara vez se tiene presente al comentar los datos.",
            "Una **edición** o *vintage* reúne los valores disponibles en una fecha. Si mantienes fijo el trimestre y cambias de edición, ves cómo ha variado la estimación. La serie de revisiones muestra su estabilidad. Otras fuentes de incertidumbre pueden persistir en todas las ediciones, como explica la ficha 4.03.",
            "**Las revisiones tienen causas identificables y no todas son del mismo tipo.** Llega **información nueva**: encuestas que se cierran, declaraciones fiscales que se presentan, cuentas anuales que se depositan. Se aplica la **conciliación con la contabilidad anual**, que obliga a repartir las diferencias entre los trimestres del año. Se recalculan los **filtros de desestacionalización** de la ficha 4.10, que al llegar nuevas observaciones modifican el pasado aunque el dato bruto no cambie. Y hay **cambios metodológicos** que alteran toda la serie histórica sin que la economía haya variado, como explicaba la ficha 10.07.",
            "**¿Hay sesgo?** Una revisión media estimada distinta de cero no lo demuestra. Compárense avances y versiones posteriores a un horizonte fijo, con suficientes trimestres y un contraste que tenga en cuenta la posible dependencia temporal. Es posible estudiar aparte la fase cíclica.",
            "**De ahí nace el problema de los datos en tiempo real**, que es la aportación conceptual de esta ficha. Si se quiere evaluar una decisión de política —una subida de tipos, un plan de estímulo, una regla fiscal— hay que juzgarla con **la información que existía cuando se tomó**, no con la serie revisada de hoy. Para eso existen las **bases de datos en tiempo real**, que conservan cada vintage tal como se publicó. Estimar una regla de política con datos revisados atribuye al decisor una información que no tenía, y produce el veredicto de que se equivocó cuando quizá acertó con lo que sabía.",
            "La **brecha de producción** depende de dos estimaciones. Si bajan el PIB y el potencial, la brecha puede subir cuando la caída relativa del potencial sea mayor. Calcula el cociente en ambas ediciones antes de atribuir un cambio de signo a la coyuntura.",
            "El **nowcasting** estima el presente y periodos muy próximos con la información disponible en cada fecha. En mayo, un modelo del PIB del segundo trimestre ya puede incorporar indicadores de abril y todavía desconoce junio. A principios de julio puede actualizar la misma estimación antes del avance. Para reproducir ambos cálculos hay que respetar los retrasos de publicación y las revisiones de los indicadores.",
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
            { nom: "Vintage", sub: "Un dato no es un número sino una sucesión.", cols: ["$y_t^{(v)} =$ estimación de $t$ publicada en $v$"] },
            { nom: "Revisión", sub: "La diferencia entre dos versiones del mismo dato.", cols: ["$r_t = y_t^{(v_2)} - y_t^{(v_1)}$"] },
            { nom: "Revisión media", sub: "Contrastar si la media poblacional difiere de cero.", cols: ["$\\bar r = \\dfrac{1}{n}\\sum_t r_t$"] },
            { nom: "Revisión absoluta media", sub: "La medida de magnitud, no de dirección.", cols: ["$\\mathrm{RAM} = \\dfrac{1}{n}\\sum_t |r_t|$"] },
            { nom: "Conciliación con lo anual", sub: "Reparte la diferencia entre trimestres.", cols: ["$\\sum$ trimestres $=$ dato anual"] },
            { nom: "Datos en tiempo real", sub: "Juzgar con lo que se sabía entonces.", cols: ["usar $y_t^{(v)}$ con $v =$ momento de la decisión"] },
            { nom: "Brecha de producción", sub: "Pueden revisarse el producto observado y el potencial en distinto sentido.", cols: ["$\\dfrac{Y - Y^*}{Y^*}$, con $Y^*$ estimado"] },
            { nom: "Nowcasting", sub: "Estimar el presente y periodos próximos.", cols: ["estimar t con indicadores ya publicados en la fecha de corte"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: cinco versiones del mismo trimestre",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Ejemplo simulado de versiones sucesivas de un mismo trimestre. Las fechas son ilustrativas. En la CNTR española, el avance se publica en torno a T+30 y los resultados detallados en torno a T+90 días.",
          ],
        },
        {
          tipo: "grafico",
          alto: 340,
          ejes: { x: "Versión", y: "% trimestral" },
          dominio: { x: [0, 5], y: [0, 0.85] },
          marcasX: [],
          marcasY: [0, 0.2, 0.4, 0.6, 0.8],
          areas: [
            { puntos: [[0.15, 0], [0.15, 0.7], [0.85, 0.7], [0.85, 0]], color: "n2" },
            { puntos: [[1.15, 0], [1.15, 0.5], [1.85, 0.5], [1.85, 0]], color: "n2" },
            { puntos: [[2.15, 0], [2.15, 0.4], [2.85, 0.4], [2.85, 0]], color: "n2" },
            { puntos: [[3.15, 0], [3.15, 0.6], [3.85, 0.6], [3.85, 0]], color: "n2" },
            { puntos: [[4.15, 0], [4.15, 0.3], [4.85, 0.3], [4.85, 0]], color: "alerta" },
          ],
          notas: [
            { x: 0.5, y: 0.76, texto: "0,7", ancla: "middle" },
            { x: 1.5, y: 0.56, texto: "0,5", ancla: "middle" },
            { x: 2.5, y: 0.46, texto: "0,4", ancla: "middle" },
            { x: 3.5, y: 0.66, texto: "0,6", ancla: "middle" },
            { x: 4.5, y: 0.36, texto: "0,3", ancla: "middle" },
            { x: 0.5, y: -0.06, texto: "Avance", ancla: "middle" },
            { x: 1.5, y: -0.06, texto: "1ª estim.", ancla: "middle" },
            { x: 2.5, y: -0.06, texto: "Rev. anual", ancla: "middle" },
            { x: 3.5, y: -0.06, texto: "2ª rev.", ancla: "middle" },
            { x: 4.5, y: -0.06, texto: "Definitivo", ancla: "middle" },
          ],
          nota: "Las cinco barras describen **el mismo trimestre**, publicado en cinco fechas distintas. El crecimiento va del **0,7 %** del avance al **0,3 %** del dato definitivo, pasando por un 0,4 % y volviendo a subir a 0,6 % antes de caer de nuevo. Ni siquiera la revisión es monótona: **la serie no converge de forma ordenada hacia la verdad**. Y conviene traducir la magnitud: en tasa anualizada, ese trimestre pasó de un **2,83 %** a un **1,21 %**, la diferencia entre una economía en clara expansión y otra que apenas se mueve.",
        },
        {
          tipo: "tabla",
          cabecera: ["Versión", "Crecimiento trimestral", "Anualizado", "Revisión respecto a la anterior"],
          filas: [
            ["Avance, a 30 días", "0,7 %", "2,83 %", "—"],
            ["Primera estimación, a 90 días", "0,5 %", "2,02 %", "−0,2 pp"],
            ["Tras la contabilidad anual", "0,4 %", "1,61 %", "−0,1 pp"],
            ["Segunda revisión anual", "0,6 %", "2,42 %", "+0,2 pp"],
            { celdas: ["Dato definitivo", "0,3 %", "1,21 %", "−0,3 pp"], clase: "total" },
          ],
          nota: "En **un solo trimestre**, los cuatro cambios sucesivos suman −0,4 puntos. Su media es −0,1 y la media de sus valores absolutos es (0,2 + 0,1 + 0,2 + 0,3) / 4 = 0,2 puntos. Los plazos son distintos. Para medir la revisión habitual a 90 días, toma de cada trimestre la diferencia entre la estimación a 90 días y el avance a 30. Aquí solo dispones de una observación de ese tipo, −0,2 puntos.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Y ahora el caso grave, que es cuando el dato entra en una regla.** Supongamos que en el momento de la decisión el PIB estimado era **100,7** y el producto potencial se estimaba en **102,0**. La brecha de producción resultaba de **−1,27 %**: una economía por debajo de su capacidad, que pide estímulo. Años después, el PIB se ha revisado a **100,3** y el potencial —recalculado con la serie revisada— a **99,6**. La brecha es ahora de **+0,70 %**: una economía recalentada, que pedía lo contrario.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["", "En tiempo real", "Con datos revisados"],
          filas: [
            ["PIB estimado", "100,7", "100,3"],
            ["Producto potencial estimado", "102,0", "99,6"],
            ["Brecha de producción", "−1,27 %", "+0,70 %"],
            { celdas: ["Tipo según la regla de Taylor", "2,36 %", "3,35 %"], clase: "total" },
          ],
          nota: "Para aislar el efecto de la brecha se fija el resto de la regla de Taylor en 3 % y se suma 0,5 veces la brecha en puntos porcentuales. Resultan 2,36 % y 3,35 %. El potencial estimado baja más que el PIB. El signo del cambio depende de ambas revisiones.",
        },
      ],
    },
    {
      titulo: "Caso práctico: cómo se lee la coyuntura sin engañarse",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Todo lo anterior tiene una traducción práctica en cómo seguir la economía sin caer en las trampas del calendario estadístico. Es la ficha que cierra el plan y conviene que deje un método, no solo un diagnóstico.",
            "**Primero, comparar coberturas.** Una afiliación administrativa y un puesto en una unidad productora residente pueden diferir en ámbito, referencia temporal y unidad de cuenta. Concílialos antes de interpretar una discrepancia como un fallo de medición.",
            "**Segundo, comparar horizontes.** El crecimiento intertrimestral ajustado describe el cambio reciente. El interanual recoge también lo sucedido durante los tres trimestres anteriores si se utiliza la misma serie. Comprueba los efectos de base y de calendario al cambiar de serie.",
            "**Tercero, poner las décimas en contexto.** Para evaluar una aceleración, estudia cómo se revisa la diferencia entre dos tasas consecutivas. Las revisiones de ambas pueden compensarse o reforzarse. Una medida de magnitud para una sola tasa resulta insuficiente.",
            "**Cuarto, distinguir nivel y variación.** Un simple cambio de referencia que multiplica todos los niveles por una constante conserva las tasas. Una revisión de fuentes o métodos puede alterar tanto los niveles como las tasas.",
            "**Y quinto, guardar la fecha del dato.** Al construir cualquier análisis con series históricas conviene anotar de qué vintage proceden, porque la serie de hoy no es la que se publicó entonces. Si el análisis pretende juzgar decisiones pasadas, **hay que usar la información que existía en ese momento**, no la actual. Esta es la regla que menos se cumple y la que más veredictos injustos ha producido sobre política económica.",
            "**El cierre del plan es, apropiadamente, un ejercicio de humildad sobre los datos.** Nada de lo aprendido en los nueve bloques anteriores funciona mejor que la información con la que se alimenta, y esa información es una estimación con incertidumbre, elaborada bajo convenciones explícitas y revisable. Saberlo no invalida el análisis económico: **es lo que lo hace honesto**, y es la diferencia entre alguien que usa datos y alguien que los cita.",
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
            { t: "Tratar el primer dato de un trimestre como definitivo", d: "En el ejemplo, la estimación pasa del 0,7 % al 0,3 %. Antes de atribuir la diferencia a una causa, identifica en qué edición cambió cada componente y qué información se incorporó." },
            { t: "Evaluar decisiones pasadas con la serie revisada", d: "Atribuye al decisor información que no tenía. Un banco central que veía una brecha de −1,27 % actuaba de forma coherente aunque la brecha revisada resulte ser +0,70 %. Para juzgar reglas de política hay que usar bases de datos en tiempo real, que conservan cada versión tal como se publicó." },
            { t: "Suponer que las revisiones son ruido aleatorio", d: "La media mide dirección, la revisión absoluta media mide magnitud. Para inferir un patrón cíclico hay que contrastarlo con varias observaciones comparables." },
            { t: "Usar la brecha de producción como si fuera un dato", d: "Depende del producto potencial, que no se observa y se estima con métodos que se revisan y que además siguen a la serie observada. En el ejemplo cambia de signo entre versiones, y con ella el tipo recomendado en casi un punto. Sobre magnitudes así se han construido reglas fiscales con consecuencias legales." },
            { t: "Tomar la revisión absoluta media como umbral de significación", d: "Una media histórica de 0,2 puntos no permite descartar una aceleración de 0,1. Compara los cambios entre tasas en sucesivas ediciones y examina la dispersión de esas revisiones a un horizonte común." },
            { t: "Incorporar indicadores aún sin publicar", d: "Para simular una estimación a 15 de mayo, excluye todo dato difundido después de ese día, incluso si se refiere a abril. Repite el cálculo con cada fecha de corte." },
            { t: "Ignorar que un cambio metodológico no es un cambio económico", d: "Los benchmarks recalculan toda la serie con nuevas fuentes y criterios, y pueden mover el nivel del PIB sin que nada haya ocurrido. Como el PIB es el denominador de las ratios de deuda y déficit, esas revisiones alteran cifras con efectos legales sin que ningún agente haya actuado." },
            { t: "Dar prioridad automática al registro", d: "Comprueba si las altas administrativas y el empleo estimado cubren las mismas unidades y fechas. Un cambio en los plazos de inscripción puede afectar al registro sin alterar las horas trabajadas." },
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
            "Esta ficha cierra el bloque y el plan, y su puente es hacia atrás: todo lo estudiado depende de datos con las propiedades que aquí se describen.",
          ],
          lista: [
            "El INE publica un **calendario de disponibilidad** y una **política de revisiones** que fija cuándo y por qué se modifican las series. Consultarlos antes de construir un análisis evita sorpresas, y es la información que permite saber qué vintage se está usando.",
            "Las **cuentas trimestrales** replican la secuencia de la ficha 10.06 con menos información: algunos eslabones se estiman directamente y otros se derivan por diferencia, y precisamente esos últimos son los que más se revisan. Saber cuál es cuál explica el patrón de las revisiones.",
            "La **desestacionalización** de la ficha 4.10 genera revisiones por sí sola: al llegar nuevas observaciones se recalculan los filtros y cambia el pasado, aunque el dato bruto no se haya tocado. Una parte apreciable de las revisiones que se atribuyen a información nueva es en realidad de este origen.",
            "El **encadenamiento** de la ficha 10.08 exige conciliar los trimestres con el dato anual, y ese proceso reparte diferencias entre los cuatro trimestres del año, generando revisiones que no responden a información nueva sobre ningún trimestre en particular.",
            "Y las **reglas fiscales europeas** aplican umbrales sobre saldos estructurales estimados a partir de un producto potencial que se revisa. Es el punto donde la incertidumbre estadística se convierte en obligación jurídica, y donde el aviso de la ficha 4.04 sobre aplicar reglas nítidas a magnitudes que no lo son cuesta más caro.",
          ],
          cierre:
            "Con esto se cierra el plan, y conviene que cierre así. La economía dispone de teoría sólida y de métodos exigentes, y ambos se aplican sobre **estimaciones con incertidumbre, convenciones explícitas y revisiones**. Trabajar sabiéndolo no debilita las conclusiones: las hace defendibles, que era el propósito del bloque 4 y de todo lo demás.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "El avance decía 0,7 % y el definitivo dice 0,3 %. ¿Se equivocó el instituto de estadística?", a: "La revisión acumulada es de −0,4 puntos. Para atribuirla a un error habría que reconstruir la información disponible en el avance y separar las correcciones de los efectos de nuevas fuentes, ajustes y cambios de método." },
            { q: "¿Por qué no se puede evaluar una decisión de política con la serie de hoy?", a: "Porque atribuye al decisor información que no tenía. Quien veía una brecha de −1,27 % actuaba de forma coherente aunque hoy la brecha revisada sea de +0,70 %. Para juzgar reglas de política existen bases de datos en tiempo real que conservan cada versión tal como se publicó." },
            { q: "¿Por qué la brecha de producción cambia de signo entre versiones?", a: "Porque el PIB baja de 100,7 a 100,3 y el potencial de 102 a 99,6. La brecha pasa de negativa a positiva. No implica un sesgo sistemático." },
            { q: "¿Son las revisiones ruido aleatorio?", a: "Hay que contrastarlo. Puede haber revisiones predecibles o nueva información no anticipable. Un solo trimestre no identifica un patrón." },
            { q: "¿Qué parte de las revisiones no viene de información nueva?", a: "Una parte apreciable. El recálculo de los filtros de desestacionalización modifica el pasado al llegar nuevas observaciones aunque el dato bruto no cambie, y la conciliación con la contabilidad anual reparte diferencias entre los cuatro trimestres. Además, los cambios metodológicos alteran toda la serie sin que la economía haya variado." },
            { q: "Un registro administrativo y una estimación de contabilidad nacional discrepan. ¿Cuál seguir?", a: "Depende de la pregunta. Para contar altas consultaría el registro. Para medir puestos interiores usaría las cuentas y conciliaría periodo, ámbito y unidad de medida antes de explicar la diferencia." },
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
              q: "Se publica el avance del PIB del trimestre con un crecimiento del 0,7 %. ¿Qué fiabilidad tiene?",
              opciones: [
                "Alta para la tasa trimestral, baja para la interanual",
                "Alta: el INE no publica hasta tener la información completa",
                "Limitada: se elabora con solo una parte de la información final",
                "Depende del trimestre: los de verano son menos fiables por la estacionalidad",
              ],
              correcta: 2,
              porque: [
                "Ambas se revisan; no hay tal asimetría.",
                "Se publica pronto precisamente porque la utilidad de un dato decae con el tiempo, y eso obliga a estimar con lo que hay.",
                "El avance utiliza información parcial. Para cuantificar cuánto suele cambiar, compararía muchas parejas de ediciones separadas por el mismo plazo.",
                "El patrón estacional por sí solo no permite ordenar los trimestres por fiabilidad. Habría que comparar sus revisiones históricas.",
              ],
            },
            {
              q: "Para juzgar si un banco central acertó con una decisión de hace cinco años, ¿qué datos hay que usar?",
              opciones: [
                "Los que tenía disponibles entonces, no la serie revisada",
                "Los datos revisados, corregidos por el error medio de revisión",
                "La media de ambas, para equilibrar los dos puntos de vista",
                "La serie revisada, que es la que refleja lo que realmente ocurrió",
              ],
              correcta: 0,
              porque: [
                "Un banco central que veía una brecha de producción del −1,27 % actuaba de forma coherente aunque la brecha revisada resulte otra. Juzgarlo con datos posteriores le atribuye información que no tenía.",
                "Corregir por el error medio no devuelve la información que había sobre la mesa aquel día.",
                "Promediar dos cosas conceptualmente distintas no produce el criterio correcto.",
                "Refleja lo que ocurrió y no lo que era observable al decidir, que es lo que se está evaluando.",
              ],
            },
            {
              q: "¿Son las revisiones de las cuentas nacionales ruido aleatorio?",
              opciones: [
                "Sí: por eso su media tiende a cero a largo plazo",
                "Sí, salvo en los años de cambio metodológico",
                "No, pero el sesgo es tan pequeño que puede ignorarse",
                "Pueden tener patrones sistemáticos que hay que contrastar",
              ],
              correcta: 3,
              porque: [
                "Una media cercana a cero tampoco excluye autocorrelación o patrones cíclicos.",
                "Incluso entre cambios de método hay que evaluar la previsibilidad de las revisiones.",
                "La importancia del sesgo se estima, no se presupone.",
                "Conviene contrastar la media y la previsibilidad en un historial de versiones con horizonte fijo. El signo de las revisiones no está determinado por el ciclo.",
              ],
            },
            {
              q: "¿Cuál es un ejemplo de nowcasting del PIB del segundo trimestre?",
              opciones: [
                "Esperar a la revisión anual y presentarla como la cifra conocida en mayo",
                "Estimar el trimestre en mayo con los indicadores publicados hasta ese día",
                "Proyectar el crecimiento de los próximos diez años con un modelo más complejo",
                "Reconstruir en mayo la serie de hace veinte años con las fuentes actuales",
              ],
              correcta: 1,
              porque: [
                "La revisión anual incorpora información posterior al corte de mayo.",
                "Ya hay señales sobre parte del trimestre. El modelo estima el agregado antes de su publicación y todavía debe prever parte de la actividad de las semanas siguientes.",
                "El horizonte de diez años corresponde a una proyección a largo plazo. La complejidad del modelo no determina su horizonte.",
                "Una reconstrucción de un periodo lejano con información actual es una estimación retrospectiva.",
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
            { ref: "BCE · Now-casting and the real-time data flow", url: "https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1564.pdf", nota: "Sección 1. Horizonte del nowcasting y fechas de publicación de los indicadores." },
            { ref: "Eurostat, Handbook on Quarterly National Accounts", nota: "cómo se elaboran, qué se estima directamente y qué se deriva, y por qué las revisiones tienen el patrón que tienen." },
            { ref: "INE, política de revisiones y calendario de disponibilidad", nota: "los documentos que dicen cuándo y por qué cambia cada serie española; imprescindibles antes de construir un análisis con ellas." },
            { ref: "Orphanides, «Monetary Policy Rules Based on Real-Time Data», 2001", nota: "el artículo que demostró que juzgar la política monetaria con datos revisados produce veredictos equivocados; el origen del enfoque." },
            { ref: "Croushore, «Frontiers of Real-Time Data Analysis», 2011", nota: "panorámica de qué cambia al usar vintages en lugar de series finales; útil para ver el alcance del problema." },
            { ref: "AIReF, informes sobre estimación del producto potencial", nota: "el caso español de la magnitud no observable que entra en reglas con consecuencias legales, con la incertidumbre explicitada." },
          ],
        },
      ],
    },
  ],
});
