"""Extrae las tablas públicas de cada edición. Uso desde la raíz con Python 3 y openpyxl."""
from datetime import date
from pathlib import Path
import hashlib, html, json, re, subprocess, sys
from urllib.request import urlopen
import openpyxl

carpeta = Path(sys.argv[1])
carpeta.mkdir(parents=True, exist_ok=True)
meses = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()
notas = json.loads(subprocess.check_output(["node", "--input-type=module", "-e",
    'import {archivo,fuentes} from "./src/avanzado/mesaPIB.js";console.log(JSON.stringify(archivo.map(f=>[f,...fuentes(f).slice(2)])))']))

def recurso(url):
    p = carpeta / url.split("/")[-1]
    if not p.exists():
        with urlopen(url, timeout=40) as respuesta:
            p.write_bytes(respuesta.read())
    return p

def extraer(f, url, avance):
    fecha = f["fechaAvance" if avance else "fechaPosterior"]
    pagina = recurso(url).read_text()
    assert fecha in pagina
    ruta = re.search(r'href="(/prensa/anexo_tablas/es/\w+.xlsx)"', pagina)[1]
    assert ruta.split("/")[-1] == url.split("/")[-1].replace(".htm", ".xlsx")
    fichero = recurso("https://www.ine.es"+ruta)
    libro = openpyxl.load_workbook(fichero, data_only=True)
    texto = html.unescape(re.sub("<[^>]+>", "", pagina))
    frase = next(l for l in texto.splitlines() if "remuneración de los asalariados" in l.lower())
    rentas = [float(z.replace(",", ".")) for z in re.findall(r"(-?\d+,\d+)%", frase)[:3]]
    tablas = [(1, 11, "Producto interior bruto"), (5, 11, "Horas"), (5, 12, "Puestos"),
              (3, 12, "Remuneración"), (5, 14, "Productividad por hora"), (1, 22, "Demanda nacional"),
              (2, 11, "Producto interior bruto"), (6, 11, "Horas"), (6, 12, "Puestos"),
              (4, 12, "Remuneración"), (6, 14, "Productividad por hora")]
    datos = {}
    dia = date.fromisoformat(fecha)
    for i, (n, fila, nombre) in enumerate(tablas):
        s = libro["Tabla "+str(n)]
        assert s["A2"].value.strip() == f"{dia.day} de {meses[dia.month-1]} de {dia.year}"
        assert ("interanual" if n%2==0 else "intertrimestral") in s["A8"].value.lower()
        assert s.cell(fila,1).value.strip().startswith(nombre)
        for j in range(3,s.max_column+1,2):
            q = s.cell(10,j).value
            if not q: continue
            if s.cell(9,j).value: anio = int(s.cell(9,j).value)
            t = str(anio)+"T"+str(["Tr. I","Tr. II","Tr. III","Tr. IV"].index(q.strip())+1)
            valor = s.cell(fila,j).value
            assert isinstance(valor,(float,int)) and round(valor,1)==valor,(fecha,t,fila,valor)
            vs = datos.setdefault(t,[])
            assert len(vs)==i
            vs.append(valor)
    t = f["periodo"]
    assert max(datos)==t and all(len(v)==11 for v in datos.values())
    u=datos[t]
    assert [u[0],u[1],u[5]]==[f["avance" if avance else "posterior"],f["h1" if avance else "h2"],f["n1" if avance else "n2"]], (t,u[:6])
    assert len(rentas)==3 and rentas[0]==u[9] and abs(100*((1+rentas[1]/100)*(1+rentas[2]/100)-1)-u[9])<0.17
    return dict(fecha=fecha, objetivo=t, anexo="https://www.ine.es"+ruta,
                sha256=hashlib.sha256(fichero.read_bytes()).hexdigest(), asal=rentas[1], media=rentas[2], datos=datos)

ediciones=[extraer(f,u,i==0) for f,a,b in notas for i,u in enumerate([a,b])]
Path("src/datos/anexosCNTR.js").write_text("// Generado con herramientas/anexos-cntr.py\nexport default [\n"+
    ",\n".join(json.dumps(e,ensure_ascii=False,separators=(",",":")) for e in ediciones)+"\n];\n")
print(len(ediciones),"publicaciones y",sum(len(e["datos"]) for e in ediciones),"trimestres por edición acumulados")
