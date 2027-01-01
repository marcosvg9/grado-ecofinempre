import {fmt} from "./comun.js";
import {contrasteEstructural,direcciones} from "./motorEstructural.js";
import {replicaEstructural,columnas} from "./replicaEstructural.js";

const dec=v=>fmt(Math.abs(v)<.00005?0:v,4);
const intervalo=(a,b)=>"["+dec(a)+" · "+dec(b)+"]";
const fred="https://fred.stlouisfed.org/series/";
const meses=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const unidad=["pp","puntos logarítmicos","pp"];
const nombre=["Paro","Industria","Tipo efectivo"];

export function estudioEstructural(config){
  const [,codigo,,anio,j,H]=config;
  const {s,pb,q,i,grupo,ir,hist,bandas,filas}=contrasteEstructural(config);
  const duracion=codigo>3?3:1;
  const serie=ir.map((f,h)=>{
    const {lp,se}=f[j];
    return {...f[j],...hist[h][j],min:bandas[h][j][0],max:bandas[h][j][1],
      lo:lp-1.96*se,hi:lp+1.96*se,fecha:meses[h%12]+" "+(anio+Math.floor(h/12))};
  });
  const a=serie[H-1],un=unidad[j];
  const marcas=[...new Set([1,3,6,12,18,24,H])].sort((a,b)=>a-b);
  const brecha=a.lp-a.bvar;
  const mensaje=H===1?"En el impacto coinciden por construcción. La proyección incluye los tres residuos contemporáneos y los mismos controles del BVAR.":a.lp*a.bvar<0?"Las dos estimaciones tienen signos opuestos. Comprueba si el signo se mantiene al cambiar de dirección o de horizonte.":"Ambos métodos dan el mismo signo. Compara la distancia entre ellos con la incertidumbre de la proyección local.";
  const impacto=ir[0].map(x=>x.bvar);
  return {
    serie,filas,vector:filas.flat(),variable:nombre[j],un,indiceInicial:H-1,
    perfil:serie.map((f,h)=>["H = "+(h+1),f.bvar,f.lp]),
    fuente:"EE. UU. · 432 meses de paro, producción industrial y tipo efectivo de los fondos federales. Datos revisados de FRED de enero de 1989 a diciembre de 2024. Las tres prácticas comparten un BVAR de tres retardos estimado sobre la muestra completa.",
    links:[["Jordà (2005)","https://doi.org/10.1257/0002828053828518"],["Banco de la Reserva de Australia · descomposiciones","https://www.rba.gov.au/publications/rdp/2024/2024-05/svar-and-decompositions.html"],...["UNRATE","INDPRO","FEDFUNDS"].map(k=>[k,fred+k])],
    contexto:"El filtro exige que una subida de tipos mantenga el tipo por encima de la referencia, el paro igual o por encima y la industria igual o por debajo durante uno o tres meses. P10, P50 y P90 eligen direcciones admisibles ordenadas por su efecto inicial sobre el tipo antes de normalizar. También puedes usar Cholesky con el tipo al final. El impulso hipotético solo afecta a las respuestas. El episodio usa las sorpresas estimadas mes a mes.",
    hipotesis:"Si impones signos durante tres meses, ¿qué esperas observar al cuarto? ¿Deberían coincidir los dos métodos a un año?",
    cifras:[["Respuestas · H = "+H,nombre[j]],["BVAR",dec(a.bvar)],["Jordà",dec(a.lp)],["Jordà menos BVAR",dec(brecha)]],
    leyenda:"Identificación por signos · direcciones de la malla",
    barras:[["Admisibles",grupo.length],["Descartadas",direcciones-grupo.length]],unidad:"",decimalesBarras:0,escalaBarras:direcciones,
    lectura:`${codigo?"La dirección elegida es la "+i+" de la malla.":"Usas Cholesky como referencia. El filtro de un mes sirve para comparar."} De ${fmt(direcciones,0)} direcciones, ${grupo.length} cumplen el filtro. A H = ${H}, la respuesta del BVAR para ${nombre[j]} abarca ${intervalo(a.min,a.max)} ${un} entre las admisibles. ${a.min<0&&a.max>0?"El signo cambia según la dirección elegida.":"El rango queda a un lado de cero o lo toca."}`,
    tablas:[{titulo:"Respuesta en el impacto · "+pb+" pb",cab:["Variable","Respuesta","Unidad"],filas:impacto.map((v,k)=>[nombre[k],dec(v),unidad[k]])}],
    detalle:"Un impulso, dos formas de estimar su trayectoria",
    explicacion:[`${mensaje} A H = ${H} la regresión de Jordà utiliza ${a.n} observaciones. Las respuestas de ${nombre[j]} se expresan en ${un}.`,
      "El intervalo de Jordà aproxima la incertidumbre estadística condicional a la identificación elegida. El rango de signos muestra qué respuestas permite la malla con los parámetros del BVAR fijos. Cada extremo puede proceder de una dirección distinta.",
      `En ${a.fecha}, la variación acumulada desde diciembre de ${anio-1} es ${dec(a.observado)} ${un}. Al retirar solo las innovaciones monetarias del episodio, el modelo reconstruye ${dec(a.sin)}. La diferencia de ${dec(a.mon)} es su contribución histórica. La base conserva los retardos iniciales y la constante.`],
    datos:[{titulo:nombre[j]+" · comparación a igual impulso ("+un+")",cab:["H","BVAR","Jordà","IC HAC 95 %","Rango por signos"],filas:marcas.map(h=>{
      const v=serie[h-1];
      return [h,dec(v.bvar),dec(v.lp),h===1?"Impacto fijado":intervalo(v.lo,v.hi),intervalo(v.min,v.max)];
    })},{titulo:"Reconstrucción acumulada · "+un,cab:["Mes","Observado","Base","Monetaria","Otras","Sin monetaria"],filas:marcas.map(h=>{
      const v=serie[h-1];
      return [v.fecha,...[v.observado,v.base,v.mon,v.otras,v.sin].map(dec)];
    })}],
    tituloEjemplo:"Caso resuelto · ¿cuánto explica el tipo en abril de 2020?",
    ejemplo:"Restaura el escenario inicial y elige H = 4. La industria acumula −18,4325 puntos logarítmicos. La base aporta +0,3261, la perturbación monetaria −3,4387 y las demás −15,3199. El contrafactual sin la primera queda en −14,9938. Cambia a Cholesky para verificar que el total observado permanece fijo aunque cambie la atribución. Una contribución alta en una pandemia puede recoger perturbaciones simultáneas mal separadas.",
    limite:"Ejercicio retrospectivo. Los signos son supuestos impuestos a la respuesta del BVAR ante una subida. Para una bajada se invierte la trayectoria. Fuera del impacto, la proyección local se estima libremente. Se usa información posterior a los episodios. La descomposición depende de la identificación, del periodo inicial y de las variables omitidas. El intervalo HAC omite la incertidumbre de la primera etapa y no es una banda simultánea.",
    metodo:[
      "BVAR(3) en Δ paro y Δ tipo en puntos porcentuales y 100 × Δ log del índice industrial. Para traducir una respuesta industrial x a porcentaje usa 100 × (exp(x/100) − 1). Mismas medias posteriores que en el taller de impulsos. Precisión de la constante 0,01 y de cada retardo l igual a λl², con prior centrada en cero.",
      "Sea P el factor triangular inferior de la covarianza posterior media. Se exploran 4096 vectores unitarios q en una malla esférica de Fibonacci. El impacto b = Pq debe elevar el tipo al menos un cuarto de su desviación residual para evitar divisiones casi nulas. Durante el periodo elegido se exige tipo positivo, paro no negativo e industria no positiva en respuestas acumuladas. No se asignan probabilidades a las direcciones.",
      `Se ordenan las direcciones por b del tipo y se redondea (N − 1) × percentil al índice más cercano desde cero. El rango abarca las direcciones aceptadas durante ${duracion} ${duracion===1?"mes":"meses"}. Dirección usada q = (${q.map(dec).join(" · ")}). Cholesky usa (0, 0, 1).`,
      "H = 1 representa el impacto. En cada H se regresan los cambios acumulados entre t y t + H − 1 sobre los tres residuos contemporáneos, la constante y los tres retardos del sistema. Se aplica el coeficiente de los residuos a b × (pb/100)/b del tipo. El BVAR itera la misma innovación. Ambas respuestas miden diferencias respecto a la trayectoria sin impulso.",
      "Intervalo puntual de Jordà con ±1,96 errores estándar Newey–West, pesos de Bartlett y H − 1 retardos. En el impacto la regresión reproduce la identidad y no se interpreta un intervalo degenerado como evidencia de precisión.",
      "En cada fecha, la sorpresa monetaria es q′P⁻¹eₜ. Multiplica esa sorpresa por b para obtener el componente monetario y réstalo de eₜ para obtener el resto. Se propagan ambos componentes sin constante y con condiciones iniciales nulas. La base usa la constante, los tres retardos previos y cero innovaciones. Observado = base + monetaria + otras. El contrafactual mantiene base y otras.",
      "La salida contiene 24 horizontes por tres variables (0 paro, 1 industria, 2 tipo). El mes H se cuenta desde enero del episodio. La dirección −1 indica Cholesky. La sorpresa se expresa en unidades de la innovación estructural. "+columnas],
    preguntas:[["¿Cuánto da Jordà menos BVAR en H = "+H+"?",brecha,"Resta la respuesta del BVAR a la proyección local."],["¿Cuál es la variación acumulada sin la perturbación monetaria en "+a.fecha+"?",a.sin,"Resta la contribución monetaria a lo observado o suma la base y las demás contribuciones."]],
    reto:"Compara P10 y P90 en el mismo episodio. Después cambia solo el impulso de +25 a +50 pb y explica por qué las contribuciones históricas permanecen iguales.",
    archivos:replicaEstructural(s.csv,config),csv:columnas.replaceAll(" ",",")+"\n"+filas.map(f=>f.join(",")).join("\n")+"\n",
    nombreCSV:"contraste-estructural-"+config.slice(0,4).join("-")+".csv",textoCSV:"Descargar las tres variables y los 24 meses",
    siguiente:["#/ficha/23.05","Estudiar las proyecciones locales"],otro:["#/laboratorio/investigacion/monetario","Volver al BVAR estructural"]
  };
}
