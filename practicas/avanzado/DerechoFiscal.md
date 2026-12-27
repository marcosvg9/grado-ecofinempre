# Seminarios de Derecho de la empresa y Fiscalidad española

Cada ficha tiene tres casos. Resuelve primero los dos campos, abre la solución y compara el dictamen con el que aparece al mover el control. La variación es una sensibilidad respecto al valor inicial de la primera variable. En recuentos puede producir valores teóricos fraccionarios. Las filas descargables conservan los datos de partida. Ejecuta cada archivo con Python 3 o R base. Las columnas a y b siguen el orden de los campos. Conserva toda la precisión hasta la respuesta final.

## Qué se observa y qué se simula

Se identifican los ejercicios históricos para evitar trasladar sus tipos a otras fechas. Cada ficha enlaza la norma y, en su caso, la publicación de origen. Los balances individuales, los contratos, las operaciones y las circunstancias de los contribuyentes son hipotéticos. Para aplicar las reglas a un expediente real hay que comprobar la redacción vigente en la fecha del hecho, su ámbito territorial y las excepciones aplicables.

| Ficha | Fuente y supuesto | Comprobación |
|---|---|---|
| 14.01 | [INE, Sociedades Mercantiles 2024](https://www.ine.es/dyngs/Prensa/es/SM1224.htm), avance anual. Código de Comercio, art. 21 | Cataluña presenta el mayor saldo de las tres. Una tasa de supervivencia exigiría cohortes. |
| 14.02 | La misma publicación aporta 48.163 € por sociedad creada. LSC, arts. 4, 78 y 79 | Con una oferta de 11.837 € se cubren 60.000 €. Desembolso mínimo de 15.000 € distribuido por acción. |
| 14.03 | LSC, art. 4.1. Reserva previa de 100 € | La dotación mínima del caso es 600 €. La reserva no reduce la responsabilidad especial en liquidación. |
| 14.04 | [Inditex, balance consolidado de 2024](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B97b08ff7-fe8c-4419-8726-52d3d715e7ea%7D#page=11). LSC, art. 160.f | Se toma la escala del activo para construir otro balance. 8.678,5 M€ iguala la cuarta parte. |
| 14.05 | LSC, arts. 363, 365 y 367. Sin insolvencia ni excepciones | El aumento de capital a nominal cambia simultáneamente el patrimonio y el umbral. |
| 14.06 | LSC, art. 263.2. Dos cierres idénticos y sociedad antes exenta | La igualdad cuenta como cumplimiento en cada uno de los tres límites. |
| 14.07 | [Resolución del primer semestre de 2025](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-27618) y Ley 3/2004, arts. 7 y 8 | Interés del 11,15 % anual y 40 € por la única operación del caso. |
| 14.08 | [INE, EAES 2024](https://www.ine.es/dyngs/Prensa/es/EAES2024.htm). ET, arts. 53 y 56 | Con ocho años, 160 y 264 días. El salario es la única variable observada. |
| 14.09 | Texto refundido de la Ley Concursal, arts. 433 y 434 | El proveedor cobra como máximo 18.000 € aunque sobre dinero. |
| 14.10 | Ley 15/2007, art. 8.1.b | El caso de 190 y 58 M€ supera el límite global, pero falla el individual. |
| 17.01 | LGT, art. 27. Meses completos de retraso | Para once meses el recargo del 12 % se reduce al 9 % si se cumplen las condiciones. |
| 17.02 | EAES 2024 y Ley del IRPF, art. 19 | Se descuentan 1.800 € ficticios y 2.000 € de gasto general. |
| 17.03 | Ley del IRPF, arts. 57 y 63. Territorio común, escala estatal 2024 | Para la media total, la base es 25.740,26 €. Restar el mínimo de la base infravalora la cuota en 304,96 €. |
| 17.04 | Ley del IS, art. 16. Ejercicio completo sin arrastres | El límite del caso es el mayor entre el 30 % y un millón de euros. |
| 17.05 | Ley del IVA, arts. 75 y 90 | El anticipo cambia el reparto entre periodos sin cambiar la cuota total. |
| 17.06 | Ley del IVA, art. 104 | Con 37.000 € sin derecho, pasar de 63.000 a 63.001 € con derecho aumenta en 84 € la cuota deducible. |
| 17.07 | Inditex, pagos de mayo y noviembre de 2025. IRNR, art. 25.1.f | 1,68 € brutos por acción. El 15 % de convenio se usa solo como hipótesis. |
| 17.08 | Ley 38/1992, arts. 38 y 39 | 1.000 litros al 40 % y 1.600 al 25 % producen la misma base de 4 hl. |
| 17.09 | [Madrid, Ranking tributario de 2024](https://agenciatributaria.madrid.es/FWProjects/contribuyente/contenidos/06InfoDocu/10MasInformacion/Ranking/RANKING2024.pdf#page=119). Haciendas Locales, arts. 71 y 72 | 0,442 % equivale a 44,2 puntos básicos. Para compensar una subida del 20 % harían falta 36,83 pb. |
| 17.10 | Ley 7/2024. Cálculo jurisdiccional simplificado | Con un 12 % efectivo y 9 M€ de beneficio excedentario, el complemento bruto asciende a 270.000 €. |

## Reproducción

Ejecuta `npm run build` para regenerar índices, validar las fichas y comprobar los casos frontera. Con Rscript y Python 3 disponibles, `npm run contrastar` ejecuta los programas descargables y compara cada resultado con la aplicación.
