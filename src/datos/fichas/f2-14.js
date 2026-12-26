import {caso,ficha} from "../../avanzado/curso.js";

export default ficha("2.14",{
  titulo:"Equilibrio general, intercambio y bienestar",
  requiere:"2.02 Elección del consumidor · 2.06 Competencia perfecta",
  nucleo:"Al cambiar el precio de un bien cambia también el valor de lo que posee cada hogar. Los mercados se vacían conjuntamente cuando los planes individuales son compatibles.",
  objetivo:"Resolver una economía de intercambio, verificar la ley de Walras y distinguir eficiencia de distribución.",
  texto:[
    "Dos hogares, A y B, intercambian X e Y. En la caja de Edgeworth, la anchura es la dotación total de X y la altura la de Y. Cada punto representa una asignación factible. Mide el consumo de A desde abajo a la izquierda y el de B desde arriba a la derecha.",
    "A precios positivos, cada hogar vende conceptualmente su dotación y compra su cesta preferida. Toma Y como numerario y llama p al precio relativo de X. El presupuesto i es mᵢ = pωₓᵢ + ωᵧᵢ. Un aumento de p favorece el poder de compra en Y de quien dispone de mucho X, pero también encarece su consumo.",
    "Un equilibrio competitivo requiere que cada hogar optimice y la suma de las demandas coincida con los recursos de cada bien. Con preferencias localmente no saciadas y mercados completos para los bienes considerados, sin externalidades, el equilibrio competitivo es eficiente en sentido de Pareto. La distribución depende de las dotaciones."
  ],
  metodo:"Demanda agregada y ley de Walras",
  modelo:[
    "Con $u_i = x_i^{\\alpha_i} y_i^{1-\\alpha_i}$, 0 < αᵢ < 1, se obtiene xᵢ = αᵢmᵢ/p e yᵢ = (1−αᵢ)mᵢ. Si z mide demanda menos dotación, el agotamiento de los presupuestos implica pzₓ + zᵧ = 0 para cualquier p positivo. Por eso basta vaciar X y comprobar Y.",
    "Despejando la condición Σxᵢ = Σωₓᵢ resulta p = Σ(αᵢωᵧᵢ) / Σ[(1−αᵢ)ωₓᵢ]. Con un mismo α, se reduce a [α/(1−α)] × Y/X. Redistribuir dotaciones manteniendo los totales deja ese precio fijo bajo preferencias idénticas de este tipo.",
    "En un óptimo interior las relaciones marginales de sustitución coinciden con p. La curva de contrato reúne asignaciones eficientes. Para preferencias idénticas Cobb-Douglas se cumple yA/xA = yB/xB, la diagonal de la caja. La restricción presupuestaria selecciona un punto de esa curva."
  ],
  caso:"Del reparto inicial al intercambio",
  pasos:[["Dotaciones","A recibe (8,2) y B recibe (2,8). Ambos asignan la mitad del gasto a X. Hay diez unidades de cada bien y p = 1."],["Demandas","Cada renta es 10 y cada cesta óptima (5,5). A entrega tres X y recibe tres Y. B realiza la operación inversa."],["Bienestar","Con utilidad √(xy), ambos pasan de 4 a 5. Si A partiera de (9,9) y B de (1,1), p seguiría en uno y nadie comerciaría. La nueva asignación también sería eficiente."]],
  aplicacion:"Calibrar un peso de gasto con datos históricos",
  analisis:[["Elige dos categorías","USPersonalExpenditure registra en 1960 gastos de 86,8 en alimentación y tabaco y 46,2 en funcionamiento del hogar, en miles de millones de dólares. Dentro de ese subtotal, el primer grupo pesa 65,26 %."],["Declara el supuesto","Usa ese peso como α común de dos hogares hipotéticos y fija diez unidades de cada bien. El precio que vacía el mercado es 86,8/46,2 = 1,8788."],["Comprueba","La demanda agregada de X es α(10p + 10)/p = 10. Los gastos observados sirven para fijar una cuota. Las cantidades supuestas impiden interpretar p como precio histórico de Estados Unidos."]],
  casos:[
    caso("Escasez","Todos gastan la mitad en X. Hay 8 unidades de X y 12 de Y. Fija el precio de Y en uno. Calcula el precio de X y el valor agregado de las dotaciones.",
      ["Precio de X",1.5,"Usa Y/X."],["Valor agregado",24,"Multiplica X por p y suma Y."],"La mitad del gasto debe comprar los ocho X.","p = 12/8 = 1,50.","La renta total es 8 × 1,5 + 12 = 24."),
    caso("Desequilibrio","Con diez unidades de cada bien, cuota de gasto en X del 50 % y p = 2, calcula la demanda excedente de ambos bienes.",
      ["Exceso de X",-2.5,"Divide el gasto en X entre dos y resta la oferta."],["Exceso de Y",5,"Cada Y vale uno."],"El valor total de los recursos es 30.","Se demandan 7,5 de X y 15 de Y. Los excesos son −2,5 y +5.","Se cumple 2 × (−2,5) + 5 = 0 pese al desequilibrio."),
    caso("Preferencias distintas","A tiene (6,2) y gasta el 75 % en X. B tiene (2,6) y gasta el 25 % en X. Halla p y la demanda de X de A.",
      ["Precio relativo",1,"Divide la suma de αᵢωᵧᵢ por la de (1−αᵢ)ωₓᵢ."],["X de A",6,"Aplica la cuota a la renta de A y divide por p."],"Numerador y denominador valen tres.","El precio de equilibrio es uno.","A demanda 0,75 × 8 = 6. Su dotación ya es óptima.")
  ],
  practica:"Vaciar los dos mercados",archivo:"intercambio",
  datos:[["Año","Alimentación y tabaco","Hogar"],[["1940","22,2","10,5"],["1945","44,5","15,5"],["1950","59,6","29,0"],["1955","73,2","36,5"],["1960","86,8","46,2"]],"R, USPersonalExpenditure. Miles de millones de dólares corrientes."],
  encargo:"Reproduce las cinco calibraciones y comprueba el exceso de demanda de X. Explica por qué dividir gasto entre gasto solo recupera el precio relativo bajo la normalización de cantidades usada.",
  resultado:"En 1940 el precio del modelo es 2,1143 y en 1960 es 1,8788. El exceso es cero salvo precisión numérica. Con X = 20 e Y = 10 los precios se reducirían a la mitad.",
  errores:[["Mantener la renta fija cuando varía p","Revalúa la dotación en cada escenario."],["Confundir una identidad con equilibrio","El valor agregado de los excesos puede ser cero aunque cada mercado tenga desequilibrio."]],
  puente:"El equilibrio por producto de 13.02 exige compatibilidad entre recursos y empleos. Una tabla contable equilibrada por sí sola no prueba que los hogares optimicen ni que la asignación sea eficiente.",
  preguntas:[["¿Qué fija el numerario?","La unidad de valor. Los precios relativos determinan las elecciones."],["¿De dónde procede la ley de Walras?","De sumar los presupuestos agotados de todos los agentes."],["¿Qué caracteriza un óptimo interior de intercambio?","La igualdad de las relaciones marginales de sustitución para preferencias regulares."],["¿Puede ser muy desigual un equilibrio eficiente?","Sí. La eficiencia no selecciona una distribución concreta."]],
  test:[
    ["Si se duplican todos los precios y se revalúan las dotaciones, las demandas…",2,["Se duplican","También se duplican los precios."],["Se reducen a la mitad","También cambia la renta."],["Se mantienen","El conjunto presupuestario real es idéntico."],["Son cero","Los recursos permanecen."]],
    ["Si p = 3 y zₓ = −2, Walras implica zᵧ igual a…",1,["−6","Debe compensar el signo."],["6","Tres por menos dos más seis da cero."],["2","Falta el precio."],["0","X no se ha vaciado."]],
    ["¿Qué representa un punto en la caja de Edgeworth?",3,["Una tasa de interés","Se representan cantidades."],["Un precio único","Falta una pendiente."],["Una asignación siempre eficiente","La eficiencia exige más condiciones."],["Una asignación factible","Respeta los recursos."]],
    ["¿Qué cambia al transferir dotaciones sin alterar totales con α común?",0,["Puede cambiar el reparto del consumo","Cada renta depende de su dotación."],["Cambia necesariamente p","La fórmula solo usa totales."],["Desaparece Walras","Siguen los presupuestos."],["Se pierde factibilidad","Los recursos no cambian."]]],
  fuentes:[["MIT · Teoría microeconómica intermedia","https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/mit14_04f20_exam3.pdf","Problemas de equilibrio competitivo."],["R · USPersonalExpenditure","https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/USPersonalExpenditure.html","Categorías de gasto entre 1940 y 1960."]]
});
