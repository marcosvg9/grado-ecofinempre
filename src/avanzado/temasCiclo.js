import {tema} from "./temaAplicado.js";
import {practica} from "./practica360.js";
import {fmt} from "./comun.js";
import {fuentesCiclo,evaluar,ventanas,replicaCiclo} from "./ciclo.js";
const base=[3,1,1,2007];
export const grupos=tema({
  titulo:"Aprendizaje no supervisado y regímenes del ciclo",
  nucleo:"Agrupar meses por semejanza produce una señal cuya utilidad se comprueba después, con fechas externas al ajuste.",
  requiere:"22.01 Aprendizaje supervisado y no supervisado",
  texto:["¿Puede un grupo de meses difíciles servir de alarma? Representa cada mes por el aumento del paro en puntos y la caída porcentual de la producción industrial. Al invertir el signo de su crecimiento, ambos ejes crecen con el deterioro.",
    "Usa las series estadounidenses UNRATE e INDPRO. En abril de 2020 el paro era 14,8 % frente al 3,6 % de enero. El índice industrial pasó de 100,0637 a 83,6378. La observación combina 11,2 puntos de aumento del paro y una caída industrial próxima al 16,42 %.",
    "Reserva USREC para comprobar la clasificación. El agrupamiento desconoce tanto la secuencia de meses como la fecha de cada episodio. Dos observaciones de décadas distintas pueden ser vecinas."],
  modelo:["De dos centroides a una regla de alerta","Reconstruir una frontera de k medias y evaluar sensibilidad, precisión y coste.",
    "Para cada horizonte h calcula Δu y 100 × (1 − I actual / I rezagado). Resta la media y divide por la desviación típica poblacional de 1990–2006. Conserva esos parámetros fuera de muestra.",
    "Minimiza la suma de distancias cuadráticas de cada punto a su centro. Lloyd alterna asignación al más próximo y actualización por la media. Parte de (−1, −1) y (1, 1). Puede terminar en un óptimo local. Como control, prueba otras semillas y contrasta la partición.",
    "Ordena los centros por suma de coordenadas. La puntuación s es la diferencia entre distancias cuadráticas al favorable y al adverso, dividida por dos veces la separación de los centros. La mediatriz tiene s = 0. Un umbral positivo exige adentrarse en el grupo adverso.",
    "Congela centros y escala. En 2007–2024 compara cada aviso con USREC. La sensibilidad divide aciertos recesivos entre meses recesivos y la precisión los divide entre alertas. Cambiar el umbral después de ver la prueba exige reservar otra muestra."],
  caso:"Clasificación mensual con horizonte de tres meses",
  pasos:[["Centros","Las coordenadas ajustadas son aproximadamente (−0,387, −0,369) y (1,408, 1,342). Orienta el segundo grupo como adverso."],
    ["Cuenta","Con s > 0 hay 63 avisos. De los 20 meses recesivos se detectan 20. Quedan 43 falsos positivos y 153 verdaderos negativos."],
    ["Decide","La precisión es 20/63 = 31,75 %. Si una omisión cuesta dos puntos y una falsa alarma uno, el modelo pierde 43 puntos frente a 40 sin emitir avisos."]],
  aplicacion:["Una decisión para el comité de riesgos",
    ["Frecuencia","Conserva el mismo horizonte para entrenar y evaluar. Las variaciones solapadas inducen dependencia entre observaciones consecutivas."],
    ["Persistencia","Exigir dos meses reduce falsas alarmas, pero puede eliminar el primer aviso de una recesión corta. Audita cada episodio además de los totales."],
    ["Alternativas","Compara con una regla sencilla basada solo en paro. Si cambias el coste, vuelve a ordenar las reglas sin alterar los centros."]],
  ...practica("22.13",[1,3,6].map(h=>{
    const calcular=k=>evaluar([h,1+(k-2)/2,1,2007]).matriz.slice(0,2);
    const [vp,fp]=calcular(4);
    return {caso:"Horizonte "+h+" m",inicio:4,min:0,max:6,control:"Nivel k",unidad:"",texto:"Umbral (k − 2) / 4. Cambios a "+h+" meses. Un mes basta para avisar.",
      enunciado:"En 216 meses, 20 son recesivos. Con horizonte de "+h+" meses y s > 0,5 hay "+(vp+fp)+" avisos y "+(20-vp)+" omisiones. Reconstruye las dos clases de aviso.",
      etiquetas:["Aciertos recesivos","Falsas alarmas"],ayudas:["Descuenta las omisiones a los meses recesivos.","Separa las alertas correctas de las restantes."],
      pista:"Cada alerta cae exactamente en una de las dos columnas de la matriz.",
      resolver:()=>"De los 20 meses recesivos quedan "+vp+" avisados. Réstalos a "+(vp+fp)+" avisos.",
      calcular,interpretar:k=>{const [a,b]=calcular(k);return "Umbral "+fmt((k-2)/4)+". Sensibilidad "+fmt(5*a)+" % y precisión "+fmt(100*a/(a+b))+" %.";}};
  }),replicaCiclo(base,1),"Estados Unidos, enero de 2007 a diciembre de 2024. Cambia la frontera sin volver a estimar los centros de cada horizonte."),
  errores:[["Normalizar con toda la historia","La escala de 1990 incorporaría la volatilidad de 2020. Conserva las transformaciones aprendidas antes del corte."],["Llamar probabilidad a la distancia","La distancia puede ser negativa o superar uno. Para obtener probabilidades se necesita calibración independiente."]],
  puente:"Una regla de crédito puede usar la señal como entrada a una prueba de tensión. Antes de endurecer condiciones compara el coste de excluir a empresas solventes con el de reaccionar tarde.",
  preguntas:[["¿Por qué invertir el signo del crecimiento industrial?","Permite orientar ambos ejes hacia el deterioro sin cambiar las distancias euclídeas."],["¿Qué fija el centro de un grupo?","La media de sus observaciones minimiza la suma de distancias cuadráticas."],["¿Puede una alerta preceder a una recesión y puntuarse como falsa?","Sí. El criterio contemporáneo exige coincidencia en el mismo mes."],["¿Qué limita la evaluación?","Solo hay dos episodios, con meses dependientes e información revisada."]],
  test:[["Con 12 aciertos recesivos y 4 falsas alarmas, la precisión vale…",2,"25 %|Es la fracción de falsas alarmas.","33 %|Divide falsas por verdaderas.","75 %|Doce de dieciséis avisos.","Faltan las omisiones|Se necesitan para sensibilidad."],
    ["¿Qué se reserva para evaluar?",1,"La media del entrenamiento|Se usa para estandarizar.","USREC|Es la referencia externa.","El horizonte de cambio|Se necesita para transformar.","Las coordenadas iniciales|Arrancan el algoritmo."],
    ["En la mediatriz de los centros, la puntuación vale…",3,"Uno|No hay normalización a uno.","La media de desempleo|Las unidades son distintas.","La separación de los centros|Es parte del denominador.","Cero|Las distancias coinciden."],
    ["Con centros fijos, elevar el umbral puede…",0,"Reducir avisos|Se exige más deterioro.","Crear nuevos centros|No hay reestimación.","Aumentar siempre la precisión|También se pierden aciertos.","Ampliar la muestra recesiva|La referencia es externa."]],fuentes:fuentesCiclo.slice(0,4)
});

