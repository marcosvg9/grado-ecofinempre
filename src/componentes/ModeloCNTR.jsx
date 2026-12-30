import DiagnosticoCNTR from "./DiagnosticoCNTR.jsx";
import React from "react";
import {fmt} from "../practica.js";
import {calendarios,estacional,replicaAjuste} from "../ajuste.js";
import {conciliar,ramas,periodos,total,metas,publicado} from "../conciliacion.js";
import {replicaConciliacion} from "../replicaConciliacion.js";

const pp=v=>fmt(v,3)+" pp";
const tasa=v=>fmt(v,3)+" %";
const euros=v=>fmt(Math.abs(v)<.00001?0:v,2);
const metodos=["Denton proporcional","Chow-Lin"];
const deteccion=["Sin detección","Detección automática"];
const horizonte={1:"1 trimestre",2:"2 trimestres",4:"4 trimestres"};
export function resumenCNTR(id,config){
  const i=config[3];
  if(id==="ajuste"){
    const r=estacional(...config),f=r.filas[i];
    return {r,metodo:[f.t,calendarios[r.cal],deteccion[r.auto],"Horizonte de "+horizonte[r.h]].join(" · "),
      cifras:[["Tasa bruta",tasa(f.bruto)],["Primer ajuste",tasa(f.inicial)],["Con más datos",tasa(f.final)],["Revisión",pp(f.revision)]],
      anexos:["Atípicos iniciales · "+(f.antes||"Ninguno"),"Atípicos posteriores · "+(f.despues||"Ninguno"),"Revisión absoluta media · "+pp(r.resumen[1]),
        ...r.filas.map(v=>[v.t,v.fin,tasa(v.inicial),tasa(v.final),pp(v.revision)].join(" · "))],
      archivos:replicaAjuste(r)};
  }
  const r=conciliar(...config);
  return {r,metodo:[periodos[i],metodos[r.metodo]+(r.metodo?" · ρ = "+fmt(r.rho):""),"Peso de servicios × "+r.peso].join(" · "),
    cifras:[["Total de control",euros(total[i])],["Suma separada",euros(total[i]+r.libre.brechas[i])],["Descuadre inicial",euros(r.libre.brechas[i])],["Descuadre final",euros(r.conjunto.brechas[i])]],
    anexos:["Millones de euros · separado / conjunto / publicado",...ramas.flatMap((m,j)=>periodos.map((t,k)=>[m,t,euros(r.libre.y[j][k]),euros(r.conjunto.y[j][k]),euros(publicado[j][k])].join(" · ")))],
    archivos:replicaConciliacion(r)};
}

// Las barras comparten escala y origen. Cada una es también un selector de periodo.
function Perfil({serie,i,elegir,titulo,unidad}){
  const max=Math.max(...serie.map(a=>Math.abs(a[1])),1e-10);
  return <figure className="cnPerfil">
    <figcaption>{titulo} · <b>{serie[i][0]} · {fmt(serie[i][1],3)} {unidad}</b></figcaption>
    <div>{serie.map(([t,y],k)=>{
      const nombre=t+" · "+fmt(y,3)+" "+unidad;
      return <button key={t} title={nombre} aria-label={nombre} aria-pressed={i===k} onClick={()=>elegir(k)}>
        <span style={{height:Math.max(1,46*Math.abs(y)/max)+"%",[y<0?"top":"bottom"]:"50%",background:y<0?"#a14b26":"#166b60"}}/>
      </button>;
    })}</div>
    <small><span>{serie[0][0]}</span><span>Pulsa una barra para explorar</span><span>{serie.at(-1)[0]}</span></small>
  </figure>;
}

