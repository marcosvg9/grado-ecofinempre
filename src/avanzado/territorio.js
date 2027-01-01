import {espacial,sintetico,desigualdad,nombres} from "./motorTerritorio.js";
import {replica} from "./replicaTerritorio.js";
import {fmt} from "./comun.js";
const f=v=>fmt(v,4),pct=v=>fmt(100*v,2)+" %";
const tabla=(titulo,cab,filas)=>({titulo,cab,filas});
const nombre=id=>nombres[id-2];
const raiz="#/laboratorio/investigacion/";
const fuente="Abadie y Gardeazabal · Panel basque de Synth, España, 1955–1997. PIB real por habitante en miles de dólares de 1986, redondeado a seis decimales. Se excluye el agregado español.";
const links=[["Diccionario del panel","https://search.r-project.org/CRAN/refmans/Synth/html/basque.html"],["Estudio original","https://doi.org/10.1257/000282803321455188"]];
const salida=(id,c,cab,filas)=>({archivos:replica(id,c),graficoES:id,nombreCSV:id+"-"+c.join("-")+".csv",textoCSV:"Descargar resultados",csv:[cab,...filas].map(v=>v.join(",")).join("\n")+"\n"});
function mapa(c){
 const [year,orden]=c,r=espacial(c),{I,p,sar,sem,ols,filas}=r;
 const modelos=[ols,sar,sem],et=["MCO","SAR","SEM"];
 const coincide=filas.filter(([,a,b])=>a*b>0).length;
 return {...salida("espacial",c,["id","log_centrado","retardo","I_local"],filas),r,fuente,links,
 contexto:"Estudia las 15 comunidades peninsulares. Una frontera terrestre une dos regiones. Amplía la red a los vecinos de los vecinos para comprobar si la conclusión depende de la escala. El mapa es esquemático y el grafo determina las conexiones.",
 hipotesis:"Si una región está por encima de la media logarítmica, ¿esperas encontrar también por encima a sus vecinas?",
 cifras:[["I de Moran",f(I)],["p unilateral",fmt(p,3)],["ρ del SAR",fmt(sar.r)],["λ del SEM",fmt(sem.r)]],
 barras:[["Mismo signo",coincide],["Resto",15-coincide]],decimalesBarras:0,leyenda:"Región y entorno en "+year,unidad:"CC. AA.",
 lectura:"Bajo asignación aleatoria, E[I] = −1/14. En "+Math.round(p*1000-1)+" de 999 permutaciones la I alcanza o supera la observada. "+(p<.05?"Hay evidencia de agrupación positiva al 5 % en este contraste.":"El contraste unilateral no detecta agrupación positiva al 5 %.")+" Si exploraste varias fechas, interpreta el resultado como exploratorio.",
 tablas:[tabla("Log del PIB por habitante en "+year+" según su log en 1955",["Modelo","Parámetro espacial","Constante","Pendiente","Log L"],modelos.map(({r,alpha,beta,logL},i)=>[et[i],i?fmt(r):"—",f(alpha),f(beta),f(logL)]))],
 detalle:"¿Dónde se concentra la asociación?",
 explicacion:["Selecciona una comunidad. El signo de z indica su posición respecto a la media de los logaritmos. Wz es el promedio de los desvíos de sus vecinas. Una contribución local positiva también puede corresponder a valores bajos rodeados de valores bajos.",
 "MCO ignora la red. SAR incluye el resultado de los vecinos en la ecuación. En SEM la dependencia está en los errores. En el SAR, si el log inicial de todas las regiones aumenta en una unidad, el cambio ajustado común es β/(1 − ρ) = "+f(sar.beta/(1-sar.r))+". La pendiente aislada omite la realimentación.",
 "Las log-verosimilitudes comparan ajustes en la misma muestra. "+([sar,sem].some(x=>Math.abs(x.r)===.9)?"Algún óptimo alcanza el extremo de la malla. Evita interpretar esa cifra como un máximo interior.":"Ambos óptimos están en el interior de la malla.")],
 datos:[tabla("Auditoría del mapa",["Comunidad","Vecinos","z","Wz","I local"],filas.map(([id,...v],i)=>[nombre(id),r.red[i].length,...v.map(f)]))],
 tituloEjemplo:"Caso resuelto · Del índice local al global",ejemplo:"Con pesos por filas, I local = 15 zᵢ(Wz)ᵢ / Σz². La suma de los quince índices locales es "+f(15*I)+". Al dividir entre 15 recuperas "+f(I)+". Un índice local aislado no es una prueba de significación.",
 limite:"La red excluye islas para evitar enlaces arbitrarios. Son quince observaciones con el mismo peso. El contraste usa el nivel logarítmico, sin condicionar por la renta inicial. La correlación puede reflejar factores comunes.",
 metodo:["W reparte un peso unitario entre "+(orden===1?"vecinos directos":"vecinos únicos a uno o dos pasos")+", sin incluir la propia comunidad. I = z′Wz / z′z. Se permuta z con Fisher–Yates y generador multiplicativo 16807 módulo 2147483647, semilla 127. p = (1 + excedencias) / 1000.",
 "Para B = I − rW, SAR ajusta By sobre 1 y x. SEM ajusta By sobre B1 y Bx. En cada punto entre −0,90 y 0,90 con paso 0,05, se suma log|det B| a la log-verosimilitud gaussiana con varianza SSE/15.",
 "Salida de R y Python en orden de lectura. I, p, parámetros de MCO, SAR y SEM (r, constante, pendiente y log L) y filas del CSV de resultados."],
 preguntas:[["¿Cuánto vale la esperanza de Moran bajo permutación?",-1/14,"Calcula −1/(n − 1) con n = 15."],["¿Cuál es el multiplicador común del SAR, incluida la pendiente?",sar.beta/(1-sar.r),"Divide la pendiente SAR por 1 menos ρ."]],
 reto:"Mantén el año y amplía la red. Distingue cambios en Moran, que usa niveles, y en ρ, que condiciona por el año inicial.",
 siguiente:[raiz+"sintetico","Construir un contrafactual regional"],otro:["#/ficha/10.13","Contabilidad regional"]};
}
function control(c){
 const r=sintetico(c),[inicio,p]=c;
 const pesos=r.pesos.slice().sort((a,b)=>b[1]-a[1]);
 const lista=pesos.filter(f=>f[1]>1e-8);
 return {...salida("sintetico",c,["year","observado","sintetico","brecha"],r.perfil.map(([t,y,s])=>[t,y,s,y-s])),r,fuente,links,
 contexto:"Construye una referencia para el País Vasco ante el conflicto estudiado por Abadie y Gardeazabal. Fijamos 1970 como corte docente. Ajusta únicamente con valores anteriores. Después examina el error previo, los pesos y los falsos tratamientos.",
 hipotesis:"¿Qué le pasará al ajuste previo si retiras Madrid? Anticipa el cambio antes de consultar la brecha.",
 cifras:[["RMSPE previo",f(r.pre)],["RMSPE posterior",f(r.post)],["Brecha media desde 1970",f(r.delta)],["Posición por cociente",r.rango+" de "+(r.placebos.length+1)]],
 leyenda:"Peso de los donantes activos",barras:lista.map(([id,w])=>[nombre(id),100*w]),decimalesBarras:2,unidad:"%",
 lectura:nombre(pesos[0][0])+" aporta el "+pct(pesos[0][1])+" del sintético. "+(pesos[0][1]>.8?"La referencia depende mucho de una región.":"Examina qué ocurre si prescindes de un donante con peso alto."),
 tablas:[],detalle:"¿Cuándo se separan las trayectorias?",
 explicacion:["La línea discontinua resume el PIB por habitante de los donantes con pesos fijos desde "+inicio+". Los años anteriores a "+inicio+" quedan fuera del ajuste. La brecha observada menos sintética promedia "+f(r.delta)+" miles de dólares en 1970–1997.",
 "En cada placebo tratamos otra región como si hubiera recibido la intervención. El País Vasco queda fuera de todos los grupos donantes. Un ajuste previo deficiente puede hacer que un cociente parezca pequeño."],
 datos:[tabla("Raíz del error cuadrático medio · todos los placebos",["Comunidad","Previo","Posterior","Post / pre"],[[17,r.pre,r.post,r.ratio],...r.placebos].sort((a,b)=>b[3]-a[3]).map(([id,...v])=>[nombre(id),...v.map(f)]))],
 tituloEjemplo:"Caso resuelto · Dependencia de Madrid",ejemplo:"Con 1955–1969 y λ = 0,01, Madrid recibe el 39,22 %. Al retirarla, el RMSPE previo sube de 0,0770 a 0,1803 y la brecha media pasa de −0,8264 a −0,5811. La segunda referencia reproduce peor los años previos.",
 limite:"Adaptación con PIB rezagado y penalización cuadrática. El artículo original añade otros predictores. El corte es una convención. Anticipación, choques sectoriales y efectos en otras regiones limitan la interpretación causal. La posición entre placebos es descriptiva.",
 metodo:["Minimiza la media de (y − Xw)² más "+fmt(p/100)+" Σw², con w ≥ 0 y Σw = 1. Se transfiere peso entre coordenadas hasta que la diferencia entre el mayor componente activo de Qw y el menor de todos es inferior a 10⁻¹³. Q = D′D/T + λI con D = X − y1′.",
 "RMSPE = raíz de la media de brechas al cuadrado. El rango descendente incluye todos los placebos, incluso los de mal ajuste. La salida contiene RMSPE previo, posterior, cociente, brecha media y rango. Siguen pares de ID y peso, trayectorias anuales y placebos por ID."],
 preguntas:[["¿Cuántas veces es el RMSPE posterior respecto al previo?",r.ratio,"Divide el RMSPE posterior por el previo. Usa las cifras completas de la réplica."],["¿Cuál es la brecha media en dólares de 1986?",1000*r.delta,"Multiplica la media de las brechas sin redondear por mil. Usa el CSV de resultados."]],
 reto:"Compara el modelo completo y el que excluye Madrid. Evalúa el cambio de RMSPE y explica cuál defenderías sin usar datos posteriores para seleccionar el modelo.",
 siguiente:[raiz+"desigualdad","Investigar el gasto de los hogares"],otro:["#/ficha/20.07","Revisar el control sintético"]};
}
function reparto(c){
 const r=desigualdad(c),{antes:a,fin:b,filas,entre,dentro}=r;
 const etiqueta=i=>c[2]?(i===5?"5 o más":i+" pers."):["","1 · menor","2","3","4","5 · mayor"][i];
 return {...salida("desigualdad",c,["percentil","antes_pct","despues_pct"],r.perfil),r,
 fuente:"Delgado y Mora · BudgetFood, Ecdat. España, 1980. Una observación por hogar, con igual peso. Se usa el gasto total redondeado a unidades y el número de miembros. El CSV incluye además tamaño de municipio, fracción de alimentación y edad de referencia.",
 links:[["Diccionario de BudgetFood","https://search.r-project.org/CRAN/refmans/Ecdat/html/BudgetFood.html"]],
 contexto:"Elige la unidad de análisis. El simulador retira una fracción del gasto ajustado de cada hogar y reparte la suma a partes iguales. El presupuesto se equilibra en las unidades de la escala elegida.",
 hipotesis:"¿Bajará el Gini un 10 % o diez puntos al repartir el 10 %? ¿Cambiará el orden de los hogares?",
 cifras:[["Gini inicial",f(a.gini)],["Gini final",f(b.gini)],["S80/S20 final",f(b.ratio)],["Theil final",f(b.theil)]],
 leyenda:"Contribuciones al Theil final",barras:[["Entre grupos",100*entre/b.theil],["Dentro de grupos",100*dentro/b.theil]],decimalesBarras:2,unidad:"%",
 lectura:"Las diferencias entre medias de los grupos explican el "+pct(entre/b.theil)+" del Theil final en sentido contable. Cambiar la agrupación redistribuye contribuciones sin alterar el índice total.",
 tablas:[tabla("Distribución del gasto ajustado",["Situación","Media","Gini","Theil","S80/S20"],[a,b].map((x,i)=>[i?"Después":"Antes",fmt(x.m),f(x.gini),f(x.theil),f(x.ratio)]))],
 detalle:"¿Qué parte recibe el 20 % de menor gasto?",
 explicacion:["La curva de Lorenz acumula hogares ordenados por gasto y su participación en el total. La diagonal representa reparto igualitario. El primer quintil pasa del "+pct(a.lorenz[20])+" al "+pct(b.lorenz[20])+".",
 "El reparto yᵢ = (1 − t)xᵢ + tμ conserva la media y el orden. Cada diferencia entre dos hogares se multiplica por 1 − t, por lo que el Gini también lo hace. Theil responde de otra forma."],
 datos:[tabla("Theil final por "+(c[2]?"miembros del hogar":"tamaño del municipio"),["Grupo","Hogares","Media","Peso en gasto","Entre","Dentro"],filas.map(([i,n,m,p,e,d])=>[etiqueta(i),n,fmt(m),pct(p),f(e),f(d)])),
 tabla("Porcentaje de gasto acumulado",["Hogares","Antes","Después"],r.perfil.filter(([k])=>k%10===0).map(([k,a,b])=>[k+" %",f(a),f(b)]))],
 tituloEjemplo:"Caso resuelto · Una transferencia proporcional",ejemplo:"Con la raíz del tamaño, el Gini parte de 0,330113. Si t = 0,10, el valor final es 0,90 × 0,330113 ≈ 0,297102. La reducción absoluta ronda 0,033 y la relativa es del 10 %.",
 limite:"Es una simulación sobre gasto observado en una muestra histórica. No estima la renta disponible actual ni incorpora cambios de conducta. Incluso al dividir por miembros, cada hogar pesa uno. El equilibrio en gasto equivalente no garantiza equilibrio en unidades monetarias originales.",
 metodo:["x = gasto / tamañoᵃ, con a igual a 0, 0,5 o 1. Lorenz interpola linealmente los cortes fraccionarios. S80/S20 = (1 − L(0,8)) / L(0,2). Gini = Σ(2i − n − 1)x₍ᵢ₎ / (n Σx).",
 "Theil T = media de (y/μ) ln(y/μ). Con cuota de gasto s de cada grupo, entre = Σs ln(μg/μ) y dentro = Σs Tg. Una contribución individual al primer sumando puede ser negativa.",
 "Las réplicas devuelven media, Gini, T y S80/S20 iniciales y finales, componentes entre y dentro, filas por grupo y coordenadas de Lorenz en porcentaje."],
 preguntas:[["¿Cuál es la reducción relativa del Gini en porcentaje?",100*(1-b.gini/a.gini),"Divide la caída absoluta por el Gini inicial y multiplica por cien."],["¿Cuánto recibe el 20 % superior tras el reparto, en porcentaje?",100*(1-b.lorenz[80]),"Resta a cien la participación acumulada del 80 % inferior."]],
 reto:"Prueba las dos agrupaciones sin cambiar el gasto y explica qué parte de la desigualdad permanece dentro de cada una.",
 siguiente:["#/ficha/10.11","Revisar la distribución de la renta"],otro:[raiz+"espacial","Volver al mapa regional"]};
}
export const estudiosTerritorio={espacial:mapa,sintetico:control,desigualdad:reparto};
