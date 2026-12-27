import {seminario,integrar} from "./seminarioNumerico.js";

const ley=(id,ref)=>({ref:"BOE · "+ref,url:"https://www.boe.es/buscar/act.php?id=BOE-A-"+id});
const lsc=art=>ley("2010-10544","Ley de Sociedades de Capital, "+art);
const sm={ref:"INE · Sociedades Mercantiles, diciembre y año 2024",url:"https://www.ine.es/dyngs/Prensa/es/SM1224.htm"};
const eaes={ref:"INE · Encuesta Anual de Estructura Salarial 2024",url:"https://www.ine.es/dyngs/Prensa/es/EAES2024.htm"};
const cnmv=(id,ref)=>({ref:"CNMV · "+ref,url:"https://www.cnmv.es/webservices/verdocumento/ver?t=%7B"+id+"%7D"});
const salarios=[["Total",29540.26],["Mujeres",26904.90],["Hombres",32057.55]];
const tres=(valores,...fijos)=>valores.map((x,i)=>[["A","B","C"][i],x,...fijos]);
const datos=(fuente,filas,...enlaces)=>({fuente,filas,enlaces,nota:"La variación es hipotética. Mantén constantes los demás datos del caso."});
const euros=x=>x.toLocaleString("es-ES",{style:"currency",currency:"EUR"});
// La misma interpretación acompaña a la solución base y al punto seleccionado en la curva.
function taller(...args){
  const dictamen=args.pop();
  const t=seminario(...args);
  t.escenarios.forEach((s,i)=>{
    const leer=p=>dictamen(...s.calcular(p));
    const explicar=s.interpretar;
    s.interpretar=p=>leer(p)+" "+explicar(p);
    t.casos[i].solucion.splice(2,0,leer(100));
  });
  return t;
}

const irpf=art=>ley("2006-20764","Ley del IRPF, "+art);
const iva=art=>ley("1992-28740","Ley del IVA, "+art);
// Ejercicio 2024. Las bases del taller y todo el recorrido del control quedan por debajo de 60.000 €.
const escala=q=>`0.095*min(${q},12450)+0.12*max(0,min(${q},20200)-12450)+0.15*max(0,min(${q},35200)-20200)+0.185*max(0,${q}-35200)`;
const cuota=b=>.095*b+.025*Math.max(0,b-12450)+.03*Math.max(0,b-20200)+.035*Math.max(0,b-35200);

