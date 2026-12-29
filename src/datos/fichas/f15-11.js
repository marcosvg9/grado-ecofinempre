/* Ficha 15.11 — Agregación directa frente a indirecta y coherencia de agregados. */

import {ampliarSeries} from "../../avanzado/seriesPracticas.js";
export default ampliarSeries({
  codigo: "15.11",
  titulo: "Agregación directa frente a indirecta y coherencia de agregados",
  nivel: 4,
  bloque: "Ajuste estacional y series oficiales",
  tiempo: "4 h",
  nucleo:
    "El ajuste directo del total puede diferir de la suma de las partes ajustadas. Elegir un método exige evaluar la calidad de las series y las identidades que se deben preservar.",
  requiere: "15.05 X-11 frente a SEATS · 15.09 Benchmarking y conciliación · 15.07 Diagnósticos de calidad",
  abre: "15.12 Nowcasting · 10.08 Índices encadenados · 13.02 Equilibrio por producto",

  secciones: [
    {
      titulo: "Desarrollo",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Si dos ramas suman el total antes de ajustar, ¿se mantiene la igualdad después? Con el mismo filtro lineal fijo y el mismo tratamiento de los extremos, sí. Por ejemplo, la media móvil de la suma coincide con la suma de las medias móviles. Al estimar cada serie por separado pueden cambiar filtros, regresores, atípicos y transformaciones.",
            "El **ajuste directo** parte del agregado original. El **indirecto** agrega las series ya ajustadas con la regla que corresponda a su medición. En una magnitud aditiva basta sumar. En los índices encadenados hay que respetar el método de agregación.",
            "Si el ruido de las ramas se compensa al agregar, el ajuste directo puede estimar una señal más estable. El indirecto permite usar calendarios específicos y auditar la contribución de cada rama. Una serie corta o errática puede dar un ajuste poco fiable en el detalle.",
            "El argumento del tratamiento diferenciado es más fuerte de lo que parece. Las ramas no responden igual al calendario, como recordaba la ficha 15.03: la construcción depende mucho de los días hábiles y los servicios de no mercado, casi nada. Los atípicos son específicos: una huelga afecta a una rama, no al agregado en abstracto. Y sobre todo, **componentes con estacionalidad opuesta se cancelan parcialmente en el agregado**, de modo que el total puede tener una estacionalidad débil que oculta dos patrones fuertes y contrarios. El ejemplo numérico muestra hasta dónde llega ese efecto.",
            "Las directrices europeas admiten **estrategias mixtas**. Por ejemplo, se pueden ajustar directamente grupos suficientemente estables y agregarlos después. Publica el nivel elegido, los diagnósticos y el tratamiento de las discrepancias.",
            "En un cuadro aditivo distingue dos decisiones. Construir el total sumando las partes ajustadas asegura el cuadre por definición. Mantener un total ajustado directamente y modificar las partes para respetarlo requiere una regla de conciliación si la suma inicial difiere.",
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
            { nom: "El hecho de partida", sub: "De aquí viene todo lo demás.", cols: ["En general no se garantiza que ajustar(A+B) coincida con ajustar(A)+ajustar(B)"] },
            { nom: "Ajuste directo", sub: "El agregado como una serie más.", cols: ["Se ajusta el total. La suma de los ajustes individuales puede diferir"] },
            { nom: "Ajuste indirecto", sub: "Componente a componente.", cols: ["Se ajusta cada parte y se suman los resultados"] },
            { nom: "A favor del directo", sub: "Posible mejora de la señal.", cols: ["Parte del ruido puede compensarse al agregar"] },
            { nom: "A favor del indirecto", sub: "Tres razones distintas.", cols: ["Coherencia · calendario por rama · atípicos específicos"] },
            { nom: "Cancelación de patrones", sub: "Importa el peso de cada rama.", cols: ["Efectos de signo opuesto pueden compensarse parcial o totalmente"] },
            { nom: "Política de agregación", sub: "Explicar la decisión.", cols: ["Comparar la calidad de los enfoques y documentar las excepciones"] },
            { nom: "Lo inaceptable", sub: "Peor que cualquiera de las dos.", cols: ["Cambiar de criterio por conveniencia sin un protocolo ni un análisis de coherencia"] },
            { nom: "Práctica habitual", sub: "Cómo se resuelve de hecho.", cols: ["Si se fija un total directo y se exige aditividad, se pueden conciliar los componentes"] },
          ],
        },
      ],
    },

    {
      titulo: "Ejemplo numérico: turismo e industria en el mismo total",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "La serie del bloque se descompone en dos ramas que suman exactamente el total: **turismo**, que alcanza su máximo en el tercer trimestre, e **industria**, que alcanza su mínimo en el mismo trimestre porque cierra por vacaciones. Es un caso extremo a propósito, pero no irreal: es la estructura de muchas economías mediterráneas.",
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Factores estacionales", "T1", "T2", "T3", "T4"],
          filas: [
            ["Turismo", "0,6048", "0,9725", "1,6603", "0,7625"],
            ["Industria", "1,1410", "1,0882", "0,5078", "1,2630"],
            { celdas: ["Total", "0,9711", "1,0520", "0,8709", "1,1060"], clase: "total" },
          ],
          nota: "Los dos patrones son **casi opuestos**: en el tercer trimestre el turismo está un 66 % por encima de su tendencia y la industria un 49 % por debajo. Al sumarlos, el total queda solo un 13 % por debajo. **La estacionalidad del agregado es mucho más débil que la de sus partes**, y esa amortiguación es real pero engañosa: oculta que debajo hay dos economías moviéndose en direcciones contrarias.",
        },
        {
          tipo: "grafico",
          ejes: { x: "Trimestre", y: "Índice ajustado" },
          dominio: { x: [1, 12], y: [96, 111] },
          marcasX: [1, 4, 8, 12],
          marcasY: [98, 101, 104, 107],
          series: [
            {
              nombre: "Ajuste directo",
              color: "acento",
              etiquetaEn: [1.3, 109.8],
              puntos: [[1, 99.06], [2, 99.62], [3, 100.47], [4, 100.82], [5, 101.33], [6, 101.81], [7, 102.42], [8, 103.35], [9, 104.00], [10, 104.75], [11, 104.95], [12, 106.15]],
            },
            {
              nombre: "Ajuste indirecto",
              color: "alerta",
              trazo: "discontinuo",
              etiquetaEn: [5.6, 109.8],
              puntos: [[1, 98.30], [2, 99.59], [3, 101.22], [4, 100.76], [5, 101.16], [6, 101.87], [7, 101.84], [8, 103.60], [9, 104.37], [10, 104.88], [11, 102.75], [12, 106.68]],
            },
          ],
          nota: "Con los niveles del gráfico la discrepancia máxima es de **2,20 puntos** en T11 y la media absoluta es **0,49**. Ambas estimaciones proceden de los mismos datos, pero el orden de las operaciones cambia.",
        },
        {
          tipo: "parrafos",
          items: [
            "El caso que obliga a tomar la decisión en serio aparece al calcular las tasas. Entre el segundo y el tercer trimestre de 2024, el **ajuste directo da +0,60 %** y el **indirecto da −0,03 %**. Signos contrarios. Un comentarista que usara la primera serie diría que la economía siguió creciendo; con la segunda, que se estancó. Y ambas cifras se habrían obtenido con el mismo método, sobre los mismos datos, cambiando solo el orden de las operaciones.",
            "Los patrones opuestos ayudan a entender la suavidad del total bruto. La divergencia entre resultados depende también de los pesos de las ramas y de los factores estimados por separado. Con los mismos datos, aplicar un único filtro lineal a ambas ramas y al total eliminaría esa diferencia.",
            "Antes de elegir, mide estacionalidad residual, revisiones y estabilidad en los extremos con los mismos cortes de información. Comprueba después si el uso previsto exige que se cumpla una identidad. Una menor revisión media puede esconder errores grandes de signo opuesto, así que compara también revisiones absolutas.",
          ],
        },
      ],
    },

    {
      titulo: "Caso práctico: hacer cuadrar un cuadro entero",
      contenido: [
        {
          tipo: "parrafos",
          items: [
            "Lo anterior planteaba la elección para un agregado y dos componentes. En contabilidad nacional el problema es mucho mayor: hay que ajustar un cuadro con decenas de series que deben cumplir varias identidades a la vez, y la elección no se toma serie a serie sino para el conjunto.",
            "A precios corrientes, el PIB por el gasto debe ser coherente con la suma de valores añadidos más los impuestos netos sobre los productos. Si el ajuste por separado rompe varias identidades relacionadas, corregir una partida puede abrir otro descuadre. Escribe todas las restricciones antes de repartir las diferencias.",
            "La **coherencia temporal** exige precisar la referencia. El ajuste de calendario puede cambiar el total del año. Si el usuario exige una restricción anual, justifica qué total se mantiene, verifica que sea compatible con las demás restricciones y comprueba que la conciliación preserve los movimientos de corto plazo.",
            "Los **volúmenes encadenados** suelen perder aditividad incluso antes del ajuste. Para agregar indirectamente índices de tipo Laspeyres con encadenamiento anual, desencadena las series ajustadas, agrega sobre la base compatible y vuelve a encadenar siguiendo el método de la serie.",
            "Un control reproducible conserva tres cifras por periodo cuando la magnitud es aditiva. Guarda el total directo, la suma de componentes ajustados y el resultado publicado. Si hubo conciliación, conserva también los cambios aplicados a cada partida.",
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
            { t: "Dar por segura una discrepancia", d: "Un mismo filtro lineal fijo aplicado en condiciones idénticas conserva la suma. Al cambiar de modelo o transformación entre series puede perderse esa propiedad." },
            { t: "Elegir el método por el signo de la tasa", d: "Fija antes los criterios de comparación. Examina estacionalidad residual y estabilidad al incorporar nuevas observaciones." },
            { t: "Descartar un método mixto", d: "Puede haber una razón para ajustar directamente grupos intermedios y agregarlos después. Documenta dónde cambia el procedimiento y por qué." },
            { t: "Leer la estacionalidad suave de un agregado como estacionalidad débil", d: "Puede ocultar dos patrones fuertes y opuestos que se cancelan. En el ejemplo, el turismo está un 66 % por encima de su tendencia en el tercer trimestre y la industria un 49 % por debajo, y el total solo un 13 % por debajo. La amortiguación es real y a la vez engañosa sobre lo que ocurre debajo." },
            { t: "Ignorar que la elección puede cambiar el signo del crecimiento", d: "En el ejemplo, un trimestre da +0,60 % por ajuste directo y −0,03 % por indirecto: crecimiento frente a estancamiento, con los mismos datos y el mismo método, cambiando solo el orden de las operaciones. No es un caso patológico: ocurre cuando los componentes tienen patrones estacionales muy distintos." },
            { t: "Decidir solo por la heterogeneidad de las ramas", d: "Un calendario específico puede mejorar el ajuste por rama. Comprueba si hay suficiente señal en cada una y contrasta el resultado agregado con el directo." },
            { t: "Atribuir todo el residuo al ajuste", d: "Mide primero la diferencia en las series brutas. En volúmenes encadenados, la suma puede fallar incluso antes del ajuste." },
            { t: "Deducir el procedimiento a partir del cuadre", d: "La misma igualdad final puede proceder de una suma indirecta, una coincidencia de los filtros o una conciliación posterior. Consulta los metadatos." },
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
            "Este es el punto donde el ajuste estacional choca de frente con la exigencia central del sistema de cuentas, que es la coherencia interna.",
          ],
          lista: [
            "En un equilibrio de recursos y empleos a precios corrientes hay que precisar qué cifras se ajustan por separado y cuáles se construyen por saldo.",
            "Conserva los diagnósticos por rama. Una mejora en el agregado puede ocultar un calendario mal especificado en una actividad concreta.",
            "Si impones una restricción anual y otra entre partidas, verifica que los márgenes sean compatibles. Un total anual bruto puede incorporar un efecto de calendario que la serie trimestral ajustada ya ha eliminado.",
            "En volúmenes encadenados revisa el método de la ficha 10.08 antes de sumar niveles. El encadenamiento y los distintos procedimientos de ajuste pueden contribuir a la discrepancia observada.",
            "Para calcular contribuciones al crecimiento usa los pesos y las fórmulas correspondientes a la serie. Si una partida absorbe un residuo, separa ese ajuste al interpretar su contribución económica.",
          ],
          cierre:
            "Deja constancia de la regla de agregación y muestra si cambiarla altera la conclusión económica del trimestre.",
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
              q: "¿Por qué la suma de las series ajustadas no coincide con la serie ajustada de la suma?",
              a: "Los ajustes estimados por separado pueden usar modelos, factores y transformaciones diferentes. Si se aplica exactamente el mismo filtro lineal fijo con idéntico tratamiento de extremos sí se conserva la suma.",
            },
            {
              q: "El turismo tiene un factor de 1,66 en el tercer trimestre y la industria de 0,51, pero el total tiene 0,87. ¿Qué está ocurriendo?",
              a: "Los dos patrones son casi opuestos y se cancelan parcialmente al agregar. El turismo está un 66 % por encima de su tendencia y la industria un 49 % por debajo, y el total queda solo un 13 % por debajo. La estacionalidad del agregado es mucho más débil que la de sus partes, lo que amortigua la cifra pero oculta que debajo hay dos economías moviéndose en direcciones contrarias.",
            },
            {
              q: "Un trimestre da +0,60 % por ajuste directo y −0,03 % por indirecto. ¿Cuál es correcto?",
              a: "Los signos difieren en 0,63 puntos porcentuales. Las tasas proceden de dos cálculos distintos. Compara los diagnósticos y la estabilidad de las revisiones antes de elegir. Si la conclusión depende de la especificación, informa de esa sensibilidad.",
            },
            {
              q: "¿Cuándo es preferible el ajuste indirecto y cuándo el directo?",
              a: "Estudiaría el indirecto si las ramas tienen calendarios propios y ajustes fiables. Probaría el directo si al agregar se reduce mucho el ruido. Compararía la estacionalidad residual y las revisiones en los mismos cortes y documentaría si necesito coherencia exacta.",
            },
            {
              q: "Dos ramas a precios corrientes ajustadas suman 98 M€ y el total directo es 100 M€. El cuadro publicado suma 100 M€. ¿Qué información pedirías para reconstruirlo?",
              a: "Faltan 2 M€ para alcanzar la referencia directa. Si se mantuvo ese total, pide las correcciones por rama y comprueba que suman +2 M€. Contrasta además la fecha de corte y el método. En una serie encadenada habría que comprobar primero si procede sumar los niveles.",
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
              q: "El factor estacional del agregado es 0,87 mientras el turismo tiene 1,66 y la industria 0,51. ¿Qué indica el 0,87?",
              opciones: [
                "Que el agregado tiene estacionalidad débil",
                "Que hay un error en el cálculo de los factores",
                "Que el agregado debe ajustarse con un filtro más corto",
                "Que dos patrones opuestos se cancelan en parte",
              ],
              correcta: 3,
              porque: [
                "Leer la suavidad del agregado como estacionalidad débil oculta precisamente lo que está pasando debajo.",
                "No hay error: la cancelación es un resultado aritmético normal al sumar componentes con patrones opuestos.",
                "El filtro no resuelve un problema de heterogeneidad entre componentes.",
                "Que dos patrones fuertes y opuestos se están cancelando parcialmente en el total. Ajustar directamente un agregado así estimaría un patrón promedio que no describe bien a ninguna de las partes.",
              ],
            },
            {
              q: "¿Es reproducible cambiar entre ajuste directo e indirecto por conveniencia, sin documentar los criterios ni comprobar la coherencia?",
              opciones: [
                "No. Se necesitan criterios explícitos y controles de coherencia",
                "No, salvo en cuadros con menos de diez partidas",
                "Sí, si documenta la elección partida por partida",
                "Sí: aprovecha lo mejor de cada enfoque",
              ],
              correcta: 0,
              porque: [
                "Pueden usarse enfoques distintos si la decisión se justifica y se informa de las propiedades de agregación. El problema aquí es la falta de criterios reproducibles.",
                "El número de partidas no cambia el argumento.",
                "El supuesto excluye expresamente una política documentada.",
                "Una estrategia mixta requiere reglas explícitas. Seleccionar el resultado que conviene en cada periodo impide evaluar su estabilidad.",
              ],
            },
            {
              q: "¿En qué se diferencian la no aditividad de los volúmenes encadenados y la del ajuste estacional?",
              opciones: [
                "La del encadenamiento es corregible y la del ajuste no",
                "La del ajuste solo afecta a series trimestrales",
                "Pueden aparecer por mecanismos distintos",
                "Son la misma cosa vista desde dos ángulos",
              ],
              correcta: 2,
              porque: [
                "La agregación de volúmenes requiere una base compatible. Las discrepancias de ajuste pueden conciliarse si la identidad es aditiva.",
                "El ajuste de series mensuales también puede usar modelos distintos por componente.",
                "El encadenamiento puede producir una diferencia en datos brutos. Ajustar por separado también puede introducir diferencias en una magnitud inicialmente aditiva.",
                "Para distinguirlas hay que revisar la regla de agregación y los modelos aplicados.",
              ],
            },
            {
              q: "Un cuadro de cuentas trimestrales ajustado cuadra perfectamente. ¿Significa que no hubo discrepancia?",
              opciones: [
                "No, pero la discrepancia es siempre despreciable",
                "Sí, si se ha usado ajuste indirecto",
                "No. Puede haber habido conciliación o una agregación indirecta",
                "Sí: si cuadra, las series ajustadas son aditivas",
              ],
              correcta: 2,
              porque: [
                "Puede ser considerable, hasta cambiar el signo del crecimiento de un trimestre.",
                "Un total indirecto aditivo cuadra por construcción. El resultado directo podría coincidir o diferir.",
                "Una suma coherente puede resultar del ajuste indirecto o de conciliar series antes discrepantes. Para saberlo hay que consultar el método.",
                "El cuadre final no revela qué ocurrió antes de publicar.",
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
            { ref: "Eurostat · ESS Guidelines on Seasonal Adjustment (2024)", url: "https://ec.europa.eu/eurostat/documents/3859598/19355229/KS-GQ-24-012-EN-N.pdf/be954db6-64f5-c1a2-a0b8-0b4de2a5c707", nota: "Apartados 5.3, 5.4 y 5.6 sobre restricciones anuales, métodos mixtos y encadenamiento." },
            { ref: "Eurostat, Handbook on Quarterly National Accounts", nota: "el tratamiento conjunto de la coherencia contable y la temporal, y las técnicas de conciliación de cuadros completos." },
            { ref: "Fondo Monetario Internacional, Quarterly National Accounts Manual", nota: "la discusión práctica sobre dónde colocar la discrepancia y cómo documentarla para que el usuario pueda interpretarla." },
            { ref: "Ghysels y Osborn, The Econometric Analysis of Seasonal Time Series", nota: "el tratamiento formal de por qué el ajuste no conmuta con la agregación y qué condiciones harían falta para que lo hiciera." },
          ],
        },
      ],
    },
  ],
});
