import {programa} from "./programa.js";
import {completo} from "./mesaPIB.js";

const py=`from statistics import mean
from math import sqrt

filas = list(datos)
def prever(f):
    m = [r for r in filas if r[5] and r[5]<f[3] and r[3]<f[3] and r[1]<f[3]]
    x,z,y = [[float(r[j]) for r in m] for j in (4,2,6)]
    def cruz(a,b):
        return sum((u-mean(a))*(v-mean(b)) for u,v in zip(a,b))
    p = [y[-1],mean(y)]
    for lam in (0,1):
        a,b,c = cruz(x,x)+lam,cruz(z,z)+lam,cruz(x,z)
        e,g = cruz(x,y),cruz(z,y)
        bx = (b*e-c*g)/(a*b-c*c)
        bz = (a*g-c*e)/(a*b-c*c)
        p.append(mean(y)+bx*(float(f[4])-mean(x))+bz*(float(f[2])-mean(z)))
    return p

def metricas(r):
    return mean(r),mean(map(abs,r)),sqrt(mean(e*e for e in r))

errores = [[] for _ in range(4)]
for f in filas[4:]:
    for j,p in enumerate(prever(f)):
        resto = []
        if f[6]:
            y = float(f[6])
            if len(f)>7:
                n,e,h = map(float,f[7:10])
                y2,n2,e2,h2 = map(float,f[11:15])
                prod = 100*((100+y2)/(100+h2)-(100+y)/(100+h))
                resto = [y-p,y2-y,n2-n,e2-e,y2-y-(n2-n)-(e2-e),prod,y2-p]
        if len(errores[j])>=2:
            print(f[0],j+1,p,*metricas(errores[j]),*resto)
        if f[6]:
            errores[j].append(y-p)`;
const r=`prever <- function(i) {
  t <- d$fecha_ipi[i]
  m <- subset(d,!is.na(avance) & fecha_avance < t & fecha_ipi < t & fecha_icm < t)
  X <- cbind(1,m$ipi,m$icm)
  y <- m$avance
  nuevo <- c(1,d$ipi[i],d$icm[i])
  # Solo se penalizan las pendientes
  ridge <- solve(crossprod(X)+diag(c(0,1,1)),crossprod(X,y))
  c(tail(y,1),mean(y),sum(nuevo*coef(lm(avance ~ ipi + icm,data=m))),sum(nuevo*ridge))
}
errores <- matrix(numeric(),0,4)
for (i in 5:nrow(d)) {
  p <- prever(i)
  f <- d[i,]
  if (nrow(errores)>=2) for (j in 1:4) {
    e <- errores[,j]
    resto <- numeric()
    if (ncol(d)>7) {
      rev <- f$segunda-f$avance
      dn <- f$dn_seg-f$dn_av
      de <- f$de_seg-f$de_av
      prod <- 100*((100+f$segunda)/(100+f$h_seg)-(100+f$avance)/(100+f$h_av))
      resto <- c(f$avance-p[j],rev,dn,de,rev-dn-de,prod,f$segunda-p[j])
    }
    cat(f$periodo,j,p[j],mean(e),mean(abs(e)),sqrt(mean(e^2)),resto,"\\n")
  }
  if (!is.na(f$avance)) errores <- rbind(errores,f$avance-p)
}`;
export function replicaMesa(corte){
  const final=corte===undefined;
  return programa("INE · ICM, IPI y CNTR. Orden de modelos: último, media, MCO, ridge. Tasas ajustadas en %.",
    final?completo:corte.csv,"periodo modelo prevision error_medio MAE RECM"+
      (final?" error_av revision nacional exterior residuo revision_prod error_seg":""),py,r);
}
