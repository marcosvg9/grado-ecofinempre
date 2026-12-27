import {decision,inditex} from "../../avanzado/decisiones.js";

export default decision("9.12",{
  requiere:"6.01 Coste completo y variable · 9.09 Operaciones",
  texto:[
    "Un proveedor propone entregar una pieza por 48 €. La contabilidad atribuye 52 € a producirla dentro. Antes de aceptar, pregunta qué gastos seguirán existiendo al parar la línea. Un alquiler comprometido o el sueldo de un supervisor que permanece en plantilla pueden reaparecer repartidos entre otros productos.",
    "Compara alternativas para el mismo volumen, calidad y horizonte. El coste relevante es el flujo futuro que cambia entre ellas. Una máquina ya pagada puede tener coste hundido y, al mismo tiempo, valor de reventa. El segundo sí puede depender de la decisión.",
    "La capacidad tiene valor si se puede utilizar. Distingue espacio vacío, un cuello de botella con pedidos rechazados y recursos especializados que no sirven para otra línea. El margen alternativo debe ser realizable y neto de todos los costes de obtenerlo.",
    "En un contrato plurianual, incorpora homologación, transporte, fallos, supervisión y recuperación de capacidad. Lleva los flujos a valor actual y somete el suministro a una prueba de interrupción. Un ahorro esperado pequeño puede ser insuficiente para asumir dependencia de un único proveedor."
  ],
  metodo:"Construir el precio máximo de compra",
  modelo:[
    "Sea C el coste interno imputado al lote y α la fracción evitable. La parte (1−α)C seguirá pagándose. Sea P la oferta total del proveedor, T los gastos incrementales de transición y M la contribución adicional obtenida al liberar recursos.",
    "Ventaja de comprar = αC + M − T − P. El máximo aceptable es P* = αC + M − T. Por debajo de ese máximo, comprar mejora el resultado esperado bajo las condiciones fijadas. Si se comparan precios unitarios divide el umbral por unidades conformes.",
    "Con una restricción de capacidad, prioriza la contribución por hora del recurso escaso. Si el producto alternativo aporta 12 € por unidad, requiere tres horas y admite como máximo 50 unidades, liberar 180 horas genera 600 € y deja 30 horas sin uso.",
    "Con varios cuellos de botella el valor de liberar una hora depende de los otros recursos y de la demanda. El precio sombra de una restricción solo es válido dentro del intervalo en que se mantiene la solución marginal. Para lotes indivisibles compara planes factibles completos."
  ],
  caso:"Un pedido alternativo cambia la decisión",
  pasos:[
    ["Separa partidas","Para 1.000 piezas, los 52.000 € internos incluyen 14.000 € que seguirán pagándose. La oferta asciende a 48.000 € y validar al proveedor cuesta 2.000 €. Sin usos alternativos, el máximo es 38.000 − 2.000 = 36.000 €."],
    ["Valora las horas","La compra libera 2.000 horas. Un pedido confirmado aporta 7 € netos por hora y absorbe todas. Se obtienen 14.000 € de margen alternativo."],
    ["Decide","El máximo sube a 50.000 €. Con la oferta de 48.000 € se ganan 2.000 €. Si solo pueden venderse 1.500 horas, el umbral cae a 46.500 € y conviene fabricar."]
  ],
  taller:"Un lote hipotético a escala del coste de ventas",
  marco:"Define un lote proporcional al coste de ventas del trimestre. Aplica la fracción evitable solo al lote. Calcula el precio máximo total de compra tras añadir el margen alternativo y restar la transición. Resta después la oferta al umbral para obtener la ventaja de comprar.",
  pregunta:"¿Qué evidencia pedirías para dar por bueno el margen alternativo?",
  respuesta:"Un pedido factible, horas compatibles con el cuello de botella, demanda suficiente y costes incrementales completos. Si el pedido es incierto, contrasta el escenario de capacidad ociosa.",
  datos:{filas:[3210,4314,3608].map((c,i)=>["2024T"+(i+1),30,c,1,80,4,1]),
    fuente:"Inditex · anexo I, coste de ventas en positivo de los trimestres fiscales de 2024. El lote, la oferta y los demás parámetros son ficticios. Cada fila es independiente.",enlaces:[inditex]},
  entradas:"Oferta (M€)|Coste de ventas (M€)|Lote (%)|Evitable (%)|Margen alternativo (M€)|Transición (M€)",
  salidas:"Oferta máxima (M€)|Ventaja de comprar (M€)",formulas:"y*z*w/10000+u-v|a-x",
  calcular:(x,y,z,w,u,v)=>{const a=y*z/100*w/100+u-v;return [a,a-x];},
  control:["Oferta por el lote","M€",15,50,(a,b)=>Math.abs(b)<1e-8?"Las dos alternativas igualan su resultado.":b>0?"La oferta deja margen para cubrir riesgos adicionales hasta agotar la ventaja calculada.":"Fabricar conserva más resultado en este escenario. Revisa si cambiaría con mayor demanda alternativa."],
  experimento:"Localiza el mayor precio entero que aceptarías con estos datos. La comparación supone calidad y plazo equivalentes.",
  encargo:"En el tercer trimestre, negocia con el proveedor que pide 30 M€. Presenta una decisión condicional al contrato alternativo y cuantifica el margen mínimo para aceptar.",
  dictamen:"El lote imputado asciende a 36,08 M€ y se evitan 28,864. El umbral es 31,864 M€ con el pedido alternativo, con una ventaja de 1,864. Sin ese pedido el umbral baja a 27,864. Exigiría un margen alternativo superior a 2,136 M€ para obtener una ventaja estricta antes de riesgos adicionales.",
  errores:[["Usar el coste absorbido","Los costes comunes persistentes aparecen en ambas opciones y se cancelan."],["Sumar la facturación alternativa","Deduce los gastos incrementales, incluida la parte variable de la producción."],["Duplicar la capacidad","Si la misma nave se alquila, no puede sostener simultáneamente el pedido adicional."]],
  puente:"Al comprar un servicio a otra empresa residente puede aumentar el consumo intermedio del comprador y la producción del proveedor. Para valorar el efecto en el VAB agregado sigue ambas unidades y los insumos importados, como en 10.07 y 24.01.",
  preguntas:[
    ["¿Puede un coste fijo ser relevante al externalizar?","Sí. El ahorro de un alquiler cancelable o una licencia evitable cambia los flujos futuros."],
    ["¿Qué vale liberar una hora de capacidad ociosa sin demanda ni reventa posible?","Su coste de oportunidad inmediato es cero bajo esos supuestos."],
    ["¿Cómo compararías dos productos que compiten por una máquina?","Calcula el margen por hora de máquina, respeta límites de demanda y comprueba la factibilidad del plan."],
    ["¿Qué cambia si el proveedor exige un contrato de cinco años?","Hay que descontar los flujos diferenciales, incluir costes de reversión y valorar el riesgo de dependencia y volumen mínimo."]
  ],
  test:[
    ["Coste interno 90, gastos persistentes 30, transición 5 y sin uso alternativo. El máximo a pagar es…",1,["85","Quedan 30 de costes comunes."],["55","90 − 30 − 5."],["60","Falta la transición."],["65","La transición resta."]],
    ["El coste de una máquina pagada e irrecuperable es…",3,["Una salida futura","El pago ya ocurrió."],["Un margen incremental","No constituye un ingreso."],["El precio sombra","Ese depende de la restricción."],["Un coste hundido","No cambia entre alternativas."]],
    ["Con una hora escasa, A aporta 12 en tres horas y B aporta 9 en una. Con demanda suficiente priorizas…",0,["B, con 9 por hora","A solo aporta 4 por hora."],["A, con 12 por unidad","Ignora el tiempo consumido."],["A, con 36 por hora","Debes dividir por tres."],["Ambos por igual","Los márgenes horarios difieren."]],
    ["Si comprar libera capacidad con margen adicional de 8, el precio máximo…",2,["Baja en 8","Liberar capacidad favorece comprar."],["Se mantiene","El margen es incremental."],["Sube en 8","Se suma el valor de la alternativa."],["Sube en 16","Se contaría dos veces."]]
  ],
  fuentes:[["OpenStax · Make or Buy a Component","https://openstax.org/books/principles-managerial-accounting/pages/10-3-evaluate-and-determine-whether-to-make-or-buy-a-component","Costes evitables, partidas persistentes y opciones de capacidad."]]
});
