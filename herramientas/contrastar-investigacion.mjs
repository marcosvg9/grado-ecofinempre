import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {empleo,ingresos,fechas,revisiones} from "../src/investigacion.js";
import {programas} from "../src/replicaInvestigacion.js";

import {nowcast,objetivos,opciones} from "../src/nowcasting.js";
import {estacional,replicaAjuste} from "../src/ajuste.js";
import {conciliar} from "../src/conciliacion.js";
import {replicaConciliacion} from "../src/replicaConciliacion.js";
const bloques=[];
for(const cal of [0,1,2])for(const auto of [0,1])for(const h of [1,2,4]){
  const r=estacional(cal,auto,h);
  bloques.push([replicaAjuste(r),[...r.resumen,...r.filas.map(f=>f.revision)]]);
}
for(const m of [0,1])for(const p of (m?[0,50,90]:[0]))for(const w of [1,4,16]){
  const r=conciliar(m,p,w);
  bloques.push([replicaConciliacion(r),[r.reparto.mae,...[r.libre,r.conjunto].flatMap(f=>[f.mae,f.max,...f.y.flat()])]]);
}
for(const modo of ["panel","cero","disponibles"])for(let i=0;i<=100;i+=5){
  const r=empleo(i/100,modo);
  bloques.push([programas.minimo(i/100,modo),[...r.grupos.flatMap(g=>[g.antes,g.despues]),r.b,r.se]]);
}
for(const v of ["re78","re74","re75","cambio"])for(const m of ["comun","separada"]){
  const r=ingresos(v,m);
  bloques.push([programas.formacion(v,m),[...r.grupos.map(g=>g.m),r.b,r.se,...r.ic]]);
}
for(const f of fechas)for(let i=3;i<=6;i++){
  const r=revisiones(f,i);
  bloques.push([programas.pib(f,i),[r.pares.length,r.promedio,r.evaluacion.length,r.mae0,r.mae1]]);
}
for(const t of objetivos)for(const k of opciones(t).keys())for(const w of [0,8])for(const l of [0,1,10]){
  const r=nowcast(t,k,w,l);
  const esperado=r.rondas.flatMap(a=>a.pred.flatMap((v,i)=>{
    const {sesgo,mae,rmse}=a.errores[i];
    return [v,sesgo,mae,rmse];
  }));
  bloques.push([programas.nowcasting(t,k,w,l),esperado]);
}
for(const [ext,cmd,args] of [["py","python3",["-"]],["R","Rscript",["--vanilla","-"]]]){
  const res=spawnSync(cmd,args,{input:bloques.map(([p])=>p[ext]).join("\n"),encoding:"utf8",maxBuffer:8*1024*1024});
  assert.equal(res.status,0,res.error?.message||res.stderr.slice(-600));
  const filas=res.stdout.trim().split(/\r?\n/);
  assert.equal(filas.length,bloques.length*2);
  bloques.forEach(([,esperado],i)=>{
    const datos=filas[2*i+1].trim().split(/\s+/);
    assert.equal(datos.length,esperado.length);
    esperado.forEach((x,j)=>assert.ok(x===null?datos[j]==="NA":Math.abs(x-Number(datos[j]))<1e-8,
      [ext,i,j,x,datos[j]].join(" ")));
  });
  console.log(cmd,bloques.length,"configuraciones verificadas");
}
