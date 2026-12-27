import {unidad} from "../../avanzado/unidad.js";
import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";

export default ampliarEmpresa(unidad("7.12",{
  titulo:"Opciones reales y decisiones de inversión",
  requiere:"7.03 VAN y TIR · 8.09 Opciones",
  nucleo:"Un permiso de inversión permite decidir después de observar la demanda. Valorar el compromiso irreversible y valorar el derecho a decidir son problemas distintos.",
  texto:[
    "**Especifica la flexibilidad.** Una opción real debe identificar quién decide, qué puede hacer, en qué fecha y a qué coste. Una licencia exclusiva puede permitir esperar. Una línea modular permite ampliar y un mercado de segunda mano permite abandonar a cambio de un valor de rescate.",
    "**Resuelve desde la última fecha.** Si el activo terminado vale V y el desembolso pendiente es K, en cada estado el derecho de invertir paga el máximo de V−K y cero. Para una planta ya instalada con rescate neto L, compara continuar con vender por L. No sumes el rescate a los flujos que se pierden al vender.",
    "**Elige probabilidades y descuento coherentes.** Con un activo replicable que sube por un factor u o baja por d, sin distribuciones, la probabilidad neutral al riesgo es q = (1+r−d)/(u−d), con d < 1+r < u. Descuenta la esperanza neutral al tipo sin riesgo. En un mercado incompleto puede no existir un precio único. Explicita entonces el modelo de riesgo y presenta sensibilidad.",
    "**Compara alternativas factibles.** El valor incremental de la espera depende del rival elegido. Frente al compromiso futuro evita estados malos. Frente a invertir hoy también pierde ingresos iniciales, puede encarecer la obra o permitir la entrada de competidores. Resta el coste de mantener el derecho una sola vez."
  ],
  caso:"Un árbol de un periodo",
  pasos:[
    ["Replica el activo","Un activo vale 100 hoy y dentro de un año valdrá 140 u 80. Con tipo sin riesgo del 5 %, q = (1,05−0,80)/(1,40−0,80) = 5/12."],
    ["Decide en cada rama","Con coste de ejercicio 110, invertir aporta 30 en el estado alto y pierde 30 en el bajo. El derecho paga 30 o cero. Su valor actual es (5/12) × 30 / 1,05 = 11,90."],
    ["Contrasta por réplica","Compra media unidad del activo y pide prestado 40/1,05. Al vencer quedan 70−40 o 40−40. El coste actual es 50−40/1,05 = 11,90. Una licencia de 12 superaría ese valor bajo estos supuestos."]],
  errores:[["Tomar el máximo después de promediar","La decisión se adapta al estado observado. Aplica el máximo en cada rama antes de formar la esperanza."],["Añadir una prima de flexibilidad a flujos ya optimizados","Si el árbol ya permite abandonar, sumar otra vez la opción duplica la ventaja."]],
  puente:"Una decisión de esperar pospone la formación de capital. El valor teórico de la oportunidad no genera por sí mismo producción o inversión en cuentas nacionales. En 13.09 puedes analizar derechos transferibles.",
  preguntas:[
    ["¿Qué hace valiosa la espera?","Aprender antes de comprometer recursos irreversibles y conservar el derecho de actuar."],
    ["¿Es q la frecuencia observada del estado alto?","Se deduce de precios y ausencia de arbitraje bajo replicación."],
    ["¿Qué ocurre si V supera a K en todos los estados?","Si la fecha es idéntica, el derecho y la obligación de invertir generan los mismos flujos."],
    ["¿Qué limita la aplicación a una tecnología sin mercado?","La dificultad de replicar su riesgo y estimar el valor subyacente."]],
  test:[
    ["Con V de 80 y K de 110, ¿qué paga el derecho al vencimiento?",2,["−30","Sería la obligación."],["30","Es la pérdida evitada."],["0","Se deja vencer."],["80","Falta pagar K."]],
    ["¿Qué cartera replica 30 en el estado alto y cero en el bajo del ejemplo?",0,["Medio activo y deuda de 40 al vencimiento","Entrega 70−40 o 40−40."],["Un activo y deuda de 40 al vencimiento","El pago bajo sería 40."],["Medio activo sin financiación adicional","Paga 70 o 40."],["Una unidad y deuda de 110 al vencimiento","En la rama baja pierde 30."]],
    ["¿Qué exige comparar la espera con invertir hoy?",3,["Suponer que esperar siempre gana","Puede haber costes de demora."],["Omitir ingresos del primer año","Cambian entre estrategias."],["Sumar a ambos el mismo rescate","Depende de la decisión."],["Incluir flujos sacrificados","Esperar puede costar ventas."]],
    ["¿Qué magnitud se descuenta al tipo sin riesgo en el árbol replicable?",1,["La esperanza física sin ajuste","Falta valorar el riesgo."],["La esperanza neutral al riesgo","Utiliza probabilidades de valoración."],["El mejor pago disponible","Ignora el estado bajo."],["El coste ya desembolsado","Es un coste hundido."]]],
  fuentes:[
    ["A. Damodaran · Real Options","https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/realopt.pdf","Opciones de aplazamiento, expansión y abandono."],
    ["Banco de España · euríbor","https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-2217-en-noviembre.html","Referencia histórica usada como aproximación en el taller."]]
}));
