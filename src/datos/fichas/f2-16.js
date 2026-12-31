import {operacion} from "../../avanzado/operaciones.js";

export default operacion("2.16",{
  requiere:"2.07 Discriminación de precios · 2.10 Información asimétrica · 2.15 Principal y agente",
  texto:[
    "Un aserradero ofrece dos tamaños de lote. El taller que compra la madera conoce el valor que le dará a cada pie cúbico. El aserradero desconoce ese valor y solo puede observar el pedido. ¿Cómo fijar los precios para que cada taller elija el lote previsto?",
    "En este caso la información privada existe antes de firmar. Es selección adversa. El vendedor ofrece un menú de cantidades y pagos totales. El cliente elige una opción o se marcha con utilidad cero. Supón que cada cliente compra como máximo un lote y que no puede revenderlo.",
    "Los tipos L y H valoran la cantidad q en θL q y θH q, con θH > θL. Al pagar T obtienen θq − T. La diferencia de valor entre tipos crece con q. Esta propiedad de cruce único hace posible ordenar los lotes y separar compradores."
  ],
  teoria:["Cuatro restricciones para dos tarifas",
    "Participación exige θL qL − TL ≥ 0 y θH qH − TH ≥ 0. Compatibilidad exige θL qL − TL ≥ θL qH − TH y θH qH − TH ≥ θH qL − TL. Cada comprador compara tres alternativas, incluida la salida.",
    "Reordena las dos últimas desigualdades. Debe cumplirse θL(qH − qL) ≤ TH − TL ≤ θH(qH − qL). Si qH < qL, el intervalo queda vacío. Con qH ≥ qL, ambas tarifas máximas compatibles con atender a los dos tipos son TL = θL qL y TH = TL + θH(qH − qL).",
    "El tipo alto conserva la renta informativa (θH − θL)qL. Para cobrar algo más por el lote grande habría que encarecer el pequeño, pero el tipo bajo ya está al límite de participar. Las tarifas máximas implementan una separación débil. Asegurar elecciones estrictas requiere pequeños descuentos adecuados.",
    "Si también se diseñan cantidades y cada lote cuesta C(q) = q²/2, sea π la proporción de tipos altos entre cero y uno. Al sustituir los pagos, el beneficio esperado es (1−π)[θL qL − C(qL)] + π[θH qH − C(qH) − (θH−θL)qL]. La última resta es lo que cuesta dejar disponible la alternativa básica.",
    "Derivar da qH = θH y qL = máx{0, θL − π(θH−θL)/(1−π)}. El lote pequeño se reduce para ahorrar rentas en los compradores altos. Si llega a cero hay exclusión del tipo bajo. Esta optimización supone cantidades continuas y coste cuadrático, a diferencia del catálogo fijo que vas a practicar."
  ],
  ejemplo:["Cómo se pierde una venta por intentar cobrar demasiado",[
    "Información completa","Los valores unitarios son 6 y 10 €. Con lotes de 4 y 10, un vendedor que pudiera identificar y restringir cada tipo cobraría hasta 24 y 100 €."],[
    "Desviación","Si cualquiera puede elegir, el tipo alto obtiene 40 − 24 = 16 € con el básico y cero con el grande a 100 €. Elegirá el básico. El tope del grande es 100 − 16 = 84 €."],[
    "Preferencias estrictas","Cobra 23 y 82 €. El bajo obtiene 1 frente a −22. El alto obtiene 18 frente a 17. Ambos participan y prefieren estrictamente su lote. Un descuento idéntico en ambos mantendría el empate del alto."]],
  base:["menu","trees","R · trees. Los volúmenes en pies³ de las filas 1 y 9, 12 y 17, 21 y 26 forman tres pares docentes. Las valoraciones se simulan en euros por pie³. La alternativa externa vale cero.",[
    ["Corto",10,6,10.3,22.6],["Medio",12,6,21,33.8],["Largo",9,6,34.5,55.4]]],
  practica:["Cotizar dos lotes del catálogo","Fija el lote básico al pago máximo del tipo bajo. Calcula la renta mínima que conserva el tipo alto y el precio total máximo del lote grande que permite la separación débil. Los empates se resuelven a favor del lote previsto.","¿Qué comprobación harías antes de enviar el presupuesto?","Calcula cuánto obtiene cada tipo con cada lote y al salir. Los precios límite dejan al bajo indiferente frente a salir y al alto indiferente entre lotes. La separación depende del desempate."],
  cuenta:["Valor alto (€/pie³)|Valor bajo (€/pie³)|Lote básico (pies³)|Lote grande (pies³)","Renta del tipo alto (€)|Tarifa grande máxima (€)","(x-y)*z|x*w-a",(x,y,z,w)=>[(x-y)*z,y*z+x*(w-z)]],
  control:["Valor del comprador alto","€/pie³",7,18,(a,b,x,y,z,w)=>"Un euro más de valoración aumenta la renta en "+z.toLocaleString("es-ES")+" € y la tarifa del grande en "+(w-z).toLocaleString("es-ES",{maximumFractionDigits:2})+" €. El comprador alto siempre puede quedarse con el básico."],
  balance:(x,y,z,w)=>({titulo:"Utilidad del comprador con los precios límite · euros",cab:["Tipo","Salir","Básico","Grande"],filas:[
    ["Bajo",0,0,(y-x)*(w-z)],["Alto",0,(x-y)*z,(x-y)*z]]}),
  experimento:"Comprueba qué alternativas empatan en cada fila. Piensa qué descuento rompería ambos empates.",
  informe:["En el lote Medio, el comercial propone 125 € por el básico y 202 € por el grande. ¿Conseguirá que cada cliente elija su lote?",
    "El bajo obtiene 126 − 125 = 1 € en el básico y 202,80 − 202 = 0,80 € en el grande. El alto obtiene 252 − 125 = 127 € y 405,60 − 202 = 203,60 €. Ambos eligen estrictamente su lote. El grande admite un precio mayor, siempre inferior a 278,60 € para retener la preferencia estricta del alto con el básico a 125 €."],
  fallos:["Confundir precio unitario y pago total|Las restricciones comparan utilidades netas del lote completo.","Cobrar toda la disposición a pagar del alto|El básico le deja un excedente que hay que respetar.","Olvidar la exclusión|Cuando atender al bajo obliga a ceder demasiada renta, puede convenir ofrecer un solo contrato."],
  puente:"En 9.08 evalúa un plan básico y otro profesional de software. Antes de reducir el precio de entrada, calcula cuántos clientes profesionales cambiarían de plan y qué margen perderías.",
  dialogo:[
    "¿Qué información está oculta al ofrecer el catálogo?|La valoración unitaria del cliente, conocida por él antes de elegir.",
    "¿Por qué la tarifa pequeña afecta al ingreso del lote grande?|Determina la utilidad alternativa del comprador de valoración alta.",
    "¿Qué ocurre con la renta del alto si el lote básico desaparece y la salida vale cero?|En este modelo el vendedor puede extraer todo el valor del alto con participación débil.",
    "¿Cuándo deja de ser suficiente comparar dos lotes y la salida?|Si se permite acumular pedidos, revender o combinar contratos, también deben comprobarse esas desviaciones."
  ],
  examen:[
    ["Si θL = 4, θH = 7 y qL = 5, ¿qué renta mínima recibe el tipo alto al servir a ambos?",2,"35 €|Es su valoración bruta del básico.","20 €|Es el máximo pago del bajo.","15 €|La diferencia unitaria es 3 y se aplica a cinco unidades.","0 €|Podría imitar al bajo y ganar 15 €."],
    ["Con valores unitarios 3 y 8, si la cantidad aumenta en dos, el incremento compatible del pago está entre…",0,"6 y 16 €|Cada valoración multiplica las dos unidades adicionales.","3 y 8 €|Son valores por unidad.","0 y 6 €|Por debajo de 6 el bajo querría más cantidad.","16 y 22 €|Por encima de 16 el alto preferiría el básico."],
    ["Si ambas tarifas bajan un euro, para quien ya prefería estrictamente el grande…",3,"El básico pasa a ser mejor|Su utilidad aumenta lo mismo.","La diferencia se duplica|Un cambio común se cancela.","La salida mejora|La opción de salir sigue valiendo cero.","Se mantiene su preferencia|Gana un euro con cada compra."],
    ["Con coste q²/2, θL = 5, θH = 9 y π = 0,5, ¿qué cantidad básica maximiza el beneficio del menú?",1,"5|Es la cantidad eficiente con información completa.","1|Se resta 0,5 × 4 / 0,5 a cinco.","0|El ajuste no llega a cinco.","9|Es la cantidad del tipo alto."]
  ]
});
