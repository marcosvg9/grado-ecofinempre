import {programa} from "./programa.js";
import {carteras,balance,ejemplos,activo,deuda,choques,descuentos,objetivo} from "./banca.js";

const base="Santander, Pilar 3 de 2025, KM1 y CR6. Millones de EUR. Escenarios didácticos.";
const csv=(cab,filas)=>[cab,...filas.map(f=>f.join(","))].join("\n");
export function replicaBanca(config){
  const filas=carteras.flatMap((c,g)=>c.map((f,i)=>[g,i,...f]));
  const {capital,apr,liquidos,salidas,entradas}=balance;
  return programa(base+" Grupos 0 residencial, 1 renovable, 2 otro. Bandas por PD ascendente.",
    csv("grupo,banda,ead,pd_pct,lgd_pct,el_publicada",filas),
    "EL_base EL_final incremento capital APR CET1_pct margen HQLA salidas netas LCR_pct caja limite_APR_pct limite_salidas_pct extra_residencial extra_renovable extra_otro",
    `factor, puntos, crecimiento, fuga, recorte = ${config.join(", ")}
capital, apr, hqla, salidas, entradas = ${[capital,apr,liquidos,salidas,entradas].join(", ")}
objetivo = ${objetivo}/100
inicial = final = 0
extra = [0,0,0]
for g, banda, ead, pd, lgd, publicada in datos:
    a, p, l = float(ead), float(pd)/100, float(lgd)/100
    antes = a*p*l
    despues = a*min(1,p*factor)*min(1,l+puntos/100)
    inicial += antes
    final += despues
    extra[int(g)] += despues-antes
k = capital-sum(extra)
r = apr*(1+crecimiento/100)
h = hqla*(1-recorte/100)
s = salidas*(1+fuga/100)
netas = s-min(entradas,.75*s)
# En el intervalo de los controles el tope de entradas nunca se activa.
assert entradas <= .75*salidas
print(inicial,final,sum(extra),k,r,100*k/r,k-objetivo*r,h,s,netas,
      100*h/netas,h-netas,100*(k/objetivo/apr-1),100*((h+entradas)/salidas-1),*extra)`,
    `escenario <- c(${config})
capital <- ${capital}
apr <- ${apr}
hqla <- ${liquidos}
salidas <- ${salidas}
entradas <- ${entradas}
objetivo <- ${objetivo}/100
base <- with(d,ead*pd_pct*lgd_pct/10000)
fin <- with(d,ead*pmin(100,pd_pct*escenario[1])*pmin(100,lgd_pct+escenario[2])/10000)
cambio <- tapply(fin-base,d$grupo,sum)
k <- capital-sum(cambio)
r <- apr*(1+escenario[3]/100)
h <- hqla*(1-escenario[5]/100)
s <- salidas*(1+escenario[4]/100)
netas <- max(.25*s,s-entradas)
stopifnot(entradas<=.75*salidas)
cat(sum(base),sum(fin),sum(cambio),k,r,100*k/r,k-objetivo*r,h,s,netas,
    100*h/netas,h-netas,100*(k/objetivo/apr-1),100*((h+entradas)/salidas-1),cambio,"\\n")`);
}

export function replicaFicha(i){
  const {min,max}=ejemplos[i];
  const {capital,apr,liquidos,salidas,entradas}=balance;
  const datos=[
    ["grupo,ead,pd_pct,lgd_pct",carteras.map((f,j)=>[j,...f[5].slice(0,3)]),"el_millones incremento",
      `a, p, l = fila
        antes = a*p*l/10000
        fin = a*min(100,p*x)*l/10000
        print(g,x,fin,fin-antes)`,
      `antes <- f$ead*f$pd_pct*f$lgd_pct/10000
    fin <- f$ead*min(100,f$pd_pct*x)*f$lgd_pct/10000
    cat(g,x,fin,fin-antes,"\\n")`],
    ["grupo,activo,pasivo,caida_pct",choques.map((c,j)=>[j,activo,deuda,c]),"PD_fisica_pct PD_valoracion_pct distancia patrimonio_millones",
      `a, b, caida = fila
        s = x/100
        v = a*(1-caida/100)
        dd = (log(v/b)+.06-s*s/2)/s
        d2 = dd-.03/s
        patrimonio = v*phi(d2+s)-b*exp(-.03)*phi(d2)
        print(g,x,100*phi(-dd),100*phi(-d2),dd,patrimonio)`,
      `s <- x/100
    v <- f$activo*(1-f$caida_pct/100)
    z <- (log(v/f$pasivo)+c(.06,.03)-s*s/2)/s
    patrimonio <- v*pnorm(z[2]+s)-f$pasivo*exp(-.03)*pnorm(z[2])
    cat(g,x,100*pnorm(-z),z[1],patrimonio,"\\n")`],
    ["grupo,hqla,salidas,entradas,recorte_pct",descuentos.map((c,j)=>[j,liquidos,salidas,entradas,c]),"LCR_pct margen_liquido",
      `h, s, e, c = fila
        h *= 1-c/100
        s *= 1+x/100
        n = s-min(e,.75*s)
        print(g,x,100*h/n,h-n)`,
      `h <- f$hqla*(1-f$recorte_pct/100)
    s <- f$salidas*(1+x/100)
    n <- max(.25*s,s-f$entradas)
    cat(g,x,100*h/n,h-n,"\\n")`],
    ["grupo,capital,apr,perdida,meta_pct",[0,1,2].map(j=>[j,capital,apr,4000*j,objetivo]),"CET1_pct margen_capital",
      `k, r, perdida, meta = fila
        r *= 1+x/100
        print(g,x,100*(k-perdida)/r,k-perdida-r*meta/100)`,
      `k <- f$capital-f$perdida
    r <- f$apr*(1+x/100)
    cat(g,x,100*k/r,k-r*f$meta_pct/100,"\\n")`]
  ];
  const [cab,filas,nombres,py,r]=datos[i];
  return programa(i===1?"NIKE 10-K 2025. Escala contable en millones de USD. Supuestos hipotéticos a un año.":base,csv(cab,filas),
    "grupo control "+nombres,`${i===1?"from math import log,exp\nfrom statistics import NormalDist\nphi = NormalDist().cdf\n":""}for row in datos:
    g = int(row[0])
    fila = list(map(float,row[1:]))
    for x in range(${min},${max+1}):
        ${py}`,`for (g in 0:2) {
  f <- d[d$grupo==g,]
  for (x in ${min}:${max}) {
    ${r}
  }
}`);
}
