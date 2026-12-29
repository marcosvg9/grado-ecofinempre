import {estudios} from "./investigacion.js";
import {nuevos} from "./avanzado/proyectos34.js";
import {nuevos as cntr} from "./estudiosCNTR.js";

export const temasTFG={
  pib:{
    num:"01",area:"Macroeconomía",titulo:"¿Cuánto cambia el pasado del PIB?",
    objetivo:"Separa el efecto del trimestre corriente y el de su base al revisar el crecimiento del PIB español.",
    fuente:"INE · CNTR · 30/10 y 23/12 de 2026",fuentes:[["PIB en volumen · tabla 67822","https://www.ine.es/jaxiT3/Tabla.htm?t=67822"]],
    enlace:["#/laboratorio/datos/cierre","Consultar las dos ediciones de la CNTR"],
    metodo:"Compara las tasas trimestrales de los índices de volumen ajustados en dos cortes. Los sufijos 0 y 1 indican trimestre previo y corriente. Sustituye primero el numerador y luego el denominador, repite en orden inverso y promedia las dos contribuciones de cada elemento. Solo 2026T3 pasa de avance a segunda estimación.",
    opciones:["2024T1 a 2026T3","Excluir la revisión de mayor valor absoluto (2026T3)"],
    medidas:["Trimestres","Media (pp)","Media absoluta (pp)","Signos opuestos"],
    guias:["Define qué significaría que dominase la revisión de la base. Elige un indicador verificable antes de ver los resultados.","Documenta los índices de las dos ediciones y por qué se comparan los mismos once trimestres.","Reconstruye la tasa en los dos cortes. Comprueba que cierre y base suman la revisión en cada fila.","Compara las medias firmada y absoluta con y sin el máximo. Separa frecuencia y magnitud de las compensaciones.","Discute dependencia temporal, redondeo y representatividad. Diseña un archivo de primeras publicaciones.","Prepara una conclusión para dirección y un ejemplo en que la revisión de la base amortigüe el cambio."],
    tribunal:[
      ["¿Qué cambia al retirar 2026T3 y cómo lo explicarías en una nota de prensa?","La media absoluta baja de 0,00730 a 0,00144 pp. Cambia también la naturaleza de la muestra. Solo se retira la transición de avance a segunda publicación."],
      ["¿Por qué promediar dos órdenes de sustitución?","La tasa es un cociente. Una sustitución secuencial asigna la interacción según el orden. Promediar reparte ese efecto y mantiene la identidad aditiva."],
      ["¿Recomendarías corregir sistemáticamente al alza el próximo avance?","Faltan pares avance y segunda publicación para muchos trimestres. La media histórica entre dos cortes no estima ese sesgo. Propondría evaluar la regla fuera de muestra."]
    ]
  },
  rentas:{
    num:"02",area:"Economía laboral y CNTR",titulo:"¿Cuánto explica la composición del empleo?",
    objetivo:"Descompón el cambio de la remuneración por hora asalariada entre cambios dentro de las ramas y desplazamientos de horas entre ellas.",
    fuente:"INE · CNTR · 2023–2025 · edición del 23/12/2026",fuentes:cntr.conciliacion.fuentes.slice(0,2),
    enlace:["#/laboratorio/investigacion/conciliacion","Conciliación de D.1 por ramas"],
    metodo:"Suma los cuatro trimestres ajustados por rama y año. Las ramas 1 a 4 son agricultura, industria, construcción y servicios. Calcula r = 1.000 × D.1 en millones / horas asalariadas en miles y w = cuota de horas. Dentro de cada rama multiplica el cambio de r por el peso medio de los dos años. Para composición multiplica el cambio de w por la remuneración horaria media de los dos años.",
    opciones:["De 2023 a 2025","Acortar el intervalo a 2024–2025"],
    medidas:["Inicio (€/h)","Final (€/h)","Dentro (€/h)","Composición (€/h)"],
    guias:["Fija el período y un umbral de relevancia para el efecto composición. Indica qué resultado refutaría tu hipótesis.","Describe el ajuste, las cuatro ramas y la población asalariada. Contrasta los agregados con los totales trimestrales.","Deriva la identidad simétrica. Comprueba que los pesos suman uno y que ambos efectos reproducen el cambio agregado.","Identifica la mayor contribución por rama. Compara los dos horizontes sin confundir el cambio acumulado con una tasa anual.","Explica qué movimientos oculta la agregación en cuatro ramas y por qué D.1 no mide el salario neto.","Defiende un titular que distinga euros por hora, variación relativa y contribuciones."],
    tribunal:[
      ["¿Qué pesa más en el aumento de 2023 a 2025?","El cambio de unos 2,2541 €/h se descompone en 2,2331 dentro de las ramas y 0,0210 por composición. Son diferencias en euros por hora."],
      ["¿Por qué no promediar las cuatro remuneraciones trimestrales sin ponderar?","El cociente anual de sumas pondera cada trimestre por sus horas. Una media simple daría el mismo peso a trimestres con distinto volumen de trabajo."],
      ["¿Puedes concluir que subió el salario de los mismos trabajadores?","No se sigue a las mismas personas. Cambios de ocupación, jornada o composición dentro de los servicios pueden alterar el cociente, que además incluye cotizaciones del empleador."]
    ]
  },
  formacion:{
    num:"03",area:"Evaluación de políticas",titulo:"¿Cambia la conclusión al descontar los ingresos previos?",
    objetivo:"Evalúa el programa National Supported Work con dos medidas del resultado y cuantifica cuánto cambia la precisión.",
    fuente:"Dehejia y Wahba · NSW · muestra RE74 · 445 personas",fuentes:estudios.formacion.fuentes.slice(0,2),
    enlace:["#/laboratorio/investigacion/formacion","Replicar la comparación experimental"],
    metodo:"Usa la submuestra masculina RE74 y conserva los ceros. Grupo 1 indica tratamiento y 0 control. Los ingresos de 1974, 1975 y 1978 están en dólares de 1982. Resta a la media tratada la de control. Calcula el error estándar como raíz de la suma de las varianzas muestrales de cada grupo divididas por sus tamaños respectivos. Usa una aproximación normal de ±1,96 errores estándar.",
    opciones:["Ingresos de 1978","Cambio de ingresos de 1975 a 1978"],
    medidas:["Diferencia ($)","Error estándar ($)","IC 95 % inferior ($)","IC 95 % superior ($)"],
    guias:["Fija el resultado principal, la población y el sentido de la diferencia. Distingue efecto medio y precisión.","Identifica la muestra experimental, los tamaños y la unidad monetaria. Examina la masa de ceros sin eliminarla.","Documenta las varianzas separadas y justifica la aproximación normal. Contrasta con la varianza común del laboratorio.","Compara magnitud e intervalos. Comprueba que el cambio del estimador corresponde a la brecha inicial de 1975.","Discute validez externa y propone una regresión con ingresos previos en lugar de fijar su coeficiente en uno.","Explica al responsable de empleo qué se puede transferir a otro programa y qué requeriría una nueva evaluación."],
    tribunal:[
      ["¿La elección de resultado altera el signo o la precisión?","La estimación baja de 1.794,34 a 1.529,20 dólares y el error estándar sube de 671,00 a 715,13. Ambos intervalos normales quedan por encima de cero."],
      ["Si hubo asignación aleatoria, ¿por qué cambian los resultados?","La igualdad de medias previas se cumple en esperanza. Restar la brecha observada en 1975 modifica el contraste en esta muestra y puede aumentar la varianza."],
      ["¿Basta el incremento de ingresos para aprobar la financiación?","Hacen falta costes, duración de los beneficios, posibles efectos sobre terceros y evidencia de que la población actual es comparable."]
    ]
  },
  cartera:{
    num:"04",area:"Finanzas cuantitativas",titulo:"¿Cuánta historia necesita una cartera de mínima varianza?",
    objetivo:"Contrasta dos ventanas de estimación sobre las mismas cien sesiones futuras y compara volatilidad y pérdidas extremas frente a la regla 50/50.",
    fuente:"EuStockMarkets · DAX y CAC · sesiones 1460–1860",fuentes:nuevos.cartera.fuentes,
    enlace:["#/proyectos/cartera","Abrir el proyecto de gestión de carteras"],
    metodo:"Usa retornos simples y estima hasta el cierre 1760. El peso DAX es (varianza CAC − covarianza) / varianza del diferencial DAX − CAC, limitado a [0,1]. Rebalancea cada día al peso fijado. Evalúa las sesiones 1761–1860 con desviación muestral anualizada por √252 y pérdida media de los cinco peores días (ES al 95 %). Diferenciales = mínima varianza menos 50/50.",
    opciones:["300 retornos para estimar","100 retornos para estimar"],
    medidas:["Peso DAX (%)","Volatilidad anual (%)","Brecha de volatilidad (pp)","Brecha de ES (pp)"],
    guias:["Elige antes de estimar el criterio de éxito frente a 50/50 y una mejora mínima material.","Separa cierres y retornos. Explica el corte de estimación, la moneda local y el tratamiento de dividendos y divisas.","Deriva el peso óptimo con restricción de venta en corto. Justifica por qué necesitas un precio más que retornos.","Compara pesos, volatilidad y cola con ambas ventanas. Explica cualquier cambio de signo.","Analiza los costes del rebalanceo y el riesgo de seleccionar la ventana con los mismos datos usados para evaluar.","Formula una recomendación para un comité de riesgos y una regla prospectiva para validarla."],
    tribunal:[
      ["¿Qué cambia al pasar de 300 a 100 retornos?","El peso DAX baja del 34,31 % al 19,40 %. La diferencia de volatilidad frente a 50/50 pasa de −0,0481 a +0,0758 pp. La ventaja en pérdida de cola persiste en esta muestra."],
      ["¿Usar el cierre 1760 dos veces contamina la prueba?","Es el último precio conocido al estimar y el denominador del primer rendimiento futuro. Ningún retorno de evaluación entra en la estimación."],
      ["¿Elegirías ya la mejor ventana y la presentarías como validada?","Usar la misma prueba para elegir y validar induce optimismo. Congelaría la regla y la probaría en nuevos intervalos, con costes y exposición cambiaria comparables."]
    ]
  },
  circulante:{
    num:"05",area:"Investigación de empresa",titulo:"¿Explican las ventas el cambio del circulante de Nike?",
    objetivo:"Reconstruye cuatro cierres y separa el efecto del tamaño de las ventas del cambio de circulante por dólar vendido. Averigua si descontar a los proveedores altera la lectura de 2025.",
    fuente:"NIKE, Inc. · Cuentas consolidadas 2022–2025 · Millones de USD",
    fuentes:[["10-K de 2023 · ejercicios 2022 y 2023","https://www.sec.gov/Archives/edgar/data/320187/000032018723000039/nke-20230531.htm"],["10-K de 2025 · ejercicios 2024 y 2025","https://www.sec.gov/Archives/edgar/data/320187/000032018725000047/nke-20250531.htm"]],
    enlace:["#/estudios/nike/1","Abrir el caso de Nike"],
    metodo:"En el apartado 8 de cada 10-K toma las ventas anuales V y los saldos a 31 de mayo. Define K como clientes netos más existencias menos proveedores. Repite sin descontar proveedores. Calcula r = K/V y descompón cada cambio anual en r anterior × ΔV y V actual × Δr. Suma por separado los tres efectos de cada tipo. Al usar ventas actuales para la intensidad le asignas la interacción. Una subida de K significa más fondos comprometidos en esas partidas.",
    opciones:["Circulante comercial neto","Clientes y existencias antes de proveedores"],
    medidas:["K en 2022 (M$)","K en 2025 (M$)","Efecto de las ventas acumulado (M$)","Efecto de la intensidad acumulado (M$)"],
    guias:["Anticipa qué signo tendrá ΔK si cae la facturación. Fija cómo decidirás si domina el efecto ventas en cada intervalo y en el acumulado.","Localiza Revenues, Accounts receivable net, Inventories y Accounts payable. Distingue el saldo al cierre del flujo anual. Explica las exclusiones de caja y deuda financiera.","Demuestra la identidad sustituyendo K = V × r. Verifica los tres cierres de diferencias con R o Python y conserva los residuos antes del redondeo.","Reconcilia el último año partida a partida. ¿Qué cambia en el signo al excluir proveedores? Compara la suma anual de efectos con la descomposición directa entre extremos.","Reparte la interacción por mitades con pesos medios. Discute estacionalidad, conversión monetaria y por qué cuatro observaciones no bastan para identificar una relación causal.","Explica a tesorería qué saldos revisarías y qué información sobre plazos de cobro y de pago pedirías antes de renegociar con proveedores."],
    tribunal:[
      ["¿Qué partida cambia la lectura de 2025?","Los clientes suben 290 M$ y el inventario baja 30 M$. El aumento de 628 M$ en proveedores convierte los +260 M$ brutos en −368 M$ netos."],
      ["¿Basta con aplicar la intensidad de 2022 a la variación total de ventas?","Eso congela el peso inicial durante todo el periodo. Encadenar actualiza el peso cada año. Los dos repartos cierran el mismo cambio neto de −1.002 M$, pero el efecto ventas encadenado es +71,50 M$ y el directo es negativo."],
      ["¿Entraron 368 M$ en caja por esta vía?","La caída del saldo sugiere menor inversión comercial. Hay que conciliar diferencias de cambio, cambios de perímetro y partidas agrupadas en el estado de flujos antes de asignar un importe de caja."]
    ]
  }
};
