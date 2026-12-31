import {conjunto} from "./conjunto.js";
import {replicaConjunto} from "./replicaConjunto.js";
import {ramas} from "./datos/jerarquiaCNTR.js";
import {trimestres as d,totalAjustado} from "./datos/metodos.js";
import {fmt} from "./practica.js";

const n=v=>fmt(Math.abs(v)<.005?0:v,2);
const suma=a=>a.reduce((s,x)=>s+x,0);
const residual=v=>v<1e-6?"< 1 €":n(v)+" M€";
const etiquetas=["Libre","Etapas iguales","Etapas ponderadas","Conjunta"];
const tabla=(titulo,cab,filas)=>({titulo,cab,filas});
export function estudioConjunto(config){
  const [j,,,salto,cierre]=config;
  const r=conjunto(config),{a,z,errores:e,controles}=r;
  const indices=d.map((_,t)=>t).slice(a,z),panel=[r.libre,r.etapas,r.ponderada,r.conjunta];
  const tramo=d[a].t+" a "+d[z-1].t;
  const maep=e.map(f=>suma(f.map(err=>err[0]))/ramas.length);
  const delta=ramas.map((_,i)=>e[2][i][0]-e[3][i][0]);
  const ganan=delta.filter(x=>x>0).length;
  const perfil=indices.map(t=>[d[t].t,r.ponderada[j][t]-d[t].y[j],r.conjunta[j][t]-d[t].y[j]]);
  const pico=indices.reduce((i,t)=>Math.abs(r.conjunta[j][t]-d[t].y[j])>Math.abs(r.conjunta[j][i]-d[i].y[j])?t:i,a);
  const ref=d[pico].y[j],aj=r.conjunta[j][pico];
  const descomponer=t=>[d[t].t,d[t].yB[j],d[t].yB[j]-r.conjunta[j][t],r.conjunta[j][t],
    r.conjunta[j][t]-r.banda[t],r.conjunta[j][t]+r.banda[t],d[t].y[j],r.conjunta[j][t]-d[t].y[j]];
  const auditoria=indices.map(descomponer);
  const series=indices.map(t=>[d[t].t,...panel.map(f=>f[j][t]),d[t].y[j],totalAjustado[t],
    suma(r.conjunta.map(f=>f[t]))-totalAjustado[t]]);
  const cambios=ramas.map((k,i)=>[k,...e.map(f=>f[i][0]),delta[i]]);
  const redondear=filas=>filas.map(([t,...v])=>[t,...v.map(n)]);
  const csv=["periodo,rama,bruta,estacional_conjunta,libre,etapas_iguales,etapas_ponderadas,conjunta,limite_inferior,limite_superior,referencia,total_publicado,en_evaluacion",
    ...ramas.flatMap((k,i)=>d.map((f,t)=>{
      const x=r.conjunta[i][t],amplitud=1.96*r.se[i][t];
      return [f.t,k,f.yB[i],f.yB[i]-x,...panel.map(z=>z[i][t]),x-amplitud,x+amplitud,f.y[i],totalAjustado[t],+(t>=a&&t<z)].join(",");
    }))].join("\n")+"\n";
  return {
    hipotesis:"Si una rama concentra una parte grande de la masa salarial, ¿debería absorber más descuadre? Anticipa en qué rama cambiaría tu respuesta.",
    fuente:"INE · CNTR · D.1 en millones de euros corrientes · edición del 23/12/2026. Diez ramas CNAE 2009, de 2013T1 a 2025T4. La columna de referencia es la serie publicada ajustada de estacionalidad y calendario.",
    links:[["INE · Rentas, tabla 67825","https://www.ine.es/jaxiT3/Tabla.htm?t=67825"],
      ["Benchmarking en espacio de estados","https://doi.org/10.1111/j.1751-5823.1997.tb00366.x"],
      ["Componentes estructurales","https://www.statsmodels.org/stable/generated/statsmodels.tsa.statespace.structural.UnobservedComponents.html"]],
    contexto:"Parte de la remuneración bruta trimestral. Usa su suma anual por rama como referencia. Puedes añadir el total trimestral ajustado que publica el INE. Las cifras ajustadas de cada rama permanecen fuera del modelo hasta la evaluación. La ventana cambia la puntuación y mantiene los 52 trimestres del suavizado.",
    cifras:[["MAE conjunto · "+ramas[j],n(e[3][j][0])+" M€"],["MAE por etapas con pesos",n(e[2][j][0])+" M€"],
      ["Ramas que mejoran con la conjunta",ganan+" de 10"],["Dentro de la banda del 95 %",r.cubiertos+" de "+(z-a)]],
    barras:etiquetas.map((t,i)=>[t,e[i][j][0]]),unidad:"M€",leyenda:"Error absoluto medio · "+ramas[j]+" · "+tramo,
    lectura:"En "+ramas[j]+", la estimación conjunta "+(delta[j]>=0?"reduce":"aumenta")+" el MAE en "+n(Math.abs(delta[j]))+" M€ frente al ajuste por etapas ponderado. Para las diez ramas, el MAE medio pasa de "+n(maep[2])+" a "+n(maep[3])+" M€. Cada rama pesa lo mismo en esa media.",
    tablas:[tabla("Precisión en "+ramas[j]+" y coherencia de todo el panel",["Ruta","MAE (M€)","RMSE (M€)","Mayor error (M€)","Descuadre anual máx.","Descuadre trimestral máx."],
      etiquetas.map((m,i)=>[m,...e[i][j].map(n),...controles[i].map(residual)]))],
    detalle:"¿Quién absorbe la diferencia?",
    explicacion:[
      "El modelo libre descompone cada serie bruta en nivel, estacionalidad e irregular. Conservamos el irregular en la cifra ajustada. Las rutas por etapas corrigen después el resultado, repartiendo el desfase anual a partes iguales entre los cuatro trimestres.",
      cierre?"Al cuadrar el total trimestral, la primera ruta por etapas reparte por igual y la segunda según el cuadrado de la media bruta de cada rama. La conjunta comparte esos pesos transversales, pero distribuye la corrección anual según la covarianza temporal del modelo. Compara estas dos últimas para aislar ese efecto.":"Sin el control trimestral, las dos rutas por etapas coinciden. El total publicado se usa solo para medir el descuadre. La estimación conjunta utiliza la covarianza temporal para respetar los controles anuales.",
      "El mayor error conjunto de "+ramas[j]+" en la ventana se produce en "+d[pico].t+". De "+n(d[pico].yB[j])+" M€ brutos se resta un componente estacional de "+n(d[pico].yB[j]-aj)+" M€. La cifra estimada es "+n(aj)+" M€ y la referencia publicada, "+n(ref)+" M€.",
      "Los controles se comprueban en todo el panel. Las bandas puntuales reflejan la incertidumbre del modelo con parámetros fijos. La cobertura cuenta referencias publicadas dentro de ellas. Una coincidencia baja puede señalar un supuesto demasiado rígido o diferencias en el tratamiento del calendario."
    ],
    perfil,etiquetas:["Etapas ponderadas","Conjunta"],eje:"Estimación menos referencia de "+ramas[j]+" · M€",
    datos:[tabla("MAE por rama · M€ · Ganancia = etapas ponderadas − conjunta",["Rama",...etiquetas,"Ganancia"],redondear(cambios)),
      tabla("Descomposición conjunta y banda condicional · "+ramas[j]+" · M€",["Periodo","Bruta","Estacional","Ajustada","Límite inferior","Límite superior","Referencia","Error"],redondear(auditoria)),
      tabla("Rutas de "+ramas[j]+" y cierre de las diez ramas · M€",["Periodo",...etiquetas,"Referencia","Total publicado","Suma conjunta − total"],redondear(series))],
    tituloEjemplo:"Caso resuelto · ¿Por qué importa elegir bien la comparación?",
    ejemplo:"Restaura el escenario inicial. En G–I la ruta por etapas con pesos iguales da un MAE de 314,21 M€. Al ponderar, baja a 190,13 M€. La conjunta da 223,89 M€. Frente al reparto igualitario parece una mejora de 90,32 M€, pero frente al ponderado aumenta el error en 33,76 M€. Las tres rutas cierran. Atribuir toda la diferencia al ajuste conjunto confundiría el modelo temporal con el reparto entre ramas.",
    limite:"Ejercicio retrospectivo de una sola edición. El modelo aditivo tiene parámetros docentes y carece de regresores de calendario. El error mide distancia a la publicación, que también corrige el calendario. La serie estimada no reproduce el procedimiento oficial del INE.",
    metodo:[
      "Bₜ = μₜ + Sₜ + εₜ. La serie ajustada Xₜ = Bₜ − Sₜ incluye el irregular εₜ. El nivel sigue μₜ = μₜ₋₁ + ηₜ. La estacionalidad cumple Sₜ = −Sₜ₋₁ − Sₜ₋₂ − Sₜ₋₃ + ωₜ desde el cuarto trimestre de la muestra.",
      "Todas las desviaciones se expresan respecto a la media bruta de cada rama. El nivel inicial se centra en esa media con σ del 20 %. Los tres primeros estados estacionales se centran en cero con σ del 10 %. Las innovaciones gaussianas son independientes. σ del irregular = 1 %, σ del nivel = "+n(100*r.pars.q)+" % y σ estacional = "+n(100*r.pars.w)+" %."+(salto?" En 2020T2 se añade una innovación independiente con σ del 12 %. Su signo y tamaño se estiman con los datos.":" En 2020T2 se mantiene la varianza habitual."),
      "Suavizado gaussiano de muestra completa. Con V = Var(B) y S = Var(estacionalidad), la estimación libre es x = B − S V⁻¹(B − E[B]). Su covarianza condicional es P = S − S V⁻¹ S. Las medias y varianzas de partida se tratan como conocidas.",
      "Con C X = b, la estimación conjunta es x + P C′(C P C′)⁻¹(b − Cx). La covarianza se reduce en P C′(C P C′)⁻¹ C P. La banda se calcula con ±1,96 veces la desviación condicional. Las rutas por etapas sustituyen P por la identidad o una matriz diagonal de escalas al cuadrado.",
      cierre?"Hay 130 controles anuales y 52 trimestrales. Cada T4 se deduce de los tres primeros trimestres y de las sumas anuales. R resuelve 169 restricciones independientes. El navegador y Python condicionan por bloques conservando la covarianza. Se verifican las 182 igualdades.":"Solo se imponen los 130 controles anuales, uno por rama y año. El total trimestral queda fuera de las ecuaciones.",
      "Los programas devuelven cuatro paneles y las desviaciones condicionales en orden de rama y trimestre, los dos descuadres máximos por ruta, MAE, RMSE y máximo absoluto por ruta y rama, y el número de trimestres cubiertos. El CSV de resultados identifica la ventana seleccionada."
    ],
    preguntas:[["¿Cuánto se gana en MAE al pasar de etapas ponderadas a conjunta en "+ramas[j]+" (M€)?",delta[j],"Resta el MAE conjunto al ponderado. Si el error sube, la ganancia es negativa."],
      ["¿Qué estacionalidad estimas en "+d[pico].t+" (M€)?",d[pico].yB[j]-aj,"Resta la cifra ajustada conjunta a la bruta del mismo trimestre."]],
    reto:"Activa y desactiva el total trimestral. Después permite el salto en 2020T2. Explica cuál de las dos decisiones altera más el MAE y si se mantiene la conclusión en 2022–2025.",
    archivos:replicaConjunto(config),csv,delta,
    siguiente:["#/laboratorio/investigacion/metodos","Comparar con Denton y Chow-Lin"],otro:["#/laboratorio/investigacion/ajuste","Revisar el ajuste con TRAMO-SEATS"]
  };
}
