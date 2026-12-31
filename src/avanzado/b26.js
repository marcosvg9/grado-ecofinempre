import banca from "./riesgoBancario.js";
import seminarios from "./seminarios26.js";
const temas=[
{
  titulo: "Cartera de mínima varianza y restricciones",
  nucleo: "¿Cuándo reduce el riesgo añadir un activo más volátil que el que ya tenemos?",
  requiere: "8.05 Riesgo, rentabilidad y diversificación",
  texto: [
    "Con pesos w y 1 − w, la **varianza** de una cartera de dos activos es w²V₁ + (1 − w)²V₂ + 2w(1 − w)C. Las varianzas V y la covarianza C se estiman con rentabilidades del mismo horizonte y expresadas en la misma moneda.",
    "Deriva respecto a w e iguala a cero. Si la varianza de la diferencia de rendimientos es positiva, el peso que minimiza la expresión es (V₂ − C)/(V₁ + V₂ − 2C). Si esa varianza es cero, todos los pesos dan la misma varianza de cartera.",
    "Sin ventas en corto, limita la solución al intervalo [0, 1]. Esta regla de recorte se justifica aquí por la convexidad de la función en una sola variable. Con más activos y restricciones simultáneas conviene resolver el problema cuadrático completo."
  ],
  caso: "Dos fondos sin correlación",
  pasos: [
    ["Plantea","Un fondo A tiene volatilidad anual del 10 % y B del 20 %. Supón covarianza nula. Halla la cartera de menor varianza sin posiciones cortas."],
    ["Optimiza","V₁ = 0,01 y V₂ = 0,04. El peso de A es 0,04/0,05 = 0,8. La varianza mínima vale 0,8² × 0,01 + 0,2² × 0,04 = 0,008."],
    ["Comprueba","La volatilidad es √0,008 ≈ 8,94 %, inferior al 10 % de A. Si la covarianza futura crece, el beneficio puede reducirse."]
  ],
  errores: [
    ["Usar volatilidades como varianzas","Eleva cada desviación típica al cuadrado antes de optimizar."],
    ["Prometer una rentabilidad mínima","El objetivo solo considera dispersión. Puede sacrificar rentabilidad esperada."]
  ],
  puente: "La cuenta financiera registra adquisiciones netas de activos. Un cambio de pesos también puede venir de revalorizaciones sin compraventas, por lo que las posiciones finales no identifican una estrategia de rebalanceo.",
  preguntas: [
    ["¿Qué representa el denominador del peso óptimo?","La varianza del rendimiento de A menos el de B."],
    ["¿Cuándo es igualitario el reparto óptimo interior?","Cuando las varianzas coinciden y la diferencia de rendimientos tiene varianza positiva."]
  ],
  test: [
    ["Las varianzas de A y B son 4 y 9 y la covarianza es 1. ¿Qué peso recibe A en la cartera de mínima varianza plenamente invertida?",2,["9/13","Prescinde de la covarianza."],["3/11","Es el peso de B."],["8/11","El numerador es 9 − 1 y el denominador 4 + 9 − 2."],["8/12","Resta la covarianza una sola vez."]],
    ["Si la solución libre para A es 1,2 y se prohíben cortos, ¿qué peso minimiza la varianza?",0,["100 %","Es el extremo factible más cercano al mínimo libre."],["120 %","Obliga a financiar un peso negativo de B."],["80 %","Reflejar el exceso no minimiza la función."],["50 %","El reparto uniforme ignora el mínimo calculado."]]
  ],
  fuentes: [
    ["Eric Zivot · Portfolios of Two Risky Assets","https://bookdown.org/compfinezbook/introcompfinr/Portfolios-of-Two-Risky-Assets.html","Varianza de cartera, covarianza y pesos."],
    ["MOSEK · Portfolio Optimization Cookbook, media y varianza", "https://docs.mosek.com/MOSEKPortfolioCookbook-a4paper.pdf", "Escribe las restricciones de la cartera y compara el mínimo sin límites con el obtenido cuando la banda de pesos se vuelve vinculante."]
  ]
},
{
  titulo: "Contribuciones al riesgo y descomposición de Euler",
  nucleo: "Una posición pequeña puede explicar buena parte de la volatilidad total.",
  requiere: "26.01 Cartera de mínima varianza y restricciones",
  texto: [
    "Sea Σ la matriz de covarianzas y w el vector de exposiciones. La volatilidad σ = √(w′Σw) es homogénea de grado uno para escalas positivas. Duplicar todas las exposiciones duplica la desviación típica del resultado.",
    "Para σ positiva, la derivada parcial respecto a wᵢ es (Σw)ᵢ/σ. Multiplicarla por el peso da la **contribución de Euler**. Al sumar se recupera w′Σw/σ = σ. La contribución relativa es wᵢ(Σw)ᵢ/σ².",
    "La derivada mantiene fijas las demás exposiciones. Si se aumenta i vendiendo j por el mismo importe, la sensibilidad relevante es la diferencia entre las dos derivadas. Una cobertura puede tener contribución negativa."
  ],
  caso: "Mitad del capital en cada activo",
  pasos: [
    ["Construye","Dos activos incorrelados tienen volatilidades del 6 % y el 8 %. Invierte la mitad en cada uno y determina qué porcentaje del riesgo aporta el segundo."],
    ["Descompón","σ = √(0,03² + 0,04²) = 0,05. La aportación del segundo es 0,04²/0,05 = 0,032. La primera es 0,03²/0,05 = 0,018."],
    ["Interpreta","El segundo aporta 3,2 de los 5 puntos de volatilidad, un 64 %. Igualar importes deja el riesgo repartido de forma desigual."]
  ],
  errores: [
    ["Sumar sensibilidades marginales","Antes de sumar hay que ponderar cada derivada por su exposición."],
    ["Eliminar toda posición con aportación negativa","Puede estar compensando movimientos del resto de la cartera."]
  ],
  puente: "Las aportaciones de las ramas al crecimiento y las de una cartera al riesgo responden a agregaciones distintas. Aquí la covarianza con el conjunto determina la contribución, incluso con una ponderación estable.",
  preguntas: [
    ["¿Cómo se comprueba la descomposición?","Las contribuciones absolutas suman la volatilidad y las relativas suman uno."],
    ["¿Qué pasa si σ es cero?","La división por σ no está definida. Debe estudiarse la cartera sin esa fórmula."]
  ],
  test: [
    ["Una exposición de 0,4 tiene sensibilidad marginal de 0,15. ¿Qué aporta?",1,["0,15","Es la derivada sin ponderar."],["0,06","El producto del peso y la derivada es 0,06."],["0,375","Divide por la exposición."],["0,24","Utiliza el peso incorrecto."]],
    ["¿Qué implica una contribución de −1 punto si la volatilidad total es del 7 %?",3,["El resto aporta 6 puntos","Descuenta dos veces la cobertura."],["La varianza es negativa","El signo de una contribución no fija el de la varianza."],["Los pesos suman menos de uno","La covarianza permite aportaciones negativas incluso con pesos positivos."],["El resto aporta 8 puntos","8 − 1 = 7 por aditividad de Euler."]]
  ],
  fuentes: [
    ["Eric Zivot · Portfolio Risk Budgeting","https://bookdown.org/compfinezbook/introcompfinr/Risk-Budgeting.html","Derivadas, contribuciones y presupuestos de riesgo."],
    ["MOSEK · Portfolio Optimization Cookbook, presupuestos de riesgo", "https://docs.mosek.com/MOSEKPortfolioCookbook-a4paper.pdf", "Comprueba que las contribuciones de Euler suman la volatilidad. Distingue la derivada parcial del cambio al financiar un activo vendiendo otro."]
  ]
},
{
  titulo: "VaR histórico y pérdida esperada en la cola (ES)",
  nucleo: "Dos carteras pueden compartir el umbral de pérdidas y diferir mucho en sus peores días.",
  requiere: "8.10 Gestión de riesgos: VaR, cobertura y regulación bancaria",
  texto: [
    "Escribe las pérdidas con signo positivo y las ganancias con signo negativo. La simulación histórica aplica perturbaciones pasadas a las posiciones actuales. Con derivados conviene revalorar los contratos en cada escenario para recoger su curvatura.",
    "El **VaR** al nivel c es el menor umbral cuya probabilidad acumulada alcanza c. Con n pérdidas equiprobables ordenadas de menor a mayor, usa el puesto ⌈nc⌉, contando desde uno. Otras convenciones interpolan y dan valores diferentes en muestras pequeñas.",
    "El **ES** es el promedio de los cuantiles entre c y 1. Si n(1 − c) es entero, promedia exactamente ese número de pérdidas mayores. Si vale 2,5, toma las dos peores y media tercera, y divide por 2,5. Esto respeta la masa de cola incluso con empates."
  ],
  caso: "Pérdidas empatadas en el umbral",
  pasos: [
    ["Ordena","Las pérdidas en miles de euros de diez días son −5, −2, −1, 0, 1, 2, 3, 4, 4 y 12. Calcula VaR y ES al 80 % con el cuantil empírico."],
    ["Calcula","El puesto 8 da VaR = 4. La cola pesa dos observaciones. ES = (4 + 12)/2 = 8 miles de euros."],
    ["Contrasta","Promediar solo pérdidas estrictamente mayores que 4 daría 12. Se perdería parte de la masa de cola. Con diez días el resultado es muy sensible al extremo."]
  ],
  errores: [
    ["Llamar máxima pérdida al VaR","El umbral puede superarse. El ES mide la gravedad media de la cola elegida."],
    ["Mezclar signos","Si trabajas con rentabilidades, invierte el signo para obtener pérdidas antes de ordenar."]
  ],
  puente: "Una caída bursátil genera pérdidas de tenencia en balances. La medición de ese riesgo no representa por sí misma una variación del PIB ni una transacción financiera.",
  preguntas: [
    ["¿Por qué cambia el ES aunque el VaR siga igual?","Un extremo puede crecer sin cambiar el orden del umbral."],
    ["¿Qué limita la simulación histórica?","Los escenarios disponibles pueden no representar el régimen futuro o crisis aún no observadas."]
  ],
  test: [
    ["Con 200 pérdidas y confianza del 95 %, ¿cuántas se promedian para el ES equiprobable?",3,["190 menores","Es la parte anterior a la cola."],["5 mayores","Confunde un porcentaje con un número de días."],["11 mayores","Incluye una observación extra en el corte."],["10 mayores","200 × 0,05 = 10."]],
    ["En 100 pérdidas distintas ordenadas, ¿dónde está el VaR empírico al 99 %?",2,["En el puesto 100","Es la pérdida máxima."],["Entre los puestos 99 y 100","Eso exigiría interpolar."],["En el puesto 99","Es el primer puesto que alcanza el 99 % acumulado."],["En el puesto 1","Es la pérdida menor."]]
  ],
  fuentes: [
    ["R Notes for QRM · Basic Concepts in Risk Management","https://bookdown.org/shihshengch/r_notes_for_qrm/basic-concepts-in-risk-management.html","Simulación histórica y medidas de riesgo."],
    ["R Core Team · EuStockMarkets","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html","Índices y frecuencia de la serie usada en el laboratorio."]
  ]
},
{
  titulo: "Validación retrospectiva del VaR y prueba de Kupiec",
  nucleo: "¿Importa que las cinco excepciones del año se concentren en una sola semana?",
  requiere: "26.03 VaR histórico y pérdida esperada en la cola (ES)",
  texto: [
    "Para cada sesión t, calcula el VaR con datos disponibles antes de t. Compara con la pérdida de esa sesión para la misma cartera y horizonte. Una **excepción** ocurre si la pérdida supera el umbral. Con una distribución continua bien calibrada su probabilidad es p = 1 − c.",
    "Si las excepciones son ensayos de Bernoulli independientes, la prueba de Kupiec compara la probabilidad prevista con la frecuencia f = x/n de x excepciones. El estadístico es 2[x ln(f/p) + (n − x) ln((1 − f)/(1 − p))]. En los extremos se interpreta 0 ln 0 por continuidad.",
    "Bajo la hipótesis nula, la referencia asintótica es una chi cuadrado con un grado de libertad. Con pocas excepciones conviene contrastar también con la distribución binomial exacta si se sostiene la independencia. El estadístico ignora el orden de los días."
  ],
  caso: "Una racha de cinco excepciones",
  pasos: [
    ["Define","En 250 sesiones se supera cinco veces el VaR diario al 99 %. Calcula el contraste de cobertura al 5 % de significación."],
    ["Compara","Se esperaban 250 × 0,01 = 2,5 excepciones. La frecuencia es 0,02. El estadístico es 2[5 ln(2) + 245 ln(0,98/0,99)] ≈ 1,96, por debajo de 3,84."],
    ["Investiga","No se rechaza con esa aproximación. Si las cinco excepciones son consecutivas, revisa su dependencia temporal y la velocidad de adaptación del modelo."]
  ],
  errores: [
    ["Reestimar con el dato evaluado","Introduce información que no estaba disponible al pronosticar."],
    ["Equiparar cobertura y severidad","Una pérdida apenas superior y otra catastrófica valen una excepción cada una."]
  ],
  puente: "Para validar previsiones de crecimiento trimestral hay que conservar la información de cada fecha y especificar si el objetivo es el avance del PIB o su versión revisada. En ambos casos, usar datos posteriores altera la evaluación.",
  preguntas: [
    ["¿Qué cambia al reordenar las excepciones?","La agrupación temporal puede cambiar. El estadístico de Kupiec conserva el recuento."],
    ["¿Por qué evitar horizontes solapados al aplicar la prueba simple?","Compartir días entre pérdidas puede inducir dependencia incluso si los retornos diarios son independientes."]
  ],
  test: [
    ["¿Cuántas excepciones se esperan en 400 sesiones con confianza del 97,5 %?",0,["10","400 × 0,025 = 10."],["390","Es el número esperado de sesiones sin excepción."],["25","El porcentaje debe aplicarse a las 400 sesiones."],["4","Corresponde al 99 %."]],
    ["Con la misma muestra y confianza, ¿qué deja igual el estadístico de Kupiec?",1,["Duplicar el número de excepciones desde el valor esperado","Cambia la frecuencia observada respecto a la hipótesis."],["Permutar los indicadores diarios","Solo utiliza el recuento total."],["Añadir una sesión sin excepción a una muestra con frecuencia exacta","Modifica la frecuencia si p es positiva."],["Convertir una excepción en acierto desde la frecuencia prevista","Desplaza la proporción respecto al valor nulo."]]
  ],
  fuentes: [
    ["Jón Daníelsson · Backtesting Risk Models","https://financialriskforecasting.com/seminars/html/10.html","Cobertura de Bernoulli, independencia y validación fuera de muestra."]
  ]
},
{
  titulo: "Volatilidad condicional y modelos GARCH",
  nucleo: "Una sorpresa grande puede hacer más incierta la sesión de mañana aunque el rendimiento medio previsto siga igual.",
  requiere: "4.09 Series temporales: estacionariedad, ARIMA y cointegración",
  texto: [
    "Resta al rendimiento su media condicional y llama ε al residuo. En un **GARCH(1,1)**, la varianza para la siguiente sesión es hₜ₊₁ = ω + αεₜ² + βhₜ. Con ω positivo y α y β no negativos, la predicción de varianza es positiva.",
    "El coeficiente α mide la respuesta al cuadrado de la sorpresa y β recoge la memoria de la varianza estimada. Con innovaciones estandarizadas de varianza unitaria y α + β < 1, la varianza incondicional del proceso estacionario de residuos vale ω/(1 − α − β).",
    "En horizontes sucesivos la desviación esperada de la varianza respecto a ese nivel se multiplica por α + β en cada paso. Para diagnosticar el ajuste examina si persiste dependencia en los cuadrados de εₜ/√hₜ. Las pérdidas extremas también dependen de la distribución de esas innovaciones."
  ],
  caso: "Una caída inesperada del 3 %",
  pasos: [
    ["Fija unidades","Mide rendimientos en puntos porcentuales. Toma ω = 0,05, α = 0,10, β = 0,85, hₜ = 1 y εₜ = −3."],
    ["Actualiza","hₜ₊₁ = 0,05 + 0,10 × 9 + 0,85 × 1 = 1,80. La volatilidad diaria sube a √1,80 ≈ 1,34 %."],
    ["Proyecta","La varianza de largo plazo vale 1. Para el segundo día, la varianza diaria esperada es 1 + 0,95 × (1,80 − 1) = 1,76."]
  ],
  errores: [
    ["Usar el signo como medida del choque","El modelo básico asigna el mismo efecto a +3 y a −3."],
    ["Anualizar sin revisar la dinámica","Una varianza cambiante exige agregar pronósticos por horizonte y considerar las covarianzas si existen."]
  ],
  puente: "Las rentas empresariales trimestrales y los precios bursátiles tienen frecuencias y fuentes de variabilidad distintas. Una etapa de alta volatilidad diaria puede coexistir con un excedente estable en la cuenta de explotación.",
  preguntas: [
    ["¿Qué suma controla la persistencia esperada de la varianza?","α + β en el GARCH(1,1) estándar."],
    ["¿Qué ocurre si α + β alcanza uno con ω positiva?","La fórmula de varianza incondicional finita deja de ser aplicable."]
  ],
  test: [
    ["En un GARCH(1,1) con ω = 0,02 y α + β = 0,98, ¿cuál es la varianza de largo plazo?",1,["0,02","Es la constante."],["1","0,02/(1 − 0,98) = 1."],["0,98","Es la persistencia."],["50","Falta multiplicar por ω."]],
    ["¿Qué residuo usarías para buscar agrupación de volatilidad pendiente?",0,["El cuadrado del residuo estandarizado","Permite detectar estructura restante en el segundo momento."],["El precio de cierre","Está en niveles y conserva la tendencia del activo."],["La media incondicional","Es una constante."],["La varianza pronosticada sin comparar con datos","No mide el error de especificación restante."]]
  ],
  fuentes: [
    ["Financial Risk Forecasting · Univariate Volatility Models","https://financialriskforecasting.com/seminars/pdf/6.pdf","Estimación y diagnóstico de volatilidad condicional."],
    ["Arch · Forecasting", "https://arch.readthedocs.io/en/stable/univariate/forecasting.html", "Compara una previsión de varianza a un día con la secuencia de previsiones a varios días. Identifica cuándo es válido sumarlas."]
  ]
},
{
  titulo: "Valoración binomial y probabilidades neutrales al riesgo",
  nucleo: "¿Cómo se valora una opción sin pronosticar la probabilidad real de que suba la acción?",
  requiere: "8.09 Derivados II: opciones y Black-Scholes",
  texto: [
    "Una acción sin dividendos pasa de S a uS o dS en un periodo. El activo seguro convierte un euro en R euros. En un mercado sin fricciones, con financiación y ventas en corto disponibles, d < R < u excluye arbitraje en este árbol.",
    "Para pagos Cᵤ y C_d, la posición en acciones que iguala la diferencia entre estados es Δ = (Cᵤ − C_d)/(S(u − d)). Completa la réplica con deuda o ahorro. Dos carteras con pagos idénticos deben tener el mismo coste inicial.",
    "El precio también se escribe C = [qCᵤ + (1 − q)C_d]/R, con **probabilidad neutral al riesgo** q = (R − d)/(u − d). En varios periodos se retrocede nodo a nodo. Si cabe ejercicio anticipado, compara el valor de continuar con el de ejercer."
  ],
  caso: "Una opción de compra a un periodo",
  pasos: [
    ["Plantea","La acción vale 100 €, con valores finales 120 y 80. Una opción europea permite comprar a 100 €. El factor seguro es 1,04."],
    ["Valora","Los pagos son 20 y 0. La probabilidad neutral de subida es (1,04 − 0,8)/0,4 = 0,6. La prima es 12/1,04 ≈ 11,54 €."],
    ["Replica","Compra media acción y pide prestado 40/1,04. Al devolver 40 quedan 20 o 0. El coste inicial es 50 − 40/1,04 ≈ 11,54 €."]
  ],
  errores: [
    ["Asignar la frecuencia histórica a q","La réplica obtiene q a partir del precio y de las alternativas financieras."],
    ["Descontar dos veces","Los pagos terminales se traen al presente una vez por cada periodo recorrido."]
  ],
  puente: "Una réplica utiliza acciones y financiación, mientras que la opción es un derivado. Aunque los pagos coincidan, la cuenta financiera distingue esos instrumentos y registra sus operaciones en categorías diferentes.",
  preguntas: [
    ["¿Qué pasa si R es mayor que u?","La venta en corto de la acción financiando una posición segura proporciona arbitraje bajo los supuestos del árbol."],
    ["¿Qué comparación introduce una opción americana?","En cada nodo admisible se elige el mayor valor entre ejercicio inmediato y continuación."]
  ],
  test: [
    ["En un árbol binomial sin dividendos, con factores u = 1,3, d = 0,9 y factor libre de riesgo R = 1, ¿cuál es la probabilidad neutral de subida?",3,["0,75","Es el peso del estado bajo."],["0,50","Supone estados equiprobables sin justificarlo."],["0,10","Es el numerador sin normalizar."],["0,25","(1 − 0,9)/(1,3 − 0,9) = 0,25."]],
    ["Si los pagos difieren en 15 € y los precios finales en 60 €, ¿cuál es la delta de réplica?",2,["4 acciones","Invierte el cociente."],["15 acciones","Toma la diferencia de pagos como cantidad."],["0,25 acciones","15/60 = 0,25."],["0,75 acciones","No se calcula como complemento de la delta."]]
  ],
  fuentes: [
    ["Pricing and Hedging Derivative Securities · Binomial and Trinomial Models","https://book.derivative-securities.org/Chapter_BinomialModel.html","Réplica, inducción hacia atrás y valoración sin arbitraje."],
    ["MIT OpenCourseWare · Analytics of Finance, lección 1", "https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/219406be97b96bc540e0be6aa778c0b7_MIT15_450F10_lec01.pdf", "Construye los pagos por estado, descuéntalos en cada nodo y explica cuándo habría que comparar continuación y ejercicio inmediato."]
  ]
},
{
  titulo: "Sensibilidades de una opción y cobertura delta-gamma",
  nucleo: "Una posición con delta cero puede perder dinero tanto si sube la acción como si baja.",
  requiere: "26.06 Valoración binomial y probabilidades neutrales al riesgo",
  texto: [
    "La **delta** mide el cambio local del precio de la opción por unidad de cambio del subyacente. La gamma mide el cambio de la delta. Si el resto de factores permanece fijo, el cambio de valor se aproxima por Δ × h + Γ × h²/2, donde h es la variación monetaria del subyacente.",
    "Para agregar una cartera multiplica cada sensibilidad por el número firmado de opciones y por el multiplicador contractual. Una acción aporta delta uno y gamma cero. Comprar acciones puede anular la primera derivada, pero hace falta otro instrumento curvo para compensar la segunda.",
    "Si el instrumento auxiliar tiene gamma distinta de cero, toma una cantidad igual a menos la gamma de la cartera dividida por la gamma auxiliar. Recalcula luego la delta y compénsala con acciones. La cobertura se degrada cuando varían precios, plazo o volatilidad."
  ],
  caso: "Dos opciones sobre la misma acción",
  pasos: [
    ["Mide","Una cartera presenta delta −60 y gamma −4. Una segunda opción aporta por unidad delta 0,4 y gamma 0,02. Calcula la cobertura local ignorando costes y fracciones de contrato."],
    ["Cubre","Para anular gamma se necesitan 4/0,02 = 200 opciones compradas. La delta pasa a −60 + 200 × 0,4 = 20. Vende 20 acciones para neutralizarla."],
    ["Contrasta","Con solo 60 acciones compradas la delta también sería cero, pero un movimiento de ±2 € dejaría un cambio aproximado de −4 × 2²/2 = −8 €."]
  ],
  errores: [
    ["Olvidar el multiplicador","Una opción sobre cien acciones y otra sobre una requieren escalas distintas."],
    ["Confundir neutralidad local con réplica perfecta","Un movimiento grande puede volver importantes los términos de orden superior."]
  ],
  puente: "Una cobertura puede reducir la sensibilidad neta aunque aumenten las posiciones brutas en acciones y derivados. Los balances por instrumento y las medidas de exposición económica contestan preguntas diferentes.",
  preguntas: [
    ["¿Por qué una acción tiene gamma cero?","Su valor coincide linealmente con el precio del subyacente."],
    ["¿Qué sensibilidad mide los cambios de volatilidad implícita?","La vega. Hay que declarar si se expresa por unidad de volatilidad o por punto porcentual."]
  ],
  test: [
    ["Con delta cero, gamma 3 y movimiento de −2 €, ¿qué cambio de segundo orden estimas?",2,["−6 €","El cuadrado elimina el signo del movimiento."],["+12 €","Falta dividir entre dos."],["+6 €","3 × 4/2 = 6."],["0 €","Ignora la curvatura."]],
    ["¿Qué operación compensa una gamma de +5 si cada opción auxiliar tiene gamma +0,1?",1,["Comprar 50 opciones","Aumenta la gamma."],["Vender 50 opciones","−50 × 0,1 = −5."],["Vender cinco acciones","Las acciones tienen gamma cero."],["Comprar cinco opciones","Añade 0,5 de gamma."]]
  ],
  fuentes: [
    ["Pricing and Hedging Derivative Securities · The Black-Scholes Formula","https://book.derivative-securities.org/Chapter_BlackScholes.html","Sensibilidades y cobertura de opciones."],
    ["Options Industry Council · Understanding Options Greeks", "https://www.optionseducation.org/advancedconcepts/understanding-options-greeks", "Aísla el efecto local de delta y gamma. Explica qué parte de la variación de la prima queda tras una cobertura lineal discreta."]
  ]
},
{
  titulo: "Volatilidad implícita y búsqueda por bisección",
  nucleo: "El mercado cotiza una prima. ¿Qué volatilidad necesita el modelo para reproducirla?",
  requiere: "26.07 Sensibilidades de una opción y cobertura delta-gamma",
  texto: [
    "Para una opción europea de compra sin dividendos, mantén fijos precio S, ejercicio K, tipo continuo r y vencimiento T positivo. Con S y K positivos, el precio de Black-Scholes aumenta con la volatilidad σ. La **volatilidad implícita** resuelve C(σ) = prima observada.",
    "Antes de iterar comprueba que la prima está estrictamente entre max(0, S − K exp(−rT)) y S para buscar una raíz positiva y finita. Elige dos volatilidades que dejen la prima entre sus precios. Evalúa el punto medio y conserva la mitad que sigue encerrando la raíz.",
    "La anchura del intervalo cae a la mitad con cada iteración. Con vega pequeña, una diferencia minúscula de prima puede implicar una gran incertidumbre en σ. Una banda de precios comprador y vendedor conduce a una banda de volatilidades."
  ],
  caso: "Una prima de ocho euros",
  pasos: [
    ["Acota","Con S = K = 100 €, r = 0 y T = 1 año, C(σ) = 100[2Φ(σ/2) − 1], donde Φ es la distribución normal estándar acumulada. A 10 % y 30 % los precios son 3,99 y 11,92 €."],
    ["Biseca","Al 20 % se obtienen 7,97 €, por debajo de 8. Al 25 % se obtienen 9,95 €. Tras dos pasos la raíz está entre el 20 % y el 25 %."],
    ["Afina","La solución es aproximadamente 20,09 %. Para acotar el error de σ usa el ancho del intervalo. Para verificar el precio vuelve a introducir la volatilidad obtenida."]
  ],
  errores: [
    ["Aceptar cualquier prima","Puede quedar fuera del intervalo compatible con el modelo."],
    ["Leer σ como certeza futura","Es un parámetro inferido de una cotización, sensible a primas de riesgo, supuestos y liquidez."]
  ],
  puente: "La volatilidad implícita resume información de precios financieros. Puede utilizarse como señal para anticipar actividad, con fechas de observación compatibles con cada previsión del PIB.",
  preguntas: [
    ["¿Cuándo falla un intervalo inicial?","Cuando los dos precios calculados quedan del mismo lado de la prima buscada."],
    ["¿Qué hace una vega reducida?","Aumenta la sensibilidad de la volatilidad inferida a pequeños errores de cotización."]
  ],
  test: [
    ["Una banda inicial de 16 puntos porcentuales pasa por tres bisecciones. ¿Qué anchura queda?",0,["2 puntos","16/2³ = 2."],["8 puntos","Solo se hizo un corte."],["4 puntos","Corresponde a dos cortes."],["1 punto","Ese sería el semiancho final."]],
    ["Buscas la volatilidad implícita por bisección. El precio crece con la volatilidad y en el punto medio supera la prima observada. ¿Qué haces?",3,["Elevar el extremo inferior al punto medio","Excluiría la raíz."],["Aumentar los dos extremos por igual","Alejaría el intervalo del objetivo."],["Tomar la volatilidad media como definitiva","No se ha comprobado la tolerancia."],["Reducir el extremo superior al punto medio","La raíz queda en la mitad inferior."]]
  ],
  fuentes: [
    ["Pricing and Hedging Derivative Securities · The Black-Scholes Formula","https://book.derivative-securities.org/Chapter_BlackScholes.html","Inversión del precio y volatilidad implícita."],
    ["SciPy · optimize.bisect", "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.bisect.html", "Convierte la prima observada en una ecuación de raíz. Comprueba los signos en los extremos y distingue tolerancia numérica de horquilla de mercado."]
  ]
},
{
  titulo: "Valoración por Monte Carlo y variables antitéticas",
  nucleo: "Una simulación devuelve una prima estimada y también permite cuantificar su error numérico.",
  requiere: "26.06 Valoración binomial y probabilidades neutrales al riesgo",
  texto: [
    "Bajo una medida neutral al riesgo y con tipo constante, la prima europea es la esperanza del pago descontado. Para una acción sin dividendos en Black-Scholes, simula S_T = S exp[(r − σ²/2)T + σ√T Z], con Z normal estándar. Aplica el pago a cada trayectoria y descuenta.",
    "Con n pagos descontados independientes y varianza finita, el error estándar estimado de la media es s/√n, donde s es su desviación muestral. Si la muestra es grande, sumar y restar 1,96 errores estándar da un intervalo aproximado del 95 % para el valor del modelo.",
    "Una pareja **antitética** usa Z y −Z. Ambos tienen la misma distribución y, en una opción de compra ordinaria, inducen pagos que se mueven en sentidos opuestos. Usa cada media de pareja como una sola observación independiente. La reducción de varianza depende de la covarianza dentro de la pareja."
  ],
  caso: "Precisión de una simulación",
  pasos: [
    ["Identifica","Se generan 400 parejas independientes. Sus medias de pagos ya descontados tienen media 8,40 € y desviación muestral 2 €. Estima la precisión."],
    ["Calcula","El error estándar es 2/√400 = 0,10 €. La banda aproximada es 8,40 ± 0,196 €, entre 8,204 y 8,596 €."],
    ["Dimensiona","Para reducir el error estándar a 0,05 € con dispersión similar harían falta unas 1.600 parejas. La banda no incorpora un posible error del modelo."]
  ],
  errores: [
    ["Contar cada miembro como independiente","Los dos usan la misma innovación con distinto signo."],
    ["Aplicar el pago a la media final","Con pagos no lineales, la media de pagos suele diferir del pago sobre la media."]
  ],
  puente: "En una simulación del PIB, sorteos comunes de perturbaciones permiten comparar políticas con menor ruido. La interpretación cambia porque allí se modelan escenarios económicos y aquí se calcula un precio neutral al riesgo.",
  preguntas: [
    ["¿Qué garantiza usar la misma semilla y el mismo generador con idéntico código?","Reproducir la secuencia pseudoaleatoria en el mismo entorno. No garantiza una simulación precisa."],
    ["¿Cuándo aporta poco la pareja antitética?","Si los pagos de los dos miembros apenas tienen correlación negativa. Con correlación positiva puede empeorar la precisión."]
  ],
  test: [
    ["Con s = 6 y 900 observaciones independientes, ¿qué error estándar estimas?",3,["0,04","Es la varianza estimada de la media."],["0,0067","Divide por n en vez de √n."],["6","Es la desviación de cada observación."],["0,20","6/30 = 0,20."]],
    ["Si multiplicas por nueve las parejas independientes manteniendo su varianza, ¿qué pasa con el error estándar?",0,["Se divide por tres","La raíz de nueve es tres."],["Se divide por nueve","Esa es la reducción de la varianza de la media."],["Se multiplica por tres","Invierte el efecto del tamaño muestral."],["Permanece constante","Confunde la media con una única pareja."]]
  ],
  fuentes: [
    ["Pricing and Hedging Derivative Securities · Monte Carlo Methods","https://book.derivative-securities.org/Chapter_MonteCarlo.html","Simulación neutral al riesgo, error y variables antitéticas."],
    ["MIT OpenCourseWare · Analytics of Finance, lección 3", "https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/4fa033082ff5ee58722a67fe81f0dce7_MIT15_450F10_lec03.pdf", "Compara técnicas de reducción de varianza manteniendo fijo el número de evaluaciones. Comprueba cuál es la unidad independiente para el error estándar."]
  ]
},
{
  titulo: "Riesgo de contraparte y ajuste de valoración crediticia",
  nucleo: "¿Cuánto pierde valor un contrato si la contraparte puede incumplir justo cuando nos debe dinero?",
  requiere: "26.09 Valoración por Monte Carlo y variables antitéticas",
  texto: [
    "En un derivado bilateral, la exposición crediticia depende del coste positivo de sustituir el contrato. Si el valor futuro para nosotros es V y hay garantía efectiva G a nuestro favor, un modelo simple usa max(V − G, 0). La compensación entre contratos depende del acuerdo aplicable.",
    "El **CVA unilateral** aproxima el valor actual de la pérdida por incumplimiento ajeno. Con descuento determinista, recuperación fija e independencia entre exposición y quiebra, suma Dᵢ × EEᵢ × LGD × pᵢ. D descuenta, EE es la exposición positiva esperada y LGD es uno menos la tasa de recuperación.",
    "Para valorar se emplean probabilidades neutrales al riesgo de primer incumplimiento dentro de cada intervalo, sin condicionar a alcanzar su inicio. Si la exposición aumenta cuando empeora la solvencia, el producto de promedios separados puede infravalorar la pérdida. Hay que modelar su dependencia."
  ],
  caso: "Dos fechas de liquidación posibles",
  pasos: [
    ["Prepara","Las exposiciones esperadas son 100.000 y 60.000 €. Los factores de descuento son 0,98 y 0,95. Las probabilidades acumuladas de incumplimiento son 2 % y 5 %. La recuperación es del 40 %."],
    ["Agrega","Los incrementos son 0,02 y 0,03. CVA = 0,60 × (0,98 × 100.000 × 0,02 + 0,95 × 60.000 × 0,03) = 2.202 €."],
    ["Interpreta","Si el valor libre de riesgo de contraparte es 25.000 €, el valor ajustado unilateral es 22.798 €. Quedan fuera el incumplimiento propio y los costes de financiación."]
  ],
  errores: [
    ["Utilizar el nominal como exposición","El coste de reemplazo puede ser muy inferior al importe de referencia."],
    ["Sumar probabilidades acumuladas","Volverías a contar incumplimientos de periodos anteriores."]
  ],
  puente: "Una revisión del riesgo de crédito puede cambiar el precio de mercado de un derivado sin que haya mediado una transacción. Las cuentas de acumulación permiten separar las revalorizaciones de los flujos financieros.",
  preguntas: [
    ["¿Qué efecto tiene una garantía efectiva mayor, manteniendo el resto fijo?","Reduce la exposición positiva o la mantiene en cero si la posición ya estaba cubierta."],
    ["¿Qué diferencia hay entre probabilidad marginal y condicional de incumplimiento?","La marginal del intervalo equivale a la condicional multiplicada por la probabilidad de sobrevivir hasta su inicio."]
  ],
  test: [
    ["Si la recuperación alcanza el 35 %, ¿qué LGD corresponde?",1,["35 %","Es la parte recuperada."],["65 %","Es el complemento de la recuperación."],["100 %","Ignora los cobros tras el impago."],["0 %","Solo valdría con recuperación total."]],
    ["Con valor de reemplazo de 70 y garantía de 90, ¿qué exposición positiva queda?",2,["−20","Falta truncar la exposición."],["70","Ignora la garantía."],["0","El máximo entre −20 y cero vale cero."],["20","Toma el valor absoluto del exceso."]]
  ],
  fuentes: [
    ["Banco de Pagos Internacionales · Market risk terminology","https://www.bis.org/committees/bcbs/basel-framework/standard/mar/10/inforce/2022-01-01/published/2019-12-15","Ajuste de valoración crediticia y riesgo de variación del CVA."],
    ["Banco de Pagos Internacionales · Guidelines on counterparty credit risk management", "https://www.bis.org/publications/fsi-insight-guidelines-counterparty-credit-risk-management-executive-summary", "Explica por qué la exposición puede crecer precisamente cuando empeora la solvencia de la contraparte. Revisa el supuesto de independencia del ejemplo."]
  ]
}
];

export default temas.map((t,i)=>{
  const s=seminarios[i];
  return {...t,seminario:s,preguntas:[...t.preguntas,...s.preguntas],
    test:[...t.test,...s.test],fuentes:[...t.fuentes,...(s.fuentes??[])]};
}).concat(banca);