export const ruptura=tema({
  titulo:"Rupturas estructurales y estabilidad de la media",
  nucleo:"La fecha que mejor separa dos medias depende de la ventana y de los cambios que se permiten en el modelo.",
  requiere:"4.09 Series temporales",
  texto:["Una serie puede cambiar de media, de pendiente o de volatilidad. Antes de buscar una fecha formula qué parámetro se mantiene bajo la hipótesis de estabilidad. Aquí solo se permite un salto en la media del paro estadounidense.",
    "Un salto breve seguido de una recuperación plantea un problema a un modelo con una sola ruptura. Si la ventana arranca antes de la crisis se puede seleccionar la subida. Si empieza en plena crisis puede dominar la recuperación.",
    "La tasa de paro mide un estado. La cronología de recesiones resume caídas de actividad. Una economía que empieza a recuperarse puede mantener un paro alto durante meses."],
  modelo:["Búsqueda de una fecha desconocida","Obtener el corte de mínimos cuadrados y medir su sensibilidad al periodo elegido.",
    "Con n meses y un corte tras k, estima dos medias. La primera utiliza los meses 1 a k y la segunda empieza en k + 1. La suma de cuadrados residual SCR(k) agrega los desvíos cuadrados respecto a la media de cada lado.",
    "La reducción frente a una sola media equivale a k(n−k)/n por la diferencia de medias al cuadrado. Busca el máximo de esa reducción, exigiendo al menos seis meses en cada lado de los 48 observados.",
    "Si la fecha estuviera prefijada, se podría plantear un contraste de Chow bajo sus supuestos. Tras explorar muchas fechas la distribución del máximo difiere de la de una F puntual. Usa valores críticos adecuados para supF o remuestreo que respete la dependencia.",
    "Con persistencia fuerte conviene contrastar un modelo dinámico, inspeccionar autocorrelación y comparar con una intervención transitoria antes de afirmar que el nivel cambió permanentemente."],
  caso:"El paro entre enero de 2007 y diciembre de 2010",
  pasos:[["Referencia","Una sola media deja una SCR de 237,37 puntos cuadrados."],
    ["Búsqueda","El mínimo se obtiene con 23 meses antes y 25 después. La nueva media empieza en diciembre de 2008 y pasa de 5,1174 % a 9,3600 %. La SCR baja a 21,75."],
    ["Precisión","Mover el corte un mes sube la SCR a 21,90. Fechas próximas casi empatan. La elección retrospectiva no prueba que en diciembre ya se conociera la ruptura."]],
  aplicacion:["Auditoría de una previsión",
    ["Compara","En 2018–2021 el mejor corte inicia el segundo tramo en abril de 2020. En 2020–2023 lo inicia en julio de 2021 y cambia el signo del salto."],
    ["Diagnostica","Traza los residuos de cada modelo. Rachas largas del mismo signo apuntan a dinámica omitida o más cambios."],
    ["Valida","Para estudiar alertas secuenciales, reestima solo con datos disponibles en cada mes. Cuenta por separado el retraso de detección y las alarmas sin cambio."]],
  ...practica("23.13",ventanas.map(({y,tramo,cortes,total,mejor})=>{
    const sum=k=>tramo.slice(k,k+24).reduce((a,r)=>a+r.u,0);
    const corte=k=>cortes[k-6];
    return {caso:y+"–"+(y+3),inicio:24,min:6,max:42,control:"Primer tramo",unidad:"meses",texto:"48 meses de UNRATE desde enero de "+y+". Mueve la fecha y compara la SCR con el mínimo de la ventana.",
      enunciado:"Desde enero de "+y+" los primeros 24 valores mensuales suman "+fmt(sum(0),1)+" y los siguientes 24 suman "+fmt(sum(24),1)+". Estima las dos medias.",
      etiquetas:["Antes (%)","Después (%)"],ayudas:["Divide la primera suma por 24.","Cada segmento tiene dos años de meses."],pista:"La tasa de paro es un nivel mensual expresado en porcentaje.",
      resolver:()=>"Calcula "+fmt(sum(0),1)+" / 24 y "+fmt(sum(24),1)+" / 24 sin encadenar las tasas.",
      calcular:k=>[corte(k).antes,corte(k).despues],interpretar:k=>"Desde "+corte(k).fecha+" la media cambia "+fmt(corte(k).despues-corte(k).antes)+" pp. SCR "+fmt(corte(k).residuos)+" frente a "+fmt(total)+" sin corte. Mínimo "+fmt(mejor.residuos)+" en "+mejor.fecha+"."};
  }),replicaCiclo(base,2),"Los programas calculan el mejor corte y muestran las medias para cada candidato. La fecha indica el primer mes de la nueva media."),
  errores:[["Declarar significativa la mejor fecha","Seleccionar el máximo favorece encontrar una mejora incluso bajo estabilidad. Ajusta la inferencia por la búsqueda."],["Confundir cambio de nivel y crecimiento","Dos medias diferentes no implican una aceleración permanente. Modela la pendiente si esa es la hipótesis."]],
  puente:"Un sistema de control de gestión puede distinguir una incidencia puntual de una nueva capacidad de producción. Compara los costes de revisar el objetivo demasiado pronto y de conservarlo demasiado tiempo.",
  preguntas:[["¿Cuántos cortes se comparan?","Desde 6 hasta 42 incluidos hay 37 candidatos."],["¿Qué identifica k?","El último mes del régimen inicial. El nuevo empieza en k + 1."],["¿Por qué recortar los extremos?","Evita estimar una media con muy pocas observaciones y limita la influencia de un atípico aislado."],["¿Una menor SCR demuestra una ruptura?","El modelo con dos medias puede imitar al de una sola. Hay que evaluar si la ganancia supera lo esperable por azar."]],
  test:[["Con 48 meses y k igual a 18, ¿cuántos quedan después?",1,"18|Corresponden al primer grupo.","30|Se resta 18 a 48.","29|El mes 19 pertenece al segundo.","31|El 18 cierra el primero."],
    ["Si las dos medias coinciden, la reducción de SCR es…",3,"La media global|Sus unidades difieren.","El tamaño de la muestra|Falta la diferencia cuadrada.","Siempre positiva|El ajuste puede empatar.","Cero|Se obtiene el mismo ajuste."],
    ["¿Qué decisión introduce información futura?",0,"Usar hoy el corte óptimo de toda la serie futura|Se usan meses aún desconocidos.","Fijar un recorte antes del análisis|Es una regla previa.","Guardar la fecha de cada cálculo|Facilita auditarlo.","Truncar la muestra en cada origen|Evita anticipación."],
    ["¿Qué mide el criterio minimizado?",2,"El número de recesiones|No usa esa etiqueta.","La duración de cada fase|Es una restricción.","Desviaciones cuadráticas intragrupo|Se centran por régimen.","El mayor error de predicción|Se suman residuos de ajuste."]],fuentes:[fuentesCiclo[4],fuentesCiclo[0],fuentesCiclo[2]]
});
