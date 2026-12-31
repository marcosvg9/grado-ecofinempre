import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";
import {cargarFicha} from "../src/datos/fichas/index.js";
import {estudioFabrica} from "../src/fabrica.js";
import {opciones} from "../src/opcionesMetodos.js";

import {ingresos,volumenes} from "../src/avanzado/operaciones.js";

const control=spawnSync("Rscript",["--vanilla","-"],{encoding:"utf8",input:`
stopifnot(all(trees$Volume==c(${volumenes})))
stopifnot(all(state.x77[state.region=="Northeast","Income"]==c(${ingresos[0]})))
stopifnot(all(state.x77[state.region=="South","Income"]==c(${ingresos[1]})))
stopifnot(all(as.matrix(eurodist)[c("Madrid","Paris"),c("Lisbon","Barcelona")]==matrix(c(668,1799,636,1033),2)))
stopifnot(all(aggregate(AirPassengers,nfrequency=1,FUN=sum)[1:3]==c(1520,1676,2042)))
stopifnot(all(xtabs(breaks ~ wool+tension,warpbreaks)["A",]==c(401,216,221)))
stopifnot(all(UCBAdmissions[1,2,1:3]==c(89,17,202)),all(colSums(UCBAdmissions[,2,1:3])==c(108,25,593)))
`});
assert.equal(control.status,0,control.stderr);
console.log("Seis conjuntos contrastados con R.");
const trabajos=[];
for(const codigo of ["2.15","2.16","2.17","4.13","4.14","4.15","4.16","4.17","4.18","9.14","9.15","9.16","9.17"]){
  const contenido=(await cargarFicha(codigo)).secciones.flatMap(s=>s.contenido);
  const {archivos}=contenido.find(b=>b.tipo==="replica");
  const filas=contenido.find(b=>b.tipo==="seminario").casos.map(c=>[c.nombre,...c.campos.map(f=>f[1])]);
  if(codigo.startsWith("2.")){
    const origen={
      "2.15":'t(sapply(c(25,30,35),function(k) with(subset(warpbreaks,wool=="A" & tension!="H"),tapply(breaks<=k,droplevels(tension),sum))))',
      "2.16":'matrix(trees$Volume[c(1,9,12,17,21,26)],ncol=2,byrow=TRUE)',
      "2.17":'as.matrix(eurodist)[c("Lisbon","Barcelona","Geneva"),c("Madrid","Paris","Lyons")]'
    }[codigo];
    const cols={"2.15":"y,z","2.16":"z,w","2.17":"y,z,w"}[codigo];
    const validar=spawnSync("Rscript",["--vanilla","-"],{encoding:"utf8",input:
      'd <- read.csv(text="'+archivos.csv.trim()+'")\nstopifnot(all(as.matrix(subset(d,select=c('+cols+')))=='+origen+'))'});
    assert.equal(validar.status,0,validar.stderr);
  }
  trabajos.push({codigo,archivos,filas});
}
function agregar(config){
  const {archivos,vector}=estudioFabrica(config);
  trabajos.push({codigo:config.join("|"),archivos,filas:[vector]});
}
agregar(opciones.fabrica.base);
for(let l=0;l<3;l++)for(let d=0;d<3;d++)for(let p=0;p<3;p++){
  agregar([l,[50,65,80,90][(d+l+p)%4],[60,0,10,30][(2*l+d+p)%4],80+40*((p+l)%3),[200,400,900][d],d,p]);
}
for(const idioma of ["R","py"]){
  const r=idioma==="R";
  const input=trabajos.map(({archivos})=>r?"local({\n"+archivos.R+"\n})":"exec("+JSON.stringify(archivos.py)+", {})").join("\n");
  const salida=spawnSync(r?"Rscript":"python3",r?["--vanilla","-"]:["-"],{input,encoding:"utf8"});
  assert.equal(salida.status,0,salida.stderr);
  const lineas=salida.stdout.trim().split(/\r?\n/);
  let n=0;
  for(const {codigo,filas} of trabajos){
    lineas.shift();
    for(const fila of filas){
      const leidos=lineas.shift().trim().split(/\s+/);
      assert.equal(leidos.length,fila.length+Number(codigo==="4.16"),codigo);
      fila.forEach((v,i)=>{
        if(typeof v==="string")assert.equal(leidos[i],v);
        else assert.ok(Math.abs(+leidos[i]-v)<1e-7,codigo+" "+leidos[i]+" ≠ "+v);
      });
      if(codigo==="4.16")assert.ok(Math.abs(leidos[3]-fila[2])<2,"Error de simulación ≥ 2 pp");
      n++;
    }
  }
  assert.equal(lineas.length,0);
  console.log(idioma+" · "+n+" casos contrastados, incluidas tres cadenas con semilla fija.");
}
