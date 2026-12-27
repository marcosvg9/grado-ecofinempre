/* Ficha 6.08 — Analisis del estado de flujos de efectivo.
   Cierra el caso Distribuciones Arlanza iniciado en 6.06. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "6.08",
  titulo: "Análisis del estado de flujos de efectivo",
  nivel: 3,
  bloque: "Contabilidad de gestión y análisis",
  tiempo: "4 h",
  nucleo:
    "El beneficio depende de estimaciones; la caja se mueve o no se mueve. La combinación de signos de los tres flujos —explotación, inversión y financiación— sugiere hipótesis sobre la situación de la empresa, y la divergencia sostenida entre beneficio y flujo operativo merece investigar sus causas.",
  requiere: "5.10 Cuentas anuales · 6.06 Análisis patrimonial",
  abre: "6.09 Calidad del resultado · 7.04 Flujos de caja libres",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El estado de flujos de efectivo tiene una virtud que ningún otro documento contable posee: **su magnitud es verificable**. El saldo de tesorería a 31 de diciembre es un hecho comprobable contra un extracto bancario. El resultado, en cambio, depende de vidas útiles estimadas, de deterioros valorados con hipótesis propias y de provisiones calculadas sobre probabilidades. Eso no hace al beneficio menos útil —mide algo que la caja no mide— pero sí lo hace más manipulable.",
            "El modelo español calcula el flujo de explotación por el **método indirecto**: parte del resultado antes de impuestos y deshace todo lo que no fue caja. Esa construcción, que a primera vista parece un rodeo, es precisamente lo que la hace informativa, porque **muestra el camino** desde el devengo hasta la tesorería en dos bloques bien diferenciados.",
            "El primer bloque son los **ajustes por partidas sin movimiento de efectivo**: amortizaciones, deterioros, variación de provisiones, resultados por enajenación. Se añaden gastos sin pago y se restan ingresos sin cobro. Además, se neutraliza el resultado de las ventas de activos cuyo cobro figura en inversión. El segundo bloque son los **cambios en el capital corriente**: existencias, clientes y proveedores. Aquí es donde vive el fenómeno que arruina empresas rentables, porque un beneficio ya reconocido puede estar íntegramente inmovilizado en almacén y en facturas pendientes de cobro.",
            "La lectura más rápida y más potente del documento no es cuantitativa sino cualitativa: **la combinación de signos** de los tres flujos. Una empresa madura y sana genera caja en explotación, invierte menos de lo que genera y devuelve el sobrante a acreedores y accionistas: positivo, negativo, negativo. Una empresa en crecimiento genera caja pero invierte más y se financia: positivo, negativo, positivo. Una empresa en dificultades no genera caja, desinvierte para sobrevivir y aun así se endeuda: negativo, positivo, positivo. Cada patrón cuenta una historia distinta y ninguno requiere calcular un solo ratio.",
            "Aquí se calcula la caja después de invertir como flujo de explotación menos pagos por inmovilizado, incluidos los de expansión. Es posterior a los intereses en el EFE español. El flujo libre para la empresa de 7.04 elimina el efecto de la financiación y se usa para valorar el negocio.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Explotación / Inversión / Financiación", "Interpretación", "Qué comprobar"],
          filas: [
            { nom: "+ − −", sub: "Madura y saneada", cols: ["Genera, invierte con moderación y devuelve", "Que la inversión baste para mantener capacidad"] },
            { nom: "+ − +", sub: "En crecimiento", cols: ["Genera pero invierte más y se financia", "Que el flujo de explotación crezca con el negocio"] },
            { nom: "+ + −", sub: "En reestructuración o desinversión", cols: ["Vende activos y reduce deuda", "Si vende lo accesorio o lo esencial"] },
            { nom: "− − +", sub: "Arranque o expansión agresiva", cols: ["Quema caja y se financia", "Cuánta pista de aterrizaje queda"] },
            { nom: "− + +", sub: "En dificultades", cols: ["No genera, vende y se endeuda", "Situación de alerta seria"] },
          ],
          nota: "El signo del flujo de explotación es el dato dominante. Una empresa que no genera caja con su actividad depende de terceros para existir, y esa dependencia tiene fecha de caducidad.",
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
            { nom: "Flujo de explotación (indirecto)", sub: "Del devengo a la caja en dos bloques.", cols: ["FEE = RAI + Ajustes al resultado − $\\Delta$ NOF + Otros flujos"] },
            { nom: "Necesidades operativas de fondos", sub: "El bloque que absorbe caja al crecer.", cols: ["NOF = Existencias + Clientes − Proveedores"] },
            { nom: "Caja tras inversión", sub: "Después de intereses y antes de nueva deuda y dividendos.", cols: ["Caja tras inversión = FEE − Pagos por inmovilizado"] },
            { nom: "Calidad del beneficio", sub: "Interpretar en serie y con beneficio positivo.", cols: ["Q = Flujo de explotación / Resultado neto"] },
            { nom: "Cobertura de la inversión", sub: "Si la actividad financia su propia renovación.", cols: ["CI = Flujo de explotación / Pagos por inversión"] },
            { nom: "Capacidad de devolución", sub: "Años de flujo necesarios para cancelar la deuda.", cols: ["Años = Deuda financiera neta / Flujo de explotación"] },
            { nom: "Cuadre obligatorio", sub: "Sin diferencias de cambio. El cuadre es necesario pero no detecta clasificaciones equivocadas.", cols: ["$\\Delta$ Tesorería = FEE + FE inversión + FE financiación + Efecto del tipo de cambio"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: Arlanza, tercera perspectiva",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Se reconstruye un EFE compatible con 6.06 suponiendo que no hay bajas, operaciones sin efectivo ni otros movimientos de patrimonio. Las inversiones y dividendos se pagan, los cambios de deuda son monetarios, los intereses e impuestos pagados coinciden con sus gastos y la cifra neta más el impuesto da los 64.000 € antes de impuestos. Recordatorio de los datos: resultado 48.000 €, amortización 52.000 €, gastos financieros 12.000 €, impuesto 16.000 €.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Flujos de explotación", "Cálculo", "Importe"],
          filas: [
            ["Resultado del ejercicio", "—", "48.000 €"],
            ["Amortización del inmovilizado", "sin salida de caja", "+52.000 €"],
            ["Gastos financieros", "se reclasifican abajo", "+12.000 €"],
            ["Gasto por impuesto", "se reclasifica abajo", "+16.000 €"],
            { celdas: ["Resultado ajustado", "—", "128.000 €"], clase: "total" },
            ["Aumento de existencias", "180.000 − 140.000", "−40.000 €"],
            ["Aumento de clientes", "240.000 − 190.000", "−50.000 €"],
            ["Aumento de proveedores", "220.000 − 190.000", "+30.000 €"],
            { celdas: ["Efecto en caja de la variación de NOF", "—", "−60.000 €"], clase: "total" },
            ["Intereses pagados", "—", "−12.000 €"],
            ["Impuesto pagado", "—", "−16.000 €"],
            { celdas: ["Flujo de explotación", "128.000 − 60.000 − 28.000", "40.000 €"], clase: "total" },
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Inversión y financiación", "Cálculo", "Importe"],
          filas: [
            ["Pagos por adquisición de inmovilizado", "450.000 − 430.000 + 52.000", "−72.000 €"],
            { celdas: ["Flujo de inversión", "—", "−72.000 €"], clase: "total" },
            ["Aumento de deudas a largo plazo", "180.000 − 160.000", "+20.000 €"],
            ["Aumento de deudas a corto plazo", "92.000 − 80.000", "+12.000 €"],
            ["Dividendos pagados", "390.000 + 48.000 − 408.000", "−30.000 €"],
            { celdas: ["Flujo de financiación", "—", "+2.000 €"], clase: "total" },
            { celdas: ["Variación de tesorería", "40.000 − 72.000 + 2.000", "−30.000 €"], clase: "total" },
          ],
          nota: "El cuadre confirma la reconstrucción: el efectivo pasó de 60.000 € a 30.000 €, es decir **−30.000 €**. Si no cuadrara, habría un error en alguna variación de balance o una partida omitida.",
        },
        {
          tipo: "tabla",
          cabecera: ["Indicador", "Valor", "Lectura"],
          filas: [
            ["Calidad del beneficio (FEE / Resultado)", "0,83", "Por debajo de 1: el beneficio no llega a caja"],
            ["Flujo de explotación frente a amortización", "40.000 vs 52.000", "La amortización no mide la reposición efectiva"],
            ["Cobertura de la inversión", "0,56", "El flujo operativo deja sin cubrir un 44 %"],
            ["Caja tras inversión", "40.000 − 72.000", "−32.000 €"],
            ["Deuda financiera neta / FEE", "242.000 / 40.000", "6,1 años"],
          ],
          nota: "Y aquí está el retrato que ni el balance ni la cuenta de resultados mostraban. Arlanza declara 48.000 € de beneficio, reparte 30.000 € de dividendo y su actividad genera 40.000 € de caja, frente a 72.000 € de inversión. El déficit de 32.000 €, más 30.000 € de dividendos, se cubre con 32.000 € de deuda adicional y 30.000 € de caja previa. No puede atribuirse cada euro a una fuente concreta.",
        },
      ],
    },
    {
      titulo: "Caso práctico: la conversación que el estado de flujos obliga a tener",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Con los tres análisis sobre la mesa, el diagnóstico de Arlanza es coherente y no especialmente dramático, pero sí exige decisiones. Ha crecido un 20 % en ventas, su margen se ha deteriorado dos puntos, el ciclo de caja con saldos finales se estima en 59 días y ha financiado un año de inversión y dividendos vaciando la caja y aumentando la deuda.",
            "Ninguno de esos hechos es letal por separado. El problema es la **combinación con persistencia**: si el año siguiente repite el mismo patrón, la caja ya no está para absorberlo y la deuda financiera neta pasaría de 242.000 a 304.000 €, equivalentes a 7,6 años de flujo (304.000 / 40.000). La tesorería llegaría a cero.",
            "**Las tres preguntas que el estado de flujos obliga a formular.** Primera: ¿es el deterioro del margen coyuntural o estructural? Si la empresa ha comprado cuota bajando precios, el crecimiento del 20 % es caro y quizá no repetible. Segunda: ¿los 72.000 € de inversión eran de mantenimiento o de expansión? Si eran de expansión, hay derecho a esperar que el flujo futuro mejore; si eran de mantenimiento, la empresa no genera lo suficiente para sostenerse. Tercera: ¿tiene sentido repartir 30.000 € de dividendo con flujo de caja libre negativo?",
            "**El vínculo con el bloque 7:** el flujo de caja libre negativo no es en sí una mala noticia —puede darse durante una expansión— siempre que las inversiones que lo provocan tengan valor actual neto positivo. Esa es exactamente la pregunta de la ficha 7.03, y el estado de flujos es el documento que obliga a plantearla en lugar de dejarla implícita.",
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
            { t: "Confundir flujo de explotación con beneficio más amortización", d: "Ese cálculo, muy extendido bajo el nombre de cash flow, ignora por completo la variación del capital corriente. En Arlanza daría 100.000 € frente a los 40.000 € reales. El error crece justo en las empresas que más crecen, que son donde más importa." },
            { t: "Interpretar un flujo de inversión negativo como algo malo", d: "Significa que la empresa está invirtiendo, que es lo normal en un negocio vivo. La señal preocupante es la contraria: un flujo de inversión positivo sostenido indica que se está vendiendo activo, y conviene averiguar si es lo accesorio o lo esencial." },
            { t: "Ignorar el signo conjunto de los tres flujos", d: "El patrón de signos ayuda a investigar la fase del negocio de un vistazo y sin cálculos. Analizar solo el flujo de explotación deja fuera la información sobre qué está haciendo la empresa con el dinero que genera o que le falta." },
            { t: "Comparar el flujo de explotación de un solo año", d: "Los movimientos de capital corriente son muy volátiles: un cobro grande que se adelanta o se retrasa unos días cruza el cierre y desplaza la cifra. La serie de tres o cuatro años es informativa; un año aislado, poco." },
            { t: "Olvidar que la mayoría de las empresas españolas no lo publican", d: "El estado de flujos solo es obligatorio en el modelo normal. Si no se publica, dos balances y la cuenta de resultados ayudan a estimarlo. Para identificar las operaciones monetarias se necesitan datos adicionales." },
            { t: "Tomar el EBITDA por el flujo de caja", d: "El EBITDA excluye amortizaciones, intereses e impuestos, pero también ignora la inversión necesaria para mantener la capacidad y la variación del circulante. En negocios intensivos en capital o en circulante, la diferencia entre EBITDA y flujo de caja libre puede ser de un orden de magnitud." },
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
            "La secuencia de cuentas del SEC 2010 permite una comparación parcial con el EFE. El SEC sigue el devengo.",
          ],
          lista: [
            "El **ahorro bruto (B.8g)** de un sector es el análogo del flujo de explotación: lo que queda de la renta disponible tras el consumo, disponible para invertir.",
            "La **cuenta de capital** obtiene B.9 a partir del ahorro bruto más transferencias netas de capital menos formación bruta de capital y adquisiciones netas de activos no producidos.",
            "La **cuenta financiera** es el análogo del flujo de financiación: muestra con qué instrumentos se cubre esa necesidad —préstamos, valores, participaciones— o dónde se coloca el excedente.",
            "El **cuadre entre B.9 no financiera y B.9 financiera** es exactamente la misma comprobación que la variación de tesorería del estado de flujos: dos caminos independientes que deben llegar a la misma cifra. La discrepancia estadística entre ambas es un indicador de calidad de las cuentas.",
            "La variación de B.9 no permite deducir por sí sola el patrón de signos del EFE. La cuenta financiera registra también operaciones sin movimiento de efectivo.",
          ],
          cierre:
            "Si vienes de las cuentas trimestrales, esta ficha te resultará familiar en su arquitectura. La diferencia es que en cuentas nacionales el cuadre entre ambos caminos es un problema de calidad estadística, mientras que en una empresa es una identidad contable exacta que debe cerrarse al céntimo.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "Resultado 48.000 €, amortización 52.000 €, aumento de NOF 60.000 €. ¿Cuánto es el flujo de explotación, si los pagos de intereses e impuestos coinciden con sus gastos y no hay más ajustes?", a: "40.000 €. La regla popular «beneficio más amortización» daría 100.000 €, más del doble. La variación del capital corriente es la partida que ese atajo ignora y la que más pesa en empresas que crecen." },
            { q: "Una empresa presenta flujos +, +, −. ¿Qué está pasando?", a: "Explotación e inversión aportan efectivo y financiación lo absorbe. Son compatibles con ventas de activos y amortización de deuda, pero también con otros cobros de inversión y dividendos." },
            { q: "El flujo de explotación es de 40.000 € y la amortización de 52.000 €. ¿Qué implica?", a: "Solo que el flujo es 12.000 € inferior a la amortización. Para juzgar la reposición hacen falta su coste y su calendario, que no coinciden necesariamente con la amortización." },
            { q: "¿Por qué el estado de flujos es más difícil de manipular que la cuenta de resultados?", a: "Porque su magnitud es verificable contra los extractos bancarios y no depende de estimaciones. El beneficio incorpora vidas útiles, deterioros y provisiones, todos ellos sujetos a juicio." },
            { q: "¿Cuál es el análogo del flujo de explotación en el SEC 2010?", a: "El ahorro bruto (B.8g) es una analogía parcial. Ni B.8g mide cobros y pagos ni la capacidad de financiación B.9 equivale al flujo de caja libre." },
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
              q: "¿Es correcto calcular el flujo de explotación como beneficio más amortización?",
              opciones: [
                "Sí, siempre que no haya deterioros ni provisiones",
                "No: ignora la variación del capital corriente",
                "No, porque además hay que sumar los intereses pagados",
                "Sí: es el llamado cash flow, de uso general",
              ],
              correcta: 1,
              porque: [
                "Aunque no haya deterioros, el capital corriente sigue moviéndose: crecer vendiendo a crédito consume caja aunque el beneficio suba.",
                "Ignora la variación del capital corriente, que puede cambiar la cifra por completo. En Arlanza ese cálculo daría 100.000 € frente a los 40.000 € reales: los aumentos de clientes y existencias absorben 90.000 € y los proveedores compensan 30.000 €.",
                "Los intereses ya están dentro del beneficio; lo que falta es la variación del circulante.",
                "Su difusión no lo hace correcto: es una aproximación que omite justamente lo que suele explicar los apuros de tesorería.",
              ],
            },
            {
              q: "Una empresa presenta flujo de inversión negativo. ¿Qué indica?",
              opciones: [
                "Que está perdiendo dinero en sus inversiones financieras",
                "Que ha tenido que vender activos para cubrir pérdidas",
                "Que su inmovilizado se ha deteriorado durante el ejercicio",
                "Que los pagos de inversión superan a los cobros de inversión",
              ],
              correcta: 3,
              porque: [
                "El signo del flujo de inversión no mide rendimiento, sino dirección: negativo significa salida de caja para comprar activos.",
                "Vender activos daría flujo de inversión positivo, precisamente el caso opuesto.",
                "El deterioro no mueve caja: es un ajuste que se elimina al calcular el flujo de explotación.",
                "Que los pagos de inversión superan a los cobros de inversión; el signo no revela la rentabilidad de esas inversiones.",
              ],
            },
            {
              q: "¿Por qué hay que mirar el signo conjunto de los tres flujos y no solo el de explotación?",
              opciones: [
                "Porque permite relacionar la actividad con la inversión y su financiación",
                "Porque el flujo de explotación es el menos fiable de los tres",
                "Porque los tres deben sumar cero en un estado bien confeccionado",
                "Porque así se detectan errores de imputación entre epígrafes",
              ],
              correcta: 0,
              porque: [
                "Los signos sugieren hipótesis que se contrastan con los importes. Con los tres positivos hay entradas netas en todas las categorías, incluida explotación. El patrón −, +, + es el que muestra explotación deficitaria compensada en parte o en todo por otras fuentes.",
                "Es el más fiable de los tres en cuanto a lo que revela del negocio; lo que ocurre es que por sí solo no cuenta la historia completa.",
                "No suman cero: suman la variación neta de tesorería del ejercicio.",
                "Puede ayudar, pero esa no es la razón de leerlos juntos: la razón es diagnóstica.",
              ],
            },
            {
              q: "¿Puede tomarse el EBITDA como medida del flujo de caja?",
              opciones: [
                "Sí: excluye las partidas que no suponen movimiento de efectivo",
                "No: ignora la inversión necesaria y el circulante",
                "Sí, en empresas sin deuda financiera",
                "No, salvo que se le reste la amortización del ejercicio",
              ],
              correcta: 1,
              porque: [
                "Excluye la amortización, sí, pero también excluye salidas de caja muy reales como los impuestos y los intereses.",
                "Además de excluir intereses e impuestos, ignora la inversión necesaria para mantener la capacidad y la variación del circulante. Que la amortización no sea salida de caja no significa que la reposición del activo sea gratis. Un negocio intensivo en capital puede tener EBITDA alto y caja libre nula.",
                "Incluso sin deuda quedan fuera los impuestos, la inversión de reposición y el circulante.",
                "Restarle la amortización lo devuelve hacia el resultado operativo, que tampoco es caja: sigue faltando el circulante.",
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
            { ref: "Archel Domench et al., Estados contables", nota: "la elaboración del estado de flujos por el método indirecto, paso a paso y con el modelo oficial." },
            { ref: "Penman, Financial Statement Analysis and Security Valuation", nota: "el análisis del flujo de caja libre y su papel en la valoración. Es donde el bloque 6 desemboca en el 7." },
            { ref: "Faus, Finanzas operativas", nota: "las necesidades operativas de fondos y por qué el crecimiento consume caja, desarrollado con casos españoles." },
            { ref: "Reglamento (UE) 549/2013, SEC 2010, capítulos 8 y 9", nota: "la secuencia de cuentas de capital y financiera, para la sección del puente." },
          ],
        },
      ],
    },
  ],
});
