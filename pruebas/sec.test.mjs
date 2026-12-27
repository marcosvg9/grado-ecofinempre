import assert from "node:assert/strict";
import test from "node:test";
import {material} from "../src/avanzado/sec.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {corregir} from "../src/avanzado/correccion.js";
import {expedientes,compararCortes,reparto} from "../src/avanzado/expedientes.js";
import {archivo} from "../src/avanzado/mesaPIB.js";
import {parsearRuta} from "../src/rutas.js";
import {cuentas} from "../src/avanzado/seriesSEC.js";

for(const [bloque,n] of [[4,12],[10,15],[12,11],[13,11]]){
  test("Tres casos por ficha en el bloque "+bloque,async()=>{
    for(let i=1;i<=n;i++){
      const k=bloque+"."+String(i).padStart(2,"0");
      const f=await cargarFicha(k);
      const contenido=f.secciones.flatMap(s=>s.contenido);
      assert.equal(contenido.filter(v=>v.tipo==="seminario").length,1,k);
      assert.equal(contenido.find(v=>v.tipo==="seminario").casos.length,3,k);
      assert.ok(contenido.some(v=>v.tipo==="replica" && v.archivos.csv && v.archivos.R && v.archivos.py),k);
    }
  });
}
test("31 modelos con base observada, curva no constante y corrección en español",()=>{
  assert.equal(Object.keys(material).length,31);
  for(const [k,{casos,modeloSEC:m,archivos}] of Object.entries(material)){
    assert.equal(archivos.csv.trim().split("\n").length,4);
    assert.deepEqual(m.calcular(m.inicio),casos[0].campos.map(a=>a[1]));
    assert.notEqual(m.calcular(m.min)[0],m.calcular(m.max)[0],k);
    for(let t=m.min;t<=m.max;t++)assert.ok(m.calcular(t).every(Number.isFinite),k);
    for(const c of casos){
      assert.equal(c.campos.length,2);
      for(const [,v] of c.campos)assert.equal(corregir(v.toFixed(2).replace(".",","),v),"acierto");
      assert.doesNotMatch(c.solucion.join(" "),/undefined|NaN|Infinity/);
    }
  }
});
test("Reconciliación de agregados con series independientes de INEbase",()=>{
  const col=(k,i)=>material[k].casos.map(c=>c.campos[i][1]);
  assert.deepEqual(col("12.09",1),cuentas.CTNFSI10851);
  assert.deepEqual(col("13.01",0),cuentas.CTNFSI10657);
  assert.deepEqual(col("13.08",0),cuentas.CTNFSI10699);
  assert.deepEqual(col("12.08",1),[0,0,0]);
  assert.deepEqual(col("13.02",1),cuentas.CTNFSI10860.map((y,i)=>y-cuentas.CTNFSI10856[i]));
  assert.deepEqual(col("10.10",0).slice(0,1),[954]);
  assert.ok(Math.abs(col("10.09",0)[0]-2.6357)<.0002);
});
test("Cada previsión ignora la realización contemporánea y las revisiones posteriores",()=>{
  const base=compararCortes(archivo);
  for(let i=6;i<archivo.length;i++){
    const alt=archivo.map((f,j)=>({...f,posterior:300,...(j>=i?{avance:90}:{}),...(j>i?{ipi:20,icm:50}:{})}));
    assert.deepEqual(compararCortes(alt)[i-6].slice(0,3),base[i-6].slice(0,3));
    alt[i].ipi=100;
    assert.equal(compararCortes(alt)[i-6][1],base[i-6][1]);
  }
  assert.throws(()=>compararCortes(archivo.map((f,i)=>i===6?{...f,fechaICM:f.fechaIPI}:f)));
});
test("Proyectos con dos fases de datos y referencias de evaluación",async()=>{
  for(const [id,p] of Object.entries(expedientes)){
    assert.deepEqual(parsearRuta("#/proyectos/"+id),{vista:"proyectos",id});
    assert.equal(p.base.split("\n").length,p.inicial+1);
    assert.ok(p.inicial<p.filas.length);
    assert.equal(p.ejercicios.length,5);
    assert.equal(p.criterios.length,3);
    for(const [,x] of p.ejercicios)assert.ok(Number.isFinite(x));
    for(const k of p.fichas)assert.ok(await cargarFicha(k));
  }
  assert.equal(expedientes.reforma.ejercicios[2][1].toFixed(2),"-9.15");
  assert.equal(expedientes.prevision.ejercicios[4][1].toFixed(2),"-0.49");
  assert.equal(expedientes.pensiones.ejercicios[2][1].toFixed(2),"31.67");
  for(const c of [50,70,90]){
    const [ratio,tipo,pension]=reparto(42,c);
    assert.ok(Math.abs(tipo*c-42*0.9*55)<1e-8);
    assert.ok(Math.abs(pension*ratio-2800)<1e-8);
  }
});
