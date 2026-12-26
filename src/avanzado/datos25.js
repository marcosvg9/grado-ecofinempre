import csv from "./gas2025.js";
import {programa} from "./programa.js";

export const origenes=csv.trim().split("\n").slice(1).map(f=>{
  const [id,pais,anual,diciembre]=f.split(",");
  return {id,pais,anual:+anual,diciembre:+diciembre};
});
export const replica=programa("CORES · Importaciones de gas natural por países · diciembre de 2025 · GWh",
  csv,"periodo id reemplazo dias total hhi efectivos corte alternativa stock falta porcentaje dias_minimos",
`filas = list(datos)
for j, (periodo, dias_periodo) in enumerate([("anual",365),("diciembre",31)], 2):
    volumen = {f[0]: int(f[j]) for f in filas}
    total = sum(volumen.values())
    media = total/dias_periodo
    hhi = sum((x/total)**2 for x in volumen.values())
    for pais, corte in volumen.items():
        if corte == 0:
            continue
        for porcentaje in [0,25,50,100]:
            compra = corte*porcentaje/100
            for dias in [0,1,3]:
                uso = min(dias*media, corte-compra)
                falta = corte-compra-uso
                print(periodo, pais, porcentaje, dias, total, hhi, 1/hhi,
                      corte, compra, uso, falta, 100*falta/total, (corte-compra)/media)`,
`for (periodo in c("anual","diciembre")) {
  volumen <- d[[periodo]]
  total <- sum(volumen)
  media <- total / (if (periodo=="anual") 365 else 31)
  hhi <- sum((volumen/total)^2)
  for (i in which(volumen>0)) {
    corte <- volumen[i]
    for (porcentaje in c(0,25,50,100)) {
      compra <- corte*porcentaje/100
      for (dias in c(0,1,3)) {
        uso <- min(dias*media, corte-compra)
        falta <- corte-compra-uso
        cat(periodo, d$id[i], porcentaje, dias, total, hhi, 1/hhi,
            corte, compra, uso, falta, 100*falta/total, (corte-compra)/media, "\\n")
      }
    }
  }
}`);
