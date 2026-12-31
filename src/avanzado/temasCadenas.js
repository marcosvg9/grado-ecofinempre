import {tema} from "./temaAplicado.js";
import {practica} from "./practica360.js";
import {fmt} from "./comun.js";
import {fuentes24} from "./impacto24.js";
import {productos,insumos,cadenas,capacidad,replicaCadena} from "./cadenas.js";
const fuentes=[fuentes24[0],
  ["Eurostat · GEI por actividad","https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/env_ac_ainah_r2?geo=ES&time=2022&airpol=GHG&unit=T&lang=en","España, año 2022, toneladas equivalentes de CO₂. Serie env_ac_ainah_r2."],
  ["Eurostat · metodología española","https://ec.europa.eu/eurostat/cache/metadata/EN/env_ac_ainah_r2_simsae_es.htm","Perímetro de las cuentas de emisiones a la atmósfera."]];
export const huella=tema({
  titulo:"Huella interior de carbono con tablas input-output",
  nucleo:"La intensidad del producto final omite las emisiones de los proveedores que hacen posible su fabricación.",
  requiere:"24.05 Multiplicadores de producción, empleo y rentas",
  texto:["Una compra de alimentos moviliza agricultura, industria, energía y transporte. Para asignarle emisiones hay que combinar las toneladas por millón producido en cada actividad con lo que esa compra exige a cada proveedor.",
    "Trabaja con la tabla simétrica interior del INE de 2022 y las cuentas anuales de emisiones de Eurostat para España. Las cuentas siguen el criterio de residencia. Excluye la combustión directa de los hogares y conserva las industrias que producen para ellos.",
    "La pregunta se refiere a demanda final adicional de producto nacional a precios básicos. Para medir una compra a precios de consumidor habría que separar márgenes, impuestos e importaciones. Una huella mundial exige además representar proveedores extranjeros."],
  modelo:["Una extensión ambiental de Leontief","Reconstruir las emisiones interiores de un pedido y comprobar la correspondencia entre actividades y productos.",
    "Sea A la matriz interior de coeficientes técnicos y L = (I − A)⁻¹. La columna j de L contiene la producción por producto necesaria por cada millón de demanda final j, incluido el pedido inicial. La intensidad gᵢ divide toneladas de CO₂ equivalente entre producción en M€.",
    "Para un pedido q del producto j, las emisiones totales modeladas son q × Σᵢ gᵢ Lᵢⱼ. Las directas del pedido son q × gⱼ. La diferencia incluye las rondas en las que el propio sector vuelve a suministrar insumos.",
    "Se asignan emisiones de actividad al producto característico. Es una aproximación porque existen producciones secundarias. La actividad inmobiliaria L se divide entre 44 y 44a en proporción a la producción. Ambos tienen la misma intensidad. En el CSV las dos filas muestran el total de actividad, que se usa una sola vez.",
    "Control de unidades. Multiplicar las intensidades por la producción de origen y sumar debe recuperar unos 236,63 millones de toneladas de las actividades residentes. Revisa ese cierre antes de atribuir emisiones a pedidos."],
  caso:"Diez millones en alimentos, bebidas y tabaco",
  pasos:[["Directas","Con 32,373744 t por M€ el pedido inicial genera 323,74 t de CO₂ equivalente."],
    ["Cadena","La intensidad ampliada es 284,066962 t por M€. Para el pedido completo se obtienen 2.840,67 t, de las cuales 2.516,93 t son indirectas."],
    ["Frontera","El resultado omite la cadena extranjera y el uso del producto en casa. Comparar dos procesos requiere también cantidades físicas equivalentes."]],
  aplicacion:["Compras y descarbonización",
    ["Ordena","Para cada proveedor multiplica su intensidad por el elemento correspondiente de la columna de L. Ordena contribuciones, pues un proveedor muy intensivo puede tener poco peso en las compras."],
    ["Simula","Reduce un 10 % una intensidad manteniendo la red. El ahorro equivale a una décima parte de la contribución de ese proveedor. Cambiar la tecnología de compras requiere cambiar A."],
    ["Interpreta","Un menor valor por euro puede deberse a precios mayores. Para comparar años separa precios, composición y eficiencia antes de concluir que hay progreso técnico."]],
  ...practica("24.09",cadenas.map(({directa,total},g)=>{
    const inicio=[10,20,15][g],texto="Intensidades directa y ampliada de "+fmt(directa,8)+" y "+fmt(total,8)+" t de CO₂ equivalente por M€.";
    return {caso:productos[g],inicio,min:1,max:50,control:"Pedido",unidad:"M€",texto,
      enunciado:texto+" Descompón las emisiones de un pedido de "+inicio+" M€ en directas e indirectas.",
      etiquetas:["Directas (t)","Indirectas (t)"],ayudas:["Usa la primera intensidad.","Resta la intensidad directa de la ampliada antes de multiplicar."],
      pista:"La intensidad ampliada ya incluye el pedido.",resolver:k=>"Multiplica "+k+" por "+fmt(directa,6)+" y después por la diferencia "+fmt(total-directa,6)+".",
      calcular:k=>[k*directa,k*(total-directa)],interpretar:k=>"Total interior de "+fmt(k*total)+" t. El "+fmt(100*(1-directa/total))+" % se origina en las rondas de suministros."};
  }),replicaCadena(false),"España 2022. El CSV contiene producción, emisiones por actividad y la matriz interior. R invierte la matriz y Python acumula rondas."),
  errores:[["Sumar directas al total de Leontief","La identidad en L ya incorpora la demanda inicial. Añadirla de nuevo duplica una parte."],["Confundir residencia con territorio","El transporte internacional de unidades residentes puede generar emisiones fuera de España. La cuenta y el inventario territorial tienen perímetros diferentes."]],
  puente:"Al aplicar un precio hipotético por tonelada obtienes una valoración de la huella calculada. La factura efectiva depende de sectores cubiertos, derechos gratuitos, cambios de tecnología y repercusión.",
  preguntas:[["¿Qué mide g?","Las toneladas equivalentes por millón de euros de producción."],["¿Cómo se tratan los alquileres imputados?","Comparten la intensidad media inmobiliaria por falta de un desglose independiente."],["¿Por qué puede aparecer el propio sector en las indirectas?","Compra insumos de su rama o abastece a proveedores que a su vez le venden."],["¿Qué necesitas para incorporar importaciones?","Flujos por origen e intensidades y tecnologías extranjeras compatibles."]],
  test:[["Con g = 8 y una intensidad ampliada de 35, un pedido de 2 M€ genera indirectamente…",1,"70 t|Incluye directas.","54 t|Dos veces la diferencia.","16 t|Son directas.","27 t|Es por un millón."],
    ["¿Qué figura en la diagonal de la identidad incluida en L?",3,"El coeficiente ambiental|La intensidad se incorpora después.","El porcentaje importado|Se usa la red interior.","La tasa de inflación|La tabla es anual.","Un uno|Representa el pedido inicial."],
    ["¿Qué preserva repartir emisiones proporcionalmente a la producción?",0,"El total de la actividad|Las participaciones suman uno.","Igual emisión absoluta|Las producciones pueden diferir.","La huella mundial|Faltan cadenas extranjeras.","La tecnología exacta|Es una hipótesis de reparto."],
    ["Duplicar la demanda con A y g fijos produce…",2,"La mitad de emisiones|No hay economías de escala.","La misma huella total|Solo la intensidad es constante.","El doble de emisiones|El modelo es lineal.","Cuatro veces la huella|No aparece demanda al cuadrado."]],fuentes
});

