import {ensayo,replica} from "./datos27.js";
export const fuentes27=[
  ["Blumenstock, Callen y Ghani (2018) · Why Do Defaults Affect Behavior?","https://www.jblumenstock.com/files/papers/bcg_2018_aer.pdf","American Economic Review, 108(10), 2868–2901. Tabla 1, página 2878. Estimaciones y errores estándar robustos."],
  ["J-PAL · Ahorro por móvil en Afganistán","https://www.povertyactionlab.org/evaluation/impact-defaults-and-financial-incentives-savings-decisions-mobile-money-platform","Diseño del experimento y condiciones de las aportaciones empresariales."]
];
export default {
  titulo:"Proyecto · ¿Aumenta el ahorro al inscribirse por defecto?",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "En la empresa Roshan de Afganistán, un ensayo asignó al azar una aportación inicial a una cuenta de ahorro móvil del 0 % o del 5 % del salario. Cada persona podía cambiarla. También se sorteó un complemento empresarial del 0, 25 o 50 % de lo ahorrado, sujeto a las condiciones del plan.",
      "Elabora una nota para quien diseña el plan. ¿Cambia el diagnóstico si el objetivo es atraer participantes, elevar la tasa de aportación o acumular saldo? Compara el conjunto del ensayo y el grupo con complemento del 50 %. Explica qué parte del resultado podría trasladarse a otra empresa y qué tendrías que volver a medir."
    ]},
    {tipo:"pasos",items:[
      ["Identifica la comparación","Usa la tabla 1 del artículo. Cada columna compara los dos valores iniciales dentro de la misma política de complemento. La constante estima la media con opción inicial del 0 %. Súmale el coeficiente de inscripción para reconstruir la media con el 5 %. La estimación conjunta procede de su propia regresión."],
      ["Revisa las unidades","El 28 de febrero de 2015 se observa si se aporta algo y el porcentaje del salario destinado a la cuenta, incluidos los ceros. En el CSV, el panel A está multiplicado por cien para expresar tasas en porcentaje y diferencias en puntos. El B ya usa esa escala. Ambos tienen 936 observaciones en total."],
      ["Cambia de horizonte","El panel C mide aportaciones acumuladas menos retiradas en afganis (AFN) el 15 de julio de 2015, antes de abonar el complemento. Utiliza 949 observaciones. Comparar directamente A y C como si se siguiera a la misma muestra y se midiera lo mismo en ambas fechas induciría a error."],
      ["Cuantifica la incertidumbre","Calcula el intervalo normal bilateral del efecto sumando y restando al coeficiente el valor crítico por su error estándar robusto. Las cifras publicadas están redondeadas. Los intervalos son individuales, sin corrección por comparaciones múltiples. Para afirmar que dos efectos difieren contrasta directamente su diferencia."]
    ]},
    {tipo:"ensayoAhorro",ensayo},
    {tipo:"replica",archivos:replica,nombre:"ahorro-automatico",bloque:27,etiqueta:"Laboratorio de composición"},
    {tipo:"acordeon",items:[
      {t:"Solución · Del 0 % al 5 % inicial",d:"En la muestra conjunta, la participación estimada pasa del 28 al 68 %. El aumento es 40 puntos y el intervalo al 95 % va de 34,12 a 45,88 puntos. La aportación media pasa del 2,70 al 4,47 % del salario. La cuenta acumula en promedio 2426,40 AFN adicionales antes del complemento."},
      {t:"Solución · Cuando la empresa aporta un 50 % adicional",d:"La participación sube del 57 al 86 %. La aportación media aumenta del 5,54 al 6,15 % del salario. Para este último efecto, 0,61 ± 1,96 × 0,48 da de −0,33 a 1,55 puntos. El intervalo admite tanto una caída pequeña como una subida. La estimación de participación es mucho más precisa en relación con su tamaño."},
      {t:"Solución · Qué falta para evaluar bienestar",d:"Asignar el valor inicial aleatoriamente permite evaluar el efecto de ofrecerlo. No identifica por sí solo si opera atención, recomendación implícita o aplazamiento. Mediría saldos de otras cuentas, deuda, liquidez, facilidad de salida y bienestar declarado. Transferir dinero desde otra cuenta eleva el saldo del plan sin elevar necesariamente el ahorro neto."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Comparación experimental y población (2), medias y unidades (2), reconstrucción de intervalos con R o Python (3) y límites del dictamen (3). Las réplicas usan doce estimaciones publicadas y tres niveles de confianza. Trabajan con resultados agregados, sin acceso a los microdatos."]}
  ]
};
