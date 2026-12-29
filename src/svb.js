// SVB Financial Group. Form 10-K 2022, estados consolidados y nota de valores.
// Millones de USD. Importes de cierre salvo las partidas de resultados.
export const balanceSVB=[
 ["Efectivo y equivalentes",14586,13803],
 ["Disponibles para la venta (AFS)",27221,26069],
 ["Mantenidos hasta vencimiento (HTM)",98195,91321],
 ["Otros valores de inversión",2543,2664],
 ["Préstamos netos",65854,73614],
 ["Resto de activos por diferencia",2909,4322],
 ["Activo total",211308,211793],
 ["Depósitos sin remunerar",125851,80753],
 ["Depósitos remunerados",63352,92356],
 ["Financiación a corto plazo",71,13565],
 ["Deuda a largo plazo",2570,5370],
 ["Arrendamientos y otros pasivos",2855,3454],
 ["Pasivo total",194699,195498],
 ["Patrimonio total con minoritarios",16609,16295]
];
export const resultadosSVB=[
 ["Intereses cobrados o devengados",3289,5673],["Gastos por intereses",110,1188],
 ["Margen de intereses",3179,4485],["Provisión por pérdidas de crédito",123,420],
 ["Otros ingresos netos",2738,1728],["Gastos distintos de intereses",3070,3621],
 ["Resultado antes de impuestos",2724,2172],["Impuestos",651,563],
 ["Resultado consolidado",2073,1609],["Atribuible a ordinarias",1770,1509]
];
export const carterasSVB=[
 ["AFS · coste",27370,28602],["AFS · valor razonable",27221,26069],
 ["HTM · valor neto en libros",98195,91321],["HTM · valor razonable",97227,76169]
];
export const escenariosSVB={
 "Salida moderada":[10,5,3000,0,10,1],
 "Retirada rápida":[25,20,3000,60,10,2],
 "Acceso inmediato":[25,20,3000,60,10,1],
 "Retirada extrema":[25,55,3000,100,10,1]
};
export function tensionSVB([primero,segundo,reserva,elegible,recorte,dia]){
 const depositos=balanceSVB[7][2]+balanceSVB[8][2];
 const caja=balanceSVB[0][2]-reserva;
 const venta=balanceSVB[1][2];
 const credito=carterasSVB[3][2]*elegible/100*(1-recorte/100);
 const salidas=[primero,primero+segundo].map(p=>depositos*p/100);
 const saldos=salidas.map((v,i)=>caja+venta+(dia<=i+1?credito:0)-v);
 const faltante=Math.max(0,...saldos.map(x=>-x));
 return {depositos,caja,venta,credito,salidas,saldos,faltante};
}
