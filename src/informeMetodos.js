import {camposMesa} from "./disenoEstadistico.js";
import {opciones} from "./opcionesMetodos.js";
import {fmt} from "./practica.js";

const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const fila=(a,t="td")=>"<tr>"+a.map(x=>"<"+t+">"+esc(x)+"</"+t+">").join("")+"</tr>";
const cuadro=t=>"<table><caption>"+esc(t.titulo)+"</caption><thead>"+fila(t.cab,"th")+"</thead><tbody>"+t.filas.map(f=>fila(f)).join("")+"</tbody></table>";
const parrafos=a=>a.map(x=>"<p>"+esc(x)+"</p>").join("");
export function informe(id,config,r,notas){
  const c=opciones[id];
  const max=Math.max(r.escalaBarras||0,...r.barras.map(b=>b[1]),1e-10);
  return `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.titulo)}</title><style>
body{max-width:970px;margin:3em auto;padding:0 1em;color:#173b35;font:16px/1.5 system-ui}
h1,h2{font-family:Georgia,serif}table{width:100%;margin:1em 0;border-collapse:collapse;font-size:85%}
td,th{padding:.35em;border-bottom:1px solid #ccc;text-align:right}td:first-child,th:first-child,caption{text-align:left}
caption{font-weight:bold}aside{padding:1em;border-left:3px solid #b47529}p{white-space:pre-wrap;overflow-wrap:anywhere}
i{display:inline-block;border-bottom:10px solid #206859}tr,aside{break-inside:avoid}h2,caption{break-after:avoid}
@media print{body{font-size:10pt;margin:0}table{font-size:8pt}}@media screen{section{overflow:auto}}</style>
<body><header>Máster e investigación · ${esc(c.tipo)}</header><h1>${esc(c.titulo)}</h1>
${parrafos([r.fuente,r.contexto,(id==="mesa"?camposMesa(config):c.campos).map(([t,o],i)=>t+" · "+o[config[i]]).join("\n")])}
<h2>${esc(r.leyenda)}</h2>
${r.barras.map(([t,x])=>'<div>'+esc(t)+' · '+fmt(x,r.decimalesBarras??3)+' '+esc(r.unidad)+'<br><i style="width:'+100*x/max+'%"></i></div>').join("")}
${parrafos([r.lectura,...r.cifras.map(v=>v.join(" · "))])}
<section>${r.tablas.map(cuadro).join("")}</section>
<h2>${esc(r.detalle)}</h2>${parrafos(r.explicacion)}
${r.tablaMapa?"<section>"+cuadro(r.tablaMapa)+"</section>":""}
${r.tituloEjemplo?"<h3>"+esc(r.tituloEjemplo)+"</h3>"+parrafos([r.ejemplo]):""}
<aside>${esc(r.limite)}</aside>
<h2>Metodología</h2>${parrafos(r.metodo)}
${notas.map((s,i)=>s.trim()?"<h2>"+["Hipótesis","Conclusión","Sensibilidad"][i]+"</h2>"+parrafos([s]):"").join("")}
<h2>Fuentes</h2>${r.links.map(([t,u])=>'<p><a href="'+esc(u)+'">'+esc(t)+'</a></p>').join("")}
<h2>Anexo numérico</h2><section>${r.datos.map(cuadro).join("")}</section></body></html>`;
}
