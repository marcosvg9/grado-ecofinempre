import test from "node:test";
import assert from "node:assert/strict";
import {casos,porBloque,escenario,archivos} from "../src/avanzado/modelos.js";
import {resultadoTaller} from "../src/coyuntura.js";
import {validarProgreso} from "../src/almacen.js";
import {TEMAS} from "../src/datos/temario.js";
import {parsearRuta} from "../src/rutas.js";
import {indiceTest,preparar,tamanos} from "../src/evaluacion.js";
import banco from "../src/datos/preguntas.js";

test("Todas las fichas de especialización tienen un laboratorio de su propia materia",()=>{
  const nuevas=TEMAS.filter(t=>t.area==="avance");
  assert.equal(nuevas.length,116);
  assert.deepEqual([...new Set(nuevas.map(t=>t.bloque))],casos.map(c=>c.id));
  for(const c of casos){
    assert.ok(nuevas.some(t=>t.codigo===c.tema&&t.bloque===c.id));
    assert.deepEqual(parsearRuta("#/laboratorio/avanzado/"+c.id),{vista:"laboratorio",id:"avanzado/"+c.id});
  }
  assert.equal(parsearRuta("#/laboratorio/avanzado/32").vista,"plan");
});

test("Los 796 escenarios tienen datos completos, corrección a dos decimales y programas autocontenidos",()=>{
  let n=0;
  for(const c of casos){
    const [a,b]=c.controles;
    for(const x of a.valores)for(const y of b.valores){
      const s=escenario(c,[x,y]);
      const {csv,R,py}=archivos(c,s.seleccion);
      assert.deepEqual(s.seleccion,[x,y]);
      assert.equal(s.preguntas.length,3);
      if(s.foco!=null)assert.ok(Number.isInteger(s.foco)&&s.foco>=0&&s.foco<s.filas.length);
      assert.equal(s.pasos.length,3);
      assert.doesNotMatch(s.pasos.join(" "),/NaN|undefined|Infinity/);
      assert.ok(s.valores.every(Number.isFinite));
      assert.ok(s.filas.length>1&&s.filas.every(f=>f.length===s.cab.length&&f.slice(1).every(Number.isFinite)));
      assert.ok(s.lectura.opciones[s.lectura.correcta]);
      const respuestas=s.valores.map(v=>v.toFixed(2).replace(".",","));
      assert.equal(resultadoTaller(s,respuestas,s.lectura.correcta).puntos,4);
      assert.equal(resultadoTaller(s,["","",""],-1).puntos,0);
      assert.ok(R.includes(csv)&&py.includes(csv));
      assert.ok(R.includes(a.variable+" <- "+x+"\n"+b.variable+" <- "+y+"\n"));
      assert.ok(py.includes(a.variable+", "+b.variable+" = "+x+", "+y+"\n"));
      n++;
    }
  }
  assert.equal(n,796);
});

test("Identidades y límites de los seis primeros simuladores",()=>{
  const valores=(id,...p)=>escenario(porBloque[id],p).valores;
  const cerca=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" ≠ "+b);
  cerca(valores(20)[2],-2632/11);
  for(const i of porBloque[21].controles[0].valores)for(const j of [0,1]){
    const [a,b,c]=valores(21,i,j);
    cerca(a+b+a*b/100,c);
  }
  cerca(valores(22,1960,0)[0],2*valores(22,1960,1)[0]);
  cerca(valores(23,0,100)[0],100/(104+.01));
  cerca(valores(24,100,100)[1],313);
  cerca(valores(24,100,0)[2],37);
  for(let i=0;i<50;i++){
    const [m,a,e]=valores(31,50,i);
    cerca(m,4435.8);cerca(m,a);cerca(e,0);
  }
});

