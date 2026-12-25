import fuentes from "./recursos.js";
import {media,obs} from "./comun.js";

const registros=obs(20);
const csv=fuentes[20].csv.trim();
export const ventanas=[4,6,9,11];
export const fechas=[1981,1982,1983];

export function comparar(inicio,n) {
  function niveles(ano) {
    const rows=registros.filter(([m])=>+m.slice(0,4)===ano && +m.slice(5)>=2 && +m.slice(5)<=n+1);
    if(rows.length!==n) throw Error("Faltan meses en Seatbelts");
    return [1,2].map(j=>media(rows.map(f=>+f[j])));
  }
  const [a,b]=niveles(inicio-1),[c,d]=niveles(inicio);
  const paralelo=a+(d-b),proporcional=a*d/b;
  return {inicio,n,medias:[a,b,c,d],aditivo:c-paralelo,multiplicativo:c-proporcional,
    relativo:100*(c/proporcional-1)};
}
export const contrastes=fechas.flatMap(y=>ventanas.map(n=>comparar(y,n)));

const cabecera=`# Gran Bretaña. Serie Seatbelts del paquete datasets de R.
# https://stat.ethz.ch/R-manual/R-patched/library/datasets/html/UKDriverDeaths.html
# Medias mensuales de pasajeros fallecidos o heridos graves. Sin conductores.
# Aditivo y multiplicativo en personas/mes. Razón de razones en variación porcentual.
`;
export const replica={
  csv,
  py:cabecera+`from csv import DictReader
from io import StringIO
from statistics import mean

datos = list(DictReader(StringIO("""${csv}""")))
serie = {f["mes"]: (int(f["delante"]), int(f["detras"])) for f in datos}
assert len(serie) == len(datos) == 192

def niveles(anio, n):
    filas = [serie[f"{anio}-{m:02d}"] for m in range(2, n + 2)]
    return [mean(col) for col in zip(*filas)]

print("anio meses aditivo multiplicativo relativo_pct")
for anio in (1981, 1982, 1983):
    for n in (4, 6, 9, 11):
        a, b = niveles(anio - 1, n)
        c, d = niveles(anio, n)
        aditivo = (c - a) - (d - b)
        multiplicativo = c - a * (d / b)
        relativo = 100 * ((c / a) / (d / b) - 1)
        print(anio, n, aditivo, multiplicativo, relativo)
`,
  R:cabecera+`datos <- read.csv(text="${csv}", stringsAsFactors=FALSE)
stopifnot(nrow(datos) == 192, !anyDuplicated(datos[["mes"]]))

niveles <- function(anio, n) {
  meses <- sprintf("%d-%02d", anio, 2:(n+1))
  filas <- match(meses, datos[["mes"]])
  stopifnot(!anyNA(filas))
  colMeans(datos[filas, c("delante", "detras")])
}

cat("anio meses aditivo multiplicativo relativo_pct\\n")
for (anio in 1981:1983) {
  for (n in c(4, 6, 9, 11)) {
    antes <- niveles(anio - 1, n)
    despues <- niveles(anio, n)
    cambios <- despues - antes
    predicho <- antes[1] * despues[2] / antes[2]
    resultados <- c(cambios[1] - cambios[2], despues[1] - predicho,
                    100 * (despues[1] / predicho - 1))
    cat(anio, n, sprintf("%.10f", resultados), "\\n")
  }
}
`
};
