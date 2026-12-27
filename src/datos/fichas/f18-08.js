/* Ficha 18.08 — Control y fiscalización: IGAE, Tribunal de Cuentas y AIReF. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "18.08",
  titulo: "Control y fiscalización: IGAE, Tribunal de Cuentas y AIReF",
  nivel: 3,
  bloque: "Presupuesto y financiación pública",
  tiempo: "5 h",
  nucleo:
    "Una previsión poco creíble, un contrato sin crédito y un pago indebido plantean problemas distintos. La AIReF evalúa las previsiones y vigila la ejecución fiscal. La IGAE ejerce el control interno estatal. El Tribunal de Cuentas fiscaliza la gestión y, en un procedimiento distinto, enjuicia la responsabilidad contable.",
  requiere: "18.02 El ciclo de los PGE · 18.04 Reglas fiscales",
  abre: "18.06 Financiación autonómica",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Para identificar un control presupuestario conviene preguntar **quién actúa, cuándo interviene y qué efectos produce su decisión**. Un informe previo puede ser obligatorio y carecer de efecto vinculante. Un reparo puede suspender la tramitación de un expediente. Una auditoría posterior puede motivar cambios en ejercicios futuros.",
            "En el sector público estatal, la **Intervención General de la Administración del Estado (IGAE)** ejerce el control interno con autonomía funcional frente al gestor. Su **función interventora** abarca la fiscalización previa de los actos sujetos a ella, el reconocimiento de obligaciones, la comprobación material de la inversión y el control de los pagos. Existen supuestos de exención y un régimen de comprobación de requisitos básicos (arts. 148 a 152 de la Ley General Presupuestaria, LGP).",
            "En el régimen estatal, la Intervención formula **reparo escrito y fundamentado** por causas como crédito inadecuado o insuficiente. Se suspende el expediente hasta subsanar o resolver la discrepancia. Las observaciones complementarias del régimen de requisitos básicos carecen de efecto suspensivo. Ante un reparo de una intervención delegada de un ministerio civil, el gestor puede discrepar por escrito y con fundamento legal ante la IGAE. Si esta formula o confirma el reparo y persiste la discrepancia, decide el **Consejo de Ministros**. Defensa y Seguridad Social tienen trámites específicos (arts. 154 y 155 LGP).",
            "El **control financiero permanente** verifica de forma continuada la gestión económico-financiera. La **auditoría pública** examina después, de forma sistemática y selectiva, cuentas, cumplimiento normativo u operaciones. Si se omite una intervención preceptiva, el artículo 156 LGP establece un procedimiento específico que se explica en el caso práctico.",
            "El **control externo** corresponde al **Tribunal de Cuentas**, que es **el supremo órgano fiscalizador de las cuentas y de la gestión económica del Estado**, depende directamente de las Cortes Generales y tiene una naturaleza **dual** que suele confundirse. Su **función fiscalizadora** produce informes y, sobre todo, la **Declaración sobre la Cuenta General del Estado**, que eleva al Parlamento. Su **función jurisdiccional** enjuicia la **responsabilidad contable** de quienes manejan fondos públicos y puede exigir el reintegro de los perjuicios causados, incluidos los intereses.",
            "La **responsabilidad contable** exige vincular una acción u omisión de quien maneja fondos públicos con un daño efectivo, individualizado y evaluable económicamente. Han de acreditarse infracción de la normativa presupuestaria o contable, dolo o culpa grave y relación causal con el daño (arts. 49 y 59 de la Ley 7/1988). Una decisión ineficiente puede merecer una crítica de fiscalización sin generar por sí sola responsabilidad contable.",
            "**Calendario estatal.** La IGAE forma la Cuenta General del Estado y la eleva al Gobierno. Este debe remitirla al Tribunal de Cuentas antes del 31 de octubre del ejercicio siguiente. El Tribunal dispone de **seis meses desde la recepción** para su examen y comprobación. El Pleno, oído el fiscal, emite la declaración que eleva a las Cámaras (arts. 131 y 132 LGP). La declaración no constituye una sentencia.",
            "La **Autoridad Independiente de Responsabilidad Fiscal (AIReF)** evalúa previsiones macroeconómicas, proyectos presupuestarios, ejecución, deuda y sostenibilidad. Sus informes preceptivos no otorgan un veto. Según el principio de **cumplir o explicar**, la Administración que se aparta de las recomendaciones expresas de un informe debe motivarlo, incorporar esa justificación al expediente y comunicarla a la AIReF.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Órgano", "Cuándo actúa", "Qué puede lograr"],
          filas: [
            { nom: "AIReF", sub: "Supervisión fiscal independiente.", cols: ["Durante la preparación y la ejecución", "Evaluar previsiones y alertar de desviaciones"] },
            { nom: "IGAE — función interventora", sub: "Control interno.", cols: ["En las fases sujetas a intervención", "Suspender la tramitación mediante reparo"] },
            { nom: "IGAE — control financiero", sub: "Interno, concomitante.", cols: ["Durante la ejecución", "Detectar desviaciones a tiempo de corregirlas"] },
            { nom: "Tribunal de Cuentas — fiscalización", sub: "Control externo.", cols: ["Tras las operaciones examinadas", "Informar a las Cortes y recomendar mejoras"] },
            { nom: "Tribunal de Cuentas — jurisdicción", sub: "Externo, posterior.", cols: ["Tras detectarse el menoscabo", "Exigir el reintegro de los fondos con intereses"] },
            { nom: "Órganos autonómicos de control externo", sub: "Donde existan.", cols: ["Tras la gestión fiscalizada en su ámbito", "Fiscalización autonómica y, en su caso, local. Carecen de jurisdicción contable"] },
          ],
          nota: "Un mismo órgano puede intervenir en varias fases. La IGAE también realiza auditoría pública posterior y la AIReF examina la ejecución del presupuesto en curso.",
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
            { nom: "Control previo", sub: "Comprobaciones según el régimen aplicable.", cols: ["Crédito adecuado y suficiente, competencia y demás extremos exigibles"] },
            { nom: "Efecto del reparo suspensivo", sub: "La tramitación se detiene.", cols: ["Reparo $\\Rightarrow$ suspensión hasta subsanar o resolver"] },
            { nom: "Responsabilidad contable", sub: "En la gestión de fondos públicos.", cols: ["Infracción presupuestaria o contable, dolo o culpa grave y daño acreditado causalmente vinculado"] },
            { nom: "Examen de la Cuenta General", sub: "Plazo del artículo 132 LGP.", cols: ["Desde la recepción por el Tribunal de Cuentas, seis meses"] },
            { nom: "Cumplir o explicar", sub: "Recomendaciones expresas de informes de la AIReF.", cols: ["Apartarse exige motivar, documentar y comunicar"] },
            { nom: "Tasa de omisión por importe", sub: "Mismo período y perímetro, con denominador positivo.", cols: ["$\\omega=G_{omitido}/G_{sujeto}$"] },
          ],
          nota: "El numerador suma el importe de los expedientes en que se omitió un control previo obligatorio. El denominador recoge todos los expedientes sujetos a ese control, incluidos los omitidos. Se excluyen los exentos y se cuenta cada expediente una sola vez.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: calendario estatal y tasa de omisión",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Seguimos el presupuesto del ejercicio **N** en una tramitación ordinaria. La fecha de recepción de la Cuenta General es un supuesto del ejercicio.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Momento", "Quién actúa", "Qué puede hacer todavía"],
          filas: [
            ["Preparación del presupuesto en N−1", "AIReF evalúa las previsiones macroeconómicas", "Advertir de supuestos poco realistas"],
            ["Octubre-diciembre de N−1", "Cortes Generales", "Enmendar o rechazar el proyecto"],
            ["Durante N, en los actos sujetos", "IGAE, función interventora", "Formular reparo si concurre causa legal"],
            ["Antes del 15 de julio de N", "AIReF, informe del art. 17 de la LO 6/2013", "Evaluar el cumplimiento previsto a partir de la ejecución"],
            ["Antes del 31 de octubre de N+1", "La IGAE forma la Cuenta General y el Gobierno la remite al Tribunal", "Someter las cuentas a examen externo"],
            { celdas: ["Recepción el 20 de octubre de N+1", "Tribunal de Cuentas", "Seis meses para el examen, hasta el 20 de abril de N+2 en el ejemplo"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "**El plazo empieza con la recepción de la Cuenta General.** Del 20 de octubre al 20 de abril transcurren seis meses. El plazo no empieza el día del contrato ni al cierre del ejercicio y tampoco determina cuándo se resolvería un procedimiento jurisdiccional.",
            "**Medir las omisiones.** Una unidad tramita 10 millones de euros, de los que 2 millones están exentos de fiscalización previa. Entre los 8 millones sujetos, se detectan 120.000 € tramitados sin el control obligatorio. La tasa por importe es $120000/8000000=0{,}015$, es decir, **1,5 %**. Dividir por el gasto total daría un 1,2 % y respondería a una pregunta distinta.",
            "**Interpretación.** El 1,5 % mide omisiones detectadas por importe. No equivale al porcentaje de fondos perdidos ni al de expedientes irregulares por número. Para comparar unidades hay que comprobar que están sujetas a controles semejantes y que el esfuerzo de detección es comparable.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: una discrepancia sobre el crédito",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una intervención delegada de un ministerio civil formula **reparo** porque considera inadecuado el crédito propuesto para un contrato de mantenimiento. Existe saldo, pero se discute si la aplicación presupuestaria cubre la prestación. La urgencia del servicio no resuelve esa cuestión.",
            "El gestor argumenta por escrito, con cita de las normas aplicables y por conducto de la Subsecretaría, que el gasto encaja en el crédito. La IGAE examina el expediente y acepta su interpretación. **Se levanta la suspensión** y puede continuar la tramitación, siempre que se satisfagan los demás requisitos.",
            "Si la IGAE confirma el reparo y el gestor mantiene la discrepancia, decide el Consejo de Ministros. Una resolución favorable al gestor no crea crédito. Si el crédito realmente fuera insuficiente, habría que obtener cobertura legal antes de comprometer el gasto. La existencia de un reparo documenta la advertencia y por sí sola no prueba culpa grave.",
            "**¿Y si se omitió el control preceptivo?** El artículo 156 LGP impide reconocer la obligación y tramitar el pago hasta subsanar la omisión. La Intervención debe informar sobre infracciones, prestaciones realizadas, posible revisión y crédito disponible. El titular del departamento decide si eleva el asunto al Consejo de Ministros. Un acuerdo favorable deja a salvo las responsabilidades que procedan.",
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
            { t: "Confundir examen y condena", d: "La Declaración sobre la Cuenta General informa a las Cortes. Una condena requiere un procedimiento jurisdiccional distinto." },
            { t: "Dar por probada la culpa grave por un reparo", d: "Hay que examinar su fundamento, la respuesta del gestor y el nexo causal con el daño." },
            { t: "Confundir las dos funciones del Tribunal de Cuentas", d: "La fiscalizadora produce informes y la Declaración sobre la Cuenta General ante las Cortes; la jurisdiccional enjuicia la responsabilidad contable y puede exigir reintegros. Son procedimientos y efectos distintos." },
            { t: "Suponer que toda mala gestión genera responsabilidad contable", d: "La ineficiencia puede justificar recomendaciones aunque falten infracción, daño, imputación subjetiva o nexo causal." },
            { t: "Tratar a la IGAE como un órgano externo", d: "Es control interno: forma parte del Ejecutivo, aunque actúa con autonomía funcional respecto del gestor al que fiscaliza. El control externo es el del Tribunal de Cuentas y los órganos autonómicos equivalentes, que dependen de los parlamentos." },
            { t: "Pensar que la AIReF puede vetar un presupuesto", d: "Sus recomendaciones expresas exigen seguimiento o explicación motivada. También informa durante la ejecución." },
            { t: "Incluir el gasto exento entre las omisiones", d: "Solo existe omisión cuando el control era obligatorio. El gasto exento queda fuera de ambos términos de la tasa propuesta." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "Cómo se delimita el sector Administraciones Públicas",
          texto:
            "La medición del déficit exige delimitar qué unidades pertenecen al sector **S.13** y registrar sus operaciones según el SEC 2010. La disposición adicional primera de la Ley Orgánica 6/2013 crea el **Comité Técnico de Cuentas Nacionales**, integrado por representantes del INE, la IGAE y el Banco de España, para la delimitación sectorial y la valoración e imputación de operaciones públicas. En una sociedad pública importan, entre otros factores, el control institucional y el carácter de mercado de la producción. Un año de pérdidas por sí solo no determina la reclasificación. Si la unidad pasa a S.13, su saldo entra en el cálculo del sector, con los ajustes de consolidación pertinentes. Esta labor estadística se distingue de la fiscalización jurídica de contratos y pagos.",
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
              q: "¿Qué distingue a los tres controles por el momento en que actúan?",
              a: "La AIReF informa durante la preparación y la ejecución. La IGAE interviene en los actos sujetos, desarrolla control financiero permanente y realiza auditorías posteriores. El Tribunal de Cuentas fiscaliza a posteriori y ejerce la jurisdicción contable mediante un procedimiento separado.",
            },
            {
              q: "Una Intervención formula un reparo, el gestor discrepa y la discrepancia se resuelve a favor de este. ¿Ha fallado el control?",
              a: "No puede deducirse solo del resultado. Hay que comprobar la fundamentación, el cauce y la competencia para resolver. Si el reparo lo formuló una intervención delegada ordinaria y la IGAE da la razón al gestor, su resolución vincula a la intervención delegada.",
            },
            {
              q: "¿Qué requisitos permiten exigir responsabilidad contable?",
              a: "Una conducta de quien maneja fondos públicos contraria al régimen presupuestario o contable, dolo o culpa grave, daño efectivo, cuantificable e individualizado y nexo causal entre conducta y daño.",
            },
            {
              q: "¿Qué diferencia hay entre un reparo y una omisión de fiscalización preceptiva?",
              a: "En el reparo se ejerció el control y se suspendió la tramitación. La omisión activa el artículo 156 LGP, que impide reconocer la obligación y tramitar el pago hasta su subsanación.",
            },
            {
              q: "¿Quién participa en la delimitación estadística del sector público español?",
              a: "El Comité Técnico de Cuentas Nacionales integra al INE, la IGAE y el Banco de España. Aplica el SEC al delimitar las unidades y clasificar sus operaciones.",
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
              q: "¿Cuál de estos controles puede suspender la tramitación de un compromiso de gasto estatal sujeto a fiscalización previa?",
              opciones: [
                "La fiscalización del Tribunal de Cuentas sobre la Cuenta General",
                "La función interventora de la IGAE, mediante el reparo suspensivo",
                "La auditoría pública posterior del órgano de control externo autonómico",
                "El informe de la AIReF sobre las líneas fundamentales del presupuesto",],
              correcta: 1,
              porque: [
                "El examen de la Cuenta General es posterior y se dirige a informar a las Cámaras.",
                "Actúa antes del acto y detiene la tramitación hasta que se subsane o se resuelva la discrepancia.",
                "Una auditoría externa autonómica no interviene previamente en ese expediente estatal.",
                "Actúa antes de la votación del presupuesto, no sobre cada acto de gasto concreto.",],
            },
            {
              q: "Un gasto resulta inútil pero fue legal, correctamente tramitado y sin menoscabo cuantificable. ¿Genera responsabilidad contable?",
              opciones: [
                "Sí, porque el perjuicio para el interés público es evidente",
                "Sí, si el Tribunal de Cuentas lo recoge en su informe de fiscalización",
                "No: falta un menoscabo cuantificable y una infracción legal",
                "Solo si el gasto superó el crédito autorizado en el programa",],
              correcta: 2,
              porque: [
                "El desacierto en la decisión no basta: la responsabilidad contable no enjuicia la oportunidad del gasto.",
                "El informe de fiscalización y el procedimiento jurisdiccional son funciones distintas del mismo órgano.",
                "Sin daño acreditado ni infracción no concurren los presupuestos de responsabilidad contable.",
                "Rebasar el crédito sería una infracción, pero el enunciado descarta que la haya habido.",],
            },
            {
              q: "¿Qué mecanismo articula la influencia de la AIReF?",
              opciones: [
                "La aprobación previa de las previsiones macroeconómicas del Gobierno",
                "Cumplir o explicar, con motivación documentada si se aparta de las recomendaciones",
                "La imposición de sanciones económicas a las administraciones incumplidoras",
                "La facultad de suspender la tramitación de un presupuesto que considere irreal",],
              correcta: 1,
              porque: [
                "Avala o cuestiona las previsiones, pero el Gobierno no necesita su aprobación para presentarlas.",
                "La Administración debe justificar su decisión, incorporar la motivación al expediente y comunicarla a la AIReF.",
                "Las medidas coercitivas del marco de estabilidad no las impone la AIReF.",
                "No tiene facultad de suspensión: su fuerza es reputacional, no coercitiva.",],
            },
            {
              q: "¿Qué dato permite construir el numerador de la tasa de omisión de fiscalización previa por importe?",
              opciones: [
                "El número de informes de fiscalización publicados cada año",
                "El número de condenas dictadas por el Tribunal de Cuentas",
                "El importe total de las modificaciones de crédito aprobadas",
                "El importe tramitado omitiendo la fiscalización previa obligatoria",],
              correcta: 3,
              porque: [
                "El volumen de informes mide actividad del órgano externo, no la eficacia del control preventivo.",
                "Las condenas miden resultados jurisdiccionales y pueden tener causas distintas de una omisión.",
                "Las modificaciones informan sobre cómo se gobierna el presupuesto, que es otra cuestión distinta.",
                "El numerador recoge los importes con omisión detectada y el denominador, el importe sujeto a control previo.",],
            },
          ],
          nota: "Distingue los efectos de un informe, un reparo y una sentencia. Para interpretar una tasa de omisión, revisa qué gastos estaban sujetos a control.",
        },
      ],
    },
    {
      titulo: "Para profundizar",
      contenido: [
        {
          tipo: "fuentes",
          items: [
            { t: "Ley 47/2003, General Presupuestaria", d: "Arts. 131 y 132 sobre la Cuenta General y 148 a 163 sobre función interventora, reparos, discrepancias, omisiones, control permanente y auditoría." },
            { t: "LO 2/1982 del Tribunal de Cuentas y Ley 7/1988 de Funcionamiento", d: "Arts. 49 y 59 de la segunda ley sobre responsabilidad contable y requisitos del daño." },
            { t: "LO 6/2013 de creación de la AIReF", d: "Arts. 5 y 14 a 17 sobre informes. Disposición adicional primera sobre el Comité Técnico de Cuentas Nacionales." },
            { t: "Real Decreto 215/2014, Estatuto Orgánico de la AIReF", d: "Artículo 10 sobre el tratamiento de los informes y la justificación de las desviaciones respecto de las recomendaciones." },
          ],
        },
      ],
    },
  ],
});
