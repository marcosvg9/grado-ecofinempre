import csv from "./proyecciones.js";
import {programa} from "./programa.js";
export const proyecciones=csv.trim().split("\n").slice(1).map(l=>{
  const [anno,...valores]=l.split(",").map(Number);
  return {anno,valores};
});
export const replica=programa("INE · Proyecciones de Población 2024-2074 · habitantes a 1 de enero",
  csv,"anno escenario poblacion brecha porcentaje tasa_anual interaccion_alta interaccion_baja",
`filas = [list(map(int,f)) for f in datos]
for anno,*v in filas[1:]:
    for j,p in enumerate(v):
        brecha = p-v[0]
        tasa = 100*((p/filas[0][j+1])**(1/(anno-filas[0][0]))-1)
        print(anno,j+1,p,brecha,100*brecha/v[0],tasa,
              v[5]-v[1]-v[3]+v[0],v[6]-v[2]-v[4]+v[0])`,
`for (i in 2:nrow(d)) {
  v <- as.numeric(d[i,-1])
  for (j in seq_along(v)) {
    brecha <- v[j]-v[1]
    tasa <- 100*((v[j]/d[1,j+1])^(1/(d$anno[i]-d$anno[1]))-1)
    cat(d$anno[i],j,v[j],brecha,100*brecha/v[1],tasa,
        v[6]-v[2]-v[4]+v[1],v[7]-v[3]-v[5]+v[1],"\\n")
  }
}`);
