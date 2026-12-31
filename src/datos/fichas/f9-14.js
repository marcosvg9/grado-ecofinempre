import {operacion,roturas} from "../../avanzado/operaciones.js";

export default operacion("9.14",{
  requiere:"9.09 Operaciones · 4.03 Probabilidad e inferencia",
  texto:["Una persona atiende las averías de varias máquinas. Que le sobren minutos al final del día es compatible con largas esperas cuando varias paradas coinciden. El coste relevante incluye la producción que se pierde antes de que empiece la reparación.",
    "En una cola M/M/1 las llegadas forman un proceso de Poisson de intensidad λ y el único servidor tarda un tiempo exponencial de media 1/μ. Supón independencia, orden de llegada, capacidad de espera ilimitada y ausencia de abandonos.",
    "Para una cola estacionaria se exige ρ = λ/μ < 1. La probabilidad de encontrar n trabajos es (1−ρ)ρⁿ. La ocupación crece en proporción a λ, pero la espera aumenta mucho más deprisa cerca del límite."],
  teoria:["De la cola a los minutos improductivos","La media de la distribución geométrica es L = ρ/(1−ρ). La identidad de Little L = λW da W = 1/(μ−λ), tiempo total en el sistema. Little también se aplica fuera de M/M/1 bajo estabilidad y definiciones de flujo coherentes.",
    "Resta el servicio medio. Wq = W − 1/μ = λ/[μ(μ−λ)]. La cola media Lq = λWq excluye a quien está en reparación. Si mides λ por hora, multiplica los tiempos por 60 antes de comunicarlos en minutos.",
    "El coste esperado por hora de espera es Lq por el coste de una parada por hora. Compara su reducción con el coste de mejorar el servicio. Dos técnicos en paralelo requieren otro modelo. Si cada máquina parada deja de originar nuevas incidencias, considera una población finita."],
  ejemplo:["Un minuto de servicio que ahorra varios de espera",["Situación","Con λ = 8 y μ = 10 por hora, el servicio tarda 6 minutos. El tiempo total es 30 y la espera 24."],["Mejora","Con μ = 12 el servicio baja a 5 minutos. El total cae a 15 y la espera a 10."],["Presupuesto","Se ahorran 8 × 14/60 = 1,87 horas de espera acumulada por hora de operación. A 30 €/hora parada se justifican hasta 56 €/hora por la mejora si solo valoras la espera."]],
  base:["colas","warpbreaks",roturas+" Para simular una cola, distribuye cada total en 80 horas de planta, duración hipotética. Cada rotura origina una solicitud.",[["Baja",6,401,80],["Media",6,216,80],["Alta",6,221,80]]],
  practica:["Turno de mantenimiento","Estima λ como roturas por hora de planta. Calcula ocupación en porcentaje y espera en minutos excluyendo la reparación.","¿Qué comprobar antes de adoptar el modelo?","Contrasta las horas reales, las llegadas por turno y la distribución de los tiempos de servicio. Los recuentos agregados por sí solos no validan M/M/1."],
  cuenta:["Servicio por hora|Roturas|Horas simuladas","Ocupación (%)|Espera (min)","100*y/(z*x)|60*(y/z)/(x*(x-y/z))",(x,y,z)=>[100*y/(z*x),60*(y/z)/(x*(x-y/z))]],
  control:["Capacidad de reparación","por hora",6,16,(a,b)=>b>10?"La espera excede diez minutos. Prueba a aumentar la velocidad antes de añadir otro puesto.":"La espera media está dentro de diez minutos. Aún puede haber demoras individuales largas."],
  experimento:"Busca la capacidad entera mínima que deja la espera media por debajo de diez minutos.",
  informe:["En tensión baja, ¿basta con pasar de seis a ocho reparaciones por hora para cumplir el objetivo?","Con λ = 5,0125 se esperan 50,76 minutos a seis por hora. A ocho se esperan 12,58. A nueve, 8,38. Nueve es la primera capacidad entera que cumple el objetivo."],
  fallos:["Usar W como espera|El tiempo total incluye la reparación.","Aplicar la fórmula con ρ ≥ 1|En ese caso no existe una media estacionaria finita bajo el modelo."],
  puente:"En 6.03 decide si asignar el coste de mantenimiento por número de solicitudes o por minutos consumidos. Los dos inductores producen incentivos distintos.",
  dialogo:["¿Cuándo es estable M/M/1?|Cuando la tasa media de servicio supera a la de entradas.","¿Qué diferencia hay entre L y Lq?|La ocupación media del servidor.","¿Qué mide 1/μ?|El tiempo medio de atención.","¿Por qué una espera media corta no garantiza el plazo?|Una parte de los usuarios puede sufrir esperas muy por encima de esa media."],
  examen:[
    ["Llegan tres trabajos por hora y se sirven cinco. El tiempo medio total es…",2,"12 min|Solo servicio.","18 min|Es la espera.","30 min|60/(5−3).","60 min|Equivale a un margen de una unidad."],
    ["Una cola media de seis y 12 entradas por hora implican una espera de…",0,"30 min|Little da 6/12 horas.","2 min|Invierte las unidades.","6 min|Confunde personas y minutos.","72 min|Multiplica en vez de dividir."],
    ["La utilización de un servidor estable puede ser…",3,"120 %|Excede capacidad.","100 %|No hay margen.","−10 %|Las tasas son positivas.","85 %|Queda capacidad media."],
    ["Pasar de uno a dos servidores independientes exige…",1,"Duplicar las llegadas|Son externas.","Modelar el servicio paralelo|Cambia la dinámica de estados.","Eliminar la espera|Todavía puede haber cola.","Dividir siempre Wq por dos|La respuesta es no lineal."]
  ]
});
