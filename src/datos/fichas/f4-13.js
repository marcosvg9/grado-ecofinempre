import {operacion,lotes,madera} from "../../avanzado/operaciones.js";

export default operacion("4.13",{
  requiere:"4.01 Álgebra y optimización · 2.04 Tecnología y producción",
  texto:[
    "Un taller vende dos piezas divisibles. A aporta 40 € y consume dos pies cúbicos de madera y una hora. B aporta 35 € y consume un pie cúbico y dos horas. El comercial pide priorizar A por su mayor margen. Compras propone B porque aprovecha mejor la madera. Ambos ignoran un recurso.",
    "Dibuja los semiplanos de capacidad y conserva la zona factible del primer cuadrante. Una recta de isomargen se desplaza hasta tocar el último punto alcanzable. Si coincide con un lado, todo ese segmento es óptimo.",
    "Los rendimientos son constantes y aditivos. Si hay costes de encendido, mínimos de pedido o piezas indivisibles, la región continua sigue siendo útil para acotar el resultado, pero el plan necesita otras restricciones."
  ],
  teoria:["Dos formas de certificar el máximo",
    "El primal maximiza 40A + 35B con 2A + B ≤ M, A + 2B ≤ H y cantidades no negativas. En la intersección, A = (2M − H)/3 y B = (2H − M)/3. Comprueba los signos antes de aceptar el vértice.",
    "El dual minimiza Mu + Hv con 2u + v ≥ 40, u + 2v ≥ 35 y u,v ≥ 0. Cada producto queda valorado como mínimo a su margen. Al sumar las desigualdades, cualquier plan factible queda acotado por el coste imputado de los recursos.",
    "Con ambos productos positivos, la holgura complementaria exige igualdades en el dual. Resultan u = 15 €/pie³ y v = 10 €/h. Si M/2 < H < 2M, el plan agota ambos recursos y alcanza 15M + 10H. En los extremos la derivada puede cambiar de un lado al otro."
  ],
  ejemplo:["Un pedido adicional de horas",["Plan","Con M = 120 y H = 90, produce 50 de A y 20 de B. El margen suma 2.700 €."],["Certificado","120 × 15 + 90 × 10 = 2.700 €. Coinciden la cota dual y el plan factible."],["Oferta","Doce horas más permiten 46 A y 28 B. El margen sube 120 €. Pagar 95 € deja una ganancia de 25 €."]],
  base:["dual","trees",madera,lotes.map((y,i)=>["L"+(i+1),[75,100,150][i],y])],
  practica:["Planificar tres lotes de madera","Usa M = y y H = Mx/100 horas. La escala x expresa horas por cada cien pies cúbicos. Se permiten fracciones y se venden todas las piezas.","¿Cómo verificas el óptimo sin enumerar vértices?","Sustituye las cantidades en ambas capacidades. Su margen debe coincidir con 15M + 10H y ambas cantidades deben ser no negativas."],
  cuenta:["Horas por 100 pies³|Madera (pies³)","Producción A|Producción B","y*(2-x/100)/3|y*(2*x/100-1)/3",(x,y)=>[y*(2-x/100)/3,y*(2*x/100-1)/3]],
  control:["Intensidad de trabajo","h por 100 pies³",50,200,(a,b)=>Math.min(a,b)<1e-8?"Una pieza desaparece del plan. Recalcula los precios si cruzas este punto.":"Se producen ambas piezas. Una hora adicional vale 10 € mientras se mantenga la base."],
  experimento:"Localiza dónde desaparece cada producto. Interpreta el valor de una hora extra.",
  informe:["En L1 te ofrecen 20 horas por 230 €. Calcula cuánto pagarías como máximo.","Dispones de 162 pies³ y 121,5 horas. Pasar a 141,5 mantiene la base. El máximo es 200 €, así que la oferta reduce el margen neto en 30 €."],
  fallos:["Maximizar ingresos|Descuenta costes variables antes de comparar usos del recurso.","Extrapolar el dual|Tras agotar la madera produciendo solo B, más horas carecen de valor."],
  puente:"En 9.12 compara la oferta del proveedor con el coste evitable más el valor de las horas liberadas. Solo imputa las horas que admiten un uso alternativo.",
  dialogo:["¿Qué representa una variable dual?|El valor marginal de relajar una restricción dentro de un intervalo estable.","¿Qué prueba una brecha dual nula?|Que ambos planes factibles son óptimos.","¿Puede sobrar un recurso valioso en el mercado?|Sí. Su valor marginal dentro de este taller puede ser cero.","¿Por qué comprobar los ejes?|Una solución óptima puede producir un solo bien."],
  examen:[
    ["Con M = H = 90, ¿cuántas unidades de A produce el vértice interior?",1,"45|Usa solo madera.","30|Ambos recursos se agotan con 30 A y 30 B.","60|Suma las piezas.","90|Confunde horas con unidades."],
    ["Una restricción presenta holgura positiva en el óptimo. Su precio dual óptimo es…",3,"El margen unitario|Depende del producto.","Siempre negativo|El signo aquí es no negativo.","El coste histórico|Es un coste contable.","Cero|Lo exige la complementariedad."],
    ["¿Qué certifica un dual factible de 850 € en maximización?",0,"El máximo no supera 850 €|Es una cota superior.","Ganancia mínima de 850 €|Invierte la desigualdad.","Un plan ejecutable de 850 €|Falta el primal.","Un óptimo único|Puede haber empates."],
    ["Si H supera 2M, una hora más permite ganar…",2,"10 €|Ese precio rige en el interior.","15 €|Es el valor interior de la madera.","0 €|La madera ya limita toda la producción.","35 €|Es el margen completo de B."]
  ]
});
