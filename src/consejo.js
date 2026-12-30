import {programa} from "./avanzado/programa.js";
export const empresas={
  telefonica:{
    nombre:"Telefónica",titulo:"¿Qué parte del ajuste exige recortar inversión?",
    fuente:"https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-eleva-ingresos-hasta-41-315-millones-2024-cumple-todos-objetivos-financieros/",
    fecha:"27 de febrero de 2025",concepto:"Inversión sobre ventas",ingreso:41315,ratio:12.9,limite:12.5,
    contexto:"El grupo cerró 2024 con una intensidad inversora del 12,9 %. En febrero fijó como objetivo para 2025 situarla por debajo del 12,5 %. Decide qué proyectos podrían mantenerse si los ingresos cambian. Trabaja solo con lo conocido al anunciar ese objetivo.",
    pregunta:"Si los ingresos aumentasen un 4 % y se mantuviese la inversión estimada, ¿se cumpliría el objetivo?",
    opciones:["Sí, la ratio caería por debajo del 12,5 %","No, habría que reducir siempre la inversión un 0,4 %","Bastaría con igualar el 12,5 %"],bien:0,
    explicacion:"12,9 / 1,04 ≈ 12,40 %. Con inversión constante hace falta que los ingresos crezcan más del 3,2 %. El límite es estricto. La estimación usa la ratio publicada redondeada.",
    objecion:"Se aplaza una ampliación de red con VAN positivo. Defiende si el ahorro de caja inmediato compensa las ventas perdidas. Pide demanda prevista, calendario de pagos y coste de capital.",
    ficha:"7.03",destino:"#/multimedia/clase/consejo",paso:"Defender una inversión ante el consejo"
  },
  santander:{
    nombre:"Banco Santander",titulo:"¿Ha mejorado la eficiencia por reducir costes?",
    fuente:"https://www.santander.com/es/sala-de-comunicacion/notas-de-prensa/2025/02/resultados-banco-santander-2024",
    fecha:"5 de febrero de 2025",concepto:"Costes sobre ingresos",ingreso:62211,ratio:41.8,limite:42,
    contexto:"El banco comunicó en 2024 un crecimiento de ingresos del 8 % y de costes del 2 % en euros corrientes. La eficiencia llegó al 41,8 %. Para este ejercicio el comité fija un límite hipotético inferior al 42 %. No es una previsión del banco.",
    pregunta:"Con ingresos un 3 % menores y costes constantes, ¿qué ocurre con la ratio de eficiencia?",
    opciones:["Mejora al 38,8 %","Empeora hasta aproximadamente el 43,1 %","Permanece en el 41,8 %"],bien:1,
    explicacion:"41,8 / 0,97 ≈ 43,09 %. Para quedar por debajo del 42 %, los costes deberían caer más del 2,54 % aproximadamente. El cociente puede mejorar con costes crecientes si los ingresos avanzan más deprisa.",
    objecion:"Se propone cerrar oficinas para mejorar la ratio. Examina el coste de transición y el efecto sobre los ingresos. Explica por qué el margen, las pérdidas crediticias y el capital también importan.",
    ficha:"6.08",destino:"#/estudios/svb",paso:"Contrastar eficiencia y riesgo de liquidez"
  }
};
export function escenario(e,g,h){
  const base=e.ingreso*e.ratio/100,ingresos=e.ingreso*(1+g/100),importe=base*(1+h/100);
  const techo=ingresos*e.limite/100,margen=techo-importe;
  return {base,ingresos,importe,techo,margen,ratio:100*importe/ingresos,cumple:margen>1e-8,umbral:100*(techo/base-1)};
}
export function replicarEmpresa(e,g,h){
  const csv="ingreso,ratio,limite,g,h\n"+[e.ingreso,e.ratio,e.limite,g,h].join(",");
  return programa(e.nombre+" · Ejercicio 2024 · "+e.fuente,csv,"base ingresos importe techo margen ratio_pct umbral_pct",
`ingreso, ratio, limite, g, h = map(float, next(datos))
base = ingreso * ratio / 100
ingresos = ingreso * (1 + g/100)
importe = base * (1 + h/100)
techo = ingresos * limite / 100
print(base, ingresos, importe, techo, techo-importe, 100*importe/ingresos, 100*(techo/base-1))`,
`with(d, {
  base <- ingreso * ratio / 100
  ingresos <- ingreso * (1 + g/100)
  importe <- base * (1 + h/100)
  techo <- ingresos * limite / 100
  cat(base, ingresos, importe, techo, techo-importe, 100*importe/ingresos, 100*(techo/base-1), "\\n")
})`);
}
