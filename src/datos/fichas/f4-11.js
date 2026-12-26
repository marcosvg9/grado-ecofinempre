import {caso,ficha,ucb,tablaUcb} from "../../avanzado/curso.js";

export default ficha("4.11",{
  titulo:"Máxima verosimilitud e inferencia",
  requiere:"4.03 Probabilidad e inferencia · 4.04 Contraste de hipótesis y errores de tipo I y II",
  nucleo:"Una vez observados los datos, ¿qué parámetro hace más verosímil esa muestra bajo el modelo elegido?",
  objetivo:"Derivar el estimador de una probabilidad, medir su incertidumbre y contrastar una restricción por razón de verosimilitudes.",
  texto:[
    "Para observaciones independientes con modelo f(yᵢ | θ), la verosimilitud L(θ) multiplica las probabilidades o densidades de los valores observados. Una vez fijada la muestra, varía θ. Para asignar probabilidades posteriores al parámetro haría falta además una distribución previa y aplicar Bayes.",
    "El logaritmo convierte el producto en suma y conserva la posición del máximo. Para y éxitos en n ensayos de Bernoulli con probabilidad común p, ℓ(p) = y log p + (n−y) log(1−p). Los logaritmos son naturales. Si observas solo el recuento binomial, el coeficiente combinatorio añade una constante que se cancela al comparar los mismos datos.",
    "La inferencia depende del mecanismo de muestreo. Con observaciones agrupadas o probabilidades distintas, un modelo de probabilidad común puede servir de resumen y producir errores estándar engañosos. Comprueba independencia, identificación y posibles soluciones en la frontera."
  ],
  metodo:"Score, información y contraste LR",
  modelo:[
    "El score U(p) = y/p − (n−y)/(1−p) se anula en p̂ = y/n para 0 < y < n. La segunda derivada es −y/p² − (n−y)/(1−p)², estrictamente negativa. Con todos los resultados iguales, busca el máximo en 0 o 1.",
    "La información de Fisher esperada es n/[p(1−p)]. Su inversa aproxima la varianza del estimador. En el modelo independiente la varianza de la proporción es exactamente p(1−p)/n. Sustituye p por p̂ para estimar el error estándar. El intervalo normal puede comportarse mal cerca de los extremos.",
    "Para H₀: p = p₀, LR = 2[ℓ(p̂) − ℓ(p₀)]. Con un parámetro restringido, hipótesis interior y condiciones regulares, su referencia asintótica es χ² con un grado de libertad. Frente a una restricción en la frontera esa calibración necesita revisión."
  ],
  caso:"Ocho éxitos en veinte intentos",
  pasos:[["Escribe la función","ℓ(p) = 8 log p + 12 log(1−p). En p = 0,5 vale −13,8629."],["Optimiza","El máximo se alcanza en 0,4 con ℓ = −13,4602. La distancia LR frente a 0,5 es 0,8054."],["Decide","Con el umbral asintótico 3,84 al 5 % no se rechaza 0,5. En una muestra tan pequeña conviene comparar también con un contraste binomial exacto."]],
  aplicacion:"Berkeley · una tasa conjunta para seis departamentos",
  analisis:[["Agrupa","Hay 1.198 + 557 = 1.755 admisiones entre 2.691 + 1.835 = 4.526 solicitudes. Cada solicitud aporta un resultado."],["Calcula","La probabilidad conjunta estimada es 0,387760 y su error estándar bajo el modelo es 0,007242. El intervalo normal del 95 % va del 37,36 % al 40,20 %."],["Interpreta","Se observa el conjunto histórico de estas solicitudes. El intervalo representa incertidumbre bajo un proceso hipotético de repetición. La tasa histórica está determinada por los recuentos y mezcla departamentos de distinta selectividad."]],
  casos:[
    caso("Curvatura","Con 40 éxitos en 100 ensayos, estima p en porcentaje y su error estándar en puntos porcentuales.",
      ["Estimación (%)",40,"Divide los éxitos por los ensayos."],["Error (puntos)",Math.sqrt(24),"Usa la raíz de p(1−p)/n y multiplica por 100."],"Dentro de la raíz trabaja con p entre cero y uno.","La estimación es 0,40.","La desviación típica estimada de la proporción es 0,04899, es decir, 4,90 puntos."),
    caso("Restricción","Los máximos de log-verosimilitud del modelo restringido y el libre son −125 y −121. Se liberan dos coeficientes. Calcula LR y los grados de libertad regulares.",
      ["LR",8,"Duplica la mejora."],["Grados de libertad",2,"Cuenta restricciones independientes."],"El modelo libre no puede ajustar peor en el máximo.","La mejora asciende a 4 y LR a 8.","Con dos restricciones regulares la referencia es χ²₂. Ocho supera el crítico del 5 % de aproximadamente 5,99."),
    caso("Admisiones","Con 1.755 éxitos de 4.526, calcula el porcentaje estimado y LR frente al 40 %. Usa logaritmos naturales y conserva todos los decimales.",
      ["Estimación (%)",100*1755/4526,"Usa el total de solicitudes."],["LR",2*(1755*Math.log(1755/4526/.4)+2771*Math.log(2771/4526/.6)),"Duplica la diferencia entre ambos logaritmos de verosimilitud."],"También puedes sumar 2y log(p̂/0,4) y 2(n−y) log((1−p̂)/0,6).","La tasa es 38,78 %. Las log-verosimilitudes son aproximadamente −3.022,1703 y −3.023,5880.","LR = 2,84. Con este modelo no se rechaza la hipótesis del 40 % al nivel del 5 %.")
  ],
  practica:"Perfil de verosimilitud",archivo:"berkeley-verosimilitud",datos:tablaUcb,
  encargo:"Ejecuta el contraste frente al 40 %. Después cambia el valor nulo a 0,50 en la fórmula de LR y justifica qué cantidades permanecen iguales.",
  resultado:"El máximo y el error estándar permanecen iguales. Con p₀ = 0,50, ℓ₀ = 4.526 log(0,5) y LR supera 200. Las distancias cambian porque solo se mueve el valor de referencia.",
  errores:[["Maximizar una densidad respecto de los datos","Fija las observaciones y varía el parámetro."],["Tomar la primera raíz como máximo global","Examina curvatura, límites del dominio y posibles máximos alternativos."]],
  puente:"Al modelar la probabilidad de empleo con la EPA, los pesos de elevación no representan réplicas independientes. La incertidumbre depende del diseño, de los conglomerados y de la rotación.",
  preguntas:[["¿Qué conserva el logaritmo?","La ordenación de verosimilitudes positivas y la posición del máximo."],["¿Cómo cambia el error típico si cuadruplicas n manteniendo p?","Se reduce a la mitad con independencia."],["¿Qué ocurre con cero éxitos?","El máximo está en p = 0 y el intervalo normal convencional degenera."],["¿Cuándo se cancela la constante binomial?","Al comparar valores del parámetro con los mismos recuentos y la misma representación."]],
  test:[
    ["Tres éxitos en doce ensayos dan un máximo en…",2,["0,75","Es la fracción de fracasos."],["3","Queda fuera del dominio."],["0,25","La proporción es 3/12."],["0,50","Presupondría seis éxitos."]],
    ["Si ℓ pasa de −20 a −17 al liberar una restricción, LR vale…",3,["−6","Invierte el orden."],["3","Falta duplicar."],["37","Se comparan diferencias."],["6","Dos veces tres."]],
    ["¿Qué proporciona el score?",1,["El tamaño muestral","Depende también del parámetro."],["La pendiente de ℓ","Es su primera derivada."],["La probabilidad posterior","Falta la previa."],["El valor crítico","Depende de la distribución de referencia."]],
    ["¿Qué condición exige cautela al aplicar el contraste asintótico habitual?",0,["Parámetro en la frontera","Puede cambiar la ley límite."],["Uso de logaritmos naturales","Es la definición habitual."],["Mismo conjunto de observaciones","Favorece una comparación coherente."],["Restricciones independientes","Permiten contar dimensiones."]]],
  fuentes:[ucb,["R · Distribución binomial","https://stat.ethz.ch/R-manual/R-patched/library/stats/html/Binomial.html","Para comprobar la probabilidad del recuento con dbinom y log = TRUE."]]
});
