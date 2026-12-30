import {programa} from "./avanzado/programa.js";
import {datosCSV,periodos} from "./benchmarking.js";
import {ramas} from "./datos/jerarquiaCNTR.js";

export function replicaBenchmark(r){
  const {rho,peso,rama,delta,modo}=r.c;
  const campos=ramas.flatMap(j=>periodos.map(t=>j+"_"+t));
  const cab=["Denton","CL"].flatMap(m=>["anual","prorrateo","total","conjunto","revision"].flatMap(k=>campos.map(s=>m+"_"+k+"_"+s)));
  return programa("CNTR 2023-25, D.1 en M€. Controles del escenario. Observada solo para evaluación.",datosCSV(r),
    [...cab,...ramas.map(j=>"beta_"+j)].join(" "),
`filas = list(datos)
x = [float(f[2])/1e6 for f in filas]
anual = [float(f[3])/1e4 for f in filas if f[3]]
total = [float(f[4])/1e4 for f in filas[:12]]
serv = [float(f[5])/1e4 for f in filas[:12]]
fija = {i:float(f[6])/1e4 for i,f in enumerate(filas) if f[6]}
rho, peso, rama = ${rho}, ${peso}, ${rama}
choque = [0.]*12
choque[9], choque[11] = ${delta}/1e4, -${delta}/1e4
base_t = [v-h*${+(modo!==2)} for v,h in zip(total,choque)]
base_s = [v-h*${+(modo===1||modo===2)} for v,h in zip(serv,choque)]

def resolver(A):
    for i in range(len(A)):
        p = max(range(i,len(A)),key=lambda j:abs(A[j][i]))
        A[i],A[p] = A[p],A[i]
        if abs(A[i][i]) < 1e-12:
            raise ValueError("Sistema singular")
        A[i] = [v/A[i][i] for v in A[i]]
        for j in range(len(A)):
            if i!=j and A[j][i]:
                A[j] = [a-A[j][i]*b for a,b in zip(A[j],A[i])]
    return [f[-1] for f in A]

def ajustar(cl,nivel,T,S):
    # Bloques por rama. Cocientes en Denton, niveles y pendientes en Chow-Lin.
    n = 130 if cl else 120
    eq = [(range(4*k,4*k+4),v) for k,v in enumerate(anual)]
    for inicio,meta in [(0,T),(36,S)][:nivel]:
        for a in range(3):
            assert abs(sum(meta[a*4:a*4+4])-sum(anual[inicio//4+a::3])) < 1e-9
        eq += [(range(inicio+t,120,12),v) for t,v in enumerate(meta) if t%4!=3]
    eq += [([i],v) for i,v in fija.items()]
    m = n+len(eq)
    A = [[0.]*(m+1) for _ in range(m)]
    f = [1.]*120 if cl else x
    for i in range(120):
        j,t = divmod(i,12)
        if not t and not cl:
            continue
        d = {i:1}
        if t:
            d[i-1] = -rho if cl else -1
        if cl:
            d[120+j] = -x[i]+(rho*x[i-1] if t else 0)
        w = (peso if j==rama else 1)*(1 if t else 1-rho*rho)
        for a,u in d.items():
            for b,v in d.items():
                A[a][b] += w*u*v
    for k,(ids,v) in enumerate(eq,n):
        for i in ids:
            A[k][i] = A[i][k] = f[i]
        A[k][-1] = v
    z = resolver(A)
    return [a*b*1e4 for a,b in zip(z,f)], [a*10 for a in z[120:n]]

def prorratear(y):
    res = y.copy()
    for t in range(12):
        for grupo,meta in [(range(t,36,12),total[t]-serv[t]),(range(36+t,120,12),serv[t])]:
            ids = [i for i in grupo if i not in fija]
            libre = meta-sum(fija.get(i,0) for i in grupo)
            for i in ids:
                res[i] = y[i]*libre*1e4/sum(y[k] for k in ids)
    return res

salida = []
for cl in (False,True):
    a,b,c = [ajustar(cl,k,total,serv)[0] for k in range(3)]
    previo = ajustar(cl,2,base_t,base_s)[0]
    salida.extend(a+prorratear(a)+b+c+[v-u for v,u in zip(c,previo)])
print(*salida,*ajustar(True,2,total,serv)[1])`,
`x <- d$miles_horas/1e6
anual <- as.numeric(na.omit(d$d1_anual))/1e4
total <- d$total[1:12]/1e4
serv <- d$servicios[1:12]/1e4
fija <- which(!is.na(d$fija))
rho <- ${rho}
pesos <- rep(1,10)
pesos[${rama+1}] <- ${peso}
choque <- numeric(12)
choque[c(10,12)] <- c(${delta},${-delta})/1e4
base.t <- total-choque*${+(modo!==2)}
base.s <- serv-choque*${+(modo===1||modo===2)}
B <- kronecker(diag(30),matrix(1,1,4))
Tq <- kronecker(matrix(1,1,10),diag(12))
Sq <- Tq
Sq[,1:36] <- 0
usar <- rep(c(TRUE,TRUE,TRUE,FALSE),3)
ajustar <- function(cl,nivel,tq,sq){
  C <- B
  b <- anual
  if(nivel>=1){
    C <- rbind(C,Tq[usar,])
    b <- c(b,tq[usar])
  }
  if(nivel==2){
    C <- rbind(C,Sq[usar,])
    b <- c(b,sq[usar])
  }
  if(length(fija)){
    C <- rbind(C,diag(120)[fija,,drop=FALSE])
    b <- c(b,d$fija[fija]/1e4)
  }
  if(cl){
    # GLS sobre los controles y distribución de residuos por covarianza.
    V <- kronecker(diag(1/pesos),rho^abs(outer(1:12,1:12,"-")))
    X <- diag(x) %*% kronecker(diag(10),matrix(1,12,1))
    Z <- C %*% X
    W <- solve(C %*% V %*% t(C))
    beta <- solve(t(Z) %*% W %*% Z,t(Z) %*% W %*% b)
    y <- X %*% beta + V %*% t(C) %*% W %*% (b-Z %*% beta)
  } else {
    # Denton directamente sobre niveles, con D aplicado al cociente.
    D <- kronecker(diag(sqrt(pesos)),diff(diag(12))) %*% diag(1/x)
    K <- rbind(cbind(crossprod(D),t(C)),cbind(C,matrix(0,nrow(C),nrow(C))))
    y <- solve(K,c(numeric(120),b))[1:120]
    beta <- numeric(0)
  }
  stopifnot(max(abs(B %*% y-anual))<1e-8)
  if(nivel>=1) stopifnot(max(abs(Tq %*% y-tq))<1e-8)
  if(nivel==2) stopifnot(max(abs(Sq %*% y-sq))<1e-8)
  list(y=as.numeric(y)*1e4,beta=beta*10)
}
prorratear <- function(y){
  for(t in 1:12) for(s in 0:1){
    grupo <- if(s==1) seq(36+t,120,12) else seq(t,36,12)
    objetivo <- if(s==1) serv[t] else total[t]-serv[t]
    ids <- setdiff(grupo,fija)
    libre <- objetivo*1e4-sum(d$fija[intersect(grupo,fija)])
    y[ids] <- y[ids]*libre/sum(y[ids])
  }
  y
}
salida <- numeric(0)
for(cl in c(FALSE,TRUE)){
  a <- ajustar(cl,0,total,serv)$y
  u <- ajustar(cl,1,total,serv)$y
  v <- ajustar(cl,2,total,serv)
  previo <- ajustar(cl,2,base.t,base.s)$y
  salida <- c(salida,a,prorratear(a),u,v$y,v$y-previo)
}
cat(salida,v$beta,"\\n")`);
}
