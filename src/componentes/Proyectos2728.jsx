import React,{useState} from "react";
import {comparar,superficies,salarios,porcentajes,plazos,choques,criticos,intervalo} from "../avanzado/calculos2728.js";
const num=(x,d=2)=>x.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d});
const signo=(x,d=2)=>(x>0?"+":"")+num(x,d);
const incentivo=v=>v==="total"?"Muestra conjunta":v+" %";
function Campo({titulo,valor,cambiar,opciones}){
  return <label>{titulo}<select value={valor} onChange={e=>cambiar(+e.target.value)}>
    {opciones.map(x=><option key={x} value={x}>{x}</option>)}
  </select></label>;
}

export function EnsayoAhorro({ensayo}){
  const [panel,elegir]=useState("A");
  const [grupo,cambiar]=useState("total");
  const [nivel,fijar]=useState(95);
  const filas=ensayo.filter(f=>f.panel===panel);
  const fila=filas.find(f=>f.complemento===grupo);
  const {automatica,inf,sup}=intervalo(fila,nivel);
  const dinero=panel==="C",unidad=dinero?"AFN":"%",dif=dinero?"AFN":"pp";
  const rangos=filas.map(f=>intervalo(f,nivel));
  const minimo=Math.min(0,...rangos.map(x=>x.inf)),maximo=Math.max(...rangos.map(x=>x.sup));
  const posicion=v=>100*(v-minimo)/(maximo-minimo)+"%";
  return <div className="seminario previsionPIB proyectoAplicado">
    <label>Resultado del ensayo<select value={panel} onChange={e=>elegir(e.target.value)}>
      <option value="A">Participación en el plan</option>
      <option value="B">Aportación sobre el salario</option>
      <option value="C">Saldo aportado neto de retiradas</option>
    </select></label>
    <div className="controlesProyecto">
      <label>Complemento empresarial<select value={grupo} onChange={e=>cambiar(e.target.value)}>
        {filas.map(f=><option key={f.complemento} value={f.complemento}>{incentivo(f.complemento)}</option>)}
      </select></label>
      <Campo titulo="Confianza (%)" valor={nivel} cambiar={fijar} opciones={Object.keys(criticos)}/>
    </div>
    <div role="status" className="saldoProyecto">
      <div>{dinero?"15 de julio":"28 de febrero"} de 2015 · {fila.n} observaciones</div>
      <b>Efecto estimado · {signo(fila.efecto)} {dif}</b>
      <div>Intervalo al {nivel} % · de {num(inf)} a {num(sup)} {dif}</div>
      <div>{inf<=0?"El intervalo incluye el cero.":"El intervalo queda por encima de cero."}</div>
    </div>
    <div className="tablaCaja"><table className="tabla">
      <caption>Medias según la aportación inicial asignada</caption>
      <thead><tr><th>Inicio al 0 %</th><th>Inicio al 5 %</th><th>Error del efecto</th></tr></thead>
      <tbody><tr><td>{num(fila.base)} {unidad}</td><td>{num(automatica)} {unidad}</td><td>{num(fila.error)} {dif}</td></tr></tbody>
    </table></div>
    <figure className="bandasEnsayo">
      <figcaption>Efecto del valor predeterminado según el complemento ({dif})</figcaption>
      {filas.map((f,i)=>{
        const {inf:a,sup:b}=rangos[i];
        return <div key={f.complemento} data-elegido={grupo===f.complemento}>
          <div className="detalleBanda"><span>{incentivo(f.complemento)}</span><span>{num(a)} a {num(b)}</span></div>
          <div className="rielEnsayo" aria-hidden="true">
            <i style={{left:posicion(0)}}/><b style={{left:posicion(a),right:posicion(maximo-b+minimo)}}/>
            <em style={{left:posicion(f.efecto)}}/>
          </div>
        </div>;
      })}
      <small>Círculo · efecto estimado. Segmento · intervalo. Marca vertical · cero. La muestra conjunta incluye los tres grupos.</small>
    </figure>
  </div>;
}

