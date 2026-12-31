import {fmt} from "./comun.js";
import {curva,fuenteParo,fuenteKM,fuenteCox} from "./duracion.js";
import {replicaDuracion,replicaSeleccion,replicaSuelo} from "./replicaDuracion.js";
import {celdas,medias,niveles,delta,ajustada,suelo} from "./seleccionLaboral.js";

const mroz=["Wooldridge · mroz","https://search.r-project.org/CRAN/refmans/wooldridge/html/mroz.html","Mroz (1987), datos estadounidenses de 1975. Distingue salario estimado a partir de ingresos y horas del declarado en la entrevista posterior."];
const grupos=[curva(0),curva(1)];
const base="UnempDur · se excluyen 102 casos sin desenlace clasificado. Se cuentan como salida las tres modalidades de reempleo.";
const grupo=i=>i?"Con solicitud":"Sin solicitud";
const datosMroz="Mroz · mujeres casadas en EE. UU., 1975. Los grupos indican años de educación.";
const n=x=>fmt(x,5);
const caso=(nombre,enunciado,campos,pista,...solucion)=>({nombre,enunciado,campos,pista,solucion,negativos:true});
function proyecto(id,texto,variantes,archivos){
  return {titulo:"Simulación y réplica",atajo:"Simular",contenido:[
    {tipo:"parrafos",items:[texto]},
    {tipo:"escenarioCuentas",nombre:id,variantes},
    {tipo:"replica",nombre:"laboral-"+id.replace(".","-"),archivos,bloque:null}
  ]};
}
function tema(t){
  const [titulo,objetivo,...modelo]=t.modelo;
  const [aplicacion,...analisis]=t.aplicacion;
  return {...t,tituloPuente:"Aplicación en otra materia",seminario:{titulo,objetivo,modelo,aplicacion,analisis,casos:t.casos,proyecto:t.proyecto},
    test:t.test.map(([p,i,...op])=>[p,i,...op.map(x=>x.split("|"))])};
}

