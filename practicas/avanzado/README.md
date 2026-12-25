# Especialización aplicada con datos reales

Cada [caso interactivo](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/avanzado) comparte el conjunto de datos con los dos programas de su bloque. Las descargas de la web incorporan el CSV y los dos parámetros seleccionados. Se pueden ejecutar sin conexión, con Python 3.9 o posterior y con R base, sin paquetes adicionales. El separador del CSV es la coma y el decimal es el punto.

## Reproducir un ejercicio

En la web elige «Python» o «R» y guarda el programa. Por ejemplo, desde la carpeta de descarga del caso de salarios ejecuta `python3 caso-21.py` o `Rscript --vanilla caso-21.R`. Cada programa imprime tres resultados en el orden de las preguntas, antes del redondeo a dos decimales.

En el repositorio los programas leen el CSV del mismo número. Desde `practicas/avanzado` puedes ejecutar `python3 21.py` y `Rscript --vanilla 21.R`. Los parámetros están al comienzo de cada archivo. Para reconstruir los seis CSV, ejecuta `Rscript --vanilla extraer.R` en esa carpeta. El script utiliza los datos de R, la copia de la CNTR que acompaña al grado y cinco multiplicadores transcritos de la nota del INE.

| Bloque | Parámetros iniciales | Resultados de referencia |
|---|---|---|
| [20 · Política pública](20.csv) | 1983 frente a 1982, febrero a diciembre | Cambios delante y detrás de −252,55 y −13,27 personas al mes. Doble diferencia de −239,27. |
| [21 · Remuneración](21.csv) | 2026T3, sueldos y salarios D.11 | Por hora +3,26 %, horas por puesto equivalente +0,76 %, por puesto equivalente +4,05 %. |
| [22 · Predicción](22.csv) | Prueba en 1960, penalización relativa 0,10 | Pendiente 0,96717. Errores absolutos medios de 25,64 y 47,83 miles de pasajeros. |
| [23 · Filtro de Kalman](23.csv) | Q = 100, R = 900 | Ganancia 28,24 %, raíz del error cuadrático medio 42,05 y previsión 1208,39 millones de termias. |
| [24 · Demanda final](24.csv) | 100 M€, 60 % vehículos y 40 % educación | Multiplicador 2,426. Producción total 242,60 M€ e indirecta 142,60 M€. |
| [31 · Pesos regionales](31.csv) | 16 estados desde Alabama | Media simple 4678,25 USD, ajustada 4717,00 USD y error +281,20 USD. |

## Fuentes y decisiones de cálculo

- **20**. [Seatbelts](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UKDriverDeaths.html), Gran Bretaña. Se comparan recuentos de pasajeros muertos o heridos graves en idénticos meses. Los años anteriores permiten hacer pruebas placebo. El contraste por sí solo no mide vidas salvadas.
- **21**. [Rentas](https://www.ine.es/jaxiT3/Tabla.htm?t=67825) y [empleo](https://www.ine.es/jaxiT3/Tabla.htm?t=67827) de la CNTR. El [corte conservado](../datos/INE-CNTR.csv) contiene series ajustadas. Se combinan importes en millones con horas y puestos equivalentes en miles. Se puede incluir D.12 para pasar a D.1. Las tablas en línea pueden incorporar revisiones posteriores.
- **22**. [AirPassengers](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/AirPassengers.html). Regresión sobre el retardo doce, con intercepto libre y penalización igual a α veces la suma de cuadrados centrados del predictor. Reserva otro año si utilizas el de prueba para elegir α.
- **23**. [UKgas](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UKgas.html). Nivel local sobre diferencias interanuales con estado inicial cero y varianza 10.000. El error se calcula antes de actualizar la estimación. La ventana de evaluación abarca 1984–1986.
- **24**. [Tablas Input-Output 2024 del INE](https://www.ine.es/dyngs/Prensa/TIO2024.htm), provisionales. El incremento de la demanda es hipotético. Los coeficientes redondeados de la inversa total incluyen producción nacional e importada. Para obtener PIB se necesitarían otras magnitudes.
- **31**. [state.x77 y state.region](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/state.html). Media de la renta per cápita de 1974 dando igual peso a cada estado. La muestra circular es determinista. La dispersión observada entre arranques no estima un error estándar de diseño.

## Comprobar tras un cambio

Desde la raíz, ejecuta `npm run indices`, `npm test` y `npm run contrastar`. La última orden ejecuta los programas que se descargan desde la web para las 460 combinaciones. Compara 1.380 resultados por lenguaje con los valores del simulador, con diferencia absoluta inferior a 10⁻⁷. La concordancia comprueba la implementación. La interpretación sigue dependiendo de los supuestos de cada ejercicio.
