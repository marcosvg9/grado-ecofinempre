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
  ]}
};
export function validaMetodos(id,s){
  return typeof s==="string"&&Object.hasOwn(opciones,id)&&s.split("|").length===opciones[id].campos.length&&
    opciones[id].campos.every(([,o],i)=>/^\d+$/.test(s.split("|")[i])&&Object.hasOwn(o,s.split("|")[i]));
}
