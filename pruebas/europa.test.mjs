import test from "node:test";
import assert from "node:assert/strict";
import {statSync} from "node:fs";
import {parsearRuta} from "../src/rutas.js";
import {validarProgreso} from "../src/almacen.js";
import {audios,cursos,union} from "../src/magistrales.js";
import {guardado,compararCortes,mediasComunes,bancoCentral,bancoEspana,eurostat,transmision,taylor,reuniones} from "../src/panelEuropeo.js";

test("Clases y pausas con transcripción y MP3",()=>{
  for(const [id,curso] of Object.entries(cursos)){
    assert.equal(parsearRuta("#/multimedia/clase/"+id).clase,id);
    for(const paso of curso.pasos){
      const g=audios[paso.id];
      assert.ok(g.capitulos[paso.corte].inicio>0&&g.capitulos[paso.corte].inicio<g.duracion);
      assert.ok(paso.opciones[paso.bien]&&new Set(paso.opciones).size===3);
      assert.ok(g.capitulos.every((c,j)=>c.texto&&(!j||c.inicio>g.capitulos[j-1].inicio)));
      assert.ok(statSync(new URL("../public/audio/"+paso.id+".mp3",import.meta.url)).size>500000);
    }
  }
  assert.deepEqual(union(10,2,0),{total:.2,aporte:.2,distancia:1.8});
  assert.equal(taylor(3,-2),3.5);
  const c=transmision(2,3,100000,20,.6);
  assert.deepEqual([c.antes,c.ahora,c.consumo].map(Math.round),[506,555,-29]);
});
test("Revisiones y meses completos en la copia del 28/12/2026",()=>{
  assert.deepEqual(Object.values(guardado).map(s=>s.filas.length).slice(0,2),[12,400]);
  assert.deepEqual(guardado.ue.filas.at(-1).valores,[.7,.4]);
  assert.deepEqual(compararCortes(guardado.ue.filas).at(-1).slice(0,4),["2026T3",.6,.6,.7]);
  const m=mediasComunes(guardado.bce.filas,guardado.bde.filas);
  assert.equal(m[0].periodo,"2025-12");
  assert.deepEqual(m.at(-1),{periodo:"2026-11",valores:[3.314,2.5,81.4]});
  assert.equal(mediasComunes(guardado.bce.filas.filter(f=>f.periodo!=="2026-11-20"),guardado.bde.filas).length,m.length-1);
});
test("Eurostat respeta los índices de dimensión y separa los trimestres incompletos",()=>{
  const indices={time:{"2026-Q3":2,"2026-Q1":0,"2026-Q2":1},geo:{EA21:0,ES:1},unit:{CLV_PCH_PRE:0},s_adj:{SCA:0},na_item:{B1GQ:0},freq:{Q:0}};
  const dimension=Object.fromEntries(Object.entries(indices).map(([k,index])=>[k,{category:{index}}]));
  const s={source:"ESTAT",id:Object.keys(indices),size:[3,2,1,1,1,1],dimension,updated:"2026-12-23",value:[.1,.2,.3,.4,.5,null]};
  assert.deepEqual(eurostat(s).filas.map(f=>f.valores),[[.2,.1],[.4,.3]]);
  assert.equal(eurostat(s).omitidas,1);
  assert.throws(()=>eurostat({...s,value:[0,"",.3,.4]}));
  assert.throws(()=>eurostat({...s,source:"otra"}));
});
test("Series de tipos. Valida las unidades, duplicados y valores ausentes",()=>{
  const s={serie:"D_1NBAF472",codFrecuencia:"M",simbolo:"%",fechas:["2026-02-01T00:00","2026-01-01T00:00"],valores:[2,0]};
  assert.equal(bancoEspana([s]).filas[0].valores[0],0);
  assert.throws(()=>bancoEspana([{...s,valores:[null,3]}]));
  const dia=n=>'FM.D.U2.EUR.4F.KR.DFR.LEV,D,U2,EUR,4F,KR,DFR,LEV,2026-01-0'+n+',-0.1,"Con, coma",PCPA,0';
  const csv=['KEY,1,2,3,4,5,6,7,TIME_PERIOD,OBS_VALUE,TITLE,UNIT,UNIT_MULT',dia(1),dia(2)].join("\n");
  assert.equal(bancoCentral(csv).filas[0].valores[0],-.1);
  assert.throws(()=>bancoCentral(csv.replace("PCPA","EUR")));
  assert.throws(()=>bancoCentral(csv.replace("01-02","01-01")));
});
test("Las 27 trayectorias respetan los retardos y las mismas noticias",()=>{
  const v=["s","m","b"];
  for(const a of v)for(const b of v)for(const c of v){
    const h=reuniones(a+b+c),fijo=reuniones("mmm");
    assert.deepEqual(h.slice(0,3),reuniones(a+b));
    assert.equal(h[1].p,fijo[1].p);
    assert.equal(h[3].p,reuniones(a+b+"m")[3].p);
    assert.equal(h[3].perdida,h.slice(1).reduce((s,r)=>s+(r.p-2)**2+.5*r.x*r.x,0));
    assert.equal(h[2].demanda,fijo[2].demanda);
  }
  assert.ok(reuniones("bs")[2].p>reuniones("ss")[2].p);
  assert.throws(()=>reuniones("mbbs"));
});
test("Las respuestas y el acta sobreviven al respaldo sin admitir votos corruptos",()=>{
  const validos={"mag-pib-3":"0","mag-tipos-1":"2","comite-nota-1":"Provisional","comite-votos":"smb"};
  const leer=borradores=>validarProgreso(JSON.stringify({estudiados:{},borradores})).estado.borradores;
  assert.deepEqual(leer({...validos,"mag-tipos-3":"0","mag-pib-1":"3","comite-nota-0":"x".repeat(501)}),validos);
  assert.equal(validarProgreso(JSON.stringify({estudiados:{},borradores:{"comite-votos":"bmbb"}})).ok,false);
});
