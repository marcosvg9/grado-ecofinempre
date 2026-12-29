/* Ficha 17.08 — Impuestos Especiales y fiscalidad ambiental. */

import {ampliarDerecho} from "../../avanzado/derechoFiscal.js";
export default ampliarDerecho({
  codigo: "17.08",
  titulo: "Impuestos Especiales y fiscalidad ambiental",
  nivel: 2,
  bloque: "Fiscalidad española",
  tiempo: "4 h",
  nucleo:
    "Los impuestos especiales gravan consumos concretos y pueden combinar fines recaudatorios y correctores. Para evaluar si reducen un daño hay que comparar el consumo observado con el que habría sin el impuesto.",
  requiere: "17.05 IVA I: hecho imponible, devengo y base imponible",
  abre: "17.09 Imposición autonómica y local · 18.04 Reglas fiscales",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Los **Impuestos Especiales** de la Ley 38/1992 alcanzan determinados productos y operaciones. Pueden coexistir con el IVA, que grava el consumo de forma general con exenciones y distintos tipos. La selectividad de un especial permite cambiar los precios relativos de productos que generan costes a terceros.",
            "Esa es la lógica **pigouviana** que la ficha 10.05 desarrolla en abstracto. Cuando una actividad genera una **externalidad negativa** —contaminación, congestión, coste sanitario—, quien la realiza decide mirando su coste privado, que es inferior al coste social. Un impuesto igual al **daño marginal externo** cierra la brecha y hace que el consumidor internalice lo que provoca. Su virtud teórica es notable: a diferencia de casi cualquier otro impuesto, uno pigouviano bien calibrado **mejora la eficiencia en lugar de reducirla**, porque corrige un precio que estaba mal, no uno que estaba bien.",
            "Los **tipos específicos** se aplican sobre cantidades físicas, como los litros de carburante. Si el tipo nominal se mantiene fijo y sube el precio, disminuye su peso relativo. También hay **tipos proporcionales al valor** y fórmulas mixtas. En los cigarrillos se combinan un componente proporcional y otro por unidades, con un mínimo legal. En electricidad, el tipo porcentual se complementa con cuotas mínimas en los supuestos previstos.",
            "Los **impuestos especiales de fabricación** son monofásicos. En el caso ordinario, la salida de fábrica o depósito fiscal produce el devengo salvo que se mantenga el régimen suspensivo. La importación y el autoconsumo tienen reglas propias. La electricidad y el carbón se rigen por disposiciones específicas.",
            "El **Impuesto Especial sobre Determinados Medios de Transporte** grava, entre otros supuestos, la primera matriculación definitiva de ciertos vehículos. En muchos turismos, el tipo depende de las emisiones de CO₂. El impuesto sobre las primas de seguros queda fuera de la Ley 38/1992. Entre los tributos ambientales figuran los relativos a gases fluorados, envases de plástico no reutilizables y depósito, incineración y coincineración de residuos.",
            "Un **impuesto por tonelada emitida** fija el precio y deja abierta la cantidad. Un mercado de permisos fija un límite y deja que se forme el precio. En el modelo competitivo con certidumbre, ambos pueden alcanzar la misma cantidad si se calibran de forma equivalente. La incertidumbre sobre los costes de reducir emisiones puede cambiar la elección.",
            "La **incidencia distributiva** depende de la repercusión del impuesto y del gasto de cada hogar en relación con su renta. Si el esfuerzo relativo es mayor en rentas bajas, una transferencia que no dependa de las unidades consumidas puede compensarlo manteniendo el incentivo a ahorrar energía.",
            "Un gravamen corrector puede reducir la base sin agotarla. En el óptimo aún puede compensar realizar actividades cuyos beneficios superan los costes sociales. Si la electrificación del transporte reduce la demanda de carburantes, conviene estimar cuánto ingreso se perdería y en qué plazo.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Rasgo", "Impuestos Especiales", "IVA"],
          filas: [
            { nom: "Alcance", sub: "Qué consumos alcanza.", cols: ["Selectivo: alcohol, tabaco, energía", "General, con exenciones"] },
            { nom: "Finalidad", sub: "Para qué existe.", cols: ["Recaudar y, en su caso, corregir", "Recaudar con neutralidad en la cadena"] },
            { nom: "Base", sub: "Sobre qué se calcula.", cols: ["Física, monetaria o mixta", "Valor: precio de la operación"] },
            { nom: "Fases", sub: "Cuántas veces se paga.", cols: ["Monofásico: salida de fábrica o depósito", "Plurifásico, con deducción en cadena"] },
            { nom: "Efecto de la inflación", sub: "Qué pasa si nadie toca la norma.", cols: ["El específico fijo pierde peso", "El tipo porcentual se mantiene"] },
            { nom: "Relación entre ambos", sub: "No son alternativos.", cols: ["Entra en la base imponible del IVA", "Se calcula sobre un precio que ya lo incluye"] },
          ],
          nota: "El artículo 78.Dos.4.º LIVA incluye en la base los especiales exigidos sobre los bienes gravados, salvo el de determinados medios de transporte. La tabla describe el caso de un carburante.",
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
            { nom: "Impuesto específico", sub: "Sobre cantidad física, no sobre precio.", cols: ["$T = \\tau \\cdot q$"] },
            { nom: "Carga relativa y erosión", sub: "Cae sola cuando suben los precios.", cols: ["$\\dfrac{\\tau}{p}$ decrece si $p$ crece y $\\tau$ no"] },
            { nom: "Precio final con ambos impuestos", sub: "El IVA se aplica sobre el especial.", cols: ["$P = (p + \\tau)(1 + t_{IVA})$"] },
            { nom: "Tipo pigouviano óptimo", sub: "Igual al daño marginal externo.", cols: ["$\\tau^{*} = \\mathrm{DME}(q^{*})$"] },
            { nom: "Respuesta del consumo", sub: "Con elasticidad precio de la demanda.", cols: ["$\\%\\Delta q \\approx \\varepsilon \\cdot \\%\\Delta P$"] },
            { nom: "Efecto sobre la recaudación", sub: "Aproximación de primer orden.", cols: ["$\\%\\Delta T \\approx \\%\\Delta \\tau + \\varepsilon\\,\\%\\Delta P$"] },
          ],
          nota: "En las dos últimas expresiones, P es el precio final. Con variaciones finitas se multiplica el factor de cambio del tipo por el de la cantidad. Así, un aumento del 20 % del tipo y una caída del 20 % de las ventas dan 1,20 × 0,80 = 0,96.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: la misma subida, dos resultados opuestos",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un producto cuesta **1,50 €** antes de impuestos. El especial específico pasa de **0,50 € a 0,60 €** por unidad y el IVA es del 21 %. Con repercusión completa, el PVP pasa de 2,42 a 2,541 € sin redondear, un 5 % más. Partimos de 100 unidades y suponemos demandas lineales en este tramo con las elasticidades iniciales indicadas. La segunda tabla calcula solo la recaudación del especial.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Descomposición del precio", "Cálculo", "Importe"],
          filas: [
            ["Precio antes de impuestos", "Lo que se lleva el productor", "1,50 €"],
            ["Impuesto Especial", "Tipo específico por unidad", "0,50 €"],
            ["Base imponible del IVA", "1,50 + 0,50", "2,00 €"],
            ["IVA", "2,00 × 21 %", "0,42 €"],
            { celdas: ["Precio de venta al público", "2,00 + 0,42", "2,42 €"], clase: "total" },
            ["Carga fiscal total", "0,50 + 0,42", "0,92 €"],
            { celdas: ["Peso de los impuestos", "0,92 / 2,42", "38,0 % del PVP"], clase: "total" },
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Sube el tipo a 0,60 € (+5 % de precio)", "Demanda rígida (ε = −0,4)", "Demanda elástica (ε = −4)"],
          filas: [
            ["Variación del consumo", "−2 %", "−20 %"],
            ["Unidades vendidas", "98", "80"],
            ["Recaudación antes", "50,00 €", "50,00 €"],
            ["Recaudación después", "58,80 €", "48,00 €"],
            { celdas: ["Variación de la recaudación", "+17,6 %", "−4,0 %"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "Con demanda rígida, la venta de 98 unidades a 0,60 € de impuesto aporta 58,80 €. Con demanda elástica, la venta de 80 aporta 48 €. La caída de ventas que dejaría la recaudación intacta es 1 − 0,50/0,60 = 16,67 %.",
            "La recaudación puede crecer mientras cae el consumo. Para valorar la corrección hay que estimar también el daño por unidad, los posibles sustitutos y la evolución que habría seguido la demanda sin la medida.",
            "**Sobre la descomposición del precio**, obsérvese que los impuestos son el **38,0 % del PVP**, pero **el 61,3 % del precio limpio** de 1,50 €. Las dos cifras son correctas y se usan indistintamente en el debate público para decir cosas muy distintas. Y nótese el efecto compuesto: **de los 0,42 € de IVA, 0,105 € se calculan sobre el Impuesto Especial**, porque este forma parte de la base del IVA según la regla de la ficha 17.05. El tipo del IVA y los euros por unidad tienen dimensiones distintas.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: el impuesto que se erosiona sin que nadie lo rebaje",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un tipo específico de **0,50 € por unidad** sobre un producto que costaba **2,00 €** representaba el **25 % del precio**. Diez años después, con una inflación acumulada del 20 %, el producto cuesta **2,40 €** y el tipo sigue siendo 0,50 €: ahora es el **20,8 %**. Nadie ha aprobado una rebaja, nadie la ha debatido en el Parlamento y ningún titular la ha recogido, pero **la carga relativa ha caído más de cuatro puntos**.",
            "**Este es el mecanismo de política fiscal más silencioso que existe, y opera en las dos direcciones.** En los impuestos específicos, la inactividad legislativa equivale a una rebaja continua. En los progresivos sobre la renta ocurre lo contrario: si la tarifa no se deflacta, la inflación empuja a los contribuyentes hacia tramos superiores y la carga sube sin que nadie vote una subida. Es la **progresividad en frío** que aparece en la ficha 17.03. En ambos casos, **no hacer nada es una decisión**, y no la decisión neutra que aparenta.",
            "Si el daño marginal crece con los precios, el gravamen fijo pierde capacidad correctora en términos reales. Un mínimo legal expresado en euros nominales también puede erosionarse.",
            "Para analizar una serie de ingresos, conviene separar las variaciones del tipo nominal, las unidades gravadas y el nivel general de precios.",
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
            { t: "Creer que recaudar mucho prueba que el impuesto funciona", d: "La recaudación depende del tipo y la base. Puede crecer incluso cuando disminuye el consumo gravado." },
            { t: "Pensar que el Impuesto Especial y el IVA se duplican por error", d: "La venta del ejemplo soporta ambos impuestos. El IVA sobre el especial añade 0,105 € por unidad." },
            { t: "Suponer que un tipo específico se actualiza solo", d: "No se actualiza salvo que una norma lo diga. Con inflación, un tipo fijo pierde peso relativo cada año: en el ejemplo, del 25 % al 20,8 % del precio. No actualizarlo es rebajarlo sin votar ninguna rebaja." },
            { t: "Rechazar el impuesto porque es regresivo", d: "La carga relativa depende de los consumos y las rentas. Una transferencia independiente del consumo permite compensar a los hogares afectados sin abaratar la unidad adicional." },
            { t: "Confundir un impuesto con un mercado de permisos", d: "El impuesto fija el precio de contaminar y el mercado determina la cantidad; el sistema de permisos fija la cantidad y el precio se forma en el mercado. Bajo incertidumbre no son equivalentes, y jurídicamente un derecho subastado no es un tributo." },
            { t: "Olvidar el régimen suspensivo al analizar el devengo", d: "En una salida de fábrica o depósito fiscal hay que comprobar si continúa el régimen suspensivo antes de situar el devengo." },
            { t: "Presupuestar como permanente una recaudación condenada a encogerse", d: "Una base puede disminuir sin agotarse. Conviene estimar la evolución del consumo de carburantes bajo distintos escenarios de electrificación." },
            { t: "Creer que la finalidad extrafiscal exime de los principios tributarios", d: "La finalidad ambiental debe ser compatible con los principios del artículo 31 de la Constitución y el reparto de competencias tributarias." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "D.214 y por qué los impuestos ambientales se miden en porcentaje del PIB",
          texto:
            "En el SEC los especiales de fabricación sobre productos nacionales suelen registrarse en **D.214**, otros impuestos sobre los productos. Los tributos ambientales pueden aparecer también en otras partidas, como D.29. La estadística ambiental distingue energía, transporte, contaminación y recursos según la base gravada. Los hidrocarburos se incluyen en energía. La ratio de ingresos ambientales sobre PIB puede caer por cambios de tipos, bases o del propio PIB.",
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
              q: "Un producto cuesta 1,50 € antes de impuestos, soporta 0,50 € de Impuesto Especial y un IVA del 21 %. ¿Cuál es el PVP y qué peso tienen los impuestos?",
              a: "El PVP es 2,42 €: la base del IVA son 2,00 € y la cuota 0,42 €. La carga fiscal es 0,92 €, el 38,0 % del PVP y el 61,3 % del precio limpio. Además, 0,105 € de ese IVA se calculan sobre el propio Impuesto Especial, porque este forma parte de su base.",
            },
            {
              q: "Desde 100 unidades y con demanda lineal, el tipo sube de 0,50 a 0,60 € y el PVP un 5 %. ¿Qué recaudación resulta con elasticidades iniciales −0,4 y −4?",
              a: "Con −0,4 el consumo cae un 2 %, quedan 98 unidades y la recaudación sube a 58,80 €, un 17,6 % más. Con −4 el consumo cae un 20 %, quedan 80 unidades y la recaudación baja a 48,00 €, un 4 % menos. Son resultados del supuesto lineal.",
            },
            {
              q: "¿Por qué se dice que no actualizar un tipo específico equivale a rebajarlo?",
              a: "Porque se calcula sobre una magnitud física y no sobre el precio: con inflación, el mismo tipo nominal representa cada año una fracción menor del precio. En el ejemplo, un tipo de 0,50 € pasa del 25 % al 20,8 % del precio cuando este sube de 2,00 a 2,40 €, sin que nadie apruebe rebaja alguna.",
            },
            {
              q: "¿Qué diferencia hay entre un impuesto ambiental y un mercado de permisos de emisión?",
              a: "El impuesto fija el precio de contaminar y deja que el mercado determine la cantidad; el sistema de permisos fija la cantidad y deja que el precio se forme. Con certidumbre y calibración equivalente pueden dar la misma cantidad. Con incertidumbre pueden diferir, y la elección depende de si importa más acertar con el coste o con el resultado ambiental.",
            },
            {
              q: "Los impuestos ambientales sobre PIB caen en un país. ¿Qué puede significar?",
              a: "Puede haber caído la base gravada, erosionarse el tipo real o crecer el PIB más deprisa que la recaudación. La ratio por sí sola no identifica la causa.",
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
              q: "Un impuesto especial sobre el tabaco recauda cada año más. ¿Qué indica eso sobre su finalidad correctora?",
              opciones: [
                "Que está funcionando, porque más recaudación implica más consumidores alcanzados",
                "Nada: recaudación y corrección son magnitudes independientes entre sí",
                "Que el tipo está por debajo del daño marginal externo y debe reducirse",
                "Hay que conocer los tipos, las cantidades y qué habría ocurrido sin el impuesto",],
              correcta: 3,
              porque: [
                "Podría subir el tipo aunque descendieran las ventas.",
                "La recaudación depende de la base, que puede responder al precio.",
                "Que el tipo sea insuficiente llevaría a subirlo, no a reducirlo, y en todo caso no se deduce de la recaudación.",
                "El ejemplo muestra que los ingresos pueden subir incluso si se reduce el consumo. Para medir el efecto causal hay que estimar el consumo sin la medida.",],
            },
            {
              q: "Un tipo específico de 0,50 € grava un producto que pasa de 2,00 a 2,40 € por inflación. ¿Qué ha ocurrido con la carga?",
              opciones: [
                "Ha caído del 25 % al 20,8 % del precio sin que nadie aprobara una rebaja",
                "Ha subido, porque el impuesto acompaña al precio",
                "No ha cambiado, porque el tipo sigue siendo el mismo",
                "Ha caído solo si la ley preveía una cláusula de actualización automática",],
              correcta: 0,
              porque: [
                "La inactividad legislativa opera aquí como una rebaja continua, y por eso muchos países indexan estos tipos.",
                "El tipo específico no acompaña al precio: esa es precisamente la diferencia con uno ad valorem.",
                "El tipo nominal es el mismo, pero la carga relevante es la relativa al precio, y esa sí ha cambiado.",
                "Es al revés: si hubiera cláusula de actualización, la carga se habría mantenido en vez de caer.",],
            },
            {
              q: "¿Cómo se calcula el IVA en la venta de carburante del ejemplo gravada con un especial específico?",
              opciones: [
                "El Especial entra en la base del IVA y encarece la carga",
                "Se aplican sobre la misma base y sus tipos simplemente se suman",
                "Son alternativos: si se aplica uno no se aplica el otro",
                "El IVA se aplica primero y el Impuesto Especial sobre el resultado",],
              correcta: 0,
              porque: [
                "De los 0,42 € de IVA, 0,105 € corresponden al especial que forma parte de la base imponible.",
                "No comparten base: la del IVA incluye al Impuesto Especial, de modo que sumar los tipos subestima la carga.",
                "Un mismo consumo puede soportar los dos tributos.",
                "El orden es el contrario, y por eso aparece el efecto compuesto que hace que los tipos no sean aditivos.",],
            },
            {
              q: "¿Cuál es el argumento habitual de la hacienda pública ante la regresividad de estos impuestos?",
              opciones: [
                "Negarla: al gravar consumos concretos afectan sobre todo a las rentas altas",
                "Eliminar el impuesto y sustituirlo por regulación directa de las cantidades",
                "Mantenerlo y compensar a los afectados con gasto o ayudas",
                "Aplicar tipos reducidos a los hogares de renta baja para neutralizarla",],
              correcta: 2,
              porque: [
                "El esfuerzo relativo puede ser especialmente elevado para hogares de renta baja.",
                "La regulación por cantidades es otra herramienta con sus propios costes, no la respuesta estándar a la regresividad.",
                "Mantener el impuesto, que fija el precio del daño, y compensar por el lado del gasto o las transferencias. Es la separación de instrumentos: uno corrige la externalidad y otro redistribuye, sin pedirle a ninguno que haga las dos cosas.",
                "Reducir el tipo debilitaría el incentivo marginal al ahorro para esos hogares.",],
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
            { t: "Ley 38/1992 de Impuestos Especiales", d: "El régimen suspensivo y los establecimientos autorizados en los artículos 4 a 19, que es la parte que explica dónde se devenga y por qué el control se concentra en pocos operadores. El título I regula los impuestos de fabricación." },
            { t: "Directiva 2003/96/CE y Directiva 2020/262", d: "Regulan los mínimos de imposición energética y el régimen general armonizado. Un mínimo nominal no garantiza la conservación del valor real." },
            { t: "Eurostat, Environmental tax statistics", d: "Clasifica por base imponible —energía, transporte, contaminación, recursos— y no por el nombre de cada figura, que es lo que hace comparables los datos entre países. La fuente del indicador que la ficha aprende a leer con cautela." },
            { t: "Airef y Comisión de expertos para la reforma fiscal, informes sobre fiscalidad medioambiental", d: "Cuantifican la brecha española respecto de la media europea y estiman el hueco recaudatorio que abre la electrificación del transporte, con las alternativas de tarificación por uso que se están discutiendo." },
          ],
        },
      ],
    },
  ],
});
