import {estudioConjunto} from "./estudioConjunto.js";
import {fmt} from "./practica.js";
import {opciones} from "./opcionesMetodos.js";
import {reconstruir,revision,prever} from "./metodos.js";
import {replicaMetodos,replicaRevision,replicaTurismo} from "./replicaMetodos.js";
import {urlTurismo,trimestres} from "./datos/metodos.js";
import {ramas} from "./datos/jerarquiaCNTR.js";

const n=(x,d=2)=>fmt(Math.abs(x)<.5*10**(-d)?0:x,d);
const tabla=(titulo,cab,filas)=>({titulo,cab,filas});
const cuadro=(titulo,metodos,e,d=2)=>tabla(titulo,["Método o muestra","Media","MAE","RMSE","Máx. absoluto"],
  e.map((fila,i)=>[metodos[i],...fila.map(x=>n(x,d))]));
const suma=a=>a.reduce((s,x)=>s+x,0);
const max=a=>Math.max(...a.map(Math.abs));
const mejor=a=>a.indexOf(Math.min(...a));
const base="#/laboratorio/investigacion/";
const ine=k=>"https://www.ine.es/jaxiT3/Tabla.htm?t="+k;

function ensayo(config){
  const [j,p,,m]=config;
  const r=reconstruir(config);
  const met=opciones.metodos.campos[3][1],ganador=mejor(r.errores.slice(0,3).map(e=>e[1]));
  const antes=r.errores[m][1],despues=r.errores[4][1],diferencia=antes-despues;
  const indices=r.y.map((_,i)=>i).slice(r.a,r.z);
  const perfil=indices.map(i=>[trimestres[i].t,r.series[m][i]-r.y[i],r.cierre[j][i]-r.y[i]]);
  const pico=perfil.find(f=>Math.abs(f[1])===r.errores[m][3]);
  const corte=trimestres[r.a].t+" a "+trimestres[r.z-1].t;
  const filas=indices.map(i=>[trimestres[i].t,...[r.y[i],...r.series.map(f=>f[i]),r.cierre[j][i],r.brecha[i]].map(x=>n(x))]);
  return {
    hipotesis:"Si una rama reduce horas sin reducir salarios en la misma proporción, ¿en qué dirección esperas que falle un indicador de horas?",
    fuente:"INE · CNTR del 23/12/2026. Horas asalariadas en miles y remuneración de los asalariados (D.1) en millones de euros corrientes. Series brutas y ajustadas de estacionalidad y calendario.",
    links:[["Rentas · 67825",ine(67825)],["Horas · 67827",ine(67827)],["FMI · Capítulo 6","https://www.elibrary.imf.org/view/book/9781475589870/ch006.xml"],["Desagregación temporal","https://journal.r-project.org/articles/RJ-2024-035/"]],
    contexto:"Recrea los 52 trimestres a partir de las horas ajustadas y de la suma anual de D.1 ajustada de cada rama. Las referencias anuales se construyen aquí. Las cifras trimestrales de la rama solo entran al evaluar. La ventana cambia la puntuación y mantiene fija la estimación retrospectiva de 2013–2025.",
    cifras:[["Menor MAE entre los tres",met[ganador]],["MAE ganador",n(r.errores[ganador][1])+" M€"],["Mayor fallo antes del cierre",pico[0]],["Trimestres evaluados",indices.length]],
    barras:met.slice(0,3).map((t,i)=>[t,r.errores[i][1]]),unidad:"M€",leyenda:"MAE con la misma información · "+corte,
    lectura:"En "+ramas[j]+", "+met[ganador]+" obtiene el menor error absoluto medio de los tres métodos con indicador ajustado. El error medio es cero por construcción en años completos. El RMSE penaliza más los grandes fallos.",
    tablas:[cuadro("Estimación menos publicación · M€",met.slice(0,3),r.errores.slice(0,3))],
    detalle:"Ajustar antes o después del reparto",
    explicacion:[
      "Primero reparte la D.1 bruta anual con Denton y las horas brutas. Multiplica después por horas ajustadas / horas brutas. Esta aproximación traslada a la remuneración el patrón del empleo. Antes de corregir, el mayor desvío anual frente a la meta ajustada de la rama es "+n(r.desvio)+" M€ en los trece años.",
      "En «Ajuste posterior» reescala los cuatro valores de cada año para recuperar su control ajustado. Compara esa fila con Denton sobre horas ajustadas. La diferencia combina el orden y la aproximación estacional.",
      "El cierre añade el total trimestral de D.1 ajustada. Minimiza la suma de correcciones al cuadrado con pesos iguales y conserva los controles anuales de las diez ramas. Cada trimestre reparte la brecha total entre diez. Como las cuatro brechas de cada año suman cero, se satisfacen ambas restricciones simultáneamente.",
      "Con "+met[m]+", el MAE de esta rama pasa de "+n(antes)+" a "+n(despues)+" M€. La mayor brecha del total en 2013–2025 pasa de "+n(max(r.brecha))+" M€ a menos de un euro. La coherencia contable no garantiza precisión en cada rama."
    ],
    ejemplo:"Selecciona G–I y Denton. En los 52 trimestres, añadir el total reduce el MAE de 368,20 a 305,08 M€. Cambia la evaluación a 2022–2025. El error pasa de 184,67 a 199,32 M€, un aumento de 14,65 M€. El reparto igualitario corrige el descuadre agregado, aunque la rama ya estuviera cerca de su dato observado. Para elegir pesos, reserva un periodo distinto del utilizado para evaluarlos.",
    perfil,etiquetas:["Antes del cierre","Tras el cierre"],eje:"Error de reconstrucción · M€",
    datos:[cuadro("Rutas alternativas · M€",["Ajuste posterior",met[m]+" con total"],r.errores.slice(3)),
      tabla("Auditoría de "+ramas[j]+" · M€ · Brecha = total publicado − suma previa",["Periodo","Publicada","Denton","Chow-Lin","Cholette","Posterior","Cierre elegido","Brecha"],filas)],
    metodo:[
      "Denton proporcional minimiza Σ Δ(yₜ/xₜ)² dejando libre el primer cociente. Chow-Lin estima yₜ = βxₜ + uₜ sin constante, con β por mínimos cuadrados generalizados sobre los agregados anuales y uₜ AR(1) en niveles.",
      "Cholette-Dagum centra el cociente en Σ anual D.1 / Σ horas e impone un AR(1) al desvío relativo. En ambos modelos AR la persistencia se fija en "+n(p/100)+" y se usa inicio estacionario. Denton es independiente de este selector.",
      "El CSV contiene las diez ramas en orden A10. En la réplica, cada grupo de 52 valores recorre los trimestres en orden cronológico. El cierre devuelve una serie por rama."
    ],
    limite:"Ejercicio docente con una edición publicada y años completos. El experimento utiliza información futura dentro de la muestra y factores indirectos de horas. No estima un filtro estacional oficial ni reproduce un procedimiento interno del INE.",
    preguntas:[["¿Cuánto se reduce el MAE al cerrar, en M€? Admite un resultado negativo.",diferencia,"Resta el MAE tras el cierre al MAE previo del método elegido."],["¿Qué corrección recibe cada rama en el primer trimestre evaluado, en M€?",r.brecha[r.a]/10,"Divide la primera brecha de la tabla entre diez y respeta el signo."]],
    reto:"Compara 2020–2021 con 2022–2025. Explica qué parte del cambio procede de conocer el total y cuál de elegir el indicador.",
    archivos:replicaMetodos(config),siguiente:[base+"revisiones","Investigar las revisiones"],otro:[base+"ajuste","Estudiar TRAMO-SEATS"]
  };
}

