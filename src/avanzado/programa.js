// Las instantáneas y las réplicas viajan dentro de la versión portátil.
export function programa(fuente,csv,cabecera,python,r){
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
