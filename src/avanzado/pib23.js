// Primeras tasas publicadas por el INE, con la precisión de las notas.
// Cada fila conserva los tres días de publicación. Ver enlaces() para auditar el corte.
export const csv=`periodo,fecha_ipi,ipi,fecha_avance,avance,fecha_posterior,posterior
2024T1,2024-04-05,0.7,2024-04-30,0.7,2024-06-25,0.8
2024T2,2024-07-05,-0.1,2024-07-30,0.8,2024-09-27,0.8
2024T3,2024-10-04,-0.1,2024-10-30,0.8,2024-12-23,0.8
2024T4,2025-01-10,-0.8,2025-01-29,0.8,2025-03-26,0.8
2025T1,2025-04-04,0.7,2025-04-29,0.6,2025-06-25,0.6
2025T2,2025-07-04,0.6,2025-07-29,0.7,2025-09-26,0.8
2025T3,2025-10-06,-0.1,2025-10-29,0.6,2025-12-23,0.6
2025T4,2026-01-09,1.0,2026-01-30,0.8,2026-03-26,0.8
2026T1,2026-04-09,-0.1,2026-04-30,0.6,2026-06-25,0.6
2026T2,2026-07-03,1.2,2026-07-30,0.7,2026-09-25,0.7
2026T3,2026-10-06,-0.7,2026-10-30,0.6,2026-12-23,0.7`;
export const datos=csv.split("\n").slice(1).map(l=>{
  const [periodo,fechaIPI,x,fechaAvance,y,fechaPosterior,z]=l.split(",");
  return {periodo,fechaIPI,ipi:+x,fechaAvance,avance:+y,fechaPosterior,posterior:+z};
});
export function enlaces(periodo){
  const y=periodo.slice(2,4), t=periodo.slice(-1), mes=String(+t*3-1).padStart(2,"0");
  const url="https://www.ine.es/dyngs/Prensa/";
  return [url+"IPI"+mes+y+".htm",url+"avCNTR"+t+"T"+y+".htm",url+"CNTR"+t+"T"+y+".htm"];
}
const media=a=>a.reduce((s,x)=>s+x,0)/a.length;
export function prever(serie,{fechaIPI,ipi}){
  const muestra=serie.filter(f=>f.fechaAvance<fechaIPI && f.fechaIPI<fechaIPI);
  if(muestra.length<4)throw Error("Se necesitan cuatro avances anteriores");
  const x=media(muestra.map(f=>f.ipi)), base=media(muestra.map(f=>f.avance));
  const varX=media(muestra.map(f=>(f.ipi-x)**2));
  if(!varX) throw Error("El indicador no tiene variación");
  const pendiente=media(muestra.map(f=>(f.ipi-x)*(f.avance-base)))/varX;
  const industrial=base+pendiente*(ipi-x);
  return {n:muestra.length,pendiente,base,industrial,combinada:(base+industrial)/2};
}
export const origenes=datos.slice(4).map(f=>({...f,...prever(datos,f)}));
export const metodos=[["base","Media histórica"],["industrial","Regresión con IPI"],["combinada","Promedio de ambas"]];
export function evaluar(filas,modelo,objetivo){
  const errores=filas.map(f=>f[objetivo]-f[modelo]);
  return [media(errores),media(errores.map(Math.abs)),Math.sqrt(media(errores.map(x=>x*x)))];
}
