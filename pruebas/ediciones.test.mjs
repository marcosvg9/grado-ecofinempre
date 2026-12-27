import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {TALLERES,TALLER,compararCNTR,archivoINE,ARCHIVOS,RAMAS} from "../src/coyuntura.js";
import {EDICION_INE,AVANCE_INE,CNTR,CNTR_OCTUBRE,SERIES} from "../src/datos/coyuntura.js";
import {archivo} from "../src/avanzado/mesaPIB.js";
import {replicas} from "../src/avanzado/replicasUniversidad.js";
import {editarBorrador,validarProgreso,guardarProgreso,leerProgreso} from "../src/almacen.js";
import {cargarFicha} from "../src/datos/fichas/index.js";

test("CNTR · el selector activa el CSV de cada edición en los cinco casos",()=>{
  assert.equal(EDICION_INE,"2026-12-23");
  assert.equal(AVANCE_INE,"2026-10-30");
  const casos=TALLERES.filter(t=>t.archivos.includes("cntr"));
  assert.equal(casos.length,5);
  for(const t of casos){
    assert.equal(t.inicial.edicion,EDICION_INE);
    assert.deepEqual(t.controles.find(c=>c.clave==="edicion").valores.map(([v])=>v),[EDICION_INE,AVANCE_INE]);
    const numeros=edicion=>t.calcular({...t.inicial,edicion}).preguntas.map(p=>p.valor);
    assert.notDeepEqual(numeros(AVANCE_INE),numeros(EDICION_INE));
  }
  assert.equal(ARCHIVOS[archivoINE(AVANCE_INE)].datos,CNTR_OCTUBRE);
  assert.equal(ARCHIVOS[archivoINE(EDICION_INE)].datos,CNTR);
  assert.deepEqual(CNTR.slice(0,12),CNTR_OCTUBRE.slice(0,12));
  assert.deepEqual(CNTR.slice(12).map((f,i)=>SERIES.filter(s=>f[s.id]!==CNTR_OCTUBRE[12+i][s.id]).length),[18,18,21]);
  for(const r of CNTR_OCTUBRE){
    assert.equal(r.d1,r.d11+r.d12);
    assert.equal(r.d1,RAMAS.reduce((s,[id])=>s+r[id],0));
    assert.equal(r.pib,r.d1+r.ebeMixta+r.netos);
  }
});
test("CNTR · las tasas de 2026T3 coinciden con las notas y el proyecto del PIB",()=>{
  const filas=compararCNTR("2026T3");
  const titular=archivo.at(-1);
  assert.equal(titular.fechaAvance,AVANCE_INE);
  assert.equal(titular.fechaPosterior,EDICION_INE);
  assert.deepEqual(filas.slice(0,3).map(([,a,b])=>[+a.toFixed(1),+b.toFixed(1)]),
    [[titular.avance,titular.posterior],[6.3,6.2],[3.9,3.8]]);
  for(const [,a,b,d] of filas)assert.equal(d,b-a);
  assert.ok(Math.abs(filas[0][3]-.06589691)<1e-8);
  assert.ok(compararCNTR("2025T3").every(r=>r[3]===0));
  for(const [j,edicion] of [AVANCE_INE,EDICION_INE].entries()){
    const p=TALLER.pib.calcular({...TALLER.pib.inicial,salto:1,edicion});
    assert.equal(p.preguntas[1].valor,filas[0][j+1]);
    const clu=TALLER.clu.calcular({...TALLER.clu.inicial,edicion});
    for(const [i,k] of [2,3,5].entries())assert.ok(Math.abs(clu.preguntas[i].valor-filas[k][j+1])<.0002);
  }
});
test("10.15 · niveles ajustados y enlaces a los dos casos de CLU",async()=>{
  for(const linea of replicas["10.15"].csv.trim().split("\n").filter(l=>l.includes(",ajustada,"))){
    const [periodo,,,,etc,horas]=linea.split(",");
    const dato=CNTR.find(f=>f.periodo===periodo);
    assert.deepEqual([dato.etc,dato.horas],[+etc,+horas]);
  }
  assert.ok(TALLER.clu.fichas.includes("10.15"));
  for(const k of ["10.02","10.09"])assert.match(JSON.stringify(await cargarFicha(k)),/10\.15/);
  const clu=JSON.stringify(await cargarFicha("10.09"));
  assert.doesNotMatch(clu,/figura como excedente de explotación|mejora en la misma proporción/);
  assert.match(clu,/−8,57 %/);
  assert.match(JSON.stringify(await cargarFicha("13.11")),/Criptoactivos/);
});
test("Medianoche local, horarios de invierno y verano y fechas de repaso",()=>{
  for(const [tz,dia] of [["Europe/Madrid",["2026-12-27","2026-07-02"]],["America/New_York",["2026-12-26","2026-07-01"]]]){
    const r=spawnSync(process.execPath,["--input-type=module","-e",`
      import {hoyISO,sumarDias} from "./src/repaso.js";
      import {fechaLocal} from "./src/practica.js";
      console.log(JSON.stringify([hoyISO(new Date("2026-12-26T23:15Z")),fechaLocal(new Date("2026-07-01T22:15Z")),sumarDias("2026-10-25",1)]));
    `],{env:{...process.env,TZ:tz},encoding:"utf8"});
    assert.equal(r.status,0,r.stderr);
    assert.deepEqual(JSON.parse(r.stdout),[...dia,"2026-10-26"]);
  }
});
test("Un progreso con solo borradores se exporta, restaura y admite borrado selectivo",t=>{
  let bruto;
  const original=Object.getOwnPropertyDescriptor(globalThis,"localStorage");
  t.after(()=>{if(original)Object.defineProperty(globalThis,"localStorage",original);else delete globalThis.localStorage;});
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:()=>bruto,setItem:(_,v)=>{bruto=v;}}});
  const base={estudiados:{},notas:{},repaso:{}};
  const a=editarBorrador(base,"4.05#0","Explicación\ncon dos líneas.");
  const b=editarBorrador(a,"4.05#s1.0","-0,20");
  const c=editarBorrador(b,"4.06#0","Otro tema");
  assert.equal(guardarProgreso(c),true);
  assert.deepEqual(leerProgreso(),c);
  assert.deepEqual(validarProgreso(bruto).estado,c);
  assert.deepEqual(editarBorrador(c,"4.06#0",""),b);
  assert.deepEqual(editarBorrador(a,"4.05#0",""),base);
  const v=validarProgreso(JSON.stringify({...a,borradores:{...a.borradores,"0.00#0":"x","4.05#t0":"y","4.06#1":[]}}));
  assert.equal(v.resumen.descartados,3);
  assert.deepEqual(v.estado,a);
});
test("La compilación de Pages se detiene si falla la validación o la batería de pruebas",()=>{
  const flujo=readFileSync(".github/workflows/deploy.yml","utf8");
  assert.match(flujo,/run: npm run build[\s\S]+actions\/upload-pages-artifact/);
  const {scripts}=JSON.parse(readFileSync("package.json","utf8"));
  assert.match(scripts.build,/npm run check && npm test && vite build/);
});
