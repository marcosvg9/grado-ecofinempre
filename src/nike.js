// Millones de USD salvo BPA. NIKE 10-K 2025, items 7 y 8.
export const cuentas=[
 ["Ingresos",51362,46309],["Coste de ventas",28475,26519],["Beneficio bruto",22887,19790],
 ["Creación de demanda",4285,4689],["Gastos generales operativos",12291,11399],
 ["Intereses netos a favor",161,107],["Otros ingresos netos",228,76],["Impuestos",1000,666],
 ["Beneficio neto",5700,3219],["BPA diluido (USD)",3.73,2.16],
 ["Inventario final",7519,7489],["Caja operativa",7429,3698],["Inversión material",812,430],
 ["Dividendos pagados",2169,2300],["Recompras",4250,2985]
];
export const escenarios={
 Prudente:[-2,42,36,22,2,10,1],
 Central:[3,44,34,20,2,9,2],
 Favorable:[6,46,33,20,2.5,8,2.5]
};
export function valorar(param){
 const [crece,margen,gastos,tasa,inversion,w,g]=param.map(x=>x/100);
 if(w<=g)throw RangeError("El coste de capital debe superar el crecimiento perpetuo.");
 const ventas0=cuentas[0][2];
 const filas=Array.from({length:5},(_,i)=>{
   const ventas=ventas0*(1+crece)**(i+1);
   const operativo=ventas*(margen-gastos);
   const neto=operativo*(1-tasa);
   const flujo=neto-ventas*inversion;
   return {ventas,operativo,neto,flujo,actual:flujo/(1+w)**(i+1)};
 });
 const terminal=filas[4].flujo*(1+g)/(w-g);
 const residual=terminal/(1+w)**5;
 const explicito=filas.reduce((s,f)=>s+f.actual,0);
 const negocio=explicito+residual;
 const capital=negocio+7464+1687-7961-5;
 return {filas,terminal,residual,explicito,negocio,capital,accion:capital/(290+1186)};
}