function ediciones(config){
  const r=revision(config),e=r.errores,k=r.k;
  const grande=r.pares[r.i],delta=e[0][2]-e[3][2];
  const nombres=["Todos","Hasta "+r.pares[k-1].periodo,"Desde "+r.pares[k].periodo,"Sin "+grande.periodo];
  return {
    hipotesis:"¿Esperas revisiones sistemáticas o una media dominada por un trimestre excepcional?",
    fuente:"INE · CNTR. Tasas intertrimestrales publicadas entre 2024T1 y 2026T3. El CSV identifica la fecha y el enlace de cada publicación.",
    links:[["Avance de "+grande.periodo,grande.url],["Segunda estimación",grande.enlace]],
    contexto:"Empareja cada avance con la segunda estimación del mismo trimestre. Calcula segunda menos avance en puntos porcentuales (pp). Mueve el corte entre tramos sin cambiar las ediciones.",
    cifras:[["Revisión media",n(e[0][0],3)+" pp"],["Error absoluto medio",n(e[0][1],3)+" pp"],["RMSE",n(e[0][2],3)+" pp"],["Correlación a un retardo",r.r==null?"Indefinida":n(r.r,3)]],
    barras:nombres.map((x,i)=>[x,e[i][2]]),unidad:"pp",leyenda:"RMSE de las revisiones",
    lectura:"La mayor revisión absoluta se observa en "+grande.periodo+" ("+n(grande.revision,1)+" pp). Al excluir solo ese par, el RMSE cambia de "+n(e[0][2],3)+" a "+n(e[3][2],3)+" pp. Si hay empate se retira el primero.",
    tablas:[cuadro("Segunda estimación menos avance · pp",nombres,e,3)],
    detalle:"Estabilidad y persistencia",
    explicacion:["Los dos tramos tienen "+k+" y "+(11-k)+" observaciones. El MAE cambia en "+n(e[2][1]-e[1][1],3)+" pp entre el primero y el segundo. Repite con otro corte antes de interpretar el signo.",
      "La correlación de Pearson compara la secuencia de revisiones con la del trimestre anterior. Solo hay diez parejas solapadas. Una correlación negativa sugiere alternancia en esta muestra y una positiva, persistencia."],
    perfil:r.pares.map(f=>[f.periodo,f.revision]),etiquetas:["Revisión"],eje:"Revisión firmada · pp",
    datos:[tabla("Pares publicados · tasa intertrimestral",["Periodo","Fecha inicial","Avance (%)","Segunda fecha","Segunda (%)","Revisión (pp)"],r.pares.map(f=>[f.periodo,f.inicio,n(f.avance,1),f.fin,n(f.segunda,1),n(f.revision,1)]))],
    metodo:["Media = Σr/n. MAE = Σ|r|/n. RMSE = √(Σr²/n). Una media próxima a cero puede ocultar revisiones de signos opuestos. La exclusión del mayor cambio mide sensibilidad y mantiene intacta la muestra original."],
    limite:"Once pares redondeados a una décima permiten describir revisiones. La segunda estimación también puede revisarse. La muestra es pequeña para concluir que hay sesgo estructural o predecir la revisión siguiente.",
    preguntas:[["¿Cuánto cae el RMSE sin la revisión extrema, en pp?",delta,"Resta la última fila a la primera."],["¿Cuál es la revisión acumulada con signo de los once pares, en pp?",suma(r.pares.map(f=>f.revision)),"Suma la última columna sin tomar valores absolutos."]],
    reto:"Cambia el corte un trimestre. Decide si mantendrías la conclusión sobre estabilidad y explica por qué.",
    archivos:replicaRevision(config,r),siguiente:[base+"turismo","Prever la demanda turística"],otro:["#/laboratorio/datos/triangulo","Abrir el triángulo de ediciones"]
  };
}

