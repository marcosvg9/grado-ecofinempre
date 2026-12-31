import {programa} from "./programa.js";
import {episodios,seleccion,salarios} from "./datosLaborales.js";

const csv=(cab,filas)=>[cab,...filas.map(f=>f.join(","))].join("\n");
export function replicaDuracion([h,r,e]){
  return programa("McCall (1996), Ecdat UnempDur. Intervalos de dos semanas. Regla 0 excluir, 1 censurar, 2 salida. Empates 0 Breslow, 1 Efron.",
    csv("ui,t,completo,parcial,otro,censura,sin_estado",episodios),
    "S0 EE0 RMST0 S1 EE1 RMST1 HR LI LS HR_inicio LI LS HR_final LI LS",
    `from math import exp, sqrt
h, regla, efron = ${h}, ${r}, ${e}
rows = [list(map(int, row)) for row in datos]
def tabla(ui):
    fin = [(a+b+c+u*(regla==2), k+u*(regla==1))
           for grupo,t,a,b,c,k,u in rows if grupo==ui]
    n = sum(d+k for d,k in fin)
    s, area, greenwood = 1, 0, 0
    riesgos = []
    for d,k in fin[:h]:
        riesgos.append((n,d))
        area += 2*s
        s *= (n-d)/n
        greenwood += d/(n*(n-d))
        n -= d+k
    return riesgos, [s,s*sqrt(greenwood),area]
a, sin = tabla(0)
b, con = tabla(1)
def cox(inicio,fin):
    def derivadas(beta):
        score = info = 0
        for (n0,d0),(n1,d1) in zip(a[inicio:fin],b[inicio:fin]):
            d = d0+d1
            if not d: continue
            score += d1
            for j in range(d if efron else 1):
                w = 1 if efron else d
                z = (n1-j*d1/d)*exp(beta)
                p = z/(z+n0-j*d0/d)
                score -= w*p
                info += w*p*(1-p)
        return score,info
    lo,hi = -12,12
    for _ in range(60):
        beta = (lo+hi)/2
        if derivadas(beta)[0]>0: lo = beta
        else: hi = beta
    delta = 1.96/sqrt(derivadas(beta)[1])
    return [exp(beta),exp(beta-delta),exp(beta+delta)]
print(*(sin+con+cox(0,h)+cox(0,h//2)+cox(h//2,h)))`,
    `h <- ${h}
regla <- ${r}
efron <- ${e}
d$evento <- with(d,completo+parcial+otro+sin_estado*(regla==2))
d$fin <- with(d,evento+censura+sin_estado*(regla==1))
tabla <- function(i){
  z <- d[d$ui==i,]
  z$n <- rev(cumsum(rev(z$fin)))
  z[1:h,]
}
km <- function(z){
  s <- cumprod(1-z$evento/z$n)
  se <- s[h]*sqrt(sum(z$evento/(z$n*(z$n-z$evento))))
  c(s[h],se,2*sum(c(1,s[-h])))
}
a <- tabla(0)
b <- tabla(1)
cox <- function(ii){
  tot <- a$evento+b$evento
  ii <- ii[tot[ii]>0]
  j <- if(efron) sequence(tot[ii])-1 else rep(0,length(ii))
  k <- if(efron) rep(ii,tot[ii]) else ii
  w <- if(efron) 1 else tot[k]
  u <- a$n[k]-j*a$evento[k]/tot[k]
  v <- b$n[k]-j*b$evento[k]/tot[k]
  p <- function(beta) plogis(log(v/u)+beta)
  score <- function(beta) sum(b$evento[ii])-sum(w*p(beta))
  beta <- uniroot(score,c(-12,12),tol=1e-12)$root
  se <- 1/sqrt(sum(w*p(beta)*(1-p(beta))))
  exp(beta+c(0,-1.96,1.96)*se)
}
m <- h%/%2
cat(km(a),km(b),cox(1:h),cox(1:m),cox((m+1):h),"\\n")`);
}

export function replicaSeleccion(){
  return programa("Wooldridge, mroz. Educación g = menos de 12, 12, más de 12 años. k indica menores de seis años.",
    csv("g,k,n,ocupadas,logmedio",seleccion),"grupo lambda_sin_menores log_salario_ajustado coeficiente_mills",
    `from statistics import NormalDist
normal = NormalDist()
grupos = [[],[],[]]
for g,k,n,ocup,y in datos:
    p = int(ocup)/int(n)
    grupos[int(g)].append((int(ocup),normal.pdf(normal.inv_cdf(p))/p,float(y)))
def media(grupo,j):
    return sum(f[0]*f[j] for f in grupo)/sum(f[0] for f in grupo)
# Regresión con efectos de grupo, centrando dentro de cada nivel educativo.
xy = xx = 0
for grupo in grupos:
    for w,x,y in grupo:
        dx = x-media(grupo,1)
        xy += w*dx*(y-media(grupo,2))
        xx += w*dx*dx
delta = xy/xx
for g,grupo in enumerate(grupos):
    print(g,grupo[0][1],media(grupo,2)-delta*media(grupo,1),delta)`,
    `p <- d$ocupadas/d$n
d$mills <- dnorm(qnorm(p))/p
modelo <- lm(logmedio ~ 0+factor(g)+mills,weights=ocupadas,data=d)
for(i in 0:2) cat(i,d$mills[d$g==i & d$k==0],coef(modelo)[i+1],coef(modelo)[4],"\\n")`);
}

export function replicaSuelo(){
  return programa("Wooldridge, mroz. 1975. Grupos por educación. Masa anual inferior en diezmilésimas de dólar.",
    csv("g,suelo,afectadas,horas,masa",salarios),"grupo suelo afectadas coste_anual",
    `for fila in datos:
    g,suelo,n,h,m = map(int,fila)
    print(g,suelo,n,(suelo*10000*h-m)/10000)`,
    `for(i in 1:nrow(d)) cat(d$g[i],d$suelo[i],d$afectadas[i],d$suelo[i]*d$horas[i]-d$masa[i]/10000,"\\n")`);
}
