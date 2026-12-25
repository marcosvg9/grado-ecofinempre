import {fmt} from "./comun.js";
import proyecto, {referencias} from "./proyecto20.js";
import {comparar} from "./replica20.js";

// Los supuestos de aula son hipotéticos. En 20.04 se usan los recuentos de Seatbelts.
export default [
{
  titulo:"Qué se puede aprender sin observar el contrafactual",
  objetivo:"Distinguir el efecto para los participantes del efecto poblacional y acotar ambos cuando la selección impide identificar un valor único.",
  modelo:[
    "Antes de estimar, fija la unidad, las dos alternativas y el momento de medición. En una ayuda al empleo podemos comparar recibirla en enero con seguir en lista de espera y medir el empleo en junio. Concederla seis meses antes y concederla alguna vez son intervenciones diferentes.",
    "Para cada persona, D vale uno si recibe la ayuda y cero en otro caso. La consistencia vincula el dato observado con el resultado potencial de la alternativa recibida. La siguiente igualdad exige haber definido versiones comparables de la ayuda. Si el empleo de una persona depende también de las ayudas a sus competidores, el índice D individual resulta insuficiente.",
    "$$Y=DY(1)+(1-D)Y(0)$$",
    "El efecto individual es Y(1) − Y(0). Llama ATT a su media entre tratados, ATU a la media entre no tratados y p a la fracción tratada. La ley de la esperanza total permite separar el efecto poblacional en dos términos.",
    "$$ATE=p\\cdot ATT+(1-p)ATU$$",
    "La igualdad anterior se cumple aunque haya selección. Para identificar el ATT mediante la diferencia de medias basta con que la media de Y(0) sea igual en ambos grupos, además de consistencia y ausencia de interferencia. Para identificar el ATE con esa misma comparación suele requerirse también igualdad de medias potenciales bajo tratamiento.",
    "Si Y indica empleo, la media desconocida de Y(0) entre tratados está entre cero y uno. Una tasa observada del 70 % acota el ATT entre −30 y +70 puntos. Imponer que la ayuda jamás perjudica a nadie eleva la cota inferior a cero. Esa restricción puede fallar si el curso reduce el tiempo de búsqueda."
  ],
  aplicacion:"¿Qué pasaría al extender una ayuda a toda la población?",
  analisis:[
    ["Construye las cuatro celdas","De 1.000 personas, 400 recibieron la ayuda y 280 de ellas trabajan. De las 600 restantes, trabajan 300. Las tasas observadas son 70 % y 50 %. Faltan la tasa sin ayuda de las primeras y la tasa con ayuda de las segundas."],
    ["Calcula las cotas sin supuestos de selección","Si todos recibieran ayuda, la tasa de empleo estaría entre 28 % y 88 %. Sin ayuda estaría entre 30 % y 70 %. Al combinar extremos compatibles, el ATE queda entre −42 y +58 puntos. La brecha observada de 20 puntos no determina siquiera el signo."],
    ["Introduce evidencia externa","Una evaluación comparable sitúa el empleo sin ayuda de los participantes entre 55 % y 65 %. Si aceptas esa transferencia, el ATT queda entre 5 y 15 puntos. Todavía falta el efecto en los 600 no participantes."],
    ["Elige el parámetro de decisión","Si la administración solo contempla incorporar a los 600 restantes y las condiciones se mantienen, interesa el ATU. El efecto sobre toda la población del paso desde la cobertura actual a la universal es 0,6 × ATU. Un presupuesto fijo por oficina puede invalidar la estabilidad del programa al ampliarlo."]
  ],
  casos:[[70,50,5,15],[60,55,-5,10],[45,60,0,8]].map(([t,c,l,h],i)=>({
    nombre:["Selección positiva","Signo incierto","Brecha negativa"][i],negativos:true,
    enunciado:`Trabaja el ${t} % de tratados y el ${c} % del resto. Sin ayuda, la tasa de los tratados superaría a la del resto en una cantidad comprendida entre ${l} y ${h} puntos, donde un valor negativo indica desventaja. Acota el ATT.`,
    campos:[["Límite inferior (puntos)",t-c-h,"Resta el sesgo máximo a la brecha observada."],["Límite superior (puntos)",t-c-l,"Resta el sesgo mínimo, respetando su signo."]],
    pista:"Construye primero el intervalo de empleo sin ayuda de quienes la recibieron. El extremo más alto deja el efecto más bajo.",
    solucion:[`La brecha observada es ${t-c} puntos. La tasa contrafactual de los tratados está entre el ${c+l} % y el ${c+h} %. Resta ambos extremos de ${t} en orden inverso.`,t-c-h>0?"El efecto es positivo en todo el rango considerado.":t-c-l<0?"Incluso la corrección más favorable deja un efecto negativo.":"El intervalo contiene cero. El supuesto de selección no fija el signo."]
  })),
  preguntas:[
    ["¿Qué dato adicional permite pasar de un ATT conocido al ATE si conoces la cobertura?","El efecto medio que experimentarían los no tratados al recibir la intervención. Se pondera por su proporción poblacional."],
    ["¿Cómo modelarías un curso que desplaza a competidores de otras empresas?","Definiría resultados según la participación propia y la intensidad del programa en el mercado local. Compararía efectos directos e indirectos, delimitando los mercados entre los que supongo ausencia de interferencia."]
  ],
  test:[
    ["Un tercio recibe la ayuda. El ATT es 12 puntos y el ATU es −3. ¿Cuánto vale el ATE?",2,["4,5 puntos","Da el mismo peso a dos grupos desiguales."],["12 puntos porcentuales","Es el efecto entre tratados."],["2 puntos","12/3 − 3 × 2/3 = 2."],["9 puntos","Suma los efectos sin ponderarlos."]],
    ["El 65 % de tratados trabaja. Sin más información sobre su empleo en ausencia del programa, ¿cuál es la cota inferior del ATT?",0,["−35 puntos","El máximo contrafactual es el 100 %."],["Cero en cualquier caso","Exigiría una restricción de signo."],["−65 puntos","El mínimo se obtiene restando 100 a 65."],["+65 puntos porcentuales","Es la cota superior."]]
  ]
},
{
  titulo:"Elegir controles antes de mirar los resultados",
  objetivo:"Leer caminos de confusión, mediación y selección, justificar un conjunto de ajuste y obtener una media estandarizada.",
  modelo:[
    "Una oficina ofrece un curso D. La experiencia previa X influye en la inscripción y el salario Y. El curso mejora las competencias M y estas elevan el salario. El grafo incluye D ← X → Y y D → M → Y. Para el efecto total interesa bloquear el primer camino y mantener abierto el segundo.",
    "Un camino se recorre sin atender al sentido de la marcha, aunque sí importa dónde apuntan las flechas. Una cadena o una bifurcación se bloquea al condicionar en su nodo intermedio. En un colisionador convergen dos flechas y el camino está cerrado por defecto. Condicionar en ese nodo o en un descendiente suyo puede abrirlo.",
    "Imagina que la entrevista S depende del curso y la motivación U, que también eleva el salario. El camino D → S ← U → Y se abre al analizar solo entrevistados. Que S figure en el fichero administrativo no justifica incluirla en la regresión. Una selección ya aplicada al extraer el fichero tiene el mismo problema.",
    "Un criterio suficiente de puerta trasera consiste en escoger variables que no sean descendientes de D y cierren todos los caminos que empiezan con una flecha hacia D. Bajo consistencia, intercambiabilidad condicional y probabilidades positivas de ambas alternativas en cada estrato objetivo, podemos estandarizar.",
    "$$E[Y(d)]=\\sum_x E[Y|D=d,X=x]P(X=x)$$",
    "Cada alternativa se promedia con la misma mezcla de X. Para el ATT sustituye la distribución objetivo por la de los tratados y exige controles donde haya tratados. Un grafo explicita hipótesis sobre mecanismos ausentes. Ningún ajuste estadístico garantiza que el dibujo incluya todas las causas comunes."
  ],
  aplicacion:"Cuando el ajuste por experiencia invierte el signo",
  analisis:[
    ["Describe la selección","En cada grupo hay 100 personas. Entre los tratados, el 80 % tiene poca experiencia y el resto mucha. Entre los controles solo el 20 % tiene poca experiencia. En cada estrato la tasa de empleo con curso supera en 5 puntos a la de control."],
    ["Calcula la comparación bruta","Los porcentajes con curso son 45 y 85 según experiencia. Sin curso son 40 y 80. La tasa tratada es 0,8 × 45 + 0,2 × 85 = 53 %. La de control es 0,2 × 40 + 0,8 × 80 = 72 %. La diferencia bruta es −19 puntos."],
    ["Estandariza","La población conjunta tiene mitad de cada perfil. Aplicando esos pesos se obtienen 65 % y 60 %. El contraste ajustado es +5 puntos. La inversión se explica por la distinta composición inicial."],
    ["Cuestiona el grafo","Añade una causa no observada de inscripción y empleo, como disponibilidad de cuidados. El ajuste por experiencia deja un camino abierto. Busca información previa sobre cuidados o una fuente de asignación diferente antes de presentar la cifra como causal."]
  ],
  casos:[[80,20,50],[30,70,80],[50,50,20]].map(([p,q,r],i)=>({
    nombre:["Selección adversa","Selección favorable","Misma mezcla"][i],negativos:true,
    enunciado:`Entre principiantes y veteranos, las tasas de empleo son 50 % y 90 % con curso, 40 % y 85 % sin él. Hay un ${p} % de principiantes entre tratados, un ${q} % en controles y un ${r} % en la población objetivo. Calcula tratado menos control.`,
    campos:[["Brecha bruta (puntos)",5-.4*p+.45*q,"Pondera cada tasa por la composición de su grupo."],["Brecha ajustada (puntos)",5+.05*r,"Usa los pesos objetivo en los dos grupos."]],
    pista:"Los contrastes dentro de estrato son 10 y 5 puntos. La media bruta compara dos mezclas que pueden diferir.",
    solucion:[`Las medias observadas son ${fmt(90-.4*p)} % y ${fmt(85-.45*q)} %. El efecto estandarizado pondera 10 por ${fmt(r/100)} y 5 por ${fmt(1-r/100)}.`,"La interpretación causal requiere que los grupos sean intercambiables dentro de cada nivel de experiencia y que los efectos sean transportables a la población elegida."]
  })),
  preguntas:[
    ["¿Por qué elegir controles según su capacidad predictiva puede inducir sesgo?","Un predictor potente puede ser consecuencia del tratamiento o de un colisionador. Su utilidad para predecir no determina si cierra o abre caminos."],
    ["¿Puede una variable medida antes del programa ser un colisionador?","Sí. Si dos causas previas de tratamiento y resultado confluyen en un indicador de admisión, seleccionar por ese indicador puede asociarlas aunque se midiera antes del programa."]
  ],
  test:[
    ["En D ← X → M → Y, sin otros caminos, ¿qué ajuste bloquea la ruta de confusión?",1,["Ninguno de los dos","Es una ruta abierta antes de ajustar."],["X por sí sola","X es un no colisionador en la ruta."],["Solo ajustar por X y M a la vez","Un nodo intermedio basta."],["Condicionar en el resultado Y","Se perdería la comparación de resultados."]],
    ["Si D → S ← U → Y y S → R, ¿qué puede ocurrir al seleccionar por R?",3,["Se elimina necesariamente la asociación","R es descendiente del colisionador."],["Se bloquea la vía causal D → Y","No se ha especificado esa vía."],["Se elimina el efecto de U sobre Y","La flecha U → Y sigue presente."],["Se abre la vía por S","Seleccionar por un descendiente puede abrirla."]]
  ]
},
{
  titulo:"Del efecto de la oferta al efecto local de participar",
  objetivo:"Separar asignación, participación y respuesta, interpretar el cociente de Wald y mostrar cómo cambia la conclusión cuando faltan resultados.",
  modelo:[
    "Llama Z a recibir una invitación aleatoria y D a participar. Hay cuatro patrones potenciales según D(0) y D(1). Algunos asistirían siempre y otros nunca. Los cumplidores asisten solo si reciben la invitación. Los desafiantes harían lo contrario. Cada persona revela únicamente una de esas dos decisiones.",
    "La primera etapa compara tasas de participación entre brazos. Con asignación aleatoria y monotonía, D(1) ≥ D(0) para cada persona, no hay desafiantes. Quienes participan siempre se cancelan en la diferencia y queda la proporción de cumplidores.",
    "$$\\pi=E[D|Z=1]-E[D|Z=0]$$",
    "Si la invitación solo modifica Y a través de D, quienes mantienen su decisión no cambian de resultado por recibir la carta. En ausencia de interferencia, la diferencia de resultados por asignación es la proporción de cumplidores multiplicada por su efecto medio. Cuando π es positiva, el cociente recupera ese efecto local.",
    "$$LATE=\\frac{E[Y|Z=1]-E[Y|Z=0]}{\\pi}$$",
    "Una primera etapa pequeña vuelve frágil el cociente. Una diferencia de un punto en la forma reducida equivale a dos puntos de efecto si π = 0,50, pero a veinte si π = 0,05. El intervalo para la razón requiere tratar el denominador como estimado. Dividir el error estándar del numerador por la primera etapa observada ignora esa incertidumbre.",
    "Si la decisión pública es enviar invitaciones con ese grado de aceptación, el efecto por invitación puede ser el parámetro útil. Publica el protocolo de sorteo, el flujo de la muestra, la asistencia por brazo y las pérdidas. Mantener el grupo asignado evita seleccionar a posteriori por motivación."
  ],
  aplicacion:"Una pérdida de seguimiento puede cambiar el signo",
  analisis:[
    ["Reconstruye el denominador","Se sortean 100 personas por brazo. Responden 90 invitados y 80 controles. Entre quienes responden trabajan 54 y 44. La comparación de casos completos da 60 % − 55 % = 5 puntos."],
    ["Fija el extremo desfavorable","Supón que nadie de los diez invitados ausentes trabaja y que todos los veinte controles ausentes trabajan. La diferencia de tasas sobre los asignados es 54 − 64 = −10 puntos."],
    ["Construye el otro extremo","Invierte esos supuestos. La diferencia asciende a 64 − 44 = 20 puntos. El rango refleja resultados faltantes, incluso antes de cuantificar la incertidumbre del sorteo."],
    ["Decide qué recuperar","Un registro de empleo enlazable para toda la muestra permitiría medir el desenlace sin depender de la encuesta. Comprueba cobertura del empleo informal, fecha de alta y errores de enlace por brazo. Si se sortearon oficinas, la inferencia debe respetar ese nivel de asignación."]
  ],
  casos:[[80,20,66,54],[55,45,57,55],[70,30,48,54]].map(([p,q,y,z],i)=>({
    nombre:["Acceso alternativo","Primera etapa débil","Efecto adverso"][i],negativos:true,
    enunciado:`Participa el ${p} % de invitados y el ${q} % de controles. Trabaja el ${y} % de invitados y el ${z} % de controles. Sin pérdidas y bajo los supuestos instrumentales, calcula la proporción de cumplidores y el efecto local en empleo.`,
    campos:[["Cumplidores (%)",p-q,"Resta la participación del grupo de control."],["Efecto local (puntos)",100*(y-z)/(p-q),"Divide la diferencia de empleo en puntos por la primera etapa en tanto por uno."]],
    pista:"No dividas por toda la asistencia de invitados. Algunos habrían asistido igualmente.",
    solucion:[`Por monotonía, el ${q} % asistiría siempre y el ${100-p} % nunca. El resto explica la primera etapa. La intención de tratar es ${y-z} puntos.`,`Divide ${y-z} entre ${fmt((p-q)/100)}. Si la carta afectara directamente al empleo en un punto adicional para todos, el cociente observado sobrestimaría el efecto en ${fmt(100/(p-q))} puntos, manteniendo las otras hipótesis.`]
  })),
  fuentes:[["Imbens y Angrist · Identification and Estimation of Local Average Treatment Effects","https://www.nber.org/papers/t0118","Interpretación del efecto local bajo variación instrumental."]],
  preguntas:[
    ["¿Puede un sorteo válido incumplir la exclusión?","Sí. Una carta elegida al azar puede facilitar contactos laborales aunque el destinatario no asista. Seguiría siendo posible estudiar el efecto de enviar la carta."],
    ["¿Cómo influye la existencia de desafiantes en la primera etapa?","La diferencia de participación es la proporción de cumplidores menos la de desafiantes. Una diferencia positiva no descarta que existan ambos tipos."]
  ],
  test:[
    ["Se observa un 75 % de asistentes entre invitados y un 20 % entre controles. Bajo monotonía y sorteo válido, ¿qué fracción nunca asistiría?",0,["25 %","Es uno menos la asistencia con invitación."],["55 %","Es la fracción de cumplidores."],["20 % de la muestra","Asistirían siempre."],["80 % del total","Incluye a quienes asistirían si se les invita."]],
    ["Si se asignan aleatoriamente 16 centros con 200 alumnos cada uno, ¿qué se sorteó de forma independiente en un diseño Bernoulli por centro?",2,["3.200 alumnos individuales","Comparten la asignación del centro."],["200 expedientes por brazo","No se asignan expedientes por separado."],["16 centros","La aleatorización se realiza en ese nivel."],["Cada observación de seguimiento","Repetir mediciones no crea nuevos sorteos."]]
  ]
},
{
  titulo:"Dos tendencias paralelas que predicen cifras distintas",
  objetivo:"Construir el contrafactual de una reforma en niveles y en términos relativos, investigar tendencias anteriores y cuantificar un posible contagio al control.",
  modelo:[
    "Llama T al grupo tratado, C al control y 0 y 1 a los periodos anterior y posterior. Las medias iniciales pueden diferir. El supuesto aditivo exige que, sin reforma, el cambio medio del grupo T hubiera coincidido con el de C. Para usar las medias observadas también hacen falta ausencia de anticipación y un control que permanezca sin afectar.",
    "$$\\tau_{DD}=(T_1-T_0)-(C_1-C_0)$$",
    "El término T₀ + C₁ − C₀ es el resultado contrafactual. En una regresión saturada de dos grupos y dos fechas, el coeficiente de la interacción grupo × periodo recupera la misma doble diferencia si se usan las mismas observaciones y ponderaciones. Esa igualdad algebraica se cumple incluso si las tendencias contrafactuales divergen.",
    "Con grupos de distinto tamaño puede ser más defendible una tendencia común en proporción. Para medias positivas, el contrafactual pasa a ser T₀ × C₁/C₀. El cambio relativo estimado se obtiene dividiendo el dato tratado por esa predicción y restando la unidad.",
    "$$r=\\frac{T_1/T_0}{C_1/C_0}-1$$",
    "El logaritmo de 1 + r es la doble diferencia de los logaritmos de las medias. Promediar logaritmos individuales responde a otra pregunta y plantea problemas con ceros. Justifica la escala antes de ver qué estimación parece más llamativa.",
    "Si δ mide cuánto mayor habría sido el cambio de T sin intervención que el de C sin intervención y γ mide el efecto inducido en C, la diferencia observada vale τ + δ − γ. Por tanto, corrige restando δ y sumando γ. Esta identidad convierte una objeción cualitativa en una sensibilidad cuantificable."
  ],
  aplicacion:"Una ayuda municipal que desplaza empleo al otro lado de la frontera",
  analisis:[
    ["Recupera el contraste","Con las dos ciudades del ejemplo se obtienen 5 puntos. Si el crecimiento sin ayuda hubiera sido proporcional, el municipio tratado habría alcanzado 60 × 53/50 = 63,6 % y la brecha habría sido de 4,4 puntos."],
    ["Cuantifica el desplazamiento","Si la ayuda quita dos puntos de empleo al municipio vecino, γ = −2. Con tendencias aditivas paralelas, el efecto directo en la ciudad tratada se reduce a 5 − 2 = 3 puntos. El daño al vecino exageraba el contraste."],
    ["Añade una tendencia diferencial","Una apertura industrial que habría aportado un punto extra al municipio tratado incluso sin ayuda implica δ = 1. Manteniendo γ = −2, el efecto directo compatible baja a 2 puntos."],
    ["Explica la incertidumbre","Las personas de una ciudad comparten perturbaciones. Miles de registros no crean miles de políticas independientes. Con solo dos municipios, ni errores estándar individuales ni una agrupación convencional con dos grupos garantizan inferencia fiable. Busca más territorios, series previas y una justificación del mecanismo de asignación."]
  ],
  casos:[[1983,4],[1982,4],[1981,4]].map(([y,n])=>{
    const {medias:[a,b,c,d],aditivo,multiplicativo}=comparar(y,n);
    return {nombre:y===1983?"Reforma 1983":"Placebo "+y,negativos:true,
      enunciado:`Seatbelts · De febrero a mayo de ${y-1} y ${y}, las medias mensuales de pasajeros fallecidos o heridos graves pasan de ${fmt(a)} a ${fmt(c)} delante y de ${fmt(b)} a ${fmt(d)} detrás. Calcula observado menos previsto delante bajo cada supuesto.`,
      campos:[["Brecha aditiva (casos/mes)",aditivo,"Resta el cambio trasero del cambio delantero."],["Brecha proporcional (casos/mes)",multiplicativo,"Resta al valor final delantero la media inicial delantera multiplicada por el factor trasero."]],
      pista:"En ambos casos se pide una diferencia en personas. Solo cambia la forma de predecir la media delantera.",
      solucion:[`Detrás el cambio es ${fmt(d-b)} casos y el factor es ${fmt(d/b,5)}. Las predicciones delanteras son ${fmt(a+d-b)} y ${fmt(a*d/b)}. Resta cada predicción de ${fmt(c)} sin redondear antes.`,y===1983?"Los dos contrastes son negativos. Para atribuirlos a la ley hay que defender el uso de las plazas traseras como control.":"Ambos años preceden a la ley. La divergencia muestra qué señal puede aparecer incluso sin reforma."]};
  }),
  proyecto,fuentes:referencias,
  preguntas:[
    ["¿Qué diferencia hay entre el efecto en un recuento y el efecto en el riesgo por viaje?","El recuento refleja exposición y riesgo. Si cambia el número de pasajeros, el recuento puede variar aunque el riesgo individual se mantenga."],
    ["¿Qué implicaría que el tratamiento mejorase al control en la misma cuantía que al tratado?","Con tendencias paralelas sin tratamiento, la doble diferencia sería cero. Detecta el efecto diferencial entre ambos y podría ocultar dos mejoras iguales."]
  ],
  test:[
    ["El grupo tratado pasa de 200 a 210 y el control de 100 a 110. Con crecimiento proporcional común, ¿qué brecha en niveles resulta?",3,["Cero unidades","Es el contraste aditivo."],["+10 unidades","Es el cambio observado en tratados."],["−5 puntos porcentuales","Resta tasas en lugar de niveles."],["−10 unidades","210 − 200 × 1,10 = −10."]],
    ["Se observa una doble diferencia de 7 puntos. Sin intervención el tratado habría crecido 3 puntos más que el control y no hay contagio. ¿Qué efecto queda?",1,["10 puntos","Suma el sesgo."],["4 puntos","7 − 3 = 4."],["7 puntos porcentuales","Ignora la tendencia diferencial."],["−3 puntos de efecto","Solo recoge la corrección."]]
  ]
},
{
  titulo:"Comparar cohortes sin confundir duración y composición",
  objetivo:"Construir efectos por cohorte y fecha, elegir controles válidos y separar un cambio dinámico de un cambio en la composición de la muestra.",
  modelo:[
    "Define G como la primera fecha de tratamiento y supone que, una vez adoptada, la política se mantiene. El tiempo relativo k es la fecha observada t menos G. Una región que empieza en 2022 está en k = 1 durante 2023. Una que empieza en 2023 está en k = 0 ese mismo año.",
    "Para la cohorte g, toma como referencia g − 1 y compara su evolución hasta t con la de regiones que no hayan recibido la política en ninguna de las dos fechas. Pueden ser regiones nunca tratadas o todavía sin tratar si no anticipan la medida. Se requiere que hubieran tenido cambios comparables en ausencia de política.",
    "$$ATT(g,t)=E[Y_t-Y_{g-1}|G=g]-E[Y_t-Y_{g-1}|G>t]$$",
    "La expresión utiliza como control a quienes comienzan después de t, incluyendo las unidades nunca tratadas al asignarles fecha infinita. Si hay anticipación de un periodo, adelanta la referencia y excluye como controles a quienes estén a punto de entrar. Si ya no quedan comparadores, ese horizonte carece de soporte con este diseño.",
    "Para cada k agrega los efectos de las cohortes observables en g + k con pesos que sumen uno. Si se pondera por población inicial, una cohorte numerosa pesa más. Si se ponderan las regiones por igual, el promedio describe la región típica. Declara qué pregunta se quiere contestar.",
    "Una regresión con efectos fijos de unidad y fecha puede comparar nuevos tratados con antiguos tratados. Si el efecto de estos últimos crece, su cambio resta parte de la respuesta que se intenta recuperar. Una secuencia de coeficientes previos cercana a cero tampoco descarta divergencias de poca magnitud difíciles de detectar."
  ],
  aplicacion:"Una dinámica aparente en un panel que termina demasiado pronto",
  analisis:[
    ["Ordena los datos","A entra en 2022 y B en 2023. El panel termina en 2023. Una tercera región C nunca entra. Sus resultados en 2021, 2022 y 2023 son 40, 42 y 44. Para A son 50, 62 y 64. Para B, 30, 32 y 36."],
    ["Estima por cohorte","En A el efecto inicial frente a C es 12 − 2 = 10. Un año después, respecto a 2021, vale 14 − 4 = 10. En B el efecto inicial respecto a 2022 es 4 − 2 = 2."],
    ["Cambia la muestra","Con igual peso, k = 0 promedia 10 y 2, por lo que vale 6. En k = 1 solo queda A y se obtiene 10. El aumento de cuatro unidades desaparece si se mantiene A en ambos horizontes. No conocemos la respuesta de B al cabo de un año."],
    ["Prueba un control contaminado","Supón ahora que A alcanza 70 en 2023. Si A sirve de control para B, la doble diferencia da 4 − 8 = −4. Con C sigue dando 2. Usar A resta las seis unidades adicionales del efecto ya en marcha."]
  ],
  casos:[[10,2,10,50],[8,4,11,75],[4,12,2,25]].map(([a,b,z,p],i)=>{
    const inicial=(p*a+(100-p)*b)/100;
    return {nombre:["Panel corto","Cohorte grande","Efecto menguante"][i],negativos:true,
      enunciado:`Al inicio, A tiene un efecto estimado de ${a} puntos y B de ${b}. A representa el ${p} % de la población. Al año solo se observa A, con ${z} puntos. Calcula el promedio inicial y el cambio hasta el año en la muestra común.`,
      campos:[["Efecto inicial conjunto (puntos)",inicial,"Pondera por la población de ambas cohortes."],["Cambio en muestra común (puntos)",z-a,"Compara A al año con A al inicio."]],
      pista:"La cohorte B aporta información en el horizonte inicial. Para medir evolución sobre las mismas unidades solo dispones de A.",
      solucion:[`El efecto inicial es ${fmt(p/100)} × ${a} + ${fmt(1-p/100)} × ${b}. La comparación de composición variable sugiere un cambio de ${fmt(z-inicial)} puntos.`,`En la cohorte común el cambio es ${z} − ${a}. La diferencia entre ambas comparaciones, ${fmt(a-inicial)} puntos, surge de la composición inicial.`]};
  }),
  preguntas:[
    ["¿Qué ocurre con la comparación frente a los todavía no tratados cuando entra la última cohorte y todos están tratados?","El conjunto de comparación se vacía. Se necesitan unidades nunca tratadas, otro diseño o supuestos adicionales para extrapolar."],
    ["¿Qué presentarías junto al gráfico de efectos por horizonte?","Número e identidad de cohortes, pesos, intervalo de incertidumbre y una estimación con composición estable. Señalaría el periodo base y la posible anticipación."]
  ],
  test:[
    ["En 2025 una unidad recibe la política por primera vez y no hay anticipación. ¿Hasta qué año puede servir de control todavía sin tratar?",2,["2025 inclusive","Ya está tratada."],["2023 como máximo","Excluir 2024 requeriría justificar anticipación."],["2024","Es el último año sin exposición."],["2026 si se controla por región","Un efecto fijo no elimina el tratamiento."]],
    ["El efecto en una cohorte ya tratada crece en 6 unidades. La nueva tiene un efecto inicial de 4. Con tendencias paralelas, ¿qué arroja usar la antigua como control?",0,["−2","Se resta el aumento de 6 a la respuesta de 4."],["4 unidades netas","Ignora el efecto cambiante del control."],["10","Suma los cambios."],["6 unidades","Solo cuenta la cohorte antigua."]]
  ]
},
{
  titulo:"Estimar el salto en el umbral y juzgar su credibilidad",
  objetivo:"Extrapolar dos rectas locales al mismo punto, distinguir elegibilidad y participación y detectar señales de manipulación o de escaso soporte.",
  modelo:[
    "Centra la puntuación X en el corte c y llama Z al indicador de superar o igualar el umbral. Ajusta una recta en cada lado dentro de una banda h. Se puede dar más peso a las observaciones próximas mediante un núcleo triangular. Si las rectas se estiman con la misma muestra y pesos, la siguiente regresión reproduce los dos ajustes.",
    "$$Y=a+b(X-c)+\\tau Z+dZ(X-c)+u$$",
    "El intercepto izquierdo es a y el derecho a + τ. Las pendientes son b y b + d. Centrar en c permite leer la discontinuidad comparando los dos límites en un mismo punto. La diferencia entre las medias de quienes están a cada lado también recoge la pendiente dentro de la banda.",
    "En un diseño nítido todas las unidades del lado elegible reciben el tratamiento y las del otro lado no. Bajo continuidad de las medias de los resultados potenciales en el corte, el salto identifica el efecto local. Si hay incumplimiento, divide el salto en el resultado por el salto en la probabilidad de participación. La interpretación para cumplidores locales exige además una primera etapa relevante, exclusión y monotonía.",
    "$$\\tau_{local}=\\frac{\\Delta Y}{\\Delta D}$$",
    "Una banda estrecha reduce el tramo sobre el que se aproxima la curva, pero puede dejar pocas unidades y escasos valores distintos de X. Una banda ancha da más precisión a costa de mayor sensibilidad a la curvatura. Para inferencia, justifica la selección del ancho y el tratamiento del sesgo del estimador local. Evita elegir la banda por el signo o la significación.",
    "Si X solo toma puntuaciones enteras y hay pocos valores cerca del corte, los límites no se observan arbitrariamente cerca. La interpretación dependerá de una aproximación funcional o de una hipótesis explícita de aleatorización local. Ni la suavidad visual ni un contraste de densidad aislado garantizan esas condiciones."
  ],
  aplicacion:"La beca que comienza en 70 puntos",
  analisis:[
    ["Ajusta el lado izquierdo","En 68 y 69 puntos las tasas de graduación son 54 % y 57 %. La recta que pasa por las dos medias aumenta tres puntos por unidad. Su predicción en 70 es 60 %."],
    ["Compara en el mismo punto","En 70 y 71 se observan tasas del 66 % y 67 %. La recta derecha vale 66 % en el umbral. El salto ajustado son 6 puntos. La comparación simple de 70 y 69 daría 9 al mezclar salto y pendiente."],
    ["Examina el mecanismo","Si el salto de asistencia es 30 puntos, la razón es 0,06/0,30 = 0,20. Si superar el corte activa también una transferencia de renta, el salto de elegibilidad sigue siendo relevante para el paquete, pero se complica aislar el efecto de asistir."],
    ["Audita el expediente","Busca reevaluaciones a petición del solicitante, redondeo de notas y acumulaciones en 70. Comprueba resultados del curso previo y otras variables predeterminadas. Dos medias por lado bastan para ilustrar la recta, pero no para comprobar su forma funcional."]
  ],
  casos:[[50,53,62,30],[54,55,56,25],[65,64,60,20]].map(([a,b,c,p],i)=>{
    const salto=c-(2*b-a);
    return {nombre:["Salto positivo","Continuidad","Salto negativo"][i],negativos:true,
      enunciado:`En las puntuaciones 68, 69 y 70 las tasas son ${a} %, ${b} % y ${c} %. Prolonga la recta izquierda hasta 70 y usa el dato de 70 como límite derecho. La asistencia salta ${p} puntos. Supón válidas las condiciones del diseño difuso.`,
      campos:[["Salto de elegibilidad en Y (puntos)",salto,"Compara el dato de 70 con la proyección desde 68 y 69."],["Efecto local de asistir (puntos)",100*salto/p,"Divide el salto de Y en puntos por el salto de D en proporción."]],
      pista:"La pendiente izquierda se estima como tasa en 69 menos tasa en 68. Añádela una vez más a la tasa en 69.",
      solucion:[`El límite izquierdo ajustado es ${b} + (${b} − ${a}) = ${2*b-a} %. El salto es ${c} − ${2*b-a} puntos.`,`Dividir por ${fmt(p/100)} da el efecto para los cumplidores próximos al umbral bajo los supuestos indicados. La extrapolación lineal desde dos puntos es parte del ejercicio.`]};
  }),
  preguntas:[
    ["¿Por qué puede ser informativo un salto en la renta familiar previa a la solicitud?","La beca actual no debería producirlo. Podría indicar composición discontinua, otra regla simultánea o una especificación local deficiente."],
    ["¿Qué significa un salto de participación casi nulo?","La elegibilidad ofrece muy poca variación en el tratamiento. La razón de saltos puede resultar inestable y la evidencia sobre el efecto de participar será débil."]
  ],
  test:[
    ["A la izquierda se estima 40 + 2(X − 60) y a la derecha 47 − (X − 60). ¿Qué salto hay en 60?",1,["3 unidades","Compara pendientes en valor absoluto."],["7 unidades","47 − 40 = 7."],["9 puntos de resultado","Compara 60 con 59."],["−7 unidades en el corte","Invierte derecha menos izquierda."]],
    ["Si el salto de participación es exactamente cero, ¿qué permite concluir el cociente de saltos?",3,["El efecto local es cero","No hay denominador distinto de cero."],["La participación es universal","Ambos lados pueden tener la misma tasa intermedia."],["El efecto es igual al salto en el resultado","Eso requeriría un salto unitario."],["Queda indefinido","No se puede dividir entre cero."]]
  ]
},
{
  titulo:"Ajustar un control sintético sin aprender del periodo tratado",
  objetivo:"Combinar regiones donantes con pesos convexos, medir la calidad del ajuste previo y evaluar la excepcionalidad de la brecha posterior.",
  modelo:[
    "La región tratada es una sola unidad. Elige un conjunto de donantes sin reforma ni contagio y define predictores previos comparables. Llama w a los pesos, X al vector de predictores del territorio tratado y B a la matriz que coloca un territorio donante en cada columna.",
    "$$\\min_w (X-Bw)'V(X-Bw)$$",
    "Los pesos son no negativos y suman uno. V pondera los errores de cada predictor. Escalar las variables evita que una magnitud medida en millones domine a otra expresada como proporción solo por sus unidades. La combinación debe reproducir conjuntamente los predictores. Estar dentro del rango de cada variable por separado puede ser insuficiente.",
    "Para cada fecha posterior resta a la trayectoria observada la combinación de donantes con los pesos ya fijados. Estimar de nuevo los pesos buscando una brecha posterior grande introduciría información del resultado que se pretende evaluar.",
    "$$g_t=Y_{1t}-\\sum_j w_jY_{jt}$$",
    "Resume el error de ajuste anterior mediante la raíz de la media de los cuadrados de las brechas, RMSPE. El cociente entre RMSPE posterior y anterior ayuda a comparar unidades con distinta escala de error. Un denominador casi nulo infla la razón. Si es cero, deja la razón sin definir y presenta niveles.",
    "Repite todo el procedimiento tratando por turno a cada donante. Para comparar, define de antemano qué calidad de ajuste previa exiges y usa la misma regla en todos los territorios. La posición de la unidad tratada en la ordenación es descriptiva salvo que el diseño justifique intercambiar las asignaciones."
  ],
  aplicacion:"Dos combinaciones perfectas en la última fecha",
  analisis:[
    ["Reserva un periodo para validación","La región objetivo registra 80 y 100 antes de la política. A registra 70 y 90, B registra 95 y 115, y C registra 60 y 100. Usar solo la segunda fecha permitiría elegir C o combinar A y B."],
    ["Congela los pesos","Ajusta primero al valor 80 usando A y B. El peso de A es (95 − 80)/(95 − 70) = 0,60. En la fecha reservada predice 0,60 × 90 + 0,40 × 115 = 100. C acierta la segunda fecha pero falla la primera por 20."],
    ["Mide la brecha","Después, A vale 100, B vale 120 y la región tratada 121. El control sintético predice 108 y la brecha es 13. El error previo es cero en los dos periodos, por lo que aquí no se puede formar una razón posterior/anterior finita."],
    ["Busca dependencia de un donante","Retira A. Ni B ni C alcanzan por separado ambos objetivos a la vez. Compara el nuevo error previo antes de atribuir la variación de la brecha a la política. Dos observaciones previas son una demostración aritmética, no una validación histórica suficiente."]
  ],
  casos:[[90,120,100,105,135,125],[70,110,80,85,125,90],[80,100,100,95,115,115]].map(([a,b,t,x,y,z],i)=>{
    const w=(b-t)/(b-a),m=w*x+(1-w)*y;
    return {nombre:["Mezcla interior","Brecha negativa","En la frontera"][i],negativos:true,
      enunciado:`Antes de la intervención A vale ${a}, B vale ${b} y la tratada ${t}. Después valen ${x}, ${y} y ${z}. Ajusta exactamente el nivel previo con pesos convexos y conserva los pesos.`,
      campos:[["Peso de A (%)",w*100,"Divide la distancia entre B y la tratada por la distancia entre B y A."],["Brecha posterior (unidades)",z-m,"Resta al resultado tratado la media ponderada posterior."]],
      pista:"El peso de B es uno menos el de A. Resuelve la ecuación solo con la información previa.",
      solucion:[`El peso de A es (${b} − ${t})/(${b} − ${a}). El valor sintético posterior asciende a ${fmt(m)}. La brecha es ${z} − ${fmt(m)}.`,w===0?"El resultado depende de un solo donante. Al retirarlo ya no puede igualarse el dato previo.":"Comprueba si estos pesos replican otras fechas previas antes de defender la estimación."]};
  }),
  preguntas:[
    ["¿Por qué es peligroso incluir un donante que recibe inversión desviada desde la región tratada?","Su trayectoria posterior incorpora un efecto de la misma política. Si mejora por esa desviación, el control sintético sobreestima el contrafactual del territorio tratado, manteniendo lo demás constante."],
    ["¿Qué diferencia hay entre el peso de una región y el de un predictor?","El primero determina cuánto aporta la trayectoria regional al contrafactual. El segundo penaliza errores al ajustar una característica previa."]
  ],
  test:[
    ["Las brechas previas son −3 y +4. ¿Cuál es la raíz del error cuadrático medio?",2,["0,50","Es la media con signo."],["3,50 unidades","Es el error absoluto medio."],["3,54","Raíz de (9 + 16)/2."],["5,00 unidades","Falta dividir entre dos antes de extraer la raíz."]],
    ["Entre nueve placebos válidos y la región tratada, solo un placebo supera su estadístico y no hay empates. ¿Qué fracción alcanza o supera el valor tratado, incluyéndolo?",0,["2/10","Cuenta el propio tratado y el placebo superior."],["1/9 de los casos","Excluye al tratado."],["1/10","Solo cuenta al placebo."],["2/9 de los territorios","El conjunto completo tiene diez unidades."]]
  ]
},
{
  titulo:"Del vecino más próximo a una población comparable",
  objetivo:"Comprobar el equilibrio de covariables, diagnosticar concentración de pesos y precisar qué efecto se puede estimar después de excluir observaciones.",
  modelo:[
    "La propensión e(X) resume la probabilidad de participar dadas las características previas. Para estimar el efecto en tratados se necesita que el resultado sin intervención sea comparable al condicionar en X y que existan controles en las zonas donde se ubican los tratados. Ningún algoritmo crea un control que falta.",
    "Una alternativa a seleccionar vecinos consiste en asignar peso uno a cada tratado y el cociente de probabilidades a cada control. Dentro de un estrato con muchos tratados y pocos controles cada control debe representar a más personas.",
    "$$w_i=\\frac{e(X_i)}{1-e(X_i)}$$",
    "Resta a la media tratada la media de controles ponderada, dividiendo esta última por la suma de sus pesos. Si la propensión se estima como proporción observada dentro de un estrato, el peso individual coincide con el número de tratados del estrato dividido por el de controles.",
    "Comprueba el balance antes de examinar Y. Para una covariable, divide la diferencia de medias ponderadas por una desviación típica de referencia que se mantiene fija antes y después del ajuste. Examina además distribuciones, colas e interacciones. Un buen promedio puede ocultar falta de solapamiento en una categoría.",
    "El tamaño efectivo de Kish resume concentración de pesos positivos. Con pesos iguales reproduce el número de controles. Al concentrarse los pesos disminuye. Es una medida descriptiva y no sustituye al cálculo de la varianza para el diseño empleado.",
    "$$n_{ef}=\\frac{(\\sum_i w_i)^2}{\\sum_i w_i^2}$$"
  ],
  aplicacion:"Una evaluación de ayudas empresariales con pocos controles grandes",
  analisis:[
    ["Construye los estratos","Hay 20 pequeñas y 80 grandes entre las tratadas. Entre las empresas de control hay 80 pequeñas y 20 grandes. Las medias de ventas sin ayuda son 100 y 300 mil euros. Las tratadas promedian 120 y 310 mil dentro de cada tamaño."],
    ["Estima sin ajustar y con ajuste","La media tratada es 272 y la de controles 140. La brecha bruta asciende a 132. Los pesos de control son 20/80 = 0,25 y 80/20 = 4. La media ponderada es 260 y el contraste ajustado 12 mil euros."],
    ["Evalúa el coste de equilibrar","La suma de pesos es 100 y la de sus cuadrados 80 × 0,25² + 20 × 4² = 325. El tamaño efectivo cae de 100 a 30,77 controles. La estimación dependerá especialmente de las veinte empresas grandes de comparación."],
    ["Documenta lo que queda fuera","Si se excluye una rama sin controles, presenta su peso en el empleo, en las ventas y en las ayudas. Evalúa el balance dentro de las demás ramas. Una alta tasa de retención de empresas puede coexistir con una cobertura muy baja del gasto."]
  ],
  casos:[[1,1,1],[1,1,4],[1,2,7]].map((w,i)=>{
    const suma=w.reduce((a,b)=>a+b),cuad=w.reduce((s,x)=>s+x*x,0),m=(100*w[0]+130*w[1]+160*w[2])/suma;
    return {nombre:["Pesos uniformes","Un control dominante","Alta concentración"][i],negativos:true,
      enunciado:`Tres controles venden 100, 130 y 160 mil euros. Sus pesos son ${w.join(", ")} en ese orden. Las tratadas venden 145 mil de media. Calcula la diferencia ajustada tratadas menos controles y el tamaño efectivo de los controles.`,
      campos:[["Diferencia (miles de €)",145-m,"Divide la suma ponderada por la suma de pesos y réstala de 145."],["Controles efectivos",suma*suma/cuad,"Divide el cuadrado de la suma por la suma de los cuadrados."]],
      pista:"Un peso de cuatro equivale a repetir cuatro veces el valor en el promedio. Esa repetición no aporta cuatro observaciones independientes.",
      solucion:[`Los pesos suman ${suma}. Las ventas ponderadas de los controles promedian ${fmt(m)} mil euros. El tamaño efectivo se obtiene como ${suma}²/${cuad}.`,i===0?"Cada control aporta la misma fracción de la estimación.":"La empresa con ventas de 160 gana influencia. Revisa si la concentración responde a una zona de escaso soporte."]
    };
  }),
  preguntas:[
    ["¿Por qué no se debe elegir la tolerancia de emparejamiento buscando el mayor efecto?","Usar el resultado para escoger el diseño induce selección de especificación. Conviene fijar las reglas por soporte y balance antes de comparar resultados."],
    ["¿Qué ocurre con la media ponderada y el tamaño efectivo si todos los pesos se duplican?","Ambos se mantienen. En la media se duplica numerador y denominador. En el tamaño efectivo ambos se multiplican por cuatro."]
  ],
  test:[
    ["Un control tiene propensión 0,8. ¿Qué peso recibe con la ponderación de controles para el ATT, antes de normalizar?",3,["0,8","Es la probabilidad, no el cociente."],["1,25","Invierte la propensión."],["5 unidades de peso","Usa el inverso de la probabilidad de control."],["4","0,8/0,2 = 4."]],
    ["Se igualan las medias de edad después de emparejar. ¿Qué queda por comprobar?",1,["La igualdad causal ya está demostrada","Puede quedar confusión no observada."],["Colas y otros predictores","Una media no determina la distribución."],["Que se eliminen todos los pesos distintos de uno","El equilibrio puede necesitar ponderación."],["Solo el signo del resultado final","Faltan diagnósticos del diseño."]]
  ]
},
{
  titulo:"De los efectos por grupo a una decisión de ampliación",
  objetivo:"Contrastar la diferencia entre efectos, transportar una estimación a otra población y reconocer qué parte queda fuera del soporte del estudio.",
  modelo:[
    "En un ensayo con dos grupos predefinidos, escribe el resultado en función de la asignación D, el grupo G y su interacción. En una regresión saturada con variables binarias, el término d mide cuánto difieren los dos contrastes de medias.",
    "$$Y=a+bD+cG+dDG+u$$",
    "El efecto para G = 0 es b y para G = 1 es b + d. Para comparar, contrasta d directamente. Un efecto estadísticamente significativo en un grupo y otro impreciso en el segundo son compatibles con una diferencia entre grupos cercana a cero.",
    "Si los efectos estimados se llaman A y B, el error estándar de su diferencia depende de su covarianza. Aunque los grupos sean disjuntos, pueden compartir centros o perturbaciones. Justifica cuándo cabe tomar la covarianza igual a cero.",
    "$$Var(A-B)=Var(A)+Var(B)-2Cov(A,B)$$",
    "Para proyectar los resultados combina los efectos condicionales estimados con las proporciones de la población objetivo. Esto requiere que las condiciones de entrega, los modificadores de efecto y la alternativa de comparación permitan transferir esos efectos. Basta con estabilidad de los contrastes condicionales, aunque difieran los niveles de partida.",
    "Si en destino aparece un estrato sin representación en el ensayo, el tamaño del ensayo no resuelve el problema. Expón el resultado para la población cubierta y un rango de efectos plausibles para el estrato restante. Si se exploran muchos subgrupos, separa hipótesis previstas y hallazgos que requieren validación."
  ],
  aplicacion:"¿Debe el municipio ampliar un programa de tutorías?",
  analisis:[
    ["Contrasta las dos estimaciones","Los efectos son 12 y 2 puntos con errores estándar 5 y 4. Si proceden de estimaciones independientes, el error estándar de la diferencia es √41 = 6,40. El intervalo normal aproximado del 95 % para la diferencia de 10 va de −2,55 a 22,55 puntos."],
    ["Interpreta la incertidumbre","El intervalo individual de 12 ± 1,96 × 5 excluye cero. El de 2 ± 1,96 × 4 lo contiene. Aun así, el contraste directo no descarta igualdad de efectos. Los intervalos utilizan una aproximación de muestra grande."],
    ["Transporta con pesos conocidos","Si el destino tiene un 70 % de principiantes, la proyección es 9 puntos. Con independencia y pesos fijos, su error estándar es la raíz de 0,7² × 25 + 0,3² × 16, aproximadamente 3,70 puntos. Con pesos estimados se añadiría incertidumbre sobre la mezcla."],
    ["Delimita la cobertura","Si esa mezcla caracteriza solo al 80 % del destino y el resto tendría efectos entre −5 y 10 puntos, la proyección global abarca desde 0,8 × 9 − 1 = 6,2 hasta 0,8 × 9 + 2 = 9,2 puntos. Ese rango refleja hipótesis de extrapolación, aparte del error muestral."]
  ],
  casos:[[80,9,-5,10],[60,4,-10,5],[100,7,-20,20]].map(([p,e,a,b],i)=>({
    nombre:["Cobertura alta","Signo incierto","Cobertura total"][i],negativos:true,
    enunciado:`El ensayo cubre perfiles que representan el ${p} % del destino. Su efecto medio transferido es de ${e} puntos de empleo. Para perfiles sin evidencia se contempla entre ${a} y ${b} puntos. Ignora la incertidumbre muestral y calcula las cotas del efecto global.`,
    campos:[["Mínimo (puntos)",(p*e+(100-p)*a)/100,"Pondera el efecto inferior por la fracción sin evidencia."],["Máximo (puntos)",(p*e+(100-p)*b)/100,"Mantén la contribución cubierta y usa el extremo alto en el resto."]],
    pista:"La parte conocida contribuye lo mismo en ambos extremos.",
    solucion:[`El componente observado aporta ${fmt(p*e/100)} puntos. El resto añade entre ${fmt((100-p)*a/100)} y ${fmt((100-p)*b/100)} puntos.`,`El ancho del rango es ${fmt((100-p)*(b-a)/100)} puntos. Depende de la proporción no cubierta y de la incertidumbre que se admita sobre ella.`]
  })),
  fuentes:[["Stuart, Ackerman y Westreich · Generalizability of randomized trial results to target populations","https://pmc.ncbi.nlm.nih.gov/articles/PMC6049838/","Diseños para extender resultados de un ensayo a una población objetivo."]],
  preguntas:[
    ["¿Qué diferencia hay entre un predictor del resultado y un modificador del efecto?","El primero anticipa el nivel del desenlace. El segundo cambia el contraste entre tratamiento y alternativa en la escala elegida. Una variable puede predecir ambos niveles por igual."],
    ["¿Qué revisas si al ampliar el programa se duplica el número de alumnos por tutor?","El tratamiento efectivo ha cambiado. Incluso con proporciones de alumnos idénticas, los efectos por perfil podrían variar. Probaría el nuevo formato a escala intermedia."]
  ],
  test:[
    ["Dos efectos independientes tienen errores estándar de 3 y 4 puntos. ¿Qué error estándar tiene la diferencia?",0,["5 puntos","Raíz de 9 + 16."],["7 puntos porcentuales","Suma las desviaciones sin combinar varianzas."],["1 punto","Resta los errores estándar."],["25 puntos","Es la varianza en puntos al cuadrado."]],
    ["El 25 % de la población objetivo carece de soporte. Si su efecto plausible aumenta en 8 puntos, ¿cuánto cambia la proyección global?",2,["8 puntos para todo el destino","El cambio solo afecta a una cuarta parte."],["6 puntos","Aplica el peso cubierto."],["2 puntos","0,25 × 8."],["No cambia la proyección","Se incluye la población completa."]]
  ]
},
{
  titulo:"Del efecto causal al valor social de una intervención",
  objetivo:"Transformar una estimación de impacto en flujos incrementales, distinguir recursos y transferencias y hallar el umbral que cambiaría la decisión.",
  modelo:[
    "Define la alternativa sin proyecto, la población cuyos costes y beneficios cuentan y el horizonte. Si una oficina se digitalizaría de todos modos dentro de dos años, adelantar la inversión solo genera beneficios adicionales mientras difieran los dos caminos. Contar todo el ahorro futuro contra una oficina congelada exagera el valor incremental.",
    "Llama N al número anual de trámites potenciales, p a la fracción que adopta el sistema, h a las horas ahorradas por trámite adoptado, v al valor de una hora y C al coste real anual de operar. Con inversión inicial I, tasa real r y flujos al cierre del año, el valor actual neto se escribe así.",
    "$$VAN=-I+\\sum_{t=1}^{T}\\frac{N_t p_t h_t v_t-C_t}{(1+r)^t}$$",
    "Si h procede de una estimación por trámite elegible que ya incorpora la falta de uso, multiplicar de nuevo por p contaría dos veces el incumplimiento. Si procede del efecto local en cumplidores de 20.03, justifica su transferencia a los usuarios adicionales.",
    "Para flujos constantes llama F a la suma de los factores de descuento. Al imponer VAN igual a cero y despejar, el valor de una hora necesario para cubrir el coste es (I/F + C)/(Nph), siempre que se ahorren horas. Este umbral permite explicar al decisor qué supuesto sostiene el resultado.",
    "Trabaja con precios constantes y tasa real, o con precios corrientes y tasa nominal coherente. En un balance social de residentes con igual ponderación, una tasa pagada al sector público es una transferencia entre partes incluidas. Su recaudación puede consumir recursos y alterar comportamientos. Presenta por separado el impacto presupuestario y el distributivo."
  ],
  aplicacion:"El ahorro de tiempo que no se convierte dos veces en beneficio",
  analisis:[
    ["Estima la escala","De 10.000 trámites anuales, el 60 % adopta la nueva vía. Cada adopción ahorra seis minutos al ciudadano. El volumen anual es 10.000 × 0,60 × 6/60 = 600 horas. Si el ensayo ya midió 3,6 minutos por elegible, usa directamente 10.000 × 3,6/60."],
    ["Añade mantenimiento","Con una hora valorada en 10 € y mantenimiento de 1.000 € anuales, el beneficio neto anual es 5.000 €. A dos años y al 5 % real ilustrativo, F = 1/1,05 + 1/1,05² = 1,85941. Una inversión de 10.000 € da un VAN de −702,95 €."],
    ["Calcula el valor crítico","Para cubrir el coste, la hora debe valer (10.000/1,85941 + 1.000)/600, aproximadamente 10,63 €. Si se mantiene el valor de 10 €, se requieren unas 637,80 horas anuales. Con seis minutos por adopción, la tasa de uso necesaria ronda el 63,78 %."],
    ["Examina quién pierde","El tiempo de los ciudadanos y el del personal pueden representar ahorros distintos. Evita sumar simultáneamente el valor del tiempo de un empleado liberado y el ahorro salarial por esas mismas horas. Estudia por separado la población sin acceso digital y el coste de mantener una vía presencial."]
  ],
  casos:[[60,1000,2],[80,1000,2],[60,1000,3]].map(([p,c,t],i)=>{
    const f=Array.from({length:t},(_,i)=>1/1.05**(i+1)).reduce((a,b)=>a+b),horas=10*p;
    return {nombre:["Caso central","Mayor adopción","Un año más"][i],negativos:true,
      enunciado:`Hay 10.000 trámites al año y adopta la nueva vía el ${p} %. Cada adopción ahorra seis minutos, valorados a 10 €/h. Inversión inicial de 10.000 €, mantenimiento de ${fmt(c,0)} €/año y ${t} años de flujos a cierre. Tasa real del 5 % y valor residual nulo.`,
      campos:[["VAN social (€)",(10*horas-c)*f-10000,"Descuenta el ahorro neto anual y resta la inversión una sola vez."],["Valor crítico (€/hora)",(10000/f+c)/horas,"Convierte la inversión en coste anual equivalente, suma mantenimiento y divide por las horas."]],
      pista:"Trabaja sin redondear los factores de descuento. El valor crítico es el precio de la hora que hace que el VAN sea cero.",
      solucion:[`Se ahorran ${horas} horas anuales y el flujo neto anual es ${fmt(10*horas-c,0)} €. El factor de actualización acumulado es ${fmt(f,7)}.`,`La inversión anualizada supone ${fmt(10000/f)} €. Añade el mantenimiento y reparte ese importe entre las horas ahorradas. El proyecto tiene VAN positivo si el valor de la hora supera el umbral, dadas las demás hipótesis.`]};
  }),
  preguntas:[
    ["¿Cuándo contarías el ahorro de tiempo como un beneficio aunque no se reduzca el presupuesto?","Cuando el tiempo liberado pueda dedicarse a una actividad valiosa. Justificaría el coste de oportunidad y distinguiría el beneficio social del ahorro financiero."],
    ["¿Cómo evitarías inflar el beneficio de una intervención con adopción parcial?","Comprobaría si la estimación está expresada por usuario, por elegible o por persona invitada. Aplicaría el efecto al denominador que le corresponde y explicitaría cualquier extrapolación."]
  ],
  test:[
    ["Un ensayo estima 4 minutos de ahorro por trámite elegible, incluidos quienes no usan la aplicación. Hay 1.500 elegibles y adopta el 60 %. ¿Cuántas horas se ahorran?",1,["60 horas","Multiplica de nuevo por la adopción."],["100 horas","1.500 × 4/60 = 100."],["6.000 horas anuales","Son minutos."],["166,67 horas","Divide por la adopción sin cambiar la población."]],
    ["La inversión es 900 €, el factor acumulado es 2, el coste anual 50 € y se ahorran 100 horas anuales. ¿Qué valoración hace cero el VAN?",3,["4,50 €/h","Falta el mantenimiento."],["9,50 €/h","Carga la inversión completa en cada año."],["4 €/h","Resta el coste anual a la anualidad."],["5 €/h","(900/2 + 50)/100 = 5."]]
  ]
}
];
