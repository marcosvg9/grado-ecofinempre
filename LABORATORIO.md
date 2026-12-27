# Grado autodidacta · Laboratorio

La edición de estudio contiene 321 temas en 31 bloques, 15 prácticas, ocho talleres de coyuntura, doce simuladores de especialización con datos reales, cinco itinerarios y el caso transversal de Arlanza. Abre el HTML autónomo con un navegador moderno o usa la compilación habitual en GitHub Pages. El HTML incorpora todos los materiales de estudio y funciona sin instalar dependencias. Los enlaces bibliográficos requieren conexión. Si el navegador restringe Web Crypto en archivos locales, las tres demostraciones requieren HTTPS o localhost. En ese caso las lecturas y los ejercicios de razonamiento siguen disponibles.

## Especialización aplicada

En [los doce simuladores](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/avanzado), cambia dos parámetros, explora el gráfico o su tabla y calcula tres magnitudes. Una cuarta pregunta evalúa la interpretación. «Ver solución sin puntuar» permite explorar sin registrar intentos. Tras corregir, «Nuevo intento» borra las respuestas y conserva la mejor nota. Las 116 fichas de especialización enlazan con el caso de su bloque y contienen ejemplos didácticos adicionales.

El filtro **Bloques 25–30** reúne comercio exterior, riesgo financiero, decisiones, vivienda, electricidad y población. Tras abrir la solución o corregir el ejercicio, selecciona **Fijar como referencia** junto a los controles. Cambia un supuesto para comparar los tres resultados con los originales. Las diferencias entre porcentajes se expresan en puntos porcentuales.

El [manual de reproducción en R y Python](practicas/avanzado/README.md) identifica las fuentes, los parámetros y las cifras iniciales. La comprobación de los 796 escenarios se ejecuta con `npm run contrastar`.

## Por dónde empezar

Abre **Plan → Prueba de nivel e itinerarios** o entra en **Ruta**. Elige microeconomía y empresa, macroeconomía y empleo, finanzas y mercados, contabilidad nacional y series o protección de datos estadísticos. Responde a seis preguntas de elección múltiple sin consultar apuntes. La opción «No lo sé» se cuenta como fallo.

Cada itinerario evalúa tres temas con dos preguntas por tema. La etiqueta de nivel es orientativa. Con menos de tres aciertos se recomiendan fundamentos, con tres o cuatro aplicación y con cinco o seis profundización. El orden depende de los errores por tema, de las lecturas completadas y de la práctica. La prueba no cambia el progreso de las fichas ni el calendario del repaso. El resumen más reciente de cada itinerario se conserva. La corrección detallada está disponible durante la sesión. Puedes repetir una prueba o activar otro itinerario.

## Exámenes y progreso

En **Exámenes** puedes elegir un bloque o una prueba general de 31, 62, 93 o 155 preguntas. La prueba general reparte las preguntas por igual entre los 31 bloques. Dentro de cada bloque se alternan los temas antes de repetirlos.

El tiempo elegido por pregunta se suma en un reloj común que sigue corriendo aunque cierres la página. También puedes hacerlo sin límite. Puedes marcar dudas y volver a ellas antes de entregar. La nota es diez veces la proporción de aciertos. Los errores y los blancos valen cero. Tras entregar puedes consultar las explicaciones, abrir la ficha y practicar los fallos y los blancos sin límite de tiempo.

**Progreso** cuenta la última respuesta a cada pregunta distinta de examen e incluye los blancos. A partir de cinco preguntas distintas en una materia, un resultado inferior al 60 % indica que conviene reforzarla. Desde el 60 % hasta menos del 80 % aparece «En progreso» y desde el 80 %, «Fortaleza». Los reintentos de fallos quedan fuera del diagnóstico. El navegador conserva los 60 intentos más recientes, incluidos los reintentos. Las notas se calculan con las soluciones de la edición instalada.

## Datos reales

Entra en **Laboratorio → Datos reales**. Elige un caso y abre «Fuentes, fechas y descargas» debajo de la tabla. La edición del 23 de diciembre de 2026 conserva las cifras de cada publicación para que el ejercicio se pueda repetir sin conexión. No se actualizan automáticamente. Consulta [las fuentes y los filtros](practicas/datos/Fuentes.md) para identificar las series y las fechas de referencia.

| Caso | Práctica recomendada |
|---|---|
| 01 · Remuneración por ramas | Compara las ramas G–I y O–Q en 2026T3. Averigua si la que más crece es la que más aporta a D.1. |
| 02 · Salarios y cotizaciones | Reconstruye D.1, separa las aportaciones y mide la variación del peso de la remuneración en el PIB. |
| 03 · Productividad y CLU | Cambia de puestos equivalentes a horas. Identifica el denominador de cada cociente y compara con la tabla 67828. |
| 04 · PIB y deflactor | Suma las rentas para obtener el PIB corriente y comprueba la relación multiplicativa con el volumen. |
| 05 · Revisiones | Compara la tasa trimestral española y la de la zona euro para 2026T2 en las publicaciones de octubre y diciembre. ¿Qué cambia en la comparación cuando se revisa solo una de las tasas? |
| 06 · IPCA | Distingue la tasa interanual, la diferencia entre economías y el cambio de esa diferencia en un mes. |
| 07 · Deuda | Contrasta la ratio publicada por el Banco de España con tu cálculo usando una edición posterior del PIB ajustado. |
| 08 · Euríbor | Cambia el plazo de un préstamo hipotético y compara la subida de cuota a igual capital y diferencial. |

