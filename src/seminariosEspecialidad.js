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
 },
 empresa:{
  entrada:[
    ["Dos competidores se fusionan. ¿Qué necesitas para anticipar el cambio de precio en Cournot?","Solo las ventas conjuntas","Demanda, competidores y costes antes y después","El dividendo del año anterior","La reducción de competencia y las eficiencias de coste pueden empujar el precio en sentidos opuestos."],
    ["Al externalizar, se mantiene el alquiler. ¿Qué importe del alquiler ahorras?","Cero","La cuota imputada al producto","Todo el alquiler anual","La decisión no cambia ese pago."],
    ["¿Puede subir el resultado operativo y bajar la caja libre?","Solo si suben los intereses","Nunca","Sí, por ejemplo si aumenta la inversión","La inversión consume caja y su coste se reconoce en resultados a lo largo del tiempo."],
    ["¿Qué tasa corresponde a los flujos libres para toda la empresa?","Rentabilidad del accionista","Coste medio ponderado de capital coherente con el riesgo","Tipo del impuesto","El flujo antes de pagos a financiadores remunera conjuntamente deuda y capital propio."]
  ],
  seminarios:[
    ["De la rivalidad al precio","fusiones","Harvard Business School · Las cinco fuerzas de Porter","https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx","Separa rivalidad entre productores y poder de sus proveedores. ¿Qué supuesto sobre la entrada hace duradero el efecto de una fusión?","Con cuatro productores de helado, compara el precio por pinta con ahorros del 0 y del 20 %. Identifica el umbral que compensa la pérdida de un rival y explica por qué la pendiente observada podría no ser causal."],
    ["Un pedido que desplaza a otro","#/ficha/9.12","OpenStax · Fabricar o comprar","https://openstax.org/books/principles-managerial-accounting/pages/10-3-evaluate-and-determine-whether-to-make-or-buy-a-component","Clasifica el alquiler, los materiales y el margen perdido según cambien entre alternativas.","En el audio, sube el proveedor a 10,50 € por pieza. Con un margen alternativo de 3.000 €, calcula cuánto tendría que bajar el precio de compra para empatar. Indica qué capacidad requiere tu decisión.","9.12"],
    ["Del resultado operativo a la caja","#/proyectos/valoracion","Inditex · Resultados del ejercicio 2024","https://www.inditex.com/itxcomweb/api/media/03727673-c4f6-473c-8ac4-561a0630b7a6/INDITEXResultadosEjercicio2024.pdf?t=1741760451383#page=4","Localiza la caja generada por las operaciones y la inversión de 2023 y 2024. ¿Qué explica que el flujo libre baje de 5.062 a 4.814 M€ mientras sube el EBIT?","Reconstruye la variación en euros y en porcentaje. Compara el flujo publicado con el que obtendrías aplicando un impuesto del 25 % y una reinversión del 30 % al beneficio operativo después de impuestos."],
    ["¿Qué rentabilidad exige el crecimiento?","#/ficha/7.09","A. Damodaran · Determinantes del crecimiento","https://pages.stern.nyu.edu/adamodar/New_Home_Page/valquestions/growth.htm","Distingue la rentabilidad histórica del capital y la esperada en las nuevas inversiones. Deriva la reinversión necesaria para sostener un crecimiento dado.","Con el simulador del audio, lleva la reinversión del 25 al 50 % para costes de capital del 7, 8 y 9 %. Explica el caso en que el valor no cambia.","7.09"]
  ],
  examen:[
    ["En Cournot con producto homogéneo y costes idénticos constantes, dos de cuatro firmas se fusionan sin ahorrar costes. La demanda lineal decrece y no hay entrada. ¿Qué ocurre?","Precio constante","Precio menor","Precio mayor","Con menos empresas independientes baja la cantidad agregada de equilibrio.",0],
    ["Fabricar 800 unidades evita pagar 12 € por unidad al proveedor. Los costes evitables propios son 9 € por unidad y comprar libera un margen de 2.700 €. ¿Qué conviene?","Fabricar por 2.400 €","Comprar por una ventaja de 300 €","Comprar por una ventaja de 2.700 €","El sobrecoste de 2.400 € se compensa con los 2.700 € de margen alternativo.",1],
    ["La caja de operaciones sube 400 y los pagos de inversión aumentan 650. ¿Cómo cambia la diferencia?","−250","+250","+1.050","Resta los pagos adicionales a los cobros netos adicionales.",2],
    ["Beneficio operativo después de impuestos de 120 y reinversión del 35 %. ¿Qué flujo queda para financiadores?","42","78","120","Queda el 65 % de 120.",2],
    ["Para crecer al 3 % con retorno marginal del 12 %, ¿qué fracción del beneficio se reinvierte?","36 %","4 %","25 %","En régimen estable, crecimiento dividido por rentabilidad incremental es 3/12.",3],
    ["El primer flujo estable es 5 en el año cuatro. Con coste del 8 % y crecimiento del 3 %, ¿cuánto vale la perpetuidad al cierre del tercer año?","100","103","92,59","El numerador ya es el flujo del año cuatro. Descontar tres años más lo llevaría al presente.",3]
  ],
  proyecto:{
    lab:"crecimiento",url:"#/proyectos/valoracion",acceso:"Consultar las cuentas y la valoración inicial",
    disenos:[[6],[12]],nombres:["ROIC del 6 %","ROIC del 12 %"],
    pasos:["Prepara una nota al comité de inversiones. Parte del EBIT de Inditex de 7.554 M€ en el ejercicio cerrado el 31 de enero de 2025. Los parámetros siguientes son supuestos docentes.",
      "Aplica un impuesto del 25 %. En los años 1 a 3 aumenta el beneficio operativo neto un 4 % anual y reinvierte el 30 %. Descuenta la caja restante al 8 %.",
      "Fija el beneficio del año 4 un 2 % por encima del año 3 en ambos escenarios. Para crecer a partir del año 5 a tasa g, reinvierte desde el año 4 la fracción g/ROIC. Compara retornos incrementales del 6 y del 12 %.",
      "Registra el flujo libre del año 4 y el valor de empresa hoy para g = 3 %. Repite con g = 0 % para aislar el efecto de crecer. No sumes caja neta ni deduzcas deuda."],
    campos:["Flujo 4 · ROIC 6 % (M€)","Valor hoy · ROIC 6 % (M€)","Flujo 4 · ROIC 12 % (M€)","Valor hoy · ROIC 12 % (M€)"],
    informe:"Explica al comité qué expansión financiarías. Cuantifica el peso del terminal descontado, contrasta con crecimiento cero y señala una evidencia que pedirías antes de aceptar el retorno supuesto.",
    pregunta:"¿Por qué las dos valoraciones coinciden cuando no hay crecimiento estable y se separan al crecer al 3 %?",
    clave:"¿Separé el beneficio común del año cuatro, la caja reinvertida y el coste de financiar la expansión?",
    modelo:"Al crecer al 3 %, reinvertiría el 50 % con retorno del 6 % y el 25 % con retorno del 12 %. El mismo beneficio deja flujos de 3.250 y 4.875 M€. Frente a unos 75.540 M€ sin crecimiento, el valor cae a 62.640 o sube a 88.441. Solo el segundo retorno supera el coste del 8 %. Son escenarios condicionados a mantener esos retornos, no precios objetivo de la acción."
  }
 },
 estadistica:{
  entrada:[
    ["Muestreas estados y calculas la media simple de sus rentas por habitante. ¿Cuál es la unidad que recibe el mismo peso en esa media?","Habitante","Hogar","Estado","Una media de tasas estatales y una tasa nacional ponderada por población son objetivos distintos."],
    ["¿Qué reproduce el calibrado cuando hay solución exacta?","La distribución de toda variable de interés","Los totales auxiliares impuestos","Todas las respuestas ausentes","Las restricciones se aplican a las variables auxiliares elegidas."],
    ["¿Qué riesgo tiene sustituir todos los gastos ausentes por la misma media?","Reducir artificialmente la dispersión","Aumentar siempre la dispersión","Eliminar toda la incertidumbre real","Los valores constantes no reflejan la variabilidad individual que falta."],
    ["Una tabla suprime una celda pero mantiene su total y todas las demás. ¿Está protegida la cifra?","Sí, por estar vacía","Sí, si es pequeña","Puede deducirse por diferencia","Hay que revisar también las relaciones entre celdas y tablas."]
  ],
  seminarios:[
    ["La entrevista que más informa","#/ficha/31.01","Penn State · Muestreo estratificado","https://online.stat.psu.edu/stat506/Lesson06","Deriva la afijación continua de Neyman para costes iguales. ¿Por qué interviene la desviación típica y no la varianza?","En el audio, compara una entrevista adicional con un euro adicional. Si el segundo estrato duplica la desviación y quintuplica el coste, calcula la razón de ganancias por euro y explica por qué cambia al ampliar la muestra.","31.01"],
    ["Lo que pueden corregir los pesos","#/laboratorio/avanzado/31","Statistics Canada · Calibración","https://www150.statcan.gc.ca/n1/pub/12-001-x/2019003/article/00006/02-eng.htm","Indica qué totales externos usarías y qué harías si una zona de población positiva no tuviera ningún respondente.","Reproduce el paso de 140 a 125 € en el audio. Supón después que la verdadera media rural es 80 €. Calcula el sesgo restante y busca en el taller cómo cambia la estimación al ajustar los pesos.","31.02"],
    ["La incertidumbre que falta","#/ficha/31.03","Eurostat · Manual de informes de calidad y metadatos","https://ec.europa.eu/eurostat/documents/3859598/13925930/KS-GQ-21-021-EN-N.pdf#page=101","Separa falta de respuesta de unidad y de ítem. Propón un indicador para cada una y especifica su denominador.","Con gastos de 50, 100, 150 y un ausente, compara la varianza muestral antes y después de imputar la media. Explica qué incertidumbre omite tratar el valor imputado como observado."],
    ["Un protocolo para difundir resultados","#/ficha/31.10","Naciones Unidas · Principios fundamentales de las estadísticas oficiales","https://unstats.un.org/fpos","Relaciona transparencia metodológica y confidencialidad. ¿Qué información del diseño puede acompañar una tabla sin publicar registros individuales?","Una fila ficticia suma 100 y muestra 36, 61 y una celda suprimida. Explica el problema y plantea una segunda supresión. Revisa si los totales de columna permitirían recuperar las cifras."]
  ],
  examen:[
    ["Con costes iguales, dos estratos de igual tamaño tienen desviaciones 20 y 40. Para n = 30 sin mínimos ni saturación, ¿qué asignación minimiza la varianza?","10 y 20","15 y 15","6 y 24","La afijación continua es proporcional a NₕSₕ. Aquí la razón es uno a dos.",0],
    ["En un estrato se seleccionan todas sus unidades. ¿Qué aporta al error de muestreo con respuesta completa?","Su desviación típica","Su varianza dividida por el tamaño","Cero","La corrección por población finita anula esa componente.",0],
    ["Las medias observadas son 150 y 100, con pesos poblacionales iguales. La segunda media real es 80 y la primera es correcta. ¿Cuánto sobrestima la media ajustada?","20","10","0","La estimación es 125 y el objetivo es 115.",1],
    ["Una zona sin respuestas debe recibir peso positivo. ¿Qué basta para representarla exactamente con sus propias respuestas?","Duplicar pesos de otras zonas","Normalizar todos los pesos","Ningún ajuste de pesos sobre una celda vacía","Hace falta recoger información, redefinir grupos o explicitar un modelo.",1],
    ["¿Qué varianza muestral resulta al añadir 100 a los datos 50, 100, 150?","1.666,67","2.500","1.250","La suma de cuadrados permanece en 5.000 y se divide por cuatro menos uno.",2],
    ["Tras una supresión complementaria en una fila, ¿qué control queda pendiente?","Ninguno","Revisar márgenes y otras tablas relacionadas","Publicar los identificadores","Los totales cruzados pueden volver a revelar un valor suprimido.",3]
  ],
  proyecto:{
    lab:"afijacion",url:"#/laboratorio/avanzado/31",acceso:"Comparar con la postestratificación",
    disenos:[[0],[1]],nombres:["Proporcional","Óptima entera"],
    pasos:["Usa las rentas por habitante de 1974 de los 50 estados de EE. UU. Cada estado pesa lo mismo en la población objetivo. Estima la media de las 50 rentas estatales, distinta de la renta por habitante del país.",
      "Selecciona 20 estados con coste unitario idéntico. Dentro de cada región se aplica muestreo aleatorio simple sin reposición, independiente entre regiones, con un mínimo de dos estados por región.",
      "Compara el reparto proporcional redondeado con el que minimiza la varianza. En ambos calcula la media estratificada ponderando las medias regionales por Nₕ/50. Trabaja con su error teórico de diseño, sin extraer una muestra concreta.",
      "Anota los dos errores estándar, el tamaño óptimo del Sur y la reducción porcentual de varianza respecto al proporcional. Lleva después el selector a 50 para comprobar el límite censal."],
    campos:["Error proporcional (USD)","Error óptimo (USD)","Estados del Sur · óptima","Reducción de varianza (%)"],
    informe:"Justifica la asignación ante el equipo de campo. Distingue varianza y error estándar, señala qué región pierde precisión propia y explica cómo estimarías las dispersiones antes de recoger los datos.",
    pregunta:"¿Recomendarías el reparto óptimo para publicar también resultados por región?",
    clave:"¿Separé precisión global de precisión regional y reconocí qué información no conocería al diseñar la encuesta?",
    modelo:"Para veinte estados paso de 5, 4, 6 y 5 a 3, 4, 7 y 6. El error estándar baja de 97,582 a 90,834 dólares y la varianza un 13,353 %. Centro Norte pierde dos observaciones y sube su varianza regional. Si hay objetivos regionales exigiría mínimos de precisión. Las dispersiones proceden aquí de la población completa. En producción usaría un piloto y probaría escenarios de error."
  }
 }
};
