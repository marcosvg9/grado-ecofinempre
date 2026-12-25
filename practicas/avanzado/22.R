# Pasajeros internacionales · Validación de una regresión ridge · ejecutar desde la carpeta de los CSV
prueba <- 1960
penalizacion <- 0.1
datos <- read.csv("22.csv", stringsAsFactors=FALSE, fileEncoding="UTF-8")

serie <- datos$miles
corte <- (prueba-1949)*12
x <- serie[1:(corte-12)]
y <- serie[13:corte]
sxx <- sum((x-mean(x))^2)
sxy <- sum((x-mean(x))*(y-mean(y)))
# El intercepto no se penaliza. lambda = penalizacion * Sxx.
beta <- sxy/(sxx*(1+penalizacion))
base <- serie[(corte-11):corte]
real <- serie[(corte+1):(corte+12)]
estimada <- mean(y)+beta*(base-mean(x))
resultado <- c(beta, mean(abs(real-estimada)), mean(abs(real-base)))
cat(sprintf("%.12f",resultado), "\n")
