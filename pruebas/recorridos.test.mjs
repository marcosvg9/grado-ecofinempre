import test from "node:test";
import assert from "node:assert/strict";
import {refuerzoDe,avanzar,empezar,disponible,situacion,ids,validarRecorridos,balance,informe,blanco} from "../src/recorridos.js";
import {casosRecorridos,capital,presupuesto} from "../src/casosRecorridos.js";
import {validarProgreso} from "../src/almacen.js";
import {analizar} from "../src/analisisTFG.js";
import {replica} from "../src/replicaRecorridos.js";
import {parsearRuta} from "../src/rutas.js";
import {listarTrabajos,conflictos,combinar} from "../src/trabajos.js";
import {propuestas} from "../src/sesion.js";
import {buscarRecursos} from "../src/buscarRecursos.js";
import {sumarDias} from "../src/repaso.js";

const inicio="2026-03-04",estado=(id,r)=>({estudiados:{},repaso:{},notas:{},recorridos:{[id]:r},ediciones:{["recorridos/"+id]:1000}});
const validar=(id,r)=>{
  const e=estado(id,r),copia=validarProgreso(JSON.stringify(e));
  assert.equal(copia.resumen?.descartados,0,copia.error);
  assert.deepEqual(copia.estado,e);
  return copia.estado.recorridos[id];
};
const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" vs "+b);
for(const id of ids){
  const casos=casosRecorridos[id];
  test(id+" · cinco entregas, rúbricas, persistencia y calendario con cambio de hora",()=>{
    let r=empezar(inicio);
    for(const [i,c] of casos.entries()){
      const hoy=sumarDias(inicio,7*i);
      const paso=(campo,valor)=>{r=validar(id,avanzar(id,r,{i,campo,valor},hoy));};
      assert.equal(situacion(r,hoy).indice,i);
      if(i===4){
        const ayer=sumarDias(hoy,-1);
        assert.equal(disponible(r),hoy);
        assert.equal(situacion(r,ayer).espera,true);
        assert.equal(avanzar(id,r,{i,campo:"texto",valor:"adelanto"},ayer),r);
        assert.equal(avanzar(id,r,{i,campo:"pista"},hoy),r);
      }
      paso("valores",c.metas.map(x=>x.toFixed(2).replace(".",",")));
      paso("texto","Explicación cuantitativa del caso "+i);
      paso("opcion",c.correcta);
      paso("enviar");
      assert.equal(r.etapas[i].envio,null);
      paso("confianza","101");paso("enviar");
      assert.equal(r.etapas[i].envio,null);
      paso("confianza",i===0?"0":"100");
      if(i===3){
        paso("enviar");assert.equal(r.etapas[i].envio,null);
        if(id==="cierre")paso("oral",true);else paso("replica","Mi defensa escrita");
      }
      paso("enviar");
      assert.equal(r.etapas[i].envio,hoy);
      assert.equal(balance(id,r)[i].aciertos,4);
      assert.equal(avanzar(id,r,{i,campo:"texto",valor:"cambio"},hoy),r);
      paso("revision","Revisión independiente");
      paso("cerrar");assert.equal(r.etapas[i].cierre,null);
      paso("rubrica",i===3?[2,1,1,2]:[2,1]);
      paso("cerrar");assert.equal(r.etapas[i].cierre,hoy);
      assert.equal(avanzar(id,r,{i,campo:"cerrar"},hoy),r);
      if(i===3){
        const t=listarTrabajos(estado(id,r))[0];
        assert.equal(t.url,"#/recorridos/"+id);
        assert.ok(propuestas({estado:estado(id,r),minutos:25,trabajos:[t]})[0].url===t.url);
        const espera=situacion(r,hoy);
        assert.ok(!propuestas({estado:estado(id,r),minutos:25,trabajos:[{...t,...espera,transferencia:false}]}).some(p=>p.url===t.url));
      }
    }
    assert.equal(situacion(r).fin,true);
    assert.deepEqual(balance(id,r).map(x=>x.defensa),[null,null,null,3,null]);
    assert.match(informe(id,r),/Segunda prueba/);
    const mala=structuredClone(r);
    mala.etapas[4].envio=sumarDias(disponible(r),-1);
    assert.equal(validarRecorridos({[id]:mala}).omitidos,1);
    const previa=estado(id,empezar(inicio)),completa=estado(id,r),k="recorridos/"+id;
    assert.deepEqual(conflictos(previa,completa),[k]);
    assert.deepEqual(combinar(previa,completa,{[k]:"archivo"}).recorridos,completa.recorridos);
    assert.deepEqual(combinar(completa,previa).recorridos,completa.recorridos);
    assert.equal(listarTrabajos(completa)[0].fase,"Terminados");
  });
  test(id+" · errores técnicos, pistas y segundo intento sin alterar la puntuación inicial",()=>{
    for(const [i,c] of casos.entries()){
      const hoy="2026-10-28";
      const r={inicio,etapas:Array.from({length:i},()=>({...blanco(),cierre:inicio}))};
      const aplicar=(x,campo,valor)=>avanzar(id,x,{i,campo,valor},hoy);
      let t=aplicar(r,"valores",c.metas.map(String));
      if(i<4)t=aplicar(t,"pista");
      t=aplicar(t,"texto","Interpretación");
      t=aplicar(t,"confianza","80");
      t=aplicar(t,"opcion",(c.correcta+1)%3);
      if(c.defensa)t=aplicar(t,"replica","Respuesta");
      t=aplicar(t,"enviar");
      const antes=t.etapas[i];
      assert.equal(antes.pista,i<4);
      assert.equal(aplicar(t,"rubrica",[2,2]),t);
      t=aplicar(aplicar(t,"refuerzo","99999"),"comprobar");
      assert.equal(t.etapas[i].superado,false);
      assert.equal(aplicar(t,"cerrar"),t);
      t=aplicar(aplicar(t,"refuerzo",refuerzoDe(id,i,antes)[1].toFixed(2)),"comprobar");
      assert.equal(t.etapas[i].superado,true);
      assert.equal(t.etapas[i].intentos,2);
      assert.equal(t.etapas[i].opcion,antes.opcion);
      if(!i){validar(id,t);assert.equal(balance(id,t)[0].aciertos,3);}
    }
  });
  test(id+" · recursos, navegación y enlaces a los materiales",()=>{
    assert.deepEqual(parsearRuta("#/recorridos/"+id),{vista:"recorridos",id});
    const e=estado(id,empezar());
    assert.equal(buscarRecursos(null,id==="cierre"?"D.1":"VAN",e,"Mis trabajos").resultados[0].clave,"recorridos/"+id);
    for(const [i,c] of casos.entries()){
      assert.equal(c.preguntas.length,3);
      assert.ok(c.metas.every(Number.isFinite));
      assert.ok(c.opciones[c.correcta]);
      assert.ok(c.tabla.every(f=>f.length===c.tabla[0].length));
      for(const [url] of c.enlaces)assert.notEqual(parsearRuta(url).vista,"plan");
      for(const archivo of Object.values(replica(id,i)))assert.ok(!archivo.includes("undefined"));
    }
  });
}
test("Los cuadros se reconcilian con el TFG, la revisión y el crédito semanal",()=>{
  const [a,b,x,y]=analizar("rentas").valores;
  const {cierre,consejo}=casosRecorridos;
  [b-a,x,y].forEach((v,i)=>cerca(v,cierre[1].metas[i]));
  const [actual,base,residuo]=cierre[2].metas;
  cerca(actual+base,100*(218481/216145-218704/216213));assert.equal(residuo,-43);
  assert.deepEqual(presupuesto(25).saldos,[15,-10,20,85]);
  cerca(consejo[1].metas[2],.06);
  cerca(consejo[2].metas[0]+consejo[2].metas[1]+10,143.2);
  cerca(capital(143.2,consejo[3].metas[1],8,85,20)[0],0);
  assert.ok(consejo[3].metas[0]<0&&consejo[4].metas[0]>0);
  assert.ok(cierre[4].metas[0]<0&&cierre[4].metas[2]>0);
});
test("Se rechazan secuencias inválidas, tipos inventados y campos ajenos",()=>{
  const r=empezar();
  for(const cambio of [{valores:[]},{envio:"2026-13-31"},{superado:true},{cierre:"2026-03-04"},{opcion:9},{rubrica:[2,2]}])
    assert.equal(validarRecorridos({cierre:{...r,etapas:[{...blanco(),...cambio}]}}).omitidos,1);
  assert.equal(validarRecorridos({cierre:{...r,etapas:[blanco(),blanco()]},otro:r}).omitidos,2);
  assert.deepEqual(validarRecorridos({consejo:{...r,audio:"descartar"}}).validos.consejo,r);
});

