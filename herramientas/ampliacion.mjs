// Fuente editorial en src/avanzado/b*.js. El plan carga solo los metadatos.
// Cada fichero de entrada conserva la ruta, el grafo y los identificadores de repaso habituales.
import {readFile,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
const unidades=[
  [20,10,"Econometría causal y evaluación de políticas públicas","Cómo construir una comparación creíble y distinguir un efecto del sesgo de selección."],
  [21,14,"Economía laboral avanzada","Salarios, transiciones y poder de negociación. De las decisiones individuales a las rentas agregadas."],
  [22,13,"Inteligencia artificial y aprendizaje automático en economía","Del primer modelo predictivo a la validación y supervisión de procesos estadísticos."],
  [23,13,"Macroeconometría avanzada y predicción económica","Identificación de perturbaciones, señales no observadas y previsión con información incompleta."],
  [24,10,"Análisis input-output y cadenas de valor","Cómo se propaga un pedido por las cadenas de producción y dónde se genera el valor."],
  [25,10,"Economía internacional y geopolítica económica","Cómo se conectan el comercio de bienes, las divisas y las decisiones de política comercial."],
  [26,14,"Finanzas cuantitativas avanzadas","Cómo valorar flujos y derivados y medir el riesgo cuando las pérdidas se concentran en pocos días."],
  [27,8,"Economía del comportamiento","Cómo influyen el contexto, los grupos de referencia y el tiempo en una decisión."],
  [28,8,"Economía inmobiliaria y del suelo","Del valor de una parcela al acceso a la vivienda y la respuesta de la oferta."],
  [29,8,"Economía energética y medioambiental","De la producción de electricidad al coste social de las emisiones y la transición energética."],
  [30,8,"Demografía y economía del envejecimiento","Cómo el tamaño y la estructura de las cohortes afectan al empleo y a las necesidades de gasto."],
  [31,12,"Estadística oficial avanzada","Del diseño de la muestra a la publicación, con registros, control de calidad y protección del secreto."],
];
const raiz=new URL("../src/datos/",import.meta.url);
const bloques=[],registro=[],llaves=[];
for(const [id,n,nombre,resumen] of unidades){
  const {default:datos}=await import(`../src/avanzado/b${id}.js`);
  assert.equal(datos.length,n,nombre);
  registro.push("## "+id+". "+nombre,"","| Ficha | Ejercicio y cálculo | Interpretación o límite |","|---|---|---|");
  const temas=[];
  for(const [i,t] of datos.entries()){
    const codigo=id+"."+String(i+1).padStart(2,"0");
    assert.ok(t.titulo && t.nucleo && t.requiere && t.puente && t.caso,codigo);
    for(const [k,min] of Object.entries({texto:3,pasos:3,errores:2,preguntas:2,test:2,fuentes:1})){
      assert.ok(t[k]?.length>=min,codigo+" "+k);
    }
    const nombreJS="f"+codigo.replace(".","-")+".js";
    llaves.push(`  "${codigo}": () => import("./${nombreJS}"),`);
    const linea=`import temas from "../../avanzado/b${id}.js";\nimport {unidad} from "../../avanzado/unidad.js";\nexport default unidad("${codigo}",temas[${i}]);\n`;
    await writeFile(new URL("fichas/"+nombreJS,raiz),linea);
    temas.push({t:t.titulo,n:i<2&&id!==23?3:4,k:t.nucleo,b:t.fuentes[0][0]});
    const limpiar=s=>s.replaceAll("|","\\|").replaceAll("\n"," ");
    registro.push(`| ${codigo} | **${limpiar(t.caso)}**. ${limpiar(t.pasos[1][1])} | ${limpiar(t.pasos.at(-1)[1])} |`);
  }
  bloques.push({id,nombre,resumen,area:"avance",temas});
  registro.push("");
}
registro.push(`Las fichas 22.13, 23.13, 24.09 y 24.10 se comprueban con **npm run contrastar:360** junto a los laboratorios fiscal y de recesiones.

### Profundización de IA e input-output

Las veinte fichas de los bloques 22 y 24 añaden sesenta casos y ochenta preguntas. Las soluciones numéricas se contrastan con claves separadas en \`pruebas/aplicados.test.mjs\`. En 22.10 se reconstruye cada pronóstico con la serie truncada antes del mes objetivo. En 24.05 se comprueba cada balance de producto y el multiplicador de la tabla 7 del INE. Los supuestos, unidades y procedimientos de reproducción se describen en el [manual de prácticas](../practicas/avanzado/README.md).

### Profundización de comercio exterior y finanzas cuantitativas

En las veinte fichas de los bloques 25 y 26 se comprueban 120 resultados numéricos. En 25.10 se reconcilian las filas de CORES y se verifica cada balance de volumen. En 26.04 se comprueban la cronología de las ventanas, las excepciones y el estadístico de Kupiec. El [manual](../practicas/avanzado/README.md) documenta las réplicas de los 336 escenarios de suministro y las 6000 previsiones diarias.

### Profundización de comportamiento y vivienda

Los bloques 27 y 28 añaden 48 talleres con 96 respuestas numéricas y 64 preguntas. En 27.07 se contrastan las estimaciones de tres paneles y 36 intervalos. En 28.02 se verifican la cuota y la descomposición del cambio de esfuerzo en 2916 escenarios. El [manual](../practicas/avanzado/README.md) explica las fuentes, los supuestos y las réplicas en R y Python.

### Energía, demografía y estadística oficial

Las últimas 28 fichas aportan 84 casos, 168 respuestas numéricas y 112 preguntas. En 29.08 se comprueba la escala y el cierre de la matriz de emisiones. En 30.05 se reconstruyen las trayectorias demográficas desde una base común. En 31.09 se cotejan las primeras dos entregas de cada trimestre de la CNTR de 2024 y 2025. En total, los bloques 20 a 31 cuentan con 128 seminarios, 384 ejercicios y doce proyectos de bloque, además de los laboratorios de duración del desempleo, riesgo bancario y detección de recesiones. Ver [manual de prácticas](../practicas/avanzado/README.md).
`);
const idx=new URL("fichas/index.js",raiz),s=await readFile(idx,"utf8");
const ant=s.replace(/  \/\/ Inicio ampliación[\s\S]*?  \/\/ Fin ampliación\n/,"");
await writeFile(idx,ant.replace("const CARGADORES = {\n",m=>m+"  // Inicio ampliación\n"+llaves.join("\n")+"\n  // Fin ampliación\n"));
await writeFile(new URL("especializacion.js",raiz),"// Generado por herramientas/ampliacion.mjs\nexport default "+JSON.stringify(bloques,null,2)+";\n");
await writeFile(new URL("../../revision/ampliacion.md",raiz),"# Ejercicios de especialización\n\nLas "+llaves.length+" fichas incluyen un caso didáctico. Este índice recoge el paso de cálculo y la lectura del resultado. Las fuentes se encuentran en cada ficha. Los "+bloques.length+" [simuladores con datos reales](../practicas/avanzado/README.md) se comprueban por separado en R y Python.\n\n"+registro.join("\n"));
