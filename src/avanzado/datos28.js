import csv from "./acceso.js";
import {programa} from "./programa.js";
export const territorios=csv.trim().split("\n").slice(1).map(l=>{
  const [id,nombre,...datos]=l.split(",");
  return {id,nombre,datos:datos.map(Number)};
});

export const replica=programa("Registradores, Anuarios 2024 y 2025 · INE, salario bruto mensual del empleo principal, EPA 2024 y 2025",
  csv,"id m2 salarios porcentaje plazo choque cuota24 cuota25 entrada25 anualidades25 esfuerzo24 esfuerzo25 cambio precio salario tipo",
`from itertools import permutations, product

def calcular(vector):
    m2, salario, tipo = vector
    precio = metros*m2
    capital = precio*porcentaje/100
    i = tipo/1200
    cuota = capital*i/(1-(1+i)**(-12*plazo)) if i else capital/(12*plazo)
    return cuota, precio-capital, precio/(12*salarios*salario), 100*cuota/(salarios*salario)

for fila in datos:
    for metros,salarios,porcentaje,plazo,choque in product(
            [60,80,100], [1,2], [70,80,90], [20,25,30], [0,1,2]):
        inicio = list(map(float, fila[2:5]))
        fin = list(map(float, fila[5:8]))
        fin[2] += choque
        base = calcular(inicio)
        nuevo = calcular(fin)
        aportes = [0.0]*3
        for orden in permutations(range(3)):
            punto = inicio.copy()
            previo = base[3]
            for j in orden:
                punto[j] = fin[j]
                actual = calcular(punto)[3]
                aportes[j] += (actual-previo)/6
                previo = actual
        print(fila[0], metros, salarios, porcentaje, plazo, choque,
              base[0], *nuevo[:3], base[3], nuevo[3], nuevo[3]-base[3], *aportes)`,
`calcular <- function(v) {
  precio <- metros*v[1]
  capital <- precio*porcentaje/100
  i <- v[3]/1200
  cuota <- if (i==0) capital/(12*plazo) else capital*i/(1-(1+i)^(-12*plazo))
  c(cuota, precio-capital, precio/(12*salarios*v[2]), 100*cuota/(salarios*v[2]))
}
ordenes <- list(c(1,2,3), c(1,3,2), c(2,1,3), c(2,3,1), c(3,1,2), c(3,2,1))
for (h in seq_len(nrow(d))) {
  for (metros in c(60,80,100)) for (salarios in 1:2) for (porcentaje in c(70,80,90))
    for (plazo in c(20,25,30)) for (choque in 0:2) {
      inicio <- as.numeric(d[h,3:5])
      fin <- as.numeric(d[h,6:8])
      fin[3] <- fin[3]+choque
      base <- calcular(inicio)
      nuevo <- calcular(fin)
      aportes <- numeric(3)
      for (orden in ordenes) {
        punto <- inicio
        previo <- base[4]
        for (j in orden) {
          punto[j] <- fin[j]
          actual <- calcular(punto)[4]
          aportes[j] <- aportes[j] + (actual-previo)/6
          previo <- actual
        }
      }
      cat(d$id[h], metros, salarios, porcentaje, plazo, choque,
          base[1], nuevo[1:3], base[4], nuevo[4], nuevo[4]-base[4], aportes, "\\n")
    }
}`);
