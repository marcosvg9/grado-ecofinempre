import {taller} from "./tallerAplicado.js";
import {fmt,documentacion} from "./comun.js";
import {replicas4} from "./replicas4.js";
import {archivo,fuentes} from "./mesaPIB.js";

const mediana=a=>{
  const x=[...a].sort((a,b)=>a-b),m=Math.floor(x.length/2);
  return x.length%2?x[m]:(x[m-1]+x[m])/2;
};
const mad=a=>mediana(a.map(v=>Math.abs(v-mediana(a))));
const signos=(n,k)=>{
  let comb=1,suma=1;
  for(let i=1;i<=Math.min(k,n-k);i++)suma+=comb*= (n-i+1)/i;
  return Math.min(1,2*suma/2**n);
};
function simulador(texto,control,unidad,min,max,inicio,etiquetas,calcular,interpretar){
  return {texto,control,unidad,min,max,inicio,etiquetas,calcular,interpretar};
}
const temas={
  "4.01":{
    titulo:"Reconciliar estimaciones con distinta precisión",
    teoria:[
      "Dos equipos estiman las contribuciones nacional y exterior. Fija el crecimiento total P y calcula la brecha b = P − N − E. Si los errores son independientes, con varianzas positivas v y w, busca ajustes u y z que minimicen u²/v + z²/w sujetos a u + z = b.",
      "Sustituye z = b − u. La condición u/v = (b − u)/w da u = bv/(v + w). La segunda derivada es positiva. La estimación menos precisa absorbe más ajuste. Con errores correlacionados habría que incorporar la covarianza. Si el descuadre procede de publicar pocas cifras decimales, conserva también los datos originales."
    ],
    casos:taller(["Igual precisión","Exterior incierto","Exceso de suma"],[[.2,1,1],[.4,1,3],[-.3,4,2]],(b,v,w)=>[
      `La brecha del PIB frente a sus dos aportaciones suma ${fmt(b)} pp. Las varianzas relativas nacional y exterior son ${v} y ${w}, sin covarianza. Minimiza la pérdida ponderada.`,
      ["Ajuste nacional (pp)",b*v/(v+w),"Pondera por la varianza nacional."],["Ajuste exterior (pp)",b*w/(v+w),"Resta el primer ajuste a la brecha."],
      "Impón primero que los ajustes sumen la brecha.","El peso nacional es "+v+"/"+(v+w)+". Multiplica por la brecha con su signo.",
      `El exterior recibe ${w}/${v+w} del total. La suma debe devolver ${fmt(b)} pp.`]),
    sim:simulador("Reparte una brecha de 0,40 pp. Fija la varianza nacional en uno.","Varianza exterior relativa","veces",1,9,3,["Nacional (pp)","Exterior (pp)"],x=>[.4/(1+x),.4*x/(1+x)],x=>x===1?"La penalización es simétrica.":"El exterior absorbe más porque cada unidad de ajuste cuesta menos."),
    tarea:"En el avance de 2025T2 usa las columnas avance, dn_av y de_av. Reparte la diferencia con varianzas didácticas 1 y 3. ¿Publicarías las cifras ajustadas como datos oficiales?",
    solucion:"0,7 − 0,9 − (−0,1) = −0,1 pp. Al restar 0,025 y 0,075 resultan 0,875 y −0,175 pp. El reparto es una simulación. La precisión de las cifras publicadas no permite recuperar las aportaciones originales sin redondear.",
    abierta:["¿Por qué se ajusta más la partida menos precisa?","A igual corrección, dividir por una varianza mayor reduce su coste en la función objetivo. En el óptimo se igualan los costes marginales."],
    test:["Dos aportaciones independientes tienen varianzas 2 y 6. ¿Qué fracción de la brecha recibe la primera?",1,["3/4","Es el peso de la segunda."],["1/4","Resulta de dividir 2 entre 8."],["1/2","Exigiría igual precisión."],["1/3","Divide por la otra varianza y falta normalizar."]]
  },
  "4.02":{
    titulo:"Medir la dispersión cuando hay extremos",
    teoria:[
      "La desviación absoluta mediana (MAD) toma la mediana de |xᵢ − mediana(x)|. El segundo centro se calcula sobre las distancias ordenadas. Con un número par de observaciones promedia los dos valores centrales en cada etapa.",
      "La MAD conserva las unidades de las tasas. Para estimar una desviación típica bajo normalidad se suele multiplicar por 1,4826. Aquí interesa la dispersión empírica sin escalar. Un valor extremo puede ser un dato válido del ciclo. Comprueba su origen antes de excluirlo."
    ],
    casos:taller(["Salto positivo","Caída","Empates"],[[[1,2,3,4,20]],[[-8,-2,0,2,3,5]],[[1,2,2,2,10]]],a=>[
      `Tasas mensuales en porcentaje, ya ordenadas. Serie de trabajo · ${a.join(" · ")}. Calcula el centro robusto y la dispersión sin escalar.`,
      ["Mediana (%)",mediana(a),"Busca las posiciones centrales."],["MAD (pp)",mad(a),"Ordena las distancias absolutas al centro."],
      "Si hay empates, conserva sus repeticiones.",
      `El centro es ${fmt(mediana(a))} %. Distancias ordenadas · ${a.map(v=>Math.abs(v-mediana(a))).sort((a,b)=>a-b).join(" · ")}.`,
      mad(a)===0?"La mitad o más coincide en el centro. Puede haber dispersión en las colas.":"La mediana de esas distancias mide la separación típica en pp."]),
    sim:simulador("Mantén las cuatro primeras tasas en 1, 2, 3 y 4 %. Sustituye la última.","Última tasa","%",-20,20,12,["Media (%)","Mediana (%)","MAD (pp)"],x=>[(10+x)/5,mediana([1,2,3,4,x]),mad([1,2,3,4,x])],x=>x>=4?"Aumentar el máximo desplaza la media y deja fija la mediana.":"Observa cuándo cambia el orden central."),
    tarea:"Con las seis primeras tasas del IPI del archivo, calcula media, mediana y MAD. ¿Qué opción de R necesitas para comparar con Python?",
    solucion:"Ordena −0,8, −0,1, −0,1, 0,6, 0,7 y 0,7 %. La media es 0,167 % y la mediana 0,25 %. Las distancias centrales son 0,35 y 0,45 pp. La MAD es 0,40 pp usando constant = 1.",
    abierta:["¿Cómo puede ser cero la MAD de una serie que cambia?","Si más de la mitad de los datos coincide con la mediana, más de la mitad de las desviaciones absolutas es cero."],
    test:["En 1, 2, 3, 4 y 9 se sustituye el 9 por 99. ¿Qué aumenta?",2,["La mediana","El centro sigue en 3."],["La MAD","La distancia central sigue en 1."],["La media","Aumenta en 90/5."],["El mínimo","Ambas muestras empiezan en 1."]]
  },
  "4.03":{
    titulo:"Intervalos para revisiones emparejadas",
    teoria:[
      "Cada trimestre genera dos tasas y una sola diferencia d = segunda − avance. Estima la media de esas diferencias y su error estándar s(d)/√n. La varianza de d resta dos veces la covarianza entre ediciones. Tratar las dos series como muestras independientes pierde esa información.",
      "Con diferencias normales independientes de varianza constante, el intervalo bilateral del 95 % usa el cuantil 0,975 de Student con n − 1 grados de libertad. El redondeo, la dependencia temporal y los cambios de base debilitan ese modelo. Un intervalo para la media tampoco predice una revisión individual."
    ],
    casos:taller(["Seis pares","Diez pares","Veinticinco pares"],[[6,.1,.12,2.571],[10,-.04,.2,2.262],[25,.08,.15,2.064]],(n,m,s,t)=>[
      `Hay ${n} diferencias independientes. Media ${fmt(m)} pp y desviación muestral ${fmt(s)} pp. Usa t = ${fmt(t,3)} para el intervalo bilateral del 95 %.`,
      ["Límite inferior (pp)",m-t*s/Math.sqrt(n),"Resta el margen a la media."],["Límite superior (pp)",m+t*s/Math.sqrt(n),"Suma el margen sin redondear."],
      "Cuenta parejas, no publicaciones.",`El error estándar es ${fmt(s/Math.sqrt(n),4)} pp. El margen vale ${fmt(t*s/Math.sqrt(n),4)} pp.`,
      Math.abs(m)>t*s/Math.sqrt(n)?"El intervalo excluye el cero bajo los supuestos dados.":"El intervalo contiene cero. Esto permite también revisiones medias distintas de cero."]),
    sim:simulador("Aproximación normal con desviación conocida de 0,20 pp y media de 0,05 pp.","Número de pares","pares",4,100,16,["Margen al 95 % (pp)","Límite inferior (pp)"],x=>[.392/Math.sqrt(x),.05-.392/Math.sqrt(x)],()=> "Cuadruplicar el número de pares reduce a la mitad el margen si los pares son independientes."),
    tarea:"Usa segunda menos avance en los seis trimestres y t = 2,571. ¿Hay precisión suficiente para determinar el signo medio?",
    solucion:"Dos subidas de 0,1 pp y cuatro ceros dan 0,0333 pp de media y 0,0211 pp de error estándar. El intervalo aproximado [−0,0209, 0,0875] incluye cero. Seis observaciones redondeadas apenas permiten evaluar normalidad o autocorrelación.",
    abierta:["¿Cómo afecta una covarianza positiva al error estándar de la diferencia media?","Manteniendo las varianzas marginales y la independencia entre pares, reduce la varianza de cada diferencia y con ella el error estándar."],
    test:["Se observan ocho trimestres con dos entregas cada uno. ¿Cuántos grados de libertad tiene la t emparejada?",0,["7","Ocho diferencias menos una media estimada."],["8","Es el número de pares."],["14","Serían dos muestras independientes con varianza común."],["15","Contaría las dieciséis tasas por separado."]]
  },
  "4.04":{
    titulo:"Contraste exacto de signos con empates",
    teoria:[
      "¿Predominan las revisiones al alza entre los trimestres que cambian? Retira los ceros y cuenta k positivos entre n cambios. Bajo la hipótesis de signos independientes y equiprobables, K sigue una binomial B(n, ½). Si todos empatan, el contraste carece de información.",
      "Por simetría suma las probabilidades desde cero hasta el menor de k y n − k, duplica y limita a uno. La prueba es discreta. Solo usa la dirección. Una subida muy grande y muchas bajadas pequeñas pueden producir una media positiva con mayoría de signos negativos."
    ],
    casos:taller(["Unanimidad","Una excepción","Equilibrio"],[[6,0,2],[7,1,1],[3,3,4]],(a,b,c)=>[
      `Se observan ${a} subidas, ${b} bajadas y ${c} empates. Contrasta equiprobabilidad con dos colas al 5 %.`,
      ["Tamaño efectivo",a+b,"Descuenta los empates."],["Valor p (%)",100*signos(a+b,a),"Suma ambas colas y expresa en porcentaje."],
      "La probabilidad de j subidas es el número de combinaciones de n sobre j dividido por 2 elevado a n.",
      `Hay ${a+b} cambios. Acumula hasta ${Math.min(a,b)} en la cola inferior y duplica, con máximo del 100 %.`,
      signos(a+b,a)<.05?"Se rechaza al 5 %. El tamaño económico sigue sin medirse.":"No se rechaza al 5 %. Los datos admiten otras probabilidades."]),
    sim:simulador("Todas las revisiones no nulas son positivas. Explora la resolución del contraste bilateral.","Número de cambios","casos",1,10,5,["Valor p (%)","Signos negativos"],n=>[200/2**n,0],n=>n>=6?"Se alcanza el umbral del 5 %.":"Incluso con unanimidad faltan observaciones para rechazar al 5 %."),
    tarea:"Contrasta los signos de las revisiones del PIB. Trabaja a la precisión de las notas del INE y explica por qué se excluyen cuatro trimestres.",
    solucion:"Dos cambios positivos entre dos diferencias no nulas. Las dos secuencias extremas tienen probabilidad conjunta 2/4 = 0,50. Los cuatro empates pueden esconder pequeñas revisiones. El resultado se refiere a cambios visibles.",
    abierta:["¿Por qué puede no coincidir la prueba de signos con la t sobre revisiones?","La primera usa el sentido de los cambios no nulos. La segunda utiliza su tamaño y también los ceros para evaluar la media."],
    test:["Cuatro revisiones son positivas y dos nulas. ¿Cuánto vale el p bilateral exacto condicionado a los cambios?",3,["6,25 %","Es una sola cola."],["3,125 %","Incluye dos empates como subidas."],["50 %","Es la probabilidad nula de un signo positivo."],["12,5 %","Dos secuencias extremas entre dieciséis."]]
  },
  "4.05":{
    titulo:"Aislar la información adicional de un indicador",
    teoria:[
      "Para explicar el avance y con producción x y comercio z, incluye una constante y centra las tres columnas. Escribe Sₐᵦ como suma de productos centrados. Quita a x la parte explicada por z formando r = x − z Sₓ𝓏/S𝓏𝓏.",
      "El teorema de Frisch, Waugh y Lovell da βₓ = Σrᵢyᵢ / Σrᵢ². El residuo r es ortogonal a z, por lo que también puedes depurar y. Si Σrᵢ² se aproxima a cero, queda poca variación propia. El coeficiente parcial puede cambiar de signo sin que el ajuste sea causal."
    ],
    casos:taller(["Control neutro","Señal común","Cambio de signo"],[[10,4,0,5,2],[10,4,4,5,3],[10,4,5,1,2]],(a,d,c,e,g)=>[
      `Sumas centradas en orden xx, zz, xz, xy, zy · ${[a,d,c,e,g].join(" · ")}. Estima la pendiente de x antes y después de controlar por z.`,
      ["Pendiente simple",e/a,"Divide xy por xx."],["Pendiente parcial",(e-c*g/d)/(a-c*c/d),"Corrige tanto xy como xx."],
      "La suma de cuadrados propia de x es xx − xz²/zz.",
      `La pendiente simple es ${e}/${a}. Al retirar z queda ${fmt(a-c*c/d)} de suma de cuadrados.`,
      `El producto cruzado residual es ${fmt(e-c*g/d)}. Divídelo por esa variación propia.`]),
    sim:simulador("Dos indicadores estandarizados en una regresión con constante. Mantén fija la varianza del error.","Correlación entre indicadores","%",0,98,80,["Inflación de varianza","Factor del error estándar"],x=>[1/(1-(x/100)**2),1/Math.sqrt(1-(x/100)**2)],()=> "La pérdida de precisión depende del cuadrado de la correlación. El signo de la correlación es irrelevante para este factor."),
    tarea:"Regresa el avance del PIB sobre el IPI con constante. Añade el ICM. Reproduce la pendiente parcial depurando el IPI en Python y con una regresión conjunta en R.",
    solucion:"La pendiente pasa de −0,11091 a −0,05691 pp de crecimiento del PIB por punto de tasa mensual del IPI. Con seis datos y tres coeficientes quedan tres grados de libertad residuales. El signo en esta ventana tan corta requiere validación posterior.",
    abierta:["¿Por qué basta depurar x en el numerador de la pendiente parcial?","Los residuos de x son ortogonales a la constante y a los controles. Su producto con la parte ajustada de y suma cero."],
    test:["Si los controles explican el 75 % de la variación de x, ¿por cuánto se multiplica su error estándar clásico a igual varianza del ruido?",2,["4","Multiplica la varianza."],["0,5","Es la raíz de la fracción de variación propia."],["2","La raíz de 1/(1 − 0,75) vale dos."],["1,75","El factor depende del inverso de la fracción residual."]]
  },
  "4.06":{
    titulo:"Influencia y predicción al retirar una observación",
    teoria:[
      "En MCO simple con constante, la palanca hᵢ = 1/n + (xᵢ − media de x)² / Sₓₓ mide cuánto pesa yᵢ en su propio ajuste. La suma de palancas es dos. Una x alejada puede atraer la recta y disimular el error que se cometería al predecirla desde fuera.",
      "Si al retirar la fila queda rango completo, el error de predicción por exclusión es eᵢ/(1 − hᵢ), con eᵢ = observado − ajustado. Su cuadrado contribuye al estadístico PRESS. En series ordenadas, este diagnóstico puede entrenar con fechas posteriores. Para prever en tiempo real avanza el corte cronológicamente."
    ],
    casos:taller(["Centro","Extremo","Residuo pequeño"],[[.2,.4],[.8,-.4],[.95,.05]],(h,e)=>[
      `Una fila presenta palanca ${fmt(h)} y residuo ${fmt(e)} pp. El ajuste conserva rango al excluirla. Obtén su error externo y su contribución a PRESS.`,
      ["Error por exclusión (pp)",e/(1-h),"Conserva el signo del residuo."],["Contribución (pp²)",(e/(1-h))**2,"Eleva el error externo al cuadrado."],
      "La parte del ajuste que queda libre es uno menos la palanca.",`Divide ${fmt(e)} por ${fmt(1-h)}. El residuo se multiplica por ${fmt(1/(1-h))}.`,
      "Al elevar al cuadrado, errores de signos opuestos dejan de compensarse."]),
    sim:simulador("El residuo interno es de 0,10 pp. Modifica cuánto pesa la fila en su propio ajuste.","Palanca","%",5,95,60,["Error externo (pp)","Aporte a PRESS (pp²)"],x=>[10/(100-x),(10/(100-x))**2],x=>x>=90?"Al retirar la fila, el error se multiplica al menos por diez.":"Busca primero un error de registro. Un extremo genuino puede ser informativo."),
    tarea:"En una regresión simple del avance sobre el IPI localiza el IPI mínimo. Calcula la palanca y contrasta la identidad reestimando sin esa fila.",
    solucion:"En 2024T4 el IPI es −0,8 %. La palanca vale 0,67636, frente a una media de 2/6. El residuo de −0,04055 pp pasa a −0,12528 pp al excluir la fila. El ejercicio utiliza también 2025 y por eso sirve como diagnóstico retrospectivo.",
    abierta:["¿Qué impide usar la exclusión de una fila como validación en tiempo real?","Salvo al final de la serie, el conjunto restante incluye datos que todavía no existían al generar la previsión."],
    test:["Con palanca 0,75 y residuo −0,03 pp, ¿qué error resulta al retirar la fila?",1,["−0,04 pp","Divide por h en vez de por 1 − h."],["−0,12 pp","El divisor correcto es 0,25."],["0,12 pp","Se ha invertido el signo."],["−0,0075 pp","Multiplicar por 1 − h reduce artificialmente el error."]]
  },
  "4.07":{
    titulo:"Cuánto depende el cociente de Wald de la exclusión",
    teoria:[
      "Una asignación aleatoria Z modifica la probabilidad de participar D en π y el resultado Y en τ. Con relevancia, independencia, exclusión, tratamientos bien definidos, ausencia de interferencias y monotonicidad, τ/π identifica el efecto medio entre quienes participan inducidos por Z.",
      "Supón ahora que la asignación añade un efecto directo constante δ. En este modelo de sensibilidad, τ = πβ + δ. Un pequeño canal directo se amplifica por 1/π. La aleatorización identifica el efecto de la oferta, pero por sí sola no acredita la restricción de exclusión."
    ],
    casos:taller(["Oferta fuerte","Oferta débil","Canal negativo"],[[50,2,.2],[10,1,.2],[25,.5,-.25]],(p,t,d)=>[
      `La oferta eleva la participación ${p} pp y la aportación sobre salario ${fmt(t)} pp. Considera un efecto directo de ${fmt(d)} pp. Compara Wald con el efecto ajustado.`,
      ["Wald (pp)",100*t/p,"Convierte la primera etapa en proporción."],["Efecto ajustado (pp)",100*(t-d)/p,"Descuenta el canal directo antes de dividir."],
      "La participación es binaria y el resultado se mide en puntos de salario.",
      `La primera etapa es ${fmt(p/100)}. Divide el efecto total por ella.`,
      `Al retirar el canal directo queda ${fmt(t-d)} pp en el numerador. El ajuste depende del supuesto sobre ese canal.`]),
    sim:simulador("La oferta aumenta el ahorro en 1 pp de salario. Explora un efecto directo hipotético de 0,20 pp.","Primera etapa","pp",5,80,40,["Wald (pp)","Ajustado (pp)"],x=>[100/x,80/x],()=> "Al reducir la primera etapa a la mitad se duplica la distancia entre las dos estimaciones."),
    tarea:"En M-Pasandaz, usa las filas totales A y B de la tabla 1. Calcula la razón entre el efecto del alta automática sobre la aportación y sobre la participación. Ensaya un canal directo de 0,20 pp.",
    solucion:"El programa elevó la participación en 40 pp y la aportación en 1,77 pp de salario. 1,77/0,40 = 4,425 pp. Con el supuesto alternativo salen 3,925 pp. La opción predeterminada puede alterar cuánto ahorran quienes ya participaban. La razón entre estimaciones redondeadas es ilustrativa y la interpretación causal como efecto de participar exige justificar ese canal.",
    fuente:{ref:"Blumenstock, Callen y Ghani (2018), tabla 1",url:"https://www.jblumenstock.com/files/papers/bcg_2018_aer.pdf",nota:"Panel A convertido a puntos porcentuales. Panel B incluye los ceros."},
    abierta:["¿Por qué un instrumento aleatorio puede incumplir la exclusión?","La asignación puede cambiar la intensidad del ahorro entre participantes habituales aunque su estado binario permanezca igual."],
    test:["La primera etapa vale 0,20. Si se omite un efecto directo aditivo de 0,30 pp, ¿en cuánto se sobreestima el efecto?",0,["1,50 pp","La desviación es 0,30/0,20."],["0,06 pp","Multiplica donde hay que dividir."],["0,30 pp","Ignora el tamaño de la primera etapa."],["0,10 pp","Resta dos magnitudes de distinta escala."]]
  },
  "4.08":{
    titulo:"¿Qué unidades identifican un efecto fijo?",
    teoria:[
      "Considera cada trimestre como unidad y sus dos ediciones como observaciones. En yᵢₜ = αᵢ + βxᵢₜ + uᵢₜ la primera diferencia elimina αᵢ. Con dos ediciones, estimar sobre desviaciones respecto a la media de cada unidad produce la misma pendiente que ajustar Δy sobre Δx por el origen.",
      "Sin efecto común de edición, β = ΣΔxΔy/ΣΔx². El peso de cada unidad es proporcional a Δx². Incluir una constante en diferencias permite un desplazamiento medio entre publicaciones y cambia la comparación. Los cambios simultáneos de medición pueden correlacionar el error con Δx."
    ],
    casos:taller(["Concentración","Pesos iguales","Signos distintos"],[[2,1,1,3],[2,4,2,2],[-1,3,2,1]],(a,b,c,d)=>[
      `Dos unidades cambian en (Δx, Δy) = (${a}, ${b}) y (${c}, ${d}). Estima en diferencias sin constante y calcula el peso de la primera unidad.`,
      ["Pendiente",(a*b+c*d)/(a*a+c*c),"Suma los productos cruzados antes de dividir."],["Peso de la primera (%)",100*a*a/(a*a+c*c),"Normaliza los cuadrados de Δx."],
      "Un desplazamiento negativo de x cuenta con peso positivo.",
      `El numerador es ${a*b+c*d} y la suma de cuadrados ${a*a+c*c}.`,
      `La primera unidad aporta ${a*a} al denominador. El signo del movimiento interviene en el numerador.`]),
    sim:simulador("La primera unidad sigue una pendiente de 2 y la segunda de 0,5. En la segunda Δx vale 3. Estima por el origen.","Cambio de x en la primera","unidades",0,10,3,["Pendiente conjunta","Peso de la primera (%)"],x=>[(2*x*x+4.5)/(x*x+9),100*x*x/(x*x+9)],x=>x===0?"La primera unidad desaparece del cálculo.":"La unidad que cambia más tiene mayor peso cuadrático."),
    tarea:"Para los seis trimestres, relaciona revisión del PIB y revisión de horas. Compara el ajuste por el origen con el que incluye efecto común de edición.",
    solucion:"Solo 2024T2 cambia la tasa de horas, de 1,0 a 0,8 %, y su PIB no cambia. Sin constante toda la identificación recae en ese trimestre y la pendiente es cero. Con constante, los otros cinco tienen revisión media de 0,04 pp y la pendiente vale (0 − 0,04)/(−0,2) = 0,20. El resultado depende de una sola observación.",
    abierta:["¿Para qué sirve la constante en una regresión de primeras diferencias con dos ediciones?","Recoge un cambio común entre fechas. Al centrar las diferencias, también las unidades sin cambio de x ayudan a establecer la referencia."],
    test:["¿Qué unidad aporta más al denominador de MCO en diferencias sin constante?",3,["La de mayor nivel inicial","El nivel fijo desaparece."],["La que más cambia en y","El denominador solo usa x."],["La que mantiene x constante","Su cambio es cero."],["La de mayor |Δx|","Se suman cambios al cuadrado."]]
  },
  "4.09":{
    titulo:"Pronósticos recursivos y persistencia",
    teoria:[
      "Un AR(1) estacionario con innovaciones de media condicional cero tiene yₜ = a + ρyₜ₋₁ + εₜ y media μ = a/(1 − ρ). Para |ρ| < 1, la previsión a h trimestres es μ + ρʰ(yₜ − μ). Un coeficiente negativo genera oscilaciones.",
      "La incertidumbre también se acumula. Con innovaciones incorreladas de varianza σ² y parámetros conocidos, la varianza del error a dos pasos es σ²(1 + ρ²). Si ρ = 1 y a = 0, la previsión se queda en el último dato y la varianza crece con el horizonte."
    ],
    casos:taller(["Persistencia","Oscilación","Sin memoria"],[[.8,1.2],[-.5,1.2],[0,.3]],(r,y)=>[
      `AR(1) con media 0,60 %, ρ = ${fmt(r)} y último dato ${fmt(y)} %. Calcula las previsiones iteradas.`,
      ["Un trimestre (%)",.6+r*(y-.6),"Aplica ρ a la distancia respecto a la media."],["Dos trimestres (%)",.6+r*r*(y-.6),"Eleva ρ al cuadrado."],
      "La constante es 0,60 × (1 − ρ).",`La desviación inicial vale ${fmt(y-.6)} pp. Al primer paso queda ${fmt(r*(y-.6),3)} pp.`,
      "Multiplica de nuevo esa desviación por ρ y recupera el nivel sumando la media."]),
    sim:simulador("El dato inicial es 1,40 % y la media 0,60 %. Varía la persistencia manteniendo fija la media.","Coeficiente ρ × 100","",-95,95,60,["Un paso (%)","Dos pasos (%)","Cuatro pasos (%)"],x=>[1,2,4].map(h=>.6+.8*(x/100)**h),x=>x<0?"Los horizontes pares conservan el signo inicial de la desviación.":"Cuanto mayor es ρ, más dura la desviación inicial."),
    tarea:"Usa solo los seis avances del PIB hasta 2025T2. Forma cinco pares consecutivos, estima un AR(1) con constante y proyecta los dos trimestres siguientes sin actualizar.",
    solucion:"La constante es 0,69375 y ρ = 0,0625. Partiendo de 0,7 % salen 0,73750 % y 0,73984 %. La media implícita es 0,74 %. Cinco pares apenas permiten medir la persistencia. Compara con mantener el último avance antes de adoptar el modelo.",
    abierta:["¿Cómo comparar un pronóstico de dos pasos con dos de un paso?","El segundo pronóstico de un paso incorpora un dato intermedio que el de dos pasos desconoce. Hay que fijar origen, información y horizonte comunes."],
    test:["En un AR(1) con ρ = −0,5, ¿qué parte de la desviación inicial predices tras dos pasos?",1,["−50 %","Corresponde al primer paso."],["25 %","Se multiplica dos veces por −0,5."],["−25 %","Dos factores negativos dan signo positivo."],["50 %","Omite la segunda actualización."]]
  },
  "4.10":{
    titulo:"La señal del extremo de la serie",
    teoria:[
      "Una media de cuatro trimestres se sitúa entre dos fechas. Al promediar dos ventanas consecutivas queda un filtro centrado 2 × 4 con pesos (1, 2, 2, 2, 1)/8. Conserva una tendencia lineal y elimina una pauta aditiva fija de periodo cuatro con suma anual cero.",
      "Para estimar la tendencia en t hacen falta t + 1 y t + 2. Una media atrasada de cuatro términos tiene un retraso de 1,5 trimestres sobre una recta. Si prolongas la serie con predicciones obtendrás una estimación provisional que cambiará cuando entren observaciones reales."
    ],
    casos:taller(["Tendencia","Pico central","Último dato"],[[[80,90,100,110,120]],[[100,100,140,100,100]],[[100,100,100,100,124]]],v=>{
      const c=(v[0]+2*v[1]+2*v[2]+2*v[3]+v[4])/8;
      return [`Observaciones desde t − 2 hasta t + 2 · ${v.join(" · ")}. Aplica la media centrada 2 × 4 y separa el resto en t.`,
        ["Tendencia en t",c,"Da la mitad de peso a los extremos."],["Observado menos tendencia",v[2]-c,"Usa el tercer dato observado."],
        "Calcula las dos medias de cuatro y promedia sus resultados.",
        `Las dos ventanas dan ${fmt(v.slice(0,4).reduce((a,b)=>a+b)/4)} y ${fmt(v.slice(1).reduce((a,b)=>a+b)/4)}.`,
        `Resta su media al nivel central ${v[2]}. El resto puede mezclar estacionalidad e irregularidad.`];
    }),
    sim:simulador("Los cuatro primeros valores son 100. El último es una previsión que cambia al llegar el dato.","Última observación","unidades",60,140,120,["Tendencia central","Revisión desde 100"],x=>[100+(x-100)/8,(x-100)/8],()=> "Cada ocho unidades de sorpresa en t + 2 revisan en una unidad la tendencia de t."),
    tarea:"Con UKgas, compara la media centrada para 1960T4 con la media disponible al acabar ese trimestre. Las unidades son millones de termias.",
    solucion:"La media atrasada da 123,675. Al añadir 1961T1 y 1961T2 la centrada da 123,075. El dato de 120,1 queda 2,975 por debajo de la tendencia centrada. Esa diferencia aislada no identifica un factor estacional.",
    fuente:{ref:"R datasets · UKgas",url:documentacion("UKgas"),nota:"Seis primeros trimestres del consumo británico de gas."},
    abierta:["¿Por qué se revisa una tendencia centrada aunque los valores históricos permanezcan intactos?","Al final de la serie se sustituyen prolongaciones previstas por nuevas observaciones que pesan en la ventana centrada."],
    test:["Si solo t + 2 aumenta en 16 unidades, ¿cuánto cambia la media centrada 2 × 4 en t?",2,["0","El extremo está dentro de la ventana."],["4","Sería el peso de un punto interior."],["2","El extremo pesa un octavo."],["8","La mitad es el peso de una ventana completa."]]
  }
};

