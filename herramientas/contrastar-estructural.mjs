import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {contrasteEstructural,episodios,impulsos} from "../src/avanzado/motorEstructural.js";
import {replicaEstructural,columnas} from "../src/avanzado/replicaEstructural.js";

let n=0;
const max={R:0,py:0};
for(const lambda of [1,10]){
  for(let codigo=0;codigo<=6;codigo++)for(const p of impulsos.keys())for(const anio of episodios){
    const config=[lambda,codigo,p,anio];
    const {s,filas}=contrasteEstructural(config);
    const programas=replicaEstructural(s.csv,config);
    for(const lang of ["R","py"]){
      const R=lang==="R";
      const out=execFileSync(R?"Rscript":"python3",R?["--vanilla","-"]:["-"],{input:programas[lang],encoding:"utf8"}).trim().split("\n");
      assert.equal(out.shift(),columnas);
      assert.equal(out.length,filas.length);
      out.forEach((s,i)=>{
        const v=s.trim().split(/\s+/).map(Number);
        assert.equal(v.length,filas[i].length);
        v.forEach((x,j)=>{
          const err=Math.abs(x-filas[i][j]);
          assert.ok(err<1e-7,[lang,config,i,j,x,filas[i][j]].join(" · "));
          max[lang]=Math.max(max[lang],err);
        });
      });
    }
    n+=filas.length;
    console.log(config,n,"filas por lenguaje",max);
  }
}
