import {tema} from "./temaAplicado.js";
import {practica} from "./practica360.js";
import {fmt} from "./comun.js";
import {aeat,ocde,cuotas,margen,replicaFiscal} from "./fiscalidad.js";

const base=[0,0,0,22000,60];
const supuestos="Madrid 2024. Persona de 40 años, sin cargas familiares, ahorro ni deducciones. La base general positiva ya está lista para gravarse. Los incrementos del mínimo y la prestación son supuestos didácticos.";
export const micro=tema({
  titulo:"Microsimulación de una reforma del IRPF",
  nucleo:"Dos poblaciones con idéntica base media pueden pagar cuotas distintas si atraviesan umbrales de la tarifa.",
  requiere:"17.03 IRPF II",
  texto:["Elige la unidad antes de simular. La estadística de la AEAT para Madrid cuenta declaraciones individuales y conjuntas. En 2024 hay 3.992.431 liquidaciones y 3.735.725 con la partida 500. Usar la primera cifra como denominador cambia el perfil representativo.",
    "La celda de 21 a 30 mil euros agrupa por rendimientos e imputaciones. Su base liquidable general media sale de dividir 18.045.510.416 € entre 744.059 liquidaciones. Un mismo nivel de rendimientos admite bases diferentes.",
    "Construye un escenario de referencia y cambia una regla a la vez. Mantén fijos los pesos, las bases y las circunstancias familiares. Mide después el saldo conjunto y separa el peso de quienes pagan más del importe adicional que aportan."],
  modelo:["Una tarifa por partes y dos mínimos","Calcular ambas cuotas y medir el sesgo que introduce representar un grupo por su media.",
    supuestos,"En cada escala busca el último umbral u que no supera la base b. Calcula F(b) = cuota acumulada en u + tipo × (b − u). Resta F(mínimo limitado a b). Aplica la operación por separado al Estado y Madrid. Los mínimos de referencia son 5.550 y 5.956,65 €.",
    "Si una reforma eleva un punto el último tipo madrileño, añade 0,01 × máx(0, b − 57.320,40). Para subir el mínimo en 500 € recalcula su cuota. Una base de 6.000 € solo aprovecha 43,35 € del incremento.",
    "En un tramo lineal, gravar la media reproduce la media de cuotas. Una tarifa convexa puede dar una media de cuotas mayor al cruzar un umbral. El sesgo del cambio entre dos tarifas depende de ambas curvaturas."],
  caso:"Base de 24.000 € en Madrid",
  pasos:[["Estado","2.112,75 + 0,15 × 3.800 − 0,095 × 5.550 = 2.155,50 €."],
    ["Madrid","1.739,53 + 0,128 × (24.000 − 19.004,63) − 0,085 × 5.956,65 = 1.872,62 € redondeados."],
    ["Reforma","La suma inicial es 4.028,12 €. Subir 500 € el mínimo autonómico ahorra 42,50 €. La base sigue en el mismo tramo."]],
  aplicacion:["Informe presupuestario",
    ["Pondera","Divide cada peso en dos y desplaza la base media positiva un 20 % en cada dirección. Comprueba que se conserva su masa antes de gravarla."],
    ["Descompón","Calcula el cambio por perfil y multiplica por el número de liquidaciones que representa. Divide entre un millón para expresar el saldo en M€."],
    ["Contrasta","Repite con dispersión cero y 40 %. La diferencia cuantifica la sensibilidad al supuesto de distribución. Para inferir el efecto real harían falta bases sujetas y circunstancias individuales."]],
  ...practica("17.11",[0,500,1000].map((m,i)=>{
    const inicio=[24,6,40][i],b=1000*inicio;
    const texto="Incremento del mínimo madrileño de "+m+" €. El mínimo estatal se mantiene.";
    const claves=["2.112,75 + 15 % del exceso sobre 20.200 y 1.739,53 + 12,8 % del exceso sobre 19.004,63",
      "9,5 % estatal y 8,5 % autonómico desde cero","4.362,75 + 18,5 % del exceso sobre 35.200 y 3.841,42 + 17,4 % del exceso sobre 35.425,68"][i];
    return {caso:"Mínimo +"+m+" €",inicio,min:5,max:90,control:"Base general",unidad:"mil €",texto,
      enunciado:texto+" Base de "+fmt(b,0)+" €. Antes de mínimos aplica "+claves+". Calcula ambas cuotas tras aplicar a los mínimos utilizables (5.550 € estatal y 5.956,65 € autonómico antes del cambio) el 9,5 % y el 8,5 %, respectivamente.",
      etiquetas:["Estatal (€)","Autonómica (€)"],ayudas:["Resta el 9,5 % del mínimo estatal.","Aplica el 8,5 % al mínimo autonómico utilizable."],
      pista:"Limita cada mínimo por la base antes de aplicar la escala.",
      resolver:()=>"Resta 527,25 € en la parte estatal y el 8,5 % de "+fmt(Math.min(b,5956.65+m))+" € en Madrid.",
      calcular:x=>cuotas(x*1000,m),interpretar:x=>"El ahorro autonómico respecto al mínimo original es "+fmt(cuotas(x*1000)[1]-cuotas(x*1000,m)[1])+" €."};
  }),replicaFiscal(base,1),supuestos),
  errores:[["Restar el mínimo de la base al tipo superior","El mínimo se valora desde el origen de la tarifa. Descontarlo al marginal sobrevalora la rebaja cuando este supera al primer tipo."],
    ["Interpretar un perfil como un registro","La dispersión elegida es un escenario. Los datos agregados no identifican la proporción real que cruza cada umbral."]],
  puente:"En evaluación presupuestaria distingue el efecto mecánico de la respuesta de las bases y del calendario de cobros. Una menor cuota puede repercutir en retenciones y devoluciones de ejercicios distintos.",
  preguntas:[["¿Cómo mantienes constante la media de una celda?","Asignando la mitad del peso a cada base simétrica respecto de la media."],["¿Por qué aislar el tramo negativo?","Truncarlo a cero para simular evita aplicar tipos positivos a bases negativas, aunque se altera la suma original."],["¿Qué aporta el recargo a una base de 50.000 €?","Cero, porque no alcanza el último umbral autonómico."],["¿Cómo se traduce un ahorro medio en coste?","Se multiplica por el peso correspondiente, incluyendo las observaciones sin ahorro si entraron en la media."]],
  test:[["Con base suficiente, ¿cuánto ahorra subir 500 € el mínimo madrileño dentro del primer tramo?",1,"500 €|Es el cambio de mínimo.","42,50 €|Se valora al 8,5 %.","47,50 €|Usa el tipo estatal.","0 €|La cuota del mínimo sí cambia."],
    ["Con base de 67.320,40 €, un punto adicional sobre el exceso de 57.320,40 € aporta…",2,"673,20 €|Grava toda la base.","10 €|Un punto es una centésima.","100 €|Quedan 10.000 € sujetos al recargo.","573,20 €|El umbral queda fuera."],
    ["¿Qué identifica el importe de una celda dividido por sus liquidaciones?",0,"Su media|Se conoce el primer momento.","Su mediana|Requiere la distribución.","Su varianza|Falta el segundo momento.","Su máximo|El extremo no se observa."],
    ["¿Qué impone la simulación estática?",3,"Tipos idénticos|La regla cambia.","Un único tramo|Pueden existir varios.","Cuotas constantes|Son el resultado.","Bases fijas|Aísla la reforma mecánica."]],fuentes:aeat
});

