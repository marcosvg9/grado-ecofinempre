/* Ficha 17.06 — IVA II: deducción, prorrata y regímenes especiales. */

import {ampliarDerecho} from "../../avanzado/derechoFiscal.js";
export default ampliarDerecho({
  codigo: "17.06",
  titulo: "IVA II: deducción, prorrata y regímenes especiales",
  nivel: 3,
  bloque: "Fiscalidad española",
  tiempo: "5 h",
  nucleo:
    "La deducción evita la acumulación de IVA. Una exención limitada puede convertir el IVA soportado en coste. La repercusión económica en el precio depende del mercado.",
  requiere: "17.05 IVA I · 5.11 Contabilidad del IVA",
  abre: "17.10 Armonización fiscal en la UE · 18.06 Financiación autonómica",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El IVA se llama impuesto sobre el **valor añadido** porque en el caso sencillo de tipo único y deducción plena, el saldo equivale al tipo aplicado a la diferencia entre ventas y compras, y eso solo funciona si puede **deducir** lo soportado. La deducción no es un beneficio fiscal ni una concesión: es el mecanismo constitutivo del impuesto. Sin ella, el IVA sería un impuesto en cascada que gravaría más cuantos más eslabones tuviera la cadena de producción, penalizando la especialización y premiando la integración vertical, que es exactamente el defecto del antiguo impuesto sobre el tráfico de empresas al que el IVA vino a sustituir.",
            "El empresario o profesional ha de afectar las adquisiciones a operaciones con derecho a deducir y respetar las exclusiones legales. Puede deducir cuotas anteriores al inicio habitual de las ventas si acredita con elementos objetivos la intención de emprender la actividad y cumple los requisitos. Para ejercer el derecho necesita justificación documental, como una factura ordinaria o una simplificada con los datos adicionales del artículo 7.2 del Reglamento de facturación. Los defectos pueden subsanarse.",
            "**La gran fractura del impuesto está en las exenciones**, y hay que distinguir dos clases que la ley llama igual y que funcionan al revés. Las **exenciones plenas** —exportaciones, entregas intracomunitarias, operaciones asimiladas— no repercuten IVA **pero conservan el derecho a deducir el soportado**. Equivalen a un tipo cero, y su efecto es que el producto sale del país completamente limpio de impuesto español, que es lo que exige el principio de **gravamen en destino**.",
            "Las **exenciones limitadas** incluyen, con requisitos, prestaciones sanitarias, enseñanza y alquiler de vivienda. En general no permiten deducir las cuotas vinculadas a esas operaciones. El proveedor puede absorber el coste o trasladarlo al precio en distinta medida.",
            "Cuando una empresa realiza a la vez operaciones con derecho a deducir y operaciones exentas sin derecho aparece la **prorrata**. La **prorrata general** calcula un porcentaje único —operaciones con derecho sobre el total— y lo aplica al IVA soportado susceptible de deducción en el sector correspondiente, sin mirar en qué se empleó cada compra. Es simple y, precisamente por serlo, imprecisa. La **prorrata especial** deduce al 100 % el soportado en bienes y servicios usados solo en operaciones con derecho, al 0 % el usado solo en exentas, y aplica el porcentaje general únicamente a los **bienes comunes**. Es más exacta y más laboriosa.",
            "La relación entre ambas no es de libre elección. La especial es **opcional**, pero pasa a ser **obligatoria cuando el importe deducible por la prorrata general excede en un diez por ciento o más al que resultaría de la especial**. La lógica de la regla es transparente: la general solo se tolera mientras sea una aproximación razonable, y en cuanto la simplificación empieza a favorecer sistemáticamente al contribuyente, la ley retira el atajo. Conviene además recordar que la prorrata del año se aplica **provisionalmente con el porcentaje del año anterior** y se **regulariza en la última declaración** con el definitivo.",
            "Los **bienes de inversión** tienen una regla propia, y su razón de ser es que duran más de un ejercicio. Deducir según la prorrata del año de compra sería arbitrario si el año siguiente la actividad cambia de mezcla. Por eso la deducción se **regulariza durante cuatro años más** —nueve más en el caso de terrenos y edificaciones—, ajustando cada año la fracción correspondiente si la prorrata definitiva difiere en más de diez puntos de la del año de adquisición. Es el reconocimiento de que un activo duradero no pertenece a un solo ejercicio, la misma idea que sostiene la amortización contable.",
            "El **recargo de equivalencia** evita la liquidación periódica por las operaciones ordinarias de ciertos minoristas. El proveedor les repercute IVA y recargo. El régimen simplificado utiliza módulos y el agrario prevé compensaciones a tanto alzado. En el criterio de caja, cobro y pago determinan devengo y deducción con fecha límite del 31 de diciembre del año siguiente al de la operación. El régimen de bienes usados puede gravar el margen de reventa.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Figura", "¿Repercute?", "¿Deduce el soportado?"],
          filas: [
            { nom: "Operación gravada", sub: "El caso general.", cols: ["Sí", "Sí: el impuesto es neutral para la empresa"] },
            { nom: "Exención plena", sub: "Exportaciones y entregas intracomunitarias.", cols: ["No", "Sí: el bien sale limpio de impuesto"] },
            { nom: "Exención limitada", sub: "Sanidad, educación, financieras, vivienda.", cols: ["No", "No: el soportado se convierte en coste"] },
            { nom: "Operación no sujeta", sub: "Fuera del ámbito del impuesto.", cols: ["No", "Depende de la actividad a la que se afecte"] },
            { nom: "Recargo de equivalencia", sub: "Comercio minorista.", cols: ["Sí, pero no liquida", "No: lo soportado con recargo cierra la cuenta"] },
          ],
          nota: "Las exenciones limitadas y el recargo de equivalencia muestran dos situaciones distintas en las que las cuotas soportadas pueden incorporarse al coste.",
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
            { nom: "Prorrata general", sub: "Se excluyen las operaciones del art. 104. Tres y se redondea el porcentaje a la unidad superior.", cols: ["$p = \\lceil 100 V_{con\\ derecho}/V_{total}\\rceil/100$"] },
            { nom: "Deducción por prorrata general", sub: "No mira el destino de cada compra.", cols: ["$D_g = p \\cdot \\mathrm{IVA}_{sop}$"] },
            { nom: "Deducción por prorrata especial", sub: "Separa exclusivos y comunes.", cols: ["$D_e = S_{100} + p \\cdot S_{com}$"] },
            { nom: "Cuándo es obligatoria la especial", sub: "El atajo se retira si favorece demasiado.", cols: ["$D_g \\geq 1{,}1 \\cdot D_e$"] },
            { nom: "IVA no deducible", sub: "En prorrata general, sobre las cuotas inicialmente computables.", cols: ["$\\mathrm{Coste} = (1-p)\\,\\mathrm{IVA}_{sop}$"] },
            { nom: "Regularización de bienes de inversión", sub: "Para bienes muebles. En terrenos y edificaciones se divide entre diez. R positivo reduce la deducción.", cols: ["$R = \\dfrac{\\mathrm{IVA}_{sop}\\,(p_0 - p_t)}{5}$"] },
          ],
          nota: "La cuarta línea se lee al revés de como parece: la prorrata especial se impone **cuando la general deduce de más**, no cuando deduce de menos. Si la general perjudica al contribuyente, este puede optar por la especial, pero nadie le obliga.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: cuándo la prorrata especial deja de ser opcional",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una entidad realiza **800.000 €** de operaciones con derecho a deducir y **200.000 €** exentas sin derecho. Su prorrata general es, por tanto, del **80 %**. Ha soportado **100.000 €** de IVA, repartidos así: **40.000 €** en bienes usados solo en las operaciones con derecho, **40.000 €** en bienes usados solo en las exentas y **20.000 €** en bienes comunes.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Método", "Cálculo", "IVA deducible"],
          filas: [
            ["Prorrata general", "100.000 × 80 %", "80.000 €"],
            ["Especial: bienes con derecho", "40.000 × 100 %", "40.000 €"],
            ["Especial: bienes exentos", "40.000 × 0 %", "0 €"],
            ["Especial: bienes comunes", "20.000 × 80 %", "16.000 €"],
            { celdas: ["Total por prorrata especial", "40.000 + 0 + 16.000", "56.000 €"], clase: "total" },
            ["Umbral legal", "56.000 × 1,10", "61.600 €"],
            { celdas: ["¿Obligatoria la especial?", "80.000 > 61.600", "Sí"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "**La diferencia de 24.000 €** procede de sumar 32.000 € por compras exclusivas de operaciones exentas y restar 8.000 € de deducción perdida en las afectas solo a operaciones con derecho. El umbral del 10 % incluye la igualdad.",
            "Con la especial quedan **44.000 € no deducibles** que se incorporan al coste de adquisición o al gasto según su naturaleza. El traslado de ese coste al precio depende de las condiciones del mercado.",
            "En otro caso, una máquina entra en servicio el año de compra con 21.000 € de IVA y una deducción del 80 %. Si al año siguiente el porcentaje baja al 60 %, la diferencia supera diez puntos y corresponde minorar ese año la deducción en 21.000 × (0,80 − 0,60) / 5 = **840 €**. Cada ejercicio se compara de nuevo con el porcentaje inicial.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: la clínica dental y el escáner que nadie deduce",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Una clínica dental compra un escáner por 100.000 € más 21.000 € de IVA. Su única actividad —asistencia sanitaria a personas físicas— está **exenta con exención limitada**, así que **no puede deducir ni un euro de esos 21.000 €**. El equipo le ha costado realmente 121.000 €, y sobre esa cifra calculará su amortización, su rentabilidad y el precio de los tratamientos. Una empresa industrial que hubiera comprado el mismo aparato para una actividad gravada lo tendría en balance por 100.000 €.",
            "El IVA no deducible puede favorecer la prestación interna de servicios frente a la contratación externa gravada. Para comparar ambas alternativas hay que incluir todos los costes, también los de los insumos adquiridos para prestar el servicio internamente.",
            "**Si la clínica añade una actividad gravada** —tratamientos estéticos no exentos, venta de productos de higiene bucal—, puede entrar en prorrata si ambas actividades pertenecen al mismo sector de deducción. Y si el escáner se usa para ambas, deja de ser un bien exclusivo y pasa a ser común: podrá deducir el porcentaje que resulte, con regularización durante los cuatro años siguientes si la mezcla varía en más de diez puntos. Aquí es donde la planificación deja de ser teórica: **el momento de la compra respecto del inicio de la actividad gravada cambia la prorrata de referencia y, con ella, miles de euros de deducción.**",
            "Para comparar una exención limitada y un tipo reducido con deducción plena hay que conocer el IVA de las compras y el precio antes de impuestos. La exención puede ser menos ventajosa cuando pesan mucho los insumos gravados.",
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
            { t: "Creer que estar exento es siempre mejor", d: "Con una exención limitada no se repercute IVA pero tampoco se deduce, así que todo el soportado se convierte en coste y puede trasladarse al precio. En muchos sectores, tributar a tipo reducido con derecho a deducir abarata más al consumidor final que la exención." },
            { t: "Confundir exención plena con exención limitada", d: "Las dos se llaman exención y funcionan al revés en lo único que importa. La plena —exportaciones, entregas intracomunitarias— conserva el derecho a deducir y equivale a un tipo cero. La limitada lo suprime y rompe la cadena." },
            { t: "Aplicar la prorrata general cuando la especial es obligatoria", d: "Lo es en cuanto la general permite deducir un 10 % o más por encima de la especial. En el ejemplo, 80.000 frente a 56.000: la general sobrededuce 24.000 € y la ley retira el atajo. La regla mira solo en ese sentido, no en el contrario." },
            { t: "Olvidar la regularización de los bienes de inversión", d: "La deducción del año de compra es provisional durante cuatro años más, o nueve en terrenos y edificaciones. Si la prorrata definitiva se aparta más de diez puntos, hay que ajustar la fracción anual, a favor o en contra." },
            { t: "Deducir sin justificante válido", d: "Un simple recibo de caja no basta. Una factura simplificada puede justificar la deducción si incorpora también NIF y domicilio del destinatario y cuota por separado." },
            { t: "Deducir el 100 % de un vehículo de uso mixto", d: "La ley presume una afectación del 50 % en los turismos, y elevarla exige prueba. Alegar que se usa siempre para trabajar no basta: hay que acreditarlo, y la carga recae sobre quien deduce." },
            { t: "Deducir atenciones a clientes o gastos de representación", d: "Con las excepciones del artículo 96, están excluidos, igual que joyas y espectáculos, aunque sean gastos reales de la actividad y deducibles en el Impuesto sobre Sociedades. Que un gasto sea deducible en un impuesto no dice nada sobre el otro." },
            { t: "Dar la prorrata del año por definitiva desde enero", d: "Durante el ejercicio se aplica provisionalmente el porcentaje del año anterior, y en la última declaración se regulariza con el definitivo. Presupuestar con el provisional produce sorpresas en la liquidación del cuarto trimestre." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "Por qué el SEC registra el IVA no deducible en el consumo intermedio",
          texto:
            "El SEC incluye el IVA no deducible en el precio de adquisición. Según el destino, afectará al consumo intermedio o a la formación bruta de capital fijo. En esta última se registran 121.000 € por el escáner de la clínica y 100.000 € por el mismo equipo en una industria con deducción plena.",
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
              q: "Operaciones con derecho 800.000 € y exentas 200.000 €, con 100.000 € de IVA soportado del que 40.000 € son exclusivos de las operaciones con derecho, 40.000 € de las exentas y 20.000 € comunes. ¿Qué prorrata procede?",
              a: "La especial, obligatoriamente. La general deduciría 80.000 € y la especial 40.000 + 0 + 16.000 = 56.000 €. Como 80.000 supera 56.000 × 1,10 = 61.600, la general sobrededuce más del 10 % y la ley impone la especial.",
            },
            {
              q: "¿Por qué una exención limitada puede encarecer un servicio en lugar de abaratarlo?",
              a: "Porque suprime el derecho a deducir: todo el IVA soportado en compras e inversiones se convierte en coste y puede trasladarse al precio, sin aparecer en la factura. En sectores intensivos en compras, tributar a tipo reducido con derecho pleno a deducir podría resultar más barato para el consumidor final.",
            },
            {
              q: "Una máquina puesta en servicio en el año de compra con 21.000 € de IVA soportado se dedujo al 80 %. Al año siguiente la prorrata definitiva baja al 60 %. ¿Qué procede?",
              a: "Regularizar, porque la variación supera diez puntos. El ajuste anual es (21.000 × 0,80 − 21.000 × 0,60) / 5 = 840 € menos de deducción ese año. Se vuelve a calcular en cada ejercicio del período de regularización.",
            },
            {
              q: "¿Qué distingue a una exención plena de una limitada?",
              a: "La deducción evita la acumulación de IVA. Una exención limitada puede convertir el IVA soportado en coste. La repercusión económica en el precio depende del mercado.",
            },
            {
              q: "¿Por qué el escáner de una clínica dental aparece en las estadísticas por 121.000 € y el de una industria por 100.000 €?",
              a: "Porque el SEC incluye el IVA no deducible en el valor de la formación bruta de capital fijo de quien lo soporta, y la clínica no puede deducirlo por realizar operaciones exentas sin derecho. Es la razón de que la inversión de los sectores exentos sea mayor a precios de adquisición frente a la de los gravados para el mismo equipo físico.",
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
              q: "¿Qué caracteriza a una exención limitada frente a una plena?",
              opciones: [
                "Que solo se aplica a una parte del importe de la operación",
                "Que suprime el derecho a deducir el IVA soportado, convirtiéndolo en coste",
                "Que exige repercutir el impuesto a un tipo reducido en lugar de al general",
                "Que obliga a solicitar autorización previa a la Administración",],
              correcta: 1,
              porque: [
                "No es una cuestión de importe: la exención alcanza a toda la operación en ambos casos.",
                "Por eso el impuesto acaba escondido en el precio de la sanidad, la educación o los seguros.",
                "No se repercute nada: si se repercutiera a tipo reducido, la operación estaría gravada y conservaría la deducción.",
                "Las exenciones operan por ley cuando concurren sus requisitos, sin autorización previa.",],
            },
            {
              q: "La prorrata general permite deducir 80.000 € y la especial 56.000 €. ¿Qué debe hacer el sujeto pasivo?",
              opciones: [
                "Aplicar la especial, porque la general excede en más de un 10 % a la especial",
                "Aplicar la general, que es el régimen por defecto salvo renuncia expresa",
                "Elegir libremente, ya que ambas son métodos legalmente admitidos",
                "Aplicar la media de las dos, que es el criterio que fija la ley",],
              correcta: 0,
              porque: [
                "El umbral es 56.000 × 1,10 = 61.600, y 80.000 lo supera: la ley retira el atajo cuando sobrededuce.",
                "Es el régimen por defecto, pero deja de serlo justamente en el supuesto que describe el enunciado.",
                "La opción existe solo mientras la general no sobrededuzca en un 10 % o más.",
                "No hay ninguna media: se aplica un método o el otro, según la regla del 10 %.",],
            },
            {
              q: "Un bien de inversión se dedujo con una prorrata del 80 % y al año siguiente la definitiva es del 60 %. ¿Qué ocurre?",
              opciones: [
                "Nada: la deducción del año de compra es definitiva",
                "Se regulariza una fracción anual durante el periodo de cinco años, o diez en inmuebles",
                "Se recalcula íntegramente la deducción y se devuelve la diferencia de una sola vez",
                "Se pierde el derecho a deducir por haber cambiado la afectación del bien",],
              correcta: 1,
              porque: [
                "Solo lo es si la prorrata definitiva no se aparta más de diez puntos de la del año de adquisición.",
                "Un activo duradero no pertenece a un solo ejercicio, y la regularización reparte la corrección a lo largo de su vida fiscal.",
                "El ajuste de golpe procede en supuestos de transmisión del bien, no en la variación ordinaria de la prorrata.",
                "El derecho no se pierde: se ajusta al uso real, y el ajuste puede ser a favor o en contra.",],
            },
            {
              q: "Un autónomo en régimen general, con pleno derecho a deducción, conserva recibos de gasóleo sin datos fiscales, una factura por invitar a un cliente y una factura por un turismo ordinario afecto parcialmente a su actividad. ¿Qué puede deducir sin acreditar un porcentaje de uso superior al presumido?",
              opciones: [
                "Solo el vehículo, al 50 % salvo prueba en contrario",
                "Todo, porque los tres son gastos reales de la actividad",
                "Los tiques y el vehículo al 100 %, pero no la comida con el cliente",
                "Nada de los tres, por tratarse de gastos personales",],
              correcta: 0,
              porque: [
                "Nada con tiques, nada de la atención al cliente, y el vehículo al 50 % salvo prueba en contrario. Las tres reglas actúan por vías distintas: forma, exclusión expresa y presunción de afectación con carga de la prueba.",
                "La realidad del gasto no suple la condición formal ni las exclusiones expresas de la ley.",
                "El tique no da derecho a deducir y el turismo tiene una presunción legal de afectación del 50 %.",
                "El gasoil y el vehículo sí son de la actividad: el problema es formal y de grado de afectación, no de naturaleza.",],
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
            { t: "Ley 37/1992 del IVA, títulos VIII y IX", d: "Requisitos de la deducción en los artículos 92 a 100, prorrata en los 102 a 106 y regularización de bienes de inversión en los 107 a 110. Los regímenes especiales, en el título IX." },
            { t: "PGC, grupo 47 y cuenta 472", d: "El otro lado del mismo problema: cómo se contabiliza el IVA soportado no deducible como mayor valor del bien o como gasto. Es el contenido de la ficha 5.11 y lo que hace que el escáner figure en balance por 121.000 €." },
            { t: "Ebrill, Keen, Bodin y Summers, The Modern VAT", d: "El estudio de referencia del FMI sobre el diseño del impuesto. El capítulo sobre exenciones desarrolla con datos por qué una exención limitada puede resultar más cara para el consumidor que un tipo reducido." },
            { t: "Comisión Europea, VAT Gap Report", d: "Mide anualmente la diferencia entre la recaudación teórica y la real de cada Estado miembro. La brecha puede reflejar fraude, insolvencias y errores, sin identificar por sí sola el peso de cada causa." },
          ],
        },
      ],
    },
  ],
});
