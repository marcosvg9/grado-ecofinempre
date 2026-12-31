import {operacion,ciudades} from "../../avanzado/operaciones.js";

export default operacion("9.16",{
  requiere:"9.09 Operaciones · 4.13 Programación lineal",
  texto:["Elige un único almacén para servir a Lisboa y Barcelona. Madrid está bien situado para ambas. París puede tener un alquiler distinto. La decisión exige convertir kilómetros y tarifas fijas al mismo horizonte económico.",
    "Para una ubicación candidata j, suma el fijo anual Fⱼ y los costes de ruta cᵢⱼ multiplicados por los envíos dᵢ. La mediana discreta ponderada minimiza distancia total si los fijos coinciden. El problema del centro minimiza la peor distancia y puede elegir otra ubicación.",
    "Antes de ordenar por coste, rechaza los emplazamientos que incumplen un límite de cobertura o capacidad. Si una ciudad queda excluida por plazo, calcula cuánto debería mejorar el servicio para volver a considerarla."],
  teoria:["Una decisión binaria y muchas asignaciones","Sea yⱼ una apertura binaria y xᵢⱼ la fracción de demanda de i atendida desde j. Exige Σⱼxᵢⱼ = 1, 0 ≤ xᵢⱼ ≤ yⱼ y Σᵢdᵢxᵢⱼ ≤ capacidadⱼ yⱼ. El objetivo suma fijos y distribución. Si un cliente solo admite un almacén, haz binaria su asignación.",
    "Con dos emplazamientos y un único centro, compara el ahorro variable de Madrid con su sobrecoste fijo. El punto de indiferencia se alcanza cuando el ahorro neto anual es cero. Estudia escenarios de demanda antes de firmar un alquiler largo.",
    "Un mapa de distancia en línea recta puede ignorar montañas, pasos fronterizos y peajes. Una matriz histórica de carretera tampoco garantiza plazos actuales. Para comprometer un nivel de servicio mide tiempos y su variabilidad."],
  ejemplo:["Un mínimo de coste que incumple el plazo",["Demanda","Hay 90 envíos al oeste y 10 al este. El centro A queda a 20 y 180 km. B queda a 60 y 80 km."],["Coste","Con un euro por km y el mismo fijo, A cuesta 3.600 € y B cuesta 6.200 €."],["Cobertura","Un máximo de 100 km excluye A. Los 2.600 € adicionales compran el cumplimiento del contrato."]],
  base:["local","eurodist",ciudades+" Lisboa y Barcelona quedan a 668 y 636 km de Madrid, y a 1.799 y 1.033 de París. Un euro por km de ida.",[["Oeste",10,8,12000],["Este",4,18,12000],["Mixto",8,12,12000]]],
  practica:["Madrid o París","Cada envío viaja de ida a un solo cliente. Calcula el ahorro anual de transporte de Madrid frente a París y resta el sobrecoste fijo madrileño. Un saldo positivo favorece Madrid.","¿Cuándo deja de importar el sobrecoste?","Si el contrato impone un máximo de 1.000 km por trayecto, solo Madrid puede servir a ambas ciudades con estas distancias."],
  cuenta:["Envíos a Lisboa|Envíos a Barcelona|Sobrecoste fijo (€)","Ahorro variable (€)|Ahorro neto (€)","1131*x+397*y|a-z",(x,y,z)=>[1131*x+397*y,1131*x+397*y-z]],
  control:["Envíos a Lisboa","al año",0,25,(a,b)=>b>0?"El ahorro variable cubre el fijo de Madrid. Comprueba capacidad y tiempos.":b<0?"París gana por coste si ambas ubicaciones cumplen los plazos.":"Las ubicaciones empatan en coste anual."],
  experimento:"Localiza el primer número entero de envíos que cubre el sobrecoste.",
  informe:["Defiende una sede para el escenario Este y calcula la demanda adicional necesaria para cambiarla.","Con cuatro envíos a Lisboa y 18 a Barcelona se ahorran 11.670 €. París gana por 330 €. Un envío adicional a Lisboa añade 1.131 € de ahorro, suficiente para invertir el orden si no hay restricciones de servicio."],
  fallos:["Usar distancia media simple|Pondera por viajes o carga según el contrato.","Contar dos veces el retorno|Revisa si la tarifa ya cubre la vuelta."],
  puente:"Al descontar flujos de un almacén en 7.03, compara la inversión de apertura con el ahorro variable futuro y el valor de poder cambiar de ubicación.",
  dialogo:["¿Qué impide xᵢⱼ ≤ yⱼ?|Asignar pedidos a una planta cerrada.","¿Qué objetivo protege al cliente más lejano?|Minimizar la distancia máxima.","¿Qué cambia si los pedidos se pueden dividir?|Las asignaciones pueden ser fracciones.","¿Qué expresa un ahorro neto negativo?|La alternativa de referencia tiene menor coste bajo los supuestos."],
  examen:[
    ["Con fijo adicional 600 y ahorro de 50 por viaje, la indiferencia llega con…",0,"12 viajes|600/50.","10 viajes|Solo ahorra 500.","13 viajes|Ya hay ahorro neto.","30 viajes|Excede el umbral."],
    ["Al minimizar la peor distancia eliges el problema de…",2,"Mediana|Minimiza una suma.","Asignación sin costes|No evalúa distancia.","Centro|Protege el máximo.","Lote económico|Equilibra inventarios."],
    ["Si y vale cero, una asignación no negativa limitada por y vale…",1,"Uno|Viola el límite.","Cero|Cierra el flujo.","Media unidad|Sigue siendo positiva.","Cualquier fracción|Requiere apertura."],
    ["¿Qué descarta primero una ubicación con coste bajo y un viaje de 140 km?",3,"Una media de 80 km|Es compatible.","Un máximo de 150 km|Permite 140.","Una tarifa fija|Afecta al coste.","Un límite obligatorio de 100 km|Incumple cobertura."]
  ]
});
