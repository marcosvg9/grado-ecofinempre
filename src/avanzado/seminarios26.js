import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes26} from "./proyecto26.js";

export default [
{
  titulo:"El coste de imponer una banda de inversión",
  objetivo:"Derivar la pérdida de eficiencia por restringir el peso de un activo y distinguirla de la incertidumbre de estimación.",
  modelo:[
    "Al expandir la varianza de dos activos con inversión total se obtiene una cuadrática en el peso w del primero. Escribe D = V₁ + V₂ − 2C, la varianza de la diferencia entre rendimientos. Si D es positiva, el mínimo libre se alcanza en w* = (V₂ − C)/D.",
    "Completar el cuadrado da V(w) = V(w*) + D(w − w*)². La varianza adicional depende del cuadrado de la distancia al óptimo. En un intervalo cerrado basta elegir el punto más cercano. Si D es cero las rentabilidades difieren a lo sumo en una constante y todos los pesos tienen la misma varianza.",
    "Cuando D es pequeña, dividir por ella puede producir pesos muy sensibles a errores en las covarianzas. Una restricción puede empeorar el mínimo estimado y mejorar el riesgo realizado al contener posiciones extremas. Evalúa el efecto en datos posteriores y con costes de ajuste."
  ],
  aplicacion:"Mandato con límite del 40 %",
  analisis:[
    ["Obtén el óptimo","Con varianzas 4 y 9 y covarianza 1 en puntos porcentuales cuadrados, D = 11 y w* = 8/11."],
    ["Aplica la banda","El peso máximo de 0,40 obliga a invertir 0,60 en el segundo activo. La varianza resultante es 0,64 + 3,24 + 0,48 = 4,36."],
    ["Mide el sacrificio","El mínimo libre es 35/11. La diferencia de 1,1782 unidades de varianza coincide con 11 × (0,40 − 8/11)². Para comparar volatilidades resta las raíces de las dos varianzas."]
  ],
  casos:taller(["Tope estricto","Óptimo admisible","Suelo elevado"],[[0,40],[20,80],[90,100]],(a,b)=>{
    const w=Math.min(b,Math.max(a,70));
    return [`Dos activos incorrelacionados tienen varianzas 3 y 7 en puntos porcentuales cuadrados. El primer peso debe estar entre ${a} % y ${b} %. Calcula el peso óptimo permitido y el aumento de varianza frente al mínimo libre.`,
      ["Primer peso (%)",w,"El mínimo libre es 7 dividido por la suma de varianzas."],["Aumento de varianza (pp²)",10*(w/100-.7)**2,"Multiplica la distancia al cuadrado en tanto por uno por diez."],
      "Proyecta el 70 % sobre la banda antes de calcular el coste.",
      `El punto de la banda más cercano al óptimo es ${w} %. La distancia en tanto por uno vale ${fmt(Math.abs(w-70)/100)}.`,
      "El exceso se suma a la varianza mínima de 2,1. Sumarlo a la volatilidad mezclaría unidades."];
  }),
  preguntas:[
    ["¿Cuándo deja de ser único el mínimo de dos activos con inversión total?","Si la varianza de su diferencia es cero, la volatilidad es independiente de los pesos."],
    ["¿Qué comprobarías si dos estimaciones dan pesos muy distintos y riesgos casi iguales?","Examinaría la curvatura D y la incertidumbre de la covarianza. Una función casi plana admite soluciones cercanas en riesgo."]
  ],
  test:[
    ["Con D constante y positiva, si se duplica la distancia al óptimo, el exceso de varianza…",2,["Se duplica","La penalización es cuadrática."],["Se mantiene fijo","Aumenta la distancia."],["Se cuadruplica","El cuadrado de dos es cuatro."],["Se reduce a la mitad","Se ha alejado del mínimo."]],
    ["El óptimo libre es −0,2 y la banda permitida es de 0,1 a 0,6. ¿Qué peso minimiza la varianza con D positiva?",0,["0,1","Es el borde más cercano."],["0","Está fuera de la banda."],["0,6","Es el extremo más alejado."],["−0,2","Incumple la restricción."]]
  ]
},
{
  titulo:"Riesgo marginal de un intercambio autofinanciado",
  objetivo:"Separar contribución al nivel de riesgo y cambio marginal al sustituir un activo por otro.",
  modelo:[
    "Llama mᵢ a la covarianza del activo i con la cartera dividida por la volatilidad de la cartera. Esta derivada supone que las demás exposiciones quedan fijas. El producto wᵢmᵢ es su contribución de Euler y la suma recupera la volatilidad.",
    "Comprar δ del activo A financiándolo con una venta igual de B conserva el presupuesto. La variación de primer orden es δ(mA − mB). En el mínimo de varianza interior con única restricción presupuestaria, ambas derivadas coinciden aunque las contribuciones totales difieran.",
    "Para cuantificar el error lineal, la nueva varianza es la anterior más 2δσ(mA − mB) y el término δ² por la varianza de la diferencia de rendimientos. Este último explica por qué un intercambio finito puede elevar el riesgo incluso cuando el efecto marginal es cero."
  ],
  aplicacion:"Un activo con contribución negativa",
  analisis:[
    ["Suma los componentes","Con pesos de 25 % y 75 % y riesgos marginales de −2 y 6 puntos, las aportaciones son −0,5 y 4,5. La volatilidad total es 4 puntos."],
    ["Reasigna capital","Transferir un punto de peso de B hacia A cambia la volatilidad en aproximadamente 0,01 × (−2 − 6) = −0,08 puntos."],
    ["Revisa el signo","Una posición larga puede contribuir negativamente si su covarianza con la cartera es negativa. Recalcula la matriz y los pesos después del intercambio."]
  ],
  casos:taller(["Diversificador","Marginales iguales","Mayor exposición"],[[-2,6],[4,4],[10,2]],(a,b)=>[
    `Los pesos de A y B son 25 % y 75 %. Sus volatilidades marginales son ${a} y ${b} puntos. Calcula la volatilidad inicial y su variación aproximada al trasladar 5 puntos de peso desde B hacia A.`,
    ["Volatilidad inicial (%)",.25*a+.75*b,"Suma las derivadas multiplicadas por sus pesos."],["Cambio lineal (pp)",.05*(a-b),"Multiplica la diferencia de marginales por 0,05."],
    "El peso comprado se financia vendiendo la misma cantidad del otro activo.",
    `Las contribuciones iniciales son ${fmt(a/4)} y ${fmt(3*b/4)} puntos. La pendiente del intercambio es ${a-b}.`,
    "El cambio lineal es una aproximación local. Para el cambio exacto necesitas además la varianza de A menos B."
  ]),
  preguntas:[
    ["¿Por qué contribuciones iguales no implican mínimo de varianza?","Igualar productos de peso por derivada no equivale a igualar las propias derivadas salvo casos particulares."],
    ["¿Cuándo puede sumar más de 100 % el reparto entre los componentes positivos?","Cuando otros componentes aportan riesgo negativo y compensan el exceso."]
  ],
  test:[
    ["¿Qué igualdad caracteriza un óptimo interior de mínima volatilidad positiva con presupuesto fijo?",1,["Pesos idénticos","Las varianzas pueden diferir."],["Marginales iguales","Un intercambio no mejora a primer orden."],["Covarianzas entre activos nulas","La correlación puede ser positiva."],["Contribuciones iguales","Es otro criterio."]],
    ["Si un activo largo tiene covarianza negativa con la cartera, su contribución de Euler es…",3,["Positiva por ser largo","Importa la covarianza."],["Siempre nula","El peso es positivo."],["Igual a su volatilidad propia","Falta la dependencia."],["Negativa","El denominador es positivo."]]
  ]
},
{
  titulo:"Una cola que corta una observación",
  objetivo:"Integrar la cola de la distribución empírica cuando su tamaño no es entero.",
  modelo:[
    "Ordena las pérdidas de mayor a menor y mide la masa de cola en observaciones como h = n(1 − c). Escribe h = k + r, con k su parte entera y r entre cero y uno sin incluir uno. Cada observación tiene probabilidad 1/n.",
    "La integral de cuantiles que define el ES toma las k peores pérdidas completas y una fracción r de la siguiente. Divide esa suma por h. El VaR de tipo 1 es la pérdida en posición k + 1 contando desde la peor, también cuando r es cero y 0 < c < 1.",
    "Con empates, elegir todas las observaciones mayores o iguales al VaR puede incluir masa excesiva. Elegir solo las estrictamente mayores puede dejar poca o ninguna masa. Reparte exactamente la fracción que falta al precio del umbral. Si h es menor que uno, el ES se reduce al máximo observado."
  ],
  aplicacion:"Una muestra de 50 sesiones al 95 %",
  analisis:[
    ["Determina la masa","La cola pesa 2,5 observaciones. Las tres pérdidas mayores son 12, 8 y 6 miles de euros."],
    ["Integra el último tramo","El VaR es 6 y el ES es (12 + 8 + 0,5 × 6)/2,5 = 9,2."],
    ["Evalúa el atajo","Promediar solo 12 y 8 da 10. Promediar las tres completas da 8,67. Ninguno representa la masa de 2,5 observaciones."]
  ],
  casos:taller(["Cola corta","Observación fraccionada","Frontera entera"],[[99],[95],[96]],c=>{
    const h=(100-c)/2,k=Math.floor(h),peores=[12,8,6];
    return [`Hay 50 pérdidas equiprobables. Las tres más altas son 12, 8 y 6 miles de euros. Calcula el VaR de tipo 1 y el ES al ${c} %.`,
      ["VaR (miles de euros)",peores[k],"Localiza la posición que sigue a la parte entera de la masa."],["ES (miles de euros)",(peores.slice(0,k).reduce((a,b)=>a+b,0)+(h-k)*peores[k])/h,"Incluye solo la fracción de umbral necesaria y divide por la masa total."],
      "Trabaja con la masa sin redondear a un número de días.",
      `La masa es ${fmt(h)}. Entran ${k} pérdidas completas y una fracción ${fmt(h-k)} de la siguiente, que vale ${peores[k]}.`,
      k===0?"El tramo integrado solo contiene el máximo. VaR y ES coinciden.":"Divide la suma ponderada por la masa de cola. El ES nunca queda por debajo del VaR."];
  }),
  preguntas:[
    ["¿Cómo influye repetir toda la muestra dos veces sobre el ES empírico?","No altera la distribución empírica. El peso de cada observación original se reparte entre dos copias."],
    ["¿Qué riesgo de interpretación aparece con menos de una observación de cola?","El máximo domina ambas medidas. La muestra no informa sobre la gravedad de pérdidas aún mayores."]
  ],
  test:[
    ["Con 250 observaciones al 99 %, ¿qué fracción de la tercera peor pérdida entra en el ES?",0,["La mitad","La masa es 2,5."],["La totalidad","Sobraría media observación."],["Ninguna","Faltaría media observación."],["La cuarta parte","La fracción es 0,5."]],
    ["¿Qué magnitud conserva la integración fraccionaria ante empates?",2,["El número de pérdidas estrictas","Depende de los empates."],["La media sin ponderar de todos los empates","Su masa puede ser excesiva."],["La probabilidad de cola","Suma exactamente 1 menos la confianza."],["El peor valor como única referencia","Solo domina en colas muy cortas."]]
  ]
},
{
  titulo:"Cobertura, transiciones y tamaño de ventana",
  objetivo:"Determinar si el historial de excepciones contiene señales de agrupamiento que el recuento total oculta.",
  modelo:[
    "Codifica una excepción con uno y el resto con cero. Cuenta las parejas consecutivas 00, 01, 10 y 11. En n días hay n − 1 transiciones. El estado del primer día condiciona el cálculo y el último carece de sucesor.",
    "La frecuencia tras un día normal es n₀₁/(n₀₀ + n₀₁) y tras una excepción es n₁₁/(n₁₀ + n₁₁). Si falta un estado de partida su tasa condicional queda sin estimar. Una diferencia grande invita a investigar persistencia, aunque unas pocas transiciones dan estimaciones muy inestables.",
    "El contraste de independencia de primer orden compara la verosimilitud de dos probabilidades condicionales con la de una probabilidad común estimada sobre las transiciones. Kupiec compara la frecuencia total con el nivel nominal. Conviene informar ambas dimensiones y el tamaño efectivo de la cola."
  ],
  aplicacion:"Dos secuencias con el mismo total",
  analisis:[
    ["Ordena los fallos","Compara 01110000 y 01010100. Ambas rutas contienen tres excepciones en ocho días."],
    ["Cuenta transiciones","La primera tiene dos pares 11 y un par 10. La segunda tiene cero pares 11 y tres pares 10. La frecuencia tras una excepción pasa de 2/3 a cero."],
    ["Diagnostica","El contraste de cobertura es idéntico. Examina episodios de volatilidad, calendario y ventana antes de atribuir la racha a un mecanismo concreto."]
  ],
  casos:taller(["Agrupadas","Dispersas","Misma tasa"],[[85,5,5,5],[80,10,10,0],[64,16,16,4]],(a,b,c,d)=>[
    `En 101 días se cuentan n₀₀ = ${a}, n₀₁ = ${b}, n₁₀ = ${c} y n₁₁ = ${d}. Calcula la probabilidad empírica de excepción siguiente según el estado previo.`,
    ["Tras día normal (%)",100*b/(a+b),"Divide los pares 01 entre todos los que empiezan en cero."],["Tras excepción (%)",100*d/(c+d),"Usa los pares 11 sobre los que empiezan en uno."],
    "Agrupa por el primer dígito de cada transición.",
    `Se parte de cero ${a+b} veces y de uno ${c+d} veces. Los numeradores respectivos son ${b} y ${d}.`,
    "Compara ambas tasas con cautela. El grupo que parte de una excepción suele tener menos observaciones."
  ]),
  preguntas:[
    ["¿Cómo puede afectar la última observación al cálculo de transiciones?","Puede ser el destino de un par y contribuir al recuento total, pero no inicia un par adicional."],
    ["¿Por qué el solapamiento de ventanas merece atención aun con pérdidas diarias distintas?","Los umbrales de días contiguos se estiman con muchas observaciones comunes y pueden compartir errores de estimación."]
  ],
  test:[
    ["Si una excepción solo aparece el último día, ¿cómo estimas la tasa tras excepción?",3,["Cero","No hay observaciones posteriores."],["Uno","El último día no tiene sucesor."],["La frecuencia nominal","Es un supuesto externo."],["Queda indefinida","El denominador es cero."]],
    ["¿Cuántas parejas consecutivas hay en 250 días sin huecos?",1,["250","El primero no tiene predecesor incluido."],["249","Cada día desde el segundo cierra un par."],["125","Las parejas se solapan."],["248","Solo se pierde una transición."]]
  ],
  proyecto,fuentes:fuentes26
},
{
  titulo:"De la varianza diaria al riesgo acumulado",
  objetivo:"Agregar previsiones condicionales de varianza y comprobar cuándo falla la regla de la raíz del tiempo.",
  modelo:[
    "Para un GARCH estacionario en covarianza con persistencia ρ = α + β inferior a uno, la varianza de largo plazo es v = ω/(1 − ρ). Si la primera previsión es h₁, la de la jornada j es v + ρ elevado a j − 1 por la desviación inicial h₁ − v.",
    "Para innovaciones con media condicional cero y sin covarianzas cruzadas, la varianza de la suma de H innovaciones es la suma de las H previsiones. La suma geométrica da Hv + (h₁ − v)(1 − ρᴴ)/(1 − ρ). Extrae la raíz después de sumar.",
    "Escalar la primera volatilidad por la raíz de H supone que todas las previsiones de varianza son iguales. Tras un shock con reversión a la media, puede sobrevalorar el riesgo acumulado. La suma se aplica a innovaciones aditivas, por ejemplo de rendimientos logarítmicos, y no resuelve por sí sola el cuantil multiperiodo."
  ],
  aplicacion:"Volatilidad tras una sorpresa",
  analisis:[
    ["Fija la dinámica","Con v = 4, ρ = 0,5 y h₁ = 16, las tres previsiones son 16, 10 y 7 puntos porcentuales cuadrados."],
    ["Agrega","La varianza acumulada es 33 y la desviación típica 5,74 puntos. La regla constante daría √48 = 6,93."],
    ["Comprueba el límite","Si h₁ coincide con v, el término transitorio desaparece. El escalado por raíz del horizonte resulta exacto para la desviación típica bajo los supuestos indicados."]
  ],
  casos:taller(["Shock alto","Equilibrio","Calma transitoria"],[[16],[4],[1]],h=>[
    `La varianza prevista para mañana es ${h} pp², la de largo plazo vale 4 y la persistencia es 0,5. Usa innovaciones aditivas incorrelacionadas y un horizonte de tres días.`,
    ["Varianza del tercer día (pp²)",4+.25*(h-4),"Aplica dos veces la persistencia a la brecha inicial."],["Volatilidad acumulada (%)",Math.sqrt(12+1.75*(h-4)),"Suma las tres varianzas antes de tomar la raíz."],
    "La primera previsión ya es el día uno.",
    `La segunda previsión es ${fmt(4+.5*(h-4))}. La suma de los tres días es ${fmt(12+1.75*(h-4))} pp².`,
    "Compara su raíz con la raíz de tres veces la primera varianza y explica el sentido de la diferencia."
  ]),
  preguntas:[
    ["¿Qué representa la semivida de una desviación de varianza con 0 < ρ < 1?","El número de pasos ln(0,5)/ln(ρ) que reduce a la mitad la desviación prevista respecto del nivel de largo plazo."],
    ["¿Por qué no se suman directamente las volatilidades diarias?","Con covarianzas nulas se suman las varianzas. Sumar desviaciones típicas supondría comovimiento positivo perfecto."]
  ],
  test:[
    ["Si ρ = 0,5, h₁ = 8 y v = 4, ¿cuál es la segunda previsión?",2,["Ocho","Eso mantendría la brecha."],["Cuatro","Aún queda la mitad de la brecha."],["Seis","Se suma la mitad de la brecha al nivel de largo plazo."],["Dos","Es la brecha prevista."]],
    ["¿Qué debe incorporarse al agregar rendimientos con autocovarianzas no nulas?",0,["Las covarianzas cruzadas","Entran dos veces por pareja."],["Solo el último retorno","Omitiría días anteriores."],["La media de las desviaciones","No recoge dependencia."],["La mayor volatilidad","No determina la suma."]]
  ]
},
{
  titulo:"Inducción hacia atrás y ejercicio anticipado",
  objetivo:"Valorar una opción de venta con dos periodos y localizar los nodos donde interesa ejercer antes del vencimiento.",
  modelo:[
    "Al vencimiento una opción de venta paga el máximo entre K − S y cero. En cada nodo anterior calcula primero la esperanza de los dos valores sucesores con pesos neutrales al riesgo y descuéntala por el factor seguro del periodo. Ese resultado es el valor de continuar.",
    "Para una opción europea conserva la continuación. Para una americana toma el máximo entre la continuación y el ejercicio inmediato. Retrocede usando los valores que ya incluyen la decisión óptima futura. Posponer la comparación hasta la raíz omite oportunidades intermedias.",
    "En un nodo donde ambos sucesores están dentro del dinero, la continuación europea a un paso sin dividendos es K/R − S. Con R mayor que uno, el ejercicio inmediato K − S vale más. La posibilidad de cobrar antes el precio de ejercicio tiene valor."
  ],
  aplicacion:"Una opción de venta a dos pasos",
  analisis:[
    ["Construye el árbol","Con S = K = 100, u = 1,2, d = 0,8 y R = 1,05, q = 0,625. Los pagos finales para 144, 96 y 64 son 0, 4 y 36."],
    ["Compara en cada nodo","En 120 la continuación vale 1,4286 y ejercer no paga. En 80 continuar vale (0,625 × 4 + 0,375 × 36)/1,05 = 15,2381 y ejercer paga 20."],
    ["Regresa a la raíz","Usando 20 en el nodo bajo, la opción americana vale aproximadamente 7,99. La europea usa 15,2381 y vale 6,29. La diferencia procede de la decisión tras la caída."]
  ],
  casos:taller(["Venta profunda","Cerca del ejercicio","Fuera del dinero"],[[80],[100],[120]],s=>{
    const alta=Math.max(100-1.2*s,0),baja=Math.max(100-.8*s,0),v=(.625*alta+.375*baja)/1.05;
    return [`Queda un paso. S = ${s} €, K = 100 €, u = 1,2, d = 0,8, R = 1,05 y q = 0,625. Sin dividendos, calcula la continuación y el valor de la opción americana de venta.`,
      ["Continuar (€)",v,"Pondera pagos finales y descuenta una vez."],["Valor americano (€)",Math.max(100-s,v),"Compara la continuación con el valor intrínseco actual."],
      "La subida utiliza q y la bajada su complemento.",
      `Los pagos futuros son ${alta} y ${baja}. El pago inmediato es ${Math.max(100-s,0)}. La media futura se divide por 1,05.`,
      v<100-s?"Conviene ejercer en este nodo del modelo.":"La continuación supera al ejercicio inmediato en este nodo."];
  }),
  preguntas:[
    ["¿Por qué la prima americana no puede ser menor que la europea equivalente?","El conjunto de decisiones incluye esperar hasta vencimiento, reproduciendo la regla europea."],
    ["¿Qué ocurre con la réplica cuando se ejerce antes?","La posición debe liquidarse para satisfacer el pago inmediato. Deja de financiar los pagos de nodos posteriores."]
  ],
  test:[
    ["Si continuar vale 7 y ejercer paga 9 en un nodo intermedio, ¿qué valor americano se usa al retroceder?",3,["Siete","Omite la decisión de ejercicio."],["Dieciséis","Son alternativas excluyentes."],["Dos","Es la ventaja de ejercer."],["Nueve","Es el máximo disponible."]],
    ["¿Qué se descuenta al retroceder un periodo?",1,["El ejercicio inmediato","Ya está valorado en el nodo."],["La media neutral de sucesores","Los valores se reciben un periodo después."],["El precio actual del subyacente","Ya es contemporáneo."],["La probabilidad física de subida","No es un flujo."]]
  ]
},
{
  titulo:"Resultado de una cobertura discreta",
  objetivo:"Explicar las ganancias y pérdidas de una posición inicialmente neutral en delta cuando pasa el tiempo.",
  modelo:[
    "Con la cobertura en acciones ya incorporada y delta inicial nula, aproxima el resultado por theta por tiempo transcurrido más media gamma por el movimiento del subyacente al cuadrado. Añade vega por el cambio de volatilidad implícita si varía la superficie.",
    "Comprueba las unidades. Si theta se expresa por día, usa días. Si vega se expresa por punto porcentual, una subida de 20 % a 22 % aporta dos veces la vega. Las sensibilidades agregadas ya incluyen multiplicadores y signos de la posición.",
    "Con tipos y dividendos nulos en Black-Scholes, theta de una opción europea compensa localmente la mitad de gamma por S² y la varianza implícita anual, expresando theta por año. Una cobertura discreta compara así el movimiento cuadrático realizado con el implícito. Saltos y cambios de volatilidad dejan términos adicionales."
  ],
  aplicacion:"El coste de esperar con gamma positiva",
  analisis:[
    ["Fija las unidades","La cartera neutral tiene gamma de 4 euros por euro cuadrado y theta de −8 euros diarios. Sin costes ni cambios de volatilidad, el resultado diario aproximado es −8 + 2(ΔS)²."],
    ["Calcula el umbral","Con una variación de dos euros en cualquier sentido, la convexidad compensa exactamente el coste temporal dentro de la aproximación."],
    ["Revisa la exposición","Con un movimiento de tres euros el resultado estimado es 10 y la delta cambia en unas 12 unidades si subió. Reequilibrar después tiene un coste que el cálculo omite."]
  ],
  casos:taller(["Caída","Sesión tranquila","Repunte"],[[-3],[0],[2]],s=>[
    `Una cartera con delta cero, gamma agregada 6 y theta de −9 euros diarios permanece sin reajuste un día. El subyacente cambia ${s} euros. Volatilidad constante. Aproxima el resultado considerando solo theta y gamma, y el cambio de delta debido al precio.`,
    ["Resultado (€)",-9+3*s*s,"Suma la theta a media gamma por el cambio al cuadrado."],["Cambio de delta",6*s,"Multiplica la gamma por el cambio con signo."],
    "El movimiento entra al cuadrado en el valor y linealmente en la delta.",
    `La convexidad aporta ${3*s*s} euros. Descuenta nueve euros de paso del tiempo.`,
    `El cambio de delta vale 6 × (${s}). Para restaurar la neutralidad en esta aproximación habría que compensarlo con el signo opuesto.`
  ]),
  preguntas:[
    ["¿Por qué movimientos opuestos pueden producir el mismo resultado local y deltas finales diferentes?","Gamma multiplica el cuadrado en el resultado, pero el cambio firmado en la derivada."],
    ["¿Qué falta si la volatilidad implícita también varía?","La contribución de vega y, a mayor precisión, la curvatura en volatilidad y los términos cruzados."]
  ],
  test:[
    ["Con gamma positiva y theta negativa, ¿qué domina si el precio queda inmóvil y la volatilidad no cambia?",0,["El coste temporal","El término cuadrático se anula."],["Una ganancia de gamma","Necesita movimiento."],["El ajuste por vega","La volatilidad es fija."],["El coste de comprar acciones nuevas","No se ha especificado reajuste."]],
    ["Vega vale 15 euros por punto de volatilidad. Si esta pasa del 19 al 22 %, ¿cuánto aporta a primer orden?",2,["0,45 euros","Usa una escala incompatible."],["15 euros","Es el efecto de un punto."],["45 euros","Son tres puntos por quince."],["330 euros","Usa el nivel final completo."]]
  ]
},
{
  titulo:"De la horquilla de primas a la de volatilidad",
  objetivo:"Distinguir la incertidumbre de mercado del error numérico de invertir el precio de una opción.",
  modelo:[
    "Con prima estrictamente creciente en volatilidad, invertir las cotizaciones compradora y vendedora da un intervalo ordenado de volatilidades implícitas. Ambas primas deben cumplir los límites del modelo y referirse al mismo subyacente, ejercicio y vencimiento.",
    "Por la derivada de la función inversa, el cambio de volatilidad se aproxima por el cambio de prima dividido por vega. Si la vega se expresa en euros por punto porcentual, el resultado está en puntos. Cerca de los límites, la curvatura hace poco fiable extrapolar esa aproximación.",
    "La bisección conserva un intervalo que encierra la raíz. Tras n pasos, su anchura inicial se divide entre 2 elevado a n y el error máximo del punto medio es la mitad de esa anchura. Compara el error de precio al revaluar con la propia horquilla de mercado."
  ],
  aplicacion:"¿Cuántas cifras se pueden defender?",
  analisis:[
    ["Traslada la horquilla","Con primas de 7,90 y 8,10 y vega local de 0,20 euros por punto, la anchura implícita es aproximadamente un punto."],
    ["Acota el error","Una banda inicial de 64 puntos queda en 0,125 tras nueve bisecciones. El error máximo del punto medio es 0,0625 puntos."],
    ["Elige la presentación","Si la volatilidad central es 24 %, una banda aproximada de 23,5 % a 24,5 % comunica mejor la incertidumbre que una estimación central con seis decimales."]
  ],
  casos:taller(["Vega amplia","Menor sensibilidad","Prima poco informativa"],[[.4,6],[.1,8],[.02,10]],(v,n)=>[
    `La anchura total de la horquilla de primas es 0,20 euros y la vega local ${fmt(v)} euros por punto porcentual. Aplica ${n} bisecciones a un intervalo inicial de 64 puntos. Calcula la anchura implícita linealizada y la cota del error del punto medio.`,
    ["Horquilla aproximada (pp)",.2/v,"Divide la anchura completa por la vega."],["Cota numérica (pp)",32/2**n,"Divide la anchura final entre dos."],
    "Distingue la banda de cotizaciones y el intervalo del algoritmo.",
    `La aproximación local usa 0,20/${fmt(v)}. La anchura del intervalo numérico es 64/2 elevado a ${n}, es decir, ${fmt(64/2**n,5)} puntos.`,
    "Una vega baja amplía la incertidumbre de mercado. Para una banda amplia, invierte los dos precios por separado."
  ]),
  preguntas:[
    ["¿Por qué un error de precio pequeño puede esconder una gran diferencia de volatilidad?","Con vega cercana a cero, el precio cambia muy poco a lo largo de un intervalo amplio de volatilidades."],
    ["¿Qué comprobarías si la cotización compradora queda por debajo del valor mínimo teórico?","Sincronización de precios, dividendos, vencimiento, reglas de ejercicio y unidades antes de intentar invertirla."]
  ],
  test:[
    ["Si la vega local se reduce a la mitad con idéntica horquilla de primas, la anchura implícita linealizada…",1,["Se reduce a la mitad","La relación es inversa."],["Se duplica","Se divide por la mitad de vega."],["Se conserva","La sensibilidad cambia."],["Se cuadruplica","La aproximación es de primer orden."]],
    ["¿Qué error máximo admite el punto medio de un intervalo válido de 0,8 puntos?",3,["0,8 puntos","Es la anchura completa."],["1,6 puntos","Duplica la anchura."],["0,2 puntos","Requeriría un paso adicional."],["0,4 puntos","Es la distancia al extremo."]]
  ]
},
{
  titulo:"Variables de control y precisión por simulación",
  objetivo:"Reducir la varianza de un precio simulado aprovechando un pago correlacionado de esperanza conocida.",
  modelo:[
    "Sea Y el pago descontado que quieres valorar y X una variable simulada con esperanza conocida μ. Construye Z = Y − b(X − μ). Con b fijado antes de la muestra de valoración, la esperanza se conserva porque el término restado tiene media cero.",
    "Al minimizar Var(Y) + b²Var(X) − 2bCov(X,Y) resulta b* = Cov(X,Y)/Var(X) si la varianza de X es positiva. La varianza residual óptima es Var(Y)(1 − ρ²). También una correlación negativa sirve cuando se respeta el signo de b.",
    "En un modelo sin dividendos y con tipo determinista, el subyacente terminal descontado tiene esperanza neutral al riesgo igual al precio inicial. Puedes estimar b en una simulación piloto independiente y congelarlo. Calcula el error con la dispersión de los pagos ajustados, agrupando por pareja si usas antitéticas."
  ],
  aplicacion:"Controlar con la propia acción",
  analisis:[
    ["Obtén el coeficiente","Con varianza del pago 25, varianza del control 16 y covarianza 16, el coeficiente óptimo vale uno."],
    ["Corrige la media","Si el pago medio es 8,5 y el control simulado promedia 101 frente a una esperanza de 100, la media ajustada es 7,5."],
    ["Compara precisión","La varianza baja de 25 a 9. Con 900 trayectorias independientes el error estándar pasa de 0,167 a 0,100 euros."]
  ],
  casos:taller(["Control creciente","Control inverso","Sin relación lineal"],[[12],[-12],[0]],c=>[
    `Varianza del pago 25, varianza del control 9 y covarianza ${c}, todo en euros cuadrados. Usa momentos poblacionales. Obtén b óptimo y el error estándar teórico de la media ajustada para 100 simulaciones independientes.`,
    ["Coeficiente b",c/9,"Divide la covarianza por la varianza del control."],["Error estándar (€)",Math.sqrt(25-c*c/9)/10,"Resta el cuadrado de la covarianza dividido por nueve y toma la raíz antes de dividir por diez."],
    "Un coeficiente negativo también puede reducir la dispersión.",
    `El ajuste óptimo elimina ${fmt(c*c/9)} unidades de varianza del pago. La varianza residual es ${fmt(25-c*c/9)}.`,
    "La precisión depende del cuadrado de la covarianza. El signo sigue siendo imprescindible al ajustar cada trayectoria."
  ]),
  preguntas:[
    ["¿Qué ocurre si usas una esperanza de control equivocada?","El ajuste deja de estar centrado. El sesgo es b por la diferencia entre la esperanza usada y la verdadera."],
    ["¿Qué ventaja ofrece separar la muestra piloto?","Permite tratar el coeficiente estimado como fijo al evaluar los nuevos pagos y evita reutilizar su ruido para ajustar la media."]
  ],
  test:[
    ["Con correlación de 0,8, ¿qué proporción de varianza queda tras el control óptimo?",2,["80 %","Es la correlación."],["64 %","Es la fracción eliminada."],["36 %","Uno menos el cuadrado de 0,8."],["20 %","Usa la correlación sin cuadrar."]],
    ["¿Qué propiedad debe conocerse del control para centrarlo correctamente?",0,["Su esperanza","Permite crear un término de media cero."],["Su máximo observado","No determina la media."],["Su mediana muestral","No suele coincidir con la esperanza."],["Su último valor","Es una sola realización."]]
  ]
},
{
  titulo:"Exposición condicionada al incumplimiento",
  objetivo:"Valorar el efecto de la dependencia entre riesgo de mercado y riesgo de contraparte sin cambiar las medias marginales.",
  modelo:[
    "Para un único intervalo con descuento D y pérdida dado incumplimiento LGD constantes, el CVA unilateral es D por LGD por la esperanza neutral al riesgo del producto de exposición positiva e indicador de incumplimiento. La exposición se mide al cierre del contrato, después de garantías y compensación válidas en el modelo.",
    "En estados que fijan la exposición E y tienen probabilidad condicional de incumplimiento p, la esperanza relevante es la media de E por p calculada estado a estado. El producto de medias omite la covarianza entre E y p. Si ambas crecen juntas, aparece dependencia adversa y el cálculo independiente infravalora el ajuste.",
    "Al ampliar a varias fechas hay que ponderar por la probabilidad de primer incumplimiento en cada intervalo y por la exposición condicionada al evento. El plazo de sustitución permite que el valor cambie después de la última garantía. El ajuste unilateral deja fuera el posible impago propio."
  ],
  aplicacion:"Dos estados con idéntica probabilidad",
  analisis:[
    ["Construye la distribución","Las exposiciones son 100 y 20 miles de euros. Las probabilidades condicionales de impago son 8 % y 2 %. Cada estado pesa la mitad."],
    ["Valora conjuntamente","Con descuento uno y LGD del 60 %, el ajuste asciende a 0,6 × (100 × 0,08 + 20 × 0,02)/2 = 2,52 miles."],
    ["Aísla la dependencia","Las medias son 60 y 5 %. Su producto por la LGD da 1,80 miles. La dependencia añade 0,72 miles manteniendo las mismas medias."]
  ],
  casos:taller(["Dependencia adversa","Independencia","Dependencia favorable"],[[9,1],[5,5],[1,9]],(a,b)=>{
    const v=(30*a+6*b)/100;
    return [`Dos estados neutrales al riesgo equiprobables. Las exposiciones son 100 y 20 miles de euros y las probabilidades de impago respectivas ${a} % y ${b} %. Descuento uno y recuperación del 40 %. Calcula el CVA y su diferencia frente al supuesto independiente.`,
      ["CVA (miles de euros)",v,"Promedia los productos y aplica una pérdida del 60 %."],["CVA menos independiente (miles)",(30*a+6*b-180)/100,"Resta el ajuste basado en la exposición y probabilidad medias."],
      "El estado de mayor exposición no siempre es el de mayor probabilidad.",
      `Los productos exposición por probabilidad son ${fmt(a)} y ${fmt(b/5)} miles. Aplica la LGD a su media.`,
      "Las medias marginales siguen siendo 60 y 5 %. El ajuste independiente permanece en 1,80 miles. El signo de la diferencia revela el sentido de la dependencia."];
  }),
  preguntas:[
    ["¿Qué transforma una probabilidad de impago condicionada a sobrevivir en masa de primer impago?","Multiplicarla por la probabilidad de llegar vivo al inicio del intervalo."],
    ["¿Por qué la garantía de ayer puede dejar exposición positiva hoy?","El contrato puede variar durante el plazo de reposición y pueden existir umbrales, desfases de margen y descuentos de valoración."]
  ],
  test:[
    ["Si la exposición sube justo en los estados con mayor impago, ¿qué suele omitir el producto de medias?",3,["El factor de descuento necesariamente","Puede incluirse por separado."],["La exposición media","Sí aparece en el producto."],["La probabilidad media","También está incluida."],["Una covarianza positiva","Aumenta la pérdida conjunta."]],
    ["Con supervivencia inicial del 80 % y probabilidad condicional de impago del 5 %, la masa de primer impago es…",1,["5 %","Está condicionada a sobrevivir."],["4 %","El producto es 0,8 por 0,05."],["20 %","Es la masa previa acumulada."],["1 %","Usa como base a quienes ya incumplieron."]]
  ]
}
];