export const modelos4=Object.fromEntries(Object.entries(temas).map(([k,t])=>[k,t.sim]));
export function ampliar(f){
  const k=f.codigo,t=temas[k];
  const secciones=f.secciones;
  const i=secciones.findIndex(s=>s.titulo==="Errores típicos");
  if(i<0)throw Error("Falta sección de errores en "+k);
  const origen=t.fuente?[t.fuente]:fuentes(archivo[5]).map((url,j)=>({
    ref:["ICM","IPI","CNTR · avance","CNTR · segunda entrega"][j]+" · 2025T2",url
  }));
  secciones.splice(i,0,
    {titulo:t.titulo,atajo:"Seminario",contenido:[{tipo:"parrafos",items:t.teoria}]},
    {titulo:"Taller de cálculo",atajo:"Practicar",contenido:[{tipo:"seminario",casos:t.casos}]},
    {titulo:"Simulación y réplica con datos reales",atajo:"Simular y replicar",contenido:[
      {tipo:"escenarioCuentas",nombre:k},
      {tipo:"parrafos",items:[...(t.fuente?[]:["**Archivo del INE · 2024T1 a 2025T2.** IPI e ICM recogen tasas mensuales ajustadas del segundo mes de cada trimestre. La CNTR registra tasas intertrimestrales ajustadas de PIB y horas y aportaciones de demanda en pp. Las fechas permiten reconstruir las dos ediciones."]),t.tarea]},
      {tipo:"fuentes",items:origen},
      {tipo:"replica",archivos:replicas4[k],nombre:"metodos-"+k.replace(".","-"),bloque:null},
      {tipo:"acordeon",items:[{t:"Solución de la réplica",d:t.solucion}]}
    ]});
  for(const s of secciones)for(const p of s.contenido){
    if(p.tipo==="preguntas"){
      s.atajo="Repasar";
      p.items.push({q:t.abierta[0],a:t.abierta[1]});
    }
    if(p.tipo==="test"){
      const [q,correcta,...ops]=t.test;
      p.items.push({q,correcta,opciones:ops.map(o=>o[0]),porque:ops.map(o=>o[1])});
    }
  }
  return f;
}
