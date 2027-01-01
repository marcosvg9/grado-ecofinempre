import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {robustezMesa} from "../src/avanzado/robustezMesa.js";
import {replicaRobustez} from "../src/avanzado/replicaRobustez.js";
import {mesa} from "../src/disenoEstadistico.js";
const configs=[[mesa.base,null,undefined]];
for(let d=0;d<3;d++)for(let y=0;y<3;y++)for(let t=0;t<4;t++){
 const c=[d,y,t,(t+y+1)%4,(t+d)%4,(y+t)%3,(t+y)%2,(d+t)%3];
 const a=t===0?null:t===1?c:[d,y,t,t,3,2,1,c[7]];
 configs.push([c,a,[[80,90,95][y],(d+t)%3,[50,100,150,200][t],[127,2027,73][d]]]);
}
let max=0,n=0;
for(const [c,a,params] of configs){
 const est=robustezMesa(c,a,params),programas=replicaRobustez(c,est);
 for(const l of ["py","R"]){
  const texto=execFileSync(l==="py"?"python3":"Rscript",l==="py"?["-"]:["--vanilla","-"],{input:programas[l],encoding:"utf8"});
  const v=texto.slice(texto.indexOf("\n")+1).trim().split(/\s+/).map(Number);
  assert.equal(v.length,est.vector.length);
  v.forEach((x,i)=>{
   const error=Math.abs(x-est.vector[i]);
   assert.ok(error<1e-6,[l,c,i,x,est.vector[i],error].join(" · "));
   max=Math.max(max,error);
  });
 }
 n+=est.vector.length;
}
console.log(configs.length,"escenarios",n,"valores por lenguaje, error máximo",max);
