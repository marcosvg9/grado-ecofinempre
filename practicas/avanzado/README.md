# Especialización aplicada con datos reales

Cada [caso interactivo](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/avanzado) comparte el conjunto de datos con los dos programas de su bloque. Las descargas de la web incorporan el CSV y los dos parámetros seleccionados. Se pueden ejecutar sin conexión, con Python 3.9 o posterior y con R base, sin paquetes adicionales. El separador del CSV es la coma y el decimal es el punto.

## Reproducir un ejercicio

En la web elige «Python» o «R» y guarda el programa. Por ejemplo, desde la carpeta de descarga del caso de salarios ejecuta `python3 caso-21.py` o `Rscript --vanilla caso-21.R`. Cada programa imprime tres resultados en el orden de las preguntas, antes del redondeo a dos decimales.

En el repositorio los programas leen el CSV del mismo número. Desde `practicas/avanzado` puedes ejecutar `python3 21.py` y `Rscript --vanilla 21.R`. Los parámetros están al comienzo de cada archivo. Para reconstruir los doce CSV, ejecuta `Rscript --vanilla extraer.R` en esa carpeta. El script utiliza los datos de R, la copia de la CNTR que acompaña al grado y las series y coeficientes transcritos de las fuentes enlazadas más abajo.

| Bloque | Parámetros iniciales | Resultados de referencia |
|---|---|---|
| [20 · Política pública](20.csv) | 1983 frente a 1982, febrero a diciembre | Cambios delante y detrás de −252,55 y −13,27 personas al mes. Doble diferencia de −239,27. |
| [21 · Remuneración](21.csv) | 2026T3, sueldos y salarios D.11 | Por hora +3,26 %, horas por puesto equivalente +0,76 %, por puesto equivalente +4,05 %. |
| [22 · Predicción](22.csv) | Prueba en 1960, penalización relativa 0,10 | Pendiente 0,96717. Errores absolutos medios de 25,64 y 47,83 miles de pasajeros. |
| [23 · Filtro de Kalman](23.csv) | Q = 100, R = 900 | Ganancia 28,24 %, raíz del error cuadrático medio 42,05 y previsión 1208,39 millones de termias. |
| [24 · Demanda final](24.csv) | 100 M€, 60 % vehículos y 40 % educación | Multiplicador 2,426. Producción total 242,60 M€ e indirecta 142,60 M€. |
| [25 · Comercio](25.csv) | 2025 y precios importados +5 % | Saldo −79.262,12 M€, cobertura 83,00 % y aumento de las ventas de 20,48 % para igualar las compras. |
| [26 · Riesgo](26.csv) | 60 % DAX, cola del 5 % | VaR 1,94 %, media de las diez peores pérdidas 2,61 % y máxima 2,87 %. |
| [27 · Composición](27.csv) | A a F, mezcla a partes iguales | Brecha bruta 14,16 puntos, ajustada −3,60 puntos, diferencia 17,77 puntos antes del redondeo. |
| [28 · Vivienda](28.csv) | 2024T4, crecimiento de la renta del 4 % | Precio sobre renta en vivienda nueva +7,98 %, en usada +6,83 %, diferencia de 1,15 puntos. |
| [29 · Electricidad](29.csv) | Sustitución del 25 %, factor del 20 % | 8918,95 GWh, 5,08 GW adicionales y 60,20 % de cuota renovable. |
| [30 · Población](30.csv) | 2024, migración neta de 150.000 personas | Saldo natural −116.056, migración de equilibrio +116.056 y variación simulada +33.944. |
| [31 · Pesos regionales](31.csv) | 16 estados desde Alabama | Media simple 4678,25 USD, ajustada 4717,00 USD y error +281,20 USD. |

## Fuentes y decisiones de cálculo

