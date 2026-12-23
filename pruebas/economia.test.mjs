import test from "node:test";
import assert from "node:assert/strict";
import {mercado,monopolio,islm,solow,bono,cartera,reconciliar,desdeHojas,BASE} from "../src/modelos.js";
import {NEUTRO,ETAPAS,esEscenario,simularEmpresa} from "../src/arlanza.js";
import {ITINERARIOS,pruebaDeNivel,evaluar,pasosDeRuta,nivelInicial} from "../src/itinerarios.js";
import {validarProgreso} from "../src/almacen.js";
import {CASOS,registrar} from "../src/practica.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import banco from "../src/datos/preguntas.js";

const cerca=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<tol, a+" frente a "+b);
test("1.02 · la escasez solo aparece con un tope vinculante",()=>{
  const libre=mercado(100,0,40),tope=mercado(100,0,20);
  assert.equal(libre.equilibrio,24);
  assert.equal(libre.vendida,52);
  assert.equal(mercado(130,0,40).vendida,70);
  assert.equal(tope.vendida,40);
  assert.equal(tope.escasez,20);
  for(let a=80;a<=140;a++)for(let c=0;c<=8;c++)for(const p of [15,20,24,40]){
    const r=mercado(a,c,p);
    assert.ok(r.vendida>=0&&r.precio<=p);
    cerca(r.solicitada-r.escasez,r.vendida);
    assert.equal(r.escasez>0,p<r.equilibrio);
  }
});
test("2.07 · se conserva el excedente al incorporar la pérdida irrecuperable",()=>{
  const m=monopolio(100,20);
  assert.equal(m.cantidad,40);
  assert.equal(m.precio,60);
  assert.equal(m.perdida,800);
  assert.equal(m.beneficio+m.consumidor+m.perdida,3200);
});
test("3.05 · los cuatro escenarios satisfacen ambos mercados",()=>{
  for(const [g,m,y,i] of [[300,750,1700,2],[360,750,1800,3],[300,825,1750,1],[340,800,1800,2],[360,825,1850,2]]){
    const r=islm(g,m);
    cerca(r.renta,y);cerca(r.tipo,i);cerca(.5*y-50*i,m);
    cerca(100+.6*y+r.inversion+g,y);
  }
  cerca(islm(360,750).inversion-islm(300,750).inversion,-20);
  cerca(islm(360,750).rentaFija-islm(360,750).renta,50);
});
test("3.09 · Solow converge desde ambos lados, la regla de oro maximiza el consumo",()=>{
  const r=solow(25,5,2);
  cerca(r.k,5.52,.005);cerca(r.y,1.77,.005);cerca(.25*r.y,.08*r.k);
  cerca(solow(50,5,2).y/r.y,Math.sqrt(2));
  for(const inicial of [1,r.k,15]){
    const serie=solow(25,5,2,inicial).trayectoria;
    cerca(serie[0].capital,inicial);
    serie.slice(1).forEach(({capital},i)=>assert.ok(Math.abs(capital-r.k)<=Math.abs(serie[i].capital-r.k)+1e-10));
  }
  for(let s=10;s<=60;s++)assert.ok(solow(s,5,2).consumo<solow(100/3,5,2).consumo);
});
test("8.02 · descuento anual, cupón cero, par y convexidad",()=>{
  const b=bono(4,5,5,1);
  cerca(b.precio,956.7052333);cerca(b.exacto,915.7527243);
  cerca(b.modificada,4.400307);cerca(b.convexidad,24.472405);
  cerca(bono(0,7,3).duracion,7);
  for(const n of [1,5,12])for(const y of [3,5,9]){
    cerca(bono(y,n,y).precio,1000);
    for(const dy of [-3,-1,1,3]){
      const r=bono(4,n,y,dy);
      assert.ok(r.exacto>r.lineal && Math.abs(r.cuadratico-r.exacto)<Math.abs(r.lineal-r.exacto));
    }
  }
});
test("8.05 · el mínimo respeta los extremos y la restricción de pesos",()=>{
  cerca(cartera(50,.2).volatilidad,Math.sqrt(250));
  cerca(cartera(50,.2).pesoMinimo,550/7);
  cerca(cartera(62.5,-1).volatilidad,0);
  cerca(cartera(50,1).pesoMinimo,100);
  for(let i=-20;i<=20;i++)for(let w=0;w<=100;w++){
    const r=cartera(w,i/20);
    assert.ok(r.volatilidad+1e-8>=r.minimo && r.pesoMinimo>=0 && r.pesoMinimo<=100);
  }
});
test("16.04 · reproduce las siete filas de las tres reconciliaciones del ejemplo",()=>{
  assert.deepEqual(desdeHojas(BASE),[133.5,56.5,77,32,24.5,55,22]);
  assert.deepEqual(reconciliar(BASE),[133,56.75,76.25,32.125,24.625,54.625,21.625]);
  assert.deepEqual(reconciliar(BASE,1,1).map(v=>+v.toFixed(3)),[132.643,56.738,75.905,32.119,24.619,54.452,21.452]);
});
test("16.04 · idempotencia, restricciones y optimalidad por las cuatro derivadas",()=>{
  for(const x of [BASE,[125,45,75,27,19,64,23]])for(const v of [.5,1,4,12]){
    const y=reconciliar(x,v);
    y.forEach((valor,i)=>{cerca(valor,desdeHojas(y)[i]);cerca(valor,reconciliar(y,v)[i]);});
    const d=y.map((z,i)=>(z-x[i])/[v,2,2,1,1,1,1][i]);
    for(let i=3;i<7;i++)cerca(d[0]+d[i<5?1:2]+d[i],0);
  }
});