Cada ejercicio propone tres cálculos y una pregunta de interpretación. Redondea solo la respuesta final a dos decimales. Usa «Corregir y guardar» para registrar el intento o «Ver solución sin puntuar» para estudiar el procedimiento. Cambiar los controles descarta el borrador y permite otro intento. La mejor nota de cada caso cuenta una vez en el total de 32 puntos. Los resultados son independientes de las 15 prácticas y de su prueba mixta.

En los cinco casos que usan la CNTR, la edición inicial es la del 23/12/2026. Puedes seleccionar el avance de 30/10/2026 o comparar seis indicadores para un mismo trimestre en la portada de Datos reales. El caso 05 conserva las publicaciones históricas de Eurostat de 30/10 y 07/12. Para reproducir octubre añade `--octubre` al comando de R o Python.

Los seis CSV de datos, el diccionario de series del INE y los dos programas de la carpeta practicas/datos permiten reproducir los 24 cálculos iniciales sin instalar paquetes. Ejecuta desde esa carpeta uno de los dos comandos siguientes.

```sh
Rscript --vanilla resolver.R
python3 resolver.py
```

## Siete experimentos

| Ficha | Cambia un supuesto | Resultado que puedes comprobar |
|---|---|---|
| 1.02 | Baja el tope a 20 € | Se venden 40 unidades y faltan 20 |
| 2.07 | Eleva el coste marginal de 20 a 30 € | El precio pasa de 60 a 65 € |
| 3.05 | Compara «Fiscal» y «Coordinada» | La renta llega a 1.800 en ambos casos y la inversión vale 260 y 280 |
| 3.09 | Duplica el ahorro del 25 al 50 % | El capital estacionario por unidad efectiva pasa de 5,52 a 15,63 |
| 8.02 | Aumenta la TIR del 5 al 6 % | El precio cae de 956,71 a 915,75 € |
| 8.05 | Elige correlación −1 y un peso de A del 62,5 % | La volatilidad teórica se anula |
| 16.04 | Reduce la varianza del total desde 4 | El total ponderado se aproxima al dato base de 132 M€ |

«Restablecer» recupera los controles de partida. En cada caso, el ejercicio independiente usa datos distintos de los controles. Abre «Cómo se calcula» para ver las ecuaciones. Las cifras de las fichas y los gráficos pueden estar redondeadas. Se conserva la precisión interna para los cálculos.

## Cinco años al frente de Arlanza

Desde **Laboratorio → Distribuciones Arlanza**, parte de los balances de 6.06, los resultados de 6.07 y los flujos de 6.08. El año N está cerrado. Los años N+1 a N+5 son proyecciones ficticias. Los casos de nómina y VAN del laboratorio son ejercicios independientes.

1. Sube el precio un 4 % en N+1 y observa el ingreso y el coste de ventas.
2. En N+2 reduce los días de cobro de 73 a 50. Compara los flujos de explotación de N+2 y N+3.
3. En N+3 invierte 80.000 € en el almacén. Busca en qué año empieza la amortización adicional.
4. En N+4 sube la remuneración un 5 %. Comprueba qué sucede con el VAB y el excedente.
5. En N+5 compara repartir el 0 % y el 100 % del beneficio previo manteniendo fijo el WACC. Examina la deuda neta y el valor actual de los fondos propios.

El gráfico compara tu caja con la referencia sin decisiones en todos los años. El texto bajo el gráfico aísla la decisión seleccionada dejando las demás constantes. Las tablas distinguen resultados y SEC, flujos y balance. El CSV conserva los importes en euros, el equipo en miles de euros, los plazos en días y las tasas en porcentaje. El modelo simplifica fiscalidad y financiación. Los parámetros no representan normas ni condiciones de mercado vigentes.

## Una sesión de 30 minutos

1. Dedica cinco minutos a la pregunta inicial del caso 7.03. Predice qué inversión ganará al 12 %.
2. Durante diez minutos, compara las curvas al 10 % y al 12 %. Exporta los dos escenarios por separado. Identifica el cobro que explica el cambio de orden.
3. Resuelve durante diez minutos un ejercicio nuevo sin pista. Compara tus pasos con la explicación. Si fallas, anota la causa y pide otro ejercicio.
4. En cinco minutos, explica a otra persona por qué dos proyectos pueden ordenarse de distinta manera por TIR y por VAN.

