import {fmt} from "./comun.js";
import proyecto, {fuentesPIB} from "./proyecto23.js";
import {origenes} from "./pib23.js";

// En los modelos de aula se fijan parámetros hipotéticos.
// Los talleres de 23.11 y 23.12 usan las notas originales del INE.
export default [
{
  titulo:"Estabilidad, propagación e identificación",
  objetivo:"Iterar una previsión de dos variables y separar la dinámica estimada de los supuestos que identifican los choques.",
  modelo:[
    "En un VAR de primer orden, cada componente del vector y depende de todas las variables del periodo anterior. La matriz A recoge esas pendientes y c las constantes. Si las innovaciones tienen esperanza condicional cero, la predicción a un paso sustituye la innovación futura por su esperanza.",
    "$$y_t=c+Ay_{t-1}+u_t$$",
    "Sustituye la predicción a un paso en la ecuación del periodo siguiente. A dos pasos aparecen c + Ac y el término A² aplicado al último dato. Cada elemento de A² suma rutas directas e indirectas. Elevar al cuadrado cada coeficiente por separado eliminaría las conexiones entre variables.",
    "Si todos los autovalores de A tienen módulo menor que uno, el efecto de la condición inicial se disipa. La media incondicional satisface la ecuación de punto fijo μ = c + Aμ. En órdenes superiores se comprueba la matriz compañera, que apila las variables y sus retardos.",
    "En forma estructural se escribe u = Bε, con perturbaciones ortogonales de varianza unitaria. La covarianza observada de u es BB′. Con dos variables aporta tres momentos distintos, frente a cuatro entradas de B. Una rotación ortogonal de sus columnas conserva la misma covarianza. Hace falta justificar restricciones y normalizar los signos antes de asignar nombres económicos a los choques."
  ],
  aplicacion:"¿Qué parte de la inflación vuelve a la actividad?",
  analisis:[
    ["Itera el sistema del ejemplo","El primer pronóstico de crecimiento e inflación es (0,8, 0,9). En el segundo paso se obtiene 0,5 × 0,8 − 0,2 × 0,9 = 0,22 y 0,1 × 0,8 + 0,7 × 0,9 = 0,71. Usar la inflación inicial en el segundo paso mezclaría fechas."],
    ["Comprueba la estabilidad","La traza es 1,2 y el determinante 0,37. Las raíces de λ² − 1,2λ + 0,37 son 0,6 ± 0,1i. Su módulo es √0,37, inferior a uno. La convergencia admite oscilaciones."],
    ["Justifica el orden contemporáneo","Una matriz triangular inferior impide que la segunda perturbación afecte a la primera variable dentro del trimestre. Escribe qué decisiones económicas o calendarios respaldan ese cero. Invertir el orden sirve para medir la sensibilidad de las respuestas."],
    ["Evalúa fuera de muestra","Estima con datos anteriores a cada fecha y compara errores contra modelos univariantes. Mejorar el pronóstico no identifica por sí mismo el mecanismo de transmisión."]
  ],
  casos:[[2,1],[0,2],[-1,1]].map(([g,p],i)=>{
    const x=.5*g-.2*p,y=.1*g+.7*p;
    return {nombre:["Expansión","Precios al alza","Contracción"][i],negativos:true,
      enunciado:`Partes de g = ${g} % y π = ${p} %. Cada paso aplica g nueva = 0,5g − 0,2π y π nueva = 0,1g + 0,7π, sin constante ni sorpresas. Prevé ambas tasas a dos trimestres.`,
      campos:[["Crecimiento a dos pasos (%)",.5*x-.2*y,"Calcula simultáneamente las dos tasas intermedias."],["Inflación a dos pasos (%)",.1*x+.7*y,"Usa el crecimiento del primer paso, no el del segundo."]],
      pista:"Guarda el par de previsiones a un paso antes de avanzar.",
      solucion:[`El par intermedio es (${fmt(x)}, ${fmt(y)}). Multiplica ese vector por la misma matriz de coeficientes.`,"También puedes aplicar directamente las filas de A², que son (0,23, −0,24) y (0,12, 0,47). Los términos cruzados recogen el efecto de la otra ecuación."]};
  }),
  preguntas:[
    ["¿Por qué puede cambiar una respuesta estructural sin cambiar la previsión media?","Una rotación de las innovaciones puede conservar la covarianza reducida y los coeficientes predictivos, pero cambia el significado de una perturbación aislada."],
    ["¿Qué revisarías si el mayor módulo estimado es 0,999?","La persistencia hace muy incierta la dinámica lejana. Examinaría raíces unitarias, rupturas, sensibilidad a la muestra y, si procede, cointegración."]
  ],
  test:[
    ["Un VAR(1) sin constante tiene autovalores 0,8 y −1,1. ¿Qué indica el segundo?",1,["Convergencia monótona","Es negativo y su módulo supera uno."],["Inestabilidad oscilante","El signo alterna y la magnitud crece."],["Estabilidad por ser menor que uno","Se comprueba el valor absoluto."],["Independencia contemporánea","Las raíces describen la dinámica."]],
    ["Con dos variables y choques de covarianza identidad, ¿cuántas entradas distintas tiene la covarianza reducida simétrica?",3,["Cuatro entradas independientes","Los elementos fuera de la diagonal coinciden."],["Dos varianzas sin covarianza","Los residuos pueden estar correlacionados."],["Una","Cada ecuación puede tener varianza distinta."],["Tres","Dos varianzas y una covarianza."]]
  ]
},
{
  titulo:"Cuánto tarda en cerrarse un desequilibrio",
  objetivo:"Deducir cómo se corrige la brecha cuando se ajustan las dos series y reconocer qué cambios de normalización dejan intacto el sistema.",
  modelo:[
    "Supón que consumo c y renta y son logaritmos integrados de orden uno y que z = c − βy − k es estacionaria. La relación de largo plazo identifica una combinación que permanece acotada en distribución. No exige que cada serie regrese a una media fija.",
    "En un modelo de rango uno sin otros retardos, los cambios esperados son α de consumo por la brecha anterior y α de renta por esa misma brecha. Al restar β veces el segundo cambio del primero aparece la dinámica del error.",
    "$$z_t=(1+\\alpha_c-\\beta\\alpha_y)z_{t-1}+u_{ct}-\\beta u_{yt}$$",
    "Llama ρ al multiplicador entre paréntesis. Si su módulo es inferior a uno, las desviaciones se amortiguan en este sistema simplificado. Con signo negativo se alternan alrededor del equilibrio. Con retardos adicionales de las diferencias hay que examinar toda la dinámica.",
    "Para estimar la vida media en valor absoluto resuelve |ρ| elevado a h igual a 0,5. Si 0 < |ρ| < 1, h = ln(0,5)/ln(|ρ|). Esta cifra mide la trayectoria esperada sin nuevas perturbaciones.",
    "Multiplicar la relación de cointegración completa por dos y dividir los coeficientes de ajuste por dos mantiene los cambios predichos. El signo de un α aislado solo se interpreta después de especificar la normalización."
  ],
  aplicacion:"El ajuste de la renta también importa",
  analisis:[
    ["Fija la convención","Sea z = c − y − k = 0,04. Si α de consumo es −0,25 y α de renta es 0,10, se predicen cambios de −0,010 y +0,004 en logaritmos."],
    ["Reconstruye la brecha","La renta entra restando, de modo que z siguiente es 0,04 − 0,010 − 0,004 = 0,026. La persistencia es 0,65. A dos trimestres quedan 0,0169."],
    ["Interpreta el horizonte","La vida media es ln(0,5)/ln(0,65) = 1,61 trimestres. La primera observación trimestral por debajo de la mitad se produce a los dos trimestres."],
    ["Cuestiona la relación","Contrasta el rango, la posición de los términos deterministas y la estabilidad tras cambios de medición. Un salto de base en una sola serie puede confundirse con una desviación económica persistente."]
  ],
  casos:[[-.25,0],[-.25,.1],[-.9,.3]].map(([a,b],i)=>{
    const r=1+a-b;
    return {nombre:["Solo consumo","Ambas series","Sobreajuste"][i],negativos:true,
      enunciado:`La brecha inicial de consumo menos renta y constante vale 4 en puntos logarítmicos (100z). Con β = 1, los coeficientes de ajuste son ${fmt(a)} y ${fmt(b)}. Sin nuevos choques, calcula el multiplicador y la brecha a dos pasos.`,
      campos:[["Multiplicador",r,"Incluye la brecha heredada al sumar los cambios."],["Brecha final (puntos log.)",4*r*r,"Aplica el mismo multiplicador dos veces."]],
      pista:"La renta figura con signo negativo en la relación normalizada.",
      solucion:[`ρ = 1 + (${fmt(a)}) − ${fmt(b)}. Tras un trimestre quedan ${fmt(4*r)} puntos. Multiplica de nuevo por ρ.`,r<0?"La brecha cambia de signo al primer paso y vuelve a ser positiva en el segundo.":"El desequilibrio disminuye sin invertir su signo."]};
  }),
  preguntas:[
    ["¿Permite un coeficiente de ajuste de renta igual a cero concluir que la renta es estrictamente exógena?","No. Solo excluye la respuesta directa de esa ecuación al desequilibrio. Puede haber otros canales de realimentación y correlación de innovaciones."],
    ["¿Qué se pierde al diferenciar todas las variables y omitir la relación estacionaria?","Se excluye el mecanismo por el que el alejamiento del equilibrio de largo plazo predice los cambios posteriores."]
  ],
  test:[
    ["Si z = c − 2y y los ajustes respectivos son −0,1 y 0,2, ¿cuál es ρ sin otros retardos?",0,["0,5","1 − 0,1 − 2 × 0,2."],["0,7","Falta ponderar la renta por dos."],["1,3","Invierte el signo de la renta."],["−0,5 por periodo","Es el cambio relativo, no el nivel heredado."]],
    ["Si se invierte el signo del vector de cointegración, ¿cómo conservar el término de corrección?",2,["Dejar iguales los ajustes","Se invertiría la corrección."],["Duplicar la varianza residual","No modifica la media."],["Invertir también los ajustes","Los dos signos se cancelan."],["Anular las dos ecuaciones","Desaparecería el mecanismo."]]
  ]
},
{
  titulo:"Una perturbación transitoria puede dejar una pérdida permanente",
  objetivo:"Traducir respuestas de crecimiento a trayectorias de nivel y distinguir una respuesta puntual de una acumulada.",
  modelo:[
    "Compara dos previsiones construidas desde la misma historia. En una introduces una única perturbación en el periodo cero. Las innovaciones posteriores son idénticas en ambas trayectorias. En un VAR lineal de primer orden, si b es la columna de impacto del choque, su efecto tras h periodos es A elevado a h por b.",
    "$$r_h=A^h b$$",
    "El impacto depende de la identificación y la unidad del choque. Para comparar una sorpresa de 25 puntos básicos entre modelos, normaliza ambos para que la variable de política cambie 0,25 puntos al impacto. Un choque de una desviación típica puede representar magnitudes económicas diferentes entre muestras.",
    "Si cada respuesta describe cien veces el cambio del logaritmo, sumar desde cero hasta h produce la diferencia acumulada entre logaritmos. La conversión a porcentaje del nivel requiere exponenciar la suma dividida por cien.",
    "$$D_h=100[\\exp((r_0+\\ldots+r_h)/100)-1]$$",
    "Si las respuestas siguen r inicial por ρ elevado a h con |ρ| inferior a uno, su suma a largo plazo es el impacto dividido por 1 − ρ. La tasa puede converger a su referencia mientras los niveles permanecen separados. Una respuesta ya expresada en niveles no se vuelve a acumular."
  ],
  aplicacion:"La duración de una pérdida de producción",
  analisis:[
    ["Normaliza","Un choque de 50 puntos básicos reduce el crecimiento logarítmico inicial 0,6 puntos. Para 25 puntos básicos, linealidad implica −0,3. Declara qué variable recibe la sorpresa y cuál responde."],
    ["Propaga","Con persistencia 0,5, las respuestas hasta h = 2 son −0,3, −0,15 y −0,075. En conjunto suman −0,525 puntos logarítmicos. El PIB queda aproximadamente un 0,524 % por debajo de su senda."],
    ["Pasa al límite","La suma infinita es −0,6 puntos logarítmicos. Si desde cierto horizonte la respuesta del crecimiento fuese positiva, esa recuperación podría cerrar parte de la brecha acumulada."],
    ["Calcula bandas para la acumulación","En cada réplica reestima el sistema, identifica el choque con la misma normalización y suma su trayectoria. Obtén cuantiles de esas sumas. Sumar los extremos de intervalos puntuales ignora la dependencia entre horizontes."]
  ],
  casos:[[-.4,.5],[.6,-.5],[-.8,.75]].map(([r,p],i)=>{
    const suma=r*(1+p+p*p);
    return {nombre:["Amortiguación","Alternancia","Persistencia"][i],negativos:true,
      enunciado:`La respuesta inicial de 100Δln PIB es ${fmt(r)} y se multiplica por ${fmt(p)} cada trimestre. Compara el efecto en el crecimiento en h = 2 y la distancia porcentual del nivel en esa fecha.`,
      campos:[["Respuesta en h = 2 (puntos)",r*p*p,"Multiplica dos veces por la persistencia."],["Diferencia de nivel (%)",100*Math.expm1(suma/100),"Incluye el impacto en la suma y convierte desde logaritmos."]],
      pista:"En el horizonte dos hay tres respuestas desde el impacto. La distancia del nivel es 100 × (exp(suma/100) − 1).",
      solucion:[`Suma ${fmt(r,3)}, ${fmt(r*p,3)} y ${fmt(r*p*p,3)}. Obtienes ${fmt(suma,3)} puntos logarítmicos antes de exponenciar.`,`A largo plazo la suma tiende a ${fmt(r/(1-p),3)}. La respuesta del crecimiento se extingue aunque el nivel conserve la diferencia.`]};
  }),
  preguntas:[
    ["¿Por qué sumar respuestas de la tasa interanual trimestral puede contar el mismo cambio más de una vez?","Los crecimientos de cuatro trimestres consecutivos comparten observaciones. Reconstruiría los incrementos de un periodo o estimaría directamente el nivel acumulado."],
    ["¿Cuándo deja de ser válida la regla de duplicar la respuesta al duplicar el choque?","En modelos no lineales, con restricciones ocasionalmente vinculantes o respuestas que dependen del signo o del estado inicial."]
  ],
  test:[
    ["Una tasa logarítmica responde −0,5 al impacto y +0,5 al periodo siguiente. ¿Cómo queda el nivel al final de ese segundo periodo?",3,["Medio punto por debajo","Omite la recuperación."],["Sube un 0,5 %","Solo considera la segunda respuesta."],["Un punto por debajo de la referencia","Suma magnitudes absolutas."],["En la referencia","Los cambios logarítmicos se cancelan."]],
    ["El impacto es 0,3 y cada respuesta posterior equivale al 40 % de la anterior. ¿Cuánto suma la serie infinita?",1,["0,12","Es el primer retardo."],["0,5","0,3/0,6."],["0,75 unidades","Divide por la persistencia."],["0,3 unidades acumuladas","Solo cuenta el impacto."]]
  ]
},
{
  titulo:"Del error a varios pasos a su reparto entre perturbaciones",
  objetivo:"Reconstruir la varianza a cada horizonte, distinguir aportación absoluta de cuota y diagnosticar cuándo faltan términos cruzados.",
  modelo:[
    "Una previsión a H pasos desconoce las innovaciones que llegarán entre mañana y el horizonte elegido. Para una variable concreta, el error es la suma de las respuestas de cada choque a retardos de cero a H − 1 multiplicadas por las innovaciones futuras correspondientes.",
    "Si los choques son ortogonales, tienen varianza unitaria y carecen de correlación temporal, las varianzas se suman. Para el choque j, llama r a la respuesta de la variable estudiada. La aportación absoluta es la suma de cuadrados, con independencia del signo de los impactos.",
    "$$V_j(H)=\\sum_{h=0}^{H-1}r_{jh}^2,\\quad s_j(H)=\\frac{V_j(H)}{\\sum_k V_k(H)}$$",
    "Si las respuestas corresponden a una unidad del choque y su varianza es distinta de uno, multiplica la suma por esa varianza. Si la respuesta ya corresponde a una desviación típica, ese escalado está incorporado.",
    "Una cuota puede caer al alargar el horizonte aunque la aportación absoluta crezca. Las cuotas dependen de la identificación y de la variable elegida. Para estudiar el nivel a partir de respuestas de crecimiento, acumula primero la respuesta a cada choque en cada horizonte y después eleva al cuadrado."
  ],
  aplicacion:"Cambiar de escala puede invertir la importancia de los choques",
  analisis:[
    ["Descompón el crecimiento","En dos periodos A genera respuestas (2, −2) y B genera (1, 1). Para el crecimiento a dos pasos, A aporta 8 y B aporta 2. La cuota de A es 80 %."],
    ["Reconstruye el nivel logarítmico","Si el resultado de interés pasa al nivel acumulado, las respuestas de A son (2, 0) y las de B son (1, 2). Una perturbación de A que llegue al principio se revierte, mientras la última todavía incide."],
    ["Calcula el nuevo reparto","A aporta 4 y B aporta 5. La cuota de A baja al 44,44 %. La decisión sobre qué variable prever cambia la prioridad entre los dos mecanismos."],
    ["Detecta una infracción","A un paso, si las innovaciones de varianza uno presentan correlación 0,5 y cargas 2 y 1, la varianza total es 4 + 1 + 2 × 2 × 1 × 0,5 = 7. El reparto por suma directa omite dos unidades. Identifica choques ortogonales o documenta otro criterio de asignación."]
  ],
  casos:[[2,-2,1,1],[1,1,2,-1],[1,-1,1,-1]].map(([a,b,c,d],i)=>{
    const x=a*a+b*b,y=c*c+d*d,u=a*a+(a+b)**2,v=c*c+(c+d)**2;
    return {nombre:["Reversión de A","Reversión parcial","Simetría"][i],
      enunciado:`A y B son choques ortogonales de varianza uno sin autocorrelación. Sus respuestas en crecimiento logarítmico para h = 0 y 1 son A = (${a}, ${b}) y B = (${c}, ${d}). Calcula la cuota de A en la varianza a dos pasos.`,
      campos:[["Cuota en crecimiento (%)",100*x/(x+y),"Suma cuadrados de las respuestas originales de cada choque."],["Cuota en nivel logarítmico (%)",100*u/(u+v),"Para el nivel, la segunda respuesta es la suma de las dos originales."]],
      pista:"Mantén la primera respuesta y acumula la segunda antes de descomponer el nivel.",
      solucion:[`En crecimiento las aportaciones de A y B son ${x} y ${y}. En nivel pasan a ${u} y ${v}. Divide en cada caso la primera por el total.`,"La diferencia entre las dos cuotas se explica por la persistencia y el signo de las respuestas, aun con los mismos choques."]};
  }),
  preguntas:[
    ["¿Qué ocurre con la cuota si se invierte el signo de toda una columna de impacto?","Cada respuesta cambia de signo, pero sus cuadrados y la cuota permanecen iguales."],
    ["¿Qué haría falta para atribuir un episodio histórico a una perturbación?","Estimar la secuencia concreta de choques y sus contribuciones, separando las condiciones iniciales y los términos deterministas."]
  ],
  test:[
    ["Una aportación absoluta pasa de 4 a 6 y la varianza total de 8 a 15. ¿Cómo cambia la cuota?",0,["Baja 10 puntos","Pasa de 50 % a 40 %."],["Sube un 50 %","Es el cambio de la aportación absoluta."],["Sube dos puntos porcentuales","Confunde unidades de varianza con puntos."],["No puede bajar","La varianza total crece más deprisa."]],
    ["¿Qué retardos de las respuestas entran en la descomposición a tres pasos?",2,["1, 2 y 3","Falta el impacto."],["0, 1, 2 y 3","Incluye una perturbación adicional."],["0, 1 y 2","Hay tres innovaciones futuras por choque."],["Solo el retardo 3","Se omiten perturbaciones posteriores al origen."]]
  ]
},
{
  titulo:"Elegir el resultado antes de estimar cada horizonte",
  objetivo:"Distinguir crecimiento puntual y acumulado, reescalar una sorpresa monetaria y calcular un intervalo puntual con las unidades correctas.",
  modelo:[
    "Una proyección local estima una ecuación por horizonte h. Elige el resultado futuro, la perturbación s fechada en t y controles X conocidos antes de que llegue la sorpresa. Los coeficientes pueden cambiar con h. Cada regresión pierde observaciones al final de la muestra según su horizonte.",
    "$$y_{t+h}=a_h+b_hs_t+c_h X_{t-1}+u_{t+h}$$",
    "Si y es crecimiento trimestral, b mide la reacción de la tasa en una fecha. Para el nivel acumulado se puede usar como dependiente cien veces la diferencia entre el logaritmo en t + h y el de t − 1. Mantén el mismo periodo base para que el impacto entre en la respuesta.",
    "Los controles contemporáneos que reaccionan a la sorpresa pueden bloquear parte de su transmisión. Una decisión de tipos previsible por el ciclo tampoco equivale a una sorpresa exógena. Describe qué esperaba el mercado y si el anuncio comunicó también información sobre perspectivas económicas.",
    "Las observaciones de horizontes largos pueden compartir perturbaciones futuras. Examina la correlación residual y justifica la inferencia con una matriz de covarianzas apropiada, por ejemplo robusta a heterocedasticidad y autocorrelación. Las bandas puntuales al 95 % no garantizan cubrir simultáneamente la trayectoria completa."
  ],
  aplicacion:"Una diferencia entre horizontes necesita una covarianza",
  analisis:[
    ["Fija la pregunta","Un aumento inesperado de un punto de tipos tiene respuestas estimadas de −0,3 en h = 1 y −0,8 en h = 4. La diferencia es −0,5 puntos por punto de sorpresa."],
    ["Combina incertidumbres","Los errores estándar son 0,2 y 0,3, con covarianza estimada 0,04. La varianza de la diferencia es 0,04 + 0,09 − 2 × 0,04 = 0,05. El error estándar es 0,224."],
    ["Reescala","Para 25 puntos básicos, el cambio de la respuesta es −0,125 y su error estándar 0,0559. El intervalo normal puntual aproximado va de −0,235 a −0,015."],
    ["Valida la comparación","Repite con muestra común para ambos horizontes. Para estimar la covarianza conjunta puedes remuestrear bloques temporales y volver a ajustar todas las ecuaciones dentro de cada réplica."]
  ],
  casos:[[-.8,.3,25],[-.6,.2,-50],[.4,.4,75]].map(([b,e,p],i)=>{
    const y=b*p/100,s=e*Math.abs(p)/100;
    return {nombre:["Subida","Recorte","Alta incertidumbre"][i],negativos:true,
      enunciado:`La pendiente estimada es ${fmt(b)} puntos por punto porcentual de sorpresa, con error estándar ${fmt(e)}. Para ${p} puntos básicos, calcula el intervalo puntual normal del 95 % usando 1,96.`,
      campos:[["Extremo inferior (puntos)",y-1.96*s,"Resta 1,96 veces el error reescalado."],["Extremo superior (puntos)",y+1.96*s,"La amplitud se calcula con el valor absoluto del choque."]],
      pista:"Divide los puntos básicos entre 100. El signo afecta al centro, pero la desviación típica nunca es negativa.",
      solucion:[`La respuesta vale ${fmt(y,4)} y su error estándar ${fmt(s,4)}. La semiamplitud es ${fmt(1.96*s,4)} puntos.`,Math.abs(y)>1.96*s?"El intervalo puntual excluye cero. Para valorar todos los horizontes conjuntamente hace falta otro contraste.":"El intervalo contiene cero. La respuesta estimada es compatible con efectos de distinto signo."]};
  }),
  preguntas:[
    ["¿Por qué puede cambiar la respuesta al mantener una muestra común en todos los horizontes?","Los horizontes breves suelen aprovechar observaciones recientes que los largos no tienen. Una ruptura en esas fechas altera la comparación."],
    ["¿Qué problema plantea controlar por el crédito posterior a una decisión de tipos?","Si la política afecta a la actividad a través del crédito, condicionar en él puede eliminar parte del efecto total."]
  ],
  test:[
    ["Con pendiente −0,6 y sorpresa de −50 puntos básicos, ¿qué respuesta puntual se predice?",1,["−0,3 puntos","Ambos signos son negativos."],["+0,3 puntos","−0,6 × (−0,5)."],["+30 puntos porcentuales","Falta convertir puntos básicos."],["−1,2 puntos","Divide en lugar de multiplicar."]],
    ["¿Qué dependiente recoge el efecto logarítmico acumulado desde el impacto hasta h = 3?",3,["ln Y(t+3) − ln Y(t+2)","Solo recoge el último periodo."],["ln Y(t+3) − ln Y(t)","Excluye el impacto."],["ln Y(t+2) − ln Y(t−1)","Falta el último periodo."],["ln Y(t+3) − ln Y(t−1)","Incluye los cuatro cambios."]]
  ]
},
{
  titulo:"Separar cambio de nivel y error de medida",
  objetivo:"Obtener restricciones observables de un modelo de nivel local y distinguir la incertidumbre de la señal de la incertidumbre de una nueva medición.",
  modelo:[
    "Supón una actividad latente a que sigue un paseo aleatorio y una publicación y que añade ruido. Las innovaciones η del estado y ε de observación son independientes entre sí y en el tiempo, de media cero y varianzas Q y R constantes.",
    "$$a_t=a_{t-1}+\\eta_t,\\quad y_t=a_t+\\epsilon_t$$",
    "Al diferenciar y queda la innovación de actividad más el ruido actual menos el anterior. Por independencia, la varianza de esa diferencia suma Q y dos veces R. Dos diferencias consecutivas comparten una medición con signos opuestos.",
    "$$\\gamma_0=Q+2R,\\quad \\gamma_1=-R$$",
    "En población, los momentos de las diferencias implican R = −γ₁ y Q = γ₀ + 2γ₁. Un valor muestral positivo de γ₁ produciría una varianza de medida negativa por este método. Examina incertidumbre muestral, estacionalidad residual y dinámica omitida antes de estimar con restricciones.",
    "Si la incertidumbre filtrada del estado hoy es P, a h pasos su varianza predictiva será P + hQ. Una observación futura añade R. En este modelo el pronóstico puntual se mantiene plano mientras crece la incertidumbre."
  ],
  aplicacion:"Dos lecturas de una serie de actividad",
  analisis:[
    ["Recupera los componentes","La varianza estimada de las primeras diferencias es 9 y su autocovarianza de primer orden −3. Se obtiene R = 3 y Q = 3. El ruido interviene dos veces en la diferencia."],
    ["Proyecta el estado","Con nivel filtrado 100 y P = 2, la varianza de la señal dentro de cuatro trimestres será 2 + 4 × 3 = 14. La de la publicación será 17."],
    ["Construye un intervalo","Bajo normalidad y parámetros conocidos, el intervalo predictivo de la publicación es 100 ± 1,96√17, aproximadamente de 91,92 a 108,08. Para la señal subyacente sería más estrecho."],
    ["Comprueba el modelo","En este caso las autocovarianzas de las diferencias desde el segundo retardo deberían ser nulas. Una pauta anual persistente sugeriría incorporar un estado estacional o revisar el ajuste previo."]
  ],
  casos:[[9,-3],[8,-1],[6,-3]].map(([v,c],i)=>({
    nombre:["Equilibrio","Señal variable","Nivel constante"][i],
    enunciado:`En un nivel local, la varianza de las diferencias es ${v} y su autocovarianza de primer orden ${c}. Trata los momentos como poblacionales e identifica las varianzas.`,
    campos:[["Q · Estado (unidades²)",v+2*c,"Descuenta dos veces la varianza del ruido."],["R · Medición (unidades²)",-c,"Invierte el signo de la autocovarianza."]],
    pista:"Escribe dos diferencias consecutivas e identifica qué error aparece en ambas.",
    solucion:[`R vale ${-c}. De la varianza ${v} resta 2 × ${-c} para hallar Q.`,v+2*c===0?"El estado no recibe innovaciones. Su valor inicial aún puede ser desconocido.":"La varianza de la señal futura crece en Q por cada periodo sin nueva información."]
  })),
  preguntas:[
    ["¿Por qué la varianza del cambio observado puede superar a la del cambio genuino?","El cambio observado incluye la diferencia de dos errores de medida. Con independencia, ambos aportan varianza."],
    ["¿Qué se rompe si la oficina estadística arrastra errores de medida de un trimestre al siguiente?","Los errores dejan de ser independientes. Sus covarianzas pasan a formar parte de los momentos de las diferencias y las fórmulas simples dejan de identificar Q y R."]
  ],
  test:[
    ["Con P = 1, Q = 2 y R = 5, ¿cuál es la varianza de la publicación dentro de tres periodos?",2,["7","Solo incorpora la señal."],["22 unidades cuadradas","Añade R en todos los pasos."],["12","1 + 3 × 2 + 5."],["8 unidades cuadradas","Solo avanza un periodo."]],
    ["¿Qué autocovarianza de primer orden tienen las diferencias si R = 4 y los errores son independientes?",0,["−4","La medición compartida cambia de signo."],["+4 unidades cuadradas","Olvida el cambio de signo."],["Cero para cualquier Q","Las diferencias comparten un error."],["−8","Cuenta dos veces la observación común."]]
  ]
},
{
  titulo:"Actualizar una estimación con dos publicaciones",
  objetivo:"Combinar señales de distinta precisión, evitar que una publicación duplicada cuente dos veces y distinguir filtrado y suavizado.",
  modelo:[
    "Supón una estimación previa m de un nivel y varianza de error P. Llega una medición y del mismo nivel con ruido independiente de varianza R. Para una combinación m + K(y − m), la varianza de error es la suma de las dos varianzas ponderadas al cuadrado.",
    "$$V(K)=(1-K)^2 P+K^2 R$$",
    "Derivar respecto de K e igualar a cero da K = P/(P + R). Si ambas varianzas son positivas, la estimación posterior también se obtiene promediando con pesos proporcionales a las precisiones, que son las inversas de las varianzas.",
    "$$P_{nuevo}=\\frac{PR}{P+R}$$",
    "Para dos mediciones independientes de la misma fecha, la segunda toma como punto de partida el resultado de la primera. No vuelvas a añadir Q entre publicaciones del mismo estado, salvo que haya transcurrido un paso del modelo. Con errores correlacionados, incorpora la covarianza o utiliza la parte de la segunda señal que la primera no anticipa.",
    "Filtrar utiliza información disponible hasta una fecha. Suavizar permite que observaciones posteriores revisen estados anteriores. Evaluar una decisión histórica con un nivel suavizado usando toda la muestra introduce información futura."
  ],
  aplicacion:"Dos organismos informan del mismo trimestre",
  analisis:[
    ["Actualiza con el primer dato","Con m = 100, P = 4 y una señal de 106 con R = 8, la ganancia es 1/3. El estado pasa a 102 y la nueva varianza es 8/3."],
    ["Incorpora la segunda medición","La siguiente señal independiente es 99 y su varianza 4. La ganancia condicional es 0,4. El nivel baja a 102 + 0,4 × (99 − 102) = 100,8 y la varianza queda en 1,6."],
    ["Invierte el orden","El primer ajuste con 99 daría 99,5 y varianza 2. Al llegar 106 la ganancia es 0,2 y se recupera 100,8. Cuando la información es independiente, el orden cambia las contribuciones secuenciales, pero conserva el resultado conjunto."],
    ["Revisa las fuentes","Si ambas oficinas explotan el mismo registro, la independencia puede ser inverosímil. Dos copias exactas de una cifra contienen una sola señal. Usarlas como independientes reduciría artificialmente la varianza."]
  ],
  casos:[[106,8,99,4],[96,4,104,4],[103,2,100,8]].map(([x,r,y,s],i)=>{
    const p=1/(.25+1/r+1/s),m=p*(25+x/r+y/s);
    return {nombre:["Dos fuentes","Simetría","Primera más precisa"][i],
      enunciado:`El nivel previo es 100 con varianza 4. Se publican ${x} y ${y} para el mismo periodo con errores independientes de varianzas ${r} y ${s}. Calcula el nivel y la varianza tras ambas mediciones.`,
      campos:[["Nivel actualizado",m,"Pondera los tres niveles por sus precisiones y normaliza."],["Varianza posterior",p,"Invierte la suma de las tres precisiones."]],
      pista:"La estimación previa también aporta información. Sus unidades de precisión son 1/4.",
      solucion:[`La precisión total es 1/4 + 1/${r} + 1/${s}. Multiplica la varianza resultante por 100/4 + ${x}/${r} + ${y}/${s}.`,"La incertidumbre disminuye incluso si las noticias se compensan y el nivel final apenas cambia."]};
  }),
  preguntas:[
    ["¿Cuándo deja una observación sin cambios la media filtrada y, aun así, reduce la varianza?","Cuando coincide con la predicción y aporta información independiente de precisión positiva. La sorpresa vale cero, pero la precisión aumenta."],
    ["¿Cómo actuarías si un mes no llega el indicador?","Avanzaría el estado y su varianza según la transición sin corregir con una observación ficticia. Si faltase solo una serie, actualizaría con las restantes."]
  ],
  test:[
    ["Con varianza previa 6 y ruido de varianza 2, ¿cuál es la ganancia para una medición directa?",3,["0,25","Intercambia las varianzas."],["3 unidades","Divide por el ruido en vez de por la suma."],["1,50","Es la varianza posterior."],["0,75","6/8 = 0,75."]],
    ["¿Qué estimación de marzo podría incorporar datos de junio?",1,["La predicción hecha en febrero","Junio todavía era futuro."],["La suavizada en junio","Usa observaciones posteriores."],["La filtrada al cierre de marzo","Se limita a lo conocido entonces."],["La primera publicación de marzo por definición","No dispone de observaciones futuras."]]
  ]
},
{
  titulo:"Extraer una señal común con indicadores incompletos",
  objetivo:"Estimar un factor a partir de señales de precisión desigual y cuantificar qué se pierde cuando falta una publicación.",
  modelo:[
    "Para cada indicador estandarizado x, separa una parte común λf y una perturbación específica. La carga λ describe la sensibilidad a un factor cuya dinámica puede seguir un proceso autorregresivo. Una señal compartida puede reflejar actividad económica o un efecto de medición común.",
    "$$x_{it}=\\lambda_i f_t+e_{it},\\quad f_t=\\rho f_{t-1}+v_t$$",
    "Multiplicar el factor por una constante no nula y dividir todas las cargas por la misma constante mantiene las predicciones. Se fija una escala y un signo, por ejemplo una carga positiva de referencia. Con varios factores aparecen además rotaciones que requieren restricciones para darles una lectura económica.",
    "Con cargas conocidas y errores específicos independientes de varianzas R, minimizar la suma de residuos cuadrados divididos por R produce la estimación transversal siguiente. Si no se conoce todavía un indicador, se excluye su término en ambas sumas.",
    "$$f=\\frac{\\sum_i\\lambda_i x_i/R_i}{\\sum_i\\lambda_i^2/R_i}$$",
    "La ecuación utiliza solo la foto transversal. Para incorporar la predicción dinámica previa de media m y varianza P, añade m/P al numerador y 1/P al denominador. Estandariza con medias y dispersiones calculadas en la muestra disponible en cada fecha."
  ],
  aplicacion:"Industria y servicios llegan en días distintos",
  analisis:[
    ["Calcula por separado","Con cargas 1 y 0,5, varianzas 1 y 0,25 y observaciones 1,2 y 0,2, la primera señal implica f = 1,2 y la segunda implica f = 0,4. Ambas aportan igual precisión sobre f porque λ²/R = 1."],
    ["Combina","El numerador suma 1,2 + 0,4 y el denominador 1 + 1. La estimación transversal es 0,8. El promedio directo de observaciones daría 0,7 y mezclaría dos escalas."],
    ["Usa la historia","Con predicción previa 0,5 y varianza 0,5 se añaden 1 al numerador y 2 al denominador. El factor actualizado es 2,6/4 = 0,65. La varianza de error pasa de 0,5 a 0,25."],
    ["Audita la señal","Si industria y consumo eléctrico comparten una corrección de calendario deficiente, sus errores específicos pueden correlacionarse. Retira por turnos las series más redundantes y compara el factor y su precisión."]
  ],
  casos:[[1.2,.2,.25],[.8,-.4,1],[-1,.5,.5]].map(([x,y,r],i)=>{
    const u=x+.5*y/r,v=1+.25/r;
    return {nombre:["Señales positivas","Divergencia","Cambio de signo"][i],negativos:true,
      enunciado:`Observas ${fmt(x)} y ${fmt(y)}. Las cargas son 1 y 0,5 y las varianzas específicas independientes son 1 y ${fmt(r)}. Calcula el factor transversal y después incorpora una estimación previa de 0,5 con varianza 0,5.`,
      campos:[["Factor transversal",u/v,"Las cargas entran al cuadrado solo en el denominador."],["Factor con información previa",(u+1)/(v+2),"Añade una unidad al numerador y dos al denominador."]],
      pista:"Calcula los productos carga por dato y divide cada uno por su varianza específica.",
      solucion:[`La información contemporánea aporta numerador ${fmt(u)} y denominador ${fmt(v)}. La anterior incorpora 0,5/0,5 y 1/0,5, respectivamente.`,"El factor con historia queda entre la estimación transversal y la previa porque ambas precisiones son positivas."]};
  }),
  preguntas:[
    ["¿Por qué sustituir automáticamente una publicación ausente por cero es problemático?","Una observación estandarizada igual a cero afirma que el dato coincide con su media. Se le estaría asignando una precisión que la ausencia no aporta."],
    ["¿Puede un factor estimado con crecimiento industrial tener unidades de crecimiento del PIB?","Solo tras fijar una escala o estimar una ecuación de enlace con el PIB. La normalización habitual por sí sola no convierte el factor en una tasa de PIB."]
  ],
  test:[
    ["Una carga de 2 y varianza específica 4, ¿cuánta precisión aportan sobre un factor escalar?",0,["1","2²/4 = 1."],["0,5 unidades","Falta elevar la carga al cuadrado."],["4","Omite la varianza."],["8 unidades de precisión","La varianza divide en vez de multiplicar."]],
    ["Se cambia f por −2f. ¿Qué debe hacerse con la carga 0,8 para conservar la predicción?",2,["Convertirla en −1,6","Multiplica las dos escalas."],["Dejarla en 0,8","Cambiaría la señal predicha."],["Pasarla a −0,4","El producto se conserva."],["Convertirla en 0,4","Se invertiría el signo de la señal."]]
  ]
},
{
  titulo:"La frecuencia del indicador y el calendario de difusión",
  objetivo:"Normalizar una función de pesos mensuales y reconstruir una previsión cuando todavía falta el último dato.",
  modelo:[
    "Una regresión MIDAS conecta una variable de baja frecuencia con retardos de indicadores más frecuentes. Define j = 0 como el último mes del trimestre objetivo, aunque aún no esté publicado. Así el significado del coeficiente se mantiene entre fechas de previsión.",
    "Una parametrización exponencial cuadrática normaliza cada peso por la suma de las exponenciales. Para tres meses basta con calcular tres puntuaciones y dividir cada una por el total. La suma resultante es uno.",
    "$$w_j=\\frac{\\exp(aj+bj^2)}{\\sum_{k=0}^2\\exp(ak+bk^2)}$$",
    "El parámetro b permite curvatura. Si a y b son cero, todos pesan igual. La normalización separa el reparto temporal del efecto de escala que multiplica la suma. Con pesos positivos y una sola pendiente se impone el mismo signo a todos los retardos, lo que puede ser restrictivo.",
    "Si falta el último mes, puedes predecirlo con una ecuación auxiliar, estimar directamente un modelo para ese calendario o usar una representación en espacio de estados. Renormalizar solo los meses publicados cambia el predictor. Para comparar alternativas, reestima y evalúa cada una en las mismas fechas.",
    "Una tasa trimestral de un flujo se construye a partir de totales trimestrales comparables. Los pesos predictivos de un modelo MIDAS no son una regla contable para sumar tasas mensuales."
  ],
  aplicacion:"El último mes llega después del cierre",
  analisis:[
    ["Obtén los pesos","Con b = 0 y a = ln(0,5), las puntuaciones de reciente a antiguo son 1, 0,5 y 0,25. Al normalizar se obtienen 4/7, 2/7 y 1/7."],
    ["Estima antes del dato","El último mes se prevé en 2 y los dos anteriores valen 1 y 0. La suma ponderada es 10/7. Si la constante es 0,2 y la pendiente 0,35, la previsión es 0,70 %."],
    ["Actualiza","El último mes se publica en 3. La sorpresa de una unidad entra con 0,35 × 4/7 = 0,20. La nueva previsión alcanza el 0,90 %. Esta atribución mantiene los parámetros fijos."],
    ["Separa las revisiones","Si el mes intermedio se revisa de 1 a 0,5, resta 0,35 × 2/7 × 0,5 = 0,05 puntos. La estimación queda en 0,85 %. Registra cada contribución para explicar el cambio total."]
  ],
  casos:[[3,1],[1,.5],[2,2]].map(([x,y],i)=>({
    nombre:["Dato fuerte","Revisión a la baja","Mes previo revisado"][i],negativos:true,
    enunciado:`La previsión original era 0,70 % con meses (2, 1, 0), de más reciente a más antiguo. Ahora son (${x}, ${fmt(y)}, 0). Usa pesos (4, 2, 1)/7, constante 0,2 y pendiente 0,35.`,
    campos:[["Aportación del último mes (puntos)",.2*(x-2),"Aplica 0,35 × 4/7 a su sorpresa."],["Previsión final (%)",.2+.2*x+.1*y,"Incorpora también la revisión del segundo mes."]],
    pista:"Cada unidad de cambio en el mes intermedio mueve la previsión 0,1 puntos.",
    solucion:[`La contribución del nuevo dato se calcula como 0,2 × (${x} − 2). La revisión previa aporta ${fmt(.1*(y-1))} puntos.`,"Suma ambas contribuciones al 0,70 % de partida. La fecha de la nueva publicación puede coincidir con revisiones anteriores."]
  })),
  preguntas:[
    ["¿Qué problema tiene ordenar los retardos solo por la última fecha disponible?","Cuando cambia el calendario, el mismo peso podría recaer en meses distintos del trimestre. Hay que documentar cómo se alinea el indicador con el objetivo."],
    ["¿Cómo recogerías una respuesta de signo distinto en dos meses?","Estimaría coeficientes mensuales libres o una función de retardos que permita cambio de signo y compararía fuera de muestra."]
  ],
  test:[
    ["Las puntuaciones de tres retardos son 4, 2 y 2. ¿Cuánto pesa el primero tras normalizar?",3,["4 unidades","Falta dividir por el total."],["Un tercio","Impone igualdad."],["Dos tercios","Excluye un retardo."],["50 %","4/8 = 0,5."]],
    ["Se revisa un indicador en −2 unidades. Su peso es 0,25 y la pendiente −0,4. ¿Qué aporta?",1,["−0,2 puntos","El producto de dos negativos es positivo."],["+0,2 puntos","−2 × 0,25 × (−0,4)."],["+0,8 puntos porcentuales","Omite el peso."],["−0,5 unidades de previsión","Falta aplicar la pendiente."]]
  ]
},
{
  titulo:"Regularización y distribución predictiva",
  objetivo:"Medir la contracción de coeficientes y separar la incertidumbre de los parámetros del ruido de una nueva observación.",
  modelo:[
    "Con K variables y p retardos, un VAR con constante estima Kp + 1 parámetros por ecuación. Cuando hay pocas observaciones, muchos ajustes reproducen bien la muestra y generan pronósticos inestables. Una distribución previa puede concentrar los coeficientes menos plausibles alrededor de un valor de referencia.",
    "En una especificación de tipo Minnesota, el primer retardo propio de una variable persistente en niveles suele centrarse cerca de uno. Para tasas estacionarias puede ser preferible centrarlo en cero. Los retardos largos suelen recibir menor varianza previa. Documenta el tratamiento de escala y persistencia de cada variable.",
    "Considera un coeficiente con previa de media m y varianza V. La estimación de la muestra es b y su varianza conocida es S. Bajo normalidad, el peso que recibe el dato es V dividido por la suma de V y S.",
    "$$m_1=m+\\frac{V}{V+S}(b-m),\\quad V_1=\\frac{VS}{V+S}$$",
    "Para una nueva observación y = xβ + ε, con x conocido y ruido independiente de varianza R, la varianza predictiva es x²V₁ + R. En un sistema dinámico con varios pasos, simula parámetros y perturbaciones para propagar también la incertidumbre de los futuros regresores."
  ],
  aplicacion:"La misma muestra bajo dos creencias iniciales",
  analisis:[
    ["Fija una escala","Supón b = 0,6 y S = 0,09. Una previa centrada en cero con V = 0,04 da una media posterior 0,1846. Ampliar V a 0,36 eleva el peso de la muestra al 80 % y la media a 0,48."],
    ["Calcula la dispersión","En el segundo escenario V₁ = 0,072. Para x = 2, el predictor medio es 0,96 y la varianza de la media condicional es 4 × 0,072 = 0,288."],
    ["Predice una observación","Si R = 0,25, la varianza predictiva asciende a 0,538. Bajo el supuesto normal, un intervalo predictivo central del 95 % es aproximadamente de −0,48 a 2,40."],
    ["Compara sin anticipar","Elige la intensidad de contracción en ventanas históricas anteriores al tramo de evaluación. Si eliges la previa que minimiza el error en el mismo tramo que publicas como prueba, estarás aprovechando dos veces los mismos resultados."]
  ],
  casos:[[0,.04],[0,.36],[1,.09]].map(([m,v],i)=>{
    const peso=v/(v+.09);
    return {nombre:["Previa estrecha","Previa amplia","Persistencia"][i],
      enunciado:`La previa tiene media ${m} y varianza ${fmt(v)}. La muestra estima b = 0,6 con varianza 0,09. Para una nueva observación y = 2β + ε, la varianza de ε es 0,25. Calcula la media del coeficiente y la desviación predictiva de y.`,
      campos:[["Media posterior de β",m+peso*(.6-m),"El peso del dato es V/(V + 0,09)."],["Desviación predictiva",Math.sqrt(.25+4*peso*.09),"Suma las varianzas de parámetro y ruido antes de extraer la raíz."]],
      pista:"La varianza posterior de β es la varianza muestral multiplicada por el peso del dato.",
      solucion:[`La muestra recibe un peso de ${fmt(peso,4)}. La varianza posterior del coeficiente es ${fmt(.09*peso,5)}.`,"Multiplica esa varianza por cuatro y suma 0,25. La raíz de la suma mide la incertidumbre de una observación nueva."]
    };
  }),
  preguntas:[
    ["¿Por qué puede ser inadecuado centrar todos los primeros retardos propios en uno?","Una tasa estacionaria y una variable persistente en niveles no tienen la misma dinámica de referencia. La previa debe ser coherente con la transformación elegida."],
    ["¿Qué incertidumbre omites si solo simulas choques con los coeficientes fijados en su media?","Se pierde la variación de las trayectorias que resulta de desconocer los parámetros. A varios pasos, el efecto puede ser no lineal."]
  ],
  test:[
    ["Si las varianzas de la previa y de la estimación muestral son iguales, ¿qué peso recibe cada media bajo el modelo normal escalar?",0,["La mitad","Las precisiones coinciden."],["Todo el peso para la muestra","La previa sigue siendo informativa."],["Depende solo del signo de b","El peso depende de varianzas."],["El doble para la previa","No hay diferencia de precisión."]],
    ["Una ecuación tiene siete variables con cuatro retardos y una constante. ¿Cuántos parámetros de media tiene?",2,["28 coeficientes","Falta la constante."],["203 parámetros","Cuenta las siete ecuaciones."],["29","7 × 4 + 1."],["12 coeficientes de media","Los retardos se multiplican por el número de variables."]]
  ]
},
{
  titulo:"La fecha de publicación forma parte de cada dato",
  objetivo:"Reconstruir una previsión con la información disponible, separar sorpresa y revisión y comparar dos publicaciones del PIB español.",
  modelo:[
    "El trimestre de referencia y la fecha en que se conoce una cifra son dos índices distintos. En una tabla histórica de publicaciones, cada columna conserva lo que se sabía en una fecha. El extremo incompleto aparece porque cada serie llega con un retraso propio.",
    "Para estimar el PIB del trimestre recién terminado antes del avance, fija un día de corte. Conserva solo las observaciones publicadas entonces. En particular, el segundo mes del IPI puede estar disponible cuando todavía no se ha difundido el tercero. Calcular medias, factores o parámetros con periodos posteriores también filtraría información futura.",
    "En una actualización lineal, la noticia es la diferencia entre lo que se publica y lo que se esperaba. El peso es la covarianza condicional del objetivo y la nueva señal dividida por la varianza condicional de la señal. Todas las magnitudes están condicionadas al conjunto de información previo.",
    "$$m_1=m_0+\\frac{Cov(y,x)}{Var(x)}(x-E[x])$$",
    "Si se publican dos series relacionadas, los pesos conjuntos tienen en cuenta su covarianza. Sumar dos actualizaciones calculadas por separado respecto al mismo punto de partida puede duplicar información. El reparto por orden de entrada puede cambiar incluso si la estimación conjunta es la misma.",
    "Para explicar una revisión del pronóstico, congela primero el modelo y sustituye los valores antiguos revisados. Añade después las nuevas observaciones y finalmente reestima parámetros. El cambio total se conserva. Documenta el orden porque en modelos no lineales cada componente depende del recorrido."
  ],
  aplicacion:"Cómo explicar un cambio en el cuadro de coyuntura",
  analisis:[
    ["Reproduce el cierre anterior","La estimación del PIB era 0,50 %. Con los parámetros originales y las series históricas revisadas pasa a 0,54 %. La sustitución de información previa aporta +0,04 puntos."],
    ["Aísla la noticia","El indicador nuevo sorprende en −0,6 puntos y su peso condicional es 0,15. La aportación es −0,09 y el pronóstico cae a 0,45 %. El nivel observado del indicador por sí solo no da el signo de su noticia."],
    ["Reestima","Al volver a ajustar el modelo obtienes 0,47 %. La reestimación aporta +0,02. La suma +0,04 − 0,09 + 0,02 explica la bajada total de 0,03 puntos."],
    ["Cambia de referencia","Con una previsión fija, el error frente a la publicación posterior equivale al error frente al avance más la revisión oficial. Esta igualdad usa el convenio observado menos previsto. Es distinta de la descomposición del cambio del pronóstico anterior."]
  ],
  casos:[0,1,6].map(i=>{
    const f=origenes[i];
    return {nombre:f.periodo,negativos:true,
      enunciado:`España · ${f.periodo}. La previsión combinada de aula fue ${fmt(f.combinada,5)} %. El avance del INE fue ${fmt(f.avance,1)} % y la siguiente publicación, ${fmt(f.posterior,1)} %. Calcula los errores como observado menos previsto.`,
      campos:[["Error frente al avance (puntos)",f.avance-f.combinada,"Resta la previsión al primer dato."],["Error frente al segundo dato (puntos)",f.posterior-f.combinada,"Conserva la previsión original y cambia solo el dato de comparación."]],
      pista:"La diferencia entre tus dos respuestas debe coincidir con la revisión de la tasa publicada.",
      solucion:[`La revisión del INE es ${fmt(f.posterior-f.avance,1)} puntos. La previsión se calculó cuando había ${f.n} avances anteriores disponibles.`,"Si cambia la precisión medida después de la revisión, el modelo sigue siendo el mismo. Es la referencia de evaluación la que se ha actualizado."]};
  }),
  proyecto,fuentes:fuentesPIB,
  preguntas:[
    ["¿Por qué puede haber información futura incluso cuando has eliminado las filas posteriores al origen?","Una serie descargada hoy puede incluir revisiones de periodos anteriores o ajustes estacionales recalculados con observaciones posteriores. Se necesitan las ediciones históricas."],
    ["¿Qué guardarías para reproducir una nota de previsión publicada ayer?","Las fechas y versiones de las fuentes, los datos utilizados, las transformaciones y su muestra de ajuste, el código, los parámetros, la hora de corte y las salidas sin redondear."]
  ],
  test:[
    ["Un avance de 0,4 % pasa a 0,7 %. Para una predicción congelada, ¿cómo cambia el error observado menos previsto?",2,["Baja 0,3 puntos","Invierte el signo del error."],["Depende de la predicción original","Se cancela al restar."],["Sube 0,3 puntos","La referencia aumenta en 0,3."],["Aumenta el error absoluto necesariamente","Dependerá de la posición del pronóstico."]],
    ["El IPI publicado es exactamente el esperado y no cambia ninguna otra cifra ni parámetro. ¿Cuánto cambia la media en una actualización lineal?",0,["Cero","La innovación es nula."],["El valor observado por su peso","Falta descontar lo anticipado."],["La varianza del indicador","La varianza afecta a la ganancia."],["Un punto por publicación","El calendario no fija la magnitud."]]
  ]
},
{
  titulo:"Combinar modelos sin elegir los pesos con el futuro",
  objetivo:"Derivar el peso de mínima varianza, entender cuándo la combinación aporta información y evaluar errores con origen móvil.",
  modelo:[
    "Combina A y B con peso w para A y 1 − w para B. Si los errores se definen como observado menos previsto, el error combinado tiene los mismos pesos. Cuando ambos errores tienen media cero, minimizar el error cuadrático esperado equivale a minimizar su varianza.",
    "$$V(w)=w^2V_A+(1-w)^2V_B+2w(1-w)C$$",
    "Aquí C es la covarianza de los errores. Deriva la expresión, iguala a cero y agrupa los términos en w. Si los errores difieren con varianza positiva, se obtiene un mínimo único.",
    "$$w=\\frac{V_B-C}{V_A+V_B-2C}$$",
    "Si se exigen pesos convexos, restringe el resultado al intervalo entre cero y uno. Si los errores coinciden siempre, cualquier reparto da el mismo resultado. Con sesgo, el criterio cuadrático debe incorporar las medias. Se pueden usar segundos momentos sin centrar en lugar de las varianzas y la covarianza.",
    "Estimar los pesos con toda la muestra de prueba convierte la evaluación en ajuste. Reserva un periodo anterior para calibrar o actualiza los pesos usando solo errores ya observados en cada fecha. Compara siempre con la media simple y una referencia sencilla.",
    "El error medio informa de dirección. El MAE promedia errores absolutos y el RMSE es la raíz del promedio de cuadrados. Para tasas próximas a cero, dividir el error por el dato observado vuelve inestable el error porcentual. Usa puntos porcentuales y declara la edición elegida."
  ],
  aplicacion:"Cuándo ayuda una previsión menos precisa",
  analisis:[
    ["Calcula los pesos teóricos","Supón varianzas 1 y 4 y covarianza 0. El peso de A es 4/5. La varianza combinada es 0,8² × 1 + 0,2² × 4 = 0,8. B mejora el resultado aunque individualmente sea más variable."],
    ["Cambia la dependencia","Con covarianza 1,5, el óptimo sin restricciones sería 2,5/2 = 1,25. Si se prohíben pesos negativos, elige solo A. La diferencia procede de la correlación de los fallos."],
    ["Diseña la prueba","Para una previsión a dos trimestres, verifica que el objetivo usado para entrenar cada peso ya estaba publicado. Los errores consecutivos pueden compartir innovaciones. Las comparaciones estadísticas deben reconocer esa dependencia."],
    ["Interpreta el proyecto anterior","En 23.11 la combinación simple se fijó antes de comparar los siete errores. Escoger ahora el peso que mejor reproduzca esos siete datos daría una medida optimista. Conserva un tramo nuevo para comprobar la regla elegida."]
  ],
  casos:[["avance",3],["avance",7],["posterior",7]].map(([k,n],i)=>{
    const errores=origenes.slice(0,n).map(f=>f[k]-f.combinada);
    const suma=errores.reduce((a,x)=>a+Math.abs(x),0),cuad=errores.reduce((a,x)=>a+x*x,0);
    return {nombre:["Tres avances","Siete avances","Segunda edición"][i],
      enunciado:`El modelo combinado de 23.11 tiene estos errores en puntos frente a ${k==="avance"?"los avances":"las segundas publicaciones"} del INE, desde 2025T1 en orden cronológico. ${errores.map(x=>fmt(x,5)).join(" · ")}. Calcula las dos medidas de precisión.`,
      campos:[["MAE (puntos)",suma/n,"Suma magnitudes antes de dividir por el número de errores."],["RMSE (puntos)",Math.sqrt(cuad/n),"Extrae la raíz después de promediar los cuadrados."]],
      pista:"Ambas medidas son no negativas. La raíz de la media de cuadrados nunca queda por debajo de la media de magnitudes.",
      solucion:[`La suma de magnitudes es ${fmt(suma,5)} y la de cuadrados ${fmt(cuad,6)}. Divide cada una entre ${n} y aplica la raíz a la segunda.`,"Estos errores proceden de previsiones calculadas con una muestra creciente. Para comparar modelos conserva las mismas fechas y el mismo objetivo."]};
  }),
  preguntas:[
    ["¿Cuándo una previsión menos precisa puede aportar valor al combinarla?","Cuando sus fallos compensan los del otro modelo lo suficiente para reducir la pérdida conjunta. Importa el producto cruzado de los errores."],
    ["¿Qué diferencia hay entre una ventana móvil de longitud fija y una expansiva?","La primera descarta observaciones antiguas al incorporar otras nuevas. La segunda conserva toda la historia disponible. La elección equilibra precisión de estimación y adaptación a rupturas."]
  ],
  test:[
    ["Con errores centrados de varianzas 2 y 6 y covarianza cero, ¿cuál es el peso óptimo del primer modelo?",1,["25 %","Es el peso del segundo."],["75 %","6/(2 + 6) = 0,75."],["50 % en ambos modelos","Las precisiones difieren."],["100 % del primero","La diversificación reduce la varianza."]],
    ["Dos previsiones tienen exactamente los mismos errores en cada fecha. ¿Qué ocurre si se promedian?",3,["Se reduce el MAE a la mitad","Los errores no se compensan."],["Desaparece el sesgo medio","Se conserva el mismo sesgo."],["El RMSE cae siempre","No hay diversificación."],["El error se conserva","Cada par de valores es idéntico."]]
  ]
}
];
