// El orden pedagógico es independiente del orden de las fichas del plan.
export const temporada=["10.15","13.04","21.04","10.09","15.01","15.03","15.09","15.08","23.11","10.10"];
export const clases=[
  {titulo:"Del empleo al coste por pieza",lista:temporada.slice(0,4),
    pregunta:"La remuneración por hora crece un 3 % y la productividad por hora un 4 %. ¿Qué ocurre con el coste unitario?",
    opciones:["Aumenta un 3 %","Cae cerca de un 0,96 %","Cae exactamente un 1 %"],correcta:1,
    razon:"El cociente 1,03 / 1,04 da 0,99038. Restar las tasas da una aproximación. Si cambia la composición de las horas, estudia también cada rama por separado."},
  {titulo:"Cómo se construye una serie trimestral",lista:temporada.slice(4,8),
    pregunta:"Tras cambiar la fecha de Semana Santa, marzo cae y abril repunta. El total anual ya cuadra. ¿Qué revisarías primero?",
    opciones:["El efecto de la fiesta móvil","La suma de los cuatro trimestres como único diagnóstico","Aplicaría el mismo factor a todas las ramas"],correcta:0,
    razon:"El control anual deja abierta la distribución entre trimestres. Contrasta la ventana de la fiesta móvil en cada rama antes de atribuir la caída a la actividad."},
  {titulo:"De la previsión a la rueda de prensa",lista:temporada.slice(8),
    pregunta:"Tu previsión fue 0,5 %. El avance dio 0,6 % y la segunda edición, 0,7 %. ¿Cuánto infraestimaste el avance?",
    opciones:["0,2 puntos","0,3 puntos","0,1 puntos"],correcta:2,
    razon:"La distancia al avance es 0,6 − 0,5. El otro décimo es una revisión posterior. Guarda la fecha de cada edición para poder reproducir el análisis."}
];

