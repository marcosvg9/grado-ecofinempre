import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {laboratorio} from "../src/benchmarking.js";
import {replicaBenchmark} from "../src/replicaBenchmark.js";

const casos=[];
for(const rho of [0,50,90,98])for(const modo of [0,1,2])for(const fija of [0,1]){
  const r=laboratorio([rho,[1,4,16][modo],[0,8,6][modo],rho===0?0:fija?-500:100,modo,fija,8,9,0]);
  const referencia=[...r.metodos.flatMap(m=>[...m.etapas.flatMap(e=>e.y),...m.revision]),...r.metodos[1].conjunto.beta];
  casos.push({codigo:replicaBenchmark(r),referencia});
}
for(const [cmd,args,k] of [["Rscript",["--vanilla","-"],"R"],["python3",["-"],"py"]]){
  const input=casos.map(c=>c.codigo[k]).join("\n");
  const r=spawnSync(cmd,args,{input,encoding:"utf8",maxBuffer:12e6});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  const salida=r.stdout.trim().split("\n");
  assert.equal(salida.length,2*casos.length);
  let max=0;
  casos.forEach(({referencia},i)=>{
    const fila=salida[2*i+1].trim().split(/\s+/).map(Number);
    assert.equal(fila.length,referencia.length);
    fila.forEach((v,j)=>{
      max=Math.max(max,Math.abs(v-referencia[j]));
      assert.ok(Math.abs(v-referencia[j])<1e-6,cmd+" · "+i+" · "+j+" · "+v+" frente a "+referencia[j]);
    });
  });
  console.log(cmd,casos.length,"escenarios verificados · 1210 resultados por caso · desviación máxima",max);
}
