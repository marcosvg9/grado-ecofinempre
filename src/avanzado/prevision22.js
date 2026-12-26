import fuentes from "./recursos.js";
import {media,obs,documentacion} from "./comun.js";
import {programa} from "./programa.js";

export const serie=obs(22).map(([mes,y])=>({mes,y:+y}));
export const opciones=[3,6,12,24];

export function predecir(datos,t,k){
  if(t<14+k||t>datos.length||k<1)throw RangeError("Ventana insuficiente");
  const g=i=>Math.log(datos[i].y/datos[i-12].y);
  const distancia=i=>(g(i-1)-g(t-1))**2+(g(i-2)-g(t-2))**2;
  const vecinos=Array.from({length:t-14},(_,j)=>j+14)
    .sort((a,b)=>distancia(a)-distancia(b)||a-b).slice(0,k);
  return {vecinos,pronostico:datos[t-12].y*Math.exp(media(vecinos.map(g)))};
}
export function evaluar(k,inicio,datos=serie){
  const filas=Array.from({length:24},(_,j)=>{
    const t=inicio+j,{mes,y}=datos[t],base=datos[t-12].y;
    const {pronostico,vecinos}=predecir(datos,t,k);
    return {mes,y,base,pronostico,vecinos:vecinos.map(i=>datos[i].mes)};
  });
  const mae=clave=>media(filas.map(f=>Math.abs(f.y-f[clave])));
  return {k,filas,mae:mae("pronostico"),referencia:mae("base")};
}
export const validacion=opciones.map(k=>evaluar(k,96));
export const elegido=validacion.reduce((a,b)=>a.mae<=b.mae?a:b).k;
export const prueba=evaluar(elegido,120);
export const replica=programa("AirPassengers · R datasets · 1949-1960 · miles de pasajeros",
  fuentes[22].csv,"fase mes k observado estacional knn",
`from math import log, exp
mes, y = zip(*[(m, float(v)) for m, v in datos])

def prever(t, k):
    def g(i):
        return log(y[i] / y[i-12])
    def distancia(i):
        return (g(i-1)-g(t-1))**2 + (g(i-2)-g(t-2))**2
    indices = sorted(range(14, t), key=distancia)[:k]
    return y[t-12] * exp(sum(g(i) for i in indices) / k)

def evaluar(inicio, k):
    errores = []
    for t in range(inicio, inicio+24):
        p = prever(t, k)
        print("V" if inicio == 96 else "P", mes[t], k, y[t], y[t-12], p)
        errores.append(abs(y[t]-p))
    return sum(errores)/len(errores)

mejor = min([3, 6, 12, 24], key=lambda k: evaluar(96, k))
mae_final = evaluar(120, mejor)`,
`# En R el primer mes es 1.
y <- d$miles
g <- function(i) log(y[i] / y[i-12])
prever <- function(t, k) {
  i <- 15:(t-1)
  dist <- (g(i-1)-g(t-1))^2 + (g(i-2)-g(t-2))^2
  vecinos <- i[order(dist, i)[seq_len(k)]]
  y[t-12] * exp(mean(g(vecinos)))
}
evaluar <- function(inicio, k) {
  errores <- numeric(24)
  for (j in 1:24) {
    t <- inicio+j-1
    p <- prever(t, k)
    cat(if (inicio==97) "V" else "P", d$mes[t], k, y[t], y[t-12], p, "\\n")
    errores[j] <- abs(y[t]-p)
  }
  mean(errores)
}
ks <- c(3, 6, 12, 24)
mejor <- ks[which.min(sapply(ks, function(k) evaluar(97, k)))]
mae_final <- evaluar(121, mejor)`);
export const fuentes22=[
  ["R datasets · AirPassengers",documentacion("AirPassengers"),"144 observaciones mensuales en miles de pasajeros internacionales."],
  ["Hyndman y Athanasopoulos · Validación temporal","https://otexts.com/fpp3/tscv.html","Evaluación con origen móvil."]
];
