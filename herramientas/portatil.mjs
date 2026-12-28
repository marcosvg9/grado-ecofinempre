/* Edición de estudio sin servidor. La distribución Vite habitual conserva
   la carga diferida de cada ficha para GitHub Pages. */
import {codigos} from "../src/multimedia.js";
import {build} from "vite";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import path from "node:path";
const destino = process.argv[2] || "dist/Grado-Interactivo.html";
const resultado = await build({logLevel:"error",build:{
  write:false,cssCodeSplit:false,modulePreload:false,
  rollupOptions:{output:{inlineDynamicImports:true,format:"iife"}},
}});
const js=resultado.output.filter(x=>x.type==="chunk");
const css=resultado.output.filter(x=>x.fileName.endsWith(".css"));
if(js.length!==1||css.length!==1)throw Error("La versión portátil debe incluir todos los módulos y estilos.");
const voces={};
for(const codigo of [...codigos,"hogar","decision","europa"]){
  const mp3=await readFile("public/audio/"+codigo+".mp3");
  voces[codigo]="data:audio/mpeg;base64,"+mp3.toString("base64");
}
const html=(await readFile("index.html","utf8"))
  .replace("</head>",()=>"<style>"+css[0].source+"</style></head>")
  .replace(/<script[^>]*src="\/src\/main.jsx"><\/script>/,()=>"<script>globalThis.audiosGrado="+JSON.stringify(voces)+";"+js[0].code.replace(/<(?=\/?script|!--)/gi,"\\x3c")+"</script>");
if(html.includes('src="/src/main.jsx"'))throw Error("No se pudo incrustar la aplicación.");
await mkdir(path.dirname(destino),{recursive:true});
await writeFile(destino,html);
console.log("Versión portátil guardada en",destino);
