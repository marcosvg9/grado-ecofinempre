import {caso,ficha} from "../../avanzado/curso.js";

export default ficha("3.12",{
  titulo:"Consumo, ahorro e inversión intertemporales",
  requiere:"2.02 Elección del consumidor · 3.04 Modelo keynesiano de renta y multiplicadores",
  nucleo:"Una subida de renta futura puede elevar el consumo de hoy si el hogar consigue crédito. El mismo tipo real que permite trasladar recursos entre fechas fija el coste de oportunidad de invertir.",
  objetivo:"Derivar la ecuación de Euler, detectar restricciones de crédito y separar la elección de inversión de las preferencias del hogar.",
  texto:[
    "Considera dos periodos, sin riqueza inicial ni herencia final. El hogar recibe rentas reales y₁ e y₂. Con ahorro s, c₁ = y₁ − s y c₂ = y₂ + (1+r)s. Un valor negativo de s representa deuda. Suponemos el mismo tipo real para prestar y pedir prestado.",
    "Descontar permite expresar todo en unidades del primer periodo. La riqueza W = y₁ + y₂/(1+r) financia c₁ + c₂/(1+r). En un gráfico con c₁ horizontal, la pendiente es −(1+r). Al cambiar r la recta gira alrededor de la dotación inicial.",
    "Una subida del tipo abarata el consumo futuro en términos relativos. También cambia los recursos reales de quien ahorra o se endeuda. El efecto total sobre el ahorro de un prestamista puede ser ambiguo. Si hay inflación esperada, usa factores coherentes, 1+r = (1+i)/(1+πᵉ) en el caso determinista."
  ],
  metodo:"Euler y separación de Fisher",
  modelo:[
    "Al maximizar u(c₁) + βu(c₂) respecto a s, la derivada interior se anula cuando u′(c₁) = β(1+r)u′(c₂). Con utilidad logarítmica resulta c₂/c₁ = β(1+r) y c₁ = W/(1+β). Igualar consumos exige β(1+r) = 1.",
    "Con prohibición de endeudamiento, s ≥ 0. Si la solución libre pide crédito, c₁ = y₁ y u′(c₁) ≥ β(1+r)u′(c₂). Al hogar le gustaría adelantar consumo. La condición de igualdad deja paso a una desigualdad en el límite.",
    "Una inversión I produce F(I) mañana, incluido el valor residual. Su aportación a la riqueza es F(I)/(1+r) − I. Con tecnología cóncava y solución interior, F′(I) = 1+r. En mercados perfectos primero maximiza riqueza y después elige consumo. Con restricciones o tipos distintos esa separación puede fallar."
  ],
  caso:"Renta futura y crédito",
  pasos:[["Descuenta","Con rentas 100 y 132, r = 10 % y β = 1, W = 100 + 132/1,10 = 220."],["Suaviza","La elección libre da c₁ = 110, s = −10 y c₂ = 121. El pago futuro de la deuda asciende a 11."],["Impón el límite","Sin crédito, c₁ = 100 y c₂ = 132. En el margen 1/100 es mayor que 1,10/132. El hogar valora adelantar consumo pero no puede hacerlo."]],
  aplicacion:"Una calibración con renta disponible española",
  analisis:[["Localiza","La serie CTNFSI10780 mide renta disponible bruta de hogares e ISFLSH sin ajustar. En 2025T1 y T2 registra 240.155 y 288.109 millones de euros."],["Aísla el mecanismo","Trata cada par de trimestres como un horizonte independiente de dos periodos. Supón precios fijos, r = 0 y β = 1. El consumo uniforme hipotético es 264.132 millones y el ahorro inicial −23.977."],["Delimita","Con crédito vedado el primer consumo quedaría en 240.155. Los importes nominales y estacionales sirven como dotaciones de un ejercicio. No se infiere que los hogares españoles pidieran prestada esa diferencia ni se estima el ahorro contable B.8."]],
  casos:[
    caso("Consumo óptimo","Con logaritmos, β = 1, r = 5 % y rentas 120 y 84, calcula el consumo inicial y el ahorro.",
      ["Consumo inicial",100,"Descuenta primero los 84."],["Ahorro inicial",20,"Resta el consumo a 120."],"La riqueza actual es 200.","Corresponde consumir la mitad de la riqueza actual.","El ahorro es 20 y devuelve 21, de modo que el consumo final es 105."),
    caso("Inversión","Un proyecto cuesta 80 hoy y devuelve 99 mañana. El tipo real es 10 %. Obtén el valor actual del cobro y el valor actual neto.",
      ["Cobro descontado",90,"Divide 99 por 1,10."],["VAN",10,"Descuenta el coste inicial una sola vez."],"El desembolso ya está en unidades presentes.","El cobro vale 90 hoy.","El proyecto añade 10 a la riqueza disponible para consumir."),
    caso("Elección marginal","Una inversión continua genera F(I) = 22√I mañana, sin otros cobros. El tipo es 10 %. Encuentra I óptima y el VAN correspondiente.",
      ["Inversión",100,"Iguala 11/√I a 1,10."],["VAN",100,"Descuenta F(I) y resta I."],"La tecnología es estrictamente cóncava.","La raíz de I es 10, por tanto I = 100.","Se reciben 220 mañana. El VAN es 220/1,10 − 100 = 100.")
  ],
  practica:"Suavización con y sin crédito",archivo:"consumo-dos-periodos",
  datos:[["Par","Renta inicial","Renta final"],[["2025T1 y T2","240.155","288.109"],["2025T3 y T4","242.141","288.346"]],"INE, CTNFSI10780. Renta disponible bruta de hogares e ISFLSH en millones de euros corrientes sin ajuste estacional."],
  encargo:"Compara ambos pares de trimestres. Explica qué parte del consumo inicial hipotético tendría que financiarse con crédito. Repite con una renta final menor que la inicial.",
  resultado:"En el segundo par, c₁ = 265.243,5 y se necesitarían 23.102,5 de crédito. Si la renta final fuera menor, habría ahorro inicial con r = 0 y β = 1 y el límite no cambiaría la solución.",
  errores:[["Capitalizar una renta futura al traerla al presente","Divide el importe futuro por el factor de interés."],["Usar Euler con igualdad en cualquier solución","Verifica si hay restricciones activas y si ambas fechas admiten consumos positivos."]],
  puente:"En las cuentas de los hogares reconcilia renta disponible, ajuste por variación de derechos de pensiones y gasto en consumo final para obtener el ahorro. Para llegar a B.9 incorpora después transferencias de capital, formación de capital y activos no producidos.",
  preguntas:[["¿Qué mide β?","El peso relativo de la utilidad futura."],["¿Qué indica s negativo?","Consumo inicial financiado en parte con deuda."],["¿Qué iguala F′(I) al factor bruto de interés?","La condición de máximo interior del VAN."],["¿Por qué puede romperse la separación?","Una restricción financiera puede obligar a sacrificar consumo presente para financiar inversión rentable."]],
  test:[
    ["Con β = 1 y r = 0, utilidad logarítmica y libre acceso al crédito, c₁ equivale a…",0,["La mitad de W","Se igualan consumos."],["Toda W","Deja consumo futuro nulo."],["Siempre y₁","Puede haber deuda."],["Siempre y₂","Puede haber ahorro."]],
    ["Si se desea pedir 10 y está prohibido endeudarse, el ahorro óptimo es…",3,["−10","No es factible."],["10","No hay obligación de ahorrar."],["−1","También viola el límite."],["0","Se alcanza la frontera."]],
    ["¿Qué proyecto marginal amplía riqueza si el tipo es 5 %?",1,["Cuesta 100 y devuelve 104","Rinde menos que el tipo."],["Cuesta 100 y devuelve 110","Su VAN es positivo."],["Cuesta 100 y devuelve 105","Su VAN es nulo."],["Cuesta 100 y devuelve 100","Pierde valor al descontar."]],
    ["¿Qué precio tiene hoy una unidad futura segura con r = 25 %?",2,["1,25","Es el factor futuro."],["0,75","La resta es incorrecta."],["0,80","Una unidad dividida por 1,25."],["1","Ignora el interés."]]],
  fuentes:[["INE · CTNFSI10780","https://www.ine.es/consul/serie.do?d=true&s=CTNFSI10780","Niveles trimestrales consultados en diciembre de 2026."],["Carroll · Modelo de dos periodos","https://www.econ2.jhu.edu/people/ccarroll/public/LectureNotes/Consumption/2PeriodLCModel.pdf","Restricción de recursos y optimización intertemporal."]]
});
