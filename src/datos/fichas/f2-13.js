import {caso,ficha} from "../../avanzado/curso.js";

export default ficha("2.13",{
  titulo:"Incertidumbre, utilidad esperada y demanda de seguro",
  requiere:"2.01 Preferencias, utilidad y restricción presupuestaria · 4.03 Probabilidad e inferencia",
  nucleo:"Dos contratos con el mismo pago medio pueden dejarte con riquezas muy distintas en el peor estado. ¿Cuánto pagarías por eliminar esa dispersión?",
  objetivo:"Calcular un equivalente cierto y separar la pérdida esperada, la prima de riesgo y el precio máximo de un seguro.",
  texto:[
    "Una lotería asigna probabilidad pₛ a cada riqueza final wₛ. Bajo los axiomas de utilidad esperada, incluidas continuidad e independencia, se ordenan loterías mediante Σpₛu(wₛ). La utilidad de Bernoulli se identifica salvo transformación afín positiva. Una transformación creciente arbitraria puede alterar el orden de las loterías.",
    "Con utilidad creciente y cóncava, una pérdida de diez unidades duele más en un estado de recursos escasos. Por Jensen, E[u(W)] ≤ u(E[W]). El **equivalente cierto** EC satisface u(EC) = E[u(W)]. La prima de riesgo ρ = E[W] − EC es positiva si la concavidad es estricta y el riesgo no degenerado.",
    "Con riqueza inicial w, pérdida aleatoria L y cobertura total, pagar P deja w − P en todos los estados. El precio máximo compatible con aceptar el seguro es w − EC = E[L] + ρ. Este límite describe al comprador. El precio ofertado puede incluir costes y recargos."
  ],
  metodo:"Curvatura y cobertura",
  modelo:[
    "La aversión absoluta de Arrow y Pratt es A(w) = −u″(w)/u′(w). Para un riesgo pequeño de media cero, una expansión de segundo orden da ρ ≈ A(w) Var(W)/2. La aversión relativa es wA(w). Para log w son 1/w y 1, respectivamente.",
    "Con cobertura proporcional q a precio actuarialmente justo qE[L], la riqueza final es w − qE[L] − (1−q)L. La media es constante en q. Sin fricciones y con utilidad estrictamente cóncava, q = 1 elimina la dispersión y maximiza utilidad esperada. Con recargo, más cobertura reduce la riqueza media y la solución puede ser parcial.",
    "La utilidad logarítmica exige riqueza positiva en cada estado. Entonces EC = exp(Σpₛ log wₛ). Una probabilidad mínima de acabar en cero invalida el cálculo finito con este modelo."
  ],
  caso:"Un siniestro con probabilidad del 50 %",
  pasos:[["Riqueza por estado","Sin pérdida quedan 100 y con pérdida quedan 64. La media es 82 y la pérdida esperada 18."],["Equivalente cierto","Con utilidad logarítmica, EC = √(100 × 64) = 80. La prima de riesgo es 82 − 80 = 2."],["Decide","La cobertura total vale como máximo 20. Si cuesta 19, asegura 81 y se prefiere al riesgo. Si cuesta 21, deja 79 y se prefiere la lotería."]],
  aplicacion:"Una distribución empírica de pérdidas y ganancias",
  analisis:[["Construye escenarios","Toma los últimos 201 cierres del DAX en EuStockMarkets y forma 200 cocientes consecutivos. Cada escenario empieza de nuevo en 100 y termina en 100 × índice actual / índice previo."],["Compara medias","Con escenarios equiprobables la media aritmética de la riqueza es 100,20245. La media geométrica da un EC de 100,19393. La diferencia es 0,00852 unidades."],["Delimita","Se trata de una lotería construida con frecuencias históricas. Un inversor que mantuviera la posición las 200 sesiones afrontaría una trayectoria compuesta. La muestra histórica tampoco fija las probabilidades del futuro."]],
  casos:[
    caso("Raíz cuadrada","Con u(w) = √w se reciben 36 o 100 con igual probabilidad. Calcula el equivalente cierto y la prima de riesgo.",
      ["EC",64,"Eleva al cuadrado la utilidad media."],["Prima de riesgo",4,"Resta EC a la riqueza media."],"Las utilidades son 6 y 10.","La media de utilidad es 8. Su inversa es 64.","La riqueza media es 68. El coste del riesgo en unidades de riqueza es 4."),
    caso("Seguro completo","Riqueza inicial 200. Hay una pérdida de 72 con probabilidad 1/2 y cero en otro caso. Usa utilidad logarítmica.",
      ["Prima pura",36,"Calcula la pérdida esperada."],["Precio máximo",40,"Resta la media geométrica a 200."],"Las riquezas posibles son 200 y 128.","La prima pura es 72/2 = 36.","EC = √25.600 = 160. El precio máximo es 40."),
    caso("Riesgo pequeño","Con riqueza 500, utilidad logarítmica y riesgo aditivo de media cero y desviación típica 20, aproxima la prima y el equivalente cierto.",
      ["Prima aproximada",.4,"Multiplica la varianza por 1/(2 × 500)."],["EC aproximado",499.6,"Descuenta la prima de 500."],"Usa la aproximación de segundo orden.","La varianza es 400. La prima aproximada es 400/1.000 = 0,40.","El equivalente aproximado es 499,60. La distribución completa sería necesaria para el cálculo exacto.")
  ],
  practica:"Coste de la dispersión",archivo:"riesgo-utilidad",
  datos:[["Sesión","DAX"],[["1660","3.715,38"],["1661","3.728,37"],["1859","5.355,03"],["1860","5.473,72"]],"Selección de niveles. El CSV conserva los 201 cierres. El identificador es la posición dentro de EuStockMarkets."],
  encargo:"Reproduce el equivalente cierto sin redondear rendimientos. Sustituye después la utilidad logarítmica por una lineal y explica el cambio.",
  resultado:"Con utilidad lineal EC coincide con la media y la prima es cero. Con logaritmos la prima empírica es aproximadamente 0,00852. Redondear el EC y la media a dos decimales antes de restar distorsiona esta diferencia.",
  errores:[["Aplicar la utilidad al valor esperado","Conservar cada estado es esencial si la función es curva."],["Identificar prima pura y precio máximo","La segunda magnitud incorpora el valor que tiene eliminar el riesgo."]],
  puente:"Al estudiar F.6 y los seguros en 12.05, distingue la disposición individual a pagar de la medición del servicio de seguro, los siniestros y las reservas.",
  preguntas:[["¿Cómo se recupera el EC?","Invierte la utilidad media sobre la escala de riqueza."],["¿Cuándo se anula la prima con logaritmos?","Cuando la riqueza es segura."],["¿Qué mide la aversión relativa?","La curvatura normalizada por la riqueza, −wu″/u′."],["¿Qué puede justificar la cobertura parcial?","Un recargo que reduzca la media de riqueza al aumentar la cobertura."]],
  test:[
    ["Con logaritmos y dos estados equiprobables positivos, el EC es la media…",1,["Aritmética","Corresponde a utilidad lineal."],["Geométrica","Se promedian logaritmos y se exponencia."],["Armónica","Usa inversos."],["Cuadrática","Da peso extra a estados altos."]],
    ["Si E[W] = 90 y EC = 85, la prima de riesgo vale…",3,["85","Es el equivalente."],["90","Es la media."],["−5","Invierte la resta."],["5","90 − 85."]],
    ["¿Qué transformación preserva la utilidad esperada como representación de preferencias?",0,["2u + 3","Es afín positiva."],["−u","Invierte el orden."],["u² siempre","Altera la curvatura."],["Una constante","Elimina las diferencias."]],
    ["Con seguro justo, cobertura libre y aversión estricta, la cobertura total…",2,["Maximiza la varianza","La elimina."],["Aumenta la media","La mantiene."],["Iguala la riqueza de los estados","Jensen justifica la elección."],["Exige neutralidad al riesgo","La aversión motiva la elección."]]],
  fuentes:[["MIT · Uncertainty","https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/resources/lec-20-uncertainty/","Utilidad esperada y seguro."],["R · EuStockMarkets","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/EuStockMarkets.html","La misma ventana de observaciones que en el laboratorio 26."]]
});
