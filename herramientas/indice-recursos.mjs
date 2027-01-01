// Solo metadatos. Los datos, modelos y soluciones permanecen en sus módulos.
import {casos as biblioteca} from "../src/datos/biblioteca.js";
import {existsSync,writeFileSync} from "node:fs";
import {especializaciones} from "../src/especializaciones.js";
import {nombres} from "../src/casosRecorridos.js";
import {expedientes} from "../src/avanzado/expedientes.js";
import {casos} from "../src/avanzado/modelos.js";
import {TALLERES} from "../src/coyuntura.js";
import {CASOS} from "../src/practica.js";
import {episodios,tiempo} from "../src/multimedia.js";
import {audios,cursos} from "../src/magistrales.js";
import {estudios} from "../src/investigacion.js";
import {mandatos} from "../src/mandatos.js";
import {casosSim} from "../src/simulaciones.js";
import {casosTribunal} from "../src/tribunal.js";
import {temasTFG} from "../src/lineasTFG.js";
import {ITINERARIOS} from "../src/itinerarios.js";

const recursos=[],esquemas={};
function agregar(tipo,ruta,titulo,duracion,nivel,fuente,temas="",fichas=[]){
  recursos.push({tipo,url:"#/"+ruta,titulo,duracion,nivel,fuente,temas,fichas});
}
for(const [id,e] of Object.entries(especializaciones))agregar("Especialización","especializaciones/"+id,e.titulo,"4 seminarios",4,e.fuente,e.tema+" proyecto defensa oral R Python máster",e.fichas);
agregar("Estudio de caso","estudios/pge","Presupuestos Generales del Estado · 2023","14 capítulos",2,"BOE · IGAE · Eurostat","PGE Hacienda pública presupuesto ejecución gasto impuestos ingresos becas pensiones vivienda deuda déficit PIB SEC 2010",["18.01","18.02","18.03","18.04","18.05","18.06","18.07","18.08","18.09","3.11","13.01"]);
agregar("Caso empresarial","estudios/telefonica","Telefónica · Inversión y ventas","25 min",3,"Telefónica 2024","CapEx ingresos intensidad inversión R Python",["7.03"]);
agregar("Caso empresarial","estudios/santander","Santander · Ratio de eficiencia","25 min",3,"Santander 2024","Costes entidad bancaria ingresos R Python",["6.08"]);
agregar("Caso empresarial","estudios/nike","Nike y el precio de crecer","10 capítulos",2,"NIKE · 10-K 2025","Desayuno Royale estrategia margen inventario valoración descuento de flujos WACC PER",["5.05","5.10","6.08","7.04","7.05","7.08","7.09","9.02","9.04","9.07","9.08","2.05","6.01","8.05"]);
for(const c of biblioteca)agregar("Estudio de caso","estudios/"+c.id,c.titulo,c.id==="svb"||existsSync("src/expedientes/"+c.id+".js")?"10 apartados":"Taller",2,new URL(c.fuente).hostname,c.id+" "+c.pregunta+" "+c.variable,c.temas);
const lab="laboratorio/";
const temas={
  valoracion:"VAN tesorería circulante flujos de caja descuento",
  reforma:"Diferencias en diferencias temporalidad EPA",
  prevision:"horas revisiones PIB nowcasting",
  pensiones:"cotizaciones empleo financiación",
  registros:"horas afiliación EPA",
  energia:"VAN inversión electricidad",
  cartera:"volatilidad DAX CAC riesgo",
  fiscal:"deuda intereses saldo SEC",
  vivienda:"hipoteca riesgo tipos"
};
agregar("Proyecto","proyectos/pib","Estimar y revisar el PIB trimestral","3–4 h",4,"INE · CNTR","avance horas revisiones previsión productividad",["4.05","4.06","10.09","15.08","23.11","31.09"]);
for(const [k,p] of Object.entries(expedientes)){
  esquemas[k]={opciones:p.opciones,control:p.control.slice(1,4),valores:p.ejercicios.length,rubrica:p.criterios.length};
  agregar("Proyecto","proyectos/"+k,p.titulo,"2–3 h",4,k==="prevision"?"INE":p.fuentes[0][0],p.area+" "+temas[k],p.fichas);
}
agregar("Recorrido","recorridos/cierre",nombres.cierre,"4 semanas + 7 días",3,"INE · CNTR","D.1 remuneración horas productividad revisiones coste laboral unitario CLU composición",["10.09","10.15","13.04","21.04"]);
agregar("Recorrido","recorridos/consejo",nombres.consejo,"4 semanas + 7 días",3,"Empresa simulada","tesorería VAN inversión circulante liquidez automatización divisas",["5.05","6.06","6.11","7.03","7.11"]);
for(const [k,c] of Object.entries(temasTFG))agregar("TFG",lab+"tfg/"+k,c.titulo,"6–16 sem",4,c.fuente,c.area+" "+c.objetivo+" "+({rentas:"D.1 remuneración horas",pib:"revisiones",formacion:"NSW",cartera:"DAX CAC",circulante:"Nike proveedores clientes existencias ventas 10-K"})[k]);
for(const [k,c] of Object.entries(casosTribunal))agregar("Integrador",lab+"integradores/"+k,c.titulo,c.tiempo+" min",3,c.fuente,c.area+" "+({empresa:"inversión VAN tesorería liquidez",politica:"diferencias en diferencias empleo",pib:"revisiones horas PIB previsión",rentas:"D.1 horas salarios"})[k]);
for(const [k,c] of Object.entries(estudios)){
  const fuente=({minimo:"Card y Krueger",formacion:"Dehejia y Wahba",anticipacion:"NSW · Dehejia y Wahba",incertidumbre:"survey · INE"})[k]||"INE";
  agregar("Estudio",lab+"investigacion/"+k,c.titulo,"60–90 min",4,fuente,[c.tipo,c.encargo,k==="conciliacion"?"D.1 Denton Chow-Lin":"",k==="pib"?"revisiones":""].join(" "),c.fichas);
}
agregar("Estudio",lab+"investigacion/benchmarking","Benchmarking y reconciliación multivariante","90 min",4,"INE","Denton proporcional Chow-Lin restricciones jerárquicas simultáneas D.1 servicios ramas CNTR revisiones GLS",["15.09","15.10","16.04","10.09"]);
agregar("Estudio",lab+"investigacion/cierre","El cierre trimestral, rama a rama","90 min",4,"INE y simulación","Denton Cholette-Dagum covarianza AR(1) antigüedad multivariante simulador producción benchmarking reconciliación restricciones blandas jerarquía A10 A15 revisiones históricas CSV CNTR",["15.09","15.10","16.04","10.09"]);
agregar("Estudio",lab+"investigacion/metodos","¿Qué método recupera mejor el trimestre?","90 min",4,"INE","Denton proporcional Cholette-Dagum Chow-Lin evaluación retrospectiva benchmarking horas ajuste estacional CNTR A10",["15.09","15.10","10.09"]);
agregar("Estudio",lab+"investigacion/revisiones","¿Cuánto cambia la primera cifra?","40 min",4,"INE","revisiones CNTR persistencia sesgo estabilidad error MAE RMSE PIB ETC D.1 horas",["10.15","15.08","23.11"]);
agregar("Estudio",lab+"investigacion/turismo","Prever la demanda turística europea","90 min",4,"Eurostat","turismo pernoctaciones Kalman espacio de estados frecuencias mixtas previsiones jerárquicas MinT WLS bottom-up top-down",["16.04","23.11"]);
agregar("Estudio",lab+"investigacion/conjunto","Ajuste estacional y benchmarking conjunto","90 min",4,"INE","D.1 remuneración A10 CNTR espacio de estados modelo estructural suavizado Kalman reconciliación multivariante restricciones anuales trimestrales incertidumbre",["15.09","15.11","16.04","23.06","23.07"]);
agregar("Estudio",lab+"investigacion/reformairpf","Reforma del IRPF en Madrid","90 min",4,"AEAT 2024","Microsimulación fiscal tipos marginales efectivos prestaciones",["17.03","17.11","17.12"]);
agregar("Estudio",lab+"investigacion/recesiones","Detección mensual de recesiones","120 min",4,"FRED","Markov logit probit probabilidad Brier k medias aprendizaje no supervisado paro producción industrial rupturas NBER Sahm tiempo real falsas alarmas validación temporal",["4.12","22.01","22.13","23.06","23.12","23.13"]);
agregar("Estudio",lab+"investigacion/fusiones","Demanda, poder de mercado y fusiones","90 min",4,"Ecdat","Cournot HHI elasticidad Lerner oligopolio excedente eficiencia concentración",["2.02","2.07","2.08","7.10"]);
agregar("Estudio",lab+"investigacion/bvar","Predicción con un VAR bayesiano","120 min",4,"FRED","BVAR normal Wishart intervalos credibilidad contracción validación temporal",["4.15","23.01","23.10","23.12"]);
agregar("Estudio",lab+"investigacion/mesa","Mesa de análisis estadístico","90 min",4,"FRED y Synth","Regresión MCO predicción series temporales retardos diferencias logaritmos comparación de modelos residuos HC1 Durbin Watson robustez sensibilidad bootstrap por bloques Monte Carlo intervalos predictivos cobertura",["4.05","4.06","4.09","4.16","23.12"]);
agregar("Estudio",lab+"investigacion/espacial","¿Se parecen las economías vecinas?","90 min",4,"Synth","econometría espacial mapa regional Moran SAR SEM contigüidad convergencia",["4.06","10.13","11.10"]);
agregar("Estudio",lab+"investigacion/sintetico","Un control sintético para el País Vasco","90 min",4,"Synth","Abadie Gardeazabal placebos contrafactual donantes RMSPE",["20.07","10.13"]);
agregar("Estudio",lab+"investigacion/desigualdad","¿Cómo se distribuye el gasto de los hogares?","90 min",4,"Ecdat","Lorenz Gini Theil S80 S20 hogares redistribución bienestar",["10.11","12.06","2.14"]);
agregar("Estudio",lab+"investigacion/estructural","Proyecciones locales, signos y descomposición histórica","120 min",4,"FRED","Jordà BVAR SVAR identificación restricciones de signo impulso respuesta Newey West HAC descomposición histórica contrafactual tipos",["3.08","23.01","23.03","23.04","23.05","23.10"]);
agregar("Estudio",lab+"investigacion/monetario","Impulsos monetarios y descomposición de la varianza","120 min",4,"FRED","BVAR estructural SVAR Cholesky FEVD impulso respuesta IRF shock política monetaria FEDFUNDS perturbaciones bandas posteriores",["3.08","3.13","3.16","23.01","23.03","23.04","23.10"]);
agregar("Estudio",lab+"investigacion/curva","Curva de tipos y alertas de recesión","90 min",4,"FRED","Kim Wright tipos interés diferencial prima de riesgo estructura temporal inversión señales recesiones",["8.02","8.03","23.12"]);
agregar("Estudio",lab+"investigacion/banca","Comité de riesgos bancarios","90 min",4,"Santander · Pilar 3","PD LGD EAD crédito capital estrés bancario solvencia liquidez impago APR CET1 LCR HQLA pruebas de resistencia",["8.10","26.10","26.11","26.12","26.13","26.14"]);
agregar("Estudio",lab+"investigacion/duracion","Duración del desempleo y vuelta al trabajo","90 min",4,"McCall · Ecdat","Kaplan Meier Cox supervivencia censura reempleo solicitud prestación riesgo Breslow Efron",["21.05","21.06","21.11","21.12"]);
agregar("Estudio",lab+"investigacion/fabrica","Dirigir una fábrica de muebles","90 min",4,"R · trees","optimización entera producción turnos capacidad inventario bancos mesas margen precio sombra",["4.13","4.14","9.09","9.12","9.14","9.15","9.16","9.17"]);
for(const [k,c] of Object.entries(mandatos))agregar("Simulación",lab+"simulaciones/"+k,c.titulo,"35 min",3,k==="fondo"?"EuStockMarkets":"Caso docente",c.rol+" "+c.mision+" "+k,c.fichas);
for(const [k,c] of Object.entries(casosSim))agregar("Simulación",lab+"simulaciones/"+k,c.titulo,"30 min",3,"Caso docente",c.tema+" "+c.encargo+" "+k,c.fichas);
agregar("Simulación",lab+"datos/comite","Comité de política monetaria","30 min",3,"Caso docente","tipos inflación BCE");
agregar("Simulación",lab+"arlanza","Dirigir Distribuciones Arlanza","50 min",3,"Caso docente","tesorería empresa caja financiación");
agregar("Taller",lab+"datos/cnae","La masa salarial, rama a rama","50 min",4,"INE","EPA ETCL CNTR CNAE 2009 2025 D.11 sueldos puestos composición ramas de actividad aportaciones",["10.09","10.15","21.04","21.05"]);
agregar("Taller",lab+"datos/fuentes","Integrar EPA, afiliación, ETCL y CNTR","50 min",4,"INE y TGSS","Empleo asalariado puestos horas D.11 masa salarial coste salarial indicador sintético comité técnico",["10.02","10.15","21.05","31.01","31.05"]);
agregar("Taller",lab+"datos/produccion","Cierre de empleo y rentas · CNTR 2026T3","45 min",4,"INE","D.1 D.11 D.12 ETC salarios ajuste estacional cotizaciones revisión TRAMO-SEATS",["10.15","10.09","15.03","21.04"]);
agregar("Taller",lab+"datos/triangulo","Triángulo de revisiones de la CNTR","25 min",4,"INE","horas ETC D.1 productividad remuneración media anexos ediciones",["10.15","15.08","23.11"]);
agregar("Taller",lab+"datos/ediciones","Qué sabíamos ese día · Ediciones de la CNTR y control de calidad","50 min",4,"INE · CNTR y CNA","D.1 D.11 D.12 PIB horas ETC metodología avance revisiones sesgo previsión",["10.15","13.04","23.11"]);
agregar("Taller",lab+"datos/sql","La fila que cambia el total · SQL y visualización","35 min",3,"INE · CNTR","SQLite duplicados unión ramas D.1 horas remuneración gráficos",["21.04","10.15"]);
agregar("Taller",lab+"datos/cierre","Cierre trimestral de la CNTR","50 min",4,"INE","D.1 horas PIB revisiones previsión rentas");
agregar("Taller",lab+"datos/europa","Panel europeo","25 min",3,"Eurostat · BCE · Banco de España","PIB tipos inflación");
for(const c of TALLERES)agregar("Taller",lab+"datos/"+c.id,c.titulo,"25 min",3,c.fuente,c.linea+" "+({ramas:"D.1",rentas:"D.1",clu:"CLU horas",revisiones:"revisiones"}[c.id]||""),c.fichas);
for(const c of CASOS)agregar("Práctica",lab+c.id,c.titulo,"15 min",2,"Caso docente",c.objetivo+" "+c.area,[c.id]);
for(const c of casos)agregar("Simulador",lab+"avanzado/"+c.id,c.titulo,"30 min",4,"Laboratorio "+c.id,c.metodo+" "+c.datos.slice(0,100),[c.tema]);
for(const [k,c] of Object.entries(episodios))agregar("Audio","multimedia/"+k,c.titulo,tiempo(audios[k].duracion)+" min"+(audios[k].lectura?" + lectura":""),2,"Aula",c.materia+" "+c.pregunta,[k]);
for(const [k,c] of Object.entries(cursos))agregar("Clase","multimedia/clase/"+k,c.titulo,c.url?"19 min":"25 min",3,"Aula",c.pasos.map(v=>v.titulo).join(" "),c.pasos.map(v=>v.ficha||v.id));
for(const c of ITINERARIOS)agregar("Itinerario","ruta/"+c.id,c.titulo,"3 etapas",1,"Plan de estudios",c.meta,c.tramos.flat().filter(Boolean));
if(new Set(recursos.map(r=>r.url)).size!==recursos.length)throw Error("Destino duplicado");
writeFileSync(new URL("../src/datos/recursosCampus.js",import.meta.url),
  "// Generado por herramientas/indice-recursos.mjs\nexport const esquemas="+JSON.stringify(esquemas,null,2)+";\nexport const recursos=[\n"+recursos.map(r=>JSON.stringify(r)).join(",\n")+"\n];\n");
console.log(recursos.length+" recursos transversales");
