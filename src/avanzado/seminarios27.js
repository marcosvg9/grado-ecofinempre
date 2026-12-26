import {taller} from "./tallerAplicado.js";
import {fmt} from "./comun.js";
import proyecto,{fuentes27} from "./proyecto27.js";

export default [
{
  titulo:"¿Puede empeorar el total si mejoran las dos tasas?",
  objetivo:"Separar la variación de tasas y la reasignación de población mediante la descomposición simétrica de Kitagawa.",
  modelo:[
    "La tasa global es la suma de las tasas de cada estrato multiplicadas por su peso en la población expuesta. Antes de comparar dos cohortes fija la definición de éxito y el denominador de cada estrato.",
    "Para cada producto de peso y tasa, el cambio exacto es el peso medio por el cambio de tasa más la tasa media por el cambio de peso. Las medias aritméticas reparten por igual la interacción. Con dos estratos, el cambio de peso de uno tiene signo opuesto al del otro.",
    "Esta contabilidad describe cuánto contribuye la mezcla. Atribuir la diferencia ajustada a una intervención exige además justificar la comparabilidad dentro de los estratos. Si la intervención altera el estrato elegido, ajustar por él puede ocultar un canal del efecto."
  ],
  aplicacion:"Dos itinerarios de acceso",
  analisis:[
    ["Antes","Con el 70 % de solicitudes en A y tasas del 80 y 30 %, se admite al 65 %."],
    ["Después","A recibe el 30 % y las tasas pasan al 85 y 35 %. El total cae al 50 %."],
    ["Reconcilia","La mejora interna aporta 5 puntos. La mezcla aporta −0,4 × 50 = −20 puntos. Suman −15."]
  ],
  casos:taller(["Cambio moderado","Concentración","Inversión"],[[50,4],[90,2],[20,8]],(w,d)=>[
    `A reunía el 60 % de solicitudes y pasa al ${w} %. Las tasas de A y B eran 70 y 20 %. Ambas suben ${d} puntos. Calcula la contribución de la mezcla y el cambio global.`,
    ["Mezcla (puntos)",(w-60)/2,"Multiplica la variación del peso en proporción por la brecha media."],
    ["Cambio total (puntos)",(w-60)/2+d,"Incorpora la mejora común."],
    "Las tasas se desplazan en paralelo.",
    `La brecha sigue en 50 puntos. La mezcla aporta (${w} − 60) × 0,5 = ${(w-60)/2}.`,
    `Suma ${d} puntos para obtener ${(w-60)/2+d}. La tasa inicial era el 50 %.`
  ]),
  preguntas:[
    ["¿Qué aporta promediar ponderaciones frente a elegir la cohorte inicial?","Se distribuye la interacción de forma simétrica y al invertir el tiempo cada componente cambia de signo."],
    ["¿Qué harías si un itinerario carece de solicitudes al inicio?","Su tasa inicial queda indefinida. Buscaría estratos comparables o separaría la entrada del nuevo itinerario y explicaría cualquier imputación."]
  ],
  test:[
    ["Si todos los pesos se mantienen, ¿qué componente desaparece?",2,["El de tasas","Pueden cambiar."],["El cambio total","Depende de las tasas."],["El de composición","Todos los cambios de peso son cero."],["La tasa inicial","Los pesos siguen sumando uno."]],
    ["Con una brecha media de 40 puntos, trasladar un 15 % del total del estrato alto al bajo aporta…",0,["−6 puntos","−0,15 por 40."],["6 puntos","Se pierde peso en el alto."],["−15 puntos","Es el cambio de peso."],["−40 puntos","Solo se mueve una fracción."]]
  ]
},
{
  titulo:"¿Cuánta información añade una segunda alerta?",
  objetivo:"Actualizar probabilidades con razones de verosimilitud y detectar evidencias duplicadas.",
  modelo:[
    "Las posibilidades relativas de un error son O = p/(1 − p). Una alerta positiva las multiplica por P(alerta | error) / P(alerta | registro correcto). La probabilidad posterior se recupera mediante O/(1 + O).",
    "Con dos alertas, el segundo cociente debe calcularse entre los registros que ya activaron la primera. Solo bajo independencia condicional en las dos clases se puede reutilizar la razón marginal de la segunda señal.",
    "Para validar un filtro hay que auditar también registros sin alerta. Si solo se revisan los positivos, puede estimarse su proporción de errores con una muestra representativa de ellos, pero quedan sin observar los falsos negativos."
  ],
  aplicacion:"Dos filtros en una encuesta",
  analisis:[
    ["Parte de la prevalencia","En 1000 registros hay 100 errores. El primer filtro marca 80 errores y 180 válidos."],
    ["Condiciona","El segundo retiene la mitad de los 80 errores y una décima parte de los 180 válidos."],
    ["Verifica","Quedan 40 errores entre 58 casos. Las posibilidades pasaron de 1/9 a 4/9 y luego a 20/9, equivalentes al 68,97 %."]
  ],
  casos:taller(["Duplicado","Auditoría externa","Señal inversa"],[[1,1],[4,2],[6,0.5]],(a,b)=>[
    `El 10 % de registros contiene errores. La primera alerta tiene razón de verosimilitud ${a}. Entre los ya marcados, la segunda tiene razón ${fmt(b,1)}. Calcula las probabilidades tras cada positivo.`,
    ["Tras el primero (%)",100*a/(9+a),"Las posibilidades de partida son 1 a 9."],
    ["Tras los dos (%)",100*a*b/(9+a*b),"Multiplica las posibilidades por la razón condicional."],
    "Convierte a porcentaje al final de cada actualización.",
    `Las primeras posibilidades son ${a}/9, equivalentes al ${fmt(100*a/(9+a))} %.`,
    `Tras multiplicar por la segunda razón se obtiene ${fmt(a*b,1)}/9. La probabilidad es ${fmt(100*a*b/(9+a*b))} %.`
  ]),
  preguntas:[
    ["¿Qué razón condicional tiene la copia exacta de una alerta ya observada?","Uno si ambas clases están presentes. La copia se activa con certeza en las dos."],
    ["¿Por qué puede caer la precisión positiva al aplicar el mismo algoritmo en otro sector?","Con sensibilidad y especificidad constantes, una prevalencia menor reduce las posibilidades previas y posteriores."]
  ],
  test:[
    ["Una señal con razón 0,5 aplicada a posibilidades de 2 a 1 deja una probabilidad del…",1,["25 %","Se operó sobre probabilidades."],["50 %","Las posibilidades se igualan."],["67 %","Es la probabilidad previa redondeada."],["100 %","Uno es la razón final."]],
    ["¿Qué diseño permite estimar la sensibilidad de un filtro?",3,["Contar alertas","Falta conocer errores."],["Verificar solo positivos","Se omiten errores sin alerta."],["Repetir el algoritmo","No verifica la verdad."],["Auditar una muestra aleatoria del universo","Se identifica la fracción de errores detectados."]]
  ]
},
{
  titulo:"¿Cuántos puntos desplaza el ancla una previsión?",
  objetivo:"Normalizar una diferencia experimental y calcular la precisión del desplazamiento.",
  modelo:[
    "Sortea dos cifras iniciales entre grupos independientes y conserva el resto del cuestionario. La diferencia de medias, alta menos baja, estima el efecto de asignar una versión si se observa el resultado sin selección diferencial.",
    "El índice de anclaje en medias divide ese efecto por la distancia entre cifras. Puede ser negativo o superar uno. Su interpretación como respuesta por unidad describe ese par de anclas y depende de la escala utilizada.",
    "Con grupos grandes independientes, el error estándar es la raíz de la suma de las dos varianzas muestrales divididas cada una por su tamaño. Si se sortean aulas completas, la incertidumbre debe reflejar la agrupación."
  ],
  aplicacion:"Expectativas de inflación",
  analisis:[
    ["Normaliza","Anclas del 2 y 8 % generan medias del 3 y 4,2 %. El índice vale 1,2/6 = 0,20."],
    ["Mide el ruido","Con 100 personas por grupo y desviaciones de 3 y 4 puntos, el error estándar de la diferencia es 0,5."],
    ["Acota","El intervalo normal del 95 % es 1,2 ± 0,98 puntos. Divide sus dos extremos por 6 para obtener el intervalo del índice."]
  ],
  casos:taller(["Reacción débil","Respuesta intensa","Contraste"],[[0.6,100],[3,400],[-1,100]],(d,n)=>[
    `Las anclas distan 10 puntos. La media del grupo alto menos la del bajo es ${fmt(d,1)} puntos. Hay ${n} personas independientes por grupo y desviaciones de 3 y 4. Usa 1,96.`,
    ["Índice en porcentaje",10*d,"Expresa la fracción de la distancia en tanto por cien."],
    ["Límite inferior del efecto (puntos)",d-9.8/Math.sqrt(n),"Resta el margen a la diferencia original."],
    "El segundo campo está en la escala de la variable observada.",
    `El índice es 100 × ${fmt(d,1)} / 10 = ${10*d} %.`,
    `El error es 5/√${n}. Al restar 1,96 errores quedan ${fmt(d-9.8/Math.sqrt(n),3)} puntos.`
  ]),
  preguntas:[
    ["¿Por qué conviene preguntar si la cifra inicial se consideró informativa?","Si se interpreta como una previsión experta, la respuesta podría reflejar aprendizaje. La asignación identifica el efecto de la pregunta, y el mecanismo requiere otra comparación."],
    ["¿Qué implica una respuesta diferencial a la encuesta tras ver el ancla?","Los grupos de participantes observados podrían diferir en sus previsiones iniciales. Compararía tasas de respuesta y estudiaría cotas de sensibilidad."]
  ],
  test:[
    ["Cuadruplicar ambas muestras manteniendo las varianzas hace que el error estándar…",2,["Se duplique","Aumenta la precisión."],["Se divida por cuatro","Eso ocurre con la varianza."],["Se reduzca a la mitad","Depende de la raíz del tamaño."],["Quede igual","El tamaño entra en el cálculo."]],
    ["Un índice de 1,2 en escala unitaria significa que…",1,["Hay un error seguro","El índice carece de cota superior."],["El efecto supera en un 20 % la distancia","La diferencia es 1,2 veces la separación."],["Responde el 12 %","No mide respuesta."],["El valor p supera uno","Son magnitudes distintas."]]
  ]
},
{
  titulo:"¿Qué ganancia compensa una pérdida?",
  objetivo:"Distinguir curvatura, referencia y peso relativo de las pérdidas en una apuesta mixta.",
  modelo:[
    "Fija el statu quo como referencia. Valora ganar G con √G y perder L con −λ√L, donde L es la magnitud positiva de la pérdida. Las pendientes se aplanan al alejarse de la referencia en ambos dominios.",
    "Con dos resultados equiprobables y pesos de decisión iguales, la indiferencia frente a cero exige √G = λ√L. Elevar al cuadrado da G = λ²L. En la variante lineal el umbral sería λL.",
    "Un punto de indiferencia identifica λ solo dada la curvatura y la relación de pesos. Con pesos distintos, el umbral depende también del cociente entre el peso de perder y el de ganar. Conviene variar probabilidades y cuantías por separado."
  ],
  aplicacion:"Incentivo por terminar un encargo",
  analisis:[
    ["Fija el contrato","Se pueden perder 25 euros o ganar 81 con igual probabilidad."],
    ["Valora","Con λ = 2, el valor medio es (9 − 10)/2 = −0,5 aunque la esperanza monetaria sea positiva."],
    ["Rediseña","Con 100 euros de premio se alcanza la indiferencia. Una aceptación estricta exige superar ese importe."]
  ],
  casos:taller(["Prima pequeña","Mayor asimetría","Referencia estable"],[[16,1.5],[36,2],[64,1.25]],(l,k)=>[
    `La pérdida posible es de ${l} € y λ vale ${fmt(k)}. Ganar y perder tienen pesos iguales. Halla la ganancia de indiferencia con raíz cuadrada y con valor lineal.`,
    ["Con raíz (€)",l*k*k,"Eleva al cuadrado el coeficiente antes de multiplicar."],
    ["Lineal (€)",l*k,"Iguala la ganancia al coste ponderado."],
    "La misma función de curvatura afecta a ambos signos.",
    `El premio con raíz debe satisfacer √G = ${fmt(k)} × ${Math.sqrt(l)}. Así G = ${l*k*k}.`,
    `En el modelo lineal bastan ${l*k} euros. La distancia se debe a la curvatura impuesta.`
  ]),
  preguntas:[
    ["¿Qué cambia si el trabajador ya considera el premio parte de su salario?","El cobro puede situarse en la referencia y su ausencia percibirse como pérdida. Hay que recodificar los resultados respecto al ingreso esperado."],
    ["¿Cómo explorarías si λ es estable entre apuestas?","Elicitaría umbrales con varias pérdidas y probabilidades. Con pesos iguales y raíz, el cociente G/L debería ser constante."]
  ],
  test:[
    ["Con raíz y pesos iguales, duplicar λ a pérdida fija multiplica el umbral por…",3,["Uno","Sí depende de λ."],["Dos","Corresponde al modelo lineal."],["Ocho","La potencia es dos."],["Cuatro","El umbral contiene λ al cuadrado."]],
    ["Con λ = 1 y pesos iguales, ¿qué premio equilibra una pérdida de 49 €?",0,["49 €","Las magnitudes se compensan."],["7 €","Es la valoración de 49."],["98 €","Se duplicó la pérdida."],["2401 €","Se cuadró dos veces."]]
  ]
},
{
  titulo:"¿Cuánto pagarías por comprometerte hoy?",
  objetivo:"Calcular el valor de restringir una decisión futura cuando se anticipa un cambio de preferencias.",
  modelo:[
    "En la fecha 0 se compara realizar una tarea en 1, con coste C y beneficio B en 2, frente a abandonarla y obtener cero. Con descuento cuasihiperbólico, las utilidades futuras pesan βδ y βδ². La tarea interesa hoy cuando δB supera C.",
    "Al llegar la fecha 1, el coste ya es inmediato. El agente realiza la tarea si βδB supera C. Para β menor que uno existe un intervalo donde se prefiere planificar la acción y luego se abandona.",
    "Quien anticipa el abandono puede contratar en 0 un compromiso que garantice la tarea. Con utilidad lineal, su precio máximo pagadero hoy es βδ(δB − C) si hay reversión estricta. Si ya iba a realizarla sin contrato, el valor incremental es cero."
  ],
  aplicacion:"Una matrícula vinculante",
  analisis:[
    ["Decide mañana","Con B = 100, C = 70, δ = 0,9 y β = 0,6, el saldo en 1 sería 54 − 70 = −16."],
    ["Vuelve a hoy","La tarea garantizada vale 0,54 × (90 − 70) = 10,80."],
    ["Compara alternativas","Una comisión de 8 hoy deja 2,80 de excedente. Una de 12 supera lo que se gana evitando el abandono."]
  ],
  casos:taller(["Abandono previsto","Acción voluntaria","Proyecto caro"],[[70,0.5],[60,0.8],[95,0.7]],(c,b)=>[
    `B = 100 en la fecha 2, C = ${c} en la 1, β = ${fmt(b,1)} y δ = 0,9. El agente anticipa sus decisiones. Calcula el saldo de actuar visto en 1 y el máximo pago hoy por forzar la acción, cero si carece de valor positivo.`,
    ["Saldo en 1 (€)",90*b-c,"Descuenta el beneficio y resta el coste inmediato."],
    ["Pago máximo en 0 (€)",90*b<c?Math.max(0,b*0.9*(90-c)):0,"Compara con la conducta sin compromiso."],
    "El precio se paga hoy, fuera del descuento.",
    `En 1 queda ${fmt(90*b)} − ${c} = ${fmt(90*b-c)}. En 0 la tarea vale ${fmt(b*0.9*(90-c))}.`,
    90*b>=c?"La realizará de todos modos. El contrato no añade valor.":c>90?"También en 0 se prefiere abandonar. El pago máximo es cero.":"Sin contrato abandonaría. El valor íntegro de la tarea en 0 marca el precio máximo."
  ]),
  preguntas:[
    ["¿Por qué un agente ingenuo puede rechazar un compromiso valioso?","Cree que mañana cumplirá voluntariamente. Al sobrestimar el resultado sin contrato infravalora el cambio de conducta."],
    ["¿Qué riesgo introduce un coste futuro incierto?","La obligación elimina la posibilidad de abandonar ante un coste excepcional. El valor de esa flexibilidad reduce la disposición a pagar."]
  ],
  test:[
    ["Si β = 1 y δ es constante, en este modelo determinista…",1,["Desaparece toda impaciencia","δ puede ser menor que uno."],["Se conserva la ordenación temporal","Ambos criterios usan δB frente a C."],["Siempre se abandona","Depende de los pagos."],["El contrato vale B","No añade cumplimiento."]],
    ["¿Qué flujo pesa βδ² en la fecha 0?",2,["La comisión actual","Es inmediata."],["El coste en 1","Pesa βδ."],["El beneficio en 2","Se aplican dos periodos y un factor presente."],["El saldo en 1 visto desde 1","Se valora en esa fecha."]]
  ]
},
{
  titulo:"¿Es hundido todo el coste de una entrada?",
  objetivo:"Valorar la mejor alternativa de reventa cuando el precio pagado ya forma parte del pasado.",
  modelo:[
    "Al decidir si asistir, expresa todo en equivalentes monetarios desde hoy. La utilidad de asistir es el disfrute menos desplazamiento y tiempo. El desembolso histórico común a todas las ramas desaparece al restarlas.",
    "Si se puede revender, dejar de hacerlo tiene coste de oportunidad. Con probabilidad de venta p, ingreso neto R y tarifa de anuncio fija F, el valor esperado de anunciar es pR − F si un intento fallido impide asistir.",
    "Una persona neutral al riesgo compara asistir con el máximo entre anunciar y dejar caducar. Si puede asistir tras fracasar la venta, cambia el árbol. Hay que incluir el valor de esa rama antes de decidir."
  ],
  aplicacion:"Un abono ya pagado",
  analisis:[
    ["Valora la tarde","Disfrute 50, transporte 8 y tiempo 12 dejan 30 euros."],
    ["Valora la venta","Con probabilidad 0,6 de cobrar 60 y coste fijo 3, anunciar vale 33."],
    ["Decide","Se gana 3 en expectativa al anunciar. El pago original de 90 se resta en ambas ramas si se calcula el balance completo."]
  ],
  casos:taller(["Pocos compradores","Demanda alta","Ingreso incierto"],[[20,50],[80,60],[50,4]],(p,r)=>[
    `Pagaste 85 €. Asistir vale 32 € netos. Anunciar cuesta 3 € siempre e impide asistir. La probabilidad de ingresar ${r} € es del ${p} %. Puedes dejar caducar gratis. Supón neutralidad al riesgo.`,
    ["Valor de anunciar (€)",p*r/100-3,"La tarifa se paga también si falla la venta."],
    ["Ventaja de asistir (€)",32-Math.max(0,p*r/100-3),"Resta la mejor alternativa disponible."],
    "Incluye la opción de no hacer nada.",
    `Anunciar vale ${p*r/100} − 3 = ${p*r/100-3} euros.`,
    `Frente a la mejor alternativa quedan 32 − ${Math.max(0,p*r/100-3)} = ${32-Math.max(0,p*r/100-3)} euros.`
  ]),
  preguntas:[
    ["¿Qué pasa si se ofrece un reembolso garantizado parcial?","El importe recuperable entra como alternativa actual. Al asistir se renuncia a él."],
    ["¿Cómo separar el efecto del precio pagado del interés por el evento?","Asignaría descuentos aleatorios tras una compra vinculante, igualando información y posibilidades de reventa. Controlaría los posibles efectos renta."]
  ],
  test:[
    ["Si el intento fallido permite asistir y asistir vale 20, ¿qué se suma a pR − F?",0,["(1 − p) × 20","Solo se asiste al fallar."],["20","Se pondera por la probabilidad."],["p × 20","Es la rama de venta."],["El precio histórico","Es común."]],
    ["Una comisión de 4 solo al vender, con éxito del 25 %, cuesta en esperanza…",3,["4 €","Sería fija."],["3 €","Pondera por el fracaso."],["16 €","Divide por la probabilidad."],["1 €","Un cuarto de cuatro."]]
  ]
},
{
  titulo:"¿Ahorran más personas o aporta más cada participante?",
  objetivo:"Descomponer el efecto de una inscripción automática sin confundir selección con respuesta individual.",
  modelo:[
    "Si quienes no participan aportan cero, la tasa media sobre el salario es el producto de la fracción de participantes p y la media de sus tasas individuales m. Esta media da el mismo peso a cada trabajador. Dividir aportaciones totales por masa salarial cambia los pesos.",
    "Para pasar del grupo de referencia al de inscripción automática, cambia primero p manteniendo m inicial. El margen extensivo aporta (p₁ − p₀)m₀. Después sustituye m y obtienes p₁(m₁ − m₀). La suma es exacta y el reparto depende del orden.",
    "Aunque la asignación sea aleatoria, observar solo a los participantes selecciona según una decisión posterior. Una menor media condicionada puede deberse a nuevos participantes que ahorran poco. Para el efecto sobre todos los elegibles conserva los ceros."
  ],
  aplicacion:"Lectura conjunta de los paneles A y B de Roshan",
  analisis:[
    ["Recupera las medias","Con las cifras publicadas redondeadas, 2,70/0,28 ≈ 9,64 % entre participantes de referencia y 4,47/0,68 ≈ 6,57 % con inscripción automática."],
    ["Fija el orden","El aumento de participación aporta unos 3,86 puntos al mantener la tasa inicial por participante."],
    ["Interpreta el resto","El segundo término aporta unos −2,09 puntos. El efecto total de 1,77 puntos es compatible con cambios de composición entre participantes."]
  ],
  casos:taller(["Nuevas altas","Refuerzo","Menos partícipes"],[[70,5],[60,9],[30,10]],(p,m)=>[
    `Inicialmente participa el 40 % y aporta en promedio el 8 % del salario entre quienes participan. Después participa el ${p} % con media condicionada del ${m} %. Cambia primero la participación.`,
    ["Margen extensivo (puntos)",(p-40)*8/100,"Mantén la tasa condicionada en 8."],
    ["Segundo término (puntos)",p*(m-8)/100,"Usa el peso final para el cambio de la media condicionada."],
    "La tasa media inicial de toda la plantilla es del 3,2 %.",
    `El cambio de peso aporta (${p} − 40) × 8 / 100 = ${fmt((p-40)*8/100)} puntos.`,
    `El segundo término es ${fmt(p*(m-8)/100)}. La suma coincide con ${fmt(p*m/100)} − 3,20.`
  ]),
  preguntas:[
    ["¿Puede caer la media condicionada sin que ningún ahorrador inicial reduzca su tasa?","Sí. Basta con incorporar personas con tasas inferiores a la media anterior."],
    ["¿Qué información falta para inferir la cantidad total aportada a partir de la tasa individual media?","Los salarios y su asociación con las tasas. Se necesitan los productos salario por tasa o una media ponderada por salario y la masa salarial."]
  ],
  test:[
    ["¿Qué comparación conserva la asignación experimental del valor inicial?",3,["Solo quienes mantienen el 5 %","El cumplimiento se elige."],["Solo participantes","Participar depende del tratamiento."],["Los saldos más altos","Se selecciona por resultado."],["Todos según su grupo asignado","Se conserva el contraste inicial si hay seguimiento completo."]],
    ["Si participa el 25 % con una tasa media del 6 %, la media individual incluyendo ceros es…",1,["6 %","Excluye ceros."],["1,5 %","0,25 × 6."],["24 %","Se dividió por el peso."],["3 %","Supone que participa la mitad."]]
  ],
  proyecto,fuentes:fuentes27
},
{
  titulo:"¿A quién conviene enviar el recordatorio?",
  objetivo:"Comparar cobertura universal y focalización bajo errores de clasificación y costes de atención.",
  modelo:[
    "Define el excedente incremental frente a no contactar. Si un destinatario obtiene beneficio B con probabilidad p y en el otro caso sufre daño D, el valor esperado neto de un coste de contacto c es pB − (1 − p)D − c.",
    "Con B y D positivos, el umbral de rentabilidad es p = (D + c)/(B + D). La probabilidad pertinente es la de beneficio atribuible al contacto. Un modelo que predice quién actuará de todos modos puede ordenar mal a los destinatarios.",
    "Con capacidad limitada y costes iguales, prioriza excedentes positivos mayores. Contrasta los beneficios con un grupo aleatorio sin contacto y audita la distribución del daño. Una ganancia agregada puede concentrar pérdidas en un colectivo."
  ],
  aplicacion:"Avisos de renovación",
  analisis:[
    ["Valora","Evitar un olvido vale 12 euros, molestar cuesta 3 y enviar cuesta 0,75. La probabilidad mínima es 3,75/15 = 25 %."],
    ["Segmenta","Con p del 40 % el excedente por aviso es 2,25 euros. Con el 10 % es −2,25."],
    ["Compara","Si hay 100 personas por grupo, avisar a todas deja cero. Limitarse al primer grupo deja 225 antes de pagar por la clasificación."]
  ],
  casos:taller(["Grupo prioritario","Beneficio moderado","Saturación"],[[60,100],[25,200],[10,300]],(p,n)=>[
    `Cada aviso cuesta 1 €. Con probabilidad ${p} % produce un beneficio de 14 € y en el resto un daño de 2 €. Calcula el saldo esperado de contactar a ${n} personas y el coste por aviso que equilibraría el programa.`,
    ["Saldo agregado (€)",n*(16*p/100-3),"Resta el coste por persona y multiplica por el tamaño."],
    ["Coste de equilibrio por aviso (€)",16*p/100-2,"El umbral es el beneficio esperado descontado el daño. Admite valores negativos."],
    "Un umbral negativo exigiría una compensación incluso con envío gratuito.",
    `Antes del coste se esperan 16 × ${p}/100 − 2 = ${fmt(16*p/100-2)} euros por persona.`,
    `Resta 1 y multiplica por ${n}. El saldo es ${fmt(n*(16*p/100-3))} euros.`
  ]),
  preguntas:[
    ["¿Cuánto pagarías por segmentar si también puedes renunciar al programa?","Como máximo la diferencia entre el bienestar focalizado y el mejor de los valores de cobertura universal y ausencia de intervención."],
    ["¿Qué medirías para detectar fatiga acumulada?","Sortearía frecuencias de envío y seguiría bajas, atención a futuros avisos, costes declarados y resultados finales durante varios periodos."]
  ],
  test:[
    ["Si sube el coste unitario y lo demás permanece fijo, el umbral de probabilidad…",0,["Aumenta","Hace falta más beneficio esperado."],["Disminuye","El coste entra sumando."],["Permanece fijo","El coste sí cuenta."],["Se vuelve negativo","Con costes positivos el numerador es positivo."]],
    ["Con capacidad para 100 avisos y solo 60 excedentes positivos, si los demás son negativos conviene enviar…",2,["100","Los últimos destruyen valor."],["40","Es la capacidad sobrante."],["60","La capacidad es un máximo."],["Ninguno","Se perderían beneficios."]]
  ]
}
];
