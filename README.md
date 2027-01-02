# Grado autodidacta — Economía, Finanzas, Contabilidad y Empresa

Plan de 360 temas en 31 bloques con 15 prácticas, ocho talleres de coyuntura, doce simuladores de especialización con datos reales, cinco itinerarios con prueba de nivel y el caso de Distribuciones Arlanza. El progreso se guarda en cada navegador. Consulta [el laboratorio](LABORATORIO.md) para probar la edición autónoma, reproducir los cálculos en R y Python o mover tu progreso.

Las fichas [10.12](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/10.12), [10.13](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/10.13) y [10.14](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/10.14) incluyen laboratorios de doble deflactación, PIB regional y turismo. Cada uno distingue la simulación didáctica de la réplica con datos oficiales de Eurostat o del INE y permite descargar los datos, el código de R y el de Python.

Consulta la [hoja de ruta](HOJA-DE-RUTA.md) para ver las prioridades, lo implementado y las próximas ampliaciones.

## Trabajos, sesiones y buscador

[Mis trabajos](https://marcosvg9.github.io/grado-ecofinempre/#/trabajos) agrupa los dos recorridos, los diez proyectos, los TFG, los integradores, los estudios y las simulaciones por fecha de edición, estado y tarea siguiente. Se guardan en este navegador. Al actualizar, los borradores válidos de la sesión aún abierta se incorporan después de comprobar su contenido. Una pestaña antigua ya cerrada puede ser irrecuperable.

Para cambiar de dispositivo, exporta el JSON y ábrelo desde Preferencias en el destino. Revisa las cifras y descarga una copia previa. Si hay versiones distintas, elige una por trabajo completo. Los demás trabajos se conservan. El resto del progreso se sustituye por el de la copia. Las grabaciones no se incluyen. Si falta espacio, exporta antes de cerrar.

La [portada](https://marcosvg9.github.io/grado-ecofinempre/#/) propone tareas de 10, 25, 50 o 90 minutos. Da prioridad a exámenes cronometrados, hitos vencidos o a siete días, errores y ruta personal. El [buscador](https://marcosvg9.github.io/grado-ecofinempre/#/buscar) combina los textos de las fichas y los metadatos de los recursos, sin indexar respuestas privadas. Duraciones y niveles son orientativos.

## Ediciones y control de calidad

En [Qué sabíamos ese día](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/ediciones) se puede redactar una previsión de 2026T3 antes de abrir el avance y evaluar la revisión en una segunda entrega. Los textos se autoevalúan. En el archivo se elige una fecha límite y se consultan tres tipos de evidencia.

- Las notas del INE conservan once pares de tasas trimestrales del PIB en volumen entre 2024T1 y 2026T3. Se mantiene la décima publicada. La revisión media usa solo parejas completas de avance y segunda publicación del mismo trimestre.
- El [triángulo de revisiones](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/triangulo) muestra 15 magnitudes. Los 22 anexos del INE contienen 164 combinaciones de trimestre y edición, incluidas las bases anteriores a 2024. Las filas de la matriz siguen los 11 trimestres objetivo. Para ETC asalariados, D.1 por ETC asalariado y demanda exterior se toma el trimestre de referencia de cada nota. Los huecos en anexos se dejan vacíos.
- Las tablas 67822, 67825 y 67827 conservan los niveles de 2023T1 a 2026T3 en los cortes del [30 de octubre](https://www.ine.es/dyngs/Prensa/avCNTR3T26.htm) y del [23 de diciembre](https://www.ine.es/dyngs/Prensa/CNTR3T26.htm). Se calculan las tasas desde los niveles, con descomposición simétrica del cambio del numerador y del denominador. Para contrastar D.1 y horas se usa el cuadro de rentas y empleo de la [CNA de septiembre](https://www.ine.es/dyngs/Prensa/CNA2025.htm). Los límites de redondeo acumulan media unidad del último decimal de cada término.

En el [cierre de empleo y rentas](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/produccion) se depura un duplicado docente, se justifica un modelo de horas y se reconstruye la D.1 con los componentes publicados. El cierre es retrospectivo. Las horas brutas son de diciembre, mientras que los cálculos de rentas parten de los niveles ajustados de cada edición. Se puntúan cuatro controles técnicos. La defensa del ajuste y la redacción quedan para la autoevaluación. «Mis trabajos» permite reanudar el ejercicio y descargar el informe al terminar.

Para regenerar los anexos, ejecuta `python3 herramientas/anexos-cntr.py CARPETA` con openpyxl. El programa reutiliza los originales de esa carpeta o los descarga del INE. Comprueba fechas, etiquetas, frecuencias y magnitudes de las notas antes de generar la tabla con la huella de cada libro. Ejecuta `npm run contrastar:oficial` con R y Python para reproducir los 162 diagnósticos, 45 comparaciones de revisiones y el cierre.

El [taller de SQL](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/sql) toma dos tablas del corte de diciembre y duplica una fila en una copia de práctica. Incluye SQLite autocontenido, CSV de origen y un gráfico SVG descargable. La variación de D.1 del último trimestre es una simulación.

Antes de añadir un corte hay que conservar la instantánea anterior, documentar fecha, estado, código, unidad, ajuste y clasificación de cada serie, cotejar el trimestre de referencia y sus bases y contrastar las identidades. Si cambia la definición, suspender la comparación hasta documentar y probar el enlace. Ejecuta `npm run contrastar:ediciones` con R, Python 3 y SQLite 3 y después `npm run build`. La consulta en vivo del cierre no modifica el archivo.

## Recorridos profesionales

La [mesa de cierre trimestral](https://marcosvg9.github.io/grado-ecofinempre/#/recorridos/cierre) enlaza empleo, remuneración, composición, revisiones y CLU horario con las ediciones de octubre y diciembre de 2026 conservadas en la aplicación. La atribución de la revisión a calendario y fuente es un supuesto docente. El [consejo financiero](https://marcosvg9.github.io/grado-ecofinempre/#/recorridos/consejo) utiliza un caso simulado para conciliar beneficio, necesidades operativas, liquidez, exposición en dólares y decisión de inversión.

Cada recorrido propone cuatro semanas flexibles. La segunda prueba se abre siete días de calendario local después del cierre de la cuarta entrega. Registra cada primer intento, confianza, pistas y refuerzo. Las autoevaluaciones de escrito y defensa se conservan aparte. Puedes descargar el informe en texto y los controles en CSV. La grabación opcional se queda en memoria y se descarga por separado. El progreso se incorpora a la copia habitual.

Para contrastar los treinta cálculos de los diez casos ejecuta `npm run contrastar:recorridos` con R y Python 3 disponibles. Los programas incluyen sus datos.

## Proyectos profesionales

[Estimar y revisar el PIB trimestral](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/pib) reúne cinco casos históricos con cuatro métodos de previsión. Fija tu cifra, interpreta el avance, compara las dos publicaciones y descarga tu nota técnica con la corrección. La rúbrica distingue seis cálculos de cuatro criterios de autoevaluación. Cada trimestre tiene su propio borrador en este navegador.

[Previsión en tiempo real](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/prevision), [reforma laboral](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/reforma) y [pensiones](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/pensiones) permiten registrar una decisión inicial, reproducir los cálculos, probar escenarios y entregar un dictamen. El informe final se puede descargar por separado. La comprobación numérica aporta cinco puntos y la autoevaluación razonada otros cinco.

Los proyectos [05 · transición energética](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/energia), [06 · valoración de Inditex](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/valoracion) y [07 · carteras](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/cartera) incluyen decisiones previas, bases de datos descargables, simulación, réplicas y evaluación.

Los proyectos [08 · política fiscal](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/fiscal), [09 · crisis inmobiliaria](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/vivienda) y [10 · integración de registros y encuestas](https://marcosvg9.github.io/grado-ecofinempre/#/proyectos/registros) permiten contrastar un escenario de deuda, reconstruir una hipoteca y medir el sesgo de cobertura. La primera entrega de los bloques 7 y 8 incorporó 21 seminarios y 63 ejercicios. Consulta las [series y los supuestos de cálculo](practicas/avanzado/Prioridad5.md).

Los bloques 5, 6, 9 y 18 y las dos ampliaciones del 7 añaden 48 seminarios con 144 ejercicios. Consulta las [fuentes de contabilidad, empresa y sector público](practicas/avanzado/Prioridad6.md).

Los bloques 15 y 16 cubren los 22 seminarios de series temporales. Los bloques 2 y 3 incluyen 33 seminarios de microeconomía y macroeconomía. Consulta las [fuentes, supuestos y ventanas de evaluación](practicas/avanzado/Prioridades34.md).

Los bloques 10, 12 y 13 reúnen 37 seminarios y 111 ejercicios. Las series y supuestos se documentan en [Fuentes de los seminarios y proyectos](practicas/avanzado/SEC.md).

El bloque 4 reúne 18 seminarios y 54 ejercicios. Las fichas 4.01 a 4.10 trabajan con publicaciones históricas del INE, el experimento M-Pasandaz y UKgas. Cada réplica incluye los datos y dos programas independientes.

## Seminarios con datos y simulación

Las 360 fichas reúnen 1.080 ejercicios de cálculo. Los bloques 1 a 19 incorporan 232 seminarios con su propio simulador. Los 128 de especialización incluyen doce laboratorios de bloque y doce simuladores de econometría laboral, riesgo bancario, ciclo e input-output. Abre cada ficha y pulsa **Simular** para experimentar, consultar los datos y descargar los programas. Usa R base o Python 3.8 en adelante.

| Bloque | Seminarios |
|---|---|
| Fundamentos | [Elasticidad del aceite](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/1.03) y [contraste experimental](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/1.08) |
| Microeconomía | [Utilidad esperada](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.13), [equilibrio general](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.14), [incentivos](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.15), [menús de contratos](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.16) y [subastas](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.17) |
| Macroeconomía | [Elección intertemporal](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/3.12) y [modelo neokeynesiano](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/3.13) |
| Métodos cuantitativos | [Álgebra, estadística, econometría y series temporales](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/4), [máxima verosimilitud](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/4.11) y [logit y probit](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/4.12) |
| Contabilidad nacional | [Empleo](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/10.15), [cuentas financieras](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/12.11) y [SCN 2025 y propuesta de SEC 2030](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/13.11) |
| Historia económica | [España desde 1959](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/11.09) y [convergencia](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/11.10) |
| Derecho de la empresa | [Venta de activos](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/14.04) y [auditoría](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/14.06) |
| Fiscalidad española | [Mínimo personal](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/17.03) y [prorrata del IVA](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/17.06) |
| Criptografía aplicada | [Comprobar un CSV](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/19.01) y [auditar entregas](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/19.02) |

Consulta los [datos y ejercicios de Fundamentos, Historia económica y Criptografía aplicada](practicas/avanzado/FundamentosHistoria.md).

Consulta las [fuentes y supuestos de los 60 ejercicios de Derecho y Fiscalidad](practicas/avanzado/DerechoFiscal.md).

## Especialización aplicada

En [los doce simuladores](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/avanzado), cambia dos parámetros, explora el gráfico o su tabla y calcula tres magnitudes. Una cuarta pregunta evalúa la interpretación. «Ver solución sin puntuar» permite explorar sin registrar intentos. Tras corregir, «Nuevo intento» borra las respuestas y conserva la mejor nota. Las 116 fichas de especialización enlazan con el caso de su bloque y contienen ejemplos didácticos adicionales.

El filtro **Bloques 25–30** reúne comercio exterior, riesgo financiero, decisiones, vivienda, electricidad y población. Tras abrir la solución o corregir el ejercicio, selecciona **Fijar como referencia** junto a los controles. Cambia un supuesto para comparar los tres resultados con los originales. Las diferencias entre porcentajes se expresan en puntos porcentuales.

El [manual de reproducción en R y Python](practicas/avanzado/README.md) identifica las fuentes, los parámetros y las cifras iniciales. La comprobación de los 796 escenarios se ejecuta con `npm run contrastar`.

## Estudiar y evaluarte

Abre [Exámenes](https://marcosvg9.github.io/grado-ecofinempre/#/examen) para preparar una prueba general o por bloque y [Progreso](https://marcosvg9.github.io/grado-ecofinempre/#/progreso) para consultar resultados, temas pendientes y recomendaciones. El banco contiene 1.315 preguntas de test y 1.565 preguntas abiertas de repaso.

La [reforma del IRPF](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/reformairpf) usa diez agregados de la AEAT de 2024 y perfiles sintéticos. La [detección de recesiones](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/recesiones) incluye un caso de validación temporal. Las 18 reglas de k medias se ajustan en 1990–2006, se seleccionan en 2007–2019 y se contrastan en 2020–2024 con dos ediciones del indicador de Claudia Sahm. Se distinguen el primer aviso y el coste mensual. Solo SAHMREALTIME utiliza el historial de paro conocido entonces. El comparador de Markov, logit y probit estima parámetros hasta 2006, selecciona umbrales en 2007–2019 y evalúa probabilidades y alertas en 2020–2024. Con `npm run contrastar:regimenes` se contrastan en R y Python las 80 configuraciones, las probabilidades mensuales y los costes de ambas ventanas. Las fichas 24.09 y 24.10 añaden emisiones interiores y capacidad de proveedores.

Con R base y Python 3, `npm run contrastar:360` compara 603 configuraciones y 1.503 posiciones de los controles de estas seis fichas. También comprueba los cuatro costes de omisión, los avisos mensuales y las dos ediciones de Sahm. Para volver a extraer los datos, guarda las descargas indicadas en `herramientas/preparar-360.py` en una carpeta y pásala como argumento al script. Las revisiones de las fuentes pueden cambiar los resultados.

Los bloques 20 a 31 incluyen 128 seminarios con 384 ejercicios de cálculo y 12 proyectos con datos, simulación y réplicas en R y Python.

[Economía energética y medioambiental](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/29) incluye ocho seminarios y 24 ejercicios. El [proyecto de emisiones](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/29.08) compara reducciones por gas, rama y hogares en las cuentas del INE.

[Demografía y economía del envejecimiento](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/30) incluye ocho seminarios y 24 ejercicios. El [proyecto de población](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/30.05) contrasta ocho escenarios de 2024 a 2074 y mide la interacción entre fecundidad y migración.

[Estadística oficial avanzada](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/31) añade doce seminarios y 36 ejercicios. En la [auditoría de la CNTR](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/31.09) se reconstruyen ocho pares de publicaciones para el PIB, las horas y la productividad por hora.

[Economía del comportamiento](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/27) incorpora ocho seminarios y 24 ejercicios. En el [experimento de ahorro](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/27.07) se reconstruyen efectos e intervalos de confianza a partir de resultados publicados.

[Economía inmobiliaria y del suelo](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/28) incorpora ocho seminarios y 24 ejercicios. El [simulador de acceso a la vivienda](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/28.02) descompone el cambio de esfuerzo entre 2024 y 2025 en España y las 17 comunidades autónomas.

[Economía internacional y geopolítica económica](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/25) incorpora diez seminarios y 30 ejercicios. El [proyecto de suministro de gas](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/25.10) permite comparar las importaciones españolas de 2025 y diciembre, simular interrupciones y medir la reserva necesaria.

[Finanzas cuantitativas avanzadas](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/26) incorpora catorce seminarios y 42 ejercicios. El [Comité de riesgos bancarios](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/banca) utiliza 21 bandas de CR6 y las cifras de KM1 del Pilar 3 de Santander de 2025. El simulador de Merton usa el balance de NIKE como escala contable, con parámetros hipotéticos. Para verificar las 720 combinaciones del laboratorio y los 462 ajustes de las fichas usa `npm run contrastar:banca` con R base y Python 3.8 o posterior. El [proyecto de validación del VaR](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/26.04) permite auditar 500 sesiones para doce combinaciones de cartera, ventana y confianza. Ambos proyectos incluyen datos, R base y Python.

[IA aplicada a la economía](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/22) incluye trece seminarios y 39 ejercicios. En el [proyecto de pasajeros](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/22.10) se elige el número de vecinos en 1957–1958 y se auditan las previsiones de los 24 meses siguientes.

[Análisis input-output](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/24) incluye diez seminarios y 30 ejercicios. El [proyecto de producción y empleo](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/24.05) permite cambiar el pedido de 64 productos nacionales y contrastar la producción con la inversa interior del INE. Ambos proyectos incluyen datos, R base y Python sin dependencias externas.

[Macroeconometría avanzada](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/23) incorpora trece seminarios y 39 ejercicios. En el [proyecto de previsión del PIB](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/23.11) se reconstruyen siete fechas de previsión con 33 notas del INE. La ficha incluye el archivo de publicaciones de 2024T1 a 2026T3, el CSV y los programas en R y Python. La serie se mantiene fija para replicar los resultados.

[Econometría causal](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/20) incluye diez seminarios y treinta ejercicios autocorregibles. El [proyecto de evaluación del cinturón](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/20.04) compara dos supuestos de tendencias, dos placebos y cuatro ventanas con la serie Seatbelts. Incluye datos y programas descargables en Python y R.

[Economía laboral avanzada](https://marcosvg9.github.io/grado-ecofinempre/#/bloque/21) incluye catorce seminarios con ejercicios autocorregibles. El [laboratorio de duración del desempleo](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/duracion) compara Kaplan–Meier y Cox en 30 escenarios. Las fichas 21.13 y 21.14 analizan selección y salarios con la muestra de Mroz. Para regenerar los agregados públicos usa `Rscript --vanilla herramientas/preparar-laboral.R` y para comprobar las réplicas usa `npm run contrastar:laboral` con R, survival y Python 3.8 o posterior. El [proyecto de la CNTR](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/21.04) permite contrastar los cálculos con el laboratorio en R y Python y valorar el informe sobre diez puntos.

Consulta la [revisión académica de las 360 fichas](revision/README.md) para localizar cálculos comprobados, supuestos y fuentes por materia.

## Puesta en marcha

Necesitas Node.js 22 o superior. Comprueba la versión instalada.

    node -v

Si no aparece una versión, instálalo desde nodejs.org o, en Mac con Homebrew.

    brew install node

Ejecuta estos comandos desde la carpeta del proyecto.

    npm install      # solo la primera vez
    npm run dev      # arranca el servidor de desarrollo

Abre la dirección que aparece en la terminal, normalmente http://localhost:5173

Para dejar de usarlo: Ctrl+C en la terminal.

## Estructura

    src/
      App.jsx                 enrutado (#/ inicio, #/plan temario, #/ficha/5.02 una ficha)
      estilos.css             sistema visual único
      almacen.js              guardado del progreso en localStorage
      datos/
        temario.js            los 360 temas con bloques, niveles, ideas y fuentes
        fichas/
          index.js            registro de fichas escritas
          f5-01.js            ficha en formato de datos
          f5-02.js            ficha en formato de datos
          PLANTILLA.js        copia esto para empezar una ficha nueva
      componentes/
        Laboratorio.jsx       selector, ejercicios y prueba mixta
        Economia.jsx          siete simuladores de economía y series
        Arlanza.jsx           decisiones y estados de cinco ejercicios
        Itinerarios.jsx       diagnóstico y pasos personalizados
        Plan.jsx              mapa de bloques, listado y copias de seguridad
        Ficha.jsx             armazón de una ficha
        secciones.jsx         los tipos de bloque y el simulador de diario

## Editar la especialización

Edita el bloque en `src/avanzado/b*.js` y ejecuta `npm run indices`. Este paso regenera los metadatos, las entradas de cada ficha, el índice de ejercicios y los recursos que se descargan desde los simuladores. Si cambias un modelo, actualiza sus dos programas en `practicas/avanzado`, ejecuta `npm run indices` y después `npm run contrastar`.

## Añadir una ficha

1. Copia `src/datos/fichas/PLANTILLA.js` con el nombre del tema, por ejemplo `f7-03.js`.
2. Rellena los campos. El código debe coincidir con el del temario (`7.03`).
3. Impórtala en `src/datos/fichas/index.js` y añádela a la lista.

La ficha aparecerá automáticamente en el plan con la etiqueta «Ficha» y será
navegable. No hay que tocar ningún componente.

### Tipos de bloque disponibles

| tipo        | para qué sirve                                            |
|-------------|-----------------------------------------------------------|
| `parrafos`  | texto corrido; admite `**negrita**` y `*cursiva*`          |
| `rejilla`   | tabla de definiciones o formulario (`modo: "dos"`)         |
| `pasos`     | secuencia numerada                                        |
| `tabla`     | tabla numérica; una fila puede llevar `clase: "total"`     |
| `diario`    | simulador interactivo de asientos contables               |
| `acordeon`  | errores típicos desplegables                              |
| `destacado` | recuadro (puente con contabilidad nacional, avisos)       |
| `preguntas` | autoevaluación con respuesta oculta                        |
| `fuentes`   | bibliografía comentada                                     |

## Masa salarial por ramas y cambio de CNAE

El [taller por ramas](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/cnae) utiliza 23 trimestres desde 2021T1. Elige como objetivo uno de los tres primeros trimestres de 2026 y compara las dos clasificaciones de la EPA. Las agrupaciones de secciones son aproximaciones para medir el salto entre perímetros. La doble codificación permite calcular diferencias netas, pero no identifica flujos entre actividades.

Descarga los originales de `https://www.ine.es/jaxiT3/files/t/es/csv_bdsc/ID.csv` conservando como nombre el número de tabla y la extensión CSV. Ejecuta `python3 herramientas/preparar-ramas.py CARPETA`. El generador registra las huellas SHA-256, comprueba los totales y conserva los datos en `src/datos/ramasCNTR.js`. Las descargas posteriores pueden reflejar revisiones desde el 30/12/2026.

- EPA 65190 y 79309, asalariados de ambos sexos en miles de personas, CNAE 2009 y 2025.
- ETCL 6039, coste salarial total de ambas jornadas en euros por trabajador y mes. Se mantienen los pesos EPA del trimestre base para calcular tasas por agrupación. La señal de R y S cubre también T por hipótesis. En agricultura se prolonga la última tasa interanual disponible de D.11 por puesto.
- CNTR 67825 y 67827, D.11 en millones de euros y puestos asalariados en miles, datos originales. Se usan diez ramas mutuamente excluyentes, sin añadir la manufactura a la industria ni los servicios agregados a sus componentes.

El peso elegido mezcla tasas de la señal directa y de la D.11 del trimestre anterior, ambas interanuales. La estimación total utiliza cuotas de D.11 de un año antes. El histórico de evaluación empieza en 2022T2 y termina antes del objetivo. Para separar el cambio del salario medio se promedian los dos órdenes de sustitución de salarios y cuotas de puestos. Los programas de réplica reproducen las cifras del escenario, incluidas las diferencias de clasificación en G y J. Ejecuta `npm run contrastar:ramas` con R y Python y `npm run build` para validar la aplicación.

## Integrar fuentes de empleo

El [comité de empleo y salarios](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/fuentes) estima la tasa interanual de D.11 sin ajustar. La práctica reproduce la llegada de las señales con una única edición retrospectiva de 2021T1 a 2026T3. Se evalúan 17 trimestres antes de abrir el objetivo reservado. El coste salarial del trimestre anterior se usa hasta incorporar la ETCL corriente. La diferencia respecto a la CNTR se reparte simétricamente entre el crecimiento de los puestos y el crecimiento de D.11 por puesto. La atribución es contable.

Para regenerar el corte del 30 de diciembre de 2026 con los originales archivados, coloca en una carpeta los siguientes ficheros.

- Un JSON por código, llamado `CODIGO.json`, de `https://servicios.ine.es/wstempus/js/ES/DATOS_SERIE/CODIGO?nult=23`. Para descargas posteriores amplía la ventana hasta incluir 2021T1 y comprueba las revisiones antes de cambiar de edición. La EPA usa EPA450287 y la ETCL, ETCL14396. Los asalariados de la CNTR se identifican con CNTR7935, CNTR8019, CNTR8097 y CNTR8175, y los sueldos y salarios con CNTR7495.
- El libro de [afiliación media por regímenes](https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST8/EST10/EST290/EST291?changeLanguage=es) de 2001 a noviembre de 2026, guardado como `afiliacion.xlsx`. La aproximación por cuenta ajena suma las columnas B, C, D, G e I. El trimestre se obtiene con una media simple de los tres meses. No se añade de nuevo la columna de cuidadores.

Ejecuta `python3 herramientas/preparar-fuentes.py CARPETA` con openpyxl. Las huellas de los originales y los agregados se guardan en `src/datos/fuentesEmpleo.js`. Los 92 valores de empleo de la CNTR se cotejaron con el [CSV de la tabla 67827](https://www.ine.es/jaxiT3/files/t/es/csv_bdsc/67827.csv). La diferencia entre personas y puestos en 2021T2 se conserva y se discute en el taller. Ejecuta `npm run contrastar:fuentes` para probar las 21 ponderaciones con R y Python y `npm run build` para validar la aplicación.

## Datos reales y ediciones

En [Datos reales](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos) abre «Comparar ediciones de la CNTR». Selecciona un trimestre y consulta las tasas y sus revisiones. Los cinco casos que usan la CNTR se abren con la publicación del 23 de diciembre de 2026 y permiten repetir el cálculo con el avance del 30 de octubre. [Fuentes y filtros](practicas/datos/Fuentes.md) documenta cada extracción. El bloque 21 conserva su ejemplo histórico de octubre.

## Macroeconomía aplicada y gestión empresarial

Las fichas [3.14](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/3.14), [3.15](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/3.15) y [3.16](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/3.16) separan arrastre del PIB, impulso fiscal y transmisión de tipos. Las fichas [9.11](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/9.11), [9.12](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/9.12) y [9.13](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/9.13) llevan del control de un proyecto a la decisión de externalizar y al diseño de incentivos.

Cada seminario ofrece tres casos con datos y supuestos identificados, una simulación por variante y un encargo profesional con respuesta comentada. La descarga de cada ficha incluye los datos en CSV y las réplicas autónomas en R y Python.

## Sesión de estudio

La [portada](https://marcosvg9.github.io/grado-ecofinempre/#/) propone una sesión según el itinerario, los borradores y el repaso. En el [plan](https://marcosvg9.github.io/grado-ecofinempre/#/plan) puedes buscar, filtrar por área y nivel o abrir el mapa. El índice de cada ficha permite cambiar de sección sin perder las respuestas.

El [diagnóstico](https://marcosvg9.github.io/grado-ecofinempre/#/diagnostico) selecciona ocho fichas distintas. Arranca en nivel 2 y busca el nivel contiguo según el acierto o error, entre los disponibles. A igual distancia prioriza errores previos de test y bloques sin explorar. Es una orientación basada en niveles del temario, sin calibración psicométrica.

El [examen de desarrollo](https://marcosvg9.github.io/grado-ecofinempre/#/desarrollo) ofrece tres variantes por ficha. Dos cálculos aportan cuatro puntos en total, con tolerancia de 0,005. Al entregar, la respuesta queda cerrada y puedes valorar la teoría y la interpretación con seis criterios de un punto. El diagnóstico y el examen escrito mantienen cada uno su último intento, separado del historial de tipo test y del repaso.

## Máster e investigación

En `#/laboratorio/investigacion` hay dos réplicas parciales de resultados publicados, dos aplicaciones al PIB español y veinticuatro laboratorios sobre horas, rentas, sensibilidad causal, incertidumbre, reconciliación, cierre jerárquico, benchmarking retrospectivo, revisiones, turismo, ajuste conjunto, producción de muebles, duración del desempleo, riesgos bancarios, fiscalidad, detección de recesiones, fusiones de empresas, predicción bayesiana, curva de tipos, impulsos monetarios, identificación estructural, econometría espacial, control sintético, desigualdad del gasto y regresión interactiva. Los veintiocho estudios incluyen datos, controles de sensibilidad, programas para R base y Python 3, preguntas de cálculo, autoevaluación y un cuaderno exportable. Los cambios se guardan en la copia habitual de progreso. Las descargas de código no contienen las notas del alumno.

### Microeconomía de contratos

Las fichas [2.15](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.15), [2.16](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.16) y [2.17](https://marcosvg9.github.io/grado-ecofinempre/#/ficha/2.17) permiten comparar utilidades, diseñar tarifas y pujar en una subasta inversa. Los datos de partida de R corresponden a roturas de hilo, volúmenes de madera y distancias históricas. Las condiciones de contratación son supuestos de los ejercicios. En la subasta, los programas reproducen la asignación con ofertas sinceras. La práctica adicional permite desviarse de la oferta sincera y observar el resultado con ambos sistemas de pago.

### Investigación operativa y empresa

[Dirigir una fábrica de muebles](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/fabrica) parte de los volúmenes de 31 árboles del conjunto público [trees](https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/trees.html). Los lotes, las condiciones de transformación, la demanda y los costes son supuestos docentes. El alumno compara políticas de fabricación, refuerzo de personal y reservas de madera. Puede descargar los programas, el perfil de sensibilidad en CSV y su informe.

La orden `npm run contrastar:operaciones` ejecuta las réplicas en R y Python de los 39 casos de las fichas 2.15–2.17, 4.13–4.18 y 9.14–9.17 y de 28 configuraciones de fábrica. Las cadenas de Markov usan una semilla fija en cada lenguaje y se contrastan con sus masas estacionarias exactas.

### Evaluación retrospectiva y previsión

Los cuatro estudios generan informes HTML locales imprimibles con la configuración activa, las fuentes y las tablas. Las notas son opcionales. En los ejercicios de CNTR se utilizan exclusivamente datos publicados y métodos documentados públicamente. Los escenarios son docentes.

- [Reconstrucción trimestral](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/metodos) compara Denton proporcional, Chow-Lin y Cholette-Dagum en diez ramas de 2013 a 2025. La ruta de ajuste posterior usa como aproximación la razón de horas ajustadas a brutas. El cierre proyecta las estimaciones sobre la suma trimestral bajo pérdida cuadrática con pesos iguales.
- [Revisiones](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/revisiones) empareja once avances y segundas estimaciones, prueba distintos cortes y mide la influencia del mayor cambio.
- [Demanda turística](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/turismo) emplea 240 observaciones de Eurostat de 2021 a 2025 y simula calendarios de recepción. Contrasta Kalman, bottom-up, top-down, WLS y MinT con evaluación de origen móvil en 2024 y 2025.
- [Ajuste estacional y benchmarking conjunto](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/conjunto) compara el suavizado libre, dos cierres por etapas y la estimación conjunta con controles lineales exactos. El modelo docente usa las 520 cifras brutas de D.1. Solo las sumas anuales por rama y, opcionalmente, el total ajustado trimestral de la tabla 67825 entran como controles. Se reserva la serie ajustada por rama para medir la distancia a la publicación.

El modelo aditivo de nivel local, estacionalidad trimestral estocástica e irregular utiliza hiperparámetros fijos. El escenario de ruptura incrementa la varianza de la innovación del nivel en 2020T2. Se estima la serie ajustada incluyendo el irregular. No se estiman efectos de calendario. Las bandas condicionales excluyen la incertidumbre de los parámetros. El suavizado es retrospectivo.

El navegador condiciona la distribución gaussiana en los controles anuales y conserva la covarianza antes de imponer los totales. Python resuelve en bloque las restricciones anuales. R forma la matriz de covarianza de 520 × 520 e impone las 169 restricciones independientes en un sistema único. Los 13 totales de T4 redundantes se verifican también. El CSV de resultados incluye la descomposición, las cuatro rutas y la banda de cada rama.

Para regenerar los paneles, descarga los CSV 67825 y 67827 y el JSON de Eurostat desde las URL de `src/datos/metodos.js`. Ejecuta `python3 herramientas/preparar-metodos.py directorio_csv eurostat.json` desde la raíz. Las consultas vivas pueden devolver otra edición. Comprueba las fechas y las huellas antes de sustituir las instantáneas. Las revisiones proceden del archivo de anexos de la aplicación. Ejecuta `npm run contrastar:metodos` con R base y Python 3 para verificar los programas descargables en 91 escenarios, incluidos 36 de ajuste conjunto.

### Simulador de cierre jerárquico

El [simulador de cierre jerárquico](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/cierre) compara Denton proporcional y Cholette-Dagum AR(1) con restricciones simultáneas. Incluye penalizaciones por antigüedad de las revisiones y por desviaciones de las metas blandas. Los controles anuales por rama y los totales trimestrales son exactos. El detalle bajo A10 es una desagregación docente de la CNTR con cuotas fijas, sin pretensión de reproducir una clasificación oficial de 15 grupos. Se comprueba cada igualdad, incluso si es redundante. La tolerancia absoluta es de un euro. No hay restricciones de no negatividad.

Descarga la plantilla en el simulador e importa un CSV UTF-8 de hasta 300 kB y 480 celdas, de uno a diez años completos. Puedes cambiar los códigos y el número de ramas y grupos. Las metas trimestrales de grupo son opcionales. Usa importes en M€ y un indicador estrictamente positivo. Se admite punto y coma con coma decimal. Los CSV importados se procesan en memoria, quedan fuera de las copias de progreso y se descartan al abandonar la vista. Los programas descargados contienen los datos numéricos del escenario. Las cifras de las réplicas siguen el orden del CSV de resultados. La plantilla de importación y la matriz numérica de réplica tienen formatos diferentes.

Cholette-Dagum centra el cociente escalado en la relación entre la suma de controles anuales de cada rama y su indicador acumulado. La penalización inicial lleva el factor 1 − ρ². Con ρ = 1 se obtiene el criterio de Denton. El simulador amplía el modelo del [manual del FMI, anexo 6.1](https://www.elibrary.imf.org/view/book/9781475589870/ch006.xml) con una matriz de innovaciones Σ y costes de revisión. La correlación puede ser común, limitarse a las ramas del mismo A10 o proceder de una matriz CSV simétrica definida positiva. Solo se conserva en memoria la matriz importada. Los ficheros descargados de réplica incluyen sus valores numéricos.

Los pesos históricos aumentan geométricamente hacia el pasado. Su media es uno y el último año queda excluido. El filtro por límite de revisión elige, entre cinco valores de λ, la alternativa de menor variación del cociente que respeta el máximo por celda histórica y evita niveles negativos. No resuelve un problema de optimización continua con cotas. Las versiones anteriores del cuaderno siguen abriéndose con Denton, independencia y pesos uniformes.

Ejecuta `npm run contrastar:cierre` para contrastar en R base y Python 3 los cierres de 44 escenarios. R obtiene una solución particular y minimiza el criterio en el núcleo de los controles mediante QR. Python y JavaScript usan multiplicadores de Lagrange.

En el [taller avanzado de benchmarking](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/benchmarking) se comparan Denton proporcional y Chow-Lin con un AR(1) de persistencia prefijada. Los 30 importes anuales de rama, 12 totales y 12 subtotales de servicios tienen rango 48. La opción de fijar O-Q en 2025T2 añade una restricción independiente. El taller comprueba incluso las ecuaciones redundantes y rechaza escenarios incompatibles.

Para regenerar la muestra usa `python3 herramientas/preparar-jerarquia.py CARPETA` con los CSV 67825 y 67827 de INEbase (edición del 23/12/2026, UTF-8 y punto y coma). Comprueba las huellas SHA256 del encabezado de `src/datos/jerarquiaCNTR.js` antes de sustituir la edición. Las cifras anuales proceden de agregar trimestres ajustados. Ejecuta `npm run contrastar:benchmarking` con R base y Python 3 para comparar los niveles de los cuatro ajustes por método, las revisiones y las pendientes. En R la réplica de Chow-Lin usa GLS sobre los controles y distribuye residuos por covarianza. En JavaScript y Python se resuelven niveles y pendientes en un único sistema de Lagrange.

- [Anticipación y selección](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/anticipacion). Doce pruebas de sensibilidad sobre RE74. El adelanto y la pérdida selectiva son supuestos docentes, ajenos al registro experimental.
- [Incertidumbre](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/incertidumbre). Ocho configuraciones sobre los centros de California del [paquete survey](https://search.r-project.org/CRAN/refmans/survey/html/api.html) y las publicaciones interanuales de horas de la CNTR en 2024T2 y 2024T3. Para regenerar los datos escolares ejecuta `Rscript herramientas/muestra-api.R` con survey instalado. Para contrastar los dos talleres con R base y Python 3 ejecuta `node herramientas/contrastar-talleres.mjs`.
- Card y Krueger (1994), [artículo](https://davidcard.berkeley.edu/papers/min-wage-ff-nj.pdf) y [microdatos públicos](https://davidcard.berkeley.edu/data_sets/njmin.zip). Tabla 3, columna iii. El panel equilibrado reproduce 2,75 ETC y al imputar cero a los cierres temporales se obtienen 2,51. Con todos los casos disponibles se obtienen 2,7536 frente a 2,76 en la fila 3. La diferencia se documenta sin atribuir una causa.
- Dehejia y Wahba (1999), [artículo](https://users.nber.org/~rdehejia/papers/dehejia_wahba_jasa.pdf) y [muestra experimental RE74](https://users.nber.org/~rdehejia/nswdata.html). Tabla 3, columna 1, fila NSW. Se replica la diferencia de medias experimental. El emparejamiento con controles externos queda fuera de esta entrega.
- Archivo CNTR, ICM e IPI de 2024T1 a 2026T3. Se conservan las primeras tasas de los indicadores y el avance y segunda entrega de cada trimestre. El CSV y los dos programas excluyen publicaciones posteriores al corte. Las 44 notas enlazadas del INE se contrastaron el 28 de diciembre de 2026. La muestra sirve para enseñar evaluación temporal y es demasiado breve para conclusiones generales.

- [Nowcasting del PIB español](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/nowcasting). Se conserva la primera tasa ajustada de 117 comunicados del INE, con enlace a cada original. El panel incluye ICM e IPI de los dos primeros meses y el avance intertrimestral de 2021T1 a 2026T3, más los dos indicadores de octubre para 2026T4. Las fechas y tasas de las notas se comprobaron el 28 de diciembre de 2026. La instantánea es estática. Los datos del segundo mes y el avance desde 2024 proceden de la mesa del PIB. El resto está en `src/datos/mensuales.js`.
- El primer corte exige ambos indicadores del primer mes. Los siguientes incorporan el ICM y el IPI del segundo. En cada origen desde 2024T1 se reestiman dos regresiones con datos previos, agregando los meses por indicador o separando pendientes (U-MIDAS). Se comparan con el último avance y la media. Ridge minimiza la suma de cuadrados más λ por la norma cuadrática de las pendientes, sin estandarizar. Los pronósticos personales se conservan por configuración. Revelar el avance mantiene intactos el CSV y los cálculos anteriores al anuncio.

Para regenerar los extractos, reúne `njmin.zip`, `nswre74_control.txt` y `nswre74_treated.txt` de los enlaces anteriores en una carpeta y ejecuta `python3 herramientas/preparar-investigacion.py CARPETA`. El script valida las huellas de los originales y conserva únicamente las columnas necesarias. Ejecuta `node herramientas/contrastar-investigacion.mjs` para comprobar las 463 configuraciones (186 de nowcasting, 18 de revisión del ajuste y 12 de conciliación) en Python y R frente al cálculo de la web.

## Simulaciones profesionales

En `#/laboratorio/simulaciones` se reúnen seis mandatos de cinco rondas, el comité monetario y tres casos breves de decisión. Tesorería toma como escala la caja operativa publicada por Inditex y simula una empresa ficticia. Gestión de carteras recorre 150 sesiones históricas del DAX y el CAC. Evaluación de políticas usa tasas anuales de la EPA y distingue entre una comparación descriptiva y una interpretación causal.

Las decisiones y notas viajan con la copia de progreso. Cambiar opciones en el balance no modifica el acta. Cada nuevo caso ofrece descargas del acta, de los datos numéricos y de dos programas independientes para reproducir las tres rondas. Para contrastar las 81 trayectorias ejecuta `node herramientas/contrastar-simulaciones.mjs` con Rscript y Python 3 instalados.

### Requisito permanente de diseño

La aplicación debe seguir funcionando sin servicios de IA de pago. Las explicaciones, el cálculo y la corrección se ejecutan localmente y la narración se reproduce desde los archivos incluidos. La directiva `connect-src` limita las conexiones de datos al propio sitio y a las fuentes oficiales del INE, Eurostat, BCE y Banco de España. Las simulaciones se pueden usar sin conexión en la edición portátil.

## Tutor

En `#/tutor` se ordenan las recomendaciones de las diez competencias. El plan cubre siete días a partir de hoy. Al cambiar las evidencias, puede cambiar también el plan. La prueba breve plantea cinco cálculos, uno por cada competencia prioritaria. El historial conserva los últimos 120 intentos corregidos y distingue las pistas de los aciertos independientes. Se guarda localmente y viaja en la copia general.

## Aula multimedia

En `#/multimedia` hay 44 episodios con voz sintética en español de España. Diez forman la temporada de Contabilidad Nacional, seis integran Empresa y mercados en voz alta, tres estudian el efecto de un curso de soldadura en `#/multimedia/causal`, seis se reparten entre macroeconomía, finanzas públicas e historia económica, dos trabajan la predicción, doce acompañan las especializaciones, dos forman el caso del festival y tres tratan oferta y demanda, IS-LM y regresión. La temporada permite escuchar los audios en orden mientras se navega. Abrir la clase individual detiene el reproductor continuo. En Semana Santa hay tres apartados de lectura y tres narrados. Las dos clases del festival tienen doce capítulos cada una. Los otros 41 episodios tienen seis capítulos de audio. Todos incluyen transcripción, control de velocidad y descarga en MP3. En los trece episodios originales, al cambiar de capítulo el gráfico adopta los supuestos de ese tramo. Puedes animar el cambio, avanzar por pasos y modificar los parámetros del caso.

En `#/multimedia/listas` se pueden crear hasta veinte listas personales, mezclar colecciones, reordenar episodios y reanudar la escucha. El reproductor ofrece saltos de quince segundos y controles del sistema en navegadores compatibles. La copia de progreso incluye listas y velocidad.

En `#/multimedia/empresa` puedes escuchar la segunda temporada completa o abrir un caso. Cada episodio incluye seis capítulos, una pregunta y un simulador. Los supuestos siguen al audio hasta que seleccionas otro escenario o mueves un control. En el TFG puedes replicar la comparación de carteras en R y Python. El cuaderno final conserva las dos respuestas escritas en la copia del progreso.

En **Exponer** dispones de 30 segundos para preparar la respuesta y dos minutos para defenderla en los episodios originales o un minuto en Empresa y mercados. Compara tu exposición con la respuesta de referencia y puntúa cuatro criterios de 0 a 2. La autoevaluación es independiente de las notas del curso. La posición del audio y la última rúbrica completa se incluyen en la copia del progreso.

El cronómetro funciona sin permisos. La grabación opcional usa el micrófono del navegador en un entorno compatible y seguro. El audio del ensayo queda en memoria y se descarta al salir de la clase. Descárgalo antes si quieres conservarlo. La plataforma reproduce MP3 estáticos sin servicios de voz externos. La compilación portátil los incorpora al HTML.

### Clases magistrales y panel europeo

- En `#/multimedia/clase/consejo` y `#/multimedia/clase/riesgos` hay dos recorridos con tres episodios de empresa por clase, seis pausas en total y una defensa final en cada recorrido.

- En `#/multimedia/clase/pib` y `#/multimedia/clase/tipos` se combinan cuatro episodios y tres narraciones nuevas. Cada pausa admite lectura o audio, predicción, explicación y cambio de supuestos. Se puede retomar desde la primera pregunta pendiente.
- En `#/laboratorio/datos/europa` se conservan las ediciones del PIB del 30 de octubre y 7 de diciembre de 2026 junto a la copia consultada el 28 de diciembre. Las series y sus unidades se identifican en `src/panelEuropeo.js`. Las consultas son manuales y temporales. Descarga el CSV antes de salir para conservarlo. La comparación de tipos utiliza meses completos de días naturales del BCE y la media mensual del euríbor publicada por el Banco de España.
- En `#/laboratorio/datos/comite` se decide el tipo en tres reuniones. Es una economía simulada, independiente de las series del panel. Se comparan las pérdidas con una política de tipo constante. Las respuestas y el acta forman parte de la copia de progreso del navegador.

## Cierre trimestral y evaluación

En `#/laboratorio/datos/cierre` hay dos cortes fijos de la CNTR y una consulta opcional al servicio público del INE. Se piden las últimas dieciséis observaciones de CNTR6652, CNTR7362, CNTR7896 y CNTR8136. Antes de usarlas se contrastan los códigos, las unidades, las escalas y la continuidad de los trimestres. La consulta en línea dura la sesión y nunca sustituye el archivo de estudio. El laboratorio ofrece CSV, código en R y Python y una nota de trabajo descargable.

El [primer examen integrador](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/integrador) usa las dos ediciones guardadas. Separa seis puntos de cálculo y cuatro de autoevaluación. El [primer TFG](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/datos/investigacion) propone un análisis de sensibilidad sobre la revisión del PIB. La nota de cierre se incluye en los borradores. El TFG conserva las notas anteriores y las incorpora al nuevo cuaderno al editarlo.

## Carpeta de evidencias

En [Mis trabajos](https://marcosvg9.github.io/grado-ecofinempre/#/trabajos) puedes organizar hasta 12 piezas en la [carpeta](https://marcosvg9.github.io/grado-ecofinempre/#/evidencias). Una pieza guarda una copia editable, sin modificar el trabajo original. Las entregas personales se incorporan solo si las seleccionas. Marca las piezas que deseas imprimir y revisa la vista previa. El informe TXT y las tablas CSV se descargan por separado. La copia de progreso JSON es privada e incluye también las piezas sin marcar. El control de siete apartados comprueba la estructura y el formato de la tabla. El rigor de las conclusiones requiere revisión humana.

## Trabajos de fin de grado

El [seminario de TFG](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/tfg) ofrece cinco preguntas con datos guardados. Se puede estudiar la revisión del PIB, el efecto composición en la remuneración por hora, la formación en el experimento NSW, la sensibilidad de una cartera a su ventana de estimación y el circulante de Nike en 2022–2025. Cada trabajo permite comparar dos especificaciones y descargar CSV, código en Python 3 y R base. Ejecuta `node herramientas/contrastar-tfg.mjs` con ambos intérpretes disponibles para verificar las 20 réplicas.

Cada línea conserva un calendario opcional de 6, 12 o 16 semanas, seis textos, la última entrega de cada apartado y hasta 18 versiones anteriores en total, tres turnos orales o escritos y una autoevaluación ponderada sobre 100. Las entregas son locales y forman parte de la copia de progreso. La memoria en TXT permite revisar el trabajo fuera de la aplicación. La grabación de ensayo debe descargarse antes de cambiar de pregunta o salir. No se envía al servidor ni se incorpora a la copia.

El registro opcional de hipótesis se cierra al abrir la comparación por primera vez con esta versión del cuaderno. La marca temporal local no es una certificación. Cada afirmación puede enlazarse con una fuente y un localizador. La revisión de otra persona se transcribe con fecha y queda separada de la autoevaluación. Los programas de ambas especificaciones incluyen la muestra original y el protocolo indica cómo contrastar los resultados con una tolerancia absoluta de 1e-8.

Los [exámenes integradores](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/integradores) cubren previsión del PIB y remuneración por hora con datos de la CNTR, además de dos casos simulados de inversión y política de empleo. El cálculo aporta 6 puntos. El informe y la defensa aportan hasta 2 puntos cada uno mediante autoevaluación. La pregunta del tribunal se puede responder por escrito o con 30 segundos de preparación y dos minutos de exposición. La grabación local opcional debe descargarse antes de salir de la actividad. La copia de progreso recoge el borrador y las últimas diez actas por caso, sin audio y sin mezclar las notas con los test.

## Mapa de competencias

En `#/competencias` cada ficha pertenece a una de diez competencias. Entra en una para buscar por tema o bloque, filtrar evidencias y saltar a un seminario o al repaso de sus preguntas tipo test. Los indicadores cuentan fichas de forma independiente y no alteran las notas.

- **Estudiada** cuando la marcas tras la lectura.
- **Aplicada** tras comprobar correctamente dos casos distintos de los tres de la ficha sin abrir la solución durante esos intentos. Las pistas están permitidas. Reiniciar un intento guiado vacía solo los campos de ese caso. Los logros anteriores se conservan. Se registra la fecha de cada caso resuelto y el modo guiado en la copia de progreso. Los borradores antiguos no generan logros automáticamente.
- **Retenida** si al menos dos preguntas tipo test han alcanzado el paso 4 del repaso espaciado (acierto después de 21 días, como mínimo 31 días desde el primer acierto), siguen vigentes y no tienen un error sin confirmar en el cuaderno. Se reutilizan las citas guardadas. Si una pregunta vence o se falla, deja de contar hasta volver a cumplir el criterio.

La clasificación en `src/competencias.js` asigna una competencia por bloque con excepciones por ficha. Estas medidas orientan el estudio y no equivalen a una certificación.

## Seguimiento y conexiones

En **Mis errores** (`#/refuerzo`) puedes filtrar por bloque y estado, ver qué elegiste y practicar hasta cinco preguntas por ronda. El primer acierto corrige el fallo. Otro acierto en un día local posterior lo confirma. Si vuelves a fallar, el ciclo se reinicia. Los retos y las rondas del cuaderno no modifican tus calificaciones ni las fechas de repaso.

El cuaderno registra fallos y respuestas en blanco de preguntas tipo test. Recupera los exámenes entregados que sigan guardados y las respuestas del último diagnóstico que no aparezcan en esos exámenes. No se pueden reconstruir las opciones elegidas en antiguos tests de ficha ni repasos. Se conserva la última ronda, incluido el argumento escrito, en el navegador y en la copia de progreso.

Abre **Conecta esta ficha** para practicar tres temas de al menos dos bloques. Puedes indicar tu seguridad antes de responder y contrastarla después con los resultados. El reto termina con una aplicación escrita de autoevaluación. Por ejemplo, `#/reto/26.04` conecta el riesgo de cartera con sus fundamentos estadísticos.

## Progreso

Los borradores de preguntas abiertas y de cálculo de los seminarios se guardan por ficha y se exportan con el progreso. Puedes volver a ellos desde [Preferencias](https://marcosvg9.github.io/grado-ecofinempre/#/ajustes), donde también se puede ampliar el texto y exportar el progreso, incluido el último diagnóstico y el último examen escrito. El proyecto del PIB guarda una nota por trimestre y permite descargarla al finalizar. Las fechas de estudio y repaso siguen el calendario del dispositivo.

Se guarda en `localStorage` bajo la clave `grado-autodidacta:v1`. El botón
«Exportar progreso» descarga un JSON, útil para llevarlo a otro ordenador o para
hacer copia antes de vaciar el navegador.

## Publicarlo como página estática

    npm run build

GitHub Pages ejecuta el mismo comando. Primero regenera los índices, valida las fichas y ejecuta los tests. Si alguna comprobación falla, el proceso se detiene antes de empaquetar y desplegar la web. La compilación genera `dist/` para un servidor web estático. Para probarlo en local ejecuta
`npm run preview`. Para abrir la aplicación directamente desde un archivo
usa `npm run portatil` y abre `dist/Grado-Interactivo.html`. Ninguno de estos
comandos publica cambios.

### Ajuste estacional

El [laboratorio de horas](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/ajuste) utiliza la [CNTR, operación 237, tabla 67827, empleo por ramas](https://www.ine.es/jaxiT3/Tabla.htm?t=67827). Serie CNTR7857 en miles de horas de ocupados, total nacional y CNAE, sin ajustar, dato base. Filtros `386:21332, 11:20392, 544:283877, 393:23092, 3:72`. Selección de 2002T1 a 2026T3 de la edición de diciembre de 2026.

Para reproducir la extracción de señal, descarga [demetra-tstoolkit 2.2.6 de Maven Central](https://repo.maven.apache.org/maven2/eu/europa/ec/joinup/sat/demetra-tstoolkit/2.2.6/demetra-tstoolkit-2.2.6.jar) y ejecuta desde la raíz con un JDK 17 o posterior y Node 22 o posterior.

```sh
node herramientas/preparar-ajuste.mjs /ruta/demetra-tstoolkit-2.2.6.jar
node herramientas/contrastar-investigacion.mjs
```

El generador comprueba el SHA-256 del JAR y ejecuta `herramientas/AjusteCNTR.java`. Cruza tres calendarios y dos opciones de detección con 27 finales de muestra de 2020T1 a 2026T3, conservando seis niveles por ajuste con seis decimales en `src/datos/ajustes.js`. Usa RSA1 con logaritmos impuestos, modelo airline, calendario genérico con o sin laborables y bisiesto y opción de Pascua estándar de seis días. Se reestiman los parámetros en cada cierre. Solo varía el final de la serie bruta de una misma edición, sin reconstruir versiones históricas de la fuente. El navegador y los programas de R y Python calculan las revisiones sobre estas salidas. Java solo interviene al regenerar la base de ajustes.

El segundo pase guarda en `src/datos/diagnosticosCNTR.js` las innovaciones del preajuste y todos los niveles ajustados de cada corte. Se calcula Ljung–Box con ocho retardos y dos parámetros de media móvil, con referencia aproximada χ² de seis grados de libertad. El retardo cuatro del crecimiento logarítmico ajustado y las medias por trimestre son indicios descriptivos. Los programas de réplica toman las salidas de JDemetra+ como datos de entrada.

### Conciliación de rentas

El [laboratorio de conciliación](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/conciliacion) combina horas asalariadas ajustadas en miles de la misma tabla 67827 (filtros `552:283962, 11:20392, 544:274530, 3:72` y, por rama, `389:17296, 384:17162, 389:17301, 384:17164`) con [D.1 ajustada en millones corrientes, tabla 67825](https://www.ine.es/jaxiT3/Tabla.htm?t=67825). Las series se identifican en `src/datos/horasRamas.js` y `practicas/datos/Diccionario-INE.csv`. Se usan los tres años completos 2023–2025. El control anual de cada rama es la suma de cuatro trimestres publicados.

El ajuste simultáneo utiliza 21 restricciones independientes y verifica las 24. Denton penaliza primeras diferencias de los cocientes sin anclar el primer periodo. La variante conjunta de Chow-Lin usa una pendiente sin constante por rama, errores AR(1) estacionarios y persistencia común fijada. No se estima ρ con tres observaciones anuales. El peso de servicios multiplica su penalización. Los sistemas trabajan en decenas de miles de millones de euros y miles de millones de horas para estabilizar el cálculo. La web y las réplicas devuelven millones de euros. El contraste verifica todas las celdas frente a Python y R.

## Estudios de caso

En Práctica → [Estudios de caso](https://marcosvg9.github.io/grado-ecofinempre/#/estudios) encontrarás [Nike](https://marcosvg9.github.io/grado-ecofinempre/#/estudios/nike), con diez capítulos, valoración interactiva, ejercicios y cuaderno. Exporta el progreso en Ajustes para trasladarlo a otro navegador.

La biblioteca reúne 29 casos. Los comités de Telefónica y Banco Santander incluyen simuladores con datos del ejercicio 2024 y actas locales. El [recorrido histórico](https://marcosvg9.github.io/grado-ecofinempre/#/estudios/historicos) enlaza doce de ellos, desde los tipos de interés de Japón hasta Silicon Valley Bank. En los 24 talleres ampliados hay diez apartados con lecturas del temario, datos de las fuentes originales, un ejercicio de cálculo, una simulación con dos variables, un informe y seis preguntas comentadas. Las tablas de datos y de escenarios se descargan por separado. Los cuadernos se recuperan desde Mis trabajos. El caso de [Presupuestos Generales del Estado](https://marcosvg9.github.io/grado-ecofinempre/#/estudios/pge) cuenta con catorce capítulos y cuatro tablas de datos.

El [expediente de Silicon Valley Bank](https://marcosvg9.github.io/grado-ecofinempre/#/estudios/svb) incluye diez apartados, tres tablas del 10-K de 2022 descargables, una prueba de retiradas de dos días y seis preguntas de evaluación. Los saldos históricos corresponden al grupo consolidado y los escenarios de tesorería son ejercicios hipotéticos.

### Robustez en la mesa de análisis

Abre [la mesa](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/investigacion/mesa) y guarda la ecuación inicial como A. En «Robustez e incertidumbre», carga la ecuación elegida en validación. Compara los RMSE finales y prueba varias longitudes de bloque. La fracción de victorias describe las réplicas emparejadas. Cambia la volatilidad futura y observa cómo se mueven la cobertura y la amplitud manteniendo el pronóstico fijo.

Los programas de la sección de robustez reproducen las 20 especificaciones y sus diagnósticos sin conexión. El CSV de sensibilidad usa índices desde cero para datos, variables, transformaciones, retardo y reserva, en el orden de los selectores. La máscara 0 excluye las X, 1 y 2 incluyen una cada vez y 3 incorpora ambas. El retardo de X es irrelevante en el modelo sin X.

## Mandatos profesionales

En [Simulaciones](https://marcosvg9.github.io/grado-ecofinempre/#/laboratorio/simulaciones) aparecen seis mandatos de cinco decisiones. El BCE, la AIReF, la CNMC, el Banco de España y la dirección financiera utilizan escenarios ficticios. El fondo toma las 51 últimas observaciones del DAX en EuStockMarkets y aplica un coste de ejecución hipotético. En los seis casos la rúbrica es docente y los acontecimientos se mantienen fijos al comparar dos estrategias. Las partidas del balance se calculan con cifras sin redondear.

Cada mandato guarda el acta en Mis trabajos. El contrafactual es temporal y se puede descargar su réplica antes de salir. Los archivos de R base y Python 3 contienen los datos y las decisiones sin incluir notas personales. Ejecuta `npm run contrastar:mandatos` con Rscript y python3 para reproducir los 1.458 itinerarios y cotejar 60.750 valores por lenguaje, incluidos los costes de cada decisión y la puntuación acumulada.

### Estudio personalizado

La portada recuerda el objetivo elegido entre las diez competencias y el tiempo de estudio. Las recomendaciones mantienen la prioridad de los exámenes en curso, las entregas próximas y los errores por corregir. En cada competencia, el mosaico muestra los casos distintos resueltos sin consultar la solución. El centro de los anillos muestra el porcentaje de fichas aplicadas, redondeado hacia abajo.

En `#/mapa/4.11` puedes explorar las bases de la máxima verosimilitud y saltar a logit, probit o Cox. Las conexiones entre asignaturas se muestran aparte de los requisitos directos. Desde el mapa, una ficha o un recurso del catálogo puedes guardar un favorito o crear una colección. En `#/colecciones` puedes ordenar los recursos, tomar notas y descargar el índice. La copia de progreso incluye estas preferencias y colecciones. Al importarla sustituyes las colecciones del dispositivo.

En «Modo estudio», pulsa «Aa» para elegir tamaño, tipografía y fondo. La posición de lectura y estos ajustes se recuerdan solo en este navegador. El botón «Ampliar gráfico» abre las figuras compatibles a pantalla completa con un zoom del 100 al 300 %. En el móvil puedes desplazarte dentro del visor.

La serie `#/multimedia/prediccion` usa el pedido de harina de una panadería ficticia para comparar pérdidas y remuestrear semanas. Los dos episodios conducen al contraste por bloques de la mesa estadística. Ejecuta `npm run contrastar:prediccion` para contrastar en R y Python las 264 combinaciones de los controles.

## Especializaciones avanzadas

En `#/especializaciones` puedes seguir Econometría avanzada y ciencia de datos, Macroeconomía y bancos centrales, Finanzas cuantitativas, Políticas públicas, Estrategia empresarial y dirección financiera o Estadística oficial avanzada. Cada recorrido guarda cinco etapas independientes en Mis trabajos. El diagnóstico dirige al seminario correspondiente a cada error. El examen exige cinco aciertos de seis. Las cuatro notas de seminario y el informe se registran por longitud. Las cuatro cifras del proyecto se contrastan con los escenarios publicados. El contenido del informe y la exposición se autoevalúan, sin servicios externos ni acreditación oficial.

Desde el proyecto puedes descargar los dos escenarios con sus datos y programas. Ejecuta `npm run contrastar:especializaciones` para reproducir los 24 resultados, los cuatro gráficos comparativos y las 12.308 combinaciones de los doce episodios en Python y R. Para comprobar los motores completos usa `npm run contrastar:territorio` y `npm run contrastar:estructural`.

Las temporadas de inferencia y bancos centrales están en `#/multimedia/inferencia` y `#/multimedia/bancos`. En los laboratorios puedes ampliar el perfil temporal, la supervivencia, las probabilidades de recesión, el control sintético, la curva de Lorenz, la respuesta monetaria, las cuotas de varianza, las proyecciones locales y la reconstrucción histórica. El visor comparte la selección de la figura original. En los talleres monetarios modificar el horizonte también modifica el escenario del cuaderno.

En `#/especializaciones/finanzas` compara las excepciones de dos ventanas para una cartera del DAX y el CAC. En `#/especializaciones/politicas` compara las curvas de Lorenz tras redistribuir un 10 % del gasto equivalente. Las temporadas asociadas están en `#/multimedia/riesgo` y `#/multimedia/bienestar`. Los gráficos de ambos encargos, el de la auditoría en 26.04 y las figuras principales de los laboratorios avanzados 20 a 31 admiten ampliación con controles interactivos.

En `#/especializaciones/empresa` se parte del EBIT de Inditex en 2024 y se comparan dos retornos marginales en 41 escenarios de crecimiento. En `#/especializaciones/estadistica` se usa la renta estatal por habitante de 1974 de state.x77 para comparar dos repartos de muestra con costes iguales, desde ocho estados hasta el censo. Los gráficos ampliables permiten reconstruir el descuento y la varianza por estratos. Las dos temporadas están en `#/multimedia/direccion` y `#/multimedia/encuestas`.

## Clases encadenadas · El festival

En `#/multimedia/festival` la escucha continua reproduce las dos clases. Abre la actividad 6.04 para comparar precio, demanda y punto de equilibrio. En «Mi decisión» guarda precio y previsión. El caso 7.08 los recupera para elegir un anticipo, comprobar el límite de crédito y ensayar cien ventas menos. «Seguir el audio» vuelve al ejemplo común sin alterar la decisión guardada. La copia de progreso incluye los supuestos, nunca grabaciones. El caso es simulado. Los programas descargables y `npm run contrastar:festival` verifican las 220 combinaciones de los selectores con R base y Python 3.
