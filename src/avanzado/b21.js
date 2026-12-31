import laboral from "./laboralAplicada.js";
import seminarios from "./seminarios21.js";

const temas = [
{
  titulo: 'Oferta y demanda de trabajo',
  nucleo: 'Para explicar una subida salarial conviene mirar también qué ha ocurrido con las horas contratadas.',
  requiere: '1.02 Oferta y demanda',
  texto: [
    'Los hogares ofrecen trabajo al decidir si participan y cuántas horas desean trabajar. Una subida del salario real encarece el ocio, pero permite comprar más con menos horas. Los efectos sustitución y renta pueden actuar en sentidos opuestos.',
    'La **demanda de trabajo** deriva de la producción. Con competencia y sin costes de ajuste, la empresa contrata hasta igualar el valor del producto marginal del trabajo con el coste de una hora adicional. Una mejora tecnológica que complemente al trabajador puede elevar ese valor.',
    'En un mercado competitivo se igualan horas deseadas y demandadas. Si solo se expande la demanda y la oferta tiene pendiente positiva, aumentan salario y horas. Una expansión de la oferta con demanda decreciente eleva las horas y reduce el salario.'
  ],
  caso: 'Un pedido adicional en el distrito industrial',
  pasos: [
    ['Iguala', 'A un salario w en euros por hora se ofrecen 20 + 2w y se demandan 100 − 2w horas diarias. Un pedido eleva la demanda a 112 − 2w. Halla ambos equilibrios.'],
    ['Resuelve', 'Antes, 4w = 80 y w = 20 para 60 horas. Después, 4w = 92 y w = 23 para 66 horas.'],
    ['Interpreta', 'A salario fijo se pedían 12 horas más. La subida salarial reduce el aumento efectivo a seis, bajo el supuesto de oferta estable.']
  ],
  errores: [['Llamar oferta a los anuncios de empleo', 'Las empresas anuncian puestos porque demandan trabajo.'], ['Identificar horas con personas', 'La misma plantilla puede ampliar su jornada.']],
  puente: 'Compara horas trabajadas, puestos equivalentes a tiempo completo y remuneración de asalariados en la CNTR. Comprueba que el denominador cubra al mismo colectivo que el numerador.',
  preguntas: [['¿Qué mide el margen extensivo?', 'El cambio en el número de personas que participan o trabajan.'], ['¿Por qué puede caer la oferta individual de horas al subir el salario?', 'El efecto renta puede favorecer más ocio y dominar al efecto sustitución.']],
  test: [
    ['Con demanda decreciente fija, ¿qué produce una expansión de la oferta?', 1, ['Suben salario y horas', 'Corresponde a una mayor demanda con oferta creciente.'], ['Baja w y suben las horas', 'El equilibrio avanza por la demanda.'], ['Bajan salario y horas', 'Sugiere una contracción de demanda.'], ['Sube w y caen las horas', 'Indica menor oferta.']],
    ['Con oferta 10 + w y demanda 70 − 2w, ¿qué salario equilibra?', 3, ['10 €', 'Se ofrecen 20 y se piden 50 horas.'], ['30 €', 'Es la cantidad de equilibrio.'], ['60 €', 'Falta dividir entre tres.'], ['20 €', 'Ambos lados dan 30 horas.']]
  ],
  fuentes: [
    ['OpenStax · Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/4-1-demand-and-supply-at-work-in-labor-markets', 'Apartado 4.1. Equilibrio y desplazamientos del mercado laboral.'],
    ["Gruber · The Incidence of Payroll Taxation, NBER 5053", "https://ideas.repec.org/p/nbr/nberwo/5053.html", "Compara la incidencia estimada en Chile con la que predicen las pendientes del ejercicio. ¿Qué hace difícil trasladarla a otra economía?"]
  ]
},
{
  titulo: 'Educación, experiencia y ecuación de Mincer',
  nucleo: 'Un año adicional de estudios se relaciona con una diferencia proporcional de salario, cuya interpretación depende de quién pudo estudiar.',
  requiere: '4.05 Regresión por MCO',
  texto: [
    'Una versión de la **ecuación de Mincer** estima ln(w) = a + bS + cX + dX² + u. Aquí w representa el salario por hora y debe ser positivo. S recoge años de estudios y X, años de experiencia. La forma cuadrática permite que el perfil salarial pierda pendiente.',
    'Con experiencia fija, un año adicional de educación cambia la predicción del logaritmo en b. En términos de medias geométricas condicionadas, la diferencia porcentual exacta es 100 × (exp(b) − 1). Para valores pequeños se aproxima por 100b.',
    'La experiencia potencial, calculada a partir de edad y escolarización, omite interrupciones. Además, recursos familiares y aptitudes pueden influir en estudios y salarios. Una asociación estimada por mínimos cuadrados exige supuestos adicionales para interpretarse causalmente.'
  ],
  caso: 'Dos años adicionales de escolarización',
  pasos: [
    ['Plantea', 'Una regresión estima b = 0,08, c = 0,04 y d = −0,001. Compara 14 y 12 años de estudios a igual experiencia y localiza el máximo del perfil de experiencia.'],
    ['Calcula', 'La diferencia es 2 × 0,08 = 0,16 unidades logarítmicas. La prima es 100 × (exp(0,16) − 1) ≈ 17,35 %. La pendiente 0,04 − 0,002X se anula en 20 años.'],
    ['Matiza', 'El máximo es una propiedad del ajuste cuadrático. Comprueba si hay observaciones suficientes cerca de 20 años y si las cohortes resultan comparables.']
  ],
  errores: [['Leer 0,08 como ocho euros', 'La variable dependiente está en logaritmos.'], ['Interpretar b como rentabilidad financiera neta', 'Faltan costes de estudiar, ingresos sacrificados y perfil futuro.']],
  puente: 'La remuneración media de la CNTR combina niveles educativos y cotizaciones empresariales. Para estimar una ecuación salarial necesitas microdatos que relacionen remuneración, horas y estudios.',
  preguntas: [['¿Cómo influye X² si d es negativo?', 'La pendiente del perfil disminuye conforme aumenta X.'], ['¿Qué población puede faltar al exigir w positivo?', 'Personas sin empleo remunerado, cuya selección puede afectar al ajuste.']],
  test: [
    ['Con b = 0,10, ¿qué prima exacta aproxima mejor un año más?', 0, ['10,52 %', 'exp(0,10) − 1 ≈ 0,1052.'], ['10,00 %', 'Es la aproximación lineal.'], ['0,10 %', 'Falta convertir a porcentaje.'], ['110,52 %', 'Incluyes el nivel inicial.']],
    ['¿Qué mide c + 2dX?', 2, ['La prima educativa', 'La recoge b.'], ['El salario predicho', 'Faltan intercepto y educación.'], ['La pendiente en X', 'Es la derivada del perfil.'], ['La curvatura del perfil', 'La segunda derivada es 2d.']]
  ],
  fuentes: [
    ['Heckman, Lochner y Todd · The Mincer Equation and Beyond', 'https://ideas.repec.org/p/nbr/nberwo/11544.html', 'Funciones salariales, escolaridad y efectos causales.'],
    ["Card · Earnings, Schooling, and Ability Revisited, NBER 4832", "https://ideas.repec.org/p/nbr/nberwo/4832.html", "Explica cómo la selección por capacidad puede modificar la interpretación del coeficiente de escolaridad."]
  ]
},
{
  titulo: 'Descomposición salarial de Oaxaca-Blinder',
  nucleo: 'Una brecha salarial admite varias descomposiciones según la estructura de remuneraciones usada como referencia.',
  requiere: '21.02 Ecuación de Mincer',
  texto: [
    'Estima por separado dos regresiones salariales con constante para los grupos A y B. Con mínimos cuadrados, el salario medio de cada grupo coincide con la predicción en sus características medias. Así podemos reconstruir la brecha observada.',
    'Con B como referencia, suma dos términos. El primero valora la diferencia de características medias con los coeficientes de B. El segundo aplica las diferencias entre coeficientes, incluida la constante, a las características medias de A.',
    'El componente **no explicado** recoge diferencias de remuneración condicional, posibles variables omitidas y problemas de especificación. La discriminación también podría influir en el acceso previo a formación y ocupaciones, que aparecen en la parte explicada.'
  ],
  caso: '¿Cuánto aporta la experiencia?',
  pasos: [
    ['Predice', 'Los ajustes horarios son wA = 12 + 0,8X y wB = 11 + 0,5X en euros. A tiene 10 años medios de experiencia y B tiene 6. Descompón A menos B usando B como referencia.'],
    ['Descompón', 'Las medias son 20 y 14 €. Con los coeficientes de B, A cobraría 16 €. De los 6 € de brecha, 16 − 14 = 2 corresponden a características y 20 − 16 = 4 a coeficientes.'],
    ['Cambia la referencia', 'Valorados con A, los cuatro años aportan 0,8 × 4 = 3,20 €. Quedan 2,80 €. El reparto cambia aunque la brecha conserve sus 6 €.']
  ],
  errores: [['Excluir el intercepto del segundo término', 'La diferencia de bases salariales forma parte de la brecha.'], ['Identificar residuo con discriminación', 'También intervienen medición y características omitidas.']],
  puente: 'La CNTR permite descomponer medias por rama si hay magnitudes compatibles. Atribuir diferencias a características individuales exige otra fuente con observaciones personales.',
  preguntas: [['¿Por qué declarar la referencia?', 'Determina cómo se valoran las diferencias de características.'], ['¿Qué cambia si se modela ln(w)?', 'La descomposición se expresa en diferencias de medias logarítmicas.']],
  test: [
    ['Si la brecha es 7 € y el componente explicado 9 €, ¿qué queda?', 3, ['16 €', 'Has sumado ambos términos.'], ['2 €', 'Inviertes la resta.'], ['0 €', 'Los términos pueden tener signos opuestos.'], ['−2 €', '7 − 9 = −2.']],
    ['Si ambos grupos tienen iguales características medias, ¿qué componente se anula?', 1, ['El de coeficientes', 'Pueden diferir los rendimientos.'], ['El de características', 'Sus diferencias son cero.'], ['La brecha salarial total', 'Pueden variar los interceptos.'], ['El salario de referencia', 'Su nivel puede ser positivo.']]
  ],
  fuentes: [
    ['Ben Jann · A Stata implementation of the Blinder-Oaxaca decomposition', 'https://ideas.repec.org/p/ets/wpaper/5.html', 'Formulación e interpretación de la descomposición.'],
    ["Oaxaca · Male-Female Wage Differentials in Urban Labor Markets", "https://www.jstor.org/stable/2525981", "Contrasta la aplicación original con el ejercicio. Cambia el grupo de referencia y calcula de nuevo la parte asociada a dotaciones."]
  ]
},
{
  titulo: 'Salario medio y efecto composición',
  nucleo: 'El salario medio puede subir aunque nadie reciba un aumento si desaparecen horas poco remuneradas.',
  requiere: '21.01 Oferta y demanda de trabajo',
  texto: [
    'El salario horario agregado divide la masa salarial entre las horas correspondientes. Equivale a una media de salarios horarios por grupo ponderada por sus cuotas de horas. Si el objetivo fuera el salario por persona, cambiarían los pesos.',
    'Para separar cambios, calcula una media intermedia con salarios finales y pesos iniciales. La diferencia respecto a la media inicial recoge la evolución interna con pesos fijos. El resto refleja el **efecto composición** valorado a salarios finales.',
    'Invertir el orden asigna de otra forma la interacción entre pesos y salarios. También cabe promediar ambas descomposiciones. Incluso a pesos sectoriales fijos puede variar la mezcla de ocupaciones dentro de cada rama.'
  ],
  caso: 'Menos horas en la rama de menor salario',
  pasos: [
    ['Reconstruye', 'Dos ramas pagan 10 y 20 €/h y aportan el 60 % y el 40 % de las horas. Después pagan 11 y 21 €/h y pesan el 40 % y el 60 %. Separa ambos cambios.'],
    ['Mantén los pesos', 'La media inicial es 14 €/h. Con salarios finales y pesos iniciales vale 0,6 × 11 + 0,4 × 21 = 15 €/h. La media final alcanza 17 €/h.'],
    ['Atribuye', 'Del aumento de 3 €/h, uno procede de cambios internos y dos de composición. Para seguir a empleados concretos harían falta datos longitudinales.']
  ],
  errores: [['Dar a cada rama el mismo peso', 'La media simple sobrepondera las ramas con pocas horas.'], ['Interpretar la media como mediana', 'La persona central de la distribución puede experimentar otra evolución.']],
  puente: 'Divide remuneración de asalariados entre horas asalariadas por rama de la CNTR. Obtendrás remuneración por hora, con cotizaciones a cargo del empleador, distinta del salario neto.',
  preguntas: [['¿Cuándo desaparece el efecto composición?', 'Por ejemplo, cuando los pesos permanecen constantes.'], ['¿Por qué puede variar el reparto al invertir el orden?', 'Los cambios simultáneos de salarios y pesos generan una interacción.']],
  test: [
    ['Con el 75 % de las horas a 12 € y el resto a 20 €, ¿cuál es la media horaria?', 0, ['14 €', '9 + 5 = 14.'], ['16 €', 'Das pesos iguales.'], ['18 €', 'Inviertes los pesos.'], ['12 €', 'Omites el segundo grupo.']],
    ['Con salarios fijos por rama y media agregada creciente, ¿qué ha cambiado?', 2, ['La tarifa de cada rama', 'Se mantiene fija.'], ['El salario de todos', 'La media no informa de cada individuo.'], ['Los pesos relativos', 'Aumenta el peso efectivo de tarifas altas.'], ['El número total de horas necesariamente', 'Puede producirse una reasignación.']]
  ],
  fuentes: [['Bureau of Labor Statistics · Current Employment Statistics Highlights, mayo de 2020', 'https://www.bls.gov/ces/publications/highlights/2020/current-employment-statistics-highlights-05-2020.pdf#page=2', 'Ejemplo empírico de cambios de composición en los ingresos por hora.']]
},
{
  titulo: 'Flujos entre empleo, paro e inactividad',
  nucleo: 'Un descenso del paro puede coincidir con menos ocupados si muchas personas dejan de buscar empleo.',
  requiere: '10.02 Mercado de trabajo español',
  texto: [
    'El número de ocupados E, parados P e inactivos I en una fecha describe tres existencias. Los **flujos** cuentan personas que pasan de una situación a otra entre dos observaciones. Una matriz con origen en filas y destino en columnas distingue seis transiciones y tres permanencias.',
    'En una población cerrada, ΔP = E→P + I→P − P→E − P→I, donde cada flecha representa un recuento. La incorporación de inactivos a la búsqueda puede elevar el paro aunque se estén creando empleos.',
    'Para estimar una probabilidad de transición divide por la población de origen. En encuestas con panel rotatorio importan los pesos y la muestra enlazada. Entre dos entrevistas pueden ocurrir movimientos intermedios que las situaciones extremas no registran.'
  ],
  caso: 'Dos salidas diferentes del desempleo',
  pasos: [
    ['Ordena', 'Partimos de 500 parados. Durante el trimestre 120 pasan al empleo y 80 a la inactividad. Llegan al paro 70 ocupados y 60 inactivos. Calcula el paro final y la transición al empleo.'],
    ['Reconcilia', 'Permanecen parados 500 − 120 − 80 = 300. Con 130 entradas, el saldo final es 430. La probabilidad P→E vale 120/500 = 24 %.'],
    ['Distingue', 'Entre quienes salen del paro, 120/200 = 60 % encuentran trabajo. El 24 % y el 60 % responden a preguntas con poblaciones de referencia diferentes.']
  ],
  errores: [['Leer toda salida como contratación', 'El destino también puede ser la inactividad.'], ['Dividir por el paro final', 'Las personas expuestas inicialmente al cambio son las del origen.']],
  puente: 'Los flujos de la EPA siguen personas residentes. El empleo interior de la CNTR se refiere a la actividad de las unidades productoras residentes. Revisa coberturas antes de conciliar variaciones.',
  preguntas: [['¿Cómo puede quedar el paro estable con mucha movilidad?', 'Si entradas y salidas son elevadas y se compensan.'], ['¿Qué contiene la diagonal de la matriz?', 'Personas en la misma situación en ambas observaciones.']],
  test: [
    ['Entran 90 personas al paro y salen 110. ¿Qué cambio neto resulta?', 3, ['+200', 'Es la movilidad bruta.'], ['+20', 'Inviertes el signo.'], ['−110', 'Omites las entradas.'], ['−20', '90 − 110 = −20.']],
    ['¿Qué denominador corresponde a I→P?', 0, ['Inactivos iniciales', 'Son quienes pueden pasar desde I.'], ['Parados del trimestre final', 'Mide el peso de ese origen entre destinos.'], ['Ocupados del trimestre inicial', 'Parten de E.'], ['Población activa de destino', 'Incluye otros estados y orígenes.']]
  ],
  fuentes: [
    ['INE · Estadística de Flujos de la Población Activa', 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176907&idp=1254735976595&menu=metodologia', 'Metodología de los flujos trimestrales de la EPA.'],
    ["Eurostat · Labour market transitions", "https://ec.europa.eu/eurostat/web/statistics-under-development/topics/labour-market-transitions", "Comprueba qué población se sigue entre dos trimestres y distingue la probabilidad de transición del número de personas que cambia de estado."]
  ]
},
{
  titulo: 'Búsqueda de empleo y emparejamiento',
  nucleo: 'Cuando aumentan las vacantes por candidato, resulta más fácil encontrar empleo y más difícil cubrir cada puesto.',
  requiere: '21.05 Flujos laborales',
  texto: [
    'Buscar empleo y cubrir puestos requieren tiempo e información. Un candidato compara cada oferta con el valor de seguir buscando, que depende de sus alternativas, del coste de esperar y de la llegada esperada de nuevas ofertas.',
    'La **función de emparejamiento** M = A × Uᵅ × V⁽¹⁻ᵅ⁾ aproxima las contrataciones a partir de desempleados U y vacantes V. A mide eficiencia y 0 < α < 1. Duplicar ambos factores duplica M en esta especificación.',
    'La tensión del mercado es θ = V/U. Con rendimientos constantes, la tasa de salida al empleo M/U aumenta con θ y la tasa de cobertura M/V disminuye. Estas tasas de flujo solo se leen como probabilidades bajo supuestos adecuados sobre el periodo y la población en riesgo.'
  ],
  caso: 'Una bolsa de trabajo amplía sus ofertas',
  pasos: [
    ['Especifica', 'Supón M = 0,4√(UV) al mes, con 400 desempleados y 100 vacantes. Calcula M y las dos tasas. Repite con 225 vacantes.'],
    ['Calcula', 'Al inicio hay 0,4 × 200 = 80 emparejamientos. M/U = 20 % y M/V = 80 %. Después hay 0,4 × 300 = 120, con tasas del 30 % y del 53,33 %.'],
    ['Interpreta', 'Aumentan las contrataciones y cae la fracción de vacantes cubiertas. La comparación mantiene fijos el número de candidatos y la eficiencia.']
  ],
  errores: [['Invertir la tensión', 'U/V expresa candidatos por vacante.'], ['Sumar anuncios sin depurar', 'Varios anuncios pueden corresponder a un solo puesto.']],
  puente: 'Las horas trabajadas de la CNTR miden trabajo realizado. Para estudiar fricciones combina esa información con vacantes y transiciones del paro al empleo con cobertura compatible.',
  preguntas: [['¿Qué puede elevar A?', 'Una intermediación que reduzca el tiempo para localizar perfiles compatibles.'], ['¿Qué mide el salario de reserva?', 'El salario mínimo aceptable dadas las demás condiciones y la alternativa de seguir buscando.']],
  test: [
    ['Con 50 vacantes y 200 desempleados, ¿cuál es θ?', 2, ['4', 'Es el cociente inverso.'], ['0,20', 'Divides por la suma.'], ['0,25', '50/200 = 0,25.'], ['150', 'Es una diferencia.']],
    ['Con rendimientos constantes y A fija, al duplicar U y V, ¿qué ocurre con M/U?', 1, ['Se duplica', 'También crece el denominador.'], ['Se mantiene', 'M y U se duplican.'], ['Cae a la mitad', 'M también aumenta.'], ['Se cuadruplica', 'Los exponentes suman uno.']]
  ],
  fuentes: [
    ['Real Academia Sueca de Ciencias · Markets with Search Frictions', 'https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2010.pdf#page=2', 'Fundamentos de búsqueda, creación de vacantes y emparejamiento.'],
    ["Pissarides · Conferencia del Premio de Economía de 2010", "https://www.nobelprize.org/uploads/2018/06/pissarides-lecture.pdf", "Relaciona vacantes y desempleo con la función de emparejamiento. ¿Qué tasa cambia al duplicar ambos con rendimientos constantes?"]
  ]
},
{
  titulo: 'Curva de Beveridge',
  nucleo: 'Observar cuántas vacantes coexisten con el paro ayuda a distinguir una contracción de la demanda de dificultades de contratación.',
  requiere: '21.06 Búsqueda y emparejamiento',
  texto: [
    'La **curva de Beveridge** representa la tasa de paro u en el eje horizontal y la tasa de vacantes v en el vertical. En una expansión suelen abrirse más vacantes y disminuir el desempleo. En una recesión suele ocurrir lo contrario.',
    'Con dos estados, empleo y paro, una tasa de separación s y una tasa de salida al empleo f, el equilibrio de flujos exige s(1 − u) = fu. De ahí que u = s/(s + f). Si más vacantes elevan f, el paro estacionario disminuye.',
    'Un desplazamiento hacia fuera significa más vacantes para una tasa de paro dada. Entre las posibles causas están desajustes de perfiles, más separaciones y cambios de medición. Los retrasos de ajuste pueden generar bucles durante una recuperación.'
  ],
  caso: 'El mismo paro con más puestos sin cubrir',
  pasos: [
    ['Compara', 'En dos fechas hay 900 ocupados y 100 parados. Las vacantes pasan de 20 a 30. Calcula u = U/(E + U) y v = V/(E + V) suponiendo un puesto por ocupado.'],
    ['Sitúa los puntos', 'El paro sigue en el 10 %. Las tasas de vacantes son 20/920 ≈ 2,17 % y 30/930 ≈ 3,23 %. El segundo punto queda 1,05 puntos porcentuales por encima, redondeando al final.'],
    ['Contrasta', 'Dos fechas sugieren un cambio de relación. Busca persistencia, revisa la cobertura de las vacantes y estudia si aumentaron las separaciones.']
  ],
  errores: [['Atribuir todo desplazamiento a falta de formación', 'Existen mecanismos alternativos, incluidas las separaciones.'], ['Confundir tasa de vacantes y tensión', 'La tensión divide por desempleados, no por puestos totales.']],
  puente: 'Contrasta los movimientos de vacantes y paro con la evolución del PIB en volumen y las horas de la CNTR para fechar la fase del ciclo.',
  preguntas: [['¿Cómo se mueve el punto en una recesión típica?', 'Hacia la derecha y abajo, con más paro y menos vacantes.'], ['¿Qué ocurre si sube s con f constante?', 'Aumenta la tasa de paro estacionaria.']],
  test: [
    ['Con s = 0,02 y f = 0,18, ¿cuál es el paro estacionario?', 0, ['10 %', '0,02/0,20 = 0,10.'], ['20 %', 'Sumas las tasas.'], ['18 %', 'Es la tasa de salida.'], ['2 %', 'Es la de separación.']],
    ['¿Qué observación sugiere un desplazamiento hacia fuera?', 2, ['Menor paro y más vacantes', 'Puede ser una expansión.'], ['Más paro y menos vacantes', 'Puede ser una recesión.'], ['Más vacantes a igual paro', 'La relación queda por encima.'], ['Menos vacantes al mismo paro', 'Apunta hacia dentro.']]
  ],
  fuentes: [
    ['Reserva Federal de Richmond · Revisiting the Beveridge Curve', 'https://www.richmondfed.org/publications/research/economic_brief/2021/eb_21-36', 'Interpretación de desplazamientos y fricciones.'],
    ["Pissarides · Conferencia del Premio de Economía de 2010", "https://www.nobelprize.org/uploads/2018/06/pissarides-lecture.pdf", "Distingue una caída de la creación de vacantes de una pérdida de eficiencia del emparejamiento. Indica qué flujo adicional pedirías."]
  ]
},
{
  titulo: 'Negociación salarial y rigidez nominal',
  nucleo: 'Un salario pactado puede permanecer fijo en euros y perder poder adquisitivo mientras sigue vigente el convenio.',
  requiere: '21.06 Búsqueda y emparejamiento',
  texto: [
    'La negociación distribuye el excedente de mantener la relación laboral. En un modelo simple, b es el ingreso alternativo del trabajador y p el valor generado, con alternativa empresarial igual a cero. Si p supera a b, existe un excedente p − b.',
    'Si al trabajador le corresponde una fracción β del excedente, el salario es w = b + β(p − b). Una alternativa mejor puede elevar w aun sin cambios de productividad. Esta expresión simplifica la negociación al omitir impuestos, duración y otros componentes retributivos.',
    'La **rigidez nominal a la baja** dificulta reducir el salario en euros. Convenios, costes de renegociación y efectos sobre la moral pueden retrasar el ajuste. Las empresas también pueden modificar jornada, complementos, nuevas contrataciones o empleo.'
  ],
  caso: 'Un convenio con salario congelado',
  pasos: [
    ['Negocia', 'Una hora aporta 30 €, la alternativa del trabajador son 14 € y β = 0,5. Calcula el salario y su cambio real si se mantiene un año con inflación del 4 %.'],
    ['Deflacta', 'El salario es 14 + 0,5 × 16 = 22 €. A precios iniciales equivale a 22/1,04 ≈ 21,15 €. La variación real es 100 × (1/1,04 − 1) ≈ −3,85 %.'],
    ['Delimita', 'Una congelación aislada admite varias causas. Para estudiar rigidez examina la frecuencia de congelaciones y recortes entre trabajadores comparables.']
  ],
  errores: [['Aplicar β al producto completo', 'El reparto se aplica al excedente tras descontar la alternativa.'], ['Confundir salario pactado y efectivo', 'Horas, primas y composición pueden variar.']],
  puente: 'Compara la remuneración por hora asalariada de la CNTR con las revisiones de convenios. Las cotizaciones empresariales y los pagos variables pueden explicar diferencias.',
  preguntas: [['¿Qué salario resulta con β = 0?', 'El ingreso alternativo b.'], ['¿Qué índice elegirías para medir poder de compra?', 'Uno de precios de consumo representativo de la cesta del trabajador.']],
  test: [
    ['Con b = 10 €, p = 30 € y β = 0,25, ¿cuánto se pacta?', 3, ['5 €', 'Es la parte del excedente.'], ['7,50 €', 'Aplicas β a p.'], ['20 €', 'Es el excedente.'], ['15 €', '10 + 0,25 × 20 = 15.']],
    ['Si salario nominal y precios suben ambos un 3 %, ¿qué pasa con el salario real?', 1, ['Gana un 3 %', 'Omites la inflación.'], ['Se mantiene', '1,03/1,03 = 1.'], ['Pierde un 3 %', 'Omites la subida salarial.'], ['Aumenta un 6 %', 'Debes dividir los índices.']]
  ],
  fuentes: [['BCE · Nominal wage rigidity in the EU countries before and after the Great Recession', 'https://www.ecb.europa.eu/pub/pdf/scpwps/ecb.wp2159.en.pdf#page=5', 'Evidencia empresarial sobre ajustes nominales.'], ['Real Academia Sueca de Ciencias · Markets with Search Frictions', 'https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2010.pdf#page=2', 'Excedente y negociación en modelos de búsqueda.']]
},
{
  titulo: 'Participación de las rentas laborales',
  nucleo: 'La cuota salarial puede caer cuando aumenta el trabajo autónomo, aunque el trabajo genere la misma proporción de renta.',
  requiere: '13.04 Remuneración de asalariados',
  texto: [
    'Para una rama, la cuota de remuneración asalariada divide la remuneración de asalariados, incluidas las cotizaciones sociales a cargo del empleador, entre el valor añadido bruto a precios básicos. Ambas magnitudes se expresan a precios corrientes.',
    'La **renta mixta** de negocios de los hogares combina remuneración del trabajo propio y rendimiento empresarial. Una aproximación a la cuota laboral ampliada imputa a las horas de los autónomos una remuneración por hora comparable a la asalariada.',
    'La imputación depende de la rama y del perfil de los trabajadores. Presenta varios supuestos y distingue la cuota sobre VAB de los indicadores internacionales sobre PIB. Además, el paso de magnitudes brutas a netas exige descontar el consumo de capital fijo.'
  ],
  caso: 'El trabajo de los propietarios',
  pasos: [
    ['Define', 'Una rama genera 100 millones de euros de VAB y 48 millones de remuneración asalariada. Registra 3 millones de horas asalariadas y 0,5 millones de horas autónomas. Calcula dos cuotas.'],
    ['Imputa', 'La cuota asalariada es 48 %. Cada hora asalariada recibe 48/3 = 16 €. Imputar ese importe añade 0,5 × 16 = 8 millones y eleva la cuota al 56 %.'],
    ['Acota', 'Si la hora autónoma se valora al 75 % de la asalariada, la imputación baja a 6 millones y la cuota al 54 %. Estos escenarios ilustran sensibilidad, sin establecer límites estadísticos.']
  ],
  errores: [['Añadir toda la renta mixta', 'Una parte puede retribuir capital y riesgo empresarial.'], ['Dividir euros corrientes por volumen encadenado', 'La mezcla de valor y volumen impide interpretar una cuota nominal.']],
  puente: 'En la CNTR selecciona remuneración y VAB de la misma rama y trimestre. Para imputar trabajo propio verifica que las horas totales y asalariadas compartan cobertura y ajuste.',
  preguntas: [['¿Qué incluye la remuneración además del sueldo bruto?', 'Las cotizaciones sociales a cargo del empleador.'], ['¿Por qué puede variar la cuota al cambiar de VAB a PIB?', 'El PIB incorpora impuestos netos de subvenciones sobre los productos.']],
  test: [
    ['Si el VAB crece un 8 % y la remuneración un 5 %, ¿qué ocurre con la cuota asalariada positiva?', 2, ['Aumenta tres puntos', 'El denominador crece más.'], ['Queda constante', 'Las tasas difieren.'], ['Disminuye', 'Se multiplica por 1,05/1,08.'], ['Cae exactamente tres puntos', 'Depende del nivel inicial.']],
    ['¿Qué importe hay que estimar para ampliar la cuota laboral?', 0, ['Renta laboral autónoma', 'Hay que valorar sus horas.'], ['VAB nominal publicado', 'Es el denominador disponible.'], ['Remuneración asalariada publicada', 'Ya figura en las cuentas.'], ['Horas asalariadas observadas', 'El supuesto se refiere al valor de otras horas.']]
  ],
  fuentes: [['OIT · ILO Modelled Estimates', 'https://ilostat.ilo.org/databases/iloest/description/', 'Sección Labour income. Medición internacional de la participación laboral.']]
},
{
  titulo: 'Automatización, inteligencia artificial y empleo',
  nucleo: 'Para estimar el efecto de una herramienta sobre el empleo hay que pasar de tareas a horas y de horas a producción demandada.',
  requiere: '21.01 Oferta y demanda de trabajo',
  texto: [
    'Una ocupación combina tareas con distinta **exposición tecnológica**. Una herramienta puede redactar un borrador, exigir comprobaciones adicionales y dejar intacta la atención personal. La exposición mide posibilidades técnicas y la adopción depende de costes, calidad y organización.',
    'La sustitución de tareas reduce las horas por unidad a producción fija. Si los costes menores aumentan las ventas, el efecto escala compensa parte del ahorro. También pueden aparecer nuevas tareas y complementariedades que cambien las competencias demandadas.',
    'Para evaluar la adopción compara resultados de establecimientos similares y comprueba cuándo empezaron a usar la herramienta. Las empresas más productivas podrían adoptarla antes. Mide horas, calidad, salarios y producción para separar mecanismos.'
  ],
  caso: 'Automatizar borradores de informes',
  pasos: [
    ['Desglosa', 'Una oficina dedica 1.000 horas a 100 informes. Redactar ocupa el 40 % del tiempo y la herramienta ahorra la mitad de esa tarea. Calcula las horas si los encargos aumentan un 15 % y las demás tareas por informe siguen iguales.'],
    ['Escala', 'Cada informe pasa de 10 a 10 × (1 − 0,40 × 0,50) = 8 horas. Para 115 informes hacen falta 920 horas, un 8 % menos.'],
    ['Busca el umbral', 'Con 1.000/8 = 125 informes se recuperan las horas iniciales. La plantilla dependerá además de jornadas, reasignaciones y necesidades de revisión.']
  ],
  errores: [['Equiparar exposición y despidos', 'Las tareas expuestas pueden recibir asistencia parcial.'], ['Restar porcentajes directamente', 'Las horas por unidad y las unidades producidas se multiplican.']],
  puente: 'El VAB en volumen por hora de la CNTR aproxima la productividad aparente. Para atribuir una variación a la IA hacen falta datos de adopción y una comparación causal defendible.',
  preguntas: [['¿Cómo medirías el coste de supervisión?', 'Registraría horas de revisión y corrección por unidad comparable.'], ['¿Cuándo aumentan las horas pese al ahorro unitario?', 'Cuando la expansión de la producción compensa con exceso el menor tiempo por unidad.']],
  test: [
    ['Una tarea ocupa el 30 % de la jornada y ahorra un tercio de su tiempo. ¿Cuál es el ahorro total a producción fija?', 1, ['30 %', 'Supones automatización completa.'], ['10 %', '0,30/3 = 0,10.'], ['33,33 %', 'Aplicas el ahorro a toda la jornada.'], ['20 %', 'Es el tiempo que aún exige la tarea como porcentaje de la jornada inicial.']],
    ['Si las horas por unidad caen un 20 %, ¿qué aumento de producción mantiene las horas totales?', 3, ['20 %', '0,8 × 1,2 = 0,96.'], ['80 %', 'Es la fracción de horas que queda por unidad.'], ['5 %', '0,8 × 1,05 = 0,84.'], ['25 %', '0,8 × 1,25 = 1.']]
  ],
  fuentes: [
    ['OIT · Generative AI and jobs: A 2025 update', 'https://www.ilo.org/publications/generative-ai-and-jobs-2025-update', 'Exposición según tareas y transformación del empleo.'],
    ["Acemoglu y Restrepo · Automation and New Tasks, NBER 25684", "https://ideas.repec.org/p/nbr/nberwo/25684.html", "Clasifica las tareas que se desplazan y las de nueva creación. Examina dónde registrarías las horas de verificación."]
  ]
},
]

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
}).concat(laboral);