export function AccesoVivienda({territorios}){
  const [id,elegir]=useState("ES");
  const [m,metros]=useState(80),[s,sueldos]=useState(2),[p,financiar]=useState(80);
  const [t,plazo]=useState(25),[c,estres]=useState(0);
  const f=territorios.find(x=>x.id===id);
  const {antes:a,despues:b,cambio,aportes}=comparar(f,m,s,p,t,c);
  const lista=territorios.filter(x=>x.id!=="ES").map(x=>({...x,...comparar(x,m,s,p,t,c)}))
    .sort((a,b)=>b.despues.esfuerzo-a.despues.esfuerzo);
  return <div className="seminario previsionPIB proyectoAplicado">
    <div className="controlesProyecto">
      <label>Territorio<select value={id} onChange={e=>elegir(e.target.value)}>
        {territorios.map(x=><option key={x.id} value={x.id}>{x.nombre}</option>)}
      </select></label>
      <Campo titulo="Superficie (m²)" valor={m} cambiar={metros} opciones={superficies}/>
      <Campo titulo="Salarios medios" valor={s} cambiar={sueldos} opciones={salarios}/>
      <Campo titulo="Financiación (%)" valor={p} cambiar={financiar} opciones={porcentajes}/>
      <Campo titulo="Plazo (años)" valor={t} cambiar={plazo} opciones={plazos}/>
      <Campo titulo="Subida adicional en 2025 (pp)" valor={c} cambiar={estres} opciones={choques}/>
    </div>
    <div role="status" className="saldoProyecto">
      <div>{f.nombre} · {c?"Simulación con subida de tipo":"Tipos iniciales observados"}</div>
      <b>{num(b.cuota)} € al mes · {num(b.esfuerzo)} % del salario bruto conjunto</b>
      <div>Esfuerzo frente a 2024 · {signo(cambio,3)} pp</div>
    </div>
    <div className="tablaCaja"><table className="tabla">
      <caption>Datos y resultados · {f.id}</caption>
      <thead><tr><th>Concepto</th><th>2024</th><th>{c?"2025 sim.":"2025"}</th></tr></thead>
      <tbody>{[
        ["Precio por m² (€)",f.datos[0],f.datos[3],0],["Salario mensual individual (€)",f.datos[1],f.datos[4]],
        ["Tipo inicial (%)",f.datos[2],f.datos[5]],...(c?[["Tipo aplicado (%)",a.tipo,b.tipo]]:[]),
        ["Vivienda (€)",a.valor,b.valor,0],["Entrada (€)",a.entrada,b.entrada,0],
        ["Cuota (€)",a.cuota,b.cuota],["Esfuerzo (%)",a.esfuerzo,b.esfuerzo],["Años de salario",a.anualidades,b.anualidades]
      ].map(([label,v,w,d])=><tr key={label}><th>{label}</th><td>{num(v,d)}</td><td>{num(w,d)}</td></tr>)}</tbody>
    </table></div>
    <p>Aportaciones al cambio de esfuerzo en puntos porcentuales</p>
    {aportes.map((v,i)=><div className="filaEsfuerzo" key={i}>
      <span>{["Precio","Salario","Tipo"][i]}</span>
      <span className="barraEsfuerzo" aria-hidden="true"><i style={{[v<0?"right":"left"]:"50%",
        width:48*Math.abs(v)/Math.max(.001,...aportes.map(Math.abs))+"%",background:v<0?"var(--acento)":"var(--alerta)"}}/></span>
      <b>{signo(v,3)}</b></div>)}
    <small>La izquierda indica una reducción. Los cálculos conservan toda la precisión hasta el resultado final.</small>
    <details><summary>Comparar las 17 comunidades con estos supuestos</summary>
      <div className="tablaCaja"><table className="tabla">
        <caption>Porcentaje del salario bruto conjunto destinado a la cuota</caption>
        <thead><tr><th>Comunidad</th><th>2024</th><th>{c?"2025 sim.":"2025"}</th><th>Δ pp</th></tr></thead>
        <tbody>{lista.map(x=><tr key={x.id}><th>{x.nombre}</th><td>{num(x.antes.esfuerzo)}</td><td>{num(x.despues.esfuerzo)}</td><td>{signo(x.cambio)}</td></tr>)}</tbody>
      </table></div>
    </details>
  </div>;
}
