import {ramas,impacto,replica} from "./impacto24.js";

export default {
  titulo:"Proyecto · Del pedido al empleo interior en España",atajo:"Proyecto",
  contenido:[
    {tipo:"parrafos",items:[
      "Una comisión compara dos pedidos de 10 millones de euros a precios básicos de 2022, uno de vehículos y otro de servicios educativos. ¿Qué cambia si ordena las alternativas por producción bruta, por VAB o por trabajo asociado? Emite un dictamen de cinco líneas y explica qué necesitarías para hablar de empleo neto.",
      "La TIO del INE de 2022, revisión estadística 2024, distingue los insumos nacionales de los importados. Usamos sus tablas 1, 5 y 7. El avance de 2024 del laboratorio general ofrece la inversa total y responde a una pregunta distinta. El pedido es hipotético y se dirige íntegramente a producción interior."
    ]},
    {tipo:"pasos",items:[
      ["Prepara la base","El CSV incluye 64 ramas con producción positiva. Conserva el desglose inmobiliario 44 y 44a. Excluye la 64 extraterritorial, con producción y flujos interiores nulos. Cada fila contiene producción, VAB, remuneración de asalariados en millones y miles de puestos equivalentes a tiempo completo (ETC). Cada columna a_j recoge los insumos interiores por unidad de producción de j."],
      ["Resuelve el sistema","Para un pedido d, suma d, Ad, A²d y las siguientes rondas hasta que la suma de valores absolutos de una ronda sea inferior a 10⁻¹³ por millón. Contrasta el total unitario con la suma de la columna correspondiente de la inversa interior publicada. R y Python resuelven el sistema directamente."],
      ["Aplica las intensidades","Divide cada magnitud por la producción de su rama y multiplica los miles de ETC por mil. Pondera el vector de producción de cada ronda por esas ratios. El pedido inicial es el efecto directo y todas las rondas posteriores son indirectas, incluidas las que vuelven a la propia rama."],
      ["Cambia el criterio","Compara igual presupuesto para ambos productos. Inspecciona qué proveedores acumulan más producción indirecta. La remuneración ya forma parte del VAB. Sumarla de nuevo inflaría el resultado."]
    ]},
    {tipo:"pedidoInterior",productos:ramas.map(({id,nombre,control},j)=>({id,nombre,control,...impacto(j)}))},
    {tipo:"replica",archivos:replica,nombre:"pedido-interior",bloque:24,etiqueta:"Laboratorio de inversa total"},
    {tipo:"acordeon",items:[
      {t:"Solución · Vehículos de motor",d:"La producción asciende a 18,768 millones. La rama inicial aporta 10 millones directos y las sucesivas compras interiores añaden 8,768. Se asocian 5,169 millones de VAB, 2,616 de remuneración y 57,68 ETC, de los que 13,06 son directos."},
      {t:"Solución · Servicios de educación",d:"El mismo pedido requiere 12,590 millones de producción y genera en el modelo 9,243 millones de VAB, con 8,298 de remuneración y 184,32 ETC. Educación tiene menor arrastre de producción y mayor intensidad de trabajo directo. La clasificación cambia al cambiar el criterio."},
      {t:"Solución · Límites del dictamen",d:"Son requerimientos anuales con coeficientes medios fijos, precios constantes en el escenario y capacidad suficiente. El modelo abierto omite el consumo inducido por los salarios. Para evaluar creación neta harían falta un contrafactual, financiación, desplazamiento de otros pedidos, ajustes de jornada y posibles restricciones de oferta."}
    ]},
    {tipo:"destacado",parrafos:["**Rúbrica · 10 puntos.** Identificación de la matriz y unidades (2), reconciliación directa e indirecta (3), reproducción de los dos pedidos con las salidas por millón de R y Python (3) y límites del dictamen (2)."]}
  ]
};
