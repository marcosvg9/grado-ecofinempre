import radio from "./guionesRadio.js";
import causa from "./guionesCausa.js";
// Guiones originales y puntos de entrada en segundos del reproductor.
import empresa from "./guionesEmpresa.js";
import temporada from "./temporada.js";
export default {
  ...temporada,
  ...empresa,
  ...causa,
  ...radio,
  "1.02": {
    "duracion": 182.25,
    "capitulos": [
      {
        "inicio": 0,
        "titulo": "Una cola en el barrio",
        "texto": "Son las ocho de la tarde. Pasas por delante de un pequeño teatro y ves una cola que dobla la esquina. El ayuntamiento acaba de limitar a veinte euros el precio de las entradas. Un vecino sonríe y dice que por fin puede permitirse ir. Otro lleva media hora esperando y no sabe si conseguirá pasar. ¿Pueden tener razón los dos? Para contestar, vamos a reconstruir la taquilla."
      },
      {
        "inicio": 29.3,
        "titulo": "Los dos lados de la taquilla",
        "texto": "Imagina que varias salas del barrio deciden cuántas butacas ponen a la venta para una sesión especial. A veinticuatro euros la entrada, los vecinos quieren comprar cincuenta y dos entradas y las salas ofrecen exactamente cincuenta y dos. Si el precio baja un euro, dos personas más quieren entrar. Y por cada euro que baja, organizar algunas sesiones deja de compensar y las salas ofrecen tres plazas menos."
      },
      {
        "inicio": 58.4,
        "titulo": "El límite de veinte euros",
        "texto": "Ahora entra en vigor el límite de veinte euros. Haz la cuenta conmigo. Son cuatro euros menos. Por el lado de la demanda ganamos ocho solicitudes y llegamos a sesenta. Por el lado de la oferta perdemos doce plazas y nos quedamos en cuarenta. Hay veinte solicitudes sin cubrir. Fíjate en la diferencia. Hemos perdido doce ventas respecto al equilibrio anterior, pero hay veinte personas que quieren comprar y no pueden."
      },
      {
        "inicio": 90,
        "titulo": "Cómo se reparten las entradas",
        "texto": "¿Quién acaba entrando? Las curvas por sí solas no te lo dicen. Si la sala vende por orden de llegada, tendrá ventaja quien pueda salir antes del trabajo. Si sortea las entradas, la asignación será distinta, aunque el precio y el número de plazas sean idénticos. Y si tienes que esperar dos horas, el coste de tu tarde puede ser importante aunque en la entrada solo figuren veinte euros."
      },
      {
        "inicio": 119.7,
        "titulo": "Un cambio de demanda",
        "texto": "Vamos a cambiar la historia. Una actriz muy conocida confirma su participación y llegan treinta solicitudes adicionales a cada precio. Mantén el límite de veinte euros. Las salas siguen ofreciendo cuarenta plazas. Ahora hay noventa solicitudes. La diferencia se dispara hasta cincuenta. Esta vez hemos desplazado la demanda entera. Antes, al bajar el precio, lo que cambiaba era el punto elegido sobre una misma curva. Son dos mecanismos diferentes."
      },
      {
        "inicio": 149.2,
        "titulo": "Tu recomendación",
        "texto": "Vuelve al escenario inicial, antes del anuncio de la actriz. Prueba a poner el precio máximo en treinta euros. ¿Sube el precio de venta hasta treinta? No. A veinticuatro ya coinciden compradores y vendedores y nadie está obligado a cobrar el máximo legal. Ahora prepara tu recomendación al ayuntamiento. Distingue el precio, las plazas disponibles y la regla de reparto. Si el objetivo es mejorar el acceso, ¿qué dato pedirías para saber quién ha conseguido entrar?"
      }
    ]
  },
  "3.05": {
    "duracion": 175,
    "capitulos": [
      {
        "inicio": 0,
        "titulo": "Un presupuesto con dos respuestas",
        "texto": "Imagina que te pasan una propuesta de presupuesto. El Gobierno quiere aumentar el gasto en sesenta millones. En el informe de un compañero, la renta aumenta ciento cincuenta. En el de otra compañera, solo aumenta cien. Los dos han utilizado la misma ecuación de consumo. ¿Dónde buscarías la diferencia? Antes de revisar la hoja de cálculo, yo les preguntaría qué han supuesto sobre el tipo de interés."
      },
      {
        "inicio": 28.8,
        "titulo": "El punto de partida",
        "texto": "Vamos a trabajar con una economía cerrada y precios fijos a corto plazo. Las cantidades están en millones. Al empezar, el gasto público es de trescientos, la renta es de mil setecientos y el interés es del dos por ciento. En ese punto, la producción coincide con el gasto planeado. Y con una oferta real de dinero de setecientos cincuenta, el mercado monetario también está en equilibrio."
      },
      {
        "inicio": 57.6,
        "titulo": "La primera cuenta",
        "texto": "De cada euro adicional de renta se gastan sesenta céntimos en consumo. Si mantenemos fijo el interés, el aumento inicial de gasto genera nuevas rondas de consumo. Primero sesenta millones, después treinta y seis, después veintiuno coma seis, y así sucesivamente. La suma converge a ciento cincuenta millones. Es el resultado del primer informe. Pero para que todo encaje, alguien tiene que atender la demanda adicional de dinero."
      },
      {
        "inicio": 88,
        "titulo": "Qué hace el interés",
        "texto": "Supongamos ahora que la cantidad real de dinero se queda fija. Con más renta se hacen más transacciones y se demanda más dinero. El tipo de interés sube hasta que vuelve a cuadrar el mercado monetario. En nuestro ejemplo pasa del dos al tres por ciento. Esa subida de un punto reduce la inversión privada en veinte millones. Ahí está el dato que separa los dos informes."
      },
      {
        "inicio": 116.8,
        "titulo": "El segundo equilibrio",
        "texto": "A los sesenta de gasto público les restamos esos veinte de inversión. Quedan cuarenta de impulso autónomo neto. Multiplícalos por dos y medio y obtendrás cien. La renta final es de mil ochocientos millones. ¿Y los cincuenta de diferencia con el primer cálculo? Veinte corresponden directamente a la inversión y los otros treinta al consumo que se habría generado gracias a esa inversión."
      },
      {
        "inicio": 144,
        "titulo": "La decisión del banco central",
        "texto": "Ahora prueba a elevar los saldos reales de setecientos cincuenta a ochocientos veinticinco, con el gasto en trescientos sesenta. El interés vuelve al dos por ciento y la renta alcanza los mil ochocientos cincuenta. Ya tienes los dos resultados. Cuando presentes el presupuesto, explica qué variable mantiene fija la autoridad monetaria. Y recuerda que, fuera de este modelo, los precios, las expectativas y el comercio exterior también pueden cambiar la respuesta."
      }
    ]
  },
  "4.05": {
    "duracion": 171.5,
    "capitulos": [
      {
        "inicio": 0,
        "titulo": "Una venta extraordinaria",
        "texto": "El viernes por la tarde te llama la responsable comercial. Tiene las cifras de cinco tiendas y quiere saber cuánto vendería una sexta si contrata una hora más de promoción. Las primeras cuatro tiendas encajan de maravilla en una recta. La quinta acaba de cerrar un pedido extraordinario. ¿Incluyes esa venta en el análisis? Vamos a ver cuánto depende la respuesta de una sola observación."
      },
      {
        "inicio": 28,
        "titulo": "Cinco tiendas",
        "texto": "Cada tienda dedica a promoción entre una y cinco horas semanales. Medimos las ventas en cientos de euros. La primera dedica una hora y vende doscientos euros. La segunda dedica dos y vende cuatrocientos. La tercera vende seiscientos y la cuarta ochocientos. Si la quinta vendiera mil, los cinco puntos caerían sobre la misma recta. Por cada hora adicional de promoción observaríamos doscientos euros más de ventas."
      },
      {
        "inicio": 56.9,
        "titulo": "El pedido que inclina la recta",
        "texto": "Ahora incorpora el pedido extraordinario. La quinta tienda vende mil quinientos euros. Vamos a ajustar una recta por mínimos cuadrados, con término constante. La media de horas sigue siendo tres. La media de ventas sube de seiscientos a setecientos euros. La nueva recta pasa por ese punto medio y gira. ¿Por qué gira? Porque la venta inesperada se produce precisamente en la tienda con más horas de promoción."
      },
      {
        "inicio": 87,
        "titulo": "La pendiente por dentro",
        "texto": "Mide las ventas en cientos de euros otra vez. Para calcular la pendiente, multiplicamos las desviaciones de cada variable respecto a su media y sumamos los productos. Ese numerador pasa de veinte a treinta. El denominador, la suma de las desviaciones al cuadrado de las horas, sigue siendo diez. Al dividir, la pendiente sube de dos a tres. Ahora cada hora adicional se asocia con trescientos euros más de ventas."
      },
      {
        "inicio": 117.1,
        "titulo": "Qué errores hemos minimizado",
        "texto": "Mira la quinta tienda. Con cinco horas, la recta ajustada predice mil trescientos euros. Observamos mil quinientos. El residuo es positivo y vale doscientos euros. En cambio, para la cuarta tienda predice mil y solo observamos ochocientos. Su residuo es negativo. Al elevarlos al cuadrado evitamos que se cancelen y damos más peso a los errores grandes."
      },
      {
        "inicio": 141.4,
        "titulo": "Qué le dirías a la directora",
        "texto": "¿Le prometerías a la responsable comercial que una hora extra va a generar trescientos euros? Yo no lo haría. Quizá las tiendas con más tráfico dedican más tiempo a promocionar sus productos. Comprobaría el origen del pedido, presentaría el ajuste con y sin esa observación y explicaría por qué cambian los resultados. Para medir el efecto de ampliar el horario, propondría asignar al azar horas adicionales entre tiendas comparables."
      }
    ]
  },
  "10.09": {
    "duracion": 184,
    "capitulos": [
      {
        "inicio": 0,
        "titulo": "Una pregunta de dirección",
        "texto": "Imagina que trabajas en una fábrica. Es lunes, son las nueve de la mañana y en la primera diapositiva lees que el coste laboral por hora ha subido un cinco por ciento. Alguien dice que, a ese ritmo, producir cada pieza nos sale un cinco por ciento más caro. ¿Firmarías esa conclusión? Yo pediría un dato antes de contestar. ¿Cuántas piezas hacemos ahora en una hora?"
      },
      {
        "inicio": 28.45,
        "titulo": "De la hora a la pieza",
        "texto": "Vamos a ponerle números. El año pasado, una hora de trabajo costaba veinte euros y en esa hora salían diez piezas idénticas. Cada pieza llevaba dos euros de coste laboral. Este año, la hora cuesta veintiún euros. Hasta ahí, el cinco por ciento de la diapositiva. Pero hemos mejorado la organización del turno y ahora salen, en promedio, diez coma dos piezas por hora."
      },
      {
        "inicio": 56,
        "titulo": "La cuenta exacta",
        "texto": "Divide veintiuno entre diez coma dos. El resultado ronda los dos euros con seis céntimos por pieza. Guarda los decimales para calcular la tasa. Al comparar con los dos euros iniciales sale un aumento del dos coma noventa y cuatro por ciento. ¿Te había salido un tres? Es normal. Has restado el crecimiento de la productividad, un dos por ciento, al del coste por hora. La resta es una aproximación muy útil."
      },
      {
        "inicio": 88,
        "titulo": "Cuando cambia el signo",
        "texto": "La cuenta exacta divide uno coma cero cinco entre uno coma cero dos y resta la unidad. Prueba ahora a cambiar una sola cosa. Imagina que, con el mismo aumento del coste por hora, la productividad crece un seis por ciento. ¿En qué dirección se mueve el coste por pieza? Baja. Cada hora es más cara, pero la producción de esa hora crece todavía más. La caída ronda el cero coma noventa y cuatro por ciento."
      },
      {
        "inicio": 120.6,
        "titulo": "Del taller a la economía",
        "texto": "Al pasar de la fábrica a la economía entera, las piezas dejan de ser comparables. Ahí usamos producción en volumen, por ejemplo el producto interior bruto real. Y hay que aclarar a quién estamos contando. Podemos dividir la remuneración de los asalariados entre sus horas y, para la productividad, dividir el producto real entre las horas de todos los ocupados. Los autónomos entran en ese segundo cálculo. Por eso conviene identificar los dos colectivos antes de simplificar la expresión."
      },
      {
        "inicio": 154.45,
        "titulo": "Qué dirías en la reunión",
        "texto": "Vuelve a la reunión. El director te pregunta ahora si hay que subir los precios. ¿Qué le dirías? Yo empezaría así. El coste laboral por pieza ha crecido casi un tres por ciento. Para decidir el precio, me falta saber qué ha pasado con los materiales, con el margen y con la demanda. Ahora te toca a ti. Intenta explicarlo en dos frases, sin mirar la fórmula."
      }
    ]
  },
  "15.09": {
    "duracion": 170.18,
    "capitulos": [
      {
        "inicio": 0,
        "titulo": "Un trimestre incómodo",
        "texto": "Imagina que estás cerrando una serie trimestral de producción. Tienes doce trimestres y, cuando ya parece que todo cuadra, llega una nueva referencia anual. El segundo año tiene ocho millones más de lo que sumaban tus cuatro trimestres. Los otros dos años están bien. Parece fácil. Repartes dos millones en cada trimestre del año central y listo. Mira qué pasa en enero."
      },
      {
        "inicio": 26.45,
        "titulo": "El escalón",
        "texto": "Para aislar el problema, supón que el indicador vale cien millones en cada trimestre. Las referencias anuales son cuatrocientos, cuatrocientos ocho y cuatrocientos. Con el reparto uniforme pasamos de cien a ciento dos justo al cambiar de año. Doce meses después volvemos a cien. Acabamos de dibujar dos saltos en una serie que originalmente era plana."
      },
      {
        "inicio": 51,
        "titulo": "Otra forma de repartir",
        "texto": "Vamos a probar el método de Denton en su versión aditiva de primeras diferencias. Piensa en una segunda serie, la de los ajustes. A cada trimestre le corresponde una corrección, positiva o negativa, que sumamos al indicador. Ponemos una condición para cada año. Las cuatro correcciones del primero suman cero, las del segundo suman ocho y las del tercero vuelven a sumar cero. Aún hay muchas soluciones posibles."
      },
      {
        "inicio": 81.4,
        "titulo": "El criterio de suavidad",
        "texto": "¿Cómo elegimos entre ellas? Comparamos la corrección de cada trimestre con la del anterior. Elevamos esas diferencias al cuadrado y las sumamos a lo largo de los doce trimestres. Buscamos el mínimo respetando los tres totales. No imponemos una corrección inicial de cero. Esto permite repartir los cambios alrededor de las dos fronteras anuales. Lo que penalizamos son los cambios bruscos del ajuste, incluso cuando el indicador original tiene su propia tendencia."
      },
      {
        "inicio": 113.9,
        "titulo": "Comprueba la frontera",
        "texto": "Fíjate en el paso del cuarto al quinto trimestre. Con el reparto uniforme, la corrección saltaba de cero a dos millones. Con Denton, el cuarto trimestre recibe unos cero coma ochenta y dos millones y el quinto, uno coma setenta y seis. El salto se reduce a unos cero coma noventa y cuatro millones. Ahora elige otro desfase anual y observa cómo se mueve el perfil de las correcciones."
      },
      {
        "inicio": 141.8,
        "titulo": "El control final",
        "texto": "Quizá te sorprenda que cambien trimestres del primer año, aunque su suma ya fuera correcta. Dentro de ese año, las correcciones positivas y negativas se compensan. Antes de publicar, comprueba los tres totales sin redondear y revisa las tasas en los enlaces entre años. Y recuerda la elección de método. Si quieres preservar movimientos relativos de un indicador positivo, también conviene estudiar la versión proporcional."
      }
    ]
  }
};
