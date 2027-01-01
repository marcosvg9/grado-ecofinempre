import {ajustarMesa} from "./motorMesaEstadistica.js";
import {replicaMesa} from "./replicaMesaEstadistica.js";
import {comparables,ecuacion,paneles,periodos} from "../disenoEstadistico.js";
import {fmt} from "./comun.js";

const diccionario=[
 ["FRED · EE. UU. · 1989–2024. Series mensuales revisadas de paro, producción industrial y tipo efectivo de los fondos federales.",["UNRATE","INDPRO","FEDFUNDS"]],
 ["FRED · EE. UU. · 1990–2024. Rendimientos mensuales del Tesoro a diez años, dos años y tres meses.",["GS10","GS2","GS3M"]],
 ["Abadie y Gardeazabal · Synth · 1955–1997. PIB real anual por habitante de Andalucía, Cataluña y Madrid en miles de dólares de 1986.",[]]
];
const f=x=>fmt(Math.abs(x)<.000005?0:x,5);
const tabla=(titulo,cab,filas)=>({titulo,cab,filas});
const nombre=c=>ecuacion(c).slice(1).join(" + ");
export function estudioMesa(c,guardado=null){
 const [d,,, ,mask]=c;
 const r=ajustarMesa(c),{filas,prueba,beta,hc,se,n,reserva,rmse,mae,ref,dw,ganancia}=r;
 const [fuente,series]=diccionario[d], [y,...terminos]=ecuacion(c);
 const hayA=guardado&&comparables(c,guardado),a=hayA?ajustarMesa(guardado):null;
 const comparacion=guardado?hayA?
  "El RMSE actual menos el del modelo A es "+f(rmse-a.rmse)+". "+(Math.abs(rmse-a.rmse)<1e-8?"Empate en la reserva.":rmse<a.rmse?"La ecuación actual reduce el error.":"El modelo A da menos error."):
  "Para comparar con A, iguala los datos, la variable dependiente, su transformación y la reserva final.":"Guarda la ecuación como A y cambia un supuesto para comparar en el mismo periodo.";
 const primera=prueba[0],ultimo=prueba.at(-1),fin=filas[n-1][0];
 const comparar=(et,c,x)=>[et,nombre(c),f(x.r2),f(x.mae),f(x.rmse)];
 const csv=["fecha,muestra,observado,estimado,error,media_entrenamiento"+(a?",estimado_A":""),
 ...r.resultados.map(([t,...v],i)=>[t,i<n?"ajuste":"prueba",...v,...a?[a.resultados[i][2]]:[]].join(","))].join("\n")+"\n";
 const cambio=c[2]===0?"en niveles":c[2]===1?"en primeras diferencias":c[2]===2?"en logaritmos":"en puntos logarítmicos";
 return {mesa:r,comparacion,guardado,a,fuente:fuente+" En el CSV, v1, v2 y v3 corresponden en orden a "+paneles[d][1].join(", ")+".",
 links:series.length?series.map(s=>[s,"https://fred.stlouisfed.org/series/"+s]):[["Synth · Panel regional","https://search.r-project.org/CRAN/refmans/Synth/html/basque.html"]],
 contexto:"La ecuación predice un periodo por delante. Elige Y y las explicativas X. Los coeficientes de la ecuación actual se fijan antes de la prueba. En la reserva se incorporan los valores observados de periodos anteriores, sin volver a estimar.",
 hipotesis:"Elige una explicación económica antes de ver el error. ¿Qué información adicional debería aportar X frente a usar solo el pasado de Y?",
 cifras:[["R² de ajuste",f(r.r2)],["RMSE de prueba",f(rmse)],["Mejora sobre la media",fmt(ganancia,2)+" %"],["Durbin–Watson",f(dw)]],
 leyenda:"Error en la reserva · "+primera[0]+" a "+ultimo[0],unidad:"",decimalesBarras:5,
 barras:[["Media de ajuste",ref],...a?[["Modelo A",a.rmse]]:[],["Modelo actual",rmse]],
 lectura:"Para "+y+", el error cuadrático medio en raíz (RMSE) "+(Math.abs(ganancia)<1e-8?"iguala la referencia":(ganancia>0?"es menor":"es mayor")+" en un "+fmt(Math.abs(ganancia),2)+" % respecto a la media de entrenamiento")+". Un RMSE menor mejora la predicción. El error absoluto medio (MAE) da menos peso a los fallos extremos.",
 tablas:[tabla("Especificaciones · "+y,["Modelo","Regresores","R² ajuste","MAE prueba","RMSE prueba"],[...a?[comparar("A",guardado,a)]:[],comparar("Actual",c,r)]),
 tabla("Coeficientes de ajuste · "+filas[0][0]+" a "+fin,["Regresor","Estimación","EE clásico","EE HC1"],terminos.map((t,j)=>[t,f(beta[j]),f(se[j]),f(hc[j])]))],
 detalle:"¿En qué periodos falla la ecuación?",
 explicacion:["Ajuste con "+n+" observaciones hasta "+fin+". Prueba en los últimos "+reserva+" "+periodos(d)+". El gráfico muestra la variable "+cambio+". "+(mask?"Todas las explicativas externas usan el mismo retardo.":"Sin X externas, su transformación y su retardo quedan inactivos."),
 "Un residuo positivo indica que el modelo se quedó corto. Durbin–Watson mide cuánto difieren residuos consecutivos en el ajuste. Un valor próximo a dos es orientativo. Con Y retardada evita usar las tablas convencionales del contraste.",
 comparacion],
 perfil:prueba.map(f=>f.slice(0,3)),etiquetas:["Observado","Previsto"],eje:y,indiceInicial:0,
 datos:[tabla("Pronósticos de un paso",["Fecha","Observado","Previsto","Error",...a?["Previsto A"]:[]],prueba.map(([t,v,p,e],i)=>[t,f(v),f(p),f(e),...a?[f(a.prueba[i][2])]:[]]))],
 tituloEjemplo:"Caso resuelto · Primer error de prueba",ejemplo:"En "+primera[0]+" se observa "+f(primera[1])+" y se predice "+f(primera[2])+". La resta da "+f(primera[3])+". La referencia constante para toda la reserva es "+f(r.base)+".",
 limite:"Ejercicio retrospectivo con series revisadas y sin calendarios de publicación. Una relación predictiva no identifica causalidad. Las tendencias comunes pueden inflar el R² en niveles. Si has elegido el modelo tras explorar la reserva, su precisión necesita una nueva evaluación independiente.",
 metodo:["MCO con constante. Δ es la resta respecto al periodo anterior. 100 Δln aproxima el crecimiento porcentual. La transformación se aplica antes del retardo. Se descartan los primeros "+r.inicio+" periodos en todas las especificaciones para conservar una muestra común.",
 "R² = 1 − SSE/SST en ajuste. EE clásico usa SSE/(n − k). Para HC1 se ponderan los cuadrados de los residuos por las columnas de (X′X)⁻¹X′, con corrección n/(n − k). HC1 admite heterocedasticidad y no corrige autocorrelación. DW = Σ(eₜ − eₜ₋₁)² / Σeₜ².",
 "Las réplicas reproducen la ecuación actual. Imprimen n, k, media de ajuste, R², DW, MAE, RMSE, RMSE de referencia, coeficientes, errores estándar clásicos y HC1 y ternas de observado, previsto y error en orden cronológico. Recupera A para descargar su réplica."],
 preguntas:[["¿Cuál es el primer error de la reserva?",primera[3],"Resta la previsión al valor observado en "+primera[0]+"."],["¿Qué mejora porcentual obtienes frente a la media?",ganancia,"Calcula 100 × (1 − RMSE actual / RMSE de referencia) con valores sin redondear. Puede ser negativa."]],
 reto:"Compara el modelo elegido en validación con el actual. ¿Cambia tu conclusión al alargar los bloques o al duplicar la volatilidad? Distingue la diferencia de RMSE de la cobertura predictiva.",
 archivos:replicaMesa(c),csv,nombreCSV:"estimacion-"+c.join("-")+".csv",textoCSV:"Descargar ajuste, previsiones y residuos",
 siguiente:["#/ficha/4.06","Diagnosticar los residuos"],otro:["#/laboratorio/investigacion/bvar","Probar un VAR bayesiano"]};
}
