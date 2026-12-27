# Seminarios de contabilidad nacional y proyectos 02 a 04

Las fichas 10.01–10.11, 12.01–12.10 y 13.01–13.10 usan tres observaciones cada una. Los mandos cambian un único dato y dejan fijos los demás. Cuando una identidad deja de cumplirse se trata de una prueba de sensibilidad parcial. La información observada y los supuestos se distinguen en cada ejercicio.

## Origen y alcance

- [INE · Operaciones](https://www.ine.es/jaxiT3/Tabla.htm?t=62265) y [saldos](https://www.ine.es/jaxiT3/Tabla.htm?t=62266) de las cuentas trimestrales no financieras de los sectores institucionales. Se han tomado 2026T2, 2026T1 y 2025T4, datos base sin ajuste, en millones de euros. No se infiere tendencia trimestral a partir de niveles brutos. En [seriesSEC.js](../../src/avanzado/seriesSEC.js) cada serie tiene un código INEbase. S.14 y S.15 aparecen juntos. Los flujos de S.2 se leen desde la perspectiva del resto del mundo.
- [CNTR y archivos del 30 de octubre y 23 de diciembre de 2026](../datos/Fuentes.md). Los ejercicios de PIB y CLU usan series ajustadas. En 10.10 las columnas distinguen ediciones de un mismo trimestre. En 10.09 puede haber una diferencia de redondeo con el CLU publicado.
- [Eurostat · nama_10_a64](https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table?lang=en). Manufacturas de Alemania, Francia y Portugal en 2024. P.1 y P.2 a precios corrientes del archivo de la ficha 10.12. La capitalización del 1 % en 13.03 es hipotética, al igual que el proyecto colectivo de 10.05 y la pérdida de tenencia en 13.10.
- [ECV · 59970](https://www.ine.es/jaxiT3/Tabla.htm?t=59970). S80/S20 y Gini sin alquiler imputado. Total nacional y ambos sexos. La fecha es el año de encuesta.
- [SEC 2010 · Reglamento 549/2013](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32013R0549). En particular, el anexo A trata unidades y sectores en el capítulo 2, productos y distribución en el 3 y el 4, secuencia de cuentas en el 8 e intermediación en el 14.

## Proyectos transversales

1. **Previsión en tiempo real**. El [archivo del PIB](../../src/avanzado/mesaPIB.js) conserva fechas y enlaces por trimestre. Desde 2025T3 se reestiman dos regresiones ridge con las seis o más observaciones anteriores, a partir de las primeras publicaciones. El primer modelo usa el ICM y el segundo añade el IPI. La penalización unitaria recae sobre pendientes de tasas en unidades porcentuales. La pérdida de evaluación se mide contra los avances y el peso del simulador se explora después de conocer los resultados.
2. **Reforma laboral**. EPA anual de [asalariados privados](https://www.ine.es/jaxiT3/Tabla.htm?t=65979) y [públicos](https://www.ine.es/jaxiT3/Tabla.htm?t=65980), 2019–2025. Ambos sexos, total de edades, total y temporales en miles. Los cambios de brecha son descriptivos. El periodo previo incluye la pandemia y el sector público tuvo su propia política de estabilización.
3. **Pensiones**. [INE · 36712](https://www.ine.es/jaxiT3/Tabla.htm?t=36712), serie PROP90171 de la proyección 2026–2041 para el total nacional. Solo se toma del INE la relación demográfica proyectada. La cobertura, pensión, proporción de cotizantes y aportación son supuestos docentes.

## Reproducción

Cada programa incorpora su CSV. En las fichas, las columnas x, y, z y w se describen junto a la descarga y en la primera línea del script. Las columnas a y b son los dos resultados solicitados. En los proyectos, la última fila de control devuelve las cinco respuestas. Ejecuta `npm run contrastar` con R y Python para comparar todas las filas con la aplicación. Los datos se conservan incluso si INEbase revisa una serie posteriormente.

Filtros de extracción de INEbase. El límite expresa los últimos periodos solicitados antes de seleccionar las observaciones docentes. Las combinaciones sin observación se excluyeron.

| Tabla | Límite | Filtros de variable y valor |
|---|---|---|
| 65979 | 28 | 18:454, 357:10559, 119:10739, 119:10755 |
| 65980 | 28 | 18:454, 357:10559, 119:10739, 119:10755 |
| 59970 | 5 | 18:454, 356:15668, 260:284219, 260:284216 |
| 36712 | 60 | 349:16473 |
| 62265 | 4 | 589:291981, 481:311088, 481:310888, 481:22246, 481:22250, 481:22262, 480:311099, 480:311100, 525:310444, 525:310445, 3:72 |
| 62265 | 4 | 589:292673, 480:17133, 480:22220, 481:17140, 481:22239, 481:311094, 481:22246, 481:22250, 481:22262, 481:22267, 481:22273, 481:22274, 481:22275, 525:310444, 525:310445, 3:72 |
| 62266 | 4 | 589:291985, 589:292673, 482:17134, 482:17138, 482:17136, 482:310443, 482:17125, 482:17146, 482:212, 3:72 |
| 62265 | 4 | 589:291985, 480:17132, 480:146, 480:150, 480:151, 480:152, 480:311087, 480:311098, 525:310445, 3:72 |
| 62265 | 4 | 589:291985, 480:151, 480:152, 525:310444, 3:72 |
| 62265 | 4 | 589:291984, 480:151, 480:152, 481:275, 481:17140, 481:22273, 481:17142, 525:310444, 525:310445, 3:72 |
| 62266 | 4 | 589:291985, 482:310439, 482:17126, 482:17144, 482:17145, 3:72 |
