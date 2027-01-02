import {precios,ajustes,anticipos} from "./festival.js";
import {programa} from "./avanzado/programa.js";

const casos=precios.flatMap(p=>ajustes.flatMap(d=>anticipos.map(a=>[p,d,a])));
export const replicaFestival=programa("Festival ficticio. Euros por operación. NA si el pago no es viable.",
  ["precio,ajuste,porcentaje",...casos.map(c=>c.join(","))].join("\n"),
  "precio ajuste porcentaje ventas ingreso coste beneficio anticipo credito deficit intereses saldo neto",
`for fila in datos:
    p,d,a=map(int,fila)
    n=1600-50*p+d
    ventas=p*n
    gastos=6000+8*n
    # Todos los importes en céntimos hasta la salida.
    cobro=ventas*a*98//100
    hueco=max(0,100*gastos-400000-cobro)
    banco=min(500000,hueco)
    interes=round(banco/100)
    falta=hueco-banco
    liquidacion=ventas*(100-a)
    caja=400000+cobro+banco-gastos*100
    final=caja+liquidacion-banco-interes
    print(p,d,a,n,ventas,gastos,ventas-gastos,cobro/100,banco/100,falta/100,interes/100,
          "NA" if falta else final/100,"NA" if falta else (final-400000)/100)`,
`for(i in seq_len(nrow(d))){
  p=d$precio[i]; ajuste=d$ajuste[i]; a=d$porcentaje[i]/100
  n=600+50*(20-p)+ajuste
  ingresos=n*p; costes=6000+8*n
  operativo=(p-8)*n-6000
  cobro=round(ingresos*a*0.98,2)
  necesidad=max(0,costes-4000-cobro)
  banco=min(necesidad,5000)
  falta=necesidad-banco
  interes=round(banco/100,2)
  neto=if(falta>0) NA_real_ else operativo-ingresos*a*.02-interes
  cat(p,ajuste,a*100,n,ingresos,costes,operativo,cobro,banco,falta,interes,4000+neto,neto,"\\n")
}`);
