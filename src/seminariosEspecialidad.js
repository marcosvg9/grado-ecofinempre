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
 }
};
