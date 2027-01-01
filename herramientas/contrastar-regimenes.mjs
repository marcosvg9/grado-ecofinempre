import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {ajustarRegimenes,compararRegimenes,rejilla} from "../src/avanzado/regimenes.js";
import {costes} from "../src/avanzado/validacionCiclo.js";
import {replicaRegimenes} from "../src/avanzado/replicaRegimenes.js";

const ajuste=ajustarRegimenes();
const casos=costes.flatMap(k=>[0,...rejilla].map(u=>({r:compararRegimenes(ajuste,k,u),archivos:replicaRegimenes(k,u)})));
for(const idioma of ["R","py"]){
  const r=idioma==="R";
  let max=0;
  for(let desde=0;desde<casos.length;desde+=10){
    const lote=casos.slice(desde,desde+10);
    const codigo=lote.map(({archivos})=>r?"local({\n"+archivos.R+"\n})":"exec("+JSON.stringify(archivos.py)+",{})").join("\n");
    const lineas=execFileSync(r?"Rscript":"python3",r?["--vanilla","-"]:["-"],{input:codigo,encoding:"utf8",maxBuffer:5e6}).trim().split("\n");
    const verificar=(leida,esperada)=>{
      assert.equal(leida.length,esperada.length);
      leida.forEach((v,i)=>{
        const error=Math.abs(Number(v)-esperada[i]);
        assert.ok(error<1e-6,idioma+" · "+v+" vs "+esperada[i]);
        max=Math.max(max,error);
      });
    };
    for(const {r} of lote){
      assert.match(lineas.shift(),/^mes usrec/);
      for(const f of ajuste.filas){
        const [mes,...datos]=lineas.shift().trim().split(/\s+/);
        assert.equal(mes,f.mes);
        verificar(datos,[f.y,f.previa,...f.prob]);
      }
      assert.match(lineas.shift(),/^periodo modelo/);
      for(let j=0;j<3;j++)for(let t=0;t<2;t++){
        const m=r.resultados[t][j];
        verificar(lineas.shift().trim().split(/\s+/),[t,j,m.perdida,m.fn,r.umbrales[j],m.fp,m.brier,m.retraso]);
      }
    }
    assert.equal(lineas.length,0);
  }
  console.log(idioma+" · "+casos.length+" configuraciones, 216 meses y dos periodos. Diferencia máxima "+max);
}
