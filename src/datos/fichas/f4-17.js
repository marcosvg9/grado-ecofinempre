import {operacion,cuantiles,programaCuantil} from "../../avanzado/operaciones.js";

export default operacion("4.17",{
  requiere:"4.05 Regresión por mínimos cuadrados · 4.02 Distribuciones",
  texto:["Una brecha salarial media de 500 € puede concentrarse al principio o al final de la distribución. Una regresión cuantílica aproxima el valor por debajo del que se sitúa una fracción τ de la respuesta en cada perfil de covariables.",
    "Para un residuo e = observado − previsto, la pérdida vale τe cuando e ≥ 0 y (1−τ)|e| cuando e < 0. Si τ = 0,9, quedarse corto cuesta nueve veces más por unidad que pasarse. La mediana corresponde a costes simétricos.",
    "Minimiza la suma de esas pérdidas con una predicción lineal. Con constante e indicador binario, los dos grupos pueden elegir su predicción por separado. Sin más regresores, el intercepto es el cuantil del grupo base y la pendiente es la diferencia entre cuantiles."],
  teoria:["Elegir un cuantil cuando hay pocos datos","Usa la inversa empírica por la izquierda. Ordena el grupo de menor a mayor y toma la posición techo(nτ), contando desde uno. Cuando nτ es entero, cualquier valor entre dos observaciones adyacentes puede minimizar la pérdida. Escogemos el extremo inferior.",
    "Con más regresores el problema se convierte en un programa lineal. Descompón el error como e⁺ − e⁻ con partes no negativas y minimiza τΣe⁺ + (1−τ)Σe⁻ sujeto a los residuos observados.",
    "Una pendiente del percentil 90 compara perfiles en un punto de sus distribuciones. Para hablar de efectos individuales hacen falta hipótesis adicionales. Si estimas varios cuantiles comprueba que las predicciones no se crucen en los perfiles relevantes."],
  ejemplo:["Un contrato con penalizaciones asimétricas",["Costes","Faltar una unidad cuesta 3 y sobrar una cuesta 1. Usa τ = 3/(3+1) = 0,75."],["Muestra","Con demandas 4, 5, 6, 8 y 20, la posición es techo(3,75) = 4. Elige ocho."],["Auditoría","Con ocho, los excesos suman 9 y el déficit cuesta 36. Con seis, los excesos suman 3 y el déficit cuesta 48. El coste baja de 51 a 45."]],
  base:["cuantil","state","R · state.x77, Income de 1974 en dólares por habitante. Sur (16 estados) y Nordeste (9), sin ponderar. Los vectores ordenados están en el seminario.",[["Q25",25],["Q50",50],["Q75",75]]],
  practica:["Estimar dos distribuciones regionales","Usa las rentas estatales ordenadas de cada caso. Calcula el intercepto para el Sur y la pendiente de Nordeste con el cuantil empírico tipo 1.","¿Qué representa una observación?","Un estado y su ingreso por habitante. No se puede interpretar el resultado como un cuantil de rentas individuales."],
  cuenta:["Percentil","Intercepto Sur (USD)|Brecha NE − Sur (USD)","sur|diferencia",cuantiles],
  expresiones:["Sur en la posición techo(16 × x / 100)","Nordeste en la posición techo(9 × x / 100) menos a"],
  replica:programaCuantil,
  control:["Percentil","%",5,95,(a,b)=>b>0?"El Nordeste supera al Sur en este cuantil. Comprueba si la brecha es constante.":"La ordenación regional cambia en este tramo de la distribución."],
  experimento:"Desplázate un punto alrededor de la mediana. Con pocos estados los saltos son visibles.",
  informe:["¿Se amplía la brecha al pasar de la mediana al cuartil superior?","En la mediana son 4.558 − 3.821 = 737 USD. En el cuartil superior son 4.903 − 4.188 = 715 USD. La brecha cae 22 USD. Compara los cuantiles con la misma convención."],
  fallos:["Interpolar por defecto|El tipo 7 de R puede diferir del inverso empírico tipo 1.","Identificar movilidad individual|Las posiciones relativas pueden corresponder a personas distintas."],
  puente:"En 9.15, el coste relativo de quedarse sin producto fija el cuantil de demanda que interesa en una compra de una sola temporada.",
  dialogo:["¿Qué minimiza la mediana?|La suma de desviaciones absolutas.","¿Para qué se usa τ?|Para fijar qué parte de la distribución condicional se estima.","¿Cómo obtienes el cuantil del Nordeste?|Suma intercepto y pendiente del indicador.","¿Qué pasa si duplicas todas las rentas?|Intercepto y pendiente también se duplican."],
  examen:[
    ["Con τ = 0,8 y residuo positivo 10 la pérdida es…",1,"2|Usa el peso opuesto.","8|0,8 × 10.","10|Falta ponderar.","64|No se eleva al cuadrado."],
    ["Para n = 9 y τ = 0,75 se usa la observación ordenada…",3,"6|Redondea hacia abajo.","9|Es el máximo.","8|Añade una posición.","7|Techo de 6,75."],
    ["Si el intercepto es 40 y la pendiente binaria −6, el segundo grupo tiene…",2,"46|Invierte el signo.","−6|Solo mide la brecha.","34|Se suman ambos.","40|Es el grupo de referencia."],
    ["¿Qué modelo coincide con dos cuantiles empíricos ajustados por separado?",0,"Constante e indicador de grupo|Permite dos niveles libres.","Solo constante|Obliga a compartir nivel.","Solo el indicador|Fija en cero la referencia.","Mínimos cuadrados|Estima medias."]
  ]
});
