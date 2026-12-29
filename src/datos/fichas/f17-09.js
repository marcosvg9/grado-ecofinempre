/* Ficha 17.09 — Imposición autonómica y local. */

import {ampliarDerecho} from "../../avanzado/derechoFiscal.js";
export default ampliarDerecho({
  codigo: "17.09",
  titulo: "Imposición autonómica y local",
  nivel: 2,
  bloque: "Fiscalidad española",
  tiempo: "4 h",
  nucleo:
    "La LOFCA limita la coincidencia de hechos imponibles de los tributos propios autonómicos con los estatales y locales. Para entender la autonomía fiscal hay que distinguir la titularidad del tributo, el rendimiento cedido y las competencias normativas.",
  requiere: "17.01 El tributo: elementos, clases y aplicación",
  abre: "18.05 Presupuestos autonómicos y locales · 18.06 Financiación autonómica · 18.07 Haciendas locales",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El artículo 133 de la Constitución atribuye al Estado la potestad originaria de establecer tributos mediante ley. Las comunidades y entidades locales pueden establecerlos y exigirlos conforme a la Constitución y las leyes. El artículo 6 LOFCA prohíbe que los tributos propios autonómicos recaigan sobre hechos imponibles ya gravados por el Estado o por los entes locales.",
            "Una misma **materia imponible**, como un inmueble, admite hechos imponibles distintos. Al crear tributos sobre materias reservadas a las corporaciones locales deben establecerse las medidas de compensación o coordinación previstas en la LOFCA. Compensar no permite repetir el mismo hecho imponible. Si el Estado ocupa después un hecho imponible autonómico y reduce los ingresos regionales, le corresponde instrumentar la compensación o coordinación.",
            "En régimen común la Ley 22/2009 separa la **cesión del rendimiento** de la **cesión de competencias normativas**. En el IVA y los especiales de fabricación armonizados se cede recaudación sin que las comunidades fijen tipos. En cambio, en el especial sobre determinados medios de transporte disponen del margen del artículo 51.",
            "Donde sí hay capacidad normativa amplia es en el **IRPF** —la escala autonómica general más sus deducciones propias, según la ficha 17.03—, en el **Impuesto sobre el Patrimonio**, en **Sucesiones y Donaciones**, en **Transmisiones Patrimoniales y Actos Jurídicos Documentados** y en los **tributos sobre el juego**. Esos son los impuestos donde la residencia cambia de verdad la factura, y donde la competencia fiscal entre territorios se ha vuelto un asunto político permanente. Al margen del sistema común quedan los **regímenes forales** de País Vasco y Navarra, que recaudan casi todos los impuestos y pagan al Estado un cupo o una aportación por lo no asumido.",
            "En el nivel local el diseño es distinto y más rígido. Los ayuntamientos **no crean impuestos**: la ley estatal de haciendas locales define un catálogo cerrado y ellos deciden, dentro de horquillas, el tipo y las bonificaciones. Tres son **obligatorios** —**IBI**, **Impuesto sobre Actividades Económicas** e **Impuesto sobre Vehículos de Tracción Mecánica**— y dos **potestativos**: el **ICIO** sobre construcciones y obras y el **impuesto sobre el incremento de valor de los terrenos**, la llamada plusvalía municipal.",
            "En el **IBI** el valor catastral constituye la base imponible. La base liquidable resulta tras aplicar las reducciones que correspondan, incluida en ciertos casos una reducción temporal tras la revisión catastral. El tipo municipal se aplica a la base liquidable para hallar la cuota íntegra. Las bonificaciones reducen esa cuota.",
            "En los servicios municipales de gestión pública directa, una **tasa** puede proceder cuando la recepción o solicitud es obligatoria o el sector privado no presta el servicio. También existen tasas por uso privativo o aprovechamiento especial del dominio público, con reglas de valoración propias. Si el servicio es voluntario y también existe oferta privada, cabe un **precio público**. Las contribuciones especiales responden al beneficio especial o aumento de valor derivado de obras públicas o del establecimiento o ampliación de servicios.",
            "En la **plusvalía municipal**, la STC 59/2017 excluyó la tributación sin incremento y la STC 182/2021 anuló el método objetivo obligatorio entonces vigente. Tras la reforma, si se acredita que no ha aumentado el valor del terreno, la transmisión no está sujeta. Si existe incremento positivo inferior a la base objetiva, el interesado puede solicitar que se tome ese importe. En inmuebles edificados se aplica a ambos valores la proporción catastral del suelo en el devengo.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Nivel", "Qué puede hacer", "Límite"],
          filas: [
            { nom: "Estado", sub: "Potestad originaria.", cols: ["Crear cualquier tributo por ley", "La Constitución y el Derecho de la Unión"] },
            { nom: "Comunidades: propios", sub: "Margen mínimo en la práctica.", cols: ["Crear tributos sobre hechos libres", "No solapar con el Estado ni con lo local"] },
            { nom: "Comunidades: cedidos", sub: "Aquí está el poder real.", cols: ["Tipos y beneficios en Patrimonio, Sucesiones, ITP-AJD e IRPF", "En IVA solo se cede rendimiento"] },
            { nom: "Entidades locales", sub: "Catálogo cerrado por ley estatal.", cols: ["Fijar tipos y bonificaciones dentro de horquillas", "No pueden crear impuestos nuevos"] },
            { nom: "Territorios forales", sub: "Concierto y convenio.", cols: ["Normativa y recaudación según los acuerdos", "Pagar cupo o aportación por lo no asumido"] },
          ],
          nota: "La tercera fila es la que hay que retener: **el poder tributario autonómico no está donde crea tributos, sino donde modula los ajenos**. Por eso la discusión sobre competencia fiscal entre comunidades gira siempre sobre los mismos cuatro impuestos.",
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
            { nom: "Cuota del IBI", sub: "Tipo sobre base liquidable.", cols: ["$C_{íntegra} = t \\cdot BL$"] },
            { nom: "Tipo que deja la cuota igual", sub: "V representa la base liquidable.", cols: ["$t' = t \\cdot \\dfrac{V_0}{V_1}$"] },
            { nom: "Plusvalía por el método objetivo", sub: "Coeficiente municipal sujeto a máximo.", cols: ["$B = V_{suelo} \\cdot c(n)$"] },
            { nom: "Plusvalía real", sub: "La alternativa que introdujo la reforma.", cols: ["$B_{real} = (V_{transmisión} - V_{adquisición}) \\cdot V_{cat,suelo}/V_{cat,total}$"] },
            { nom: "Límite de la tasa", sub: "Recaudación conjunta del servicio.", cols: ["$\\text{Tasa} \\leq \\text{coste del servicio}$"] },
            { nom: "Límite del precio público", sub: "Regla general con excepciones.", cols: ["$\\text{Precio} \\geq \\text{coste del servicio}$"] },
          ],
          nota: "En las tasas por servicios se compara la recaudación prevista en conjunto con el coste real o previsible o, en su defecto, el valor de la prestación. El precio público puede quedar por debajo del coste por razones sociales, benéficas, culturales o de interés público si el presupuesto cubre la diferencia. En la plusvalía se usan los valores del art. 104.5 TRLRHL, sin sumar gastos ni tributos.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: la subida del IBI que nadie aprobó",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Comparamos dos ejercicios con bases liquidables del IBI de **120.000 y 200.000 €**, una vez aplicadas las reducciones correspondientes. El tipo urbano es **0,66 %** y no hay bonificaciones. El segundo ejercicio puede ser posterior al período transitorio de una revisión catastral.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Concepto", "Cálculo", "Importe"],
          filas: [
            ["Cuota antes de la revisión", "120.000 × 0,66 %", "792 €"],
            ["Cuota después de la revisión", "200.000 × 0,66 %", "1.320 €"],
            { celdas: ["Variación de la cuota", "(1.320 / 792 − 1) × 100", "+66,7 %"], clase: "total" },
            ["Tipo que dejaría la cuota igual", "792 / 200.000", "0,396 %"],
            { celdas: ["Decisión del pleno", "Mantener el 0,66 %", "Subida efectiva del 66,7 %"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "El tipo no varía, pero el recibo aumenta 528 €. El porcentaje de incremento de la cuota coincide aquí con el de la base liquidable.",
            "El **0,396 %** es el tipo teórico que conservaría la cuota de esta vivienda. Resulta inferior al mínimo urbano ordinario del 0,4 % del artículo 72.1. El apartado 5 permite excepcionalmente tipos reducidos temporales si se cumplen sus requisitos. El tipo que mantendría la recaudación municipal total exigiría datos de todos los inmuebles.",
            "Para entender el antiguo cálculo de la **plusvalía municipal**, supongamos una compra por 200.000 € y una venta por 150.000 € antes de la STC 59/2017. Aplicando un coeficiente acumulado del 42 % sobre 60.000 € de valor catastral del suelo se obtenían 25.200 € de base y 7.560 € al 30 %. Con las reglas actuales, si los valores indicados son los pertinentes y se acredita la pérdida del terreno, la transmisión no está sujeta.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico de dos herencias equivalentes en distintas comunidades",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Dos personas heredan patrimonios equivalentes de sus respectivos padres el mismo año. La cuota que resulta de aplicar la normativa estatal es, en ambos casos, de unos **60.000 €**. Una de ellas paga cerca de esa cifra; la otra, cuya comunidad aplica una **bonificación del 99 %** en las adquisiciones entre padres e hijos, paga **unos 600 €**. Ni la ley estatal ni el patrimonio heredado explican la diferencia: la explica **dónde residía el causante**.",
            "La comparación aísla una única medida de dos comunidades de régimen común. Con la misma cuota previa de 60.000 €, una bonificación hipotética del 99 % reduce el importe en 59.400 €. Otras diferencias en reducciones o tarifas también podrían modificar el resultado.",
            "En estas sucesiones internas se atiende, como criterio principal, a la comunidad donde el causante permaneció más días durante los cinco años inmediatamente anteriores, contados de fecha a fecha y terminados el día anterior al devengo. No se exige residir allí los cinco años completos. En la donación de un inmueble situado en España importa su ubicación.",
            "**La discusión de fondo excede al impuesto y conviene plantearla con precisión.** Quien defiende la armonización sostiene que un tributo cuya carga depende del código postal vulnera la igualdad y arrastra a una carrera a la baja que vacía una figura redistributiva. Quien defiende la autonomía responde que la capacidad de decidir ingresos es la contrapartida de la responsabilidad sobre el gasto, y que sin ella la autonomía financiera es nominal: **una comunidad que solo puede gastar lo que otro recauda no rinde cuentas de nada**. Las dos posiciones son coherentes y la elección entre ellas es política, no técnica. Lo que la ficha exige es no confundirlas con un error de diseño.",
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
            { t: "Creer que las comunidades pueden crear los impuestos que quieran", d: "Se limita la coincidencia de hechos imponibles con tributos estatales o locales. La compensación en materias locales no elimina esa prohibición." },
            { t: "Confundir cesión de recaudación con cesión de competencias normativas", d: "En el IVA se cede rendimiento sin competencias normativas. En determinados medios de transporte sí hay margen sobre el tipo." },
            { t: "Llamar tasa a un precio público, o al revés", d: "En tasas por servicios, el límite de coste se examina en conjunto. Para precios públicos hay excepciones al mínimo de coste con cobertura presupuestaria." },
            { t: "Culpar al ayuntamiento de una subida por revisión catastral", d: "Hay que comprobar la base liquidable, el tipo y las bonificaciones. El 0,396 % teórico está por debajo del mínimo urbano ordinario." },
            { t: "Suponer que la plusvalía municipal se paga siempre que se vende", d: "Grava el incremento de valor del terreno, y tras la doctrina constitucional no puede exigirse cuando no lo ha habido. La reforma permite además optar entre el método objetivo y la plusvalía realmente obtenida, eligiendo la menor." },
            { t: "Planificar una herencia trasladando la residencia a última hora", d: "Por regla general se compara el número de días de permanencia en cada comunidad durante el quinquenio previo al devengo." },
            { t: "Tratar el régimen foral como una excepción menor", d: "País Vasco y Navarra gestionan gran parte del sistema con sus reglas de armonización y pagan al Estado un cupo o aportación por las competencias no asumidas. Es un modelo distinto, no un matiz del común, y cualquier comparación de presión fiscal entre territorios tiene que tenerlo en cuenta." },
            { t: "Interpretar las diferencias entre comunidades como un fallo del sistema", d: "Son su resultado previsto: la cesión de competencias normativas existe para que cada territorio decida y responda ante sus votantes. Que eso derive en competencia a la baja es un efecto real y discutible, pero es una discusión política sobre el diseño, no un defecto de aplicación." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "Cómo se suman los saldos de las administraciones",
          texto:
            "En el SEC, el saldo B.9 de las administraciones públicas es la suma de los saldos de Administración central, comunidades autónomas, corporaciones locales y fondos de la Seguridad Social. Una transferencia corriente interna de 100 reduce el saldo del pagador y aumenta el del receptor en 100. Al consolidar desaparecen esos ingresos y gastos recíprocos y se conserva la suma de saldos. Un préstamo ordinario es una operación financiera y un anticipo de caja no demuestra por sí solo un cambio del devengo.",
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
              q: "La base liquidable del IBI pasa de 120.000 a 200.000 € al 0,66 %, sin bonificaciones. ¿Qué ocurre con la cuota?",
              a: "Pasa de 792 a 1.320 €, un 66,7 % más. El 0,396 % neutral para este inmueble es inferior al mínimo urbano ordinario.",
            },
            {
              q: "¿Por qué las comunidades apenas tienen tributos propios relevantes?",
              a: "Porque la LOFCA les prohíbe gravar hechos imponibles ya gravados por el Estado, y los grandes —renta, consumo, patrimonio, transmisiones— están ocupados. Su poder tributario real no está en crear tributos sino en modular los cedidos: IRPF autonómico, Patrimonio, Sucesiones, ITP-AJD y juego.",
            },
            {
              q: "¿Qué distingue una tasa de un precio público?",
              a: "Para un servicio público municipal de gestión directa, la tasa es tributaria y procede si la prestación es obligatoria o sin oferta privada. El precio público corresponde a prestaciones voluntarias con oferta privada y como regla cubre el coste, salvo excepciones justificadas y presupuestadas.",
            },
            {
              q: "En el ejemplo histórico, con 60.000 € de valor catastral del suelo, coeficiente acumulado del 42 % y tipo del 30 %, ¿qué cuota resultaba pese a la pérdida?",
              a: "La base era de 25.200 € y la cuota de 7.560 €. Hoy, si se acredita que no hubo incremento del terreno, la transmisión queda no sujeta.",
            },
            {
              q: "¿Cómo se obtiene el saldo B.9 de las administraciones a partir de sus subsectores?",
              a: "Se suman los cuatro saldos con el mismo período y criterio de devengo, incluida la Seguridad Social. Las transferencias recíprocas se cancelan en la suma.",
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
              q: "En el ejemplo del IBI, la base liquidable sube de 120.000 a 200.000 € al 0,66 % sin bonificaciones. ¿Qué ocurre?",
              opciones: [
                "El Estado ha subido el impuesto, porque el valor catastral lo fija el Catastro",
                "La cuota crece un 66,7 % y el tipo teórico neutral sería el 0,396 %",
                "El ayuntamiento ha subido el impuesto, porque la cuota la aprueba el pleno",
                "No hay subida real, porque el tipo de gravamen no se ha modificado",],
              correcta: 1,
              porque: [
                "El Catastro fija la base, pero no decide la cuota: sin el tipo municipal no hay recibo.",
                "El cálculo de 792/200.000 da un tipo inferior al mínimo urbano ordinario del 0,4 %.",
                "El pleno aprueba el tipo, no la cuota, y en este caso no lo ha tocado.",
                "La subida es del todo real: el vecino paga 1.320 € donde pagaba 792 €.",],
            },
            {
              q: "¿Qué pueden hacer las comunidades autónomas con el IVA que se les cede?",
              opciones: [
                "Establecer deducciones autonómicas como en el IRPF",
                "Recibir un porcentaje de la recaudación, sin ninguna competencia normativa",
                "Fijar tipos propios dentro de las horquillas que marque la ley estatal",
                "Crear exenciones para sectores de interés regional",],
              correcta: 1,
              porque: [
                "Las deducciones autonómicas existen en el IRPF precisamente porque allí sí hay competencias normativas cedidas.",
                "Es el ejemplo que separa ceder recaudación de ceder poder normativo, dos cosas que no van siempre juntas.",
                "El régimen de cesión no atribuye a las comunidades de régimen común la fijación de tipos del IVA.",
                "Las exenciones del IVA están fijadas por la directiva europea y ningún nivel subestatal puede añadirlas.",],
            },
            {
              q: "Un ayuntamiento gestiona directamente una piscina de uso voluntario con oferta privada equivalente. Sin circunstancias excepcionales, ¿qué figura procede?",
              opciones: [
                "Una tasa, porque la presta una Administración pública",
                "Un impuesto local, si así lo recoge la ordenanza fiscal",
                "Una contribución especial, por tratarse de una instalación municipal",
                "Un precio público que, por regla general, cubra el coste del servicio",],
              correcta: 3,
              porque: [
                "La tasa exige que el servicio sea de recepción obligatoria o que solo lo preste el sector público, y aquí no ocurre ninguna de las dos cosas.",
                "Los ayuntamientos no pueden crear impuestos: su catálogo está cerrado por ley estatal.",
                "La contribución especial financia obras que benefician a propietarios concretos, no el uso ordinario de una instalación.",
                "Servicio voluntario y concurrente con el sector privado, y por eso la regla del coste se invierte respecto de la tasa.",],
            },
            {
              q: "Dos herencias en régimen común con idéntica cuota previa de 60.000 € pagan 60.000 y 600 € tras bonificaciones. ¿Qué explica la diferencia?",
              opciones: [
                "Que el impuesto es progresivo y una de las bases cae en un tramo inferior",
                "Que una de las comunidades tiene régimen foral y la otra no",
                "Que cada comunidad puede fijar sus propias bonificaciones",
                "Que una de las herencias incluye bienes exentos por la normativa estatal",],
              correcta: 2,
              porque: [
                "La progresividad actuaría igual en ambos casos: la cuota estatal de partida es la misma, unos 60.000 €.",
                "El régimen foral explicaría otras diferencias, pero aquí la causa es una bonificación autonómica dentro del régimen común.",
                "Que Sucesiones es un tributo cedido con amplias competencias normativas, y una comunidad aplica una bonificación del 99 %. Es el sistema funcionando como fue diseñado: la autonomía de ingreso produce diferencias territoriales, con competencia a la baja como efecto no buscado.",
                "El enunciado parte de patrimonios equivalentes y de una misma cuota según la normativa estatal.",],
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
            { t: "LO 8/1980 de Financiación de las Comunidades Autónomas (LOFCA)", d: "El artículo 6 contiene la prohibición de doble imposición que ordena todo el sistema, y el 19 delimita las competencias normativas sobre tributos cedidos. Son dos artículos cortos que explican por qué hay tan pocos tributos propios." },
            { t: "RDLeg 2/2004, texto refundido de la Ley de Haciendas Locales", d: "El catálogo cerrado de impuestos locales, las horquillas de tipos y el régimen de tasas y contribuciones especiales. El IBI en los artículos 60 a 77 y la plusvalía municipal en los 104 a 110, ya reformados." },
            { t: "STC 59/2017 y STC 182/2021 sobre la plusvalía municipal", d: "La primera anula el impuesto cuando no hay incremento de valor; la segunda, el método objetivo de cálculo. Leídas juntas son la mejor explicación práctica del principio de capacidad económica del artículo 31 de la Constitución." },
            { t: "Ministerio de Hacienda, Libro Electrónico de Tributación Autonómica", d: "Recoge año a año todas las medidas normativas de cada comunidad sobre los tributos cedidos. Es la fuente para comprobar de primera mano cuánto difiere realmente la carga entre territorios." },
          ],
        },
      ],
    },
  ],
});