test("El refuerzo distingue población, frecuencia y unidad y cubre los 30 cálculos",()=>{
  const correcto=c=>({...blanco(),valores:c.metas.map(String),opcion:c.correcta});
  const e=correcto(casosRecorridos.cierre[0]);
  assert.equal(refuerzoDe("cierre",0,{...e,opcion:0})[1],28);
  assert.equal(refuerzoDe("cierre",0,{...e,opcion:2})[1],8);
  assert.equal(refuerzoDe("cierre",0,{...e,valores:["0",...e.valores.slice(1)]})[1],30);
  for(const id of ids)for(const [i,c] of casosRecorridos[id].entries()){
    assert.equal(refuerzoDe(id,i,correcto(c)),null);
    for(const j of [0,1,2]){
      const fallo={...correcto(c),envio:inicio};
      fallo.valores[j]="99999";
      const [pregunta,solucion,pista]=refuerzoDe(id,i,fallo);
      assert.ok(pregunta&&pista&&Number.isFinite(solucion));
      const r={inicio,etapas:[...Array.from({length:i},()=>({...blanco(),cierre:inicio})),{...fallo,refuerzo:solucion.toFixed(2)}]};
      assert.equal(avanzar(id,r,{i,campo:"comprobar"},"2026-03-20").etapas[i].superado,true);
    }
  }
});
