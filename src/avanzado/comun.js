import fuentes from "./recursos.js";

export const media=x=>x.reduce((s,v)=>s+v,0)/x.length;
export const suma=x=>x.reduce((s,v)=>s+v,0);
export const fmt=(n,d=2)=>n.toLocaleString("es-ES",{minimumFractionDigits:d,maximumFractionDigits:d});
export const obs=id=>fuentes[id].csv.trim().split("\n").slice(1).map(l=>l.split(","));
export const documentacion=nombre=>"https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/"+nombre+".html";
export const intervalos=(desde,hasta,paso=1)=>Array.from({length:Math.floor((hasta-desde)/paso)+1},(_,i)=>desde+i*paso);
export const control=(nombre,variable,defecto,valores,etiqueta=String)=>({nombre,variable,defecto,valores,etiqueta});
