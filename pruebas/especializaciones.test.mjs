import {afijar,estratos,negocio} from "../src/avanzado/disenosEspecialidad.js";
import test from "node:test";
import assert from "node:assert/strict";
import {especializaciones,avance,coincide,validarEspecializaciones} from "../src/especializaciones.js";
import {programa} from "../src/seminariosEspecialidad.js";
import {parsearRuta} from "../src/rutas.js";
import {colecciones} from "../src/radioEconomia.js";
import {listarTrabajos,conflictos,combinar} from "../src/trabajos.js";
import {validarProgreso} from "../src/almacen.js";
import {compararProyecto} from "../src/avanzado/comparacionEspecialidad.js";
import {auditoria} from "../src/avanzado/calculos2526.js";
import {indices} from "../src/avanzado/datos26.js";
import {desigualdad} from "../src/avanzado/motorTerritorio.js";
import {sintetico} from "../src/avanzado/motorTerritorio.js";
import {estudioEstructural} from "../src/avanzado/estructural.js";

const entrega=id=>{
  const e=especializaciones[id];
  return {etapa:4,entrada:[0,0,0,0],diagnostico:true,notas:Array(4).fill("Nota de trabajo. ".repeat(6)),
    examen:e.soluciones,corregido:true,informe:"Comprobación de robustez. ".repeat(14),comprobado:true,
    valores:e.objetivos.map(x=>x.toFixed(3).replace(".",",")),rubrica:[1,1,2,2]};
};
for(const [id,e] of Object.entries(especializaciones)){
  const p=programa[id];
  test(id+" · rutas, lecturas, laboratorios, preguntas y temporada",()=>{
    assert.deepEqual(parsearRuta("#/especializaciones/"+id),{vista:"especializaciones",id});
    assert.equal(p.seminarios.length,4);
    assert.deepEqual(p.seminarios.map(s=>s[6]).filter(Boolean),colecciones[e.serie].lista);
    for(const [,lab,,url] of p.seminarios){
      assert.equal(new URL(url).protocol,"https:");
      const ruta=parsearRuta(lab.startsWith("#/")?lab:"#/laboratorio/investigacion/"+lab);
      assert.ok(["laboratorio","proyectos","ficha"].includes(ruta.vista),lab);
    }
    for(const code of e.fichas)assert.equal(parsearRuta("#/ficha/"+code).codigo,code);
    for(const [qs,claves] of [[p.entrada,e.claves],[p.examen,e.soluciones]]){
      assert.equal(qs.length,claves.length);
      qs.forEach((q,i)=>assert.ok(q[claves[i]+1]&&q[4]&&new Set(q.slice(1,4)).size===3));
    }
  });
  test(id+" · hitos independientes y mínimos de la rúbrica",()=>{
    const r=entrega(id);
    assert.equal(avance(id,r).n,5);
    assert.equal(avance(id,{}).n,0);
    for(const k of ["diagnostico","notas","corregido","informe","comprobado","valores","rubrica"])assert.equal(avance(id,{...r,[k]:undefined}).n,4);
    assert.equal(avance(id,{...r,rubrica:[2,2,2,0]}).n,4);
    assert.equal(avance(id,{...r,examen:[null,...r.examen.slice(1)]}).examen,null);
    assert.equal(avance(id,{...r,examen:r.examen.map((x,i)=>i<2?(x+1)%3:x)}).n,4);
    assert.equal(avance(id,{...r,informe:" ".repeat(350)}).n,4);
  });
}
test("Los seis encargos recuperan sus 24 magnitudes con los parámetros publicados",()=>{
  const [a,b]=programa.econometria.proyecto.disenos.map(v=>sintetico(v));
  const [c,d]=programa.macro.proyecto.disenos.map(v=>estudioEstructural(v).serie[v[5]-1]);
  const v=[a.pre,b.pre,a.delta,b.delta,c.observado,c.sin,c.observado-c.sin,d.mon];
  for(const diseno of programa.finanzas.proyecto.disenos){
    const r=auditoria(indices,...diseno);
    v.push(r.x,r.lr);
  }
  for(const diseno of programa.politicas.proyecto.disenos){
    const {fin}=desigualdad(diseno);
    v.push(fin.gini,fin.ratio);
  }
  for(const [r] of programa.empresa.proyecto.disenos){
    const {flujo,ev}=negocio(.03,r/100);
    v.push(flujo,ev);
  }
  const x=afijar(20,false),y=afijar(20,true);
  v.push(x.ee,y.ee,y.a[2],100*(1-(y.ee/x.ee)**2));
  assert.equal(v.length,24);
  v.forEach((x,i)=>assert.ok(Math.abs(x-Object.values(especializaciones).flatMap(e=>e.objetivos)[i])<1e-7));
  assert.ok(coincide("−7,128",-7.12818));
  for(const x of especializaciones.empresa.objetivos){
    assert.ok(coincide(x.toLocaleString("es-ES",{maximumFractionDigits:4}),x));
    assert.ok(coincide(x.toFixed(4),x));
  }
  assert.ok(!coincide("62.63,884",6263.884));
  assert.ok(coincide("1.234",1.234));
  for(const s of ["","  ","0x0","0,0,0","0abc"])assert.ok(!coincide(s,0));
});
test("Se conserva la especialización en copias y conflictos de Mis trabajos",()=>{
  const local={estudiados:{},especializaciones:{macro:entrega("macro")},ediciones:{"especializaciones/macro":123}};
  const archivo={especializaciones:{macro:{etapa:1},econometria:entrega("econometria")}};
  const copia=validarProgreso(JSON.stringify(local)).estado;
  assert.deepEqual(copia.especializaciones,local.especializaciones);
  assert.deepEqual(conflictos(copia,archivo),["especializaciones/macro"]);
  const trabajos=listarTrabajos(combinar(copia,archivo));
  assert.equal(trabajos.length,2);
  assert.equal(trabajos.find(t=>t.clave==="especializaciones/macro").fecha,123);
  assert.ok(trabajos.every(t=>t.fase==="Terminados"));
  const v=validarEspecializaciones({otra:{},macro:{entrada:[0],etapa:6,rubrica:[2,2,2,3],audio:"blob",nota:10,informe:"a".repeat(5001),valores:[1,2,3,4]}});
  assert.deepEqual(v,{validos:{},omitidos:8});
});
test("Las ocho discrepancias del VaR explican la diferencia final entre ventanas",()=>{
  const {filas,inicio}=compararProyecto(programa.finanzas.proyecto);
  assert.equal(filas.length,500);
  assert.equal(filas[inicio].x,1537);
  assert.equal(filas.filter(f=>f.distintas).length,8);
  assert.deepEqual(filas.at(-1).y,[38,36]);
  filas.forEach((f,i)=>{
    const cruces=f.limites.map(v=>Number(f.perdida>v));
    assert.equal(f.distintas,cruces[0]!==cruces[1]);
    f.y.forEach((v,j)=>assert.equal(v,(filas[i-1]?.y[j]||0)+cruces[j]));
  });
});
test("Cada curva posterior conserva el orden y combina la curva inicial con igualdad",()=>{
  const {filas}=compararProyecto(programa.politicas.proyecto);
  assert.equal(filas.length,101);
  filas.forEach((f,i)=>f.y.forEach((v,j)=>{
    assert.ok(Math.abs(v-(0.9*f.previos[j]+0.1*i))<1e-8);
    assert.ok(v>=(filas[i-1]?.y[j]||0)&&v<=i+1e-8);
  }));
});
test("El óptimo entero coincide con la enumeración de todas las muestras por tamaños de estrato",()=>{
  assert.deepEqual(estratos.map(h=>h.N),[12,9,16,13]);
  const min=Array(51).fill(Infinity);
  function recorrer(i,n,v){
    if(i===4){min[n]=Math.min(v,min[n]);return;}
    const {N,s2}=estratos[i];
    for(let k=2;k<=N;k++)recorrer(i+1,n+k,v+(N/50)**2*(1-k/N)*s2/k);
  }
  recorrer(0,0,0);
  for(let n=8;n<=50;n++){
    const p=afijar(n,false),o=afijar(n,true);
    assert.ok(Math.abs(o.ee**2-min[n])<1e-8);
    assert.ok(o.ee<=p.ee+1e-10);
    for(const {a} of [p,o]){
      assert.equal(a.reduce((x,y)=>x+y),n);
      assert.ok(a.every((k,j)=>k>=2&&k<=estratos[j].N));
    }
  }
  assert.equal(afijar(50,true).ee,0);
  for(const n of [7,20.5,51])assert.throws(()=>afijar(n,false),RangeError);
});
test("Reinvertir al coste de capital conserva el valor y los otros retornos invierten la pendiente",()=>{
  const {filas,max}=compararProyecto(programa.empresa.proyecto);
  const base=filas[0].y[0];
  assert.equal(base,filas[0].y[1]);
  filas.forEach(({x,y},i)=>{
    assert.ok(Math.abs(negocio(x/100,.08).ev-base)<1e-8);
    assert.ok(y[1]<max&&y[0]>0);
    if(i)assert.ok(y[0]<filas[i-1].y[0]&&y[1]>filas[i-1].y[1]);
  });
  assert.throws(()=>negocio(.08,.12),RangeError);
});
