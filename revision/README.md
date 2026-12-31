# Revisión académica del grado

El registro recoge una comprobación concreta por ficha y las correcciones o limitaciones relevantes. Cada documento incluye las referencias utilizadas para contrastar su materia.

| Bloques | Contenido | Fichas |
|---|---|---:|
| 1–4 y 11 | [Fundamentos, economía, métodos cuantitativos e historia](fundamentos.md) | 69 |
| 5–9 | [Contabilidad, finanzas, mercados y empresa](empresa.md) | 66 |
| 10, 15, 16 y 19 | [Economía española, estadística e integridad de datos](estadistica.md) | 40 |
| 12–14 y 17 | [Cuentas nacionales, derecho y fiscalidad](normativa.md) | 42 |
| 18 | [Presupuestos y financiación pública](presupuestos.md) | 10 |
| 20–31 | [Especialización aplicada](ampliacion.md) | 116 |
| | **Total** | **343** |

La [auditoría pedagógica](pedagogia.md) detalla por ficha los requisitos, las preguntas, los casos de cálculo, las fuentes y los retos con solución. Se actualiza al regenerar los índices.

## Cómo interpretar las comprobaciones

Para estudiar un caso numérico, identifica primero los supuestos, las unidades y el periodo. Los ejemplos didácticos pueden utilizar tarifas simplificadas o series simuladas. Para reproducir un dato oficial, usa la fuente y la edición indicadas en la ficha. Las normas y las series estadísticas pueden cambiar.

La revisión abarca explicaciones, ejemplos y respuestas. El registro permite localizar qué se ha comprobado en cada ficha. No implica una verificación independiente de cada afirmación bibliográfica ni una certificación de vigencia normativa.

## Cómo repetir los controles

Ejecuta `npm run indices`, `npm run check` y `npm test` desde la raíz. Las pruebas comparan los códigos del registro con los del temario y cada pregunta de test con el banco de exámenes. También recalculan ejemplos de desigualdad, comercio, capital bancario, convergencia, ajuste estacional y previsión. La compilación de la web se obtiene con `npm run build`.
