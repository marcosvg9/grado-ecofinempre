# Datos reales · Fuentes y método

Edición del 23/12/2026. Los CSV guardan los valores utilizados en los ejercicios. Cada fuente tiene su propio corte. Una descarga posterior desde la web puede incluir revisiones.

Los CSV están en UTF-8 con marca de orden de bytes, campos separados por punto y coma y decimales con coma. Las tasas se expresan en porcentaje. Las diferencias entre tasas se miden en puntos porcentuales.

## Cómo reproducir los resultados

Ejecuta `python3 resolver.py` o `Rscript --vanilla resolver.R` en esta carpeta. Cada fila contiene las tres respuestas numéricas del caso inicial en el orden de la pantalla. Los programas conservan la precisión hasta el final. Para repetir los casos de octubre usa la opción --octubre. El fichero INE-CNTR.csv contiene diciembre y el fichero INE-CNTR-2026-10-30.csv conserva el avance. También puedes abrir los CSV con una hoja de cálculo.

| Caso | Selección inicial | Unidades de las tres respuestas |
|---|---|---|
| 1. ¿Qué ramas impulsan la remuneración de asalariados? | 23/12/2026 · Segunda publicación · 2026T3 · Interanual · G–I · Comercio, transporte y hostelería | % / p. p. / % |
| 2. De la nómina al PIB | 23/12/2026 · Segunda publicación · 2026T3 · Interanual | M€ / p. p. / p. p. |
| 3. Dos medidas de productividad | 23/12/2026 · Segunda publicación · 2026T3 · Puestos equivalentes | % / % / % |
| 4. ¿Cuánto crece el PIB en volumen? | 23/12/2026 · Segunda publicación · 2026T3 · Interanual | % / % / % |
| 5. El PIB en dos fechas de publicación | 2026T2 · Zona euro · Intertrimestral | p. p. / p. p. / p. p. |
| 6. El diferencial de inflación | noviembre · Zona euro | p. p. / p. p. / p. p. |
| 7. Más deuda y menor peso en el PIB | 23/12/2026 · Segunda publicación · Hogares e ISFLSH | % / % / p. p. |
| 8. Del euríbor a la cuota mensual | Noviembre de 2025 · 150.000 € · 20 años · 0,75 p. p. | pb / € / € |

Las preguntas y los gráficos son de elaboración propia. El CLU por hora es un cálculo del ejercicio. La ratio deuda/PIB se reconstruye con los cuatro últimos trimestres de PIB nominal ajustado en una edición posterior a las cuentas financieras. Se conserva la ratio oficial como referencia. Las cuotas se simulan sobre la misma deuda pendiente, sin comisiones, seguros ni límites.

## INE-CNTR.csv

INE · Contabilidad Nacional Trimestral de España, principales agregados (237). Corte de las tablas del 23/12/2026. Últimos 15 trimestres en esa extracción (nult=15). D = definitivo en 2023 y P = provisional desde 2024. Series ajustadas de estacionalidad y calendario. Se excluyeron las series sin observaciones. El CSV reúne las cuatro tablas. Los filtros se muestran como variable y valor. Los enlaces a tablas vivas pueden mostrar revisiones posteriores.

Diccionario-INE.csv identifica las 26 series y sus unidades. Los niveles son nacionales y los agregados de empleo corresponden al total de actividades. La columna servicios incluye de G a T. Para sumar las diez ramas se utilizan sus siete componentes en lugar de sumar dos veces los servicios. El estado se refiere a la edición de cada trimestre.

