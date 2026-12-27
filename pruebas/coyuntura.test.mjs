import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {TALLERES,TALLER,RAMAS,tasa,cuotaFrancesa,resultadoTaller,registrarTaller,FUENTES,ARCHIVOS,filasCSV,diccionarioINE} from "../src/coyuntura.js";
import {CNTR,PIB_EU,IPCA,SERIES} from "../src/datos/coyuntura.js";
import {TEMAS} from "../src/datos/temario.js";
import {textoCSV} from "../src/csv.js";
import {validarProgreso,leerProgreso} from "../src/almacen.js";
import {parsearRuta} from "../src/rutas.js";

const cerca=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,`${x} ≠ ${y}`);
const valores=(id,cfg={})=>TALLER[id].calcular({...TALLER[id].inicial,...cfg}).preguntas.map(p=>p.valor);

test("CNTR · 26 series, 15 trimestres y tres identidades contables",()=>{
  assert.equal(CNTR.length,15);
  assert.equal(new Set(SERIES.map(s=>s.codigo)).size,26);
  for(const [i,r] of CNTR.entries()){
    assert.equal(r.periodo,(2023+Math.floor(i/4))+"T"+(i%4+1));
    for(const s of SERIES)assert.ok(Number.isFinite(r[s.id]),s.id);
    assert.equal(r.d11+r.d12,r.d1);
    assert.equal(r.d1+r.ebeMixta+r.netos,r.pib);
    assert.equal(RAMAS.reduce((s,[k])=>s+r[k],0),r.d1);
    assert.equal(r.a+r.be+r.f+r.servicios,r.d1);
  }
});

test("CNTR · las aportaciones de las ramas y las de D.11 y D.12 reconstruyen el total",()=>{
  for(const [i,r] of CNTR.entries()){
    if(i<4)continue;
    for(const salto of [1,4]){
      const config={periodo:r.periodo,salto};
      const suma=RAMAS.map(([rama])=>valores("ramas",{...config,rama})[1]).reduce((a,b)=>a+b,0);
      const anterior=CNTR[i-salto];
      cerca(suma,tasa(r.d1,anterior.d1));
      const [d1,cot,peso]=valores("rentas",config);
      const [nom,real,def]=valores("pib",config);
      cerca(suma,cot+100*(r.d11-anterior.d11)/anterior.d1);
      cerca(peso,100*d1/r.pib-100*anterior.d1/anterior.pib);
      cerca(nom,real+def+real*def/100);
    }
  }
});

test("CNTR · la productividad por hora y puesto, la remuneración por puesto y el CLU reproducen la tabla 67828",()=>{
  for(const r of CNTR.slice(4)){
    const [rem,prod,clu]=valores("clu",{periodo:r.periodo});
    const [,hora]=valores("clu",{periodo:r.periodo,medida:"horas"});
    for(const [x,y] of [[rem,r.remEtc],[prod,r.prodEtc],[clu,r.clu],[hora,r.prodHora]])cerca(x,y,.0002);
  }
});

test("Eurostat · mismo periodo entre publicaciones, cambio mensual y diferencial de tasas anuales",()=>{
  assert.equal(new Set(PIB_EU.map(f=>f.periodo+f.codigo)).size,28);
  assert.equal(new Set(IPCA.map(f=>f.periodo+f.codigo)).size,42);
  const c=PIB_EU.find(f=>f.periodo==="2026T2"&&f.codigo==="EA21");
  assert.deepEqual([c.t_oct,c.t_dic],[.6,.7]);
  valores("revisiones").forEach((v,i)=>cerca(v,[.1,0,-.1][i]));
  valores("revisiones",{periodo:"2026T3",salto:4,zona:"DE"}).forEach((v,i)=>cerca(v,[-.1,1.6,.1][i]));
  valores("inflacion").forEach((v,i)=>cerca(v,[.4,-.8,-.5][i]));
});

