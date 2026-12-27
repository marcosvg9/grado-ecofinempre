import {finales} from "./proyectos5.js";
import {nuevos} from "./proyectos34.js";
import {archivo,fuentes,preparar} from "./mesaPIB.js";
import {epa,dependencia} from "./seriesSEC.js";
import {programa} from "./programa.js";

const ine=t=>["INE · Tabla "+t,"https://www.ine.es/jaxiT3/Tabla.htm?t="+t];
const media=a=>a.reduce((s,v)=>s+v,0)/a.length;
const fmt=v=>v.toLocaleString("es-ES",{maximumFractionDigits:3});
const csv=(cab,filas)=>[cab,...filas.map(f=>f.join(","))].join("\n");

// La primera regla solo observa ICM. La segunda incluye el IPI del mismo mes.
// La validación no utiliza la segunda publicación del PIB.
export function compararCortes(serie){
  return serie.slice(6).map(f=>{
    const {base,pred}=preparar(serie,f.periodo);
    if(f.fechaICM>=f.fechaIPI || base.some(b=>b.fechaAvance>=f.fechaICM))
      throw Error("El primer corte requiere avances ya publicados");
    const x=media(base.map(b=>b.icm)),y=media(base.map(b=>b.avance));
    const num=base.reduce((s,b)=>s+(b.icm-x)*(b.avance-y),0);
    const den=1+base.reduce((s,b)=>s+(b.icm-x)**2,0);
    return [f.periodo,y+num/den*(f.icm-x),pred[3],f.avance];
  });
}
const panel=compararCortes(archivo);
const mae=(peso)=>media(panel.map(([,a,b,y])=>Math.abs(y-a-(b-a)*peso/100)));
const mejora=(mae(0)-mae(100))*100;
const primera=panel[0];
const historia=archivo.map(f=>[f.periodo,f.fechaICM,f.icm,f.fechaIPI,f.ipi,f.fechaAvance,f.avance]);
const cab="periodo,fecha_icm,icm,fecha_ipi,ipi,fecha_avance,avance";
const prevision={
  numero:"02",titulo:"¿Compensa esperar al dato industrial?",area:"Previsión en tiempo real",
  fichas:["4.05","15.08","15.12","23.11"],
  encargo:"La dirección quiere adelantar su informe del PIB. Compara una previsión al publicarse el comercio minorista con otra que espera al índice de producción industrial. Recomienda una fecha de cierre y cuantifica el coste en precisión.",
  decision:"Elige una regla antes de abrir la evaluación. Explica qué pérdida justificaría esperar al IPI.",
  opciones:["Cerrar con el ICM","Esperar al IPI","Promediar ambos pronósticos"],
  descripcion:"Datos iniciales de entrenamiento. ICM e IPI son tasas mensuales ajustadas del segundo mes del trimestre. El objetivo es el primer crecimiento trimestral del PIB en volumen ajustado. Todas las tasas están en %. Las fechas son de publicación.",
  campos:["Trimestre","Fecha ICM","ICM","Fecha IPI","IPI","Fecha avance","PIB"],
  filas:historia,inicial:6,
  base:csv(cab,historia.slice(0,6)),
  instrucciones:"Reestima en cada trimestre desde 2025T3 con todos los avances previos. En el primer corte ajusta PIB con ICM. En el segundo añade IPI. Usa ridge con suma de cuadrados más la suma de pendientes al cuadrado, sin estandarizar ni penalizar la constante. El error es avance menos previsión. Calcula el error absoluto medio (MAE) sobre los cinco cortes y conviértelo de puntos porcentuales a puntos básicos multiplicando por 100.",
  guia:"Centra indicadores y objetivo con medias del entrenamiento. Resuelve (X′X + I)β = X′y y recupera la constante. En una dimensión divide la suma de productos centrados por la suma de cuadrados centrados más uno. Para el segundo corte puedes seguir la réplica del proyecto del PIB.",
  ejercicios:[
    ["Previsión ICM en 2025T3 (%)",primera[1],"Usa las seis primeras filas y el ICM de la séptima."],
    ["Previsión con IPI en 2025T3 (%)",primera[2],"Incluye los dos regresores y una penalización de uno."],
    ["MAE temprano (pb)",100*mae(0),"Promedia cinco errores absolutos del primer corte."],
    ["MAE tardío (pb)",100*mae(100),"Reestima antes de predecir cada nuevo trimestre."],
    ["Ganancia de esperar (pb)",mejora,"Resta el MAE tardío al temprano sin redondear."]
  ],
  control:["Peso del pronóstico tardío (%)",0,100,50],
  simular:x=>"MAE de la combinación · "+fmt(mae(x)*100)+" pb. Cualquier peso positivo exige esperar al IPI.",
  entrega:"Compara las dos reglas con tu umbral inicial. Cita un trimestre en que esperar ayudó y otro en que perjudicó. Propón un protocolo de seguimiento.",
  solucion:`Cerraría con comercio y publicaría después una actualización identificada. Esperar cambia el MAE de ${fmt(mae(0)*100)} a ${fmt(mae(100)*100)} pb. La previsión tardía se aleja del avance en 2025T3 y se acerca en 2026T3. Comparo dos reglas completas, pues también se reestiman las pendientes. Cinco errores correlacionados ofrecen poca precisión. Congelaría pesos y calendario para la próxima evaluación y conservaría las primeras notas. Elegir el mejor peso retrospectivo exigiría validarlo de nuevo.`,
  criterios:["He separado la fecha del indicador y el periodo observado.","He justificado el coste de esperar con dos trimestres y el MAE.","He explicado por qué cinco errores no acreditan superioridad estable."],
  fuentes:archivo.flatMap(f=>fuentes(f).slice(0,3).map((url,i)=>[f.periodo+" · "+["ICM","IPI","Avance"][i],url])),
  resultados:panel,
  replica:programa("INE, primeras notas ICM, IPI y CNTR. Ridge sin estandarizar, lambda 1.",csv(cab,historia),"periodo temprano tardio avance",
`from statistics import mean
filas = list(datos)
pares = []
for i in range(6,len(filas)):
    t,fc,x,fp,z,fa,y = filas[i]
    assert fc < fp < fa and all(r[5] < fc for r in filas[:i])
    X,Z,Y = ([float(r[k]) for r in filas[:i]] for k in (2,4,6))
    u,v,w = (mean(c) for c in (X,Z,Y))
    def sc(a,b):
        return sum((p-mean(a))*(q-mean(b)) for p,q in zip(a,b))
    A,B,C = sc(X,X)+1,sc(Z,Z)+1,sc(X,Z)
    D,E = sc(X,Y),sc(Z,Y)
    h,k = float(x)-u,float(z)-v
    a,b = w+h*D/A,w+(h*(B*D-C*E)+k*(A*E-C*D))/(A*B-C*C)
    pares.append((a,b,float(y)))
    print(t,a,b,y)
m,n = (100*mean(abs(r[2]-r[j]) for r in pares) for j in (0,1))
print("control", *pares[0][:2],m,n,m-n)`,
`a <- b <- c()
for (i in 7:nrow(d)) {
  j <- seq_len(i-1)
  stopifnot(all(d$fecha_avance[j]<d$fecha_icm[i]), d$fecha_icm[i]<d$fecha_ipi[i], d$fecha_ipi[i]<d$fecha_avance[i])
  pred <- function(columnas) {
    X <- scale(as.matrix(d[j,columnas,drop=FALSE]),scale=FALSE)
    b <- solve(crossprod(X)+diag(ncol(X)),crossprod(X,d$avance[j]))
    mean(d$avance[j])+sum((unlist(d[i,columnas])-attr(X,"scaled:center"))*b)
  }
  a <- c(a,pred("icm"))
  b <- c(b,pred(c("icm","ipi")))
  cat(d$periodo[i],tail(a,1),tail(b,1),d$avance[i],"\\n")
}
y <- d$avance[7:nrow(d)]
m <- 100*mean(abs(y-a))
n <- 100*mean(abs(y-b))
cat("control",a[1],b[1],m,n,m-n,"\\n")`)
};

