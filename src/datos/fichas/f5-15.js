import {unidad} from "../../avanzado/unidad.js";
import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";

export default ampliarEmpresa(unidad("5.15",{
  titulo:"Información de sostenibilidad y doble materialidad",
  requiere:"5.10 Cuentas anuales · 13.02 Operaciones de bienes y servicios",
  nucleo:"Una fábrica puede consumir menos agua por prenda y agravar la escasez en una cuenca. El informe debe explicar cuánto cambia el impacto y cómo puede afectar al negocio.",
  texto:[
    "**Dos juicios de importancia relativa.** La perspectiva de impacto pregunta cómo afectan las operaciones y la cadena de valor a personas y medio ambiente. La financiera identifica riesgos y oportunidades que pueden alterar flujos, acceso a recursos financieros o coste de capital. Un asunto puede ser material desde una sola perspectiva. Evita compensar un impacto grave con una ventaja financiera.",
    "**Documenta la decisión.** Para un impacto negativo real registra escala, extensión y dificultad de reparación. Si es potencial, incorpora probabilidad. Para el riesgo financiero estima magnitud y probabilidad en varios horizontes. Contrasta los umbrales con evidencia de colectivos afectados, compras y centros productivos. Este ejercicio metodológico no determina qué empresas deben informar en un año concreto.",
    "**Delimita el inventario.** Separa fuentes directas controladas (alcance 1), energía adquirida (2) y otras emisiones indirectas aguas arriba y abajo (3). Una misma tonelada puede ser directa para el proveedor e indirecta para el cliente. Sumar inventarios empresariales completos puede duplicarla.",
    "**Asegura la comparación.** Conserva año base, centros incluidos, factores de emisión, estimaciones y denominador físico. Para una adquisición prepara un puente de perímetro. Separa emisiones brutas, absorciones y créditos. Si usas ventas nominales, una subida de precios puede mejorar la intensidad sin cambiar la producción."
  ],
  caso:"Una planta que aumenta el volumen",
  pasos:[
    ["Fija el perímetro","La planta produce 10.000 unidades con 300 t CO₂e directas y 200 por electricidad comprada. El indicador de alcances 1 y 2 suma 500 t y equivale a 50 kg por unidad."],
    ["Recalcula ambos niveles","Con 12.000 unidades y 45 kg por unidad se emiten 540 t. La intensidad baja un 10 % y las emisiones aumentan un 8 %. El efecto volumen aporta 100 t y la eficiencia resta 60 t a volumen final."],
    ["Traduce el riesgo","Con un coste interno supuesto de 70 €/t, las 40 t adicionales representan 2.800 € de exposición. Para reconocer un pasivo hay que acreditar una obligación presente. Un precio interno por sí solo no la crea."]],
  errores:[["Mezclar toneladas de carbono y CO₂ equivalente","Conserva el gas, la unidad y el factor de conversión de cada fuente."],["Esperar una pérdida contable para investigar un impacto","El efecto sobre una comunidad puede ser material antes de que exista un coste financiero estimable."]],
  puente:"En 29.08 se agregan emisiones directas de unidades residentes. Para enlazar con esa cuenta elimina duplicaciones de la cadena y revisa residencia, actividad y límites de consolidación.",
  preguntas:[
    ["¿Puede un asunto ser material solo por impacto?","Sí. Basta superar el criterio de una de las dos perspectivas."],
    ["¿Qué sucede al externalizar una flota?","Puede pasar de emisiones directas a servicios de transporte adquiridos dentro del alcance 3. Revisa control y perímetro."],
    ["¿Cómo detectarías un efecto precio?","Compara toneladas por unidad física y por ventas a precios constantes frente a la ratio nominal."],
    ["¿Qué evidencia pedirías para una cifra estimada?","Dato de actividad, factor de emisión, versión, cobertura, incertidumbre y responsable de validarla."]],
  test:[
    ["La actividad crece un 20 % y la intensidad baja un 10 %. ¿Cómo cambia la huella?",2,["Baja un 10 %","Falta el volumen."],["Sube un 10 %","El producto incluye un término cruzado."],["Sube un 8 %","1,20 por 0,90 da 1,08."],["Permanece estable","El crecimiento supera la mejora necesaria."]],
    ["¿Dónde se clasifica la electricidad comprada y consumida?",0,["Alcance 2","Es energía adquirida."],["Alcance 1 de la compradora","La generación tiene lugar fuera de su control en este caso."],["Solo alcance 3","Hay una categoría específica para la electricidad adquirida."],["Fuera del inventario","El consumo genera emisiones indirectas."]],
    ["Un daño grave es material para una comunidad y aún no genera costes estimables. ¿Qué juicio procede?",3,["Omitirlo hasta el pago","El pago no determina la materialidad."],["Registrar una provisión automática","Hay que valorar la obligación."],["Descontarlo con el WACC","No se ha estimado un flujo."],["Analizar el impacto","La perspectiva de impacto tiene entidad propia."]],
    ["¿Qué rompe la comparación interanual sin una conciliación?",1,["Mantener la unidad física","Ayuda a comparar."],["Incorporar otra planta","Cambia el perímetro."],["Conservar el mismo alcance","Mejora la consistencia."],["Identificar las estimaciones","Aumenta la trazabilidad."]]],
  fuentes:[
    ["Reglamento Delegado (UE) 2023/2772","https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023R2772","NEIS 1, doble importancia relativa, y NEIS E1, clima. Marco conceptual del ejemplo."],
    ["INE · Cuenta de emisiones","https://www.ine.es/dyngs/Prensa/CEA2024.htm","Emisiones por rama y gas en unidades residentes."]]
}));
