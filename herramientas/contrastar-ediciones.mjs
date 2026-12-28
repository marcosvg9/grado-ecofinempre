import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {aFecha,auditar,cortes,claves,comparar,resumenPares} from "../src/ediciones.js";
import {replicaCambio,replicaPares,replicaCalidad} from "../src/replicaEdiciones.js";
import {total,exceso,sectores,serieSector,sqlite} from "../src/sqlEdiciones.js";
const cerca=(x,y)=>assert.ok(Math.abs(Number(x)-y)<1e-7,x+" frente a "+y);
let n=0;
function ejecutar(cmd,args,input){
  const r=spawnSync(cmd,args,{input,encoding:"utf8"});
  assert.equal(r.status,0,r.error?.message||r.stderr);
  return r.stdout.trim().split("\n");
}
function verificar(archivos,filas){
  for(const [cmd,args,s] of [["Rscript",["--vanilla","-"],archivos.R],["python3",["-"],archivos.py]]){
    const salida=ejecutar(cmd,args,s).slice(1);
    assert.equal(salida.length,filas.length);
    salida.forEach((l,i)=>{
      const [id,...x]=l.trim().split(/\s+/),[t,...vals]=filas[i];
      assert.equal(id,String(t));
      assert.equal(x.length,vals.length);
      x.forEach((v,j)=>cerca(v,vals[j]));
    });
    n++;
  }
}
const [a,b]=cortes;
for(const k of claves)for(const lag of [1,4]){
  verificar(replicaCambio(a,b,k,lag),comparar(a,b,k,lag).map(z=>[z.periodo,z.anterior,z.actual,z.corriente,z.base,z.revision]));
}
for(const c of cortes){
  const r=auditar(c);
  assert.ok(r.ok);
  const grupos=new Map();
  for(const f of r.filas){
    if(!grupos.has(f.periodo))grupos.set(f.periodo,[f.periodo]);
    grupos.get(f.periodo).push(f.d);
  }
  verificar(replicaCalidad(c),[...grupos.values()]);
  const {notas}=aFecha(c.fecha),p=resumenPares(notas);
  verificar(replicaPares(notas),[[p.n,p.media,p.absoluta]]);
}
console.log(n,"ejecuciones de R y Python verificadas");
const [clave,x,y,mala,buena,...tasas]=ejecutar("sqlite3",["-batch","-bail",":memory:"],sqlite);
assert.equal(clave,"2025T4|servicios|2");
assert.equal(x,y);
assert.equal(mala,"49|"+(total+exceso));
assert.equal(buena,"48|"+total+"|"+total+"|1");
assert.equal(tasas.length,12);
for(const k of Object.keys(sectores))for(const f of serieSector(k))
  cerca(tasas.find(s=>s.startsWith(f.a+"|"+k+"|"))?.split("|")[2],f.valor);
console.log("SQLite · duplicado, conservación y 12 cocientes verificados");
