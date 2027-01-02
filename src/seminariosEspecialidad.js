// Las posiciones de las preguntas de entrada corresponden a los cuatro seminarios.
export const programa={
 econometria:{
  entrada:[
    ["Con una previa Beta(1, 1) y tres éxitos en cuatro intentos, ¿qué probabilidad asignas al próximo éxito?","3/4","4/6","4/5","La posterior es Beta(4, 2). Su media predictiva es 4/(4 + 2)."],
    ["Para predecir el siguiente mes, ¿qué validación reproduce la información disponible?","Mezclar todas las fechas","Estandarizar con la serie completa","Avanzar el origen y reestimar con el pasado","Al transformar datos también se aprende. Ajusta cada transformación solo en la ventana de entrenamiento."],
    ["Al cruzar el umbral cambian la formación y el transporte. Bajo continuidad, ¿qué efecto identifica el salto?","El paquete local","Solo la formación","El efecto nacional","Las dos intervenciones cambian juntas. El umbral solo ofrece una comparación local."],
    ["¿Qué información usarías para aprender los pesos de un control sintético?","El peor año posterior","Trayectorias previas al tratamiento","La brecha media posterior","Optimizar el resultado que se quiere medir contamina la comparación."]
  ],
  seminarios:[
    ["Predicción bajo incertidumbre","bvar","Gelman y otros · Bayesian Workflow","https://arxiv.org/abs/2011.01808",
    "Localiza una comprobación predictiva y explica qué patrón en los datos te haría revisar el modelo.",
    "Fija año y ventana. Cambia la precisión previa de 1 a 100 y compara la cobertura con la amplitud de las bandas. ¿Qué coste tiene reducir la incertidumbre declarada?","4.15"],
    ["Elegir un modelo sin mirar el futuro","mesa","Tibshirani · Regression Shrinkage and Selection via the Lasso","https://doi.org/10.1111/j.2517-6161.1996.tb02080.x",
    "Compara una penalización L1 con eliminar regresores manualmente. Explica por qué la escala de cada regresor importa.",
    "En la mesa de regresión guarda como A una ecuación de paro con su propio pasado y añade industria. Mantén la reserva. Compara RMSE y R². Diseña una validación para elegir λ si sustituyeras MCO por lasso."],
    ["El contrafactual de un curso de empleo","formacion","Lee y Lemieux · Regression Discontinuity Designs in Economics","https://doi.org/10.1257/jel.48.2.281",
    "Identifica una prueba de manipulación de la variable de asignación. ¿Qué indicaría una acumulación justo a la derecha del corte?",
    "Replica la diferencia de ingresos del experimento NSW. Contrasta la población de ese estimando con los solicitantes próximos a 70 en el audio. Distingue además ingresos de probabilidad de empleo.","20.06"],
    ["Donantes y pruebas placebo","sintetico","Abadie y Gardeazabal · The Economic Costs of Conflict","https://doi.org/10.1257/000282803321455188",
    "Identifica los predictores del estudio. Explica qué se pierde al ajustar solo la senda previa del PIB por habitante.",
    "Retira Cataluña. Compara los pesos y el cociente entre errores posterior y previo. Fija un criterio de exclusión para placebos mal ajustados antes de mirar su rango."]
  ],
  examen:[
    ["Una Beta(3, 5) recibe cinco éxitos y dos fracasos. ¿Cuál es la media posterior?","5/7","8/12","8/15","Los parámetros pasan a 8 y 7. La media es 8/15.",0],
    ["Se elige λ con el menor error entre 40 modelos en la reserva. ¿Cómo medir el rendimiento de esa elección?","Con un tramo posterior intacto","Con la misma reserva","Con el mejor R² de ajuste","La reserva ha actuado como validación. Hace falta un último bloque que no haya influido en la selección.",1],
    ["A tiene errores 2 y 2. B tiene 0 y 3. ¿Qué criterio prefiere B?","Ambos","Solo MAE","Solo RMSE","B reduce el MAE de 2 a 1,5 y eleva el RMSE de 2 a √4,5.",1],
    ["El resultado salta 6 pp y la participación 30 pp. Bajo exclusión, continuidad y monotonicidad, ¿qué efecto local implica la discontinuidad difusa?","6 pp","1,8 pp","20 pp","El cociente 0,06/0,30 da 0,20 entre quienes participan inducidos por el umbral.",2],
    ["El error previo pasa de 0,1 a 0,2 y el posterior queda en 0,6. ¿Qué ocurre con el cociente posterior/previo?","Se duplica","Cae de 6 a 3","Permanece en 6","El denominador se duplica. Un mal ajuste previo puede ocultar un error posterior importante.",3],
    ["Entre 16 placebos comparables, dos igualan o superan el estadístico tratado. Incluyendo al tratado, ¿qué fracción de rangos es tan extrema?","3/17","2/16","1/17","Se incluye la unidad tratada en numerador y denominador. La lectura inferencial requiere justificar la comparabilidad.",3]
  ],
  proyecto:{
    lab:"sintetico",disenos:[[1955,1,0],[1955,1,14]],nombres:["16 comunidades","Sin Madrid"],
    pasos:["Usa el panel basque de Synth. Ajusta 1955–1969 con λ = 0,01 y las 16 comunidades donantes. Repite excluyendo Madrid.",
    "Calcula la raíz del error cuadrático medio previo (RMSPE) y la media de observado menos sintético en 1970–1997. Usa miles de dólares de 1986 por habitante en las cuatro casillas."],
    campos:["RMSPE previo · 16 donantes","RMSPE previo · sin Madrid","Brecha media · 16 donantes","Brecha media · sin Madrid"],
    informe:"Escribe una nota de evaluación. Justifica qué ajuste defenderías con información previa, cuantifica la sensibilidad de la brecha e identifica una amenaza a la comparabilidad. Propón un placebo.",
    pregunta:"El tribunal sostiene que Madrid domina el resultado. ¿Con qué evidencia responderías?",
    clave:"¿Separé la calidad del ajuste previo del tamaño de la brecha posterior?",
    modelo:"Al retirar Madrid, el RMSPE previo aumenta de 0,077 a 0,180. La brecha media pasa de −0,826 a −0,581 miles de dólares por habitante. Conserva el signo, pero pierde magnitud. Mantendría Madrid si justifico su comparabilidad y mostraría los dos escenarios junto a placebos con buen ajuste previo."
  }
 },
 macro:{
  entrada:[
    ["Con neutral real del 1 %, inflación del 3 %, objetivo del 2 % y brecha de −2 %, ¿qué tipo indica una regla con coeficientes 0,5 y 0,5?","4,5 %","2,5 %","3,5 %","Suma 1 + 3 + 0,5 × (3 − 2) + 0,5 × (−2)."],
    ["¿Qué hace una mayor precisión de la previa con la misma muestra y el mismo centro?","Amplía la ventana","Da más peso al centro previo","Añade retardos","La mayor precisión reduce la dispersión previa y refuerza la contracción."],
    ["Se esperaban +25 pb y se anuncian +50 pb. ¿Cuál es la sorpresa?","+25 pb","+50 pb","−25 pb","Resta el cambio anticipado al anunciado."],
    ["¿Qué mantiene el escenario histórico sin perturbación monetaria en un modelo lineal?","Solo la tendencia","Solo los tipos observados","La base y las demás innovaciones","Al anular un componente se mantienen los demás. El tipo puede reaccionar endógenamente."]
  ],
  seminarios:[
    ["De la regla al voto","curva","Taylor · Discretion versus Policy Rules in Practice","https://www.sciencedirect.com/science/article/pii/016722319390009L",
    "Recupera el valor neutral de la regla original y compáralo con el supuesto del episodio.",
    "Recalcula el voto con brechas de −2 y 0. En el laboratorio cambia la prima por plazo. Explica cómo puede variar la señal de la curva sin cambiar el tipo oficial.","3.13"],
    ["Expectativas y pronóstico","bvar","Clarida, Galí y Gertler · The Science of Monetary Policy","https://doi.org/10.1257/jel.37.4.1661",
    "Escribe la cadena que conecta tipo nominal, inflación esperada, tipo real y demanda. Identifica dónde intervienen las expectativas.",
    "Predice la producción industrial con dos precisiones previas en la misma ventana. Anota cobertura y error. Explica qué restricción faltaría para interpretar el pronóstico como efecto de una decisión."],
    ["Orden contemporáneo y transmisión","monetario","Sims · Macroeconomics and Reality","https://doi.org/10.2307/1912017",
    "Explica por qué los residuos de las ecuaciones reducidas pueden moverse juntos y qué supuesto los separa.",
    "Compara una subida de 25 pb con el tipo primero y último. Registra la respuesta industrial en el impacto y en H = 12. Identifica el cero impuesto y distingue respuesta de cuota de varianza.","23.03"],
    ["Una crisis, varias identificaciones","estructural","Jordà · Estimation and Inference of Impulse Responses by Local Projections","https://doi.org/10.1257/0002828053828518",
    "Compara estimar cada horizonte por separado con iterar una única dinámica. ¿Cómo cambiaría la precisión al perder observaciones?",
    "En H = 6 alterna el intervalo de Jordà y el rango por signos. Compara extremos y explica por qué un conjunto de direcciones admisibles carece de una cobertura nominal del 95 %."]
  ],
  examen:[
    ["La inflación aumenta 0,8 pp y la brecha cae 1 pp. Con coeficientes 0,5 y 0,5 y neutral constante, ¿cuánto cambia el tipo nominal?","−0,1 pp","+0,7 pp","+1,2 pp","1,5 × 0,8 − 0,5 = 0,7 pp.",0],
    ["El tipo nominal sube 50 pb y la inflación esperada al mismo plazo sube 80 pb. Por aproximación de Fisher, el tipo real…","Sube 130 pb","Sube 30 pb","Cae 30 pb","El cambio real aproximado es 50 − 80 pb.",1],
    ["En el orden paro, industria, tipo, con Cholesky triangular inferior, ¿cómo reacciona la industria al shock monetario en el impacto?","Cero por construcción","Cae siempre","Depende de la muestra","La tercera columna tiene ceros en las dos primeras filas. Los efectos posteriores siguen abiertos.",2],
    ["Una sorpresa de +100 pb implica −0,8 % de producción al año. En el modelo lineal, ¿qué implica −25 pb?","−0,2 %","+0,2 %","+3,2 %","Multiplica −0,8 por −0,25. El resultado se refiere al contrafactual.",2],
    ["El rango por signos cruza cero y el intervalo puntual de una dirección no. ¿Qué conclusión es sostenible?","El signo depende de la identificación","Los dos cálculos se contradicen","La probabilidad de subida es del 50 %","La malla de rotaciones y la incertidumbre de muestreo condicionada a una dirección responden a preguntas distintas.",3],
    ["El cambio observado es −12 puntos logarítmicos, la base +1 y las otras contribuciones −9. ¿Cuál es la monetaria?","+8","−3","−4","Observado menos base menos otras da −12 − 1 + 9 = −4.",3]
  ],
  proyecto:{
    lab:"estructural",disenos:[[1,0,0,2020,1,4],[1,2,0,2020,1,4]],nombres:["Cholesky · tipo al final","Signos 1 mes · P50"],
    pasos:["Fija λ = 1, impulso hipotético −25 pb, episodio 2020–2021, producción industrial y H = 4. Compara Cholesky con el tipo al final frente a Signos 1 mes · P50.",
    "Lee abril en la reconstrucción acumulada desde diciembre de 2019. Expresa cada cifra en puntos logarítmicos. Comprueba que observado menos trayectoria sin monetaria coincide con la contribución monetaria."],
    campos:["Variación observada","Sin monetaria · Cholesky","Monetaria · Cholesky","Monetaria · signos P50"],
    informe:"Redacta una nota para el consejo. Compara las atribuciones, explica qué conserva el contrafactual y por qué cambiar el tamaño del impulso hipotético deja intacta la historia. Discute el uso de datos revisados.",
    pregunta:"¿Qué parte de la caída industrial atribuirías a las perturbaciones monetarias y qué matiz incluirías en el titular?",
    clave:"¿Distinguí una reconstrucción histórica de la respuesta a un impulso hipotético?",
    modelo:"La industria perdió 18,43 puntos logarítmicos. Cholesky atribuye −1,08 a la contribución monetaria y la dirección P50 a un mes atribuye −7,13. Ambas son negativas, pero su tamaño depende de las restricciones. Mantengo las demás innovaciones y la base del modelo. Los datos revisados y la estimación con toda la muestra impiden presentar esto como previsión de abril."
  }
 },
 finanzas:{
  entrada:[
    ["Dos activos tienen igual volatilidad positiva. ¿Qué correlación permite eliminar el riesgo con pesos iguales?","+1","0","−1","Con correlación −1, las desviaciones se compensan exactamente a partes iguales."],
    ["En 200 sesiones, ¿cuántas pérdidas entran en la media del peor 5 %?","10","5","190","La masa de la cola es 0,05 × 200. Ordena las pérdidas de mayor a menor antes de promediar."],
    ["¿Con qué datos estimarías el límite de la sesión 1361 antes de la apertura?","Hasta 1361 inclusive","Hasta 1360 inclusive","Con todas las sesiones","La pérdida que vas a evaluar no puede intervenir en la construcción del umbral."],
    ["Si los activos líquidos permanecen fijos y aumentan las salidas netas positivas, ¿qué ocurre con el coeficiente de cobertura de liquidez?","Sube","Queda fijo","Baja","El denominador crece. El capital regulatorio se estudia por separado."]
  ],
  seminarios:[
    ["Pesos estimados y riesgo realizado","#/proyectos/cartera","Markowitz · Portfolio Selection","https://doi.org/10.1111/j.1540-6261.1952.tb01525.x",
    "Distingue rentabilidad esperada, varianza y covarianza. Deriva el peso que minimiza la varianza para dos activos y explica cuándo una restricción de no vender en corto cambia la solución.",
    "Congela los pesos antes de la reserva de cien retornos. Compara la volatilidad de la cartera de mínima varianza con la equiponderada. Explica por qué el óptimo estimado puede perder fuera de muestra."],
    ["El coste de los días extremos","#/laboratorio/avanzado/26","Acerbi y Tasche · On the Coherence of Expected Shortfall","https://doi.org/10.1016/S0378-4266(02)00283-2",
    "Estudia el papel de la masa situada en el cuantil. ¿Qué ocurre si hay empates y promedias solo pérdidas estrictamente mayores que el VaR?",
    "Fija el DAX al 60 % y compara las colas del 5 % y del 1 % en las últimas 200 sesiones. Anota VaR, ES y tamaño efectivo de cada cola. Razona qué estimación depende más de un solo día.","26.03"],
    ["La secuencia de excepciones","#/ficha/26.04","Christoffersen · Evaluating Interval Forecasts","https://doi.org/10.2307/2527341",
    "Diferencia cobertura incondicional, independencia y cobertura condicional. Dibuja la tabla de transición de excepciones y explica por qué tiene una observación menos que la serie.",
    "En el proyecto de la ficha, usa 60 % DAX, 200 sesiones y 95 %. Localiza la primera excepción. Compara la racha máxima con la tasa total. ¿Qué perderías al barajar el calendario?","26.04"],
    ["Liquidez y capital bajo tensión","banca","Comité de Basilea · Stress Testing Principles","https://www.bis.org/publications/201810-guidelines-stress-testing-principles",
    "Elige un principio relacionado con el diseño de escenarios. Explica quién debería cuestionar la plausibilidad del escenario y con qué evidencia.",
    "Duplica la probabilidad de impago y aumenta las salidas un 20 %. Separa la pérdida crediticia del deterioro de liquidez. Varía después el recorte de activos líquidos y documenta qué restricción cambia."]
  ],
  examen:[
    ["Con volatilidades del 10 % y 20 %, covarianza cero y pesos que suman uno, ¿cuánto asignas al primer activo para minimizar la varianza?","50 %","80 %","20 %","La condición de primer orden da 0,04/(0,01 + 0,04) = 0,8.",0],
    ["En cien días las tres mayores pérdidas son 8, 6 y 5. Con cuantil empírico tipo 1 al 98 %, ¿qué par VaR y ES obtienes?","5 y 7","6 y 7","5 y 6","La posición 98 es 5. El ES promedia las dos pérdidas mayores, 8 y 6.",1],
    ["Con una ventana de 100 y VaR histórico tipo 1 al 99 %, ¿qué probabilidad tiene una pérdida nueva de superar el umbral si las 101 son independientes, continuas e idénticamente distribuidas?","1/100","1/101","2/101","La referencia es la segunda mayor de 100. La nueva observación la supera si ocupa uno de los dos primeros puestos entre las 101.",2],
    ["Dos calendarios de 500 días tienen 36 excepciones cada uno. ¿Qué estadístico coincide necesariamente para el mismo nivel?","La racha máxima","El de cobertura de Kupiec","La frecuencia tras una excepción","El contraste de cobertura de Kupiec depende del recuento, el tamaño de muestra y la probabilidad nominal. Ignora el orden.",2],
    ["Hay 12 pares de excepción seguida de normalidad y 3 de dos excepciones. ¿Qué frecuencia de nueva excepción observas tras una excepción?","25 %","3 %","20 %","Entre los 15 pares que empiezan en excepción, 3 terminan también en excepción.",2],
    ["El banco cuenta con 120 de activos líquidos admisibles y 100 de salidas netas. Aplica un recorte del 10 % a los activos y aumenta las salidas un 20 %. ¿Cuál es la cobertura?","90 %","100 %","108 %","Los activos quedan en 108 y las salidas en 120. El cociente es 0,90.",3]
  ],
  proyecto:{
    lab:"riesgo",url:"#/ficha/26.04",disenos:[[60,100,95],[60,200,95]],nombres:["100 sesiones","200 sesiones"],
    pasos:["Usa los cierres de EuStockMarkets de las sesiones 1160 a 1860. Combina retornos simples en moneda local, 60 % DAX y 40 % CAC, con pesos diarios constantes. Expresa las pérdidas con signo positivo.",
    "Evalúa las mismas 500 sesiones, de 1361 a 1860. Para cada día ordena las 100 o 200 pérdidas anteriores de menor a mayor. Toma la posición 95 o 190, contando desde uno. Cuenta solo pérdidas estrictamente superiores al umbral sin redondear.",
    "Para x excepciones usa q = x/500 y LR = 2[x ln(q/0,05) + (500 − x) ln((1 − q)/0,95)]. Compara con 3,841 como referencia asintótica al 5 %. Consulta la ficha 26.04 para recorrer las excepciones."],
    campos:["Excepciones · 100 sesiones","LR de Kupiec · 100 sesiones","Excepciones · 200 sesiones","LR de Kupiec · 200 sesiones"],
    informe:"Escribe una nota al comité. Compara los dos recuentos con las 25 excepciones nominales y las referencias de rango finito 500 × 6/101 y 500 × 11/201. Explica qué mide Kupiec, qué deja sin probar y cómo validarías la decisión con un periodo nuevo.",
    pregunta:"La ventana larga registra menos excepciones. ¿Basta para aprobar el modelo?",
    clave:"¿Separé la referencia nominal del efecto del tamaño de ventana y del agrupamiento temporal?",
    modelo:"Con 100 días aparecen 38 excepciones y LR 6,181. Con 200, 36 y LR 4,511. Ambos superan 3,841 bajo la referencia nominal. Con pérdidas continuas e independientes, el cuantil elegido implica unas 29,7 y 27,4 excepciones esperadas por rango finito. Las ventanas se solapan. Revisaría las transiciones y simularía el procedimiento completo. Elegir y validar con los mismos días favorecería a la regla ganadora."
  }
 },
 politicas:{
  entrada:[
    ["Si todos los gastos positivos se duplican, ¿qué ocurre con el Gini relativo?","Se duplica","Se mantiene","Se reduce a la mitad","Las distancias y la media aumentan en la misma proporción."],
    ["Una familia gana 100 € brutos, paga 20 € más de impuesto y pierde 30 € de ayuda. ¿Cuál es su tipo marginal efectivo en ese tramo?","20 %","30 %","50 %","De cada cien euros adicionales conserva cincuenta. El resto combina impuesto y retirada de la ayuda."],
    ["Una región tratada gana tres empleos por establecimiento y la de comparación gana uno. ¿Cuál es la diferencia en diferencias?","Dos empleos","Cuatro empleos","Tres empleos","Resta al cambio tratado el cambio de la comparación. La interpretación causal requiere justificar tendencias paralelas y ausencia de efectos indirectos."],
    ["Si ya has valorado el ahorro de tiempo, ¿cómo tratas un billete pagado a un operador también incluido en el perímetro social?","Como beneficio adicional","Como transferencia interna","Como coste real adicional","El pago de viajeros es ingreso del operador. Analiza aparte costes de recursos, cambios de demanda y distribución."]
  ],
  seminarios:[
    ["Del gasto al bienestar","desigualdad","Atkinson · On the Measurement of Inequality","https://doi.org/10.1016/0022-0531(70)90039-6",
    "Explica por qué una ordenación de distribuciones puede depender de los juicios de bienestar. ¿Qué información perderías al comunicar solo la media?",
    "Traza la curva de Lorenz antes y después del reparto. Lee la cuota del primer quintil y explica por qué repartir el 10 % reduce el Gini en un 10 % relativo. Señala quién cuenta como observación.","10.11"],
    ["Impuestos e incentivos","reformairpf","Saez · Optimal Income Transfer Programs","https://doi.org/10.1162/003355302760193959",
    "Distingue la decisión de trabajar de la decisión sobre horas. ¿Qué elasticidad necesitarías para pasar de una simulación contable a una predicción de comportamiento?",
    "Con base de 23.500 €, compara retirada del 0 % y del 60 %. Documenta el cambio en renta disponible ante un aumento de base. Separa el efecto del impuesto del de la ayuda."],
    ["De la comparación al efecto causal","minimo","Card y Krueger · Minimum Wages and Employment","https://davidcard.berkeley.edu/papers/min-wage-ff-nj.pdf",
    "Identifica las dos zonas y la unidad de observación de la tabla 3. Discute una perturbación regional que pudiera invalidar la comparación.",
    "Reproduce el efecto con restaurantes observados en las dos olas. Explica el tratamiento de los cierres permanentes y propone una prueba de sensibilidad. ¿Qué datos adicionales permitirían examinar las tendencias previas?"],
    ["Decidir con un presupuesto limitado","#/proyectos/energia","HM Treasury · The Green Book 2026","https://assets.publishing.service.gov.uk/media/698dbcd17da91680ad7f4308/The_Green_Book_2026.pdf#page=43",
    "Distingue el perímetro financiero del social. Clasifica transferencias, costes de oportunidad y externalidades antes de valorar el proyecto.",
    "Compara dos escenarios de inversión para sustituir generación de gas. Identifica una restricción presupuestaria y una externalidad que el coste por MWh no incorpore. Relaciona el resultado con la tarifa del autobús.","20.10"]
  ],
  examen:[
    ["Dos hogares gastan 1.600 y 2.400 euros. Tienen uno y cuatro miembros. Con la escala de raíz cuadrada, ¿cuál tiene mayor gasto equivalente?","El segundo","Empatan","El primero","El primero conserva 1.600 y el segundo queda en 2.400/√4 = 1.200.",0],
    ["Se redistribuye una cuarta parte del gasto por igual conservando la media. Si el Gini era 0,32, ¿cuál es el nuevo?","0,07","0,24","0,28","Todas las distancias se multiplican por 0,75. La media queda fija y 0,32 × 0,75 = 0,24.",0],
    ["De 200 € adicionales se pagan 50 € de impuesto y se pierden 60 € de prestación. ¿Cuánto aumenta la renta disponible?","90 €","110 €","150 €","200 − 50 − 60 = 90 euros. El tipo efectivo del tramo asciende al 55 %.",1],
    ["La zona tratada pasa de 20 a 21 empleos y la comparación de 25 a 23. ¿Qué cambio atribuirías bajo tendencias paralelas y sin interferencia?","−2","1","3","El cambio tratado es +1 y el de comparación −2. Su diferencia es +3 empleos.",2],
    ["Coste social de 100.000 €, ahorro de 6.000 horas a 15 €/h y 20.000 € de billetes internos. Sin otros efectos, ¿cuál es el valor neto?","−10.000 €","+10.000 €","−30.000 €","El ahorro vale 90.000 euros. La transferencia interna por billetes no cambia el valor neto.",3],
    ["Si agrupas los mismos hogares por tamaño familiar en vez de municipio, ¿qué ocurre con el índice de Theil total sin modificar gastos ni pesos?","Cambia con el número de grupos","Se mantiene, aunque varíen sus componentes","Coincide con el componente entre grupos","La partición altera las contribuciones dentro y entre grupos. La distribución global permanece intacta.",0]
  ],
  proyecto:{
    lab:"desigualdad",disenos:[[1,10,0],[2,10,0]],nombres:["Raíz del tamaño","Por persona"],
    pasos:["Parte de los 23.972 hogares de BudgetFood. Compara gasto dividido por la raíz del número de miembros y gasto por persona. Cada hogar pesa uno en ambos escenarios. Mantén la agrupación por tamaño del municipio.",
    "En cada escala transforma el gasto ajustado x en 0,9x + 0,1μ, con μ igual a su media en esa escala. Obtén el Gini final entre 0 y 1 y divide la cuota del 20 % superior entre la del 20 % inferior (S80/S20). Interpola la Lorenz cuando el corte divida una observación."],
    campos:["Gini final · raíz","S80/S20 final · raíz","Gini final · por persona","S80/S20 final · por persona"],
    informe:"Redacta una nota para la comisión de evaluación. Compara ambas escalas con los dos índices, explica por qué no equivalen a ponderar por personas y precisa en qué unidades se equilibra el presupuesto. Indica qué faltaría para extrapolar a hogares actuales.",
    pregunta:"¿La conclusión sobre la desigualdad cambia al reconocer economías de escala dentro del hogar?",
    clave:"¿Expliqué quién tiene peso uno, cómo se ajusta el gasto y por qué las dos simulaciones no tienen necesariamente el mismo coste en dinero?",
    modelo:"Con raíz del tamaño obtengo un Gini final de 0,2971 y un S80/S20 de 4,523. Por persona son 0,3112 y 4,705. El reparto reduce el Gini un 10 % en ambas escalas, pero el nivel cambia. Cada hogar tiene un voto estadístico. Se conserva la suma de gasto equivalente en cada ejercicio, lo que no garantiza equilibrio en euros corrientes. La muestra histórica no representa la España actual."
  }
 }
};