function turismo(config){
  const [modo,q,l,m,w]=config,r=prever(config),f=r.mes;
  const nombres=["Cuatro países","España","Francia","Italia","Portugal"],met=opciones.turismo.campos[3][1];
  const baseF=f.metodos[0],sol=f.metodos[m];
  const gap=x=>x[0]-suma(x.slice(1));
  const e=r.errores.map(f=>f[0]),mae=r.errores.map(f=>suma(f.slice(1).map(z=>z[1]))/4);
  const win=mejor(e.slice(1).map(v=>v[1]))+1;
  const seleccion=r.pruebas.filter(g=>!w||g.t.startsWith(String(2023+w)));
  const filas=nombres.map((x,i)=>[x,...[baseF[i],sol[i],sol[i]-baseF[i],f.real[i],sol[i]-f.real[i]].map(v=>n(v,4)),i?f.intervalo[i-1].map(s=>n(s,2)).join(" – "):"—"]);
  return {
    hipotesis:"Si el error se concentra en un país, ¿conviene respetar el total previsto o volver a calcularlo desde las partes?",
    fuente:"Eurostat · tour_occ_nim · edición 30/11/2026. Pernoctaciones de residentes y no residentes en hoteles, otros alojamientos de corta estancia y campings (I551–I553). Enero de 2021 a diciembre de 2025. Francia, octubre a diciembre de 2023, figura como estimación (e).",
    links:[["Eurostat · tabla","https://ec.europa.eu/eurostat/databrowser/view/tour_occ_nim/default/table?lang=en"],["Consulta JSON-stat",urlTurismo],["Previsión jerárquica","https://otexts.com/fpp3/hierarchical-forecasting.html"]],
    contexto:"Planifica la demanda del próximo mes. Congela los datos antes de cada previsión y repite el ejercicio en 2024 y 2025. La base del total repite el mismo mes del año anterior. Para cada país, Kalman actualiza la tendencia interanual. Las dos previsiones pueden discrepar.",
    cifras:[["Menor MAE total coherente",met[win]],["MAE de ese total",n(e[win][1],3)+" M"],["Meses evaluados",seleccion.length],["Cobertura del 95 % nominal",n(100*r.cobertura,1)+" %"]],
    barras:met.map((t,i)=>[t,e[i][1]]),leyenda:"MAE del total · millones de pernoctaciones",unidad:"M",
    lectura:"Entre las previsiones coherentes, "+met[win]+" minimiza el MAE del total. "+met[mejor(mae.slice(1))+1]+" minimiza la media de los cuatro MAE nacionales. Una reducción del error agregado puede ocultar compensaciones entre destinos.",
    tablas:[tabla("Errores en millones de noches · previsión menos observado",["Método","Media total","MAE total","RMSE total","MAE medio por país"],met.map((x,i)=>[x,...[...e[i].slice(0,3),mae[i]].map(v=>n(v,3))]))],
    detalle:"Audita "+f.t+" · "+met[m],
    explicacion:[
      "Señal actualizada hasta "+f.fecha+" · "+f.n+(f.n===1?" mes pendiente":" meses pendientes")+". La brecha entre el total y los cuatro países pasa de "+n(gap(baseF),4)+" a "+n(gap(sol),4)+" millones. El mes de auditoría se elige con independencia de la ventana de evaluación.",
      "Bottom-up suma las previsiones nacionales. Top-down reparte el total con las cuotas del mismo mes del año anterior. WLS usa varianzas de los errores y MinT incorpora las covarianzas. El total agrupa solo los cuatro destinos.",
      "La banda del 95 % corresponde a la previsión base de cada país. La cobertura cuenta qué proporción de las "+seleccion.length*4+" observaciones cae dentro. Las bandas omiten la incertidumbre de los parámetros y el efecto de reconciliar."
    ],
    perfil:seleccion.map(g=>[g.t,g.metodos[0][0]-g.real[0],g.metodos[m][0]-g.real[0]]),
    etiquetas:["Base total",met[m]+" · selección"],eje:"Error del total · millones de noches",
    datos:[tabla("Conciliación de "+f.t+" · millones",["Destino","Base",met[m]+" elegida","Corrección","Observado","Error","95 % base"],filas),
      tabla("MAE nacional · millones",["Método",...nombres.slice(1)],met.map((x,i)=>[x,...r.errores[i].slice(1).map(v=>n(v[1],3))])),
      tabla("Previsiones del total · millones",["Mes","Observado",...met],seleccion.map(g=>[g.t,n(g.real[0],3),...g.metodos.map(z=>n(z[0],3))]))],
    metodo:[
      "Señal latente mensual en paseo aleatorio para log(yₜ/yₜ₋₁₂). Estado inicial 0 con varianza 0,04. Desviación mensual del estado "+[1,3,8][q]+" puntos en la escala 100 × log, con 10 puntos de ruido de observación. Se usa la mediana condicional en niveles. Las escalas son supuestos docentes.",
      ["Cada mes se observa una tasa.","En el primer mes se observa una tasa. Al cierre se conoce la media trimestral de tasas, de la que se descuenta el primer dato para recuperar la media de los otros dos. El segundo mes queda pendiente hasta entonces.","Solo al cierre llega la media de las tres tasas mensuales."][modo]+" Las frecuencias se simulan sobre la serie mensual. En general, una media de logaritmos difiere del crecimiento del total trimestral.",
      "Si pasan n meses, el estado acumula nQ de varianza. Al observar la media del bloque, la ganancia es [P + Q(n+1)/2] / [P + Q(n+1)(2n+1)/(6n) + R/n]. P es la varianza al cierre anterior y Q y R son las varianzas mensuales del estado y del ruido.",
      "Con a = (1, −1, −1, −1, −1), la proyección es f − Wa(a′f)/(a′Wa). W usa los últimos 18 errores disponibles de previsión base, una regularización diagonal de 10⁻⁸ y una contracción del "+l+" % hacia la diagonal para MinT. Con 100 % coincide con WLS.",
      "Los programas devuelven todos los meses de evaluación de 2024–2025, métodos y nodos en el orden de las tablas, las bandas nacionales y las métricas de la ventana. Cambiar solo el mes o la fila auditada conserva el conjunto calculado."
    ],
    limite:"Evaluación de origen móvil sobre una única edición de Eurostat. Los retrasos son experimentales. El filtro consume medias de bloques y la covarianza se entrena con errores mensuales históricos una vez cerrado el bloque. Las fechas reales de difusión y sus revisiones quedan fuera del ejercicio.",
    preguntas:[["¿Cuál es la brecha inicial de "+f.t+" en millones?",gap(baseF),"Resta la suma de las cuatro bases nacionales a la base del total."],["¿Cuánto cambia España al aplicar "+met[m]+" en millones?",sol[1]-baseF[1],"Resta la base española a la previsión elegida."]],
    reto:"Compara WLS y MinT en 2024 y 2025. Repite con información trimestral. ¿Defenderías el mismo método ante los cuatro países?",
    archivos:replicaTurismo(config),siguiente:[base+"metodos","Volver a la reconstrucción trimestral"],otro:["#/ficha/16.04","Conciliación de previsiones"]
  };
}
import {estudioBanca} from "./estudioBanca.js";
import {estudioDuracion} from "./estudioDuracion.js";
import {estudioFabrica} from "./fabrica.js";
import {estudioFiscal} from "./avanzado/fiscalidad.js";
import {estudioCiclo} from "./avanzado/ciclo.js";
import {estudioFusion} from "./avanzado/fusiones.js";
import {estudioBvar} from "./avanzado/bvar.js";
import {estudioCurva} from "./avanzado/curva.js";
import {estudioMonetario} from "./avanzado/monetario.js";
import {estudioEstructural} from "./avanzado/estructural.js";
import {estudiosTerritorio} from "./avanzado/territorio.js";
import {estudioMesa} from "./avanzado/mesaEstadistica.js";
export const preparar={mesa:estudioMesa,...estudiosTerritorio,estructural:estudioEstructural,monetario:estudioMonetario,fusiones:estudioFusion,bvar:estudioBvar,curva:estudioCurva,reformairpf:estudioFiscal,recesiones:estudioCiclo,banca:estudioBanca,duracion:estudioDuracion,fabrica:estudioFabrica,metodos:ensayo,revisiones:ediciones,turismo,conjunto:estudioConjunto};
