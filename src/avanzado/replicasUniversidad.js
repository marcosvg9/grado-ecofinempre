import fuentes from "./recursos.js";
import {programa} from "./programa.js";

const admisiones=fuentes[27].csv;
const berkeley="UC Berkeley, 1973. R datasets, UCBAdmissions. Seis departamentos.";
const totalesPy=`filas = [(k, *map(int, v)) for k, *v in datos]
yh, nh, ym, nm = [sum(col) for col in list(zip(*filas))[1:]]`;
const totalesR=`yh <- sum(d$admitidos)
nh <- sum(d$solicitudes_h)
ym <- sum(d$admitidas)
nm <- sum(d$solicitudes_m)`;

export const replicas={
  "10.15":programa("INE, CNTR 67827, 23-12-2026. Ocupación total. Miles de unidades y miles de horas.",
`periodo,serie,personas,puestos,etc,horas
2025T3,bruta,23092.9,23594.5,21294,8677093.3
2026T3,bruta,23557.7,24053.9,21635.7,8877020.3
2025T3,ajustada,22776.7,23360.7,20972.2,9302210.1
2026T3,ajustada,23201.7,23795.3,21301.1,9509930.6`,
"periodo serie puestos_por_100_personas horas_puesto horas_etc",
`for t, serie, *v in datos:
    personas, puestos, etc, horas = map(float, v)
    print(t, serie, 100*puestos/personas, horas/puestos, horas/etc)`,
`write.table(data.frame(d$periodo, d$serie, 100*d$puestos/d$personas,
    d$horas/d$puestos, d$horas/d$etc), row.names=FALSE, col.names=FALSE, quote=FALSE)`),
  "4.11":programa(berkeley,admisiones,"n exitos p error_estandar logL logL_04 LR",
`from math import log, log1p, sqrt
${totalesPy}
n, y = nh+nm, yh+ym
p = y/n
def logL(q):
    return y*log(q) + (n-y)*log1p(-q)
print(n, y, p, sqrt(p*(1-p)/n), logL(p), logL(0.4), 2*(logL(p)-logL(0.4)))`,
`${totalesR}
n <- nh+nm
y <- yh+ym
p <- y/n
logL <- function(q) y*log(q)+(n-y)*log1p(-q)
cat(n,y,p,sqrt(p*(1-p)/n),logL(p),logL(0.4),2*(logL(p)-logL(0.4)),"\\n")`),
  "4.12":programa(berkeley,admisiones,"p_H p_M delta_pp beta_logit OR beta_probit H_est M_est",
`from math import log, exp
from statistics import NormalDist  # Python 3.8 o posterior
${totalesPy}
h, m = yh/nh, ym/nm
def logit(p):
    return log(p/(1-p))
b = logit(m)-logit(h)
z = NormalDist().inv_cdf
wh = wm = 0
for k, a, n, c, r in filas:
    w = (n+r)/(nh+nm)
    wh += w*a/n
    wm += w*c/r
print(h, m, 100*(m-h), b, exp(b), z(m)-z(h), wh, wm)`,
`${totalesR}
sexo <- c(0,1)
y <- c(yh,ym)
n <- c(nh,nm)
ajustar <- function(enlace) glm(cbind(y,n-y) ~ sexo, family=binomial(link=enlace))
logit <- ajustar("logit")
probit <- ajustar("probit")
p <- fitted(logit)
w <- (d$solicitudes_h+d$solicitudes_m)/sum(n)
cat(p, 100*diff(p), coef(logit)[2], exp(coef(logit)[2]), coef(probit)[2],
    sum(w*d$admitidos/d$solicitudes_h), sum(w*d$admitidas/d$solicitudes_m), "\\n")`),
  "12.11":programa("Banco de España, CFEE 4T 2025, edición 10-04-2026. Miles de millones de euros.",
`periodo,variacion_activos,operaciones_activos,deuda_inicial,deuda_final
2025,292.1,95,696,723`,
"periodo resto_activos cambio_deuda tasa_deuda_pct",
`for t, *v in datos:
    cambio, flujo, inicial, final = map(float,v)
    print(t, cambio-flujo, final-inicial, 100*(final/inicial-1))`,
`with(d, cat(periodo, variacion_activos-operaciones_activos,
    deuda_final-deuda_inicial,100*(deuda_final/deuda_inicial-1),"\\n"))`),
  "13.11":programa("INE, RE-2024. Series históricas bajo SEC 2010. PIB en millones y tasas de volumen en porcentaje.",
`periodo,pib_anterior,pib_revisado,tasa_anterior,tasa_revisada
2021,1222290,1235474,6.4,6.7
2022,1346377,1373629,5.8,6.2
2023,1461889,1498324,2.5,2.7`,
"periodo revision_millones revision_nivel_pct revision_volumen_pp",
`for t, *v in datos:
    a, b, x, y = map(float,v)
    print(t, b-a, 100*(b/a-1), y-x)`,
`write.table(with(d,data.frame(periodo, pib_revisado-pib_anterior,
    100*(pib_revisado/pib_anterior-1), tasa_revisada-tasa_anterior)),
    row.names=FALSE,col.names=FALSE,quote=FALSE)`),
  "2.13":programa("R datasets, EuStockMarkets. DAX, índices de sesión 1660 a 1860. Riqueza inicial de 100.",
fuentes[26].csv.trim().split("\n").map(l=>l.split(",").slice(0,2).join(",")).join("\n"),
"escenarios media equivalente_cierto prima",
`from math import exp, log
from statistics import mean
indice = [float(n) for _,n in datos]
riqueza = [100*b/a for a,b in zip(indice,indice[1:])]
ec = exp(mean(map(log,riqueza)))
print(len(riqueza), mean(riqueza), ec, mean(riqueza)-ec)`,
`riqueza <- 100*d$DAX[-1]/head(d$DAX,-1)
ec <- exp(mean(log(riqueza)))
cat(length(riqueza),mean(riqueza),ec,mean(riqueza)-ec,"\\n")`),
  "2.14":programa("R datasets, USPersonalExpenditure. Miles de millones de dólares. Economía de intercambio hipotética.",
`periodo,alimentacion_tabaco,hogar
1940,22.2,10.5
1945,44.5,15.5
1950,59.6,29
1955,73.2,36.5
1960,86.8,46.2`,
"periodo cuota_X precio_X exceso_X",
`# Agentes idénticos en preferencias. Dotación total de 10 X y 10 Y.
for t, x, y in datos:
    a = float(x)/(float(x)+float(y))
    p = a/(1-a)
    print(t, a, p, a*(10*p+10)/p-10)`,
`a <- d$alimentacion_tabaco/(d$alimentacion_tabaco+d$hogar)
p <- a/(1-a)
write.table(data.frame(d$periodo,a,p,a*(10*p+10)/p-10),
    row.names=FALSE,col.names=FALSE)`),
  "3.12":programa("INE, CTNFSI10780. Millones corrientes sin ajustar. Modelo docente con precios fijos, beta=1 y r=0.",
`semestre,renta_t1,renta_t2
2025S1,240155,288109
2025S2,242141,288346`,
"semestre consumo_1 ahorro_1 consumo_1_sin_credito",
`for t, y1, y2 in datos:
    a, b = float(y1), float(y2)
    c = (a+b)/2
    print(t, c, a-c, min(c,a))`,
`c1 <- (d$renta_t1+d$renta_t2)/2
write.table(data.frame(d$semestre,c1,d$renta_t1-c1,pmin(c1,d$renta_t1)),
    row.names=FALSE,col.names=FALSE,quote=FALSE)`),
  "3.13":programa("Eurostat, zona euro, IPCA interanual. Regla hipotética con objetivo 2, tipo real 1 y brecha nula.",
`periodo,ipca
2023-12,2.9
2024-11,2.2
2024-12,2.4`,
"mes desvio_pp tipo_15 tipo_20",
`for t, tasa in datos:
    desvio = float(tasa)-2
    print(t, desvio, 3+1.5*desvio, 3+2*desvio)`,
`desvio <- d$ipca-2
write.table(data.frame(d$periodo,desvio,3+1.5*desvio,3+2*desvio),
    row.names=FALSE,col.names=FALSE,quote=FALSE)`)
};
