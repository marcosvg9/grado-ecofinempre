import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {ejemplo,leerPanel} from "../src/panelCierre.js";
import {preparar,cerrar,politicas} from "../src/motorCierre.js";
import {replicaCierre} from "../src/replicaCierre.js";

const casos=[];
function agregar(csv,bloqueo,lambda,mu,opciones){
  const sistema=preparar(leerPanel(csv),bloqueo),r=cerrar(sistema,lambda,mu,opciones);
  casos.push({codigo:replicaCierre(sistema,r),referencia:r.y});
}
for(const lambda of politicas){
  for(const mu of [.1,10,100])agregar(ejemplo(),false,lambda,mu);
}
for(const a10 of ["exacta","blanda","libre"])for(const a15 of ["exacta","blanda","libre"])
  agregar(ejemplo({delta:-500,a10,a15}),true,0,1);
agregar(ejemplo({delta:0}).split("\n").filter((f,i)=>!i||f.includes("2023T")).join("\n"),false,1,1);
for(const rho of [0,.5,.9,.999,1])for(const razon of [1,4,16]){
  agregar(ejemplo(),false,1,10,{rho,gamma:.5,razon});
}
agregar(ejemplo(),false,.1,1,{rho:.75,gamma:.25,grupo:1,razon:2});
agregar(ejemplo(),true,10,.1,{rho:.95,gamma:.75,razon:10});
const matriz=Array.from({length:20},(_,j)=>Array.from({length:20},(_,k)=>j===k?1+j/10:Math.abs(j-k)===1?-.3:0));
agregar(ejemplo(),false,10,1,{rho:.9,matriz,razon:4});
agregar(ejemplo(),false,0,10,{rho:.9,matriz});
for(const [cmd,args,k] of [["Rscript",["--vanilla","-"],"R"],["python3",["-"],"py"]]){
  const r=spawnSync(cmd,args,{input:casos.map(c=>c.codigo[k]).join("\n"),encoding:"utf8",maxBuffer:12e6});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  const salida=r.stdout.trim().split("\n");
  assert.equal(salida.length,2*casos.length);
  let max=0,total=0;
  casos.forEach(({referencia},i)=>{
    const fila=salida[2*i+1].trim().split(/\s+/).map(Number);
    assert.equal(fila.length,referencia.length);
    fila.forEach((v,j)=>{
      total++;
      max=Math.max(max,Math.abs(v-referencia[j]));
      assert.ok(Math.abs(v-referencia[j])<1e-6,cmd+" · "+i+" · "+j+" · "+v+" frente a "+referencia[j]);
    });
  });
  console.log(cmd,casos.length,"escenarios verificados ·",total,"estimaciones · desviación máxima",max);
}
