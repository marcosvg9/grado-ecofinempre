# Rscript reproducir.R VAN-Arlanza.csv Denton-trimestral.csv
# Solo requiere R base. Si no pasas rutas, usa los ejemplos de esta carpeta.
rutas <- commandArgs(trailingOnly = TRUE)
if (!length(rutas)) rutas <- list.files(pattern = "[.]csv$")
for (ruta in rutas) {
  d <- read.csv2(ruta, fileEncoding = "UTF-8-BOM", check.names = FALSE)
  cat("\n", basename(ruta), "\n")
  cerca <- function(a,b) stopifnot(all(abs(a-b)<1e-5))
  if ("demanda_inicial" %in% names(d)) {
    p <- pmin((d$demanda_inicial + 20 + 3*d$coste_extra)/5, d$tope)
    oferta <- pmax(0, 3*(p-d$coste_extra)-20)
    cerca(p,d$precio)
    cerca(d$escasez,pmax(0,d$demanda_inicial-2*p-oferta))
    print(c(precio=p, escasez=d$escasez))
  } else if ("q_monopolio" %in% names(d)) {
    q <- (d$precio_maximo-d$coste_marginal)/2
    cerca(q,d$q_monopolio)
    cerca(q^2/2,d$perdida)
    print(c(cantidad=q, perdida=q^2/2))
  } else if ("saldos_reales" %in% names(d)) {
    # Equilibrio simultáneo de bienes y dinero.
    x <- solve(matrix(c(.4,.5,20,-50),2),c(420+d$gasto,d$saldos_reales))
    cerca(x,c(d$renta,d$tipo_pct))
    print(c(renta=x[1],tipo=x[2]))
  } else if ("capital_equilibrio" %in% names(d)) {
    tasa <- (d$depreciacion_pct+d$poblacion_pct+d$progreso_pct)/100
    z <- d$ahorro_pct/100/tasa
    k <- (z+(d$capital[1]^(2/3)-z)*exp(-2*tasa*d$anio/3))^(3/2)
    cerca(k,d$capital)
    cerca(z^(3/2),d$capital_equilibrio)
    cerca((1-d$ahorro_pct/100)*k^(1/3),d$consumo)
    print(c(equilibrio=z[1]^(3/2), final=tail(k,1)))
  } else if ("cupon_pct" %in% names(d)) {
    va <- d$flujo_eur/(1+d$tir_pct/100)^d$anio
    nuevo <- d$flujo_eur/(1+(d$tir_pct+d$cambio_pp)/100)^d$anio
    cerca(va,d$va_inicial)
    cerca(nuevo,d$va_nuevo)
    print(c(precio=sum(va), nuevo=sum(nuevo), duracion=weighted.mean(d$anio,va)))
  } else if ("peso_a_pct" %in% names(d)) {
    w <- c(d$peso_a_pct,d$peso_b_pct)/100
    sigma <- diag(c(15,25))
    V <- sigma %*% matrix(c(1,d$correlacion,d$correlacion,1),2) %*% sigma
    vol <- sqrt(max(0, t(w) %*% V %*% w))
    cerca(vol,d$volatilidad_pct)
    print(c(rentabilidad=sum(c(8,12)*w), volatilidad=vol))
  } else if ("mint_diagonal" %in% names(d)) {
    S <- rbind(rep(1,4),c(1,1,0,0),c(0,0,1,1),diag(4))
    proyectar <- function(v) {
      P <- diag(1/v)
      S %*% solve(t(S) %*% P %*% S, t(S) %*% P %*% d$base)
    }
    cerca(S %*% d$base[4:7],d$bottom_up)
    cerca(proyectar(rep(1,7)),d$ols)
    cerca(proyectar(d$varianza),d$mint_diagonal)
    print(d[,1:5],row.names=FALSE)
  } else if ("valor_empresa_N" %in% names(d)) {
    stopifnot(nrow(d)==6)
    cerca(d$activo,d$pasivoPN)
    cerca(d$vab,d$personal+d$ebitda)
    cerca(diff(d$caja),(d$explotacion-d$inversion+d$credito-d$dividendo)[-1])
    nopat <- d$ebit-.25*pmax(0,d$ebit)
    libre <- nopat+d$amortizacion-d$incremento-d$inversion
    cerca(libre,d$libre)
    k <- d$wacc[1]/100
    valor <- sum(libre[-1]/(1+k)^(1:5))+nopat[6]/k/(1+k)^5
    cerca(valor,d$valor_empresa_N)
    cerca(valor-d$deuda[1]+d$caja[1],d$fondos_N)
    print(c(empresa=valor, fondos=d$fondos_N[1]))
  } else if ("flujo_A_eur" %in% names(d)) {
    stopifnot(all(d$anio == 0:3), length(unique(d$tasa_pct)) == 1L)
    descuento <- (1 + d$tasa_pct / 100) ^ d$anio
    van <- c(A = sum(d$flujo_A_eur / descuento), B = sum(d$flujo_B_eur / descuento))
    stopifnot(max(abs(van - c(sum(d$valor_actual_A_eur), sum(d$valor_actual_B_eur)))) < 1e-5)
    print(round(van, 2))
    cat("Alternativa de mayor valor:", names(which.max(c(van, Renunciar = 0))), "\n")
  } else if ("ajuste_denton" %in% names(d)) {
    stopifnot(nrow(d) == 12, all(d$trimestre == rep(1:4, 3)), all(diff(d$anio) >= 0))
    # Restricción anual y matriz de primeras diferencias en los 12 trimestres.
    C <- kronecker(diag(3), matrix(1, 1, 4))
    D <- diff(diag(nrow(d)))
    totales <- d$suma_objetivo[c(1, 5, 9)]
    sistema <- rbind(cbind(crossprod(D), t(C)), cbind(C, matrix(0, 3, 3)))
    # El vector de la derecha contiene 12 ceros y los tres desfases anuales.
    ajuste <- solve(sistema, c(rep(0, nrow(d)), totales - C %*% d$indicador))[1:nrow(d)]
    stopifnot(max(abs(ajuste - d$ajuste_denton)) < 1e-7)
    stopifnot(max(abs(C %*% (d$indicador + ajuste) - totales)) < 1e-7)
    tasa <- function(x) 100 * (x[c(5,9)] / x[c(4,8)] - 1)
    print(round(cbind(original = tasa(d$indicador), Denton = tasa(d$indicador + ajuste),
                      uniforme = tasa(d$serie_uniforme)), 3))
    cat("Suma de cambios al cuadrado de la corrección\n")
    print(c(Denton = sum(diff(ajuste)^2), uniforme = sum(diff(d$ajuste_uniforme)^2)))
  } else stop("Esquema de CSV desconocido.")
}
