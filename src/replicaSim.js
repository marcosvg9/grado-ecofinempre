import {programa} from "./avanzado/programa.js";
import {mercado,epa,cobros,cajaBase,casosSim} from "./simulaciones.js";

// Solo se incrustan datos numéricos y decisiones validadas. Las notas son privadas.
const scripts={
  tesoreria:{
    csv:()=>["ronda,base,factor",...cobros.map((f,j)=>[j+1,cajaBase,f].join(","))],
    cab:"ronda caja deuda equipo valor",
    py:`caja, deuda, equipo = 700, 0, 0
for j, (_, base, factor) in enumerate(datos):
    compra = 400 * decisiones[j]
    flujo = float(base)*float(factor) + 0.12*equipo
    saldo = caja + flujo - 450 - compra - 0.02*deuda
    credito = max(-deuda, 300-saldo)
    caja, deuda = saldo+credito, deuda+credito
    equipo += compra
    print(j+1, caja, deuda, equipo, caja-deuda+0.86*equipo)`,
    R:`caja <- 700
deuda <- equipo <- 0
for (j in 1:3) {
  compra <- 400 * decisiones[j]
  flujo <- d$base[j]*d$factor[j] + 0.12*equipo
  saldo <- caja + flujo - 450 - compra - 0.02*deuda
  credito <- max(-deuda, 300-saldo)
  caja <- saldo + credito
  deuda <- deuda + credito
  equipo <- equipo + compra
  cat(j, caja, deuda, equipo, caja-deuda+0.86*equipo, "\\n")
}`
  },
  cartera:{
    csv:()=>["sesion,dax,cac",...mercado.slice(50).map(f=>f.join(","))],
    cab:"ronda patrimonio peso_final_DAX caida_max_pct costes_acumulados",
    py:`niveles = [(float(d), float(c)) for _, d, c in datos]
valor = pico = 100
peso = 0.5
caida = costes = 0
for j, op in enumerate(decisiones):
    w = [0.2,0.5,0.8][op]
    coste = 0.002*valor*abs(w-peso)
    costes += coste
    capital = valor-coste
    d0, c0 = niveles[50*j]
    for d, c in niveles[50*j:50*j+51]:
        acciones = capital*w*d/d0
        valor = acciones + capital*(1-w)*c/c0
        pico = max(pico, valor)
        caida = max(caida, 100*(1-valor/pico))
    peso = acciones/valor
    print(j+1, valor, peso, caida, costes)`,
    R:`valor <- pico <- 100
peso <- 0.5
caida <- costes <- 0
for (j in 1:3) {
  w <- c(0.2,0.5,0.8)[1+decisiones[j]]
  coste <- 0.002*valor*abs(w-peso)
  costes <- costes+coste
  capital <- valor-coste
  k <- 1+50*(j-1)
  tramo <- k:(k+50)
  acciones <- capital*w*d$dax[tramo]/d$dax[k]
  serie <- acciones + capital*(1-w)*d$cac[tramo]/d$cac[k]
  caida <- max(caida, 100*(1-serie/cummax(c(pico,serie))[-1]))
  pico <- max(pico, serie)
  valor <- tail(serie,1)
  peso <- tail(acciones,1)/valor
  cat(j, valor, peso, caida, costes, "\\n")
}`
  },
  politicas:{
    csv:()=>["anio,priv,temp_priv,pub,temp_pub",...epa.map(f=>f.join(","))],
    cab:"ronda cambio_privado cambio_publico diferencia ajuste contraste",
    py:`tasas = {int(y):(100*float(b)/float(a),100*float(d)/float(c))
         for y,a,b,c,d in datos}
def brecha(y):
    return tasas[y][0]-tasas[y][1]
metodo, prueba, dictamen = decisiones
for j, y in enumerate([2023,2024,2025]):
    priv, pub = [tasas[y][k]-tasas[2021][k] for k in (0,1)]
    deriva = (brecha(2021)-brecha(2019))*(y-2021)/2
    ajuste = 0 if j==0 else [-3,0,3][prueba]
    bruto = [priv,priv-pub,priv-pub-deriva][metodo]
    print(j+1, priv, pub, priv-pub, ajuste, bruto-ajuste)`,
    R:`priv <- 100*d$temp_priv/d$priv
pub <- 100*d$temp_pub/d$pub
brecha <- priv-pub
for (j in 1:3) {
  k <- j+4
  a <- priv[k]-priv[3]
  b <- pub[k]-pub[3]
  deriva <- (brecha[3]-brecha[1])*(d$anio[k]-2021)/2
  ajuste <- if (j==1) 0 else c(-3,0,3)[1+decisiones[2]]
  bruto <- c(a,a-b,a-b-deriva)[1+decisiones[1]]
  cat(j, a, b, a-b, ajuste, bruto-ajuste, "\\n")
}`
  }
};

export function replicaSim(id,cadena){
  if(!Object.hasOwn(scripts,id)||typeof cadena!=="string"||!/^[012]{3}$/.test(cadena))throw Error("Faltan decisiones");
  const s=scripts[id],op=[...cadena].join(",");
  const opciones=id==="tesoreria"?"0/1/2 = invertir 0/400/800 M€":id==="cartera"?"0/1/2 = 20/50/80 % DAX":"Método 0/1/2, ajuste -3/0/+3 pp, dictamen sin efecto numérico";
  const datos=s.csv();
  return programa(casosSim[id].origen+" "+opciones,datos.join("\n"),s.cab,
    "decisiones = ["+op+"]\n"+s.py,"decisiones <- c("+op+")\n"+s.R);
}
