import {mandatos,cierres} from "./mandatos.js";
import {textoCSV} from "./csv.js";

const py={
 bce:`p,b,u,r = estado
        d,s = noticias[j]
        i = 1+2*o
        x = .6*b-.45*(i-3)+d
        paro = u-.35*x
        pi = 2+.7*(p-2)+.32*b+s
        estado = [pi,x,paro,i]
        coste = [8*(pi-2)**2,6*x*x+4*max(0,paro-7),.9*(i-r)**2]`,
 airef:`a,g,s,_ = estado
        x,i = noticias[j]
        b = o-1
        f = 1.5+.3*(g-1.5)-.6*b
        y = f+x
        d = a*(100+i)/(100+y)/1.02-b
        estado = [d,y,b,f]
        coste = [3*abs(y-f),4*max(0,d-102),9*abs(b-s)+18*max(0,-y)]`,
 cnmc:`_,h,s,v = estado
        x,y,a,b,_ = noticias[j]
        k = h+2*a*b*[0,.35,1][o]+x
        e = y*[0,.7,1][o]
        w = v/2+int(o==1)
        p = 100+(k-1600)/150-s-e
        estado = [p,k,s+e,w]
        coste = [9*max(0,p-100),12*(y-e),6*w]`,
 supervision:`_,k,c,w = estado
        d,l = noticias[j]
        venta = 8*(o==1)
        emision = 3*(o==2)
        t = c+emision+.95*venta-d
        f = max(0,-t)/.8
        capital = k+emision-.05*venta-.2*f-l
        apr = w-venta-f+l
        ratio = 100*capital/apr
        estado = [ratio,capital,max(0,t),apr]
        coste = [12*max(0,10-ratio),3*max(0,5-max(0,t))+5*f,[0,8,19][o]]`,
 direccion:`_,c,d,k,a = estado
        i = 6*(o==1)
        v = min(3,max(c-4,0)) if o==2 else 0
        t = c+noticias[j][0]+.2*k-.03*d-i-v
        b = max(-d if o==0 else 0,4-t)
        valor = (t+b)-(d+b)+.75*(k+i)+a+v
        estado = [valor,t+b,d+b,k+i,a+v]
        coste = [4*max(0,6+2*(j+1)-valor),7*max(0,d+b-10),3*max(0,j+1-a-v)]`,
 fondo:`a,p,m,d,c = estado
        w = [.2,.5,.9][o]
        f = .002*a*abs(w-p/100)
        tramo = noticias[j*10:j*10+11]
        efectivo = (a-f)*(1-w)
        acciones = (a-f)*w/tramo[0][1]
        for sesion,precio in tramo:
            v = efectivo+acciones*precio
            m = max(m,v)
            d = max(d,100*(1-v/m))
        estado = [v,100*acciones*precio/v,m,d,c+f]
        coste = [3*max(0,102-v),7*max(0,d-5),40*f]`
};

