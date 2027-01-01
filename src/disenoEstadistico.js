export const validaRobustez=s=>typeof s==="string"&&/^(80|90|95)\|[012]\|(50|100|150|200)\|(127|2027|73)$/.test(s);
export const paneles=[
  ["Actividad y tipos · EE. UU.",["Paro (%)","Producción industrial (índice)","Tipo efectivo (%)"]],
  ["Curva del Tesoro · EE. UU.",["Bono a 10 años (%)","Bono a 2 años (%)","Letra a 3 meses (%)"]],
  ["PIB por habitante · España",["Andalucía","Cataluña","Madrid"]]
];
export const transformaciones=["Nivel","Diferencia","Logaritmo natural","100 × diferencia de log"];
export const periodos=d=>d===2?"años":"meses";
export const retardos=d=>d===2?[1,2,3]:[1,3,12];
export const cortes=d=>d===2?[5,8,10]:[12,36,60];
export const otros=y=>[0,1,2].filter(j=>j!==y);
export function camposMesa([d,y]){
 const nombres=paneles[d][1], [a,b]=otros(y).map(i=>nombres[i]);
 return [
  ["Datos",paneles.map(p=>p[0])],["Variable dependiente",nombres],
  ["Transformación de Y",transformaciones],["Transformación de las X externas",transformaciones],
  ["Explicativas externas",["Ninguna",a,b,a+" y "+b]],
  ["Retardo de las X",retardos(d).map(n=>n+" "+(n===1?(d===2?"año":"mes"):periodos(d)))],
  ["Dinámica propia",["Sin retardo de Y","Con Y del periodo anterior"]],
  ["Reserva final",cortes(d).map(n=>n+" "+periodos(d))]
 ];
}
export const mesa={titulo:"Mesa de análisis estadístico",tipo:"Investigación libre · Mínimos cuadrados",muestra:"Tres bases públicas",
 texto:"Elige qué quieres prever. Compara 20 ecuaciones. Evalúa la predicción en datos reservados y mide la incertidumbre con bootstrap y Monte Carlo.",
 base:[0,0,1,3,1,0,1,1]};
mesa.campos=camposMesa(mesa.base);
export const comparables=(a,b)=>[0,1,2,7].every(i=>a[i]===b[i]);
export function ecuacion(c){
 const [d,y,ty,tx,mask,l,ar]=c,n=paneles[d][1];
 const etiqueta=(t,j,h)=>["","Δ ","ln ","100 Δln "][t]+n[j]+(h?" (t−"+h+")":"");
 const x=otros(y).flatMap((j,k)=>mask&(1<<k)?[etiqueta(tx,j,retardos(d)[l])]:[]);
 return [etiqueta(ty,y,0),"Constante",...ar?[etiqueta(ty,y,1)]:[],...x];
}
