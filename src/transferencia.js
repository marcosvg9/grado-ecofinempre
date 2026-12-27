// El contraste de dos conceptos es formativo y queda fuera de las notas del test.
const encargos=[
  ["26.04","4.11","Dos carteras registran 10 excepciones en 400 sesiones al 97,5 %. En una aparecen seguidas. ¿Les darías la misma valoración?",
    "En ambas, la frecuencia observada del 2,5 % coincide con la prevista. El contraste de cobertura incondicional compara dos verosimilitudes iguales. La concentración temporal plantea otra pregunta sobre independencia. Examinaría las transiciones entre días con y sin excepción antes de validar el modelo."],
  ["10.15","21.04","Dos ramas pagan 10 y 30 €/h. Las horas de la primera pasan del 50 % al 75 % del total. ¿Qué ha ocurrido con la remuneración media por hora?",
    "La media pasa de 20 a 15 €/h, una caída del 25 %, con tarifas constantes. Todo el cambio se explica por la composición de las horas. Usar personas como pesos exigiría justificar que trabajan las mismas horas."],
  ["10.09","21.09","El coste por asalariado aumenta un 6 % y el producto real por ocupado un 3 %. ¿Cuánto varía el CLU? ¿Basta para inferir la participación laboral?",
    "El CLU crece 100 × (1,06/1,03 − 1) ≈ 2,91 %. Para pasar a una participación en la renta hay que incorporar precios, comprobar los colectivos de empleo y decidir cómo imputar la renta laboral de los autónomos."],
  ["3.14","23.11","La media del año anterior es 100 y su T4, 102. El indicador adelantado sitúa el próximo T1 en 103. Prolonga ambos niveles horizontalmente. ¿Qué añade la señal?",
    "El arrastre es del 2 %. Si los cuatro trimestres se sitúan en 103, la media crecería un 3 %. Solo un punto adicional procede de la nueva senda. Haría falta verificar que las dos comparaciones usan la misma edición del año base."],
  ["3.15","18.09","El presupuesto arroja −40. Los ajustes SEC suman 5 y los intereses pagados son 10. Con PIB de 1.000, brecha de −2 % y semielasticidad de 0,5, calcula el primario estructural sin temporales.",
    "B.9 es −35 y el primario es −25, el −2,5 % del PIB. El componente cíclico aporta −1 punto. El saldo primario estructural sería −1,5 % del PIB. Falta el ejercicio anterior para estimar el impulso."],
  ["3.16","7.02","Una cartera de 100 M€ se revisa el 1 de julio. El tipo sube un punto, con capital constante. ¿Cuánto aumentan los intereses ese año? ¿Y el consumo si las propensiones son 0,8 para deudores y 0,3 para acreedores?",
    "Se pagan 0,5 M€ más ese año. Si todo llega a los acreedores, el consumo neto varía en (0,3 − 0,8) × 0,5 = −0,25 M€. Para una hipoteca amortizable reconstruiría el capital vivo antes de aplicar esta aproximación."],
  ["9.11","31.11","Un proyecto estadístico tiene dos rutas paralelas de 8 y 6 días. Se gana un día en la segunda. Con EV = 80, AC = 100 y PV = 90, ¿qué comunicarías al responsable de difusión?",
    "La ruta crítica sigue durando 8 días. El ahorro de tiempo en la segunda rama no adelanta el cierre. La desviación de programa es −10 y la de coste −20 en unidades monetarias. Ninguna permite convertir el retraso directamente a días."],
  ["9.12","6.04","Fabricar cuesta 12 € por unidad más 6.000 € fijos. Solo se evitan 2.000 € fijos al comprar a 14 €. Sin otros usos de la capacidad, ¿dónde cambia la decisión?",
    "El umbral satisface 12Q + 2.000 = 14Q, luego Q = 1.000 unidades. Conviene comprar por debajo y fabricar por encima. Los 4.000 € comprometidos se pagan en ambas opciones."],
  ["9.13","6.07","El margen operativo sube del 10 % al 12 % y la rotación del activo baja de 2 a 1,5. ¿Premiarías la gestión basándote solo en el margen?",
    "La rentabilidad operativa sobre activos baja del 20 % al 18 %. El mayor margen no compensa la caída de rotación. Revisaría si el aumento del activo es transitorio y acordaría métricas de eficiencia y servicio antes de decidir."],
  ["31.05","10.15","Un registro contiene 1.050 altas de 1.000 personas. ¿Qué cifra llevarías directamente a puestos de trabajo interiores?",
    "Ninguna de las dos sin conciliación. Separaría altas simultáneas y sucesivas, comprobaría la unidad productora residente, la cobertura de actividades y el periodo de referencia. El número de altas administrativas no identifica por sí mismo el promedio de puestos."]
];

export function transferencia(codigo,otro){
  const par=encargos.find(([a,b])=>codigo===a&&otro===b||codigo===b&&otro===a);
  return par?{pregunta:par[2],modelo:par[3]}:null;
}
