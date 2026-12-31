import {operacion,admision} from "../../avanzado/operaciones.js";

export default operacion("4.15",{
  requiere:"4.03 Probabilidad e inferencia · 4.11 Máxima verosimilitud",
  texto:["Una oficina admite ocho solicitudes de diez y otra ochenta de cien. Aunque las dos tasas son 80 %, la primera ofrece menos información sobre la probabilidad subyacente. Una predicción debe hacer explícito qué se sabía antes y qué aporta la muestra.",
    "Supón n ensayos intercambiables, independientes dado p, con y éxitos y una distribución previa Beta(α,β). Su densidad es proporcional a p elevado a α−1 por (1−p) elevado a β−1. Multiplicar por la verosimilitud binomial suma los exponentes.",
    "La posterior Beta(α+y,β+n−y) resume la incertidumbre sobre p. Un intervalo creíble central del 95 % usa sus cuantiles 0,025 y 0,975. Su interpretación depende de la previa y del modelo. Si cambian las reglas de selección, revisa la intercambiabilidad."],
  teoria:["Separar estimación y predicción","Parametriza la previa por media m y concentración k. Con α = km y β = k(1−m), la media posterior es (km+y)/(k+n). También es el promedio de m e y/n con pesos k y n. La concentración equivale a un peso informativo, sin inventar expedientes reales.",
    "Para una solicitud futura comparable, integra p respecto de la posterior. La probabilidad predictiva coincide con su media. Para h solicitudes futuras, el número admitido sigue una beta-binomial. Su varianza es hμ(1−μ)(k+n+h)/(k+n+1), con μ la media posterior.",
    "Compara esa varianza con hμ(1−μ). La diferencia recoge la incertidumbre común sobre p. En una tanda grande, fijar p en su media puede producir intervalos demasiado estrechos."],
  ejemplo:["Un departamento pequeño",["Previa","Beta(2,2) centra la previsión en 50 % con peso cuatro."],["Datos","Con ocho éxitos y dos fracasos se obtiene Beta(10,4). La media es 10/14 = 71,43 %."],["Predicción","En siete expedientes nuevos se esperan cinco admisiones. En otra oficina con 80 de 100 la predicción por solicitud es 82/104 = 78,85 %."]],
  base:["bayes","UCBAdmissions",admision,[["A",10,89,108],["B",10,17,25],["C",10,202,593]]],
  practica:["Cuánto pesa la previa","Usa una previa simétrica centrada en 0,5 de concentración x. Compara la tasa predictiva con el porcentaje observado, en ese orden.","¿Cómo interpretar el desplazamiento?","Se mide en puntos porcentuales hacia el 50 %. Mezcla departamentos solo si justificas un modelo común."],
  cuenta:["Concentración previa|Admitidas|Solicitudes","Predictiva (%)|Cambio (pp)","100*(x/2+y)/(x+z)|a-100*y/z",(x,y,z)=>{const a=100*(x/2+y)/(x+z);return [a,a-100*y/z];}],
  control:["Peso previo","ensayos equivalentes",2,100,(a,b)=>Math.abs(b)>5?"La previa mueve el resultado más de cinco puntos. Justifica su concentración antes de comunicar la cifra.":"Compara la sensibilidad con la del departamento que tiene menos solicitudes."],
  experimento:"Duplica el peso y compara la dirección y magnitud en A, B y C.",
  informe:["¿Qué probabilidad comunicarías para una solicitud comparable en B con peso previo diez?","El 68 % observado pasa a 22/35 = 62,86 %, una caída de 5,14 puntos. Con peso veinte baja a 27/45 = 60 %. Es un ejemplo histórico condicionado al grupo, sin interpretación causal."],
  fallos:["Usar datos dos veces|Calibrar la previa con la misma muestra exige modelar esa estimación.","Confundir media y moda|La moda interior de Beta(a,b) es (a−1)/(a+b−2) cuando a y b superan uno."],
  puente:"En 23.10, la regularización de un VAR también expresa información previa. Compara previsiones con distintas intensidades y reserva fechas para evaluar.",
  dialogo:["¿Qué añade un fracaso a Beta(a,b)?|Una unidad al segundo parámetro.","¿Puede la predictiva ser positiva con cero éxitos?|Sí, si la previa asigna masa a probabilidades positivas.","¿Qué ocurre si n crece y k queda fijo?|El peso relativo de la previa tiende a cero.","¿Por qué separar departamentos?|Pueden tener distinta capacidad y distintas poblaciones de solicitantes."],
  examen:[
    ["Previa Beta(3,2) y cuatro éxitos en seis. La posterior es…",3,"Beta(7,8)|Añade todos los intentos como fallos.","Beta(4,2)|Olvida la previa.","Beta(5,6)|Intercambia resultados.","Beta(7,4)|Añade cuatro éxitos y dos fallos."],
    ["Con Beta(6,4) posterior, ¿cuántos éxitos se esperan en 20?",2,"6|Es un parámetro.","8|Son los fallos esperados.","12|20 × 0,6.","20|Supone certeza."],
    ["Con k = 20 y n = 80, el peso previo es…",0,"20 %|20 de 100.","25 %|Divide solo por n.","80 %|Es el peso de los datos.","4 %|Invierte la proporción."],
    ["Una previa simétrica arrastra una tasa de 0,3 hacia…",1,"Cero|No es su centro.","0,5|Ambos parámetros son iguales.","Uno|Daría solo éxitos.","0,3 exacto|La muestra informa, pero su peso es finito."]
  ]
});
