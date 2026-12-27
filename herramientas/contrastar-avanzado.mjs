import {fundamentosHistoria} from "../src/avanzado/fundamentosHistoria.js";
import {derechoFiscal} from "../src/avanzado/derechoFiscal.js";
import {empresaPublico} from "../src/avanzado/empresaPublico.js";
import {finanzas} from "../src/avanzado/finanzas.js";
import {economia} from "../src/avanzado/economiaPractica.js";
import {series} from "../src/avanzado/seriesPracticas.js";
import {expedientes} from "../src/avanzado/expedientes.js";
import {material} from "../src/avanzado/sec.js";
// Ejecuta los mismos archivos autocontenidos que se descargan en la web.
import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {casos,escenario,archivos} from "../src/avanzado/modelos.js";
import {readFileSync} from "node:fs";

const todos=[];
for(const c of casos){
  const [a,b]=c.controles;
  for(const x of a.valores)for(const y of b.valores){
    const s=escenario(c,[x,y]);
    todos.push({id:c.id,s,descarga:archivos(c,s.seleccion)});
  }
}
function comprobar(cmd,args,input,esperados){
  const p=spawnSync(cmd,args,{input,encoding:"utf8",maxBuffer:10e6,env:{...process.env,PYTHONDONTWRITEBYTECODE:"1"}});
  if(p.error)throw p.error;
  if(p.status!==0)throw Error(cmd+" · "+p.stderr.slice(-900));
  const filas=p.stdout.trim().split(/\r?\n/);
  assert.equal(filas.length,esperados.length);
  filas.forEach((f,i)=>{
    const {id,s}=esperados[i],serie=f.trim().split(/\s+/).map(Number);
    assert.equal(serie.length,3);
    serie.forEach((n,j)=>assert.ok(Math.abs(n-s.valores[j])<1e-7,[cmd,id,s.seleccion,n,s.valores[j]].join(" ")));
  });
  console.log(cmd+" · "+filas.length+" escenarios y "+3*filas.length+" cifras coincidentes");
}
for(const c of casos){
  const base=escenario(c);
  const csv=readFileSync(new URL("../practicas/avanzado/"+c.id+".csv",import.meta.url),"utf8");
  assert.equal(archivos(c,base.seleccion).csv,csv);
}
comprobar("python3",["-"],todos.map(t=>"exec("+JSON.stringify(t.descarga.py)+", {})").join("\n"),todos);
comprobar("Rscript",["--vanilla","-"],todos.map(t=>"local({\n"+t.descarga.R+"\n})").join("\n"),todos);

// El proyecto permite comparar también la interacción, sin redondear las tasas.
const {replica}=await import("../src/avanzado/replica21.js");
const cntr=todos.filter(t=>t.id===21);
for(const [cmd,args,input] of [["python3",["-"],replica.py],["Rscript",["--vanilla","-"],replica.R]]){
  const res=spawnSync(cmd,args,{input,encoding:"utf8"});
  assert.equal(res.status,0,res.stderr);
  const filas=res.stdout.trim().split(/\r?\n/).slice(1);
  assert.equal(filas.length,22);
  for(const [i,fila] of filas.entries()){
    const [periodo,concepto,...v]=fila.trim().split(/\s+/);
    const [a,b,t]=cntr[i].s.valores;
    assert.equal(periodo,replica.csv.split("\n")[5+Math.floor(i/2)].split(",")[0]);
    assert.equal(concepto,i%2?"D.1":"D.11");
    assert.equal(v.length,4);
    [a,b,t,t-a-b].forEach((x,j)=>assert.ok(Math.abs(+v[j]-x)<1e-7,fila));
  }
  console.log(cmd+" · Proyecto CNTR · 22 filas y 88 cifras coincidentes");
}

// Seatbelts. Contrastar ambos supuestos, los placebos y las cuatro ventanas.
const {replica:cinturon,contrastes}=await import("../src/avanzado/replica20.js");
for(const [cmd,args,input] of [["python3",["-"],cinturon.py],["Rscript",["--vanilla","-"],cinturon.R]]){
  const res=spawnSync(cmd,args,{input,encoding:"utf8"});
  assert.equal(res.status,0,res.stderr);
  const filas=res.stdout.trim().split(/\r?\n/).slice(1);
  assert.equal(filas.length,12);
  for(const [i,fila] of filas.entries()){
    const registro=contrastes[i];
    const numeros=fila.trim().split(/\s+/).map(Number);
    assert.equal(numeros.length,5);
    ["inicio","n","aditivo","multiplicativo","relativo"].forEach((k,j)=>{
      assert.ok(Math.abs(numeros[j]-registro[k])<1e-7,fila+" "+k);
    });
  }
  console.log(cmd+" · Proyecto Seatbelts · 12 filas y 36 cifras coincidentes");
}