export const efectivo=tema({
  titulo:"Tipos marginales efectivos y retirada de prestaciones",
  nucleo:"El incentivo económico de una mejora depende del impuesto adicional y de la ayuda que se pierde durante el recorrido.",
  requiere:"17.11 Microsimulación de una reforma del IRPF",
  texto:["Una persona se plantea ampliar su jornada. Para comparar alternativas mide el cambio de recursos, incluidos los complementos que dependen de la renta. El tipo medio sobre la situación de partida no responde a esa pregunta.",
    "Aquí una subida de base aumenta los recursos antes de impuesto euro por euro. Esta convención permite aislar dos reglas. En una aplicación salarial reconstruirías antes la base a partir del bruto e incluirías cotizaciones, gastos de trabajo y la unidad familiar.",
    "Distingue el margen intensivo, que compara dos niveles positivos de actividad, del extensivo, que compara aceptar un empleo con permanecer fuera. El segundo puede incluir costes fijos de transporte o cuidado."],
  modelo:["Presupuesto por tramos","Localizar el inicio y agotamiento de una ayuda y calcular el tipo medio sobre un incremento finito.",supuestos,
    "La ayuda exenta hipotética A(b) es el máximo entre cero y 2.400 − r × máx(0, b − 20.000). Para r positivo termina en 20.000 + 2.400/r. Con r = 0 se mantiene íntegra.",
    "Si D = b − T(b) + A(b), el marginal efectivo sobre h es 1 − [D(b+h) − D(b)]/h. Equivale a sumar impuesto adicional y pérdida de ayuda y dividir entre h. Aquí h = 1.000 €.",
    "En el interior de un tramo se suman los tipos locales activos. Si se atraviesa un umbral, pondera cada tipo por los euros recorridos en su segmento. Una discontinuidad de la ayuda exige sumar también el salto."],
  caso:"La última franja de una ayuda",
  pasos:[["Partida","Con retirada del 60 % desde 20.000 €, a 22.000 € quedan 1.200 € de ayuda."],
    ["Incremento","Al llegar a 23.000 €, se pierden 600 € y el impuesto aumenta en 150 + 128 = 278 €. De los 1.000 € se conservan 122 €."],
    ["Después","A partir de 24.000 € la ayuda se agota. Entre 24.000 y 25.000 € el marginal efectivo cae de 87,8 % a 27,8 %."]],
  aplicacion:["Rediseñar el complemento",
    ["Duración","Con retirada del 30 % el último euro se pierde al llegar a 28.000 €. Una retirada más lenta amplía el intervalo de perceptores."],
    ["Coste","Con la misma cuantía inicial y bases fijas cada beneficiario recibe al menos lo mismo al suavizar la retirada. La financiación requiere una distribución de potenciales beneficiarios."],
    ["Comportamiento","Compara después las horas efectivamente ofrecidas y los cambios de composición. El cálculo mecánico por sí solo no identifica una elasticidad."]],
  ...practica("17.12",[0,30,60].map((r,i)=>{
    const inicio=[22,27,24][i],texto="Retirada del "+r+" % sobre el exceso de 20.000 €. Ayuda inicial de 2.400 €.";
    return {caso:"Retirada "+r+" %",inicio,min:16,max:35,control:"Base de partida",unidad:"mil €",texto,
      enunciado:texto+" Pasa de "+inicio+" a "+(inicio+1)+" mil euros. Aplica 15 % estatal y 12,8 % autonómico a la subida.",
      etiquetas:["Marginal efectivo (%)","Ganancia (€)"],ayudas:["Suma el impuesto y la pérdida de ayuda en euros y divide entre diez.","Resta ambas cargas a 1.000 €."],
      pista:"La ayuda nunca baja de cero.",resolver:x=>"El impuesto sube 278 €. Se pierden "+fmt(margen(x*1000,r)[1])+" € adicionales de ayuda.",
      calcular:x=>margen(x*1000,r).slice(2),interpretar:x=>"La retirada absorbe "+fmt(margen(x*1000,r)[1])+" € de los siguientes 1.000 €."};
  }),replicaFiscal(base,2),supuestos),
  errores:[["Sumar siempre la retirada","Fuera de la franja decreciente no se pierde ayuda. Al cruzar un extremo cuenta solo la parte afectada."],["Confundir base y coste laboral","La cuña sobre el coste empresarial necesita otras cotizaciones y otro denominador."]],
  puente:"La oferta laboral responde a recursos disponibles y preferencias. Dos hogares con la misma tarifa pueden tener incentivos distintos por el diseño de prestaciones y los costes de cuidado.",
  preguntas:[["¿Qué significa un tipo superior al 100 %?","La pérdida de ayudas y el aumento del impuesto exceden la ganancia bruta en ese intervalo."],["¿Qué pierde una base de 23.500 € al subir 1.000 € con retirada del 60 %?","Solo quedaban 300 € de ayuda."],["¿Qué sucede con retirada cero?","La ayuda permanece en 2.400 € y el tipo efectivo coincide con el fiscal de intervalo."],["¿Qué falta para medir participación laboral?","Una alternativa sin empleo, sus prestaciones y los costes asociados a trabajar."]],
  test:[["Si quedan 350 € de una subida de 1.000 €, ¿cuál es el tipo efectivo?",2,"35 %|Es la fracción conservada.","350 %|Se están usando euros.","65 %|Se pierden 650 €.","0 %|Hay una pérdida parcial."],
    ["¿Dónde se agota la ayuda con retirada del 30 %?",0,"28.000 €|Se recorren 8.000 € desde el umbral.","24.000 €|Corresponde al 60 %.","20.000 €|Ahí empieza la retirada.","22.400 €|Exigiría retirada íntegra euro por euro."],
    ["Con 100 € de ayuda restante y retirada potencial de 300 €, se pierden…",3,"300 €|Ignora el límite.","200 €|Es el exceso teórico.","0 €|Aún quedaba ayuda.","100 €|La ayuda tiene suelo cero."],
    ["Al cruzar dos tramos continuos, ¿cómo combinar los tipos?",1,"Con el más alto|Exagera la carga.","Por euros en cada tramo|Reproduce la diferencia de cuotas.","Por personas|Aquí hay un solo perfil.","Por meses|El ejercicio usa bases anuales."]],fuentes:[ocde,...aeat.slice(1)]
});
