import React,{useState} from "react";
import {gases,precios,recortes,reducir,hipotesis,proyectar,periodosCN,variables,revisar} from "../avanzado/calculos2931.js";
const num=(x,d=2)=>x.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d});
const signo=(x,d=2)=>(x>0?"+":"")+num(x,d);
function Selector({titulo,estado,opciones}){
  const [indice,fijar]=estado;
  return <label>{titulo}<select value={indice} onChange={e=>fijar(+e.target.value)}>
    {opciones.map((op,i)=><option key={i} value={i}>{op}</option>)}
  </select></label>;
}
function Tabla({titulo,campos,filas}){
  return <div className="tablaCaja"><table className="tabla">
    <caption>{titulo}</caption>
    <thead><tr>{campos.map(c=><th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{filas.map(([nombre,...v])=><tr key={nombre}><th scope="row">{nombre}</th>
      {v.map((c,i)=><td key={i}>{c}</td>)}</tr>)}</tbody>
  </table></div>;
}
export function CuentaGEI({filas}){
  const grupo=useState(1),gas=useState(2),tasa=useState(2),precio=useState(1);
  const i=grupo[0],j=gas[0],r=recortes[tasa[0]],p=precios[precio[0]];
  const x=reducir(filas,i,j,r,p);
  return <div className="seminario previsionPIB proyectoAplicado">
    <div className="controlesProyecto">
      <Selector titulo="Rama o agregado" estado={grupo} opciones={filas.map(f=>f.grupo)}/>
      <Selector titulo="Gas o conjunto" estado={gas} opciones={gases}/>
      <Selector titulo="Reducción (%)" estado={tasa} opciones={recortes}/>
      <Selector titulo="Valor supuesto (€/t CO₂e)" estado={precio} opciones={precios}/>
    </div>
    <div className="saldoProyecto" role="status">
      <div>{filas[i].grupo} · {gases[j]} · base de {num(x.base,1)} kt CO₂e</div>
      <b>{num(x.ahorro)} kt evitadas · {num(x.impacto,3)} % del total nacional</b>
      <div>Emisiones nacionales resultantes · {num(x.resto,2)} kt CO₂e</div>
      <div>Valor hipotético · {num(x.valor)} millones de euros</div>
    </div>
    <Tabla titulo={gases[j]+" · recorte del "+r+" % en cada grupo por separado"} campos={["Grupo","Base (kt)","Evitadas (kt)","% país"]}
      filas={filas.map((f,k)=>{
        const a=reducir(filas,k,j,r,p);
        return [f.grupo,num(a.base,1),num(a.ahorro),num(a.impacto,3)];
      })}/>
    <small>El total ya incluye las ramas y los hogares. Una kilotonelada (kt) son mil toneladas. El valor supuesto permite comparar escenarios.</small>
  </div>;
}
export function EscenariosINE({filas}){
  const fecha=useState(filas.length-2),esc=useState(5);
  const i=fecha[0]+1,j=esc[0],x=proyectar(filas,i,j),anno=filas[i].anno;
  const curva=filas.slice(0,i+1),series=[...new Set([0,j])];
  const puntos=series.flatMap(k=>curva.map(f=>f.valores[k]/1e6));
  const min=Math.floor(Math.min(...puntos)),max=Math.ceil(Math.max(...puntos));
  return <div className="seminario previsionPIB proyectoAplicado">
    <div className="controlesProyecto">
      <Selector titulo="Año de comparación" estado={fecha} opciones={filas.slice(1).map(f=>f.anno)}/>
      <Selector titulo="Escenario del INE" estado={esc} opciones={hipotesis}/>
    </div>
    <div role="status" className="saldoProyecto">
      <b>{num(x.poblacion,0)} habitantes en {anno}</b>
      <div>Frente al central · {signo(x.brecha,0)} personas ({signo(x.porcentaje)} %)</div>
      <div>Crecimiento anual compuesto desde 2024 · {signo(x.crecimiento,3)} %</div>
    </div>
    <figure className="trayectoriaINE">
      <figcaption>Población en millones · central en trazo discontinuo{j?" y escenario elegido en continuo":""}</figcaption>
      <svg viewBox="0 0 340 164" role="img" aria-label={"Trayectoria entre 2024 y "+anno+" en una escala de "+min+" a "+max+" millones"}>
        {[min,max].map(y=><g key={y}><text x="0" y={y===min?140:15}>{y}</text><path d={"M28 "+(y===min?136:11)+"h303"} stroke="currentColor" opacity=".3"/></g>)}
        {[...series].reverse().map(k=><polyline key={k} stroke={k?"var(--acento)":"var(--alerta)"} fill="none" strokeWidth="2.6"
          strokeDasharray={k?undefined:"5 4"} points={curva.map((f,n)=>[28+303*n/i,136-125*(f.valores[k]/1e6-min)/(max-min)].join(",")).join(" ")}/>)}
        <text x="28" y="160">2024</text><text x="331" y="160" textAnchor="end">{anno}</text>
      </svg>
    </figure>
    <Tabla titulo={"Comparación a 1 de enero de "+anno} campos={["Escenario","Habitantes","Brecha"]}
      filas={hipotesis.map((h,k)=>[h,num(filas[i].valores[k],0),signo(filas[i].valores[k]-filas[i].valores[0],0)])}/>
    <p>Interacción de ambas hipótesis frente a la suma de efectos separados en {anno}</p>
    <b>Altas · {signo(x.alta,0)} personas<br/>Bajas · {signo(x.baja,0)} personas</b>
    <small>La escala del gráfico se adapta al periodo y al escenario. Las interacciones comparan siempre las cuatro trayectorias pertinentes.</small>
  </div>;
}
export function RevisionCNTR({filas}){
  const variable=useState(0),periodo=useState(0);
  const j=variable[0],x=revisar(filas,j,periodo[0]);
  return <div className="seminario previsionPIB proyectoAplicado">
    <div className="controlesProyecto">
      <Selector titulo="Magnitud de la CNTR" estado={variable} opciones={variables}/>
      <Selector titulo="Trimestres de referencia" estado={periodo} opciones={periodosCN}/>
    </div>
    <div className="saldoProyecto" role="status">
      <b>Revisión media · {signo(x.rm,4)} pp</b>
      <div>Media absoluta · {num(x.ram,4)} pp</div>
      <div>Raíz del error cuadrático medio · {num(x.recm,4)} pp</div>
      <div>{x.suben} al alza · {x.bajan} a la baja · {x.datos.length-x.suben-x.bajan} sin cambio visible</div>
    </div>
    <Tabla titulo={variables[j]+" · tasas interanuales ajustadas"} campos={["Periodo","Avance (%)","Segunda (%)","Δ (pp)"]}
      filas={x.datos.map(f=>[f.trimestre,num(f.a,j===2?3:1),num(f.b,j===2?3:1),signo(f.cambio,j===2?3:1)])}/>
    <small>Las tasas originales se publicaron con un decimal. La productividad se deriva de las cifras redondeadas. Los decimales adicionales permiten seguir los cálculos.</small>
    <details><summary>Consultar las dos notas del INE de cada trimestre</summary>
      {x.datos.map(({trimestre:t})=><p key={t}>{t} · <a href={"https://www.ine.es/dyngs/Prensa/avCNTR"+t+".htm"}>Avance</a> · <a href={"https://www.ine.es/dyngs/Prensa/CNTR"+t+".htm"}>Segunda publicación</a></p>)}
    </details>
  </div>;
}
