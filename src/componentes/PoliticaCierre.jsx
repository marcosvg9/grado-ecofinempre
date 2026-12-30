import React from "react";
import {fmt} from "../practica.js";
import {leerCovarianza,matrizCSV} from "../covarianzaCierre.js";
import {perfilEdad,recomendar} from "../motorCierre.js";

const n=(x,d=2)=>fmt(Math.abs(x)<.5*10**(-d)?0:x,d);
const metodo=r=>r.ajuste.rho===1?"Denton":"Cholette-Dagum";

export function Matriz({s,r,asignar,Descargar,Tabla}){
  const [mensaje,avisar]=React.useState(""),[leyendo,esperar]=React.useState(false);
  const [elegida,elegir]=React.useState("");
  const activa=React.useRef(true);
  React.useEffect(()=>{activa.current=true;return ()=>{activa.current=false;};},[]);
  const {sigma,propia}=r.ajuste;
  const j=Math.max(0,s.hojas.indexOf(elegida||"O"));
  async function leer(e){
    const f=e.target.files?.[0];
    e.target.value="";
    if(!f)return;
    esperar(true);
    try{
      if(f.size>500000)throw Error("La matriz supera los 500 kB.");
      const m=leerCovarianza(await f.text(),s.hojas);
      if(activa.current)asignar(m);
      avisar("");
    }catch(error){avisar(error.message);}
    finally{esperar(false);}
  }
  return <details className="ciImportar">
    <summary>Examinar o importar la matriz Σ · {s.hojas.length} × {s.hojas.length}</summary>
    <p>Σ recoge la covarianza contemporánea de las innovaciones del modelo en la escala del cociente. Una varianza mayor permite apartarse más del perfil de esa rama. Una correlación positiva hace relativamente menos costosos los movimientos conjuntos en la misma dirección.</p>
    <div className="invAjustes"><label>Examinar la fila de la rama<select value={s.hojas[j]} onChange={e=>elegir(e.target.value)}>
      {s.hojas.map(v=><option key={v}>{v}</option>)}</select></label></div>
    <Tabla titulo={"Relación de "+s.hojas[j]+" con las demás ramas · Σ activa"} cab={["Rama","A10","Varianza propia","Covarianza","Correlación"]}
      filas={s.hojas.map((id,k)=>[id,s.celdas[k*s.T].a10,n(sigma[k][k],4),n(sigma[j][k],4),n(sigma[j][k]/Math.sqrt(sigma[j][j]*sigma[k][k]),4)])}/>
    <Descargar nombre="covarianza-cierre.csv" texto={matrizCSV(s.hojas,sigma)}>Matriz activa y plantilla CSV</Descargar>
    <p>Conserva «rama» en la esquina y los códigos de las ramas finales en ambos ejes. Introduce varianzas en la diagonal y covarianzas simétricas fuera de ella. La matriz debe ser definida positiva. Se admiten decimales con coma si el separador es punto y coma.</p>
    <p>La matriz se procesa en memoria. Al recargar, cambiar de panel o salir se descarta. Las descargas sí contienen sus valores. Multiplicar Σ por una constante también cambia el peso relativo de λ y μ.</p>
    <label>Importar matriz de covarianzas CSV<input type="file" accept=".csv,text/csv" onChange={leer} disabled={leyendo}/></label>
    {mensaje&&<p role="alert" className="invAviso">{mensaje} Se mantiene la matriz anterior.</p>}
    {propia&&<p role="status">Matriz propia activa · {s.hojas.length} ramas verificadas.</p>}
  </details>;
}

