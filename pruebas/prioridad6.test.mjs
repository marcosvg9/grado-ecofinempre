import test from "node:test";
import assert from "node:assert/strict";
import {empresaPublico as material} from "../src/avanzado/empresaPublico.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {corregir} from "../src/avanzado/correccion.js";
import {expedientes} from "../src/avanzado/expedientes.js";

const cerca=(x,y)=>assert.ok(Math.abs(x-y)<1e-7,x+" frente a "+y);
const caso=(k,j=0)=>material[k].casos[j].campos.map(c=>c[1]);
const base=(k,j)=>material[k].archivos.csv.trim().split("\n")[j+1].split(",").slice(1).map(Number);
const nuevas=["5.15","6.11","7.11","7.12","18.09","18.10"];

test("Las 48 fichas cargan 144 casos, cada uno con simulador y dos campos corregibles",async()=>{
  assert.equal(Object.keys(material).length,48);
  for(const [k,t] of Object.entries(material)){
    const ficha=await cargarFicha(k);
    const elementos=ficha.secciones.flatMap(s=>s.contenido);
    const buscar=tipo=>elementos.filter(x=>x.tipo===tipo);
    assert.deepEqual(buscar("seminario").map(x=>x.casos),[t.casos]);
    assert.equal(t.casos.length,3);
    assert.equal(t.escenarios.length,3);
    assert.equal(new Set(t.casos.map(c=>c.nombre)).size,3);
    assert.equal(buscar("replica")[0].archivos,t.archivos);
    for(const lang of ["py","R"])assert.ok(t.archivos[lang].includes(t.archivos.csv.trim()));
    if(nuevas.includes(k)){
      assert.equal(buscar("preguntas")[0].items.length,4);
      assert.equal(buscar("test")[0].items.length,4);
      assert.equal(buscar("pasos")[0].items.length,3);
    }
    t.escenarios.forEach((s,j)=>{
      assert.deepEqual(s.calcular(100),caso(k,j));
      assert.equal(caso(k,j).length,2);
      assert.notDeepEqual(s.calcular(s.min),s.calcular(s.max),k);
      for(let v=s.min;v<=s.max;v++)assert.ok(s.calcular(v).every(Number.isFinite),k);
      for(const x of caso(k,j))assert.equal(corregir(x.toFixed(2).replace(".",","),x),"acierto");
    });
  }
});
test("Balance, impuesto diferido, efectivo y conciliación con la valoración",()=>{
  for(let j=0;j<3;j++){
    const [activo,peso]=caso("5.01",j);
    cerca(activo*(1-peso/100),15038);
    cerca(caso("5.02",j).reduce((a,b)=>a+b),7470);
    cerca(caso("5.09",j).reduce((a,b)=>a+b),7577*.25);
    const [flujo,cierre]=caso("5.10",j);
    cerca(7007+flujo-18,cierre);
  }
  assert.deepEqual(caso("5.10",1),[-607,6382]);
  assert.deepEqual(caso("6.08",1),[7486,4814]);
  cerca(caso("6.08",1)[1],expedientes.valoracion.resultados[1][2]);
  cerca(caso("6.07",1)[1],100*5877/((19676+18672)/2));
});
test("El crecimiento de actividad puede anular el descenso de la intensidad",()=>{
  [-5.5,-1,3.5].forEach((variacion,i)=>{
    const [t,v]=caso("5.15",i);
    cerca(v,variacion);
    cerca(t,base("5.15",i)[1]*(1+variacion/100));
  });
});
test("Desviaciones, inversión en existencias y disposición mínima",()=>{
  [3210,4314,3608].forEach((coste,i)=>{
    cerca(caso("6.05",i).reduce((a,b)=>a+b),coste-3600);
    cerca(caso("6.10",i).reduce((a,b)=>a+b),coste*.03);
    for(let v=90;v<=110;v++){
      const [caja,linea]=material["6.11"].escenarios[i].calcular(v);
      cerca(caja+linea,Math.max(250,caja));
    }
  });
  assert.equal(caso("6.11",2)[1],0);
});
test("Cobertura total invariante al contado y opción frente a compromiso",()=>{
  const [parcial,,total]=material["7.11"].escenarios;
  for(let v=90;v<=110;v++){
    const [coste,ahorro]=total.calcular(v);
    cerca(coste,1000000/1.08);
    cerca(coste+ahorro,1000000/(1.0389*v/100));
    cerca(parcial.calcular(v)[1],ahorro/4);
  }
  assert.ok(total.calcular(110)[1]<0);
  [2.217,3.239,3.314].forEach((i,j)=>{
    const [prima,ventaja]=caso("7.12",j);
    cerca(prima*(1+i/100),20);
    cerca(ventaja*(1+i/100),15);
  });
});
test("Participación, efectos de precio, tráfico y retención",()=>{
  assert.ok(caso("9.01",1)[0]>50);
  for(let j=0;j<3;j++){
    assert.ok(caso("9.08",j)[1]<0);
    cerca(caso("9.07",j)[1]*base("9.07",j)[2]/100,10163/8100);
    const [altas,van]=caso("9.10",j);
    cerca(altas*20/1000,van);
  }
});
test("Conciliación de S.13, entregas a cuenta y devengo local",()=>{
  const sector=expedientes.fiscal.resultados;
  for(let j=0;j<3;j++){
    cerca(caso("18.01",j)[0],sector[j][1]);
    cerca(caso("18.04",j)[0],-sector[j][3]);
    cerca(caso("18.06",j)[1],[-128336.25,89960.26,77286.38][j]);
    const [ajuste,saldo]=caso("18.09",j);
    cerca(saldo-ajuste,caso("18.07",j)[0]);
    const [ganador,distancia]=caso("18.10",j);
    const ideales=[.8,1,1.35].map(x=>x*base("18.10",j)[0]);
    cerca(ganador,ideales[1]);
    cerca(distancia,.05*ganador);
    for(const rival of [ideales[0],ideales[2]]){
      assert.equal(ideales.filter(x=>Math.abs(x-ganador)<Math.abs(x-rival)).length,2);
    }
  }
});