const km=tema({
  titulo:"Duración del desempleo y estimador de Kaplan–Meier",
  nucleo:"Si la entrevista termina antes de encontrar trabajo, sabemos algo sobre la espera. ¿Cómo aprovechar esa información sin inventar una fecha de salida?",
  requiere:"21.05 Flujos laborales · 4.03 Probabilidad e inferencia",
  texto:[
    "Empieza el reloj al perder el empleo. Define T como tiempo hasta la primera vuelta al trabajo y C como final del seguimiento. Observas el menor de ambos y una marca que indica si se produjo la salida. Si C llega antes, el episodio está censurado por la derecha.",
    "La función S(t) = P(T > t) indica qué fracción continuaría sin reempleo más allá de t. La probabilidad condicional de salir en un intervalo se calcula sobre quienes llegan a su inicio bajo observación. En una encuesta de stock, las esperas largas tienen más oportunidades de aparecer. Mezclar ese stock con entradas nuevas cambia la población analizada.",
    "Los datos de McCall miden tiempo sin empleo. Una persona inactiva puede seguir sin trabajo. Para estudiar paro según la definición de una encuesta laboral necesitarías además disponibilidad y búsqueda. Define también qué hacer si una persona encuentra trabajo y lo pierde de nuevo."
  ],
  modelo:["Del conjunto en riesgo a la curva","Reconstruir una curva con censura y comunicar la media restringida.",
    "En el instante j hay nⱼ episodios en riesgo, dⱼ reempleos y cⱼ censuras. Convenimos que las salidas preceden a las censuras del mismo intervalo. Sin nuevas entradas, nⱼ₊₁ = nⱼ − dⱼ − cⱼ. Al multiplicar probabilidades condicionales obtenemos Sⱼ = Sⱼ₋₁(1 − dⱼ/nⱼ), con S₀ = 1.",
    "El estimador supone que, dentro de cada grupo, las personas censuradas tienen una perspectiva de salida comparable a quienes continúan observadas. Si se pierde el contacto al comenzar un empleo, la estimación puede exagerar la duración. El error estándar de Greenwood es Sⱼ por la raíz de la suma acumulada de d/[n(n−d)] mientras n > d.",
    "La mediana es el primer tiempo con S ≤ 0,5. Si la curva no llega a ese nivel, informa de que no se ha alcanzado. La media restringida hasta τ es el área bajo S entre cero y τ. Con saltos cada dos semanas suma dos veces la supervivencia anterior a cada salto. No extrapoles el último escalón hasta el infinito."
  ],
  caso:"El error de contar a quien deja la encuesta como empleado",
  pasos:[["Primera visita","De diez personas, dos encuentran trabajo y tres dejan de responder. S₁ = 8/10. Para la siguiente visita quedan cinco."],
    ["Segunda visita","Sale una de las cinco. S₂ = 0,8 × 0,8 = 0,64. Si cada visita dista dos semanas, el área hasta la semana cuatro es 2 × (1 + 0,8) = 3,6 semanas."],
    ["Contraste","Contar solo los tres reempleos sobre diez daría 70 % aún sin trabajo. Convertir las tres pérdidas de contacto en reempleos daría 40 %. Ambas reglas imputan desenlaces sin justificarlos."]],
  aplicacion:["Reconstruir una historia de búsqueda",
    ["Cohorte",base+" Hay 1.446 episodios sin solicitud de prestación y 1.795 con solicitud."],
    ["Definición","Si solo interesan empleos a tiempo completo, empezar un empleo parcial es un evento competidor para la primera salida. Estudia incidencia acumulada por causa antes de interpretar el complemento de una curva que censura los demás destinos."],
    ["Encargo","Explica por qué una mediana de seis semanas es compatible con que la media restringida a 26 semanas supere nueve. Comprueba en el laboratorio cuánto pesa la cola entre los dos horizontes."]],
  casos:[[0,1],[0,2],[1,1]].map(([i,j])=>{
    const f=grupos[i][j-1];
    return caso(grupo(i)+" · semana "+2*j,"S anterior = "+(j===1?"1":"1014/1446")+". Al empezar hay "+f.n+" episodios. Se observan "+f.d+" reempleos y "+f.c+" censuras. Calcula la supervivencia al final en porcentaje y el número que continúa bajo observación.",
      [["S final (%)",100*f.s,"Multiplica S anterior por la fracción que no sale y por cien."],["En riesgo después",f.n-f.d-f.c,"Descuenta tanto salidas como censuras."]],
      "Incluye en el denominador a quienes se censuran al final de este intervalo.",
      "S = "+n(f.previo)+" × (1 − "+f.d+"/"+f.n+") ≈ "+fmt(100*f.s)+" %.",
      "Quedan "+f.n+" − "+f.d+" − "+f.c+" = "+(f.n-f.d-f.c)+" episodios. Una censura reduce la observación futura sin causar un salto adicional.");
  }),
  proyecto:proyecto("21.11",base+" Las réplicas usan 13 periodos y devuelven primero S, error estándar en proporción y media restringida en semanas, por grupo. Después aparecen las razones de riesgos de 21.12.",
    grupos.map((g,i)=>({caso:grupo(i),control:"Periodo de seguimiento",unidad:"× 2 semanas",min:1,max:26,inicio:13,esSEC:true,
      etiquetas:["Siguen sin empleo (%)","Media restringida (semanas)"],texto:"Desplaza el horizonte. El área acumula tiempo aunque la curva descienda.",
      calcular:x=>[100*g[x-1].s,g[x-1].area],
      interpretar:x=>"Semana "+2*x+". Al inicio quedan "+g[x-1].n+" en riesgo. Hay "+g[x-1].d+" reempleos y "+g[x-1].c+" censuras. "+(g[x-1].s>.5?"Aún no se alcanza la mediana.":"La mediana ya se alcanzó en la semana "+2*g.find(f=>f.s<=.5).t+".")
    })),replicaDuracion([13,0,0])),
  errores:[["Eliminar toda censura","Se condiciona a que el episodio termine antes de dejar de observarlo."],["Tomar la última entrevista por duración completa","Marca un límite inferior para la duración si todavía no hay reempleo."]],
  puente:"En 4.17 compara la mediana de las esperas observadas con la de Kaplan–Meier. Una regresión cuantílica ordinaria de los tiempos truncados por la entrevista responde a otra pregunta.",
  preguntas:[["¿Cómo entra una censura en el producto?","Participa en el riesgo hasta su fecha y luego desaparece sin contar como salida."],["¿Por qué elegir un horizonte común?","Permite comparar áreas bajo ambas curvas sobre el mismo intervalo con soporte en los dos grupos."],["¿Qué representa 1 − S(8)?","La probabilidad acumulada estimada de reempleo hasta la semana ocho."],["¿Qué sesgo amenaza una encuesta de stock?","Los episodios largos tienen mayor probabilidad de estar presentes en la fecha de entrevista."]],
  test:[
    ["Con 50 en riesgo, cinco salidas y nueve censuras al final, el factor de supervivencia es…",1,"0,72|Es la fracción que continúa observada.","0,90|El salto utiliza 5/50.","0,82|Solo descuenta censuras.","0,10|Es la fracción de salidas."],
    ["Si S pasa de 0,55 a 0,50 en la semana 12 y sigue descendiendo, la mediana vale…",2,"10|Todavía superaba 0,5.","14|No se exige caer estrictamente por debajo.","12 semanas|Es el primer cruce del umbral.","No se alcanza|Se alcanzó exactamente la mitad."],
    ["Dos intervalos de dos semanas comienzan con S de 1 y 0,75. La media restringida es…",0,"3,5 semanas|2 × (1 + 0,75).","1,75 semanas|Falta el ancho.","4 semanas|Ignora el salto.","1,5 semanas|Falta el primer tramo."],
    ["Si quienes consiguen empleo dejan de contestar antes de notificarlo, preocupa…",3,"La inflación|No se usan cifras monetarias.","La colinealidad|No hay regresores.","El redondeo|Es un problema de selección.","La censura informativa|El abandono contiene información sobre la salida."]
  ],fuentes:[fuenteParo,fuenteKM]
});
const tramos=[0,1,2].map(j=>{
  const [a,b]=grupos.map(g=>g[j]);
  const d=a.d+b.d;
  const cuota=x=>x*b.n/(100*a.n+x*b.n);
  const score=x=>b.d-d*cuota(x);
  return {a,b,d,cuota,score,nombre:"Semanas "+(2*j+1)+" y "+(2*j+2)};
});
const riesgos=tema({
  titulo:"Modelo de Cox y riesgos proporcionales",
  nucleo:"¿Tiene sentido resumir con una sola cifra la diferencia de ritmo de reempleo entre solicitantes y el resto?",
  requiere:"21.11 Kaplan–Meier · 4.11 Máxima verosimilitud",
  texto:[
    "Compara a quienes permanecen sin empleo justo antes de cada salida. La intensidad instantánea es el límite de la probabilidad condicional de salir en un intervalo pequeño dividida por su amplitud. Se mide por unidad de tiempo y puede superar uno.",
    "Cox propone h(t|x) = h₀(t) exp(βx). Para x igual a uno si hay solicitud y cero si no, la razón HR = exp(β) se mantiene constante aunque la intensidad de referencia h₀ cambie libremente. HR = 0,7 indica una intensidad un 30 % inferior para solicitantes bajo ese supuesto.",
    "En un instante con una salida, la probabilidad condicional de que pertenezca al grupo solicitante es p = n₁ HR/(n₀ + n₁ HR). Al dividir pesos se cancela h₀. El método aprovecha el orden y la composición de los conjuntos en riesgo sin fijar una distribución para la duración."
  ],
  modelo:["Una ecuación para comparar las salidas","Reconstruir la puntuación del modelo y diagnosticar una razón inestable.",
    "Con d reempleos simultáneos, de los que d₁ son de solicitantes, Breslow aporta d₁β − d log(n₀ + n₁ exp β) a la log-verosimilitud parcial, salvo constantes. La derivada es d₁ − dp. Suma estas diferencias y busca el β que hace cero el total. Un solo tramo puede aportar una diferencia grande incluso en el óptimo global.",
    "La información observada de Breslow suma dp(1−p). Su inversa aproxima la varianza de β. Un intervalo de Wald del 95 % exponencia β ± 1,96 veces su error estándar. La incertidumbre del modelo deja fuera los sesgos por selección o por registrar el tiempo en periodos amplios.",
    "Efron aproxima el orden desconocido de los empates. En cada uno de los d denominadores descuenta una fracción j/d del peso total de quienes salen, con j desde cero hasta d−1. Con tiempos agrupados de origen también conviene estimar un modelo discreto por periodo.",
    "Compara razones por tramos y representa los residuos de Schoenfeld frente al tiempo. Una tendencia sugiere estudiar una interacción con el tiempo. Al cortar en dos, el segundo grupo de riesgo ya ha perdido muchas salidas rápidas."
  ],
  caso:"Las dos primeras semanas bajo igualdad de riesgos",
  pasos:[["Planteamiento","Hay 1.795 solicitantes y 1.446 personas sin solicitud. Vuelven a trabajar 68 y 432, respectivamente."],
    ["Puntuación","Con HR = 1 se esperan 500 × 1.795/3.241 ≈ "+fmt(500*1795/3241)+" reempleos de solicitantes. Su contribución es 68 menos esa cifra, es decir, "+fmt(tramos[0].score(100))+"."],
    ["Interpretación","Este tramo empuja el coeficiente hacia valores negativos. Para estimar la razón global hay que incorporar las demás fechas con sus denominadores actualizados."]],
  aplicacion:["¿Una sola razón para seis meses?",
    ["Base",base+" Con Breslow y 26 semanas, HR ≈ 0,348 con intervalo aproximado de 0,316 a 0,382."],
    ["Diagnóstico","Hasta la semana 12 se obtiene 0,286. Después y hasta la 26 se obtiene 0,782. Una sola razón oculta una evolución importante. Cambia a Efron y anota cuánto depende de los empates."],
    ["Identificación","El indicador recoge la solicitud. El momento de solicitar puede depender del tiempo que se lleva sin empleo. Una atribución causal exigiría estudiar la elegibilidad y fechar la exposición."]],
  casos:tramos.map(({a,b,d,cuota,score,nombre})=>caso(nombre,"Entre quienes siguen en riesgo hay "+a.n+" sin solicitud y "+b.n+" con solicitud. Salen "+a.d+" y "+b.d+", respectivamente. Bajo HR = 1 y Breslow, calcula el porcentaje esperado de solicitantes entre las salidas y la contribución a la derivada respecto a β.",
    [["Peso esperado (%)",100*cuota(100),"Divide el número con solicitud por el total en riesgo y multiplica por cien."],["Observadas menos esperadas",score(100),"Resta a las salidas de solicitantes el producto de todas las salidas por la cuota sin redondear."]],
    "Calcula la composición del riesgo antes de retirar a quienes salen.",
    "El peso es 100 × "+b.n+"/"+(a.n+b.n)+" ≈ "+fmt(100*cuota(100))+" %.",
    "La puntuación es "+b.d+" − "+d+" × "+b.n+"/"+(a.n+b.n)+" ≈ "+fmt(score(100))+".")),
  proyecto:proyecto("21.12","Busca dónde cambia de signo la contribución de cada tramo. La réplica ajusta todos los periodos hasta la semana 26 con Breslow. Tras las dos series de S, error y media restringida aparecen las razones e intervalos global, inicial y final.",
    tramos.map(({nombre,cuota,score,d,b})=>({caso:nombre,control:"Intensidad relativa",unidad:"% de la referencia",min:10,max:150,inicio:100,esSEC:true,
      etiquetas:["Salidas esperadas con solicitud","Contribución a la derivada"],texto:"De "+d+" salidas, "+b.d+" corresponden a solicitantes. Un valor de 100 representa igualdad de intensidades.",
      calcular:x=>[d*cuota(x),score(x)],interpretar:x=>"HR = "+fmt(x/100)+". En este tramo se observan "+fmt(Math.abs(score(x)))+" salidas "+(score(x)<0?"menos":"más")+" de solicitantes de las que predice el modelo."})),replicaDuracion([13,0,0])),
  errores:[["Leer HR como probabilidad acumulada","El cociente compara intensidades condicionadas a seguir expuesto."],["Mantener el tamaño inicial","Tras cada intervalo retira tanto las salidas como las censuras."]],
  puente:"En 4.11 compara la estimación por máxima verosimilitud de un modelo binario con la verosimilitud parcial. ¿Qué información se pierde al reducir cada historia a si hubo empleo antes de la semana 26?",
  preguntas:[["¿Qué elimina la comparación en un mismo instante?","La intensidad de referencia común."],["¿Cómo se codifica una razón de uno?","Con β igual a cero."],["¿Qué magnitud se compara con cero al ajustar?","La suma de las contribuciones a la derivada respecto a β."],["¿Qué indica una tendencia en los residuos de Schoenfeld?","Conviene examinar si cambia el coeficiente con el tiempo."]],
  test:[
    ["Si β = log(2), ¿cuánto vale la razón?",2,"0,5|Invierte los grupos.","0,69|Es el coeficiente aproximado.","2|Se exponencia el coeficiente.","4|Basta una exponencial."],
    ["Con 40 sin solicitud, 20 con solicitud y HR = 2, el peso esperado de solicitantes es…",0,"50 %|Los dos grupos suman 40 unidades de peso cada uno.","33 %|Olvida el riesgo relativo.","67 %|Duplica la cuota sin normalizar.","100 %|También tienen peso los demás."],
    ["Breslow asigna p = 0,4 a seis salidas. Se observan dos de solicitantes. Su contribución es…",3,"2,4|Es la esperanza.","0,4|Invierte la resta.","−2|Falta aplicar p.","−0,4|Dos menos 2,4."],
    ["Si la razón cambia mucho entre tramos, ¿qué estudiarías?",1,"Un único recuento final|Perderías la evolución.","Una interacción con el tiempo|Permite que el coeficiente cambie.","Eliminar las censuras|Seleccionaría episodios completos.","Suprimir el grupo base|Impide la comparación."]
  ],fuentes:[fuenteParo,fuenteCox]
});
const heckman=tema({
  titulo:"Selección muestral y corrección de Heckman",
  nucleo:"Una encuesta registra salarios únicamente de quienes trabajan. ¿Qué necesitas suponer para estimar la oferta salarial de toda la población estudiada?",
  requiere:"4.12 Probit · 21.02 Ecuación de Mincer",
  texto:[
    "Hay dos decisiones distintas. Primero, aceptar un trabajo. Después, registrar el salario de quienes lo aceptan. La productividad o la disponibilidad de horarios pueden influir en ambas. Una regresión con las ocupadas puede describir sus salarios y fallar al extrapolar al resto.",
    "Distingue salario ofertado de ingresos realizados. A quien no ha trabajado le puedes asignar cero ingresos laborales del periodo, pero desconoces su tarifa potencial. Imputar un salario nulo a toda ausencia cambiaría la variable de interés.",
    "El método en dos etapas de Heckman especifica un proceso para observar salarios y otro para su nivel. La corrección depende de la distribución conjunta de los errores y de los regresores elegidos. Compara el resultado con y sin corrección antes de presentar la extrapolación."
  ],
  modelo:["Qué identifica la segunda etapa","Calcular la razón inversa de Mills y someter a crítica la exclusión propuesta.",
    "Se observa D = 1 cuando zγ + u > 0. El logaritmo del salario potencial es y* = xβ + ε. Bajo normalidad conjunta condicional con medias cero, varianza de u igual a uno y covarianza δ, E(ε|u) = δu. Para las seleccionadas, E(u|D = 1,z) = φ(zγ)/Φ(zγ) = λ.",
    "Primero estima por probit p = Φ(zγ). La media observada cumple E(y|x,z,D = 1) = xβ + δλ. En el ejemplo se estima una probabilidad por cada combinación de educación y presencia de menores de seis años. El probit saturado da p = ocupadas/total y λ = φ(Φ⁻¹(p))/p.",
    "Después ajusta las seis medias de log salario sobre tres indicadores de educación y λ, con pesos iguales a las ocupadas de cada celda. Dentro de cada nivel g se restan sus medias ponderadas. El cociente entre productos cruzados y suma de cuadrados de λ centrada da δ. El intercepto de grupo es la media observada menos δ por la media de λ.",
    "El error estándar ordinario ignora que λ se estima. Para hacer inferencia habría que corregir la varianza o repetir ambas etapas en remuestras de personas. Con solo los agregados publicados aquí nos limitamos a estimaciones puntuales."
  ],
  caso:"Una exclusión discutible",
  pasos:[["Muestra",datosMroz+" De 753 mujeres, 428 registran horas y salario. Entre las de 12 años de educación trabajan 187 de 308 sin menores de seis y 25 de 73 con menores."],
    ["Estimación","El ajuste ponderado da δ ≈ −0,26421. Para 12 años, la media observada del log salario es 1,12730 y la media de λ es 0,68508. El intercepto estimado es 1,12730 + 0,26421 × 0,68508 ≈ 1,30830."],
    ["Crítica","Los cuidados también pueden condicionar distancia, flexibilidad, ocupación o experiencia acumulada. Excluirlos de la ecuación salarial es un supuesto fuerte. El ajuste ilustra el procedimiento y deja abierta su validez empírica."]],
  aplicacion:["Auditar una brecha por educación",
    ["Referencia","Entre los grupos extremos la diferencia observada de medias de log salario es 1,43959 − 0,87649 ≈ 0,56310."],
    ["Ajuste","Al incorporar λ se obtiene 1,57107 − 1,10081 ≈ 0,47026. El cambio depende de cuánto difieren las medias de λ entre niveles."],
    ["Prueba de sensibilidad","Lleva δ a cero y luego cambia su signo. Explica por qué la brecha se amplía o se reduce. La educación puede correlacionarse con determinantes omitidos del salario incluso después de tratar la selección."]],
  casos:medias.map(({m,y},g)=>{
    const f=celdas.find(c=>c.g===g&&!c.k);
    return caso(niveles[g],"En la celda sin menores de seis trabajan "+f.w+" de "+f.n+". La densidad normal en el índice estimado es "+fmt(f.m*f.p,8)+". Para el grupo educativo completo, las medias entre ocupadas son "+n(y)+" de log salario y "+n(m)+" de λ. Usa δ = "+fmt(delta,7)+".",
      [["λ sin menores de seis",f.m,"Divide la densidad por la probabilidad de esa celda."],["Log salario potencial del grupo",ajustada(g),"Resta a la media observada el coeficiente por la λ media del grupo."]],
      "El primer cálculo utiliza la celda. El segundo combina las dos celdas del nivel educativo.",
      "λ = "+fmt(f.m*f.p,8)+" / ("+f.w+"/"+f.n+") ≈ "+n(f.m)+".",
      "Intercepto = "+n(y)+" − ("+fmt(delta,7)+") × "+n(m)+" ≈ "+n(ajustada(g))+".");
  }),
  proyecto:proyecto("21.13",datosMroz+" El control usa δ en centésimas y arranca en −0,26. La réplica ajusta δ sin redondear y devuelve, para cada nivel, λ sin menores, el intercepto y el coeficiente común.",
    medias.map(({y,m},g)=>({caso:niveles[g],control:"Coeficiente δ",unidad:"centésimas",min:-60,max:60,inicio:-26,esSEC:true,
      etiquetas:["Log salario potencial medio","Cambio en puntos logarítmicos"],texto:"Media observada de log salario "+n(y)+". Media de λ entre las ocupadas "+n(m)+".",
      calcular:x=>[ajustada(g,x/100),-x*m],interpretar:x=>"Con δ = "+fmt(x/100)+", la media ajustada "+(x===0?"coincide con la observada.":x<0?"supera la observada.":"queda por debajo de la observada.")+" La diferencia se expresa multiplicada por cien."})),replicaSeleccion()),
  errores:[["Aplicar la razón inversa al grupo equivocado","Con selección positiva D = 1, el denominador es Φ del índice."],["Exponenciar para obtener el salario medio","La exponencial del promedio logarítmico proporciona la media geométrica."]],
  puente:"En 4.12 calcula la probabilidad de participar. Explica por qué una buena clasificación de la participación por sí sola no acredita la exclusión de una variable de la ecuación salarial.",
  preguntas:[["¿Qué representa δ?","La covarianza de los errores de resultado y selección, normalizado el segundo a varianza uno."],["¿Por qué ponderar por ocupadas?","Cada media salarial resume tantas observaciones como ocupadas hay en su celda."],["¿Qué sucede si p vale cero?","Falta soporte para estimar la media observada en esa celda y la razón no está definida."],["¿Qué supone excluir los cuidados?","Que condicionando por los regresores salariales no afectan directamente al salario potencial."]],
  test:[
    ["Con p = 0,5 y densidad 0,399, la razón de Mills de las seleccionadas vale…",1,"0,1995|Se ha multiplicado.","0,798|Se divide por p.","0,5|Es la probabilidad.","1,253|Se invirtió el cociente."],
    ["Con media observada 1,2, λ media 0,5 y δ = 0,2, el intercepto es…",3,"1,3|Invierte el ajuste.","1,0|Olvida la media de λ.","0,1|Es el término de selección.","1,1|1,2 menos 0,1."],
    ["¿Qué variable puede invalidar la exclusión de los cuidados?",0,"La flexibilidad remunerada del puesto si los cuidados la condicionan|Hay un canal salarial directo.","El código aleatorio de fila|No altera la oferta.","La unidad monetaria común|Solo cambia la escala.","El orden del fichero|No cambia el modelo."],
    ["Para reflejar la estimación de la primera etapa en un bootstrap individual…",2,"Fija λ para siempre|Omite la primera fuente de error.","Remuestrea solo ocupadas|Faltan las no seleccionadas.","Reestima ambas etapas en cada remuestra completa|Conserva el proceso de selección.","Reordena las seis filas|La estimación permanece igual."]
  ],fuentes:[mroz,["R · sampleSelection","https://cran.r-project.org/web/packages/sampleSelection/sampleSelection.pdf","Compara el estimador en dos etapas con máxima verosimilitud y revisa cómo estima la varianza."]]
});
const micro=tema({
  titulo:"Microsimulación salarial y cobertura de un suelo por hora",
  nucleo:"Dos sectores con igual salario medio pueden necesitar presupuestos muy distintos para elevar sus salarios más bajos. ¿Cómo calcularías la diferencia?",
  requiere:"2.09 Mercados de factores · 21.04 Composición salarial",
  texto:[
    "Una microsimulación aplica una regla a cada unidad observada y agrega después sus resultados. Definimos un suelo hipotético por hora para las 428 mujeres con salario y horas positivas de Mroz. Supondremos cobertura universal dentro de esa muestra y cumplimiento íntegro.",
    "La regla actúa sobre el salario por hora estimado con ingresos y horas de 1975. Redondeamos esa tarifa a cuatro decimales en dólares de aquel año. La simulación conserva las horas anuales y el empleo de cada persona. Quedan fuera cotizaciones, impuestos, traslación a precios y respuestas de contratación.",
    "El porcentaje alcanzado se calcula sobre las ocupadas, no sobre todas las entrevistadas. Para medir cuántos hogares saldrían de la pobreza harían falta además sus ingresos disponibles, la composición familiar y un umbral de referencia."
  ],
  modelo:["Incidencia, intensidad y coste","Reproducir la variación de masa salarial con datos agregados suficientes.",
    "Para una tarifa wᵢ y un suelo s, el nuevo salario es max(wᵢ,s). Con hᵢ horas, el incremento anual es hᵢ max(0,s − wᵢ). Aplica la regla primero. Una media superior al suelo puede esconder personas afectadas.",
    "Sean N(s), H(s) y M(s) las personas, horas y masa salarial originales estrictamente por debajo del umbral. El coste directo es C(s) = sH(s) − M(s). La incidencia es N(s)/N y el incremento por afectada es C(s)/N(s) si hay alguna.",
    "Entre dos salarios consecutivos la pendiente del coste frente al suelo es H(s). Cuando se incorporan nuevas horas, la pendiente aumenta. Para una subida de un dólar, el incremento de coste queda entre H(s) y H(s+1) dólares. Explica por qué usar solo las horas iniciales suele dar una cota inferior.",
    "Con pesos de expansión conocidos habría que ponderar personas, horas y masa de forma coherente. Aquí cada observación pesa uno. El resultado representa exclusivamente esta muestra histórica."
  ],
  caso:"¿Qué exigiría un suelo de tres dólares?",
  pasos:[["Cobertura",datosMroz+" Las afectadas son 47, 94 y 37, de menor a mayor educación. En conjunto 178 de 428, un 41,59 %."],
    ["Presupuesto","Las 178 acumulan 216.304 horas y una masa de 423.311,4608 USD. El aumento sería 3 × 216.304 − 423.311,4608 = 225.600,5392 USD anuales."],
    ["Interpretación","El promedio por afectada ronda los 1.267,42 USD al año. No puede interpretarse como gasto público ni como variación de renta neta."]],
  aplicacion:["Preparar una ficha de impacto",
    ["Dos denominadores","Compara el porcentaje de afectadas dentro de cada nivel educativo con la parte del coste total atribuible al nivel. Identifica el grupo que encabeza cada clasificación."],
    ["Sensibilidad","Pasa de tres a cuatro dólares por hora. Distingue el dólar adicional de las horas ya cubiertas del ajuste parcial para quienes ganaban entre tres y cuatro."],
    ["Evaluación","Para estudiar el empleo tras una reforma real habría que definir un grupo de comparación, medir tendencias previas y tener en cuenta el cumplimiento. El cálculo mecánico ofrece una exposición inicial."]],
  casos:medias.map(({n:total},g)=>{
    const {n,h,masa,aumento}=suelo(g,3);
    return caso(niveles[g],"Con un suelo de 3 USD por hora quedarían por debajo "+n+" de "+total+" ocupadas. Esas trabajadoras acumulan "+h+" horas y "+fmt(masa,4)+" USD anuales antes del cambio. Calcula la incidencia y el aumento anual de la masa salarial.",
      [["Incidencia (%)",100*n/total,"Usa como denominador las ocupadas del grupo."],["Aumento anual (USD)",aumento,"Resta la masa original al coste de pagar todas las horas afectadas a tres dólares."]],
      "La masa original ya incorpora las horas. Solo multiplica por horas la nueva tarifa.",
      "Incidencia = 100 × "+n+"/"+total+" ≈ "+fmt(100*n/total)+" %.",
      "Aumento = 3 × "+h+" − "+fmt(masa,4)+" ≈ "+fmt(aumento)+" USD.");
  }),
  proyecto:proyecto("21.14",datosMroz+" La réplica recorre los tres grupos y los ocho suelos. Devuelve grupo, umbral, afectadas y aumento anual en dólares. En el CSV, la masa se conserva en diezmilésimas de dólar.",
    medias.map(({n:total},g)=>({caso:niveles[g],control:"Suelo hipotético",unidad:"USD/h",min:1,max:8,inicio:3,esSEC:true,
      etiquetas:["Aumento anual (USD)","Afectadas (%)"],texto:"El grupo incluye "+total+" ocupadas. Horas y puestos permanecen fijos.",
      calcular:x=>{const f=suelo(g,x);return [f.aumento,100*f.n/total];},
      interpretar:x=>{const f=suelo(g,x);return f.n+" trabajadoras acumulan "+fmt(f.h,0)+" horas por debajo del umbral. El aumento medio por afectada es "+fmt(f.aumento/f.n)+" USD anuales.";}})),replicaSuelo()),
  errores:[["Aplicar el umbral a la media","La operación de tomar el máximo es no lineal."],["Extrapolar el coste a todo un país","La población, los precios y las ponderaciones del ejemplo limitan su alcance."]],
  puente:"En 2.09 introduce una elasticidad de demanda a modo de escenario. Si las horas se reducen, vuelve a calcular el cambio de masa con las horas finales y separa el supuesto de comportamiento del coste mecánico.",
  preguntas:[["¿Cómo se clasifica a quien ya cobra el umbral?","Queda fuera del recuento porque su tarifa no cambia."],["¿Qué mide la pendiente entre dos tarifas?","Las horas afectadas mientras el conjunto se mantiene fijo."],["¿Por qué puede variar la incidencia y apenas el coste?","Pueden entrar muchas personas muy próximas al suelo o con pocas horas."],["¿Qué falta para medir renta disponible?","Incorporar impuestos, prestaciones, cotizaciones y recursos del hogar."]],
  test:[
    ["Con tarifas de 2 y 6 USD y diez horas cada una, un suelo de 4 añade…",2,"0 USD|La media oculta la cola inferior.","40 USD|Solo se ajusta una tarifa.","20 USD|Diez horas por dos dólares.","80 USD|Es la masa original."],
    ["Si las afectadas suman 500 horas y 1.200 USD, con suelo 3 el incremento es…",0,"300 USD|1.500 menos 1.200.","1.500 USD|Es la nueva masa.","1.200 USD|Es la masa anterior.","100 USD|Mezcla personas y horas."],
    ["Con ocho afectadas entre cuarenta ocupadas y sesenta entrevistadas, la incidencia entre ocupadas es…",3,"13,33 %|Usa todas las entrevistadas.","80 %|Es el complemento.","15 %|No usa el denominador solicitado.","20 %|Ocho dividido por cuarenta."],
    ["Al elevar el suelo sin cambiar horas ni empleo, la función de coste es…",1,"Cóncava|La pendiente no disminuye.","Convexa por tramos lineales|Suma máximos de funciones afines con pesos positivos.","Siempre estrictamente creciente|Puede haber tramos sin afectadas.","Discontinua|Una tarifa recién alcanzada aporta cero en el umbral."]
  ],fuentes:[mroz,["Comisión Europea · EUROMOD","https://joint-research-centre.ec.europa.eu/euromod_en","Contrasta esta regla salarial aislada con una microsimulación de impuestos y prestaciones a escala de hogar."]]
});

export default [km,riesgos,heckman,micro];
