/* Ficha 9.06 — Direccion de personas: motivacion, liderazgo y compensacion. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "9.06",
  titulo: "Dirección de personas: motivación, liderazgo y compensación",
  nivel: 2,
  bloque: "Dirección de empresas",
  tiempo: "4 h",
  nucleo:
    "El diseño del salario variable influye en el reparto del esfuerzo entre tareas. Conviene prever qué conductas premia cada indicador y comparar el coste de retener personas con el de reemplazarlas.",
  requiere: "9.05 Diseño organizativo · 9.01 Problema de agencia",
  abre: "6.05 Control por desviaciones · 9.09 Operaciones",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La dirección de personas parte de un hecho que la economía tardó en incorporar: el esfuerzo no es observable. Se puede medir la presencia, la producción o el resultado, pero no el esfuerzo, y por eso toda relación laboral es un contrato incompleto sobre el que se construyen mecanismos de motivación y control. Es el problema de agencia de la ficha 9.01 aplicado a cada puesto.",
            "Las teorías clásicas de la motivación —la jerarquía de necesidades, la distinción entre factores higiénicos y motivadores— ofrecen intuición y poca capacidad predictiva. Más útil resulta la distinción entre **motivación extrínseca**, que responde a recompensas externas, e **intrínseca**, que nace del interés por la tarea. Su interacción es el hallazgo relevante: en tareas rutinarias y medibles el incentivo económico funciona bien; en tareas creativas o de calidad difícil de observar puede **desplazar** a la motivación intrínseca y empeorar el resultado.",
            "El diseño de la **compensación** se reduce a tres decisiones. El **nivel**, es decir, cuánto se paga en relación con el mercado, que determina la capacidad de atraer y retener. La **estructura**, o cómo se reparte entre fijo y variable, que determina el riesgo que soporta el empleado. Y la **base del variable**, que es donde se concentran casi todos los errores.",
            "Una comisión sobre facturación puede incentivar descuentos si el volumen adicional compensa la rebaja. Una comisión sobre margen de contribución tiene en cuenta el coste variable, pero puede descuidar el plazo de cobro. La respuesta depende de lo que controle el vendedor.",
            "Cuando el puesto tiene varias dimensiones, premiar solo la cantidad puede perjudicar la calidad. Repartir el bono entre muchos objetivos puede diluir los incentivos. Un fijo elevado con evaluación cualitativa limita algunas distorsiones, aunque exige criterios claros para evitar arbitrariedad.",
            "El **liderazgo** aporta lo que los sistemas formales no alcanzan. Donde el contrato no llega —iniciativa, cooperación entre áreas, comportamiento ante lo imprevisto— la conducta depende de expectativas informales, del ejemplo y de la percepción de justicia. Esa percepción es más determinante de lo que parece: la evidencia sobre equidad interna muestra que la comparación con los compañeros afecta a la satisfacción y al esfuerzo tanto o más que el nivel absoluto de retribución.",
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
            { nom: "Tasa de rotación", sub: "El indicador básico de retención.", cols: ["r = Salidas del período / Plantilla media"] },
            { nom: "Coste de una salida", sub: "Muy superior al coste de selección.", cols: ["C = Selección + Formación + Productividad perdida durante la curva de aprendizaje"] },
            { nom: "Coste total de la rotación", sub: "Rara vez se calcula y suele sorprender.", cols: ["CT = r × Plantilla media × C"] },
            { nom: "Coste laboral total", sub: "El salario bruto no es el coste.", cols: ["CL = Salario bruto + Cotizaciones a cargo de la empresa + Otros"] },
            { nom: "Peso del variable", sub: "Determina el riesgo trasladado al empleado.", cols: ["v = Retribución variable / Retribución total"] },
            { nom: "Coste laboral unitario", sub: "El puente con el análisis macroeconómico.", cols: ["CLU = Coste laboral por empleado / Productividad por empleado"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: lo que cuesta la rotación",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una empresa de **200 empleados** con un salario medio de **35.000 €** tiene una rotación voluntaria del **20 %** anual. El coste estimado de reemplazar a una persona equivale a unos **nueve meses de salario**, sumando selección, formación y el tiempo que la persona nueva tarda en alcanzar el rendimiento de la anterior.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Concepto", "Cálculo", "Importe"],
          filas: [
            ["Salidas anuales", "200 × 20 %", "40 personas"],
            ["Coste unitario de reemplazo", "35.000 × 0,75", "26.250 €"],
            { celdas: ["Coste anual de la rotación", "40 × 26.250", "1.050.000 €"], clase: "total" },
            ["Sobre la masa salarial total", "1.050.000 / 7.000.000", "15,0 %"],
          ],
          nota: "Un coste económico estimado de 1.050.000 € que **no se presenta como partida separada en la cuenta de resultados**: está repartido entre gastos de selección, formación, horas extra de quienes cubren la vacante y ventas o producción que no se hicieron. Por eso la rotación se tolera durante años en empresas que vigilan con lupa partidas mucho menores.",
        },
        {
          tipo: "tabla",
          cabecera: ["Escenario", "Rotación", "Coste anual", "Ahorro"],
          filas: [
            ["Situación actual", "20 %", "1.050.000 €", "—"],
            ["Mejora moderada", "15 %", "787.500 €", "262.500 €"],
            { celdas: ["Mejora significativa", "12 %", "630.000 €", "420.000 €"], clase: "total" },
          ],
          nota: "Bajar la rotación del 20 % al 12 % evitaría 16 reemplazos con un ahorro económico bruto estimado de **420.000 €**, el 6 % de la masa salarial. Parte es productividad recuperada, no efectivo. Para calcular el ahorro neto hay que restar el coste de retener personal y, si se suben salarios, las cotizaciones adicionales. Ese cálculo es el que convierte una discusión sobre política retributiva en una decisión de inversión con retorno estimable, y es exactamente el argumento que hay que llevar a un comité de dirección.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Y una advertencia sobre el diagnóstico.** No toda la rotación es mala ni evitable: una cierta renovación aporta ideas nuevas y permite ajustar la plantilla. Lo que informa no es la tasa global sino su **composición**: quién se va. Si se marchan sistemáticamente los de mejor desempeño y se quedan los demás, la empresa tiene un problema grave aunque su tasa parezca normal. Ese análisis exige cruzar salidas con evaluaciones, y casi ninguna empresa lo hace.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: el incentivo que produjo lo contrario",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una empresa industrial decide impulsar las ventas y establece un variable del 20 % de la retribución de su red comercial ligado a **volumen facturado**. El objetivo es claro y el indicador, indiscutible. Al año siguiente la facturación crece un 18 % y el resultado de explotación cae.",
            "**Qué ocurrió, punto por punto.** Los comerciales concedieron descuentos que la empresa nunca habría autorizado si los hubiera evaluado uno a uno, porque esperaban que el aumento de unidades compensara en facturación la rebaja de precio. Priorizaron clientes grandes y de bajo margen sobre los pequeños y rentables. Cerraron pedidos a final de trimestre con condiciones de pago extendidas, lo que disparó el saldo de clientes y las necesidades operativas de fondos de la ficha 7.08. Y descuidaron el servicio posventa, que no se medía.",
            "**El diseño explica parte del comportamiento.** La empresa debe revisar también la autorización de descuentos, los plazos permitidos y el cumplimiento de los compromisos con el cliente.",
            "**El rediseño razonable** no consiste en volver al fijo. Sustituir facturación por **margen de contribución** alinea el interés del comercial con el de la empresa en la dimensión de precio. Añadir un componente ligado al **cobro efectivo** y no solo a la venta corrige el efecto sobre el circulante. Y establecer un umbral de calidad de servicio como **condición de acceso** al variable, en lugar de como objetivo adicional que se diluye, protege la dimensión no medible.",
            "**El límite de los indicadores.** Conviene comprobar cuánto cambia el bono por una mejora alcanzable en cada objetivo. Dos o tres prioridades pueden bastar. Un umbral de calidad requiere criterios observables y verificables.",
            "**Y una comprobación previa a cualquier variable:** preguntarse qué haría alguien que quisiera maximizar el indicador sin importarle nada más. Si esa respuesta incluye comportamientos que perjudican a la empresa, el indicador está mal elegido, por muy fácil de medir que resulte.",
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
            { t: "Elegir el indicador por facilidad de medición", d: "La facturación se mide sin discusión y el margen exige un sistema de costes decente, así que se retribuye la facturación. Es la razón más frecuente de que un incentivo produzca lo contrario de lo que pretendía. La comprobación previa es preguntarse qué haría alguien decidido a maximizar solo ese indicador." },
            { t: "Repartir el variable entre demasiados objetivos", d: "La dispersión del bono puede reducir el efecto de mejorar cada indicador. Conviene valorar su peso, dificultad y relevancia." },
            { t: "Aplicar incentivos económicos a tareas creativas", d: "En tareas rutinarias y medibles funcionan bien. En tareas de calidad difícil de observar pueden desplazar la motivación intrínseca y empeorar el resultado. La estructura adecuada en esos puestos suele ser fijo alto y evaluación cualitativa." },
            { t: "Ignorar las dimensiones no medibles del puesto", d: "Si solo se retribuye lo medible, el esfuerzo se desplaza hacia ello y las demás dimensiones se deterioran. La solución no es medirlo todo, sino usar las dimensiones no medibles como condición de acceso al variable." },
            { t: "Confundir salario con coste laboral", d: "El coste para la empresa incluye las cotizaciones sociales a su cargo, que en España elevan sustancialmente el salario bruto. Comparar ofertas o calcular el coste de una contratación sobre el bruto subestima la cifra de forma sistemática." },
            { t: "Tolerar la rotación sin cuantificarla", d: "Su coste está repartido entre partidas que no lo identifican como tal, así que no aparece en ninguna línea. Calcularlo convierte una discusión sobre condiciones laborales en una decisión de inversión con retorno estimable." },
            { t: "Mirar la tasa de rotación y no su composición", d: "Una rotación del 15 % concentrada en el mejor desempeño es mucho peor que una del 25 % distribuida uniformemente. Lo relevante es quién se va, y eso exige cruzar salidas con evaluaciones." },
            { t: "Descuidar la equidad interna", d: "La comparación con los compañeros afecta a la satisfacción y al esfuerzo tanto o más que el nivel absoluto. Una subida individual bien justificada puede deteriorar el clima de todo un equipo si no se explica." },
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
            "La retribución del trabajo es una de las magnitudes centrales del SEC 2010 y su definición es más amplia que la de salario.",
          ],
          lista: [
            "La **remuneración de asalariados (D.1)** se descompone en **sueldos y salarios (D.11)** y **cotizaciones sociales a cargo de los empleadores (D.12)**, y estas últimas se subdividen en efectivas (D.121) e imputadas (D.122), que recogen prestaciones que el empleador satisface directamente sin fondo constituido.",
            "D.1 mide la remuneración de los asalariados. El coste laboral total de la encuesta de costes laborales puede incluir además selección, formación, otros gastos e impuestos laborales, descontando subvenciones.",
            "El **coste laboral unitario nominal** compara remuneración por asalariado y producción real por ocupado, con bases temporales coherentes. Su evolución informa sobre costes relativos. También influyen en la competitividad la calidad y los márgenes.",
            "D.1 sobre VAB mide el peso de la remuneración de asalariados. El VAB incluye también otros impuestos netos sobre la producción y la renta mixta de los autónomos. Estimar la participación de todo el trabajo exige imputar la parte laboral de esta última.",
            "Las altas y bajas de afiliación reflejan flujos administrativos. Para estimar rotación voluntaria hay que distinguir las causas de salida y evitar contar varias veces los movimientos de una misma relación laboral.",
          ],
          cierre:
            "Este es probablemente el puente más directo de todo el material para quien trabaja con las cuentas de empleo y rentas: lo que aquí es una decisión de política retributiva de una empresa, agregado es D.1 y su relación con la productividad.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "Plantilla de 150, rotación del 18 %, salario medio 30.000 € y coste de reemplazo de 9 meses. ¿Coste anual?", a: "27 salidas × 22.500 € = 607.500 € anuales, un 13,5 % de la masa salarial. Y no aparece como tal en ninguna línea de la cuenta de resultados." },
            { q: "¿Por qué retribuir por facturación puede reducir el beneficio?", a: "Porque una rebaja puede aumentar la facturación aunque reduzca el margen total. El vendedor puede conceder descuentos, prioriza volumen sobre margen y extiende plazos de cobro. Todo ello maximiza el indicador y deteriora el resultado y el circulante. El indicador correcto sería el margen de contribución." },
            { q: "¿Cuántos indicadores debe tener un variable?", a: "No existe una cifra universal. Dos o tres pueden servir de partida. Hay que comprobar la respuesta del bono a mejoras realistas y cómo se protege la calidad." },
            { q: "¿Cuándo conviene un fijo alto sin apenas variable?", a: "En puestos con muchas dimensiones relevantes y difíciles de observar, donde cualquier indicador medible desplazaría el esfuerzo hacia él. También en tareas creativas, donde el incentivo económico puede reducir la motivación intrínseca." },
            { q: "¿Qué diferencia hay entre D.11 y D.1 en el SEC 2010?", a: "D.11 son los sueldos y salarios brutos; D.1 añade las cotizaciones sociales a cargo del empleador, efectivas e imputadas. El coste laboral total puede incluir también selección y formación." },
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
              q: "Una empresa retribuye a su fuerza de ventas por facturación y no por margen. ¿Por qué suele ocurrir?",
              opciones: [
                "Porque la facturación se mide sin discusión y el margen exige un sistema de costes decente",
                "Porque la facturación es el objetivo prioritario en cualquier empresa",
                "Porque el margen es información reservada que no puede compartirse",
                "Porque la normativa laboral impide retribuir sobre magnitudes de resultado",
              ],
              correcta: 0,
              porque: [
                "Elegir el indicador por facilidad de medición es la razón más frecuente de que un sistema de incentivos produzca ventas que no interesan.",
                "Casi nunca lo es: interesa la facturación rentable, que es otra cosa.",
                "El margen puede compartirse por líneas o por familias sin revelar la estructura completa de costes.",
                "No existe tal impedimento: se retribuye habitualmente sobre márgenes y sobre beneficio.",
              ],
            },
            {
              q: "Un sistema de variable reparte el bono entre seis objetivos a partes iguales. ¿Qué riesgo existe?",
              opciones: [
                "Que la suma no llega al 100 %",
                "Que cada indicador puede pesar demasiado poco para orientar el esfuerzo",
                "Que los objetivos múltiples son incompatibles entre sí por definición",
                "Que exige revisar los pesos cada trimestre",
              ],
              correcta: 1,
              porque: [
                "Cada objetivo recibe una sexta parte. Las seis partes suman el 100 %.",
                "El cambio del bono por mejorar un objetivo puede ser demasiado pequeño para justificar el esfuerzo. Depende de la cuantía del bono y de la dificultad de las metas.",
                "Pueden ser perfectamente compatibles. Lo que falla es la dilución del incentivo, no su coherencia.",
                "La frecuencia de revisión es una cuestión de gestión, no la razón por la que el sistema no funciona.",
              ],
            },
            {
              q: "¿Cuándo pueden los incentivos económicos empeorar el resultado?",
              opciones: [
                "Cuando el importe del variable supera el 30 % del salario fijo",
                "Cuando se pagan con periodicidad anual en lugar de trimestral",
                "En tareas creativas o de calidad difícil de observar",
                "Nunca: un incentivo bien diseñado siempre mejora el desempeño",
              ],
              correcta: 2,
              porque: [
                "La proporción importa para el riesgo que asume el empleado, no para el efecto perverso sobre la motivación.",
                "La periodicidad afecta a la intensidad de la señal, no a este mecanismo.",
                "En tareas creativas o de calidad difícil de observar, donde pueden desplazar la motivación intrínseca. En tareas rutinarias y medibles funcionan bien. En las otras, poner precio a algo que se hacía por interés propio puede sustituir un motivo fuerte por uno débil.",
                "El propio diseño es el límite: hay tareas donde ningún indicador captura lo que importa.",
              ],
            },
            {
              q: "Dos empresas ofrecen 40.000 € brutos anuales. ¿Cuesta lo mismo cada empleado a ambas?",
              opciones: [
                "Sí: el bruto es el coste para la empresa",
                "Sí, salvo diferencias en el convenio aplicable",
                "No se puede saber solo con el bruto. Hay que comparar cotizaciones empresariales y otros costes",
                "No: depende del tipo de retención de IRPF de cada trabajador",
              ],
              correcta: 2,
              porque: [
                "El bruto es lo que se pacta con el trabajador; el coste laboral es bastante mayor.",
                "El convenio puede influir, pero también las cotizaciones empresariales y otros componentes del coste.",
                "Dos salarios brutos iguales pueden tener el mismo coste o costes distintos. Hay que conocer los demás componentes para compararlos.",
                "La retención sale del bruto del trabajador: no la paga la empresa por encima de él.",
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
            { ref: "Bonache y Cabrera, Dirección de personas", nota: "el manual español de referencia, con buen tratamiento del diseño de sistemas retributivos." },
            { ref: "Milgrom y Roberts, Economía, organización y gestión de la empresa", nota: "el enfoque económico del diseño de incentivos, incluido el problema de las tareas múltiples. Exigente y muy sólido." },
            { ref: "Gneezy y Rustichini, trabajos sobre incentivos y desplazamiento de la motivación", nota: "la evidencia experimental sobre cuándo pagar más empeora el resultado." },
            { ref: "INE, Encuesta Trimestral de Coste Laboral y cuentas de remuneración de asalariados", nota: "la medición del coste laboral en España y su descomposición, para la sección del puente." },
          ],
        },
      ],
    },
  ],
});
