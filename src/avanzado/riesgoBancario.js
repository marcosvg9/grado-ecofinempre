import {tema,caso,proyecto} from "./temaAplicado.js";
import {fmt} from "./comun.js";
import {ejemplos,segmentos,choques,descuentos,carteras,cr6,km1,nike,basilea,cobertura,eba,merton} from "./banca.js";
import {replicaFicha} from "./replicaBanca.js";

const tres=[0,1,2];
const sim=(i,detalle,control,unidad,etiquetas,config)=>proyecto("26."+(11+i),detalle+" Los programas recorren las tres variantes (0, 1 y 2, en orden) y todos los valores enteros del control.",
  tres.map(g=>{
    const {min,max,inicio,calcular}=ejemplos[i];
    return {min,max,inicio,esSEC:true,control,unidad,etiquetas,calcular:x=>calcular(g,x),...config(g)};
  }),replicaFicha(i),"banca");

const credito=tema({
  titulo:"Riesgo de crédito y pérdida esperada con PD, LGD y EAD",
  nucleo:"Una cartera puede sufrir más impagos que otra y perder menos dinero. ¿Cómo afectan las garantías y el uso de líneas disponibles?",
  requiere:"8.01 Sistema financiero · 26.10 Riesgo de contraparte",
  texto:[
    "Fija el horizonte en un año y empieza con créditos al corriente. La PD mide la probabilidad de entrar en incumplimiento. La exposición al impago (EAD) estima cuánto se adeudará en ese momento. La LGD es la fracción de esa exposición que se perdería tras recuperar garantías y descontar costes y plazos de cobro.",
    "En una línea de crédito el saldo dispuesto hoy puede infravalorar la exposición futura. Si hay 80.000 € dispuestos y 50.000 € disponibles, un factor de conversión (CCF) del 40 % añade 20.000 € a la EAD. Si la fuente ya informa de EAD tras conversión, volver a aplicar el factor duplicaría el ajuste.",
    "Si el deudor incumple y se recuperan 65.000 € netos en valor actual sobre 100.000 €, la LGD es 35 %. Con PD del 2 % la pérdida media anual sería 700 €. En una operación individual los desenlaces pueden quedar muy lejos de esa media."
  ],
  modelo:["De un préstamo a una cartera","Calcular la pérdida esperada y explicar por qué el producto de promedios puede fallar.",
    "Sea D el indicador de incumplimiento. La pérdida es D × EAD × LGD. Su esperanza es PD × E(EAD × LGD dado D = 1). Con parámetros fijos por operación usamos EL = EAD × PD × LGD. La tasa EL/EAD se expresa en tanto por uno.",
    "La esperanza de la suma es la suma de esperanzas incluso si los impagos están correlacionados. La dependencia importa al estimar la dispersión y las pérdidas de cola. Imagina cien préstamos cuyos clientes trabajan para el mismo empleador.",
    "Con pesos de EAD, la media de PD × LGD es el producto de sus medias más la covarianza ponderada. Si las peores garantías se concentran en los riesgos más altos, multiplicar promedios infravalora el resultado. Con cifras publicadas hay además redondeos y posibles diferencias de ponderación.",
    "Una pérdida media simplificada a un año no basta para calcular provisiones contables ni requerimientos de capital. Para una exposición que ya ha incumplido interesa la recuperación futura condicionada a ese estado."
  ],
  caso:"Crédito residencial con PD entre el 2,5 % y el 10 %",
  pasos:[["Datos","Santander, Pilar 3 de 2025, CR6. EAD de 12.721 M€, PD media del 4,09 % y LGD media del 14,04 %."],
    ["Producto","12.721 × 0,0409 × 0,1404 ≈ 73,05 M€. La pérdida publicada para esa banda es 82 M€. La diferencia ronda 8,95 M€."],
    ["Decisión","Al duplicar la PD media se obtienen 146,10 M€. Evalúa el incremento restando el cálculo inicial de 73,05 M€. Restar los 82 M€ publicados mezclaría dos métodos."]],
  aplicacion:["Informe para el comité de crédito",
    ["Carteras","Compara garantía residencial, crédito renovable cualificado y otro minorista en la misma banda de PD. La banda común deja margen para que las PD medias difieran."],
    ["Concentración","Ordena primero por importe de pérdida y después por pérdida por millón expuesto. El orden puede cambiar si la intensidad de pérdida compensa el tamaño."],
    ["Control","Al sumar el cuadro CR6 utiliza o bien las bandas principales o bien sus desgloses. El laboratorio conserva siete bandas principales por cartera y excluye las exposiciones ya en impago."]],
  casos:tres.map(g=>{
    const [a,p,l]=carteras[g][5],[fin,dif]=ejemplos[0].calcular(g,2);
    return caso(segmentos[g],"En la banda 2,5–10 % de CR6, la EAD es "+fmt(a,0)+" M€, la PD es "+fmt(p)+" % y la LGD "+fmt(l)+" %. Duplica la PD manteniendo exposición y severidad. Halla la nueva pérdida esperada y su aumento frente al producto inicial.",
      [["Pérdida final (M€)",fin,"Usa las dos tasas en tanto por uno."],["Incremento (M€)",dif,"Descuenta la pérdida calculada con la PD inicial."]],
      "La EAD ya incorpora la conversión de los compromisos.",
      "Con PD del "+fmt(2*p)+" % resulta "+fmt(a,0)+" × "+fmt(2*p/100,4)+" × "+fmt(l/100,4)+" ≈ "+fmt(fin)+" M€.",
      "El aumento es "+fmt(dif)+" M€. La pérdida se duplica porque la PD queda por debajo del 100 %.");
  }),
  proyecto:sim(0,"Santander, CR6 de 2025. Banda de PD inicial del 2,5 % a menos del 10 %.","Multiplicador de PD","veces",["Pérdida esperada (M€)","Incremento (M€)"],g=>{
    const [a,p,l]=carteras[g][5];
    return {caso:segmentos[g],texto:"EAD de "+fmt(a,0)+" M€, PD inicial del "+fmt(p)+" % y LGD del "+fmt(l)+" %.",
      interpretar:x=>"La PD pasa al "+fmt(x*p)+" %. Por millón expuesto se perderían en promedio "+fmt(x*p*l*100)+" €."};
  }),
  errores:[["Usar la tasa de morosidad como PD","El saldo moroso incluye impagos de cosechas anteriores. La PD mide nuevas entradas para una población y plazo dados."],["Restar el valor nominal de la garantía","Importan su precio realizable, los costes y el plazo de ejecución."]],
  puente:"En 8.01 estudia qué parte del margen de intermediación quedaría tras cubrir la pérdida media. Añade después financiación, costes operativos y remuneración del capital.",
  preguntas:[["¿Cómo entra el saldo no dispuesto?","Se multiplica por un factor de conversión antes de sumarlo al dispuesto."],["¿Qué mide la severidad?","La fracción que se pierde si hay impago."],["¿Por qué puede fallar el producto de medias?","El producto ignora la covarianza entre PD y LGD dentro del tramo."],["¿Qué modifica la dependencia entre impagos?","La distribución conjunta de pérdidas y su cola, aun manteniendo las pérdidas marginales medias."]],
  test:[
    ["Con 60 dispuestos, 40 disponibles y CCF del 25 %, la EAD es…",2,"100|Convierte todo el límite.","60|Ignora el uso futuro.","70|Se añaden diez unidades.","25|Confunde un porcentaje con un saldo."],
    ["Con EAD de 1 M€, PD del 2 % y LGD del 40 %, la pérdida media es…",0,"8.000 €|Un millón por 0,02 por 0,4.","20.000 €|Falta la severidad.","400.000 €|Es la pérdida condicionada.","800 €|Revisa los decimales."],
    ["Si recuperas en valor actual 75 de una deuda de 100 sin otros costes, la LGD es…",1,"75 %|Es la recuperación.","25 %|Se pierde una cuarta parte.","100 %|Se ha recuperado una parte.","0 %|Queda una pérdida."],
    ["Dos carteras tienen igual EL. ¿Qué puede distinguir su cola?",3,"Cambiar euros por miles|Solo cambia la escala.","Reordenar registros|La exposición permanece.","Renombrar el tramo|Es una etiqueta.","Compartir un deudor dominante|Concentra las pérdidas en un mismo evento."]
  ],fuentes:[cr6,basilea]
});