export const derechoFiscal={
"14.01":taller("Del asiento registral a la demografía empresarial",
  "Un informe identifica las disoluciones de 2024 con empresas nacidas ese mismo año que han fracasado. Calcula el saldo de constituciones menos disoluciones y las disoluciones por cada cien constituciones. Ordena las regiones por ambos criterios y decide qué afirmación puedes defender.",
  "¿Qué aporta el registro y qué exigiría medir la supervivencia?",
  "Distingue inscripción y publicación. Como regla, el acto sujeto a inscripción es oponible al tercero de buena fe desde la publicación en el BORME. En operaciones de los quince días siguientes, el tercero puede probar que no pudo conocerlo. Para medir supervivencia hay que seguir la misma cohorte de empresas.",
  datos("INE · Sociedades Mercantiles, avance anual de 2024. Flujos registrales por comunidad.",[["Madrid",27093,7559],["Cataluña",22854,1902],["Andalucía",20085,4325]],sm,ley("1885-6627","Código de Comercio, art. 21")),
  "Constituciones|Disoluciones","Saldo (sociedades)|Disoluciones por 100 constituciones","x-y|100*y/x",
  (x,y)=>[x-y,100*y/x],(a,b)=>`El saldo es positivo y se registran ${b.toFixed(2).replace(".",",")} disoluciones por cada cien altas. La desaparición jurídica puede corresponder a una fusión.`),
"14.02":taller("Constituir una SA con desembolso parcial",
  "Los promotores ya han comprometido una cifra igual al capital medio publicado por el INE. Tres inversores alternativos proponen aportaciones adicionales. Calcula cuánto falta por suscribir para alcanzar el mínimo de una SA y el efectivo mínimo inicial una vez cubierta la suscripción. Conserva cualquier exceso. Todas las acciones se desembolsan por igual, en dinero y sin prima.",
  "¿Puede sustituir un préstamo al compromiso de suscripción?",
  "La deuda aporta financiación, pero no capital social. En la SA debe suscribirse todo el capital y desembolsarse al menos una cuarta parte del nominal de cada acción. En la SL el capital mínimo es un euro y las participaciones deben estar íntegramente desembolsadas.",
  datos("INE · Capital medio suscrito de las sociedades creadas en 2024. Las ofertas son ficticias. LSC, arts. 4, 78 y 79.",tres([11000,11837,12600],48163,60000),sm,lsc("arts. 4, 78 y 79")),
  "Oferta adicional (€)|Compromiso previo (€)|Capital mínimo (€)","Suscripción que falta (€)|Desembolso mínimo tras completar (€)","max(0,z-x-y)|0.25*(x+y+a)",
  (x,y,z)=>[Math.max(0,z-x-y),.25*Math.max(z,x+y)],(a,b)=>a>0?`Antes de desembolsar hace falta comprometer otros ${euros(a)}.`:`La suscripción basta. Si se aporta el mínimo inicial quedan pendientes ${euros(3*b)}.`),
"14.03":taller("Dos umbrales distintos en una SL de capital reducido",
  "Una SL destina el 20 % del beneficio a reserva legal. Calcula cuánto falta después para que capital y reserva sumen 3.000 €. Después considera una liquidación con patrimonio insuficiente y deudas impagadas superiores a 3.000 €. Determina el importe conjunto de la responsabilidad solidaria especial de los socios.",
  "¿Reduce la dotación la responsabilidad en esa liquidación?",
  "La reserva cuenta para el objetivo de dotación. En liquidación con insuficiencia se resta de 3.000 € únicamente el capital suscrito. La solidaridad no multiplica ese importe por el número de socios.",
  datos("SL ficticias. Se aplica el mínimo especial del art. 4.1 LSC mientras no se alcance el umbral.",tres([500,1200,2000],100,3000,3000),lsc("art. 4.1")),
  "Capital suscrito (€)|Reserva previa (€)|Beneficio (€)|Umbral (€)","Distancia tras dotar (€)|Responsabilidad especial conjunta (€)","max(0,w-x-y-0.2*z)|max(0,w-x)",
  (x,y,z,w)=>[Math.max(0,w-x-y-.2*z),Math.max(0,w-x)],(a,b)=>`Las dos distancias difieren en ${euros(b-a)}, la reserva acumulada tras la dotación.`),
"14.04":taller("¿Debe decidir la junta sobre la venta?",
  "Usa el activo consolidado de Inditex como escala para el último balance individual aprobado de una sociedad ficticia. Compara tres ofertas de venta de un activo. Calcula el peso de la operación sobre el activo total y el exceso, con signo, sobre la cuarta parte del balance.",
  "Si la venta representa exactamente el 25 %, ¿quién decide?",
  "La presunción cuantitativa exige superar el 25 %. La junta es competente si el activo es esencial. Documenta también su función en el negocio, incluso si queda bajo el umbral o lo iguala.",
  datos("CNMV · Inditex, ejercicio 2024, activo a 31 de enero de 2025 en millones de euros. Ventas simuladas.",tres([8400,8678.5,9000],34714),cnmv("97b08ff7-fe8c-4419-8726-52d3d715e7ea","Inditex, balance consolidado de 2024"),lsc("art. 160.f")),
  "Precio de venta (M€)|Activo total (M€)","Peso (%)|Exceso sobre el umbral (M€)","100*x/y|x-0.25*y",
  (x,y)=>[100*x/y,x-.25*y],(a,b)=>b>0?"Se presume la esencialidad, salvo prueba en contrario.":b===0?"Se iguala el límite. La presunción no se activa.":"El importe no activa la presunción. Examina si la venta impide continuar la actividad."),
"14.05":taller("Restablecer el equilibrio patrimonial",
  "Una sociedad solvente tiene pérdidas y patrimonio neto computable inferior a la mitad del capital. Descarta regímenes excepcionales. ¿Qué aportación a fondos propios sin aumentar capital bastaría para alcanzar la mitad? Repite si toda la aportación se convierte en capital nominal, sin prima ni costes.",
  "¿Por qué hace falta más dinero al aumentar el nominal?",
  "Cada euro de aumento eleva el patrimonio en un euro y el límite en medio. Igualar la mitad elimina este desequilibrio. Analiza aparte la insolvencia, los plazos de actuación y la fecha de las obligaciones antes de atribuir responsabilidad a los administradores.",
  datos("Balances individuales supuestos. LSC, arts. 363.1.e, 365 y 367.",tres([18000,21000,22000],50000),lsc("arts. 363, 365 y 367")),
  "Patrimonio computable (€)|Capital (€)","Aportación sin aumento (€)|Ampliación íntegra a nominal (€)","max(0,y/2-x)|2*a",
  (x,y)=>[Math.max(0,y/2-x),Math.max(0,y-2*x)],(a,b)=>`La segunda vía exige ${euros(b-a)} adicionales. Verifica el nuevo límite usando el capital ampliado.`),
"14.06":taller("El segundo cierre que cambia la auditoría",
  "Una SL antes exenta presenta las mismas magnitudes en dos cierres consecutivos. Sin otras causas de auditoría obligatoria, calcula la cifra de negocios menos su límite y cuenta cuántas de las tres variables lo superan en cada ejercicio. Cada comparación verdadera vale uno. El simulador modifica ambos ejercicios a la vez.",
  "¿Basta con rebasar un límite?",
  "Para conservar la excepción por tamaño basta con cumplir al menos dos condiciones de no superación. Se pierde al dejar de cumplir dos de ellas durante dos ejercicios consecutivos. Igualar un límite sigue siendo cumplirlo.",
  datos("Ejemplo ordinario de cuentas individuales bajo el art. 263.2 LSC. Cifras hipotéticas y límites legales.",tres([5500000,5700000,5900000],2850000,51,5700000,2850000,50),lsc("art. 263")),
  "Ventas netas (€)|Activo (€)|Plantilla media|Límite ventas (€)|Límite activo (€)|Límite plantilla","Exceso de ventas (€)|Límites superados","x-w|1*(x>w)+1*(y>u)+1*(z>v)",
  (x,y,z,w,u,v)=>[x-w,Number(x>w)+Number(y>u)+Number(z>v)],(a,b)=>b>=2?"Pierde la exención por tamaño en el segundo ejercicio.":"Conserva la exención por tamaño. Solo la plantilla supera el límite."),
"14.07":taller("Una factura vencida entre empresas",
  "El proveedor cumplió y acredita una factura impagada por causa imputable al comprador. Sin pacto de tipo, todos los días de mora caen en el primer semestre de 2025. Calcula el interés simple en base 365 y la suma de interés y compensación fija por cobro, excluyendo principal y otros costes.",
  "¿Se multiplica la compensación fija por los días de retraso?",
  "En esta única operación la cantidad fija se suma una vez. Si el retraso cruza un semestre, separa los días y comprueba el tipo de cada intervalo. Otros costes de cobro requieren justificación.",
  datos("BOE · Interés legal de demora comercial del primer semestre de 2025. Facturas ficticias.",[["Enero",4500,30,11.15,40],["Marzo",12500,45,11.15,40],["Junio",30000,90,11.15,40]],{ref:"BOE · Resolución para el primer semestre de 2025",url:"https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-27618"},ley("2004-21830","Ley 3/2004, arts. 7 y 8")),
  "Principal (€)|Días de mora|Tipo anual (%)|Compensación (€)","Interés (€)|Importe adicional (€)","x*y*z/36500|a+w",
  (x,y,z,w)=>[x*y*z/36500,x*y*z/36500+w],(a,b)=>a>b-a?"El interés ya supera la compensación fija.":"La compensación fija pesa al menos tanto como el interés."),
"14.08":taller("Dos calificaciones de una misma extinción",
  "Toma cada salario medio como retribución anual hipotética con pagas extra. Con ocho años completos posteriores a febrero de 2012, compara la indemnización por extinción objetiva procedente y por despido improcedente con opción indemnizatoria. Usa salario diario anual dividido entre 365 y topes de 360 y 720 días.",
  "¿La diferencia cuantifica una brecha indemnizatoria observada?",
  "Solo cambia el salario de referencia. Se mantienen los años y se comparan dos calificaciones alternativas, sin sumar las indemnizaciones. Los promedios del INE no identifican antigüedad, causas ni decisiones judiciales individuales.",
  datos("INE · EAES 2024. Medias brutas anuales por sexo y total. Contratos y extinciones simulados.",salarios.map(([k,x])=>[k,x,8]),eaes,ley("2015-11430","Estatuto de los Trabajadores, arts. 53 y 56")),
  "Salario anual (€)|Años completos","Objetiva (€)|Improcedente (€)","x/365*min(20*y,360)|x/365*min(33*y,720)",
  (x,y)=>[x/365*Math.min(20*y,360),x/365*Math.min(33*y,720)],(a,b)=>`Ningún tope opera. Los 104 días adicionales equivalen a ${euros(b-a)}.`),
"14.09":taller("Repartir el remanente en una liquidación",
  "Tras pagar los créditos preferentes queda una bolsa para los ordinarios. El total ordinario ya incluye el tramo descubierto de una garantía clasificado como ordinario. Calcula el porcentaje común de recuperación y el cobro de un proveedor incluido en el total. Excluye intereses y anticipos.",
  "¿Dónde acaba el dinero que excede al crédito ordinario?",
  "El pago a prorrata se detiene al 100 %. Solo una vez satisfechos íntegramente los ordinarios procede pagar a los subordinados según su orden. Comprueba la clasificación de cualquier descubierto antes del reparto.",
  datos("Liquidaciones simuladas. Texto refundido de la Ley Concursal, arts. 433 y 434.",tres([90000,140000,155000],150000,18000),ley("2020-4859","Ley Concursal, arts. 433 y 434")),
  "Remanente (€)|Total ordinario (€)|Crédito del proveedor (€)","Recuperación (%)|Cobro del proveedor (€)","min(100,100*x/y)|z*a/100",
  (x,y,z)=>[Math.min(100,100*x/y),z*Math.min(1,x/y)],(a,b)=>a<100?`El proveedor deja de recuperar ${euros(18000-b)}. Los subordinados aún no cobran.`:"El proveedor recupera todo. Verifica si queda remanente para el siguiente rango."),
"14.10":taller("Examinar una concentración por volumen de negocios",
  "Dos grupos se concentran. Usa su volumen computable en España en el último ejercicio y supone que no hay dimensión comunitaria. Calcula el margen conjunto sobre 240 millones y el margen del menor sobre 60 millones. Decide si concurre la vía de volumen de negocios.",
  "¿Puede descartarse la notificación cuando falla este criterio?",
  "La letra b exige superar el límite conjunto y que al menos dos partícipes superen individualmente el suyo. Queda por examinar la vía independiente de cuota de mercado de la letra a, su excepción y la delimitación del mercado.",
  datos("Operaciones ficticias con dos partícipes. Ley de Defensa de la Competencia, art. 8.1.",[["Frontera",180,60],["Asimétrica",190,58],["Equilibrada",170,80]],ley("2007-12946","Ley 15/2007, art. 8")),
  "Grupo A (M€)|Grupo B (M€)","Margen conjunto (M€)|Margen del menor (M€)","x+y-240|min(x,y)-60",
  (x,y)=>[x+y-240,Math.min(x,y)-60],(a,b)=>a>0&&b>0?"Se cumple el supuesto de la letra b.":b<=0?"El segundo grupo no rebasa los 60 millones.":"El total no supera 240 millones."),
"17.01":taller("Regularizar antes de recibir un requerimiento",
  "Un contribuyente presenta tarde una autoliquidación a ingresar, sin requerimiento previo. Lleva menos de doce meses de retraso. Calcula el recargo del 1 % más un punto por mes completo y el importe tras la reducción del 25 %. Supón ingreso íntegro de la deuda al presentar y del recargo reducido dentro del plazo legal.",
  "¿Cómo afecta pasar de once meses completos a más de doce?",
  "Una vez transcurridos doce meses se aplica el 15 % y se devengan intereses desde el día siguiente al término de esos doce meses hasta la presentación. No prolongues la regla mensual. La reducción exige cumplir las condiciones de pago.",
  datos("LGT, art. 27.2 y 27.5. Autoliquidaciones simuladas con retraso positivo y sin excepciones.",[["Días",2400,0],["Trimestre",4800,3],["Once",8500,11]],ley("2003-23186","Ley General Tributaria, art. 27")),
  "Importe a ingresar (€)|Meses completos","Recargo íntegro (€)|Recargo reducido (€)","x*(1+y)/100|0.75*a",
  (x,y)=>[x*(1+y)/100,.75*x*(1+y)/100],(a,b)=>`La reducción ahorra ${euros(a-b)} y deja intacta la deuda declarada.`),
"17.02":taller("Reconstruir el rendimiento del trabajo",
  "Convierte cada media salarial de 2024 en el sueldo bruto de un único trabajador ficticio. Descuenta la cotización supuesta y el gasto general. Calcula el rendimiento neto y qué porcentaje del bruto representan ambos gastos. Supón territorio común, sin otras rentas, reducciones ni gastos adicionales.",
  "¿Qué cifra pasa al siguiente seminario?",
  "En estos supuestos el rendimiento neto coincide con la base liquidable general de 17.03. La retención es un pago a cuenta y no un gasto deducible. Una media salarial tampoco equivale a la base media de los declarantes.",
  datos("INE · EAES 2024. Cotización ficticia constante. Gasto general del art. 19.2.f de la Ley del IRPF.",salarios.map(([k,x])=>[k,x,1800,2000]),eaes,irpf("art. 19")),
  "Sueldo bruto (€)|Cotización (€)|Gasto general (€)","Rendimiento neto (€)|Gastos sobre bruto (%)","x-y-z|100*(y+z)/x",
  (x,y,z)=>[x-y-z,100*(y+z)/x],a=>`Con estos supuestos la base general asciende a ${euros(a)}. Aumentar el sueldo reduce el peso relativo de los dos gastos fijos.`),
"17.03":taller("Auditar el mínimo personal en la cuota estatal",
  "Retoma las bases de 17.02. En 2024, para un contribuyente menor de 65 años sin cargas familiares, aplica la escala estatal a la base y resta la cuota del mínimo. Calcula también cuánto se infravalora la cuota si se resta el mínimo de la base antes de aplicar la escala. Aplica cada tipo solo a los euros de su tramo. Tipos sucesivos del 9,5 %, 12 %, 15 % y 18,5 % hasta 12.450, 20.200, 35.200 y 60.000 €. Excluye la parte autonómica y el ahorro.",
  "¿Por qué no da igual el orden de las operaciones?",
  "Con la escala progresiva, restar de la base elimina euros de los tramos superiores. El mínimo aplicado en la cuota se valora desde el primer tramo. Comprueba qué ocurre si la base menos el mínimo cae por debajo de 20.200 €. Conserva los decimales hasta el final.",
  {...datos("Bases simuladas de 17.02 a partir de la EAES 2024. IRPF estatal de territorio común, ejercicio 2024.",salarios.map(([k,x])=>[k,Number((x-3800).toFixed(2)),5550]),eaes,irpf("arts. 57 y 63"),{ref:"AEAT · Manual de Renta 2024, tomo 1",url:"https://sede.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Practicos/IRPF/IRPF-2024/ManualRenta2024Tomo1_es_es.pdf#page=1235"}),
    expresiones:["escala(x) − escala(y)","a − escala(x − y)"]},
  "Base liquidable general (€)|Mínimo (€)","Cuota estatal general (€)|Infravaloración (€)",`${escala("x")}-(${escala("y")})|a-(${escala("(x-y)")})`,
  (x,y)=>[cuota(x)-cuota(y),cuota(x)-cuota(y)-cuota(x-y)],(a,b)=>`El método erróneo arroja ${euros(a-b)}, con una diferencia de ${euros(b)}. El valor correcto del mínimo permanece en 527,25 €.`),
"17.04":taller("Determinar qué gastos financieros quedan pendientes",
  "Una sociedad ordinaria cierra un ejercicio de doce meses. Parte del beneficio operativo fiscal ya depurado, sin saldos previos, grupo fiscal ni financiación de adquisiciones. Calcula el 30 % de ese beneficio y el gasto financiero neto que queda pendiente tras aplicar el límite, con un mínimo deducible de un millón de euros si hay gasto suficiente.",
  "¿Es el millón una deducción adicional?",
  "Se toma el mayor de ambos límites y se deduce como máximo el gasto neto existente. El exceso pendiente puede trasladarse a ejercicios posteriores sujeto a sus límites. El beneficio operativo fiscal exige ajustes sobre las cifras contables.",
  datos("Impuesto sobre Sociedades, art. 16. Magnitudes anuales ficticias.",tres([2900000,3400000,4000000],1150000,1000000),ley("2014-12328","Ley del Impuesto sobre Sociedades, art. 16")),
  "Beneficio operativo fiscal (€)|Gasto financiero neto (€)|Mínimo anual (€)","30 % del beneficio (€)|Pendiente (€)","0.3*x|max(0,y-max(a,z))",
  (x,y,z)=>[.3*x,Math.max(0,y-Math.max(.3*x,z))],(a,b)=>(a<1000000?"Rige el mínimo anual. ":"Rige el límite porcentual. ")+`Se deducen ${euros(1150000-b)} este año.`),
"17.05":taller("Repartir el IVA entre anticipo y entrega",
  "Una empresa cobra en diciembre un anticipo para una entrega interior identificada que realizará en enero. El porcentaje se refiere al precio sin impuesto. Se aplica el 21 % en ambos periodos, en régimen general. Calcula la cuota devengada al cobrar y la cuota restante al entregar.",
  "¿Y si solo se firma el pedido en diciembre?",
  "Para el devengo anticipado se requiere el cobro efectivo. En la entrega descuenta la base ya gravada. Si el anticipo estuviese expresado con IVA incluido, antes habría que separar la cuota de la base.",
  datos("Ley del IVA, arts. 75.Dos y 90. Ventas nacionales simuladas sin regímenes especiales.",[["Reserva",12000,10,21],["Parcial",18000,40,21],["Total",25000,100,21]],iva("arts. 75 y 90")),
  "Precio sin IVA (€)|Anticipo (%)|Tipo (%)","IVA al cobrar (€)|IVA restante (€)","x*y*z/10000|x*z/100-a",
  (x,y,z)=>[x*y*z/10000,x*(100-y)*z/10000],(a,b)=>b===0?"Ya se devengó toda la cuota. Volver a gravar la entrega duplicaría el IVA.":`La cuota de los dos periodos debe sumar ${euros(a+b)}.`),
"17.06":taller("La prorrata que cambia por un euro",
  "Aplica la prorrata general definitiva a un único sector. Solo hay operaciones computables con y sin derecho a deducción y cuotas soportadas comunes que cumplen los requisitos. Calcula el porcentaje entero redondeado hacia arriba y la cuota deducible. Compara los casos B y C antes de mover el control.",
  "¿Por qué puede saltar la deducción aunque apenas cambien las ventas?",
  "Divide las operaciones con derecho entre el total, multiplica por cien y aplica el entero superior (ceiling). Una razón ya entera queda igual. Redondear el cociente antes de ese paso borraría la diferencia entre los casos.",
  datos("Ley del IVA, art. 104. Importes anuales ficticios sin IVA. Se supone aplicable la prorrata general.",tres([62999,63000,63001],37000,8400),iva("art. 104")),
  "Con derecho (€)|Sin derecho (€)|IVA común (€)","Prorrata definitiva (%)|IVA deducible (€)","ceiling(100*x/(x+y))|z*a/100",
  (x,y,z)=>{const a=Math.ceil(100*x/(x+y));return [a,z*a/100];},(a,b)=>`Quedan sin deducir ${euros(8400-b)}. Cada punto entero de prorrata cambia la deducción en 84 €.`),
"17.07":taller("Retención y límite de convenio en un dividendo",
  "Una persona física no residente, sin establecimiento permanente, recibió los dos pagos de Inditex de 2025 por las mismas acciones. Calcula la retención española al 19 % y el exceso potencialmente recuperable si se acredita un convenio hipotético con límite del 15 % para el beneficiario efectivo.",
  "¿Qué falta antes de registrar una devolución cierta?",
  "Comprueba residencia fiscal, convenio aplicable, titularidad efectiva y retenciones soportadas. Si se aplicó ya el límite en origen, no hay ese exceso. La tributación en residencia se analiza por separado.",
  datos("CNMV · Inditex, dos pagos de 0,84 € por acción en 2025. Carteras y convenio simulados. IRNR, art. 25.1.f.",tres([1000,2500,10000],1.68,19,15),{ref:"CNMV · Inditex, pagos de mayo y noviembre de 2025",url:"https://www.cnmv.es/webservices/verdocumento/ver?e=9%2BftjzITArwLL0amK0QwHNiYI1E9Szy8ayvMFC1TfWy%2FYgghWEpcfSlLCnf4KP2q#page=19"},ley("2004-4527","Ley del IRNR, art. 25")),
  "Acciones|Dividendo anual por acción (€)|Tipo interno (%)|Máximo convencional (%)","Retención (€)|Exceso potencial (€)","x*y*z/100|max(0,a-x*y*w/100)",
  (x,y,z,w)=>[x*y*z/100,x*y*Math.max(0,z-w)/100],(a,b)=>`Tras una devolución íntegra del exceso quedarían ${euros(a-b)} de gravamen español.`),
"17.08":taller("Medir la base en alcohol puro",
  "Un fabricante despacha a consumo tres lotes de bebidas derivadas en la Península. Aplica el tipo general del impuesto sobre alcohol y bebidas derivadas, sin exención ni reducción. Todo el volumen y la graduación se expresan a 20 °C. Obtén los hectolitros de alcohol puro y la cuota.",
  "¿Por qué se divide dos veces entre cien?",
  "Una división convierte la graduación porcentual en proporción y la otra transforma litros en hectolitros. Dos lotes de distinto volumen comercial pueden contener exactamente la misma cantidad de alcohol puro.",
  datos("Ley 38/1992, arts. 38 y 39. Lotes industriales hipotéticos. Tipo general de 958,94 € por hectolitro puro.",[["LoteA",1000,40,958.94],["LoteB",1600,25,958.94],["LoteC",2500,32,958.94]],ley("1992-28741","Ley de Impuestos Especiales, arts. 38 y 39")),
  "Litros de bebida|Graduación (% vol.)|Tipo (€/hl puro)","Alcohol puro (hl)|Cuota (€)","x*y/10000|a*z",
  (x,y,z)=>[x*y/10000,x*y*z/10000],a=>`El lote contiene ${(a*100).toLocaleString("es-ES")} litros de alcohol puro. Contrasta los lotes A y B.`),
"17.09":taller("¿Qué tipo del IBI mantendría la cuota?",
  "Parte del tipo urbano ordinario de Madrid en 2024 y de una base liquidable inicial. Calcula la cuota íntegra de partida y el tipo que la conservaría con la nueva base, en puntos básicos (100 pb equivalen a un punto porcentual). Contrasta el tipo teórico con el mínimo urbano ordinario del 0,4 %. Excluye especialidades, recargos y bonificaciones.",
  "¿Puede el ayuntamiento fijar un tipo individual para cada inmueble?",
  "El ejercicio calcula una equivalencia matemática por inmueble. La ordenanza regula los tipos dentro del marco legal. Para estimar la recaudación agregada necesitarías el padrón y las circunstancias de todos los bienes afectados.",
  datos("Ayuntamiento de Madrid · Ranking tributario 2024. Tipo urbano del 0,442 %. Bases ficticias.",[["Estable",150000,150000,.442],["Revisión",150000,165000,.442],["Aumento",150000,180000,.442]],{ref:"Madrid · Ranking tributario 2024, IBI urbano",url:"https://agenciatributaria.madrid.es/FWProjects/contribuyente/contenidos/06InfoDocu/10MasInformacion/Ranking/RANKING2024.pdf#page=119"},ley("2004-4214","Haciendas Locales, arts. 71 y 72")),
  "Base inicial (€)|Base nueva (€)|Tipo inicial (%)","Cuota inicial (€)|Tipo neutral (pb)","x*z/100|10000*a/y",
  (x,y,z)=>[x*z/100,100*x*z/y],(a,b)=>`El tipo neutral es ${(b/100).toFixed(5).replace(".",",")} %. `+(b<40?"Queda por debajo del mínimo ordinario.":"Respeta el mínimo ordinario.")),
"17.10":taller("Del tipo efectivo al impuesto complementario",
  "Un grupo dentro del ámbito del Pilar Dos alcanzó 750 M€ de ingresos consolidados en al menos dos de los cuatro ejercicios previos. En una jurisdicción con ganancias admisibles positivas, calcula el tipo efectivo y el complemento bruto al 15 % sobre el beneficio excedentario. Omite ajustes adicionales, puertos seguros e impuestos complementarios nacionales previos.",
  "¿Por qué no se resta la exclusión por sustancia al calcular el tipo?",
  "El tipo efectivo divide impuestos cubiertos ajustados entre ganancias admisibles netas. La exclusión por sustancia reduce después la base a la que se aplica la diferencia positiva de tipos. La asignación entre entidades y jurisdicciones requiere pasos adicionales.",
  datos("Ley 7/2024 · Ejemplo jurisdiccional simplificado en millones de euros. Magnitudes y exclusión supuestas.",tres([1.2,1.5,1.8],10,1,15),ley("2024-26694","Ley 7/2024, impuesto complementario")),
  "Impuestos ajustados (M€)|Ganancias netas admisibles (M€)|Exclusión (M€)|Tipo mínimo (%)","Tipo efectivo (%)|Complemento bruto (M€)","100*x/y|max(0,w-a)*max(0,y-z)/100",
  (x,y,z,w)=>[100*x/y,Math.max(0,w-100*x/y)*Math.max(0,y-z)/100],(a,b)=>b>0?`La diferencia se aplica a 9 M€. El complemento asciende a ${euros(b*1e6)}.`:"El tipo efectivo alcanza o supera el mínimo. El complemento es cero.")
};

export const ampliarDerecho=f=>integrar(f,derechoFiscal);
