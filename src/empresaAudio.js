// Las ventanas replican EuStockMarkets en el TFG. Las pruebas contrastan ambas filas
// con el cálculo sobre los índices sin cargar toda la serie al abrir la portada.
const ventanas={
  300:[34.31322118137,19.70141504184,2.57813043718],
  100:[19.40329272121,19.82533386484,2.51057988646]
};
const referencia=[50,19.74948859426,2.64920056680];
function proyecto(flujo,linea,puntual=0){
  const factor=(1-1.1**-3)/.1;
  const van=flujo*factor+10/1.1**3-100+puntual/1.1;
  const credito=100+15-78;
  return {van,umbral:(100-10/1.1**3-puntual/1.1)/factor,credito,margen:linea-credito};
}
function bono(cupon,pb){
  let precio=0,nuevo=0,d=0,c=0;
  for(let t=1;t<=5;t++){
    const pago=cupon+(t===5?100:0),actual=pago/1.04**t;
    precio+=actual;
    nuevo+=pago/(1.04+pb/10000)**t;
    d+=t*actual/1.04;
    c+=t*(t+1)*actual/1.04**2;
  }
  const lineal=-d/precio*pb/100;
  return {precio,nuevo,euros:nuevo-precio,exacto:100*(nuevo/precio-1),duracion:d/precio,lineal,curva:lineal+50*c/precio*(pb/10000)**2};
}
const miles="miles de €";
const comun=[["Flujo anual",30,45,1,miles],["Límite de crédito",25,50,1,miles]];
export const casosEmpresa={
  "6.11":{
    titulo:"Vender más y quedarse sin caja",materia:"Tesorería y circulante",
    reto:"Partes de 45. Cobras 30, 20, 45 y 95. Pagas 35, 45, 40 y 30. Si 25 pasan del primer al tercer viernes, ¿qué línea mantiene una reserva de 20? Todo en miles de euros.",
    opciones:["10.000 €","20.000 €","30.000 €"],correcta:2,
    razon:"El segundo viernes el banco marca −10. Para llegar a +20 necesitas 30. Sin retraso solo dispondrías de 5.",
    reglas:"El retraso desplaza cobros sin cambiar el total. La línea se mide por el mayor déficit frente a la reserva. Interés semanal sobre el saldo dispuesto al cierre al 10,4 % anual simple, sin capitalizar.",
    controles:[["Cobro aplazado",0,30,1,miles],["Reserva mínima",0,30,1,miles]],
    escenas:[[0,20],[0,20],[0,20],[25,20],[25,0],[25,20]],
    calcular:(r,reserva)=>{
      const saldos=[40-r,15-r,20,85],uso=saldos.map(x=>Math.max(0,reserva-x));
      const extra=uso[0]+uso[1]-Math.max(0,reserva-15);
      return {datos:[["Saldo mínimo",Math.min(...saldos),miles],["Línea necesaria",Math.max(...uso),miles],["Interés adicional",extra*1000*.104/52,"€"]],
        tabla:[["Viernes","Cobros","Pagos","Saldo¹","Crédito"],...saldos.map((s,i)=>[i+1,[30-r,20,45+r,95][i],[35,45,40,30][i],s,uso[i]])],
        nota:"¹ Antes de financiación e intereses. Importes en miles de euros."};
    },
    pregunta:"¿Qué factura explica el descubierto y qué negociarías si el banco solo ofrece 20.000 €?",
    modelo:"El retraso de 25.000 € deja la caja en −10.000 €. Para conservar 20.000 € necesito 30.000 €. Si el límite es 20.000 €, renegociaría pagos por 10.000 € antes del segundo viernes. El saldo final antes de intereses sigue en 85.000 €, pero el retraso cuesta 60 € más.",
    clave:"¿He distinguido el descubierto de la línea necesaria para proteger la reserva?"
  },
  "7.03":{
    titulo:"La máquina que crea valor y no podemos pagar",materia:"Inversión y financiación",
    reto:"La máquina cuesta 90 y el circulante 10. Hay 78 en caja y debes reservar 15. ¿Cuánto necesitas financiar hoy, antes de comparar con la línea de 32? Importes en miles de euros.",
    opciones:["5.000 €","37.000 €","22.000 €"],correcta:1,
    razon:"Puedes usar 63. Faltan 37 hasta los 100 iniciales. La línea cubre 32 y deja 5 pendientes.",
    reglas:"Tres flujos iguales al cierre de cada año, más 10 de recuperación del circulante en el tercero. Descuenta al 10 % y resta 100. El umbral es el flujo anual que hace cero el VAN.",
    controles:comun,escenas:[[39,32],[39,32],[39,32],[39,32],[39,37],[36,37]],
    calcular:(f,l)=>{
      const {van,umbral,credito,margen}=proyecto(f,l);
      return {datos:[["VAN",van,miles],["Financiación",credito,miles],["Margen de línea",margen,miles]],
        tabla:[["Año","Flujo","Valor actual"],...[-100,f,f,f+10].map((x,i)=>[i,x,x/1.1**i])],
        nota:"En miles de euros. Umbral anual de rentabilidad a tres años ≈ "+Math.round(umbral*1000).toLocaleString("es-ES")+" €."};
    },
    pregunta:"¿Aceptarías la oferta si el flujo baja de 39.000 a 36.000 € y se resuelve la financiación?",
    modelo:"Aplazaría la compra. El VAN pasa de unos +4.500 a −2.960 €. Hay 10.000 € inmovilizados hasta el tercer año. Ampliar la línea a 37.000 € cubre el inicio. Pediría evidencia de más de 37.190,33 € anuales y un calendario de pagos sostenible.",
    clave:"¿He separado la creación de valor del dinero disponible hoy?"
  },
  "7.11":{
    titulo:"El cliente que paga en dólares",materia:"Cobertura de divisas",
    reto:"Facturas 100.000 USD y firmas la venta a plazo del 70 % a 0,90 €/USD. ¿Cuántos dólares siguen expuestos a la cotización del día del cobro?",
    opciones:["30.000 USD","70.000 USD","27.000 USD"],correcta:0,
    razon:"Vendes a plazo 70.000 USD. Los 30.000 restantes cambian el ingreso en 300 € por cada céntimo que se mueva la cotización.",
    reglas:"El contrato fija la entrega de 70.000 USD, incluso si hay devoluciones. Ingreso en euros = 63.000 + (cobro en USD − 70.000) × euros por dólar. Sin comisiones.",
    controles:[["Cobro final",40000,120000,5000,"USD"],["Cambio al cobrar",.6,1.2,.01,"€/USD"]],
    escenas:[[100000,.9],[100000,.9],[100000,.8],[100000,1],[60000,1],[60000,.8]],
    calcular:(x,s)=>{
      const exp=x-70000,total=63000+exp*s;
      return {datos:[["Exposición",exp,"USD"],["Con contrato",total,"€"],["Sin contrato",x*s,"€"]],
        tabla:[["Liquidación","USD","Euros"],["A plazo",70000,63000],["Al contado",exp,exp*s],["Total",x,total]],
        nota:(exp<0?"Debes comprar dólares. ":exp>0?"Te quedan dólares por vender. ":"La cobertura coincide con el cobro. ")+"Por cada céntimo de subida, el ingreso varía en "+exp/100+" €."};
    },
    pregunta:"El cliente devuelve parte del pedido y paga 60.000 USD. Con un cambio de 1 €/USD, ¿qué harías?",
    modelo:"Quedaban expuestos 30.000 USD. Tras el abono faltan 10.000 USD para entregar los 70.000 del contrato. Comprarlos cuesta 10.000 € y quedan 53.000 € netos. Pediría el coste de reducir el contrato al cambiar el pedido.",
    clave:"¿He indicado cómo se invierte el signo de la exposición?"
  },
  "8.05":{
    titulo:"La cartera que parecía menos arriesgada",materia:"Riesgo y diversificación",
    reto:"Una cartera minimiza la varianza estimada entre DAX y CAC 40. ¿Dónde puedes asegurar que su varianza no supera a la de un reparto 50/50?",
    opciones:["En los 100 días posteriores","En la muestra de estimación","En cualquier periodo de caídas"],correcta:1,
    razon:"El 50/50 es factible. En estimación, el mínimo no puede ser peor. Fuera de muestra cambia la clasificación al cambiar la ventana.",
    reglas:"EuStockMarkets · sesiones 1460 a 1860. Mínima varianza sin cortos frente a 50/50. Misma prueba de 100 retornos diarios con pesos constantes. Volatilidad anual = desviación típica muestral × √252. ES diario = pérdida media de los cinco peores días.",
    controles:[["Retornos para estimar",100,300,200,"sesiones"]],
    escenas:[[300],[300],[300],[100],[100],[100]],
    calcular:n=>{
      const v=ventanas[n],dif=v[1]-referencia[1];
      return {datos:[["Peso DAX",v[0],"%"],["Δ volatilidad",dif,"pp"],["Δ ES",v[2]-referencia[2],"pp"]],
        tabla:[["Cartera","DAX (%)","Vol. (%)","ES (%)"],["Mínima",...v],["50/50",...referencia]],
        nota:"Diferencias frente al 50/50. "+(dif<0?"La cartera estimada tiene menor volatilidad y menor ES.":"El 50/50 gana en volatilidad y la cartera estimada en ES.")+" Cinco días dan poca precisión."};
    },
    pregunta:"¿Por qué se invierte el resultado frente al 50/50 sin cambiar el periodo de prueba?",
    modelo:"Al recortar de 300 a 100 retornos, el peso DAX baja del 34,31 % al 19,40 %. La volatilidad pasa del 19,70 % al 19,83 % frente al 19,75 % de referencia. El ES sigue siendo menor en la cartera estimada. Fijaría la métrica antes de repetir la prueba en otros periodos con costes.",
    clave:"¿He mantenido fija la prueba y distinguido la volatilidad de la pérdida en cola?"
  },
  "8.02":{
    titulo:"La deuda cambia de precio",materia:"Duración y convexidad",
    reto:"Dos bonos a cinco años devuelven 100 €. Uno paga 6 € anuales y el otro solo devuelve el principal. Si la curva plana sube del 4 al 5 %, ¿cuál pierde más en porcentaje?",
    opciones:["El de cupón anual","Los dos por igual","El de cupón cero"],correcta:2,
    razon:"Todos los cobros del cupón cero llegan al final. Tiene más duración. El otro parte de un precio mayor y pierde más euros por título en este escenario.",
    reglas:"Capitalización anual. Precio = suma de pagos descontados al nuevo tipo. ΔP/P ≈ −D modificada × Δi + ½ × convexidad × Δi². Un punto básico (pb) equivale a 0,01 puntos porcentuales.",
    controles:[["Desplazamiento paralelo",-200,200,10,"pb"],["Cupón anual del segundo bono",1,10,1,"€"]],
    escenas:[[0,6],[0,6],[100,6],[100,6],[-100,6],[10,6]],
    calcular:(pb,c)=>{
      const a=bono(0,pb),b=bono(c,pb);
      return {datos:[["Nuevo tipo",4+pb/100,"%"],["Sin cupón",a.exacto,"%"],["Con cupón",b.exacto,"%"]],
        tabla:[["Por título","Cupón cero","Cupón de "+c+" €"],...Object.entries({precio:"Precio inicial (€)",nuevo:"Precio final (€)",euros:"Cambio (€)",duracion:"Duración mod.",lineal:"Lineal (%)",curva:"Con convexidad (%)",exacto:"Exacto (%)"}).map(([k,t])=>[t,a[k],b[k]])],
        nota:"Prueba ±100 pb y después ±10 pb. Compara la distancia entre la aproximación lineal y el cambio exacto."};
    },
    pregunta:"¿Por qué el bono con cupón de 6 € pierde más dinero por título aunque su sensibilidad sea menor?",
    modelo:"El cupón cero cae un 4,67 % sobre 82,19 €, unos 3,84 €. El de cupón anual cae un 4,20 % sobre 108,90 €, unos 4,57 €. Los cobros anticipados reducen su duración. Verificaría si la curva se desplaza en paralelo.",
    clave:"¿He comparado el mismo importe invertido y el mismo número de títulos por separado?"
  },
  "9.01":{
    titulo:"Defender una decisión ante el consejo",materia:"Gobierno corporativo",
    reto:"El flujo anual baja a 36.000 € y el banco amplía la línea a 40.000 €. La inversión exige 100.000 € y solo puedes usar 63.000 € propios. ¿Qué acredita la oferta del banco?",
    opciones:["Se cubre el desembolso inicial","El proyecto crea valor","Se pueden pagar todas las cuotas"],correcta:0,
    razon:"Sobran 3.000 € de línea. El VAN sigue siendo negativo y falta comprobar el calendario de pagos.",
    reglas:"Misma máquina del episodio 02. Inversión de 100 y recuperación de 10 al finalizar el tercer año. Tipo del 10 %. Distingue la caja adicional de un único pedido en el primer año del flujo anual recurrente.",
    controles:[...comun,["Cobro único en el año 1",0,6,1,miles]],
    escenas:[[39,32,0],[36,32,0],[36,32,3],[36,40,0],[38,40,0],[38,40,0]],
    calcular:(f,l,p)=>{
      const {van,margen,umbral}=proyecto(f,l,p);
      return {datos:[["VAN",van,miles],["Margen de línea",margen,miles],["Umbral anual",umbral,miles]],
        nota:van<=0?"Aplazar. Los flujos no crean valor al 10 %.":margen<0?"Renegociar. La caja inicial es insuficiente.":"Proponer la firma condicionada a revisar las cuotas, las garantías y el calendario."};
    },
    objeciones:["Ventas sostiene que un cobro puntual de 3.000 € al final del primer año basta. ¿Qué le respondes con un flujo recurrente de 36.000 €?","Finanzas afirma que una línea de 40.000 € basta para firmar. ¿Qué cambia con el pedido que eleva el flujo anual a 38.000 €?"],
    pregunta:"Defiende tu voto antes y después de confirmar el segundo contrato. ¿Qué quedará en el acta?",
    modelo:"Con 36.000 € anuales aplazaría. Incluso sumando 3.000 € puntuales el VAN sigue en torno a −233 €. La línea ampliada deja 3.000 € libres. Si el contrato eleva los flujos a 38.000 € anuales sin el cobro puntual, el VAN ronda 2.014 €. Votaría a favor si Tesorería verifica las cuotas antes de firmar.",
    clave:"¿He contestado a las dos objeciones e identificado quién comprobará el riesgo pendiente?"
  }
};
export const empresa=Object.keys(casosEmpresa);