const estructura=tema({
  titulo:"Modelo de Merton y distancia al impago",
  nucleo:"¿Cómo cambia el riesgo de un acreedor cuando los activos de la empresa se vuelven más volátiles?",
  requiere:"8.09 Black-Scholes · 26.06 Valoración neutral al riesgo",
  texto:[
    "Supón una empresa sin dividendos con activos de valor de mercado V y una única deuda de nominal B pagadera en T. Los accionistas reciben max(V_T − B, 0). Los acreedores cobran min(V_T, B). La responsabilidad limitada convierte el patrimonio en una opción de compra sobre los activos.",
    "El impago ocurre al vencimiento si V_T < B. Una caída temporal seguida de recuperación puede dejar intacto el pago final. Un contrato con garantías que se ejecutan antes del vencimiento exigiría una barrera o un modelo de primer paso.",
    "En la práctica V y la volatilidad de los activos no suelen observarse. Si cotiza el patrimonio, su valor y volatilidad aportan dos ecuaciones. Sustituir la volatilidad de los activos por la de la acción confunde el negocio con su apalancamiento."
  ],
  modelo:["Dos probabilidades para el mismo umbral","Separar una probabilidad física del peso que recibe el impago en valoración.",
    "Con movimiento browniano geométrico, log(V_T/V) = (μ − σ²/2)T + σ√T Z, con Z normal estándar. La distancia al impago DD = [log(V/B) + (μ − σ²/2)T] / (σ√T) mide cuántas desviaciones separan la media del logaritmo futuro y el umbral.",
    "La probabilidad física del modelo es Φ(−DD). Para valorar en un mercado sin arbitraje sustituye μ por el tipo continuo libre de riesgo r y llama d₂ al resultado. Φ(−d₂) es la probabilidad neutral al riesgo. Con μ mayor que r, esta última supera la física.",
    "Con d₁ = d₂ + σ√T, el patrimonio vale E = VΦ(d₁) − B exp(−rT)Φ(d₂). La deuda vale V − E. Si observas E y σ_E, la condición σ_E E = Φ(d₁)σV permite buscar numéricamente V y σ junto a la ecuación de precio.",
    "En el taller se da una escala contable a una empresa hipotética. No se calibra una probabilidad de mercado de la empresa que aporta el balance. Los pasivos contables también incluyen partidas distintas de una deuda cupón cero."
  ],
  caso:"Un balance convertido en una opción",
  pasos:[["Escala","NIKE, 31 de mayo de 2025. Activo contable de 36.579 MUSD y patrimonio de 13.213 MUSD. En el caso se aproxima V por el activo y B por los 23.366 MUSD de pasivo total."],
    ["Cálculo","Con T = 1, μ = 6 %, r = 3 % y σ = 30 %, DD = [ln(36.579/23.366) + 0,06 − 0,045]/0,30 ≈ 1,544. Al sustituir μ por r se obtiene d₂ ≈ 1,444."],
    ["Lectura","La cola física es 6,13 % y la de valoración 7,44 %. Son consecuencias de las hipótesis impuestas sobre un balance simplificado."]],
  aplicacion:["Examinar un cambio de apalancamiento",
    ["Escenario","Reduce V un 10 % o un 25 % sin alterar B. La distancia cae incluso antes de aumentar la volatilidad."],
    ["Acreedor","Con V fijo, mayor volatilidad eleva el valor de la opción del accionista y reduce el valor de la deuda. Calcula el cambio en V − E al mover el control."],
    ["Validación","Para estudiar una empresa real busca la estructura de vencimientos, el precio de sus acciones, su volatilidad y pagos a los accionistas. Contrasta las predicciones físicas con impagos observados fuera de muestra."]],
  casos:tres.map(g=>{
    const d=merton(30,choques[g]);
    return caso("Caída de activos del "+choques[g]+" %","V inicial de 36.579 MUSD y B de 23.366 MUSD. Reduce V un "+choques[g]+" %. Usa un año, deriva física del 6 %, tipo continuo del 3 % y volatilidad del 30 %. Calcula DD y d₂.",
      [["Distancia física",d.dd,"Usa logaritmo natural y resta la mitad de la varianza a la deriva."],["d₂ de valoración",d.dd-.1,"Sustituye la deriva por el tipo libre de riesgo."]],
      "La caída afecta al numerador del cociente V/B antes de tomar logaritmos.",
      "V = "+fmt(d.v)+" MUSD. DD = [ln(V/23.366) + 0,015]/0,30 ≈ "+fmt(d.dd,5)+".",
      "d₂ = DD − 0,03/0,30 ≈ "+fmt(d.dd-.1,5)+". Las dos probabilidades se obtienen en el simulador.");
  }),
  proyecto:sim(1,"Escala de NIKE a mayo de 2025. Hipótesis a un año, deriva física del 6 % y tipo del 3 %.","Volatilidad de activos","%",["PD física (%)","PD de valoración (%)","Distancia física","Patrimonio (MUSD)"],g=>({
    caso:"Caída del "+choques[g]+" %",texto:"Mantén una deuda única de 23.366 MUSD. Reduce el activo inicial un "+choques[g]+" %.",
    interpretar:x=>{const f=merton(x,choques[g]);return "Con estos supuestos la deuda vale "+fmt(f.v-f.equity)+" MUSD. La diferencia entre ambas probabilidades es de "+fmt(f.q-f.p)+" puntos.";}})),
  errores:[["Leer Φ(d₂) como probabilidad de impago","El impago corresponde a la cola inferior Φ(−d₂)."],["Equiparar pasivo a deuda con fecha única","Es una simplificación que altera fechas, prioridades y recuperaciones."]],
  puente:"En 8.09 calcula la delta de una opción de compra. Aquí es Φ(d₁) y traduce un pequeño cambio del valor de los activos al patrimonio.",
  preguntas:[["¿Cuándo se comprueba la insolvencia en el modelo básico?","Al vencimiento de la deuda."],["¿Qué deriva se usa al valorar?","El tipo continuo libre de riesgo si los activos no distribuyen pagos."],["¿Qué representa DD?","La distancia estandarizada entre el logaritmo esperado de los activos al vencimiento y el logaritmo del nominal."],["¿Cómo recuperarías el valor de la deuda?","Restaría el valor de la opción del accionista al valor de los activos."]],
  test:[
    ["Al vencimiento V vale 90 y B vale 110. El accionista recibe…",1,"−20|La responsabilidad es limitada.","0|La opción vence fuera del dinero.","20|Es el déficit.","90|Lo recibe el acreedor."],
    ["Si DD = 0, la probabilidad física de impago es…",3,"0 %|La distancia nula sitúa el umbral en el centro.","100 %|También existe una cola superior.","25 %|La normal es simétrica.","50 %|Φ(0) = 0,5."],
    ["Con μ = 6 %, r = 3 %, σ = 30 % y T = 1, DD − d₂ vale…",0,"0,10|Es 0,03/0,30.","0,03|Falta estandarizar.","−0,10|Se invirtieron las derivas.","0,30|Es la volatilidad."],
    ["¿Qué representa el patrimonio en este modelo?",2,"Un bono seguro|Su pago es residual.","Una opción de venta|El valor aumenta al subir los activos.","Una opción de compra|Recibe el exceso sobre B si es positivo.","Un depósito|No promete una devolución fija."]
  ],fuentes:[nike,["FMI · Distancia al impago","https://www.elibrary.imf.org/display/book/9781484368589/ch021.xml","Revisa el paso desde los precios del patrimonio hasta una medida de riesgo estructural."]]
});
const liquidez=tema({
  titulo:"Liquidez bancaria, cobertura a 30 días y financiación estable",
  nucleo:"Una entidad con patrimonio positivo puede quedarse sin medios de pago. ¿Qué recursos podría movilizar si no se renueva la financiación?",
  requiere:"8.01 Intermediación financiera · 7.08 Gestión del circulante",
  texto:[
    "Un banco transforma plazos al financiar préstamos largos con depósitos y deuda más corta. Aunque cobre íntegramente sus préstamos al vencimiento, puede tener que pagar antes a sus depositantes. Vender deprisa una cartera poco negociada puede convertir un problema de liquidez en una pérdida patrimonial.",
    "Los activos líquidos de alta calidad (HQLA) deben poder movilizarse. El efectivo restringido, las garantías comprometidas y las diferencias de moneda limitan la caja realmente disponible. La cobertura agregada puede ocultar un déficit en una filial.",
    "La ratio de cobertura de liquidez (LCR) examina treinta días de tensión. La ratio de financiación estable neta (NSFR) estudia la estructura de financiación a un año. Ninguna sustituye un calendario diario de cobros y pagos."
  ],
  modelo:["Dos horizontes y un límite a las entradas","Reconstruir una cobertura aproximada e identificar el punto de agotamiento.",
    "Con salidas ponderadas S y entradas ponderadas I, aplicamos la regla general de Basilea. Las salidas netas N son S − min(I, 0,75S). El LCR en porcentaje es 100 × HQLA/N. La limitación de entradas exige cubrir al menos una cuarta parte de las salidas con activos líquidos.",
    "Si S = 200 e I = 190 solo se reconocen 150 de entradas. Con 45 de activos líquidos se cubre el 90 % de las salidas netas de 50. Una entrada adicional no mejora la ratio mientras siga operando el tope.",
    "Sin tope activo y con HQLA e I fijos, la frontera de cobertura plena cumple S = HQLA + I. Comprueba siempre que I ≤ 0,75S en el punto calculado. Si el tope sigue activo en la frontera, S = 4 × HQLA.",
    "La NSFR divide financiación estable disponible (ASF) entre financiación estable requerida (RSF). Con los pesos ya aplicados, compara ambas masas. Para decidir una emisión a plazo estudiarías además coste, calendario, divisa y concentración de vencimientos."
  ],
  caso:"¿Por qué no cuadra exactamente la ratio publicada?",
  pasos:[["Fuente","KM1 de diciembre de 2025 informa de 299.005 M€ de HQLA medios, 281.191 M€ de salidas ponderadas y 77.400 M€ de entradas."],
    ["Cálculo","La resta da 203.791 M€, un millón menos que los 203.792 publicados como neto ajustado. El cociente de 299.005 entre 203.791 da una cobertura aproximada del "+fmt(100*299005/203791)+" %."],
    ["Lectura","El LCR comunicado del 147 % es una media de doce ratios. El cociente de magnitudes medias pondera de otra manera los meses. Mantén identificada la diferencia de un millón y documenta qué denominador eliges."]],
  aplicacion:["Preparar el plan de financiación",
    ["Estructura","KM1 publica ASF de 1.217.021 M€ y RSF de 968.518 M€. La NSFR calculada es "+fmt(100*1217021/968518)+" %, compatible con el 126 % redondeado."],
    ["Tensión","Aplica un recorte adicional al colchón ya ponderado. Mide cuánto pueden aumentar las salidas antes de que el margen HQLA − N sea negativo."],
    ["Decisión","Compara obtener financiación estable con vender activos. La primera puede mejorar el perfil de vencimientos a cambio de intereses. La segunda puede cristalizar pérdidas y reducir el capital."]],
  casos:tres.map(g=>{
    const [c,m]=ejemplos[2].calcular(g,20);
    return caso("Recorte del "+descuentos[g]+" %","Partimos de 299.005 M€ líquidos, 281.191 de salidas y 77.400 de entradas. Recorta los líquidos un "+descuentos[g]+" % y aumenta las salidas un 20 %. Mantén las entradas y aplica el tope general del 75 %. Calcula la cobertura y el margen con signo.",
      [["Cobertura (%)",c,"Divide los activos disponibles tras el recorte por el neto y multiplica por cien."],["Margen (M€)",m,"Resta del colchón disponible las salidas netas."]],
      "Aplica el 20 % a las salidas brutas antes de restar las entradas.",
      "Las salidas brutas ascienden a 337.429,20. Las entradas quedan por debajo del tope y el neto es 260.029,20 M€.",
      "Quedan "+fmt(299005*(1-descuentos[g]/100))+" M€ líquidos. La cobertura es "+fmt(c)+" % y el margen "+fmt(m)+" M€.");
  }),
  proyecto:sim(2,"KM1 de diciembre de 2025. El recorte es una hipótesis adicional sobre los activos líquidos publicados.","Aumento de salidas","%",["Cobertura aproximada (%)","Margen de liquidez (M€)"],g=>({
    caso:"Recorte del "+descuentos[g]+" %",texto:"Mantén las entradas en 77.400 M€. Comprueba qué sucede al crecer las salidas.",
    interpretar:x=>{const m=ejemplos[2].calcular(g,x)[1];return (m>=0?"Sobran ":"Faltan ")+fmt(Math.abs(m))+" M€ respecto a la cobertura de referencia. El aumento límite de las salidas es "+fmt(100*((299005*(1-descuentos[g]/100)+77400)/281191-1))+" %.";}})),
  errores:[["Contar todas las entradas","Cuando opera el tope, el neto no puede caer por debajo del 25 % de las salidas en este modelo."],["Confundir liquidez con rentabilidad","La rentabilidad anual oculta desfases de fechas y restricciones de movilización."]],
  puente:"En 7.08 ordena las facturas por vencimiento. Un saldo de caja positivo al final de mes puede ocultar un descubierto transitorio si las nóminas vencen antes que los cobros.",
  preguntas:[["¿Qué plazo cubre el LCR?","Treinta días naturales de tensión."],["¿Cómo entra el plazo en la NSFR?","Las fuentes y necesidades se ponderan según su estabilidad y liquidez en un horizonte de un año."],["¿Por qué desagregar por moneda?","La conversión inmediata puede encarecerse o dejar de estar disponible."],["¿Qué limita la venta de activos?","Los gravámenes existentes, la profundidad de mercado y las pérdidas al realizar el precio."]],
  test:[
    ["Con salidas de 100 y entradas de 90 bajo el tope general, el neto es…",3,"10|Olvida el límite.","75|Son las entradas reconocidas.","90|Son las entradas antes del tope.","25|Cien menos 75."],
    ["Con 120 líquidos y 80 de salidas netas, el LCR vale…",1,"40 %|Se ha restado.","150 %|120/80 multiplicado por cien.","66,67 %|Se ha invertido la ratio.","120 %|Falta dividir por el neto."],
    ["¿Qué compara la NSFR?",2,"Depósitos y beneficios|Mezcla saldo y flujo.","Caja e intereses|No mide financiación estructural.","Financiación estable disponible y requerida|Ambas se ponderan a un año.","Créditos dudosos y activos|Es una cuestión de calidad crediticia."],
    ["Si las entradas ya alcanzan el tope y aumentan con salidas fijas…",0,"El LCR del caso queda igual|Las entradas adicionales no se reconocen.","El LCR se duplica|El numerador no cambia.","La NSFR debe caer|Faltan datos de plazos.","El neto pasa a cero|Lo impide el límite."]
  ],fuentes:[km1,cobertura,["Basilea · NSFR","https://www.bis.org/publications/fsi-paper-14-basel-iii-liquidity-monitoring-tools.pdf#page=8","Compara los horizontes de cobertura y la función de las ponderaciones de financiación."]]
});

