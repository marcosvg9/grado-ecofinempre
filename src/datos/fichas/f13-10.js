/* Ficha 13.10 — Balances, revalorizaciones y consumo de capital fijo. */

import {ampliarSEC} from "../../avanzado/sec.js";
export default ampliarSEC({
  codigo: "13.10",
  titulo: "Balances, revalorizaciones y consumo de capital fijo",
  nivel: 4,
  bloque: "Operaciones y activos del SEC 2010",
  tiempo: "4 h",
  nucleo:
    "El patrimonio de un hogar puede crecer el doble de lo que ahorra, y lo que aparece de más no lo ha producido nadie ni figura en la renta de nadie. Los balances y las cuentas de otras variaciones son la parte del sistema que explica ese hueco, y la que hace falta para entender una burbuja.",
  requiere: "13.09 Activos no producidos · 13.08 La formación de capital",
  abre: "11.08 Crisis financieras: el patrón que se repite · 8.05 Riesgo, rentabilidad y diversificación",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "**Hasta aquí el bloque ha recorrido flujos: lo que ocurre durante un año. Los balances son la fotografía del final del día.** Un balance registra, para cada unidad o sector, los **activos no financieros (AN)**, los **activos financieros (AF)** y los **pasivos** en un momento dado, y su saldo es el **patrimonio neto (B.90)**. Hay uno de apertura y otro de cierre, y el sistema exige que se pueda explicar íntegramente el paso de uno a otro.",
            "**Ese paso tiene tres vías, y solo la primera tiene que ver con la actividad económica.** La **variación del patrimonio neto debida al ahorro y a las transferencias de capital (B.10.1)** es la que viene de las cuentas de la ficha 12.09: lo que la unidad ha ganado y no ha consumido. Las **otras variaciones del volumen de activos (B.10.2)** recogen apariciones y desapariciones que no son operaciones: el descubrimiento de un yacimiento, la destrucción por una catástrofe, una expropiación sin compensación, un cambio de clasificación. Y la **variación por revalorización (B.10.3)** recoge el efecto de que los precios de lo que ya se tenía hayan cambiado. La identidad es exacta: **patrimonio de cierre = patrimonio de apertura + B.10.1 + B.10.2 + B.10.3**.",
            "**La revalorización, código K.7, es la más importante de las tres para entender la economía real y la más ignorada en la conversación pública.** Son las **ganancias y pérdidas por tenencia**: si un piso comprado por 200.000 € vale 210.000 € al final del año, su propietario es 10.000 € más rico y **nadie ha producido nada**. No hay contrapartida en la renta de nadie, no aparece en el PIB y no se puede consumir sin vender el activo. El sistema lo registra en una cuenta separada precisamente para que esa distinción no se pierda.",
            "**Conviene además distinguir dentro de la revalorización, porque no toda ganancia nominal es una ganancia real.** Si todos los precios de la economía suben un 3 % y un activo sube exactamente un 3 %, su propietario no se ha enriquecido en términos reales: mantiene el mismo poder de compra. El sistema separa por eso la **ganancia neutral** —la que se limita a seguir al nivel general de precios— de la **ganancia real**, que es la que refleja un cambio del precio relativo del activo. En períodos de inflación alta, ignorar esa descomposición hace parecer enriquecimiento lo que solo es actualización nominal, y la ficha 11.03 mostró lo lejos que eso puede llegar.",
            "El **consumo de capital fijo (P.51c)** estima, a precios corrientes, la pérdida por uso normal, obsolescencia prevista y daños accidentales ordinarios. No se identifica automáticamente con la amortización contable o fiscal. La obsolescencia imprevista se registra en K.5 (SEC 6.13), una catástrofe en K.3 y los cambios de precio en K.7. K.1 identifica la aparición económica de activos.",
            "**Del lado financiero, el sistema cierra con la cuenta financiera, que registra las operaciones F**: quién ha adquirido qué activos financieros y quién ha contraído qué pasivos. Su saldo es la **capacidad o necesidad de financiación medida por el lado financiero (B.9F)**, y **debe coincidir con el B.9 que salía de la cuenta de capital**, calculado por el lado no financiero. En la práctica nunca coinciden exactamente, y la diferencia se publica como **discrepancia estadística**: es una de las mejores medidas de la calidad de un sistema de cuentas, porque mide el desajuste entre dos estimaciones independientes de la misma magnitud.",
            "**Y ahí está la razón última por la que esta ficha cierra el bloque.** Los balances son lo que permite ver una **burbuja** mientras ocurre. Durante un auge inmobiliario, el patrimonio de los hogares crece mucho más deprisa que su ahorro, porque la mayor parte del aumento es K.7 y no B.10.1. Los flujos —renta, consumo, PIB— pueden parecer sanos mientras el balance se está inflando por una vía que no produce nada. Quien mire solo las cuentas de flujos no verá venir nada; quien mire los balances verá exactamente qué proporción del enriquecimiento aparente descansa en precios que pueden bajar.",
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
            { nom: "Qué es un balance", sub: "La fotografía, no la película.", cols: ["AN + AF − pasivos = B.90"] },
            { nom: "La identidad que lo une todo", sub: "El sistema exige explicar el paso entero.", cols: ["B.90 cierre = B.90 apertura + B.10.1 + B.10.2 + B.10.3"] },
            { nom: "Por ahorro y transferencias", sub: "La única vía que es actividad económica.", cols: ["B.10.1 — viene de la cuenta de capital"] },
            { nom: "Otras variaciones del volumen", sub: "Aparecen o desaparecen activos.", cols: ["B.10.2 — hallazgos, catástrofes, reclasificaciones"] },
            { nom: "Por revalorización", sub: "Cambian los precios de lo que ya se tenía.", cols: ["B.10.3 — ganancias y pérdidas por tenencia (K.7)"] },
            { nom: "Dentro de la revalorización", sub: "No toda ganancia nominal es real.", cols: ["neutral sigue al nivel general · real cambia el precio relativo"] },
            { nom: "Consumo de capital fijo", sub: "Ni amortización contable ni fiscal.", cols: ["P.51c — desgaste real a precio de reposición"] },
            { nom: "Su papel", sub: "Permite pasar de bruto a neto.", cols: ["separa toda magnitud bruta de la neta"] },
            { nom: "Los ocho activos financieros", sub: "De oro monetario a otras cuentas.", cols: ["AF.1 a AF.8"] },
            { nom: "La doble estimación del saldo", sub: "Su diferencia mide la calidad del sistema.", cols: ["B.9 no financiero $\\approx$ B.9F financiero"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: el hogar que compró la vivienda, un año después",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Ejemplo independiente del de 12.09. El hogar parte de una vivienda de 200.000 €, depósitos de 5.000 € y deuda hipotecaria pendiente de 190.000 €. Ahorra 10.000 € brutos y reduce el préstamo en 7.000 € y aumenta los depósitos en 3.000 €. Se supone una revalorización del 5 % del valor inicial y un consumo de capital fijo del 1 % sobre los 160.000 € de construcción. Los 40.000 € de terreno no se deprecian por uso.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Concepto", "Código", "Apertura", "Variación", "Cierre"],
          filas: [
            ["Vivienda y terreno", "AN.111 + AN.211", "200.000 €", "−1.600 + 10.000", "208.400 €"],
            ["Depósitos", "AF.2", "5.000 €", "+3.000", "8.000 €"],
            ["Préstamo hipotecario", "AF.4 (pasivo)", "−190.000 €", "+7.000", "−183.000 €"],
            { celdas: ["Patrimonio neto", "B.90", "15.000 €", "+18.400", "33.400 €"], clase: "total" },
          ],
          nota: "El patrimonio del hogar ha pasado de 15.000 € a 33.400 €: **se ha más que duplicado en un año**. Y la pregunta relevante no es cuánto ha subido, sino de dónde viene la subida.",
        },
        {
          tipo: "tabla",
          cabecera: ["Vía de variación", "Código", "Importe", "¿Lo ha producido alguien?"],
          filas: [
            ["Ahorro bruto del hogar", "B.8g", "10.000 €", "Sí: es renta que no ha consumido"],
            ["− Consumo de capital fijo de la vivienda", "P.51c", "−1.600 €", "Es desgaste: reduce el ahorro neto"],
            ["= Variación por ahorro y transferencias", "B.10.1", "8.400 €", "Sí"],
            ["Revalorización de la vivienda (5 %)", "B.10.3 (K.7)", "10.000 €", "No: nadie ha producido nada"],
            { celdas: ["= Variación total del patrimonio neto", "—", "18.400 €", "—"], clase: "total" },
          ],
          nota: "Este es el resultado que da sentido a toda la ficha. De los 18.400 € que ha ganado el hogar, **solo 8.400 € proceden de su esfuerzo de ahorro; los otros 10.000 € han aparecido porque subió un precio**. La revalorización es **mayor que el ahorro neto**, y no está en el PIB, ni en la renta disponible del hogar, ni en la renta de nadie. Obsérvese además el papel de P.51c: el hogar ahorró 10.000 € brutos pero solo 8.400 € netos, porque 1.600 € se fueron en compensar el desgaste del inmueble. Es la diferencia entre bruto y neto de la ficha 13.01, aplicada a un caso concreto.",
        },
        {
          tipo: "grafico",
          alto: 370,
          ejes: { x: "", y: "Euros" },
          dominio: { x: [0, 5.2], y: [0, 38000] },
          marcasX: [],
          marcasY: [0, 10000, 20000, 30000],
          areas: [
            { puntos: [[0.4, 0], [0.4, 15000], [1.5, 15000], [1.5, 0]], color: "n1" },
            { puntos: [[2.1, 0], [2.1, 15000], [3.2, 15000], [3.2, 0]], color: "n1" },
            { puntos: [[2.1, 15000], [2.1, 23400], [3.2, 23400], [3.2, 15000]], color: "acento" },
            { puntos: [[2.1, 23400], [2.1, 33400], [3.2, 33400], [3.2, 23400]], color: "alerta" },
          ],
          notas: [
            { x: 0.95, y: 7000, texto: "15.000", ancla: "middle" },
            { x: 2.65, y: 7000, texto: "15.000", ancla: "middle" },
            { x: 2.65, y: 18800, texto: "8.400", ancla: "middle" },
            { x: 2.65, y: 28000, texto: "10.000", ancla: "middle" },
            { x: 0.95, y: -2100, texto: "Patrimonio inicial", ancla: "middle" },
            { x: 2.65, y: -2100, texto: "Patrimonio final", ancla: "middle" },
            { x: 3.4, y: 28000, texto: "Revalorización · K.7", ancla: "start" },
            { x: 3.4, y: 18800, texto: "Ahorro neto · B.10.1", ancla: "start" },
            { x: 3.4, y: 7000, texto: "Patrimonio de partida", ancla: "start" },
          ],
          nota: "La franja superior es la que no ha producido nadie, y es **la mayor de las dos que han crecido**. Un hogar en esta situación se siente objetivamente más rico y puede comportarse en consecuencia —consumir más, endeudarse más— aunque su renta no haya cambiado. Es el **efecto riqueza**, y es el canal por el que un ciclo de precios de activos se traslada a la economía real. También es la razón de que sea reversible: si el precio vuelve a su nivel, el K.7 del año siguiente es de −10.000 € y el patrimonio se deshace igual de rápido, sin que la renta ni el ahorro del hogar hayan cambiado en ningún momento.",
        },
      ],
    },
    {
      titulo: "Caso práctico: lo que los balances enseñan sobre una burbuja",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El ejemplo anterior es un hogar. Multiplíquese por millones y se obtiene el perfil de un auge inmobiliario, con el patrón que las cuentas de patrimonio hacen visible y las de flujos no.",
            "**Durante un auge de precios de activos, las cuentas de flujos pueden verse perfectamente sanas.** El PIB crece, la renta disponible crece, el consumo crece y la tasa de ahorro puede incluso mantenerse. Nada en la cuenta de utilización de la renta advierte de un problema. Mientras tanto, en los balances está ocurriendo algo muy distinto: **el patrimonio neto de los hogares crece a un ritmo que sus flujos no explican**, porque la mayor parte del aumento es K.7 y no B.10.1.",
            "**El indicador que revela el desajuste es la proporción entre ambas vías.** Cuando la revalorización aporta más al patrimonio que el ahorro neto —como en el ejemplo, 10.000 frente a 8.400— el enriquecimiento descansa sobre precios y no sobre producción. Y los precios pueden bajar; el ahorro acumulado, no. Un sistema de cuentas completo permite calcular esa proporción año a año, y su deterioro es una señal que ninguna magnitud de flujo proporciona.",
            "**Apalancamiento.** El hogar posee 208.400 € de vivienda y 8.000 € de depósitos frente a una hipoteca de 183.000 €. Su patrimonio es 33.400 €, igual al de otro hogar con esa suma en depósitos y sin deuda. Si la vivienda cae un 15 %, pierde 31.260 € y su patrimonio se reduce a 2.140 €. El segundo hogar no tiene exposición inmobiliaria directa.",
            "**Y el tercero es la asimetría del efecto riqueza.** Cuando los precios suben, el efecto sobre el consumo es gradual y moderado; cuando bajan y además hay deuda, el ajuste es brusco, porque los hogares muy apalancados recortan el gasto para reconstruir su patrimonio. Ese proceso —el desapalancamiento— explica por qué las recesiones que siguen a una crisis de balance son más largas y más profundas que las recesiones ordinarias, y por qué la política monetaria pierde tracción durante ellas.",
            "**La conclusión metodológica cierra el bloque entero.** Las cuentas de flujos y las de patrimonio no son dos versiones de lo mismo: responden a preguntas distintas y la mayoría de las crisis financieras solo son legibles en las segundas. Que España publique cuentas financieras trimestrales por sectores desde hace décadas, y que hoy existan además balances no financieros, es lo que permite mirar hacia atrás y ver con precisión cómo se formó y cómo se deshizo el ciclo. La ficha 11.08 cuenta esa historia; esta explica con qué instrumentos se lee.",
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
            { t: "Interpretar el aumento del patrimonio como ahorro", d: "En el ejemplo el patrimonio sube 18.400 € y solo 8.400 € vienen del ahorro; los otros 10.000 € han aparecido porque subió un precio. La revalorización no está en el PIB ni en la renta de nadie, no la ha producido nadie y es reversible: si el precio vuelve atrás, el patrimonio se deshace igual de rápido." },
            { t: "Confundir el consumo de capital fijo con la amortización contable o fiscal", d: "P.51c mide consumo de capital fijo a precios corrientes. La amortización contable y la fiscal dependen de reglas de valoración que pueden diferir." },
            { t: "Tomar toda ganancia nominal por enriquecimiento", d: "Si todos los precios suben un 3 % y un activo sube un 3 %, su propietario mantiene el mismo poder de compra. El sistema separa la ganancia neutral, que solo sigue al nivel general, de la real, que refleja un cambio de precio relativo. En inflación alta, olvidar esa descomposición convierte la actualización nominal en riqueza aparente." },
            { t: "Juzgar la solidez de un sector por su patrimonio neto", d: "La vivienda y los depósitos suman 216.400 €. Restar 183.000 € de hipoteca deja 33.400 €. Una caída del 15 % de la vivienda reduce el neto a 2.140 €." },
            { t: "Buscar en las cuentas de flujos una crisis de balance", d: "Durante un auge de precios de activos el PIB, la renta y el consumo pueden crecer con normalidad mientras el patrimonio se infla por una vía que no produce nada. La señal está en la proporción entre revalorización y ahorro neto, y solo aparece si se miran las cuentas de patrimonio." },
            { t: "Ignorar la discrepancia estadística entre B.9 y B.9F", d: "Son dos estimaciones independientes de la misma magnitud, una por el lado no financiero y otra por el financiero, y su diferencia es una de las mejores medidas de la calidad de un sistema de cuentas. Darla por cero, o no comprobarla, desperdicia la información más honesta que publica un instituto de estadística." },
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
            "Esta ficha cierra el bloque y conecta el aparato contable con la parte del plan que estudia las crisis.",
          ],
          lista: [
            "Las fichas **13.08** y **13.09** proporcionan los activos que aquí se acumulan, se deprecian y se revalorizan; sin ellas el balance no tendría contenido.",
            "La ficha **12.09** aporta el B.10.1: la única de las tres vías de variación del patrimonio que procede de la actividad económica.",
            "La ficha **11.08**, sobre el patrón que repiten las crisis, es la lectura económica de lo que aquí se describe contablemente: auge del crédito, garantía que se revaloriza sola y apalancamiento son tres magnitudes de patrimonio, no de flujo.",
            "La ficha **8.05**, sobre riesgo y diversificación, aporta el marco para valorar lo que el balance revela: un patrimonio concentrado en un solo activo y financiado con deuda es una posición muy distinta de otra con el mismo neto.",
            "Y la ficha **12.04** aporta el lado financiero que aquí solo se esboza: las cuentas financieras del Banco de España son la fuente que permite construir el B.9F y comparar las dos estimaciones.",
          ],
          cierre:
            "La idea que conviene llevarse, y que resume el bloque entero, es que **el sistema separa con obstinación tres cosas que en la cartera de cualquiera parecen la misma: producir, acumular y revalorizarse**. Sostener esa separación cuesta capítulos enteros de reglamento y decisiones difíciles sobre casos límite, y es exactamente lo que hace que las cuentas nacionales sirvan para entender una economía en lugar de solo para describirla.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "¿Cuáles son las tres vías por las que cambia el patrimonio neto?", a: "El ahorro y las transferencias de capital (B.10.1), que es la única que procede de la actividad económica; las otras variaciones del volumen de activos (B.10.2), como hallazgos, catástrofes o reclasificaciones; y la revalorización (B.10.3), el efecto de que cambien los precios de lo que ya se tenía. La identidad es exacta y el sistema exige explicar el paso entero." },
            { q: "El patrimonio del hogar sube 18.400 € en un año. ¿Cuánto ha ahorrado realmente?", a: "8.400 €, que es su ahorro bruto de 10.000 € menos 1.600 € de consumo de capital fijo por el desgaste de la vivienda. Los otros 10.000 € son revalorización: han aparecido porque subió un precio, no están en el PIB ni en la renta de nadie y son reversibles." },
            { q: "¿En qué se diferencia el consumo de capital fijo de la amortización contable?", a: "P.51c refleja la pérdida económica por uso normal y obsolescencia prevista a precios corrientes. La amortización contable responde a los criterios de valoración de las cuentas empresariales." },
            { q: "¿Qué distingue una ganancia por tenencia neutral de una real?", a: "La neutral se limita a seguir al nivel general de precios, de modo que el propietario mantiene el mismo poder de compra y no se ha enriquecido en términos reales. La real refleja un cambio del precio relativo del activo. En períodos de inflación alta, no separarlas convierte la actualización nominal en riqueza aparente." },
            { q: "¿Por qué dos unidades con el mismo patrimonio neto pueden estar en situaciones opuestas?", a: "El primer hogar tiene 216.400 € de activo, de los que 208.400 € son vivienda, y debe 183.000 €. El segundo tiene 33.400 € en depósitos y no debe nada. Una caída de la vivienda del 15 % deja el patrimonio del primero en 2.140 € y no afecta directamente al segundo." },
            { q: "¿Por qué las cuentas de flujos no advierten de una burbuja y los balances sí?", a: "Porque durante un auge de precios de activos el PIB, la renta y el consumo pueden crecer con normalidad mientras el patrimonio se infla por revalorización, que no produce nada. La señal es la proporción entre K.7 y ahorro neto: cuando la revalorización aporta más que el ahorro, el enriquecimiento descansa sobre precios que pueden bajar." },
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
              q: "Un incendio catastrófico de gran alcance destruye una fábrica. ¿Por qué vía recoge el sistema esa pérdida de patrimonio?",
              opciones: [
                "Como una revalorización negativa (B.10.3)",
                "Por otras variaciones del volumen de activos (B.10.2)",
                "Como formación de capital fijo negativa en la cuenta de capital",
                "Como consumo de capital fijo del ejercicio (P.51c)",
              ],
              correcta: 1,
              porque: [
                "La revalorización recoge cambios de precio de activos que siguen existiendo.",
                "Por otras variaciones del volumen de activos (B.10.2), junto a hallazgos, catástrofes y reclasificaciones. Es la vía que recoge lo que cambia el patrimonio sin ser ni ahorro ni cambio de precio: el activo sencillamente deja de existir.",
                "La cuenta de capital registra operaciones entre unidades, y un incendio no es un acuerdo con nadie.",
                "P.51c recoge el desgaste normal y las pérdidas accidentales ordinarias. Una destrucción catastrófica se clasifica en K.3.",
              ],
            },
            {
              q: "Un piso sube un 10 % en un año en el que el nivel general de precios sube un 3 %. ¿Qué parte de la ganancia enriquece realmente a su propietario?",
              opciones: [
                "Lo que excede al 3 %; el resto es neutral",
                "El 3 %, que es la parte cierta y no especulativa",
                "El 10 % completo: es lo que ha subido su patrimonio",
                "Nada: las ganancias por tenencia no son renta",
              ],
              correcta: 0,
              porque: [
                "Solo la parte que excede al 3 %: el resto es ganancia neutral y solo mantiene su poder de compra. El sistema separa la ganancia neutral, que solo sigue al nivel general, de la real, que refleja un cambio de precio relativo. Confundirlas infla enormemente la sensación de enriquecimiento en periodos de inflación alta.",
                "La parte neutral es precisamente la que no enriquece: es la que compensa la pérdida de valor del dinero.",
                "Si todos los precios hubieran subido un 10 %, el propietario podría comprar exactamente lo mismo que antes.",
                "No son renta en el sentido del sistema, y sí modifican el patrimonio y la capacidad de compra de quien las obtiene.",
              ],
            },
            {
              q: "El precio de la vivienda sube un 15 % en un año. ¿Qué agregados de las cuentas nacionales lo recogen?",
              opciones: [
                "La renta nacional y el ahorro de los hogares",
                "El consumo, a través de los alquileres imputados",
                "El PIB, porque aumenta el valor de la producción inmobiliaria",
                "Ninguno de esos flujos: aparece solo en los balances",
              ],
              correcta: 3,
              porque: [
                "La renta y el ahorro salen de la secuencia de cuentas corrientes, donde una ganancia por tenencia no entra.",
                "Los alquileres imputados siguen a los alquileres de mercado y son un efecto indirecto y muy amortiguado.",
                "El PIB mide lo producido en el año: que suba el precio de pisos ya construidos no produce nada.",
                "Ninguno de los grandes agregados de flujo: aparece en los balances, por la vía de la revalorización. Por eso durante un auge de precios de activos las cuentas de flujos pueden ir con normalidad mientras el patrimonio se infla: la señal está en los balances, no en el PIB.",
              ],
            },
            {
              q: "Al sumar el patrimonio neto de todos los sectores residentes de un país, ¿qué queda?",
              opciones: [
                "El PIB acumulado desde que existen las cuentas nacionales",
                "El valor de los activos financieros, que son los que tienen precio de mercado",
                "La suma de todos los activos, financieros y no financieros, del país",
                "Los activos no financieros más la posición financiera neta frente al resto del mundo",
              ],
              correcta: 3,
              porque: [
                "El patrimonio es un stock y el PIB un flujo; además el PIB acumulado no descuenta el consumo ni el desgaste.",
                "Los financieros son justamente los que desaparecen al agregar dentro del país.",
                "Sumar todos los activos sin restar los pasivos contaría varias veces la misma riqueza.",
                "Los activos financieros entre residentes se cancelan: el activo de uno es el pasivo de otro. Lo que sobrevive es lo real y lo que se tiene frente a fuera.",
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
            { ref: "SEC 2010, capítulo 6 — otras variaciones de los activos (K.1 a K.7)", nota: "las tres vías de variación del patrimonio y la separación entre ganancia neutral y real." },
            { ref: "SEC 2010, capítulo 7 — balances y clasificación de activos", nota: "la estructura del balance y el catálogo de AF.1 a AF.8." },
            { ref: "SEC 2010, capítulo 8 — cuentas por sectores y su integración", nota: "cómo encajan flujos, otras variaciones y balances en un sistema único." },
            { ref: "Banco de España, Cuentas Financieras de la Economía Española", nota: "la fuente del lado financiero, con series largas por sector; imprescindible para comparar B.9 y B.9F." },
            { ref: "INE, cuentas de patrimonio de los sectores institucionales", nota: "los balances no financieros españoles, donde se puede reproducir el ejercicio de esta ficha con datos reales." },
          ],
        },
      ],
    },
  ],
});
