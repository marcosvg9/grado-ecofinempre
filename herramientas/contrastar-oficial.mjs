import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {replicaDiagnostico,diagnostico} from "../src/diagnosticoCNTR.js";
import {replicarTriangulo,triangulo,magnitudes} from "../src/triangulo.js";
import {avance,segunda,revision,salarios,cotizaciones,replicaProduccion} from "../src/produccionCNTR.js";
const ejemplos=[];
for(let m=0;m<6;m++)for(let i=0;i<27;i++){
  const d=diagnostico(m%3,Math.floor(m/3),i);
  ejemplos.push([replicaDiagnostico(d),[d.n,d.q,d.p,d.rho[3],d.anual,...d.trimestres]]);
}
for(const fecha of ["2024-06-25","2026-10-30","2026-12-23"])for(const k in magnitudes){
  const {n,resumen:r}=triangulo(fecha,k);
  ejemplos.push([replicarTriangulo(fecha,k),[n,r.media,r.absoluta,r.rms]]);
}
ejemplos.push([replicaProduccion(),[...[avance,segunda].flatMap(c=>[c.d1,c.masa,c.puestos,c.media,c.horas]),revision,salarios,cotizaciones]]);
for(const [cmd,args,k] of [["Rscript",["--vanilla","-"],"R"],["python3",["-"],"py"]]){
  const input=ejemplos.map(([a])=>a[k]).join("\n");
  const r=spawnSync(cmd,args,{input,encoding:"utf8",maxBuffer:10e6});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  const salida=r.stdout.trim().split("\n");
  assert.equal(salida.length,2*ejemplos.length);
  ejemplos.forEach(([,esperado],i)=>{
    const fila=salida[2*i+1].trim().split(/\s+/).map(Number);
    assert.equal(fila.length,esperado.length);
    fila.forEach((v,j)=>assert.ok(Math.abs(v-esperado[j])<1e-8,cmd+" · "+i+" · "+j+" · "+v+" frente a "+esperado[j]));
  });
  console.log(cmd,ejemplos.length,"resultados contrastados");
}
