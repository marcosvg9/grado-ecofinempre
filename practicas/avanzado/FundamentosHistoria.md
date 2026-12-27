# Los 24 seminarios de Fundamentos, Historia económica y Criptografía aplicada

Los 72 ejercicios incluyen dos cálculos y una interpretación. Selecciona un caso en el taller, resuélvelo sin redondear los pasos intermedios y contrasta la solución. En **Simular y replicar**, selecciona el mismo caso. El control al 100 % reproduce la primera variable de la fila. Moverlo plantea una variación hipotética manteniendo fijas las demás entradas. Las descargas de R y Python llevan incorporadas las tres filas originales.

## Fundamentos y método económico

| Ficha | Datos y supuesto | Qué comprobar |
|---|---|---|
| 1.01 | Pan y leche, [EPF del INE](https://www.ine.es/jaxiT3/Tabla.htm?t=73844) | El ahorro en pan financia exactamente diez litros de leche. |
| 1.02 y 1.04 | Aceite de oliva de la EPF, curvas lineales hipotéticas | Una retirada de tres litros sube el precio 0,60 €/l. El impuesto constituye otro escenario con las mismas pendientes. |
| 1.03 | Aceite de oliva, años consecutivos entre 2022 y 2025 | La elasticidad arco usa las medias de los extremos. Para la variación del gasto se utiliza el año inicial. |
| 1.05 | [INE, emisiones de residentes 2024](https://www.ine.es/dyngs/Prensa/CEA2024.htm), en kt de CO₂ equivalente | El precio y los costes son supuestos. El coste total integra una recta marginal que parte de cero. |
| 1.06 | [CNTR, rentas](https://www.ine.es/jaxiT3/Tabla.htm?t=67825) y [cuentas de sectores](https://www.ine.es/jaxiT3/Tabla.htm?t=62265) | D.11 + D.12 coincide con D.1 en los tres trimestres sin ajuste. El resto del PIB incluye renta mixta e impuestos netos. |
| 1.07 | Pan y leche de la EPF | El producto de los factores de variación real y del coste debe ser 1,04. |
| 1.08 | [Blumenstock, Callen y Ghani, tabla 1](https://www.jblumenstock.com/files/papers/bcg_2018_aer.pdf#page=11), panel A | El efecto con complemento del 50 % dista 2,2 errores estándar de la predicción propuesta. Los contrastes son individuales. |
| 1.09 | [Ejemplo clásico de Ricardo](https://www.econlib.org/book-chapters/chapter-chapter-8/) | A paridad se ahorran 20 y 10 años de trabajo en cada país. Son cantidades teóricas. |
| 1.10 | Valor unitario del aceite en 2025, gestión y ponderación supuestas | Un cambio del peso social altera el orden de preferencias sin modificar el saldo conjunto. |
| 1.11 | [Euríbor del Banco de España](https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html) y caja ficticia | Distingue la cobertura total, la refinanciación del principal y el déficit para pagar intereses. |

Los [datos de la EPF y la CNTR](Prioridades34.md) se reutilizan con las mismas unidades. Los valores unitarios medios de la EPF pueden cambiar por calidad o composición. Los productos de medias reconstruyen una cesta representativa. Para emisiones y ahorro consulta las [notas de unidades y transcripción](README.md).

## Historia económica

La selección de 15 países procede de Bolt, Jutta y Jan Luiten van Zanden (2024), *Maddison style estimates of the evolution of the world economy. A new 2023 update*, Journal of Economic Surveys. [Maddison Project Database 2023](https://doi.org/10.34894/INZBF2), con el tratamiento de [Our World in Data](https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database). Se conservan las observaciones por código de país y año de la [serie descargable](https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database.csv) en [datosHistoria.js](../../src/avanzado/datosHistoria.js). Las cifras expresan PIB real por habitante en dólares internacionales de 2011. La precisión de los archivos facilita replicar los cálculos. Las series tempranas son reconstrucciones sujetas a incertidumbre.

| Ficha | Ventana | Precaución |
|---|---|---|
| 11.01 | Reino Unido, 1700–1750, 1750–1820 y 1820–1870 | Compara tasas anuales cuando la duración cambia. |
| 11.02 | Argentina, EE. UU. y Países Bajos frente al Reino Unido, 1870–1913 | Actualiza ambos denominadores. |
| 11.03 | EE. UU., 1914, 1918, 1920 y 1921 | [CPI-U del BLS](https://www.bls.gov/cpi/tables/supplemental-files/historical-cpi-u-202111.pdf), media anual. No mide la hiperinflación alemana. |
| 11.04 | EE. UU., Alemania y Reino Unido, 1929–1933 | Una caída del 32,67 % exige una recuperación próxima al 48,53 %. |
| 11.05 | Japón, Francia e Italia frente a Alemania, 1950–1973 | Se traslada el factor alemán a niveles de partida diferentes. |
| 11.06 | EE. UU., 1974, 1980 y 1982 | Compara cada media anual del CPI-U con la previa. El PIB por habitante ya está en términos reales. |
| 11.07 | China, 2001, 2006, 2019 y 2022 | [Banco Mundial, NE.EXP.GNFS.ZS](https://data.worldbank.org/indicator/NE.EXP.GNFS.ZS?locations=CHN), CC BY 4.0, redondeado a seis decimales. Exportaciones brutas sobre PIB a precios corrientes y renta real por habitante son conceptos diferentes. |
| 11.08 | España, Irlanda y Grecia, 2007–2013 | La senda anual del 2 % es una referencia hipotética. |
| 11.09 | España, 1959, 1973, 1986 y 2022 | Contrasta el primer periodo con Portugal y considera la [adhesión simultánea](https://european-union.europa.eu/principles-countries-history/eu-countries_es). |
| 11.10 | Corea del Sur, India y Argentina frente a EE. UU., 1950–2022 | Comprueba por separado la distancia en dólares y la posición porcentual. |

## Criptografía aplicada

En el [laboratorio de integridad](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/19.01) elige [20.csv](20.csv), [indices1998.csv](indices1998.csv) o [tio2022.csv](tio2022.csv). Verifica la copia y vuelve a hacerlo con CRLF. Los tamaños de partida son 3.516, 13.814 y 83.257 bytes en UTF-8. La segunda copia añade un byte por salto LF y conserva las cifras. Las referencias de la edición permiten detectar cambios accidentales. Su distribución junto con los datos exige una comprobación independiente para atribuir autoría.

En 19.02 se simula un registro de incidencias excluyentes por orden de revisión. En 19.03 se comparan dos formas de empaquetar el contenido con un IV de 12 bytes y etiqueta de 16 bytes por envío. Las réplicas de R y Python calculan tamaños y tasas. Las demostraciones de [firma](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/19.02) y [cifrado autenticado](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/19.03) se ejecutan localmente mediante Web Crypto con datos ficticios y claves temporales.

## Comprobaciones

Ejecuta `npm run build` para validar índices, estructura y cálculos. `npm run contrastar` ejecuta los programas descargados con Rscript y Python 3 y compara las salidas con JavaScript. `npm run portatil` reúne la aplicación en un HTML autónomo.
