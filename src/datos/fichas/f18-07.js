/* Ficha 18.07 — Haciendas locales: recursos y suficiencia. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "18.07",
  titulo: "Haciendas locales: recursos y suficiencia",
  nivel: 2,
  bloque: "Presupuesto y financiación pública",
  tiempo: "4 h",
  nucleo:
    "La suficiencia financiera depende de los servicios que debe prestar el municipio y de los recursos disponibles. El ejemplo del IBI muestra cómo distinguir recaudación efectiva, capacidad de decisión y percepción de la carga fiscal.",
  requiere: "17.09 Imposición autonómica y local · 18.05 Presupuestos autonómicos y locales",
  abre: "18.08 Control y fiscalización",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El artículo 142 de la Constitución exige **medios suficientes** para ejercer las funciones locales y destaca los tributos propios y la participación en los tributos del Estado y de las comunidades autónomas. Un municipio puede disponer de recursos suficientes mediante transferencias y tener escasa autonomía tributaria.",
            "En régimen común son obligatorios el **IBI**, el **IAE** y el **impuesto sobre vehículos de tracción mecánica**. Son potestativos el **ICIO** y la **plusvalía municipal**. También son tributos propios las tasas y las contribuciones especiales. El artículo 2 del texto refundido de la Ley Reguladora de las Haciendas Locales (TRLRHL) incluye además participaciones en tributos ajenos, subvenciones, precios públicos, ingresos patrimoniales, crédito, multas y otros ingresos de derecho público.",
            "**Participación en tributos del Estado.** Las capitales de provincia o comunidad autónoma y los municipios con **75.000 habitantes o más** según la población de referencia reciben parte del rendimiento del IRPF, el IVA y determinados impuestos especiales, además del Fondo Complementario de Financiación. Para los demás, la fórmula general pondera población ajustada por tamaño (75 %), esfuerzo fiscal ponderado por población (12,5 %) e inverso de la capacidad tributaria (12,5 %). Hay garantías y reglas especiales, por ejemplo para municipios turísticos (arts. 111 a 126 TRLRHL).",
            "**Del inmueble al recibo del IBI.** La ley grava, por orden de prelación, la concesión administrativa, el derecho de superficie, el usufructo o la propiedad sobre el inmueble. El valor catastral constituye la base imponible. Tras las reducciones aplicables se obtiene la base liquidable. El ayuntamiento fija el tipo dentro de los límites legales y puede regular determinadas bonificaciones. El suelo no puede trasladarse de municipio, aunque la tributación de la construcción puede influir en la inversión y en la elección de residencia.",
            "**Visibilidad e ilusión fiscal.** Un recibo anual del IBI permite identificar de un vistazo el pago y su destinatario. El IVA aparece en cada compra, pero sumar lo pagado en un año exige más trabajo. Si esa diferencia provoca un sesgo sistemático en la percepción de la carga, hablamos de ilusión fiscal. Un pago fraccionado del IBI o un resumen anual de IVA podrían cambiar la comparación.",
            "**Tasas y precios públicos.** Para un servicio municipal de competencia local, la falta de voluntariedad o de prestación por el sector privado puede justificar una tasa. Si concurren voluntariedad y oferta privada, cabe un precio público, que es un ingreso no tributario. Esta distinción determina cómo opera el coste del servicio al fijar el importe (arts. 20, 24, 41 y 44 TRLRHL).",
            "**Competencias y financiación.** Antes de financiar una actividad, conviene identificar si la ley la atribuye al municipio o si otra Administración la ha delegado. La delegación debe acompañarse de financiación suficiente. Para competencias distintas de las propias y de las delegadas, el artículo 7.4 de la Ley 7/1985 exige comprobar la sostenibilidad financiera y la ausencia de duplicidad.",
            "**Comparar municipios.** Las diputaciones provinciales prestan asistencia jurídica, económica y técnica, especialmente a los municipios con menos capacidad. Para interpretar diferencias de gasto por residente hay que considerar qué servicios presta cada entidad, a qué población atiende y qué costes fijos reparte entre los usuarios.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Recurso", "Margen de decisión", "Implicación financiera"],
          filas: [
            { nom: "IBI", sub: "Gestión catastral estatal en régimen común.", cols: ["El pleno regula tipos y beneficios permitidos por ley", "Una revisión catastral puede alterar la cuota con el mismo tipo"] },
            { nom: "Tasas y precios públicos", sub: "Por servicios o actividades.", cols: ["La naturaleza de la prestación determina el instrumento", "El coste opera, en general, como máximo agregado en tasas y mínimo en precios públicos"] },
            { nom: "ICIO y plusvalía", sub: "Impuestos potestativos.", cols: ["La ordenanza concreta los elementos permitidos por ley", "La recaudación depende de las obras y de las transmisiones gravadas"] },
            { nom: "Participación en tributos del Estado", sub: "Cesión y fondo o reparto por variables.", cols: ["La legislación estatal establece los criterios", "La corporación no puede elevar unilateralmente su participación"] },
            { nom: "Operaciones de crédito", sub: "Financiación reembolsable.", cols: ["Competencia y autorización según operación e importe", "Generan obligaciones futuras de amortización e intereses"] },
          ],
          nota: "Para sostener un servicio permanente hay que distinguir los ingresos estables de los que fluctúan con la actividad inmobiliaria y de las entradas de tesorería que generan deuda.",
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
            { nom: "Cuotas del IBI", sub: "BL es la base liquidable y B las bonificaciones en euros.", cols: ["Íntegra $C=t\\cdot BL$. Líquida $C-B$."] },
            { nom: "Peso de tributos propios y precios públicos", sub: "Indicador de composición de ingresos.", cols: ["$\\beta=(T_{propios}+PP)/I_{total}$"] },
            { nom: "Carga percibida", sub: "Modelo ilustrativo con pesos de visibilidad supuestos.", cols: ["$P=\\sum_i v_i T_i$"] },
            { nom: "Brecha relativa de percepción", sub: "Con carga efectiva total positiva.", cols: ["$\\iota=1-P/\\sum_i T_i$"] },
            { nom: "Tasas por servicios", sub: "Límite general para el conjunto de las cuotas.", cols: ["$\\sum_j T_j\\leq C$ real o previsible del servicio. En su defecto se atiende al valor de la prestación."] },
            { nom: "Ahorro neto municipal", sub: "Esquema del art. 53.1 TRLRHL, sujeto a ajustes.", cols: ["$AN=D_{1:5}-(O_1+O_2+O_4)-A$"] },
          ],
          nota: "D representa derechos liquidados de los capítulos 1 a 5 y O, obligaciones reconocidas de los capítulos indicados. A recoge las anualidades teóricas de la operación proyectada y de la deuda propia y avalada computable, con intereses. Se aplican las exclusiones legales, entre ellas las obligaciones de modificaciones financiadas con remanente líquido de tesorería. La autorización del crédito depende también de otros requisitos.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: ingresos municipales y carga percibida",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un ayuntamiento de tamaño medio presenta la siguiente estructura de ingresos, en miles de euros, y un hogar tipo de ese municipio soporta las cargas que se indican después.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Recurso", "Importe", "Peso"],
          filas: [
            ["IBI", "18.000", "36 %"],
            ["Otros impuestos propios (IAE, vehículos, ICIO, plusvalía)", "9.000", "18 %"],
            ["Tasas y precios públicos", "5.000", "10 %"],
            ["Participación en tributos del Estado", "15.000", "30 %"],
            ["Resto de ingresos", "3.000", "6 %"],
            { celdas: ["Total", "50.000", "100 %"], clase: "total" },
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Carga del hogar", "Importe anual", "Cómo se paga"],
          filas: [
            ["IBI", "600 €", "Un recibo, una vez al año, con nombre propio"],
            ["IVA soportado", "1.800 €", "Fraccionado en cientos de compras, dentro del precio"],
            { celdas: ["Relación entre ambos", "El IVA triplica al IBI", "La tabla mide pagos efectivos"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "**El municipio** obtiene 32.000 de los 50.000 miles de euros de las tres primeras partidas. Representan el **64 %**. Los impuestos propios suman el 54 %. Para calcular el peso de todos los tributos propios necesitamos separar las tasas de los precios públicos. Si de los 5.000 corresponden 3.000 a tasas y 2.000 a precios públicos, los tributos propios alcanzan el 60 %, suponiendo que el resto de ingresos no contiene más tributos propios.",
            "**El hogar** paga 600 € de IBI, por ejemplo sobre una base liquidable de 120.000 € al 0,5 % sin bonificaciones ni recargos. Paga 1.800 € de IVA. Si asignamos al IBI un peso de visibilidad de 1 y al IVA de 0,25, los importes percibidos serían 600 € y 450 €. La percepción conjunta asciende a 1.050 € frente a 2.400 € efectivos. La brecha relativa es $1-1050/2400=0{,}5625$, un **56,25 %**.",
            "**¿Cuándo se invierte el orden?** Con el peso del IBI fijo en 1, este parece más gravoso si $600>1800v_{IVA}$, es decir, si $v_{IVA}<1/3$. Con ambos pesos iguales a 1, la brecha desaparece. Los pesos son hipótesis del ejercicio.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: las competencias impropias",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un ayuntamiento estudia tres programas de refuerzo escolar, atención social urgente y orientación laboral. **El nombre de la materia no decide la competencia.** Hay que precisar la prestación y consultar la legislación básica y sectorial estatal y autonómica, además de los posibles actos de delegación.",
            "**Atención social.** El artículo 25.2.e de la Ley 7/1985 incluye la evaluación de situaciones de necesidad social y la atención inmediata ante situaciones o riesgo de exclusión. El artículo 26.1.c exige estos servicios en municipios de más de 20.000 habitantes. Para una ayuda económica concreta hay que comprobar además su regulación sectorial.",
            "**Refuerzo escolar.** Supongamos que la actividad carece de atribución propia y de delegación. Para ejercerla por el artículo 7.4 se requieren informes previos y vinculantes de la Administración competente por materia sobre inexistencia de duplicidades y de la que ejerce la tutela financiera sobre sostenibilidad. La actividad debe ajustarse a la normativa aplicable y evitar la ejecución simultánea del mismo servicio por otra Administración.",
            "**Orientación laboral.** Si la comunidad autónoma delega válidamente el servicio, habrá que comprobar alcance, duración, controles y dotación presupuestaria suficiente para cada ejercicio (art. 27). Si ofrece una subvención para un programa, la subvención por sí sola no atribuye la competencia.",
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
            { t: "Inferir la percepción del importe pagado", d: "El recibo y los tiques permiten calcular pagos efectivos. Para comparar cargas percibidas hacen falta datos adicionales o supuestos explícitos." },
            { t: "Aplicar siempre el tipo al valor catastral", d: "El tipo se aplica a la base liquidable. Después se descuentan las bonificaciones para obtener la cuota líquida." },
            { t: "Excluir a un municipio de 75.000 habitantes del modelo de cesión", d: "El umbral incluye la igualdad. También cuentan las capitales de provincia o de comunidad autónoma aunque estén por debajo del umbral." },
            { t: "Calificar un servicio solo por su materia", d: "Comprueba la atribución legal, la posible delegación y, en su defecto, los requisitos del artículo 7.4." },
            { t: "Confundir suficiencia y autonomía", d: "Para medir la suficiencia hace falta estimar las necesidades de gasto. Un porcentaje de ingresos propios por sí solo no permite hacerlo." },
            { t: "Aplicar el mismo límite a tasas y precios públicos", d: "Para tasas por servicios se compara la recaudación conjunta con el coste. El precio público debe cubrir al menos el coste, salvo razones sociales, benéficas, culturales o de interés público y con cobertura presupuestaria de la diferencia." },
            { t: "Financiar costes fijos con ingresos muy variables", d: "Antes de comprometer gasto recurrente conviene simular una caída de la recaudación del ICIO y de la plusvalía municipal." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "El IBI de la vivienda habitual y los servicios de alojamiento",
          texto:
            "En el SEC 2010 el hogar que ocupa su propia vivienda produce servicios de alojamiento para sí mismo. Por eso el apartado 4.23.a incluye la vivienda ocupada por su propietario entre los inmuebles utilizados en la producción. La clasificación española de la IGAE registra el **IBI en D.29, otros impuestos sobre la producción**. Ser un hogar no basta para imputarlo a D.59, otros impuestos corrientes. Al pasar del valor añadido bruto a precios básicos al PIB a precios de mercado se suman los impuestos sobre los productos (D.21) y se restan las subvenciones sobre los productos (D.31). **Añadir también D.29 duplicaría un importe ya incluido en el valor añadido.**",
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
              q: "Un hogar paga 600 € de IBI y 1.800 € de IVA al año, y percibe el IBI como el impuesto más gravoso. ¿Por qué?",
              a: "Una explicación posible es la distinta visibilidad de los pagos. En el modelo del ejemplo, con peso 1 para el IBI, el peso del IVA debe ser inferior a un tercio para que el IBI parezca más gravoso.",
            },
            {
              q: "¿Qué ventaja tiene la base inmobiliaria y dónde acaba esa ventaja?",
              a: "La localización del suelo es fija. Sin embargo, gravar también las construcciones puede influir en la inversión y en las decisiones de localización futuras.",
            },
            {
              q: "Si las tres primeras partidas suponen el 64 %, ¿cuánto representan los tributos propios en el supuesto de 3.000 de tasas y 2.000 de precios públicos?",
              a: "Los impuestos propios y las tasas suman 30.000 sobre 50.000, el 60 %. Los precios públicos aportan los cuatro puntos restantes y son ingresos no tributarios.",
            },
            {
              q: "¿Qué son las competencias impropias y qué problema financiero generan?",
              a: "La expresión alude a competencias distintas de las propias y delegadas. El artículo 7.4 exige sostenibilidad, ausencia de duplicidad e informes previos vinculantes. Si los ingresos específicos son temporales, la continuidad puede exigir recursos generales.",
            },
            {
              q: "¿Dónde registra la IGAE el IBI de una vivienda ocupada por su propietario? ¿Se añade al VAB a precios básicos para obtener el PIB?",
              a: "En D.29, porque hay producción de servicios de vivienda por cuenta propia. El ajuste al VAB por impuestos y subvenciones sobre los productos es D.21 menos D.31.",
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
              q: "¿Qué rasgo de la forma de pago explica la mayor carga percibida del IBI en el modelo del ejemplo?",
              opciones: [
                "Que se exige aunque el inmueble no genere renta alguna",
                "Que su base la fija el Estado y no el ayuntamiento que lo cobra",
                "Su visibilidad: un recibo único y muy identificable",
                "Que su tipo es superior al de la mayoría de figuras del sistema",],
              correcta: 2,
              porque: [
                "La falta de renta puede afectar a la liquidez, pero el modelo varía la visibilidad del pago.",
                "La gestión catastral no determina cuántas veces se paga el impuesto.",
                "Su visibilidad: recibo único, importe atribuible y administración identificable. Es la ilusión fiscal: la carga percibida depende de cómo se paga, no solo de cuánto.",
                "Los tipos de dos impuestos con bases diferentes no miden su visibilidad.",],
            },
            {
              q: "¿Qué característica del suelo dificulta que el contribuyente traslade la base del IBI a otro municipio?",
              opciones: [
                "Porque su base es inmóvil y no puede deslocalizarse a otra jurisdicción",
                "Porque su recaudación es estable frente al ciclo inmobiliario",
                "Porque es progresivo respecto de la renta del contribuyente",
                "Porque su gestión corresponde íntegramente al municipio que lo cobra",],
              correcta: 0,
              porque: [
                "El suelo está ligado al término municipal. La inversión futura sí puede reaccionar al impuesto.",
                "La estabilidad recaudatoria es una cuestión distinta de la movilidad física de la base.",
                "Grava titularidad de inmuebles, no renta, y su relación con la capacidad económica es indirecta.",
                "En régimen común la gestión catastral corresponde al Estado, con posibles fórmulas de colaboración.",],
            },
            {
              q: "Un municipio presta refuerzo escolar sin atribución propia ni delegación. Cumple los requisitos del artículo 7.4 de la Ley 7/1985. ¿Cómo se califica?",
              opciones: [
                "Como ejercicio de una competencia distinta de las propias y delegadas",
                "Como contribución especial, al beneficiar a un colectivo determinado",
                "Como gasto en competencia delegada, financiado por la comunidad autónoma",
                "Como gasto irregular, que la intervención debe reparar",],
              correcta: 0,
              porque: [
                "El supuesto reúne las condiciones del artículo 7.4, incluida la emisión de informes previos vinculantes favorables.",
                "Una contribución especial es un tributo vinculado al beneficio especial o aumento de valor derivado de obras o del establecimiento o ampliación de servicios.",
                "El enunciado excluye expresamente una delegación.",
                "La ley permite esta actividad si se cumplen los requisitos indicados.",],
            },
            {
              q: "En régimen común, sin reglas especiales, ¿cómo participan en los tributos estatales los municipios de menos de 75.000 habitantes que no son capital de provincia ni de comunidad autónoma?",
              opciones: [
                "Mediante convenios bilaterales negociados con el Ministerio de Hacienda",
                "Por cesión de un porcentaje territorializado de IRPF, IVA e Impuestos Especiales",
                "Por variables: población ponderada, esfuerzo fiscal e inverso de la capacidad tributaria",
                "A través de las diputaciones provinciales, que reparten a su criterio",],
              correcta: 2,
              porque: [
                "No hay convenios bilaterales: el reparto está fijado por ley con fórmula objetiva.",
                "El modelo de cesión y fondo incluye a esas capitales y a los municipios con al menos 75.000 habitantes de referencia.",
                "La regla general pondera las tres variables con el 75 %, el 12,5 % y el 12,5 %, respectivamente.",
                "Las diputaciones asisten técnicamente a los pequeños municipios, pero no reparten esta participación a su criterio.",],
            },
          ],
          nota: "Para repasar, distingue la naturaleza de cada ingreso, quién puede decidir sobre él y la competencia que justifica el gasto.",
        },
      ],
    },
    {
      titulo: "Para profundizar",
      contenido: [
        {
          tipo: "fuentes",
          items: [
            { t: "Real Decreto Legislativo 2/2004, texto refundido de la Ley Reguladora de las Haciendas Locales", d: "Recursos (art. 2), tasas y precios públicos (arts. 20, 24, 41 y 44), ahorro neto (art. 53), impuestos municipales (arts. 59 a 110) y participación estatal (arts. 111 a 126)." },
            { t: "Ley 7/1985, Reguladora de las Bases del Régimen Local", d: "Arts. 7, 25, 26, 27 y 36 sobre competencias, servicios mínimos, delegación y asistencia provincial." },
            { t: "Puviani, Teoría de la ilusión financiera", d: "El origen del concepto que explica el caso práctico: por qué los sistemas fiscales tienden a apoyarse en figuras que se retienen o se disuelven en el precio, y qué consecuencias tiene para la rendición de cuentas." },
            { t: "Reglamento (UE) 549/2013 e IGAE, Impuestos y cotizaciones sociales", d: "SEC 2010, anexo A, apartados 4.23.a y 4.79.a. El listado español de impuestos de la IGAE ubica el IBI y su recargo en D.29." },
          ],
        },
      ],
    },
  ],
});
