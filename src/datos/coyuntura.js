// Datos publicados, con el corte indicado en cada fuente. No se actualizan al abrir la aplicación.
export const CONSULTA = "2026-12-23";
export const EDICION_INE = "2026-12-23";
export const AVANCE_INE = "2026-10-30";
export const TABLAS = [
  {
    "operation": {
      "id": "237",
      "name": "Contabilidad Nacional Trimestral de España: Principales Agregados"
    },
    "table": {
      "id": "67822",
      "name": "PIB pm Oferta (Indices de volumen encadenado)",
      "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=67822"
    },
    "applied_filters": [
      "544:274530",
      "482:17134",
      "3:72"
    ],
    "period": "latest 15 period(s) (nult=15)"
  },
  {
    "operation": {
      "id": "237",
      "name": "Contabilidad Nacional Trimestral de España: Principales Agregados"
    },
    "table": {
      "id": "67825",
      "name": "PIB pm Rentas (Precios corrientes)",
      "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=67825"
    },
    "applied_filters": [
      "544:274530",
      "482:17134",
      "481:275",
      "481:22235",
      "481:22236",
      "494:23149",
      "494:23150",
      "494:23152",
      "494:23153",
      "494:23154",
      "494:23155",
      "494:23156",
      "494:23157",
      "494:23158",
      "494:23159",
      "494:23160",
      "482:17130",
      "481:281",
      "3:72"
    ],
    "period": "latest 15 period(s) (nult=15)"
  },
  {
    "operation": {
      "id": "237",
      "name": "Contabilidad Nacional Trimestral de España: Principales Agregados"
    },
    "table": {
      "id": "67827",
      "name": "Empleo por ramas de actividad",
      "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=67827"
    },
    "applied_filters": [
      "386:21332",
      "552:283962",
      "11:269",
      "11:20392",
      "544:274530",
      "393:23092",
      "393:316950",
      "3:72"
    ],
    "period": "latest 15 period(s) (nult=15)"
  },
  {
    "operation": {
      "id": "237",
      "name": "Contabilidad Nacional Trimestral de España: Principales Agregados"
    },
    "table": {
      "id": "67828",
      "name": "Productividad y costes laborales",
      "url": "https://www.ine.es/jaxiT3/Tabla.htm?t=67828"
    },
    "applied_filters": [
      "11:370069",
      "11:370068",
      "11:370067",
      "11:370066",
      "544:274530",
      "3:17056"
    ],
    "period": "latest 15 period(s) (nult=15)"
  }
];
export const ENLACES = {
  "avance": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-30102026-ap",
  "gdp": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-07122026-ap",
  "ipc": "https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-17122026-ap",
  "cuentas": "https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/cuentas-financieras-2t2026.html",
  "tipos25": "https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-2217-en-noviembre.html",
  "tipos": "https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html",
  "cuotas": "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/simulador_prestamo_hipotecario_personal.html"
};
export const SERIES = [
  {"id":"volumen","codigo":"CNTR6652","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Producto interior bruto a precios de mercado. Dato base. Índices de volumen encadenados. ","tabla":"67822","unidad":"Índice"},
  {"id":"pib","codigo":"CNTR6597","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Producto interior bruto a precios de mercado. Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"d1","codigo":"CNTR7362","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"d11","codigo":"CNTR7365","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Sueldos y salarios. Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"d12","codigo":"CNTR7368","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Cotizaciones sociales a cargo de los empleadores. Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"a","codigo":"CNTR7371","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Agricultura, ganadería, silvicultura y pesca (A, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"be","codigo":"CNTR7380","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Industria (B-E, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"f","codigo":"CNTR7398","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Construcción (F, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"servicios","codigo":"CNTR7407","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Servicios (G-T, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"gi","codigo":"CNTR7416","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Comercio, transporte y hostelería (G-I, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"j","codigo":"CNTR7425","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Información y comunicaciones  (J, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"k","codigo":"CNTR7434","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Actividades financieras y de seguros (K, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"l","codigo":"CNTR7443","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Actividades inmobiliarias (L, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"mn","codigo":"CNTR7452","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Actividades profesionales, científicas y técnicas y otras (M-N, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"oq","codigo":"CNTR7461","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Administración pública, educación y sanidad (O-Q, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"rt","codigo":"CNTR7470","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Remuneración de los asalariados. Actividades artísticas, recreativas y otros servicios  (R-T, CNAE 2009). Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"ebeMixta","codigo":"CNTR7479","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Excedente de explotación bruto y Renta mixta bruta. Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"netos","codigo":"CNTR7482","nombre":"Total Nacional. Datos ajustados de estacionalidad y calendario. Impuestos menos subvenciones sobre la producción y las importaciones. Dato base. Precios corrientes. ","tabla":"67825","unidad":"Millones Euros"},
  {"id":"etc","codigo":"CNTR7818","nombre":"Ocupado/a. Total Nacional. Puestos de trabajo equivalentes a tiempo completo. Datos ajustados de estacionalidad y calendario. Total CNAE. Dato base. ","tabla":"67827","unidad":"Miles Puestos de trabajo"},
  {"id":"horas","codigo":"CNTR7896","nombre":"Ocupado/a. Total Nacional. Horas trabajadas. Datos ajustados de estacionalidad y calendario. Total CNAE. Dato base. ","tabla":"67827","unidad":"Miles Horas"},
  {"id":"etcAsa","codigo":"CNTR8136","nombre":"Asalariados. Total Nacional. Puestos de trabajo equivalentes a tiempo completo. Datos ajustados de estacionalidad y calendario. Total CNAE. Dato base. ","tabla":"67827","unidad":"Miles Puestos de trabajo"},
  {"id":"horasAsa","codigo":"CNTR8214","nombre":"Asalariados. Total Nacional. Horas trabajadas. Datos ajustados de estacionalidad y calendario. Total CNAE. Dato base. ","tabla":"67827","unidad":"Miles Horas"},
  {"id":"prodEtc","codigo":"CNTR8241","nombre":"Productividad por puesto de trabajo equivalente a tiempo completo. Datos ajustados de estacionalidad y calendario. Variación anual. Total Nacional. ","tabla":"67828","unidad":"Tasas"},
  {"id":"prodHora","codigo":"CNTR8242","nombre":"Productividad por hora efectivamente trabajada. Datos ajustados de estacionalidad y calendario. Variación anual. Total Nacional. ","tabla":"67828","unidad":"Tasas"},
  {"id":"remEtc","codigo":"CNTR8243","nombre":"Remuneración por puesto de trabajo equivalente asalariado. Datos ajustados de estacionalidad y calendario. Variación anual. Total Nacional. ","tabla":"67828","unidad":"Tasas"},
  {"id":"clu","codigo":"CNTR8244","nombre":"Coste laboral unitario. Datos ajustados de estacionalidad y calendario. Variación anual. Total Nacional. ","tabla":"67828","unidad":"Tasas"}
];

export const CNTR_OCTUBRE = [
  {"periodo":"2023T1","estado":"D","volumen":115.3239,"pib":368547,"d1":172616,"d11":133802,"d12":38814,"a":1827,"be":24203,"f":11277,"servicios":135309,"gi":41964,"j":8154,"k":5164,"l":1557,"mn":20709,"oq":48615,"rt":9146,"ebeMixta":160231,"netos":35700,"etc":19391.7,"horas":8790564.4,"etcAsa":16505.3,"horasAsa":7252114.8,"prodEtc":0.4747,"prodHora":0.4465,"remEtc":5.412,"clu":4.914},
  {"periodo":"2023T2","estado":"D","volumen":115.4664,"pib":369079,"d1":176054,"d11":136576,"d12":39478,"a":1901,"be":24259,"f":11568,"servicios":138326,"gi":42491,"j":8402,"k":5308,"l":1546,"mn":21502,"oq":49670,"rt":9407,"ebeMixta":156693,"netos":36332,"etc":19638.9,"horas":8765588.3,"etcAsa":16686,"horasAsa":7208687.9,"prodEtc":-1.4995,"prodHora":0.1966,"remEtc":5.1231,"clu":6.7235},
  {"periodo":"2023T3","estado":"D","volumen":116.4377,"pib":373605,"d1":179687,"d11":139344,"d12":40343,"a":1920,"be":24747,"f":11778,"servicios":141242,"gi":43940,"j":8488,"k":5378,"l":1524,"mn":21949,"oq":50315,"rt":9648,"ebeMixta":157645,"netos":36273,"etc":19828.1,"horas":8904115.2,"etcAsa":16857,"horasAsa":7337690.3,"prodEtc":-1.6317,"prodHora":-0.9002,"remEtc":4.555,"clu":6.2892},
  {"periodo":"2023T4","estado":"D","volumen":117.401,"pib":385046,"d1":183023,"d11":141952,"d12":41071,"a":2045,"be":25053,"f":12295,"servicios":143630,"gi":44088,"j":8749,"k":5468,"l":1490,"mn":22890,"oq":51188,"rt":9757,"ebeMixta":166209,"netos":35814,"etc":19955.3,"horas":8896766.6,"etcAsa":17001.7,"horasAsa":7317814.2,"prodEtc":-1.6993,"prodHora":-0.7957,"remEtc":4.1322,"clu":5.9324},
  {"periodo":"2024T1","estado":"P","volumen":118.9186,"pib":392280,"d1":186049,"d11":144311,"d12":41738,"a":1989,"be":25249,"f":12342,"servicios":146469,"gi":45409,"j":9002,"k":5575,"l":1469,"mn":23227,"oq":52053,"rt":9734,"ebeMixta":168607,"netos":37624,"etc":20077,"horas":8982893.1,"etcAsa":17144.8,"horasAsa":7401487.4,"prodEtc":-0.4026,"prodHora":0.9093,"remEtc":3.7618,"clu":4.1812},
  {"periodo":"2024T2","estado":"P","volumen":120.0331,"pib":396244,"d1":188749,"d11":146336,"d12":42413,"a":2079,"be":25755,"f":12614,"servicios":148301,"gi":45819,"j":8895,"k":5747,"l":1515,"mn":23684,"oq":52718,"rt":9923,"ebeMixta":169296,"netos":38199,"etc":20124.5,"horas":9090783.6,"etcAsa":17152.9,"horasAsa":7495123.3,"prodEtc":1.4466,"prodHora":0.2363,"remEtc":4.2926,"clu":2.8054},
  {"periodo":"2024T3","estado":"P","volumen":120.9721,"pib":401003,"d1":191991,"d11":148938,"d12":43053,"a":2117,"be":25994,"f":12716,"servicios":151164,"gi":46983,"j":9111,"k":5840,"l":1541,"mn":24168,"oq":53645,"rt":9876,"ebeMixta":169858,"netos":39154,"etc":20319.1,"horas":9072055.1,"etcAsa":17353.8,"horasAsa":7471903.2,"prodEtc":1.3838,"prodHora":1.9711,"remEtc":3.7887,"clu":2.3721},
  {"periodo":"2024T4","estado":"P","volumen":121.7661,"pib":409061,"d1":195512,"d11":151856,"d12":43656,"a":2046,"be":26400,"f":12898,"servicios":154168,"gi":48363,"j":9190,"k":5882,"l":1736,"mn":24401,"oq":54064,"rt":10532,"ebeMixta":173003,"netos":40546,"etc":20470.6,"horas":9190486.5,"etcAsa":17487.3,"horasAsa":7580905.5,"prodEtc":1.1073,"prodHora":0.4034,"remEtc":3.8574,"clu":2.72},
  {"periodo":"2025T1","estado":"P","volumen":122.3552,"pib":413086,"d1":198686,"d11":154597,"d12":44089,"a":2151,"be":26855,"f":13111,"servicios":156569,"gi":49476,"j":9336,"k":5939,"l":1821,"mn":25201,"oq":54536,"rt":10260,"ebeMixta":174073,"netos":40327,"etc":20615.3,"horas":9175954.3,"etcAsa":17614.1,"horasAsa":7568101.6,"prodEtc":0.2032,"prodHora":0.725,"remEtc":3.947,"clu":3.7362},
  {"periodo":"2025T2","estado":"P","volumen":123.1727,"pib":417955,"d1":202113,"d11":157396,"d12":44717,"a":2158,"be":27460,"f":13361,"servicios":159134,"gi":50448,"j":9430,"k":6000,"l":1908,"mn":25600,"oq":55335,"rt":10413,"ebeMixta":174596,"netos":41246,"etc":20789.6,"horas":9203619.8,"etcAsa":17758.3,"horasAsa":7593337.4,"prodEtc":-0.6673,"prodHora":1.3575,"remEtc":3.4298,"clu":4.1246},
  {"periodo":"2025T3","estado":"P","volumen":123.872,"pib":423569,"d1":205673,"d11":160357,"d12":45316,"a":2295,"be":28302,"f":13836,"servicios":161240,"gi":50638,"j":9395,"k":6116,"l":1968,"mn":26204,"oq":56208,"rt":10711,"ebeMixta":175362,"netos":42534,"etc":20972.2,"horas":9302210.1,"etcAsa":17908.2,"horasAsa":7686763.3,"prodEtc":-0.7916,"prodHora":-0.1363,"remEtc":3.81,"clu":4.6383},
  {"periodo":"2025T4","estado":"P","volumen":124.7757,"pib":435402,"d1":210789,"d11":164353,"d12":46436,"a":2326,"be":28223,"f":14241,"servicios":165999,"gi":51624,"j":9515,"k":6304,"l":1736,"mn":26702,"oq":59223,"rt":10895,"ebeMixta":179683,"netos":44930,"etc":21031.3,"horas":9381284.7,"etcAsa":18038.2,"horasAsa":7776361.8,"prodEtc":-0.2603,"prodHora":0.3875,"remEtc":4.5211,"clu":4.7939},
  {"periodo":"2026T1","estado":"P","volumen":125.5405,"pib":437789,"d1":212856,"d11":166273,"d12":46583,"a":2334,"be":28789,"f":14890,"servicios":166843,"gi":52033,"j":9534,"k":6336,"l":2061,"mn":27398,"oq":58383,"rt":11098,"ebeMixta":182658,"netos":42275,"etc":21185.5,"horas":9362831.4,"etcAsa":18166.3,"horasAsa":7754511.2,"prodEtc":-0.1582,"prodHora":0.5554,"remEtc":3.8754,"clu":4.04},
  {"periodo":"2026T2","estado":"P","volumen":126.3689,"pib":440992,"d1":216213,"d11":168842,"d12":47371,"a":2352,"be":29012,"f":15486,"servicios":169363,"gi":52972,"j":9723,"k":6372,"l":2056,"mn":27957,"oq":59232,"rt":11051,"ebeMixta":182162,"netos":42617,"etc":21268,"horas":9460919.8,"etcAsa":18288,"horasAsa":7878062.1,"prodEtc":0.2871,"prodHora":-0.1953,"remEtc":3.8778,"clu":3.5804},
  {"periodo":"2026T3","estado":"P","volumen":127.1709,"pib":448442,"d1":218704,"d11":170709,"d12":47995,"a":2313,"be":28687,"f":15272,"servicios":172432,"gi":54329,"j":9920,"k":6467,"l":2049,"mn":28480,"oq":59908,"rt":11279,"ebeMixta":185105,"netos":44633,"etc":21301.1,"horas":9509930.6,"etcAsa":18322.6,"horasAsa":7924577.4,"prodEtc":1.078,"prodHora":0.4207,"remEtc":3.9308,"clu":2.8224}
];

export const CNTR = [
  {"periodo":"2023T1","estado":"D","volumen":115.3239,"pib":368547,"d1":172616,"d11":133802,"d12":38814,"a":1827,"be":24203,"f":11277,"servicios":135309,"gi":41964,"j":8154,"k":5164,"l":1557,"mn":20709,"oq":48615,"rt":9146,"ebeMixta":160231,"netos":35700,"etc":19391.7,"horas":8790564.4,"etcAsa":16505.3,"horasAsa":7252114.8,"prodEtc":0.4747,"prodHora":0.4465,"remEtc":5.412,"clu":4.914},
  {"periodo":"2023T2","estado":"D","volumen":115.4664,"pib":369079,"d1":176054,"d11":136576,"d12":39478,"a":1901,"be":24259,"f":11568,"servicios":138326,"gi":42491,"j":8402,"k":5308,"l":1546,"mn":21502,"oq":49670,"rt":9407,"ebeMixta":156693,"netos":36332,"etc":19638.9,"horas":8765588.3,"etcAsa":16686,"horasAsa":7208687.9,"prodEtc":-1.4995,"prodHora":0.1966,"remEtc":5.1231,"clu":6.7235},
  {"periodo":"2023T3","estado":"D","volumen":116.4377,"pib":373605,"d1":179687,"d11":139344,"d12":40343,"a":1920,"be":24747,"f":11778,"servicios":141242,"gi":43940,"j":8488,"k":5378,"l":1524,"mn":21949,"oq":50315,"rt":9648,"ebeMixta":157645,"netos":36273,"etc":19828.1,"horas":8904115.2,"etcAsa":16857,"horasAsa":7337690.3,"prodEtc":-1.6317,"prodHora":-0.9002,"remEtc":4.555,"clu":6.2892},
  {"periodo":"2023T4","estado":"D","volumen":117.401,"pib":385046,"d1":183023,"d11":141952,"d12":41071,"a":2045,"be":25053,"f":12295,"servicios":143630,"gi":44088,"j":8749,"k":5468,"l":1490,"mn":22890,"oq":51188,"rt":9757,"ebeMixta":166209,"netos":35814,"etc":19955.3,"horas":8896766.6,"etcAsa":17001.7,"horasAsa":7317814.2,"prodEtc":-1.6993,"prodHora":-0.7957,"remEtc":4.1322,"clu":5.9324},
  {"periodo":"2024T1","estado":"P","volumen":118.9186,"pib":392280,"d1":186049,"d11":144311,"d12":41738,"a":1989,"be":25249,"f":12342,"servicios":146469,"gi":45409,"j":9002,"k":5575,"l":1469,"mn":23227,"oq":52053,"rt":9734,"ebeMixta":168607,"netos":37624,"etc":20077,"horas":8982893.1,"etcAsa":17144.8,"horasAsa":7401487.4,"prodEtc":-0.4026,"prodHora":0.9093,"remEtc":3.7618,"clu":4.1812},
  {"periodo":"2024T2","estado":"P","volumen":120.0331,"pib":396244,"d1":188749,"d11":146336,"d12":42413,"a":2079,"be":25755,"f":12614,"servicios":148301,"gi":45819,"j":8895,"k":5747,"l":1515,"mn":23684,"oq":52718,"rt":9923,"ebeMixta":169296,"netos":38199,"etc":20124.5,"horas":9090783.6,"etcAsa":17152.9,"horasAsa":7495123.3,"prodEtc":1.4466,"prodHora":0.2363,"remEtc":4.2926,"clu":2.8054},
  {"periodo":"2024T3","estado":"P","volumen":120.9721,"pib":401003,"d1":191991,"d11":148938,"d12":43053,"a":2117,"be":25994,"f":12716,"servicios":151164,"gi":46983,"j":9111,"k":5840,"l":1541,"mn":24168,"oq":53645,"rt":9876,"ebeMixta":169858,"netos":39154,"etc":20319.1,"horas":9072055.1,"etcAsa":17353.8,"horasAsa":7471903.2,"prodEtc":1.3838,"prodHora":1.9711,"remEtc":3.7887,"clu":2.3721},
  {"periodo":"2024T4","estado":"P","volumen":121.7661,"pib":409061,"d1":195512,"d11":151856,"d12":43656,"a":2046,"be":26400,"f":12898,"servicios":154168,"gi":48363,"j":9190,"k":5882,"l":1736,"mn":24401,"oq":54064,"rt":10532,"ebeMixta":173003,"netos":40546,"etc":20470.6,"horas":9190486.5,"etcAsa":17487.3,"horasAsa":7580905.5,"prodEtc":1.1073,"prodHora":0.4034,"remEtc":3.8574,"clu":2.72},
  {"periodo":"2025T1","estado":"P","volumen":122.3552,"pib":413086,"d1":198686,"d11":154597,"d12":44089,"a":2151,"be":26855,"f":13111,"servicios":156569,"gi":49476,"j":9336,"k":5939,"l":1821,"mn":25201,"oq":54536,"rt":10260,"ebeMixta":174073,"netos":40327,"etc":20615.3,"horas":9175954.3,"etcAsa":17614.1,"horasAsa":7568101.6,"prodEtc":0.2032,"prodHora":0.725,"remEtc":3.947,"clu":3.7362},
  {"periodo":"2025T2","estado":"P","volumen":123.1727,"pib":417955,"d1":202113,"d11":157396,"d12":44717,"a":2158,"be":27460,"f":13361,"servicios":159134,"gi":50448,"j":9430,"k":6000,"l":1908,"mn":25600,"oq":55335,"rt":10413,"ebeMixta":174596,"netos":41246,"etc":20789.6,"horas":9203619.8,"etcAsa":17758.3,"horasAsa":7593337.4,"prodEtc":-0.6673,"prodHora":1.3575,"remEtc":3.4298,"clu":4.1246},
  {"periodo":"2025T3","estado":"P","volumen":123.872,"pib":423569,"d1":205673,"d11":160357,"d12":45316,"a":2295,"be":28302,"f":13836,"servicios":161240,"gi":50638,"j":9395,"k":6116,"l":1968,"mn":26204,"oq":56208,"rt":10711,"ebeMixta":175362,"netos":42534,"etc":20972.2,"horas":9302210.1,"etcAsa":17908.2,"horasAsa":7686763.3,"prodEtc":-0.7916,"prodHora":-0.1363,"remEtc":3.81,"clu":4.6383},
  {"periodo":"2025T4","estado":"P","volumen":124.7757,"pib":435402,"d1":210789,"d11":164353,"d12":46436,"a":2326,"be":28223,"f":14241,"servicios":165999,"gi":51624,"j":9515,"k":6304,"l":1736,"mn":26702,"oq":59223,"rt":10895,"ebeMixta":179683,"netos":44930,"etc":21031.3,"horas":9381284.7,"etcAsa":18038.2,"horasAsa":7776361.8,"prodEtc":-0.2603,"prodHora":0.3875,"remEtc":4.5211,"clu":4.7939},
  {"periodo":"2026T1","estado":"P","volumen":125.5449,"pib":437807,"d1":212838,"d11":166231,"d12":46607,"a":2334,"be":28789,"f":14890,"servicios":166825,"gi":52038,"j":9527,"k":6361,"l":2060,"mn":27395,"oq":58346,"rt":11098,"ebeMixta":182714,"netos":42255,"etc":21185.5,"horas":9362831.4,"etcAsa":18166.3,"horasAsa":7754511.2,"prodEtc":-0.1547,"prodHora":0.5589,"remEtc":3.8666,"clu":4.0276},
  {"periodo":"2026T2","estado":"P","volumen":126.387,"pib":441233,"d1":216145,"d11":168751,"d12":47394,"a":2352,"be":29012,"f":15486,"servicios":169295,"gi":52991,"j":9707,"k":6393,"l":2054,"mn":27952,"oq":59147,"rt":11051,"ebeMixta":182240,"netos":42848,"etc":21268,"horas":9460919.8,"etcAsa":18288,"horasAsa":7878062.1,"prodEtc":0.3015,"prodHora":-0.181,"remEtc":3.8451,"clu":3.533},
  {"periodo":"2026T3","estado":"P","volumen":127.2724,"pib":449396,"d1":218481,"d11":170462,"d12":48019,"a":2311,"be":28801,"f":15161,"servicios":172208,"gi":54415,"j":9869,"k":6435,"l":2040,"mn":28454,"oq":59716,"rt":11279,"ebeMixta":186298,"netos":44617,"etc":21301.1,"horas":9509930.6,"etcAsa":18322.6,"horasAsa":7924577.4,"prodEtc":1.1586,"prodHora":0.5009,"remEtc":3.8248,"clu":2.6357}
];

export const PIB_EU = [
  {"codigo":"ES","pais":"España","periodo":"2025T4","t_oct":0.7,"t_dic":0.7,"a_oct":2.5,"a_dic":2.5},
  {"codigo":"ES","pais":"España","periodo":"2026T1","t_oct":0.6,"t_dic":0.6,"a_oct":2.6,"a_dic":2.6},
  {"codigo":"ES","pais":"España","periodo":"2026T2","t_oct":0.7,"t_dic":0.7,"a_oct":2.6,"a_dic":2.6},
  {"codigo":"ES","pais":"España","periodo":"2026T3","t_oct":0.6,"t_dic":0.6,"a_oct":2.7,"a_dic":2.7},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2025T4","t_oct":0.2,"t_dic":0.2,"a_oct":1.1,"a_dic":1.1},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026T1","t_oct":0,"t_dic":0,"a_oct":0.6,"a_dic":0.6},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026T2","t_oct":0.6,"t_dic":0.7,"a_oct":1.2,"a_dic":1.2},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026T3","t_oct":0.4,"t_dic":0.4,"a_oct":1.3,"a_dic":1.3},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2025T4","t_oct":0.3,"t_dic":0.3,"a_oct":1.3,"a_dic":1.3},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026T1","t_oct":0.1,"t_dic":0,"a_oct":0.9,"a_dic":0.9},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026T2","t_oct":0.7,"t_dic":0.7,"a_oct":1.4,"a_dic":1.4},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026T3","t_oct":0.5,"t_dic":0.5,"a_oct":1.5,"a_dic":1.5},
  {"codigo":"DE","pais":"Alemania","periodo":"2025T4","t_oct":0.3,"t_dic":0.3,"a_oct":0.3,"a_dic":0.3},
  {"codigo":"DE","pais":"Alemania","periodo":"2026T1","t_oct":0.4,"t_dic":0.4,"a_oct":0.6,"a_dic":0.6},
  {"codigo":"DE","pais":"Alemania","periodo":"2026T2","t_oct":0.3,"t_dic":0.3,"a_oct":1,"a_dic":1},
  {"codigo":"DE","pais":"Alemania","periodo":"2026T3","t_oct":0.2,"t_dic":0.1,"a_oct":1.2,"a_dic":1.1},
  {"codigo":"FR","pais":"Francia","periodo":"2025T4","t_oct":0.2,"t_dic":0.2,"a_oct":1.1,"a_dic":1.1},
  {"codigo":"FR","pais":"Francia","periodo":"2026T1","t_oct":-0.2,"t_dic":-0.2,"a_oct":0.8,"a_dic":0.7},
  {"codigo":"FR","pais":"Francia","periodo":"2026T2","t_oct":0,"t_dic":0,"a_oct":0.5,"a_dic":0.5},
  {"codigo":"FR","pais":"Francia","periodo":"2026T3","t_oct":-0.1,"t_dic":-0.2,"a_oct":-0.1,"a_dic":-0.2},
  {"codigo":"IT","pais":"Italia","periodo":"2025T4","t_oct":0.3,"t_dic":0.3,"a_oct":0.9,"a_dic":0.9},
  {"codigo":"IT","pais":"Italia","periodo":"2026T1","t_oct":0.3,"t_dic":0.3,"a_oct":0.9,"a_dic":0.9},
  {"codigo":"IT","pais":"Italia","periodo":"2026T2","t_oct":0.2,"t_dic":0.2,"a_oct":1,"a_dic":1.1},
  {"codigo":"IT","pais":"Italia","periodo":"2026T3","t_oct":0,"t_dic":0.1,"a_oct":0.8,"a_dic":0.9},
  {"codigo":"PT","pais":"Portugal","periodo":"2025T4","t_oct":1,"t_dic":1,"a_oct":1.9,"a_dic":1.9},
  {"codigo":"PT","pais":"Portugal","periodo":"2026T1","t_oct":0.2,"t_dic":0.2,"a_oct":2.4,"a_dic":2.4},
  {"codigo":"PT","pais":"Portugal","periodo":"2026T2","t_oct":0.9,"t_dic":0.9,"a_oct":2.6,"a_dic":2.6},
  {"codigo":"PT","pais":"Portugal","periodo":"2026T3","t_oct":0.2,"t_dic":0.3,"a_oct":2.4,"a_dic":2.4}
];

export const IPCA = [
  {"codigo":"ES","pais":"España","periodo":"2026-06","tasa":3.6},
  {"codigo":"ES","pais":"España","periodo":"2026-07","tasa":3.9},
  {"codigo":"ES","pais":"España","periodo":"2026-08","tasa":4.6},
  {"codigo":"ES","pais":"España","periodo":"2026-09","tasa":5},
  {"codigo":"ES","pais":"España","periodo":"2026-10","tasa":4.9},
  {"codigo":"ES","pais":"España","periodo":"2026-11","tasa":4.1},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026-06","tasa":2.8},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026-07","tasa":2.9},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026-08","tasa":3.2},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026-09","tasa":3.8},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026-10","tasa":4},
  {"codigo":"EA21","pais":"Zona euro","periodo":"2026-11","tasa":3.7},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026-06","tasa":2.9},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026-07","tasa":3},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026-08","tasa":3.2},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026-09","tasa":3.8},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026-10","tasa":4},
  {"codigo":"EU27","pais":"Unión Europea","periodo":"2026-11","tasa":3.7},
  {"codigo":"DE","pais":"Alemania","periodo":"2026-06","tasa":2.4},
  {"codigo":"DE","pais":"Alemania","periodo":"2026-07","tasa":2.8},
  {"codigo":"DE","pais":"Alemania","periodo":"2026-08","tasa":2.9},
  {"codigo":"DE","pais":"Alemania","periodo":"2026-09","tasa":3.3},
  {"codigo":"DE","pais":"Alemania","periodo":"2026-10","tasa":2.9},
  {"codigo":"DE","pais":"Alemania","periodo":"2026-11","tasa":2.7},
  {"codigo":"FR","pais":"Francia","periodo":"2026-06","tasa":2},
  {"codigo":"FR","pais":"Francia","periodo":"2026-07","tasa":2.4},
  {"codigo":"FR","pais":"Francia","periodo":"2026-08","tasa":2.6},
  {"codigo":"FR","pais":"Francia","periodo":"2026-09","tasa":3.4},
  {"codigo":"FR","pais":"Francia","periodo":"2026-10","tasa":3.7},
  {"codigo":"FR","pais":"Francia","periodo":"2026-11","tasa":3.1},
  {"codigo":"IT","pais":"Italia","periodo":"2026-06","tasa":3},
  {"codigo":"IT","pais":"Italia","periodo":"2026-07","tasa":2.9},
  {"codigo":"IT","pais":"Italia","periodo":"2026-08","tasa":3.2},
  {"codigo":"IT","pais":"Italia","periodo":"2026-09","tasa":4.2},
  {"codigo":"IT","pais":"Italia","periodo":"2026-10","tasa":5.6},
  {"codigo":"IT","pais":"Italia","periodo":"2026-11","tasa":5.6},
  {"codigo":"PT","pais":"Portugal","periodo":"2026-06","tasa":3.1},
  {"codigo":"PT","pais":"Portugal","periodo":"2026-07","tasa":3.1},
  {"codigo":"PT","pais":"Portugal","periodo":"2026-08","tasa":3.6},
  {"codigo":"PT","pais":"Portugal","periodo":"2026-09","tasa":3.6},
  {"codigo":"PT","pais":"Portugal","periodo":"2026-10","tasa":3.9},
  {"codigo":"PT","pais":"Portugal","periodo":"2026-11","tasa":3.4}
];

export const DEUDA = [
  {"sector":"Hogares e ISFLSH","jun25":718,"jun26":729,"ratio":41.9},
  {"sector":"Sociedades no financieras","jun25":1055,"jun26":1077,"ratio":61.9}
];

export const EURIBOR = [
  {"periodo":"2025-11","tipo":2.217},
  {"periodo":"2026-10","tipo":3.239},
  {"periodo":"2026-11","tipo":3.314}
];