const resistencia=tema({
  titulo:"Pruebas de resistencia y escenarios inversos de solvencia",
  nucleo:"¿Cuánta pérdida adicional o cuánto crecimiento del riesgo bastaría para agotar un margen de capital?",
  requiere:"26.11 Pérdida esperada · 26.13 Liquidez bancaria",
  texto:[
    "Una prueba de resistencia empieza con una fecha, un perímetro y un escenario adverso coherente. Una recesión puede reducir ingresos, elevar impagos, depreciar garantías y aumentar el peso de determinadas exposiciones. El ejercicio pregunta qué ocurriría bajo esos supuestos sin asignarles una probabilidad.",
    "El capital ordinario de nivel 1 (CET1) es una medida prudencial. Los activos ponderados por riesgo (APR) traducen exposiciones de distinta naturaleza en un denominador común. La ratio puede caer incluso con capital constante si crecen las ponderaciones.",
    "Una prueba inversa fija primero el resultado que se quiere evitar. En este curso elegimos una meta hipotética del 12 %. El objetivo pedagógico es localizar combinaciones de pérdidas y APR que la agoten. Los requisitos efectivos de una entidad requieren un análisis específico."
  ],
  modelo:["El puente entre pérdidas y capital","Separar el deterioro del numerador del aumento del denominador y resolver un umbral inverso.",
    "En un puente simplificado, K₁ = K₀ − L y A₁ = A₀(1 + g). L representa el impacto adicional neto que llega a CET1 y g es el crecimiento de APR. Un modelo más completo incorporaría margen, gastos, provisiones, impuestos, dividendos y deducciones prudenciales.",
    "Para una meta u expresada como fracción, el margen final M = K₁ − uA₁. Un valor negativo exige −M de capital nuevo con APR fijos. Si se ajusta solo el denominador, la reducción requerida es −M/u. El valor nominal de préstamos que habría que vender dependería de su ponderación.",
    "La pérdida máxima compatible es L* = K₀ − uA₀(1 + g). El crecimiento máximo compatible g* = (K₀ − L)/(uA₀) − 1. Un límite negativo exige reducir el riesgo o aportar capital incluso con crecimiento cero.",
    "Para atribuir la caída de la ratio cambia primero K manteniendo A₀ y después sustituye A₀ por A₁. Los dos efectos suman el cambio exacto. Invertir el orden altera el reparto del término de interacción. Un punto porcentual son cien puntos básicos."
  ],
  caso:"¿Cuánto capital absorbería una tensión de crédito?",
  pasos:[["Ancla","KM1 de diciembre de 2025. CET1 inicial de 84.739 M€ y APR de 629.430 M€. Ratio inicial del 13,46 %."],
    ["Choque","Supón un impacto adicional de 4.000 M€ y un aumento del 10 % en APR. Quedan 80.739 M€ sobre 692.373 M€. La ratio cae al 11,66 % y el margen es 80.739 − 0,12 × 692.373 = −2.345,76 M€."],
    ["Respuesta","Con APR fijos harían falta 2.345,76 M€ de CET1. Con capital fijo se requerirían 19.548 M€ menos de APR. Compara los costes y el efecto sobre la oferta de crédito."]],
  aplicacion:["Defender una medida de gestión",
    ["Prueba europea","En 2025 la EBA publicó una caída agregada de 370 puntos básicos en su escenario adverso a tres años. La población, el plazo y la metodología difieren del ejercicio parcial del curso."],
    ["Canal de crédito","En el laboratorio el incremento proviene de deteriorar 21 bandas. Se supone absorbida la pérdida inicial. Restar además la pérdida completa del escenario duplicaría el impacto de la base."],
    ["Canal de liquidez","Busca un escenario que incumpla solo la meta de capital y otro que incumpla únicamente la de liquidez. Explica por qué disponer de efectivo prestado puede resolver un pago sin aumentar el patrimonio."]],
  casos:tres.map(g=>{
    const [r,m]=ejemplos[3].calcular(g,10);
    return caso("Impacto de "+fmt(g*4000,0)+" M€","Con capital de 84.739 M€ y APR de 629.430 M€, el impacto neto reduce el capital en "+fmt(g*4000,0)+" M€. Aumenta los APR un 10 %. Halla la ratio CET1 final y el margen con signo sobre la meta del 12 %.",
      [["CET1 (%)",r,"Divide capital final por APR finales y multiplica por cien."],["Margen sobre la meta (M€)",m,"Resta el 12 % de los APR finales al capital final."]],
      "El margen monetario admite valores negativos. Evita redondear la ratio antes de calcularlo.",
      "El capital baja o se mantiene en "+fmt(84739-g*4000,0)+" M€ y los APR ascienden a 692.373 M€. Ratio ≈ "+fmt(r)+" %.",
      "La meta equivale a 83.084,76 M€. El margen es "+fmt(m)+" M€.");
  }),
  proyecto:sim(3,"Elige un impacto neto hipotético sobre el capital consolidado de KM1. La meta del ejercicio es el 12 %.","Crecimiento de APR","%",["CET1 (%)","Margen de capital (M€)"],g=>({
    caso:fmt(g*4000,0)+" M€ de impacto",texto:"El CET1 final queda en "+fmt(84739-4000*g,0)+" M€. Aísla ahora el denominador.",
    interpretar:x=>"El aumento máximo de APR compatible con el objetivo es "+fmt(100*((84739-g*4000)/(.12*629430)-1))+" %. "+(ejemplos[3].calcular(g,x)[1]<0?"Esta combinación exige una medida correctora.":"La ratio alcanza la meta.")})),
  errores:[["Convertir el escenario en previsión","La prueba determina consecuencias condicionales. Una previsión necesita además probabilidades y un modelo de evolución."],["Sumar liquidez sobrante al CET1","Poder pagar y tener capacidad de absorber pérdidas son restricciones diferentes."]],
  puente:"En 7.06 compara una ampliación de capital con vender activos y amortizar deuda. Discute la dilución y el riesgo de vender con descuento.",
  preguntas:[["¿Puede bajar la ratio sin pérdidas?","Sí, si suben los APR mientras el capital permanece constante."],["¿Qué determina el test inverso?","La frontera de combinaciones que llevan al resultado límite."],["¿Qué supone el impacto uno a uno?","Cada euro de pérdida adicional se resta del CET1 sin compensaciones."],["¿Cómo expresarías una caída de 13 a 11,5 %?","Una disminución de 1,5 puntos porcentuales o 150 puntos básicos."]],
  test:[
    ["Con K = 120 y APR = 1.000, si los APR suben a 1.200 y K no cambia, la ratio pasa a…",0,"10 %|120 entre 1.200.","12 %|Conserva el denominador anterior.","14,4 %|Multiplica la ratio por el crecimiento.","20 %|Es el crecimiento de los APR."],
    ["Con capital 130, APR 1.000 y objetivo 12 %, ¿qué pérdida agota el margen?",2,"120|Es el capital objetivo.","13|Confunde ratio e importe.","10|130 menos 120.","0|Hay margen positivo."],
    ["Si faltan 6 de capital y la meta es el 12 %, con capital fijo necesitas reducir los APR en…",1,"6|El efecto sobre la meta sería 0,72.","50|El 12 % de 50 equivale a 6.","72|Revisa la división.","0,72|Se multiplicó en vez de dividir."],
    ["Una prueba inversa comienza eligiendo…",3,"La frecuencia exacta de crisis|Puede desconocerse.","El beneficio más probable|Eso sería una previsión central.","La cotización futura|No es necesaria aquí.","Un resultado límite|Se buscan los choques que lo alcanzarían."]
  ],fuentes:[km1,eba]
});

export default [credito,estructura,liquidez,resistencia];