// Siete fechas de corte y dos objetivos con pronósticos congelados.
const {replica:pib}=await import("../src/avanzado/replica23.js");
const {origenes,metodos,evaluar}=await import("../src/avanzado/pib23.js");
for(const [cmd,args,input] of [["python3",["-"],pib.py],["Rscript",["--vanilla","-"],pib.R]]){
  const res=spawnSync(cmd,args,{input,encoding:"utf8"});
  assert.equal(res.status,0,res.stderr);
  const filas=res.stdout.trim().split(/\r?\n/);
  const comprobarFila=(fila,etiqueta,esperados)=>{
    assert.ok(fila.startsWith(etiqueta+" "),fila);
    const v=fila.slice(etiqueta.length).trim().split(/\s+/).map(Number);
    assert.equal(v.length,esperados.length);
    esperados.forEach((x,j)=>assert.ok(Math.abs(v[j]-x)<1e-7,cmd+" "+fila));
  };
  assert.equal(filas.length,15);
  origenes.forEach((f,i)=>comprobarFila(filas[i+1],f.periodo,metodos.map(([k])=>f[k])));
  for(const [i,t] of ["avance","posterior"].entries()){
    metodos.forEach(([k],j)=>comprobarFila(filas[9+3*i+j],t+" "+["media","ipi","combinada"][j],evaluar(origenes,k,t)));
  }
  console.log(cmd+" · Proyecto PIB · 21 previsiones y 18 métricas coincidentes");
}

// Cuentas nacionales. Verifica cada fila y conserva explícitamente el dato ausente.
const {industria,regional,turismo}=await import("../src/avanzado/replicas10.js");
const filasCSV=archivo=>archivo.csv.trim().split("\n").slice(1).map(l=>l.split(","));
const resultados=[
  ["Manufacturas",industria,filasCSV(industria).map(([k,p,c,n,m,x,y])=>
    [k,p-c,n-m,x-y,100*((x-y)/(p-c)-1),100*((n-m)/(x-y)-1)])],
  ["CRE",regional,[...filasCSV(regional).map(([k,a,b])=>
    [k,100*b/1690012,100*(b/a-1),100*(b-a)/1598588]),["residuos_MEUR",-2,0]]],
  ["CSTE",turismo,[
    ["2024",28069,100*215178.1/1598588,100*109412.5/1598588],
    ["2025",26846,100*229384.3/1690012,"NA"],
    ["tasas_pct",100*(229384.3/215178.1-1),100*(2970.9/2942.4-1)]
  ]]
];
for(const [nombre,archivo,esperadas] of resultados){
  for(const [cmd,args,input] of [["python3",["-"],archivo.py],["Rscript",["--vanilla","-"],archivo.R]]){
    const res=spawnSync(cmd,args,{input,encoding:"utf8"});
    assert.equal(res.status,0,res.stderr);
    const filas=res.stdout.trim().split(/\r?\n/).slice(1);
    assert.equal(filas.length,esperadas.length);
    filas.forEach((f,i)=>{
      const columnas=f.trim().split(/\s+/);
      assert.equal(columnas.length,esperadas[i].length);
      esperadas[i].forEach((v,j)=>typeof v==="string" ? assert.equal(columnas[j],v) :
        assert.ok(Math.abs(+columnas[j]-v)<1e-7,cmd+" "+f));
    });
    console.log(cmd+" · "+nombre+" · "+filas.length+" filas coincidentes");
  }
}

// Seminarios. Comparamos todas las columnas impresas por los dos lenguajes
// y un resultado independiente de cada práctica, incluido el signo.
const {replicas}=await import("../src/avanzado/replicasUniversidad.js");
const controles={
  "2.13":[1,3,0.0085217611],
  "2.14":[5,2,86.8/46.2],
  "3.12":[2,2,-23102.5],
  "3.13":[3,2,3.6],
  "4.11":[1,6,2.83544373],
  "4.12":[1,4,(557/1278)/(1198/1493)],
  "10.15":[4,4,9509930.6/21301.1],
  "12.11":[1,1,197.1],
  "13.11":[3,1,36435]
};
for(const [codigo,[n,columna,valor]] of Object.entries(controles)){
  const {py,R}=replicas[codigo];
  const [python,r]=[["python3",["-"],py],["Rscript",["--vanilla","-"],R]].map(([cmd,args,input])=>{
    const res=spawnSync(cmd,args,{input,encoding:"utf8"});
    assert.equal(res.status,0,res.stderr);
    const lineas=res.stdout.trim().split(/\r?\n/).map(l=>l.trim().split(/\s+/));
    assert.equal(lineas.length,n+1,codigo);
    assert.ok(Math.abs(+lineas[n][columna]-valor)<1e-7,codigo);
    return lineas;
  });
  assert.deepEqual(python[0],r[0]);
  for(let i=1;i<=n;i++){
    assert.equal(python[i].length,python[0].length);
    assert.equal(r[i].length,python[0].length);
    python[i].forEach((v,j)=>{
      const w=r[i][j];
      if(Number.isFinite(+v))assert.ok(Math.abs(+w-v)<1e-7,codigo+" "+v+" "+w);
      else assert.equal(w,v);
    });
  }
  console.log(codigo+" · R y Python · "+n+(n===1?" fila coincidente":" filas coincidentes"));
}

