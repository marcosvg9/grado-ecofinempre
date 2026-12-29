import {formacion} from "./datos/replicas.js";
import {escuelas} from "./datos/escuelas.js";

export const talleres={
  anticipacion:{
    titulo:"¿Puede cambiar el signo sin cambiar el programa?",tipo:"Evaluación causal · Diferencias en diferencias",muestra:"445 participantes · NSW",
    encargo:"Una oficina de empleo recibe un informe favorable. Comprueba qué ocurriría si parte del efecto se adelantara al año base o se perdiera contacto con quienes más ganan.",
    referencia:"National Supported Work · Submuestra experimental RE74 de Dehejia y Wahba. Los escenarios son simulaciones propias sobre ingresos observados.",
    fuentes:[["Muestra de Dehejia y Wahba","https://users.nber.org/~rdehejia/nswdata.html"],["Artículo de referencia","https://users.nber.org/~rdehejia/papers/dehejia_wahba_jasa.pdf"]],
    fichas:["20.04","20.03","20.08"],proyecto:["#/laboratorio/tfg/formacion","Contrastar con el TFG experimental"],
    diccionario:"Una fila por persona. Grupo 1 indica tratamiento y 0 control. re74, re75 y re78 son ingresos en dólares de 1982. Conserva los ceros. Compara los 185 tratados con los 260 controles. En esta práctica, 1974 y 1975 forman el tramo previo y 1978 es el resultado final.",
    instrucciones:"Calcula la brecha anual como media tratada menos media de control. Usa todos los registros, sin anticipación ni pérdidas. Para el placebo resta la brecha de 1974 a la de 1975. Para la doble diferencia resta la brecha de 1975 a la de 1978.",
    preguntas:["¿Cuánto cambia la brecha entre 1974 y 1975 en dólares?","¿Cuál es la doble diferencia de 1975 a 1978 en dólares?"],
    respuestas:[276.599281135,1529.196092948],csv:formacion,
    solucion:"Las brechas sin simular son −11,453, 265,146 y 1.794,342 dólares. Con cifras sin redondear, el cambio previo es 276,60 y el posterior 1.529,20. El contraste experimental en niveles de 1978 es mayor porque mantiene la diferencia inicial.",
    extension:"Sin anticipación, omite el 10 % superior de 1978 y compara el placebo y el signo con los del panel completo. Propón un dato de seguimiento que permita investigar la selección sin observar el ingreso que falta.",
    amenaza:"El diseño original fue experimental. Aquí alteramos datos a propósito para estudiar una doble diferencia. Un único cambio previo no acredita tendencias paralelas en ausencia del programa. La selección por ingresos finales puede sesgar la comparación aunque el historial previo permanezca idéntico."
  },
  incertidumbre:{
    titulo:"Error de muestreo y revisiones de las horas trabajadas",tipo:"Estadística oficial · Incertidumbre",muestra:"200 centros y dos trimestres de la CNTR",
    encargo:"Redacta dos frases para una nota técnica. Una debe cuantificar la precisión de una media estimada por encuesta. La otra debe explicar cuánto cambió una tasa de horas entre dos publicaciones.",
    referencia:"Dos ejercicios independientes. Los centros de California permiten observar la población completa. La CNTR española permite comparar las mismas horas en dos ediciones.",
    fuentes:[["Datos API · paquete survey de R","https://search.r-project.org/CRAN/refmans/survey/html/api.html"],["Avance INE · 2024T2","https://www.ine.es/dyngs/Prensa/avCNTR2T24.htm"],["Segunda edición · 2024T2","https://www.ine.es/dyngs/Prensa/CNTR2T24.htm"],["Avance INE · 2024T3","https://www.ine.es/dyngs/Prensa/avCNTR3T24.htm"],["Segunda edición · 2024T3","https://www.ine.es/dyngs/Prensa/CNTR3T24.htm"]],
    fichas:["31.01","31.02","31.09","10.10"],proyecto:["#/laboratorio/datos/ediciones","Investigar las ediciones de la CNTR"],
    diccionario:"apisrs es una muestra aleatoria simple sin reemplazo de 200 centros de los 6.194 de apipop. stype distingue primaria (E), secundaria superior (H) y media (M). api00 y api99 son puntuaciones por centro. Cada centro cuenta una vez, con independencia de su alumnado.",
    instrucciones:"Para 2000, divide la suma de las puntuaciones de la muestra entre 200. Después compara la variación interanual de las horas trabajadas ajustadas en España en 2024T2. Resta el avance del 2,1 % a la segunda tasa del 2,4 %.",
    preguntas:["¿Cuál es la media simple de api00 en puntos?","¿Cuánto se revisaron las horas de 2024T2 en puntos porcentuales?"],
    respuestas:[656.585,0.3],csv:escuelas,
    solucion:"Los colegios suman 131.317 puntos. La media es 656,585 y el error estándar con corrección de población finita es 9,25 puntos. La revisión de horas asciende a 2,4 − 2,1 = +0,3 pp, con la precisión de las notas.",
    extension:"Compara el error estándar antes y después de calibrar en ambos años. Localiza un caso en que se acerque la estimación al censo y aumente el error estándar estimado. Después explica por qué dos tasas redondeadas iguales pueden ocultar una revisión.",
    amenaza:"La banda de confianza cubre incertidumbre muestral bajo el diseño indicado. La CNTR combina fuentes y métodos. Una revisión entre dos ediciones no permite inferir el error estándar de la tasa ni la distancia a su valor definitivo."
  }
};
export const etiquetas={
  anticipacion:["Cambio previo ($)","Doble diferencia ($)","Referencia ($)","Selección ($)","Tratados finales"],
  incertidumbre:["Media API","Error estándar","Límite inferior 95 %","Límite superior 95 %","Error observado","Revisión de horas (pp)"]
};
