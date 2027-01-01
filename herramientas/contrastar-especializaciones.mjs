import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {radio} from "../src/radioEconomia.js";
import {programa} from "../src/seminariosEspecialidad.js";
import {especializaciones} from "../src/especializaciones.js";
import {replica} from "../src/avanzado/replicaTerritorio.js";
import {estudioEstructural} from "../src/avanzado/estructural.js";

const filas=[];
for(const [i,id] of ["4.15","20.06","3.13","23.03"].entries()){
  const f=radio[id],[[,x0,x1,dx],[,y0,y1,dy]]=f.controles;
  for(let a=x0;a<=x1;a+=dx)for(let b=y0;b<=y1;b+=dy)
    filas.push([i,a,b,...f.calcular(a,b).map(d=>d[1])]);
}
const entrada=filas.map(f=>f.slice(0,3).join(" ")).join("\n")+"\n";
const py=`import sys
for row in sys.stdin:
    i,a,b=map(float,row.split())
    if i==0: print(a+b,a+(10-b),100*(a+b)/(10+2*a))
    if i==1: print(a,b,b-a)
    if i==2: print((a-2)/2,b/2,1+a+(a-2)/2+b/2)
    if i==3: print(b-a,(b-a)/100,-0.8*((b-a)/100))`;
const R=`d=read.table(file("stdin"))
options(digits=15)
for(i in seq_len(nrow(d))){
 a=d[i,2]; b=d[i,3]
 cat(switch(d[i,1]+1,
 c(a+b,10-b+a,100*(a+b)/(2*a+10)),
 c(a,b,diff(c(a,b))),
 c(a/2-1,b/2,1+a+0.5*(a-2+b)),
 c(b-a,(b-a)/100,-0.8*(b-a)/100)), "\\n")
}`;
const revisar=(obtenidos,esperados)=>{
  assert.equal(obtenidos.length,esperados.length);
  obtenidos.forEach((v,i)=>assert.ok(Math.abs(v-esperados[i])<1e-7,[i,v,esperados[i]].join(" · ")));
};
for(const [cmd,lang,args] of [["python3","py",["-c",py]],["Rscript","R",["--vanilla","-e",R]]]){
  const salida=execFileSync(cmd,args,{input:entrada,encoding:"utf8"});
  revisar(salida.trim().split(/\s+/).map(Number),filas.flatMap(f=>f.slice(3)));
  function ejecutar(obj){
    return execFileSync(cmd,lang==="py"?["-"]:["--vanilla","-"],{input:obj[lang],encoding:"utf8"}).trim();
  }
  const [a,b]=programa.econometria.proyecto.disenos.map(c=>ejecutar(replica("sintetico",c)).split(/\s+/).map(Number));
  revisar([a[0],b[0],a[3],b[3]],especializaciones.econometria.objetivos);
  const [x,y]=programa.macro.proyecto.disenos.map(c=>ejecutar(estudioEstructural(c).archivos)
    .split("\n").slice(1).map(s=>s.trim().split(/\s+/).map(Number)).find(([h,j])=>h===4&&j===1));
  revisar([x[10],x[14],x[12],y[12]],especializaciones.macro.objetivos);
  console.log(cmd,filas.length,"escenarios y 8 resultados de los proyectos verificados");
}
