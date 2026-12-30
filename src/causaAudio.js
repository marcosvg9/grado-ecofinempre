export const casosCausa={
  "20.01":{
    titulo:"La nómina que nunca veremos",materia:"Resultados potenciales",
    pregunta:"La empresa atribuye al curso la brecha de 200 € entre asistentes y no asistentes. ¿Qué hipótesis hay detrás?",
    modelo:"Los asistentes cobran 1.600 € y el grupo de comparación 1.400 €. Si los asistentes hubieran cobrado 1.500 € sin curso, el efecto medio entre asistentes sería 100 € y los otros 100 € procederían de la selección. Los 1.500 € son una hipótesis. Las nóminas previas ayudan a evaluarla.",
    clave:"¿He distinguido el salario observado del contrafactual del mismo grupo?",
    reglas:"Efecto sobre asistentes = 1.600 − contrafactual. Selección = contrafactual − salario del grupo que no asiste. La suma reproduce la brecha observada. Las cifras son medias mensuales.",
    controles:[["Asistentes sin curso (supuesto)",1300,1700,10,"€"],["Grupo que no asiste",1300,1600,10,"€"]],
    base:[1400,1400],fin:[1500,1400],escenas:[[1400,1400],[1400,1400],[1400,1400],[1500,1400],[1500,1400],[1600,1400]],
    reto:"¿Puede haber una brecha positiva y un efecto negativo? Prueba con un contrafactual de 1.650 €.",
    calcular:(a,b)=>[["Brecha observada",1600-b,"€"],["Selección",a-b,"€"],["Efecto sobre asistentes",1600-a,"€"]]
  },
  "20.03":{
    titulo:"Una invitación no es una plaza ocupada",materia:"Sorteo e incumplimiento",
    pregunta:"El sorteo genera una diferencia salarial de 90 € entre grupos y eleva la asistencia en 60 puntos. ¿Qué se identifica si los jefes dan mejores turnos a los invitados?",
    modelo:"Con asignación aleatoria, sin interferencia ni pérdida selectiva, estimamos 90 € por asignación. Si la invitación solo actúa mediante la asistencia, nadie reacciona al revés y hay primera etapa, el efecto local estimado es 90/0,60 = 150 € para quienes acuden gracias al sorteo. Los turnos preferentes vulnerarían la exclusión.",
    clave:"¿He identificado a quién se aplica el cociente y la vía directa que lo invalidaría?",
    reglas:"Primera etapa = diferencia en la probabilidad de asistir. El cociente de Wald divide la diferencia salarial por esa diferencia en tanto por uno. Interpretarlo como efecto local exige aleatorización, relevancia, exclusión, monotonicidad y ausencia de interferencias.",
    controles:[["Diferencia de asistencia",10,100,5,"pp"],["Diferencia salarial por asignación",-30,150,5,"€"]],
    base:[100,90],fin:[60,90],escenas:[[60,90],[60,90],[100,90],[60,90],[60,90],[60,90]],
    reto:"Mantén la diferencia salarial. ¿Qué pasa con el cociente si la asistencia aumenta solo 30 puntos?",
    calcular:(a,b)=>[["Primera etapa",a,"pp"],["Efecto de asignación estimado",b,"€"],["Cociente de Wald",100*b/a,"€"]]
  },
  "20.04":{
    titulo:"El turno de noche cambia el resultado",materia:"Diferencias en diferencias",
    pregunta:"El salario del norte sube 120 € y el del sur 50 €. Hay una prima independiente de 30 € solo en el norte. ¿Qué atribuirías al curso?",
    modelo:"La doble diferencia observada es 70 €. Si la prima explica 30 € de la media del norte y es aditiva, quedan 40 €. La atribución exige tendencias paralelas sin curso ni prima, ausencia de anticipación y contagio, y composición comparable. Revisaría las nóminas por turno antes de firmar.",
    clave:"¿He separado la doble diferencia observada del efecto causal bajo supuestos?",
    reglas:"Salario inicial del norte = 1.500 €. Cambio observado = 120 €. Sin curso se supone el cambio del sur más la prima específica del norte. Restar esa prima solo es válido si es ajena al tratamiento y conocemos su efecto medio.",
    controles:[["Aumento en el sur",0,150,5,"€"],["Prima media del norte",0,100,5,"€"]],
    base:[50,0],fin:[50,30],escenas:[[50,0],[0,0],[50,0],[50,0],[50,30],[50,30]],
    reto:"¿Con qué subida en el sur se anula la estimación ajustada si el norte paga 30 € de prima?",
    calcular:(a,b)=>[["Doble diferencia",120-a,"€"],["Norte sin curso (supuesto)",1500+a+b,"€"],["Estimación ajustada",120-a-b,"€"]]
  }
};
export const causal=Object.keys(casosCausa);
