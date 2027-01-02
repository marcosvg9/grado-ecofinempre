import test from "node:test";
import assert from "node:assert/strict";
import {precios,ajustes,anticipos,taquilla,financiar,planGuardado,mejorPlan} from "../src/festival.js";
import {validarProgreso} from "../src/almacen.js";
import {validarMedios} from "../src/multimedia.js";
import guiones from "../src/datos/guiones.js";

test("El festival reproduce ambas clases y no proyecta un cierre si falta dinero",()=>{
  for(const id of ["6.04","7.08"])assert.ok(guiones[id].duracion>220);
  assert.deepEqual(precios.map(p=>taquilla(p,0).beneficio),[1000,1200,1000,400]);
  assert.equal(taquilla(22,-100).beneficio,-400);
  assert.equal(financiar(20,0,0).deficit,1800);
  assert.equal(financiar(20,0,10).deficit,624);
  const x=financiar(20,0,20);
  assert.equal(x.credito,4448);
  assert.equal(x.final,5107.52);
  assert.equal(x.intereses,44.48);
  assert.ok(Math.abs(financiar(20,-100,20).neto+80.4)<1e-8);
});
test("Cada combinación cuadra en caja y el anticipo viable más pequeño minimiza el coste",()=>{
  for(const p of precios)for(const d of ajustes){
    const mejor=mejorPlan(p,d);
    for(const a of anticipos){
      const f=financiar(p,d,a);
      assert.ok(f.credito>=0&&f.credito<=5000);
      assert.equal(f.deficit>0,a<mejor.porcentaje);
      assert.ok(Math.abs(f.anticipo+f.comision+f.pendiente-f.ingreso)<1e-8);
      if(f.deficit){assert.equal(f.neto,null);assert.equal(f.final,null);}
      else{
        assert.ok(f.neto<=mejor.neto);
        assert.ok(Math.abs(f.beneficio-f.comision-f.intereses-f.neto)<1e-8);
      }
    }
  }
});
test("La copia conserva decisiones válidas y distingue anticipo cero de un caso pendiente",()=>{
  const plan={precio:18,ajuste:50};
  const medios={"6.04":{plan,pos:21.35},"7.08":{plan:{...plan,porcentaje:0},pos:65}};
  const copia=validarProgreso(JSON.stringify({estudiados:{},repaso:{},medios})).estado.medios;
  assert.deepEqual(copia,medios);
  assert.deepEqual(planGuardado(copia),medios["7.08"].plan);
  copia["6.04"].plan.precio=22;
  assert.equal(planGuardado(copia).porcentaje,null);
  assert.equal(planGuardado({}),null);
  assert.deepEqual(validarMedios({"6.04":{plan:{precio:21,ajuste:0}},"7.08":{plan:{...plan,porcentaje:15}},"9.12":{plan}}).validos,{});
});
