import test from "node:test";
import assert from "node:assert/strict";
import {cuotas,margen,celdas,estudioFiscal} from "../src/avanzado/fiscalidad.js";
import {ventanas,entrenar,meses,estudioCiclo} from "../src/avanzado/ciclo.js";
import {cadenas,intensidades,capacidad} from "../src/avanzado/cadenas.js";
import tio from "../src/avanzado/tio2022.js";
import {opciones,validaMetodos} from "../src/opcionesMetodos.js";
import {informe} from "../src/informeMetodos.js";
import {parsearRuta} from "../src/rutas.js";
import {conexiones} from "../src/conexiones.js";
import {transferencia} from "../src/transferencia.js";
const cerca=(v,y,t=1e-7)=>assert.ok(Math.abs(v-y)<t,v+" ≠ "+y);

test("AEAT · pesos, medias, umbrales y retirada parcial",()=>{
  assert.equal(celdas.reduce((a,f)=>a+f[1],0),3735725);
  assert.equal(celdas.reduce((a,f)=>a+f[2],0),125143013388);
  assert.deepEqual(cuotas(5100),[0,0]);
  cerca(cuotas(24000)[0],2155.50);
  cerca(cuotas(24000)[1],1872.62211);
  cerca(cuotas(6000,500)[1],0);
  cerca(cuotas(67320.4,0,1)[1]-cuotas(67320.4)[1],100);
  assert.deepEqual(margen(22000,60),[278,600,87.8,122]);
  cerca(margen(23500,60)[1],300);
  cerca(margen(24000,60)[1],0);
  for(const s of [0,20,40]){
    const ref=estudioFiscal([0,0,s,22000,30]);
    assert.deepEqual(ref.vector.slice(0,3),[0,0,0]);
    const filas=ref.csv.split("\n").slice(1).map(l=>l.split(",").map(Number));
    for(const [i,[,n,e]] of celdas.entries()){
      cerca(filas[2*i][1]+filas[2*i+1][1],n);
      cerca((filas[2*i][2]+filas[2*i+1][2])/2,Math.max(0,e/n));
    }
  }
});

test("Ciclo · escala y centros ajenos al futuro y a las etiquetas",()=>{
  assert.equal(meses.length,432);
  const alterada=meses.map(d=>({...d,y:1-d.y,i:d.mes<"2007"?d.i:d.i*3}));
  for(const h of [1,3,6]){
    const a=entrenar(h),b=entrenar(h,alterada);
    for(const k of ["mu","sd","c"])assert.deepEqual(a[k],b[k]);
    assert.equal(a.resultado[203].mes,"2006-12");
  }
  const r=estudioCiclo([3,1,1,2007]);
  assert.deepEqual(r.vector.slice(0,4),[20,43,0,153]);
  assert.deepEqual(r.tablas[1].filas.map(f=>f[1]),["2009-06","2020-04"]);
  assert.equal(estudioCiclo([3,1,2,2018]).clasificacion.length,84);
  for(const [i,v] of ventanas.entries()){
    assert.equal(v.mejor.fecha,["2008-12","2020-04","2021-07"][i]);
    for(const {k,antes,despues,residuos} of v.cortes)cerca(v.total-residuos,k*(48-k)/48*(antes-despues)**2);
  }
});

test("TIO · cierre de emisiones y factibilidad de los 903 pedidos restringidos",()=>{
  const x=tio.trim().split("\n").slice(1).map(l=>+l.split(",")[2]);
  assert.equal(x.length,64);
  cerca(intensidades.reduce((s,v,i)=>s+v*x[i],0),236632103.19,.1);
  cerca((x[43]+x[44])*intensidades[43],645452.19);
  cerca(cadenas[0].total,284.0669625);
  cerca(capacidad(1,50),4.694,0.002);
  cadenas.forEach(({insumo,energia,total,directa},g)=>{
    assert.ok(total>directa);
    for(let k=0;k<=300;k++){
      const q=capacidad(g,k),holguras=[k/100-q*insumo,.5-q*energia,10-q];
      cerca(Math.min(...holguras),0);
      if(k)assert.ok(q>=capacidad(g,k-1));
    }
  });
});

test("Las seis fichas tienen reto, tres variantes y dos resultados verificables por ejercicio",async()=>{
  for(const codigo of ["17.11","17.12","22.13","23.13","24.09","24.10"]){
    assert.ok(transferencia(codigo,conexiones(codigo)[0].codigo));
    const {default:f}=await import("../src/datos/fichas/f"+codigo.replace(".","-")+".js");
    const partes=f.secciones.flatMap(s=>s.contenido);
    const {variantes}=partes.find(p=>p.tipo==="escenarioCuentas");
    const {casos}=partes.find(p=>p.tipo==="seminario");
    assert.equal(variantes.length,3);
    variantes.forEach(({inicio,calcular},j)=>assert.deepEqual(calcular(inicio),casos[j].campos.map(c=>c[1])));
  }
});
for(const [id,estudio] of Object.entries({reformairpf:estudioFiscal,recesiones:estudioCiclo})){
  test(id+" · navegación, configuración e informe local",()=>{
    assert.equal(parsearRuta("#/laboratorio/investigacion/"+id).id,"investigacion/"+id);
    const c=opciones[id].base;
    assert.ok(validaMetodos(id,c.join("|")));
    assert.ok(!validaMetodos(id,c.join("|")+"|0"));
    const r=estudio(c);
    assert.ok(r.perfil[r.indiceInicial]);
    assert.ok(r.vector.every(Number.isFinite));
    const html=informe(id,c,r,[]);
    assert.ok(html.includes(opciones[id].titulo));
    assert.doesNotMatch(html,/NaN|undefined|Infinity/);
  });
}