export const tasas=epa.map(([t,p,x,u,y])=>[t,100*x/p,100*y/u,100*x/p-100*y/u]);
const cambio=(i,j,k)=>tasas[j][k]-tasas[i][k];
const diferencia=cambio(2,4,3);
const csvEPA="anio,asal_priv,temp_priv,asal_pub,temp_pub";
const reforma={
  numero:"03",titulo:"Temporalidad tras la reforma laboral",area:"Evaluación de políticas",
  fichas:["10.02","10.15","20.04","21.05"],
  encargo:"Una comisión quiere atribuir a la reforma toda la caída de la temporalidad privada. Prepara una evaluación preliminar con la EPA, compara el sector público y determina qué afirmación puede sostenerse.",
  decision:"Elige el contraste que encabece tu nota. Explica qué pasaría sin la reforma y qué observación cuestionaría tu supuesto.",
  opciones:["Antes y después en el sector privado","Diferencia de cambios entre sectores","Trayectorias separadas por sector"],
  descripcion:"EPA anual, ambos sexos y todas las edades. Miles de personas asalariadas según su empleo principal. Los temporales son un subconjunto de cada total. Los fijos discontinuos se incluyen entre los indefinidos. Usa las medias anuales, sin sumar personas entre años.",
  campos:["Año","Privado","Temporales privados","Público","Temporales públicos"],filas:epa,inicial:3,
  base:csv(csvEPA,epa.slice(0,3)),
  instrucciones:"Divide temporales entre asalariados de cada sector. Compara 2021 con 2023, dejando 2022 como transición. Define la brecha como tasa privada menos pública. Repite el contraste antes de la reforma y amplía después el horizonte a 2025. Expresa los cambios en puntos porcentuales.",
  guia:"Si la brecha se mantuviera sin reforma, su cambio estimaría el efecto relativo bajo ausencia de otros choques diferenciales. La comparación 2019–2021 abarca la pandemia y es una prueba de fragilidad, no una validación automática.",
  ejercicios:[
    ["Cambio privado 2021–2023 (pp)",cambio(2,4,1),"Usa el total privado de cada año."],
    ["Cambio público 2021–2023 (pp)",cambio(2,4,2),"Usa el total público de cada año."],
    ["Diferencia de cambios (pp)",diferencia,"Resta el cambio público al privado."],
    ["Cambio de brecha 2019–2021 (pp)",cambio(0,2,3),"Calcula el mismo contraste dos años antes."],
    ["Cambio de brecha 2021–2025 (pp)",cambio(2,6,3),"Mantén 2021 como referencia."]
  ],
  control:["Cambio hipotético de brecha sin reforma (décimas de pp)",-100,100,0],
  simular:x=>"Con una deriva de "+fmt(x/10)+" pp, el contraste ajustado sería "+fmt(diferencia-x/10)+" pp. El supuesto no se estima con estos agregados.",
  entrega:"Redacta un titular defendible, interpreta la prueba previa y explica qué necesitarías para estudiar estabilidad laboral y causalidad.",
  solucion:`Entre 2021 y 2023 la temporalidad privada varió ${fmt(cambio(2,4,1))} pp frente a ${fmt(cambio(2,4,2))} pp en la pública. La brecha ya había cambiado ${fmt(cambio(0,2,3))} pp en 2019–2021. El sector público tiene procesos de estabilización propios y no es un control limpio. La comparación describe un cambio relativo. Pediría microdatos ponderados, sector y composición por edad, series trimestrales, exposición previa a contratos afectados y medidas de días trabajados y transiciones. Evaluaría tendencias previas y errores de muestreo antes de atribuir efectos.`,
  criterios:["He mantenido denominadores y signos por sector.","He evaluado la tendencia previa y la validez del grupo de comparación.","He distinguido forma contractual de continuidad del empleo."],
  fuentes:[ine(65979),ine(65980),["RDL 32/2021 · reforma laboral","https://www.boe.es/eli/es/rdl/2021/12/28/32"],["Ley 20/2021 · temporalidad pública","https://www.boe.es/eli/es/l/2021/12/28/20"]],
  resultados:tasas,
  replica:programa("INE, EPA 65979 y 65980. Miles de personas.",csv(csvEPA,epa),"anio privada publica brecha",
`panel = {}
for t,p,x,u,y in datos:
    a,b = 100*float(x)/float(p),100*float(y)/float(u)
    panel[int(t)] = (a,b,a-b)
    print(t,a,b,a-b)
print("control",*(x-y for x,y in zip(panel[2023],panel[2021])),
      panel[2021][2]-panel[2019][2],panel[2025][2]-panel[2021][2])`,
`a <- 100*d$temp_priv/d$asal_priv
b <- 100*d$temp_pub/d$asal_pub
for (i in seq_len(nrow(d))) cat(d$anio[i],a[i],b[i],a[i]-b[i],"\\n")
g <- a-b
cat("control",a[5]-a[3],b[5]-b[3],g[5]-g[3],g[3]-g[1],g[7]-g[3],"\\n")`)
};