[INE · 67822 · PIB pm Oferta (Indices de volumen encadenado)](https://www.ine.es/jaxiT3/Tabla.htm?t=67822)

Filtros de la consulta · 544:274530, 482:17134, 3:72.

[INE · 67825 · PIB pm Rentas (Precios corrientes)](https://www.ine.es/jaxiT3/Tabla.htm?t=67825)

Filtros de la consulta · 544:274530, 482:17134, 481:275, 481:22235, 481:22236, 494:23149, 494:23150, 494:23152, 494:23153, 494:23154, 494:23155, 494:23156, 494:23157, 494:23158, 494:23159, 494:23160, 482:17130, 481:281, 3:72.

[INE · 67827 · Empleo por ramas de actividad](https://www.ine.es/jaxiT3/Tabla.htm?t=67827)

Filtros de la consulta · 386:21332, 552:283962, 11:269, 11:20392, 544:274530, 393:23092, 393:316950, 3:72.

[INE · 67828 · Productividad y costes laborales](https://www.ine.es/jaxiT3/Tabla.htm?t=67828)

Filtros de la consulta · 11:370069, 11:370068, 11:370067, 11:370066, 544:274530, 3:17056.

[Segunda publicación de 2026T3 · 23/12/2026](https://www.ine.es/dyngs/Prensa/CNTR3T26.htm)

## INE-CNTR-2026-10-30.csv

INE · Contabilidad Nacional Trimestral de España, principales agregados (237). Corte de las tablas del 30/10/2026. Últimos 15 trimestres en esa extracción (nult=15). D = definitivo en 2023 y P = provisional desde 2024. Series ajustadas de estacionalidad y calendario. Se excluyeron las series sin observaciones. El CSV reúne las cuatro tablas. Los filtros se muestran como variable y valor. Los enlaces a tablas vivas pueden mostrar revisiones posteriores.

Diccionario-INE.csv identifica las 26 series y sus unidades. Los niveles son nacionales y los agregados de empleo corresponden al total de actividades. La columna servicios incluye de G a T. Para sumar las diez ramas se utilizan sus siete componentes en lugar de sumar dos veces los servicios. El estado se refiere a la edición de cada trimestre.

[INE · 67822 · PIB pm Oferta (Indices de volumen encadenado)](https://www.ine.es/jaxiT3/Tabla.htm?t=67822)

Filtros de la consulta · 544:274530, 482:17134, 3:72.

[INE · 67825 · PIB pm Rentas (Precios corrientes)](https://www.ine.es/jaxiT3/Tabla.htm?t=67825)

Filtros de la consulta · 544:274530, 482:17134, 481:275, 481:22235, 481:22236, 494:23149, 494:23150, 494:23152, 494:23153, 494:23154, 494:23155, 494:23156, 494:23157, 494:23158, 494:23159, 494:23160, 482:17130, 481:281, 3:72.

[INE · 67827 · Empleo por ramas de actividad](https://www.ine.es/jaxiT3/Tabla.htm?t=67827)

Filtros de la consulta · 386:21332, 552:283962, 11:269, 11:20392, 544:274530, 393:23092, 393:316950, 3:72.

[INE · 67828 · Productividad y costes laborales](https://www.ine.es/jaxiT3/Tabla.htm?t=67828)

Filtros de la consulta · 11:370069, 11:370068, 11:370067, 11:370066, 544:274530, 3:17056.

[Avance de 2026T3 · 30/10/2026](https://www.ine.es/dyngs/Prensa/avCNTR3T26.htm)

## Eurostat-PIB.csv

Eurostat · namq_10_gdp. La edición del 07/12/2026 precede a la publicación española del 23/12/2026. Se conserva para comparar países en una misma fecha. Cuatro trimestres desde 2025T4. Las columnas con t indican tasas intertrimestrales y con a, interanuales. Los sufijos oct y dic identifican la publicación de 2026. EA21 y EU27 son agregados.

[Eurostat · PIB en volumen · Avance del 30/10/2026](https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-30102026-ap)

[Eurostat · PIB en volumen · Estimación del 07/12/2026](https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-07122026-ap)

## Eurostat-IPCA.csv

Eurostat · prc_hicp_minr. Índice general armonizado, tasas interanuales en porcentaje. España, Alemania, Francia, Italia, Portugal, zona euro y Unión Europea.

[Eurostat · IPCA de noviembre · 17/12/2026](https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-17122026-ap)

## BdE-Deuda.csv

Banco de España · Deuda consolidada en miles de millones de euros en junio de 2025 y 2026. La columna ratio recoge el porcentaje publicado sobre el PIB de junio de 2026. Para sociedades no financieras se excluye la deuda frente al propio sector.

[Banco de España · Cuentas financieras · 08/10/2026](https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/cuentas-financieras-2t2026.html)

## BdE-Euribor.csv

Banco de España · Media mensual del euríbor a un año en porcentaje. Se muestran tres observaciones concretas, separadas por intervalos de distinta longitud.

[Banco de España · Euríbor de noviembre de 2025 · 01/12/2025](https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-2217-en-noviembre.html)

[Banco de España · Euríbor de octubre y noviembre de 2026 · 01/12/2026](https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html)

[Banco de España · Método de amortización francés](https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/simulador_prestamo_hipotecario_personal.html)
