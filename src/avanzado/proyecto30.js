import {proyecciones,replica} from "./datos30.js";
export const fuentes30=[
  ["INE · Proyecciones de Población 2024–2074","https://www.ine.es/dyngs/Prensa/PROP20242074.htm","Gráfico de sensibilidad frente a cambios de fecundidad y saldo migratorio."],
];
export default {
  titulo:"Proyecto · ¿Se suman los efectos de la fecundidad y la migración?",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "Elabora una nota para planificar servicios públicos en 2039 y 2074. Utiliza las ocho trayectorias nacionales de la edición 2024 del INE. Compara la trayectoria central con las hipótesis altas por separado y juntas. Repite con las bajas y con saldo migratorio nulo.",
      "Las 51 fechas son stocks a 1 de enero de una misma edición. Incluso para los años ya transcurridos se conserva lo que proyectaba entonces el INE. Las alternativas representan hipótesis condicionales sin probabilidades asignadas."
    ]},
    {tipo:"pasos",items:[
      ["Homogeneiza el horizonte","Todas las series parten de 48.610.458 personas. De 2024 a 2039 transcurren 15 intervalos. Divide la población final entre la inicial, eleva a 1/15 y resta uno. Multiplica por cien para obtener la tasa anual compuesta."],
      ["Aísla cada diferencia","Llama C al escenario central, F al de fecundidad modificada, M al de migración modificada y A al que cambia las dos hipótesis. Compara valores del mismo año. La predicción aditiva sería C + (F − C) + (M − C)."],
      ["Mide la interacción","Calcula A − F − M + C. Una interacción positiva indica un nivel conjunto superior a la suma de cambios aplicada al central. Una estructura de edades diferente modifica la población expuesta a la fecundidad. Las cifras agregadas por sí solas no permiten aislar el mecanismo."],
      ["Contrasta","Compara migración baja con saldo nulo. La brecha acumulada con el central incorpora nacimientos y defunciones de poblaciones que cambian de tamaño y composición."]
    ]},
    {tipo:"escenariosINE",filas:proyecciones},
    {tipo:"replica",archivos:replica,nombre:"sensibilidad-demografica",bloque:30,etiqueta:"Laboratorio de saldo natural"},
    {tipo:"acordeon",items:[
      {t:"Solución · 2039",d:"El central alcanza 53.747.905. El nivel aditivo alto es 54.470.889 + 54.759.273 − 53.747.905 = 55.482.257. El conjunto alto alcanza 55.494.276. La interacción ya es de 12.019 personas."},
      {t:"Solución · 2074",d:"El central alcanza 54.588.195 y la combinación alta 65.051.447. La brecha de 10.463.252 supone un 19,17 % del central. La interacción alta es 254.956 y la baja 255.067 habitantes. En la variante baja el resultado conjunto queda por encima del que daría sumar ambas caídas."},
      {t:"Solución · Alcance de la planificación",d:"Con saldo nulo se proyectan 31.869.891 habitantes en 2074, un 41,62 % por debajo del central. Un saldo cero permite entradas y salidas compensadas. Para dimensionar colegios o cuidados hacen falta perfiles por edad y territorio."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Horizonte y denominadores (2), reconstrucción de cuatro trayectorias (3), interacción y sensibilidad (3), interpretación (2). Los programas imprimen los 50 horizontes posteriores a 2024 y numeran las ocho series en el orden del CSV."]}
  ]
};
