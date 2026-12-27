# Finanzas y proyectos profesionales 08 a 10

Los 21 seminarios presentan tres casos por ficha. En cada caso se calculan dos resultados y se modifica la primera entrada. El 100 % del control reproduce la base. El código de R y Python incluye las mismas entradas que el CSV. Los cálculos conservan decimales hasta la presentación. Los contratos, tipos de descuento, operaciones y precios hipotéticos se usan con fines docentes.

## Finanzas corporativas y mercados

- **7.01–7.03, 7.05–7.06 y 8.01–8.03.** Se usa el euríbor a doce meses de [noviembre de 2025](https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-2217-en-noviembre.html) y de octubre y noviembre de 2026. Las referencias del Banco de España se conservan en [coyuntura.js](../../src/datos/coyuntura.js). El índice actúa como ancla de los escenarios. Una curva plana o un segundo vencimiento hipotético requieren supuestos adicionales.
- **7.04, 7.07–7.10 y 8.04.** [Inditex, resultados 2024 remitidos a la CNMV](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B97b08ff7-fe8c-4419-8726-52d3d715e7ea%7D). Se emplean ventas de 38.632 M€, EBIT de 7.554 M€, BPA de 1,884 €, dividendo propuesto de 1,68 € con 1,13 € ordinarios y el cuadro de caja de la página 5. El flujo de 7.486 M€ incorpora la variación de circulante y el ajuste por pagos fijos de arrendamiento. La inversión publicada asciende a 2.672 M€. Los escenarios de expansión y compra son ficticios.
- **8.05–8.11.** [EuStockMarkets, paquete datasets de R](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html). Los cierres de las sesiones 1560, 1660, 1760 y 1860 delimitan tres ventanas de 100 rendimientos simples en porcentaje. Dos ventanas contiguas comparten un nivel de cierre. Los rendimientos diarios se utilizan una sola vez. Las varianzas y covarianzas se dividen por 99. Se exportan entradas con hasta ocho decimales. La regla de tendencia usa el cierre de cien sesiones antes de cada inicio. El VaR histórico al 95 % toma el percentil por rango más próximo y el ES la media de las cinco pérdidas mayores. Los contratos de derivados son sintéticos.

Para reconstruir la primera ventana en R se puede ejecutar el siguiente fragmento.

```r
precios <- EuStockMarkets[1560:1660, c("DAX", "CAC")]
r <- 100 * (precios[-1, ] / precios[-101, ] - 1)
colMeans(r)
cov(r)
perdidas <- sort(-r[, "DAX"])
c(VaR = perdidas[95], ES = mean(perdidas[96:100]))
```

## 08 · Política fiscal

El [extracto trimestral](../../src/avanzado/datos5.js) corresponde a España, 2023T1–2025T4, sin ajuste estacional ni de calendario, en millones de euros corrientes. Se guarda el corte de las CTNFSI que llega a 2026T2. Las revisiones posteriores pueden alterar los históricos.

| Fuente | Series y selección |
| --- | --- |
| [INE 62265](https://www.ine.es/jaxiT3/Tabla.htm?t=62265) | S.13, ingresos CTNFSI9706, gastos CTNFSI9709 e intereses pagados CTNFSI9637 |
| [INE 62266](https://www.ine.es/jaxiT3/Tabla.htm?t=62266) | B.9 de S.13 CTNFSI10791 y PIB de la economía CTNFSI10870 |

Se agregan flujos antes de obtener ratios. La simulación a un año emplea deuda inicial del 100 % del PIB y coste efectivo del 4 %, sin ajustes stock-flujo. El crecimiento nominal central es del 3 %. Véase la [identidad de dinámica de deuda del FMI](https://www.imf.org/external/region/tlm/rr/pdf/aug7.pdf#page=15).

## 09 · Crisis inmobiliaria

[INE 80270](https://www.ine.es/jaxiT3/Tabla.htm?t=80270), serie IPV1209, índice general nacional entre 2007T1 y 2015T4. Se seleccionan retrospectivamente el máximo y el mínimo posterior. La hipoteca se firma al cierre del trimestre máximo. Al cierre de cada trimestre posterior se han pagado tres cuotas más. El saldo se comprueba tanto por descuento de las cuotas pendientes como por amortización mensual. El índice nacional solo sirve como aproximación al precio de la garantía.

## 10 · Registros y encuestas

EPA anual de 2025, asalariados de 16 y más años, España, miles de personas. En el [sector privado](https://www.ine.es/jaxiT3/Tabla.htm?t=65979) se emplean EPA642313 y EPA642317 para hombres y EPA642060 y EPA642064 para mujeres. En el [sector público](https://www.ine.es/jaxiT3/Tabla.htm?t=65980) se emplean EPA642551 y EPA642555 para hombres y EPA642678 y EPA642682 para mujeres. Cada pareja contiene el total y los temporales.

El registro se simula mediante agregados por grupo. Solo el total de cada grupo entra en los pesos. Los temporales EPA se reservan para la validación. La sensibilidad aplica una diferencia en puntos a la probabilidad de temporalidad de las personas sin enlace. Los márgenes redondeados pueden diferir ligeramente del total publicado.

## Verificación

Ejecuta `npm run build` para validar las fichas y los controles, y `npm run contrastar` para ejecutar los programas y cotejar cada fila con la aplicación. La prueba `pruebas/prioridad5.test.mjs` contrasta las identidades y los límites de los simuladores.
