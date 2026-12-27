# Contabilidad, empresa y sector público

Las 42 fichas anteriores de los bloques 5, 6, 9 y 18 conservan sus códigos y sus preguntas. Las seis incorporaciones ocupan el final de los bloques respectivos. En conjunto se añaden 48 seminarios, 144 casos y 288 cálculos corregibles. El simulador de cada caso modifica la primera entrada. La escala del 100 % reproduce la observación o el supuesto de partida.

## Itinerarios de aplicación

| Ficha | Decisión | Control de diagnóstico |
| --- | --- | --- |
| [5.15](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/5.15) | Contrastar la intensidad de emisiones con el volumen | Con un 15 % más de actividad y una mejora del 10 %, las emisiones aumentan un 3,5 %. |
| [6.11](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/6.11) | Dimensionar la financiación de tesorería | En el primer caso se necesitan 270 M€ para mantener 250 M€ de reserva. |
| [7.11](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/7.11) | Cubrir el pago de una factura en USD | Con el 100 % cubierto, mueve el contado. El coste queda en 925.925,93 € y cambia el ahorro frente al pago libre. |
| [7.12](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/7.12) | Valorar una opción de inversión | Distingue la prima de la diferencia respecto al compromiso irrevocable. |
| [18.09](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/18.09) | Conciliar presupuesto y devengo | Un aumento de gastos pendientes reduce el saldo en el supuesto del ejercicio. |
| [18.10](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/18.10) | Comparar reglas de elección | Comprueba la mediana por pares y explica por qué las mayorías del ejemplo de tres programas forman un ciclo. |

## Cifras empresariales

[Inditex, informe del ejercicio 2024 remitido a la CNMV](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B97b08ff7-fe8c-4419-8726-52d3d715e7ea%7D). Importes en millones de euros salvo indicación expresa. Se utilizan los cuadros de ventas por formato y zona, gastos, caja de gestión, estados consolidados y anexo I. El cierre corresponde al 31 de enero de 2025.

- Para los tres primeros trimestres estancos las parejas de ventas y coste de ventas en positivo son (8.150, 3.210), (9.915, 4.314) y (9.357, 3.608). En el tercero la resta de partidas redondeadas da 5.749, mientras que el margen publicado es 5.750.
- Para 6.07 se toman medias de los dos cierres de activo y patrimonio, y beneficio consolidado con minoritarios. En 6.08 se descuentan los pagos fijos por arrendamiento de 1.802 una sola vez. Los 9.288 del EFE pasan a 7.486 en el cuadro de gestión. La inversión de 2.672 deja 4.814.
- Los supuestos de garantías, estructura de voto, pagos, financiación, producción, fiscalidad, reparto de costes y decisiones comerciales son simulaciones. Se utiliza la escala del grupo para construir problemas independientes. El [PGC español](https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884) aporta el marco de los ejercicios de contabilidad individual.
- [Cuenta de emisiones a la atmósfera del INE](https://www.ine.es/dyngs/Prensa/CEA2024.htm). El taller 5.15 comparte el [extracto por rama](emisiones.csv) con 29.08. Una milésima del agregado expresado en miles de toneladas conserva el valor numérico al expresarla en toneladas. Es una empresa hipotética.
- [BCE, cambio de referencia del 31 de diciembre de 2024](https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2024/12/20241231.pdf). En 7.11 se divide el importe en dólares por el cambio en USD/EUR. En 7.12 se reutilizan las tres referencias de euríbor del [bloque financiero](Prioridad5.md) para descontar los pagos neutrales al riesgo del árbol didáctico.

## Cifras públicas

- 18.01–18.04 utilizan las [series trimestrales de las CTNFSI](../../src/avanzado/datos5.js) del proyecto fiscal. Se suman los cuatro trimestres de cada año entre 2023 y 2025. El sector S.13 abarca todas las administraciones. Las fases de ejecución de un programa hipotético no representan la ejecución real de los PGE.
- 18.05 y 18.07–18.10 usan la tabla 58 de [Haciendas locales en cifras 2023](https://www.hacienda.gob.es/cdi/sgfal/hhll%20en%20cifras/hhll-en-cifras-2023.pdf#page=67), en miles de euros. Los tres estratos elegidos no agotan el conjunto de municipios. Para el estrato de hasta 5.000 habitantes el ahorro reconstruido es 922.021 frente a los 922.022 publicados. Solo se observan ingresos y gastos corrientes. Transferencias, muestras de auditoría, facturas pendientes y preferencias son hipótesis.
- 18.06 emplea el cuadro 1.9.4 de la [liquidación del sistema de financiación de 2023](https://www.hacienda.gob.es/CDI/Sist%20Financiacion%20y%20Deuda/Informaci%C3%B3nCCAA/Cuadros-Liquidacion-2023.pdf#page=29). La columna de liquidación se reconstruye a partir de participación, aportación y entregas a cuenta. Para Cataluña hay una discrepancia de 0,01 miles de euros entre la reconstrucción y el importe oficial.

## Reproducción

Cada CSV tiene tres filas. Los programas descargables incluyen el CSV y se ejecutan sin conexión con R base o Python 3. La primera columna identifica el caso y las dos siguientes de la salida corresponden a los controles del formulario. Conserva los decimales hasta el final.

Desde la raíz, `npm run build` valida el temario, las preguntas y las pruebas. `npm run contrastar` ejecuta los programas en ambos lenguajes y compara sus salidas con la web. `npm run portatil` genera la edición autónoma. Los controles específicos están en [prioridad6.test.mjs](../../pruebas/prioridad6.test.mjs).
