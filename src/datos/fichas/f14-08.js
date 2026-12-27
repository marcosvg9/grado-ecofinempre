/* Ficha 14.08 — El contrato de trabajo: modalidades, extinción y negociación colectiva. */

import {ampliarDerecho} from "../../avanzado/derechoFiscal.js";
export default ampliarDerecho({
  codigo: "14.08",
  titulo: "El contrato de trabajo: modalidades, extinción y negociación colectiva",
  nivel: 3,
  bloque: "Derecho de la empresa",
  tiempo: "4 h",
  nucleo:
    "Lo que convierte una relación en laboral no es cómo se llame el contrato sino cómo se trabaja: ajenidad y dependencia. Y una vez dentro, la diferencia entre dos formas de terminar la misma relación puede ser de diez mil euros, sin que cambie nada de lo que el trabajador hizo.",
  requiere: "9.06 Dirección de personas · 13.07 Cotizaciones y prestaciones sociales",
  abre: "10.02 Mercado de trabajo español · 13.04 La remuneración de asalariados",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "**El derecho del trabajo se aplica a quien presta servicios voluntariamente por cuenta ajena y dentro del ámbito de organización y dirección de otro, a cambio de retribución.** De esa definición interesan dos notas. La **ajenidad** significa que los frutos del trabajo pertenecen desde el origen al empresario, que asume el riesgo y aporta los medios. La **dependencia** significa que el trabajador se integra en una organización ajena y sigue instrucciones sobre cómo, cuándo y dónde trabajar. Cuando ambas concurren hay contrato de trabajo, **con independencia del nombre que las partes le den**.",
            "**Esa última cláusula es la clave de toda la materia y la fuente de los litigios más frecuentes.** Los indicios que los tribunales manejan son bien conocidos: horario impuesto, medios de producción del empresario, integración en su estructura, retribución fija y periódica, imposibilidad de sustituirse por otro, exclusividad. Cuando concurren, la relación es laboral aunque exista una factura, un alta de autónomo y un contrato mercantil firmado. La calificación **no está a disposición de las partes**, y no lo está por una razón sencilla: si lo estuviera, bastaría redactar bien un contrato para vaciar todo el derecho del trabajo.",
            "**Sobre las modalidades, la reforma de 2021 cambió el punto de partida: el contrato indefinido es la regla y la temporalidad la excepción tasada.** Desapareció el contrato por obra o servicio determinado, que era el gran instrumento de temporalidad estructural, y quedaron esencialmente dos causas: **circunstancias de la producción**, para incrementos ocasionales e imprevisibles, con duración máxima corta; y **sustitución** de una persona con derecho a reserva de puesto. Se potenció además el **fijo-discontinuo** para trabajos estacionales o intermitentes, que es indefinido aunque solo se preste servicio parte del año.",
            "**La extinción admite muchas causas y conviene ordenarlas por quién decide.** Por **voluntad del trabajador**: dimisión, que solo exige preaviso, y **extinción causal** por incumplimiento grave del empresario, que da derecho a la indemnización del despido improcedente. Por **voluntad del empresario**: el **despido disciplinario**, por incumplimiento grave y culpable del trabajador, y el **despido objetivo**, por causas económicas, técnicas, organizativas o de producción, o por ineptitud. También caben mutuo acuerdo, término válido y jubilación. La incapacidad permanente exige examinar los ajustes razonables y posibles vacantes en los términos del artículo 49.1.n ET.",
            "**La calificación judicial de un despido tiene tres resultados posibles y las consecuencias son muy distintas.** Si es **procedente**, la decisión se confirma: sin indemnización en el disciplinario, y con la indemnización legal reducida en el objetivo. Si es **improcedente** —porque la causa no se acredita o hay defectos de forma—, por regla general el empresario elige, salvo, entre otros, representantes legales y delegados sindicales que ejercen la opción entre readmitir con salarios de tramitación o **indemnizar con 33 días de salario por año de servicio**, con un tope de 24 mensualidades, y con un régimen transitorio de 45 días para el tiempo anterior a 12 de febrero de 2012. Si es **nulo** —por vulnerar derechos fundamentales o por afectar a situaciones especialmente protegidas como el embarazo, sin perjuicio de una procedencia acreditada por motivos ajenos—, **no hay opción: procede la readmisión** y el abono de salarios dejados de percibir.",
            "**Despido objetivo.** El artículo 53 ET exige comunicación escrita con causa, preaviso de quince días e indemnización de veinte días por año, máximo doce mensualidades. La ley contempla una excepción a la puesta a disposición simultánea por falta de liquidez vinculada a causa económica. La falta de preaviso o el error excusable de cálculo no bastan para declarar la improcedencia. Deben pagarse las diferencias. Los despidos colectivos tienen el procedimiento del artículo 51.",
            "**Convenios colectivos estatutarios.** Obligan dentro de su ámbito durante su vigencia. El contrato individual debe respetar los mínimos indisponibles. Entre convenios rigen reglas específicas de concurrencia y prioridad, y cabe inaplicación en los supuestos y por el procedimiento del artículo 82.3 ET.",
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
            { nom: "Las dos notas que definen lo laboral", sub: "Si concurren, hay contrato de trabajo.", cols: ["ajenidad · dependencia"] },
            { nom: "Consecuencia decisiva", sub: "No está a disposición de las partes.", cols: ["la calificación no depende del nombre"] },
            { nom: "Regla desde la reforma de 2021", sub: "La temporalidad pasó a ser tasada.", cols: ["indefinido por defecto"] },
            { nom: "Causas de temporalidad", sub: "Desapareció la obra o servicio.", cols: ["circunstancias de la producción · sustitución"] },
            { nom: "Despido procedente", sub: "Se confirma la decisión.", cols: ["disciplinario: 0 · objetivo: indemnización legal"] },
            { nom: "Despido improcedente", sub: "El empresario elige.", cols: ["readmisión o 33 días/año, tope 24 mensualidades"] },
            { nom: "Despido nulo", sub: "Sin opción para el empresario.", cols: ["readmisión y salarios dejados de percibir"] },
            { nom: "Indemnización del objetivo", sub: "A disposición en el mismo acto.", cols: ["20 días/año, tope 12 mensualidades"] },
            { nom: "Eficacia del convenio", sub: "Lo singular de este sector.", cols: ["normativa y general: obliga a todo el ámbito"] },
            { nom: "Principio de norma mínima", sub: "La estructura escalonada.", cols: ["el contrato respeta los mínimos aplicables"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: la misma salida, dos importes",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Trabajador con 112 meses de servicio posteriores al 12 de febrero de 2012. El salario anual regulador de 28.800 € incluye extras. Usamos 28.800 / 365 por día sin redondeo intermedio. Los topes de 12 y 24 mensualidades equivalen a 360 y 720 días.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Calificación", "Días por año", "Días totales", "Indemnización", "Tope aplicable"],
          filas: [
            ["Despido objetivo procedente", "20", "186,67", "14.728,77 €", "12 mensualidades = 28.405,48 €, no se alcanza"],
            ["Despido improcedente", "33", "308", "24.302,47 €", "24 mensualidades = 56.810,96 €, no se alcanza"],
            ["Despido disciplinario procedente", "0", "0", "0 €", "—"],
            { celdas: ["Diferencia entre objetivo e improcedente", "13", "121,33", "9.573,70 €", "Casi un tercio del salario anual"], clase: "total" },
          ],
          nota: "Se multiplican 112/12 años por 20 o 33 días y por 28.800/365. La diferencia es de 9.573,70 €, un 65 % de la indemnización objetiva. En la improcedencia se supone ejercida la opción indemnizatoria.",
        },
        {
          tipo: "grafico",
          alto: 380,
          ejes: { x: "Años de antigüedad", y: "Indemnización (miles de €)" },
          dominio: { x: [0, 25], y: [0, 62] },
          marcasX: [0, 5, 9.33, 15, 20, 24],
          marcasY: [0, 15, 30, 45, 56.81],
          series: [
            { nombre: "Improcedente · 33 días/año", color: "alerta", etiquetaEn: [15.5, 44],
              puntos: [[0, 0], [5, 13.02], [9.33, 24.3], [15, 39.06], [20, 52.08], [21.81818, 56.81], [25, 56.81]] },
            { nombre: "Objetivo · 20 días/año", color: "acento", etiquetaEn: [16.5, 22],
              puntos: [[0, 0], [5, 7.89], [9.33, 14.73], [15, 23.67], [18, 28.405], [25, 28.405]] },
          ],
          notas: [
            { x: 9.33, y: 5.5, texto: "el caso del ejemplo", ancla: "middle" },
            { x: 20.4, y: 59.6, texto: "tope: 24 mensualidades", ancla: "start" },
            { x: 12.2, y: 30.6, texto: "tope: 12 mensualidades", ancla: "start" },
          ],
          nota: "El gráfico aproxima la antigüedad de forma continua. En el régimen supuesto, el tope de 360 días se alcanza a los 18 años y el de 720 días a 720/33 ≈ 21,82 años. La liquidación real prorratea por meses y puede estar sujeta a normas transitorias.",
        },
      ],
    },
    {
      titulo: "Caso práctico: la dualidad vista desde la norma",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La ficha 10.02 describía la dualidad del mercado de trabajo español —la brecha entre contratos indefinidos protegidos y temporales sin protección— como un hecho estadístico. Esta ficha permite ver de dónde salía ese hecho, porque era en buena medida un producto normativo.",
            "**El mecanismo era el siguiente.** Un contrato indefinido llevaba asociado un coste de extinción creciente con la antigüedad, mientras que un contrato temporal terminaba por su propio cumplimiento con una indemnización mucho menor o nula. Ante una demanda incierta, la respuesta racional del empresario era **ajustar la plantilla por el margen barato**: contratar temporal cuando la demanda subía y no renovar cuando bajaba, manteniendo intacto el núcleo indefinido.",
            "**Las consecuencias agregadas eran las que la ficha 10.02 documentaba.** Un empleo extraordinariamente sensible al ciclo, porque todo el ajuste se concentraba en un colectivo pequeño; una tasa de temporalidad muy superior a la europea; y un efecto sobre la productividad, porque nadie invierte en formar a quien va a estar seis meses ni el trabajador acumula experiencia específica. La dualidad no era un fallo cultural sino **la respuesta previsible a una diferencia de precio entre dos formas de contratar**.",
            "**La reforma de 2021 atacó ese diferencial por la vía más directa: eliminando las causas de temporalidad estructural.** Al suprimir el contrato por obra o servicio y reducir las circunstancias de la producción a supuestos ocasionales y de corta duración, la vía barata dejó de estar disponible con carácter general, y buena parte de aquella contratación se reconvirtió en indefinida ordinaria o en **fijo-discontinuo**, que es indefinido aunque la prestación sea intermitente.",
            "**El resultado estadístico fue notable y conviene leerlo con cuidado**, porque enlaza con una advertencia de la ficha 10.10. La tasa de temporalidad cayó de forma abrupta, pero parte de esa caída fue una **recomposición de categorías**: relaciones que antes se contaban como temporales pasaron a contarse como indefinidas fijo-discontinuas sin que cambiara necesariamente la estabilidad efectiva del empleo. Distinguir qué parte fue cambio real y qué parte fue reclasificación exige mirar otras variables —duración efectiva, rotación, períodos de inactividad— y sigue siendo objeto de debate.",
            "**La lección de método es la que este bloque viene repitiendo desde la ficha 14.01.** Los datos del mercado de trabajo no describen una realidad independiente de las normas: **describen el comportamiento de los agentes ante unas normas concretas**, y cambiar la norma cambia el dato por dos vías a la vez, porque cambia la conducta y cambia la definición. Un analista que compare series a través de una reforma sin saber qué se modificó estará midiendo dos cosas distintas con el mismo nombre.",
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
            { t: "Creer que un contrato mercantil impide que la relación sea laboral", d: "La calificación no está a disposición de las partes: si hay ajenidad y dependencia, hay contrato de trabajo aunque exista factura, alta de autónomo y contrato firmado. Los indicios son horario impuesto, medios del empresario, integración en su estructura, retribución fija y no poder sustituirse por otro." },
            { t: "Confundir despido improcedente con despido nulo", d: "El improcedente da al empresario la opción entre readmitir o indemnizar con 33 días por año. El nulo, que se declara cuando se vulneran derechos fundamentales o se afecta a situaciones especialmente protegidas, no da opción: procede la readmisión y el abono de los salarios dejados de percibir." },
            { t: "Tratar el despido objetivo como una salida barata sin riesgo", d: "Con causa no acreditada puede declararse improcedencia. Omitir el preaviso obliga a abonar esos días y no basta por sí mismo para esa declaración." },
            { t: "Olvidar los topes al calcular indemnizaciones", d: "Con el régimen de 20 y 33 días anuales, los máximos ordinarios son 360 y 720 días de salario." },
            { t: "Pensar que el convenio colectivo solo obliga a quien lo firmó", d: "Tiene eficacia normativa y general: obliga a todas las empresas y trabajadores de su ámbito, hayan participado o no en la negociación. Funciona como una norma, y opera como suelo y no como techo: el contrato individual puede mejorarlo, nunca empeorarlo." },
            { t: "Leer la caída de la temporalidad tras 2021 como puro cambio real", d: "Parte fue recomposición de categorías: relaciones antes contadas como temporales pasaron a contarse como indefinidas fijo-discontinuas sin que cambiara necesariamente la estabilidad efectiva. Separar el cambio real de la reclasificación exige mirar duración efectiva, rotación y períodos de inactividad." },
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
            "Todo lo que esta ficha regula acaba, agregado, en una sola operación del SEC: la remuneración de asalariados.",
          ],
          lista: [
            "El **contrato de trabajo** es lo que hace que un flujo sea **D.1** y no otra cosa. La ficha 13.04 mostraba que el D.1 incluye salario en especie y cotizaciones patronales; esta explica qué relación jurídica tiene que existir para que ese flujo se clasifique así, y por qué el falso autónomo distorsiona la estadística además de perjudicar al trabajador.",
            "Quien **no** tiene contrato de trabajo no genera D.1 sino **renta mixta (B.3)**: es el autónomo de la ficha 12.03, cuya retribución no puede separarse del rendimiento de su capital. Por eso la frontera de esta ficha decide en qué saldo aparece el esfuerzo de una persona.",
            "La ficha **13.07** completa el circuito económico de la relación laboral: de los 39.000 € que cuesta un trabajador a los 23.595 € que se lleva, con una cuña del 39,5 % en la que las cotizaciones pesan más del doble que el impuesto sobre la renta.",
            "La **indemnización por despido** es un buen ejercicio de clasificación: no retribuye trabajo prestado en el ejercicio, sino que compensa la pérdida del puesto, y su tratamiento en las cuentas difiere del de los salarios ordinarios.",
            "Y la ficha **10.02** recibe el resultado agregado: la dualidad que allí aparecía como hecho estadístico era, en buena parte, la respuesta previsible a una diferencia de precio entre dos formas de contratar que esta ficha describe.",
          ],
          cierre:
            "La idea que conviene llevarse es que **el derecho del trabajo fija precios además de derechos**. Cada regla sobre causas, plazos e indemnizaciones establece cuánto cuesta cada forma de contratar y de terminar, y los agentes responden a esos precios. Quien quiera entender una serie de empleo tiene que saber qué precios estaban vigentes cuando se generó.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "¿Qué dos notas convierten una relación en laboral?", a: "La ajenidad —los frutos del trabajo pertenecen desde el origen al empresario, que asume el riesgo y aporta los medios— y la dependencia —el trabajador se integra en una organización ajena y sigue instrucciones—. Si concurren, hay contrato de trabajo con independencia del nombre que las partes le den." },
            { q: "¿Por qué la calificación no está a disposición de las partes?", a: "Porque si lo estuviera bastaría redactar bien un contrato para vaciar todo el derecho del trabajo. Los tribunales atienden a los indicios reales: horario impuesto, medios del empresario, integración en su estructura, retribución fija y periódica, imposibilidad de sustituirse por otro y exclusividad." },
            { q: "Nueve años y cuatro meses, 28.800 € anuales. ¿Cuánto cambia según la calificación del despido?", a: "20 × (112/12) × (28.800/365) = 14.728,77 €. Con 33 días resultan 24.302,47 €. Diferencia de 9.573,70 €." },
            { q: "¿Qué diferencia hay entre despido improcedente y nulo?", a: "En el improcedente por regla general el empresario elige entre readmitir con salarios de tramitación o indemnizar con 33 días por año, tope de 24 mensualidades. En el nulo no hay opción: procede la readmisión y el abono de los salarios dejados de percibir. Se declara nulo cuando se vulneran derechos fundamentales o se afecta a situaciones especialmente protegidas." },
            { q: "¿Cuándo dejan de crecer las indemnizaciones por antigüedad?", a: "En la aproximación continua del supuesto, a 360/20 = 18 años y a 720/33 ≈ 21,82 años. Se prorratea por meses." },
            { q: "¿Qué tiene de singular la eficacia de un convenio colectivo?", a: "El convenio estatutario tiene eficacia general dentro de su ámbito. El contrato individual debe respetar los mínimos aplicables." },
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
              q: "¿Es el despido objetivo una salida barata y sin riesgo para la empresa?",
              opciones: [
                "No, porque su indemnización es idéntica a la del improcedente",
                "Sí, si se pacta con el trabajador antes de comunicarlo",
                "No. Debe acreditarse la causa y respetarse el procedimiento del artículo 53 ET",
                "Sí: veinte días por año es la indemnización más baja del sistema",
              ],
              correcta: 2,
              porque: [
                "No son idénticas: veinte días frente a treinta y tres, con topes distintos.",
                "Un acuerdo previo cambia la naturaleza de la extinción: ya no es un despido objetivo.",
                "La falta de acreditación de la causa puede determinar improcedencia. La omisión del preaviso, por sí sola, da lugar al pago del período omitido.",
                "El importe es menor y el riesgo de que no se sostenga es lo que decide el coste esperado.",
              ],
            },
            {
              q: "Tras la reforma de 2021 la tasa de temporalidad cayó con fuerza. ¿Fue todo cambio real?",
              opciones: [
                "Sí, y el efecto se concentró en el sector público",
                "No: parte fue recomposición hacia fijos-discontinuos",
                "Sí: los contratos temporales se convirtieron masivamente en indefinidos",
                "No: la caída se debió a la destrucción de empleo temporal durante la pandemia",
              ],
              correcta: 1,
              porque: [
                "El efecto se dio en todos los sectores, y el público tiene su propia dinámica de estabilización.",
                "Parte fue recomposición, al pasar a contarse como indefinidos fijo-discontinuos relaciones antes contadas como temporales. El fijo-discontinuo es indefinido a efectos estadísticos y su relación con la empresa sigue siendo intermitente: la etiqueta cambió más que la situación.",
                "Hubo conversiones reales, y no explican por sí solas la magnitud del descenso.",
                "La caída se produjo con el empleo creciendo, no destruyéndose.",
              ],
            },
            {
              q: "¿Cuál es la regla general sobre la duración del contrato de trabajo desde 2021?",
              opciones: [
                "La libertad de las partes para elegir entre temporal e indefinido",
                "Indefinido por defecto, salvo en empresas de menos de cincuenta trabajadores",
                "Temporal por defecto, con conversión automática a los dos años",
                "Indefinido por defecto, salvo una causa temporal tasada",
              ],
              correcta: 3,
              porque: [
                "La duración no está a disposición de las partes: si no concurre causa, el contrato es indefinido aunque se firme como temporal.",
                "La regla no depende del tamaño de la empresa.",
                "Es exactamente la inversión de la regla vigente.",
                "Indefinido por defecto: la temporalidad exige una causa tasada, circunstancias de la producción o sustitución. El cambio consistió en invertir la presunción: antes había que justificar la conversión y ahora hay que justificar la temporalidad.",
              ],
            },
            {
              q: "El convenio de sector fija un salario mínimo y el contrato individual pacta uno inferior. ¿Qué se aplica?",
              opciones: [
                "El del contrato, si el trabajador lo firmó libremente y con información suficiente",
                "El del contrato, porque es la voluntad concreta de las partes",
                "El promedio de ambos, por aplicación del principio de equidad",
                "El del convenio aplicable, cuyo mínimo debe respetar el contrato",
              ],
              correcta: 3,
              porque: [
                "La libertad al firmar no valida una cláusula que la ley considera nula por empeorar el mínimo aplicable.",
                "La voluntad individual no puede rebajar lo que una norma de rango superior garantiza.",
                "No hay promedio: la cláusula peyorativa es nula y se sustituye por el mínimo del convenio.",
                "Se trata de un mínimo vinculante en el convenio aplicable. La concurrencia entre convenios sigue reglas propias.",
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
            { ref: "Estatuto de los Trabajadores (RDL 2/2015), texto consolidado", nota: "la norma central; los artículos sobre modalidades, extinción y convenios cubren esta ficha entera." },
            { ref: "RDL 32/2021, de reforma laboral", nota: "el cambio de régimen de la temporalidad y de la negociación colectiva; conviene leer la exposición de motivos." },
            { ref: "Jurisprudencia sobre laboralidad y falsos autónomos", nota: "los indicios en acción, incluidos los casos recientes sobre plataformas digitales." },
            { ref: "Ministerio de Trabajo, estadísticas de contratos y de despidos", nota: "para contrastar el efecto de las reformas sobre las series, con la cautela sobre reclasificaciones." },
            { ref: "OCDE, indicadores de protección del empleo (EPL)", nota: "sitúa el régimen español en comparación internacional y permite ver el diferencial que generaba dualidad." },
          ],
        },
      ],
    },
  ],
});
