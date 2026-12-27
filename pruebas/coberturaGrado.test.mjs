import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {FICHAS,cargarFicha} from "../src/datos/fichas/index.js";
import {TEMAS} from "../src/datos/temario.js";
import {fundamentosHistoria as material} from "../src/avanzado/fundamentosHistoria.js";
import {corregir} from "../src/avanzado/correccion.js";
import {entregas,leerEntrega} from "../src/avanzado/entregasCSV.js";
import {huella} from "../src/cripto.js";

const caso=(k,i=0)=>material[k].casos[i].campos.map(c=>c[1]);
const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" frente a "+y);

test("Cada tema del grado contiene un seminario con tres ejercicios distintos",async()=>{
  assert.equal(Object.keys(FICHAS).length,TEMAS.length);
  for(const {codigo} of TEMAS){
    const ficha=await cargarFicha(codigo);
    const talleres=ficha.secciones.flatMap(s=>s.contenido).filter(b=>b.tipo==="seminario");
    assert.equal(talleres.length,1,codigo);
    assert.equal(talleres[0].casos.length,3,codigo);
    assert.equal(new Set(talleres[0].casos.map(c=>c.nombre)).size,3,codigo);
  }
});
test("Las 24 fichas finales enlazan ejercicios, escenarios, fuentes y réplicas",async()=>{
  assert.equal(Object.keys(material).length,24);
  for(const [k,t] of Object.entries(material)){
    const bloques=(await cargarFicha(k)).secciones.flatMap(s=>s.contenido);
    assert.equal(bloques.find(s=>s.tipo==="seminario").casos,t.casos);
    assert.equal(bloques.find(s=>s.tipo==="escenarioCuentas").variantes,t.escenarios);
    assert.equal(bloques.find(s=>s.tipo==="replica").archivos,t.archivos);
    assert.ok(t.enlaces.length && t.enlaces.every(e=>e.url.startsWith("https://")));
    for(const lang of ["py","R"])assert.ok(t.archivos[lang].includes(t.archivos.csv.trim()));
    assert.equal(t.escenarios.length,3);
    t.escenarios.forEach((s,i)=>{
      assert.deepEqual(s.calcular(100),caso(k,i));
      assert.ok(s.interpretar(100).includes(t.casos[i].solucion[2]),k);
      assert.notEqual(s.calcular(s.min)[0],s.calcular(s.max)[0],k);
      for(let v=s.min;v<=s.max;v++){
        assert.ok(s.calcular(v).every(Number.isFinite),k);
        assert.doesNotMatch(s.interpretar(v),/NaN|undefined|Infinity/);
      }
      for(const x of caso(k,i))assert.equal(corregir(x.toFixed(2).replace(".",","),x),"acierto");
    });
  }
});
test("Presupuesto, ajuste de oferta, elasticidad arco y pérdida de excedente",()=>{
  cerca(caso("1.01")[1]*3.28,10.8);
  const [p,q]=caso("1.02");
  cerca(q,22.6-3+3*(p-4.95));
  cerca(q,22.6-2*(p-4.95));
  cerca(caso("1.03")[0],(6/19.6)/(-3.42/6.66));
  cerca(caso("1.03")[1],100*(22.6*4.95/(16.6*8.37)-1));
  cerca(caso("1.04")[1],.8*.96/2);
  cerca(caso("1.05")[1],66681.5*.2*30/1000);
});
test("Flujo circular, precios, experimento y cambio del criterio de bienestar",()=>{
  cerca(caso("1.06")[1]+203945,423891);
  for(let i=0;i<3;i++){
    const [indice,crece]=caso("1.07",i);
    cerca(indice*(1+crece/100),104);
    assert.equal(caso("1.10",i)[1],-8);
  }
  assert.deepEqual([0,1,2].map(i=>caso("1.08",i)[1]<0),[false,false,true]);
  assert.deepEqual(caso("1.09",1),[20,10]);
  assert.ok(caso("1.10",2)[0]>0 && caso("1.10",1)[0]<0);
  assert.ok(caso("1.11")[1]>0 && caso("1.11",1)[1]<0 && caso("1.11",2)[0]<0);
});
test("Comparaciones históricas con bases móviles, tasas compuestas y niveles reales",()=>{
  cerca((1+caso("11.01",2)[1]/100)**50,5829/3306);
  assert.ok(caso("11.02",1)[0]>100 && caso("11.02",1)[0]-caso("11.02",1)[1]<100);
  for(const k of ["11.03","11.04"])for(let i=0;i<3;i++){
    const [a,b]=caso(k,i);
    cerca((1+a/100)*(1+b/100),1);
  }
  cerca(3062*(1+caso("11.05")[0]/100)**23,18226);
  assert.ok(caso("11.06",1)[0]>13 && caso("11.06",1)[1]<0);
  cerca(caso("11.07",1)[0],18.139822-35.526847);
  assert.ok(caso("11.07",1)[1]>0);
  cerca((100+caso("11.08")[1])*1.02**6,caso("11.08")[0]);
  assert.ok(caso("11.09")[0]>caso("11.09",2)[0] && caso("11.09")[1]<caso("11.09",2)[1]);
  assert.ok(caso("11.10")[0]>0 && caso("11.10")[1]>0);
});
test("La referencia SHA-256 corresponde a los tres CSV distribuidos en UTF-8",async()=>{
  for(const [i,f] of entregas.entries()){
    const copia=await leerEntrega(f.archivo);
    const disco=readFileSync(new URL("../practicas/avanzado/"+f.archivo,import.meta.url));
    assert.deepEqual(Buffer.from(copia),disco);
    assert.equal(disco.length,f.bytes);
    assert.equal(await huella(copia),f.sha256);
    assert.notEqual(await huella(copia.replace(/\n/g,"\r\n")),f.sha256);
    assert.deepEqual(caso("19.01",i),[100*disco.length,3200]);
    assert.deepEqual(caso("19.03",i),[disco.length+2800,99*28]);
  }
  assert.deepEqual(caso("19.02",2),[996,0]);
  cerca(caso("19.02")[1],100*15/488);
});
