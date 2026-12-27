import csv from "./emisiones.js";
import {programa} from "./programa.js";
export const emisiones=csv.trim().split("\n").slice(1).map(l=>{
  const [grupo,...valores]=l.split(",");
  return {grupo,valores:valores.map(Number)};
});
export const replica=programa("INE · CEA, avance 2024 · miles de toneladas de CO2 equivalente",
  csv,"grupo gas recorte precio base ahorro resto impacto valor_millones",
`from itertools import product
filas = [list(map(float, f[1:])) for f in datos]
total = filas[-1][0]
for i,j,r,p in product(range(7),range(5),[5,10,20,30,50],[0,50,100]):
    base = filas[i][j]
    ahorro = base*r/100
    print(i+1,j+1,r,p,base,ahorro,total-ahorro,100*ahorro/total,ahorro*p/1000)`,
`total <- tail(d$total,1)
for (i in seq_len(nrow(d))) for (j in 1:5)
  for (r in c(5,10,20,30,50)) for (p in c(0,50,100)) {
    base <- d[i,j+1]
    ahorro <- base*r/100
    cat(i,j,r,p,base,ahorro,total-ahorro,100*ahorro/total,ahorro*p/1000,"\\n")
  }`);