- **20**. [Seatbelts](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UKDriverDeaths.html), Gran Bretaña. Se comparan recuentos de pasajeros muertos o heridos graves en idénticos meses. Los años anteriores permiten hacer pruebas placebo. El contraste por sí solo no mide vidas salvadas.
- **21**. [Rentas](https://www.ine.es/jaxiT3/Tabla.htm?t=67825) y [empleo](https://www.ine.es/jaxiT3/Tabla.htm?t=67827) de la CNTR. El [corte conservado](../datos/INE-CNTR.csv) contiene series ajustadas. Se combinan importes en millones con horas y puestos equivalentes en miles. Se puede incluir D.12 para pasar a D.1. Las tablas en línea pueden incorporar revisiones posteriores.
- **22**. [AirPassengers](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/AirPassengers.html). Regresión sobre el retardo doce, con intercepto libre y penalización igual a α veces la suma de cuadrados centrados del predictor. Reserva otro año si utilizas el de prueba para elegir α.
- **23**. [UKgas](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UKgas.html). Nivel local sobre diferencias interanuales con estado inicial cero y varianza 10.000. El error se calcula antes de actualizar la estimación. La ventana de evaluación abarca 1984–1986.
- **24**. [Tablas Input-Output 2024 del INE](https://www.ine.es/dyngs/Prensa/TIO2024.htm), provisionales. El incremento de la demanda es hipotético. Los coeficientes redondeados de la inversa total incluyen producción nacional e importada. Para obtener PIB se necesitarían otras magnitudes.
- **25**. [Informe Mensual de Comercio Exterior, septiembre de 2026](https://comercio.gob.es/ImportacionExportacion/Informes_Estadisticas/Historico_Informes/Mensuales/2026/2026-09_Informe_Mensual_Comercio_Exterior.pdf#page=25). Se usan las columnas de comercio declarado de bienes de 2021 a 2025, en millones de euros. El choque solo afecta a los precios de importación.
- **26**. [EuStockMarkets](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html). Los últimos 201 cierres producen 200 rendimientos simples en moneda local. Se reequilibra a diario, sin costes. El VaR histórico es el cuantil empírico de tipo 1. El ES promedia las 2, 10 o 20 observaciones peores. Es una reconstrucción histórica con supuestos simplificados.
- **27**. [UCBAdmissions](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UCBAdmissions.html). Se mantienen las solicitudes y admisiones de Berkeley de 1973. El control de mezcla construye una distribución común de departamentos, ponderando por separado las distribuciones condicionales de hombres y mujeres. La brecha ajustada no identifica un efecto causal.
- **28**. [IPV nacional, cuarto trimestre de 2024](https://ine.es/dyngs/Prensa/es/IPV4T24.htm). Se emplean las tasas interanuales del gráfico de vivienda nueva y de segunda mano desde 2023T1, con renta nominal hipotética. No se encadenan tasas interanuales consecutivas.
- **29**. [Red Eléctrica, balance de 2024](https://www.ree.es/es/sala-de-prensa/actualidad/nota-de-prensa/2025/03/la-produccion-renovable-crece-en-Espana-un-10-3-por-ciento-2024-alcanza-mayores-registros). Se reconstruye la generación a partir de datos redondeados y se mantienen fijos los GWh totales. El año bisiesto tiene 8784 horas. La equivalencia energética anual no garantiza que la oferta cubra la demanda en cada hora.
- **30**. [Movimiento Natural de la Población, INE 2024](https://www.ine.es/dyngs/Prensa/MNP2024.htm). Se transcribe el saldo vegetativo de residentes. El supuesto de migración neta se aplica por separado a cada año, con ajuste estadístico cero. La serie de variación simulada no corresponde al cambio observado de población.
- **31**. [state.x77 y state.region](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/state.html). Media de la renta per cápita de 1974 dando igual peso a cada estado. La muestra circular es determinista. La dispersión observada entre arranques no estima un error estándar de diseño.

## Comprobar tras un cambio

Desde la raíz, ejecuta `npm run indices`, `npm test` y `npm run contrastar`. La última orden ejecuta los programas que se descargan desde la web para las 796 combinaciones. Compara 2.388 resultados por lenguaje con los valores del simulador, con diferencia absoluta inferior a 10⁻⁷. La concordancia comprueba la implementación. La interpretación sigue dependiendo de los supuestos de cada ejercicio.

## Proyectos de los bloques 22 y 24

En las fichas 22.10 y 24.05, abre **Proyecto** y descarga los programas y los datos. Ambos scripts llevan dentro el CSV. La orden `npm run contrastar` ejecuta exactamente esas descargas y coteja cada fila con la aplicación.

### Predicción de pasajeros

La serie de [R datasets](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/AirPassengers.html) está en `22.csv`. La réplica de la ficha produce 96 filas de validación y 24 de prueba. En cada fila aparecen fase, mes, k, pasajeros observados, referencia estacional y previsión por vecinos, en miles. Se minimiza el error absoluto medio de validación. Con k = 12 el MAE de prueba es 13,477 miles y el estacional 47,583. La prueba simula 24 previsiones a un paso.

### Empleo y producción interior

La fuente de `tio2022.csv` es el [libro de 2022 del INE](https://www.ine.es/daco/daco42/cne24/cne_tio_22.xlsx), revisión estadística 2024. Desde la raíz del proyecto, con ese libro descargado, ejecuta `python3 herramientas/extraer-tio.py cne_tio_22.xlsx > /tmp/tio2022.csv` y compara con `cmp /tmp/tio2022.csv practicas/avanzado/tio2022.csv`. El extractor verifica la edición y la identidad matricial de las tablas 5 y 7.

La tabla 1 aporta producción, VAB, D.1 y miles de ETC de las filas 87, 86, 81 y 98. La tabla 5 aporta la matriz interior por filas, con columna a_j para la rama compradora j. El control es la suma por columna de la tabla 7. Las 64 ramas activas incluyen 44 y 44a. Se omite la rama 64 sin producción. Cada salida se refiere a un millón de demanda final de producto interior a precios básicos. Multiplica por el importe elegido en millones. La inversa total de 2024 del ejercicio corto de `24.csv` tiene otro perímetro.

## Proyectos de los bloques 25 y 26

En cada ficha, **Proyecto** abre la práctica con las descargas autocontenidas. Los dos programas escriben las columnas en el mismo orden y sin redondear a la precisión de pantalla. Se cotejan con la web mediante `npm run contrastar`.

### Gas natural en España

El archivo [gas2025.csv](gas2025.csv) transcribe importaciones brutas en GWh de la página 2 del [informe de CORES de diciembre de 2025](https://www.cores.es/sites/default/files/archivos/icores/i-cores-imp-export-gn-dic25.pdf), actualizado el 6 de febrero de 2026. Se conservan las 17 procedencias positivas del año. En diciembre hay 11 positivas. Las columnas contienen el acumulado anual y el flujo de diciembre. Las cuotas se normalizan sobre la suma de las filas, 371.729 y 31.215 GWh respectivamente. El total anual publicado es 371.727 GWh. Se usa el agregado de cada país sin sumar otra vez sus desgloses GN y GNL.

La salida de 25.10 recorre las procedencias con flujo positivo, cuatro tasas de reposición y tres dotaciones de reserva para cada periodo. En diciembre, con DZ, 50 % y tres días, faltan 1476,19 GWh. Las simulaciones son supuestos de aula independientes del inventario y los contratos reales.

### Validación retrospectiva del riesgo

[indices1998.csv](indices1998.csv) se extrae de [EuStockMarkets](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html) mediante R base. Desde la raíz del proyecto se reproduce con

```r
s <- 1160:1860
d <- data.frame(sesion=s, EuStockMarkets[s,c("DAX","CAC")])
write.csv(d, "practicas/avanzado/indices1998.csv", row.names=FALSE, quote=FALSE)
```

La serie incluye las últimas 201 filas de la práctica corta. El proyecto 26.04 usa las sesiones 1361 a 1860 en todas las configuraciones. Cada fila identifica el peso porcentual del DAX, la ventana, la confianza y la sesión. Le siguen pérdida, VaR y ES en porcentaje, indicador de excepción y resumen de la configuración. Con peso 60, ventana 200 y confianza 95 se obtienen 36 excepciones, racha máxima de dos y estadístico de Kupiec 4,511.

## 27.07 · Inscripción automática y ahorro

[ahorro.csv](ahorro.csv) transcribe doce estimaciones redondeadas de la [tabla 1 de Blumenstock, Callen y Ghani (2018), p. 2878](https://www.jblumenstock.com/files/papers/bcg_2018_aer.pdf). Consulta también la [descripción de la intervención de J-PAL](https://www.povertyactionlab.org/evaluation/impact-defaults-and-financial-incentives-savings-decisions-mobile-money-platform). Cada fila identifica panel, complemento, tamaño de muestra, constante, coeficiente y error estándar robusto. La columna conjunta incluye los tres grupos. Evita sumarla a los subtotales.

El panel A expresa participación en porcentaje tras multiplicar por cien las cifras originales de proporción. El B usa el porcentaje del salario aportado, incluidos los ceros. Los efectos y errores de ambos se expresan en puntos porcentuales. El C usa afganis antes de abonar el complemento y descuenta las retiradas. Respeta las distintas fechas y muestras. La réplica reconstruye medias e intervalos normales individuales del efecto a partir de resultados publicados. Los agregados no permiten reestimar las regresiones ni recuperar la covarianza entre coeficientes.

En la ficha descarga y ejecuta `python3 ahorro-automatico.py` o `Rscript --vanilla ahorro-automatico.R`. Cada programa imprime 36 filas. Para A, total y 95 %, comprueba la media del 68 % y el intervalo del efecto de 34,12 a 45,88 puntos.

## 28.02 · Acceso a la vivienda

[acceso.csv](acceso.csv) contiene España y las 17 comunidades. Las columnas de cada año recogen euros por m², salario bruto mensual del empleo principal en euros y tipo inicial en porcentaje anual. Los precios medios y tipos generales proceden de los anuarios de Registradores de [2024](https://www.registradores.org/documents/33383/148210/ERI%2BAnuario%2B2024.pdf/9f9ab5b0-d889-6d2c-9ae2-943ee6dd8ea8) y [2025](https://www.registradores.org/documents/d/guest/eri-anuario-2025). Los salarios proceden de la EPA del INE de [2024](https://www.ine.es/dyngs/Prensa/dsEPA2024.htm) y [2025](https://www.ine.es/dyngs/Prensa/dsEPA2025.htm). España usa los agregados publicados. Se combinan medias territoriales de poblaciones distintas en un ejercicio hipotético.

Ejecuta `python3 esfuerzo-vivienda.py` o `Rscript --vanilla esfuerzo-vivienda.R`. Se cruzan 18 territorios, tres superficies, uno o dos salarios, tres porcentajes financiados, tres plazos y tres incrementos de tipo en 2025. En las 2916 filas el tipo inicial se mantiene constante durante el préstamo. No se incluyen gastos, impuestos ni otras deudas. Las tres últimas columnas expresan contribuciones en puntos porcentuales según el promedio de los seis órdenes de sustitución. Comprueba que suman la variación de la cuota sobre salario bruto antes del redondeo.

Los cuatro programas incorporan los datos y funcionan sin conexión. Desde la raíz, `npm run contrastar` ejecuta ambas versiones de cada proyecto y compara cada fila con los cálculos de la aplicación.

## 29.08 · Emisiones directas de residentes

[emisiones.csv](emisiones.csv) recoge el cuadro por gas y rama del [avance de la Cuenta de Emisiones a la Atmósfera de 2024](https://www.ine.es/dyngs/Prensa/CEA2024.htm). Se mantienen las seis agrupaciones y el total publicado. Agricultura y pesca incluye ganadería y selvicultura. Energía y agua incluye gas, vapor y aire acondicionado. Los gases ya están en equivalentes de CO₂.

El encabezado del cuadro indica millones de toneladas. La escala numérica se interpreta en miles de toneladas tras cotejar el total de 279.909,0 con los 279,9 millones indicados en el texto y 62.840,4 con los 62,8 millones de CO₂ manufacturero. Se respetan los redondeos por celda. La estimación sigue el principio de residencia y no imputa emisiones indirectas a las compras. Cada escenario modifica una sola celda o agregado. La valoración es ilustrativa.

Ejecuta `python3 emisiones-residentes.py` o `Rscript --vanilla emisiones-residentes.R`. Cada programa combina siete filas, cinco columnas de emisiones, cinco porcentajes y tres valoraciones. Las 525 salidas numeran los grupos y gases desde uno. La última columna multiplica kt por euros por tonelada y divide por mil para obtener millones de euros.

## 30.05 · Sensibilidad demográfica

[proyecciones.csv](proyecciones.csv) conserva las ocho series de la figura de sensibilidad de las [Proyecciones de Población del INE de 2024 a 2074](https://www.ine.es/dyngs/Prensa/PROP20242074.htm). Se usa la población residente nacional a 1 de enero de cada año, en personas. Se mantiene la edición original para comparar hipótesis, incluso si hay observaciones posteriores.

Ejecuta `python3 sensibilidad-demografica.py` o `Rscript --vanilla sensibilidad-demografica.R`. Las 400 filas recorren los 50 horizontes con crecimiento definido desde 2024 y los ocho escenarios, numerados desde uno en el orden del CSV. La brecha porcentual usa el escenario central del mismo año. La interacción resta de la combinación conjunta ambos escenarios individuales y suma el central. Las dos interacciones se repiten en las ocho filas de cada año.

## 31.09 · Revisiones de la CNTR

[revisiones.csv](revisiones.csv) empareja en cada trimestre de 2024 y 2025 los titulares del avance y la publicación siguiente del INE. Se usan las tasas interanuales en porcentaje, ajustadas de efectos estacionales y de calendario, de PIB en volumen y horas trabajadas. La ficha enlaza las dieciséis notas, entre ellas el [avance de 2T24](https://www.ine.es/dyngs/Prensa/avCNTR2T24.htm) y la [segunda publicación](https://www.ine.es/dyngs/Prensa/CNTR2T24.htm). El cociente de los índices implícitos aproxima la variación de productividad por hora a partir de titulares redondeados.

Ejecuta `python3 revisiones-cntr.py` o `Rscript --vanilla revisiones-cntr.R`. Se imprimen 48 filas para tres variables (PIB, horas, PIB por hora) y tres ventanas (ambos años, 2024 y 2025). Los resúmenes se repiten por trimestre dentro de cada ventana. Las revisiones son segunda publicación menos avance, en puntos porcentuales. La segunda entrega todavía puede cambiar.

Las réplicas de los tres proyectos incluyen los datos. Desde la raíz del proyecto, `npm run contrastar` verifica en R y Python todas las filas frente a los cálculos de la web. Con `npm test` se comprueban además las claves de los talleres, las identidades de los proyectos y la cobertura completa de los bloques avanzados.

## Proyecto profesional del PIB y bloque 4

El [archivo complementario](mesa-pib.csv) se une por trimestre a [las primeras publicaciones de IPI y PIB](../../src/avanzado/pib23.js). Desde 2024T1 hasta 2026T3 se conserva la tasa mensual del segundo mes del ICM general a precios constantes y del IPI, ambas ajustadas. En CNTR se usan tasas intertrimestrales ajustadas de PIB en volumen y horas, y aportaciones nacional y exterior en puntos porcentuales. Los sufijos av y seg identifican las dos publicaciones. Una contribución prácticamente nula se codifica como cero. Los redondeos de las notas pueden dejar un residuo.

En el proyecto, abre «Datos de partida y publicaciones disponibles en este corte» para consultar los originales del INE por fecha. Ejemplo de 2026T3 con [ICM](https://www.ine.es/dyngs/Prensa/ICM0826.htm), [IPI](https://www.ine.es/dyngs/Prensa/IPI0826.htm), [avance](https://www.ine.es/dyngs/Prensa/avCNTR3T26.htm) y [segunda publicación](https://www.ine.es/dyngs/Prensa/CNTR3T26.htm).

Los cuatro métodos usan primeros avances conocidos al salir el IPI. La validación amplía la muestra desde cuatro trimestres y calcula los errores contra el avance. Se comparan el último valor, la media, MCO y ridge con penalización unitaria en ambas pendientes sin reescalar. La primera decisión del alumno se toma con seis trimestres o más. El ejercicio simula la información publicada y usa tasas redondeadas. El corte de partida omite las respuestas y la descarga de cierre incorpora las dos ediciones.

En el bloque 4 se reutilizan los seis primeros trimestres para reconciliación, MAD, intervalos, contraste de signos, regresión, influencia, diferencias y AR(1). El ejercicio de instrumentos emplea [ahorro.csv](ahorro.csv) y el filtro centrado usa seis observaciones de [UKgas](23.csv). Los escenarios del control deslizante son didácticos. Ejecuta `npm run contrastar` para comprobar los diez ejemplos, los cinco cortes y los veinte pronósticos finales con R y Python.
