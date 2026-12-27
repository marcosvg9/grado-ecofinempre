import {unidad} from "../../avanzado/unidad.js";
import {ampliarEmpresa} from "../../avanzado/empresaPublico.js";

export default ampliarEmpresa(unidad("18.10",{
  titulo:"Elección pública, votante mediano y teorema de Arrow",
  requiere:"1.10 Economía normativa y positiva · 18.01 Presupuesto público",
  nucleo:"La misma población puede elegir programas diferentes según el orden de votación. Antes de interpretar un presupuesto como voluntad colectiva conviene reconstruir las alternativas y las reglas.",
  texto:[
    "**Intereses e instituciones.** La elección pública aplica incentivos y restricciones al comportamiento de votantes, representantes y administraciones. Beneficios concentrados y costes dispersos pueden incentivar la organización de un grupo aunque el proyecto tenga bajo rendimiento social. Una predicción sobre quién gana una votación es distinta de un juicio sobre bienestar.",
    "**Votante mediano.** Ordena las alternativas sobre una dimensión y exige que cada persona tenga un máximo y prefiera cada vez menos al alejarse de él por cada lado. Con número impar de votantes de igual peso y preferencias estrictas de pico único, la mediana de los ideales vence por mayoría a cualquier alternativa distinta disponible si la propia mediana está en el menú.",
    "**Demostración.** Frente a una propuesta menor que la mediana, al menos la mitad más uno tiene su ideal en la mediana o a la derecha y prefiere la mediana. Frente a una mayor, razona con la coalición de la izquierda. La conclusión no exige que las distancias sean cardinalmente comparables. Con un número par pueden aparecer empates.",
    "**Arrow.** Para al menos tres alternativas y un electorado finito de al menos dos personas, se busca una regla que transforme cualquier perfil de órdenes individuales en un orden social completo y transitivo. Si respeta las preferencias estrictas unánimes y la relación social de cada par depende solo de las ordenaciones individuales de ese par, alguna persona resulta dictadora. Exigir además ausencia de dictador hace incompatibles las condiciones.",
    "**Qué permite el resultado.** Restringir el dominio a perfiles de pico único evita la hipótesis de dominio universal. Otra salida consiste en usar información adicional sobre intensidad y aceptar comparaciones interpersonales justificadas. Una mayoría cíclica ilustra una dificultad de una regla concreta. La demostración del teorema abarca todas las reglas bajo sus condiciones."
  ],
  caso:"Tres programas incompatibles",
  pasos:[
    ["Construye el perfil","Tres grupos iguales ordenan centros de salud (A), transporte (B) y vivienda (C). El primero prefiere A a B y B a C. El segundo ordena B, C, A. El tercero ordena C, A, B."],
    ["Cuenta los pares","A gana a B por los grupos primero y tercero. B gana a C por primero y segundo. C gana a A por segundo y tercero. Cada mayoría es de dos a uno. Ningún programa vence a todos."],
    ["Cambia la agenda","Con voto sincero por eliminación, empezar con A contra B deja a A frente a C y gana C. Empezar con B contra C deja a B frente a A y gana A. Un votante estratégico podría anticipar la final."]],
  errores:[["Sustituir la mediana por la media","La mayoría cuenta votos. Los valores extremos alteran la media aunque no cambien los órdenes relevantes."],["Afirmar que Arrow impide tomar decisiones","Se puede elegir. La incompatibilidad concierne a un conjunto preciso de propiedades de agregación."]],
  puente:"Una preferencia por mayor gasto no determina la producción pública ni el déficit. En 18.09 revisa el paso a operaciones devengadas y en 13.02 distingue producción no de mercado de transferencias.",
  preguntas:[
    ["¿Qué es un ganador de Condorcet?","Una alternativa que vence a cada rival en una votación bilateral por mayoría."],
    ["¿Qué exige la independencia de alternativas irrelevantes en Arrow?","Si todos mantienen su orden relativo entre A y B, el orden social entre ambas debe mantenerse."],
    ["¿Qué mecanismo explica el efecto de agenda del ejemplo?","La relación mayoritaria es cíclica y el primer emparejamiento determina qué alternativa queda eliminada."],
    ["¿Qué falla si se elige a la vez volumen de gasto y reparto territorial?","Puede faltar un eje común que ordene las alternativas con preferencias de pico único."]],
  test:[
    ["Tres ideales de gasto son 20, 40 y 90. Con pico único, ¿cuál gana por pares?",0,["40","Es la mediana."],["50","Es la media."],["90","Solo un ideal está en el extremo alto."],["20","Dos votantes prefieren 40 a 20."]],
    ["En el ciclo del ejemplo, ¿qué programa gana si se vota primero B frente a C?",2,["B","Gana la primera ronda."],["C","Queda eliminado al principio."],["A","Vence a B en la final."],["Empatan los tres","Cada par tiene una mayoría."]],
    ["¿Qué condición se relaja al admitir solo preferencias de pico único?",3,["Pareto","La unanimidad puede respetarse."],["Ausencia de dictador","Nadie recibe poder permanente."],["Transitividad social","Se busca recuperarla."],["Dominio universal","Se excluyen perfiles."]],
    ["¿Qué requisito impide que una sola persona determine siempre el orden social según sus preferencias estrictas?",1,["Completitud","Exige comparar alternativas."],["No dictadura","Excluye ese poder individual."],["Unanimidad","Se refiere a acuerdos de todos."],["Transitividad","Exige coherencia entre pares."]]],
  fuentes:[
    ["Stanford Encyclopedia of Philosophy · Social Choice Theory","https://plato.stanford.edu/entries/social-choice/","Mayoría y dominios restringidos."],
    ["Stanford Encyclopedia of Philosophy · Arrow’s Theorem","https://plato.stanford.edu/entries/arrows-theorem/","Hipótesis, independencia y dictadura."]]
}));
