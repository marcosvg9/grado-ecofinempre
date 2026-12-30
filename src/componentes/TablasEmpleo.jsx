import React from "react";

export function Tabla({titulo,cab,filas}){
  return <div className="edTabla" tabIndex={0} role="region" aria-label={titulo}>
    <table><caption>{titulo}</caption><thead><tr>{cab.map(v=><th key={v} scope="col">{v}</th>)}</tr></thead>
    <tbody>{filas.map(([t,...datos])=><tr key={t}><th scope="row">{t}</th>{datos.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table>
  </div>;
}
export function Cifras({items}){
  return <dl className="edCifras" aria-live="polite">{items.map(([t,v])=><div key={t}><dt>{t}</dt><dd>{v}</dd></div>)}</dl>;
}
