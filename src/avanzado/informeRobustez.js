import {fmt} from "./comun.js";
import {nombreVariante,repeticiones} from "./robustezMesa.js";
import {ecuacion,paneles,otros,transformaciones} from "../disenoEstadistico.js";
const f=v=>fmt(Math.abs(v)<.000005?0:v,5);
const tabla=(titulo,cab,filas)=>({titulo,cab,filas});
export function resumenRobustez(c,t){
 const {s,mc,boot,muestras,params:[nivel,,escala,semilla],contra,delta,r}=t;
 const {actual,ganador}=s;
 const variables=otros(c[1]).map(i=>paneles[c[0]][1][i]);
 const etiqueta="X₁ = "+variables[0]+" · X₂ = "+variables[1]+" · "+transformaciones[c[3]]+". Todas las ecuaciones incluyen constante.";
 const seleccion="El modelo "+ganador.id+" minimiza el RMSE entre "+s.desde+" y "+s.hasta+". Tras reestimarlo con la validación incluida, su RMSE en la prueba final es "+f(ganador.rmse)+". "+
 (ganador.actual?"Es la especificación actual.":("El modelo actual ("+actual.id+") obtiene "+f(actual.rmse)+". "+(ganador.rmse>actual.rmse?"La ventaja de validación se invierte en la prueba.":"La selección previa iguala o mejora el resultado actual.")));
 const lectura="RMSE actual menos "+contra+" = "+f(delta)+". "+(Math.abs(delta)<1e-10&&Math.abs(boot.li)+Math.abs(boot.ls)<1e-9?"Ambas series de errores tienen las mismas magnitudes a la precisión del cálculo.":boot.li>0?"El intervalo completo favorece a la referencia.":boot.ls<0?"El intervalo completo favorece a la ecuación actual.":"El intervalo incluye el cero. La comparación no separa con claridad los dos errores.");
 const cobertura="En la prueba, "+mc.aciertos+" de "+r.reserva+" observaciones caen dentro de las bandas ("+fmt(100*mc.aciertos/r.reserva,1)+" %). Amplitud media de "+f(mc.ancho)+". Una cobertura alta también puede deberse a intervalos demasiado anchos.";
 const metodos=[
  "Sensibilidad. Se comparan 20 especificaciones con igual Y y transformación de X. Los cuatro conjuntos de explicativas se combinan con o sin Y retardada y con tres retardos cuando hay X. La validación dura tanto como la prueba. Se reestima cada ecuación al cambiar de tramo. Dentro de cada tramo se predice un paso con regresores observados y coeficientes fijos. En caso de empate exacto se conserva el primer ID.",
  "Bootstrap circular emparejado. Se extraen inicios uniformes, se recorren L errores consecutivos de ambas series y se vuelve al inicio al alcanzar el final. Se recorta al tamaño de prueba. En cada réplica se recalculan los dos RMSE. Intervalo percentil central al "+nivel+" % por interpolación lineal. La frecuencia cuenta diferencias menores que −10⁻¹⁰. Depende de la estabilidad de los errores y no incorpora la búsqueda de modelos.",
  "Monte Carlo. Para cada fila x se simula una predicción puntual más σ √(x′(X′X)⁻¹x + a²) Z, con σ² = SSE/(n − k) del ajuste y a = "+fmt(escala/100)+" para la perturbación futura. Se reutilizan los mismos cuantiles de Z normal estándar en cada fecha. Son bandas puntuales gaussianas aproximadas, condicionadas a las X observadas, con errores independientes y varianza constante en el ajuste. No son trayectorias conjuntas ni intervalos robustos HC1.",
  "Reproducibilidad. "+repeticiones+" réplicas por método. Generador multiplicativo 16807 módulo 2147483647. Semilla "+semilla+" para los bloques y "+(semilla+701)+" para normales por Box–Muller. La réplica de robustez imprime los 20 modelos por ID, la elección y la diferencia de RMSE, los intervalos por longitud, σ, aciertos, amplitud media y las bandas por fecha."
 ];
 const resultados=[
  tabla("Sensibilidad · el menor RMSE de validación decide",["ID","Además de la constante","Validación","Prueba","MAE prueba"],s.opciones.map(v=>[String(v.id),nombreVariante(v.cfg),f(v.val),f(v.rmse),f(v.mae)])),
  tabla("Bootstrap · diferencia de RMSE frente a "+contra,["Bloque","Inferior","Superior","Gana el actual"],muestras.map(v=>[v.L,f(v.li),f(v.ls),fmt(v.gana*100,1)+" %"])),
  tabla("Intervalos predictivos al "+nivel+" %",["Periodo","Observado","Previsto","Inferior","Superior","Cobertura"],mc.bandas.map(([m,y,p,l,u,k])=>[m,f(y),f(p),f(l),f(u),k?"Dentro":"Fuera"]))
 ];
 const csv=(cab,filas)=>[cab,...filas.map(f=>f.join(","))].join("\n")+"\n";
 return {etiqueta,seleccion,lectura,cobertura,metodos,resultados,
 resumen:[etiqueta,seleccion,"Referencia del bootstrap · "+(t.ref?ecuacion(t.ref).join(" · "):contra)+". Longitud elegida · "+boot.L+".",lectura,cobertura],
 descargas:[
  ["sensibilidad","20 especificaciones",csv("id,base,y,trans_y,trans_x,mascara_x,indice_retardo,ar,indice_reserva,rmse_validacion,rmse_prueba,mae_prueba,elegido",s.opciones.map(v=>[v.id,...v.cfg,v.val,v.rmse,v.mae,Number(v===ganador)]))],
  ["bootstrap","Intervalos de RMSE",csv("bloque,nivel,semilla,delta_rmse,inferior,superior,fraccion_gana",muestras.map(v=>[v.L,nivel,semilla,delta,v.li,v.ls,v.gana]))],
  ["montecarlo","Bandas por fecha",csv("fecha,observado,previsto,inferior,superior,dentro,nivel,escala_pct,semilla_normal",mc.bandas.map(v=>[...v,nivel,escala,semilla+701]))]
 ]};
}
export function anexarRobustez(r,res){
 return {...r,explicacion:[...r.explicacion,...res.resumen],metodo:[...r.metodo,...res.metodos],
  datos:[...res.resultados,...r.datos]};
}
