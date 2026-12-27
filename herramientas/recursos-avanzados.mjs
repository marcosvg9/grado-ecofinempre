// Incrusta la misma edición que se distribuye con el repositorio. Sin red al estudiar.
import {readFile,writeFile} from "node:fs/promises";
const raiz=new URL("../practicas/avanzado/",import.meta.url);
const recursos={};
for(const id of Array.from({length:12},(_,i)=>20+i)){
  const leer=ext=>readFile(new URL(id+"."+ext,raiz),"utf8");
  const [csv,py,r]=await Promise.all(["csv","py","R"].map(leer));
  const filas=csv.trim().split("\n").map(linea=>linea.split(","));
  if(filas.some(f=>f.length!==filas[0].length)||csv.includes('"'))throw Error("CSV inesperado "+id);
  recursos[id]={csv,py,r};
}
await writeFile(new URL("../src/avanzado/recursos.js",import.meta.url),
  "// Generado por herramientas/recursos-avanzados.mjs\nexport default "+JSON.stringify(recursos,null,2)+";\n");
const tio=await readFile(new URL("tio2022.csv",raiz),"utf8");
await writeFile(new URL("../src/avanzado/tio2022.js",import.meta.url),
  "// Generado por herramientas/recursos-avanzados.mjs\nexport default "+JSON.stringify(tio)+";\n");
for(const nombre of ["gas2025","indices1998","ahorro","acceso","emisiones","proyecciones","revisiones","mesa-pib"]){
  const serie=await readFile(new URL(nombre+".csv",raiz),"utf8");
  await writeFile(new URL("../src/avanzado/"+nombre+".js",import.meta.url),
    "// Generado por herramientas/recursos-avanzados.mjs\nexport default "+JSON.stringify(serie)+";\n");
}
