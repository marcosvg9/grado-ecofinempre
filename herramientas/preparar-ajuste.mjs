// Uso desde la raíz con Java 17+ y el JAR indicado en README.md.
import {readFileSync,writeFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
const jar=process.argv[2],csv="practicas/datos/Horas-CNTR7857.csv";
assert.equal(createHash("sha256").update(readFileSync(jar)).digest("hex"),"2c10722b5d0a0126cfd4b539d7a50e6cd500e715929b78d7034d153cf90270e9");
const bruta=readFileSync(csv,"utf8").trim().split(/\r?\n/).slice(1).map((l,i)=>{
  const [t,x]=l.split(",");
  assert.equal(t,2002+Math.floor(i/4)+"T"+(1+i%4));
  assert.ok(+x>0);
  return +x;
});
assert.equal(bruta.length,99);
const ajustes=execFileSync("java",["-cp",jar,"herramientas/AjusteCNTR.java",csv],{encoding:"utf8"})
  .trim().split(/\r?\n/).slice(1).map((l,i)=>{
    const [modo,n,a,...y]=l.split(",");
    assert.equal(+modo,Math.floor(i/27));
    assert.equal(+n,73+i%27);
    assert.ok(y.length===6&&y.every(x=>Number(x)>0));
    return [a,...y.map(Number)];
  });
assert.equal(ajustes.length,162);
writeFileSync("src/datos/ajustes.js",`// Generado con herramientas/preparar-ajuste.mjs. Últimos seis niveles por corte.
export const bruta=${JSON.stringify(bruta)};
export const ajustes=[
${ajustes.map(f=>JSON.stringify(f)).join(",\n")}
];
`);

// El segundo pase usa la misma especificación y entrega los residuos y la SA completa.
const diagnosticos=execFileSync("java",["-cp",jar,"herramientas/AjusteCNTR.java",csv,"diagnostico"],{encoding:"utf8"})
  .trim().split(/\r?\n/).map((l,i)=>{
    const [modo,n,residuos,sa]=JSON.parse(l);
    assert.equal(modo,Math.floor(i/27));
    assert.equal(n,73+i%27);
    assert.equal(residuos.length,n-5);
    assert.equal(sa.length,n);
    assert.ok(sa.every(x=>Number.isFinite(x)&&x>0)&&residuos.every(Number.isFinite));
    assert.ok(sa.slice(-6).every((x,j)=>Math.abs(x-ajustes[i][j+1])<5.1e-7));
    // Reutilizar el redondeo de Java en los seis niveles compartidos.
    return [residuos.map(x=>+x.toPrecision(10)),sa.slice(0,-6).map(x=>+x.toFixed(6)).concat(ajustes[i].slice(1))];
  });
assert.equal(diagnosticos.length,162);
writeFileSync("src/datos/diagnosticosCNTR.js","// JDemetra+ 2.2.6. Residuos del preajuste y horas ajustadas por cierre.\nexport default [\n"+diagnosticos.map(v=>JSON.stringify(v)).join(",\n")+"\n];\n");
