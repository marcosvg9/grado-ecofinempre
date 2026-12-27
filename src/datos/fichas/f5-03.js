/* Ficha 5.03 — El PGC español: estructura y marco conceptual. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "5.03",
  titulo: "El PGC español: estructura y marco conceptual",
  nivel: 1,
  bloque: "Contabilidad financiera",
  tiempo: "3 h",
  nucleo:
    "El Plan General de Contabilidad no es un catálogo de asientos: es una norma jurídica con una jerarquía interna. Primero fija por qué se contabiliza (marco conceptual), luego cómo se valora cada partida, y solo al final propone unos códigos de cuenta que ni siquiera son obligatorios.",
  requiere: "5.02 Partida doble y ciclo contable",
  abre: "5.04 Principios y criterios de valoración · 5.10 Cuentas anuales",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "El PGC vigente se aprobó por el **Real Decreto 1514/2007** y se reformó en profundidad por el **RD 1/2021**, que alineó el tratamiento de los instrumentos financieros y del reconocimiento de ingresos con las NIIF adoptadas por la Unión Europea. Existe además un **PGC de Pymes** (RD 1515/2007), más corto, al que pueden acogerse las empresas que no superen ciertos límites de activo, cifra de negocios y plantilla.",
            "La estructura en cinco partes es lo primero que conviene interiorizar, porque determina qué es obligatorio y qué no. **Las tres primeras partes obligan; las dos últimas orientan.** Esto sorprende a casi todo el mundo: los números de cuenta que uno memoriza con esfuerzo —el 572, el 400— no son de aplicación obligatoria. Lo que obliga es el criterio de registro y valoración que hay detrás.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Parte del PGC", "Qué contiene", "Carácter"],
          filas: [
            { nom: "1. Marco conceptual", sub: "Imagen fiel, principios, elementos, criterios de valoración", cols: ["El porqué", "Obligatoria"] },
            { nom: "2. Normas de registro y valoración", sub: "Veintitrés normas: existencias, inmovilizado, instrumentos financieros, ingresos…", cols: ["El cómo", "Obligatoria"] },
            { nom: "3. Cuentas anuales", sub: "Normas de elaboración y modelos oficiales", cols: ["La salida", "Obligatoria"] },
            { nom: "4. Cuadro de cuentas", sub: "Nueve grupos con su codificación decimal", cols: ["La nomenclatura", "No obligatoria"] },
            { nom: "5. Definiciones y relaciones contables", sub: "Qué recoge cada cuenta y por qué lado se mueve", cols: ["El manual de uso", "No obligatoria"] },
          ],
          nota: "No vinculan la numeración y denominación de la parte cuarta ni los movimientos contables de la quinta, pero sí vinculan en aquello que contengan criterios de registro o valoración. La libertad es de forma, no de fondo.",
        },
      ],
    },
    {
      titulo: "El marco conceptual por dentro",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Son unas quince páginas y son las más rentables del texto. Todo lo demás se deduce de aquí, y cuando una norma concreta guarda silencio sobre un caso, es a este apartado al que hay que volver. Su hilo conductor es la **imagen fiel**: las cuentas anuales deben mostrar el patrimonio, la situación financiera y los resultados de la empresa, y si excepcionalmente aplicar una disposición fuese incompatible con ese objetivo, hay que apartarse de ella y explicar en la memoria la razón y los efectos.",
          ],
        },
        {
          tipo: "pasos",
          items: [
            ["Cuentas anuales e imagen fiel", "El objetivo del sistema. Todo lo demás son medios para llegar aquí."],
            ["Requisitos de la información", "Relevante y fiable; además comparable y clara. Son exigencias sobre la información, no sobre los hechos."],
            ["Principios contables", "Seis: empresa en funcionamiento, devengo, uniformidad, prudencia, no compensación e importancia relativa."],
            ["Elementos de las cuentas anuales", "Definiciones de activo, pasivo, patrimonio neto, ingreso y gasto. Más restrictivas de lo que parece."],
            ["Criterios de registro o reconocimiento", "Cuándo entra un elemento en las cuentas: cuando sea probable el flujo y su valor pueda estimarse con fiabilidad."],
            ["Criterios de valoración", "Por cuánto entra y por cuánto permanece. Diez definiciones que se usan en toda la parte segunda."],
            ["Principios y normas generalmente aceptados", "La jerarquía de fuentes cuando el PGC no resuelve el caso."],
          ],
        },
      ],
    },
    {
      titulo: "Cómo se lee un código de cuenta",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La codificación es decimal y jerárquica: cada dígito que se añade a la derecha desciende un nivel de detalle. No hay que memorizarla, hay que saber navegarla.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Nivel", "Código", "Denominación"],
          filas: [
            ["Grupo", "5", "Cuentas financieras"],
            ["Subgrupo", "57", "Tesorería"],
            ["Cuenta", "572", "Bancos e instituciones de crédito c/c vista, euros"],
            ["Subcuenta (libre)", "5720001", "Banco X, cuenta operativa"],
          ],
          nota: "Del cuarto dígito en adelante la empresa decide. Ahí es donde se adapta el plan a la realidad de cada negocio.",
        },
        {
          tipo: "tabla",
          cabecera: ["Grupo", "Contenido", "Destino al cierre"],
          filas: [
            ["1 · Financiación básica", "Patrimonio neto y deuda a largo plazo", "Balance"],
            ["2 · Activo no corriente", "Inmovilizado material, intangible e inversiones a largo", "Balance"],
            ["3 · Existencias", "Mercaderías, materias primas, productos en curso", "Balance"],
            ["4 · Acreedores y deudores comerciales", "Clientes, proveedores, Hacienda, Seguridad Social", "Balance"],
            ["5 · Cuentas financieras", "Tesorería e inversiones a corto plazo", "Balance"],
            ["6 · Compras y gastos", "Consumos, personal, servicios, amortizaciones", "Pérdidas y ganancias"],
            ["7 · Ventas e ingresos", "Ventas, prestaciones de servicios, ingresos financieros", "Pérdidas y ganancias"],
            ["8 · Gastos imputados al patrimonio neto", "Imputaciones directas al neto y transferencias", "Estado de cambios en el PN"],
            ["9 · Ingresos imputados al patrimonio neto", "Imputaciones directas al neto y transferencias", "Estado de cambios en el PN"],
          ],
          nota: "La frontera decisiva está entre el 5 y el 6: **los grupos 1 a 5 sobreviven al cierre y los grupos 6 y 7 se regularizan al fin de cada ejercicio**, cancelados contra el resultado. Por eso el balance acumula historia y la cuenta de resultados solo cuenta un año.",
        },
      ],
    },
    {
      titulo: "Caso práctico: qué hacer cuando el PGC calla",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Aparece una operación que ninguna de las normas de registro y valoración contempla: un contrato de permuta con condiciones atípicas, un instrumento híbrido, una subvención con cláusulas poco habituales. No es una situación rara; el plan no puede prever todo.",
            "Comprueba primero la legislación, las adaptaciones y las resoluciones normativas del ICAC aplicables. Si queda una laguna, razona desde el marco conceptual y las normas análogas. Las consultas del ICAC orientan la interpretación. Las NIIF-UE pueden servir de referencia compatible, sin sustituir automáticamente al PGC.",
            "Lo que **no** es una respuesta válida es elegir el tratamiento que deje mejor el resultado. Y lo que casi nunca es una buena idea es inventarse una cuenta nueva antes de haber recorrido esa escalera: la mayoría de las veces la operación sí encaja en algo previsto, solo que con otro nombre.",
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
            { t: "Estudiar el cuadro de cuentas antes que el marco conceptual", d: "Es el orden inverso al útil. El cuadro de cuentas es la parte menos vinculante y la más fácil de consultar; el marco conceptual es la parte obligatoria y la que permite resolver casos nuevos. Memorizar códigos sin entender los criterios produce contables que saben dónde apuntar pero no qué." },
            { t: "Creer que los números de cuenta son obligatorios", d: "No lo son. Una empresa puede usar su propia codificación siempre que respete los criterios de registro y valoración y presente los modelos oficiales de cuentas anuales. En la práctica casi todo el mundo sigue el cuadro del PGC porque facilita la comunicación, pero es una convención, no una imposición." },
            { t: "Confundir el PGC con la normativa fiscal", d: "Son dos cuerpos normativos distintos con finalidades distintas. El resultado contable es el punto de partida de la base imponible del Impuesto sobre Sociedades, pero se corrige con ajustes extracontables. Una amortización puede ser correcta contablemente y no deducible fiscalmente." },
            { t: "Aplicar el PGC de Pymes por tamaño percibido", d: "Por regla general se cumplen al menos dos de tres límites durante dos ejercicios consecutivos. En la constitución o transformación se mira el primer cierre. Hay exclusiones y una permanencia mínima general de tres ejercicios para la opción elegida (art. 2 del RD 1515/2007)." },
            { t: "Olvidar que la memoria es una cuenta anual más", d: "No es un anexo opcional. Forma parte de las cuentas anuales con el mismo rango que el balance, y es donde se explican las políticas contables elegidas, los cambios de criterio y las cifras que el resto de estados no puede mostrar." },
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
            "El paralelismo estructural entre el PGC y el SEC 2010 es casi punto por punto, y verlo ahorra mucho tiempo de aprendizaje.",
          ],
          lista: [
            "El **marco conceptual** del PGC cumple la función del capítulo 1 del SEC 2010: definiciones, unidades, criterios de registro y momento de imputación.",
            "Las **normas de registro y valoración** equivalen a los capítulos por tipo de transacción y de activo del SEC.",
            "El **cuadro de cuentas** tiene su análogo en las clasificaciones del SEC: sectores institucionales (S.11 a S.15), operaciones (P, D, F), saldos (B) e instrumentos financieros (AF).",
            "Los **modelos de cuentas anuales** se corresponden con la secuencia de cuentas y los cuadros de síntesis que se publican.",
          ],
          cierre:
            "Diferencia de fondo: el PGC es una norma jurídica de obligado cumplimiento para cada empresa, con sanción por incumplimiento, mientras que el SEC es un reglamento que obliga al instituto de estadística, no a los agentes cuya actividad describe.",
        },
      ],
    },
    {
      titulo: "Compruébate",
      contenido: [
        {
          tipo: "preguntas",
          items: [
            { q: "¿Cuáles de las cinco partes del PGC son de aplicación obligatoria?", a: "Las tres primeras: marco conceptual, normas de registro y valoración, y cuentas anuales. El cuadro de cuentas y las definiciones y relaciones contables no obligan en cuanto a numeración y denominación, aunque sí vinculan en lo que contengan de criterio valorativo." },
            { q: "Una empresa cambia el nombre de la cuenta 572 por «Caja bancaria». ¿Incumple el PGC?", a: "No, siempre que el criterio de registro y valoración sea el correcto y las cuentas anuales se presenten según los modelos oficiales. La parte cuarta no obliga en denominación." },
            { q: "¿Por qué los grupos 6 y 7 no aparecen en el balance?", a: "Porque se cancelan al cierre contra el resultado del ejercicio, que sí figura en el patrimonio neto. Son cuentas de flujo, no de stock: miden lo ocurrido en un período, no lo que hay en una fecha." },
            { q: "Aparece una operación que ninguna norma de registro y valoración regula. ¿Qué haces?", a: "Revisar el marco legal y sus desarrollos normativos, incluidas las resoluciones del ICAC. Si subsiste la laguna, usar el marco conceptual y la analogía. Las consultas y las NIIF-UE compatibles ofrecen orientación." },
            { q: "¿Qué introdujo el RD 1/2021 respecto del texto de 2007?", a: "Alineó con las NIIF-UE el tratamiento de los instrumentos financieros y el reconocimiento de ingresos por ventas y prestación de servicios, reescribiendo sustancialmente esas normas de registro y valoración." },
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
              q: "¿Son obligatorios los números de cuenta del PGC?",
              opciones: [
                "No: lo obligatorio son los criterios y los modelos",
                "Sí, para sociedades; no, para empresarios individuales",
                "Sí, salvo autorización del ICAC",
                "Sí: usar otra codificación invalida la contabilidad",
              ],
              correcta: 0,
              porque: [
                "Lo obligatorio son los criterios de registro y valoración y los modelos oficiales de cuentas anuales. Una empresa puede llamar a sus cuentas como quiera mientras aplique bien los criterios y presente el balance, la cuenta de pérdidas y ganancias, el estado de cambios en el patrimonio neto, el de flujos de efectivo y la memoria en los modelos previstos.",
                "La forma jurídica no cambia el carácter no vinculante del cuadro de cuentas.",
                "No hace falta autorización para algo que no es obligatorio.",
                "El cuadro de cuentas es precisamente la parte menos vinculante del Plan, y muchos grupos usan planes internos propios.",
              ],
            },
            {
              q: "¿Por dónde conviene empezar a estudiar el PGC?",
              opciones: [
                "Por el marco conceptual, del que se derivan las demás normas",
                "Por los modelos de cuentas anuales, que es lo que hay que presentar",
                "Por las definiciones y relaciones contables, que explican cada cuenta",
                "Por el cuadro de cuentas, que es la parte práctica",
              ],
              correcta: 0,
              porque: [
                "Por el marco conceptual: fija por qué se contabiliza y de él se derivan las normas de registro y valoración. Sin el marco conceptual, cada operación nueva exige buscar un asiento en vez de razonarlo. Con él, las normas de registro y valoración se siguen casi solas.",
                "Los modelos son el resultado del proceso, no su fundamento.",
                "Las definiciones ayudan a mecanizar, pero no explican por qué una operación se reconoce y otra no.",
                "Es el orden inverso al útil: es la parte menos vinculante y la más fácil de consultar cuando hace falta.",
              ],
            },
            {
              q: "Una empresa antigua, sin transformación, cumple por primera vez los límites del PGC de Pymes. ¿Puede aplicarlo ya?",
              opciones: [
                "Sí, si además lo aprueba la junta general",
                "No: hacen falta dos ejercicios consecutivos",
                "Depende de si audita sus cuentas",
                "Sí: los límites se comprueban cada ejercicio",
              ],
              correcta: 1,
              porque: [
                "La junta no decide qué plan contable aplica: lo determina la norma según los límites.",
                "La regla de los dos ejercicios evita que una empresa entre y salga del régimen simplificado según fluctúe su actividad. Y algunas operaciones quedan fuera del PGC de Pymes en todo caso.",
                "La obligación de auditar depende de otros umbrales y no determina el plan aplicable.",
                "Un solo ejercicio no basta, y el criterio es cuantitativo: no vale «ser pequeña» en sentido intuitivo.",
              ],
            },
            {
              q: "¿Qué relación hay entre el PGC y el Impuesto sobre Sociedades?",
              opciones: [
                "La base imponible parte del resultado contable y lo ajusta",
                "Son el mismo cuerpo normativo con dos nombres",
                "El PGC se aplica solo a efectos fiscales",
                "La norma fiscal prevalece sobre el PGC en caso de conflicto",
              ],
              correcta: 0,
              porque: [
                "El resultado contable es el punto de partida de la base imponible, que se obtiene aplicando ajustes fiscales. De ahí las diferencias permanentes y temporarias, y de ahí que existan los impuestos diferidos que estudia la ficha 5.09.",
                "Son dos cuerpos distintos con finalidades distintas: uno informa a terceros y el otro determina cuánto se paga.",
                "El PGC tiene finalidad informativa mercantil; su uso fiscal es derivado.",
                "En el registro contable prevalece el PGC; la norma fiscal opera después, mediante ajustes extracontables.",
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
            { ref: "RD 1514/2007, texto consolidado en el BOE", nota: "la fuente. Lee entera la primera parte y hojea el cuadro de cuentas sin intentar memorizarlo." },
            { ref: "RD 1/2021, de 12 de enero", nota: "la reforma que actualizó instrumentos financieros e ingresos. Conviene saber qué cambió si consultas manuales anteriores a esa fecha." },
            { ref: "Consultas del ICAC (BOICAC)", nota: "buscador público. Aporta orientación interpretativa sobre situaciones concretas." },
            { ref: "Muñoz Merchante, Fundamentos de contabilidad", nota: "para el recorrido guiado por la estructura del plan con ejemplos." },
          ],
        },
      ],
    },
  ],
});
