import horas from "./datos/horasRamas.js";
import {CNTR,EDICION_INE} from "./datos/coyuntura.js";
import {diccionario} from "./ediciones.js";
export const sectores={a:"Agricultura",be:"Industria",f:"Construcción",servicios:"Servicios"};
const periodo=i=>(2023+Math.floor(i/4))+"T"+(1+i%4);
const codigos=["CNTR8217","CNTR8220","CNTR8226","CNTR8229"];
const rentas=[],tiempo=[];
for(const [j,k] of Object.keys(sectores).entries())for(let i=0;i<12;i++){
  const t=periodo(i),x=CNTR.find(f=>f.periodo===t);
  rentas.push([t,k,x[k],diccionario[k].codigo]);
  tiempo.push([t,k,horas[j][i],codigos[j]]);
}
export const tablasSQL={rentas,tiempo};
export const prueba=[...tiempo,tiempo.at(-1)];
const sumar=f=>f.reduce((s,x)=>s+x[2],0);
export const total=sumar(rentas);
export const exceso=rentas.at(-1)[2];
export function serieSector(k){
  return [2023,2024,2025].map(a=>{
    const filtro=f=>f[0].startsWith(String(a))&&f[1]===k;
    const d=sumar(rentas.filter(filtro)),h=sumar(tiempo.filter(filtro));
    return {a,d,h,valor:1000*d/h};
  });
}
export function escenario(k,cambio){
  const serie=serieSector(k),f=serie[2],nuevo=1000*(f.d+cambio)/f.h;
  return {serie,nuevo,crece:f.valor>serie[0].valor,robusto:Math.sign(nuevo-serie[0].valor)===Math.sign(f.valor-serie[0].valor)};
}
export const duplicados=`SELECT periodo, rama, COUNT(*) AS n
FROM carga_horas
GROUP BY periodo, rama
HAVING COUNT(*) > 1;`;
export const comprobar=`SELECT COUNT(*) AS filas,
       (SELECT SUM(d1) FROM rentas) AS antes,
       SUM(r.d1) AS despues,
       COUNT(*) = (SELECT COUNT(*) FROM rentas)
       AND COUNT(*) = (SELECT COUNT(*) FROM horas)
       AND SUM(r.d1) = (SELECT SUM(d1) FROM rentas) AS conserva
FROM rentas r JOIN horas h USING(periodo, rama);`;
const insertar=filas=>filas.map(([t,k,x,s])=>`('${t}','${k}',${x},'${s}')`).join(",\n");
export const sqlite=`-- INE, CNTR, ${EDICION_INE}. Tablas 67825 y 67827, series ajustadas.
-- D.1 en millones de euros y horas asalariadas en miles. Ejecuta en SQLite.
CREATE TEMP TABLE rentas(periodo TEXT, rama TEXT, d1 INTEGER, serie TEXT, PRIMARY KEY(periodo,rama));
CREATE TEMP TABLE horas(periodo TEXT, rama TEXT, h REAL, serie TEXT, PRIMARY KEY(periodo,rama));
INSERT INTO rentas VALUES ${insertar(rentas)};
INSERT INTO horas VALUES ${insertar(tiempo)};
-- Carga docente con una fila adicional. La tabla de origen queda intacta.
CREATE TEMP TABLE carga_horas AS SELECT * FROM horas;
INSERT INTO carga_horas SELECT * FROM horas WHERE periodo='2025T4' AND rama='servicios';
${duplicados}
-- Verifica que las dos copias coinciden antes de retirar la sobrante.
SELECT * FROM carga_horas WHERE periodo='2025T4' AND rama='servicios';
SELECT COUNT(*), SUM(d1) FROM rentas JOIN carga_horas USING(periodo,rama);
-- Volvemos al origen verificado con clave primaria.
${comprobar}
SELECT substr(periodo,1,4) AS ejercicio,rama,1000.0*SUM(d1)/SUM(h) AS euros_hora
FROM rentas JOIN horas USING(periodo,rama)
GROUP BY ejercicio,rama ORDER BY ejercicio,rama;
`;
