import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {archivosProyecto,compararProyecto} from "../src/avanzado/comparacionEspecialidad.js";
import {radio} from "../src/radioEconomia.js";
import {programa} from "../src/seminariosEspecialidad.js";
import {especializaciones} from "../src/especializaciones.js";
import {replica} from "../src/avanzado/replicaTerritorio.js";
import {estudioEstructural} from "../src/avanzado/estructural.js";

const filas=[];
for(const [i,id] of ["4.15","20.06","3.13","23.03","26.03","26.04","10.11","20.10","9.12","7.09","31.01","31.02"].entries()){
  const f=radio[id],[[,x0,x1,dx],[,y0,y1,dy]]=f.controles;
  for(let a=x0;a<=x1;a+=dx)for(let b=y0;b<=y1;b+=dy)
    filas.push([i,a,b,...f.calcular(a,b).map(d=>d[1])]);
}
const entrada=filas.map(f=>f.slice(0,3).join(" ")).join("\n")+"\n";
const py=`import sys
for row in sys.stdin:
    i,a,b=map(float,row.split())
    if i==0: print(a+b,a+(10-b),100*(a+b)/(10+2*a))
    if i==1: print(a,b,b-a)
    if i==2: print((a-2)/2,b/2,1+a+(a-2)/2+b/2)
    if i==3: print(b-a,(b-a)/100,-0.8*((b-a)/100))
    if i==4:
        cola=[a]*4+[b]
        print(10,sum(cola)/5,max(cola))
    if i==5:
        dias=[0]+[1]*int(b)+[0,1]*int(a-b)
        dias+=[0]*(500-len(dias))
        def tasa(x):
            z=[v for u,v in zip(dias,dias[1:]) if u==x]
            return 100*sum(z)/len(z)
        print(100*sum(dias)/len(dias),tasa(1),tasa(0))
    if i==6:
        v=[1000+d*(1-b/100) for d in [-a,0,a]]
        g=sum(abs(x-y) for x in v for y in v)/(6*sum(v))
        print(v[0]-1000+a,max(v)-min(v),100*g)
    if i==7: print(1e5/a,a*b,a*(b-1e5/a))
    if i==8: print(a*1000-7000,b,7000+b-1000*a)
    if i==9:
        g=.08*b/100
        print(8-.08*b,100*g,(8-.08*b)/(a/100-g))
    if i==10:
        v=[(.5*s)**2*(1/10-1/11) for s in (100,100*a)]
        print(*v,v[1]/b/v[0])
    if i==11:
        m=[(150*x+100*(100-x))/100 for x in (a,b)]
        print(*m,m[1]-m[0])`;
