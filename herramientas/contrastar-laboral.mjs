import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {estudioDuracion} from "../src/estudioDuracion.js";
import {replicaSeleccion,replicaSuelo} from "../src/avanzado/replicaDuracion.js";
import {celdas,delta,ajustada,suelo} from "../src/avanzado/seleccionLaboral.js";
import {opciones} from "../src/opcionesMetodos.js";

const pruebas=[];
for(const h of Object.keys(opciones.duracion.campos[0][1]).map(Number))for(const r of [0,1,2])for(const e of [0,1]){
  const {archivos,vector}=estudioDuracion([h,r,e]);
  pruebas.push({archivos,vector});
}
const grupos=[0,1,2];
pruebas.push({archivos:replicaSeleccion(),vector:grupos.flatMap(g=>[g,celdas.find(f=>f.g===g&&!f.k).m,ajustada(g),delta])});
pruebas.push({archivos:replicaSuelo(),vector:grupos.flatMap(g=>Array.from({length:8},(_,i)=>{
  const f=suelo(g,i+1);
  return [g,i+1,f.n,f.aumento];
}).flat())});

// Comprobación adicional con los estimadores de survival en datos expandidos.
// Cada fecha de censura conserva el episodio en el conjunto de riesgo de esa fecha.
const referencia=`
x <- data.frame(ui=rep(d$ui,d$fin),t=rep(d$t,d$fin),
  evento=sequence(d$fin)<=rep(d$evento,d$fin))
grupo <- function(i){
  s <- survfit(Surv(t,evento)~1,data=x[x$ui==i,])
  z <- summary(s,times=1:h,extend=TRUE)
  c(z$surv[h],z$std.err[h],2*sum(c(1,z$surv[-h])))
}
ventana <- function(lo,hi){
  u <- x[x$t>=lo,]
  u$evento <- u$evento & u$t<=hi
  u$t <- pmin(u$t,hi)
  ajuste <- coxph(Surv(t,evento)~ui,data=u,ties=if(efron) "efron" else "breslow")
  exp(coef(ajuste)[1]+c(0,-1.96,1.96)*sqrt(vcov(ajuste)[1,1]))
}
cat(grupo(0),grupo(1),ventana(1,h),ventana(1,m),ventana(m+1,h),"\\n")
`;
for(const lang of ["py","R"]){
  const python=lang==="py";
  const input=(python?"":"library(survival)\n")+pruebas.map(({archivos,vector})=>python?
    "exec("+JSON.stringify(archivos.py)+",{})":"local({\n"+archivos.R+(vector.length===15?referencia:"")+"\n})").join("\n");
  const lineas=execFileSync(python?"python3":"Rscript",python?["-"]:["--vanilla","-"],{input,encoding:"utf8"}).trim().split("\n");
  for(const [i,{vector}] of pruebas.entries()){
    assert.match(lineas.shift(),/^(S0 |grupo )/);
    const esperado=!python&&vector.length===15?[...vector,...vector]:vector;
    const valores=[];
    while(valores.length<esperado.length)valores.push(...lineas.shift().trim().split(/\s+/).map(Number));
    assert.equal(valores.length,esperado.length);
    valores.forEach((v,j)=>assert.ok(Math.abs(v-esperado[j])<1e-7,lang+" escenario "+i+" campo "+j+" · "+v+" vs "+esperado[j]));
  }
  assert.equal(lineas.length,0);
  console.log(lang+" · 30 escenarios de duración, tres grupos de selección y 24 escenarios salariales correctos"+(python?"":" · survfit y coxph verificados"));
}