test("Banco de España · deuda de cierre, cuatro flujos del INE y cambio de referencia a saldo constante",()=>{
  const [crece,ratio,delta]=valores("deuda");
  cerca(crece,100*11/718);
  cerca(ratio,41.94449863);
  cerca(valores("deuda",{edicion:"2026-10-30"})[1],41.95075016);
  cerca(delta,-1.80651060);
  cerca(valores("deuda",{sector:1})[1],ratio*1077/729);
  cerca(cuotaFrancesa(240000,20,0),1000);
  valores("euribor").forEach((v,i)=>cerca(v,[109.7,914.03700388,84.61637617][i]));
  cerca(valores("euribor",{base:1})[0],7.5);
});

function* variantes([c,...otros],config={}){
  if(!c){yield config;return;}
  for(const [valor] of c.valores)yield* variantes(otros,{...config,[c.clave]:valor});
}

test("Ocho casos · las 904 combinaciones dan cifras finitas y aceptan la solución redondeada",()=>{
  let total=0;
  assert.equal(TALLERES.length,8);
  for(const t of TALLERES){
    assert.deepEqual(parsearRuta("#/laboratorio/datos/"+t.id),{vista:"laboratorio",id:"datos/"+t.id});
    assert.ok(t.fichas.every(k=>TEMAS.some(f=>f.codigo===k)));
    for(const config of variantes(t.controles)){
      const c=t.calcular(config);
      assert.equal(c.preguntas.length,3);
      assert.ok(c.preguntas.every(p=>Number.isFinite(p.valor)));
      assert.ok(c.filas.length&&c.filas.every(f=>f.length===c.columnas.length));
      assert.ok(c.grafico.filas.length&&c.grafico.filas.every(([,v])=>Number.isFinite(v)));
      assert.ok(c.lectura.opciones[c.lectura.correcta]);
      assert.doesNotMatch(JSON.stringify(c),/NaN|undefined|Infinity|null|p\. p\.\./);
      const entradas=c.preguntas.map(p=>p.valor.toFixed(2).replace(".",","));
      assert.equal(resultadoTaller(c,entradas,c.lectura.correcta).puntos,4);
      assert.equal(resultadoTaller(c,["","x",String(c.preguntas[2].valor+.006)],null).puntos,0);
      total++;
    }
  }
  assert.equal(total,904);
});

test("Conjuntos de datos, diccionario y procedencia coinciden con la edición descargable",async()=>{
  const doc=await readFile("practicas/datos/Fuentes.md","utf8");
  const csv=async(nombre,filas)=>assert.equal(await readFile("practicas/datos/"+nombre+".csv","utf8"),textoCSV(filas,"\n"));
  for(const [id,a] of Object.entries(ARCHIVOS)){
    await csv(a.nombre,filasCSV(id));
    for(const f of FUENTES[id]){
      assert.ok(doc.includes(f.url)&&f.url.startsWith("https://"));
      if(f.filtros)assert.ok(doc.includes(f.filtros));
    }
  }
  await csv("Diccionario-INE",diccionarioINE);
});

test("El avance se recupera sin prácticas previas, conserva la mejor nota y descarta entradas imposibles",t=>{
  const fecha="2026-12-23",primero=registrarTaller(undefined,4,fecha);
  const ramas=registrarTaller(primero,2,fecha);
  assert.deepEqual(ramas,{intentos:2,ultimo:2,mejor:4,fecha});
  const base={estudiados:{},notas:{},repaso:{},talleres:{ramas}};
  const bruto=JSON.stringify({...base,talleres:{ramas,constructor:ramas,clu:{...ramas,mejor:1},pib:{...primero,fecha:"2026-11-31"},deuda:{...ramas,intentos:0},euribor:{...primero,ultimo:0}}});
  const leido=validarProgreso(bruto);
  assert.deepEqual(leido.estado,base);
  assert.equal(leido.resumen.descartados,5);
  assert.equal(validarProgreso(JSON.stringify({...base,talleres:{}})).ok,false);
  const previo=Object.getOwnPropertyDescriptor(globalThis,"localStorage");
  t.after(()=>{if(previo)Object.defineProperty(globalThis,"localStorage",previo);else delete globalThis.localStorage;});
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:()=>bruto}});
  assert.deepEqual(leerProgreso(),base);
});
