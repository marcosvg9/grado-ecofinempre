import csv from "./ahorro.js";
import {programa} from "./programa.js";
export const ensayo=csv.trim().split("\n").slice(1).map(l=>{
  const [panel,complemento,n,base,efecto,error]=l.split(",");
  return {panel,complemento,n:+n,base:+base,efecto:+efecto,error:+error};
});
export const replica=programa("Blumenstock, Callen y Ghani (2018), tabla 1 · A y B en escala porcentual, C en AFN",
  csv,"panel complemento n confianza base automatica efecto error inferior superior",
`for panel, complemento, n, base, efecto, error in datos:
    base, efecto, error = map(float, [base, efecto, error])
    for nivel, z in [(90,1.644854), (95,1.959964), (99,2.575829)]:
        radio = z*error
        print(panel, complemento, n, nivel, base, base+efecto, efecto,
              error, efecto-radio, efecto+radio)`,
`z <- c(1.644854,1.959964,2.575829)
for (i in seq_len(nrow(d))) {
  f <- d[i,]
  for (j in 1:3) {
    radio <- z[j]*f$error
    cat(f$panel, f$complemento, f$n, c(90,95,99)[j], f$base, f$base+f$efecto,
        f$efecto, f$error, f$efecto-radio, f$efecto+radio, "\\n")
  }
}`);
