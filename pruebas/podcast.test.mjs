import test from "node:test";
import assert from "node:assert/strict";
import {validarProgreso} from "../src/almacen.js";
import {calcular} from "../src/multimedia.js";
import {parsearRuta} from "../src/rutas.js";
import {casosCausa,causal} from "../src/causaAudio.js";
import {ordenar,retomar,validarPodcast,tiempoPendiente} from "../src/podcast.js";
import guiones from "../src/datos/guiones.js";

test("El avance de una segunda escucha tiene prioridad sobre la etiqueta de finalizado",()=>{
  const medios={"20.01":{pos:30,ultima:3000},"20.03":{pos:42,fin:true,ultima:4000}};
  assert.equal(retomar(causal,medios),"20.03");
  assert.equal(tiempoPendiente(causal,medios,guiones),90);
  assert.equal(retomar(causal,{"20.01":{fin:true}}),"20.03");
  assert.equal(retomar(causal,{}),"20.01");
  assert.equal(tiempoPendiente([],{},guiones),0);
});
test("Las listas sobreviven a la copia, se ordenan sin alterar la cola activa y descartan códigos extraños",()=>{
  const podcast={listas:[{nombre:"Mañanas",pistas:causal}],velocidad:1.25};
  const copia=validarProgreso(JSON.stringify({estudiados:{},repaso:{},podcast}));
  assert.deepEqual(copia.estado.podcast,podcast);
  assert.deepEqual(ordenar(causal,0,1),["20.03","20.01","20.04"]);
  assert.deepEqual(ordenar(causal,0,-1),["20.01","20.03","20.04"]);
  const r=validarPodcast({velocidad:70,listas:[null,{nombre:" M ",pistas:["20.04","20.04","0.00"]},{nombre:"m",pistas:[]}]});
  assert.deepEqual(r,{omitidos:4,podcast:{listas:[{nombre:"M",pistas:["20.04"]}],velocidad:1}});
  for(const k of ["listas","causal"])assert.equal(parsearRuta("#/multimedia/"+k).vista,"multimedia");
});
test("Efecto sobre asistentes, primera etapa y doble diferencia ajustada en los 2.625 escenarios",()=>{
  const esperados={"20.01":[200,100,100],"20.03":[60,90,150],"20.04":[70,1580,40]};
  let n=0;
  for(const [id,c] of Object.entries(casosCausa)){
    const valores=v=>calcular(id,v).datos.map(d=>d[1]);
    assert.deepEqual(valores(c.fin),esperados[id]);
    const [[,min,max,step],[,lo,hi,by]]=c.controles;
    for(let a=min;a<=max;a+=step)for(let b=lo;b<=hi;b+=by){
      const [x,y,z]=valores([a,b]);
      if(id==="20.01")assert.deepEqual([x,y,z],[1600-b,a-b,1600-a]);
      if(id==="20.03")assert.ok(Math.abs(z*(a/100)-b)<1e-8);
      if(id==="20.04")assert.deepEqual([x,y,z],[120-a,1500+a+b,120-a-b]);
      n++;
    }
  }
  assert.equal(n,2625);
});


import {cursos} from "../src/magistrales.js";
import {casosEmpresa} from "../src/empresaAudio.js";
test("Dos clases de 19 minutos con seis pausas y copia de respuestas",()=>{
  const borradores={},usados=[];
  for(const id of ["consejo","riesgos"]){
    const c=cursos[id];
    assert.equal(c.pasos.reduce((s,p)=>s+guiones[p.id].duracion,0),1140);
    assert.equal(parsearRuta(c.url).vista,"laboratorio");
    c.pasos.forEach((p,i)=>{
      usados.push(p.id);
      borradores["mag-"+id+"-"+i]=String(p.bien);
      const f=casosEmpresa[p.id];
      assert.ok(f.calcular(...(p.inicio||f.escenas[p.corte])).datos.every(d=>Number.isFinite(d[1])));
    });
  }
  assert.equal(new Set(usados).size,6);
  assert.deepEqual(validarProgreso(JSON.stringify({estudiados:{},repaso:{},borradores:{...borradores,"mag-riesgos-3":"2"}})).estado.borradores,borradores);
});
