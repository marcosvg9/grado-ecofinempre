import {operacion,roturas} from "../../avanzado/operaciones.js";

export default operacion("4.18",{
  requiere:"4.11 Máxima verosimilitud · 4.05 Regresión por mínimos cuadrados",
  texto:["Una planta registra 60 averías y otra 40. Si operaron 3.000 y 1.000 horas respectivamente, la primera tiene menor tasa. El denominador indica cuántas oportunidades de fallo hubo y debe ser comparable entre instalaciones.",
    "Para una cuenta Y con media μ, Poisson especifica Var(Y | X) = μ. El enlace logarítmico impone una media positiva. Escribe log μ = log E + α + βD, con E la exposición y D un indicador. El término log E entra con coeficiente fijo igual a uno.",
    "Con dos grupos y solo un indicador, las tasas ajustadas son sus recuentos divididos por exposición. El coeficiente β es el logaritmo de su cociente. Exp(β) es una razón de tasas, y 100[exp(β) − 1] es la variación porcentual."],
  teoria:["Un modelo que separa frecuencia y escala","La log-verosimilitud por observación es y log μ − μ − log(y!). La derivada respecto a α suma los residuos y − μ. Al igualarla a cero con una tasa común se obtiene Σy/ΣE. Promediar las tasas sin ponderar daría el mismo peso a exposiciones muy desiguales.",
    "Con dos grupos independientes y suficientes sucesos, el error estándar aproximado del logaritmo de la razón es √(1/y₁ + 1/y₀). Calcula el intervalo en logaritmos y exponencia los extremos. Con cero eventos esta aproximación falla.",
    "Busca sobredispersión en las observaciones individuales. Variación entre máquinas o dependencia por turnos puede exigir errores robustos por grupo, cuasi-Poisson o binomial negativa. Un ajuste saturado a dos totales no permite validar la dispersión."],
  ejemplo:["Un aparente exceso de incidencias",["Normaliza","60/3000 = 0,02 por hora frente a 40/1000 = 0,04."],["Contrasta","La razón es 0,5 y el error estándar del logaritmo es √(1/60 + 1/40) ≈ 0,204."],["Interpreta","Exp[log(0,5) ± 1,96 × 0,204] da aproximadamente 0,34 a 0,75. La inferencia presupone exposiciones comparables y sucesos independientes."]],
  base:["poisson","warpbreaks",roturas+" Las proyecciones a nuevos telares son hipotéticas.",[["Baja",12,401,9,221],["Media",12,216,9,221],["Alta",12,221,9,221]]],
  practica:["Dimensionar el servicio de mantenimiento","Proyecta el número de roturas en x telares de la misma exposición y compara la tasa observada con la de tensión alta. La referencia de 221 roturas también corresponde a nueve telares.","¿Por qué puede ser decimal el primer resultado?","Es una esperanza. Un recuento observado sigue siendo entero y puede apartarse de su media."],
  cuenta:["Nuevos telares|Roturas|Telares observados|Roturas de referencia","Roturas esperadas|Razón de tasas","x*y/z|y/w",(x,y,z,w)=>[x*y/z,y/w]],
  control:["Telares previstos","unidades",1,30,(a,b)=>b>1?"La tasa supera a la de tensión alta. Aumentar la exposición eleva la carga sin alterar la razón.":"El número esperado cambia con la exposición, aunque la razón de tasas se mantiene."],
  experimento:"Duplica el número de telares. Identifica qué magnitud cambia y cuál permanece estable.",
  informe:["¿Cuántas roturas menos esperarías en doce telares con tensión media frente a baja?","La diferencia es (401 − 216) × 12/9 = 246,67. Antes de cambiar el proceso, revisa la interacción con el tipo de lana y el posible efecto sobre la calidad."],
  fallos:["Usar el tiempo en niveles|Con enlace logarítmico el término de exposición es log E.","Eliminar ceros observados|Un cero con exposición positiva aporta información. La exposición nula exige otro tratamiento."],
  puente:"En 25.02, la pseudomáxima verosimilitud de Poisson se usa para medias multiplicativas del comercio con ceros. Los flujos monetarios pueden ser continuos.",
  dialogo:["¿Cuándo coinciden las razones de cuentas y tasas?|Cuando las exposiciones son iguales.","¿Qué hace el offset?|Impone proporcionalidad entre exposición y media a características fijas.","¿Qué indica exp(β) = 1,2?|Una tasa un 20 % mayor, con lo demás constante.","¿Qué es sobredispersión?|Varianza condicional mayor que la media del modelo Poisson."],
  examen:[
    ["Treinta incidencias en 600 horas equivalen a…",3,"0,5 por hora|Desplaza un decimal.","20 por hora|Invierte las unidades.","30 por hora|Ignora el tiempo.","5 por cien horas|30/600 × 100."],
    ["Al triplicar la exposición con tasa fija, la media…",1,"Permanece igual|La tasa es constante.","Se triplica|Es exposición por tasa.","Se divide por tres|Invierte la escala.","Sube tres eventos|El cambio es multiplicativo."],
    ["Si β = 0, la razón de tasas es…",0,"1|Exp(0) = 1.","0|Confunde logaritmo y razón.","−1|La razón es positiva.","100|Confunde escala y porcentaje."],
    ["¿Qué cuestiona la sobredispersión con media bien especificada?",2,"El signo de la exposición|Es positiva por construcción.","La inclusión de ceros|Son válidos.","Los errores estándar de Poisson|La fórmula supone equidispersión.","La definición de recuento|Los sucesos siguen siendo enteros."]
  ]
});
