import {decision,ine} from "../../avanzado/decisiones.js";
import {CNTR} from "../coyuntura.js";

const filas=[2023,2024,2025].map(a=>{
  const q=CNTR.filter(d=>d.periodo.startsWith(String(a))).map(d=>d.volumen);
  return ["Cierre"+a,30,q[3],Number((q.reduce((s,v)=>s+v,0)/4).toFixed(6))];
});
export default decision("3.14",{
  requiere:"3.01 PIB y renta nacional · 1.07 Números índice",
  texto:[
    "Al cerrar diciembre, la economía ya tiene un punto de partida para el año siguiente. Si la actividad aceleró al final del año, mantener el último nivel durante doce meses puede producir una tasa anual positiva. Si cayó a final de año, incluso una recuperación trimestral puede dejar una media anual negativa.",
    "El **arrastre estadístico** responde a una pregunta condicional. ¿Qué crecimiento medio anual habría si los cuatro trimestres futuros repitiesen el nivel del último trimestre observado? Ese perfil plano es una referencia contable. Para pronosticar hace falta añadir una trayectoria y justificarla.",
    "Trabaja con la misma edición del índice de volumen encadenado del PIB ajustado de estacionalidad y calendario. La media de esos índices da una referencia anual comparable dentro de la serie. Para conciliar con la cifra anual publicada comprueba tratamiento del calendario, revisiones y redondeos."
  ],
  metodo:"Del perfil trimestral a la comparación de medias",
  modelo:[
    "Llama M a la media de los cuatro índices del año base y Q a su cuarto trimestre. El arrastre en tanto por uno es A = Q/M − 1. Un cambio común de año de referencia multiplica ambos niveles por la misma constante y se cancela.",
    "Para una tasa trimestral constante g, calcula F = [(1+g) + (1+g)² + (1+g)³ + (1+g)⁴]/4. El crecimiento anual G cumple 1+G = (1+A)F. Al desarrollar, G = A + (F−1) + A(F−1). Sumar tasas sin esa interacción introduce un error.",
    "Si las tasas varían, encadena cada trimestre a partir del anterior. Un aumento permanente en enero afecta a cuatro niveles. La misma subida en el último trimestre solo afecta a uno. La tasa interanual al cierre puede ser idéntica en ambas sendas.",
    "Durante el año, reemplaza las previsiones por observaciones y prolonga horizontalmente el último dato hasta diciembre. Con dos trimestres publicados el crecimiento adquirido vale (Q₁ + 3Q₂)/(4M) − 1. Conserva la edición anterior para separar las noticias de las revisiones."
  ],
  caso:"El mismo cierre con dos crecimientos anuales",
  pasos:[
    ["Prepara la base","Cuatro índices de 98, 99, 101 y 102 dan una media de 100. El arrastre al ejercicio siguiente asciende al 2 %."],
    ["Adelanta la subida","Si el nivel salta a 104 en T1 y se mantiene, la media es 104. El crecimiento anual alcanza el 4 %."],
    ["Retrasa la subida","La trayectoria 102, 102, 102, 104 promedia 102,5. El crecimiento anual se queda en el 2,5 %. En ambos casos la tasa interanual de T4 es 104/102 − 1 ≈ 1,96 %."]
  ],
  taller:"España · qué crecimiento deja cada cierre",
  marco:"Calcula el arrastre y el crecimiento de la media del año siguiente con cuatro tasas trimestrales iguales. Convierte los puntos básicos a tanto por uno dividiendo entre 10.000. Usa el cierre y la media sin redondear las tasas intermedias.",
  pregunta:"¿Qué pasaría si se revisaran al alza solo los tres primeros trimestres del año base?",
  respuesta:"Al aumentar la media con el mismo cierre, disminuyen tanto el arrastre como el crecimiento de la senda proyectada. Nada ha cambiado en los niveles futuros del ejercicio.",
  datos:{filas,fuente:"INE · CNTR6652, volumen ajustado, edición 23/12/2026. Media y T4 del año indicado. La tasa futura es hipotética.",enlaces:[ine(67822)]},
  entradas:"Tasa trimestral (pb)|Índice T4|Índice medio",salidas:"Arrastre (%)|Crecimiento anual simulado (%)",
  formulas:"100*(y/z-1)|100*(y/z*((1+x/10000)+(1+x/10000)**2+(1+x/10000)**3+(1+x/10000)**4)/4-1)",
  calcular:(x,y,z)=>[100*(y/z-1),100*(y*[1,2,3,4].reduce((s,j)=>s+(1+x/10000)**j,0)/(4*z)-1)],
  control:["Tasa de cada trimestre futuro","pb",-100,100,(a,b,x)=>x===0?"El perfil es plano. El crecimiento medio coincide con el arrastre.":b<0?"La contracción ya absorbe todo el arrastre positivo.":x<0?"La media anual aún crece a pesar de las caídas trimestrales.":"El avance durante el año se suma al efecto del cierre, incluida su interacción."],
  experimento:"Localiza la caída trimestral que agotaría el arrastre. Cada 10 pb equivalen a 0,10 puntos porcentuales.",
  encargo:"Redacta dos frases para un informe de coyuntura con el cierre de 2025 y una trayectoria del 0,3 % trimestral. Compara con una contracción del 0,4 % por trimestre.",
  dictamen:"Con T4 en 124,7757 y media 123,5439, el perfil plano aporta un 1,00 % redondeado. Con +0,3 % trimestral la media crecería un 1,76 %, frente a −0,01 % con −0,4 %. Son escenarios construidos desde el cierre, incluso si ya se conocen datos posteriores.",
  errores:[["Anualizar una tasa","(1+g)⁴ − 1 compara dos cierres en este escenario. La tasa media anual compara ocho niveles."],["Mezclar ediciones","Un cierre revisado y una media antigua producen una tasa que podría no corresponder a ninguna publicación."]],
  puente:"En 10.10 se estudian las revisiones de la CNTR y en 23.11 la información en tiempo real. Guarda el arrastre de cada edición junto a la previsión para explicar qué parte del cambio procede del pasado.",
  preguntas:[
    ["¿Puede una economía crecer en media anual con tasas trimestrales nulas?","Sí. Si el cierre previo supera la media previa, el crecimiento coincide con el arrastre positivo."],
    ["¿Por qué pesa más una subida permanente en T1?","Afecta a cuatro observaciones de la media anual. Si llega en T4, solo afecta a una."],
    ["¿Cómo actualizas el crecimiento adquirido después de T3?","Calcula (Q₁+Q₂+2Q₃)/(4M) − 1, donde M es la media del ejercicio anterior."],
    ["¿Qué dos datos permiten evaluar el arrastre al cierre?","T4 y media de los cuatro trimestres de la misma serie, edición y año."]
  ],
  test:[
    ["Con media previa 200 y cierre 203, el arrastre vale…",1,["3 %","Tres es la diferencia en niveles."],["1,5 %","Divide 3 entre 200."],["1,48 %","Has dividido por el cierre."],["0 %","El perfil futuro plano conserva la distancia inicial."]],
    ["Si solo se revisa T2 al alza, el arrastre al cierre…",3,["Sube igual que T2","La revisión entra en el denominador."],["Permanece fijo","Cambia la media."],["Cambia siempre de signo","Depende de la magnitud."],["Disminuye","La media crece y T4 se mantiene."]],
    ["Para pasar de 30 pb a una tasa decimal se usa…",0,["0,003","30 entre 10.000."],["0,03","Equivale a 300 pb."],["0,3","Eso sería un 30 %."],["0,0003","Eso representa tres puntos básicos."]],
    ["Tras observar T1 y T2, el perfil plano para completar el año es…",2,["T1, T2, T1, T2","Repite el semestre."],["T2, T2, T2, T2","Sustituye T1 observado."],["T1, T2, T2, T2","Mantiene el último nivel disponible."],["T1, T2, 0, 0","Confunde nivel cero y tasa cero."]]
  ],
  fuentes:[["BCE · Carry-over effects on annual average growth rates of real GDP","https://www.ecb.europa.eu/pub/pdf/other/mb200112_focus06.en.pdf","Definición, ejemplos de perfiles y crecimiento medio anual."]]
});
