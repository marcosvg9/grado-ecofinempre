import test from "node:test";
import assert from "node:assert/strict";
import {nowcast,panel,objetivos,opciones,validaModelo} from "../src/nowcasting.js";
import {replicaNowcasting} from "../src/replicaNowcasting.js";
import {validarProgreso} from "../src/almacen.js";
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-9);
test("117 notas del INE, dos formatos de fuente y trimestre abierto",()=>{
  assert.equal(new Set(panel.flatMap(f=>f.celdas.map(c=>c.url))).size,117);
  assert.match(panel[0].celdas[0].url,/daco4215\/ccm0121.pdf$/);
  assert.match(panel[11].celdas[3].url,/IPI1123.htm$/);
  assert.match(panel[11].celdas[4].url,/avCNTR4T23.htm$/);
  assert.deepEqual(panel.at(-1).celdas.map(v=>v.x),[.3,-.7]);
  for(const {celdas:c} of panel.slice(0,-1)){
    assert.equal(c.length,5);
    assert.ok(c[0].fecha<c[2].fecha&&c[1].fecha<c[2].fecha&&c[2].fecha<c[3].fecha&&c[3].fecha<c[4].fecha);
  }
  assert.throws(()=>nowcast("2026T4",1));
  assert.equal(nowcast("2024T2",0).pruebas.length,1);
});
test("Cada descarga excluye todo lo posterior y no revela el avance objetivo",()=>{
  for(const t of objetivos)for(const k of opciones(t).keys()){
    const a=nowcast(t,k),archivos=replicaNowcasting(t,k);
    assert.ok(a.filas.every(f=>f.celdas.every(c=>c.fecha<=a.fecha)));
    assert.equal(a.filas.at(-1).celdas.length,k+2);
    assert.ok(archivos.csv.trim().endsWith(",,"));
    for(const c of panel.find(f=>f.t===t).celdas.slice(k+2)){
      for(const s of Object.values(archivos))assert.ok(!s.includes(c.fecha));
    }
    const alterado=structuredClone(panel);
    for(const f of alterado)for(const c of f.celdas)if(c.fecha>a.fecha)c.x=500;
    assert.deepEqual(nowcast(t,k,0,1,alterado),a);
  }
});
test("Pronósticos recursivos, contribuciones y efectos de la ventana",()=>{
  const a=nowcast(),movil=nowcast("2026T3",2,8,1);
  assert.equal(a.n,22);
  assert.equal(movil.n,8);
  assert.equal(a.pruebas.length,10);
  assert.equal(a.fecha,"2026-10-06");
  cerca(a.pred[3],.3727668881547);
  cerca(a.errores[3].mae,.15329802877275);
  cerca(a.errores[1].mae,.09519280573228);
  assert.deepEqual(movil.pruebas.map(p=>p.t),a.pruebas.map(p=>p.t));
  for(const t of objetivos)for(const k of opciones(t).keys())for(const w of [0,8])for(const l of [0,1,10]){
    const r=nowcast(t,k,w,l);
    cerca(r.rondas[0].pred[2],r.rondas[0].pred[3]);
    cerca(r.pred[3],r.libre.aporte.reduce((x,v)=>x+v,r.libre.base));
    assert.ok(r.errores.every(m=>m.rmse+1e-10>=m.mae));
    assert.ok(r.pruebas.every(p=>p.t<t&&p.fecha<panel.find(f=>f.t===p.t).celdas[4].fecha));
  }
  const sinFuturo=structuredClone(panel);
  for(const f of sinFuturo)if(f.t>="2025T2")f.celdas.forEach(c=>c.x=12);
  assert.deepEqual(nowcast("2026T3",2,0,1,sinFuturo).pruebas.slice(0,5),a.pruebas.slice(0,5));
});
test("El progreso distingue los cortes y descarta pronósticos no válidos",()=>{
  const ok={"inv-nowcasting-modelo":"2026T4|0|8|10","inv-nowcasting-nota2":"Prueba","inv-nowcasting-prevision-2024T2|1|0|0":"-0.1"};
  const borradores={...ok,"inv-nowcasting-prevision-2026T4|2|0|1":"1","inv-nowcasting-prevision-2024T3|0|0|1":"NaN"};
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},borradores})).estado.borradores,ok);
  for(const s of ["2024T1|1|0|1","2026T4|3|0|1","2026T2|2|0|12","2026T3|0|0|1|0"])assert.equal(validaModelo(s),false);
});
