import {operacion} from "../../avanzado/operaciones.js";

const operadores=["Madrid","París","Lyon"];
function adjudicar(tope,...costes){
  const [menor,segundo]=costes.slice().sort((a,b)=>a-b);
  if(menor>tope)return [0,0];
  const pago=Math.min(tope,segundo);
  return [pago,pago-menor];
}

function pujar(costes){
  return {
    operadores,costes,
    comparar(tope,i,oferta){
      const rival=Math.min(...costes.filter((_,j)=>i!==j));
      const umbral=Math.min(tope,rival);
      const gana=oferta<=tope&&(oferta<rival||oferta===rival&&i<costes.indexOf(rival));
      const sincera=Math.max(0,umbral-costes[i]);
      const segundo=gana?umbral-costes[i]:0;
      const primero=gana?oferta-costes[i]:0;
      return {umbral,gana,sincera,segundo,primero};
    }
  };
}

export default operacion("2.17",{
  requiere:"2.08 Teoría de juegos · 2.16 Selección adversa y menús",
  texto:[
    "Necesitas contratar una entrega. Cada transportista conoce su coste privado. Si pagas la cifra que presente el ganador, puede interesarle pedir algo más de su coste, con el riesgo de perder el encargo. ¿Puedes cambiar la regla para que revelar el coste sea una buena estrategia?",
    "En una subasta de venta de segundo precio gana la puja más alta y se paga la segunda. En la compra de un servicio se invierte el orden. Gana la oferta admisible más baja. Se paga el menor entre la segunda oferta y el tope público del comprador. Si ninguna oferta cabe en el presupuesto, no hay adjudicación.",
    "Supón un servicio indivisible de calidad verificable, costes privados, pagos monetarios y ausencia de acuerdos entre participantes. Los perdedores cobran cero y tienen utilidad cero. Los empates se resuelven con un orden fijado antes de recibir las ofertas. Al igualar el tope se admite la oferta."
  ],
  teoria:["Demostrar que conviene revelar el coste",
    "Fija todas las ofertas rivales. Para la empresa i, el umbral t es el mínimo entre el tope y la mejor oferta rival. Al ganar cobra t con independencia de lo que haya declarado. Si su coste c es inferior a t, ganar le deja t − c positivo. Al declarar c gana. Elevar la oferta por encima de t destruiría esa renta.",
    "Si c supera t, declarar c evita una pérdida. Una oferta falsa suficientemente baja le obligaría a trabajar por debajo de coste. En c = t el beneficio es cero tanto si gana como si pierde. Declarar el coste es una estrategia débilmente dominante. Otras ofertas pueden empatar para algunas configuraciones rivales.",
    "El principio de revelación permite representar el resultado de un equilibrio mediante un mecanismo directo en el que declarar el tipo es óptimo bajo el mismo concepto de equilibrio. Para diseñarlo debes precisar qué asignación y qué pagos hacen que mentir no resulte rentable. En este ejemplo, la asignación es monótona y el pago es el precio crítico.",
    "Si el tope refleja el valor V del servicio, el excedente conjunto es V − c al adjudicar y cero al renunciar. El pago reparte ese excedente. En la interpretación de Vickrey, Clarke y Groves, retirar al ganador obliga al comprador a usar la segunda opción o a renunciar. De ahí sale el umbral. Con un límite puramente presupuestario puede quedar sin realizar una entrega socialmente valiosa.",
    "Con valores comunes, información compartida sobre costes futuros, calidad difícil de verificar o varias rutas que comparten vehículos, conviene reconstruir el modelo. En particular, sumar segundos precios por ruta puede producir una asignación inviable si un mismo camión gana dos servicios simultáneos."
  ],
  ejemplo:["Un transportista que intenta subir su precio",[
    "Ofertas","Con coste propio de 480 €, rivales en 560 y 650 € y tope de 600 €, declarar 480 gana. El pago es 560 € y la renta, 80 €."],[
    "Desviaciones","Pedir 550 deja el mismo pago. Pedir 570 hace perder la adjudicación. Si el coste real fuese 590, pujar 550 para ganar produciría una pérdida de 30 €."],[
    "Primer precio","Si cada ganador cobrara su propia puja, pedir 550 en vez de 480 elevaría la renta de cero a 70 € ante esas ofertas rivales. Sin conocerlas, el aumento puede hacerle perder."]],
  base:["subasta","eurodist","R · eurodist. Distancias históricas por carretera desde Madrid, París y Lyon. Se supone un coste de 1 €/km de ida, ofertas sinceras y un tope docente. Las tres rutas se licitan por separado.",[
    ["Lisboa",1000,668,1799,1178],["Barcelona",900,636,1033,645],["Ginebra",150,1439,513,158]]],
  practica:["Licitar tres transportes","Aplica la subasta inversa de segundo precio. Calcula el desembolso del comprador y la renta del adjudicatario. Si la mejor oferta supera el tope, registra cero en ambos campos.","¿Cómo distingues una adjudicación sin renta de una licitación desierta?","Si el tope coincide con el coste mínimo se paga ese importe y la renta es cero. Si queda por debajo, nadie presta el servicio. Usa la adjudicación y el pago para distinguir ambos casos."],
  cuenta:["Tope (€)|Madrid (km)|París (km)|Lyon (km)","Desembolso (€)|Renta ganadora (€)","min(x,y+z+w-min(y,z,w)-max(y,z,w))*(min(y,z,w)<=x)|max(0,a-min(y,z,w))",adjudicar],
  expresiones:["mín(x, mediana(y,z,w)) si mín(y,z,w) ≤ x, o cero en otro caso","máx(0, a − mín(y,z,w))"],
  control:["Tope del comprador","€",0,1500,(pago,renta,tope,...costes)=>{
    const [primero,segundo]=costes.slice().sort((a,b)=>a-b);
    if(!pago)return "Licitación desierta. Faltan "+(primero-tope)+" € de presupuesto para poder adjudicar.";
    const nombre=operadores[costes.indexOf(primero)];
    return "Gana "+nombre+". "+(tope<segundo?"El tope fija el pago. Cada euro adicional hasta "+segundo+" € aumenta la renta en un euro.":"La segunda oferta fija el pago. Aumentar el tope ya no altera la renta.");
  }],
  pujar,
  balance:(tope,...costes)=>({titulo:"Ofertas sinceras y umbrales · euros",cab:["Origen","Oferta","Umbral","Resultado"],filas:costes.map((c,i)=>{
    const t=Math.min(tope,...costes.filter((_,j)=>i!==j));
    return [operadores[i],c,t,c<=t?"Gana":c>tope?"Fuera de tope":"Pierde"];
  })}),
  experimento:"Mueve el tope por debajo de la mejor oferta, entre las dos más bajas y por encima de ambas. Observa cuándo deja de cambiar la renta.",
  informe:["En Ginebra, ¿qué ocurre si se amplía el tope de 150 a 500 € y luego a 600 €? ¿Qué ahorro produciría un tope de 157 €?",
    "A 150 € la licitación queda desierta. Con 500 € gana Lyon, cobra 500 y conserva 342 €. Con 600 € cobra 513, la oferta de París, y conserva 355 €. Con 157 € no hay entrega. Presentar un pago cero como ahorro por el mismo servicio sería engañoso."],
  fallos:["Pagar siempre la segunda cifra|El comprador puede haber anunciado un límite inferior.","Interpretar el pago como coste social|La renta es una transferencia. El consumo de recursos depende del coste del ganador.","Confundir estrategia dominante y única|Puedes obtener el mismo resultado con otra oferta ante ciertos rivales."],
  puente:"En 9.17 asigna conjuntamente varias entregas y comprueba las capacidades. Compara la solución de mínimo coste con el resultado de licitar cada ruta como si los recursos fueran independientes.",
  dialogo:[
    "¿Qué parte del pago puede cambiar el ganador con su propia oferta mientras siga ganando?|Ninguna. Su precio crítico depende de las ofertas ajenas y del tope.",
    "¿Qué diferencia hay entre el presupuesto y el valor del servicio?|El primero limita el desembolso. El segundo mide el beneficio bruto de recibir la entrega.",
    "¿Por qué perjudica al comprador que dos participantes coordinen sus ofertas?|Pueden elevar la segunda oferta y el pago sin variar el coste de producción del ganador.",
    "¿Qué condición de calidad necesita el modelo de un solo atributo?|Los participantes deben ofrecer la misma prestación verificable. Si hay diferencias relevantes hay que modelarlas en la asignación y el pago."
  ],
  examen:[
    ["Con ofertas de coste 48, 62 y 95 € y un tope de 55 €, ¿qué se paga al ganador?",3,"48 €|Es su oferta, inferior al umbral.","62 €|Supera el límite anunciado.","0 €|Hay una oferta admisible.","55 €|El tope es menor que la segunda oferta."],
    ["Si tu coste es 100 € y el umbral ajeno vale 80 €, ganar declarando 70 € implica…",1,"Ganar 10 €|La oferta no es tu coste.","Perder 20 €|Cobras 80 y gastas 100.","Perder 30 €|El pago no es 70.","Quedar fuera|70 está por debajo del umbral."],
    ["En una subasta inversa de primer precio, ¿qué cobra el ganador?",0,"Su propia oferta|Por eso puede convenir añadir margen.","El segundo coste real|Los costes privados no son públicos.","El tope siempre|Solo si se adjudica a ese precio.","La media de las ofertas|Es otra regla."],
    ["El comprador valora la entrega en 900 €, paga 720 € y el ganador incurre en 600 €. ¿Cuál es el excedente conjunto?",2,"180 €|Es el del comprador.","120 €|Es la renta del ganador.","300 €|El pago se cancela al sumar ambos excedentes.","720 €|Es la transferencia."]
  ]
});
