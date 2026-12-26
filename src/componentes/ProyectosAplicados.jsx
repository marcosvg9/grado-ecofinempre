import React, {useState} from "react";
const numero=(x,d=3)=>x.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d});

export function Viajeros({validacion,prueba}){
  const [k,elegir]=useState(null);
  const [mes,cambiar]=useState(0);
  const f=prueba.filas[mes];
  const abierto=k===prueba.k;
  return <div className="seminario previsionPIB proyectoAplicado">
    <p>Validación · 1957–1958. Elige el número de vecinos con menor MAE en miles.</p>
    <div className="accionesTaller">{validacion.map(v=>
      <button key={v.k} type="button" className="botonMini" aria-pressed={k===v.k}
        disabled={abierto} onClick={()=>elegir(v.k)}>{v.k} vecinos · {numero(v.mae)}</button>)}</div>
    <div role="status">{abierto ? <p>Regla fijada en {k} vecinos. En 1959–1960 el MAE es <b>{numero(prueba.mae)}</b> frente a {numero(prueba.referencia)} miles de la referencia estacional.</p> :
      k!==null && <p>Otra opción tiene un error medio menor. Compara los cuatro valores.</p>}</div>
    {abierto && <>
      <label>Auditar mes de prueba
        <select value={mes} onChange={e=>cambiar(+e.target.value)}>
          {prueba.filas.map((v,i)=><option key={v.mes} value={i}>{v.mes}</option>)}
        </select>
      </label>
      <div aria-live="polite">
        <p>Observado · <b>{f.y}</b> miles de pasajeros</p>
        <div className="tablaCaja"><table className="tabla">
          <thead><tr><th>Método</th><th>Previsión</th><th>Error</th></tr></thead>
          <tbody>{[["Estacional",f.base],["Vecinos",f.pronostico]].map(([m,p])=>
            <tr key={m}><th>{m}</th><td>{numero(p)}</td><td>{numero(f.y-p)}</td></tr>)}</tbody>
        </table></div>
        <p>Vecinos por proximidad · {f.vecinos.join(" · ")}</p>
      </div>
      <details><summary>Comparar los 24 errores absolutos</summary>
        <div className="tablaCaja"><table className="tabla"><thead><tr><th>Mes</th><th>Estacional</th><th>Vecinos</th></tr></thead>
          <tbody>{prueba.filas.map(v=><tr key={v.mes}><th>{v.mes}</th>
            <td>{numero(Math.abs(v.y-v.base))}</td><td>{numero(Math.abs(v.y-v.pronostico))}</td></tr>)}</tbody>
        </table></div>
      </details>
    </>}
  </div>;
}

export function PedidoInterior({productos}){
  const [id,elegir]=useState("20");
  const [pedido,ajustar]=useState(10);
  const p=productos.find(x=>x.id===id);
  const mayores=productos.map((x,i)=>({nombre:x.nombre,valor:pedido*(p.total[i]-Number(x===p))}))
    .filter(x=>x.valor>1e-10).sort((a,b)=>b.valor-a.valor).slice(0,5);
  return <div className="seminario previsionPIB proyectoAplicado">
    <label>Producto nacional
      <select value={id} onChange={e=>elegir(e.target.value)}>
        {productos.map(x=><option value={x.id} key={x.id}>{x.id} · {x.nombre}</option>)}
      </select>
    </label>
    <label>Pedido en millones de euros
      <select value={pedido} onChange={e=>ajustar(+e.target.value)}>
        {[1,5,10,25,50,100].map(n=><option key={n}>{n}</option>)}
      </select>
    </label>
    <div role="status"><p><b>{p.nombre}</b> · Multiplicador calculado {numero(p.efectos[0][1],6)} · INE {numero(p.control,6)}</p></div>
    <div className="tablaCaja"><table className="tabla">
      <caption>Millones de euros salvo empleo en ETC</caption>
      <thead><tr><th>Magnitud</th><th>Directo</th><th>Indirecto</th><th>Total</th></tr></thead>
      <tbody>{p.efectos.map(([d,t],i)=><tr key={i}>
        <th>{["Producción","VAB","Remuneración","Empleo"][i]}</th>
        {[d,t-d,t].map((x,j)=><td key={j}>{numero(pedido*x,i===3?2:3)}</td>)}</tr>)}</tbody>
    </table></div>
    <details><summary>Principales proveedores indirectos en millones</summary>
      {mayores.length ? <ol>{mayores.map(x=><li key={x.nombre}>{x.nombre} · <b>{numero(x.valor)}</b></li>)}</ol> :
        <p>Esta rama no requiere insumos interiores en la tabla.</p>}
    </details>
    <small>Los totales se calculan antes del redondeo. Los ETC miden volumen de trabajo anual.</small>
  </div>;
}