const R={
 bce:`i <- 1+2*o
    x <- .6*z[2]-.45*(i-3)+noticias[j,1]
    paro <- z[3]-.35*x
    infl <- 2+.7*(z[1]-2)+.32*z[2]+noticias[j,2]
    coste <- c(8*(infl-2)^2,6*x^2+4*max(0,paro-7),.9*(i-z[4])^2)
    z <- c(infl,x,paro,i)`,
 airef:`b <- o-1
    f <- 1.5+.3*(z[2]-1.5)-.6*b
    y <- f+noticias[j,1]
    d <- z[1]*(100+noticias[j,2])/(100+y)/1.02-b
    coste <- c(3*abs(y-f),4*max(0,d-102),9*abs(b-z[3])+18*max(0,-y))
    z <- c(d,y,b,f)`,
 cnmc:`q <- noticias[j,]
    h <- z[2]+2*q[3]*q[4]*c(0,.35,1)[o+1]+q[1]
    e <- q[2]*c(0,.7,1)[o+1]
    w <- z[4]/2+(o==1)
    p <- 100+(h-1600)/150-z[3]-e
    coste <- c(9*max(0,p-100),12*(q[2]-e),6*w)
    z <- c(p,h,z[3]+e,w)`,
 supervision:`venta <- 8*(o==1)
    emision <- 3*(o==2)
    t <- z[3]+emision+.95*venta-noticias[j,1]
    f <- max(0,-t)/.8
    capital <- z[2]+emision-.05*venta-.2*f-noticias[j,2]
    apr <- z[4]-venta-f+noticias[j,2]
    ratio <- 100*capital/apr
    coste <- c(12*max(0,10-ratio),3*max(0,5-max(0,t))+5*f,c(0,8,19)[o+1])
    z <- c(ratio,capital,max(0,t),apr)`,
 direccion:`i <- 6*(o==1)
    v <- (o==2)*min(3,max(0,z[2]-4))
    t <- z[2]+noticias[j,1]+.2*z[4]-.03*z[3]-i-v
    b <- max(-z[3]*(o==0),4-t)
    valor <- (t+b)-(z[3]+b)+.75*(z[4]+i)+z[5]+v
    coste <- c(4*max(0,6+2*j-valor),7*max(0,z[3]+b-10),3*max(0,j-z[5]-v))
    z <- c(valor,t+b,z[3]+b,z[4]+i,z[5]+v)`,
 fondo:`w <- c(.2,.5,.9)[o+1]
    f <- .002*z[1]*abs(w-z[2]/100)
    tramo <- noticias[(10*(j-1)+1):(10*j+1),2]
    serie <- (z[1]-f)*(1-w+w*tramo/tramo[1])
    picos <- cummax(c(z[3],serie))[-1]
    d <- max(z[4],100*(1-serie/picos))
    v <- tail(serie,1)
    coste <- c(3*max(0,102-v),7*max(0,d-5),40*f)
    z <- c(v,100*(z[1]-f)*w*tail(tramo,1)/tramo[1]/v,max(picos),d,z[5]+f)`
};

export function replicaMandato(id,cadena){
 if(!Object.hasOwn(mandatos,id)||typeof cadena!=="string"||!/^[012]{5}$/.test(cadena))throw Error("Faltan decisiones");
 const c=mandatos[id],datos=id==="fondo"?cierres:c.choques.map((x,j)=>[...x,...(c.anuncios?.[j]||[])]);
 const columnas=id==="fondo"?["Sesión","DAX"]:[...c.impactos,...(c.anuncios?["Cuota A (%)","Cuota B (%)","Ahorro anunciado (pp)"]:[])];
 const cab=`# ${c.rol} · ${c.titulo}
# ${id==="fondo"?"DAX · R datasets EuStockMarkets, sesiones 1810–1860, cartera ficticia":"Escenario ficticio"}
# Opciones 0, 1 y 2 · ${c.opciones.join(" / ")}
# Datos · ${columnas.join(" / ")}
# Salida · ${[...c.nombres,...c.riesgos,"Puntuación hasta la ronda"].join(" / ")}`;
 return {
  csv:textoCSV([columnas,...datos]),
  py:`${cab}
noticias = ${JSON.stringify(datos)}
def evaluar(decisiones):
    assert len(decisiones)==5 and all(o in (0,1,2) for o in decisiones)
    estado = ${JSON.stringify(c.inicio)}
    total = 0
    for j,o in enumerate(decisiones):
        ${py[id]}
        total += sum(coste)
        print(*estado,*coste,100/(1+total/(j+1)/50))

evaluar([${[...cadena]}])
`,
  R:`${cab}
options(digits=15)
noticias <- matrix(c(${datos.flat()}),ncol=${columnas.length},byrow=TRUE)
evaluar <- function(decisiones){
  stopifnot(length(decisiones)==5,all(decisiones %in% 0:2))
  z <- c(${c.inicio})
  total <- 0
  for(j in seq_along(decisiones)){
    o <- decisiones[j]
    ${R[id]}
    total <- total+sum(coste)
    cat(z,coste,100/(1+total/j/50),"\\n")
  }
}
evaluar(c(${[...cadena]}))
`
 };
}
