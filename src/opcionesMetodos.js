import {mesa} from "./disenoEstadistico.js";
const sectores=["A · Agricultura","B–E · Industria","F · Construcción","G–I · Comercio, transporte y hostelería","J · Información","K · Finanzas","L · Inmobiliarias","M–N · Profesionales y auxiliares","O–Q · AAPP, educación y sanidad","R–T · Otros servicios"];
export const opciones={
  metodos:{titulo:"¿Qué método recupera mejor el trimestre?",tipo:"Benchmarking · CNTR",texto:"Oculta la remuneración trimestral. Compara tres métodos, cambia el orden del ajuste y cierra las diez ramas.",muestra:"52 trimestres",base:[3,90,0,0],campos:[
    ["Rama CNAE 2009",sectores],
    ["Persistencia AR(1)",{0:"0",50:"0,50",90:"0,90",99:"0,99"}],
    ["Periodo de evaluación",["2013–2025","2013–2019","2020–2021","2022–2025"]],
    ["Método para cerrar las ramas",["Denton proporcional","Chow-Lin","Cholette-Dagum","Ajuste posterior"]]
  ]},
  revisiones:{titulo:"¿Cuánto cambia la primera cifra?",tipo:"Revisiones · Estadística oficial",texto:"Compara el avance con la segunda estimación y comprueba cuánto pesa la revisión más grande en el diagnóstico.",muestra:"11 pares de ediciones",base:[2,5],campos:[
    ["Variación intertrimestral",["PIB en volumen","Horas trabajadas","Remuneración de asalariados","Puestos ETC"]],
    ["Primer tramo",{4:"4 trimestres",5:"5 trimestres",6:"6 trimestres",7:"7 trimestres"}]
  ]},
  turismo:{titulo:"Prever la demanda turística europea",tipo:"Turismo · Previsión jerárquica",texto:"Estima la señal turística con Kalman y reconcilia previsiones mensuales para España, Francia, Italia y Portugal.",muestra:"240 cifras de Eurostat",base:[1,1,25,4,0,23],campos:[
    ["Información por país",["Mensual","Mensual y trimestral","Solo trimestral"]],
    ["Variabilidad de la señal",["Baja · 1 pp","Media · 3 pp","Alta · 8 pp"]],
    ["Contracción de MinT",{10:"10 %",25:"25 %",50:"50 %",100:"100 % · WLS"}],
    ["Método de la tabla",["Base","Bottom-up","Top-down","WLS","MinT"]],
    ["Evaluación",["2024–2025","2024","2025"]],
    ["Mes para auditar",Array.from({length:24},(_,i)=>(2024+Math.floor(i/12))+"-"+String(i%12+1).padStart(2,"0"))]
  ]},
  conjunto:{titulo:"Ajuste estacional y benchmarking conjunto",tipo:"Espacio de estados · CNTR",texto:"Estima la estacionalidad desde las cifras brutas. Compara el ajuste por etapas con el modelo conjunto y comprueba qué ramas ganan precisión al imponer el total.",muestra:"520 datos brutos · 10 ramas",base:[3,15,5,0,1,0],campos:[
    ["Rama CNAE 2009",sectores],
    ["Innovación del nivel · σ",{5:"0,5 % · suave",15:"1,5 % · intermedia",40:"4 % · flexible"}],
    ["Innovación estacional · σ",{1:"0,1 % · estable",5:"0,5 % · intermedia",20:"2 % · flexible"}],
    ["Cambio de nivel en 2020T2",["Varianza habitual","Permitir un salto adicional"]],
    ["Restricciones exactas",["Anuales por rama","Anuales y total trimestral"]],
    ["Periodo de evaluación",["2013–2025","2013–2019","2020–2021","2022–2025"]]
  ]},
  fabrica:{titulo:"Dirigir una fábrica de muebles",tipo:"Investigación operativa · Empresa",texto:"Decide cuántos bancos y mesas fabricar esta semana. Compara dos turnos, negocia el precio del refuerzo y mide el coste de proteger las existencias.",muestra:"31 árboles · 3 lotes",base:[0,80,10,80,300,0,0],campos:[
    ["Lote de madera",["L1 · 162 pies³","L2 · 241 pies³","L3 · 532,3 pies³"]],
    ["Rendimiento del corte",{50:"50 %",65:"65 %",80:"80 %",90:"90 %"}],
    ["Reserva mínima",{0:"0 pies³",10:"10 pies³",30:"30 pies³",60:"60 pies³"}],
    ["Capacidad semanal",{80:"80 horas",120:"120 horas",160:"160 horas"}],
    ["Precio de 40 h extra",{200:"200 €",300:"300 €",400:"400 €",600:"600 €",900:"900 €"}],
    ["Decisión de personal",["Elegir el mayor margen","Solo jornada normal","Contratar refuerzo"]],
    ["Prioridad de pedidos",["Maximizar margen","Bancos primero","Mesas primero"]]
  ]},
  duracion:{titulo:"Duración del desempleo y vuelta al trabajo",tipo:"Econometría laboral · Supervivencia",texto:"¿Cuánto tiempo pasa hasta el primer reempleo? Reconstruye dos curvas de Kaplan–Meier y comprueba si el ritmo relativo de salida se mantiene con el tiempo.",muestra:"3.343 episodios",base:[13,0,0],campos:[
    ["Horizonte",{4:"8 semanas",8:"16 semanas",13:"26 semanas",20:"40 semanas",26:"52 semanas"}],
    ["102 casos sin clasificar",["Excluir","Censurar","Tratar como reempleos"]],
    ["Empates en Cox",["Breslow","Efron"]]
  ]},
  banca:{titulo:"Comité de riesgos bancarios",tipo:"Finanzas cuantitativas · Pruebas de resistencia",texto:"¿Puede un banco cubrir sus pagos y quedarse corto de capital? Ajusta los impagos, las recuperaciones y la presión de liquidez. Decide qué medida tomarías primero.",muestra:"21 tramos de crédito · Pilar 3 de 2025",base:[4,5,10,20,10],campos:[
    ["PD anual",{1:"Sin cambio",2:"Doble",4:"Cuádruple",8:"Ocho veces"}],
    ["Aumento de LGD",{0:"0 puntos",5:"5 puntos",15:"15 puntos"}],
    ["Aumento de APR",{0:"0 %",5:"5 %",10:"10 %",20:"20 %"}],
    ["Salidas adicionales",{0:"0 %",10:"10 %",20:"20 %",30:"30 %",50:"50 %"}],
    ["Recorte de HQLA",{0:"0 %",10:"10 %",20:"20 %"}]
  ]},
  reformairpf:{titulo:"Reforma del IRPF en Madrid",tipo:"Fiscalidad · Microsimulación",texto:"Modifica el mínimo y el tipo superior. ¿Qué hogares ganan y cuánto conservan si también se retira una prestación?",muestra:"AEAT 2024 · 10 tramos y 20 perfiles sintéticos",base:[1000,1,20,22000,60],campos:[
    ["Subida del mínimo de Madrid",{0:"Sin cambio",500:"500 €",1000:"1.000 €"}],
    ["Recargo sobre el último tramo",{0:"Sin cambio",1:"1 punto",2:"2 puntos"}],
    ["Dispersión dentro del tramo",{0:"Sin dispersión",20:"±20 %",40:"±40 %"}],
    ["Base del hogar",{18000:"18.000 €",22000:"22.000 €",23500:"23.500 €",24000:"24.000 €",28000:"28.000 €",60000:"60.000 €",80000:"80.000 €"}],
    ["Retirada de la ayuda",{0:"Sin retirada",30:"30 %",60:"60 %"}]
  ]},
  recesiones:{titulo:"Detección mensual de recesiones",tipo:"Macroeconometría · Aprendizaje no supervisado",texto:"Compara Markov, logit y probit con datos de paro y producción industrial. Prueba los umbrales elegidos hasta 2019 y explora las señales de k medias y Sahm.",muestra:"FRED · 1989–2024 · 432 meses",base:[3,1,1,2007],campos:[
    ["Cambio en los últimos",{1:"1 mes",3:"3 meses",6:"6 meses"}],
    ["Umbral de la señal",{0:"−0,5",1:"0",2:"+0,5"}],
    ["Persistencia mínima",{1:"1 mes",2:"2 meses"}],
    ["Evaluación",{2007:"2007–2024",2018:"2018–2024"}]
  ]},
  fusiones:{titulo:"Demanda, poder de mercado y fusiones",tipo:"Organización industrial",texto:"Estima la demanda de helado y simula una fusión entre competidores. ¿Qué ahorro de costes evita que el precio suba?",muestra:"Ecdat · 30 observaciones",base:[4,20,1],campos:[
    ["Empresas antes de fusionarse",{"3":"3 empresas","4":"4 empresas","6":"6 empresas","8":"8 empresas"}],
    ["Ahorro de coste marginal",{"0":"0 %","10":"10 %","20":"20 %","30":"30 %","40":"40 %","50":"50 %","75":"75 %"}],
    ["Estimación de demanda",{"0":"Solo precio","1":"Precio, renta y temperatura"}]
  ]},
  bvar:{titulo:"Predicción con un VAR bayesiano",tipo:"Econometría bayesiana",texto:"Pronostica el paro y la producción industrial mes a mes. Examina la distribución posterior y comprueba la cobertura de las bandas predictivas.",muestra:"FRED · 1989–2024",base:[2020,120,10,0,0],campos:[
    ["Año de evaluación",{"2008":"2008","2020":"2020","2024":"2024"}],
    ["Ventana móvil",{"60":"5 años","120":"10 años","180":"15 años"}],
    ["Precisión previa λ",{"1":"1 · baja","10":"10 · media","100":"100 · alta"}],
    ["Media previa del retardo propio",{"0":"0","50":"0,5"}],
    ["Variable evaluada",{"0":"Cambio del paro","1":"Crecimiento industrial"}]
  ]},
  curva:{titulo:"Curva de tipos y alertas de recesión",tipo:"Economía financiera",texto:"Separa la prima por plazo del rendimiento a diez años. Mide las falsas alarmas y el coste de pasar por alto una recesión.",muestra:"FRED · 1990–2024",base:[12,3,25,1992,5],campos:[
    ["Horizonte",{"6":"6 meses","12":"12 meses","18":"18 meses"}],
    ["Tramo corto",{"2":"2 años","3":"3 meses"}],
    ["Umbral de alerta",{"0":"−25 pb","25":"0 pb","50":"+25 pb"}],
    ["Meses evaluados",{"1992":"1992–2024","2000":"2000–2024","2010":"2010–2024"}],
    ["Coste de una omisión",{"1":"1 punto","5":"5 puntos","10":"10 puntos"}]
  ]},
  monetario:{titulo:"Impulsos monetarios y descomposición de la varianza",tipo:"Econometría bayesiana · BVAR estructural",texto:"Simula una sorpresa de tipos. Compara dos órdenes de Cholesky y sigue durante 24 meses el paro, la industria y el tipo de interés.",muestra:"FRED · 1989–2024",base:[2019,10,3,0,1,12],campos:[
    ["Final de la muestra",{2007:"Diciembre de 2007",2019:"Diciembre de 2019",2024:"Diciembre de 2024"}],
    ["Precisión previa λ",{1:"1 · menor contracción",10:"10 · mayor contracción"}],
    ["Sorpresa de tipos",{0:"−50 pb",1:"−25 pb",2:"+25 pb",3:"+50 pb",4:"+100 pb"}],
    ["Orden contemporáneo",{0:"Paro → industria → tipo",1:"Tipo → paro → industria"}],
    ["Variable de respuesta",{0:"Tasa de paro",1:"Producción industrial",2:"Tipo efectivo"}],
    ["Horizonte de previsión",Object.fromEntries(Array.from({length:24},(_,i)=>[i+1,i===0?"1 mes · impacto":(i+1)+" meses"]))]
  ]},
  estructural:{titulo:"Proyecciones locales, signos y descomposición histórica",tipo:"Macroeconometría estructural · Taller integrado",texto:"Compara las respuestas de Jordà y del BVAR a una sorpresa de tipos. Usa los mismos supuestos para reconstruir un episodio histórico.",muestra:"FRED · 1989–2024",base:[10,5,1,2020,1,12],campos:[
    ["Precisión previa λ",{1:"1 · menor contracción",10:"10 · mayor contracción"}],
    ["Identificación de la sorpresa",{0:"Cholesky · tipo al final",1:"Signos 1 mes · P10",2:"Signos 1 mes · P50",3:"Signos 1 mes · P90",4:"Signos 3 meses · P10",5:"Signos 3 meses · P50",6:"Signos 3 meses · P90"}],
    ["Impulso hipotético",{0:"−25 pb",1:"+25 pb",2:"+50 pb"}],
    ["Episodio histórico",{2008:"2008–2009",2020:"2020–2021",2022:"2022–2023"}],
    ["Variable de respuesta",{0:"Tasa de paro",1:"Producción industrial",2:"Tipo efectivo"}],
    ["Horizonte y mes del episodio",Object.fromEntries(Array.from({length:24},(_,i)=>[i+1,i===0?"1 mes · impacto":(i+1)+" meses"]))]
  ]},
  espacial:{titulo:"¿Se parecen las economías vecinas?",tipo:"Econometría espacial",texto:"Explora la renta por habitante en el mapa, contrasta la dependencia espacial y compara MCO, SAR y SEM.",muestra:"15 comunidades peninsulares",base:[1997,1],campos:[
    ["Año de comparación",{1970:"1970",1980:"1980",1990:"1990",1997:"1997"}],
    ["Vecindad",{1:"Frontera común",2:"Hasta dos fronteras"}]
  ]},
  sintetico:{titulo:"Un control sintético para el País Vasco",tipo:"Evaluación causal",texto:"Construye una trayectoria alternativa con otras comunidades. Retira un donante y contrasta el resultado con placebos.",muestra:"1955–1997",base:[1955,1,0],campos:[
    ["Ajuste previo",{1955:"1955–1969",1960:"1960–1969"}],
    ["Penalización λ",{1:"0,01",10:"0,10"}],
    ["Donantes",{0:"Las 16 comunidades",10:"Sin Cataluña",14:"Sin Madrid"}]
  ]},
  desigualdad:{titulo:"¿Cómo se distribuye el gasto de los hogares?",tipo:"Economía del bienestar",texto:"Dibuja la curva de Lorenz, descompón el índice de Theil y simula una transferencia con presupuesto equilibrado.",muestra:"23.972 hogares españoles · 1980",base:[1,10,0],campos:[
    ["Escala de equivalencia",["Gasto del hogar","Por raíz del tamaño","Por persona"]],
    ["Fracción que se reparte",{0:"0 %",10:"10 %",25:"25 %"}],
    ["Descomposición",["Tamaño del municipio","Miembros del hogar"]]
  ]},
  mesa
};
export function validaMetodos(id,s){
  return typeof s==="string"&&Object.hasOwn(opciones,id)&&s.split("|").length===opciones[id].campos.length&&
    opciones[id].campos.every(([,o],i)=>/^\d+$/.test(s.split("|")[i])&&Object.hasOwn(o,s.split("|")[i]));
}