El laboratorio clasifica cada caso de forma independiente de las lecturas. El primer acierto sin ayuda lo deja como «Aplicado». Un nuevo acierto sin ayuda al menos tres días después lo convierte en «Dominado». Un error o un intento con ayuda reinicia la secuencia. La prueba mixta contiene 15 casos, uno por práctica. Solo registra los resultados al entregar. Los borradores de respuesta de las fichas son temporales.

## Tres prácticas de criptografía

Dentro de Laboratorio, compara primero el CSV original, el de formato alternativo y el revisado. Comprueba después las tres versiones con la misma firma digital. Por último, cifra la entrega de T4 y prueba a abrirla con el contexto T3 y con T4. Explica qué resultado aporta evidencia sobre los bytes, cuál exige conocer la identidad del emisor y cuál limita la lectura. Las tablas son ficticias y las claves de prueba se generan en memoria con Web Crypto.

## Reproducción en R y Python

Los diez CSV de la carpeta practicas reproducen los controles iniciales de los siete experimentos nuevos, Arlanza, VAN y Denton. Los scripts funcionan con R base y Python 3 sin paquetes externos. Desde esa carpeta ejecuta los dos comandos siguientes.

```sh
Rscript --vanilla reproducir.R
python3 reproducir.py
```

Puedes pasar como argumentos rutas a tus propios CSV descargados desde estos diez casos. Cada script identifica el escenario mediante las columnas del archivo. Usan UTF-8, separador de campos de punto y coma y coma decimal. En el caso de Denton, cada fila contiene la suma objetivo de su año. Tómala una sola vez por ejercicio. El código de R resuelve el sistema de primeras diferencias con restricciones. Python comprueba los totales y compara la variación de las correcciones. Para el escenario inicial al 10 %, el VAN de A es 25.920,36 € y el de B es 26.371,15 €. Tras Denton las tasas de T1 se sitúan en 0,510 % y 0,633 %.

## Conservar el progreso

El navegador mantiene el avance para cada ubicación. Antes de pasar de la edición publicada al HTML local, elige Plan → Exportar progreso en la web. En el HTML elige Plan → Importar progreso. La importación sustituye el estado de destino tras confirmarlo. Guarda una copia de cada avance antes de cambiar de ubicación. El archivo incluye los exámenes, las prácticas, las puntuaciones de los casos con datos reales, las decisiones de Arlanza y los diagnósticos. Admite copias anteriores. Si importas una copia antigua, el estado del destino queda sustituido y los apartados ausentes comienzan vacíos.

## Referencias de los modelos

- [Eurostat, SEC 2010, apartado 3.56](https://ec.europa.eu/eurostat/cache/metadata/Annexes/nasa_10_f_esms_an_2.pdf#page=94). Producción comercial y márgenes de reventa.
- [MIT OpenCourseWare, The Solow Growth Model](https://ocw.mit.edu/courses/14-452-economic-growth-fall-2016/2b68057aa4e74410d00ae89a0c49752f_MIT14_452F16_Lec2and3.pdf). Trabajo efectivo y crecimiento en tiempo continuo.
- [CFA Institute, Yield-Based Bond Convexity](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-convexity-and-portfolio-properties). Aproximaciones de primer y segundo orden.
- [A. Damodaran, NYU Stern](https://pages.stern.nyu.edu/~adamodar/pdfiles/valrisk/ch4.pdf#page=30). Media y varianza de dos activos.
- [Hyndman y Athanasopoulos, Forecasting: Principles and Practice](https://otexts.com/fpp3/hierarchical-forecasting.html). Reconciliación de previsiones con ponderación diagonal.

## Desarrollo y comprobaciones

Para desarrollar, usa Node.js 22 o superior y ejecuta estos comandos desde el proyecto.

```sh
npm ci
npm run indices
npm run check
npm test
npm run build
npm run portatil
```

El último comando crea la versión autónoma en dist. Para desarrollo interactivo usa npm run dev. El despliegue existente de GitHub Pages utiliza npm run build. No hace falta publicar la edición autónoma junto al sitio.

Las pruebas comprueban las fórmulas, el grafo, la integridad de las fichas, el cálculo de escenarios, la lectura del progreso, las exportaciones CSV y el renderizado estático. Incluyen 729 combinaciones de decisiones y tasas en Arlanza y 904 selecciones en los casos con datos reales. Si incorporas otra edición de los datos, revisa las fechas, los casos y las pruebas y usa `node herramientas/datos-reales.mjs` para regenerar los CSV y sus fuentes. Si modificas de forma deliberada los valores iniciales, regenera los ejemplos con `GENERAR_EJEMPLOS=1 node --test pruebas/vistas.test.mjs` desde la raíz del proyecto y comprueba los resultados en R y Python. Consulta el [registro de revisión de las 321 fichas](revision/README.md) para ver las comprobaciones y sus límites. Antes de publicar, comprueba el recorrido en móvil y escritorio, incluida la descarga de CSV, la entrega de la prueba y la restauración de una copia de avance.
