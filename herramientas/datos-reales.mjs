import {mkdir,writeFile} from "node:fs/promises";
import {ARCHIVOS,FUENTES,NOTAS,filasCSV,diccionarioINE,TALLERES} from "../src/coyuntura.js";
import {CONSULTA} from "../src/datos/coyuntura.js";
import {textoCSV} from "../src/csv.js";

const dir=new URL("../practicas/datos/",import.meta.url);
await mkdir(dir,{recursive:true});
const escribir=(nombre,texto)=>writeFile(new URL(nombre,dir),texto,"utf8");
const doc=[
  "# Datos reales · Fuentes y método",
  "Edición del "+CONSULTA.split("-").reverse().join("/")+". Los CSV guardan los valores utilizados en los ejercicios. Cada fuente tiene su propio corte. Una descarga posterior desde la web puede incluir revisiones.",
  "Los CSV están en UTF-8 con marca de orden de bytes, campos separados por punto y coma y decimales con coma. Las tasas se expresan en porcentaje. Las diferencias entre tasas se miden en puntos porcentuales.",
  "## Cómo reproducir los resultados",
  "Ejecuta \`python3 resolver.py\` o \`Rscript --vanilla resolver.R\` en esta carpeta. Cada fila contiene las tres respuestas numéricas del caso inicial en el orden de la pantalla. Los programas conservan la precisión hasta el final. Para repetir los casos de octubre usa la opción --octubre. El fichero INE-CNTR.csv contiene diciembre y el fichero INE-CNTR-2026-10-30.csv conserva el avance. También puedes abrir los CSV con una hoja de cálculo.",
  ["| Caso | Selección inicial | Unidades de las tres respuestas |","|---|---|---|",...TALLERES.map(t=>{
    const inicio=t.controles.map(c=>c.valores.find(([k])=>k===t.inicial[c.clave])[1]).join(" · ");
    const unidades=t.calcular(t.inicial).preguntas.map(p=>p.unidad).join(" / ");
    return "| "+t.orden+". "+t.titulo+" | "+inicio+" | "+unidades+" |";
  })].join("\n"),
  "Las preguntas y los gráficos son de elaboración propia. El CLU por hora es un cálculo del ejercicio. La ratio deuda/PIB se reconstruye con los cuatro últimos trimestres de PIB nominal ajustado en una edición posterior a las cuentas financieras. Se conserva la ratio oficial como referencia. Las cuotas se simulan sobre la misma deuda pendiente, sin comisiones, seguros ni límites.",
];
for(const [k,f] of Object.entries(ARCHIVOS)){
  await escribir(f.nombre+".csv",textoCSV(filasCSV(k),"\n"));
  doc.push("## "+f.nombre+".csv",NOTAS[k]);
  if(k==="cntr"||k==="octubre")doc.push("Diccionario-INE.csv identifica las 26 series y sus unidades. Los niveles son nacionales y los agregados de empleo corresponden al total de actividades. La columna servicios incluye de G a T. Para sumar las diez ramas se utilizan sus siete componentes en lugar de sumar dos veces los servicios. El estado se refiere a la edición de cada trimestre.");
  for(const fuente of FUENTES[k]){
    doc.push("["+fuente.titulo+"]("+fuente.url+")");
    if(fuente.filtros)doc.push("Filtros de la consulta · "+fuente.filtros+".");
  }
}
await escribir("Diccionario-INE.csv",textoCSV(diccionarioINE,"\n"));
await escribir("Fuentes.md",doc.join("\n\n")+"\n");
