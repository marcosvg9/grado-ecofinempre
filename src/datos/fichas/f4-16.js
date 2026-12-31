import {operacion,admision,programaCadena} from "../../avanzado/operaciones.js";

export default operacion("4.16",{
  requiere:"4.15 Inferencia bayesiana · 4.09 Procesos temporales",
  texto:["Si solo hay dos hipótesis, normalizar sus probabilidades es fácil. Aprovecha este caso para auditar un algoritmo que también puede recorrer espacios donde enumerar todas las alternativas sería prohibitivo.",
    "Construye una cadena que permanezca en el estado actual con probabilidad de propuesta 1/2 y proponga el contrario el resto del tiempo. Acepta el salto con probabilidad mínima entre uno y el cociente de densidades objetivo nueva y actual. Ante un rechazo vuelve a contar el estado actual.",
    "La masa estacionaria que fluye de un estado al otro es la mitad del menor de los dos pesos normalizados. Es idéntica en sentido inverso. Esta igualdad se llama balance detallado. La posibilidad de quedarse evita alternancias deterministas y ambos estados son accesibles con pesos positivos."],
  teoria:["De las visitas al error Monte Carlo","Para propuestas asimétricas multiplica el cociente de objetivos por q(actual | nueva)/q(nueva | actual). Con propuestas simétricas se cancela. Calcula en logaritmos para evitar productos de probabilidades diminutas.",
    "Una cadena correlacionada de N pasos tiene para una función concreta un tamaño efectivo aproximado N/(1 + 2Σρₖ). Estima el error de su media como desviación de la función dividida por la raíz del tamaño efectivo. Inspecciona trazas y compara cadenas desde orígenes distintos.",
    "Con dos candidatas w y u, igual probabilidad previa y un total de z solicitudes con y admisiones, la diferencia de log-verosimilitudes es D = y log(u/w) + (z−y) log((1−u)/(1−w)). La probabilidad de u es 1/(1+exp(−D)). Elevar la verosimilitud a x/100 transforma D en xD/100. Cambiar x cambia el objetivo."],
  ejemplo:["Un diagnóstico que puedes calcular a mano",["Pesos","Con pesos 1 y 3 el estado alto recibe 75 % de la masa."],["Transiciones","De bajo a alto se salta con probabilidad 1/2. En sentido contrario se propone con 1/2 y se acepta un tercio, por lo que se salta con 1/6."],["Comprueba","0,25 × 1/2 = 0,75 × 1/6. Si guardas solo los cambios, las visitas alternan y obtendrías erróneamente 50 %."]],
  base:["cadena","UCBAdmissions",admision,[["A",50,89,108,.75,.85],["B",50,17,25,.6,.8],["C",50,202,593,.30,.38]]],
  practica:["Auditar una cadena de dos estados","Cada fila plantea dos probabilidades candidatas w < u. Calcula la masa posterior de la candidata alta en porcentaje, primero con toda la evidencia y luego con el exponente indicado. Los programas añaden la frecuencia de 20.000 pasos retenidos tras descartar 1.000 iniciales.","¿Por qué difieren las frecuencias simuladas en R y Python?","Los generadores aleatorios difieren. Contrasta cada frecuencia con el segundo valor exacto y repite con otras semillas. La tasa de admisión y la probabilidad de una hipótesis son cantidades distintas."],
  cuenta:["Potencia (%)|Admitidas|Solicitudes|Candidata baja|Candidata alta","Masa original (%)|Masa modificada (%)","exacta|modificada",(x,y,z,w,u)=>{const d=y*Math.log(u/w)+(z-y)*Math.log((1-u)/(1-w));return [100/(1+Math.exp(-d)),100/(1+Math.exp(-d*x/100))];}],
  expresiones:["100 / (1 + exp(−D)) con D = y log(u/w) + (z−y) log((1−u)/(1−w))","100 / (1 + exp(−D × x / 100))"],
  replica:programaCadena,
  control:["Potencia de la verosimilitud","%",0,100,(a,b,x)=>x===0?"Quedan dos pesos iguales. La muestra deja de influir.":x===100?"Recuperas el objetivo original. Compara con una cadena simulada.":"Reducir el exponente acerca las masas al 50 %. Las frecuencias estiman ahora otro objetivo."],
  experimento:"Prueba los dos extremos. La curva representa el valor exacto, no una realización aleatoria.",
  informe:["En A un analista comunica 67 % como probabilidad de la hipótesis alta con evidencia completa. ¿Lo aceptarías?","El 67,19 % corresponde a potencia 50 %. Con toda la evidencia se obtiene 80,75 %. Aumentar el número de pasos con potencia incorrecta solo afina la respuesta a otra pregunta."],
  fallos:["Descartar repeticiones|El tiempo de residencia es parte de la medida objetivo.","Juzgar por la aceptación|Una tasa alta puede acompañar saltos demasiado cortos y escasa exploración."],
  puente:"Al simular pérdidas de cartera, estima el tamaño efectivo de las visitas a la cola. El tamaño efectivo de la media puede exagerar la precisión de un evento raro.",
  dialogo:["¿Por qué basta conocer pesos relativos?|La constante común se cancela en el cociente.","¿Qué hace un rechazo?|Repite el estado previo en la trayectoria.","¿Qué garantiza descartar mil pasos?|Por sí solo nada. Es una elección que debe contrastarse.","¿Qué significa un tamaño efectivo pequeño?|La precisión equivale a la de pocas extracciones independientes."],
  examen:[
    ["Con propuesta simétrica y cociente 0,4 se acepta con probabilidad…",0,"0,4|Es inferior a uno.","1|Solo si el cociente alcanza uno.","0,6|Es el rechazo.","2,5|Invierte el cociente."],
    ["Si el factor de autocorrelación es 4 y N = 800, el tamaño efectivo vale…",2,"3.200|Multiplica el factor.","400|Usa su raíz.","200|Divide N entre cuatro.","800|Ignora la dependencia."],
    ["Con potencia cero y dos hipótesis equiprobables queda…",3,"La máxima verosimilitud|La evidencia no pesa.","Una sola hipótesis|Ambas mantienen masa.","La media empírica|Depende de datos.","50 % en cada una|Se recupera la previa."],
    ["Para pasar de error Monte Carlo 2 a 1 manteniendo la varianza, hace falta…",1,"Duplicar el tamaño efectivo|Solo divide por raíz de dos.","Cuadruplicarlo|El error cae con la raíz del tamaño.","Reducirlo a la mitad|Empeora el error.","Quitar los rechazos|Distorsiona el objetivo."]
  ]
});
