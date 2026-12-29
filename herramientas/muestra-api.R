# Ejecutar desde la raíz con el paquete survey instalado.
data(api, package = "survey")
stopifnot(nrow(apisrs)==200, nrow(apipop)==6194)
f <- c("stype","api00","api99")
csv <- capture.output(write.table(apisrs[f],sep=",",quote=FALSE,row.names=FALSE))
totales <- c(table(apipop$stype), colSums(apipop[f[-1]]))
writeLines(c("// survey, datos api. Regenerar con herramientas/muestra-api.R",
  paste0("export const escuelas = `", paste(csv,collapse="\n"), "`;"),
  paste0("export const universo = {",paste(names(totales),totales,sep=":",collapse=","),"};")),
  "src/datos/escuelas.js")
