# Tres resultados por caso inicial, en el orden de la aplicación. R base.
argumento <- grep("^--file=", commandArgs(), value = TRUE)
ruta <- if (length(argumento)) dirname(normalizePath(sub("^--file=", "", argumento[1]))) else "."
leer <- function(nombre) {
  read.csv2(file.path(ruta, paste0(nombre, ".csv")), fileEncoding = "UTF-8-BOM",
            stringsAsFactors = FALSE, check.names = FALSE)
}
mostrar <- function(caso, ...) {
  cat(paste(c(caso, sprintf("%.8f", c(...))), collapse = ";"), "\n", sep = "")
}
tasa <- function(fin, inicio) 100 * (fin / inicio - 1)
pib <- function(r) r$d1 + r$ebeMixta + r$netos

cat("caso;resultado1;resultado2;resultado3\n")
cntr <- leer(if ("--octubre" %in% commandArgs(trailingOnly = TRUE)) "INE-CNTR-2026-10-30" else "INE-CNTR")
ramas <- c("a", "be", "f", "gi", "j", "k", "l", "mn", "oq", "rt")
stopifnot(all(rowSums(cntr[ramas]) == cntr$d1), all(pib(cntr) == cntr$pib),
          all(cntr$d11 + cntr$d12 == cntr$d1))
a <- subset(cntr, periodo == "2025T3")
b <- subset(cntr, periodo == "2026T3")

# La aportación usa la remuneración de toda la economía en el periodo inicial.
mostrar("ramas", tasa(b$gi, a$gi), 100 * (b$gi - a$gi) / a$d1, tasa(b$d1, a$d1))
mostrar("rentas", b$d11 + b$d12, 100 * (b$d12 - a$d12) / a$d1,
        100 * (b$d1 / pib(b) - a$d1 / pib(a)))

# Remuneración por puesto asalariado y producción por puesto ocupado.
rem <- tasa(b$d1 / b$etcAsa, a$d1 / a$etcAsa)
prod <- tasa(b$volumen / b$etc, a$volumen / a$etc)
mostrar("clu", rem, prod, tasa(100 + rem, 100 + prod))
mostrar("pib", tasa(pib(b), pib(a)), tasa(b$volumen, a$volumen),
        tasa(pib(b) / b$volumen, pib(a) / a$volumen))

# Mismo trimestre en dos publicaciones y dos meses en una publicación.
ue <- subset(leer("Eurostat-PIB"), periodo == "2026T2")
es <- subset(ue, codigo == "ES")
zona <- subset(ue, codigo == "EA21")
octubre <- es$t_oct - zona$t_oct
diciembre <- es$t_dic - zona$t_dic
mostrar("revisiones", zona$t_dic - zona$t_oct, diciembre, diciembre - octubre)

ipca <- leer("Eurostat-IPCA")
inflacion <- function(pais, mes) ipca$tasa[ipca$codigo == pais & ipca$periodo == mes]
brecha <- function(mes) inflacion("ES", mes) - inflacion("EA21", mes)
mostrar("inflacion", brecha("2026-11"), inflacion("ES", "2026-11") - inflacion("ES", "2026-10"),
        brecha("2026-11") - brecha("2026-10"))

# Sumar cuatro flujos trimestrales, expresar el PIB en miles de millones.
anual <- function(fin) {
  periodos <- paste0(c(fin-1, fin-1, fin, fin), "T", c(3, 4, 1, 2))
  sum(pib(cntr[match(periodos, cntr$periodo), ])) / 1000
}
d <- subset(leer("BdE-Deuda"), sector == "Hogares e ISFLSH")
ratio <- 100 * d$jun26 / anual(2026)
mostrar("deuda", tasa(d$jun26, d$jun25), ratio, ratio - 100 * d$jun25 / anual(2025))

# Cuotas ficticias con 150.000 euros pendientes, 20 años y 0,75 puntos de margen.
cuota <- function(tipo) {
  mensual <- (tipo + 0.75) / 1200
  150000 * mensual / (1 - (1 + mensual)^(-240))
}
eur <- leer("BdE-Euribor")
ini <- eur$tipo[eur$periodo == "2025-11"]
fin <- eur$tipo[eur$periodo == "2026-11"]
mostrar("euribor", 100 * (fin - ini), cuota(fin), cuota(fin) - cuota(ini))