export const suministro=tema({
  titulo:"Disrupciones de suministro y cuellos de botella",
  nucleo:"Cuando varios proveedores están al límite, el pedido factible lo determina la capacidad más restrictiva por unidad entregada.",
  requiere:"24.04 La inversa de Leontief",
  texto:["Un cliente solicita diez millones de euros adicionales de producto nacional. Dos proveedores han comprometido casi toda su capacidad. Antes de aceptar, calcula qué parte del pedido puede servirse con la capacidad libre de ambos.",
    "Interesa la producción adicional que cada proveedor debe entregar en todas las rondas. Si solo se consulta la lista de compras directas se omite, por ejemplo, la energía consumida al fabricar el metal de un vehículo.",
    "Los coeficientes se toman de la tabla anual interior española de 2022. Las disponibilidades son hipótesis monetarias a los mismos precios. El ejercicio aísla un pedido divisible con los compromisos previos protegidos y todos los demás suministros disponibles."],
  modelo:["Capacidad residual y restricciones simultáneas","Maximizar la entrega adicional y localizar el cambio de restricción activa.",
    "Para servir q del producto j hacen falta Lᵢⱼ × q de cada proveedor i. Si su capacidad residual es cᵢ y Lᵢⱼ es positivo, el máximo por ese proveedor es cᵢ / Lᵢⱼ. Un requisito nulo no limita si la capacidad es no negativa.",
    "Maximiza q sujeto a 0 ≤ q ≤ 10 y a todos los límites. Con una sola decisión basta tomar el mínimo. La holgura de i es cᵢ − Lᵢⱼ × q. Si dos límites empatan, ampliar solo uno deja el otro activo.",
    "Mientras un único proveedor limite, una unidad adicional de su capacidad permite 1 / Lᵢⱼ de entrega. Esa pendiente deja de valer al alcanzar otro límite. Con varios pedidos simultáneos se necesitan restricciones compartidas y una función objetivo, como el margen total."],
  caso:"Vehículos con 0,50 M€ de metalurgia y 0,50 M€ de energía",
  pasos:[["Requisitos","La columna interior de vehículos requiere 0,10652021 de metalurgia y 0,09204431 de energía por unidad final."],
    ["Máximo","Los techos son 0,50 / 0,10652021 ≈ 4,69 M€ y 0,50 / 0,09204431 ≈ 5,43 M€. De los diez millones, quedan pendientes 5,31 M€."],
    ["Cambio de límite","Cuando metalurgia alcance aproximadamente 0,579 M€, energía limitará el pedido. Comprar más metal por sí solo dejará de aumentar la entrega."]],
  aplicacion:["Negociar la continuidad del suministro",
    ["Comprueba","Traduce la disponibilidad física a valores comparables con la tabla. Una subida de precio por sí sola no aumenta el volumen de metal disponible."],
    ["Prioriza","Contrasta el coste de capacidad adicional con el margen recuperable hasta el siguiente límite. Distingue la venta recuperada del beneficio obtenido."],
    ["Amplía","Si se ofrecen sustitutos, modifica los coeficientes y comprueba calidad, plazo y origen. Si se usan existencias ya fabricadas, evita exigir otra vez las compras necesarias para producirlas."]],
  ...practica("24.10",cadenas.map(({insumo,energia},g)=>{
    const inicio=[150,50,80][g];
    const texto="Requisitos de "+insumos[g].toLowerCase()+" y de energía, respectivamente, de "+fmt(insumo,8)+" y "+fmt(energia,8)+" M€ por M€ final. Quedan 0,50 M€ de energía.";
    return {caso:productos[g],inicio,min:0,max:300,control:insumos[g]+" disponible",unidad:"× 10.000 €",texto,
      enunciado:texto+" Hay "+fmt(inicio/100)+" M€ del primer insumo. Calcula la entrega y el saldo de un pedido de 10 M€.",
      etiquetas:["Entregable (M€)","Pendiente (M€)"],ayudas:["Compara los dos cocientes de capacidad y el pedido.","Resta la entrega a diez."],
      pista:"Divide cada cantidad disponible por su requisito total unitario.",
      resolver:k=>"Compara los techos de "+fmt(k/100/insumo)+" y "+fmt(.5/energia)+" M€ con los 10 M€ solicitados.",
      calcular:k=>[capacidad(g,k),10-capacidad(g,k)],interpretar:k=>"Con "+fmt(k/100)+" M€ del primer insumo, el límite es "+(capacidad(g,k)===10?"el pedido completo":k/100/insumo<.5/energia?"el primer suministro":"la energía")+". Quedan "+fmt(.5-energia*capacidad(g,k),4)+" M€ de energía sin usar."};
  }),replicaCadena(true),"Cada posición equivale a 0,01 M€ disponibles del primer insumo. La energía y el pedido quedan fijos. El CSV usa la misma tabla que la ficha ambiental."),
  errores:[["Aplicar una caída negativa de demanda","La demanda sigue presente. El límite entra como una desigualdad de capacidad y deja parte del pedido sin servir."],["Sumar los dos techos","Ambos insumos son necesarios. Producir por encima del menor techo vulnera al menos una restricción."]],
  puente:"La gestión de inventarios añade tiempo y riesgo a esta foto estática. Dos plantas con el mismo coeficiente anual pueden sobrevivir plazos distintos según sus existencias y el calendario de entregas.",
  preguntas:[["¿Qué ocurre con capacidad cero de un insumo indispensable?","Sin existencias ni sustitución la producción adicional es cero."],["¿Cómo se interpreta una holgura?","Es capacidad residual sin usar una vez servido el pedido factible."],["¿Cuándo deja de aportar ampliar una única capacidad?","Al aparecer otra restricción vinculante o alcanzarse la demanda."],["¿Por qué no sumar los pedidos máximos aislados?","Podrían usar dos veces la misma capacidad de un proveedor compartido."]],
  test:[["Un pedido de 10 requiere 0,2 por unidad y hay 1,2 disponibles. ¿Qué se entrega sin otros límites?",2,"10|Faltaría insumo.","1,2|Son unidades de insumo.","6|La capacidad se divide por 0,2.","0,24|Multiplica en sentido contrario."],
    ["Con techos de 4 y 7 y demanda de 12, ampliar solo el segundo permite entregar…",0,"4|El primer límite sigue activo.","7|El menor techo es cuatro.","11|Los insumos son complementarios.","12|La demanda supera la capacidad."],
    ["¿Qué magnitud entra en el numerador del techo?",1,"Ventas anuales del cliente|Incluyen otros pedidos.","Capacidad libre del proveedor|Descuenta compromisos previos.","Producción total histórica|Puede estar comprometida.","Importaciones agregadas|No miden la holgura del proveedor."],
    ["Dos proveedores empatan como único par limitante. ¿Qué permite aumentar el pedido sin sustitución?",3,"Ampliar solo el primero|Persiste el segundo.","Ampliar solo el segundo|Persiste el primero.","Aumentar el precio del pedido|No libera capacidad.","Ampliar ambos con demanda pendiente|Se relajan los dos límites."]],fuentes:[fuentes24[0],fuentes24[1]]
});
