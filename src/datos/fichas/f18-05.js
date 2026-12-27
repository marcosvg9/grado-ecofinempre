/* Ficha 18.05 — Presupuestos autonómicos y locales. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "18.05",
  titulo: "Presupuestos autonómicos y locales",
  nivel: 2,
  bloque: "Presupuesto y financiación pública",
  tiempo: "4 h",
  nucleo:
    "Las comunidades gestionan gran parte de la sanidad y la educación, pero solo pueden modificar algunos ingresos. En las entidades locales conviene separar tres magnitudes distintas, el equilibrio del presupuesto inicial, el saldo anual en contabilidad nacional y el remanente de tesorería al cierre.",
  requiere: "18.03 Estructuras presupuestarias · 17.09 Imposición autonómica y local",
  abre: "18.06 Financiación autonómica · 18.07 Haciendas locales",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Las comunidades autónomas administran la mayor parte de los servicios sanitarios y educativos y comparten la prestación de servicios sociales con otras administraciones. Para identificar quién presta un servicio, distingue quién financia el programa, quién lo regula y quién ejecuta el gasto.",
            "En las comunidades de **régimen común**, la capacidad para fijar tipos o beneficios fiscales varía según el tributo cedido. Varios recursos se anticipan mediante **entregas a cuenta** basadas en previsiones estatales. La liquidación definitiva suele realizarse dos años después. País Vasco y Navarra tienen regímenes forales propios.",
            "**La rigidez del gasto depende del plazo.** Las plantillas, los contratos en vigor y las prestaciones reconocidas reducen el margen inmediato. Es más fácil aplazar una inversión aún sin adjudicar, aunque retrasar una reparación puede elevar los costes futuros.",
            "El **ciclo autonómico** comprende la preparación del proyecto por el gobierno autonómico, su aprobación parlamentaria, la ejecución y los controles interno y externo. El Gobierno de la Nación fija los objetivos individuales de estabilidad y deuda previo informe del Consejo de Política Fiscal y Financiera. Cada comunidad aprueba su propio **límite de gasto no financiero**, compatible con el objetivo de estabilidad y la regla de gasto (arts. 16 y 30 de la LO 2/2012).",
            "La aprobación definitiva del presupuesto general **local** debe producirse antes del 31 de diciembre del año anterior. Si el nuevo presupuesto no ha entrado en vigor al comenzar el ejercicio, se prorroga el anterior con las excepciones legales. Cada presupuesto integrado debe aprobarse **sin déficit inicial** (arts. 165.4 y 169 del texto refundido de la Ley Reguladora de las Haciendas Locales, TRLRHL). Se comparan ingresos y gastos totales, incluidas las operaciones financieras.",
            "El **remanente de tesorería para gastos generales** mide los recursos disponibles al cierre tras ajustar el remanente total por saldos de dudoso cobro y exceso de financiación afectada. Si es negativo, el art. 193 TRLRHL ordena reducir gastos del nuevo presupuesto por el déficit en la primera sesión del órgano competente. Si es imposible, cabe crédito con los requisitos del art. 177.5. Si no se adopta ninguna medida, el presupuesto siguiente debe aprobarse con un superávit inicial al menos igual al déficit.",
            "El **superávit** del art. 32 de la LO 2/2012 es la capacidad de financiación en términos del Sistema Europeo de Cuentas (SEC). La regla general obliga a reducir endeudamiento neto hasta el límite de la deuda existente. La disposición adicional sexta prevé un régimen local especial para determinados ejercicios y entidades. Conviene verificar su vigencia y requisitos antes de autorizar una inversión.",
            "**Consolidar evita duplicidades.** Si el Estado transfiere 100 a una comunidad para pagar personal y esta ejecuta 100 en nóminas, sumar ambos gastos arroja 200. Al eliminar la transferencia interna quedan 100 de gasto frente a terceros.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Rasgo", "Comunidades autónomas", "Entidades locales"],
          filas: [
            { nom: "Servicios principales", sub: "Qué ejecutan.", cols: ["Sanidad, educación y servicios sociales", "Servicios urbanos de proximidad"] },
            { nom: "Autonomía de ingreso", sub: "Cuánto deciden de lo que ingresan.", cols: ["Régimen común con facultades distintas por tributo", "Impuestos municipales y tipos delimitados por ley"] },
            { nom: "Equilibrio inicial", sub: "Regla aplicable.", cols: ["Normativa propia y objetivos de estabilidad", "Cada presupuesto se aprueba sin déficit inicial"] },
            { nom: "Rigidez del gasto", sub: "Cuánto es comprimible.", cols: ["Plantillas y prestaciones", "Servicios obligatorios y contratos vigentes"] },
            { nom: "Límite de gasto", sub: "Artículo 30 de la LO 2/2012.", cols: ["Lo aprueba cada comunidad", "Lo aprueba cada corporación local"] },
          ],
          nota: "Un presupuesto local que prevé 90 de ingresos no financieros, 10 de préstamo y 100 de inversión puede cuadrar en términos totales. Antes de ajustes SEC, su saldo no financiero es −10. Habría que comprobar por separado la estabilidad y la posibilidad legal de endeudarse.",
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
            { nom: "Cobertura con ingresos propios", sub: "Indicador descriptivo que depende de cómo se definan los ingresos propios.", cols: ["$\\alpha = \\dfrac{I_{propios}}{G_{propio}}$"] },
            { nom: "Gasto comprimible", sub: "Lo que queda tras lo comprometido.", cols: ["$G_c = G - G_{rígido}$"] },
            { nom: "Esfuerzo por el lado del gasto", sub: "Sobre una base pequeña.", cols: ["$\\theta_G = \\dfrac{\\Delta}{G_c}$"] },
            { nom: "Esfuerzo por el lado del ingreso", sub: "Aumento relativo de recaudación.", cols: ["$\\theta_I = \\dfrac{\\Delta}{I_{modulables}}$"] },
            { nom: "Equilibrio inicial local", sub: "Todos los capítulos, incluidas las operaciones financieras.", cols: ["$I_{1\\ldots9} \\geq G_{1\\ldots9}$"] },
            { nom: "Remanente para gastos generales", sub: "Fondos líquidos más cobros pendientes menos pagos pendientes, ajustados por partidas pendientes de aplicación, dudoso cobro y exceso de financiación afectada.", cols: ["$RT_{GG} = RT_{total} - D - E$"] },
          ],
          nota: "En las fórmulas de esfuerzo, Δ es el importe positivo del ajuste. Dividirlo por la recaudación modulable da el incremento relativo de ingresos necesario. No indica cuánto deben subir los tipos impositivos.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: tres vías para ajustar 1.000 millones",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una comunidad tiene un presupuesto de gasto de **20.000 millones**, de los cuales **14.000 son sanidad, educación y servicios sociales**, difícilmente comprimibles a corto plazo. Sus **ingresos tributarios modulables** —aquellos cuyos tipos o beneficios puede alterar— ascienden a **2.000 millones**. Necesita un ajuste de **1.000 millones**.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Vía de ajuste", "Base sobre la que actúa", "Esfuerzo exigido"],
          filas: [
            ["Recortar gasto no comprometido", "6.000 millones", "16,7 % de recorte"],
            ["Recortar el gasto total por igual", "20.000 millones", "5,0 % lineal, con sanidad y educación dentro"],
            ["Elevar la recaudación modulable", "2.000 millones", "50 % más de recaudación"],
            { celdas: ["Comparación", "Las bases son distintas", "Las tres vías cubren 1.000 millones"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "Al excluir los 14.000 millones rígidos quedan 6.000. El recorte necesario es 1.000/6.000 = **16,7 %**. Si pudiera repartirse sobre todo el gasto, bastaría el **5 %**, pero se tocarían también los servicios protegidos en el primer escenario.",
            "Por el lado del ingreso habría que pasar de 2.000 a 3.000 millones. El **50 %** adicional es una meta de recaudación. Su viabilidad depende de las competencias normativas y de cómo respondan las bases imponibles.",
            "Una combinación posible sería recortar 600 millones del gasto flexible (10 %) y obtener 400 millones más de ingresos modulables (20 %). La decisión exige valorar el coste social de cada medida y el momento en que surtirá efecto.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: un ayuntamiento sin deuda quiere invertir",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un ayuntamiento con superávit y remanente positivo para gastos generales quiere renovar el alumbrado. El remanente puede financiar una **modificación de crédito** durante el ejercicio. No se incorpora como ingreso inicial ni genera por sí mismo capacidad de financiación en el SEC.",
            "Supón que el límite de gasto computable es 105 millones, que ya se prevén 104 y que la obra añade 3 computables. El total alcanzaría **107 millones**, dos por encima del límite. Sin otras medidas ni exclusiones, habría que reprogramar parte de la obra o reducir otros gastos computables.",
            "Si resulta aplicable la disposición adicional sexta, se parte del menor entre superávit SEC y remanente disponible en los términos previstos. Se atienden primero obligaciones pendientes de aplicar al presupuesto y después pagos pendientes a proveedores. Se amortiza la deuda necesaria para evitar déficit y el saldo puede financiar **inversiones financieramente sostenibles** que cumplan los requisitos legales.",
            "El gasto amparado por esa excepción queda fuera del cómputo de la regla de gasto, pero sigue importando para la estabilidad. La intervención tendrá que comprobar el ejercicio, la elegibilidad del proyecto y la situación financiera de la entidad antes de concluir si cabe ejecutar los 3 millones.",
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
            { t: "Sumar los presupuestos de las tres administraciones", d: "Cuenta el mismo euro dos veces: lo que el Estado transfiere aparece como capítulo 4 en su presupuesto y como capítulos 1 y 2 en el de quien lo ejecuta. La magnitud con sentido económico es el conjunto consolidado de Administraciones Públicas." },
            { t: "Atribuir al Gobierno central la gestión de la sanidad y la educación", d: "Las comunidades gestionan la mayor parte de estos servicios. La regulación, la financiación y la ejecución pueden corresponder a distintas administraciones." },
            { t: "Creer que las comunidades fijan su propio objetivo de déficit", d: "El Gobierno fija el objetivo individual previo informe del Consejo de Política Fiscal y Financiera. Cada comunidad aprueba su límite de gasto compatible con las reglas fiscales." },
            { t: "Suponer que un ayuntamiento con superávit puede gastarlo libremente", d: "Debe comprobar el destino del superávit, el crédito disponible, la estabilidad y la regla de gasto con sus exclusiones." },
            { t: "Ignorar el desfase de las entregas a cuenta", d: "Los anticipos se regularizan habitualmente en el segundo ejercicio posterior. Una liquidación negativa puede reducir los recursos disponibles según el calendario de reintegro." },
            { t: "Leer un recorte de inversión como un ahorro", d: "Una reparación aplazada puede encarecer la reposición futura. Hay que comparar costes y beneficios a lo largo de toda la vida del proyecto." },
            { t: "Confundir remanente de tesorería con superávit del ejercicio", d: "El remanente refleja saldos al cierre. El superávit del art. 32 es la capacidad de financiación generada durante el ejercicio." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "Qué se consolida y qué se suma",
          texto:
            "En España el sector S.13 comprende Administración central (S.1311), comunidades autónomas (S.1312), corporaciones locales (S.1313) y fondos de la Seguridad Social (S.1314). Al calcular ingresos y gastos consolidados se eliminan determinadas operaciones recíprocas, como las transferencias internas. El **saldo de financiación** del conjunto sí se obtiene sumando los saldos de los subsectores. Una transferencia de 100 reduce en 100 el saldo del pagador y mejora en 100 el del receptor cuando ambos la registran de forma simétrica.",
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
              q: "Gasto de 20.000 millones, de ellos 14.000 rígidos, e ingresos modulables de 2.000. ¿Qué esfuerzo exige un ajuste de 1.000 millones por cada vía?",
              a: "Sobre el gasto flexible se exige un 16,7 % de recorte. Sobre el gasto total, un 5 %. Por la vía tributaria se necesita un 50 % más de recaudación modulable. También cabe combinar medidas.",
            },
            {
              q: "¿Aprobar sin déficit inicial garantiza el equilibrio local en términos SEC?",
              a: "No. Un préstamo cuenta como ingreso presupuestario del capítulo 9, pero no mejora la capacidad de financiación. También pueden variar la ejecución y los ajustes de contabilidad nacional.",
            },
            {
              q: "Un ayuntamiento sin deuda tiene superávit y remanente positivo. ¿Puede destinarlo a inversión?",
              a: "Puede financiar una modificación de crédito con el remanente disponible si cumple las reglas presupuestarias y fiscales. Debe comprobar si el gasto computa y si resulta aplicable el régimen especial de inversiones.",
            },
            {
              q: "¿Por qué no pueden sumarse los presupuestos del Estado y de las comunidades?",
              a: "Porque el mismo euro se contaría dos veces: como transferencia del capítulo 4 en el presupuesto estatal y como gasto de personal y bienes en el autonómico que lo ejecuta. La magnitud con sentido económico es el conjunto consolidado, donde las operaciones internas se eliminan.",
            },
            {
              q: "¿Qué problema añade el desfase de las entregas a cuenta?",
              a: "La liquidación definitiva suele llegar dos ejercicios después y puede ser positiva o negativa. La diferencia respecto de las previsiones altera los recursos disponibles.",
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
              q: "¿Qué asimetría caracteriza a las comunidades de régimen común?",
              opciones: [
                "Deciden sus ingresos libremente y su gasto viene fijado por el Estado",
                "Gastan e ingresan por igual, pero con distinto calendario",
                "Ejecutan mucho gasto social y deciden poco sobre sus ingresos",
                "Ejecutan poco gasto pero recaudan muchos tributos propios",],
              correcta: 2,
              porque: [
                "Invierte los dos términos: la autonomía amplia es la de gasto, no la de ingreso.",
                "El calendario es un problema añadido —las entregas a cuenta—, pero no describe la asimetría.",
                "Gestionan servicios de gran peso presupuestario con capacidad normativa limitada sobre varios de sus principales ingresos.",
                "Gestionan buena parte de la sanidad y la educación y reciben recursos de tributos cedidos.",],
            },
            {
              q: "Sin exclusiones ni compensaciones, ¿qué regla incumple una obra que eleva de 104 a 107 millones el gasto computable municipal si su límite es 105?",
              opciones: [
                "La regla de gasto, porque se rebasa el límite en 2 millones",
                "La prohibición de presentar presupuestos con déficit inicial",
                "Nada: el remanente positivo es de libre disposición",
                "La necesidad de autorización previa del Ministerio de Hacienda para toda inversión",],
              correcta: 0,
              porque: [
                "El gasto computable previsto supera en 107 − 105 = 2 millones el límite del ejercicio.",
                "Esa prohibición afecta a la aprobación del presupuesto, no al uso del remanente ya generado.",
                "Disponer de remanente positivo no exime de las reglas fiscales.",
                "No existe tal autorización general: el límite es la regla de gasto y el régimen del superávit.",],
            },
            {
              q: "¿Por qué puede aplazarse una inversión sin adjudicar antes que ajustar plantillas?",
              opciones: [
                "Porque los compromisos de personal suelen ser más rígidos a corto plazo",
                "Porque la ley prohíbe recortar sanidad y educación",
                "Porque son las únicas partidas de las que la comunidad es competente",
                "Porque son las partidas mejor evaluadas y por tanto más fáciles de priorizar",],
              correcta: 0,
              porque: [
                "Aplazar una obra aún no contratada puede ser más sencillo que modificar obligaciones salariales vigentes.",
                "No hay prohibición legal: hay rigidez de hecho, sobre todo en el capítulo 1 y en las prestaciones.",
                "La comunidad es competente sobre todo su presupuesto, incluidos sanidad y educación.",
                "El enunciado no ofrece información sobre la evaluación de las partidas.",],
            },
            {
              q: "¿Qué obliga a hacer un remanente de tesorería negativo?",
              opciones: [
                "Suspender la ejecución del presupuesto hasta su corrección",
                "Nada, mientras el presupuesto del ejercicio se haya liquidado en equilibrio",
                "Reducir gastos y, subsidiariamente, acudir al crédito condicionado o al superávit inicial",
                "Devolver al Estado la parte no ejecutada de las transferencias recibidas",],
              correcta: 2,
              porque: [
                "La ejecución no se suspende: lo que se exige es corregir en el ejercicio siguiente.",
                "El remanente es acumulado y ajustado por dudoso cobro y financiación afectada: puede ser negativo con una liquidación equilibrada.",
                "El art. 193 TRLRHL establece una secuencia. Primero se reducen gastos en la primera sesión. Si resulta imposible cabe crédito sujeto al art. 177.5. En defecto de ambos se exige superávit inicial suficiente en el presupuesto siguiente.",
                "No hay devolución automática de transferencias por este motivo.",],
            },
          ],
          nota: "Para repasar, distingue el equilibrio inicial, el saldo SEC y el remanente al cierre.",
        },
      ],
    },
    {
      titulo: "Para profundizar",
      contenido: [
        {
          tipo: "fuentes",
          items: [
            { t: "Real Decreto Legislativo 2/2004, arts. 165, 169, 191 y 193, y RD 500/1990, arts. 101 a 104", d: "Aprobación, prórroga, cálculo y corrección del remanente." },
            { t: "Ley Orgánica 2/2012, arts. 11, 12, 16, 30 y 32 y disposición adicional sexta", d: "Objetivos, límite de gasto, regla de gasto y destino del superávit." },
            { t: "Ministerio de Hacienda, liquidación de los presupuestos de comunidades y entidades locales", d: "Datos homogéneos de ingreso y gasto por administración y por capítulo. La fuente para comprobar con cifras reales la asimetría del ejemplo numérico." },
            { t: "AIReF, informes sobre las líneas fundamentales de los presupuestos autonómicos", d: "Analizan cada comunidad por separado, con especial atención a la rigidez del gasto sanitario y al efecto de las liquidaciones del sistema de financiación." },
          ],
        },
      ],
    },
  ],
});
