import test from "node:test";
import assert from "node:assert/strict";
import {parsearRuta} from "../src/rutas.js";
import {AREAS,TEMAS} from "../src/datos/temario.js";
import banco from "../src/datos/preguntas.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {validarProgreso} from "../src/almacen.js";
import {casoDe,puntuar,siguientePregunta,validarAula} from "../src/aula.js";

test("la portada conserva las rutas antiguas y el plan admite solo áreas del temario",()=>{
  assert.equal(parsearRuta("#/").vista,"plan");
  assert.equal(parsearRuta("#/plan").vista,"temario");
  for(const a of AREAS)assert.deepEqual(parsearRuta("#/plan/"+a.id),{vista:"temario",area:a.id});
  for(const v of ["diagnostico","desarrollo","ajustes"])assert.equal(parsearRuta("#/"+v).vista,v);
  assert.equal(parsearRuta("#/plan/otro").vista,"plan");
  assert.deepEqual(parsearRuta("#/ficha/10.15"),{vista:"ficha",codigo:"10.15"});
});

const porId=new Map(banco.map(p=>[p.id,p]));
const siguiente=(area,items,previas=[])=>siguientePregunta(banco,area,items,previas,()=>0);
test("nivel contiguo según la respuesta y preferencia por fallos en test terminados",()=>{
  const inicio=siguiente("",[]);
  const p=porId.get(inicio.id);
  assert.equal(p.nivel,2);
  for(const [r,n] of [[p.correcta,3],[(p.correcta+1)%p.opciones.length,1]]){
    assert.equal(porId.get(siguiente("",[{id:p.id,r}]).id).nivel,n);
  }
  const otro=banco.find(q=>q.opciones&&q.nivel===2&&q.codigo!==p.codigo);
  const items=[{id:otro.id,r:(otro.correcta+1)%otro.opciones.length}];
  assert.equal(porId.get(siguiente("",[],[{fin:2,items}]).id).codigo,otro.codigo);
  assert.deepEqual(siguiente("",[],[{fin:null,items}]),inicio);
});

test("prueba completa y reanudable, incluso en áreas de un solo nivel",()=>{
  for(const area of ["",...AREAS.map(a=>a.id)]){
    const items=[];
    for(let i=0;i<8;i++){
      const item=siguiente(area,items);
      items.push(item);
      const p=porId.get(item.id);
      if(area)assert.equal(TEMAS.find(t=>t.codigo===p.codigo).area,area);
      assert.equal(validarAula({prueba:{area,items,fin:false}}).prueba.items.length,i+1);
      item.r=i%2?p.correcta:0;
    }
    assert.equal(new Set(items.map(i=>porId.get(i.id).codigo)).size,8);
    const prueba={area,items,fin:true};
    assert.deepEqual(validarAula({prueba}),{prueba});
  }
});

const escrito={codigo:"1.01",caso:0,teoria:"Explicación",interpretacion:"Criterio",datos:["343,16","3.29"],rubrica:Array(6).fill(true),fin:true};
test("la copia admite solo respuestas del banco y conserva el progreso anterior",()=>{
  const prueba={area:"",items:[siguiente("",[])],fin:false};
  const aula={grande:true,prueba,escrito};
  const base={estudiados:{},notas:{},repaso:{}};
  const restaurar=a=>validarProgreso(JSON.stringify({...base,aula:a}));
  assert.deepEqual(restaurar(aula).estado,{...base,aula});
  const previo={...base,estudiados:{"1.01":"2026-12-27"}};
  assert.deepEqual(validarProgreso(JSON.stringify(previo)).estado,previo);
  for(const items of [[],[null],[{id:"1.01#t9",r:0}],[{id:"1.01#t0",r:4}],Array(2).fill({id:"1.01#t0",r:0})]){
    const resultado=restaurar({...aula,prueba:{...prueba,items}});
    assert.deepEqual(resultado.estado.aula,{grande:true,escrito});
    assert.equal(resultado.resumen.descartados,1);
  }
  assert.equal(restaurar({escrito:{...escrito,caso:3}}).ok,false);
  assert.equal(restaurar({escrito:{...escrito,datos:[null]}}).ok,false);
});

test("la rúbrica excluye textos vacíos, separa puntos y acepta coma o punto",async()=>{
  const {caso}=casoDe(await cargarFicha("1.01"),0);
  assert.equal(puntuar(caso,escrito).total,10);
  assert.equal(puntuar(caso,{...escrito,teoria:"  ",datos:["343,16",""]}).total,5);
  assert.equal(puntuar(caso,{...escrito,interpretacion:"",teoria:"",datos:[]}).total,0);
});

test("las tres variantes de cada ficha se pueden resolver con dos decimales",async()=>{
  for(const t of TEMAS){
    const ficha=await cargarFicha(t.codigo);
    assert.ok(banco.some(p=>p.codigo===t.codigo&&!p.opciones&&p.q&&p.a),t.codigo);
    for(let i=0;i<3;i++){
      const {caso,contexto}=casoDe(ficha,i);
      assert.equal(typeof contexto,"string");
      assert.ok(caso.enunciado&&caso.solucion.length,t.codigo);
      assert.equal(caso.campos.length,2);
      const datos=caso.campos.map(([,valor])=>valor.toFixed(2));
      assert.equal(puntuar(caso,{...escrito,datos}).calculo,4,t.codigo);
    }
  }
});
