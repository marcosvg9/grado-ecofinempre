import csv from "./indices1998.js";
import {programa} from "./programa.js";
export const indices=csv.trim().split("\n").slice(1).map(f=>{
  const [sesion,dax,cac]=f.split(",").map(Number);
  return {sesion,dax,cac};
});

export const replica=programa("EuStockMarkets · R datasets · sesiones 1160 a 1860 · DAX y CAC",
  csv,"peso ventana nivel sesion perdida VaR ES excepcion total_excepciones racha_maxima LR",
`from math import log
precios = [(int(t), float(a), float(b)) for t,a,b in datos]
for peso in [20,60,100]:
    w = peso/100
    perdidas = [-100*(w*(a/x-1)+(1-w)*(b/y-1))
                for (_,x,y),(_,a,b) in zip(precios, precios[1:])]
    for ventana in [100,200]:
        for nivel in [95,99]:
            p = (100-nivel)/100
            k = round(ventana*p)
            filas = []
            x = racha = mayor = 0
            for i in range(200, len(perdidas)):
                orden = sorted(perdidas[i-ventana:i], reverse=True)
                var, es = orden[k], sum(orden[:k])/k
                fallo = int(perdidas[i] > var)
                x += fallo
                racha = racha+1 if fallo else 0
                mayor = max(racha, mayor)
                filas.append((precios[i+1][0], perdidas[i], var, es, fallo))
            n = len(filas)
            def termino(m, prob):
                return m*log((m/n)/prob) if m else 0
            lr = 2*(termino(x,p)+termino(n-x,1-p))
            for fila in filas:
                print(peso, ventana, nivel, *fila, x, mayor, lr)`,
`tasa <- function(x) tail(x,-1)/head(x,-1)-1
for (peso in c(20,60,100)) {
  w <- peso/100
  perdidas <- -100*(w*tasa(d$DAX)+(1-w)*tasa(d$CAC))
  for (ventana in c(100,200)) for (nivel in c(95,99)) {
    p <- (100-nivel)/100
    k <- round(ventana*p)
    prueba <- 201:length(perdidas)
    estimaciones <- sapply(prueba, function(i) {
      orden <- sort(perdidas[(i-ventana):(i-1)], decreasing=TRUE)
      c(orden[k+1], mean(orden[seq_len(k)]))
    })
    fallo <- as.integer(perdidas[prueba] > estimaciones[1,])
    n <- length(fallo)
    x <- sum(fallo)
    rachas <- rle(fallo)
    mayor <- max(0, rachas$lengths[rachas$values==1])
    termino <- function(m, prob) if (m==0) 0 else m*log((m/n)/prob)
    lr <- 2*(termino(x,p)+termino(n-x,1-p))
    for (j in seq_along(prueba)) {
      i <- prueba[j]
      cat(peso, ventana, nivel, d$sesion[i+1], perdidas[i], estimaciones[,j],
          fallo[j], x, mayor, lr, "\\n")
    }
  }
}`);
