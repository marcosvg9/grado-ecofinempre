// Las instantáneas y las réplicas viajan dentro de la versión portátil.
function programa(fuente,csv,cabecera,python,r){
  const datos=csv.trim();
  return {
    csv:datos+"\n",
    py:`# ${fuente}
import csv
from io import StringIO
datos = csv.reader(StringIO("""${datos}"""))
next(datos)
print("${cabecera}")
${python}
`,
    R:`# ${fuente}
d <- read.csv(text = "${datos}", stringsAsFactors = FALSE)
options(digits = 14)
cat("${cabecera}\\n")
${r}
`
  };
}

export const industria=programa("Eurostat nama_10_a64, C, 18-12-2026. Millones de euros. aa = precios de 2023.",
`pais,p23,ci23,p24,ci24,p24_aa,ci24_aa
DE,2389495,1597232,2338449,1545293,2329387,1549675
FR,968220.7,681051.5,965914.9,667627.2,968055.4,668592.3
PT,123676.3,91015.0,125034.7,91179.3,126408.3,93457.0`,
"pais VAB23 VAB24 VAB24_aa volumen_pct precios_pct",
`for pais, *valores in datos:
    p, ci, pn, cin, pv, civ = map(float, valores)
    base, nominal, volumen = p-ci, pn-cin, pv-civ
    print(pais, base, nominal, volumen, 100*(volumen/base-1), 100*(nominal/volumen-1))`,
`base <- d$p23 - d$ci23
nominal <- d$p24 - d$ci24
volumen <- d$p24_aa - d$ci24_aa
write.table(data.frame(d$pais, base, nominal, volumen,
    100*(volumen/base-1), 100*(nominal/volumen-1)),
    row.names=FALSE, col.names=FALSE, quote=FALSE)`);

export const regional=programa("INE, avance CRE 2025, 30-09-2026. PIB a precios corrientes, millones de euros.",
`territorio,pib24,pib25
Andalucia,213883,227356
Aragon,49689,52237
Asturias,29763,31247
Baleares,45127,48334
Canarias,58231,61656
Cantabria,17774,18615
Castilla_Leon,73794,77757
Castilla_La_Mancha,55363,58460
Cataluna,302987,319985
Valencia,148735,157055
Extremadura,26533,28193
Galicia,81840,86588
Madrid,318672,337216
Murcia,42310,44840
Navarra,26438,27767
Pais_Vasco,91174,95508
La_Rioja,11030,11679
Ceuta,1947,2065
Melilla,1840,1940
Extrarregional,1460,1514
Espana,1598588,1690012`,
"territorio cuota25_pct crecimiento_nominal_pct aportacion_nominal_pp",
`filas = [(k, int(a), int(b)) for k, a, b in datos]
_, es24, es25 = filas[-1]
for k, a, b in filas:
    print(k, 100*b/es25, 100*(b/a-1), 100*(b-a)/es24)
# El total publicado se mantiene incluso si los sumandos están redondeados.
print("residuos_MEUR", es24-sum(a for _,a,b in filas[:-1]), es25-sum(b for _,a,b in filas[:-1]))`,
`es <- d[d$territorio == "Espana", ]
reg <- d[d$territorio != "Espana", ]
write.table(data.frame(d$territorio, 100*d$pib25/es$pib25,
    100*(d$pib25/d$pib24-1), 100*(d$pib25-d$pib24)/es$pib24),
    row.names=FALSE, col.names=FALSE, quote=FALSE)
cat("residuos_MEUR", es$pib24-sum(reg$pib24), es$pib25-sum(reg$pib25), "\\n")`);

export const turismo=programa("INE, CSTE 18-12-2026 y CRE 30-09-2026. Importes corrientes en millones de euros, puestos en miles.",
`periodo,gasto,consumo,pib_directo,pib_turistico,pib_es,puestos
2024,183390.5,211459.5,109412.5,215178.1,1598588,2942.4
2025,198294.7,225140.7,,229384.3,1690012,2970.9`,
"periodo consumo_menos_gasto cuota_pct cuota_directa_pct",
`anterior = None
for periodo, g, c, directo, t, es, puestos in datos:
    cuota = 100*float(directo)/float(es) if directo else "NA"
    print(periodo, float(c)-float(g), 100*float(t)/float(es), cuota)
    if anterior:
        print("tasas_pct", 100*(float(t)/anterior[0]-1), 100*(float(puestos)/anterior[1]-1))
    anterior = float(t), float(puestos)`,
`write.table(data.frame(d$periodo, d$consumo-d$gasto,
    100*d$pib_turistico/d$pib_es, 100*d$pib_directo/d$pib_es),
    row.names=FALSE, col.names=FALSE, quote=FALSE)
tasa <- function(x) 100*(x[2]/x[1]-1)
cat("tasas_pct", tasa(d$pib_turistico), tasa(d$puestos), "\\n")`);