const R=`d=read.table(file("stdin"))
options(digits=15)
for(i in seq_len(nrow(d))){
 a=d[i,2]; b=d[i,3]
 cat(switch(d[i,1]+1,
 c(a+b,10-b+a,100*(a+b)/(2*a+10)),
 c(a,b,diff(c(a,b))),
 c(a/2-1,b/2,1+a+0.5*(a-2+b)),
 c(b-a,(b-a)/100,-0.8*(b-a)/100),
 c(10,mean(c(rep(a,4),b)),max(a,b)),
 {z=c(0,rep(1,b),rep(c(0,1),a-b)); z=c(z,rep(0,500-length(z)))
  c(mean(z),mean(z[-1][z[-500]==1]),mean(z[-1][z[-500]==0]))*100},
 {u=c(1000-a,1000,1000+a); v=u*(1-b/100)+mean(u)*b/100
  c(v[1]-u[1],diff(range(v)),100*mean(abs(outer(v,v,"-")))/(2*mean(v)))},
 c(1e5/a,a*b,a*b-1e5),
 c((a-7)*1000,b,b-(a-7)*1000),
 {caja=8*(1-b/100); g=8*b/100; c(caja,g,caja*100/(a-g))},
 {v=(c(100,100*a)/2)^2*(1/10-1/11); c(v,v[2]/v[1]/b)},
 {m=cbind(c(a,b),100-c(a,b))%*%c(150,100)/100; c(m,diff(as.vector(m)))}), "\\n")
}`;
const revisar=(obtenidos,esperados)=>{
  assert.equal(obtenidos.length,esperados.length);
  obtenidos.forEach((v,i)=>assert.ok(Math.abs(v-esperados[i])<1e-7,[i,v,esperados[i]].join(" · ")));
};
for(const [cmd,lang,args] of [["python3","py",["-c",py]],["Rscript","R",["--vanilla","-e",R]]]){
  const salida=execFileSync(cmd,args,{input:entrada,encoding:"utf8"});
  revisar(salida.trim().split(/\s+/).map(Number),filas.flatMap(f=>f.slice(3)));
  function ejecutar(obj){
    return execFileSync(cmd,lang==="py"?["-"]:["--vanilla","-"],{input:obj[lang],encoding:"utf8"}).trim();
  }
  const [a,b]=programa.econometria.proyecto.disenos.map(c=>ejecutar(replica("sintetico",c)).split(/\s+/).map(Number));
  revisar([a[0],b[0],a[3],b[3]],especializaciones.econometria.objetivos);
  const [x,y]=programa.macro.proyecto.disenos.map(c=>ejecutar(estudioEstructural(c).archivos)
    .split("\n").slice(1).map(s=>s.trim().split(/\s+/).map(Number)).find(([h,j])=>h===4&&j===1));
  revisar([x[10],x[14],x[12],y[12]],especializaciones.macro.objetivos);
  const fin=programa.finanzas.proyecto,pol=programa.politicas.proyecto;
  const riesgo=ejecutar(archivosProyecto(fin.lab)).split("\n").slice(1).map(s=>s.trim().split(/\s+/).map(Number));
  const diario=compararProyecto(fin),lorenz=compararProyecto(pol);
  for(const [j,[peso,ventana,nivel]] of fin.disenos.entries()){
    const ses=riesgo.filter(f=>f[0]===peso&&f[1]===ventana&&f[2]===nivel);
    assert.equal(ses.length,500);
    revisar([ses[0][8],ses[0][10]],especializaciones.finanzas.objetivos.slice(2*j,2*j+2));
    let total=0;
    ses.forEach((f,i)=>{
      const d=diario.filas[i];
      revisar([f[3],f[4],f[5],total+=f[7]],[d.x,d.perdida,d.limites[j],d.y[j]]);
    });
  }
  for(const [j,c] of pol.disenos.entries()){
    const v=ejecutar(archivosProyecto(pol.lab,c)).split(/\s+/).map(Number);
    revisar([v[5],v[7]],especializaciones.politicas.objetivos.slice(2*j,2*j+2));
    revisar(v.slice(40),lorenz.filas.flatMap(f=>[f.x,f.previos[j],f.y[j]]));
  }
  for(const id of ["empresa","estadistica"]){
    const proyecto=programa[id].proyecto;
    const salida=ejecutar(archivosProyecto(proyecto.lab)).split("\n").slice(1).map(s=>s.trim().split(/\s+/).map(Number));
    const {filas,inicio}=compararProyecto(proyecto);
    const esperado=filas.flatMap(f=>f.modelos.map((m,j)=>id==="empresa"?
      [f.x,proyecto.disenos[j][0],m.flujo,m.terminal,m.ev]:[f.x,j,...m.a,m.ee]));
    revisar(salida.flat(),esperado.flat());
    const [u,v]=salida.slice(2*inicio,2*inicio+2);
    revisar(id==="empresa"?[u[2],u[4],v[2],v[4]]:[u[6],v[6],v[4],100*(1-(v[6]/u[6])**2)],especializaciones[id].objetivos);
  }
  console.log(cmd,filas.length,"escenarios, 24 resultados y las cuatro comparaciones completas");
}
