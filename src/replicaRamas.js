import datos from "./datos/ramasCNTR.js";
import {ramas,escenario} from "./ramasCNTR.js";
import {programa} from "./avanzado/programa.js";

export function replicaRamas(t,peso){
  const n=escenario(t,peso).historia.length+6;
  // Una fila por sección antigua. Los niveles CNTR solo figuran al inicio de cada grupo.
  const csv=["periodo,rama,seccion,epa09,etcl,d11,puestos,g25,j25,k25"];
  for(const f of datos.slice(0,n))for(const [j,[id,,letras]] of ramas.entries()){
    for(const c of letras){
      const k=c.charCodeAt(0)-65,primera=c===letras[0];
      csv.push([f.t,id,c,f.epa[k],f.etcl[k-1],primera?f.d11[j]:"",primera?f.puestos[j]:"",
        c==="G"?f.nueva?.[6]:"",c==="J"?f.nueva?.[9]:"",c==="J"?f.nueva?.[10]:""].join(","));
    }
  }
  return programa("INE · EPA, ETCL y CNTR hasta "+t+" · peso sectorial "+peso+" %. Una fila por sección CNAE 2009.",
    csv.join("\n"),"estimacion real error MAE media interno composicion salto_G salto_J estimaciones_10 aportes_10 errores_10 internos_10 composicion_10",
`from statistics import mean
w = ${peso}/100
a = {}
for t,k,c,e,s,y,p,g,j,h in datos:
    grupo = a.setdefault(t, {})
    if y:
        grupo[k] = [float(y),float(p),[]]
    grupo[k][2].append((float(e),float(s or 0)))
    if g: comercio = float(g)
    if j: info = float(j)+float(h)
q = list(a.values())
def tasa(b,a):
    return 100*(b/a-1)
def previo(i,k):
    y,p,_ = q[i-1][k]
    z,u,_ = q[i-5][k]
    return tasa(y,z),tasa(y/p,z/u)
hist = []
for i in range(5,len(q)):
    b,a = q[i],q[i-4]
    y0,p0 = [sum(v[j] for v in a.values()) for j in (0,1)]
    y1,p1 = [sum(v[j] for v in b.values()) for j in (0,1)]
    est,ap,err,inte,comp = [],[],[],[],[]
    for k,(y,p,sec) in b.items():
        z,u,base = a[k]
        tendencia,s = previo(i,k)
        if k != 'A':
            s = tasa(sum(n*v for (n,_),(_,v) in zip(base,sec)),sum(n*v for n,v in base))
        e = tasa(sum(r[0] for r in sec),sum(r[0] for r in base))
        pred = w*(e+s+e*s/100)+(1-w)*tendencia
        est.append(pred)
        ap.append(100*(y-z)/y0)
        err.append(ap[-1]-pred*z/y0)
        inte.append(50*(y/p-z/u)*(p/p1+u/p0)/(y0/p0))
        comp.append(50*(p/p1-u/p0)*(y/p+z/u)/(y0/p0))
    real = tasa(y1,y0)
    hist.append(sum(err))
def salto(k,nuevo):
    return 100*(nuevo-b[k][2][0][0])/a[k][2][0][0]
print(real-hist[-1],real,hist[-1],mean(map(abs,hist[:-1])),tasa(y1/p1,y0/p0),sum(inte),sum(comp),salto('G-I',comercio),salto('J',info),*est,*ap,*err,*inte,*comp)`,
`w <- ${peso}/100
m <- function(x) matrix(x,nrow=20)
n <- m(d$epa09)
s <- m(d$etcl)
ramas <- unique(d$rama)
grupos <- factor(d$rama[1:20],levels=ramas)
agrupar <- function(x) rowsum(x,grupos,reorder=FALSE,na.rm=TRUE)
y <- agrupar(m(d$d11))
p <- agrupar(m(d$puestos))
e <- agrupar(n)
g <- function(x,z) 100*(x/z-1)
hist <- numeric()
for (i in 6:ncol(n)){
  a <- i-4
  y0 <- y[,a]
  y1 <- y[,i]
  p0 <- p[,a]
  p1 <- p[,i]
  s0 <- agrupar(n[,a,drop=FALSE]*s[,a])
  s1 <- agrupar(n[,a,drop=FALSE]*s[,i])
  sal <- as.vector(g(s1,s0))
  sal[1] <- g(y[1,i-1]/p[1,i-1],y[1,a-1]/p[1,a-1])
  directa <- 100*((e[,i]/e[,a])*(1+sal/100)-1)
  pred <- w*directa+(1-w)*g(y[,i-1],y[,a-1])
  est <- sum(pred*y0)/sum(y0)
  real <- g(sum(y1),sum(y0))
  hist <- c(hist,real-est)
}
u <- p0/sum(p0)
v <- p1/sum(p1)
m0 <- y0/p0
m1 <- y1/p1
media <- sum(y0)/sum(p0)
inte <- 50*(v+u)*(m1-m0)/media
comp <- 50*(v-u)*(m1+m0)/media
ap <- 100*(y1-y0)/sum(y0)
err <- ap-pred*y0/sum(y0)
salto <- 100*(c(m(d$g25)[7,i],m(d$j25)[10,i]+m(d$k25)[10,i])-n[c(7,10),i])/n[c(7,10),a]
cat(est,real,real-est,mean(abs(head(hist,-1))),g(sum(y1)/sum(p1),media),sum(inte),sum(comp),salto,pred,ap,err,inte,comp,"\\n")`);
}
