# Series temporales, microeconomía y macroeconomía

## Cómo reproducir los 45 seminarios

Cada ficha añade tres casos con dos resultados, cálculo paso a paso, una pregunta de interpretación y un simulador que permite escoger la base. El 100 % del control reproduce la observación inicial de ese caso. Los programas descargados incluyen el CSV y se ejecutan sin conexión. Las columnas x, y, z, w, u y v están identificadas en el encabezado del programa y junto a las descargas. La comprobación compara los valores sin redondear. El formulario admite dos decimales.

Los supuestos sobre elasticidades, costes, persistencias, cambios de política y errores de predicción se introducen para el ejercicio. Ningún ajuste simulado sustituye el resultado de la fuente. Las fichas 15.05 y 15.06 reproducen un filtro y un control de redondeo, respectivamente. Para repetir una corrida de JDemetra+ se necesitan además el entorno, el calendario y la especificación originales.

### Datos y versiones

- [CNTR · INEbase 67825](https://www.ine.es/jaxiT3/Tabla.htm?t=67825). D.1, D.11 y D.12, base trimestral, precios corrientes, millones de euros. Series sin ajuste CNTR7492, CNTR7495 y CNTR7498. Controles ajustados CNTR7362, CNTR7365 y CNTR7368. Se conservan 2023T1 a 2026T3 de la edición del 23 de diciembre de 2026. Para los casos de revisión se usa además el [archivo de octubre](../datos/Fuentes.md). Las discrepancias de 16.02 a 16.04 se inducen al combinar ediciones y no representan errores del INE.
- [EPA · INEbase 65291](https://www.ine.es/jaxiT3/Tabla.htm?t=65291). Total nacional de ambos sexos en miles de personas, 2026T1 a 2026T3. EPA387793, EPA387794 y EPA387800 para población de 16 o más años, activos y parados.
- [Presupuestos familiares · INEbase 73844](https://www.ine.es/jaxiT3/Tabla.htm?t=73844). Cantidad media consumida por hogar y valor unitario, ejercicios de 2023 a 2025. Pan EPF583058 y EPF583055, leche entera de origen animal EPF582974 y EPF582971, aceite de oliva EPF582938 y EPF582935. Se usa una unidad física de cada rúbrica con su correspondiente valor unitario. Las cestas de cálculo son parciales y el valor unitario medio no es un precio homogéneo.
- [Cuentas sectoriales y manufacturas](SEC.md), [emisiones de residentes y pasajeros](README.md) y [CNTR, IPCA y euríbor](../datos/Fuentes.md). Se mantienen las fechas y unidades de los archivos originales. Las descargas de cada seminario identifican la fuente y el periodo.
- [FMI, manual de cuentas trimestrales](https://www.imf.org/external/pubs/ft/qna/pdf/2017/QNAManual2017text.pdf) y [Hyndman y Athanasopoulos, capítulo 11](https://otexts.com/fpp3/hierarchical-forecasting.html). En 15.09 el control es único, sin condición inicial. En 15.10 se distribuye una discrepancia condicionando una predicción dada. En 16.04 la matriz diagonal es supuesta. En 16.05 se estima y contrae una covarianza a partir de tres errores consecutivos.

### Proyectos profesionales

**05 · Transición energética.** El [balance de Red Eléctrica de 2024](https://www.ree.es/es/sala-de-prensa/actualidad/nota-de-prensa/2025/03/la-produccion-renovable-crece-en-Espana-un-10-3-por-ciento-2024-alcanza-mayores-registros) se conserva en [29.csv](29.csv). Los factores de planta, vertidos, inversión y financiación son escenarios de prefactibilidad. La cuota está redondeada y la sustitución anual no garantiza cobertura horaria.

**06 · Valoración de Inditex.** Se usa el [informe de resultados depositado en la CNMV](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B97b08ff7-fe8c-4419-8726-52d3d715e7ea%7D) y las [cuentas consolidadas](https://www.inditex.com/itxcomweb/api/media/d2407831-0359-41b2-ba3e-654383b27ffb/Cuentasanualeseinformedegestion2024consolidado.pdf?t=1742203269059). Los años son ejercicios fiscales. El flujo de gestión se obtiene del cuadro de caja libre. La valoración independiente parte del EBIT, normaliza inversión e impuestos y trata los alquileres como financiación. Los parámetros de crecimiento, reinversión y descuento son supuestos y no se emplean cotizaciones actuales.

**07 · Carteras.** Los [cierres históricos](indices1998.csv) proceden de [EuStockMarkets](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html). El entrenamiento usa los cierres 1460 a 1760. Los 100 retornos de prueba terminan en la sesión 1860. Se descartan divisas y costes. La tabla de resultados evalúa el peso de mínima varianza, 50/50 y ambos extremos. El análisis posterior del mando no altera los pesos estimados.

## Controles

Ejecuta `npm run build` para regenerar índices, validar fichas y pasar las pruebas. Con Python 3.8 o posterior y R instalados, `npm run contrastar` ejecuta los mismos scripts de las descargas y coteja sus filas con JavaScript. `npm run portatil` crea la versión autónoma. Los borradores de proyectos se conservan dentro de la pestaña. Descarga el informe antes de cerrarla.