function Horas({r,i,poner,Tabla}){
  const f=r.filas[i];
  return <>
    <p>La tasa de <b>{f.t}</b> se calcula dos veces. El primer ajuste termina en ese trimestre. El segundo termina en <b>{f.fin}</b>. En ambos casos comparamos {f.t} con su trimestre anterior.</p>
    <Perfil titulo="Revisión de la tasa intertrimestral" serie={r.filas.map(v=>[v.t,v.revision])} i={i} elegir={k=>poner(3,k)} unidad="pp"/>
    <Tabla titulo="Mismo trimestre, distintos finales de muestra · miles de horas" cab={["Serie","Trimestre anterior","Trimestre elegido","Tasa"]} filas={["Bruta","Ajuste hasta "+f.t,"Ajuste hasta "+f.fin].map((s,k)=>[s,fmt(f.x[2*k]),fmt(f.x[2*k+1]),tasa([f.bruto,f.inicial,f.final][k])])}/>
    <h3>¿Qué cambia al incluir Semana Santa?</h3>
    <p>El primer ajuste pasa de {tasa(f.alternativas[1])} con laborables y bisiesto a {tasa(f.alternativas[2])} añadiendo Pascua. La diferencia es <b>{pp(f.alternativas[2]-f.alternativas[1])}</b>. Puede cambiar también la estimación de los demás parámetros y la selección de atípicos.</p>
    <Tabla titulo={"Calendarios en el primer ajuste · "+f.t} cab={["Especificación","Tasa inicial"]} filas={calendarios.map((c,k)=>[c,tasa(f.alternativas[k])])}/>
    <details open><summary>Atípicos que identifica TRAMO</summary>
      <p>Hasta {f.t} · {f.antes||"Ninguno"}</p><p>Hasta {f.fin} · {f.despues||"Ninguno"}</p>
      <p>{r.auto?"AO representa un impulso aislado, LS un salto de nivel y TC un cambio que se amortigua. Las fechas son candidatos del modelo. Contrástalas con información económica antes de asignarles una causa.":"Detección desactivada. Actívala para investigar si un episodio extremo está alterando el patrón estacional."}</p>
    </details>
    <DiagnosticoCNTR {...{r,i,Tabla}}/>
    <h3>Estabilidad en 23 cierres comunes</h3>
    <p>Revisión media de <b>{pp(r.resumen[0])}</b> y revisión absoluta media de <b>{pp(r.resumen[1])}</b>. La raíz de la media cuadrática es {pp(r.resumen[2])} y el máximo absoluto, {pp(r.resumen[3])}. Una media próxima a cero puede ocultar revisiones de signos opuestos.</p>
    <details><summary>Auditar la muestra y el modelo</summary>
      <p>Usamos el modelo logarítmico (0,1,1)(0,1,1) de periodo 4, con reestimación en cada cierre. El contraste laborables frente a fin de semana y el efecto bisiesto se incluyen juntos. La opción de Pascua añade el regresor estándar de seis días. Se fuerza la inclusión de los regresores elegidos. El modelo se estimó con el motor de JDemetra+ antes de publicar la web.</p>
      <p>Los tres horizontes comparten los trimestres objetivo de 2020T1 a 2025T3. La revisión mide tasa posterior menos tasa inicial. Menos revisión por sí sola no acredita un buen ajuste. Comprueba también residuos y estacionalidad residual.</p>
      <Tabla titulo="Tasas en % y revisión en puntos porcentuales" cab={["Objetivo","Hasta","Inicial","Posterior","Revisión"]} filas={r.filas.map(v=>[v.t,v.fin,tasa(v.inicial),tasa(v.final),pp(v.revision)])}/>
    </details>
  </>;
}

