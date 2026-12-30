import {cortes} from "./ediciones.js";
import {bruta} from "./datos/ajustes.js";
import {diagnostico} from "./diagnosticoCNTR.js";
import {estacional,calendarios} from "./ajuste.js";
import {programa} from "./avanzado/programa.js";
const tasa=(b,a)=>100*(b/a-1);
const cierre=c=>{
  const [base,actual]=[c.datos.at(-5),c.datos.at(-1)];
  const d1=actual.d11+actual.d12;
  return {fecha:c.fecha,base,actual,d1,masa:tasa(d1,base.d1),puestos:tasa(actual.etcAsa,base.etcAsa),
    media:tasa(d1/actual.etcAsa,base.d1/base.etcAsa),horas:tasa(actual.horas,base.horas)};
};
export const [avance,segunda]=cortes.map(cierre);
export const revision=segunda.masa-avance.masa;
export const salarios=segunda.actual.d11-avance.actual.d11;
export const cotizaciones=segunda.actual.d12-avance.actual.d12;
export const entradas=[-5,-2,-1,-1].map(i=>[i===-5?"2025T3":i===-2?"2026T2":"2026T3",bruta.at(i)]);
export const modelos=Array.from({length:6},(_,m)=>{
  const cal=m%3,auto=Math.floor(m/3),d=diagnostico(cal,auto,26);
  return {nombre:calendarios[cal]+" · "+(auto?"con":"sin")+" detección de atípicos",p:d.p,mar:estacional(cal,auto,4).resumen[1],
    nivel:d.sa.at(-1),horas:tasa(d.sa.at(-1),d.sa.at(-5))};
});
const valor=s=>Number(s.replace(",",".").replace("−","-"));
export function evaluar(x){
  return [x.duplicado==="retirar",valor(x.d1)===avance.d1,Math.abs(valor(x.tasa)-avance.masa)<=.005001,
    Math.abs(valor(x.revision)-revision)<=.005001,x.causa==="salarios"];
}
export function replicaProduccion(){
  const csv=["fecha,d11,d12,base_d1,etc_asa,base_etc_asa,horas,base_horas",...[avance,segunda].map(({fecha,base,actual:a})=>
    [fecha,a.d11,a.d12,base.d1,a.etcAsa,base.etcAsa,a.horas,base.horas].join(","))].join("\n");
  return programa("INE · CNTR 2026T3. Millones de euros, miles de puestos y miles de horas. Interanual ajustada.",
    csv,"D1 tasa_D1 tasa_ETC_asalariados tasa_D1_por_ETC_asalariado tasa_horas (avance y segunda) revision_pp variacion_D11 variacion_D12",
`filas = [list(map(float,f[1:])) for f in datos]
def cierre(f):
    sueldos, cotiz, base, n, n0, h, h0 = f
    total = sueldos + cotiz
    return [total, 100*(total/base-1), 100*(n/n0-1), 100*(total*n0/(base*n)-1), 100*(h/h0-1)]
a,b = map(cierre,filas)
print(*a,*b,b[1]-a[1],filas[1][0]-filas[0][0],filas[1][1]-filas[0][1])`,
`total <- d$d11+d$d12
masa <- total/d$base_d1
empleo <- d$etc_asa/d$base_etc_asa
horas <- d$horas/d$base_horas
m <- cbind(total,100*(masa-1),100*(empleo-1),100*(masa/empleo-1),100*(horas-1))
cat(t(m),diff(m[,2]),diff(d$d11),diff(d$d12),"\\n")`);
}
