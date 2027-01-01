import {proyecto} from "../src/tfg.js";
import {nuevoEnsayo} from "../src/notasEdiciones.js";
import {empezar,blanco} from "../src/recorridos.js";
import {casosRecorridos} from "../src/casosRecorridos.js";
import {hoyISO} from "../src/repaso.js";
import * as indiceBusqueda from "../src/datos/busqueda.js";
import {nuevoProyecto} from "../src/trabajos.js";
import banco from "../src/datos/preguntas.js";
import {preparar,indiceTest} from "../src/evaluacion.js";
import {TALLERES,ARCHIVOS} from "../src/coyuntura.js";
import {readFile,writeFile} from "node:fs/promises";
import {ITINERARIOS} from "../src/itinerarios.js";
import test from "node:test";
import assert from "node:assert/strict";
import {createElement as h} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {build} from "vite";
import {mkdtemp,rm} from "node:fs/promises";
import {pathToFileURL} from "node:url";
import {resolve,join} from "node:path";
import {CASOS} from "../src/practica.js";
import {TEMAS} from "../src/datos/temario.js";
import {cargarFicha} from "../src/datos/fichas/index.js";

test("React genera el plan, el bloque 19, todos los laboratorios, la prueba y todas las fichas",async t=>{
  const dir=await mkdtemp(resolve(".prueba-"));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const nombres=["Plan","Bloque","Ficha","Laboratorio","Itinerarios","Ruta","Examen","Progreso","Inicio","EvaluacionGuiada","Navegacion","Refuerzo","Competencias","Multimedia","Simulaciones","Investigacion","TFG","Trabajos","Buscador","Proyectos","Recorridos","Ediciones","TallerSQL","Evidencias"];
  const input=Object.fromEntries(nombres.map(n=>[n,resolve("src/componentes/"+n+".jsx")]));
  await build({configFile:false,logLevel:"error",build:{ssr:true,outDir:dir,rollupOptions:{input,output:{entryFileNames:"[name].mjs"}}}});
  const vista=async nombre=>(await import(pathToFileURL(join(dir,nombre+".mjs")))).default;
  const [Plan,Bloque,Ficha,Laboratorio,Itinerarios,Ruta,Examen,Progreso,Inicio,EvaluacionGuiada,Navegacion,Refuerzo,Competencias,Multimedia,Simulaciones,Investigacion,TFG,Trabajos,Buscador,Proyectos,Recorridos,Ediciones,TallerSQL,Evidencias]=await Promise.all(nombres.map(vista));
  const props={historial:{},estudiados:{},repaso:{}};
  const render=(componente,datos)=>renderToStaticMarkup(h(componente,{...props,...datos}));
  for(const [id,casos] of Object.entries(casosRecorridos)){
    const r=empezar("2026-01-01"),ver=()=>render(Recorridos,{id,registros:{[id]:r}});
    assert.ok(render(Recorridos,{}).includes("#/recorridos/"+id));
    for(const [i,c] of casos.entries()){
      const html=ver();
      assert.ok(html.includes(c.titulo)&&!html.includes(c.modelo));
      if(i===3)assert.ok(html.includes("Solo cronómetro")&&html.includes("Alternativa escrita"));
      if(i===4)assert.ok(!html.includes("Pedir una pista"));
      const e={...blanco(),valores:c.metas.map(String),opcion:c.correcta,texto:"Conclusión",confianza:"70",envio:"2026-02-01",oral:i===3,rubrica:i===3?[2,1,1,2]:[2,1]};
      r.etapas[i]=e;
      assert.ok(ver().includes("4 de 4 controles correctos"));
      assert.ok(ver().includes(id+"-"+(i+1)+".py"));
      if(i===3){
        e.cierre=hoyISO();
        assert.ok(ver().includes("Informe y defensa entregados")&&!ver().includes(casos[4].titulo));
      }
      e.cierre="2026-02-01";
      if(i<3)r.etapas.push(blanco());
    }
    assert.ok(ver().includes("Recorrido completado"));
  }
  const {Archivo}=await import(pathToFileURL(join(dir,"Ediciones.mjs")));
  const antes=render(Archivo,{fecha:"2026-10-29"});
  assert.ok(antes.includes("aún no contiene")&&!antes.includes("218481"));
  const octubre=render(Archivo,{fecha:"2026-12-22"});
  assert.ok(octubre.includes("CNTR7362")&&!octubre.includes("2026-12-23")&&!octubre.includes("23/12/2026"));
  const diciembre=render(Archivo,{fecha:"2026-12-23"});
  assert.ok(diciembre.includes("2026-12-23")&&diciembre.includes("n = 11")&&diciembre.includes("− CNA"));
  const nota=render(Ediciones,{});
  assert.ok(nota.includes("Fijar previsión")&&!nota.includes("30/10/2026"));
  const borradores={"ed-nota":JSON.stringify({...nuevoEnsayo(),nota:"PIB",tasa:"0,5",fase:1})};
  const avance=render(Ediciones,{borradores});
  assert.ok(avance.includes("30/10/2026")&&!avance.includes("23/12/2026"));
  assert.ok(render(TallerSQL,{}).includes("HAVING COUNT(*)"));
  const grafico=render(TallerSQL,{borradores:{"ed-sql-paso":"2","ed-sql-titulo":"Horas & salarios"}});
  assert.ok(grafico.includes("servicios.svg")&&grafico.includes("Horas%20%26amp%3B%20salarios"));
  const trimestre="pib/2025T4";
  const estado={...props,proyectos:{[trimestre]:{...nuevoProyecto(trimestre),paso:1,motivo:"Decisión guardada"}}};
  for(const s of [render(Inicio,{estado,banco}),render(Trabajos,{estado}),render(Buscador,{estado,inicial:"revisiones",indiceBusqueda})])
    assert.ok(s.includes("#/proyectos/pib/2025T4"));
  const modulo=await import(pathToFileURL(join(dir,"Trabajos.mjs")));
  const conflicto=render(modulo.RevisarCopia,{local:estado,copia:{sesion:true,estado:{proyectos:{[trimestre]:{...nuevoProyecto(trimestre),motivo:"Otra decisión"}}}}});
  for(const texto of ["Decisión guardada","Otra decisión","disabled","Conservar selección"])assert.ok(conflicto.includes(texto));
  const resumen=render(modulo.RevisarCopia,{local:props,copia:{estado,resumen:{estudiados:0,repaso:0,descartados:1}}});
  assert.match(resumen,/1 trabajo\./);
  assert.match(resumen,/Entradas inválidas descartadas · 1/);
  const retomado=render(Proyectos,{id:"pib",periodo:"2025T4",proyectos:estado.proyectos});
  assert.ok(retomado.includes("Contrasta la primera cifra")&&retomado.includes("Decisión guardada"));
  assert.match(render(Buscador,{estado,inicial:"tesorería",indiceBusqueda}),/simulaciones\/tesoreria/);
  const legado={"tfg-0":"Mi pregunta","inv-pib-1":"Mi investigación"};
  const entrada=render(Inicio,{estado:{...props,borradores:legado},banco});
  assert.ok(!entrada.includes("#/ficha/inv-")&&!entrada.includes("#/ficha/tfg-"));
  assert.ok(entrada.includes("#/laboratorio/tfg/pib"));
  assert.ok(render(TFG,{id:"pib",borradores:legado}).includes("Mi pregunta"));
  assert.match(render(TFG,{id:"pib"}),/pasado del PIB/);
  for(const id of ["pib","rentas","formacion","cartera","circulante"]){
    assert.ok(render(TFG,{}).includes("#/laboratorio/tfg/"+id));
    const cerrado=render(TFG,{id});
    assert.ok(cerrado.includes("Registrar hipótesis")&&!cerrado.includes("-principal.py")&&!cerrado.includes("Memoria-TFG-"));
    const s=render(TFG,{id,trabajos:{[id]:{...proyecto(id),apertura:1000}}});
    for(const texto of ["Fecha de inicio","Empezar hoy","Defensa ante el tribunal","Solo cronómetro","Descargar memoria","-principal.py","-principal.R","-principal.csv","Autoevaluación sobre 100"])assert.ok(s.includes(texto),texto);
    assert.ok(!s.includes("Contrastar con la respuesta de referencia"));
  }
  assert.ok(render(Evidencias,{estado:{}}).includes("Carpeta de evidencias"));
  assert.ok(render(Trabajos,{estado:{}}).includes("#/evidencias"));
  const {Portada}=await import(pathToFileURL(join(dir,"Evidencias.mjs")));
  const pieza={titulo:"Mi resultado",incluir:true,anexo:"rentas",pregunta:"Pregunta",datos:"Fuente",metodo:"Media",tabla:"Rama;Dato (pp)\nIndustria;1,1",conclusion:"Sube",sensibilidad:"Acortar serie",limite:"Redondeo"};
  const entrega=render(Portada,{c:{titulo:"Memoria",autor:"",piezas:[pieza,{...pieza,incluir:false,titulo:"PRIVADO"}]}});
  for(const s of ["Imprimir o guardar PDF","Tabla-1.csv","TFG-rentas-alternativa.R","TFG-rentas-principal.py","Protocolo-rentas.txt","Industria"])assert.ok(entrega.includes(s),s);
  assert.ok(!entrega.includes("PRIVADO"));
  const portada=render(Inicio,{estado:props,banco});
  const lateral=render(Navegacion,{ruta:{vista:"plan"}});
  for(const enlace of ["#/plan","#/diagnostico","#/desarrollo","#/proyectos/pib","#/ajustes"])assert.ok(portada.includes(enlace));
  for(const enlace of ["#/ruta","#/repaso","#/proyectos","#/examen","#/progreso"])assert.ok(lateral.includes(enlace));
  assert.match(render(EvaluacionGuiada,{vista:"diagnostico",estado:props,banco}),/Empezar diagnóstico/);
  assert.match(render(EvaluacionGuiada,{vista:"desarrollo",estado:props,banco}),/Empezar examen/);
  assert.ok(lateral.includes("#/competencias"));
  assert.ok(lateral.includes("#/multimedia"));
  assert.ok(render(Multimedia,{}).includes("#/multimedia/15.09"));
  for(const [id,titulo] of [["cierre","Cierre trimestral"],["integrador","equivocó el equipo"],["investigacion","Abriendo TFG"]]){
    assert.ok(render(Laboratorio,{id:"datos/"+id}).includes(titulo));
  }
  for(const id of ["pib","rentas","empresa","politica"]){
    const caso=render(Laboratorio,{id:"integradores/"+id});
    assert.match(caso,/Pasar a la defensa/);
    assert.ok(!caso.includes("Informe de referencia"));
    const d={valores:Array(6).fill("2"),informe:"Dictamen de prueba",replica:"",modo:"",fase:"defensa",rubrica:Array(6).fill(null)};
    const fase=(actual,historial=[])=>render(Laboratorio,{id:"integradores/"+id,integradores:{[id]:{actual,historial}}});
    assert.match(fase(d),/Solo cronómetro/);
    assert.ok(!fase(d).includes("Informe de referencia"));
    assert.match(fase({...d,modo:"texto"}),/Réplica escrita/);
    const revision={...d,modo:"oral",fase:"revision"};
    assert.match(fase(revision),/Informe de referencia/);
    assert.match(fase(revision),/Guardar resultado/);
    const acta=fase(null,[{...revision,fecha:123456,rubrica:Array(6).fill(2)}]);
    assert.match(acta,/Descargar acta/);
    assert.match(acta,/Dictamen de prueba/);
    assert.match(acta,/Nuevo intento/);
    assert.ok(render(Laboratorio,{id:"integradores"}).includes("#/laboratorio/integradores/"+id));
  }
  for(const id of ["pib","tipos"]){
    assert.ok(render(Multimedia,{}).includes("#/multimedia/clase/"+id));
    const abierta=render(Multimedia,{clase:id});
    assert.match(abierta,/Tu predicción/);
    assert.doesNotMatch(abierta,/Escuchar desde la solución/);
  }
  assert.match(render(Laboratorio,{id:"datos/europa"}),/Panel europeo/);
  assert.match(render(Laboratorio,{id:"datos/comite"}),/Reunión 1 de 3/);
  assert.match(render(Laboratorio,{id:"datos/comite",borradores:{"comite-votos":"mmm"}}),/Empate con el tipo constante/);
  const indiceInv=render(Investigacion,{});
  assert.ok(render(Laboratorio).includes("#/laboratorio/investigacion"));
  for(const id of ["minimo","formacion","pib","nowcasting","ajuste","conciliacion","anticipacion","incertidumbre"]){
    assert.ok(indiceInv.includes("#/laboratorio/investigacion/"+id));
    const pagina=render(Investigacion,{id});
    for(const sufijo of [".py",".R",".csv"])assert.ok(pagina.includes("investigacion-"+id+sufijo));
    assert.ok(pagina.includes("cuaderno-"+id+".txt"));
  }
  const corte=render(Investigacion,{id:"pib",borradores:{"inv-pib-modelo":"2026-10-30|4"}});
  assert.ok(corte.includes("avCNTR3T26.htm")&&!corte.includes("/CNTR3T26.htm"));
  const temprana=render(Investigacion,{id:"nowcasting",borradores:{"inv-nowcasting-modelo":"2024T2|0|8|0"}});
  assert.ok(temprana.includes("ICM0424.htm")&&!temprana.includes("ICM0524.htm")&&!temprana.includes("avCNTR2T24")&&!temprana.includes("2026-10-06"));
  const retoPib=render(Investigacion,{id:"nowcasting",borradores:{"inv-nowcasting-prevision-2026T3|2|0|1":"0.4"}});
  assert.ok(retoPib.includes("avCNTR3T26.htm")&&retoPib.includes("0,200 pp"));
  const indiceSim=render(Simulaciones,{});
  assert.ok(render(Laboratorio).includes("#/laboratorio/simulaciones"));
  for(const id of ["bce","airef","cnmc","supervision","direccion","fondo"]){
    assert.ok(indiceSim.includes("#/laboratorio/simulaciones/"+id));
    const inicio=render(Simulaciones,{id});
    assert.match(inicio,/Decisión 1 de 5/);
    assert.doesNotMatch(inicio,/Reproduce tu mandato|Se revelan los cierres|3995/);
    const fin=render(Simulaciones,{id,borradores:{["sim-"+id+"-pasos"]:"01210"}});
    assert.match(fin,/Evaluación del mandato/);
    for(const suf of [".py",".R",".csv"])assert.ok(fin.includes("mandato-"+id+suf)&&fin.includes("alternativa-"+id+suf));
  }
  for(const id of ["tesoreria","cartera","politicas"]){
    assert.ok(indiceSim.includes("#/laboratorio/simulaciones/"+id));
    const inicioSim=render(Simulaciones,{id});
    assert.match(inicioSim,/Ronda 1 de 3/);
    assert.doesNotMatch(inicioSim,/Reproduce tus tres decisiones|Resultado de la ronda/);
    if(id==="politicas")assert.ok(!inicioSim.includes("2025"));
    const final=render(Simulaciones,{id,borradores:{["sim-"+id+"-pasos"]:"102"}});
    assert.match(final,/Resultado de la ronda 3/);
    assert.match(final,/Reproduce tus tres decisiones/);
    assert.ok(final.includes("sim-"+id+".py")&&final.includes("sim-"+id+".R"));
  }
  const segunda=render(Multimedia,{empresa:true});
  for(const episodio of ["6.11","7.03","7.11","8.05","8.02","9.01"]){
    assert.ok(segunda.includes("#/multimedia/"+episodio));
    const vista=render(Multimedia,{episodio});
    for(const texto of ["1 min de exposición","./audio/"+episodio+".mp3","Defender mi decisión","Transcripción"])assert.ok(vista.includes(texto),texto);
    if(episodio==="9.01")assert.equal(vista.match(/<textarea/g).length,2);
  }
  const clase=render(Multimedia,{episodio:"10.09"});
  for(const texto of ["Animar cambio","Solo cronómetro","./audio/10.09.mp3"])assert.ok(clase.includes(texto));
  assert.ok(render(Competencias,{estado:props}).includes("#/competencias/riesgo"));
  const riesgo=render(Competencias,{grupo:"riesgo",estado:{...props,estudiados:{"26.04":"2025-01-01"}}});
  assert.ok(riesgo.includes("#/practicar/26.04"));
  assert.ok(riesgo.includes("#/repaso/26.04"));
  assert.ok(render(Progreso,{banco,estado:{}}).includes("Abrir mapa"));
  const indice=indiceTest(banco);
  assert.match(render(Refuerzo,{ruta:{},indice}),/Cuaderno de errores/);
  const reto=render(Refuerzo,{ruta:{tema:"26.04"},indice});
  assert.match(reto,/Empezar reto/);
  assert.match(reto,/#\/ficha\/4\.11/);
  const e=preparar(indice,{bloque:19,cantidad:5});
  const muestra=x=>render(Examen,{banco,lista:[x],intento:x.inicio});
  assert.match(render(Examen,{banco,bloque:19}),/Empezar examen/);
  assert.doesNotMatch(muestra(e),/Respuesta correcta/);
  assert.match(muestra({...e,fin:e.inicio+9000}),/Respuesta correcta/);
  assert.match(render(Progreso,{banco,estado:{}}),/Obtén tu primer diagnóstico/);
  assert.match(render(Plan),/Abrir laboratorio/);
  assert.match(render(Bloque,{id:19}),/Huellas digitales/);
  assert.match(render(Laboratorio),/Prueba mixta/);
  const avanzada=render(Laboratorio,{id:"avanzado"});
  for(const bloque of new Set(TEMAS.filter(t=>t.area==="avance").map(t=>t.bloque))){
    const id="avanzado/"+bloque;
    assert.ok(avanzada.includes("#/laboratorio/"+id));
    const pagina=render(Laboratorio,{id});
    assert.match(pagina,/Ver solución sin puntuar/);
    assert.doesNotMatch(pagina,/NaN|undefined|Infinity/);
    for(const ext of ["py","R"])assert.ok(pagina.includes('download="caso-'+bloque+'.'+ext+'"'));
    assert.ok(pagina.includes('download="'+bloque+'.csv"'));
    assert.ok(pagina.includes("#/examen/"+bloque));
  }
  assert.match(render(Laboratorio,{id:"examen"}),new RegExp("1 de "+CASOS.length));
  assert.match(render(Ruta),/Hacer la prueba de nivel/);
  const selector=render(Itinerarios,{id:"nivel"});
  const menu=render(Laboratorio);
  for(const r of ITINERARIOS){
    assert.ok(selector.includes("#/ruta/"+r.id));
    const perfil={activo:r.id,resultados:{[r.id]:{puntos:[0,1,2],fecha:"2026-12-22"}}};
    assert.match(render(Itinerarios,{perfil,id:r.id}),/3 de 6 aciertos/);
    assert.ok(render(Plan,{perfil}).includes("#/ruta/"+r.id));
  }
  async function comprobarCSV(html){
    const encontrado=html.match(/download="([^"]+\.csv)" href="data:text\/csv;charset=utf-8,([^"]+)"/);
    if(!encontrado)return;
    const [,nombre,datos]=encontrado;
    const csv=decodeURIComponent(datos);
    const filas=csv.trim().split(/\r?\n/);
    assert.ok(filas.length>1&&filas.every(f=>f.split(";").length===filas[0].split(";").length));
    assert.doesNotMatch(csv,/NaN|undefined|Infinity/);
    const archivo=resolve("practicas",nombre);
    if(process.env.GENERAR_EJEMPLOS==="1")await writeFile(archivo,csv.replaceAll("\r",""));
    assert.equal((await readFile(archivo,"utf8")).replaceAll("\r",""),csv.replaceAll("\r",""),nombre);
  }
  const catalogo=render(Laboratorio,{id:"datos"});
  assert.ok(menu.includes("#/laboratorio/datos")&&render(Plan).includes("#/laboratorio/datos"));
  for(const t of TALLERES){
    assert.ok(catalogo.includes("#/laboratorio/datos/"+t.id));
    const pagina=render(Laboratorio,{id:"datos/"+t.id});
    assert.ok(pagina.includes(t.titulo));
    assert.match(pagina,/Ver solución sin puntuar/);
    assert.doesNotMatch(pagina,/NaN|undefined|Infinity/);
    for(const k of t.archivos)assert.ok(pagina.includes(ARCHIVOS[k].nombre+".csv"));
    for(const [,nombre,csv] of pagina.matchAll(/download="([^"]+\.csv)" href="data:text\/csv;charset=utf-8,([^"]+)"/g)){
      assert.equal(await readFile(resolve("practicas/datos",nombre),"utf8"),decodeURIComponent(csv).replaceAll("\r",""));
    }
  }
  const empresa=render(Laboratorio,{id:"arlanza"});
  assert.match(empresa,/Cinco años al frente de Arlanza/);
  assert.match(empresa,/Arlanza-cinco-ejercicios.csv/);
  await comprobarCSV(empresa);
  for(const {id} of CASOS){
    assert.ok(menu.includes("#/laboratorio/"+id));
    const salida=render(Laboratorio,{id});
    assert.match(salida,/Resuélvelo tú/);
    if(!["5.14","13.04","10.09"].includes(id)&&!id.startsWith("19.")){
      assert.match(salida,/Descargar escenario/);
      await comprobarCSV(salida);
    }
    assert.doesNotMatch(salida,/NaN|undefined|Infinity/);
    if(id.startsWith("19."))assert.match(salida,/Comparar huellas|Firmar y verificar|Cifrar y probar apertura/);
  }
  for(const {codigo} of TEMAS){
    const ficha=await cargarFicha(codigo);
    const salida=render(Ficha,{ficha});
    assert.doesNotMatch(salida,/aria-label="[^"]*(?:undefined|NaN|Infinity)/,codigo);
    const replica=ficha.secciones.flatMap(s=>s.contenido).find(b=>b.tipo==="replica" && b.nombre?.startsWith("seminario-"));
    if(replica) for(const ext of ["csv","R","py"]){
      const nombre=replica.nombre+"."+ext;
      const enlace=salida.split('download="'+nombre+'"')[1]?.split(">")[0];
      const uri=enlace?.match(/href="data:[^,]+,([^"]+)"/)?.[1];
      assert.ok(uri,nombre);
      assert.equal(decodeURIComponent(uri),replica.archivos[ext],nombre);
    }
    assert.ok(salida.includes("Conecta esta ficha"),codigo);
    assert.ok(salida.includes("Marcar como estudiada"),codigo);
    for(const acceso of ["Índice de la ficha",">Practicar<",">Evaluar<"])assert.ok(salida.includes(acceso),codigo);
    assert.ok(!salida.includes("Tipo de bloque desconocido"),codigo);
    assert.doesNotMatch(salida,/<div class="destacado"><\/div>|<p class="fuente"><b><\/b>/,codigo);
    for(const t of TALLERES.filter(t=>t.fichas.includes(codigo)))assert.ok(salida.includes("#/laboratorio/datos/"+t.id));
    if(codigo==="5.14"){
      assert.match(salida,/OCDE, Taxing Wages/);
      assert.match(salida,/La nómina en la secuencia de cuentas/);
    }
    if(CASOS.some(c=>c.id===codigo))assert.ok(salida.includes("#/laboratorio/"+codigo));
  }
});
