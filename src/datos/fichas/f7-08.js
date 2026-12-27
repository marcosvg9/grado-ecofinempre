/* Ficha 7.08 — Gestion del circulante y necesidades operativas de fondos.
   Cierra el caso Distribuciones Arlanza con la identidad NOF - FM. */

import {ampliarFinanzas} from "../../avanzado/finanzas.js";
export default ampliarFinanzas({
  codigo: "7.08",
  titulo: "Gestión del circulante y necesidades operativas de fondos",
  nivel: 2,
  bloque: "Finanzas corporativas",
  tiempo: "4 h",
  nucleo:
    "A proporción NOF/ventas positiva y constante, crecer eleva la inversión operativa. Con fondo de maniobra fijo, aumenta en la misma cuantía la necesidad de financiación neta a corto.",
  requiere: "6.06 Análisis patrimonial · 7.04 Flujos de caja libres",
  abre: "7.09 Valoración de empresas · 9.09 Operaciones",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La distinción entre **necesidades operativas de fondos** y **fondo de maniobra** es la aportación conceptual más útil de las finanzas operativas, y se pierde constantemente porque ambos se calculan con las mismas partidas del balance. Las NOF son lo que el negocio **necesita**: la inversión neta que exige el ciclo de explotación. El fondo de maniobra es lo que la estructura financiera **proporciona**: los recursos permanentes que sobran tras financiar el activo no corriente.",
            "La diferencia entre ambos no es un residuo contable, es la **necesidad de recursos negociados a corto plazo**: pólizas de crédito, descuento comercial, factoring. Si las NOF superan al fondo de maniobra, la empresa depende de que su banco le renueve esa financiación cada año. Si el fondo de maniobra supera a las NOF, la empresa tiene excedente de tesorería.",
            "Las NOF restan a los activos corrientes de explotación la financiación espontánea de proveedores. Pueden tener un componente estructural y otro estacional, e incluso ser negativas. Renovar continuamente deuda a corto para financiar la parte estable expone al riesgo de refinanciación.",
            "Las NOF dependen de dos factores: el **volumen** de actividad y el **ciclo de caja** de la ficha 6.06. Para un ciclo dado, crecen proporcionalmente a las ventas. Esa proporcionalidad es la aritmética que hace que crecer consuma dinero, y la razón de que empresas rentables en expansión rápida tengan problemas de tesorería sin haber cometido ningún error de gestión.",
            "Las **palancas** son tres y no todas cuestan lo mismo. Reducir días de almacén suele ser la de mayor recorrido y depende de la previsión de demanda y de la logística. Acortar el cobro pasa por descuentos por pronto pago —que tienen un coste implícito a menudo altísimo—, por factoring o simplemente por gestión disciplinada. Alargar el pago a proveedores es la más tentadora y la que más deteriora relaciones, además de estar limitada por la normativa de morosidad.",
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
            { nom: "Necesidades operativas de fondos", sub: "Lo que el ciclo de explotación exige.", cols: ["NOF = Existencias + Clientes − Proveedores"] },
            { nom: "Fondo de maniobra", sub: "Lo que la estructura financiera proporciona.", cols: ["FM = (PN + PNC) − ANC = AC − PC"] },
            { nom: "Recursos negociados necesarios", sub: "La brecha entre necesidad y recurso disponible.", cols: ["RN = NOF − FM"] },
            { nom: "NOF sobre ventas", sub: "El parámetro para proyectar.", cols: ["n = NOF / Ventas"] },
            { nom: "Necesidad adicional por crecimiento", sub: "Lo que consume cada euro de venta nueva.", cols: ["$\\Delta\\mathrm{NOF} \\approx n \\times \\Delta\\text{Ventas}$"] },
            { nom: "Coste de renunciar al descuento", sub: "Suele ser muy superior al del crédito bancario.", cols: ["$i = \\left(\\dfrac{1}{1-d}\\right)^{365/\\text{días adelantados}} - 1$"] },
          ],
          nota: "La identidad **RN = NOF − FM** debe cuadrar exactamente con la posición financiera neta a corto plazo del balance: deuda a corto menos tesorería. Es una buena comprobación de que el análisis está bien construido.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: Arlanza, la identidad que cuadra",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Recuperamos por última vez el balance de la ficha 6.06. Existencias 180.000 €, clientes 240.000 €, proveedores 220.000 €, deudas a corto 92.000 €, efectivo 30.000 €, fondo de maniobra 138.000 €. Y los mismos datos del año anterior.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Concepto", "Año N", "Año N−1"],
          filas: [
            ["Existencias", "180.000 €", "140.000 €"],
            ["Clientes", "240.000 €", "190.000 €"],
            ["Proveedores", "−220.000 €", "−190.000 €"],
            { celdas: ["Necesidades operativas de fondos", "200.000 €", "140.000 €"], clase: "total" },
            ["Fondo de maniobra", "138.000 €", "120.000 €"],
            { celdas: ["Recursos negociados necesarios", "62.000 €", "20.000 €"], clase: "total" },
            ["Comprobación: deuda a corto − efectivo", "92.000 − 30.000 = 62.000 €", "80.000 − 60.000 = 20.000 €"],
          ],
          nota: "La identidad **cuadra al céntimo** en ambos ejercicios. Y muestra lo que ninguno de los ratios de la ficha 6.06 dejaba ver con esta claridad: la dependencia de crédito bancario a corto se ha **triplicado** en un año, de 20.000 € a 62.000 €, mientras el ratio de circulante permanecía inmóvil en 1,44.",
        },
        {
          tipo: "tabla",
          cabecera: ["Proyección", "Año N", "Año N+1 (ventas +20 %)"],
          filas: [
            ["Ventas", "1.200.000 €", "1.440.000 €"],
            ["NOF sobre ventas", "16,7 %", "16,7 %"],
            ["NOF", "200.000 €", "240.000 €"],
            ["Necesidad adicional de financiación", "—", "40.000 €"],
            ["Fondo de maniobra si no cambia la estructura", "138.000 €", "138.000 €"],
            { celdas: ["Recursos negociados necesarios", "62.000 €", "102.000 €"], clase: "total" },
          ],
          nota: "Repetir el crecimiento del 20 % con la misma proporción NOF/ventas y fondo de maniobra constante llevaría la dependencia de crédito a corto a **102.000 €**, con una tesorería que ya está en 30.000 €. En ese punto la continuidad del negocio depende de la renovación de una póliza, no de la rentabilidad. Y el ratio NOF sobre ventas ya se había deteriorado del 14,0 % al 16,7 % entre N−1 y N, así que suponerlo estable es incluso optimista.",
        },
        {
          tipo: "parrafos",
          items: [
            "**El efecto de actuar sobre el ciclo.** Si Arlanza redujera sus días de almacén de 84 a 60 —una mejora exigente pero alcanzable en distribución—, sus existencias pasarían a 780.000 × 60/365 = **128.200 €**, liberando **51.800 €**. A ventas actuales, esa liberación superaría la necesidad adicional del crecimiento proyectado, sin pedir un euro más al banco y sin tocar precios ni márgenes. La gestión del circulante no es una tarea administrativa menor: en un negocio de distribución es una de las principales fuentes de financiación disponibles.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: cuánto cuesta de verdad el pronto pago",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un proveedor ofrece un descuento del **2 % por pagar a 10 días en lugar de a 60**. La oferta suena modesta y muchas empresas la rechazan por preferir conservar la liquidez. La aritmética dice otra cosa.",
            "Renunciar al descuento equivale a recibir 98 hoy y devolver 100 en 50 días. El coste del período es 2/98 = 2,0408 %. El efectivo anual equivalente es (100/98)^(365/50) − 1 = **15,89 %**. Con crédito al 5 % efectivo y sin gastos extra conviene adelantar el pago.",
            "**El mismo cálculo en sentido inverso.** Cuando es la propia empresa la que ofrece descuento por pronto pago a sus clientes para acelerar el cobro, está pagando ese mismo tipo implícito. Un 2 % a 50 días de adelanto cuesta un 15,89 % anual, por encima del 5 % del ejemplo. El descuento por pronto pago es una herramienta cara que solo se justifica cuando no hay acceso al crédito o cuando el riesgo de impago es alto y adelantar el cobro también reduce ese riesgo.",
            "**Cómo comparar las alternativas.** Anualiza los flujos netos de comisiones del crédito bancario, el confirming y el factoring. Comprueba qué riesgos transfiere cada operación y distingue financiación estacional y estructural.",
            "**Y la restricción legal.** La normativa española de lucha contra la morosidad fija plazos máximos de pago en operaciones comerciales, y las cuentas anuales deben informar del período medio de pago a proveedores. Alargar el pago no es una palanca ilimitada: tiene tope normativo, deteriora la relación comercial y, en empresas cotizadas, es información pública que el mercado interpreta.",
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
            { t: "Confundir NOF con fondo de maniobra", d: "Las NOF son lo que el negocio necesita; el fondo de maniobra, lo que la estructura financiera proporciona. Se calculan con partidas parecidas y significan cosas opuestas. La diferencia entre ambos es la dependencia de crédito negociado, que es el dato que de verdad informa." },
            { t: "Tratar las NOF como activo corriente sin más", d: "Las NOF son un saldo neto. La parte positiva que se mantiene a lo largo del ciclo exige financiación estable." },
            { t: "Financiar necesidades permanentes con póliza renovable", d: "Funciona hasta que el banco no renueva, que suele coincidir con el momento en que el negocio va peor. La parte estructural de las NOF debe financiarse con recursos permanentes; la póliza es para la punta estacional." },
            { t: "Rechazar descuentos por pronto pago sin calcular su coste", d: "Un 2 % a 50 días equivale a un 15,89 % anual. Es casi siempre la financiación más cara disponible y no aparece como gasto financiero, sino diluida en el precio de compra, lo que la hace invisible en la cuenta de resultados." },
            { t: "Proyectar el crecimiento sin proyectar las NOF", d: "Es el error más caro de los planes de negocio. Un plan que multiplica las ventas sin aumentar el circulante en la misma proporción está omitiendo la principal salida de caja del proyecto y produce un VAN sistemáticamente inflado." },
            { t: "Alargar el pago a proveedores como palanca principal", d: "Tiene tope legal, deteriora las condiciones comerciales que se negocian el año siguiente y en cotizadas es información pública. Además, si el proveedor es más débil financieramente, su coste de financiación acaba trasladándose al precio." },
            { t: "Olvidar que las NOF se recuperan al liquidar", d: "En la valoración de un proyecto, la inversión en circulante vuelve como flujo positivo del último año. Omitirlo infravalora el proyecto, del mismo modo que omitir la inversión inicial en circulante lo sobrevalora." },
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
            "El circulante empresarial tiene una manifestación agregada relevante y un actor público que la condiciona.",
          ],
          lista: [
            "El **crédito comercial y anticipos (AF.81)** es la contrapartida agregada de los saldos de clientes y proveedores. En las cuentas financieras aparece simultáneamente como activo de unos sectores y pasivo de otros, y su volumen revela cuánto se financian las empresas entre sí.",
            "Ese crédito es una **cadena**: el alargamiento de plazos de un eslabón se propaga aguas abajo. En una crisis de liquidez, el aumento generalizado de los días de pago actúa como un multiplicador de la tensión financiera, y de ahí que la normativa europea de morosidad se justifique en términos macroeconómicos y no solo de equidad contractual.",
            "El **sector público es un actor de peso en esa cadena**. El período medio de pago a proveedores de las administraciones se publica y se vigila precisamente porque su deterioro traslada tensión de liquidez al sector privado. Los planes de pago a proveedores desplegados en España tras 2012 fueron, en el lenguaje de esta ficha, una inyección masiva de fondo de maniobra a empresas cuyas NOF estaban financiadas por impago público.",
            "La **variación de existencias (P.52)** recoge el componente de almacén de las NOF, y su comportamiento cíclico —acumulación al final de las expansiones, liberación en las recesiones— es visible en la contribución al crecimiento trimestral del PIB.",
          ],
          cierre:
            "La lectura conjunta es útil: lo que para una empresa es una decisión de gestión de tesorería, agregado es un canal de transmisión de tensiones financieras entre sectores, y por eso el plazo de pago está regulado.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "Existencias 90.000 €, clientes 150.000 €, proveedores 110.000 €, fondo de maniobra 80.000 €. ¿Cuánta financiación negociada necesita?", a: "NOF = 130.000 €. Recursos negociados = 130.000 − 80.000 = 50.000 €. Debe cuadrar con la deuda a corto menos la tesorería del balance." },
            { q: "¿Por qué se dice que las NOF son inversión permanente si figuran en el activo corriente?", a: "Si el nivel mínimo sigue siendo positivo, las facturas rotan pero permanece una inversión neta. La parte estacional puede desaparecer." },
            { q: "Las ventas crecerán un 30 % y las NOF son el 15 % de las ventas. ¿Cuánta caja adicional hace falta?", a: "El 15 % del incremento de ventas. Sobre unas ventas de un millón, el crecimiento de 300.000 € exige 45.000 € adicionales de financiación permanente. Crecer consume dinero de forma mecánica." },
            { q: "Un proveedor ofrece un 2 % de descuento por pagar a 10 días en vez de a 60. ¿Interesa?", a: "Interesa si hay liquidez y su coste de oportunidad o el coste de financiar el anticipo es inferior al 15,89 % efectivo anual." },
            { q: "¿Qué relación tiene el período medio de pago de las administraciones con esta ficha?", a: "Directa: cuando el sector público alarga sus plazos, está financiándose con las NOF de sus proveedores, que deben cubrir esa brecha con crédito bancario. Los planes de pago a proveedores fueron, en estos términos, una inyección de fondo de maniobra al sector privado." },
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
              q: "¿Qué distingue a las necesidades operativas de fondos del fondo de maniobra?",
              opciones: [
                "Nada: son dos nombres de la misma magnitud, calculada de distinta forma",
                "Las NOF son a corto plazo y el fondo de maniobra a largo",
                "Las NOF son lo que el negocio necesita; el fondo, lo que tiene",
                "Las NOF se calculan a coste y el fondo de maniobra a precio de venta",
              ],
              correcta: 2,
              porque: [
                "Se calculan con partidas parecidas, y de ahí viene la confusión, pero significan cosas opuestas.",
                "Ambas se construyen sobre partidas corrientes. Lo que las separa es que una mide necesidad y la otra cobertura.",
                "Las NOF son lo que el negocio necesita; el fondo de maniobra, lo que la estructura financiera proporciona. Si las NOF superan al fondo de maniobra, la diferencia hay que financiarla con recursos negociados: ese hueco es el problema de tesorería que hay que ver venir.",
                "La valoración de las partidas es la misma en ambos casos; la diferencia es conceptual, no de criterio de medida.",
              ],
            },
            {
              q: "¿Cómo tratar financieramente el mínimo positivo de NOF que se mantiene durante todo el ciclo?",
              opciones: [
                "Como activo a corto plazo: cada partida rota en pocos meses",
                "Como un gasto del ejercicio, ya que se renuevan continuamente",
                "Como una inversión estructural que conviene financiar de forma estable",
                "Como pasivo, porque su financiación exige recursos ajenos",
              ],
              correcta: 2,
              porque: [
                "Cada factura de cliente se cobra, sí, pero la sustituye otra: lo que rota son las partidas individuales, no el saldo.",
                "No son gasto: son dinero inmovilizado que sigue perteneciendo a la empresa y que vuelve al liquidar el negocio.",
                "Ese mínimo constituye una inversión permanente aunque rote cada partida.",
                "Son una inversión, no una fuente. Que haya que financiarlas no las convierte en pasivo.",
              ],
            },
            {
              q: "Un proveedor ofrece un 2 % de descuento por pagar a 10 días en lugar de a 60. ¿Conviene aceptarlo?",
              opciones: [
                "Sí, si el coste efectivo de los fondos es inferior al 15,89 % y hay liquidez",
                "No: renunciar a 50 días de financiación gratuita por un 2 % no compensa",
                "Es indiferente: un 2 % es una cifra marginal",
                "Solo si la empresa tiene exceso de tesorería sin remunerar",
              ],
              correcta: 0,
              porque: [
                "El coste anual de aplazar es (100/98)^(365/50) − 1 = 15,89 %. Si financiar el adelanto cuesta menos, compensa.",
                "La financiación no es gratuita: el precio con aplazamiento lleva el coste dentro, solo que no figura como gasto financiero.",
                "El 2 % es marginal como porcentaje sobre la compra y enorme como tipo anual: lo que engaña es no anualizarlo.",
                "También puede compensar si se financia el pago a un coste efectivo inferior al 15,89 %.",
              ],
            },
            {
              q: "Un plan de negocio proyecta duplicar las ventas en tres años. ¿Qué es lo que más se olvida?",
              opciones: [
                "Las NOF, que crecen con las ventas si mantienen un peso positivo constante",
                "Ajustar los precios por inflación",
                "Incorporar el efecto fiscal del mayor beneficio",
                "Revisar la amortización del inmovilizado existente",
              ],
              correcta: 0,
              porque: [
                "Proyectar las NOF, que crecen con las ventas y absorben caja en la misma proporción. Es el error más caro de los planes de negocio: crecer vendiendo a crédito y con más almacén consume dinero, y el plan enseña beneficios mientras la tesorería se agota.",
                "La inflación suele contemplarse; lo que se omite es una salida de caja mucho mayor.",
                "El impuesto se calcula casi siempre; lo que no aparece es el circulante que hay que financiar antes de cobrar nada.",
                "La amortización no mueve caja, así que su revisión no cambia la necesidad de financiación del crecimiento.",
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
            { ref: "Faus, Finanzas operativas", nota: "la referencia en español sobre NOF frente a fondo de maniobra. Es el libro que popularizó la distinción en las escuelas de negocio españolas." },
            { ref: "Berk y DeMarzo, Finanzas corporativas", nota: "el capítulo de gestión del capital circulante, con el cálculo del coste implícito del crédito comercial." },
            { ref: "Ley 3/2004 de lucha contra la morosidad y normativa posterior", nota: "plazos máximos de pago en operaciones comerciales y obligaciones de información en cuentas anuales." },
            { ref: "Banco de España, Central de Balances", nota: "períodos medios de cobro y pago por sector y tamaño, para situar los propios ratios en contexto." },
          ],
        },
      ],
    },
  ],
});
