import {caso,ficha} from "../../avanzado/curso.js";

export default ficha("3.13",{
  titulo:"Modelo neokeynesiano y regla de Taylor",
  requiere:"3.08 Política monetaria · 3.12 Consumo, ahorro e inversión intertemporales",
  nucleo:"Una subida de tipos puede coincidir con una inflación elevada porque el banco central reacciona al mismo choque que mueve los precios. Resuelve demanda, inflación y política conjuntamente.",
  objetivo:"Derivar el impacto de una perturbación de costes y separar la respuesta sistemática del banco central de una sorpresa monetaria.",
  texto:[
    "El modelo básico combina decisiones de consumo entre fechas y empresas que no pueden reajustar todos los precios de inmediato. El tipo real esperado afecta a la demanda. A su vez, el coste marginal influye en la inflación. El banco central reacciona a la inflación y a la actividad.",
    "Trabaja con desviaciones respecto al equilibrio de referencia. x es la brecha porcentual del producto frente al nivel de precios flexibles. π es la desviación de la inflación respecto al objetivo, i la del tipo nominal y rⁿ la del tipo real natural. Los tipos y la inflación deben referirse al mismo horizonte.",
    "Distingue variables observables y latentes. El PIB observado no basta para conocer la brecha. El producto natural y el tipo natural dependen de la especificación. Una revisión de la tendencia puede cambiar la interpretación de la política aunque el PIB publicado permanezca igual."
  ],
  metodo:"Tres ecuaciones y una solución de impacto",
  modelo:[
    "**IS dinámica.** xₜ = Eₜxₜ₊₁ − (iₜ − Eₜπₜ₊₁ − rⁿₜ)/σ, con σ positivo. Si sube el tipo real respecto al natural, se desplaza consumo al futuro, dadas las expectativas.",
    "**Phillips neokeynesiana.** πₜ = βEₜπₜ₊₁ + κxₜ + uₜ. En el modelo básico κ es positiva y u representa presiones de costes. La fijación escalonada de precios hace relevantes tanto las condiciones presentes como las esperadas.",
    "**Regla.** iₜ = φππₜ + φₓxₜ + vₜ. El residuo v describe la sorpresa de política dentro del modelo. El principio de Taylor suele expresarse como una reacción nominal más que proporcional a la inflación. La determinación del equilibrio dinámico depende también de la respuesta al producto, el momento de la regla y la estructura de expectativas.",
    "Para choques transitorios y expectativas futuras de desviación iguales a cero, sustituye Phillips y la regla en la IS. Así x = (rⁿ − φπu − v)/(σ + φₓ + φπκ). Recupera π = κx + u e i = φππ + φₓx. Con persistencia hay que resolver también las expectativas futuras."
  ],
  caso:"Un choque de costes de un punto",
  pasos:[["Fija parámetros","Usa σ = 1, κ = 0,25, φπ = 1,5 y φₓ = 0,5. Fija u = 1, rⁿ = v = 0 y expectativas ancladas."],["Resuelve","El denominador es 1,875. La brecha resulta −1,5/1,875 = −0,8 %. La inflación supera el objetivo en 1 − 0,25 × 0,8 = 0,8 puntos."],["Verifica","El tipo sube 1,5 × 0,8 + 0,5 × (−0,8) = 0,8 puntos. La IS confirma x = −i. El aumento es una reacción sistemática con sorpresa monetaria nula."]],
  aplicacion:"Una regla ilustrativa con el IPCA de la zona euro",
  analisis:[["Pasa a niveles","Para el ejercicio anual en niveles usa i = r* + π* + φπ(π observada − π*) + φₓx. Fija r* = 1 %, objetivo 2 % y brecha nula. Los parámetros son supuestos y la inflación interanual es observada."],["Calcula","En diciembre de 2024 Eurostat publicó una tasa interanual del 2,4 % para la zona euro en la edición de enero de 2025. La regla con φπ = 1,5 da 3 + 1,5 × 0,4 = 3,60 %. Con φπ = 2 da 3,80 %."],["Distingue experimentos","Aquí se mantiene fija la inflación observada al variar la regla. En el modelo simultáneo también se mueve la inflación. Ninguna columna representa una decisión efectiva ni una estimación de la función de reacción del BCE."]],
  casos:[
    caso("Regla en niveles","Toma r* = 1, π* = 2, inflación observada 3, brecha −1 y coeficientes 1,5 y 0,5. Calcula el tipo de la regla y el tipo real aproximado con inflación esperada de 2.",
      ["Tipo nominal (%)",4,"Suma 3 al ajuste por inflación y brecha."],["Tipo real ex ante (%)",2,"Descuenta las expectativas del tipo nominal."],"La inflación actual entra en la regla y la futura esperada en el coste real.","La regla indica 3 + 1,5 − 0,5 = 4 %.","El tipo real aproximado es 4 − 2 = 2 %."),
    caso("Sorpresa monetaria","Usa el denominador 1,875 del ejemplo y κ = 0,25. Solo hay una sorpresa contractiva v = 0,75. Las desviaciones esperadas son cero.",
      ["Brecha (%)",-.4,"El numerador es −0,75."],["Desviación de inflación (puntos)",-.1,"Multiplica la brecha por κ."],"Sin choque de costes, π = κx.","La brecha es −0,40 % y la desviación de inflación −0,10 puntos.","La variación total del tipo es 0,40 puntos. La reacción endógena amortigua la sorpresa de 0,75."),
    caso("Tipo natural","Con el mismo denominador 1,875 y κ = 0,25 aumenta rⁿ en 1,5 puntos. Los demás choques y expectativas son cero.",
      ["Brecha (%)",.8,"El tipo natural entra con signo positivo."],["Desviación de inflación (puntos)",.2,"Aplica la Phillips."],"Compara el tipo real de política con el natural.","1,5/1,875 = 0,80. La inflación sube 0,20 puntos.","El tipo nominal sube 0,70 puntos. Sigue por debajo del aumento del natural y la brecha es positiva.")
  ],
  practica:"Reacción monetaria e inflación",archivo:"regla-taylor",
  datos:[["Mes","IPCA interanual (%)"],[["Diciembre 2023","2,9"],["Noviembre 2024","2,2"],["Diciembre 2024","2,4"]],"Eurostat, zona euro. Tres observaciones de la publicación de 17 de enero de 2025."],
  encargo:"Calcula los tipos hipotéticos con ambos coeficientes y encuentra en qué mes difieren más. Explica por qué el simulador de choques responde a una pregunta distinta.",
  resultado:"En diciembre de 2023 se obtienen 4,35 % y 4,80 %, con diferencia de 0,45 puntos. En noviembre y diciembre de 2024 las diferencias son 0,10 y 0,20 puntos. Esta comparación mantiene constantes los datos de entrada.",
  errores:[["Contar dos veces la inflación","Si partes de r* + π actual, el coeficiente adicional de la desviación es φπ − 1. Si partes de r* + π*, usa φπ."],["Leer el movimiento observado del tipo como un choque","Descuenta la reacción sistemática y justifica cómo identificas el residuo."]],
  puente:"La ficha 10.10 muestra por qué importa la edición disponible en cada fecha. Enlaza con 23.01 para discutir cómo distinguir un choque monetario de la reacción a noticias sobre actividad.",
  preguntas:[["¿Qué mide u?","Una perturbación de costes en la ecuación de inflación."],["¿Qué cambia al fijar expectativas futuras a cero?","Se obtiene un ejercicio de impacto que omite la propagación esperada."],["¿Por qué un choque de oferta plantea un dilema?","Contener el aumento de inflación puede profundizar la caída de actividad."],["¿Por qué usar el tipo natural?","Permite evaluar el coste real de financiación respecto al equilibrio de precios flexibles."]],
  test:[
    ["Con expectativas fijas y rⁿ constante, una subida de i en la IS…",3,["Eleva la brecha","El signo es negativo."],["No afecta","El tipo real aumenta."],["Fija la inflación","Falta la Phillips."],["Reduce la brecha","Desplaza demanda al futuro."]],
    ["Con x = −2, κ = 0,25 y u = 1, sin desviación esperada, π vale…",1,["−0,5","Falta el choque."],["0,5","1 − 0,5."],["1,5","El signo de x es negativo."],["2","Se ha ignorado κ."]],
    ["¿Qué parámetro mide la reacción sistemática a la inflación?",0,["φπ","Multiplica su desviación."],["v","Es una perturbación."],["κ","Es la pendiente de Phillips."],["σ","Regula la sensibilidad intertemporal."]],
    ["¿Qué se necesita para evaluar una regla en tiempo real?",2,["PIB revisado años después","Incorpora información futura."],["Solo el último tipo","Faltan los determinantes."],["Datos y estimaciones disponibles en la fecha","Respetan el conjunto de información."],["Solo inflación final","La brecha también importa."]]],
  fuentes:[["Eurostat · IPCA, diciembre de 2024","https://ec.europa.eu/eurostat/en/web/products-euro-indicators/w/2-17012025-ap","Tasas interanuales de la zona euro."],["Wieland · Macroeconomía avanzada, UC San Diego","https://econweb.ucsd.edu/~gramey/210C/Wieland_210C_S18_Lecture_Notes.pdf#page=113","Solución e interpretación del modelo neokeynesiano."]]
});
