import test from "node:test";
import assert from "node:assert/strict";
import {resolverFabrica,estudioFabrica} from "../src/fabrica.js";
import {lotes,volumenes} from "../src/avanzado/operaciones.js";
import {opciones} from "../src/opcionesMetodos.js";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {casoDe,puntuar} from "../src/aula.js";

test("Fábrica · los lotes reproducen la muestra y el plan inicial",()=>{
  assert.equal(volumenes.length,31);
  assert.deepEqual(lotes,[0,10,20].map(i=>volumenes.slice(i,i===20?31:i+10).reduce((a,v)=>a+Math.round(v*10),0)/10));
  const r=estudioFabrica(opciones.fabrica.base);
  assert.deepEqual(r.vector,[129,40,39,1,2665,390,0,170]);
  assert.equal(r.perfil.length,61);
  assert.equal(r.perfil[r.indiceInicial][1],r.preguntas[0][1]);
  assert.deepEqual(resolverFabrica([0,80,10,80,390,0,0]).actual.extra,0);
});

test("Fábrica · contraste por enumeración de todas las combinaciones de productos y jornadas",()=>{
  for(const l of [0,1,2])for(const s of [0,10,30,60])for(const h of [80,120,160])for(const r of [50,65,80,90]){
    const factibles=[];
    for(let a=0;a<=60;a++)for(let b=0;b<=60;b++)for(const e of [0,1]){
      if(2*a+b+s<=lotes[l]*r/100 && a+2*b<=h+40*e)factibles.push({a,b,e,g:a*40+b*35});
    }
    for(const c of [200,300,400,600,900]){
      const optimo=factibles.reduce((m,z)=>Math.max(m,z.g-c*z.e),0);
      for(const d of [0,1,2])for(const p of [0,1,2]){
        const {actual:t,brecha,costeReserva,mejor,util}=resolverFabrica([l,r,s,h,c,d,p]);
        assert.equal(mejor.neto,optimo);
        assert.equal(t.neto+brecha,optimo);
        assert.ok(brecha>=0&&costeReserva>=0&&t.madera+s<=util&&t.tiempo<=t.horas);
        if(d)assert.equal(t.extra,d-1);
        if(!d&&!p)assert.equal(brecha,0);
        if(p)assert.equal(t[p===1?"a":"b"],Math.min(60,p===1?Math.floor((util-s)/2):util-s,p===1?t.horas:t.horas/2));
      }
    }
  }
});

for(const k of ["2.15","2.16","2.17","4.13","4.14","4.15","4.16","4.17","4.18","9.14","9.15","9.16","9.17"]){
  test(k+" · tres prácticas, resultados del simulador y corrección con decimales",async()=>{
    const ficha=await cargarFicha(k);
    const bloques=ficha.secciones.flatMap(s=>s.contenido);
    const {variantes}=bloques.find(b=>b.tipo==="escenarioCuentas");
    assert.equal(variantes.length,3);
    for(const [i,v] of variantes.entries()){
      const {caso}=casoDe(ficha,i);
      assert.equal(caso.nombre,v.caso);
      const n=v.calcular(v.inicio);
      assert.deepEqual(n,caso.campos.map(f=>f[1]));
      const datos=n.map(x=>x.toFixed(2).replace(".",","));
      assert.equal(puntuar(caso,{datos,rubrica:[]}).calculo,4);
      for(let x=v.min;x<=v.max;x++){
        const [a,b]=v.calcular(x);
        assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&v.interpretar(x).length>20);
        if(k==="4.13")assert.ok(Math.abs(40*a+35*b-lotes[i]*(15+x/10))<1e-8);
        if(k==="9.17"){
          const kms=Array.from({length:11},(_,t)=>t).filter(t=>t<=x&&x-t<=10)
            .map(t=>668*t+636*(10-t)+1799*(x-t)+1033*(10-x+t));
          assert.equal(b,Math.min(...kms));
        }
      }
    }
  });
}

async function modelos(codigo){
  return (await cargarFicha(codigo)).secciones.flatMap(s=>s.contenido).find(b=>b.tipo==="escenarioCuentas").variantes;
}

test("2.15 · comparaciones de utilidad y primera prima entera estricta",async()=>{
  for(const [i,m] of (await modelos("2.15")).entries()){
    const umbrales=[40,37,28];
    for(let x=m.min;x<=m.max;x++){
      const [a,b]=m.calcular(x);
      const [baja,alta,fuera]=m.balance(x).filas.map(f=>f.at(-1));
      assert.ok(Math.abs(a-alta+baja)<1e-8&&Math.abs(b-alta+fuera)<1e-8);
      assert.equal(a>0&&b>0,x>=umbrales[i]);
    }
  }
});

test("2.16 · participación y compatibilidad en ambos sentidos",async()=>{
  const cantidades=[[10.3,22.6],[21,33.8],[34.5,55.4]];
  for(const [i,m] of (await modelos("2.16")).entries()){
    const [q,Q]=cantidades[i];
    for(let x=m.min;x<=m.max;x++){
      const [renta,precio]=m.calcular(x);
      const [L,H]=m.balance(x).filas;
      assert.ok(L[2]>=L[1]&&L[2]>=L[3]&&H[3]>=H[1]&&H[3]>=H[2]);
      assert.ok(Math.abs(x*Q-precio-renta)<1e-8);
      assert.ok(x*Q-(precio+0.01)<x*q-6*q);
    }
  }
});

test("2.17 · pujar el coste domina débilmente incluso con topes, empates y ofertas perdedoras",async()=>{
  for(const m of await modelos("2.17")){
    const {comparar,costes}=m.subasta;
    for(const tope of [0,150,157,158,500,513,636,645,668,1000,1178,1500]){
      const [pago,renta]=m.calcular(tope);
      const resultados=costes.map((c,i)=>comparar(tope,i,c));
      assert.equal(resultados.filter(v=>v.gana).length,Number(pago>0));
      assert.equal(resultados.find(v=>v.gana)?.umbral??0,pago);
      assert.equal(resultados.reduce((a,v)=>a+v.segundo,0),renta);
      for(const [i,c] of costes.entries()){
        for(let oferta=0;oferta<=2000;oferta++){
          const r=comparar(tope,i,oferta);
          const ganador=[...costes].map((v,j)=>j===i?oferta:v);
          const minimo=Math.min(...ganador);
          assert.equal(r.gana,minimo<=tope&&ganador.indexOf(minimo)===i);
          assert.equal(r.primero,r.gana?oferta-c:0);
          assert.ok(r.segundo<=resultados[i].segundo);
        }
      }
    }
  }
});
