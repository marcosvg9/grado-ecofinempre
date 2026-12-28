// Programas autónomos para el CSV de la edición elegida.
export const python=`import csv
import sys

def leer(nombre):
    with open(nombre, encoding="utf-8-sig", newline="") as f:
        filas = list(csv.DictReader(f, delimiter=";"))
    return {r["periodo"]: [float(r[k].replace(",", ".")) for k in
            ("volumen", "d1", "horas", "etcAsa")] for r in filas}

def tasa(x, y):
    return 100 * (x / y - 1)

datos = leer(sys.argv[1])
periodos = sorted(datos)
i = periodos.index(sys.argv[2])
if i < 4:
    raise ValueError("Sin base anual")
t, p, a = [datos[periodos[j]] for j in (i, i-1, i-4)]
print("PIB trimestral, PIB por hora trimestral y D.1 por ETC anual (%)")
print(tasa(t[0], p[0]), tasa(t[0]/t[2], p[0]/p[2]), tasa(t[1]/t[3], a[1]/a[3]))
if len(sys.argv) > 3:
    avance = leer(sys.argv[3])
    x, y = avance[periodos[i]][0], avance[periodos[i-1]][0]
    u, v = t[0], p[0]
    cierre = (tasa(u,y)-tasa(x,y)+tasa(u,v)-tasa(x,v))/2
    print("Cierre y base (pp)", cierre, tasa(u,v)-tasa(x,y)-cierre)
`;

export const rBase=`args <- commandArgs(trailingOnly = TRUE)
leer <- function(nombre) {
  d <- read.csv2(nombre, fileEncoding = "UTF-8-BOM", row.names = 1)
  d[order(rownames(d)), ]
}
tasa <- function(x,y) 100*(x/y-1)
d <- leer(args[1])
i <- match(args[2], rownames(d))
stopifnot(!is.na(i), i >= 5)
actual <- d[i, ]
previa <- d[i-1, ]
anual <- d[i-4, ]
print(c(pib=tasa(actual$volumen, previa$volumen),
        productividad=tasa(actual$volumen/actual$horas, previa$volumen/previa$horas),
        remuneracion=tasa(actual$d1/actual$etcAsa, anual$d1/anual$etcAsa)), digits=10)
if (length(args) > 2) {
  avance <- leer(args[3])
  stopifnot(all(rownames(d)[c(i,i-1)] %in% rownames(avance)))
  x <- avance[rownames(d)[i], "volumen"]
  y <- avance[rownames(d)[i-1], "volumen"]
  u <- actual$volumen
  v <- previa$volumen
  cierre <- (tasa(u,y)-tasa(x,y)+tasa(u,v)-tasa(x,v))/2
  print(c(cierre=cierre, base=tasa(u,v)-tasa(x,y)-cierre), digits=10)
}
`;
