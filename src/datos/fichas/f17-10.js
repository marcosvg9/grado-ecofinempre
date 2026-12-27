/* Ficha 17.10 — Armonización fiscal en la Unión Europea. */

import {ampliarDerecho} from "../../avanzado/derechoFiscal.js";
export default ampliarDerecho({
  codigo: "17.10",
  titulo: "Armonización fiscal en la Unión Europea",
  nivel: 3,
  bloque: "Fiscalidad española",
  tiempo: "5 h",
  nucleo:
    "La Unión Europea ha armonizado en mayor medida el IVA que la imposición sobre la renta. Los artículos 113 y 115 TFUE requieren unanimidad en el Consejo. En Sociedades, el Pilar Dos introduce un mínimo efectivo para determinados grupos.",
  requiere: "17.04 Impuesto sobre Sociedades · 17.06 IVA II · 17.07 No residentes",
  abre: "18.04 Reglas fiscales · 18.06 Financiación autonómica",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El artículo 113 TFUE permite armonizar impuestos indirectos cuando sea necesario para el mercado interior y para evitar distorsiones de competencia. El 115 permite aproximar mediante directivas disposiciones nacionales con incidencia directa en ese mercado. Ambas vías exigen unanimidad en el Consejo, previa consulta al Parlamento Europeo y al Comité Económico y Social.",
            "La **unión aduanera** cuenta con un arancel exterior común. En la imposición indirecta, los impuestos en cascada dificultaban conocer la carga acumulada de un producto exportado. En la directa también pueden surgir barreras, por ejemplo si dos Estados gravan los mismos beneficios sin corregir la doble imposición.",
            "El **IVA** permite deducir las cuotas soportadas que cumplen los requisitos y aplicar la exención con derecho a deducir en exportaciones. La Directiva 2006/112/CE armoniza operaciones, localización, exenciones y tipos. El normal debe alcanzar el 15 %. El suelo ordinario de los reducidos es el 5 %, pero el artículo 98 admite bajo condiciones un tipo inferior y exenciones con derecho a deducción.",
            "El **régimen transitorio intracomunitario** se aplica desde 1993. Una entrega ordinaria entre empresarios de distintos Estados miembros que cumpla los requisitos queda exenta en origen y se grava la adquisición en destino. En el fraude carrusel, un operador puede desaparecer sin ingresar el IVA que repercute en la reventa mientras su cliente solicita la deducción.",
            "En **imposición directa**, las libertades del Tratado y la jurisprudencia del Tribunal de Justicia limitan las diferencias de trato injustificadas. El control de ayudas de Estado del artículo 107 TFUE permite examinar ventajas fiscales selectivas que reúnen los restantes requisitos de la norma.",
            "En operaciones transfronterizas que cumplan sus requisitos, las directivas **matriz-filial**, de **intereses y cánones** y de **fusiones** corrigen la doble imposición, eliminan determinados gravámenes en origen o permiten diferir la tributación. Las directivas ATAD establecen medidas contra la elusión y las DAC regulan la cooperación administrativa y el intercambio de información.",
            "La Directiva (UE) 2022/2523 y la Ley 7/2024 aplican el **Pilar Dos** a grupos multinacionales y nacionales de gran magnitud. Por regla general se exigen ingresos consolidados de al menos 750 millones de euros en dos de los cuatro ejercicios anteriores. El tipo efectivo se calcula por jurisdicción. Si queda por debajo del 15 %, el diferencial se aplica al beneficio excedentario. Se tiene en cuenta el complemento nacional admisible antes de aplicar la inclusión de rentas en la matriz. La regla de beneficios insuficientemente gravados actúa como mecanismo de cierre.",
            "Los **recursos propios** de la Unión incluyen los derechos de aduana, el recurso basado en el IVA, el de residuos de envases de plástico no reciclados y el de la RNB. La base armonizada del IVA parte de ingresos netos ajustados y un tipo medio ponderado. Se limita al 50 % de la RNB y se aplica el 0,30 %. El Estado aporta el resultado.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Ámbito", "Grado de armonización", "Instrumento"],
          filas: [
            { nom: "Aduanas", sub: "Unión aduanera plena.", cols: ["Total: arancel común", "Reglamento, sin margen nacional"] },
            { nom: "IVA", sub: "Base común, tipos nacionales.", cols: ["Alta: hecho imponible, exenciones, mínimos", "Directiva 2006/112, régimen aún transitorio"] },
            { nom: "Impuestos Especiales", sub: "Energía, alcohol y tabaco.", cols: ["Media: estructura y tipos mínimos", "Directivas específicas, con suelos"] },
            { nom: "Sociedades", sub: "Sin base ni tipo comunes.", cols: ["Parcial, con un mínimo para grandes grupos", "ATAD, matriz-filial, ayudas de Estado"] },
            { nom: "IRPF", sub: "Competencia nacional.", cols: ["Limitada, con libertades y cooperación", "Jurisprudencia del Tribunal de Justicia"] },
            { nom: "Tipo mínimo global", sub: "El cambio más reciente.", cols: ["15 % efectivo para grandes grupos", "Directiva 2022/2523, origen OCDE"] },
          ],
          nota: "La armonización puede afectar a la base, los tipos, la información o el trato transfronterizo. El grado de convergencia difiere según la dimensión que se compare.",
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
            { nom: "Tipo efectivo por jurisdicción", sub: "Impuestos cubiertos ajustados sobre ganancia admisible.", cols: ["$t_e = \\dfrac{T_{local}}{B}$"] },
            { nom: "Impuesto complementario", sub: "Sin ajustes ni exclusiones en el ejemplo.", cols: ["$TU = \\max(0,\\ 0{,}15 - t_e)\\cdot B$"] },
            { nom: "Carga total del grupo", sub: "Sobre la renta del ejemplo.", cols: ["$T = \\max(t_e,\\ 0{,}15)\\cdot B$"] },
            { nom: "Inversión del incentivo", sub: "Solo en el supuesto simplificado.", cols: ["$\\dfrac{\\partial T}{\\partial t_e} = 0$ para $t_e < 0{,}15$"] },
            { nom: "Suelo del IVA europeo", sub: "Régimen ordinario, salvo excepciones.", cols: ["$t_{general} \\geq 15\\,\\%$, $t_{reducido} \\geq 5\\,\\%$"] },
            { nom: "Recurso propio por RNB", sub: "Partida de cierre del presupuesto de la Unión.", cols: ["$A_i = c \\cdot \\mathrm{RNB}_i$"] },
          ],
          nota: "Modelo simplificado con una sola entidad en el territorio. T local representa los impuestos cubiertos ajustados y B la ganancia admisible neta positiva. Suponemos exclusión por sustancia nula, ausencia de otros ajustes, puertos seguros y complemento nacional. El recurso RNB se expresa antes de correcciones.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: cómo el tipo mínimo global invierte el incentivo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un grupo incluido en Pilar Dos tiene una matriz última española que posee el 100 % de su única filial en otra jurisdicción. En el modelo anterior se aplica la regla de inclusión de rentas en España. El beneficio admisible de la filial es **10.000.000 €**, con tipo efectivo del **6 %**. Comparamos el resultado para esa renta con un tipo del 15 %.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Concepto", "Jurisdicción al 6 %", "Jurisdicción al 15 %"],
          filas: [
            ["Beneficio de la filial", "10.000.000 €", "10.000.000 €"],
            ["Impuesto en la jurisdicción de la filial", "600.000 €", "1.500.000 €"],
            ["Complemento ingresado por la matriz en España", "900.000 €", "0 €"],
            { celdas: ["Carga total del grupo", "1.500.000 €", "1.500.000 €"], clase: "total" },
            { celdas: ["Quién se lleva la diferencia", "600.000 en origen, 900.000 en España", "1.500.000 la jurisdicción de la filial"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "Al 6 %, el complemento asciende a (0,15 − 0,06) × 10.000.000 = 900.000 €. La carga sobre esa renta llega a 1.500.000 € en ambos escenarios.",
            "Si la jurisdicción de la filial recaudara esos 900.000 € mediante un impuesto complementario nacional admisible íntegramente computable, el complemento residual en España sería cero.",
            "Si, en cambio, la exclusión vinculada a nóminas y activos materiales admisibles ascendiera a 1.000.000 €, el beneficio excedentario sería de 9.000.000 €. Sin complemento nacional ni otros ajustes, España recaudaría 810.000 € y la carga conjunta sería de 1.410.000 €. El 15 % no garantiza una cuota de ese porcentaje sobre todo el beneficio contable.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico de la armonización del IVA y de Sociedades",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Con un impuesto en cascada del 10 %, dos ventas de 100 y 150 € antes del impuesto generan cuotas acumuladas de 10 + 15 = 25 €. Si las fases se integran y solo existe la venta de 150 €, la cuota es 15 €. La organización de la producción cambia la carga.",
            "Con IVA al 10 % y derecho pleno a deducir, el primer vendedor ingresa 10 € y el segundo 15 − 10 = 5 €. La suma coincide con la cuota de la empresa integrada. Esta neutralidad facilita aplicar el principio de destino.",
            "En Sociedades, una base o un tipo común afectarían a la localización de beneficios y al reparto de ingresos entre Estados. Sus intereses pueden divergir. La unanimidad que exige el artículo 115 TFUE dificulta el acuerdo.",
            "El Pilar Dos ilustra una vía de coordinación. El Marco Inclusivo de la OCDE y el G20 desarrolló las reglas modelo, la Unión aprobó una directiva y los Estados miembros la incorporaron a su derecho interno.",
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
            { t: "Creer que la Unión Europea fija los tipos del IVA", d: "Cada Estado elige sus tipos dentro del marco común. El general es al menos del 15 %. Existen supuestos que permiten bajar del 5 % reducido ordinario." },
            { t: "Confundir armonización con unificación", d: "La directiva del IVA aproxima legislaciones nacionales y deja opciones a cada Estado dentro de límites comunes." },
            { t: "Suponer que existe un impuesto europeo sobre sociedades", d: "La tributación nacional coexiste con reglas comunes de operaciones transfronterizas, medidas antiabuso y el impuesto complementario de los grandes grupos." },
            { t: "Pensar que el recurso propio del IVA es un impuesto que cobra Bruselas", d: "Se calcula aplicando un porcentaje a una base de IVA armonizada que es una construcción estadística, y lo transfiere cada Estado desde su propia recaudación. La Unión no cobra IVA a ningún contribuyente." },
            { t: "Creer que el tipo mínimo global acaba con la competencia fiscal", d: "Puede reducir el incentivo a bajar tipos y desplazar la competencia hacia subvenciones o créditos fiscales. Su efecto depende del ámbito de aplicación y de cómo se calcule la base del complemento." },
            { t: "Olvidar la exclusión por sustancia al aplicar Pilar Dos", d: "El complemento no se calcula sobre todo el beneficio: se excluye una fracción vinculada a nóminas y activos materiales. Un grupo con actividad real en el territorio soporta menos complemento que una sociedad meramente tenedora, y esa diferencia es deliberada." },
            { t: "Dar por definitivo el régimen del IVA intracomunitario", d: "Sigue siendo formalmente transitorio desde 1993, a la espera de un régimen definitivo que nunca se acordó. De su diseño —entrega exenta y autorrepercusión en destino— nace la posibilidad del fraude carrusel." },
            { t: "Tratar las decisiones sobre ayudas de Estado como armonización fiscal", d: "No lo son: operan por la vía del Derecho de la competencia y atacan ventajas selectivas concedidas a empresas concretas, no el nivel general de imposición de un país. Un tipo bajo aplicable a todos no es una ayuda de Estado." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "El recurso RNB y por qué el presupuesto europeo se calcula sobre una magnitud del SEC",
          texto:
            "La **RNB** se obtiene sumando al PIB el saldo de rentas primarias con el exterior. En la financiación europea aproxima la capacidad de las unidades residentes. Si faltan 100 para cerrar el presupuesto y un país representa el 8 % de la RNB conjunta, su aportación teórica es 8 antes de correcciones. Una revisión de su peso al 8,2 % elevaría esa cifra a 8,2 si no cambia la necesidad de financiación. Una revisión proporcional idéntica en todos los países mantendría las cuotas relativas.",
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
              q: "Con las hipótesis del ejemplo, sin exclusión por sustancia ni complemento nacional, ¿cómo tributan los 10 millones al 6 %?",
              a: "Paga 1.500.000 € en total: 600.000 € en la jurisdicción de la filial y 900.000 € de impuesto complementario que recauda el Estado de la matriz. Si esa jurisdicción subiera su tipo al 15 %, el grupo pagaría exactamente lo mismo y ella se quedaría los 1.500.000 € íntegros.",
            },
            {
              q: "¿Por qué el tipo mínimo global invierte el incentivo a la competencia fiscal?",
              a: "En el ejemplo, la caída del impuesto local se compensa íntegramente en España. El territorio de la filial puede retener esa recaudación con un complemento nacional admisible. El resultado depende de exclusiones y ajustes.",
            },
            {
              q: "¿Por qué ha avanzado más la armonización del IVA que la de Sociedades?",
              a: "La deducción del IVA facilita la neutralidad en la cadena y la tributación en destino. En Sociedades hay intereses nacionales divergentes y la unanimidad dificulta los acuerdos.",
            },
            {
              q: "¿Qué armoniza exactamente la Directiva del IVA y qué deja a cada Estado?",
              a: "Armoniza operaciones, exenciones y localización. Cada Estado elige sus tipos dentro de los límites comunes. El tipo normal mínimo es el 15 % y el reducido ordinario mínimo el 5 %, con excepciones tasadas.",
            },
            {
              q: "¿Por qué el presupuesto europeo usa la Renta Nacional Bruta y no el PIB como regla de reparto?",
              a: "La RNB considera las rentas primarias netas con el exterior y aproxima la capacidad de los residentes. La contribución teórica depende de la participación del país en la RNB conjunta.",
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
              q: "¿Por qué la imposición indirecta está mucho más armonizada que la directa en la Unión Europea?",
              opciones: [
                "Porque las directivas fiscales indirectas se aprueban por mayoría cualificada y las directas por unanimidad",
                "Porque los impuestos directos son competencia exclusiva de los Estados según el Tratado",
                "Porque el IVA facilitó gravar en destino y el acuerdo unánime sobre Sociedades resulta más difícil",
                "Porque recauda más y por tanto interesa más a la Comisión",],
              correcta: 2,
              porque: [
                "Las vías de los artículos 113 y 115 TFUE exigen unanimidad en el Consejo.",
                "Hay directivas de imposición directa, entre ellas la del mínimo global.",
                "La deducción en cadena permite eliminar la acumulación de impuestos que complicaba el comercio entre países.",
                "El criterio del Tratado es la necesidad para el mercado interior, no el volumen de recaudación.",],
            },
            {
              q: "En el ejemplo de inclusión íntegra en la matriz española, sin complemento local, exclusiones ni otros ajustes, la filial tributa al 6 % sobre 10 millones. ¿Qué ocurre?",
              opciones: [
                "Se le aplica una sanción equivalente a la diferencia de tipos",
                "La filial debe rectificar su declaración local y pagar allí el 15 %",
                "El Estado de la matriz cobra la diferencia hasta llegar al 15 %",
                "El grupo queda exento del complemento si la jurisdicción no ha firmado el acuerdo",],
              correcta: 2,
              porque: [
                "No es una sanción sino un impuesto complementario: la conducta no es ilícita, simplemente se recauda la diferencia.",
                "La regla no obliga a la jurisdicción de la filial a nada: actúa sobre la matriz, aunque el territorio puede optar por cobrarlo él.",
                "El Estado de la matriz cobra 900.000 € de impuesto complementario y el grupo paga 1.500.000 € en total. Y la clave es que el grupo pagaría lo mismo si la jurisdicción cobrara el 15 %: solo cambia quién recauda.",
                "El mecanismo funciona precisamente cuando la jurisdicción de la filial no grava lo suficiente, con independencia de lo que haya firmado.",],
            },
            {
              q: "¿Qué es el «recurso propio del IVA» del presupuesto de la Unión?",
              opciones: [
                "Un porcentaje de la recaudación real de IVA que cada Estado ingresa directamente en la Unión",
                "Un porcentaje aplicado a una base de IVA armonizada estadísticamente, que transfiere cada Estado",
                "El importe del fraude de IVA que la Comisión reclama a los Estados",
                "Un IVA europeo que Bruselas cobra a las empresas transfronterizas",],
              correcta: 1,
              porque: [
                "La recaudación neta ajustada sirve de punto de partida para calcular una base armonizada.",
                "Se aplica el 0,30 % a la base armonizada, limitada al 50 % de la RNB.",
                "La brecha del IVA se mide y se publica, pero no constituye ningún recurso propio ni se reclama así.",
                "El recurso consiste en una aportación del Estado miembro.",],
            },
            {
              q: "¿Qué efecto tiene el tipo mínimo global sobre la competencia fiscal entre Estados?",
              opciones: [
                "La intensifica, al fijar un suelo que los países tratan de esquivar bajando otros impuestos",
                "La elimina, porque todos los países pasan a aplicar el mismo tipo efectivo",
                "No la afecta, porque los grupos siguen pudiendo localizar beneficios donde quieran",
                "Puede desplazarla hacia subvenciones, créditos fiscales cualificados y ayudas a la inversión",],
              correcta: 3,
              porque: [
                "El mínimo no obliga a modificar otros impuestos.",
                "Fija un suelo del 15 % para grandes grupos, no un tipo único: por encima sigue habiendo diferencias y otros contribuyentes quedan fuera.",
                "La regla puede neutralizar parte o todo el ahorro de los grupos afectados.",
                "El terreno de juego cambia porque las reglas tratan esos instrumentos de otro modo que una rebaja de tipo.",],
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
            { t: "Tratado de Funcionamiento de la UE, artículos 110 a 115", d: "Los artículos 113 y 115 establecen las vías de aproximación estudiadas y sus requisitos de procedimiento." },
            { t: "Directiva 2006/112/CE del Consejo", d: "Marco armonizado del IVA. Véanse los artículos 96 a 98 sobre tipos y las modificaciones de la Directiva (UE) 2022/542." },
            { t: "Directiva 2022/2523 y el Marco Inclusivo de la OCDE sobre BEPS", d: "La transposición europea del tipo mínimo global y los documentos originales del Pilar Dos, incluidas las reglas de cálculo del tipo efectivo y la exclusión de rentas vinculada a sustancia que el ejemplo simplifica." },
            { t: "Comisión Europea, Taxation Trends in the European Union", d: "Compara estructura impositiva, tipos legales y tipos efectivos entre Estados miembros con metodología homogénea. Es la fuente para ver de un vistazo cuánta divergencia sobrevive a la armonización." },
          ],
        },
      ],
    },
  ],
});
