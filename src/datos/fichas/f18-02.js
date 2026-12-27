/* Ficha 18.02 — Los Presupuestos Generales del Estado: el ciclo. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "18.02",
  titulo: "Los Presupuestos Generales del Estado: el ciclo",
  nivel: 2,
  bloque: "Presupuesto y financiación pública",
  tiempo: "4 h",
  nucleo:
    "El Gobierno prepara el proyecto, las Cortes lo examinan, enmiendan y aprueban y los gestores ejecutan el presupuesto. El control interno y el externo permiten comprobar el uso del crédito.",
  requiere: "18.01 El presupuesto público",
  abre: "18.03 Estructuras presupuestarias · 18.08 Control y fiscalización",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El art. 134 CE distribuye la elaboración y la aprobación. La Ley General Presupuestaria regula la ejecución y el control interno. El Tribunal de Cuentas ejerce el control externo conforme al art. 136 CE.",
            "La **elaboración** arranca mucho antes de lo que sugiere el calendario público. El Ministerio de Hacienda dicta una **orden de elaboración** con las reglas técnicas, y sobre ella los departamentos presentan sus peticiones, que se negocian en las **comisiones de análisis de programas**. Por encima de todo eso opera un límite previo y decisivo: el **techo de gasto no financiero**, aprobado junto con los objetivos de estabilidad, que fija cuánto puede repartirse antes de discutir cómo. **Quien fija el techo ha tomado la decisión más importante del presupuesto**, y lo hace meses antes de que el documento llegue al Parlamento.",
            "El proyecto debe presentarse ante el Congreso **al menos tres meses antes de que expire el del año anterior**, es decir, antes del 1 de octubre. La **aprobación** sigue el trámite de una ley ordinaria con particularidades importantes: **enmienda a la totalidad** con devolución —que si prospera obliga al Gobierno a retirar el proyecto—, enmiendas parciales, dictamen de comisión y votación en Pleno, después el Senado, que puede vetar o enmendar, y vuelta al Congreso.",
            "En el Congreso, el art. 133 de su Reglamento exige que una enmienda al proyecto de PGE que aumente un crédito proponga una **baja igual en la misma sección**. Si reduce ingresos, requiere conformidad del Gobierno. Conviene distinguir estas reglas del veto presupuestario del art. 134.6 CE sobre iniciativas que afectan al presupuesto vigente.",
            "Hay otro límite que se olvida: la ley de presupuestos **no puede crear tributos**, aunque sí modificarlos cuando una ley sustantiva lo prevea. La razón es evitar que una ley de tramitación acelerada y contenido inabarcable se convierta en el vehículo para cualquier reforma. La jurisprudencia constitucional ha ido delimitando además un **contenido eventual** admisible —materias con relación directa con el gasto o la política económica— frente a las llamadas «leyes de acompañamiento», que nacieron precisamente para meter por otra puerta lo que en el presupuesto no cabía.",
            "El art. 73 LGP distingue **cinco fases**. La aprobación (A) reserva crédito sin vincular aún frente a terceros. El compromiso (D) vincula a la Administración. El reconocimiento (O) declara una obligación exigible tras comprobar su justificación. Siguen la ordenación del pago y el pago material. En la tabla P representa solo el pago material y se omite la fase intermedia. La ley permite acumular fases en ciertos casos.",
            "**La fase que importa para las cifras públicas es la O**, no la P. Las **obligaciones reconocidas** son la magnitud que mide la ejecución presupuestaria y la que se compara con el crédito autorizado. Lo que queda entre la O y la P son **obligaciones pendientes de pago**, que no cambian el gasto ejecutado pero sí la tesorería y el **período medio de pago a proveedores**, que hoy es un indicador vigilado. Confundir gasto con pago es el error que produce lecturas equivocadas del cierre de un ejercicio.",
            "Un crédito extraordinario dota un gasto sin crédito y un suplemento cubre una insuficiencia. Su financiación puede exigir bajas, y el órgano competente varía según los arts. 55 y 56 LGP. Las transferencias redistribuyen créditos. La ampliación exige un crédito ampliable, la generación requiere ingresos habilitantes y la incorporación recupera remanentes tasados.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Fase", "Quién la protagoniza", "Qué decide"],
          filas: [
            { nom: "Techo de gasto", sub: "Antes del proyecto.", cols: ["Gobierno, con los objetivos de estabilidad", "Cuánto hay que repartir"] },
            { nom: "Elaboración", sub: "Orden de elaboración y comisiones.", cols: ["Ministerio de Hacienda y departamentos", "Cómo se reparte ese techo"] },
            { nom: "Aprobación", sub: "Presentación antes del 1 de octubre.", cols: ["Cortes Generales", "Aceptar, enmendar o devolver, con los límites del Reglamento"] },
            { nom: "Ejecución", sub: "Secuencia A-D-O-P.", cols: ["Gobierno y órganos gestores", "Cuándo y con quién se gasta lo autorizado"] },
            { nom: "Control interno", sub: "También posterior.", cols: ["IGAE, dentro del Ejecutivo", "Si cada acto se ajusta a la norma"] },
            { nom: "Control externo", sub: "Posterior y sobre la cuenta rendida.", cols: ["Tribunal de Cuentas, ante las Cortes", "Si el ejercicio cerrado fue legal y eficiente"] },
          ],
          nota: "El Gobierno fija el límite de gasto no financiero del Estado. Las Cámaras se pronuncian sobre los objetivos de estabilidad y deuda. El acuerdo incluye el límite, pero no se somete a una votación separada del techo (arts. 15 y 30 LOEPSF).",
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
            { nom: "Crédito disponible", sub: "Sin otras retenciones ni bloqueos.", cols: ["$C_d = C_{def} - A$"] },
            { nom: "Crédito definitivo", sub: "El inicial más las modificaciones.", cols: ["$C_{def} = C_0 + \\Delta_{mod}$"] },
            { nom: "Grado de ejecución", sub: "Se mide sobre obligaciones, no sobre pagos.", cols: ["$e = \\dfrac{O}{C_{def}}$"] },
            { nom: "Obligaciones pendientes de pago", sub: "Afectan a la caja, no al gasto.", cols: ["$\\mathrm{OPP} = O - P$"] },
            { nom: "Secuencia de la ejecución", sub: "Cada fase acota a la siguiente.", cols: ["$P \\leq O \\leq D \\leq A \\leq C_{def}$"] },
            { nom: "Límite a las enmiendas", sub: "Proyecto de PGE en el Congreso.", cols: ["Alta de crédito = baja compensatoria en la misma sección"] },
          ],
          nota: "En el circuito ordinario, para la misma anualidad, fecha y conjunto de operaciones, las cifras acumuladas siguen el orden indicado. Aquí P son pagos materiales.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: leer una ejecución por cuatro magnitudes",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un programa de inversión tiene un **crédito definitivo de 5.000.000 €**. A 31 de diciembre presenta **4.800.000 € autorizados**, **4.500.000 € comprometidos**, **4.200.000 € de obligaciones reconocidas** y **3.900.000 € pagados**. Cada cifra responde a una pregunta distinta.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Fase", "Importe", "Qué significa"],
          filas: [
            ["Crédito definitivo", "5.000.000 €", "El límite jurídico del gasto"],
            ["A — Autorizado", "4.800.000 €", "Crédito reservado; quedan 200.000 € disponibles"],
            ["D — Comprometido", "4.500.000 €", "Acordado con terceros tras adjudicación"],
            ["O — Obligaciones reconocidas", "4.200.000 €", "Gasto ejecutado: la prestación se realizó y se acreditó"],
            ["P — Pagos realizados", "3.900.000 €", "Salida efectiva de tesorería"],
            { celdas: ["Grado de ejecución", "4.200.000 / 5.000.000", "84,0 %"], clase: "total" },
            { celdas: ["Obligaciones pendientes de pago", "4.200.000 − 3.900.000", "300.000 €"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "**El grado de ejecución es el 84,0 %, y se calcula sobre las obligaciones reconocidas, no sobre los pagos.** Si se usaran los pagos saldría un 78 %, y esa cifra no mediría el gasto del ejercicio sino la proporción del crédito ya pagada. Es la confusión más habitual al comentar un cierre presupuestario, y produce titulares sobre «infraejecución» que en realidad describen retrasos en el pago de facturas ya reconocidas.",
            "Los 300.000 € pendientes consumieron crédito. Si la obra se devengó este año, el SEC la registra ahora aunque se pague después. Para medir el período medio de pago hacen falta también fechas y ponderaciones.",
            "De los 800.000 € sin reconocer, 200.000 no se autorizaron, 300.000 se autorizaron sin comprometer y 300.000 se comprometieron sin reconocimiento. La anulación de saldos, salvo incorporación, no extingue los compromisos válidos con terceros.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: la enmienda que no pudo tramitarse",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un grupo propone aumentar en 200 millones un programa de dependencia en el proyecto de PGE. Pretende financiarlo emitiendo deuda. ¿Es admisible en el Congreso?",
            "El aumento de deuda no equivale a una baja en otro crédito de la sección. La enmienda incumple el art. 133.3 del Reglamento del Congreso.",
            "Si el grupo reduce en 200 millones otro crédito de la misma sección y cumple los requisitos generales, supera este obstáculo. Una baja en otra sección dejaría intacto el gasto total y aun así no serviría.",
            "Si además se minoran ingresos, se necesita la conformidad gubernamental del art. 133.4. Distinto es el veto del art. 134.6 CE respecto del presupuesto vigente, que debe motivarse y acreditar su incidencia efectiva.",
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
            { t: "Medir la ejecución con los pagos en lugar de con las obligaciones reconocidas", d: "El gasto ejecutado es la fase O. Usar la P mezcla ejecución con velocidad de tesorería y produce lecturas de infraejecución que en realidad describen facturas reconocidas y aún no pagadas." },
            { t: "Creer que las obligaciones pendientes de pago son gasto del año siguiente", d: "La obligación ya reconocida consumió crédito. Hay que separar el año de devengo y la fecha de pago. El saldo pendiente por sí solo no mide el plazo medio." },
            { t: "Pensar que las Cortes pueden aumentar el gasto libremente", d: "En el proyecto de PGE, un alta exige baja igual en la misma sección y una minoración de ingresos requiere conformidad del Gobierno." },
            { t: "Situar la decisión clave en el debate parlamentario", d: "El techo de gasto no financiero se aprueba antes y aparte, y determina cuánto hay que repartir. Cuando el proyecto llega al Congreso, lo que se discute es la distribución, no el volumen." },
            { t: "Suponer que la ley de presupuestos puede crear tributos", d: "No puede crearlos; solo modificarlos cuando una ley sustantiva lo prevea. El límite existe para que una ley de tramitación acelerada no se convierta en vehículo de cualquier reforma, y de ahí nacieron las leyes de acompañamiento." },
            { t: "Tratar todas las modificaciones de crédito como equivalentes", d: "La transferencia redistribuye crédito. Un suplemento puede financiarse con una baja y dejar inalterado el total." },
            { t: "Confundir autorización con compromiso", d: "La A reserva crédito para una finalidad sin destinatario; la D lo acuerda con un tercero concreto tras la adjudicación. Un programa con mucha A y poca D suele indicar licitaciones que no se cerraron, no ahorro." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "La fase O es la que se parece al devengo, y aun así no coincide",
          texto:
            "De las cuatro magnitudes de la tabla, la que más se aproxima al criterio del SEC es la **O de obligación reconocida**, porque ambas registran cuando la prestación se ha realizado y no cuando el dinero sale. Por eso la contabilidad nacional trabaja sobre obligaciones y no sobre pagos, y por eso retrasar el pago de facturas **no reduce el déficit** en términos SEC, aunque mejore la caja del Tesoro. Pero la coincidencia no es total, y la diferencia tiene un nombre: **el gasto realizado y no reconocido**. Una prestación recibida cuyo expediente no se tramita a tiempo no genera obligación presupuestaria, pero **sí genera gasto para el SEC**, porque el hecho económico ocurrió. Es el mecanismo de las llamadas **facturas en el cajón**, y es la razón de que el ajuste de contabilidad nacional de la ficha 18.01 pueda incluir una partida por este concepto. La lección práctica es incómoda y conviene tenerla clara: **un presupuesto puede liquidarse sin desviación y arrojar aun así déficit en el dato que se comunica a Bruselas**.",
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
              q: "Crédito definitivo 5.000.000 €, autorizado 4.800.000 €, comprometido 4.500.000 €, obligaciones 4.200.000 € y pagos 3.900.000 €. ¿Cuál es el grado de ejecución?",
              a: "El 84,0 %, calculado sobre las obligaciones reconocidas (4.200.000 / 5.000.000). Con los pagos saldría un 78 %, que no mide ejecución sino proporción del crédito pagada. Quedan además 300.000 € de obligaciones pendientes de pago.",
            },
            {
              q: "¿Por qué retrasar el pago de facturas no reduce el déficit en términos del SEC?",
              a: "Porque la contabilidad nacional imputa en devengo, cuando la prestación se ha realizado, aunque el reconocimiento presupuestario se retrase. Retrasar el pago solo desplaza la fase P: mejora la caja del Tesoro y empeora el período medio de pago, pero el gasto ya está computado.",
            },
            {
              q: "Un grupo parlamentario quiere aumentar en 200 millones un programa del proyecto de PGE en el Congreso financiándolo con deuda. ¿Puede?",
              a: "No. El art. 133.3 del Reglamento exige una baja igual en la misma sección. Emitir deuda no cumple esa condición.",
            },
            {
              q: "¿Qué distingue la fase de autorización de la de compromiso?",
              a: "La autorización reserva crédito para una finalidad, sin destinatario todavía; el compromiso o disposición acuerda el gasto con un tercero concreto, tras la adjudicación. Un programa con mucha autorización y poco compromiso suele indicar licitaciones que no se cerraron a tiempo, no ahorro.",
            },
            {
              q: "¿Cuándo se toma realmente la decisión de mayor calado del presupuesto?",
              a: "Antes de que empiece el ciclo formal, al aprobarse el techo de gasto no financiero junto con los objetivos de estabilidad. Ese techo fija cuánto hay que repartir; el debate parlamentario posterior versa sobre la distribución, no sobre el volumen.",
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
              q: "¿Con qué magnitud se mide el gasto ejecutado de un ejercicio?",
              opciones: [
                "Con los compromisos adquiridos con terceros tras la adjudicación",
                "Con las obligaciones reconocidas, la fase O de la secuencia A-D-O-P",
                "Con los pagos realizados, porque son la salida efectiva de dinero",
                "Con el crédito autorizado, que es el límite aprobado por las Cortes",],
              correcta: 1,
              porque: [
                "El compromiso es un paso previo: aún no ha nacido la deuda exigible.",
                "Registra el gasto cuando la prestación se ha realizado y acreditado, que es lo que se compara con el crédito.",
                "Los pagos indican cuánto ha salido de tesorería y pueden quedar por debajo de lo reconocido.",
                "El crédito es el techo disponible, no lo efectivamente gastado.",],
            },
            {
              q: "En el Congreso una enmienda al proyecto de PGE aumenta 200 millones un programa y reduce otro de la misma sección en igual cuantía sin tocar ingresos. ¿Requiere conformidad del Gobierno?",
              opciones: [
                "No, porque hay baja igual en la misma sección y no se reducen ingresos",
                "Sí, porque toda enmienda al estado de gastos la requiere",
                "No, porque las enmiendas parciales nunca la requieren",
                "Sí, salvo que el Senado la haya aprobado previamente",],
              correcta: 0,
              porque: [
                "Se cumple el art. 133.3 del Reglamento del Congreso. La sección importa aunque no varíe el total.",
                "En el proyecto no se exige para cualquier cambio en gastos.",
                "Una enmienda parcial que reduzca ingresos sí requiere conformidad.",
                "El art. 133 regula este trámite en el Congreso, anterior al Senado.",],
            },
            {
              q: "¿Qué son las «facturas en el cajón» desde el punto de vista de la contabilidad nacional?",
              opciones: [
                "Compromisos adquiridos que no llegaron a ejecutarse dentro del ejercicio",
                "Obligaciones reconocidas que quedan pendientes de pago al cierre",
                "Gasto realizado y no reconocido en presupuesto, que el SEC sí computa como gasto",
                "Pagos aplazados que reducen el déficit del ejercicio",],
              correcta: 2,
              porque: [
                "Un compromiso no ejecutado no genera gasto en ninguno de los dos criterios.",
                "Esas son las obligaciones pendientes de pago, que sí están reconocidas y ya computaron.",
                "El hecho económico ocurrió, así que genera gasto para el SEC aunque el expediente no se tramitara: de ahí una posible partida del ajuste.",
                "Aplazar pagos mejora la caja pero no reduce el déficit medido en devengo.",],
            },
            {
              q: "¿Cuándo debe presentarse el proyecto de Presupuestos ante el Congreso?",
              opciones: [
                "Al menos tres meses antes de que expire el presupuesto vigente",
                "Dentro de los treinta días siguientes a la aprobación del techo de gasto",
                "En el primer periodo de sesiones de cada año natural",
                "Antes del 31 de diciembre del ejercicio anterior",],
              correcta: 0,
              porque: [
                "Es decir, antes del 1 de octubre, para que las Cortes dispongan de tiempo de tramitación.",
                "El techo de gasto se aprueba antes, pero la Constitución no vincula ambos plazos de ese modo.",
                "El periodo de sesiones no es el criterio: la Constitución fija un plazo referido a la expiración del presupuesto vigente.",
                "Esa es la fecha en que expira el anterior, no el plazo de presentación del proyecto.",],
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
            { t: "Constitución Española, artículo 134", d: "Los siete apartados que ordenan el ciclo, incluido el límite a las enmiendas que aumenten gasto y la prórroga automática. Conviene leerlo entero: cabe en una página y decide el reparto de poder presupuestario." },
            { t: "Ley 47/2003, General Presupuestaria, títulos II y III", d: "Elaboración, estructura y ejecución. Las fases del gasto y las modificaciones de crédito están aquí, con el detalle de qué órgano es competente para cada una." },
            { t: "Orden anual de elaboración de los PGE", d: "El documento técnico que fija cómo se construye el presupuesto cada año. Es árido y muy revelador: muestra qué se pide a los departamentos y con qué criterios se les recorta." },
            { t: "IGAE, Central de Información y ejecución mensual del Estado", d: "Publica la ejecución por fases y por programas. Es donde practicar la lectura de esta ficha con datos reales, comprobando la secuencia entre crédito, autorizado, comprometido, reconocido y pagado." },
          ],
        },
      ],
    },
  ],
});
