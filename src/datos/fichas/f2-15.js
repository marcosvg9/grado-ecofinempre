import {operacion} from "../../avanzado/operaciones.js";

export default operacion("2.15",{
  requiere:"2.10 Fallos de mercado · 2.13 Utilidad esperada",
  texto:[
    "Una fábrica paga por cada lote que supera una inspección. El técnico puede dedicar tiempo a prevenir roturas, pero el supervisor solo ve el resultado. Una máquina en buen estado puede pasar sin cuidado especial. Otra puede fallar aunque el técnico se haya esforzado.",
    "La empresa, el principal, ofrece el contrato. El técnico, el agente, decide si acepta y después elige una acción que la empresa no puede verificar. El riesgo moral surge en ese último paso. Para resolver el problema, comienza por ahí y retrocede hasta la oferta.",
    "Sea F el fijo y B la prima por éxito. El esfuerzo alto cuesta c y eleva la probabilidad de éxito de p₀ a p₁. Un agente neutral al riesgo obtiene U₁ = F + p₁B − c si se esfuerza y U₀ = F + p₀B en caso contrario. Su alternativa externa vale R."
  ],
  teoria:["Dos restricciones que conviene separar",
    "Compatibilidad de incentivos exige U₁ ≥ U₀. El fijo se cancela y queda (p₁ − p₀)B ≥ c. Si p₁ > p₀, el umbral de la prima es c/(p₁ − p₀). La igualdad permite ambas acciones. Para garantizar esfuerzo alto hace falta una desigualdad estricta.",
    "Participar con esfuerzo alto exige U₁ ≥ R. Con un fijo no negativo, el mínimo compatible con esa condición es el mayor entre cero y R + c − p₁B. Si la prima obliga a pagar más de lo necesario para retener al agente incluso con F = 0, aparece una renta.",
    "Si cada éxito vale V y el fracaso vale cero, el principal gana p₁V − F − p₁B al inducir esfuerzo alto. Compara con contratar sin prima a cambio de R y obtener p₀V − R, y con renunciar al proyecto. Sin restricciones de transferencias y con participación ajustada, el cambio de excedente es (p₁ − p₀)V − c.",
    "Con aversión al riesgo, sustituye los pagos por su utilidad en cada estado antes de promediar. Una señal adicional que ayude a separar el esfuerzo de una avería común puede permitir incentivos con menos riesgo. Valora también qué tareas quedan fuera de la métrica."
  ],
  ejemplo:["Un contrato que motiva pero no atrae",[
    "Incentivo","Con p₀ = 0,4, p₁ = 0,7 y c = 9 €, la prima mínima es 30 €. Elige 40 € para que el esfuerzo gane por 3 €."],[
    "Participación","Con un fijo de 20 €, U₁ = 20 + 28 − 9 = 39 €. Si R = 44 €, el técnico rechaza la oferta. Subir el fijo a 25 € iguala la alternativa."],[
    "Decisión de la empresa","Con V = 120 € y aceptación en caso de empate, el contrato deja 84 − 25 − 28 = 31 €. Sin prima y con fijo de 44 € quedan 48 − 44 = 4 €. La mejora es 27 €."]],
  base:["agente","warpbreaks","R · warpbreaks, lana A. Los números son telares con roturas dentro del límite entre nueve por tensión. Se usan L y M como escenarios de probabilidad. El esfuerzo, los pagos y la relación causal son hipótesis didácticas.",[
    ["Hasta25",24,1,5,12,40,50],["Hasta30",36,4,7,12,40,50],["Hasta35",30,4,8,12,40,50]]],
  practica:["Auditar una prima de calidad","Cada caso fija un máximo de 25, 30 o 35 roturas por telar. Divide los éxitos L y M entre nueve para obtener p₀ y p₁. Calcula la ventaja del esfuerzo U₁ − U₀ y la ventaja de aceptar con esfuerzo U₁ − R. Conserva los signos.","¿Basta con que el segundo resultado sea positivo?","Comprueba también si esforzarse es la mejor respuesta. Si una diferencia es cero, identifica quién debe desempatar. Las frecuencias de tensión de hilo no estiman el efecto del esfuerzo humano."],
  cuenta:["Prima (€)|Éxitos L de 9|Éxitos M de 9|Coste de esfuerzo (€)|Fijo (€)|Alternativa (€)","Ventaja del esfuerzo (€)|Ventaja frente a salir (€)","x*(z-y)/9-w|u+x*z/9-w-v",(x,y,z,w,u,v)=>[x*(z-y)/9-w,u+x*z/9-w-v]],
  control:["Prima por lote aprobado","€",0,90,(a,b)=>{
    if(a<0)return "El agente prefiere el esfuerzo bajo al alto. Compara también su utilidad con la alternativa externa.";
    if(b<0)return "Incluso con su mejor acción, el agente prefiere salir. Elevar el fijo puede resolver la participación.";
    if(a===0||b===0)return "Hay empate. El contrato permite el esfuerzo alto, pero la aceptación o el esfuerzo dependen del desempate.";
    return "El agente acepta y prefiere esforzarse. Comprueba ahora si el valor de los éxitos cubre los pagos de la empresa.";
  }],
  balance:(x,y,z,w,u,v)=>({titulo:"Qué obtiene el técnico en cada alternativa · euros",cab:["Decisión","Cobro medio","Coste","Utilidad"],filas:[
    ["Bajo",u+x*y/9,0,u+x*y/9],["Alto",u+x*z/9,w,u+x*z/9-w],["Salir",v,0,v]]}),
  experimento:"Localiza la primera prima entera que hace positivas ambas ventajas. El contrato conserva el mismo fijo.",
  informe:["En Hasta25, ¿es suficiente ofrecer 30 € de prima? Propón el cambio mínimo en euros enteros para que ambas ventajas sean estrictamente positivas manteniendo la prima.",
    "El esfuerzo gana por 30 × 4/9 − 12 = 1,33 €. Sin embargo, la utilidad con esfuerzo es 44,67 €, frente a 50 € fuera. Se necesitan 6 € más de fijo. Con 46 € de fijo, el técnico obtiene 50,67 € y la ventaja de esfuerzo se mantiene."],
  fallos:["Confundir éxito con esfuerzo|El éxito es una señal aleatoria. Un fallo aislado no identifica la conducta.","Olvidar el coste de oportunidad|El agente compara su mejor acción con la posibilidad de irse.","Pagar por una sola tarea|Un premio por volumen puede desplazar mantenimiento o seguridad."],
  puente:"En 9.06 diseña una política de compensación para equipos con maquinaria desigual. Separa el componente común de la calidad sobre la que cada técnico puede influir y justifica qué señales serían auditables.",
  dialogo:[
    "¿Qué sucede si p₁ y p₀ coinciden y c es positivo?|El resultado no distingue las acciones. Ninguna prima por ese resultado compensa la diferencia de coste.",
    "¿Por qué puede ser útil elevar el fijo?|Mejora la participación sin alterar la diferencia entre acciones cuando hay neutralidad al riesgo.",
    "¿Qué significa una ventaja de esfuerzo igual a cero?|Ambos esfuerzos maximizan la utilidad condicional a aceptar. El alto no queda garantizado.",
    "¿Cómo investigarías el efecto de una prima en la planta?|Compararía grupos con asignación aleatoria de la prima, vigilaría cambios de composición y mediría también calidad, tiempos y tareas desplazadas."
  ],
  examen:[
    ["La probabilidad sube de 0,3 a 0,5 y el esfuerzo cuesta 8 €. ¿En qué prima hay indiferencia?",1,"16 €|Usa solo la probabilidad alta.","40 €|La mejora de 0,2 multiplicada por 40 cubre 8.","8 €|La prima se cobra únicamente si hay éxito.","80 €|La ventaja ya sería positiva."],
    ["Con agente neutral al riesgo, subir F en 5 € sin cambiar B…",2,"Aumenta la diferencia entre esfuerzos en 5 €|Ambos reciben el mismo incremento.","Reduce el coste de esfuerzo|El coste es un parámetro independiente.","Aumenta ambas utilidades internas en 5 €|El atractivo frente a salir mejora.","Eleva R en 5 €|R es externo al contrato."],
    ["Si U₁ = 60, U₀ = 62 y R = 59, el agente…",0,"Acepta y elige bajo|62 es la utilidad más alta.","Se marcha|Ambas acciones superan 59.","Acepta y elige alto|60 es menor que 62.","Es indiferente|Las tres cifras difieren."],
    ["Con éxito valorado en 100 €, p₁ = 0,8, F = 35 y B = 25, ¿qué queda al principal con esfuerzo alto?",3,"20 €|Descuenta la prima completa.","45 €|Olvida el coste esperado de la prima.","55 €|Es el pago esperado al agente.","25 €|80 − 35 − 20."]
  ]
});