export function Comparacion({s,r,metodos,uniforme,Tabla,Descargar}){
  const edad=perfilEdad(s,r,uniforme);
  const detalle=edad.map(f=>[f.p,n(f.peso,3),n(f.uniforme),n(f.actual),n(f.actual-f.uniforme),f.max<1e-6?"—":f.rama+" · "+n(f.max)]);
  const comparacion=["rama,periodo,previa,denton,cholette_dagum,diferencia_cd_denton",...s.celdas.map((f,i)=>
    [f.rama,f.t,f.previa,metodos[0].y[i],metodos[1].y[i],metodos[1].y[i]-metodos[0].y[i]].join(","))].join("\n");
  const dif=metodos[1].y.map((v,i)=>v-metodos[0].y[i]);
  const mayor=dif.reduce((j,v,i)=>Math.abs(v)>Math.abs(dif[j])?i:j,0);
  const max=Math.max(1,...edad.flatMap(f=>[f.actual,f.uniforme]));
  const [foco,cambiar]=React.useState("");
  const rama=s.hojas.includes(foco)?foco:s.hojas.includes("O")?"O":s.hojas[0];
  const inicio=s.hojas.indexOf(rama)*s.T;
  return <>
    <h3>Dos métodos con los mismos controles</h3>
    <p>Los dos utilizan la misma matriz Σ y la misma política de revisiones. El método activo para el resto del taller es <b>{metodo(r)}</b>. La persistencia de Cholette-Dagum es {n(metodos[1].ajuste.rho,3)}.</p>
    <Tabla titulo="Diagnósticos sin ponderar · M€" cab={["Método","Revisión histórica L2","Máximo histórico","Variación","Desvío","Negativos"]}
      filas={metodos.map(f=>[metodo(f),n(f.historia),n(f.maximo),n(f.rugosidad),n(f.desvio),f.negativos])}/>
    <p>{Math.abs(dif[mayor])<1e-6?"Ambos cierres coinciden dentro de un euro.":<>La mayor diferencia aparece en <b>{s.celdas[mayor].rama} · {s.celdas[mayor].t}</b>. Cholette-Dagum menos Denton da {n(dif[mayor])} M€.</>}</p>
    <details><summary>Comparar una rama trimestre a trimestre</summary>
      <div className="invAjustes"><label>Rama final<select value={rama} onChange={e=>cambiar(e.target.value)}>{s.hojas.map(v=><option key={v}>{v}</option>)}</select></label></div>
      <Tabla titulo={"Niveles de "+rama+" · M€"} cab={["Periodo","Previa","Denton","Cholette-Dagum","Diferencia"]}
        filas={s.periodos.map((p,t)=>[p,n(s.celdas[inicio+t].previa),...metodos.map(m=>n(m.y[inicio+t])),n(dif[inicio+t])])}/>
    </details>
    <Descargar nombre="comparacion-cierre.csv" texto={comparacion}>Comparación de las dos estimaciones</Descargar>
    {edad.length>0&&!s.bloquear&&<>
      <h3>¿A qué trimestres se desplaza la revisión?</h3>
      <p>Compara la norma de las revisiones por trimestre frente al mismo método con pesos uniformes. La distancia al último trimestre histórico determina el peso. El último año queda fuera de esta penalización.</p>
      {!r.lambda?<p className="invAviso">Con λ = 0 la antigüedad no influye en el cierre.</p>:null}
      <div className="ciEdad">
        <div><b>Periodo</b><span>Uniforme</span><span>Actual</span><b>Peso</b></div>
        {edad.map(f=><div key={f.p}>
          <b>{f.p}</b>
          {[f.uniforme,f.actual].map((v,i)=><span key={i}><i style={{width:100*v/max+"%"}}/>{n(v)}</span>)}
          <b>×{n(f.peso,2)}</b>
        </div>)}
      </div>
      <small>Revisión L2 en M€. La longitud de las barras usa la misma escala en las dos columnas.</small>
      <details><summary>Ver la mayor revisión de cada trimestre y exportar el perfil</summary>
        <Tabla titulo="Revisión L2 y mayor cambio absoluto por rama · M€" cab={["Trimestre","Peso","Uniforme","Actual","Diferencia","Rama · máximo"]} filas={detalle}/>
        <Descargar nombre="perfil-antiguedad.csv" texto={["periodo,peso,uniforme_l2,actual_l2,diferencia,rama,maximo_absoluto",...edad.map(f=>[f.p,f.peso,f.uniforme,f.actual,f.actual-f.uniforme,f.rama,f.max].join(","))].join("\n")}>Perfil trimestral</Descargar>
      </details>
    </>}
  </>;
}

export function Limite({variantes,elegir}){
  const [entrada,poner]=React.useState("100");
  const valido=/^\d+(?:[.,]\d+)?$/.test(entrada);
  const candidata=valido&&recomendar(variantes,Number(entrada.replace(",",".")));
  return <div className="invPractica">
    <h3>Elegir λ con un límite de revisión</h3>
    <label>Máximo histórico por celda en M€<input inputMode="decimal" maxLength={14} value={entrada} onChange={e=>poner(e.target.value)}/></label>
    <p>Entre los cinco valores de λ, selecciona el que menos altera el perfil del cociente sin superar el límite y sin niveles negativos. En caso de empate, prioriza el menor desvío de las metas blandas. Es un filtro de escenarios, no una restricción del modelo.</p>
    <p role="status">{!valido?"Indica un importe no negativo.":candidata?"λ = "+n(candidata.lambda,1)+" · Mayor revisión de "+n(candidata.maximo)+" M€ · Variación de "+n(candidata.rugosidad)+" M€.":"Ningún candidato cumple. Revisa el límite o prueba a congelar los años anteriores."}</p>
    {candidata&&<button className="boton" onClick={()=>elegir(candidata.lambda)}>Aplicar λ recomendado</button>}
  </div>;
}
