import {caso,ficha,ucb,tablaUcb} from "../../avanzado/curso.js";

export default ficha("4.12",{
  titulo:"Logit, probit y efectos marginales",
  requiere:"4.11 Máxima verosimilitud e inferencia · 4.05 Regresión lineal simple y múltiple por MCO",
  nucleo:"Una diferencia en el índice lineal, una razón de odds y un cambio en puntos porcentuales describen magnitudes distintas. Tradúcelas al perfil que interesa.",
  objetivo:"Estimar dos modelos binarios, contrastar sus probabilidades y separar la asociación agregada del efecto de composición.",
  texto:[
    "Sea Y una respuesta binaria y η = α + x′β. Modeliza P(Y=1|x) = F(η). El logit usa Λ(η) = 1/(1+exp(−η)) y el probit la distribución normal estándar acumulada Φ(η). Ambos acotan las predicciones y se estiman maximizando Σ[yᵢ log pᵢ + (1−yᵢ) log(1−pᵢ)].",
    "En un modelo latente, Y vale uno cuando η + ε supera cero. La escala del error se normaliza porque multiplicar ambos términos por la misma constante positiva preserva los signos. Por eso las pendientes brutas de logit y probit no son directamente comparables.",
    "En logit el logaritmo de las odds p/(1−p) es η. Sin interacciones ni términos no lineales, una unidad adicional de x multiplica las odds por exp(β). Con separación completa, un predictor clasifica todos los casos y la estimación ordinaria puede divergir. Examina celdas vacías y convergencia antes de interpretar el resultado."
  ],
  metodo:"Efecto local y cambio discreto",
  modelo:[
    "Para una variable continua lineal en el índice, ∂p/∂x = βp(1−p) en logit y βφ(η) en probit, donde φ es la densidad normal. Si aparece una interacción xz, usa la derivada completa del índice, $\\beta_x + \\beta_{xz} z$.",
    "Para una variable binaria calcula F(η con D=1) − F(η con D=0) en cada observación, manteniendo el resto fijo. Promediar los cambios da un efecto marginal medio para la población elegida. El efecto evaluado en las medias suele ser distinto por la no linealidad.",
    "Con intercepto y un indicador hay dos parámetros para dos proporciones interiores. El ajuste reproduce ambas tasas bajo cualquier enlace estrictamente creciente e invertible con rango (0,1). El intercepto es F⁻¹(p₀) y la pendiente F⁻¹(p₁) − F⁻¹(p₀). La equivalencia deja de estar garantizada al imponer restricciones entre más perfiles."
  ],
  caso:"Duplicar las odds",
  pasos:[["Punto de partida","Si p₀ = 0,20, las odds son 0,20/0,80 = 0,25."],["Cambio","Con β = log 2, las odds suben a 0,50 y p₁ = 0,50/1,50 = 0,3333."],["Escala","La diferencia es de 13,33 puntos. Si p₀ fuera 0,50, las odds pasarían de 1 a 2 y el cambio sería de 16,67 puntos."]],
  aplicacion:"Dos enlaces sobre los mismos datos de Berkeley",
  analisis:[["Codifica","Usa H como referencia y M como indicador uno. Las tasas son 1.198/2.691 y 557/1.835. Hay una diferencia bruta M menos H de −14,16 puntos."],["Estima","El logit obtiene α = −0,2201 y β = −0,6104, con razón de odds 0,5432. En probit son −0,1378 y −0,3764. Las dos parejas reproducen las probabilidades de partida."],["Estandariza","Pondera las tasas de cada grupo por el peso conjunto de solicitudes de cada departamento. Las tasas resultan 38,73 % y 43,00 %. Esta comparación usa otra distribución de departamentos. Ni el signo bruto ni el ajustado identifican por sí solos discriminación."]],
  casos:[
    caso("Efecto local","En un logit, p = 0,20 y la pendiente continua es 0,8. Calcula la derivada en puntos porcentuales por unidad y la razón de odds para una unidad.",
      ["Derivada (puntos)",12.8,"Multiplica 100 × βp(1−p)."],["Razón de odds",Math.exp(.8),"Exponencia el coeficiente."],"La derivada es local. La razón de odds corresponde al cambio de una unidad.","0,8 × 0,2 × 0,8 = 0,128.","exp(0,8) = 2,23. El cambio exacto de probabilidad para una unidad requiere evaluar de nuevo la función."),
    caso("Probit","En un probit con índice inicial cero y β = 0,5, usa φ(0) = 0,398942 y Φ(0,5) = 0,691462. Compara la pendiente local con el cambio al aumentar x una unidad.",
      ["Derivada (puntos)",19.9471,"Multiplica la densidad por la pendiente y por 100."],["Cambio exacto (puntos)",19.1462,"Usa Φ(0) = 0,5."],"La pendiente usa densidades y el cambio usa probabilidades.","La pendiente es 19,95 puntos por unidad.","El cambio finito es 19,15 puntos. La curva se aplana al alejarse de cero."),
    caso("Berkeley","Usa 1.198 éxitos de 2.691 en H y 557 de 1.835 en M. Calcula la brecha M menos H en puntos y las odds de M divididas por las de H.",
      ["Brecha (puntos)",100*(557/1835-1198/2691),"Resta proporciones y multiplica por 100."],["Razón de odds",(557/1278)/(1198/1493),"Divide éxitos por fracasos en cada grupo."],"Los fracasos son 1.278 y 1.493.","La diferencia es −14,16 puntos.","La razón de odds da 0,54. No es el cociente de las dos probabilidades.")
  ],
  practica:"Comparar enlaces y estandarizar",archivo:"logit-probit",datos:tablaUcb,
  encargo:"Con R base o Python 3.8 en adelante, reproduce los dos ajustes y la estandarización. Explica por qué cambiar el enlace conserva la brecha bruta y cambiar la mezcla invierte su signo.",
  resultado:"La brecha estandarizada es +4,26 puntos usando las proporciones sin redondear. En R se estiman modelos binomiales agrupados con glm. Python calcula el máximo por inversión de cada enlace. La estandarización posterior utiliza los seis estratos observados.",
  errores:[["Leer β como una variación en puntos","Calcula una derivada o dos predicciones sobre la escala de probabilidad."],["Confundir ajuste y causalidad","Elegir controles exige justificar el proceso de selección y qué comparación se quiere identificar."]],
  puente:"Para estimar la probabilidad de pasar de inactividad a empleo, define una cohorte enlazada de la EPA, atiende a la pérdida de seguimiento y pondera los cambios por perfil antes de elevarlos a personas.",
  preguntas:[["¿Qué representa exp(β) en logit simple?","El factor multiplicativo de las odds por unidad."],["¿Por qué difieren los coeficientes de probit y logit?","La forma y la escala de la distribución de enlace difieren."],["¿Cómo tratar un indicador binario?","Compara las dos probabilidades predichas para el mismo perfil."],["¿Qué señala una separación completa?","Que existe una clasificación perfecta y el máximo finito puede no existir."]],
  test:[
    ["Con p = 0,75, las odds valen…",3,["0,25","Es la probabilidad complementaria."],["0,75","Es la probabilidad."],["1,33","Has invertido p."],["3","0,75 dividido por 0,25."]],
    ["¿Dónde alcanza Λ su máxima pendiente respecto a η?",0,["En η = 0","p(1−p) alcanza 0,25."],["En la cola derecha","Allí se aplana."],["En la cola izquierda","La probabilidad se aproxima a cero."],["Es constante","La función es sigmoide."]],
    ["¿Cómo estimas el cambio medio asociado a D binaria?",2,["Promediando las odds","Están en otra escala."],["Usando solo β","Falta aplicar el enlace."],["Promediando diferencias de predicciones","Se conserva cada perfil."],["Dividiendo β por la media de D","Carece de esa interpretación."]],
    ["Dos grupos con tasas interiores e intercepto e indicador libre producen…",1,["Pendientes idénticas","Cambian las escalas."],["Mismas probabilidades ajustadas en ambos enlaces","Hay dos parámetros para dos tasas."],["Un efecto causal","La selección sigue presente."],["Separación completa","Cada grupo tiene éxitos y fracasos."]]],
  fuentes:[ucb,["R · Modelos lineales generalizados","https://stat.ethz.ch/R-manual/R-patched/library/stats/html/glm.html","Respuesta binomial agrupada y estimación mediante mínimos cuadrados iterativamente ponderados."]]
});
