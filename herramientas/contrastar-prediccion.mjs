import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {radio} from "../src/radioEconomia.js";

const filas=[];
for(const [i,id] of ["23.12","4.03"].entries()){
 const f=radio[id],[[,x0,x1,dx],[,y0,y1,dy]]=f.controles;
 for(let a=x0;a<=x1;a+=dx)for(let b=y0;b<=y1;b+=dy)
  filas.push([i,a,b,...f.calcular(a,b).map(d=>d[1])]);
}
const entrada=filas.map(f=>f.slice(0,3).join(" ")).join("\n")+"\n";
const py=`import sys, itertools
from statistics import mean
for row in sys.stdin:
    caso,a,b=map(float,row.split())
    if caso==0:
        print(mean([0,b]),a-mean([0,b]),a**2-mean([0,b**2]))
    else:
        margen=[2-mean(par) for par in itertools.product([a,b],repeat=2)]
        print(mean(margen),100*mean(x>0 for x in margen),100*mean(x==0 for x in margen))`;
const r=`d=read.table(file("stdin"))
for (i in seq_len(nrow(d))){
 a=d[i,2]; b=d[i,3]
 if(d[i,1]==0){
  m=c(0,b)
  cat(mean(m),mean(a-m),mean(a^2-m^2),"\\n")
 }else{
  m=2-rowMeans(expand.grid(c(a,b),c(a,b)))
  cat(mean(m),100*mean(m>0),100*mean(m==0),"\\n")
 }
}`;
for(const [cmd,args] of [["python3",["-c",py]],["Rscript",["--vanilla","-e",r]]]){
 const resultados=execFileSync(cmd,args,{input:entrada,encoding:"utf8"}).trim().split(/\s+/).map(Number);
 assert.deepEqual(resultados,filas.flatMap(f=>f.slice(3)));
 console.log(cmd,filas.length,"escenarios",resultados.length,"resultados idénticos");
}
