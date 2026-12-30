import {test} from "node:test";
import assert from "node:assert/strict";
import {escenario,empresas} from "../src/consejo.js";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
test("Dos comités · fronteras estrictas y datos de las fuentes",()=>{
  assert.equal(escenario(empresas.telefonica,3.2,0).cumple,false);
  assert.equal(escenario(empresas.telefonica,4,0).cumple,true);
  assert.equal(escenario(empresas.santander,-3,0).ratio.toFixed(2),"43.09");
  for(const [id,e] of Object.entries(empresas)){
    assert.equal(parsearRuta("#/estudios/"+id).idCaso,id);
    for(let i=-100;i<=100;i++){
      const x=escenario(e,i/10,0);
      assert.equal(escenario(e,i/10,x.umbral).cumple,false);
      assert.ok(escenario(e,i/10,x.umbral-.001).cumple);
    }
  }
});
test("Cada empresa conserva solo votos y actas válidos",()=>{
  const notas={"consejo-telefonica-voto":"0","consejo-santander-nota":"Comprobar denominador"};
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},borradores:{...notas,"consejo-santander-voto":"3"}})).estado.borradores,notas);
});