export function reparto(d,cotizantes=70){
  const ratio=d*0.9/cotizantes;
  return [100*ratio,100*ratio*0.55,0.28*cotizantes/(d*0.9)*100];
}
const proyeccion=dependencia.map(([t,d])=>[t,...reparto(d)]);
const inicio=proyeccion[0],fin=proyeccion.at(-1);
const csvDemo="anio,mayores_por_100";
const pensiones={
  numero:"04",titulo:"Pensiones de reparto bajo presión demográfica",area:"Demografía y finanzas públicas",
  fichas:["10.04","13.07","30.05","30.08"],
  encargo:"Un consejo económico quiere separar envejecimiento y empleo en la financiación de un sistema de reparto estilizado. Compara 2026 y 2041 y cuantifica cuánto cambia la conclusión al modificar la proporción de cotizantes.",
  decision:"Elige la variable de ajuste para tu escenario. Identifica qué mantendrías fijo y una limitación distributiva.",
  opciones:["Tipo de aportación de equilibrio","Pensión relativa compatible con los ingresos","Proporción de cotizantes"],
  descripcion:"Proyección del INE a 1 de enero. D es la población de 65 o más años por cada 100 personas de 16 a 64. El modelo supone 70 cotizantes y 0,90 × D pensionistas por cada 100 personas en edad de trabajar. Pensión media del 55 % del salario medio y aportaciones del 28 % de la masa salarial. Sin transferencias ni reservas. Son supuestos, no parámetros legales.",
  campos:["Año","D proyectada"],filas:dependencia,inicial:1,base:csv(csvDemo,dependencia.slice(0,1)),
  instrucciones:"Iguala las aportaciones por cotizante multiplicadas por cotizantes al gasto por pensionista multiplicado por pensionistas. Normaliza el salario medio a uno. Calcula el tipo de equilibrio fijando la pensión relativa y después invierte la identidad manteniendo fijo el tipo del 28 %.",
  guia:"Con c cotizantes y p pensionistas, el tipo de equilibrio es 0,55 × p/c. La pensión relativa de equilibrio es 0,28 × c/p. Expresa ambas como porcentajes. El cociente pensión media sobre salario medio no es la tasa de sustitución inicial de un trabajador.",
  ejercicios:[
    ["Pensionistas por 100 cotizantes en 2041",fin[1],"Usa el 90 % de los mayores y divide por 70 cotizantes."],
    ["Tipo de equilibrio en 2026 (%)",inicio[2],"Normaliza la masa salarial a 70."],
    ["Tipo de equilibrio en 2041 (%)",fin[2],"Conserva la pensión relativa del 55 %."],
    ["Cambio del tipo 2026–2041 (pp)",fin[2]-inicio[2],"Resta los tipos sin redondear."],
    ["Pensión relativa en 2041 al 28 % (%)",fin[3],"Divide lo recaudado entre el número de pensionistas."]
  ],
  control:["Cotizantes por 100 personas de 16 a 64 años en 2041",50,90,70],
  simular:x=>{
    const [,tipo,pension]=reparto(dependencia.at(-1)[1],x);
    return "En 2041, tipo requerido del "+fmt(tipo)+" % con pensión relativa fija, o pensión relativa del "+fmt(pension)+" % con tipo fijo.";
  },
  entrega:"Separa el efecto demográfico del de aumentar los cotizantes a 80. Explica qué colectivo soporta el ajuste en cada alternativa y qué falta para proyectar el presupuesto real.",
  solucion:`Con 70 cotizantes por cada cien, el equilibrio pasa de ${fmt(inicio[2])} % a ${fmt(fin[2])} %. Con 80 en 2041 bastaría un ${fmt(reparto(dependencia.at(-1)[1],80)[1])} %. A tipo fijo del 28 % y con 70 cotizantes, la pensión media compatible sería el ${fmt(fin[3])} % del salario medio. Elevar aportaciones afecta al coste laboral o al salario neto, mientras que reducir la pensión relativa desplaza el ajuste a pensionistas. Pediría historiales de cotización, altas y bajas, bases máximas y transferencias. La proyección demográfica es condicional y no pronostica las cuentas de la Seguridad Social.`,
  criterios:["He distinguido mayores, pensionistas y cotizantes.","He separado las dos restricciones presupuestarias y el escenario de empleo.","He identificado supuestos y distribución de costes."],
  fuentes:[ine(36712)],resultados:proyeccion,
  replica:programa("INE PROP90171. Supuestos docentes, cobertura 90%, 70 cotizantes, pension 55%, tipo 28%.",csv(csvDemo,dependencia),"anio pensionistas_por_100 tipo pension_relativa",
`tipos = []
for t,d in datos:
    p = float(d)*0.90
    tipos.append(55*p/70)
    print(t,100*p/70,55*p/70,28*70/p)
print("control",100*p/70,tipos[0],tipos[-1],tipos[-1]-tipos[0],28*70/p)`,
`p <- 0.9*d$mayores_por_100
for (i in seq_len(nrow(d))) cat(d$anio[i],100*p[i]/70,55*p[i]/70,28*70/p[i],"\\n")
cierre <- tail(p,1)
cat("control",100*cierre/70,55*p[1]/70,55*cierre/70,55*(cierre-p[1])/70,28*70/cierre,"\\n")`)
};
export const expedientes={prevision,reforma,pensiones,...nuevos,...finales};