test("Arlanza conserva caja, balance y puente SEC en los cinco años con 729 combinaciones",()=>{
  const base=simularEmpresa(NEUTRO).anios[0];
  assert.equal(base.beneficio,48000);assert.equal(base.caja,30000);assert.equal(base.libre,-23000);
  assert.equal(base.activo,900000);
  let escenarios=[NEUTRO];
  for(const {clave,min,max} of [...ETAPAS,{clave:"wacc",min:5,max:14}]){
    escenarios=escenarios.flatMap(s=>[min,NEUTRO[clave],max].map(v=>({...s,[clave]:v})));
  }
  assert.equal(escenarios.length,729);
  for(const s of escenarios){
    assert.ok(esEscenario(s));
    const {anios,valor,explicito,residual,fondos}=simularEmpresa(s);
    cerca(valor,explicito+residual);cerca(fondos,valor-242000);
    assert.equal(anios.length,6);
    for(const [i,a] of anios.entries()){
      cerca(a.activo,a.pasivoPN);cerca(a.produccion-a.servicios,a.vab);
      cerca(a.vab-a.personal,a.ebitda);cerca(a.explotacion,a.beneficio+a.amortizacion-a.incremento);
      if(!i)continue;
      const ant=anios[i-1];
      assert.ok(a.caja>=20000-1e-8);
      cerca(a.caja-ant.caja,a.explotacion-a.inversion+a.credito-a.dividendo);
      cerca(a.patrimonio-ant.patrimonio,a.beneficio-a.dividendo);
      cerca(a.deuda-ant.deuda,a.credito);
    }
  }
});
test("Arlanza diferencia cobros, equipo, salarios y distribución del beneficio",()=>{
  const inicial=simularEmpresa(NEUTRO);
  const con=c=>simularEmpresa({...NEUTRO,...c});
  const corto=con({dias:35}).anios;
  cerca(corto[2].beneficio,inicial.anios[2].beneficio);
  assert.ok(corto[2].caja>inicial.anios[2].caja);
  const equipo=con({equipo:60}).anios;
  cerca(equipo[3].ebit,inicial.anios[3].ebit);cerca(equipo[4].ebit-inicial.anios[4].ebit,4800);
  const sueldos=con({subida:10}).anios;
  cerca(sueldos[4].vab,inicial.anios[4].vab);cerca(sueldos[4].ebitda-inicial.anios[4].ebitda,-20000);
  cerca(con({reparto:100}).valor,inicial.valor);
  cerca(con({reparto:100}).anios[5].dividendo,inicial.anios[4].beneficio);
  assert.ok(con({wacc:10}).valor<inicial.valor);
});
test("los cinco itinerarios cubren los quince casos con preguntas distintas y enlaces válidos",()=>{
  const fichas=new Set(TEMAS.map(t=>t.codigo));
  const casos=ITINERARIOS.flatMap(r=>r.tramos.map(t=>t[1]));
  assert.equal(casos.length,15);assert.deepEqual(new Set(casos),new Set(CASOS.map(c=>c.id)));
  for(const ruta of ITINERARIOS){
    assert.equal(parsearRuta("#/ruta/"+ruta.id).vista,"itinerario");
    for(const id of ruta.tramos.flat())if(id)assert.ok(fichas.has(id));
    for(const azar of [0,.5,.999]){
      const p=pruebaDeNivel(ruta,banco,()=>azar);
      assert.equal(new Set(p.map(x=>x.id)).size,6);
      assert.deepEqual(evaluar(p,p.map(x=>x.correcta)).puntos,[2,2,2]);
      assert.deepEqual(evaluar(p,p.map(()=>-1)).puntos,[0,0,0]);
    }
  }
  assert.equal(parsearRuta("#/laboratorio/arlanza").id,"arlanza");
  assert.equal(parsearRuta("#/ruta/__proto__").vista,"plan");
  for(const etapa of ETAPAS)for(const id of etapa.fichas)assert.ok(fichas.has(id));
});
test("la secuencia prioriza lagunas, descuenta lo estudiado y pide una segunda práctica a los tres días",()=>{
  const ruta=ITINERARIOS.find(r=>r.id==="cntr"),resultado={puntos:[2,0,1]};
  const antes="2026-12-22",despues="2026-12-25";
  assert.deepEqual([2,3,5].map(nivelInicial),["Fundamentos","Aplicación","Profundización"]);
  const pasos=(leidos={},h={},hoy=antes)=>pasosDeRuta(ruta,resultado,leidos,h,hoy);
  assert.equal(pasos()[0].codigo,"15.01");
  assert.equal(pasos({"15.01":antes})[0].codigo,"15.09");
  const h={"15.09":registrar(null,"acierto",antes)};
  assert.equal(pasos({},h)[0].codigo,"16.04");
  assert.equal(pasos({},h,despues)[0].motivo,"Confirma el dominio");
});
test("las copias recuperan decisiones e itinerarios solos o junto a prácticas anteriores",()=>{
  const perfil={activo:"cntr",resultados:{cntr:{fecha:"2026-12-22",puntos:[2,1,0]}}};
  const empresa={...NEUTRO,dias:50,wacc:8.21};
  const base={estudiados:{},notas:{},repaso:{}};
  for(const extras of [{empresa},{perfil},{empresa,perfil,practicas:{"7.03":registrar(null,"acierto","2026-12-22")}}]){
    const copia={...base,...extras};
    assert.deepEqual(validarProgreso(JSON.stringify(copia)).estado,copia);
  }
  for(const cambio of [{precio:"a"},{dias:0},{equipo:35},{wacc:4},{reparto:150},{subida:-1}]){
    const r=validarProgreso(JSON.stringify({...base,perfil,empresa:{...empresa,...cambio}}));
    assert.deepEqual(r.estado,{...base,perfil});assert.equal(r.resumen.descartados,1);
  }
  const malos={...perfil.resultados,macro:{fecha:"2026-02-31",puntos:[0,1,2]},datos:{fecha:"2026-01-01",puntos:[3,2,1]}};
  const r=validarProgreso(JSON.stringify({...base,perfil:{activo:"datos",resultados:malos}}));
  assert.deepEqual(r.estado.perfil,perfil);assert.equal(r.resumen.descartados,2);
});
