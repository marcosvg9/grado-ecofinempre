import csv from "./tio2022.js";
import {programa} from "./programa.js";
import {suma} from "./comun.js";

export const ramas=csv.trim().split("\n").slice(1).map(linea=>{
  const [id,nombre,x,vab,d1,etc,control,...a]=linea.split(",");
  return {id,nombre,ratios:[1,vab/x,d1/x,1000*etc/x],control:+control,a:a.map(Number)};
});

export function impacto(j){
  const directa=ramas.map((_,i)=>Number(i===j));
  let ronda=directa,total=directa;
  for(let paso=1;paso<=200;paso++){
    ronda=ramas.map(({a})=>suma(a.map((x,i)=>x*ronda[i])));
    total=total.map((x,i)=>x+ronda[i]);
    if(suma(ronda.map(Math.abs))<1e-13){
      const efectos=ramas[j].ratios.map((d,k)=>[d,suma(total.map((x,i)=>x*ramas[i].ratios[k]))]);
      return {total,efectos};
    }
  }
  throw Error("No se alcanza la tolerancia de la serie de Leontief");
}
export const replica=programa("INE · TIO 2022 · RE 2024 · tablas 1, 5 y 7 · por millón de demanda final de productos nacionales",csv,
  "id produccion vab remuneracion etc",
`# Resolver (I-A) L = I por eliminación con pivoteo parcial.
filas = list(datos)
n = len(filas)
M, ratios = [], []
for i, f in enumerate(filas):
    e = [float(i == j) for j in range(n)]
    M.append([e[j]-float(f[7+j]) for j in range(n)] + e)
    x, vab, d1, etc = map(float, f[2:6])
    ratios.append([1, vab/x, d1/x, 1000*etc/x])
for j in range(n):
    p = max(range(j, n), key=lambda i: abs(M[i][j]))
    M[p], M[j] = M[j], M[p]
    M[j] = [v/M[j][j] for v in M[j]]
    for i in range(n):
        if i != j:
            factor = M[i][j]
            M[i] = [v-factor*w for v,w in zip(M[i], M[j])]
for j, f in enumerate(filas):
    impacto = [sum(M[i][n+j]*ratios[i][k] for i in range(n)) for k in range(4)]
    assert abs(impacto[0]-float(f[6])) < 1e-9
    print(f[0], *impacto)`,
`n <- nrow(d)
A <- as.matrix(d[, 7+seq_len(n)])
L <- solve(diag(n)-A)
intensidades <- with(d, rbind(rep(1,n), vab_millones/x_millones,
                  d1_millones/x_millones, 1000*etc_miles/x_millones))
impacto <- intensidades %*% L
stopifnot(max(abs(impacto[1,]-d$multiplicador_ine)) < 1e-9)
for (j in seq_len(n)) cat(d$id[j], impacto[,j], "\\n")`);

export const fuentes24=[
  ["INE · Tablas Input-Output 2022","https://www.ine.es/daco/daco42/cne24/cne_tio_22.xlsx","Revisión estadística 2024. Tablas 1, 5 y 7 del libro Excel."],
  ["INE · Tablas Input-Output 2024","https://www.ine.es/dyngs/Prensa/TIO2024.htm","Compara el alcance de la inversa total del avance con el cálculo interior de 2022."]
];
