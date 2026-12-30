import {muestra} from "./datos/fuentesEmpleo.js";
import {numero} from "./mesaFuentes.js";
import {programa} from "./avanzado/programa.js";
const media=a=>a.reduce((s,v)=>s+v,0)/a.length;
const tasa=(a,b)=>100*(a/b-1);
const compuesto=(a,b)=>a+b+a*b/100;
export const datos=muestra.map(f=>({...f,af:media(f.ss)/1000}));
export function simular(peso,serie=datos){
  if(!Number.isInteger(peso)||peso<0||peso>100||peso%5)throw Error("Peso incorrecto");
  const filas=serie.slice(5).map((f,i)=>{
    const base=serie[i+1],g=k=>tasa(f[k],base[k]);
    const epa=g("epa"),af=g("af"),empleo=(peso*epa+(100-peso)*af)/100;
    const rezago=tasa(serie[i+4].etcl,serie[i].etcl),salario=g("etcl");
    const octubre=compuesto(empleo,rezago),diciembre=compuesto(empleo,salario);
    const observado=g("d11"),puestos=g("puestos"),medio=tasa(f.d11/f.puestos,base.d11/base.puestos);
    // Reparto simétrico de la interacción entre las dos tasas.
    const cantidad=(puestos-empleo)*(1+(medio+salario)/200);
    const precio=(medio-salario)*(1+(puestos+empleo)/200);
    return {t:f.t,epa,af,empleo,rezago,salario,octubre,diciembre,observado,personas:g("personas"),
      puestos,etc:g("etc"),horas:g("horas"),medio,cantidad,precio,cambio:diciembre-octubre,
      brecha:observado-diciembre,euros:base.d11*(1+diciembre/100)};
  });
  const historia=filas.slice(0,-1);
  function errores(k){
    const e=historia.map(f=>f.observado-f[k]);
    return [media(e),media(e.map(Math.abs)),Math.sqrt(media(e.map(x=>x*x)))];
  }
  const emp=media(historia.map(f=>Math.abs(f.puestos-f.empleo)));
  return {peso,historia,actual:filas.at(-1),oct:errores("octubre"),dic:errores("diciembre"),emp};
}
export const aciertos=(x,f)=>[x.unidad==="puestos",x.coste==="salarial",
  Math.abs(numero(x.cambio)-f.cambio)<=.00500001,Math.abs(numero(x.brecha)-f.brecha)<=.00500001,x.respuesta==="puente"];
export function replica(peso){
  simular(peso);
  const csv=["periodo,epa,mes1,mes2,mes3,etcl,personas,puestos,etc,horas,d11",
    ...datos.map(f=>[f.t,f.epa,...f.ss,f.etcl,f.personas,f.puestos,f.etc,f.horas,f.d11].join(","))].join("\n");
  return programa("EPA, TGSS, ETCL y CNTR · España · 2021T1 a 2026T3 · series originales. Peso EPA "+peso+" %.",
    csv,"EPA TGSS empleo ETCL_previa ETCL octubre diciembre D11 personas puestos ETC horas D11_puesto empleo_pp salario_pp cambio brecha millones ME_oct MAE_oct RMSE_oct ME_dic MAE_dic RMSE_dic MAE_empleo",
`from statistics import mean
w = ${peso}/100
a = [list(map(float,r[1:])) for r in datos]
for r in a:
    r.append(mean(r[1:4])/1000)
def tasa(i,k):
    return 100*(a[i][k]/a[i-4][k]-1)
def masa(e,s):
    return 100*((1+e/100)*(1+s/100)-1)
errores = []
for i in range(5,len(a)):
    ep,ss,s0,s = tasa(i,0),tasa(i,10),tasa(i-1,4),tasa(i,4)
    e = w*ep+(1-w)*ss
    o,d = masa(e,s0),masa(e,s)
    per,p,etc,h,y = [tasa(i,k) for k in range(5,10)]
    m = 100*((1+y/100)/(1+p/100)-1)
    if i < len(a)-1:
        errores.append((y-o,y-d,abs(p-e)))
def medidas(r):
    return mean(r),mean(map(abs,r)),mean(x*x for x in r)**0.5
u,v,z = zip(*errores)
print(ep,ss,e,s0,s,o,d,y,per,p,etc,h,m,(p-e)*(1+(s+m)/200),(m-s)*(1+(p+e)/200),d-o,y-d,a[-5][9]*(1+d/100),*medidas(u),*medidas(v),mean(z))`,
`w <- ${peso}/100
g <- function(x) 100*(x[6:23]/x[2:19]-1)
ep <- g(d$epa)
ss <- g(rowMeans(d[,3:5])/1000)
e <- w*ep+(1-w)*ss
s0 <- 100*(d$etcl[5:22]/d$etcl[1:18]-1)
s <- g(d$etcl)
o <- e+s0+e*s0/100
dic <- e+s+e*s/100
y <- g(d$d11)
p <- g(d$puestos)
m <- g(d$d11/d$puestos)
medidas <- function(x){
  r <- (y-x)[1:17]
  c(mean(r),mean(abs(r)),sqrt(mean(r^2)))
}
salida <- cbind(ep,ss,e,s0,s,o,dic,y,g(d$personas),p,g(d$etc),g(d$horas),m,
  (p-e)*(1+(s+m)/200),(m-s)*(1+(p+e)/200),dic-o,y-dic,d$d11[2:19]*(1+dic/100))
cat(salida[18,],medidas(o),medidas(dic),mean(abs(p-e)[1:17]),"\\n")`);
}
