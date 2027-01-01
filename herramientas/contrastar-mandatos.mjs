import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {resolver,mandatos} from "../src/mandatos.js";
import {replicaMandato} from "../src/replicaMandato.js";

const decisiones=Array.from({length:243},(_,i)=>i.toString(3).padStart(5,"0"));
let n=0,error=0;
for(const id in mandatos){
 const esperado=decisiones.flatMap(s=>resolver(id,s).historial.flatMap(({estado,perdidas},j)=>[...estado,...perdidas,resolver(id,s.slice(0,j+1)).puntos]));
 const programas=decisiones.map(s=>replicaMandato(id,s));
 for(const ext of ["py","R"]){
  const input=programas[0][ext]+programas.slice(1).map(x=>x[ext].trim().split("\n").at(-1)).join("\n")+"\n";
  const salida=execFileSync(ext==="py"?"python3":"Rscript",ext==="py"?["-"]:["--vanilla","-"],{input,encoding:"utf8"}).trim().split(/\s+/).map(Number);
  assert.equal(salida.length,esperado.length);
  salida.forEach((v,i)=>{
   const d=Math.abs(esperado[i]-v);
   assert.ok(d<1e-8,[id,ext,i,v,esperado[i]].join(" · "));
   error=Math.max(error,d);
  });
 }
 n+=esperado.length;
}
console.log(Object.keys(mandatos).length*243,"trayectorias",n,"valores por lenguaje, error máximo",error);
