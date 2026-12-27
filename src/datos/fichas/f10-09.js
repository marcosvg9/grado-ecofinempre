/* Ficha 10.09 — Coste laboral unitario, productividad y competitividad. */

import {ampliarSEC} from "../../avanzado/sec.js";
export default ampliarSEC({
  codigo: "10.09",
  titulo: "Coste laboral unitario, productividad y competitividad",
  nivel: 4,
  bloque: "Economía española y contabilidad nacional",
  tiempo: "4 h",
  nucleo:
    "¿Puede caer el coste laboral unitario mientras disminuye la producción? El resultado depende tanto de la remuneración media como de la productividad y de la composición del empleo. Para interpretarlo hay que medir el trabajo en unidades comparables.",
  requiere: "10.07 Producción, VAB y PIB · 10.02 Mercado de trabajo español · 3.10 Economía abierta",
  abre: "10.10 Cuentas trimestrales · 10.01 Estructura productiva española · 3.06 Oferta y demanda agregadas",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El **coste laboral unitario (CLU) nominal** relaciona la remuneración media de los asalariados con la producción real por unidad de trabajo del conjunto de ocupados. En la CNTR, la referencia agregada usa PIB en volumen y puestos equivalentes a tiempo completo (ETC). Puedes reconstruir una variante por hora con horas asalariadas en el primer cociente y horas totales en el segundo. La ficha 10.15 explica cómo elegir la unidad.",
            "**En una unión monetaria**, dos socios comparten moneda. La competitividad en costes depende de cómo evoluciona el CLU propio en relación con el ajeno. Aunque la remuneración nacional aumente, el coste relativo puede bajar si mejora la productividad o si el coste del socio crece más.",
            "Una depreciación puede abaratar la producción en moneda extranjera a costes internos dados. El resultado depende del traslado a precios, de los insumos importados y de los márgenes. Con moneda común, el ajuste nominal relativo también puede darse con aumentos salariales más lentos que los de los socios.",
            "**Efecto composición.** Si desaparecen puestos de baja productividad y las productividades sectoriales permanecen constantes, la productividad media aumenta. También puede subir la remuneración media si los puestos eliminados estaban peor pagados. Para conocer el signo del cambio del CLU calcula ambos cocientes.",
            "**Diagnóstico.** Separa el cambio dentro de cada sector del efecto de los nuevos pesos de empleo, como en la ficha 10.01. Repite el cálculo para la remuneración usando pesos asalariados. Mantén constantes la cobertura y la unidad de trabajo. La persistencia del resultado por sí sola no distingue un cambio tecnológico de una reasignación duradera.",
            "**Competitividad exterior.** Compara los costes relativos en moneda común y examina además calidad, logística, márgenes y diferenciación del producto. Una reducción de costes puede ampliar el margen empresarial sin reducir los precios de exportación.",
            "**Trabajo por cuenta propia.** En empresas de los hogares no constituidas en sociedad que no son cuasisociedades, la renta mixta (B.3) combina el trabajo del propietario y el rendimiento empresarial. El excedente de explotación (B.2) es otro saldo. Una tabla puede publicar B.2 y B.3 juntos. La remuneración de asalariados (D.1) excluye la renta mixta. Imputar al trabajo autónomo la remuneración media asalariada es una hipótesis analítica cuyo sesgo puede ir en ambos sentidos.",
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
            { nom: "Coste laboral unitario", sub: "Variante sectorial por persona.", cols: ["$\\mathrm{CLU} = \\dfrac{\\text{Remuneración}/\\text{asalariados}}{\\text{VAB en volumen}/\\text{ocupados}}$"] },
            { nom: "Forma equivalente", sub: "Se imputa al resto de ocupados la remuneración media asalariada.", cols: ["CLU = (D.1 × ocupados / asalariados) / VAB en volumen"] },
            { nom: "Variación", sub: "Lo que erosiona no son los salarios altos.", cols: ["Variación relativa exacta = (1 + tasa de remuneración media) / (1 + tasa de productividad) − 1"] },
            { nom: "Competitividad-coste relativa", sub: "Solo importa frente a los socios comerciales.", cols: ["CLU relativo $= \\dfrac{\\text{CLU propio}}{\\text{CLU de los socios}}$"] },
            { nom: "Tipo de cambio real", sub: "En unión monetaria, el nominal no ayuda.", cols: ["$\\mathrm{TCR} = \\mathrm{TCN} \\times \\dfrac{\\text{precios propios}}{\\text{ajenos}}$"] },
            { nom: "Devaluación interna", sub: "Lo que queda cuando no hay tipo de cambio.", cols: ["moderar el coste relativo o elevar la productividad"] },
            { nom: "Efecto composición", sub: "La productividad media puede subir por cambios de peso.", cols: ["destruir empleo de baja productividad ↑ la media"] },
            { nom: "Descomposición", sub: "Distingue mejora genuina de reasignación.", cols: ["Δπ = Σ wᵢ₀ Δπᵢ + Σ πᵢ₁ Δwᵢ (producción aditiva)"] },
            { nom: "Competitividad no-precio", sub: "Por qué se puede exportar con costes altos.", cols: ["calidad, diferenciación, tecnología"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: divergencia y ajuste sin moneda propia",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Dos países de una misma unión monetaria a lo largo de diez años. En el **país A** los salarios acumulan un **+12 %** y la productividad un **+3 %**. En el **país B**, un **+6 %** y un **+4 %**. Ninguno de los dos tiene tipo de cambio propio frente al otro.",
          ],
        },
        {
          tipo: "grafico",
          alto: 360,
          ejes: { x: "Años", y: "Índice CLU" },
          dominio: { x: [0, 10], y: [98, 111] },
          marcasX: [0, 2, 4, 6, 8, 10],
          marcasY: [100, 102, 104, 106, 108, 110],
          areas: [
            {
              color: "alerta",
              puntos: [[0, 100], [1, 100.84], [2, 101.69], [3, 102.54], [4, 103.41], [5, 104.28], [6, 105.15], [7, 106.04], [8, 106.93], [9, 107.83], [10, 108.74], [10, 101.92], [9, 101.73], [8, 101.54], [7, 101.34], [6, 101.15], [5, 100.96], [4, 100.76], [3, 100.57], [2, 100.38], [1, 100.19], [0, 100]],
            },
          ],
          series: [
            {
              nombre: "País A",
              color: "alerta",
              grosor: 2.4,
              etiquetaEn: [10, 108.74],
              puntos: [[0, 100], [1, 100.84], [2, 101.69], [3, 102.54], [4, 103.41], [5, 104.28], [6, 105.15], [7, 106.04], [8, 106.93], [9, 107.83], [10, 108.74]],
            },
            {
              nombre: "País B",
              color: "acento",
              grosor: 2.4,
              etiquetaEn: [10, 101.92],
              puntos: [[0, 100], [1, 100.19], [2, 100.38], [3, 100.57], [4, 100.76], [5, 100.96], [6, 101.15], [7, 101.34], [8, 101.54], [9, 101.73], [10, 101.92]],
            },
          ],
          nota: "La zona sombreada es **la pérdida acumulada de competitividad-coste**, y su forma explica por qué estos desajustes son tan peligrosos: se abre **despacio y sin señales de alarma**. Ningún año concreto parece problemático —A crece menos de un punto por encima de B cada año—, y sin embargo al cabo de una década la brecha es del **6,7 %**. Con moneda propia, una depreciación del 6,3 % la cerraría en un día. Sin ella, hay que recorrer el camino de vuelta salario a salario, y la sombra de arriba muestra cuánto camino es.",
        },
        {
          tipo: "tabla",
          cabecera: ["", "País A", "País B"],
          filas: [
            ["Salarios en diez años", "+12,00 %", "+6,00 %"],
            ["Productividad en diez años", "+3,00 %", "+4,00 %"],
            ["Coste laboral unitario", "+8,74 %", "+1,92 %"],
            { celdas: ["Pérdida relativa de A frente a B", "6,69 %", "—"], clase: "total" },
            ["Bajada de salarios necesaria para recuperarlo", "6,27 %", "—"],
            ["Subida de productividad alternativa", "6,69 %", "—"],
          ],
          nota: "Obsérvese que **el país A no ha hecho nada escandaloso**: sus salarios crecieron un 1,1 % anual, un ritmo que en cualquier año concreto pasa desapercibido. Lo que ocurre es que su productividad creció menos, y la brecha se acumula. Y las dos últimas filas son la parte incómoda: recuperar la posición exige **bajar los salarios nominales un 6,3 %** —algo que la rigidez a la baja convierte en un proceso muy largo y que en la práctica acaba recayendo sobre el empleo— o **elevar la productividad un 6,7 %**, que es preferible y mucho más lento. Con tipo de cambio propio bastaría una depreciación del 6,3 % ejecutada en una tarde. Ese es el coste de renunciar al tipo de cambio, expresado en un número.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Y ahora la trampa: cómo mejorar el indicador sin mejorar nada.** Una economía con cien trabajadores repartidos entre dos sectores. Cuarenta están en actividades de **productividad 150** y sesenta en actividades de **productividad 60**. La producción total es de 9.600 y la productividad media, **96**.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Situación", "Empleo", "Producción", "Productividad media"],
          filas: [
            ["Antes de la crisis", "100", "9.600", "96,0"],
            { celdas: ["Después de destruir 20 empleos de baja productividad", "80", "8.400", "105,0"], clase: "total" },
            ["Variación", "−20 %", "−12,5 %", "+9,4 %"],
          ],
          nota: "La productividad pasa de 96 a 105, un **9,375 %** más. La producción cae un 12,5 %. **Con remuneración media constante**, el CLU cambia un 100 × (96/105 − 1) = **−8,57 %**. Si la remuneración media subiera un 10 %, el CLU aumentaría un 100 × (1,10 × 96/105 − 1) = **0,57 %**. Sin información salarial, la tabla solo determina la productividad. El cambio de pesos del empleo basta para explicar su aumento.",
          },
      ],
    },
    {
      titulo: "Caso práctico: el ajuste español posterior a 2008",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El ajuste de la economía española tras la crisis financiera es el caso de manual europeo de devaluación interna, y permite ver los conceptos de esta ficha operando sobre una economía real. Conviene recorrerlo separando lo que ocurrió de las interpretaciones que se hicieron.",
            "**El punto de partida fue una divergencia acumulada durante la expansión.** Entre la entrada en el euro y 2008, los costes laborales unitarios españoles crecieron sensiblemente por encima de los de los socios comerciales, alimentados por una expansión de la construcción de baja productividad y por una inflación persistentemente superior a la de la zona euro. El déficit exterior alcanzó niveles muy elevados, financiado con entradas de capital que el euro hacía baratas y abundantes. **La divergencia era visible en los datos y no se corrigió**, en parte porque el marco europeo de entonces vigilaba el déficit público y no los desequilibrios exteriores.",
            "**El ajuste llegó cuando la financiación se cortó**, y adoptó las tres formas que la teoría anticipa. Hubo **moderación salarial**, con reformas de la negociación colectiva que descentralizaron los convenios y facilitaron el descuelgue. Hubo **caída del empleo** de una magnitud que ningún país comparable experimentó, concentrada en construcción y en contratos temporales, con la amplificación que la ficha 10.02 explica. Y hubo **mejora del saldo exterior**, que pasó de un déficit muy grande a superávit en pocos años.",
            "**Y aquí llega la pregunta interpretativa que sigue abierta.** ¿Cuánto de la mejora de competitividad fue genuina y cuánto composición? Las descomposiciones disponibles atribuyen una **parte sustancial** al efecto composición: la destrucción de empleo en construcción y servicios de baja productividad elevó la media sin que la eficiencia mejorara. Pero no toda: hubo también un aumento real de la base exportadora, con más empresas exportando de forma regular, lo que es una mejora estructural que sobrevivió a la recuperación. **La prueba decisiva la dio el tiempo**: cuando el empleo volvió, la productividad media retrocedió, pero el saldo exterior no volvió al déficit anterior.",
            "**El coste del ajuste fue enorme y su reparto muy desigual.** Con salarios nominales rígidos a la baja, el ajuste se produjo por la vía del empleo, lo que significa que **lo soportaron íntegramente quienes lo perdieron** mientras quienes conservaron su puesto vieron caer sus salarios reales mucho menos. Es la traducción concreta de lo que la ficha 3.06 describe como consecuencia de la rigidez nominal a la baja, y el argumento de fondo a favor de los esquemas de reducción de jornada que se aplicaron en 2020 con un resultado muy distinto.",
            "**Qué quedó aprendido, en términos de política.** Que en una unión monetaria los desequilibrios de competitividad hay que vigilarlos **durante la expansión**, cuando se acumulan sin dolor, y no cuando estallan: de ahí el procedimiento europeo de desequilibrios macroeconómicos creado después. Que la devaluación interna funciona pero **su coste social depende por completo de si el ajuste recae en salarios, en horas o en empleo**. Y que la mejora del indicador no es un objetivo en sí mismo: **lo que importa es la producción y el empleo que sostiene**, y un coste laboral unitario que mejora porque hay menos gente trabajando no es una buena noticia por mucho que el gráfico apunte en la dirección deseada.",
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
            { t: "Creer que los salarios altos destruyen competitividad", d: "Lo que la erosiona es que los salarios crezcan por encima de la productividad. Un país con salarios altos y productividad alta puede tener un coste laboral unitario bajo. Confundir nivel salarial con coste unitario lleva a recomendar bajar sueldos cuando el problema puede estar íntegramente en el denominador." },
            { t: "Interpretar una mejora del indicador como una mejora real", d: "Puede deberse a que se ha destruido empleo de baja productividad, lo que sube la media sin que nada mejore: en el ejemplo, +9,4 % de productividad medida con una caída de producción del 12,5 %. Hay que descomponer entre efecto dentro de sectores y efecto de reasignación antes de celebrar nada." },
            { t: "Comparar índices de países como si fueran niveles", d: "Dos índices con base 100 muestran la evolución acumulada desde esa base. Para comparar costes absolutos hacen falta unidades, valoración y cobertura armonizadas." },
            { t: "Olvidar a los autónomos en el numerador", d: "La renta mixta combina trabajo y capital. La aproximación habitual imputa al empleo no asalariado la remuneración media asalariada. Puede sobrevalorar o infravalorar la parte laboral real." },
            { t: "Reducir la competitividad a los costes", d: "Un país puede exportar bien con costes altos si vende productos diferenciados, de calidad reconocida o tecnológicamente difíciles de imitar. La competencia por costes es la única disponible cuando se venden bienes indiferenciados, así que cuánto importa este indicador depende de la especialización productiva de cada país." },
            { t: "Equiparar depreciación y ajuste interno", d: "El tipo de cambio afecta también al coste de los insumos importados. Una reducción de costes internos puede trasladarse a márgenes o precios en proporciones distintas." },
            { t: "Vigilar el indicador solo cuando el desequilibrio estalla", d: "La divergencia se acumula despacio y sin señales de alarma: en el ejemplo, poco más de un punto anual durante diez años produce una brecha del 6,7 %. Ningún año concreto parece problemático. Por eso los mecanismos de vigilancia tienen que actuar durante la expansión, que es cuando el desequilibrio se forma." },
            { t: "Tomar la mejora del indicador como objetivo de política", d: "Lo que importa es la producción y el empleo que sostiene una economía, no el valor de un cociente. Un coste laboral unitario que mejora porque hay menos gente trabajando apunta en la dirección deseada del gráfico y en la contraria del bienestar." },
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
            "Todos los ingredientes de este indicador salen de las cuentas nacionales, y su construcción exacta condiciona lo que se puede afirmar con él.",
          ],
          lista: [
            "El numerador del CLU por ETC es la **remuneración de asalariados por ETC asalariado**. D.1 comprende los sueldos y salarios D.11 y las cotizaciones sociales a cargo de los empleadores D.12. Divide la masa por el empleo asalariado expresado en ETC.",
            "Para la economía total usa el **PIB en volumen por ETC ocupado**. Para una rama, utiliza su VAB en volumen y el empleo de esa rama. Verifica el concepto interior, la frecuencia y el ajuste de las series según la ficha 10.15.",
            "La ficha 10.08 explica las medidas de volumen encadenado. Para comparar índices internacionales interpreta sus variaciones respecto de la base. Una comparación de niveles exige unidades, precios y coberturas armonizados.",
            "**Renta mixta (B.3).** En las empresas no constituidas en sociedad de los hogares, el trabajo del propietario no se separa fácilmente del rendimiento del capital. B.3 es una partida distinta del excedente de explotación B.2. La imputación del CLU es una convención analítica.",
            "Y el **tipo de cambio efectivo real** de la ficha 3.10 puede calcularse deflactando por costes laborales unitarios en lugar de por precios de consumo. Ambas versiones se publican y cuentan historias distintas: la de costes mide competitividad de la producción y la de precios, poder adquisitivo relativo.",
          ],
          cierre:
            "La regla que evita casi todos los errores es la coherencia de fuentes: **numerador y denominador deben salir del mismo sistema de cuentas y de la misma definición de empleo**. Si comparas índices entre países, utiliza la misma referencia temporal y comprueba la cobertura de las series.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "El país A sube salarios un 12 % y productividad un 3 %. ¿Cuánto pierde frente a B?", a: "Su coste laboral unitario crece un 8,74 % frente al 1,92 % de B, lo que supone una pérdida relativa del 6,69 %. Y llama la atención que A no ha hecho nada llamativo: sus salarios crecieron un 1,1 % anual, un ritmo que en ningún año concreto habría dado señales de alarma." },
            { q: "¿Cómo se corrige esa brecha sin tipo de cambio propio?", a: "Bajando salarios nominales un 6,27 % o elevando la productividad un 6,69 %. Lo primero choca con la rigidez nominal a la baja y en la práctica acaba recayendo sobre el empleo; lo segundo es preferible y mucho más lento. Con moneda propia bastaría una depreciación del 6,27 % ejecutada de una vez." },
            { q: "La productividad sube un 9,4 % y la producción cae un 12,5 %. ¿Ha mejorado la economía?", a: "No. Han desaparecido veinte empleos de baja productividad, y eso eleva la media de los que quedan sin que nadie haya innovado ni invertido. Es un efecto composición idéntico al del salario medio en la ficha 4.02, y se detecta descomponiendo la variación entre lo que ocurre dentro de cada sector y lo que ocurre por reasignación." },
            { q: "¿Cómo se comprueba si una mejora de competitividad fue genuina?", a: "Descompón la productividad y la remuneración media en cambios dentro de cada rama y cambios de pesos. Compara los costes relativos y los precios de exportación. La persistencia por sí sola no identifica el mecanismo." },
            { q: "¿Por qué no se pueden comparar niveles de coste laboral unitario entre países?", a: "Los índices de cada país se normalizan en el año base y comparan evoluciones. Para comparar niveles hacen falta unidades, valoración y cobertura armonizadas." },
            { q: "¿Puede un país exportar bien con costes laborales unitarios altos?", a: "Sí, si compite en calidad, diferenciación o tecnología difícil de imitar, que es la competitividad no-precio. La competencia por costes es la única disponible cuando se venden bienes indiferenciados, de modo que cuánto pesa este indicador depende de la especialización productiva descrita en la ficha 10.01." },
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
              q: "Un país tiene salarios muy superiores a los de sus competidores. ¿Pierde competitividad por ello?",
              opciones: [
                "Sí, salvo que compense con una divisa depreciada",
                "No: los salarios no intervienen en el coste laboral unitario",
                "No necesariamente: importa si crecen más que la productividad",
                "Sí: el coste del trabajo es el principal determinante del precio final",
              ],
              correcta: 2,
              porque: [
                "La divisa es un factor añadido; el punto es que el nivel salarial por sí solo no dice nada.",
                "Sí intervienen: son el numerador. Lo que falta en esa lectura es el denominador.",
                "Lo que erosiona la competitividad es que los salarios crezcan por encima de la productividad. Un país con salarios altos y productividad alta puede tener un coste laboral unitario más bajo que otro con salarios bajos y productividad baja.",
                "El coste importa en relación con lo que se produce, no en términos absolutos.",
              ],
            },
            {
              q: "En el ejemplo, la productividad media aumenta un 9,4 % durante una recesión. ¿Es prueba de una mejora competitiva duradera?",
              opciones: [
                "No: el indicador no es válido en fases recesivas",
                "No es seguro: puede haberse destruido empleo poco productivo",
                "Sí: producir cada unidad cuesta ahora menos trabajo",
                "Sí, y el efecto será duradero porque los salarios son rígidos a la baja",
              ],
              correcta: 1,
              porque: [
                "El indicador sigue siendo válido; lo que hay que hacer es descomponerlo antes de interpretarlo.",
                "Hay que comprobarlo: puede deberse a que se ha destruido empleo de baja productividad, lo que sube la media sin que nada mejore. Si desaparecen los puestos menos productivos, la productividad media del resto sube sin que ningún trabajador produzca más. La mejora es aritmética, no económica.",
                "Si la remuneración media fuera constante, el CLU caería un 8,57 % (96/105 − 1). El cambio puede deberse a composición.",
                "La rigidez salarial es otro asunto y no valida una mejora que puede ser puramente composicional.",
              ],
            },
            {
              q: "¿Por qué dividir solo la remuneración de asalariados por el VAB omite una parte del trabajo utilizado?",
              opciones: [
                "Porque no incluye las cotizaciones sociales a cargo de la empresa",
                "Porque la renta mixta del trabajo por cuenta propia queda fuera de D.1",
                "Porque se calcula sobre horas trabajadas y no sobre personas",
                "Porque excluye al sector público, donde no hay precios de mercado",
              ],
              correcta: 1,
              porque: [
                "Las cotizaciones sí están dentro de la remuneración de asalariados.",
                "La renta mixta incorpora rendimientos del trabajo y del capital. El CLU por persona habitual imputa al trabajo autónomo una remuneración por ocupado igual a la asalariada media.",
                "Medir en horas o en personas cambia el nivel del indicador, no introduce este sesgo concreto.",
                "El sector público entra en las cuentas nacionales, valorado por costes.",
              ],
            },
            {
              q: "¿Es lo mismo una devaluación interna que una devaluación nominal de la moneda?",
              opciones: [
                "Sí: ambas abaratan los productos del país frente al exterior",
                "Sí, y la interna es preferible por no generar inflación importada",
                "No: la interna solo funciona en economías pequeñas y abiertas",
                "Buscan lo mismo, pero la interna exige bajar precios uno a uno",
              ],
              correcta: 3,
              porque: [
                "El destino coincide y el camino es lo que las separa, y el camino tiene coste social muy distinto.",
                "Evita la inflación importada y lo paga con años de ajuste vía desempleo.",
                "El tamaño y la apertura afectan a la eficacia de ambas, no a esta diferencia.",
                "El resultado buscado es el mismo; el proceso no: la nominal corrige de golpe y la interna exige mover miles de precios y salarios uno a uno. Una depreciación no exige renegociar nada; la devaluación interna se hace contrato a contrato, con desempleo por el medio y durante años.",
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
            { ref: "Eurostat, metodología de costes laborales unitarios", nota: "la definición armonizada y las advertencias sobre comparabilidad de niveles frente a variaciones." },
            { ref: "Banco de España, Informe Anual, capítulo de competitividad", nota: "descomposiciones del ajuste español entre efecto dentro y efecto composición, con datos actualizados." },
            { ref: "Myro y García Delgado, Lecciones de Economía Española", nota: "el capítulo de sector exterior sitúa el ajuste posterior a 2008 en su contexto y discute la competitividad no-precio." },
            { ref: "Comisión Europea, Alert Mechanism Report", nota: "el procedimiento de desequilibrios macroeconómicos creado tras la crisis; muestra qué indicadores se vigilan y con qué umbrales." },
            { ref: "Krugman, «Competitiveness: A Dangerous Obsession», 1994", nota: "por qué aplicar a los países la lógica competitiva de las empresas induce a error; conviene leerlo antes de usar la palabra competitividad." },
          ],
        },
      ],
    },
  ],
});
