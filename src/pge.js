import {ley,gastos,ingresos,politicas} from "./datos/pge.js";

const cabecera=["Inicial","Modificación","Definitivo","Comprometido","Obligaciones netas","Pagos","Pendiente","Remanente"];
export const tablas={
 ley:["Ley · art. 2.Uno",["Política","Créditos I–VIII"],ley],
 politicas:["Cuenta General · p. 22",["Política",...cabecera],politicas],
 gastos:["Cuenta General · p. 23",["Gasto",...cabecera],gastos],
 ingresos:["Cuenta General · p. 24",["Ingreso","Inicial","Modificación","Definitiva","Brutos","Anulados","Cancelados","Derechos netos","Recaudación neta","Pendiente","Desviación publicada"],ingresos]
};
export function csvPGE(clave){
 const [,cols,filas]=tablas[clave];
 const registros=filas.map(([nombre,...v])=>[nombre,...v.map(x=>x.toFixed(2).replace(".",","))]);
 return "\ufeff"+[cols,...registros].map(r=>r.join(";")).join("\r\n");
}
// Los importes de las cuatro tablas se suman en céntimos antes de mostrarlos en millones.
export function suma(filas,i){
 return filas.reduce((s,f)=>s+Math.round(f[i]*100),0)/100;
}
export const balances=[
 ["Corrientes · I–V",0,5],["Capital · VI–VII",5,7],["No financiero · I–VII",0,7],
 ["Activos · VIII",7,8],["Pasivos · IX",8,9],["Financiero · VIII–IX",7,9],["Total · I–IX",0,9]
].map(([nombre,a,b])=>{
 const d=suma(ingresos.slice(a,b),7),o=suma(gastos.slice(a,b),5);
 return [nombre,d,o,Math.round((d-o)*100)/100];
});
// Cuenta General, p. 222, millones de euros.
export const ajustes=[
 ["Permutas financieras",0],["Devengo de intereses",-1534],["FONPRODE y FIEM",-15],
 ["Otros fondos sin personalidad jurídica",2311],["Otras operaciones fuera del presupuesto anual",708],
 ["Desfase de impuestos",1748],["Devoluciones tributarias",1646],["Aportaciones financieras reclasificadas",-2894],
 ["Recaudación efectiva",-4381],["Cobertura de riesgos de internacionalización",196],
 ["Operaciones de la SEPI",-362],["Entregas de armamento",1763],["Financiación autonómica y local",-1462],
 ["Acuñación de moneda",-9],["Resto de ajustes",8403]
];
export const sectores=[["Administración central",-30270],["Administración regional",-13726],["Administración local",-300],["Fondos de la Seguridad Social",-8373]];
// España, Eurostat, 22 de octubre de 2024. Año, PIB, saldo y deuda en M€.
export const serie=[[2020,1129214,-111897,1346916],[2021,1235474,-82174,1429404],[2022,1373629,-63105,1504105],[2023,1498324,-52669,1575374]];
export function simularFiscal([ingreso,gasto,crecimiento,otros]){
 const [,base,inicial,stock]=serie.at(-1);
 const pib=base*(1+crecimiento/100),saldo=inicial+ingreso-gasto,deuda=stock-saldo+otros;
 return {pib,saldo,deuda,ratioSaldo:100*saldo/pib,ratioDeuda:100*deuda/pib};
}
