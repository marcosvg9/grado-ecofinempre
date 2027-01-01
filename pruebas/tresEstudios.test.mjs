import test from "node:test";
import assert from "node:assert/strict";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {validarProgreso} from "../src/almacen.js";
import {informe} from "../src/informeMetodos.js";
import {parsearRuta} from "../src/rutas.js";
import {estudioFusion as fusiones} from "../src/avanzado/fusiones.js";
import {estudioBvar as bvar} from "../src/avanzado/bvar.js";
import {estudioCurva as curva} from "../src/avanzado/curva.js";
import {corregir} from "../src/avanzado/correccion.js";

for(const [id,estudio] of Object.entries({fusiones,bvar,curva})){
  test(id+" · navegación, persistencia, descargas y ejercicios en todos los escenarios",()=>{
    assert.equal(parsearRuta("#/laboratorio/investigacion/"+id).id,"investigacion/"+id);
    const {campos,base,titulo}=opciones[id];
    const k="inv-"+id+"-modelo";
    const borradores={[k]:base.join("|"),["inv-"+id+"-nota1"]:"observación"};
    assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},borradores})).estado.borradores,borradores);
    assert.ok(!validaMetodos(id,"999|"+base.join("|")));
    const configs=campos.reduce((a,[,o])=>a.flatMap(c=>Object.keys(o).map(v=>[...c,+v])),[[]]);
    for(const c of configs){
      assert.ok(validaMetodos(id,c.join("|")));
      const r=estudio(c);
      assert.ok(r.perfil[r.indiceInicial]);
      assert.ok(r.vector.every(Number.isFinite));
      assert.ok(r.datos.every(t=>t.filas.length>0));
      for(const [,v] of r.preguntas)assert.equal(corregir(v.toFixed(2).replace(".",","),v),"acierto");
      const html=informe(id,c,r,[]);
      assert.ok(html.includes(titulo));
      assert.doesNotMatch(html+r.archivos.csv+r.csv,/NaN|undefined|Infinity/);
      if(id==="fusiones"){
        const [,,el,coste,precio,total,hhi,ec,,,umbral]=r.vector;
        assert.ok(el<0&&precio>coste&&total>0&&ec>0&&hhi>=10000/(c[0]-1)-1e-8);
        assert.equal(precio>.2753,c[1]<umbral);
        assert.equal(r.perfil.length,76);
      }else if(id==="bvar"){
        assert.equal(r.meses.length,12);
        for(const m of r.meses)assert.ok(m.lo<m.mu&&m.hi>m.mu&&Math.abs(m.corr)<1);
      }else{
        assert.equal(r.meses.length,12*(2025-c[3]));
        for(const [vp,fp,fn,vn,coste] of r.filas){
          assert.equal(vp+fp+fn+vn,r.meses.length);
          assert.equal(coste,fp+c[4]*fn);
        }
      }
    }
  });
}
test("Fusión · pendiente parcial y ahorro de indiferencia",()=>{
  const v=fusiones([4,20,1]).vector;
  assert.ok(Math.abs(v[1]+1.04441399)<1e-7);
  assert.ok(Math.abs(fusiones([4,v[10],1]).vector[4]-.2753)<1e-10);
  assert.ok(v[9]>.359433333333**2/(-v[1])*2/16);
});
test("BVAR · ventana a un mes y crisis de 2020",()=>{
  const r=bvar([2020,120,10,0,0]);
  assert.ok(Math.abs(r.meses[0].mu+.04317374784)<1e-9);
  assert.equal(r.meses.filter(m=>m.dentro).length,8);
  assert.ok(r.meses[3].obs>9&&r.meses[3].hi<3);
  assert.ok(r.meses[4].hi-r.meses[4].lo>r.meses[3].hi-r.meses[3].lo);
});
test("Curva · objetivo a doce meses y prima estimada en fechas comunes",()=>{
  const r=curva([12,3,25,1992,5]);
  assert.deepEqual(r.filas,[[10,26,18,342,116],[10,24,18,344,114],[18,102,10,266,152]]);
  for(const {mes,f,spread,avisos} of r.meses){
    assert.equal(mes,(+f.mes.slice(0,4)+1)+f.mes.slice(4));
    assert.ok(Math.abs(spread[1]-spread[2]-100*f.prima)<1e-5&&f.dias>=15);
    if(spread[0]===0)assert.equal(avisos[0],0);
  }
});