function Ramas({r,i,poner,Tabla}){
  const a=Math.floor(i/4);
  const c=r.conjunto,l=r.libre;
  const suma=(x,j)=>x.y[j].slice(4*a,4*a+4).reduce((u,v)=>u+v,0);
  return <>
    <Perfil titulo="Suma separada menos control" serie={periodos.map((t,k)=>[t,l.brechas[k]])} i={i} elegir={k=>poner(3,k)} unidad="M€"/>
    <p>En {periodos[i]} hay que {l.brechas[i]>0?"retirar":"añadir"} <b>{euros(Math.abs(l.brechas[i]))} millones</b> entre las cuatro ramas. La corrección de cada rama es su estimación conjunta menos la separada.</p>
    <Tabla titulo={"D.1 de "+periodos[i]+" · millones de euros"} cab={["Rama","Separada","Corrección","Conjunta","Publicada"]} filas={ramas.map((m,j)=>[m,euros(l.y[j][i]),euros(c.y[j][i]-l.y[j][i]),euros(c.y[j][i]),euros(publicado[j][i])])}/>
    <h3>¿Cuadran los dos márgenes?</h3>
    <p>El mayor descuadre trimestral cae de {euros(l.max)} a {euros(c.max)} M€. La mayor discrepancia anual por rama tras conciliar es {euros(c.anual)} M€. Los controles se comprueban sin redondear las celdas.</p>
    <details><summary>Comprobar sumas de {2023+a} y detalle trimestral</summary>
      <Tabla titulo="Control anual por rama · M€" cab={["Rama","Objetivo","Separada","Conjunta"]} filas={ramas.map((m,j)=>[m,euros(metas[j][a]),euros(suma(l,j)),euros(suma(c,j))])}/>
      <Tabla titulo="Importes conciliados · M€" cab={["Trimestre",...ramas,"Control","Descuadre"]} filas={periodos.map((t,k)=>[t,...c.y.map(x=>euros(x[k])),euros(total[k]),euros(c.brechas[k])])}/>
    </details>
    <h3>¿Mejora también la precisión?</h3>
    <Tabla titulo="Error absoluto medio frente a 48 importes publicados · M€" cab={["Método","Error medio absoluto","Mayor descuadre trimestral"]} filas={[["Reparto anual por horas",r.reparto],["Estimación separada",l],["Estimación conjunta",c]].map(([m,v])=>[m,euros(v.mae),euros(v.max)])}/>
    <p>Al exigir el total trimestral, el error medio absoluto {c.mae>l.mae?"aumenta":"disminuye"} {euros(Math.abs(l.mae-c.mae))} M€. Prueba a cambiar el peso de servicios. Un peso alto penaliza más las desviaciones de su patrón y puede trasladar correcciones a otras ramas.</p>
    <details><summary>Cómo se construye el sistema</summary>
      <p>El reparto simple distribuye el total anual según la cuota trimestral de horas. Cada enero el cociente puede saltar. Denton proporcional minimiza la suma de cuadrados de las primeras diferencias de D.1 / horas, incluyendo los pasos entre años. El primer cociente queda libre.</p>
      <p>Chow-Lin usa una pendiente por rama sin constante y un error AR(1) estacionario con ρ fijado. Para el residuo u = D.1 − β × horas, minimizamos (1 − ρ²)u₁² más la suma de (uₜ − ρuₜ₋₁)². Suponemos innovaciones independientes entre ramas. El peso multiplica el criterio de cada rama y equivale aquí a una precisión relativa.</p>
      <p>Ambos sistemas imponen 12 sumas anuales. Al conciliar se añaden nueve restricciones trimestrales independientes. Cada cuarto trimestre queda determinado por las otras tres sumas y los controles anuales compatibles. Comprobamos los doce trimestres, incluidos los tres omitidos.</p>
      <p>Horas · CNTR8217, CNTR8220, CNTR8226 y CNTR8229. D.1 · CNTR7371, CNTR7380, CNTR7398 y CNTR7407. Total · CNTR7362. Ramas A, B–E, F y G–T.</p>
    </details>
  </>;
}

export function ModeloCNTR({id,config,cambiar,salida,Selector,Tabla,inicial,aviso}){
  const es=id==="ajuste",i=config[3],{r,cifras}=salida;
  function poner(j,v){
    const c=config.slice();
    c[j]=+v;
    if(!es&&j===0)c[1]=0;
    cambiar(c);
  }
  const control=(j,titulo,opciones)=><Selector {...{titulo,opciones}} valor={config[j]} cambiar={v=>poner(j,v)}/>;
  return <section className="mmPapel invModelo">
    <div className="mmFila"><p className="selloCampus">{es?"Cierres simulados · CNTR7857":"D.1 · Millones de euros"}</p><button onClick={()=>cambiar(inicial)}>Restablecer modelo</button></div>
    <h2>{es?"Reestima el mismo trimestre":"Reconstruye el detalle por ramas"}</h2>
    <div className="invAjustes">
      {control(3,"Trimestre de análisis",es?r.filas.map(v=>v.t):periodos)}
      {es?<>{control(0,"Calendario",calendarios)}{control(1,"Atípicos",deteccion)}{control(2,"Información adicional",horizonte)}</>:<>
        {control(0,"Método de estimación",metodos)}
        {control(2,"Peso de servicios",{1:"Igual que las demás",4:"Cuatro veces mayor",16:"Dieciséis veces mayor"})}
        {r.metodo?control(1,"Persistencia del error",{0:"ρ = 0",50:"ρ = 0,50",90:"ρ = 0,90"}):<p>Denton suaviza la remuneración por hora entre trimestres consecutivos.</p>}
      </>}
    </div>
    <div className="invCifras" role="status">{cifras.map(([t,x])=><div key={t}><small>{t}</small><strong>{x}</strong></div>)}</div>
    {es?<Horas {...{r,i,poner,Tabla}}/>:<Ramas {...{r,i,poner,Tabla}}/>}
    <div className="invAviso"><b>Alcance del resultado</b><p>{aviso}</p></div>
  </section>;
}
