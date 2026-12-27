/* Ficha 12.01 — Unidades institucionales, residencia y sectorización. */

import {ampliarSEC} from "../../avanzado/sec.js";
export default ampliarSEC({
  codigo: "12.01",
  titulo: "Unidades institucionales, residencia y sectorización",
  nivel: 3,
  bloque: "Cuentas de los sectores institucionales",
  tiempo: "4 h",
  nucleo:
    "La residencia delimita la economía. Para sectorizar una unidad hay que identificar su actividad, quién la controla y cómo vende. En determinados productores, el SEC añade una prueba plurianual de cobertura de costes.",
  requiere: "10.06 SEC 2010: sectores y secuencia de cuentas",
  abre: "12.02 La cuenta de producción · 12.10 El resto del mundo · 10.06 SEC 2010",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El SEC 2010 empieza por donde hay que empezar: **definiendo la unidad que va a llevar cuentas**. Una **unidad institucional** es un centro de decisión económica que goza de **autonomía de decisión** en el ejercicio de su función principal y dispone de un **conjunto completo de cuentas**, o podría elaborarlo si se le exigiera. Las dos condiciones importan: sin autonomía no hay decisiones propias que registrar, y sin contabilidad no hay nada que consolidar.",
            "**Hay una excepción deliberada y conviene fijarla desde el principio: los hogares.** Un hogar no lleva contabilidad y aun así **se considera siempre unidad institucional**, porque el sistema no puede prescindir de él. El SEC lo resuelve declarando que los hogares gozan siempre de autonomía de decisión en su función principal aunque no dispongan de un conjunto completo de cuentas. Es una convención necesaria, y es la respuesta a una pregunta de examen clásica.",
            "**La otra figura que hay que conocer es la cuasisociedad.** Una entidad sin personalidad jurídica propia pero que lleva un conjunto completo de cuentas y se comporta con autonomía frente a su propietario **se trata como si fuera una sociedad**, y se separa contablemente de él. El caso típico es la sucursal de una empresa extranjera que opera de forma estable en el país. La consecuencia práctica es grande: **si un negocio se trata como cuasisociedad sale del sector hogares y entra en sociedades**, con lo que su renta deja de ser renta mixta y pasa a ser excedente de explotación y, cuando se retiran beneficios, rentas de cuasisociedades (D.422).",
            "**El primer criterio de clasificación es la residencia, y no es la nacionalidad.** Una unidad es residente cuando tiene su **centro de interés económico predominante** en el territorio económico del país, es decir, cuando desarrolla actividades económicas de forma duradera —el SEC toma como referencia un año— desde una ubicación dentro de él. De ahí se sigue algo que confunde a mucha gente: **la filial española de una empresa alemana es residente en España**, y una empresa de capital español que produce en Francia es no residente. El criterio es dónde se produce, no de quién es el capital.",
            "**El segundo criterio, y el más consecuente, distingue productores de mercado de productores de no mercado.** La producción es de **no mercado** cuando se suministra gratuitamente o a **precios económicamente no significativos**, entendiendo por significativos aquellos que influyen de verdad en la cantidad que el productor ofrece y en la que el comprador demanda. Como ese criterio es cualitativo y hay que aplicarlo a miles de entidades, el SEC añade una prueba cuantitativa: la **regla del 50 %**. Cuando la prueba es aplicable, se exige que el productor **cubra con sus ventas al menos la mitad de sus costes de producción, de forma continuada a lo largo de varios años**.",
            "**Control y mercado son dimensiones distintas.** El control es la capacidad de fijar la política general. Una unidad pública no financiera de mercado se integra normalmente en S.11, y una de no mercado en S.13. Hay que examinar también los compradores y la competencia efectiva. Superar la prueba numérica por sí solo no garantiza salir de S.13. En la deuda del procedimiento de déficit excesivo (PDE) solo computan el efectivo y los depósitos, los valores representativos de deuda y los préstamos de S.13, por su nominal y tras consolidar posiciones internas.",
            "**Esquema de sectores.** Producen bienes y servicios **no financieros** para el mercado: sociedades no financieras, **S.11**. Producen servicios **financieros** para el mercado: instituciones financieras, **S.12**. Son productores **públicos** de no mercado: administraciones públicas, **S.13**. Son individuos, consumidores y empresarios individuales salvo cuasisociedades: hogares, **S.14**. Son productores **privados** de no mercado al servicio de los hogares: **S.15**. Y todo lo no residente que opere con residentes forma el **S.2**, que como verá la ficha 12.10 no es un sector propiamente dicho sino la pieza que cierra el sistema.",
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
            { nom: "Unidad institucional", sub: "Las dos condiciones, salvo los hogares.", cols: ["autonomía de decisión + conjunto completo de cuentas"] },
            { nom: "Excepción de los hogares", sub: "Convención necesaria del sistema.", cols: ["siempre unidad, aunque no lleven cuentas"] },
            { nom: "Cuasisociedad", sub: "Se separa contablemente de su propietario.", cols: ["sin personalidad jurídica, con cuentas completas y autonomía"] },
            { nom: "Residencia", sub: "Territorio, no nacionalidad.", cols: ["centro de interés económico predominante (un año como referencia)"] },
            { nom: "Precio económicamente significativo", sub: "Criterio cualitativo del SEC.", cols: ["influye en la oferta y en la demanda"] },
            { nom: "Regla del 50 %", sub: "Prueba cuantitativa, con exigencia de continuidad.", cols: ["$\\dfrac{\\text{ventas}}{\\text{costes de producción}} \\geq 50\\ \\%$ varios años"] },
            { nom: "Control", sub: "Decide si una sociedad de mercado es pública.", cols: ["capacidad de definir la política general"] },
            { nom: "Los cinco sectores residentes", sub: "Más el S.2, que cierra el sistema.", cols: ["S.11 · S.12 · S.13 · S.14 · S.15"] },
          ],
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: aplicar la regla del 50 %",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Seis unidades institucionales ficticias, con cifras anuales en millones representativas de varios ejercicios. Suponemos que procede aplicar la prueba, que los productores que la superan compiten a precios significativos y que, salvo la asociación privada sin fines de lucro al servicio de hogares, todos están bajo control público. Los importes se han ajustado según el SEC.",
          ],
        },
        {
          tipo: "grafico",
          alto: 380,
          ejes: { x: "Entidad", y: "Cobertura %" },
          dominio: { x: [0, 6], y: [0, 100] },
          marcasX: [],
          marcasY: [0, 25, 50, 75, 100],
          areas: [
            { puntos: [[0.15, 0], [0.15, 15], [0.85, 15], [0.85, 0]], color: "alerta" },
            { puntos: [[1.15, 0], [1.15, 6], [1.85, 6], [1.85, 0]], color: "n4" },
            { puntos: [[2.15, 0], [2.15, 30], [2.85, 30], [2.85, 0]], color: "alerta" },
            { puntos: [[3.15, 0], [3.15, 48], [3.85, 48], [3.85, 0]], color: "alerta" },
            { puntos: [[4.15, 0], [4.15, 65], [4.85, 65], [4.85, 0]], color: "n2" },
            { puntos: [[5.15, 0], [5.15, 92], [5.85, 92], [5.85, 0]], color: "n2" },
          ],
          series: [
            { nombre: "Umbral", color: "tinta", trazo: "discontinuo", grosor: 1.8, etiquetaEn: [6, 50], puntos: [[0, 50], [6, 50]] },
          ],
          notas: [
            { x: 0.5, y: 20, texto: "15", ancla: "middle" },
            { x: 1.5, y: 11, texto: "6", ancla: "middle" },
            { x: 2.5, y: 35, texto: "30", ancla: "middle" },
            { x: 3.5, y: 53, texto: "48", ancla: "middle" },
            { x: 4.5, y: 70, texto: "65", ancla: "middle" },
            { x: 5.5, y: 97, texto: "92", ancla: "middle" },
            { x: 0.5, y: -9, texto: "Universidad", ancla: "middle" },
            { x: 1.5, y: -9, texto: "ONG", ancla: "middle" },
            { x: 2.5, y: -9, texto: "Transporte", ancla: "middle" },
            { x: 3.5, y: -9, texto: "Ente 48 %", ancla: "middle" },
            { x: 4.5, y: -9, texto: "Puerto", ancla: "middle" },
            { x: 5.5, y: -9, texto: "Eléctrica", ancla: "middle" },
          ],
          nota: "El **50 %** es el umbral cuantitativo. El ente que cubre el 48 % queda dos puntos por debajo. Si llegase al 52 % de forma sostenida, habría superado esa prueba, pero todavía habría que verificar las condiciones cualitativas.",
        },
        {
          tipo: "tabla",
          cabecera: ["Entidad", "Ventas", "Costes", "Cobertura", "Sector"],
          filas: [
            ["Universidad pública", "90", "600", "15 %", "S.13 — no de mercado, pública"],
            ["Asociación de ayuda social", "30", "500", "6 %", "S.15 — no de mercado, privada"],
            ["Empresa pública de transporte urbano", "120", "400", "30 %", "S.13 — pese a facturar"],
            ["Ente público en el límite", "192", "400", "48 %", "S.13 — por dos puntos"],
            ["Autoridad portuaria", "260", "400", "65 %", "S.11 — sociedad no financiera pública"],
            { celdas: ["Eléctrica participada por el Estado", "920", "1.000", "92 %", "S.11 — pública pero de mercado"], clase: "total" },
          ],
          nota: "El transporte factura 120 sobre 400 de costes. La cobertura del 30 % es insuficiente en el supuesto descrito. La eléctrica supera la prueba y opera en condiciones de mercado, por lo que pertenece a S.11 pese al control público.",
        },
        {
          tipo: "parrafos",
          items: [
            "**Y ahora la residencia, que es el otro eje y funciona con una lógica distinta.** El criterio es el **centro de interés económico predominante**: dónde desarrolla la unidad su actividad de forma duradera. Aplicado a cuatro casos habituales:",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Caso", "¿Residente en España?", "Por qué"],
          filas: [
            ["Filial española de una multinacional alemana", "Sí", "Produce de forma duradera en territorio español"],
            ["Sucursal en Londres de un banco español", "No — es S.2", "Su centro de interés está fuera"],
            ["Temporero extranjero que trabaja tres meses", "No — es S.2", "Sin permanencia; su salario es D.1 con el exterior"],
            { celdas: ["Español que trabaja diez años en Suiza", "No — es S.2", "Lo que envíe a su familia es transferencia corriente"], clase: "total" },
          ],
          nota: "Las dos últimas filas explican una distinción que la ficha 12.07 desarrollará y que se confunde constantemente. El **temporero** sigue siendo no residente, así que lo que cobra es **remuneración de asalariados con el exterior (D.1)** y afecta a la renta nacional. El **emigrante de larga duración** es residente en Suiza, y por tanto lo que manda a su familia no es salario sino **transferencia corriente (D.75)**, que entra en una cuenta distinta y más abajo en la secuencia. Dos flujos que a ojo parecen lo mismo y que el sistema registra en sitios diferentes, con efectos distintos sobre la renta nacional y sobre la renta disponible.",
        },
      ],
    },
    {
      titulo: "Caso práctico: cuando una reclasificación mueve la deuda pública",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El perímetro de S.13 puede cambiar cuando se revisa el carácter de mercado de sus productores.",
            "Hay que distinguir dos situaciones. Si cambia el comportamiento de la unidad, se registra el cambio de sector desde la fecha pertinente. Si se descubre una clasificación previa errónea, pueden revisarse ejercicios anteriores. Una reclasificación de pasivos ya existentes puede alterar la deuda sin generar déficit por su importe.",
            "**¿Qué cuenta como venta?** Una aportación de 500 para cubrir pérdidas globales no es una venta ni un coste añadido. Con 300 de tarifas y costes computables de 800, la cobertura es 300/800 = 37,5 %. Sí pueden computar pagos públicos vinculados al volumen o valor de la producción y accesibles a cualquier productor de esa actividad. El denominador suma consumos intermedios, remuneración de asalariados, consumo de capital fijo, otros impuestos sobre la producción e intereses netos, con los ajustes por producción imputada del SEC 20.31. Las subvenciones a la producción no se restan.",
            "**En una asociación público-privada se examina la propiedad económica del activo.** Además del reparto de riesgos de construcción, disponibilidad y demanda, se estudian la financiación, las garantías, la terminación anticipada y los beneficios que conserva cada parte. Una garantía de ingresos puede trasladar riesgo a la Administración. Se evalúa el contrato en su conjunto.",
            "**Y de ahí sale un fenómeno que conviene reconocer: la ingeniería de perímetro.** Existe un incentivo permanente a diseñar entidades y contratos que queden justo al otro lado de la frontera, y existe también una autoridad estadística que revisa esas decisiones a posteriori. Eurostat publica un manual de casos precisamente porque la casuística es infinita y la interpretación, discutible. **La regla es clara y su aplicación no lo es**, y esa brecha es donde se juega buena parte del debate técnico sobre déficit y deuda.",
            "Para interpretar la serie de deuda hay que identificar las unidades incluidas en S.13, los instrumentos computables, las posiciones que se consolidan y el período afectado por las revisiones.",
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
            { t: "Clasificar por propiedad en lugar de por comportamiento", d: "Una eléctrica participada por el Estado que cubre el 92 % de sus costes con ventas es una sociedad no financiera (S.11); una asociación privada que se financia con donaciones es un productor de no mercado (S.15). Lo que decide es qué produce y a qué precio, no de quién es el capital." },
            { t: "Confundir residencia con nacionalidad", d: "La filial española de una multinacional alemana es residente en España y su producción entra en el PIB español; una empresa de capital español que produce en Francia no lo es. El criterio es el centro de interés económico predominante, es decir, dónde se desarrolla la actividad de forma duradera." },
            { t: "Contar las transferencias públicas como ventas al aplicar la regla del 50 %", d: "La cobertura global de pérdidas no entra por sí misma ni en ventas ni en costes. Ciertos pagos ligados a la producción y disponibles para todos los productores de la actividad sí pueden incluirse en las ventas." },
            { t: "Aplicar la regla del 50 % a un solo ejercicio", d: "El SEC exige que la condición se cumpla de forma continuada durante varios años, precisamente para evitar que una entidad entre y salga del perímetro según le vaya el año. Un ejercicio malo no reclasifica, y un ejercicio bueno tampoco rescata." },
            { t: "Creer que facturar convierte a una entidad en productor de mercado", d: "En el ejemplo, la entidad pública cubre de forma sostenida el 30 % de sus costes computables. En estas condiciones es productora de no mercado." },
            { t: "Olvidar que los hogares son siempre unidad institucional", d: "No llevan un conjunto completo de cuentas y aun así lo son, porque el sistema no puede prescindir de ellos. El SEC lo resuelve declarando que gozan siempre de autonomía de decisión en su función principal. Es una convención deliberada y una pregunta de examen recurrente." },
            { t: "Meter en el sector hogares lo que es una cuasisociedad", d: "Un negocio sin personalidad jurídica pero con contabilidad completa y autonomía frente a su propietario se trata como sociedad y se separa de él. La consecuencia es que su renta deja de ser renta mixta del hogar y pasa a ser excedente de explotación y, cuando se retiran beneficios, rentas de cuasisociedades (D.422), que se registran en cuentas distintas." },
            { t: "Tratar el S.2 como un sector institucional más", d: "No lo es: agrupa unidades no residentes de naturaleza completamente heterogénea y no forma parte de la economía nacional. Se le asigna una secuencia de cuentas propia porque es el artefacto que cierra el sistema, no porque comparta un comportamiento común. La ficha 12.10 desarrolla la consecuencia de signo." },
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
            "Esta ficha es la puerta del bloque, así que el puente señala hacia dónde propaga cada decisión de sectorización.",
          ],
          lista: [
            "La clasificación determina **cómo se calcula la producción** de cada unidad. Un productor de mercado la valora a precios básicos, incluyendo la variación de existencias correspondiente; uno de no mercado, por la **suma de sus costes**, con la consecuencia sobre el excedente que estudia la ficha 12.02. Es la misma unidad y dos cifras de producción distintas según en qué sector caiga.",
            "La sectorización decide qué es **deuda pública** a efectos del protocolo de déficit excesivo, y por tanto qué cifra se compara con los umbrales europeos. La ficha 10.06 señalaba que pueden revisarse series anteriores y que el perímetro es una decisión técnica revisable.",
            "El criterio de **residencia** es lo que separa el PIB de la renta nacional bruta: el primero mide producción en el territorio y la segunda, renta de los residentes. La ficha 10.07 recorre esa distinción y la 12.04 la formaliza con el saldo de rentas primarias.",
            "La distinción entre **hogares y cuasisociedades** determina si la renta de un negocio es **renta mixta** —donde trabajo y capital van juntos— o excedente de explotación con posibles retiradas de renta (D.422). Eso afecta directamente a la participación salarial en el PIB que la ficha 10.02 discutía, y a las correcciones que se le aplican.",
            "Y las **fuentes** son distintas para cada sector: la IGAE elabora las cuentas de S.13, el Banco de España y la Dirección General de Seguros alimentan S.12, el DIRCE y la Agencia Tributaria sirven para delimitar S.15, y las encuestas estructurales y los registros de compraventa sostienen S.11 y S.14. Quién compila cada pieza explica su calendario y su margen de revisión.",
          ],
          cierre:
            "La sectorización modifica la medición de la producción, el excedente y la deuda. Para justificar el resultado hay que documentar tanto los criterios cualitativos como el cálculo de la cobertura cuando proceda.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "¿Es un hogar una unidad institucional si no lleva contabilidad?", a: "Sí. Es la excepción deliberada del sistema: el SEC declara que los hogares gozan siempre de autonomía de decisión en el ejercicio de su función principal y se consideran unidades institucionales aunque no dispongan de un conjunto completo de cuentas. Sin esa convención el sistema no podría registrar al consumidor." },
            { q: "Una empresa pública de transporte ingresa 120 en billetes y tiene 400 de costes. ¿A qué sector va?", a: "En el supuesto plurianual del ejemplo, S.13. El 30 % no alcanza el umbral cuantitativo. Los datos de un ejercicio aislado serían insuficientes." },
            { q: "¿Cuenta una aportación presupuestaria como venta al aplicar la regla del 50 %?", a: "Depende de su naturaleza. La compensación de pérdidas globales se excluye de las ventas y no aumenta los costes. Un pago ligado al volumen o valor producido y abierto a todos los productores de esa actividad puede computar como venta." },
            { q: "La filial española de una multinacional alemana, ¿es residente?", a: "Sí, porque su centro de interés económico predominante está en territorio español: produce allí de forma duradera. El criterio es dónde se desarrolla la actividad, no de quién es el capital. Por la misma razón, una sucursal en Londres de un banco español no es residente y sus operaciones van al S.2." },
            { q: "¿Por qué las remesas de un emigrante y el salario de un temporero se registran en cuentas distintas?", a: "Porque el temporero sigue siendo no residente y lo que cobra es remuneración de asalariados con el exterior (D.1), que afecta a la renta nacional. El emigrante de larga duración es residente en el país de destino, de modo que lo que envía a su familia es una transferencia corriente (D.75) y entra más abajo en la secuencia, afectando a la renta disponible y no a la nacional." },
            { q: "¿Qué es una cuasisociedad y por qué importa?", a: "Una entidad sin personalidad jurídica que lleva un conjunto completo de cuentas y actúa con autonomía frente a su propietario; se trata como una sociedad y se separa contablemente de él. Importa porque saca al negocio del sector hogares: su renta deja de ser renta mixta y pasa a registrarse como excedente de explotación y, cuando se retiran beneficios, rentas de cuasisociedades (D.422)." },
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
              q: "Una eléctrica participada mayoritariamente por el Estado compite en el mercado a precios significativos y cubre de forma sostenida el 92 % de sus costes con ventas. ¿En qué sector la clasifica el SEC?",
              opciones: [
                "Depende de si cotiza en bolsa",
                "En un sector mixto, en proporción a la participación pública",
                "En sociedades no financieras (S.11), por su comportamiento",
                "En administraciones públicas (S.13), por ser de propiedad pública",
              ],
              correcta: 2,
              porque: [
                "La cotización no interviene en el criterio de sectorización.",
                "El SEC no reparte una unidad entre sectores: la asigna entera a uno.",
                "Vende en condiciones de mercado y supera la prueba cuantitativa de forma continuada.",
                "El control público es compatible con ser una sociedad de mercado.",
              ],
            },
            {
              q: "La filial española de una multinacional alemana produce en Valladolid. ¿Entra su producción en el PIB español?",
              opciones: [
                "Sí: es una unidad residente en España",
                "No: el beneficio revierte a la matriz alemana",
                "Solo si más de la mitad de su plantilla es española",
                "Sí, en la parte correspondiente al capital español",
              ],
              correcta: 0,
              porque: [
                "Es una unidad residente en España, y la residencia no es la nacionalidad del capital. El criterio es el centro de interés económico predominante. A la inversa, una empresa de capital español que produce en Marruecos no aporta al PIB español.",
                "El destino del beneficio se registra después, como renta de la propiedad pagada al exterior; no afecta a dónde se produjo.",
                "La nacionalidad de la plantilla es irrelevante para la residencia de la unidad.",
                "El PIB no se reparte por origen del capital: se atribuye al territorio donde tiene lugar la producción.",
              ],
            },
            {
              q: "En la prueba del 50 %, ¿cómo se trata una aportación para cubrir pérdidas globales sin vínculo con las unidades producidas?",
              opciones: [
                "Como ventas, ya que financian la actividad",
                "Se resta del coste de producción",
                "Como ventas, pero ponderadas al 50 %",
                "No se añade a las ventas ni a los costes",
              ],
              correcta: 3,
              porque: [
                "Contarlas como ventas invertiría el sentido de la regla, que pretende distinguir a quien se financia vendiendo de quien se financia con presupuesto.",
                "Financiar costes no los reduce a efectos del test.",
                "No hay ninguna ponderación intermedia en la regla.",
                "La cobertura de pérdidas globales no es una venta ni un coste adicional. Si los costes y las tarifas permanecen constantes, la ratio no cambia.",
              ],
            },
            {
              q: "Una empresa pública de transporte ingresa de forma sostenida únicamente 120 millones en billetes y tiene 400 de costes. ¿Es productor de mercado?",
              opciones: [
                "Depende de si la tarifa la fija la empresa o el regulador",
                "No: sus ventas no llegan a la mitad de los costes",
                "Sí, si los billetes se venden a través de canales comerciales",
                "Sí: cobra por sus servicios, luego vende",
              ],
              correcta: 1,
              porque: [
                "Quién fija la tarifa es un indicio y no la prueba: la prueba es el porcentaje de costes cubierto de forma continuada.",
                "120/400 = 30 %. Queda sin cubrir el 70 %. En las condiciones del ejemplo la unidad pertenece a S.13.",
                "El canal de venta no interviene en el criterio.",
                "Facturar no convierte a una entidad en productor de mercado: lo que importa es si el precio cubre razonablemente el coste.",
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
            { ref: "SEC 2010, anexo A, capítulos 1, 2, 3 y 20 (3.33 y 20.29-20.32) — Reglamento (UE) 549/2013", nota: "las definiciones de unidad institucional, residencia y sector; es el texto normativo y conviene consultarlo directamente." },
            { ref: "Eurostat, Manual on Government Deficit and Debt", nota: "la casuística real de la regla del 50 %, el control y las colaboraciones público-privadas; de aquí salen las reclasificaciones." },
            { ref: "Lequiller y Blades, Understanding National Accounts", nota: "el capítulo sobre sectores explica por qué el sistema está construido así antes de explicar cómo se aplica." },
            { ref: "INE, Cuentas no financieras de los sectores institucionales — notas metodológicas", nota: "qué fuentes alimentan cada sector en España y con qué calendario; útil para entender las revisiones." },
            { ref: "INE, Curso de Cuentas Nacionales — sesiones sobre sectores institucionales", nota: "material del propio compilador, con los criterios de sectorización aplicados a entidades españolas concretas." },
          ],
        },
      ],
    },
  ],
});