// Proyectos de IA y de requerimientos interiores. Las tres implementaciones
// deben coincidir en cada mes y en las cuatro magnitudes de cada producto.
const ia=await import("../src/avanzado/prevision22.js");
const io=await import("../src/avanzado/impacto24.js");
const meses=[...ia.validacion,ia.prueba].flatMap(({k,filas},i)=>
  filas.map(f=>[i===ia.validacion.length?"P":"V",f.mes,k,f.y,f.base,f.pronostico]));
const pedidos=io.ramas.map(({id},j)=>[id,...io.impacto(j).efectos.map(par=>par[1])]);
const gas=await import("../src/avanzado/datos25.js");
const riesgo=await import("../src/avanzado/datos26.js");
const {periodos,reposiciones,reservas,tension,pesos,ventanas,niveles,auditoria}=await import("../src/avanzado/calculos2526.js");
const cortes=[],sesiones=[];
for(const periodo of periodos)for(const pais of gas.origenes){
  if(!pais[periodo])continue;
  for(const r of reposiciones)for(const d of reservas){
    const t=tension(gas.origenes,periodo,pais.id,r,d);
    cortes.push([periodo,pais.id,r,d,t.total,t.hhi,t.efectivos,t.corte,t.alternativa,t.stock,t.falta,t.porcentaje,t.diasMinimos]);
  }
}
for(const w of pesos)for(const m of ventanas)for(const c of niveles){
  const a=auditoria(riesgo.indices,w,m,c);
  for(const f of a.filas)sesiones.push([w,m,c,f.sesion,f.perdida,f.umbral,f.es,f.excepcion,a.x,a.maxima,a.lr]);
}
const ahorro=await import("../src/avanzado/datos27.js");
const acceso=await import("../src/avanzado/datos28.js");
const {criticos,intervalo,comparar,superficies,salarios,porcentajes,plazos,choques}=await import("../src/avanzado/calculos2728.js");
const estimaciones=[],viviendas=[];
for(const f of ahorro.ensayo)for(const nivel of Object.keys(criticos)){
  const r=intervalo(f,nivel);
  estimaciones.push([f.panel,f.complemento,f.n,nivel,f.base,r.automatica,f.efecto,f.error,r.inf,r.sup]);
}
for(const f of acceso.territorios)for(const m of superficies)for(const s of salarios)
  for(const p of porcentajes)for(const t of plazos)for(const c of choques){
    const {antes:a,despues:b,cambio,aportes}=comparar(f,m,s,p,t,c);
    viviendas.push([f.id,m,s,p,t,c,a.cuota,b.cuota,b.entrada,b.anualidades,a.esfuerzo,b.esfuerzo,cambio,...aportes]);
  }