test("La copia conserva los casos válidos, el examen de 155 preguntas y los intentos previos",()=>{
  const h={intentos:1,mejor:4,ultimo:4,fecha:"2026-12-25"};
  const leer=x=>validarProgreso(JSON.stringify({estudiados:{},...x}));
  const r=leer({avanzados:{31:h,32:h,24:{...h,mejor:5},20:{...h,intentos:0}}});
  assert.deepEqual(r.estado.avanzados,{31:h});
  assert.equal(r.resumen.descartados,3);
  assert.deepEqual(tamanos(0),[31,62,93,155]);
  const indice=indiceTest(banco);
  for(const [bloque,cantidad,limite] of [[0,155,18600],[0,125,15000],[0,95,11400],[31,20,600]]){
    const ex=preparar(indice,{bloque,cantidad,limite});
    assert.equal(ex.items.length,cantidad);
    assert.deepEqual(leer({examenes:[ex]}).estado.examenes,[ex]);
  }
});

const resolver=(id,...params)=>escenario(porBloque[id],params).valores;
const aprox=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+" ≠ "+b);

test("25 · Los saldos declarados se recuperan sin choque y la cobertura es inversa al factor de equilibrio",()=>{
  aprox(resolver(25,2023,0)[0],-39625);
  for(const a of porBloque[25].controles[0].valores){
    const base=resolver(25,a,0);
    for(const p of porBloque[25].controles[1].valores){
      const [saldo,cobertura,variacion]=resolver(25,a,p);
      aprox(cobertura*(100+variacion),10000);
      aprox(cobertura*(1+p/100),base[1]);
      assert.equal(Math.sign(saldo),-Math.sign(variacion));
    }
  }
});

test("26 · El VaR de tipo 1 excluye exactamente k días de cola salvo empates",()=>{
  const filas=archivos(porBloque[26],[100,5]).csv.trim().split("\n").slice(1).map(l=>l.split(",").map(Number));
  assert.equal(filas.length,201);
  for(const [w,j] of [[100,1],[0,2]]){
    const perdidas=filas.slice(1).map((f,i)=>100*(filas[i][j]-f[j])/filas[i][j]).sort((a,b)=>b-a);
    for(const pc of [1,5,10]){
      const [v,e,m]=resolver(26,w,pc);
      aprox(v,perdidas[2*pc]);aprox(m,perdidas[0]);
      aprox(e,perdidas.slice(0,2*pc).reduce((a,b)=>a+b,0)/(2*pc));
    }
  }
  for(const w of porBloque[26].controles[0].valores){
    const [v,e,m]=resolver(26,w,5);
    assert.ok(v<=e&&e<=m);
    assert.ok(resolver(26,w,1)[1]>=e&&resolver(26,w,10)[1]<=e);
  }
});

test("27 · La composición común invierte el signo en la muestra completa de Berkeley",()=>{
  const [b,a,d]=resolver(27,6,50);
  aprox(b,100*(1198/2691-557/1835));
  aprox(a,(resolver(27,6,0)[1]+resolver(27,6,100)[1])/2);
  assert.ok(b>0&&a<0);
  aprox(a+d,b);
  aprox(resolver(27,2,100)[1],100*((512+353)-(89/108*825+17/25*560))/(825+560));
});

test("28 · Sin crecimiento de renta se recuperan las tasas del IPV y con renta creciente se deflactan",()=>{
  const [n,u,d]=resolver(28,8,0);
  aprox(n,12.3);aprox(u,11.1);aprox(d,1.2);
  aprox(resolver(28,1,6)[0],0);
  aprox(resolver(28,8,4)[2]*1.04,d);
});

test("29 · Bisiesto, equivalencia de GWh y conservación de la cuota",()=>{
  const [g,w,r]=resolver(29,100,20);
  aprox(g*0.568,148999*0.136);aprox(w*8784*0.2,g);aprox(r,70.4);
  aprox(resolver(29,100,40)[1]*2,w);
  const cero=resolver(29,0,20);
  aprox(cero[0],0);aprox(cero[1],0);aprox(cero[2],56.8);
});

test("30 · El saldo migratorio necesario cambia de signo si el vegetativo es positivo",()=>{
  assert.deepEqual(resolver(30,2014,0),[32342,-32342,32342]);
  assert.deepEqual(resolver(30,2024,150000),[-116056,116056,33944]);
  for(const a of porBloque[30].controles[0].valores){
    const [v,m,t]=resolver(30,a,-50000);
    assert.equal(v+m,0);assert.equal(t+m,-50000);
  }
});
