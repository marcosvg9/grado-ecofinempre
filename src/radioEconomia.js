export const colecciones={
  macro:{nombre:"Macroeconomía",titulo:"Del titular del PIB a la economía de casa",descripcion:"Compara el crecimiento medio con el ritmo trimestral y distingue los intereses de la cuota de una hipoteca.",lista:["3.14","3.16"]},
  fiscal:{nombre:"Finanzas públicas",titulo:"¿En qué año cuenta la factura?",descripcion:"Sigue el gasto de un ayuntamiento desde la entrega hasta el pago. Después cambia de escala y examina la deuda de un país.",lista:["18.09","3.11"]},
  historia:{nombre:"Historia económica",titulo:"Dos crisis vistas desde el mostrador",descripcion:"Una panadería durante la Gran Depresión y una fábrica ante la crisis del petróleo. Separa las cifras históricas de los supuestos de cada negocio.",lista:["11.04","11.06"]},
  prediccion:{nombre:"Predicción",titulo:"¿Cuánta harina pedirías?",descripcion:"Elige un modelo antes de abrir el sobre de febrero. Después, usa dos papeles y una taza para averiguar cuánto depende tu decisión de cada semana.",lista:["23.12","4.03"]},
  inferencia:{nombre:"Inferencia",titulo:"¿Funciona el curso de empleo?",descripcion:"Estima la probabilidad de encontrar trabajo y averigua qué se puede atribuir al programa cuando las plazas dependen de una nota de corte.",lista:["4.15","20.06"]},
  bancos:{nombre:"Bancos centrales",titulo:"El día de la decisión",descripcion:"Vota con una regla sencilla. Después, pasa a la mesa de análisis y separa el movimiento previsto de la sorpresa monetaria.",lista:["3.13","23.03"]}
};
export const serieDe=codigo=>Object.keys(colecciones).find(k=>colecciones[k].lista.includes(codigo));
const prueba=(pregunta,opciones,correcta,razon)=>({pregunta,opciones,correcta,razon});
export const radio={
  "3.14":{
    titulo:"Crecer sin avanzar",materia:"Arrastre del PIB",
    pregunta:"La media del año anterior fue 100 y el último trimestre cerró en 103. Este año se mantiene en 102 desde el primer trimestre. ¿Publicarías que la economía se acelera?",
    modelo:"La media aumenta un 2 %, pero el primer trimestre cae un 0,97 % respecto a 103 y los otros tres quedan planos. El arrastre era del 3 %. El nuevo perfil resta un punto a ese escenario. Para hablar de aceleración compararía tasas trimestrales consecutivas y comprobaría el ajuste estacional.",
    clave:"¿He indicado el denominador de cada tasa y el supuesto del arrastre?",
    reglas:"Índice trimestral de volumen ajustado. Fijamos la media anterior en 100. El cierre anterior es C y los cuatro trimestres nuevos valen N. El arrastre es C − 100 y el crecimiento anual N − 100, en %. Al mover C se supone que los otros tres trimestres anteriores se compensan para mantener la media en 100.",
    controles:[["Cierre del año anterior",95,105,0.5,"índice"],["Nivel de los cuatro trimestres nuevos",95,105,0.5,"índice"]],
    base:[100,100],fin:[103,102],escenas:[[100,100],[103,103],[103,103],[103,103],[103,102],[103,102]],
    reto:"Mantén el cierre en 103. ¿Qué niveles nuevos permiten que la media anual crezca mientras el primer trimestre cae?",
    calcular:(c,n)=>[["Arrastre",c-100,"%"],["Primer trimestre",100*(n-c)/c,"%"],["Media anual · variación",n-100,"%"]],
    prueba:prueba("Si los cuatro trimestres nuevos valen 101, ¿cuál es el crecimiento medio anual?",["−1,94 %","+1 %","+3 %"],1,"Compara 101 con la media previa de 100. El −1,94 % compara 101 con el cierre de 103.")
  },
  "3.16":{
    titulo:"Dos vecinos y una subida de tipos",materia:"Transmisión monetaria",
    pregunta:"Dos hogares deben 120.000 € cada uno. Solo uno revisa hoy su tipo, que sube un punto. ¿Cuánto consumo mensual se pierde si absorbe el 40 % del sobrecoste con ahorro?",
    modelo:"A capital constante, los intereses del hogar variable aumentan en 1.200 € anuales, unos 100 € al mes. Reduce el ahorro en 40 € y el consumo en 60 €. En el contrato fijo no hay cambio inmediato. Para generalizar necesito el calendario de revisión, la amortización y el efecto sobre los ahorradores.",
    clave:"¿He separado el gasto por intereses, el cambio de la cuota y la reacción del consumo?",
    reglas:"Ejercicio de flujo de caja a capital fijo, sin comisiones. El incremento mensual de intereses es 120.000 × subida en puntos / 1.200. Se reparte entre menor ahorro y menor consumo. Solo se simula el hogar que revisa el tipo. En un préstamo amortizable también cambia el principal que se devuelve cada mes.",
    controles:[["Subida del tipo",0,3,0.1,"pp"],["Parte absorbida por el ahorro",0,100,5,"%"]],
    base:[0,0],fin:[1,40],escenas:[[0,0],[0,0],[1,0],[1,0],[1,40],[1,40]],
    reto:"Duplica la subida del tipo y ajusta el porcentaje financiado con ahorro hasta mantener la caída del consumo en 60 €.",
    calcular:(p,s)=>[["Interés adicional",100*p,"€/mes"],["Cambio del ahorro",-p*s,"€/mes"],["Cambio del consumo",-p*(100-s),"€/mes"]],
    prueba:prueba("El tipo sube dos puntos. ¿Qué fracción del coste debe absorber el ahorro para que el consumo caiga solo 60 €?",["30 %","40 %","70 %"],2,"De los 200 € adicionales, 140 € salen del ahorro. El 30 % restante reduce el consumo.")
  },
  "18.09":{
    titulo:"La factura que cruzó el año",materia:"Caja y devengo",
    pregunta:"Tesorería ha pagado 90.000 €. Al abrir el ejercicio había 10.000 € pendientes y al cerrarlo quedan 20.000 €. Reconcilia los pagos y el gasto por material consumido.",
    modelo:"El gasto asciende a 100.000 €. Resto 10.000 € que cancelan la obligación anterior y sumo 20.000 € por entregas del ejercicio sin pagar. En febrero el pago extingue una cuenta pendiente. Registrarlo otra vez como compra duplicaría el gasto. Verificaría albaranes y saldos de proveedores.",
    clave:"¿He identificado el momento de la entrega y los dos signos del ajuste?",
    reglas:"Pagos del ejercicio fijos en 90 miles de euros. Se supone que el material se acepta y consume al entregarse. Gasto = pagos + pendientes finales − pendientes iniciales. Solo hay deudas comerciales por estas compras, sin anticipos, bajas ni reclasificaciones. Para conciliar el saldo total con el SEC harían falta otros ajustes.",
    controles:[["Pendiente al inicio",0,50,1,"miles de €"],["Pendiente al cierre",0,50,1,"miles de €"]],
    base:[0,0],fin:[10,20],escenas:[[0,20],[0,0],[0,20],[10,0],[10,20],[10,20]],
    reto:"Invierte los saldos pendientes. Con los mismos pagos, ¿en qué dirección cambia el gasto respecto a la caja?",
    calcular:(a,b)=>[["Pagos",90,"miles de €"],["Ajuste de devengo",b-a,"miles de €"],["Gasto",90+b-a,"miles de €"]],
    prueba:prueba("Quedan 5.000 € al cierre y había 15.000 € al inicio. Con 90.000 € de pagos, ¿cuánto se ha devengado?",["80.000 €","90.000 €","100.000 €"],0,"La deuda con proveedores se reduce en 10.000 €. Parte de la caja atiende gastos de otro ejercicio.")
  },
  "3.11":{
    titulo:"Más deuda, menos peso",materia:"Dinámica de la deuda",
    pregunta:"El PIB inicial y la deuda inicial son de 100 M€ cada uno. El tipo efectivo es el 3 %. Compara un crecimiento nominal del 5 % con otro del 1 % y calcula el saldo primario estabilizador.",
    modelo:"Sin saldo primario ni ajustes, la deuda asciende a 103 M€. Con PIB de 105 M€ representa el 98,10 %. Con PIB de 101 M€ representa el 101,98 %. En el segundo escenario, un superávit primario de 2 M€ devuelve la ratio al 100 %. Equivale al 1,98 % del PIB final.",
    clave:"¿He precisado si el saldo está en euros o en proporción al PIB final?",
    reglas:"Deuda final = 100 + 3 − saldo primario en millones. PIB final = 100 × (1 + crecimiento nominal / 100). Un saldo positivo es superávit. Sin ajustes entre déficit y deuda. Para conservar la ratio inicial del 100 %, la deuda final debe igualar al PIB final.",
    controles:[["Crecimiento nominal",-5,10,0.5,"%"],["Saldo primario",-6,8,0.5,"M€"]],
    base:[3,0],fin:[5,0],escenas:[[3,0],[3,0],[3,0],[5,0],[5,0],[1,0]],
    reto:"Con crecimiento nominal del 1 %, busca el superávit que devuelve la ratio al 100 %. ¿En qué unidades lo has calculado?",
    calcular:(g,s)=>[["Deuda final",103-s,"M€"],["PIB nominal final",100+g,"M€"],["Deuda sobre PIB",100*(103-s)/(100+g),"%"]],
    prueba:prueba("El PIB nominal cae un 2 %. ¿Qué saldo mantiene la ratio inicial?",["Déficit de 2 M€","Superávit de 5 M€","Superávit de 3 M€"],1,"El PIB termina en 98 M€. Los 5 M€ cubren los 3 M€ de intereses y reducen la deuda en 2 M€.")
  },
  "11.04":{
    titulo:"Mil barras para pagar una deuda",materia:"Gran Depresión y deflación",
    fuente:["Federal Reserve History · The Great Depression","https://www.federalreservehistory.org/essays/great-depression","La contracción estadounidense comenzó en 1929 y hubo pánicos bancarios en 1930 y 1931. Las cifras de la panadería son ficticias."],
    pregunta:"¿Cómo puede una caída de precios del 20 % elevar un 25 % la carga de una deuda fija expresada en barras de pan?",
    modelo:"Con 100 dólares de deuda a 10 centavos por barra hacen falta ingresos de 1.000 barras. A 8 centavos hacen falta 1.250. Si la deuda también baja un 20 %, bastan de nuevo 1.000. Es un ejemplo de deflación de deudas. No conocemos los costes ni podemos explicar toda la depresión con este mecanismo.",
    clave:"¿He distinguido el importe nominal, su equivalencia en producto y el margen efectivo?",
    reglas:"La deuda inicial es 100 dólares. Barras equivalentes = 100 × deuda en dólares / precio en centavos. Se admiten fracciones como unidad de medida. La comparación usa ingresos brutos, sin costes ni intereses.",
    controles:[["Precio de la barra",5,15,0.5,"centavos"],["Reducción de la deuda",0,50,5,"%"]],
    base:[10,0],fin:[8,0],escenas:[[10,0],[10,0],[10,0],[8,0],[8,0],[8,20]],
    reto:"Baja el precio a ocho centavos. ¿Cuánto debe perdonar el banco para recuperar la carga inicial?",
    calcular:(p,q)=>[["Deuda nominal",100-q,"$"],["Equivalencia en pan",100*(100-q)/p,"barras"],["Cambio de la carga",10*(100-q)/p-100,"%"]],
    prueba:prueba("A cinco centavos y con una quita del 25 %, ¿cuántas barras equivalen a la deuda?",["750","1.250","1.500"],2,"Quedan 75 dólares. Dividir por 0,05 da 1.500 barras. Una quita del 25 % solo compensa parte de la caída del precio.")
  },
  "11.06":{
    titulo:"El barril y la fábrica",materia:"Crisis del petróleo de 1973",
    fuente:["Federal Reserve History · Oil Shock of 1973–74","https://www.federalreservehistory.org/essays/oil-shock-of-1973-74","Los precios de 2,90 y 11,65 dólares por barril son históricos. El factor cuatro es un redondeo didáctico. El consumo y los costes de la fábrica son ficticios."],
    pregunta:"¿Por qué un precio del combustible cuatro veces mayor no implica que la fábrica cuadruplique el precio de sus productos?",
    modelo:"De cada 100 dólares de coste inicial solo 10 corresponden al combustible. Con intensidad constante pasan a 40 y el coste total a 130. Si se reduce el consumo a la mitad, el coste queda en 110. El precio de venta también depende del margen, la demanda y la competencia. Falta valorar la inversión necesaria para ahorrar energía.",
    clave:"¿He separado el precio del insumo, el coste de producir y la traslación al precio de venta?",
    reglas:"Coste inicial por pieza de 100 dólares, con 90 de costes no energéticos constantes. Gasto energético = 10 × factor de precio × (1 − ahorro físico / 100). Se omite la inversión para adaptar el proceso. El aumento de coste por pieza no equivale a inflación agregada.",
    controles:[["Factor de precio",1,5,0.25,"veces"],["Ahorro de combustible por pieza",0,80,5,"%"]],
    base:[1,0],fin:[4,50],escenas:[[1,0],[4,0],[4,0],[4,0],[4,50],[4,50]],
    reto:"Mantén el precio multiplicado por cuatro. ¿Cuánto combustible habría que ahorrar para recuperar el coste inicial sin contar la inversión?",
    calcular:(p,q)=>{const energia=10*p*(1-q/100);return [["Combustible",energia,"$/pieza"],["Coste total",90+energia,"$/pieza"],["Variación del coste",energia-10,"%"]];},
    prueba:prueba("Con un precio cuatro veces mayor, ¿qué ahorro físico deja el gasto energético en 10 dólares?",["75 %","50 %","25 %"],0,"Hay que consumir una cuarta parte. Así, 10 × 4 × 0,25 = 10. Esto no demuestra que la inversión sea rentable.")
  },
"23.12":{
    titulo:"El sobre de febrero",materia:"Validación temporal y función de pérdida",
    pregunta:"El modelo A se desvía dos sacos en cada semana. B se desvía cero y tres. ¿Por qué cambia el ganador según la pérdida que utilices?",
    modelo:"El error absoluto medio de B es 1,5 sacos frente a 2 de A. La pérdida cuadrática media de B es 4,5 sacos² frente a 4 de A. La segunda penaliza más el error grande. Fijaría el criterio según los costes antes de abrir febrero. Si lo cambio después, necesitaré una prueba nueva.",
    clave:"¿Separé la selección de enero de la prueba de febrero y justifiqué la pérdida antes de comparar?",
    reglas:"Caso ficticio. A tiene errores absolutos (a, a) y B (0, b). Mostramos ventajas de B en pérdida media, calculadas como A menos B. En valor absoluto, a − b/2. En cuadrados, a² − b²/2. Una cifra positiva favorece a B. El coste real del envío urgente puede requerir una función por tramos.",
    controles:[["Error de A cada semana",0,5,0.5,"sacos"],["Error de B la segunda semana",0,6,0.5,"sacos"]],
    base:[2,2],fin:[2,3],escenas:[[2,2],[2,2],[2,2],[2,2],[2,3],[2,3]],
    reto:"Fija A en dos sacos. Aumenta el segundo error de B hasta que B gane en valor absoluto y pierda en cuadrados.",
    calcular:(a,b)=>[["Error absoluto medio de B",b/2,"sacos"],["Ventaja absoluta de B",a-b/2,"sacos"],["Ventaja cuadrática de B",a*a-b*b/2,"sacos²"]],
    prueba:prueba("Tras ver febrero decides usar la pérdida que favorece a tu modelo. ¿Cómo evaluarías ahora la elección?",["Usaría enero","Reservaría otro periodo posterior","Volvería a medir febrero"],1,"Febrero ya influyó en la elección del criterio. Fija primero la regla y aplica la nueva prueba una sola vez.")
  },
  "4.03":{
    titulo:"Dos papeles en una taza",materia:"Bootstrap por pares e incertidumbre",
    pregunta:"En dos semanas A registra errores absolutos 2 y 2, y B registra 0 y 3. Al remuestrear semanas, ¿qué significa que B gane tres veces de cuatro?",
    modelo:"Los pares son (2, 0) y (2, 3). Con devolución, las secuencias 11, 12, 21 y 22 dan ventajas medias de B de 2, 0,5, 0,5 y −1 sacos. Es una frecuencia en la distribución empírica de esos dos pares. No estima directamente la probabilidad de ganar el mes siguiente.",
    clave:"¿Conservé los errores emparejados de cada semana y distinguí remuestreo de predicción?",
    reglas:"Caso ficticio. A falla en dos sacos cada semana. Los controles fijan los errores absolutos de B. Se enumeran las cuatro secuencias equiprobables con devolución. B gana si su error medio es estrictamente inferior a dos. Los empates quedan fuera de las victorias. Con dependencia temporal se necesitan más observaciones para poder remuestrear bloques.",
    controles:[["Error de B la primera semana",0,5,0.5,"sacos"],["Error de B la segunda semana",0,5,0.5,"sacos"]],
    base:[2,2],fin:[0,3],escenas:[[0,3],[0,3],[0,3],[0,3],[0,3],[0,3]],
    reto:"Mantén el primer error en cero. Lleva el segundo de tres a cuatro. ¿En cuántas secuencias gana B y en cuántas empata?",
    calcular:(a,b)=>{const errores=[a,(a+b)/2,(a+b)/2,b];return [["Ventaja media de B",2-(a+b)/2,"sacos"],["Victorias de B",25*errores.filter(x=>x<2).length,"%"],["Empates",25*errores.filter(x=>x===2).length,"%"]];},
    prueba:prueba("Si B tiene errores absolutos de cero y cuatro sacos, ¿en cuántas secuencias empata?",["Dos","Una","Tres"],0,"En 12 y 21, B promedia dos sacos, igual que A. En 11 gana y en 22 pierde.")
  },
  "4.15":{
    titulo:"Seis contratos entre diez",materia:"Predicción beta-binomial",
    pregunta:"¿Qué le dirías a la siguiente persona que va a terminar el curso?",
    modelo:"Con una previa Beta(2, 2) y seis éxitos entre diez, la posterior es Beta(8, 6). Su media, 8/14, predice un contrato con probabilidad del 57,14 % si la nueva persona comparte la misma tasa. La selección de participantes limita la extrapolación.",
    clave:"¿Separé la predicción de la eficacia causal del curso?",
    reglas:"Ejemplo simulado. Diez ensayos independientes condicionalmente a una tasa común. La previa Beta(k, k) aporta un peso de 2k. Con s contratos, la probabilidad predictiva es (k + s)/(2k + 10).",
    controles:[["Parámetro previo k",1,10,1,""],["Contratos entre diez",0,10,1,""]],
    base:[1,6],fin:[2,6],escenas:[[1,6],[1,6],[2,6],[2,6],[2,6],[2,6]],
    reto:"Fija ocho contratos. ¿Por qué aumenta la distancia entre la predicción y el 80 % al subir k?",
    calcular:(a,b)=>[["Alfa posterior",a+b,""],["Beta posterior",a+10-b,""],["Probabilidad predictiva",100*(a+b)/(2*a+10),"%"]],
    prueba:prueba("¿Cuándo deja de importar k para la media posterior?",["Con diez contratos","Con cinco contratos","Con cero contratos"],1,"Cinco de diez coincide con el centro de la previa. La incertidumbre sí cambia con k.")
  },
  "20.06":{
    titulo:"A una décima de la plaza",materia:"Discontinuidad en el umbral",
    pregunta:"¿Aprobarías la extensión del curso a partir del salto de doce puntos?",
    modelo:"Cerca de 70, la diferencia estimada es de 52 − 40 = 12 puntos porcentuales. Si curso y beca cambian juntos, se identifica el paquete bajo continuidad y ausencia de selección precisa. Pediría intervalos, densidad y balance local antes de decidir.",
    clave:"¿Expliqué qué cambia al cruzar el umbral y a quién se aplica el resultado?",
    reglas:"Ejemplo simulado de asignación determinista. Las tasas son límites estimados a ambos lados de 70. El salto en puntos es el límite superior menos el inferior. Se omite el error muestral.",
    controles:[["Desde abajo",10,90,1,"%"],["Desde arriba",10,90,1,"%"]],
    base:[40,40],fin:[40,52],escenas:[[40,40],[40,40],[40,52],[40,52],[40,52],[40,52]],
    reto:"Reproduce el mismo salto desde una tasa del 60 %. ¿Se mantiene el aumento relativo?",
    calcular:(a,b)=>[["Por debajo",a,"%"],["Por encima",b,"%"],["Salto",b-a,"pp"]],
    prueba:prueba("Con 40 % y 52 %, ¿cuánto aumenta la tasa respecto a la inferior?",["12 %","23,08 %","30 %"],2,"El incremento de 12 puntos se divide entre 40 para obtener el cambio relativo.")
  },
  "3.13":{
    titulo:"Tu voto en el consejo",materia:"Regla de Taylor",
    pregunta:"Revisan la brecha de −2 % a −1 %. ¿Qué cambia en tu voto con una inflación del 3 %?",
    modelo:"Con neutral real del 1 % y objetivo del 2 %, pasaría de 3,5 % a 4 %. El cambio de medio punto viene de la estimación del potencial. Pediría una banda de escenarios y explicaría la sensibilidad del voto.",
    clave:"¿He cuantificado el efecto de revisar la brecha sin cambiar la inflación?",
    reglas:"Regla ilustrativa sin suavizado ni límite inferior. Tipo nominal = 1 + inflación + 0,5 × (inflación − 2) + 0,5 × brecha. La brecha mide la desviación porcentual respecto del potencial.",
    controles:[["Inflación",-1,7,0.5,"%"],["Brecha de producto",-6,6,0.5,"%"]],
    base:[3,0],fin:[3,-2],escenas:[[3,0],[3,0],[3,0],[3,-2],[3,0],[3,-2]],
    reto:"Fija la inflación en el 4 %. ¿Qué brecha deja el tipo nominal en el 3 %?",
    calcular:(a,b)=>[["Ajuste por precios",(a-2)/2,"pp"],["Ajuste por actividad",b/2,"pp"],["Tipo nominal",1.5*a+b/2,"%"]],
    prueba:prueba("Con brecha constante, un punto más de inflación eleva el tipo en…",["1,5 puntos","0,5 puntos","1 punto"],0,"La inflación entra directamente y también a través de la desviación respecto al objetivo.")
  },
  "23.03":{
    titulo:"La subida que ya se esperaba",materia:"Sorpresa y respuesta dinámica",
    pregunta:"El banco sube 25 pb y se esperaban 50. ¿Por qué podría aumentar la producción frente al escenario previsto?",
    modelo:"La sorpresa es de −25 pb. Con una respuesta lineal de −0,8 % por punto, la producción quedaría un 0,2 % por encima del contrafactual al año. La interpretación monetaria exige separar noticias simultáneas sobre la coyuntura.",
    clave:"¿Identifiqué la sorpresa y la base de comparación?",
    reglas:"Escenario ficticio lineal. Cien puntos básicos equivalen a un punto porcentual. La respuesta supuesta a doce meses es −0,8 % por punto de sorpresa identificada. Se mantiene el resto de perturbaciones.",
    controles:[["Cambio esperado",-75,100,5,"pb"],["Cambio anunciado",-75,100,5,"pb"]],
    base:[0,50],fin:[25,50],escenas:[[0,50],[25,50],[0,100],[25,50],[25,50],[25,50]],
    reto:"Consigue una respuesta positiva aunque el tipo suba. Después anula la sorpresa sin cambiar el anuncio.",
    calcular:(a,b)=>[["Sorpresa",b-a,"pb"],["Sorpresa en puntos",(b-a)/100,"pp"],["Producción al año",(a-b)*0.008,"%"]],
    prueba:prueba("Se esperaba una bajada de 25 pb y el tipo queda igual. ¿Qué sorpresa hay?",["0 pb","−25 pb","+25 pb"],2,"El anuncio supera en 25 pb el cambio previsto, aunque el tipo observado no se mueva.")
  }
};
