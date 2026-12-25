import fuentes from "./recursos.js";

const media=x=>x.reduce((s,v)=>s+v,0)/x.length;
const suma=x=>x.reduce((s,v)=>s+v,0);
export const fmt=(n,d=2)=>n.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d});
const obs=id=>fuentes[id].csv.trim().split("\n").slice(1).map(l=>l.split(","));
const documentacion=nombre=>"https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/"+nombre+".html";
const intervalos=(desde,hasta,paso=1)=>Array.from({length:Math.floor((hasta-desde)/paso)+1},(_,i)=>desde+i*paso);
const control=(nombre,variable,defecto,valores,etiqueta=String)=>({nombre,variable,defecto,valores,etiqueta});
const cntr=obs(21);
const meses="ene feb mar abr may jun jul ago sep oct nov dic".split(" ");
const referencias={
  20:["Seatbelts · Gran Bretaña, 1969–1984",documentacion("UKDriverDeaths")],
  21:["INE · CNTR, PIB por rentas","https://www.ine.es/jaxiT3/Tabla.htm?t=67825"],
  22:["AirPassengers · Box y Jenkins, 1949–1960",documentacion("AirPassengers")],
  23:["UKgas · Reino Unido, 1960–1986",documentacion("UKgas")],
  24:["INE · Tablas Input-Output 2024, provisionales","https://www.ine.es/dyngs/Prensa/TIO2024.htm"],
  31:["state.x77 y state.region · Estados Unidos",documentacion("state")],
};

