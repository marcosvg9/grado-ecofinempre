import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {ajustarMonetario,escenarioMonetario,filasMonetarias,shocks} from "../src/avanzado/motorMonetario.js";
import {replicaMonetaria,cabecera} from "../src/avanzado/replicaMonetaria.js";

const resultados={R:0,py:0};
let n=0;
for(const fin of [2007,2019,2024])for(const lambda of [1,10]){
  const a=ajustarMonetario(fin,lambda);
  for(const pb of shocks){
    const filas=filasMonetarias(escenarioMonetario(a,pb));
    const archivos=replicaMonetaria(a.csv,lambda,pb);
    for(const lang of ["R","py"]){
      const R=lang==="R";
      const out=execFileSync(R?"Rscript":"python3",R?["--vanilla","-"]:["-"],{input:archivos[lang],encoding:"utf8"}).trim().split("\n");
      assert.equal(out.shift(),cabecera);
      assert.equal(out.length,filas.length);
      out.forEach((s,i)=>{
        const v=s.trim().split(/\s+/).map(Number);
        assert.equal(v.length,filas[i].length);
        v.forEach((x,j)=>{
          const err=Math.abs(x-filas[i][j]);
          assert.ok(err<1e-7,[lang,fin,lambda,pb,i,j,x,filas[i][j]].join(" · "));
          resultados[lang]=Math.max(resultados[lang],err);
        });
      });
    }
    n+=filas.length;
  }
  console.log(fin,lambda,n,"filas acumuladas por lenguaje",resultados);
}