const {emisiones,replica:rep29}=await import("../src/avanzado/datos29.js");
const {proyecciones,replica:rep30}=await import("../src/avanzado/datos30.js");
const {revisiones,replica:rep31}=await import("../src/avanzado/datos31.js");
const {reducir,proyectar,revisar,recortes,precios,gases,hipotesis,variables,periodosCN}=await import("../src/avanzado/calculos2931.js");
const gei=[],poblacion=[],cambios=[];
for(const i of emisiones.keys())for(const j of gases.keys())for(const r of recortes)for(const p of precios){
  const x=reducir(emisiones,i,j,r,p);
  gei.push([i+1,j+1,r,p,x.base,x.ahorro,x.resto,x.impacto,x.valor]);
}
for(let i=1;i<proyecciones.length;i++)for(const j of hipotesis.keys()){
  const x=proyectar(proyecciones,i,j);
  poblacion.push([proyecciones[i].anno,j+1,x.poblacion,x.brecha,x.porcentaje,x.crecimiento,x.alta,x.baja]);
}
for(const j of variables.keys())for(const k of periodosCN.keys()){
  const x=revisar(revisiones,j,k);
  for(const f of x.datos)cambios.push([j+1,k+1,f.trimestre,f.a,f.b,f.cambio,x.rm,x.ram,x.recm,x.suben,x.bajan]);
}
const {replicas4}=await import("../src/avanzado/replicas4.js");
// Resultados de referencia en el orden de las columnas de cada programa.
const referencias4=[
  [-.1,.875,-.175],[1/6,.25,.4],[1/30,Math.sqrt(1/2250),-.020868105762,.087534772429],
  [2,2,.5],[-.110909090909,-.05690920105],[.676363636364,-.040545454545,-.125280898876],
  [4.425,3.925],[1,0,.2],[.69375,.0625,.7375,.73984375],[123.075,123.675,-2.975]
];
const mesa=await import("../src/avanzado/mesaPIB.js");
const {replicaMesa}=await import("../src/avanzado/replicaMesa.js");
const previos=[],resueltos=[],replicasMesa=[];
for(const periodo of mesa.periodos){
  const f=mesa.archivo.find(f=>f.periodo===periodo);
  const x=mesa.preparar(mesa.archivo,periodo);
  for(const [j,pred] of x.pred.entries()){
    const registro=[periodo,j+1,pred,...x.medidas[j]];
    const b=mesa.balance(f,pred);
    previos.push(registro);
    resueltos.push([...registro,...mesa.resultados(b),b.final]);
  }
  replicasMesa.push(["Corte "+periodo,replicaMesa(x),previos.slice()]);
}
replicasMesa.push(["Proyecto profesional PIB",replicaMesa(),resueltos]);
for(const [nombre,{py,R},filas] of [
  ...replicasMesa,
  ...Object.entries(fundamentosHistoria).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.entries(derechoFiscal).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.entries(empresaPublico).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.entries(finanzas).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.entries(economia).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.entries(series).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.values(expedientes).map(p=>[p.titulo,p.replica,[...p.resultados,["control",...p.ejercicios.map(e=>e[1])]]]),
  ...Object.entries(material).map(([k,t])=>[k,t.archivos,t.casos.map(c=>[c.nombre,...c.campos.map(v=>v[1])])]),
  ...Object.entries(replicas4).map(([k,r],i)=>[k,r,[referencias4[i]]]),
  ["Emisiones",rep29,gei],["Proyecciones",rep30,poblacion],["Revisiones",rep31,cambios],
  ["Ahorro",ahorro.replica,estimaciones],["Vivienda",acceso.replica,viviendas],
  ["Viajeros",ia.replica,meses],["TIO",io.replica,pedidos],
  ["Gas",gas.replica,cortes],["Riesgo",riesgo.replica,sesiones]
]){
  for(const [cmd,args,input] of [["python3",["-"],py],["Rscript",["--vanilla","-"],R]]){
    const res=spawnSync(cmd,args,{input,encoding:"utf8"});
    assert.equal(res.status,0,res.stderr.slice(-800));
    const salida=res.stdout.trim().split(/\r?\n/).slice(1);
    assert.equal(salida.length,filas.length);
    filas.forEach((fila,i)=>{
      const partes=salida[i].trim().split(/\s+/);
      assert.equal(partes.length,fila.length);
      fila.forEach((v,j)=>typeof v==="string"?assert.equal(partes[j],v):
        assert.ok(Math.abs(+partes[j]-v)<1e-8,cmd+" "+nombre+" "+salida[i]));
    });
    console.log(cmd+" · "+nombre+" · "+filas.length+" filas coincidentes");
  }
}

// Los dos programas de coyuntura deben leer el mismo CSV que el selector de la web.
const {TALLERES}=await import("../src/coyuntura.js");
const {AVANCE_INE,EDICION_INE}=await import("../src/datos/coyuntura.js");
for(const edicion of [EDICION_INE,AVANCE_INE]){
  const opciones=edicion===AVANCE_INE?["--octubre"]:[];
  for(const [cmd,args] of [["python3",["practicas/datos/resolver.py"]],["Rscript",["--vanilla","practicas/datos/resolver.R"]]]){
    const res=spawnSync(cmd,[...args,...opciones],{encoding:"utf8"});
    assert.equal(res.status,0,res.stderr);
    const filas=res.stdout.trim().split(/\r?\n/).slice(1);
    assert.equal(filas.length,TALLERES.length);
    TALLERES.forEach((t,i)=>{
      const [id,...valores]=filas[i].split(";");
      assert.equal(id,t.id);
      const {preguntas}=t.calcular({...t.inicial,edicion});
      assert.equal(valores.length,preguntas.length);
      preguntas.forEach(({valor},j)=>assert.ok(Math.abs(+valores[j]-valor)<1e-8,cmd+" "+id+" · "+edicion));
    });
    console.log(cmd+" · Datos reales · "+edicion+" · 24 resultados coincidentes");
  }
}