// Cada escenario produce las magnitudes de la práctica y los puntos del gráfico.
// Los programas en R y Python se ejecutan por separado, con los mismos datos.
export const casos=[
  {
    id:20,tema:"20.04",titulo:"¿Qué cambió al exigir el cinturón?",
    metodo:"Diferencias en diferencias",unidad:"pasajeros al mes",
    contexto:"Gran Bretaña introdujo la obligación el 31 de enero de 1983. Compara los pasajeros fallecidos o heridos graves en asientos delanteros y traseros. Empieza en febrero para evitar el mes de transición.",
    datos:"Serie mensual. Delante y detrás son recuentos de pasajeros, sin conductores. La variable ley identifica los meses posteriores a la entrada en vigor.",
    controles:[control("Año de comparación","inicio",1983,[1981,1982,1983],v=>v===1983?"1983 · cambio legal":v+" · placebo"),
      control("Ventana común","meses",11,[4,6,9,11],m=>"Febrero a "+meses[m]+".")],
    tareas:["Cambio medio delante","Cambio medio detrás","Diferencia de cambios"],
    unidades:["personas/mes","personas/mes","personas/mes"],
    reto:"Resta las medias de los mismos meses del año anterior en cada grupo. Después resta el cambio trasero del delantero.",
    lectura:["¿Qué impide interpretar el contraste como vidas salvadas?",2,
      "Falta dividir los recuentos entre doce","Las dos muestras tienen igual duración","Mezcla muertes y lesiones, sin medir la exposición ni asegurar tendencias paralelas"],
    limite:"Las plazas traseras podrían verse afectadas por cambios de ocupación. Los recuentos de dos grupos de tamaño distinto tampoco garantizan tendencias paralelas en niveles. Una diferencia pequeña en el placebo ayuda a diagnosticar, pero no demuestra identificación.",
    calcular(ano,n){
      const filas=obs(20);
      const periodo=a=>filas.filter(([m])=>+m.slice(0,4)===a&&+m.slice(-2)>=2&&+m.slice(-2)<2+n);
      const antes=periodo(ano-1),despues=periodo(ano);
      const cambios=[1,2].map(j=>despues.map((f,i)=>f[j]-antes[i][j]));
      const [x,y]=cambios.map(media);
      return {valores:[x,y,x-y],cab:["Mes","Delante · variación","Detrás · variación"],
        filas:cambios[0].map((v,i)=>[meses[i+1],v,cambios[1][i]]),
        pasos:[1,2].map((j,i)=>`${i?"Detrás":"Delante"} · ${fmt(media(despues.map(f=>+f[j])))} − ${fmt(media(antes.map(f=>+f[j])))} = ${fmt([x,y][i])} al mes.`)
          .concat(`${fmt(x)} − (${fmt(y)}) = ${fmt(x-y)}. ${ano===1983?"El contraste coincide con la reforma.":"Ambos años preceden a la reforma. El contraste mide una divergencia previa."}`)};
    }
  },
  {
    id:21,tema:"21.04",titulo:"¿Más salario por hora o más horas?",
    metodo:"Descomposición de la remuneración",unidad:"variación interanual (%)",
    contexto:"Una empresa compara el crecimiento de los ingresos por puesto y por hora. Utiliza el agregado español para averiguar cuánto cambia la lectura cuando varía la jornada efectiva.",
    datos:"CNTR ajustada de estacionalidad y calendario, edición del 30/10/2026 conservada en el grado. D.11 y D.12 en millones de euros, horas y puestos equivalentes asalariados en miles. Series CNTR7365, CNTR7368, CNTR8136 y CNTR8214.",
    controles:[control("Trimestre","fila",15,intervalos(5,15),i=>cntr[i-1][0]),
      control("Numerador","cotizaciones",0,[0,1],i=>i?"D.1 · Incluye cotizaciones empresariales":"D.11 · Sueldos y salarios")],
    tareas:["Importe por hora","Horas por puesto equivalente","Importe por puesto equivalente"],
    unidades:["%","%","%"],
    reto:"Calcula los tres cocientes para el trimestre elegido y para el mismo trimestre del año anterior. Convierte cada cociente en tasa interanual.",
    lectura:["Si suben el importe por hora y las horas por puesto, ¿cómo combinas sus tasas decimales?",0,
      "Multiplico sus factores de crecimiento y resto uno","Sumo las dos tasas sin interacción","Resto las horas al importe por hora"],
    limite:"Un puesto equivalente a tiempo completo puede representar varias jornadas parciales. La remuneración agregada puede cambiar por composición sectorial. Para aislarla hacen falta datos desagregados.",
    calcular(i,c){
      const base=f=>[(+f[1]+c*f[2])*1000/f[4],f[4]/f[3],(+f[1]+c*f[2])*1000/f[3]];
      const tasas=k=>base(cntr[k]).map((v,j)=>100*(v/base(cntr[k-4])[j]-1));
      const valores=tasas(i-1),a=base(cntr[i-5]),b=base(cntr[i-1]);
      return {valores,cab:["Periodo","Por hora","Por puesto"],
        filas:cntr.slice(4).map(([p],k)=>[p,tasas(k+4)[0],tasas(k+4)[2]]),
        pasos:["€/hora","horas/puesto","€/puesto"].map((u,j)=>`${fmt(a[j],4)} → ${fmt(b[j],4)} ${u}. Al dividir el nivel final por el inicial y restar la unidad se obtiene ${fmt(valores[j])} %.`),
        detalle:`Comprobación multiplicativa · (1 + ${fmt(valores[0]/100,6)}) × (1 + ${fmt(valores[1]/100,6)}) − 1 = ${fmt(valores[2])} %.`};
    }
  },
  {
    id:22,tema:"22.02",titulo:"¿Mejora el pronóstico al penalizar la pendiente?",
    metodo:"Regresión ridge y validación temporal",unidad:"miles de pasajeros",
    contexto:"Predice los doce meses de un año antes de observar el primero. El modelo usa como predictor el mismo mes del año anterior. El rival estacional se limita a repetirlo.",
    datos:"Pasajeros aéreos internacionales por mes, en miles. El primer par de entrenamiento relaciona enero de 1949 con enero de 1950. La muestra de estimación termina en diciembre del año anterior al de prueba.",
    controles:[control("Año de prueba","prueba",1960,[1956,1957,1958,1959,1960]),
      control("Penalización relativa α","penalizacion",.1,[0,.01,.05,.1,.25,.5,1,2],v=>v?fmt(v):"0 · Mínimos cuadrados")],
    tareas:["Pendiente estimada","Error absoluto medio del modelo","Error absoluto medio estacional"],
    unidades:["coeficiente","miles","miles"],
    reto:"Centra x e y en las medias de entrenamiento. Divide la suma de productos cruzados por (1 + α) veces la suma de cuadrados de x. Compara los errores absolutos medios de los doce meses.",
    lectura:["¿Cómo compararías penalizaciones antes de publicar un error final?",1,
      "Eligiendo el mínimo del propio año de prueba","Validando en años anteriores y reservando otro año intacto","Barajando todos los meses antes de estimar"],
    limite:"La penalización es relativa a la suma de cuadrados centrados del predictor. El intercepto queda libre. Si eliges α viendo el año de prueba, ese año ya es validación y necesitas otro periodo para evaluar.",
    calcular(ano,alfa){
      const f=obs(22),y=f.map(x=>+x[1]),t=(ano-1949)*12;
      const x=y.slice(0,t-12),z=y.slice(12,t),mx=media(x),mz=media(z);
      const xx=suma(x.map(v=>(v-mx)**2)),xy=suma(x.map((v,i)=>(v-mx)*(z[i]-mz)));
      const b=xy/(xx*(1+alfa));
      const filas=meses.map((m,i)=>[m,y[t+i],mz+b*(y[t+i-12]-mx),y[t+i-12]]);
      const mae=j=>media(filas.map(v=>Math.abs(v[1]-v[j])));
      return {valores:[b,mae(2),mae(3)],cab:["Mes","Observado","Ridge","Estacional"],filas,
        pasos:[`Con ${x.length} pares, Sxy = ${fmt(xy)} y Sxx = ${fmt(xx)}. La pendiente es ${fmt(b,5)} y el intercepto es ${fmt(mz-b*mx,4)}.`,
          `Enero · ${fmt(mz)} + ${fmt(b,5)} × (${y[t-12]} − ${fmt(mx)}) ≈ ${fmt(filas[0][2])}. El valor observado es ${y[t]}.`,
          `Al promediar los doce errores absolutos, el modelo ${mae(2)<mae(3)?"reduce":"aumenta"} el error en ${fmt(Math.abs(mae(2)-mae(3)))} miles respecto al método estacional.`]};
    }
  },
  {
    id:23,tema:"23.07",titulo:"¿Cuánto debe pesar el último trimestre?",
    metodo:"Filtro de Kalman de nivel local",unidad:"millones de termias",
    contexto:"Estima la señal que hay detrás del cambio interanual del consumo británico de gas. La diferencia respecto al mismo trimestre del año anterior elimina una estacionalidad aditiva estable.",
    datos:"Consumo trimestral en millones de termias. El estado sigue un paseo aleatorio con varianza Q. La diferencia interanual observada suma al estado un error de varianza R. Se suponen perturbaciones independientes y centradas.",
    controles:[control("Varianza del estado Q","Q",100,[0,25,100,400,1600]),
      control("Varianza de observación R","R",900,[100,400,900,2500])],
    tareas:["Última ganancia de Kalman","Raíz del error cuadrático medio a un paso · 1984–1986","Previsión para 1987T1"],
    unidades:["%","millones de termias","millones de termias"],
    reto:"Parte de nivel 0 y varianza 10.000. Desde 1961T1, pronostica con el nivel anterior más el consumo de hace cuatro trimestres. Calcula el error antes de actualizar la señal.",
    lectura:["¿Qué ocurre al aumentar R manteniendo fija la varianza predictiva?",2,
      "Aumenta la ganancia de Kalman","El filtro reproduce el dato más reciente","El filtro concede menos peso a la innovación"],
    limite:"Q y R son supuestos del ejercicio expresados en unidades al cuadrado. Las diferencias interanuales pueden tener autocorrelación. El error histórico de los últimos doce trimestres no es un intervalo predictivo.",
    calcular(q,r){
      const datos=obs(23),y=datos.map(x=>+x[1]),filas=[];
      let s=0,p=10000,k;
      for(let i=4;i<y.length;i++){
        const pred=y[i-4]+s;
        p+=q;k=p/(p+r);s+=k*(y[i]-pred);p*=1-k;
        filas.push([datos[i][0],y[i],pred]);
      }
      const muestra=filas.slice(-12),rmse=Math.sqrt(media(muestra.map(([,a,b])=>(a-b)**2)));
      const base=y.at(-4);
      return {valores:[100*k,rmse,base+s],filas:muestra,cab:["Trimestre","Observado","A un paso"],
        pasos:[`Suma Q a la varianza anterior. La ganancia K es esa varianza predictiva dividida por ella misma más R. El último K es ${fmt(100*k)} %.`,
          `Añade K veces el error al nivel y multiplica la varianza predictiva por (1 − K). La raíz de la media de los últimos doce errores al cuadrado da ${fmt(rmse)}.`,
          `El nivel estimado acaba en ${fmt(s)}. Súmalo a los ${fmt(base)} de 1986T1 para obtener ${fmt(base+s)} millones de termias en 1987T1.`]};
    }
  },
  {
    id:24,tema:"24.05",titulo:"La producción que requiere una cesta de demanda",
    metodo:"Multiplicadores de Leontief",unidad:"millones de euros",
    contexto:"Reparte un aumento hipotético de demanda final entre vehículos de motor y educación. Estima la producción directa e indirecta con los coeficientes de la inversa total publicados por el INE.",
    datos:"Selección de cinco multiplicadores de producción de 2024, redondeados por el INE. La cesta utiliza vehículos (3,13) y educación (1,37). Los importes de demanda son supuestos del ejercicio.",
    controles:[control("Demanda adicional (M€)","millones",100,[25,50,100,250,500,1000]),
      control("Porcentaje de vehículos","porcentaje",60,intervalos(0,100,10),v=>v+" % · Educación "+(100-v)+" %")],
    tareas:["Multiplicador de la cesta","Producción total requerida","Producción indirecta requerida"],
    unidades:["€/€","M€","M€"],
    reto:"Pondera los dos multiplicadores según el destino del gasto. Multiplica el resultado por el aumento de demanda y separa el primer euro de producción por euro demandado.",
    lectura:["¿Qué representa la cifra total calculada?",1,
      "El aumento del PIB español","Producción bruta de origen nacional e importado","La renta disponible generada por el gasto"],
    limite:"Los coeficientes se mantienen fijos. Sin separar las importaciones y aplicar coeficientes de valor añadido o de empleo no puedes deducir el PIB nacional ni los puestos creados. La demanda inducida por las rentas de los hogares queda fuera.",
    calcular(d,p){
      const m=Object.fromEntries(obs(24)),v=d*p/100,e=d-v;
      const total=v*m.Automoción+e*m.Educación;
      return {valores:[total/d,total,total-d],cab:["Vehículos","Total","Indirecta"],
        filas:intervalos(0,100,10).map(i=>{
          const x=d*(i*m.Automoción+(100-i)*m.Educación)/100;
          return [i+" %",x,x-d];
        }),pasos:[`${fmt(v)} M€ van a vehículos y ${fmt(e)} M€ a educación. El promedio ponderado es ${fmt(total/d,4)} euros de producción por euro de demanda.`,
          `Vehículos requieren ${fmt(v*m.Automoción)} M€ y educación ${fmt(e*m.Educación)} M€. En conjunto, ${fmt(total)} M€.`,
          `La producción directa son ${fmt(d)} M€. Al descontarla quedan ${fmt(total-d)} M€ de requerimientos indirectos.`]};
    }
  },
  {
    id:31,tema:"31.02",titulo:"¿Corregir los pesos mejora siempre la estimación?",
    metodo:"Postestratificación por región",unidad:"dólares por habitante",
    contexto:"Cubre parte de los 50 estados de EE. UU. y estima la media simple de sus rentas per cápita de 1974. La población completa permite medir el error que normalmente desconocemos.",
    datos:"state.x77 aporta la renta per cápita estatal de 1974 y la población de 1975. state.region aporta la región. Cada estado pesa lo mismo en el objetivo. La columna de población se conserva como contexto.",
    controles:[control("Estados observados","muestra",16,[16,20,25,30,40,50]),
      control("Primer estado","desfase",0,intervalos(0,49),i=>obs(31)[i][0])],
    tareas:["Media simple de la muestra","Media postestratificada","Error con signo tras ajustar"],
    unidades:["USD","USD","USD"],
    reto:"Toma estados consecutivos en el orden del CSV, volviendo al principio al llegar al final. Para cada región multiplica su media muestral por su peso real en los 50 estados. Resta a la estimación la media de los 50.",
    lectura:["¿Por qué puede empeorar la estimación ajustada?",0,
      "Los observados pueden representar mal a su propia región","Los pesos calibrados siempre suman más de 50","La calibración cambia la renta observada de cada estado"],
    limite:"Es un recorrido circular determinista. Sin un mecanismo aleatorio de selección, la variación entre arranques no es una estimación del error estándar de diseño. El objetivo es una media de estados, distinta de la renta media de los habitantes del país.",
    calcular(n,ini){
      const d=obs(31),regiones=[...new Set(d.map(x=>x[1]))],renta=a=>media(a.map(f=>+f[3]));
      const mu=renta(d);
      function estimar(inicio){
        const sub=d.concat(d).slice(inicio,inicio+n);
        const grupos=regiones.map(r=>{
          const g=sub.filter(f=>f[1]===r),N=d.filter(f=>f[1]===r).length;
          if(!g.length)throw Error("Falta la región "+r);
          return [r,N,g.length,N/g.length,renta(g)];
        });
        return [renta(sub),suma(grupos.map(([,N,,,m])=>N*m))/d.length,grupos];
      }
      const [m,a,grupos]=estimar(ini);
      const filas=intervalos(0,9).map(i=>{
        const j=(ini+i)%d.length,[simple,ajustada]=estimar(j);
        return [d[j][0],simple-mu,ajustada-mu];
      });
      return {valores:[m,a,a-mu],cab:["Inicio","Error simple","Error ajustado"],filas,
        desglose:[["Región","N","n","Peso N/n","Media"],...grupos],
        pasos:[`Los ${n} estados observados tienen una media de ${fmt(m)} USD. El primer estado es ${d[ini][0]}.`,
          `Cada estado observado recibe el peso N/n de su región. Suma las rentas ponderadas y divide por 50. Obtienes ${fmt(a)} USD.`,
          `La referencia poblacional es ${fmt(mu)}. El error pasa de ${fmt(m-mu)} a ${fmt(a-mu)} USD. Compara los valores absolutos para decidir qué estimación se acerca más.`]};
    }
  }
];
export const porBloque=Object.fromEntries(casos.map(c=>[c.id,c]));
export function escenario(c,params){
  const seleccion=c.controles.map((t,i)=>t.valores.includes(params?.[i])?params[i]:t.defecto);
  const x=c.calcular(...seleccion);
  const [q,correcta,...opciones]=c.lectura;
  const preguntas=c.tareas.map((label,i)=>({label,unidad:c.unidades[i],valor:x.valores[i]}));
  return {...x,seleccion,preguntas,lectura:{q,correcta,opciones},fuente:referencias[c.id]};
}

// Los programas descargados incluyen la instantánea del CSV y los controles elegidos.
export function archivos(c,seleccion){
  const {csv,py,r}=fuentes[c.id];
  const [x,y]=c.controles.map(t=>t.variable);
  const [a,b]=seleccion;
  const fuente="# "+referencias[c.id].join(" · ")+"\n";
  const etiquetas="# Resultados en orden: "+c.tareas.join(" / ")+"\n";
  return {csv,
    py:fuente+etiquetas+py.replace("from pathlib import Path","from io import StringIO")
      .replace(/^(\w+, \w+) = .*$/m,`${x}, ${y} = ${a}, ${b}`)
      .replace(/^with Path.*$/m,()=>`with StringIO("""${csv}""") as archivo:`),
    R:fuente+etiquetas+r.replace(/ · ejecutar desde la carpeta de los CSV/,"")
      .replace(/^\w+ <- .*\n\w+ <- .*$/m,`${x} <- ${a}\n${y} <- ${b}`)
      .replace(/^datos <- read.csv.*$/m,()=>`datos <- read.csv(text="${csv}", stringsAsFactors=FALSE)`)
  };
}
