import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {ajustarMesa} from "../src/avanzado/motorMesaEstadistica.js";
import {replicaMesa} from "../src/avanzado/replicaMesaEstadistica.js";
import {mesa} from "../src/disenoEstadistico.js";
const configs=[mesa.base];
for(let d=0;d<3;d++)for(let y=0;y<3;y++)for(let t=0;t<4;t++){
 configs.push([d,y,t,(t+y+1)%4,(t+d)%4,(y+t)%3,(t+y)%2,(d+t)%3]);
}
let max=0,n=0;
for(const c of configs){
 const {vector}=ajustarMesa(c),a=replicaMesa(c);
 for(const l of ["py","R"]){
  const texto=execFileSync(l==="py"?"python3":"Rscript",l==="py"?["-"]:["--vanilla","-"],{input:a[l],encoding:"utf8"});
  const v=texto.slice(texto.indexOf("\n")+1).trim().split(/\s+/).map(Number);
  assert.equal(v.length,vector.length);
  v.forEach((x,i)=>{
   const error=Math.abs(x-vector[i]);
   assert.ok(error<1e-6,[l,c,i,x,vector[i],error].join(" · "));
   max=Math.max(max,error);
  });
 }
 n+=vector.length;
}
console.log(configs.length,"escenarios",n,"valores por lenguaje, error máximo",max);
