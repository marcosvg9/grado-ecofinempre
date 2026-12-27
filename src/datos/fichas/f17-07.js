/* Ficha 17.07 — Impuesto sobre la Renta de no Residentes. */

import {ampliarDerecho} from "../../avanzado/derechoFiscal.js";
export default ampliarDerecho({
  codigo: "17.07",
  titulo: "Impuesto sobre la Renta de no Residentes",
  nivel: 3,
  bloque: "Fiscalidad española",
  tiempo: "5 h",
  nucleo:
    "La residencia fiscal determina el alcance del gravamen. El convenio aplicable distribuye potestades y prevé mecanismos para corregir la doble imposición. Las retenciones superiores al límite convencional se reclaman en origen.",
  requiere: "17.02 IRPF I · 17.04 Impuesto sobre Sociedades",
  abre: "17.10 Armonización fiscal en la UE",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Todo sistema fiscal tiene que responder a una pregunta previa a cualquier otra: **¿sobre qué renta manda este Estado?** Las dos respuestas posibles se combinan en casi todos los países. El **criterio de residencia** somete al residente por su **renta mundial**, la obtenga donde la obtenga. El **criterio de la fuente** somete al no residente solo por lo que obtiene **en el territorio**. El IRPF aplica el primero, el Impuesto sobre la Renta de no Residentes aplica el segundo, y entre los dos cubren a cualquier persona que tenga algo que ver con España.",
            "Como todos los países hacen lo mismo, puede aparecer **doble imposición internacional**: la misma renta es mundial para el país de residencia y de fuente para el país donde se genera. No es un fallo, es la consecuencia aritmética de que dos soberanías apliquen a la vez criterios distintos. Todo el derecho fiscal internacional es el intento de resolver ese solapamiento, y sus dos herramientas son los **convenios de doble imposición** y los **métodos unilaterales de corrección**.",
            "**Ser residente en España** se determina por dos criterios alternativos y una presunción refutable. La **permanencia** de más de 183 días en el año natural, computando las **ausencias esporádicas** salvo que se acredite residencia fiscal en otro país con un certificado de sus autoridades. El **núcleo principal de intereses económicos**, directa o indirectamente. Y una **presunción** que admite prueba en contrario: que residan habitualmente en España el cónyuge no separado y los hijos menores dependientes. Además, una persona de nacionalidad española que acredite su nueva residencia en una **jurisdicción no cooperativa** sigue tributando como residente el año del cambio y los cuatro siguientes.",
            "Dos precisiones que se pasan por alto y son decisivas. La primera: **la residencia no se parte**. El período impositivo es el año natural y se es residente o no residente **todo el año**, sin prorrateo, salvo el caso de fallecimiento. Quien se traslada en septiembre no es medio residente: es residente por el año entero, o no lo es en absoluto. La segunda: **la nacionalidad por sí sola no determina la residencia ordinaria**. Un español puede ser no residente y un extranjero puede ser residente desde su primer año.",
            "Determinado que alguien es no residente, el IRNR se bifurca en dos regímenes tan distintos que casi son dos impuestos. Con **establecimiento permanente** —una sede de dirección, una sucursal, una obra de construcción de más de seis meses según el art. 13 TRLIRNR, salvo convenio aplicable, un agente dependiente con poderes— se tributa **por la renta neta**, con las reglas del Impuesto sobre Sociedades: ingresos menos gastos, al tipo general. Sin establecimiento permanente, y salvo reglas especiales, se tributa **operación por operación, sobre el importe íntegro y sin deducir gastos**, con retención cuando proceda.",
            "El artículo 24.6 TRLIRNR permite a residentes en la UE y en Estados del EEE con intercambio efectivo de información deducir gastos directamente relacionados con la renta obtenida en España si prueban su vínculo económico directo e indisociable. El tipo general para esos residentes es del 19 %, frente al 24 % ordinario. Hay tipos específicos y exenciones.",
            "Los **convenios de doble imposición** —España tiene cerca de un centenar, casi todos siguiendo el modelo de la OCDE— hacen dos cosas y **ninguna de ellas es crear impuestos**. Primero, **reparten la potestad**: hay rentas que solo puede gravar el Estado de residencia y otras que pueden gravar los dos. Segundo, cuando ambos pueden, **limitan el tipo que puede aplicar el Estado de la fuente**: típicamente un 5 % o un 15 % en dividendos, un 10 % en intereses, cero o poco en cánones. Un convenio nunca hace que se pague más de lo que dice la ley interna; solo puede rebajar.",
            "Queda entonces la corrección del residuo, que corresponde al **Estado de residencia** y admite dos métodos. La **exención** deja fuera la renta ya gravada en el extranjero. La **imputación** —el sistema español— incluye la renta mundial, calcula la cuota y después deduce el impuesto pagado fuera, pero **con un límite: nunca más de lo que esa renta habría pagado en España**. Ese límite es la clave práctica de la ficha, porque significa que **el exceso de retención extranjera no lo devuelve España**: solo puede reclamarse al país que lo retuvo, con su procedimiento, sus plazos y su idioma.",
            "El art. 93 LIRPF permite a determinados desplazados optar por reglas del IRNR con especialidades, conservando la condición de contribuyente del IRPF durante el año de adquisición de la residencia y los cinco siguientes. Se consideran obtenidos en España todos los rendimientos del trabajo del régimen y se aplican escalas específicas.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Situación", "Qué se grava", "Cómo"],
          filas: [
            { nom: "Residente", sub: "Más de 183 días, intereses económicos o presunción familiar.", cols: ["Renta mundial", "IRPF, con deducción por doble imposición limitada"] },
            { nom: "No residente con EP", sub: "Sucursal, obra larga, agente dependiente.", cols: ["Renta del establecimiento", "Renta neta, reglas del Impuesto sobre Sociedades"] },
            { nom: "No residente sin EP", sub: "El régimen general del IRNR.", cols: ["Cada renta obtenida en España", "Importe íntegro, sin gastos, por retención"] },
            { nom: "No residente UE o EEE", sub: "EEE con intercambio efectivo de información.", cols: ["Igual que el anterior", "Con gastos directos deducibles y tipo menor"] },
            { nom: "Impatriado", sub: "Residente que opta por el régimen especial.", cols: ["Reglas especiales de localización", "IRPF con reglas del IRNR"] },
          ],
          nota: "El tipo general y la base pueden variar con la residencia. Hay que comprobar además la naturaleza de la renta y los convenios aplicables.",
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
            { nom: "Impuesto en la fuente", sub: "Con el tope que fije el convenio.", cols: ["$T_f = \\min(t_f,\\ t_{convenio}) \\cdot R$"] },
            { nom: "Cuota teórica en residencia", sub: "Lo que esa renta pagaría en España.", cols: ["$T_e = t_e \\cdot R$"] },
            { nom: "Deducción por doble imposición", sub: "El menor de los dos: es un tope, no un reembolso.", cols: ["$D = \\min(T_f,\\ T_e)$"] },
            { nom: "Carga total soportada", sub: "El máximo de los dos tipos, no la suma.", cols: ["$T = T_f + \\max(0,\\ T_e - T_f)$"] },
            { nom: "Exceso no recuperable en España", sub: "R es renta bruta y H la retención efectiva.", cols: ["$E = \\max(0,\\ H - T_f)$"] },
            { nom: "No residente sin EP", sub: "Sobre el íntegro, sin restar costes.", cols: ["$T = t \\cdot I$, frente a $t \\cdot (I - G)$ con EP"] },
          ],
          nota: "Se supone que la retención H se ajusta finalmente al impuesto permitido en origen. La carga antes de recuperar el exceso asciende a H + Tₑ − D. En el IRPF, el art. 80 limita la deducción por el tipo medio efectivo que corresponda a la base gravada en el extranjero.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: el convenio no devuelve nada por sí solo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un contribuyente del IRPF recibe **10.000 € de dividendos** como único ingreso del ahorro. El mínimo se agotó en la base general y no hay más ajustes. La cuota española es 6.000 × 19 % + 4.000 × 21 % = **1.980 €**. El convenio limita el impuesto en origen al 15 %. Se compara retener ese 15 % con aplicar el 30 % interno por falta de acreditación.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Concepto", "Con el convenio (15 %)", "Sin acreditarlo (30 %)"],
          filas: [
            ["Retención en el país de la fuente", "1.500 €", "3.000 €"],
            ["Cuota teórica española (19,8 %)", "1.980 €", "1.980 €"],
            ["Deducción por doble imposición", "1.500 €", "1.500 €"],
            ["Cuota a ingresar en España", "480 €", "480 €"],
            { celdas: ["Carga antes del reintegro", "1.980 € (19,8 %)", "3.480 € (34,8 %)"], clase: "total" },
            ["Exceso no recuperable en España", "0 €", "1.500 €"],
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "**En la columna de la izquierda el sistema funciona exactamente como está diseñado**: la carga total es el 19,8 %, que es el tipo español, repartido entre 1.500 € que se queda el país de la fuente y 480 € que se queda España. La doble imposición ha desaparecido por completo, y ni un euro se ha pagado dos veces.",
            "La retención de 3.000 € supera en 1.500 € el límite convencional. Solo 1.500 € son acreditables en España. Se mantienen los 480 € de cuota española y se reclaman los otros 1.500 € al país de origen. Si se recuperan, el coste final vuelve a 1.980 €.",
            "**La lección práctica no es fiscal sino administrativa**: el valor de un convenio se materializa mediante un **certificado de residencia fiscal** entregado al pagador **antes** de que retenga. Después es igual de válido y muchísimo más caro de hacer valer. Es un caso ejemplar del principio general de la ficha 17.04: en fiscalidad casi nada se pierde por falta de derecho y casi todo se pierde por falta de prueba a tiempo.",
            "**El segundo cálculo de la ficha compara los dos regímenes del no residente.** Una empresa extracomunitaria de fuera del EEE, sin convenio ni exención, obtiene rentas sujetas a la regla general y factura 100.000 € en España con 70.000 € de gastos. **Sin establecimiento permanente**, tributa sobre el íntegro al 24 %: **24.000 €**, que son cuatro quintas partes de su beneficio real de 30.000 €. **Con establecimiento permanente**, tributa sobre los 30.000 € de renta neta al 25 %: **7.500 €**. Sin EP la cuota es **3,2 veces la calculada con EP** por la misma actividad. Ahí está la razón de que el concepto de establecimiento permanente genere más litigios que casi ningún otro del sistema.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: el traslado de septiembre",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Un ingeniero acepta un puesto en Dubái y se muda el **15 de septiembre**. Vende su coche, alquila su piso de Madrid y se da de baja en el padrón. En junio del año siguiente presenta declaración solo por lo cobrado hasta septiembre, convencido de que el resto ya no es asunto de España. Dos años después recibe una comprobación por **la renta de todo el año, incluida la percibida en los Emiratos**.",
            "Si permaneció en España los primeros 258 días de un año no bisiesto y el convenio no altera su residencia, el IRPF alcanza el año completo. Para cuantificarlo habría que analizar también posibles exenciones por trabajos en el extranjero y la deducción por doble imposición.",
            "El año siguiente se analiza por separado. Una mudanza estable no es una ausencia esporádica por el mero hecho de faltar un certificado. Hay que examinar también dónde se encuentra el núcleo principal de sus intereses económicos.",
            "**Y hay un tercer nivel**, el que decide los casos reales: si en un supuesto genérico ambos Estados lo consideran residente según el convenio aplicable, se acude a las **reglas de desempate del convenio** —vivienda permanente disponible, centro de intereses vitales, morada habitual, nacionalidad y, en último término, acuerdo amistoso entre las Administraciones—, aplicadas en ese orden y no en bloque. Pero eso solo funciona **si hay convenio**. La conclusión práctica es que un traslado internacional se planifica mirando el calendario, la fecha del certificado y el texto del convenio, y que **irse en enero y en septiembre no son la misma operación**.",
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
            { t: "Creer que la residencia se prorratea por meses", d: "El período impositivo es el año natural y no se fracciona salvo por fallecimiento. Quien se traslada a mitad de año es residente por el año entero si supera los 183 días, y tributa aquí también por lo ganado después de irse." },
            { t: "Confundir nacionalidad con residencia fiscal", d: "Son cosas independientes. Un español puede ser no residente desde el primer día y un extranjero puede ser residente en su primer año. Solo Estados Unidos y algún país más gravan por nacionalidad, y España no es uno de ellos." },
            { t: "Suponer que el convenio se aplica solo por existir", d: "Se aplica si se acredita la residencia fiscal ante el pagador antes de la retención, con certificado de las autoridades del otro Estado. Sin ese papel el pagador aplica su tipo interno, y recuperar el exceso exige un procedimiento en el país de la fuente." },
            { t: "Creer que España devuelve lo retenido de más en el extranjero", d: "La deducción por doble imposición se topa en lo que esa renta habría pagado en España. En el ejemplo, 1.500 € quedan fuera de la deducción y solo se recuperan reclamándolos allí donde se retuvieron." },
            { t: "Pensar que un convenio puede aumentar la tributación", d: "Los convenios reparten potestad y ponen techos: nunca crean un gravamen que la ley interna no prevea ni elevan el que prevé. Si el resultado del convenio es peor que el de la ley interna, se aplica la ley interna." },
            { t: "Dar por bueno que un certificado de empadronamiento acredita la residencia fiscal", d: "No la acredita ni en un sentido ni en el otro. Lo que cuenta es el certificado de residencia fiscal emitido por la Administración tributaria del Estado correspondiente, y a efectos de convenio debe decir expresamente que lo es a efectos del convenio." },
            { t: "Tratar igual al no residente comunitario y al de un tercer país", d: "El residente en la Unión Europea o el Espacio Económico Europeo con intercambio efectivo de información puede deducir gastos directamente relacionados y aplica un tipo menor. No es una concesión graciable: viene impuesto por la jurisprudencia del Tribunal de Justicia sobre libertades fundamentales." },
            { t: "Ignorar la cuarentena de los paraísos fiscales", d: "Una persona de nacionalidad española que acredita su nueva residencia en una jurisdicción no cooperativa sigue tributando como residente en España el año del cambio y los cuatro siguientes. Es una regla antielusión que convierte el traslado en una decisión de cinco años, no de uno." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "Residencia fiscal y residencia económica",
          texto:
            "La RNB equivale al PIB más el saldo de rentas primarias frente al exterior. Incluye remuneraciones, rentas de la propiedad e impuestos netos sobre producción e importaciones con el exterior. La residencia SEC depende del centro de interés económico predominante y no coincide necesariamente con la residencia tributaria.",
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
              q: "Un residente cobra 10.000 € de dividendos extranjeros con retención en origen del 15 %, y en España su tipo medio efectivo es del 19,8 %. ¿Cuánto paga aquí y cuál es su carga total?",
              a: "Paga 480 € en España y soporta 1.980 € en total, el 19,8 %. La deducción es el menor entre lo pagado fuera (1.500) y la cuota teórica española (1.980): 1.500. La carga total con el método de imputación es el mayor de los dos tipos, no su suma.",
            },
            {
              q: "En ese mismo caso, si el país de la fuente retiene el 30 % por no habérsele acreditado la residencia, ¿qué ocurre?",
              a: "Retiene 3.000 €. España admite 1.500 € y exige 480 €. Se reclaman en origen 1.500 € para volver a la carga definitiva de 1.980 €.",
            },
            {
              q: "Sin conflicto convencional, alguien que lleva 258 días en España se traslada al extranjero el 15 de septiembre. ¿Cómo tributa ese año?",
              a: "Como residente por el año completo, incluida la renta obtenida después del traslado, porque ha permanecido 258 días y la residencia no se prorratea. Solo se fracciona el período impositivo en caso de fallecimiento.",
            },
            {
              q: "Una empresa extracomunitaria de fuera del EEE, sin convenio ni exención, obtiene rentas sujetas a la regla general y factura 100.000 € en España con 70.000 € de gastos. ¿Cuánto tributa con y sin establecimiento permanente?",
              a: "Sin EP, el 24 % sobre el importe íntegro: 24.000 €, sin deducir gastos. Con EP, el 25 % sobre la renta neta de 30.000 €: 7.500 €. La carga es 3,2 veces mayor sin establecimiento, y por eso ese concepto concentra tantos litigios.",
            },
            {
              q: "¿Por qué el PIB de Irlanda supera tanto a su Renta Nacional Bruta?",
              a: "Porque el PIB mide la producción dentro del territorio y la RNB la renta de las unidades residentes. Los beneficios de multinacionales producidos en Irlanda se atribuyen a residentes de otros países y salen como rentas primarias, que reducen la RNB respecto del PIB.",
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
              q: "Una persona permanece 258 días en España y se traslada al extranjero el 15 de septiembre. ¿Cómo tributa ese año?",
              opciones: [
                "Como residente hasta septiembre y como no residente el resto del año",
                "Como no residente, porque al 31 de diciembre ya vivía fuera",
                "Como residente por el año completo, incluida la renta obtenida tras el traslado",
                "A su elección, comunicando la fecha de traslado a la Administración",],
              correcta: 2,
              porque: [
                "El período impositivo no se fracciona: solo se parte en caso de fallecimiento.",
                "La residencia no se determina por la situación a fin de año sino por los días y los demás criterios del período.",
                "Supera los 183 días, y la residencia es una condición de todo o nada para el año natural entero.",
                "No hay opción: los criterios de residencia son reglas imperativas, no una elección del contribuyente.",],
            },
            {
              q: "Un dividendo extranjero de 10.000 € sufre una retención del 30 % en origen con límite convencional del 15 % y tipo medio español del 19,8 %. ¿Qué pasa con la diferencia?",
              opciones: [
                "España deduce los 3.000 € íntegros y devuelve el exceso sobre la cuota",
                "El convenio obliga automáticamente al país de la fuente a devolverlo",
                "Se compensa con otras rentas del ahorro de los cuatro ejercicios siguientes",
                "Se deducen 1.500 € y el resto se reclama en el país de origen",],
              correcta: 3,
              porque: [
                "La deducción nunca excede de lo que esa renta habría pagado en España: ese es el límite del método de imputación.",
                "El convenio fija el techo, pero la devolución de lo retenido de más exige un procedimiento a instancia del interesado.",
                "El exceso de impuesto extranjero no genera un crédito compensable en ejercicios posteriores.",
                "El convenio limita la imposición en origen a 1.500 €. Se reclaman allí los 1.500 € restantes. La cuota española tras la deducción es de 480 €.",],
            },
            {
              q: "En el supuesto empresarial de la ficha, ¿cuál es la diferencia entre tributar con y sin establecimiento permanente?",
              opciones: [
                "Con establecimiento se tributa en el país de residencia y sin él en el de la fuente",
                "Con establecimiento solo tributan las rentas empresariales y sin él únicamente las del capital",
                "Con establecimiento se tributa por la renta neta; sin él, sobre el importe íntegro y sin deducir gastos",
                "Sin establecimiento el tipo es siempre superior al general de Sociedades",],
              correcta: 2,
              porque: [
                "En ambos casos tributa el Estado de la fuente; lo que cambia es la base sobre la que lo hace.",
                "Ambos regímenes alcanzan a rentas de distinta naturaleza; el criterio que los separa es la existencia de una base fija de negocio.",
                "En el ejemplo, 7.500 € frente a 24.000 € por la misma actividad: de ahí que el concepto genere tantos litigios.",
                "El tipo sin establecimiento es cercano al general, y para residentes en la Unión es incluso menor: el problema es la base, no el tipo.",],
            },
            {
              q: "¿Qué hace exactamente un convenio de doble imposición?",
              opciones: [
                "Crea un impuesto común aplicable en los dos Estados firmantes",
                "Exime de tributación en el Estado de la fuente a todos los no residentes",
                "Obliga a repartir la recaudación entre las dos Administraciones al 50 %",
                "Reparte la potestad de gravar y limita el tipo que puede aplicar el Estado de la fuente",],
              correcta: 3,
              porque: [
                "Un convenio nunca crea gravámenes: solo puede rebajar o excluir los que ya prevé cada ley interna.",
                "Hay rentas que el Estado de la fuente sigue pudiendo gravar; lo que el convenio hace es ponerles un techo.",
                "No hay reparto de recaudación entre Administraciones: cada una cobra lo que le corresponde según el reparto de potestad.",
                "Y si el resultado del convenio fuera peor que el de la ley interna, se aplicaría la ley interna.",],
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
            { t: "RDLeg 5/2004, texto refundido de la Ley del IRNR", d: "Rentas obtenidas en territorio español en el artículo 13, definición del establecimiento permanente en el 13 y rentas imputables en el 16 y tributación sin establecimiento en los artículos 24 a 33, incluido el régimen especial de residentes en la Unión Europea." },
            { t: "Ley 35/2006 del IRPF, artículos 9 y 10", d: "Los criterios de residencia en dos artículos muy breves que conviene leer literalmente: los 183 días con ausencias esporádicas, el núcleo de intereses económicos y la presunción familiar." },
            { t: "Modelo de Convenio Tributario de la OCDE y sus Comentarios", d: "Casi todos los convenios españoles siguen su articulado. Los Comentarios al artículo 4 sobre las reglas de desempate de residencia y al artículo 5 sobre establecimiento permanente son la fuente que de verdad decide los casos." },
            { t: "Agencia Tributaria, formularios 210 y certificados de residencia", d: "La parte procedimental, que es donde se pierde el dinero: qué modelo se presenta, con qué plazo y qué documentación acredita la residencia a efectos de convenio." },
          ],
        },
      ],
    },
  ],
});
