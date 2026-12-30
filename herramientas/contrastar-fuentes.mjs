import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {replica,simular} from "../src/integracionEmpleo.js";

const casos=Array.from({length:21},(_,i)=>{
  const {actual:f,oct,dic,emp}=simular(i*5);
  return {codigo:replica(i*5),referencia:[f.epa,f.af,f.empleo,f.rezago,f.salario,f.octubre,f.diciembre,
    f.observado,f.personas,f.puestos,f.etc,f.horas,f.medio,f.cantidad,f.precio,f.cambio,f.brecha,f.euros,...oct,...dic,emp]};
});
for(const [cmd,args,k] of [["Rscript",["--vanilla","-"],"R"],["python3",["-"],"py"]]){
  const input=casos.map(c=>c.codigo[k]).join("\n");
  const r=spawnSync(cmd,args,{input,encoding:"utf8"});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  const salida=r.stdout.trim().split("\n");
  assert.equal(salida.length,2*casos.length);
  casos.forEach(({referencia},i)=>{
    const fila=salida[2*i+1].trim().split(/\s+/).map(Number);
    assert.equal(fila.length,referencia.length);
    fila.forEach((v,j)=>assert.ok(Math.abs(v-referencia[j])<1e-8,cmd+" · "+i+" · "+j+" · "+v+" frente a "+referencia[j]));
  });
  console.log(cmd,casos.length,"ponderaciones verificadas · 25 resultados por caso");
}
