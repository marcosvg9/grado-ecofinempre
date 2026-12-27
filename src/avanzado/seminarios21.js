import { fmt } from "./comun.js";
import { CNTR_OCTUBRE as CNTR } from "../datos/coyuntura.js";
import proyecto, { fuentesCNTR } from "./proyecto21.js";

// Los casos de aula son hipotéticos salvo las filas identificadas de la CNTR.
// Cada respuesta mantiene su precisión hasta la corrección y la presentación.
export default [
{
  titulo:"La incidencia de una cotización por hora",
  objetivo:"Predecir cómo se reparte una carga entre empresa y trabajador y comprobar si los datos permiten atribuirle el cambio observado.",
  modelo:[
    "Imagina que la empresa debe ingresar τ euros por cada hora. El trabajador percibe w y la empresa paga w + τ. Para aislar la cuña dejamos fuera otras deducciones y cualquier derecho futuro que el trabajador pudiera valorar. Tomamos una oferta creciente y una demanda decreciente, con b y d positivos.",
    "$$H_s=a+bw,\\quad H_d=c-d(w+\\tau)$$",
    "Iguala las horas y agrupa los términos en w. El incremento de la carga reduce la remuneración percibida y eleva el coste empresarial. Conviene calcular ambos efectos antes de estimar el cambio del empleo.",
    "$$w=\\frac{c-a-d\\tau}{b+d}$$",
    "$$\\frac{\\partial w}{\\partial\\tau}=-\\frac{d}{b+d},\\quad \\frac{\\partial H}{\\partial\\tau}=-\\frac{bd}{b+d}$$",
    "Por cada euro, la empresa soporta b/(b+d) y el trabajador d/(b+d). Cuando b se acerca a cero, los hogares apenas pueden retirar horas y absorben casi toda la carga. Si d tiende a cero ocurre lo inverso. En el punto inicial sin cuña, las pendientes pueden convertirse en elasticidades multiplicándolas por el mismo cociente w/H.",
    "El equilibrio calculado exige salarios flexibles y una solución interior. Si un convenio impide la reducción salarial prevista, evalúa oferta y demanda en el mínimo aplicable. La cantidad efectivamente contratada queda limitada por el lado corto del mercado en este modelo sin fricciones."
  ],
  aplicacion:"Del ingreso público al coste de eficiencia",
  analisis:[
    ["Vuelve a la situación anterior al pedido","Partimos de 60 horas a 20 €. Con una carga de 4 €/h se perciben 18 €, la empresa paga 22 € y se contratan 56 horas. La recaudación diaria es 224 €. Aplicar 4 a las 60 horas iniciales la sobrestimaría en 16 €."],
    ["Valora las horas que se pierden","Las cuatro horas que dejan de contratarse generaban un excedente marginal que va de cero a 4 €. Con curvas lineales, la pérdida es el área triangular 4 × 4 / 2 = 8 € diarios. La recaudación es una transferencia en este cálculo de excedente. Se supone que no hay externalidades ni otras distorsiones."],
    ["Introduce el convenio","Con mínimo de 19 € y la misma carga, se ofrecen 58 horas y se demandan 54. Distingue las cuatro horas ofrecidas sin contratar de las seis horas perdidas frente a la situación inicial."],
    ["Diseña una comparación","Si la medida afecta solo a ciertas empresas, compara sus cambios de coste y de horas con empresas similares exentas. Examina tendencias previas, anticipación de contratos y desplazamiento de pedidos al grupo exento. Un cambio simultáneo de demanda podría ocultar la caída de empleo."]
  ],
  casos:[[1,3,4],[3,1,8],[2,2,6]].map(([b,d,t],i)=>{
    const w=20-d*t/(b+d),h=60+b*(w-20);
    return {nombre:["Oferta poco sensible","Demanda poco sensible","Pendientes iguales"][i],
      enunciado:`Antes de la carga se trabajan 60 horas a 20 €. Por cada euro adicional percibido se ofrecen ${b} horas más. Por cada euro de coste adicional se demandan ${d} horas menos. La empresa ingresa ${t} €/h. Sin mínimo salarial, calcula el nuevo equilibrio.`,
      campos:[["Importe percibido (€/h)",w,"Resta al salario inicial la parte que recae en la oferta."],["Horas contratadas",h,"Sustituye el nuevo salario en la oferta, partiendo de 60 horas."]],
      pista:"Iguala el descenso de horas ofrecidas al de horas demandadas. Los dos cambios de precio en valor absoluto suman la carga.",
      solucion:[`El trabajador absorbe ${d}/${b+d} de la carga. Percibe ${w} €/h y la empresa paga ${w+t} €/h. La oferta cae en ${b} × ${20-w} horas y la demanda en ${d} × ${w+t-20}.`,`Se recaudan ${h*t} €. Con estas rectas y sin otras distorsiones, el excedente perdido asciende a ${fmt((60-h)*t/2)} €.`]};
  }),
  preguntas:[
    ["¿Qué predice el modelo si la oferta de horas es vertical y el salario flexible?","El salario percibido cae en toda la carga. Horas y coste por hora permanecen constantes mientras el equilibrio sea interior."],
    ["¿Por qué puede aumentar el empleo tras una carga que encarece contratar?","Puede aumentar la demanda de producto a la vez. El efecto de la carga se mide frente al empleo que se habría alcanzado con ese aumento de pedidos y sin la medida."]
  ],
  test:[
    ["Una carga de 6 €/h reduce en 2 € el salario percibido. ¿Cómo cambia el coste empresarial por hora?",2,["Sube 6 €","Ignora el ajuste del salario."],["Cae 2 €","Solo considera el lado del trabajador."],["Sube 4 €","El coste cambia en 6 − 2."],["Sube 8 €","La caída del salario amortigua el incremento."]],
    ["Con curvas lineales y sin distorsiones previas, una cuña de 3 €/h reduce las horas de 80 a 76. ¿Qué excedente se pierde?",0,["6 €","El triángulo mide 3 × 4 / 2."],["12 € por periodo","El rectángulo duplica la pérdida."],["228 €","Es la recaudación."],["240 € antes del ajuste","Valora la carga sobre la base antigua."]]
  ]
},
{
  titulo:"De los logaritmos a los salarios en euros",
  objetivo:"Distinguir la prima geométrica de la media aritmética, cuantificar la incertidumbre y defender qué comparación educativa admite una interpretación causal.",
  modelo:[
    "Al predecir el logaritmo salarial, descomponemos su valor en una parte sistemática m y un residuo u de media condicional cero. Si la escolaridad aumenta k años con experiencia fija, m aumenta bk. Al exponenciar se obtiene una razón entre medias geométricas condicionadas.",
    "$$\\frac{G(S+k,X)}{G(S,X)}=e^{bk}$$",
    "El salario medio en euros requiere un paso adicional. La exponencial es convexa y el promedio de exponenciales puede superar a la exponencial del promedio. Llama Z al conjunto de variables explicativas.",
    "$$E(w|Z)=e^{m(Z)}E(e^u|Z)$$",
    "Si u es normal de media cero y varianza condicional σ², el segundo factor es exp(σ²/2). Con igual varianza en ambos grupos se cancela en el cociente, aunque afecta a los niveles. Con dispersiones distintas, la razón aritmética incorpora también la diferencia de varianzas. En ausencia de normalidad, estima el factor promediando exponenciales de residuos de observaciones comparables y valida fuera de muestra.",
    "Para la experiencia hay otra distinción. La derivada es c + 2dX, pero al avanzar un año completo la diferencia en logaritmos es c + d(2X + 1). Con los coeficientes del ejemplo, pasar de 19 a 20 años suma 0,001 y pasar de 20 a 21 resta 0,001. El máximo continuo no implica que el siguiente año tenga efecto nulo."
  ],
  aplicacion:"¿Cuánta precisión tiene la prima educativa?",
  analisis:[
    ["Construye un intervalo","Supón b = 0,08 y error estándar robusto 0,02. En una muestra grande el intervalo aproximado del 95 % para b va de 0,0408 a 0,1192. Para dos años multiplica ambos extremos por dos. El mismo coeficiente se usa dos veces, por lo que su error estándar también se duplica."],
    ["Transforma después","Aplica 100 × (exp(z) − 1) a cada extremo. Obtienes aproximadamente del 8,50 % al 26,92 %. Es incertidumbre sobre un contraste ajustado entre grupos. La predicción de un salario individual incluye además la dispersión de los residuos."],
    ["Examina la muestra","Un salario por hora solo se observa para quien trabaja y declara horas positivas. Compara tasas de empleo por escolaridad y cohorte. Si estudiar cambia quién trabaja, los grupos de asalariados observados también cambian."],
    ["Defiende la identificación","Una ampliación de la escolaridad obligatoria puede aportar variación externa. Comprueba si elevó los años cursados y si coincidió con reformas del acceso al trabajo. Bajo independencia, exclusión y monotonía, el contraste instrumental identifica un efecto local para quienes modifican su educación por la reforma, con matices si los años cambian en distinta cuantía."]
  ],
  casos:[[1,0.04,0.04],[2,0.04,0.16],[1,0.16,0.04]].map(([k,a,b],i)=>{
    const g=.08*k,d=(b-a)/2;
    return {nombre:["Igual dispersión","Mayor dispersión","Menor dispersión"][i],
      enunciado:`La escolaridad aumenta ${k===1?"un año":"dos años"} con b = 0,08 y experiencia constante. Los residuos normales tienen media cero. Su varianza pasa de ${fmt(a)} a ${fmt(b)}. Calcula las dos primas respecto al grupo de partida.`,
      campos:[["Prima geométrica (%)",100*Math.expm1(g),"Exponencia el cambio en logaritmos y resta uno."],["Prima aritmética (%)",100*Math.expm1(g+d),"Suma al exponente la mitad del cambio de varianza."]],
      pista:"Las cifras de dispersión ya son varianzas. Solo el segundo cociente necesita la corrección.",
      solucion:[`El logaritmo de la razón geométrica cambia en ${fmt(g)}. El de la aritmética cambia en ${fmt(g)} + (${fmt(b)} − ${fmt(a)})/2 = ${fmt(g+d)}. Convierte cada uno mediante 100 × (exp(z) − 1).`,d===0?"El factor de corrección aumenta los dos niveles en la misma proporción y desaparece en la comparación.":"La dispersión cambia el peso de la cola salarial alta sobre la media en euros incluso manteniendo fija la pendiente educativa."]};
  }),
  preguntas:[
    ["¿Cómo estimarías una prima educativa que cambia con la experiencia?","Añadiría una interacción S × X. Para una experiencia x, la pendiente educativa es b más x veces el coeficiente de interacción. Su incertidumbre incluye la covarianza entre ambos estimadores."],
    ["¿Por qué la prima salarial de los titulados no da directamente la rentabilidad de estudiar?","Faltan costes directos, ingresos sacrificados, duración de las ganancias y diferencias de empleabilidad. Además, la selección puede explicar parte de la brecha observada."]
  ],
  test:[
    ["Si ln(w) incluye 0,06X − 0,002X², ¿cuánto cambia su predicción al pasar de 10 a 11 años de experiencia?",1,["0,020","Es la derivada en 10."],["0,018","0,06 − 0,002 × 21 = 0,018."],["0,060 unidades logarítmicas","Omite la curvatura."],["−0,042","Solo mide el término cuadrático."]],
    ["Con logaritmos salariales normales y la misma media logarítmica, ¿qué grupo tiene el mayor salario medio en euros?",3,["El de menor varianza","Invierte el efecto de la convexidad."],["Tienen la misma media en euros","Coinciden las geométricas."],["Falta conocer el tamaño de cada grupo","Se comparan medias poblacionales."],["El de mayor varianza","La corrección exp(σ²/2) aumenta."]]
  ]
},
{
  titulo:"Cómo construir y auditar un contrafactual salarial",
  objetivo:"Reproducir la brecha con dos estructuras retributivas, aislar su interacción y detectar cuándo el ajuste extrapola fuera de la muestra.",
  modelo:[
    "Escribe cada salario medio ajustado como el producto de un vector fila de características medias x y uno de coeficientes β. Incluye un uno para la constante. Con mínimos cuadrados, constante y las mismas ponderaciones al estimar y promediar, el residuo medio de cada grupo es cero.",
    "$$D=x_A\\beta_A-x_B\\beta_B$$",
    "Suma y resta el salario que recibiría A si se le aplicara la estructura de B. El primer término valora el cambio de características a precios de B. El segundo pregunta cuánto cambia la remuneración de las características de A al sustituir los coeficientes.",
    "$$D=(x_A-x_B)\\beta_B+x_A(\\beta_A-\\beta_B)$$",
    "Desarrolla el último término sustituyendo x de A por x de B más la diferencia. Quedan tres piezas, dotaciones, coeficientes a características de B e interacción. Esta última mide cuánto varía la valoración de la diferencia de dotaciones al cambiar de referencia.",
    "$$I=(x_A-x_B)(\\beta_A-\\beta_B)$$",
    "La constante contribuye a la diferencia de coeficientes y desaparece de la de dotaciones. Si la variable dependiente es el logaritmo, la suma cierra en puntos logarítmicos. Exponenciar cada componente y sumar los porcentajes pierde la interacción multiplicativa."
  ],
  aplicacion:"Auditoría de una comparación entre dos plantillas",
  analisis:[
    ["Reconstruye la tabla de cuatro medias","Aplica cada ecuación a las dos experiencias medias. Con la de B se obtienen 14 y 16 €. Con la de A se obtienen 16,80 y 20 €. Los salarios observados son 14 y 20 €. Las otras dos cifras corresponden a los intercambios de estructura salarial."],
    ["Separa la interacción","Las dotaciones a precios de B aportan 2 €. Los coeficientes evaluados en B aportan 16,80 − 14 = 2,80 €. La interacción vale 4 × (0,8 − 0,5) = 1,20 €. Repartirla por mitades deja 2,60 y 3,40 €. Es una convención simétrica que debe documentarse."],
    ["Comprueba el soporte","Si B solo tiene perfiles de 0 a 8 años y A de 5 a 15, estimar el salario de B a 10 exige extrapolar. Repite el análisis en el intervalo común de 5 a 8, informa cuántas personas quedan fuera y explica por qué ha cambiado la población objetivo."],
    ["Cuantifica la incertidumbre","Para una muestra de empresas, remuestrea empresas enteras dentro de cada estrato si ese es el diseño. En cada réplica vuelve a calcular medias, estimaciones y componentes. Con una encuesta compleja usa sus ponderaciones de réplica si están disponibles. Mantener fijos los coeficientes omitiría parte de la variabilidad."]
  ],
  casos:[[12,6,.8,.5],[8,8,1,.6],[10,5,.4,.7]].map(([x,y,a,b],i)=>{
    const e=(x-y)*b,inter=(x-y)*(a-b),d=1+a*x-b*y;
    return {nombre:["Más experiencia","Igual experiencia","Interacción negativa"][i],negativos:true,
      enunciado:`En euros por hora, A paga 12 + ${fmt(a)}X y B paga 11 + ${fmt(b)}X. Las experiencias medias son ${x} y ${y} años, respectivamente. Usa la descomposición en tres piezas con B como base y calcula A menos B.`,
      campos:[["Dotaciones a precios de B (€/h)",e,"Aplica la pendiente de B a la diferencia de años."],["Interacción (€/h)",inter,"Multiplica la diferencia de años por la diferencia de pendientes, conservando el signo."]],
      pista:"La diferencia entre constantes entra solo en la parte de coeficientes.",
      solucion:[`Dotaciones = (${x} − ${y}) × ${fmt(b)}. Interacción = (${x} − ${y}) × (${fmt(a)} − ${fmt(b)}). La parte de coeficientes en B es 1 + ${y} × (${fmt(a)} − ${fmt(b)}) = ${fmt(d-e-inter)} €/h.`,`La suma da ${fmt(d)} €/h. Si se valoran las dotaciones con A, su aportación pasa a ${fmt(e+inter)} €/h y la brecha total se conserva.`]};
  }),
  preguntas:[
    ["¿Qué ocurre al controlar por ocupación si hay barreras de acceso a ciertas profesiones?","Se compara dentro de ocupaciones y puede quedar fuera la desigualdad que opera mediante el acceso. Presentaría modelos con y sin ese control explicando sus distintas preguntas."],
    ["¿Puede el componente explicado superar la brecha observada?","Sí. Si las dotaciones aportan 5 € y la brecha es 3 €, los otros componentes suman −2 €. Expresarlo como porcentaje es inestable si la brecha se acerca a cero."]
  ],
  test:[
    ["Si las características medias coinciden en ambos grupos, ¿qué piezas se anulan en la descomposición triple?",0,["Dotaciones e interacción","Ambas contienen la diferencia de medias."],["Coeficientes e interacción","Los coeficientes pueden diferir."],["Solo la constante del segundo grupo","Las constantes pertenecen a los ajustes."],["La brecha salarial completa","Con iguales perfiles pueden regir salarios distintos."]],
    ["Al valorar las dotaciones con A se obtienen 5 € y con B, 3 €. ¿Cuánto vale la interacción con B como base?",2,["8 €","Suma las valoraciones."],["−2 €","Invierte el orden A menos B."],["2 €","Se resta 5 − 3."],["4 € por hora","Es el promedio de valoraciones."]]
  ]
},
{
  titulo:"Una descomposición que no depende del orden de cálculo",
  objetivo:"Separar variación interna y composición, comprobar que el reparto cierra exactamente y evaluar un titular con datos de la CNTR.",
  modelo:[
    "El salario horario agregado es la masa de sueldos dividida por las horas asalariadas. En cada rama i llama w al salario por hora y p a su fracción de horas. La media agregada es la suma de los productos p × w. Usar fracciones de personas daría más peso relativo a las jornadas cortas.",
    "$$\\Delta W=\\sum_i p_{i0}\\Delta w_i+\\sum_i w_{i0}\\Delta p_i+\\sum_i\\Delta p_i\\Delta w_i$$",
    "El último término es la interacción. Si actualizas primero los salarios, la composición absorbe el término cruzado. Si actualizas primero los pesos ocurre lo contrario. Una regla simétrica promedia ambos recorridos y asigna media interacción a cada efecto.",
    "$$A=\\sum_i\\frac{p_{i0}+p_{i1}}{2}\\Delta w_i$$",
    "$$B=\\sum_i\\frac{w_{i0}+w_{i1}}{2}\\Delta p_i$$",
    "Comprueba por expansión que A + B = ΔW. Como los cambios de peso suman cero, restar la misma constante a todos los salarios de referencia deja B intacto. Centrar en la media permite leer el signo de cada aportación. Para expresar A y B como contribuciones en puntos porcentuales, divide ambos por la misma media inicial y multiplica por cien.",
    "Si una rama aparece o desaparece, careces de uno de los salarios. Asignarle cero confunde ausencia de horas con trabajo gratuito. Puedes agruparla en una categoría estable, separar el margen de entrada y salida o presentar escenarios de imputación. Documenta cómo cambia el resultado."
  ],
  aplicacion:"Cuando suben los dos salarios y cae la media",
  analisis:[
    ["Obtén los agregados","En un ejemplo hipotético, dos ramas pagan 10 y 30 €/h con pesos de horas del 40 % y 60 %. Después pagan 12 y 31 €/h y pesan un 70 % y un 30 %. La media pasa de 22 a 17,70 €/h, pese a las dos subidas."],
    ["Recorre las dos sendas","Con pesos de partida, la variación interna es 0,4 × 2 + 0,6 × 1 = 1,40 €. Con pesos finales es 1,70 €. La composición vale −5,70 € por la primera senda y −6 € por la segunda."],
    ["Cierra la identidad","El promedio asigna +1,55 €/h al cambio interno y −5,85 €/h al reparto de horas. En puntos de crecimiento, +7,05 y −26,59 aproximadamente. El total sin redondear es −19,545… %. Redondea al final para evitar una discrepancia de una centésima."],
    ["Delimita el resultado","Cada rama puede cambiar también por ocupación o antigüedad. Para aproximar una subida individual habría que seguir relaciones trabajador–empresa y estudiar la selección de quienes permanecen. La descomposición de ramas por sí sola identifica una identidad contable."]
  ],
  casos:[[.5,.7,12,24],[.8,.4,11,23],[.5,.5,9,23]].map(([p,q,x,y],i)=>{
    const a=(p+q)/2*(x-10)+(1-(p+q)/2)*(y-20),b=(q-p)*(10+x-20-y)/2;
    return {nombre:["Más peso en A","Más peso en B","Pesos estables"][i],negativos:true,
      enunciado:`A y B parten de 10 y 20 €/h. Terminan en ${x} y ${y} €/h. A pasa del ${p*100} % al ${q*100} % de las horas. B recoge el resto. Calcula los efectos simétricos con su signo.`,
      campos:[["Cambio interno (€/h)",a,"Pondera cada cambio salarial por el promedio de los dos pesos."],["Composición (€/h)",b,"Usa salarios medios de ambos periodos y el cambio de peso de cada rama."]],
      pista:"La rama B pierde exactamente el peso que gana A. Puedes multiplicar el cambio de peso de A por la diferencia entre salarios medios de A y B.",
      solucion:[`Peso medio de A = ${fmt((p+q)/2)}. Los cambios salariales son ${x-10} y ${y-20} €. El peso de A cambia en ${fmt(q-p)} y la diferencia entre salarios medios es ${fmt((10+x-20-y)/2)} €.`,`La media pasa de ${fmt(20-10*p)} a ${fmt(q*x+(1-q)*y)} €/h. La suma de los dos efectos reproduce un cambio de ${fmt(a+b)} €/h.`]};
  }),
  proyecto,fuentes:fuentesCNTR,
  preguntas:[
    ["¿Puede ser cero la composición si han cambiado los pesos?","Sí. Si todas las ramas tienen el mismo salario de referencia, el salario común multiplica una suma de cambios de peso igual a cero. También pueden compensarse aportaciones de signo contrario."],
    ["¿Qué datos mínimos necesitas para separar composición e incremento interno por ocupación?","Masa salarial y horas asalariadas por ocupación en ambos periodos, definiciones homogéneas y tratamiento explícito de las celdas que carecen de horas."]
  ],
  test:[
    ["La media inicial es 16 €/h y el cambio interno aporta 0,80 €/h. ¿Cuál es su aportación al crecimiento?",3,["0,8 puntos porcentuales","Falta dividir por la media inicial."],["20 puntos porcentuales","Has invertido el cociente."],["Depende de la media final","La base de crecimiento es la inicial."],["5 puntos porcentuales","100 × 0,8 / 16 = 5."]],
    ["El salario por hora sube un 5 % y las horas por puesto un 2 %. ¿Cuánto sube el salario por puesto?",1,["7 %","Falta el producto de las tasas."],["7,1 %","1,05 × 1,02 = 1,071."],["3 puntos porcentuales","Restar no compone factores."],["10 % interanual","Multiplica las cifras sin sus escalas."]]
  ]
},
{
  titulo:"Del seguimiento de personas a la matriz de transición",
  objetivo:"Reconstruir los tres estados laborales, explicar una caída de la tasa de paro y medir cómo influye perder entrevistas de seguimiento.",
  modelo:[
    "Clasifica a cada persona según su estado inicial (fila) y final (columna). Denotamos empleo, paro e inactividad por E, P e I. La celda F contiene el número ponderado de personas que pasan del estado i al j. Las sumas por filas reconstruyen las existencias iniciales y las de columnas las finales en una población cerrada.",
    "$$p_{ij}=\\frac{F_{ij}}{\\sum_k F_{ik}}$$",
    "El vector fila de cantidades iniciales multiplicado por la matriz de probabilidades da las cantidades finales. La matriz inversa no sirve para responder de dónde viene quien hoy está ocupado. Para esa pregunta divide cada entrada al empleo por el total de la columna E.",
    "$$\\Delta P=F_{EP}+F_{IP}-F_{PE}-F_{PI}$$",
    "Si P cae porque los parados dejan de buscar, también puede caer la población activa. La tasa de paro P/(E+P) exige recalcular ambos términos. Para evaluar absorción de empleo acompáñala con E/(E+P+I) y con las probabilidades de paso al empleo desde cada origen.",
    "En una encuesta, la muestra enlazada entre dos olas puede tener composición distinta de cada corte transversal. Revisa cambios de residencia, límites de edad, rotación y ponderaciones. Una persona ausente de la segunda entrevista no puede clasificarse automáticamente como inactiva. Los estados de los extremos tampoco revelan todos los contratos intermedios."
  ],
  aplicacion:"Reconstruye un panel de 2.000 personas",
  analisis:[
    ["Completa las filas","En orden E, P, I las filas iniciales son (900, 70, 30), (120, 300, 80) y (40, 60, 400). Suman 1.000, 500 y 500. Por columnas obtienes 1.060 ocupados, 430 parados y 510 inactivos."],
    ["Recalcula los denominadores","La tasa de paro pasa del 500/1.500 = 33,33 % al 430/1.490 = 28,86 %. La tasa de empleo sube del 50 al 53 %. Los 70 parados menos se corresponden con 60 ocupados más y 10 inactivos más en términos netos."],
    ["Cambia la pregunta","De los parados iniciales el 24 % termina ocupado. De los ocupados finales solo el 120/1.060 = 11,32 % procede del paro. Ambas respuestas usan la misma celda de la matriz."],
    ["Acota la falta de respuesta","En otro seguimiento de 500 parados logras enlazar 450 y encuentras a 108 trabajando. La proporción observada es 24 %. Si ninguno de los 50 ausentes trabajara, sería 21,6 %. Si todos trabajaran, 31,6 %. El intervalo refleja el desconocimiento del destino de los ausentes. No mide la incertidumbre muestral."]
  ],
  casos:[[50,108],[100,80],[20,144]].map(([m,e])=>({
    nombre:`${m} sin seguimiento`,
    enunciado:`De 500 parados iniciales, ${m} no responden al seguimiento. Entre los localizados hay ${e} ocupados. Con pesos iguales, acota la transición al empleo para los 500 originales sin suponer respuesta aleatoria.`,
    campos:[["Mínimo (%)",e/5,"Incluye a todos los parados iniciales en el denominador."],["Máximo (%)",(e+m)/5,"En el extremo superior todos los ausentes encuentran empleo."]],
    pista:"Mantén fija la cohorte. Suma cero ocupados entre los ausentes para un límite y todos para el otro.",
    solucion:[`Extremos = 100 × ${e}/500 y 100 × ${e+m}/500. La anchura es ${m/5} puntos porcentuales.`,`Entre quienes responden se observa un ${fmt(100*e/(500-m))} %. Extrapolarlo requiere justificar por qué los ausentes tendrían la misma probabilidad.`]
  })),
  preguntas:[
    ["¿Qué supone utilizar dos veces la misma matriz trimestral para predecir a seis meses?","Supone estabilidad de las transiciones y que el estado presente contiene la información relevante para el siguiente paso. Puede fallar si la duración en paro altera las salidas."],
    ["¿Cómo investigarías que el saldo de flujos y la diferencia de dos cortes de la EPA discrepen?","Alinearía universos, tratamiento de entradas y salidas de población, periodos, pesos longitudinales y transversales. Compararía la muestra común con las dos muestras completas."]
  ],
  test:[
    ["De 200 parados, 40 encuentran trabajo. Hay 800 ocupados al final. ¿Qué porcentaje de ocupados finales procede del paro?",1,["20 %","Usa la fila de origen."],["5 %","40/800 mide la procedencia."],["25 % del total","El denominador relevante es 800."],["Faltan los inactivos iniciales","Se conoce el total de destino."]],
    ["Con 90 ocupados y 10 parados, cinco parados pasan a inactivos y nadie más cambia. ¿Qué tasa de paro queda?",3,["5 %","Mantiene fija la población activa."],["10 %","Es la tasa inicial."],["5,56 % de la población activa","Divide entre los ocupados."],["5,26 %","Quedan 5 parados de 95 activos."]]
  ]
},
{
  titulo:"Escala, tensión y eficiencia en la búsqueda",
  objetivo:"Deducir las tasas de salida y cobertura, comprobar su viabilidad y averiguar si la agregación regional altera la eficiencia medida.",
  modelo:[
    "Con U candidatos y V vacantes, supone una tecnología de emparejamiento con eficiencia A positiva y elasticidad α respecto al paro entre cero y uno. Duplicar simultáneamente candidatos y puestos duplica los encuentros. Este supuesto de rendimientos constantes permite trabajar con un solo cociente de tensión θ.",
    "$$M=A U^{\\alpha} V^{1-\\alpha},\\quad \\theta=V/U$$",
    "$$f=M/U=A\\theta^{1-\\alpha}$$",
    "$$q=M/V=A\\theta^{-\\alpha}$$",
    "Al dividir ambas ecuaciones sale f/q = θ. Para una empresa, publicar en un mercado con muchas vacantes rivales reduce la tasa de cobertura q. Para un candidato ese mismo mercado eleva la tasa de salida f. La elasticidad de f respecto a θ es 1 − α y la de q es −α.",
    "Si un anuncio cuesta k por periodo y una contratación aporta J en valor esperado, la condición simplificada de entrada libre es qJ = k, sin descuento y con vacantes idénticas. Un aumento de J incentiva publicar hasta que q cae. La creación de vacantes responde así al excedente, que depende del salario negociado en 21.08.",
    "Distingue probabilidades de intensidades. En un ejercicio cerrado con una única contratación por vacante y candidato, M no puede superar el menor de U y V. Una intensidad continua λ puede superar uno. Con riesgo constante y sin salidas competidoras, la probabilidad acumulada en un periodo es 1 − exp(−λ)."
  ],
  aplicacion:"Una caída aparente de eficiencia por desajuste territorial",
  analisis:[
    ["Calcula por separado","En el norte hay 360 candidatos y 40 vacantes. En el sur hay 40 y 360. Sin movilidad entre regiones y con M = 0,3√(UV), cada región genera 36 encuentros, 72 en total."],
    ["Agrega antes de aplicar la función","Un mercado integrado con 400 candidatos y 400 vacantes predeciría 120 encuentros. La diferencia de 48 aparece por la separación geográfica incluso con idéntica eficiencia local."],
    ["Recupera el parámetro observado","Quien solo observa los agregados estima A = 72/400 = 0,18. La brecha respecto a 0,30 no prueba que las oficinas de empleo funcionen peor. Compara la tensión por zona y ocupación antes de interpretar el residuo."],
    ["Define una prueba empírica","Construye un panel mensual de mercados locales y estima log(M/U) sobre log(V/U), controlando por calendario y zona. Los anuncios duplicados y las contrataciones procedentes de otro empleo contaminan la medida. Además, las empresas abren vacantes anticipando su facilidad de cobertura."]
  ],
  casos:[[400,100,60],[400,400,120],[100,400,60]].map(([u,v,m])=>({
    nombre:v===u?"Equilibrio numérico":v<u?"Más candidatos":"Más vacantes",
    enunciado:`Hay ${u} candidatos y ${v} vacantes al inicio. Se observan ${m} emparejamientos únicos. Bajo M = A√(UV), calcula A en tanto por uno y la tasa de cobertura de vacantes en porcentaje.`,
    campos:[["Eficiencia A",m/Math.sqrt(u*v),"Divide M entre la raíz del producto UV."],["Cobertura q (%)",100*m/v,"La cobertura toma como base las vacantes."]],
    pista:"Para verificar el resultado, divide la tasa de salida del paro entre la cobertura. Obtendrás V/U.",
    solucion:[`La media geométrica de los dos stocks es ${Math.sqrt(u*v)}. Divide ${m} por esa cifra para obtener A y por ${v} para recuperar la fracción de vacantes cubiertas.`,`Sale del paro el ${fmt(100*m/u)} %. El cociente entre las dos tasas vale ${fmt(v/u)}, igual a la tensión del mercado.`]
  })),
  preguntas:[
    ["¿Cómo puede crecer M y reducirse M/V al mismo tiempo?","Las vacantes crecen proporcionalmente más que los encuentros. Con candidatos y eficiencia fijos, la elasticidad de M ante V está entre cero y uno."],
    ["Si M supera V en datos mensuales, ¿qué definición comprobarías?","Revisaría si V es una foto inicial y M incluye nuevas vacantes creadas y cubiertas durante el mes. También comprobaría que las contrataciones correspondan al universo de anuncios."]
  ],
  test:[
    ["Si α = 0,6 y la eficiencia es constante, ¿cuál es la elasticidad de la tasa de cobertura respecto a V/U?",2,["0,4","Es la elasticidad de f."],["−0,4","La cobertura divide M por V."],["−0,6","q = Aθ elevado a −α."],["0,6 en valor firmado","Al subir la tensión cae q."]],
    ["Una vacante cuesta 30 € por periodo y la contratación vale 150 €. En el modelo simple de entrada libre, ¿qué cobertura equilibra?",0,["20 %","q = 30/150."],["80 % por periodo","Es la probabilidad de quedar sin cubrir."],["5 %","El cociente inverso vale cinco, no cinco por ciento."],["50 % de las vacantes","Implicaría un beneficio esperado positivo."]]
  ]
},
{
  titulo:"La curva de Beveridge como equilibrio de flujos",
  objetivo:"Derivar el paro estacionario, calcular la ruta hasta él y distinguir la tasa de vacantes de las vacantes por activo.",
  modelo:[
    "Empieza con una población activa fija, sin entradas ni salidas de la inactividad. Al principio de cada periodo una fracción s de quienes trabajan perderá su empleo y una fracción f de los parados encontrará trabajo. Permite como máximo una transición por periodo. Normaliza la población activa a uno.",
    "$$u_{t+1}=u_t+s(1-u_t)-fu_t$$",
    "El equilibrio de flujos iguala entradas y salidas del paro. Para s + f positivo, la distancia al equilibrio se multiplica cada periodo por 1 − s − f mientras ambas probabilidades se mantengan constantes.",
    "$$u^*=\\frac{s}{s+f},\\quad u_{t+1}-u^*=(1-s-f)(u_t-u^*)$$",
    "Para obtener una curva decreciente, llama z a las vacantes por activo V/L. En 21.06, con α = 0,5, los emparejamientos por activo valen A√(uz). Igualarlos a las separaciones por activo y elevar al cuadrado da la relación siguiente para u positivo y parámetros fijos.",
    "$$z=\\frac{s^2(1-u)^2}{A^2u}$$",
    "La tasa de vacantes sobre puestos ocupados y vacantes, v = V/(E+V), usa otra base. Con un puesto por ocupado, v = z/(1−u+z). Para comparar con la teoría recupera z = v(1−u)/(1−v). Si la encuesta de vacantes excluye sectores presentes en el paro, armoniza primero la cobertura."
  ],
  aplicacion:"Una economía que sale de una recesión",
  analisis:[
    ["Fija el destino","Con s = 0,02 y f = 0,18, el paro estacionario es 10 %. Si f pasa de forma permanente a 0,23, manteniendo s, el nuevo destino es 8 %."],
    ["Traza la transición","Desde el 10 %, las entradas aportan 0,02 × 0,90 = 1,8 puntos y las salidas restan 0,23 × 0,10 = 2,3 puntos. El primer dato será 9,5 %. Tres periodos después del cambio quedará 8 + 2 × 0,75³ = 8,84375 %."],
    ["Interpreta el recorrido","Los anuncios pueden reaccionar antes que el stock de parados. Dos puntos con idéntico paro y distintas vacantes pueden corresponder a fases distintas del ciclo. Representa las observaciones en orden temporal y señala la dirección de cada tramo."],
    ["Contrasta las explicaciones","Estima s y f con flujos compatibles y compara la distribución por duración del paro. Si suben las separaciones, hacen falta más contrataciones para sostener el mismo paro. Si cae A también hacen falta más vacantes. Una fotografía de los dos stocks no separa ambos mecanismos."]
  ],
  casos:[[.1,.02,.23],[.08,.04,.16],[.15,.03,.17]].map(([u,s,f],i)=>({
    nombre:["Recuperación","Más separaciones","Flujos compensados"][i],
    enunciado:`El paro inicial es del ${fmt(100*u)} %. En cada trimestre el ${fmt(100*s)} % de los ocupados pasa al paro y el ${fmt(100*f)} % de los parados encuentra empleo. Población activa fija. Calcula la primera observación y el equilibrio si persisten las tasas.`,
    campos:[["Paro al trimestre siguiente (%)",100*(u+s*(1-u)-u*f),"Aplica s solo a los ocupados y f solo a los parados."],["Paro estacionario (%)",100*s/(s+f),"Iguala los dos flujos, sin imponer el paro inicial."]],
    pista:"Normaliza la población activa a 100 y cuenta cuántas personas entran y salen.",
    solucion:[`Sobre 100 activos entran ${fmt(100*s*(1-u))} al paro y salen ${fmt(100*f*u)}. Añade el saldo a los ${fmt(100*u)} parados iniciales.`,`En equilibrio se cumple s(1−u) = fu. Cada trimestre queda un ${fmt(100*(1-s-f))} % de la distancia anterior al equilibrio.`]
  })),
  preguntas:[
    ["¿Puede mantenerse el paro de equilibrio y aumentar la rotación?","Sí. Multiplicar s y f por un mismo factor positivo, manteniendo probabilidades válidas, deja fijo s/(s+f). En equilibrio crecen ambos flujos si el factor supera uno."],
    ["¿Por qué puede aparecer un bucle en el gráfico de paro y vacantes?","Las vacantes se ajustan con rapidez y el paro acumula flujos. El desfase entre ambos permite recorrer caminos distintos al entrar y salir de una recesión."]
  ],
  test:[
    ["Con 900 ocupados, 100 parados y 45 vacantes, ¿cuántas vacantes hay por 100 activos?",0,["4,5","45/1.000 × 100."],["4,76 por cada 100","Divide por ocupados más vacantes."],["5","Usa solo ocupados."],["45 por cada 100","Mide vacantes por parado."]],
    ["Si s = 0,03 y f = 0,27, ¿qué fracción de la distancia al equilibrio queda después de dos periodos?",2,["70 %","Solo ha pasado un periodo."],["30 % del desnivel inicial","Es la fracción corregida en un periodo."],["49 %","0,7 al cuadrado."],["10 %","Es la tasa estacionaria de paro."]]
  ]
},
{
  titulo:"Negociación de Nash con alternativas para ambas partes",
  objetivo:"Deducir el reparto del excedente, identificar cuándo no hay acuerdo viable y medir el efecto de una cláusula de revisión parcial.",
  modelo:[
    "Por cada hora, el trabajador puede obtener b fuera del acuerdo. La producción neta de otros costes vale y. Si la empresa no contrata, su alternativa vale k. Para que las dos partes ganen debe existir un intervalo entre b e y − k. Un excedente nulo deja un único salario factible.",
    "Cuando hay excedente positivo y 0 < β < 1, la solución de Nash maximiza el producto de las ganancias elevadas a sus ponderaciones. Tomar logaritmos mantiene el máximo y facilita la derivación.",
    "$$L=\\beta\\ln(w-b)+(1-\\beta)\\ln(y-k-w)$$",
    "$$\\frac{\\beta}{w-b}=\\frac{1-\\beta}{y-k-w}$$",
    "Ambos logaritmos son estrictamente cóncavos en el intervalo. Resuelve la condición anterior y comprueba que las ganancias suman el excedente y − k − b.",
    "$$w=b+\\beta(y-k-b)$$",
    "Si mejora en un euro la alternativa del trabajador, el salario sube 1 − β euros. Si mejora la de la empresa, baja β euros. Un mayor salario observado puede reflejar un mejor producto por hora, mejores alternativas o mayor capacidad negociadora. Para inferir β necesitas medir también las opciones externas."
  ],
  aplicacion:"Una revisión salarial que llega con retraso",
  analisis:[
    ["Negocia el nivel","Supón y = 35, b = 15, k = 4 y β = 0,5. El excedente es 16 €/h y el trabajador cobra 23. La empresa conserva 12 antes de descontar su alternativa. La ganancia de cada parte sobre su alternativa es 8."],
    ["Aplica la cláusula","Con inflación del 6 % y cobertura del 50 % de esa tasa, el ajuste nominal es del 3 %. El salario revisado asciende a 23,69 €. En euros iniciales vale 23,69/1,06 = 22,35 €, una pérdida real del 2,83 %."],
    ["Distingue niveles y flujos","Si el aumento solo rige la segunda mitad del año, sin atrasos e iguales horas mensuales, el salario nominal medio crece 1,5 % frente a un año completo a 23 €. Para el cambio real medio necesitas el perfil de precios. Un dato de diciembre contra diciembre no basta."],
    ["Evalúa la rigidez","Compara histogramas de cambios nominales para relaciones laborales que continúan. Separa salario base y complementos. Examina redondeo, cambios de jornada y quienes abandonan el empleo. Una acumulación de ceros admite explicaciones distintas de la resistencia a recortar salarios."]
  ],
  casos:[[36,12,4,.5,.06,.5],[38,16,2,.75,.04,1],[32,14,6,.25,.08,0]].map(([y,b,k,p,r,c],i)=>({
    nombre:["Revisión parcial","Revisión completa","Congelación"][i],negativos:true,
    enunciado:`Por hora, y = ${y} €, b = ${b} €, k = ${k} € y β = ${fmt(p)}. Tras negociar, los precios suben un ${100*r} % y el acuerdo traslada el ${100*c} % de esa inflación a la tasa nominal. Compara los niveles antes y después de la revisión.`,
    campos:[["Salario antes de revisar (€/h)",b+p*(y-k-b),"Descuenta las dos alternativas antes de repartir el excedente."],["Variación real (%)",100*((1+c*r)/(1+r)-1),"Divide el factor nominal por el factor de precios y resta uno."]],
    pista:"El salario de entrada incluye la alternativa del trabajador. Para medir la variación real el nivel inicial se cancela.",
    solucion:[`Quedan ${y-k-b} €/h para repartir. El trabajador añade ${fmt(p*(y-k-b))} a su alternativa. Tras la revisión cobra ${fmt((b+p*(y-k-b))*(1+c*r))} €/h nominales.`,`El factor real es ${fmt(1+c*r)}/${fmt(1+r)}. Solo la cobertura completa mantiene aquí el poder de compra por hora.`]
  })),
  preguntas:[
    ["¿Puede un acuerdo aumentar el salario y reducir el excedente conjunto?","Sí. Si mejora b con y y k fijos, aumenta el salario y disminuye y − k − b. Parte del aumento compensa la mejor alternativa."],
    ["¿Qué cambia si existe un salario mínimo entre la solución interior y el máximo viable de la empresa?","En esta negociación con una única hora y alternativas dadas, el máximo restringido se alcanza en ese mínimo. Si supera y − k no hay acuerdo viable."]
  ],
  test:[
    ["Si β = 0,4 y solo aumenta en 5 € la alternativa de la empresa, ¿cómo cambia el salario de Nash en un acuerdo interior?",3,["Sube 3 €","Sería la respuesta a una mejora de b."],["Baja 5 € por hora","El cambio de excedente se reparte."],["Sube 2 €","Invierte el signo."],["Baja 2 €","−0,4 × 5 = −2."]],
    ["Con y = 24, k = 6 y b = 19, ¿qué intervalo salarial deja a ambas partes al menos como en su alternativa?",1,["Entre 18 y 19 €","El trabajador exige 19 y la empresa acepta como máximo 18."],["Ninguno","El excedente es −1."],["De 19 hasta 24 €","Ignora k."],["Solo el punto medio de 18,50 €","Las dos partes perderían."]]
  ]
},
{
  titulo:"La renta mixta y la sensibilidad de la cuota laboral",
  objetivo:"Construir una cuota laboral ampliada con un supuesto explícito, invertirlo para hallar un umbral y comprobar la sensibilidad con datos españoles.",
  modelo:[
    "Denomina Y al denominador nominal elegido, R a la remuneración de asalariados, H a las horas asalariadas y A a las horas del resto de ocupados. Imputa a cada hora no asalariada una fracción r del coste medio de una hora asalariada. Al usar las mismas unidades de horas, el cociente A/H es adimensional.",
    "$$L(r)=\\frac{R}{Y}\\left(1+r\\frac{A}{H}\\right)$$",
    "El término R/Y es observable. El producto rRA/H es la renta laboral imputada. Una décima adicional en r aumenta la cuota en 0,1 × (R/Y) × (A/H) en tanto por uno. Cuanto mayor sea la presencia de trabajo por cuenta propia, mayor será la sensibilidad.",
    "Para averiguar qué valoración por hora exige una cuota objetivo L, despeja r suponiendo R, Y, H y A positivos. Si no hay horas por cuenta propia, la cuota es independiente de r.",
    "$$r=\\left(\\frac{LY}{R}-1\\right)\\frac{H}{A}$$",
    "Conviene imputar dentro de cada rama si se dispone de horas y remuneraciones comparables. La imputación por ramas suma los productos de horas propias y costes locales. La global usa el coste medio asalariado, que pondera sectores según las horas asalariadas. La diferencia es relevante si el trabajo autónomo se concentra en ramas de remuneración baja o alta.",
    "Distingue VAB a precios básicos y PIB a precios de mercado. Su puente son los impuestos netos sobre los productos. La partida agregada de impuestos netos sobre producción e importaciones del enfoque de rentas puede incluir otros impuestos. Restarla íntegramente al PIB no permite recuperar sin más el VAB a precios básicos."
  ],
  aplicacion:"¿Qué haría falta para alcanzar una cuota del 58 %?",
  analisis:[
    ["Invierte la hipótesis","En la rama del ejemplo, cada unidad de r añade 8 puntos de cuota. Para subir del 48 al 58 % se necesita r = 10/8 = 1,25. La hora autónoma se estaría valorando en 20 €, frente a 16 € por hora asalariada."],
    ["Comprueba la renta disponible","Supón que la renta mixta bruta aislada fuese 9 millones. Imputar 10 al trabajo dejaría −1 para el resto. Investiga pérdidas, consumo de capital y heterogeneidad de empresas antes de imponer un tope. Una cifra conjunta de excedente y renta mixta impide hacer esta comparación por separado."],
    ["Estudia el sesgo de agregar","Dos ramas tienen igual número de horas asalariadas y remuneran a 10 y 30 €/h. De 100 horas propias, 90 están en la primera rama. Con r = 1, la imputación global es 2.000 €, mientras que por ramas suma 900 + 300 = 1.200 €. La diferencia surge exclusivamente de los pesos."],
    ["Comunica los supuestos","En el taller se trabaja sobre PIB nominal con la edición ajustada de la CNTR del 30/10/2026. Se usan todas las horas no asalariadas como aproximación al trabajo propio. Repite con otro r antes de interpretar una diferencia entre años. El ejercicio de imputación es una estimación docente."]
  ],
  casos:CNTR.filter(f=>["2026T3","2025T3","2024T3"].includes(f.periodo)).reverse().map(f=>{
    const a=f.horas-f.horasAsa,l=100*f.d1/f.pib;
    return {nombre:f.periodo,
      enunciado:`CNTR · ${f.periodo}. PIB de ${fmt(f.pib,0)} y remuneración asalariada de ${fmt(f.d1,0)} millones de euros. Se trabajan ${fmt(f.horas,1)} miles de horas, de ellas ${fmt(f.horasAsa,1)} miles asalariadas. Usa el PIB como denominador y r = 0,75.`,
      campos:[["Cuota asalariada (%)",l,"Usa D.1 entre PIB, ambos en millones."],["Cuota ampliada (%)",l*(1+.75*a/f.horasAsa),"Multiplica la cuota sin redondear por 1 + 0,75 × A/H."]],
      pista:"Primero resta las horas asalariadas de las totales. No añadas todas las horas al numerador.",
      solucion:[`Quedan ${fmt(a,1)} miles de horas no asalariadas. La remuneración asalariada por hora es ${fmt(1000*f.d1/f.horasAsa)} €. Se imputan ${fmt(.75*a*f.d1/f.horasAsa)} millones de euros al trabajo propio.`,`La imputación añade ${fmt(l*.75*a/f.horasAsa)} puntos a D.1/PIB. Con r = 1 la cuota ampliada sería ${fmt(l*f.horas/f.horasAsa)} %. El PIB se mantiene fijo al reclasificar rentas.`]};
  }),
  fuentes:fuentesCNTR,
  preguntas:[
    ["¿Por qué una imputación al trabajo por cuenta propia deja inalterado el PIB?","Reparte renta ya incluida en la producción entre trabajo propio y componente empresarial. Sumarla al PIB volvería a contar parte de la renta."],
    ["¿Qué ocurre con la cuota si se usa un denominador neto y se conserva la renta laboral positiva?","Al descontar un consumo de capital fijo positivo se reduce el denominador. Si sigue siendo positivo, la cuota aumenta. Hay que declarar la convención bruta o neta."]
  ],
  test:[
    ["Si D.1/PIB es 50 %, A/H = 0,2 y r = 0,6, ¿qué cuota ampliada resulta?",1,["60 %","Supone r = 1."],["56 %","50 × (1 + 0,6 × 0,2)."],["62 % del PIB","Suma doce puntos sin aplicar la cuota inicial."],["53 %","Reduce a la mitad la imputación."]],
    ["La cuota asalariada es 40 % y A/H = 0,25. ¿Qué valor de r eleva la cuota al 48 %?",3,["1,20","Es el factor de aumento de la cuota."],["0,20","Falta dividir el cambio relativo por A/H."],["1,00 por hora propia","Daría 50 %."],["0,80","8 puntos entre 10 puntos por unidad."]]
  ]
},
{
  titulo:"Productividad, demanda y coste de verificar el trabajo",
  objetivo:"Medir las horas por producto aceptado, calcular el volumen que absorbe el ahorro y diseñar una evaluación que incluya calidad y retrabajo.",
  modelo:[
    "Parte de h horas por unidad, una fracción a dedicada a la tarea expuesta y una reducción proporcional s de esa tarea. Cada intento añade c horas de revisión. Si cada intento se acepta con probabilidad p positiva y los rechazados se rehacen por completo en las mismas condiciones, hacen falta en promedio 1/p intentos por entrega válida.",
    "$$h_1=\\frac{h(1-as)+c}{p}$$",
    "El denominador convierte intentos en productos aceptados. Si los errores se corrigen en unos minutos, mide el tiempo de corrección y su frecuencia en vez de suponer que se repite el trabajo completo. Evita contar la misma revisión en c y en el coste de rehacer.",
    "Con Q entregas iniciales, demanda adicional proporcional g y F horas fijas de implantación en el periodo, las horas nuevas son F + Q(1+g)h₁. Para volver a las Qh iniciales, el umbral de crecimiento de la demanda satisface la siguiente identidad.",
    "$$g^*=\\frac{Qh-F}{Qh_1}-1$$",
    "Si el umbral es negativo, incluso el volumen original exige más horas que antes. Separa el primer periodo de los posteriores si la formación inicial solo se paga una vez. Con una capacidad fija, la producción factible también depende de si se puede trasladar tiempo entre redacción y revisión.",
    "La reducción del coste por unidad puede permitir bajar precios. Si la demanda tiene elasticidad constante ε en valor absoluto y el precio se multiplica por r, el volumen se multiplica por r elevado a −ε. Para traducir un ahorro técnico en empleo necesitas saber cuánto llega al precio, cómo responde la demanda y qué otras tareas absorben tiempo."
  ],
  aplicacion:"Diseña un piloto con informes de calidad comparable",
  analisis:[
    ["Calcula un escenario completo","Con 10 horas iniciales, a = 0,4, s = 0,5 y media hora de revisión, cada intento cuesta 8,5 horas. Si se acepta el 95 %, cada entrega exige 8,9474 horas en promedio. Con 100 entregas y 40 horas fijas se esperan 934,74 horas. El ahorro efectivo ronda el 6,53 %."],
    ["Define la unidad experimental","Asigna equipos al azar dentro de estratos de experiencia y carga previa si comparten plantillas. Mantén un grupo con el proceso habitual. Compara los grupos según asignación inicial y registra el uso efectivo por separado. Evita que la selección de expedientes fáciles determine quién prueba la herramienta."],
    ["Mide la calidad","Fija antes del piloto una pauta de revisión ciega y un margen máximo tolerable de deterioro. Cuenta entregas finalmente aceptadas, errores graves, tiempo de supervisión y retrasos. Incluye horas gastadas en expedientes fallidos. Informa también del trabajo pendiente al cerrar la observación."],
    ["Toma una decisión","Estima la diferencia de horas totales por entrega y la de errores, con incertidumbre agrupada por equipo. Si el límite superior del intervalo para el aumento de errores excede el margen acordado, la seguridad sobre la calidad es insuficiente. Una diferencia no significativa por sí sola no acredita equivalencia."]
  ],
  casos:[[.5,.95,40],[1,.9,0],[1,.8,50]].map(([c,p,f],i)=>{
    const h=(8+c)/p;
    return {nombre:["Implantación","Sin coste fijo","Más rechazos"][i],negativos:true,
      enunciado:`Se entregaban 100 informes válidos en 1.000 horas. Ahora cada intento requiere 8 horas más ${fmt(c)} de revisión. Se acepta el ${fmt(100*p,0)} % y cada rechazo obliga a repetir todo el intento. La implantación consume ${f} horas. Usa valores esperados y admite volúmenes continuos.`,
      campos:[["Horas por entrega sin costes fijos",h,"Divide las horas de cada intento por la probabilidad de aceptación."],["Crecimiento para igualar horas (%)",100*((1000-f)/(100*h)-1),"Descuenta las horas fijas y divide la capacidad restante por las horas necesarias para 100 entregas."]],
      pista:"Primero calcula cuántas entregas caben en las 1.000 horas descontando la implantación. Compara con 100.",
      solucion:[`Cada intento consume ${fmt(8+c)} horas y hacen falta en promedio 1/${fmt(p)} intentos. Quedan ${1000-f} horas para obtener ${fmt((1000-f)/h)} informes en el cálculo de capacidad media.`,`A volumen constante se requieren ${fmt(100*h+f)} horas en total. ${100*h+f>1000?"El umbral es negativo porque revisión y rechazos absorben más que el ahorro.":100*h+f===1000?"Los rechazos y la revisión agotan el ahorro inicial.":"El margen restante permite absorber nuevos encargos."}`]};
  }),
  preguntas:[
    ["¿Qué sesgo introduce medir solo el tiempo de los expedientes aceptados al primer intento?","Excluye intentos fallidos y su retrabajo. Si las tasas de rechazo cambian, también cambia la selección. Dividiría todas las horas invertidas por los expedientes válidos y seguiría los pendientes."],
    ["¿Por qué asignar la herramienta a equipos completos puede exigir más observaciones?","Las personas de un equipo comparten prácticas y sus resultados están correlacionados. La información independiente depende en gran medida del número de equipos asignados."]
  ],
  test:[
    ["Un intento dura 6 horas y se acepta con probabilidad 0,8. Si se repite desde cero hasta acertar, ¿cuántas horas se esperan por entrega?",2,["4,8 horas","Multiplicar por la probabilidad infravalora el esfuerzo."],["7,2 horas","Solo añade una ronda de posibles rechazos."],["7,5 horas","6/0,8 = 7,5."],["6 horas por entrega válida","Es el coste de un intento."]],
    ["Con 1.000 horas disponibles, 100 fijas y 9 por entrega válida, ¿qué producción cabe?",0,["100 entregas","(1.000 − 100)/9."],["111 entregas completas","Olvida la implantación."],["90 informes","Descuenta dos veces parte de la capacidad."],["122 informes en total","Suma las horas fijas a las disponibles."]]
  ]
}
];