export const casosSerie={
  "10.15":{
    titulo:"¿Cuántas personas trabajan realmente?",materia:"Empleo en Contabilidad Nacional",
    pregunta:"Un barrio registra diez personas, once puestos y 380 horas semanales. ¿Cómo encajan las tres cifras y cuál usarías para medir la productividad?",
    modelo:"Una persona puede ocupar dos puestos. Con una referencia de 40 horas, 380 horas equivalen a 9,5 puestos a tiempo completo. Relacionaría el volumen producido con las horas efectivas de todas las personas que trabajan en las unidades productoras residentes. Comprobaría pluriempleo, cobertura y período antes de comparar con la EPA.",
    clave:"¿He distinguido personas, puestos, horas efectivas y equivalentes a tiempo completo?",
    reglas:"Diez personas con un puesto principal cada una. Puestos = 10 + empleos adicionales. ETC = horas efectivas totales / 40. Se supone una referencia común fija. En una estimación real puede variar entre ramas y períodos.",
    controles:[["Segundos empleos",0,5,1,"puestos"],["Horas efectivas totales",280,440,10,"h"]],
    base:[0,360],fin:[1,380],escenas:[[1,360],[1,360],[1,360],[1,380],[1,380],[1,360]],
    reto:"Mantén las horas constantes y añade un segundo empleo. ¿Qué magnitud cambia? Después simula veinte horas extra.",
    calcular:(a,b)=>[["Personas",10,""],["Puestos",10+a,""],["Equivalentes",b/40,"ETC"]]
  },
  "13.04":{
    titulo:"Lo que tu empresa paga por ti",materia:"Remuneración de asalariados",
    pregunta:"Eva recibe 1.600 € y la empresa declara 2.600 € de remuneración. Explica la diferencia y qué ocurriría con una retención mayor.",
    modelo:"Parto de 2.000 € brutos. Los 400 € de descuentos de Eva están incluidos en el bruto. Su neto es 1.600 €. Sumando al bruto los 600 € de cotizaciones a cargo del empleador obtengo 2.600 € de D.1. Una retención adicional de 100 € reduce el neto, pero deja D.1 intacta si el resto permanece constante.",
    clave:"¿He evitado sumar dos veces las cotizaciones a cargo de la trabajadora?",
    reglas:"Neto = 2.000 − descuentos. D.1 = D.11 + D.12. En este ejemplo mensual solo hay salario en dinero y cotización empresarial efectiva. Las cifras son hipotéticas.",
    controles:[["Descuentos de la trabajadora",200,700,25,"€"],["Cotización empresarial",300,900,25,"€"]],
    base:[400,600],fin:[500,700],escenas:[[400,600],[400,600],[400,600],[500,600],[400,700],[400,600]],
    reto:"Reduce el neto en 100 € sin cambiar D.1. Después aumenta D.1 sin mover el neto.",
    calcular:(a,b)=>[["Neto",2000-a,"€"],["Bruto",2000,"€"],["D.1",2000+b,"€"]]
  },
  "21.04":{
    titulo:"Una subida sin aumentos de sueldo",materia:"Salario medio y composición",
    pregunta:"La media sube de 15 a 17 euros por hora sin aumentos individuales. ¿Cómo lo demostrarías? ¿Qué cambia si sube la segunda tarifa?",
    modelo:"Con tarifas de 10 y 20 €/h, el segundo taller pasa del 50 al 70 % de las horas. Su mayor peso explica los 2 €/h de subida. Si su tarifa sube a 21 €, la media alcanza 17,70. A pesos iniciales valdría 15,50. Los 2,20 restantes incluyen la interacción entre pesos y tarifas.",
    clave:"¿He separado la media observada del cálculo con pesos fijos?",
    reglas:"Cien horas en total. Si p es la fracción del segundo taller y w su tarifa, la media es 10 × (1 − p) + w × p. La media a pesos iniciales es (10 + w) / 2. El primer taller mantiene 10 €/h.",
    controles:[["Horas del segundo taller",10,90,5,"%"],["Segunda tarifa",15,25,.5,"€/h"]],
    base:[50,20],fin:[70,21],escenas:[[50,20],[50,20],[70,20],[70,20],[70,21],[70,21]],
    reto:"Lleva el peso al 70 % y la tarifa a 21 €. ¿Qué parte del aumento subsiste con pesos fijos?",
    calcular:(a,b)=>[["Observada",10+(b-10)*a/100,"€/h"],["Pesos fijos",(10+b)/2,"€/h"],["Diferencia",(b-10)*(a/100-.5),"€/h"]]
  },
  "15.01":{
    titulo:"La alarma de enero",materia:"Ajuste estacional",
    pregunta:"La facturación baja de 120.000 a 90.000 euros. ¿Recomendarías reducir plantilla a partir de ese dato?",
    modelo:"Los factores estacionales supuestos son 1,20 en diciembre y 0,90 en enero. Dividiendo cada venta por su factor obtengo 100.000 € en ambos meses, pese al descenso observado del 25 %. Revisaría los días de apertura, posibles atípicos y la persistencia del cambio antes de decidir.",
    clave:"¿He explicado por qué la caída observada es compatible con estabilidad ajustada?",
    reglas:"Modelo multiplicativo simplificado. Diciembre ajustado = 120 / 1,20 = 100 miles de euros. Enero ajustado = ventas / factor. Se omiten otros efectos y se supone conocido el factor, que habitualmente se estima.",
    controles:[["Ventas en enero",60,120,1,"miles de €"],["Factor de enero",.8,1.1,.01,""]],
    base:[90,.9],fin:[81,.9],escenas:[[90,.9],[90,.9],[90,.9],[81,.9],[81,.9],[90,.9]],
    reto:"Busca la facturación de enero compatible con una caída ajustada del 10 %. ¿Y si el factor fuese 0,95?",
    calcular:(a,b)=>[["Tasa bruta",100*(a/120-1),"%"],["Enero ajustado",a/b,"mil €"],["Tasa ajustada",a/b-100,"%"]]
  },
  "15.03":{
    titulo:"Cuando la Semana Santa cambia de trimestre",materia:"Efectos de calendario",
    pregunta:"La fábrica produce menos en marzo y el hotel vende más noches. ¿Qué comprobarías antes de hablar de una crisis industrial?",
    modelo:"La fábrica pasa de 22 días a 21. A 103 piezas diarias obtiene 2.163 frente a 2.200, un 1,68 % menos aunque produzca un 3 % más al día. Para el hotel analizaría la ventana de vacaciones. Contrastaría marzo y abril de varios años y estimaría efectos específicos por actividad.",
    clave:"¿He distinguido el efecto sobre el total del cambio de ritmo diario?",
    reglas:"La referencia son 22 días de 100 piezas. Total = días de apertura × piezas al día. Para aislar el ritmo se compara la producción por día. Un ajuste real requiere estimar el efecto móvil de los festivos.",
    controles:[["Días de apertura",18,24,1,"días"],["Ritmo diario",90,115,1,"piezas"]],
    base:[22,100],fin:[21,103],escenas:[[21,103],[21,103],[21,103]],
    reto:"Baja a 21 días y produce 103 piezas al día. ¿Por qué las dos tasas tienen signos opuestos?",
    calcular:(a,b)=>[["Producción",a*b,"ud."],["Total",100*(a*b/2200-1),"%"],["Ritmo diario",b-100,"%"]]
  },
  "15.08":{
    titulo:"El trimestre que cambió sin moverse",materia:"Política de revisiones",
    pregunta:"El cierre permanece en 101 y la tasa del trimestre se revisa a la baja. ¿Cómo lo justificarías y qué guardarías para reproducirlo?",
    modelo:"El índice del trimestre anterior pasó de 100 a 100,2. Al dividir 101 entre 100,2 el crecimiento baja de 1 % a 0,7984 %. La revisión es de −0,2016 puntos. Guardaría los dos niveles y la fecha de cada edición para evitar mezclar bases.",
    clave:"¿He calculado cada tasa con los dos niveles de su propia edición?",
    reglas:"Avance = 100 × (101 / 100 − 1). Segunda edición = 100 × (cierre nuevo / base nueva − 1). Revisión en puntos porcentuales = segunda tasa − avance.",
    controles:[["Base revisada",99,101,.1,"índice"],["Cierre revisado",100,102,.1,"índice"]],
    base:[100,101],fin:[100.2,101],escenas:[[100,101],[100,101],[100.2,101],[100.2,101],[100.2,101.4],[100.2,101.4]],
    reto:"Revisa al alza solo la base. ¿Cuánto tiene que subir el cierre para que la revisión cambie de signo?",
    calcular:(a,b)=>[["Avance",1,"%"],["Segunda edición",100*(b/a-1),"%"],["Revisión",100*(b/a-1)-1,"pp"]]
  },
  "23.11":{
    titulo:"Cómo anticipar el PIB antes de su publicación",materia:"Estimación en tiempo real",
    pregunta:"Las ventas suben un 1 %. ¿Por qué puede caer tu previsión del PIB? Explica el papel del dato esperado.",
    modelo:"El indicador iba a crecer un 2 % según el modelo. Un 1 % observado supone una sorpresa de −1 punto. Con una sensibilidad de 0,1, la previsión cae de 0,4 % a 0,3 %. Validaría el peso con datos disponibles en cada fecha y errores fuera de muestra.",
    clave:"¿He usado la diferencia entre observado y esperado para actualizar la previsión?",
    reglas:"Previsión nueva = 0,4 + sensibilidad × (ventas observadas − 2). Todas las tasas están en porcentaje. Es una actualización lineal ilustrativa con pesos supuestos, sin interpretación causal.",
    controles:[["Variación de las ventas",-2,6,.5,"%"],["Sensibilidad",0,.3,.05,"pp/pp"]],
    base:[2,.1],fin:[1,.1],escenas:[[2,.1],[2,.1],[3,.1],[3,.1],[1,.1],[1,.1]],
    reto:"Consigue una revisión a la baja con crecimiento positivo de las ventas. Después cambia el peso del indicador.",
    calcular:(a,b)=>[["Sorpresa",a-2,"pp"],["Revisión",b*(a-2),"pp"],["Previsión",.4+b*(a-2),"%"]]
  },
  "10.10":{
    titulo:"Un minuto para explicar el trimestre",materia:"Cómo leer una nota de la CNTR",
    pregunta:"Explica en un minuto la evolución del PIB, las horas y la productividad. ¿Qué advertencia merece un avance?",
    modelo:"El PIB en volumen ajustado crece un 0,6 % trimestral y un 2,65 % interanual al pasar de 98 a 100,6 en un año. Con las horas creciendo un 0,4 % trimestral, el producto por hora sube cerca del 0,2 % trimestral. El avance es revisable y el cociente por sí solo no identifica las causas.",
    clave:"¿He especificado la frecuencia, el ajuste y la diferencia entre PIB y productividad?",
    reglas:"El índice era 98 hace un año y 100 el trimestre anterior. La tasa anual es 100 × (índice actual / 98 − 1). La productividad trimestral varía en 100 × [(100 + tasa de PIB) / (100 + tasa de horas) − 1].",
    controles:[["PIB trimestral",-2,3,.1,"%"],["Horas trimestrales",-2,3,.1,"%"]],
    base:[.6,.4],fin:[.6,1],escenas:[[.6,.4],[.6,.4],[.6,.4],[.6,.4],[.6,1],[.6,.4]],
    reto:"Haz que caiga el PIB por hora sin que caiga el PIB. ¿Qué dirías en la rueda de prensa?",
    calcular:(a,b)=>[["PIB trim.",a,"%"],["PIB anual",100*((100+a)/98-1),"%"],["PIB/h trim.",100*(a-b)/(100+b),"%"]]
  }
};
