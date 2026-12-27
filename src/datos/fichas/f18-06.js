/* Ficha 18.06 — Sistema de financiación de las Comunidades Autónomas. */

import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";
export default ampliarEmpresa({
  codigo: "18.06",
  titulo: "Sistema de financiación de las Comunidades Autónomas",
  nivel: 3,
  bloque: "Presupuesto y financiación pública",
  tiempo: "5 h",
  nucleo:
    "El sistema de régimen común combina tributos cedidos, garantía de servicios fundamentales, suficiencia y convergencia. Para saber si cambia el orden relativo entre comunidades hay que comparar capacidad fiscal y financiación homogénea por habitante ajustado.",
  requiere: "18.05 Presupuestos autonómicos y locales · 17.09 Imposición autonómica y local",
  abre: "18.08 Control y fiscalización",
  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La financiación autonómica busca conciliar **autonomía** para decidir y responder ante los ciudadanos, **suficiencia** para financiar las competencias asumidas y **equidad** en la prestación de servicios. El peso de cada objetivo influye en el reparto. Para analizarlo conviene distinguir capacidad fiscal, recaudación efectiva y necesidades de gasto.",
            "En el régimen común de la Ley 22/2009 se cede, entre otros rendimientos, el **50 % del IRPF y del IVA** y el **58 %** de impuestos como cerveza y labores del tabaco. En hidrocarburos corresponden el 58 % del tipo estatal general y el 100 % del especial. En electricidad, el 100 %. Son porcentajes del rendimiento atribuido según los puntos de conexión de cada impuesto, con las particularidades territoriales aplicables. La cesión de ingresos y las competencias normativas se regulan por separado.",
            "Cada comunidad aporta al **Fondo de Garantía de Servicios Públicos Fundamentales** el **75 % de sus recursos tributarios en términos normativos**, no de lo recaudado efectivamente tras sus decisiones fiscales. El Estado añade una aportación. La participación bruta se calcula por población ajustada y la **transferencia neta** es esa participación menos lo aportado por la comunidad. Puede ser positiva o negativa.",
            "La **población ajustada** del art. 9 combina las cuotas territoriales de siete variables. La población protegida equivalente, ponderada por siete tramos de edad, pesa el 38 %. La población total pesa el 30 %, la de 0 a 16 años el 20,5 %, la mayor de 65 años el 8,5 %, la superficie el 1,8 %, la dispersión el 0,6 % y la insularidad el 0,6 %. Los pesos suman el 100 %. Si una comunidad concentra el 10 % de la superficie, esa variable aporta 0,18 puntos porcentuales a su cuota del fondo.",
            "El **Fondo de Suficiencia Global** cubre en el año base la diferencia entre necesidades globales de financiación y la suma de capacidad tributaria y transferencia neta de garantía. Puede tener signo negativo. Su evolución se vincula a los ingresos tributarios del Estado con los ajustes legales. El **Fondo de Competitividad** busca aproximar la financiación homogénea por habitante ajustado y el **Fondo de Cooperación** promueve la convergencia regional atendiendo a renta, densidad y dinámica demográfica.",
            "**El efecto agregado es el problema de la ordinalidad**, y conviene enunciarlo con precisión. Tras aplicar todas las capas, **una comunidad con mayor capacidad fiscal por habitante ajustado puede acabar con menos recursos por habitante ajustado que otra con menor capacidad**. Es decir, la nivelación no solo aproxima: **reordena**. El Fondo de Garantía por sí solo no produce ese efecto —preserva el orden por construcción, al dejar sin nivelar un 25 %—; lo producen los fondos añadidos y el statu quo heredado.",
            "Para interpretar la **ordinalidad** se comparan territorios con las mismas competencias y a igual esfuerzo fiscal. Una comunidad con bases tributarias más amplias puede tener mayor capacidad fiscal aunque aplique tipos más bajos. Una inversión del orden en los niveles de financiación tampoco permite deducir cuánto conservaría una comunidad de cada euro adicional recaudado.",
            "En el País Vasco, las haciendas forales de los territorios históricos recaudan tributos concertados y el País Vasco satisface el **cupo**. Navarra recauda los tributos convenidos y abona la **aportación**. Ambos mecanismos contribuyen a las cargas estatales no asumidas. En el régimen común, varios recursos se anticipan mediante **entregas a cuenta** y se liquidan habitualmente dos ejercicios después.",
          ],
        },
        {
          tipo: "rejilla",
          cabecera: ["Pieza", "Qué reparte", "Con qué criterio"],
          filas: [
            { nom: "Tributos cedidos", sub: "Total o parcialmente.", cols: ["Rendimientos atribuidos", "Puntos de conexión e índices de consumo según el tributo"] },
            { nom: "Fondo de Garantía", sub: "El 75 % de la capacidad, más aportación estatal.", cols: ["La nivelación propiamente dicha", "Población ajustada por necesidad"] },
            { nom: "Población ajustada", sub: "La variable que define la necesidad.", cols: ["No reparte: pondera", "Edad, superficie, dispersión, insularidad"] },
            { nom: "Fondo de Suficiencia Global", sub: "Cierra el sistema comunidad a comunidad.", cols: ["Diferencia positiva o negativa en el año base", "Necesidades globales menos recursos tributarios y transferencia de garantía"] },
            { nom: "Fondos de Convergencia", sub: "Competitividad y cooperación.", cols: ["Recursos adicionales del Estado", "Financiación homogénea, renta y variables demográficas"] },
            { nom: "Regímenes forales", sub: "Fuera del sistema común.", cols: ["Casi toda la recaudación", "Cupo o aportación por lo no asumido"] },
          ],
          nota: "El reparto bruto del Fondo de Garantía y la transferencia neta son magnitudes distintas. Al partir de toda la capacidad tributaria solo se suma la transferencia neta.",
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
            { nom: "Aportación al Fondo de Garantía", sub: "Capacidad tributaria normativa total de la comunidad i.", cols: ["$A_i = 0{,}75\\,C_i$"] },
            { nom: "Reparto del Fondo", sub: "p indica población ajustada y E, aportación estatal.", cols: ["$R_i = \\dfrac{p_i}{\\sum_j p_j}\\left(\\sum_j A_j + E\\right)$"] },
            { nom: "Recursos tras la nivelación", sub: "Queda sin nivelar la cuarta parte.", cols: ["$F_i = C_i - A_i + R_i$"] },
            { nom: "Recursos finales", sub: "S representa suficiencia y V, convergencia. Se comparan competencias homogéneas.", cols: ["$F_i^{*} = F_i + S_i + V_i$"] },
            { nom: "Ordinalidad estricta", sub: "Se comparan cocientes por habitante ajustado.", cols: ["$c_i > c_j \\Rightarrow f_i^* > f_j^*$"] },
            { nom: "Reducción de la dispersión", sub: "Desviaciones típicas con la misma ponderación y dispersión inicial positiva.", cols: ["$\\nu = 1 - \\dfrac{\\sigma(f^{*})}{\\sigma(c)}$"] },
          ],
          nota: "Las cuatro primeras líneas utilizan importes totales. En las dos últimas, $c_i=C_i/p_i$ y $f_i^*=F_i^*/p_i$. Tras la garantía, $F_i/p_i=0{,}25c_i+(\\sum_j A_j+E)/\\sum_j p_j$. El segundo término es común, de modo que se conserva el orden por habitante ajustado. Los fondos posteriores pueden invertirlo.",
        },
      ],
    },
    {
      titulo: "Ejemplo numérico: cuándo la nivelación invierte el orden",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Dos comunidades con **igual población ajustada** tienen capacidades fiscales por habitante ajustado de **1.200 y 800** unidades. Todas las cifras de la tabla son por habitante ajustado. Suponemos que solo existen estas dos comunidades y que la aportación estatal al Fondo de Garantía es cero para aislar la redistribución horizontal. Los saldos de los demás fondos son hipotéticos.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Paso", "Comunidad A", "Comunidad B"],
          filas: [
            ["Capacidad fiscal", "1.200", "800"],
            ["Aporta al Fondo (75 %)", "−900", "−600"],
            ["Recibe del Fondo (por población ajustada)", "+750", "+750"],
            { celdas: ["Recursos tras el Fondo de Garantía", "1.050", "950"], clase: "total" },
            ["Fondos de suficiencia y convergencia", "−100", "+150"],
            { celdas: ["Recursos finales", "950", "1.100"], clase: "total" },
          ],
        },
        {
          tipo: "parrafos",
          items: [
            "Las participaciones brutas son de 750 por habitante ajustado porque (900 + 600)/2 = 750. Las **transferencias netas** son −150 para A y +150 para B. Al sumarlas a sus capacidades resultan 1.050 y 950. La diferencia se reduce de 400 a 100 y se conserva el orden.",
            "Los fondos posteriores reducen en 100 los recursos de A y aumentan en 150 los de B. El saldo conjunto añade 50 en las unidades de la tabla. A partía con **un 50 % más de capacidad** que B y termina con **un 13,64 % menos de financiación** respecto a B, pues (1.100 − 950)/1.100 = 0,13636…",
            "**Orden y dispersión miden cosas distintas.** La desviación típica poblacional inicial es 200. Tras la garantía baja a 50 y al final queda en 75. La reducción final de dispersión es 1 − 75/200 = **62,5 %**, pese a que se ha invertido el orden. Es un ejemplo aritmético y no una liquidación real.",
          ],
        },
      ],
    },
    {
      titulo: "Caso práctico: qué implica la revisión quinquenal",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La disposición adicional séptima de la Ley 22/2009 encarga al Comité Técnico Permanente de Evaluación valorar cada cinco años los aspectos estructurales del sistema e informar sobre posibles modificaciones al Consejo de Política Fiscal y Financiera. **La revisión no implica caducidad automática** ni obliga a sustituir la ley al cumplirse cinco años.",
            "Imagina que dos comunidades reciben 600 y 400 millones y una reforma propone cuotas del 55 % y el 45 %. Con una dotación fija de 1.000 millones, recibirían 550 y 450. Mantener el **statu quo** como suelo de financiación impediría que la primera perdiera 50.",
            "Si se mantienen las nuevas cuotas y ambas comunidades deben conservar como mínimo sus recursos anteriores, el fondo debe alcanzar al menos el mayor de 600/0,55 y 400/0,45. Redondeado al alza a centésimas de millón, hacen falta **1.090,91 millones**. La aportación adicional necesaria para respetar las cuotas supera los 50 que perdía la primera.",
            "Otra opción es compensar transitoriamente a la primera con 50 millones sin modificar el reparto básico. El coste total baja a 1.050 millones, pero las cuotas efectivas pasan a ser 600/1.050 y 450/1.050. La negociación puede centrarse en la duración de esa compensación y en quién la financia.",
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
            { t: "Confundir población empadronada con población ajustada", d: "La población total solo aporta el 30 % del indicador. El resto recoge variables demográficas, sanitarias y territoriales." },
            { t: "Atribuir el problema de la ordinalidad al Fondo de Garantía", d: "El Fondo preserva el orden por construcción, porque deja sin nivelar el 25 % de la capacidad. Lo que puede invertirlo son los fondos de suficiencia y convergencia y las cláusulas de statu quo acumuladas." },
            { t: "Creer que ceder recaudación equivale a ceder poder de decisión", d: "La cesión del IVA no permite fijar su tipo. En el IRPF la comunidad sí puede regular la escala autonómica en los términos previstos por la ley." },
            { t: "Comparar comunidades de régimen común con las forales sin matizar", d: "País Vasco y Navarra están fuera del sistema: recaudan casi todos los impuestos y pagan un cupo o aportación por lo no asumido. Cualquier comparación de recursos por habitante que las mezcle sin explicar el modelo induce a error." },
            { t: "Interpretar el statu quo como garantía anual incondicionada", d: "La financiación de partida interviene en las necesidades del año base. La evolución posterior depende de las reglas de actualización y liquidación." },
            { t: "Olvidar el desfase de dos años entre entregas a cuenta y liquidación", d: "Las entregas se basan en previsiones. Si superan el resultado definitivo, procede regularizar el exceso según el calendario aplicable." },
            { t: "Suponer que existe un reparto técnicamente correcto", d: "Cambiar el peso de una variable altera las cuotas relativas. La elección depende del objetivo que se pretende medir y de la evidencia sobre el coste de los servicios." },
          ],
        },
      ],
    },
    {
      titulo: "Puente con la contabilidad nacional",
      contenido: [
        {
          tipo: "destacado",
          titulo: "Qué cambia el déficit y qué cambia la liquidez",
          texto:
            "Una transferencia corriente entre administraciones reduce el saldo del pagador y aumenta el del receptor por el mismo importe. Se elimina al consolidar. En el sistema de financiación conviene separar las transferencias de los rendimientos tributarios cedidos y distinguir el año de referencia de la liquidación del momento en que se registra. **Un préstamo estatal** de 100 millones, en cambio, genera un activo financiero para el Estado y un pasivo para la comunidad. La entrada de tesorería no mejora por sí sola el saldo no financiero de la receptora. El gasto que se pague con ella se contabiliza según su naturaleza.",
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
              q: "En el ejemplo de dos comunidades con igual población ajustada y sin aportación estatal al Fondo de Garantía, ¿qué recursos por habitante ajustado resultan de capacidades de 1.200 y 800?",
              a: "Las aportaciones por habitante ajustado son 900 y 600. El reparto bruto es (900 + 600)/2 = 750 por habitante ajustado. Tras sumar las transferencias netas de −150 y +150 resultan 1.050 y 950.",
            },
            {
              q: "¿Qué es el problema de la ordinalidad y qué lo provoca?",
              a: "Que una comunidad con mayor capacidad fiscal por habitante ajustado acabe con menos recursos por habitante ajustado que otra con menor capacidad. No lo provoca el Fondo de Garantía, que preserva el orden, sino los fondos de suficiencia y convergencia y las cláusulas de statu quo acumuladas en cada reforma.",
            },
            {
              q: "¿Qué es la población ajustada y por qué no es la empadronada?",
              a: "Es la población corregida por los factores que encarecen prestar los servicios: estructura de edad ponderada por el gasto sanitario de cada tramo, población escolar, superficie, dispersión e insularidad. Reconoce que atender a mil personas mayores dispersas cuesta más que a mil jóvenes concentrados.",
            },
            {
              q: "¿La revisión quinquenal exige reemplazar la Ley 22/2009 al cabo de cinco años?",
              a: "No. La disposición adicional séptima prevé una evaluación técnica para informar sobre posibles cambios. La ley no establece una fecha de caducidad por esa causa.",
            },
            {
              q: "¿Reduce el déficit de una comunidad recibir un préstamo estatal de liquidez?",
              a: "No. El Estado adquiere un activo financiero (capítulo 8 de gastos) y la comunidad contrae un pasivo financiero (capítulo 9 de ingresos). La operación aporta liquidez sin mejorar por sí misma la capacidad de financiación.",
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
              q: "¿Qué porcentaje de sus recursos tributarios en términos normativos aporta cada comunidad de régimen común al Fondo de Garantía?",
              opciones: [
                "El 50 %, en simetría con la cesión del IRPF y del IVA",
                "Un porcentaje variable negociado cada año en el Consejo de Política Fiscal y Financiera",
                "El 75 %, quedando el resto ligado a su propia capacidad fiscal",
                "El 100 %, que después se reparte íntegramente por población ajustada",],
              correcta: 2,
              porque: [
                "La cesión del 50 % se refiere a la recaudación de esos impuestos, no a la aportación al Fondo.",
                "El porcentaje está fijado en la ley, no se negocia anualmente.",
                "Ese 25 % sin nivelar es lo que hace que el Fondo preserve el orden entre territorios.",
                "Con el 100 % de la capacidad normativa, el reparto por habitante ajustado sería idéntico tras el fondo. La ley fija la aportación en el 75 %.",],
            },
            {
              q: "A y B tienen igual población ajustada y capacidades de 1.200 y 800 por habitante ajustado. Tras la garantía quedan 1.050 y 950 y tras los demás fondos, 950 y 1.100. ¿Qué ilustra?",
              opciones: [
                "Que la comunidad B tiene mayor población ajustada que A",
                "Una inversión del orden inicial por efecto de los fondos posteriores",
                "Un error de cálculo, porque la nivelación no puede invertir el orden",
                "El funcionamiento normal del Fondo de Garantía, que iguala recursos",],
              correcta: 1,
              porque: [
                "El enunciado parte de igual población ajustada en ambas: la diferencia viene de los fondos.",
                "La ventaja de A de 100 tras la garantía pasa a ser una desventaja de 150 tras los demás fondos.",
                "No hay error: el sistema no garantiza la ordinalidad, y por eso el resultado es posible.",
                "El Fondo de Garantía acerca sin igualar y conserva el orden: 1.050 frente a 950.",],
            },
            {
              q: "¿Qué recoge la población ajustada que no recoge la empadronada?",
              opciones: [
                "La población activa, que es la que sostiene la recaudación",
                "El coste diferencial de prestar los servicios: edad, superficie, dispersión e insularidad",
                "La población corregida por los movimientos migratorios del último año",
                "La población equivalente a tiempo completo de los usuarios de los servicios",],
              correcta: 1,
              porque: [
                "El criterio es la necesidad de gasto, no la capacidad de generar ingresos.",
                "Atender a mil mayores dispersos cuesta más que a mil jóvenes concentrados, y el reparto lo reconoce.",
                "Los movimientos migratorios se reflejan ya en el padrón: el ajuste va por coste, no por actualización.",
                "No hay tal equivalencia a tiempo completo: los factores son demográficos y territoriales.",],
            },
            {
              q: "¿Por qué las cláusulas de statu quo dificultan reformar el sistema?",
              opciones: [
                "Porque impiden que el Estado aporte recursos adicionales al modelo",
                "Porque están recogidas en la Constitución y requieren reforma constitucional",
                "Porque exigen unanimidad formal en el Consejo de Política Fiscal y Financiera",
                "Porque mantener los recursos previos de cada territorio limita la redistribución con un presupuesto fijo",],
              correcta: 3,
              porque: [
                "El Estado sí puede aportar recursos nuevos, y de hecho ha sido la vía practicada para cerrar acuerdos.",
                "Están en la ley del sistema, no en la Constitución.",
                "La unanimidad no se exige formalmente; el bloqueo es político, no jurídico.",
                "Si se mantienen los recursos totales y ninguna comunidad puede perder, ninguna puede ganar. Con financiación adicional o compensaciones transitorias cambian las opciones.",],
            },
          ],
          nota: "Revisa si has distinguido capacidad normativa, participación bruta, transferencia neta y financiación final.",
        },
      ],
    },
    {
      titulo: "Para profundizar",
      contenido: [
        {
          tipo: "fuentes",
          items: [
            { t: "Ley 22/2009, arts. 8 a 10, 19 a 24 y disposición adicional séptima", d: "Capacidad tributaria, garantía, suficiencia, convergencia y evaluación quinquenal. Los arts. 30 y siguientes detallan las cesiones." },
            { t: "Informe de la Comisión de Expertos para la revisión del modelo de financiación autonómica (2017)", d: "Análisis de los criterios de necesidad, la nivelación y las alternativas de reforma." },
            { t: "Ley Orgánica 8/1980, de Financiación de las Comunidades Autónomas", d: "Marco de los recursos autonómicos, los tributos cedidos y la garantía de servicios fundamentales." },
            { t: "Ministerio de Hacienda, liquidación anual del sistema de financiación", d: "Publica comunidad a comunidad la capacidad tributaria, las transferencias de cada fondo y el resultado final. La fuente primaria para ver cuánto aporta y recibe cada territorio en cada capa." },
          ],
        },
      ],
    },
  ],
});
