import {operacion} from "../../avanzado/operaciones.js";

export default operacion("9.15",{
  requiere:"9.09 Operaciones · 6.01 Coste completo y variable",
  texto:["El almacén debe resolver dos decisiones distintas. El tamaño de cada compra determina los portes y el capital inmovilizado. El punto de pedido indica en qué momento cursarla. Puedes pedir la cantidad óptima y aun así quedarte sin existencias si emites el pedido demasiado tarde.",
    "Supón demanda anual conocida D, tasa de consumo constante, reposición instantánea al final de un plazo fijo, coste K por pedido y coste anual h por unidad almacenada. Sin faltantes ni descuentos, el coste de compra anual es común a todos los tamaños.",
    "Con lote Q se hacen D/Q pedidos al año en promedio y el inventario de ciclo oscila entre Q y cero. El coste relevante es C(Q) = KD/Q + hQ/2. Si el proveedor impone cajas completas, compara los dos múltiplos factibles que rodean el mínimo continuo."],
  teoria:["Un mínimo plano y un plazo incierto","Deriva C. La condición h/2 = KD/Q² conduce a Q* = √(2KD/h). La segunda derivada 2KD/Q³ es positiva. En el óptimo coincide el coste anual de ordenar con el de mantener el inventario de ciclo.",
    "Si compras r veces el lote óptimo, C(rQ*)/C(Q*) = (r + 1/r)/2. Un lote un 25 % mayor encarece el coste relevante solo un 2,5 %. Antes de exigir precisión decimal, comprueba los descuentos de transporte.",
    "Con demanda diaria media d y plazo fijo L, el punto de pedido es dL más el stock de seguridad. Si la demanda diaria es independiente y normal con desviación σ, un nivel de servicio por ciclo Φ(z) pide un colchón zσ√L. Usa posición de inventario, incluyendo pedidos en tránsito y descontando compromisos pendientes."],
  ejemplo:["Un almacén de filtros",["Lote","D = 10.000, K = 50 € y h = 4 € por unidad y año. Q* = 500 y se hacen 20 pedidos anuales."],["Coste","Ordenar cuesta 1.000 € y mantener el ciclo otros 1.000 €. Con Q = 625 el coste total relevante es 2.050 €."],["Momento","En 250 días hábiles se consumen 40 filtros al día. Con plazo de cinco días y reserva de 30, pide cuando la posición alcance 230."]],
  base:["lote","AirPassengers","R · AirPassengers. Totales anuales de pasajeros internacionales en miles. Se simula un kit por cada mil pasajeros y demanda uniforme. Los costes son hipotéticos.",[["1949",40,1520,4],["1950",40,1676,4],["1951",40,2042,4]]],
  practica:["Abastecer kits de servicio","Transforma cada mil pasajeros en un kit. Calcula el lote continuo y el coste anual relevante con ese lote. No incluyas compras ni stock de seguridad.","¿Qué pierde la agregación anual?","Los picos mensuales. Ante demanda estacional, compara el coste con un plan de lotes por periodo."],
  cuenta:["Coste de pedido (€)|Demanda anual|Coste de mantener (€/unidad y año)","Lote continuo|Coste anual (€)","sqrt(2*x*y/z)|x*y/a+z*a/2",(x,y,z)=>{const a=Math.sqrt(2*x*y/z);return [a,x*y/a+z*a/2];}],
  control:["Coste por pedido","€",10,100,(a,b,x,y)=>"El plan supone unos "+(y/a).toFixed(1).replace(".",",")+" pedidos al año. Compara los múltiplos admitidos por el proveedor."],
  experimento:"Cuadruplica el coste de ordenar y observa cómo cambia el tamaño de lote.",
  informe:["En 1949, el proveedor entrega lotes de 50 kits. Elige entre 150 y 200.","El óptimo continuo es 174,36. A 150 se pagan 705,33 € anuales y a 200 se pagan 704 €. Escoge 200 si hay espacio. El redondeo por distancia habría elegido 150."],
  fallos:["Confundir lote y reserva|La reserva reduce el riesgo durante el plazo y añade coste de posesión.","Sumar plazos con unidades distintas|Combina tasas diarias y plazos en días, o convierte ambos."],
  puente:"En 7.08 valora el circulante adicional de elevar el lote. Evita contar dos veces el coste financiero si ya está incluido en h.",
  dialogo:["¿Qué pasa si D se cuadruplica?|El lote óptimo se duplica.","¿Qué ocurre con h al aumentar el coste de financiación?|Sube si incluye el coste del capital, lo que reduce Q*.","¿Qué se controla al emitir pedidos?|La posición de inventario.","¿Por qué revisar la tarifa por volumen?|Puede cambiar el coste de compra y desplazar el óptimo."],
  examen:[
    ["Con Q = 800 y consumo uniforme, el inventario de ciclo medio es…",1,"800|Es el máximo.","400|Es Q/2.","200|Lo divide dos veces.","Cero|Solo al agotar el lote."],
    ["Si K se divide por cuatro, Q*…",3,"Se cuadruplica|Cambio inverso.","Se mantiene|K interviene.","Se divide por cuatro|Olvida la raíz.","Se reduce a la mitad|Depende de √K."],
    ["Demanda diaria 8, plazo 6 días y reserva 12. El punto de pedido vale…",2,"48|Falta la reserva.","36|Resta la reserva.","60|8 × 6 + 12.","96|Confunde reserva con plazo."],
    ["En el EOQ básico óptimo se igualan…",0,"Coste de ordenar y mantener el ciclo|Lo implica la condición de primer orden.","Ventas y margen|No intervienen.","Lote y demanda anual|Solo en un caso especial.","Plazo y consumo|Sus unidades difieren."]
  ]
});
