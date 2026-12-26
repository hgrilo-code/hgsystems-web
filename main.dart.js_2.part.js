((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e67(){return new B.Ex(null)},
dKh(d){return C.e.b5(A.a(d.split("\n"),x.s),new B.b7f())},
Ex:function Ex(d){this.a=d},
ady:function ady(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.y=null
_.z=0
_.Q=1
_.c=_.a=_.cy=_.cx=_.at=_.as=null},
cqH:function cqH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqE:function cqE(d){this.a=d},
cqF:function cqF(d,e){this.a=d
this.b=e},
cqG:function cqG(d,e){this.a=d
this.b=e},
cqQ:function cqQ(){},
cqO:function cqO(d){this.a=d},
cqP:function cqP(d){this.a=d},
cqT:function cqT(d,e){this.a=d
this.b=e},
cqV:function cqV(d){this.a=d},
cqR:function cqR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqU:function cqU(d){this.a=d},
cqS:function cqS(d,e){this.a=d
this.b=e},
cqW:function cqW(d,e){this.a=d
this.b=e},
cqX:function cqX(d,e){this.a=d
this.b=e},
cqN:function cqN(d,e,f){this.a=d
this.b=e
this.c=f},
cqM:function cqM(d,e,f){this.a=d
this.b=e
this.c=f},
cqJ:function cqJ(d,e){this.a=d
this.b=e},
cqI:function cqI(d,e){this.a=d
this.b=e},
cqK:function cqK(d){this.a=d},
cqL:function cqL(d,e){this.a=d
this.b=e},
abe:function abe(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aJD:function aJD(){this.d=!1
this.c=this.a=null},
bZj:function bZj(d){this.a=d},
bZi:function bZi(d){this.a=d},
aot:function aot(d,e,f){this.c=d
this.d=e
this.a=f},
b7f:function b7f(){},
dT3(d,e){var w,v,u
for(w=x._,v=new A.pm(d.a,w),v=new A.bt(v,v.gA(0),w.i("bt<bj.E>")),w=w.i("bj.E");v.n();){u=v.d
if(u==null)u=w.a(u)
if(u.a===e)return u}return null},
dTt(d){var w,v
if(d==null)return""
w=x.L.a(d.gjA(0))
v=J.G(w)
return C.bo.KY(0,v.gA(w)>65536?v.e4(w,0,65536):w,!0)},
ejA(d){var w,v,u,t,s,r,q,p
if(d==null)return C.x
w=A.a([],x.s)
for(v=A.dHc(C.bo.cV(0,x.L.a(d.gjA(0))),null,!1,!1).gT(0),u=null,t=!1;v.n();){s=v.d
s.toString
if(s instanceof A.nA){r=s.e
q=C.i.dX(r,":")
p=q>0
if((p?C.i.c4(r,q+1):r)==="si"){u=new A.eS("")
if(s.r)w.push("")}if((p?C.i.c4(r,q+1):r)==="t")t=!s.r}else if(s instanceof A.qv){s=s.e
q=C.i.dX(s,":")
r=q>0
if((r?C.i.c4(s,q+1):s)==="t")t=!1
if((r?C.i.c4(s,q+1):s)==="si")w.push(A.n(u==null?"":u))}else if(t&&s instanceof A.Ct){if(u!=null){s=s.gF(0)
u.a+=s}}else if(t&&s instanceof A.rR)if(u!=null)u.a+=s.e}return w},
egM(d){var w,v,u,t
for(w=d.length,v=0,u=0;u<w;++u){t=d.charCodeAt(u)
if(t<65||t>90)break
v=v*26+(t-64)}return v-1},
dTG(d,e){return new A.jd(B.eiV(d,e),x.u)},
eiV(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
return function $async$dTG(a0,a1,a2){if(a1===1){s.push(a2)
u=t}for(;;)switch(u){case 0:g={}
f=x.m
g.a=A.a([],f)
g.b=0
g.c=g.d=null
r=new B.dq4(g,v)
q=A.dHc(w,null,!1,!1).gT(0),p=!1
case 2:if(!q.n()){u=3
break}o=q.d
o.toString
u=o instanceof A.nA?4:6
break
case 4:A:{n=o.e
m=C.i.dX(n,":")
if(m>0)n=C.i.c4(n,m+1)
if("row"===n){g.a=A.a([],f)
g.b=0
break A}if("c"===n){g.c=g.d=null
for(l=J.P(o.f);l.n();){k=l.gt(l)
j=k.a
m=C.i.dX(j,":")
i=m>0
if((i?C.i.c4(j,m+1):j)==="t")g.d=k.b
if((i?C.i.c4(j,m+1):j)==="r")g.b=B.egM(k.b)}if(o.r)r.$0()
break A}if("v"===n||"t"===n)p=!o.r}u=5
break
case 6:u=o instanceof A.qv?7:9
break
case 7:h=o.e
m=C.i.dX(h,":")
if(m>0)h=C.i.c4(h,m+1)
if("v"===h||"t"===h){p=!1
u=10
break}if("c"===h){r.$0()
u=10
break}u="row"===h?11:12
break
case 11:u=13
return a0.b=g.a,1
case 13:case 12:case 10:u=8
break
case 9:if(p&&o instanceof A.Ct){l=g.c
if(l==null)l=g.c=new A.eS("")
o=o.gF(0)
l.a+=o}else if(p&&o instanceof A.rR){l=g.c
if(l==null)l=g.c=new A.eS("")
l.a+=o.e}case 8:case 5:u=2
break
case 3:return 0
case 1:return a0.c=s.at(-1),3}}}},
dvG(d){return B.eod(d)},
eod(c1){var w=0,v=A.m(x.V),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$dvG=A.i(function(c3,c4){if(c3===1)return A.j(c4,v)
for(;;)switch(w){case 0:c0=null
try{c0=new A.N_().Uh(c1)}catch(c2){u=null
w=1
break}s=B.dT3(c0,"xl/worksheets/sheet1.xml")
if(s==null){u=null
w=1
break}r=B.dT3(c0,"xl/sharedStrings.xml")
if(!C.i.l(B.dTt(s),"Sub-Sec")&&!C.i.l(B.dTt(r),"Sub-Sec")){u=null
w=1
break}q=B.dTG(C.bo.cV(0,x.L.a(s.gjA(0))),B.ejA(r))
p=new A.hs(q.a(),q.$ti.i("hs<1>"))
if(!p.n()){u=null
w=1
break}q=x.N
o=A.w(q,x.q)
for(n=0;n<J.au(p.b);++n){m=J.q(p.b,n)
if(m==null)m=""
l=A.bn("[\xe1\xe0\xe2\xe3]",!0,!1,!1)
m=A.as(m.toLowerCase(),l,"a")
l=A.bn("[\xe9\xea]",!0,!1,!1)
m=A.as(m,l,"e")
m=A.as(m,"\xed","i")
l=A.bn("[\xf3\xf4\xf5]",!0,!1,!1)
m=A.as(m,l,"o")
m=A.as(m,"\xfa","u")
o.k(0,C.i.M(A.as(m,"\xe7","c")),n)}if(!C.e.eC(D.c1G,o.gj5(o))){u=null
w=1
break}k=A.w(q,x.P)
m=x.z,l=x.H,j=null,i=null,h=0
case 3:if(!p.n()){w=4
break}++h
w=h%500===0?5:6
break
case 5:w=7
return A.e(A.dP(C.be,null,l),$async$dvG)
case 7:case 6:g=p.b
f=new B.dvK(o,g)
e=new B.dvI(f)
d=J.G(g)
if(d.ga5(g))a0=""
else{d=d.gL(g)
a0=d==null?"":d}if(C.i.bg(a0,"Filtros aplicados")){a1=$.e_p().hD(a0)
if(a1!=null){d=a1.b
j=A.n(d[3])+"-"+A.n(d[2])+"-"+A.n(d[1])
i=A.n(d[6])+"-"+A.n(d[5])+"-"+A.n(d[4])}w=3
break}if(A.ij(a0,"Exported data exceeded",0))throw A.t(D.aKP)
a2=f.$1("loja")
if(a2==null){w=3
break}a3=0
a4=""
a5=0
a6=""
if(a2!=="Total"){d=$.e_t()
a1=d.hD(a2)
if(a1==null){w=3
break}a7=a1.b
a8=a7[1]
a8.toString
a9="ST"+C.i.C(a8,3,"0")
a7=a7[2]
a7.toString
b0=f.$1("seccao")
if(b0!=="Total"){b1=d.hD(b0==null?"":b0)
if(b1==null){w=3
break}a8=b1.b
b2=a8[1]
b2.toString
a3=A.dO(b2,null)
a8=a8[2]
a8.toString
b3=f.$1("sub-seccao")
if(b3!=="Total"){b4=d.hD(b3==null?"":b3)
if(b4==null){w=3
break}d=b4.b
b2=d[1]
b2.toString
a5=A.dO(b2,null)
d=d[2]
d.toString
if(!J.r(f.$1("tipo"),"Total")){w=3
break}a6=d}a4=a8}b5=a7}else{a9=""
b5=""}b6=e.$1("vendas")
if(b6==null)b6=0
b7=e.$1("vendas prog")
b8=e.$1("vendas prog% vs obj")
d=new B.dvJ(e)
a7=new B.dvH()
a8=a7.$1(b6)
b2=b7==null?null:a7.$1(b6-b7)
a7=b8==null||b8<=-1?null:a7.$1(b6/(1+b8))
b9=e.$1("quantidades")
if(b9==null)b9=0
k.k(0,a9+"|"+a3+"|"+a5,A.V(["num_loja",a9,"num_seccao",a3,"num_subseccao",a5,"nome_loja",b5,"desc_seccao",a4,"desc_subseccao",a6,"vendas",a8,"vendas_n1",b2,"vendas_obj",a7,"qtd",b9,"tickets",e.$1("n\xba tickets"),"tickets_pct",d.$1("n\xba tickets prog%"),"carrinho",e.$1("carrinho"),"carrinho_pct",d.$1("carrinho prog%"),"artigos_ticket",e.$1("artigos / ticket"),"artigos_ticket_pct",d.$1("artigos / ticket prog%"),"pvp_medio",e.$1("pvp medio"),"pvp_medio_pct",d.$1("pvp medio prog%"),"margem_pct",d.$1("margem%"),"margem_n1_pp",e.$1("margem% prog (pp)"),"margem_obj_pp",e.$1("margem% prog vs obj (pp)")],q,m))
w=3
break
case 4:if(j==null||i==null)throw A.t(D.aKS)
if(!C.i.h6(j,"-01-01"))throw A.t(D.aKQ)
if(k.a===0)throw A.t(D.aKR)
for(q=k.$ti,o=new A.bC(k,k.r,k.e,q.i("bC<2>"));o.n();)J.bk(o.d,"periodo_fim",i)
q=q.i("bc<2>")
q=A.I(new A.bc(k,q),q.i("E.E"))
u=new B.anG(q,j,i)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dvG,v)},
anG:function anG(d,e,f){this.a=d
this.b=e
this.c=f},
DF:function DF(d){this.a=d},
dq4:function dq4(d,e){this.a=d
this.b=e},
dvK:function dvK(d,e){this.a=d
this.b=e},
dvI:function dvI(d){this.a=d},
dvJ:function dvJ(d){this.a=d},
dvH:function dvH(){},
dUm(d){var w=A.n(d==null?"":d),v=A.bn("\\D",!0,!1,!1),u=A.as(w,v,"")
return u.length===20&&C.i.bg(u,"00")?C.i.c4(u,2):u},
epR(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="data",d=null,a0="num_loja",a1="saidas_unidades",a2="entradas_unidades",a3=x.N,a4=x.P,a5=A.w(a3,a4),a6=A.w(a3,a4)
a4=x.C
w=A.w(a3,a4)
v=A.w(a3,a4)
u=new B.dyv(a6)
for(a3=J.P(a7);a3.n();){a4=a3.gt(a3)
t=J.G(a4)
s=t.h(a4,e)
r=A.n(s==null?"":s)
if(r.length<10)continue
q=C.i.an(r,0,10)
p=B.dUm(t.h(a4,"sscc"))
if(p.length===0)continue
s=t.h(a4,"evento")
o=A.n(s==null?"":s)
s=A.a4(t.h(a4,"qtd_mod"))
n=s==null?d:C.f.v(s)
if(n==null)n=0
s=A.a4(t.h(a4,"qtd_nova"))
m=s==null?d:C.f.v(s)
if(o==="ADJ_RECEIPT"&&n>0){l=A.n(t.h(a4,a0))+"|"+p+"|"+A.n(t.h(a4,"lm"))
k=a5.h(0,l)
if(k!=null){t=A.n(J.q(k,e))
if(r===t)t=0
else t=r<t?-1:1
t=t<0}else t=!0
if(t)a5.k(0,l,a4)}else if(D.cDW.l(0,o)&&m===0){j=u.$2(a4,q)
a4=J.G(j)
a4.k(j,a1,A.aS(a4.h(j,a1))+Math.abs(n))
v.c5(0,A.n(a4.h(j,a0))+"|"+q,new B.dys()).H(0,p)}}for(a3=new A.bC(a5,a5.r,a5.e,a5.$ti.i("bC<2>"));a3.n();){a4=a3.d
t=J.G(a4)
q=C.i.an(A.n(t.h(a4,e)),0,10)
j=u.$2(a4,q)
s=J.G(j)
s.k(j,a2,A.aS(s.h(j,a2))+C.f.v(A.az(t.h(a4,"qtd_mod"))))
w.c5(0,A.n(s.h(j,a0))+"|"+q,new B.dyt()).H(0,B.dUm(t.h(a4,"sscc")))}for(a3=a6.$ti,a4=new A.b_(a6,a3.i("b_<1,2>")).gT(0);a4.n();){i=a4.d
t=i.b
s=i.a
h=w.h(0,s)
h=h==null?d:h.gA(h)
if(h==null)h=0
g=J.c4(t)
g.k(t,"entradas_sscc",h)
s=v.h(0,s)
s=s==null?d:s.gA(s)
g.k(t,"saidas_sscc",s==null?0:s)}a3=a3.i("bc<2>")
f=A.I(new A.bc(a6,a3),a3.i("E.E"))
C.e.aW(f,new B.dyu())
return f},
dyv:function dyv(d){this.a=d},
dyw:function dyw(d,e){this.a=d
this.b=e},
dys:function dys(){},
dyt:function dyt(){},
dyu:function dyu(){},
rf(d,e,f,g,h){return B.e6c(d,e,f,g,h,h)},
e6c(d,e,f,g,h,i){var w=0,v=A.m(i),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$rf=A.i(function(j,a0){if(j===1){s.push(a0)
w=t}for(;;)switch(w){case 0:r=1,o=f.a,n=x.H
case 3:t=7
w=10
return A.e(e.$0(),$async$rf)
case 10:m=a0
u=m
w=1
break
t=2
w=9
break
case 7:t=6
k=s.pop()
m=A.T(k)
w=m instanceof A.ku?11:13
break
case 11:q=m
p=q.b==="57014"
if(!p)throw k
if(r>=g)throw A.t(B.dMs("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.n(r)+" tentativas). Tenta outra vez daqui a pouco."))
w=14
return A.e(A.dP(new A.ch(C.f.a4(o*r)),null,n),$async$rf)
case 14:w=12
break
case 13:throw k
case 12:w=9
break
case 6:w=2
break
case 9:case 4:++r
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$rf,v)},
bhy(d,e){return B.e6e(d,e)},
e6e(d,e){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bhy=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=d.as
if(m.length===0){u=null
w=1
break}p=d.y
r=p==null?e:p
if(!J.r(r,"ST017")){u=null
w=1
break}t=4
o=r
o.toString
w=7
return A.e(B.RL(B.eoR(m,o),"num_loja,data,lm,evento,localizacao,localizacao_ant",null,"morada_movimentos"),$async$bhy)
case 7:u=null
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.T(l)
m=A.ao(q)
u="Aviso: os movimentos do RR n\xe3o ficaram guardados. "+m
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$bhy,v)},
RL(d,e,f,g){return B.e6h(d,e,f,g)},
e6h(d,e,f,g){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$RL=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:k={}
j=$.S().b
j===$&&A.c()
t=J.G(d)
s=t.gA(d)
w=g==="benchmark_resumo"?3:4
break
case 3:w=5
return A.e(B.rf("ao gravar o Benchmark",new B.bhH(j,d),D.oC,3,x.z),$async$RL)
case 5:if(f!=null)f.$2(s,s)
w=1
break
case 4:r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.e4(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bhI(k,r,e,j,g,f,s)
if(4<o)o=4
l=J.hS(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=6
return A.e(A.eW(l,x.H),$async$RL)
case 6:case 1:return A.k(u,v)}})
return A.l($async$RL,v)},
Ey(d,e,f){return B.e6g(d,e,f)},
e6g(d,e,a0){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ey=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:k=$.S()
j=k.b
j===$&&A.c()
j=j.W("import_runs")
p=d.a
o=d.e.length
n=d.w.length
k=k.b.gdz().e.a
k=k==null?null:k.r
k=k==null?null:k.a
w=3
return A.e(j.dt(0,A.V(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",k,"num_loja",a0],x.N,x.X)),$async$Ey)
case 3:k=null
switch(p){case"reserva_moradas":k="reserva"
break
case"promessa_encomendas":k="promessa"
break
case"valorizacoes_pendentes":k="valorizacoes"
break
case"promessa_linhas_preparar":k="preparar"
break
case"promessa_linhas_localizadas_oc":k="localizacao_oc"
break
case"relex_linhas_preparadas":break
case"lean_pedidos_nao_valorizados":break
case"lean_quebras":break
case"reserva_eml_buffer":break
case"reserva_contentores":break
case"sscc_eventos":break
case"lean_triagem":break
case"lean_otif_semanal":break
case"lean_rupturas_visuais":break
case"lean_preparacao_on_time":break
case"relex_disponibilidade":break
case"benchmark_ano":break
case"lean_rupturas_visuais_dpt":break
case"lean_rupturas_visuais_dpt_lista_ref":break
default:k=C.i.bg(p,"opcom_")?"opcom":"relex"
break}r=k
if(r==null){u=null
w=1
break}q=null
t=5
w=8
return A.e(B.rf("ao registar o resumo do hist\xf3rico",new B.bhD(r,a0,d),D.MQ,5,x.H),$async$Ey)
case 8:t=2
w=7
break
case 5:t=4
i=s.pop()
q="Aviso: os dados de "+d.b+" foram importados, mas n\xe3o foi poss\xedvel guardar o resumo do hist\xf3rico (servidor ocupado). Importa outra vez mais tarde para o registar."
w=7
break
case 4:w=2
break
case 7:w=r==="relex"&&a0!=null?9:10
break
case 9:t=12
w=15
return A.e(B.rf("ao registar a evolu\xe7\xe3o do stock",new B.bhE(a0),D.oC,3,x.z),$async$Ey)
case 15:t=2
w=14
break
case 12:t=11
h=s.pop()
if(q==null)q="Aviso: os dados foram importados, mas n\xe3o foi poss\xedvel guardar a evolu\xe7\xe3o do stock (servidor ocupado)."
w=14
break
case 11:w=2
break
case 14:case 10:w=r==="reserva"?16:17
break
case 16:t=19
w=22
return A.e(B.rf("ao registar o resumo dos edif\xedcios",new B.bhF(a0),D.MQ,5,x.H),$async$Ey)
case 22:t=2
w=21
break
case 19:t=18
g=s.pop()
if(q==null)q="Aviso: a Reserva foi importada, mas n\xe3o foi poss\xedvel guardar o resumo dos edif\xedcios no hist\xf3rico (servidor ocupado)."
w=21
break
case 18:w=2
break
case 21:t=24
w=27
return A.e(B.rf("ao registar a evolu\xe7\xe3o do Top",new B.bhG(a0),D.MQ,5,x.H),$async$Ey)
case 27:t=2
w=26
break
case 24:t=23
f=s.pop()
if(q==null)q="Aviso: a Reserva foi importada, mas n\xe3o foi poss\xedvel guardar o dia na Evolu\xe7\xe3o do Top. Importa outra vez mais tarde para o registar."
w=26
break
case 23:w=2
break
case 26:w=28
return A.e(B.bht(a0),$async$Ey)
case 28:l=a2
k=A.a([],x.s)
if(l!=null)k.push(l)
j=q
if(j!=null)k.push(j)
u=k.length===0?null:C.e.aj(k,"\n")
w=1
break
case 17:u=q
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ey,v)},
bht(d){return B.e68(d)},
e68(d){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bht=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.e(B.bH8(d),$async$bht)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aF(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aF(q,""+r.b+" para validar")
p=q
q=J.qQ(p,", ")
u="SSCC registados sem dados: "+q+" (Torre \u2192 SSCC \u2192 Acertos)."
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$bht,v)},
a26(d){var w,v
for(w=0;w<30;++w){v=$.dvj[w]
if(v.a===d)return v}return null},
a25(d,e){var w=0,v=A.m(x.J),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a25=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=B.a26(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aB(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.p)(r),++p){o=r[p]
n=J.G(o)
m=n.h(o,"num_loja")
if(A.n(m==null?"":m).length!==0)s.H(0,A.n(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.bcy)
s=A.dt(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.n()){w=6
break}m=s.d
w=7
return A.e(B.rf("ao apagar as linhas anteriores",new B.bhu(d,m==null?n.a(m):m),D.oC,3,q),$async$a25)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a1a)
w=j.ay?8:10
break
case 8:l=A.aB(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.p)(s),++p){q=J.q(s[p],"morada")
k=A.n(q==null?"":q).split("-")
if(k.length>=2)l.H(0,k[0]+"-"+k[1])}s=A.dt(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.n()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.e(B.rf("ao apagar as linhas anteriores (zona "+n+")",new B.bhv(d,t,n),D.oC,3,r),$async$a25)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.e(B.rf("ao apagar as linhas anteriores",new B.bhw(d,t),D.oC,3,x.z),$async$a25)
case 14:case 9:u=B.dCO(d.e,t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a25,v)},
e69(d,e){var w,v,u=B.a26(d.a)
if(u==null||!u.ch)return d.e
w=u.a==="sscc_eventos"?d.y:null
v=w==null?e:w
if(v==null)v=d.y
if(v==null)throw A.t(D.a1a)
return B.dCO(d.e,v)},
e6i(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.a26(d.a)
if(w==null)return o
if(w.at){v=d.y
if(v==null)return y.g
if(w.a==="sscc_eventos"&&v!=="ST017")return o
if(v!==f){u=d.x
return"Este ficheiro \xe9 da loja "+(u==null?v:u)+" ("+v+n+f+")."}return o}t=w.Q
if(t==null)return o
s=w.as?f:e
if(s==null)return"N\xe3o foi poss\xedvel confirmar a tua loja \u2014 tenta mais tarde."
u=d.e
r=x.y
q=r.i("a7<E.E>")
p=A.d9(new A.a7(new A.dj(new A.a6(u,new B.bhL(t),A.a0(u).i("a6<1,d?>")),r),new B.bhM(s),q),q.i("E.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.aj(0,", ")+n+s+")."},
dCO(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.p)(d),++t){s=d[t]
r=A.vQ(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
e6a(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.be(w))throw A.t(D.bcC)
return w},
bhz(d,e,f){var w=0,v=A.m(x.v),u,t,s,r,q,p,o,n,m,l,k
var $async$bhz=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:if((e==null?null:e.a)!=="sscc_eventos"||J.be(d)){u=!1
w=1
break}t=B.epR(d)
s=new A.v(Date.now(),0,!1)
r=C.i.C(C.h.j(A.z(s)),4,"0")+"-"+C.i.C(C.h.j(A.F(s)),2,"0")+"-"+C.i.C(C.h.j(A.M(s)),2,"0")
q=x.t
p=A.a([],q)
for(o=t.length,n=0;n<t.length;t.length===o||(0,A.p)(t),++n){m=t[n]
l=A.n(J.q(m,"dia"))
if(l===r)l=0
else l=l<r?-1:1
if(l<0)p.push(m)}if(f&&p.length!==0){k=new A.a6(p,new B.bhA(),x.M).di(0,new B.bhB())
q=A.a([],q)
for(o=p.length,n=0;n<p.length;p.length===o||(0,A.p)(p),++n){m=p[n]
if(A.n(J.q(m,"dia"))!==k)q.push(m)}t=q}else t=p
w=t.length!==0?3:4
break
case 3:w=5
return A.e(B.RL(t,"num_loja,dia",null,"sscc_rede_dia"),$async$bhz)
case 5:case 4:u=A.n(J.q(J.eC(d),"num_loja"))!=="ST017"
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bhz,v)},
e6b(d,e){var w,v,u,t,s,r,q,p,o=null,n=$.dXy().hD(e)
if(n==null)throw A.t(D.bcE)
w=n.b
v=w[1]
v.toString
v=A.dO(v,o)
u=w[2]
u.toString
u=A.dO(u,o)
w=w[3]
w.toString
t=A.Y(v,u,A.dO(w,o)-1,0,0,0,0,0)
s=C.i.C(C.h.j(A.z(t)),4,"0")+"-"+C.i.C(C.h.j(A.F(t)),2,"0")+"-"+C.i.C(C.h.j(A.M(t)),2,"0")
w=A.a([],x.t)
for(v=J.P(d),u=x.N,r=x.z;v.n();){q=v.gt(v)
p=A.vQ(o,o,u,r)
p.u(0,q)
p.k(0,"dados_ate",new B.bhx(q,s).$0())
w.push(p)}return w},
e6d(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dXz().hD(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.dO(w,null)
if(v<1||v>53)return d
u=A.Y(A.z(new A.v(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aI(0-A.ck(A.cD(u)-1,0,0,0,0,0).a).aI(A.ck((v-1)*7,0,0,0,0,0).a)
s=A.Y(A.z(t),A.F(t),A.M(t),0,0,0,0,0).dO()
w=A.a([],x.t)
for(r=J.P(d),q=x.N,p=x.z;r.n();){o=r.gt(r)
n=A.vQ(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
vH(d,e,f,g,h,i){return B.e6f(d,e,f,g,h,i)},
e6f(b9,c0,c1,c2,c3,c4){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$vH=A.i(function(c5,c6){if(c5===1){s.push(c6)
w=t}for(;;)switch(w){case 0:b3=0
b4=x.s
b5=A.a([],b4)
b6=A.a([],b4)
b4=J.G(b9),e=c4!=null,d=x.H,a0=x.Q,a1=x.e,a2=0
case 3:if(!(a2<b4.gA(b9))){w=5
break}r=b4.h(b9,a2)
c3.$3(a2,b4.gA(b9),r.b)
t=7
w=10
return A.e(r.qA(),$async$vH)
case 10:q=c6
w=11
return A.e(A.dP(D.aWZ,null,d),$async$vH)
case 11:w=12
return A.e(A.b0e(B.enM(),q,null,a0,a1),$async$vH)
case 12:p=c6
a3=J.P(p)
case 13:if(!a3.n()){w=14
break}o=a3.gt(a3)
n=J.au(p)>1?r.b+" ("+o.b+")":r.b
if(o.e.length===0){a4=B.a26(o.a)
a4=(a4==null?null:a4.fy)===!0}else a4=!1
if(a4){J.aF(b5,A.n(n)+" \u2014 "+o.b+"\nAviso: ficheiro sem movimentos \u2014 nada a importar.")
w=13
break}t=16
m=B.e6i(o,c0,c1)
if(m!=null){J.aF(b6,A.n(n)+": "+m)
w=13
break}l=B.a26(o.a)
k=c1
a4=l
if(a4==null)a4=null
else a4=a4.Q==null&&!a4.at&&!a4.dy
w=a4===!0&&e?19:20
break
case 19:w=21
return A.e(c4.$2(o,n),$async$vH)
case 21:k=c6
if(k==null){J.aF(b6,A.n(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a4=l
if(a4==null)a4=null
else a4=a4.Q==null&&!a4.at&&!a4.dy
w=a4===!0&&k!=null?22:24
break
case 22:a5=B.dCO(o.e,k)
w=23
break
case 24:a4=l
w=(a4==null?null:a4.ch)===!0?25:27
break
case 25:c6=B.e69(o,c1)
w=26
break
case 27:w=28
return A.e(B.a25(o,c1),$async$vH)
case 28:case 26:a5=c6
case 23:j=a5
a4=l
if((a4==null?null:a4.db)===!0)j=B.e6d(j,r.b)
a4=l
if((a4==null?null:a4.fr)===!0)j=B.e6b(j,r.b)
j=B.e6a(j,l)
w=29
return A.e(B.bhz(j,l,o.Q),$async$vH)
case 29:if(c6){++b3
J.aF(b5,A.n(n)+" \u2014 "+o.b+" (de outra loja: s\xf3 fica o resumo di\xe1rio)")
w=13
break}a4=j
a6=o.c
a7=o.d
w=30
return A.e(B.RL(a4,a7,new B.bhC(c2),a6),$async$vH)
case 30:w=31
return A.e(B.bhy(o,c1),$async$vH)
case 31:i=c6
a4=r.b
a6=k
if(a6==null)a6=o.y
w=32
return A.e(B.Ey(o,a4,a6),$async$vH)
case 32:h=c6;++b3
a6=A.n(n)
a4=o.b
a7=J.au(j)
a8=B.eoU(o)
a9=h==null?"":"\n"+h
b0=i==null?"":"\n"+i
b1=o.Q?"\nAviso: o ficheiro veio cortado na exporta\xe7\xe3o (excedeu o volume) e faltam movimentos. Exporta por per\xedodos mais curtos, um dia de cada vez.":""
J.aF(b5,a6+" \u2014 "+a4+" ("+a7+" registos)"+a8+a9+b0+b1)
t=7
w=18
break
case 16:t=15
b7=s.pop()
g=A.T(b7)
J.aF(b6,A.n(n)+": "+A.ao(g))
w=18
break
case 15:w=7
break
case 18:w=13
break
case 14:t=2
w=9
break
case 7:t=6
b8=s.pop()
f=A.T(b8)
J.aF(b6,r.b+": "+A.ao(f))
w=9
break
case 6:w=2
break
case 9:case 4:++a2
w=3
break
case 5:c3.$3(b4.gA(b9),b4.gA(b9),"")
u=new B.auN(b5,b6)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vH,v)},
eoR(d,e){var w,v,u,t,s,r,q,p,o,n,m="localizacao",l="localizacao_ant",k=x.N,j=A.w(k,x.P)
for(w=d.length,v=x.z,u=0;u<d.length;d.length===w||(0,A.p)(d),++u){t=d[u]
s=t.h(0,"data")
r=t.h(0,"lm")
q=A.n(r==null?"":r)
if(s==null||q.length===0)continue
r=t.h(0,"evento")
r=A.n(r==null?"":r)
p=t.h(0,m)
p=A.n(p==null?"":p)
o=t.h(0,l)
n=A.V(["num_loja",e,"data",s,"lm",q,"evento",r,"localizacao",p,"localizacao_ant",A.n(o==null?"":o),"descricao",t.h(0,"descricao"),"sscc",t.h(0,"sscc"),"qtd",t.h(0,"qtd_mod")],k,v)
j.k(0,C.e.aj([n.h(0,"data"),n.h(0,"lm"),n.h(0,"evento"),n.h(0,m),n.h(0,l)],"|"),n)}k=j.$ti.i("bc<2>")
k=A.I(new A.bc(j,k),k.i("E.E"))
return k},
dMs(d){return new E.oS(d)},
b00(d){return B.ejy(d)},
ejy(d){var w=0,v=A.m(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b00=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.e(B.dqC(d),$async$b00)
case 3:i=a0
if(i!=null){u=A.a([i],x.i)
w=1
break}m=E.dSP(d)
if(m.gWn().a===0)throw A.t(D.bcD)
r=A.a([],x.i)
q=null
l=m.gWn(),l=new A.bC(l,l.r,l.e,A.C(l).i("bC<2>"))
case 4:if(!l.n()){w=5
break}p=l.d.gaRk(0)
o=B.ehi(p)
if(o==null){w=4
break}t=7
g=J
f=r
w=10
return A.e(B.dqD(p,o),$async$b00)
case 10:g.aF(f,a0)
t=2
w=9
break
case 7:t=6
h=s.pop()
j=A.T(h)
if(j instanceof E.oS){n=j
q=n}else throw h
w=9
break
case 6:w=2
break
case 9:w=4
break
case 5:if(J.au(r)===0){if(q!=null)throw A.t(q)
throw A.t(D.bcz)}u=r
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b00,v)},
dqC(d){return B.ejx(d)},
ejx(d){var w=0,v=A.m(x.Z),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dqC=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.e(B.dvG(d),$async$dqC)
case 7:r=f
if(r==null){u=null
w=1
break}o=B.a26("benchmark_ano")
o.toString
q=o
o=q.a
n=q.b
m=q.c
l=r.a
k=r.b
j=r.c
u=new B.rx(o,n,m,null,l,k,j,C.x,null,null,null,!1,C.bZ)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.T(h)
if(o instanceof B.DF){p=o
throw A.t(B.dMs(p.a))}else throw h
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dqC,v)},
dU3(d,e,f,g,h,i){return new B.rx(d.a,d.b,d.c,d.w,C.bZ,i,h,D.caE,f,g,e,!1,C.bZ)},
dqD(c9,d0){var w=0,v=A.m(x.o),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$dqD=A.i(function(d1,d2){if(d1===1)return A.j(d2,v)
for(;;)switch(w){case 0:c7=d0.d
c8=c7+1
if(c9.length<=c8){if(d0.fy){u=B.dU3(d0,null,null,null,null,null)
w=1
break}throw A.t(D.bcA)}if(d0.z!=null){t=c9[1]
s=B.dGg(B.OT(1<t.length?t[1]:null))
t=c9[1]
r=B.dGg(B.OT(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.w(t,x.P)
o=x.t
n=A.a([],o)
m=x.z
l=A.w(t,m)
for(k=d0.CW,j=null,i=null,h=null,g=0;g<c7;++g){f=c9[g]
e=B.OT(0<f.length?f[0]:null)
if(typeof e!="string")continue
if(k)h=h==null?B.dSL(e):h
if(A.ij(e,"storeName2",0)){d=$.dIL().hD(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
j=C.i.M(a0)
f=f[2]
f.toString
i="ST"+f}}else if(A.ij(e,"magasin",0)){d=$.dIJ().hD(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
i="ST"+C.i.C(a0,3,"0")
f=f[2]
f.toString
j=C.i.M(f)}}else if(A.ij(e,"lojaFinal",0)){d=$.dIK().hD(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
i="ST"+C.i.C(a0,3,"0")
f=f[2]
f.toString
j=C.i.M(f)}}}a1=A.a([],o)
c7=d0.x,o=A.a0(c7).i("a6<1,d>"),f=c7.length!==0,a0=d0.w,a2=a0!=null,a3=d0.a,a4=a3==="sscc_eventos",a5=r!=null,a6=s!=null,a7=d0.y,a8=a7.length,a9=d0.e,b0=a9.length,b1=d0.cx,b2=b1!=null,b3=x.H,b4=d0.fx,g=c8,b5=!1
case 3:if(!(g<c9.length)){w=5
break}w=C.h.a3(g-c8,500)===0?6:7
break
case 6:w=8
return A.e(A.dP(C.be,null,b3),$async$dqD)
case 8:case 7:b6=c9[g]
if(B.ek_(b6,b0)){w=4
break}if(b2)if(B.b_H(B.OT(0<b6.length?b6[0]:null))===b1){w=4
break}e=B.OT(0<b6.length?b6[0]:null)
b7=typeof e=="string"
if(b7&&k)h=h==null?B.dSL(e):h
if(b7)b8=A.ij(e,"storeName2",0)
else b8=!1
if(b8){d=$.dIL().hD(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
j=C.i.M(b8)
b7=b7[2]
b7.toString
i="ST"+b7}w=4
break}if(b7)b8=A.ij(e,"magasin",0)
else b8=!1
if(b8){d=$.dIJ().hD(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
i="ST"+C.i.C(b8,3,"0")
b7=b7[2]
b7.toString
j=C.i.M(b7)}w=4
break}if(b7)b8=A.ij(e,"lojaFinal",0)
else b8=!1
if(b8){d=$.dIK().hD(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
i="ST"+C.i.C(b8,3,"0")
b7=b7[2]
b7.toString
j=C.i.M(b7)}w=4
break}if(b7)b8=A.ij(e,"Filtros aplicados",0)
else b8=!1
if(b8){if(i==null){d=$.e_v().hD(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
j=C.i.M(b8)
b7=b7[2]
b7.toString
i="ST"+b7}}w=4
break}b8=!1
if(b7)if(b4)b7=A.ij(e,"Exported data exceeded",0)
else b7=b8
else b7=b8
if(b7){b5=!0
w=4
break}b9=A.w(t,m)
for(c0=0;c0<b0;++c0){c1=a9[c0]
c2=c1.a
if(c2==null)continue
b9.k(0,c2,B.egW(B.OT(c0<b6.length?b6[c0]:null),c1.b))}for(c3=0;c3<a8;++c3){c2=a7[c3]
if(b9.h(0,c2)==null||J.r(b9.h(0,c2),""))b9.k(0,c2,l.h(0,c2))
else l.k(0,c2,b9.h(0,c2))}if(a6)b9.k(0,"periodo_inicio",s)
if(a5)b9.k(0,"periodo_fim",r)
if(a4){b7=b9.h(0,"localizacao")
b7=A.n(b7==null?"":b7)
if(!A.ij(b7,"-RR-",0)){b7=b9.h(0,"localizacao_ant")
b7=A.n(b7==null?"":b7)
b7=A.ij(b7,"-RR-",0)}else b7=!0}else b7=!1
if(b7)a1.push(b9)
if(C.e.b5(c7,new B.dqE(b9))){w=4
break}c4=!a2||a0.length===0
if(!f||c4){n.push(b9)
w=4
break}c5=new A.a6(c7,new B.dqF(b9),o).aj(0,"||")
if(p.ak(0,c5))q.push("Linha "+(g+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c5,b9)
case 4:++g
w=3
break
case 5:if(p.a===0)c6=n
else{c7=p.$ti.i("bc<2>")
c7=A.I(new A.bc(p,c7),c7.i("E.E"))
c7.$flags=1
c6=c7}if(b4&&b5)q.push("O export foi cortado (excedeu o volume): faltam movimentos. Exporta por per\xedodos mais curtos para ficar completo.")
if(c6.length===0){if(d0.fy){u=B.dU3(d0,h,j,i,r,s)
w=1
break}throw A.t(D.bcF)}u=new B.rx(a3,d0.b,d0.c,a0,c6,s,r,q,j,i,h,b5,a1)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dqD,v)},
eoU(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
dSL(d){var w,v,u,t,s,r,q,p=null,o=$.e_u().hD(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.dO(v,p)
u=w[2]
u.toString
u=A.dO(u,p)
t=w[1]
t.toString
s=A.Y(v,u,A.dO(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.dO(v,p)
u=w[5]
u.toString
u=A.dO(u,p)
w=w[4]
w.toString
r=A.Y(v,u,A.dO(w,p)-1,0,0,0,0,0)
q=!r.cC(s)?r:s}else q=s
return C.i.C(C.h.j(A.z(q)),4,"0")+"-"+C.i.C(C.h.j(A.F(q)),2,"0")+"-"+C.i.C(C.h.j(A.M(q)),2,"0")},
ehi(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<30;++v){u=$.dvj[v]
if(u.dy||u.d>=d.length)continue
t=d[u.d]
s=A.a([],w)
for(r=t.length,q=0;q<t.length;t.length===r||(0,A.p)(t),++q)s.push(B.ejm(B.OT(t[q])))
s=new B.dnZ(s)
if(!s.$1(u.f)){r=u.r
s=r.length!==0&&s.$1(r)}else s=!0
if(s)return u}return null},
ek_(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.OT(d[w])!=null)return!1
return!0},
OT(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dn){w=v.a.j(0)
return C.i.M(w)==="#"?null:w}if(v instanceof A.kY)return v.a
if(v instanceof A.kQ)return v.a
if(v instanceof A.tt)return v.a
if(v instanceof A.r3)return A.Y(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.r4)return A.Y(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.qr)return v.aJC()
if(v instanceof A.q1)return v.a
return v.j(0)},
egW(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.b_H(d)
return w==null||w.length===0?t:w
case 1:return B.dmg(d)
case 2:v=B.dmg(d)
return v==null?t:C.f.a4(v)
case 3:if(A.qF(d))return d
u=B.dmg(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.M(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dGg(d)
case 5:return B.eik(d)
case 6:return B.eho(d)
case 7:u=B.dmg(d)
return u==null?t:u*100
case 8:return B.ekq(d)
case 9:return B.ejt(d)
case 10:return B.ek1(d)
case 11:return B.ejs(d)}},
eik(d){var w,v,u
if(d instanceof A.ch)w=d
else w=d instanceof A.v?A.ck(0,A.cR(d),0,0,A.dl(d),0):null
if(w==null)return null
v=w.a
u=C.h.am(v,36e8)
v=C.h.am(v,6e7)
return C.i.C(C.h.j(u%24),2,"0")+":"+C.i.C(C.h.j(v%60),2,"0")},
eho(d){if(d instanceof A.ch)return C.h.am(d.a,1000)/6e4
if(d instanceof A.v)return A.cR(d)*60+A.dl(d)
return null},
b_H(d){if(d==null)return null
if(typeof d=="string")return C.i.M(d)
if(typeof d=="number"&&d===C.f.e3(d))return C.h.j(C.f.v(d))
if(d instanceof A.v)return d.dO()
return C.i.M(J.e2(d))},
dmg(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.M(d)
v=A.as(w,",",".")
if(v.length===0)return null
return A.dxE(v)}return null},
dGg(d){var w
if(d==null)return null
if(d instanceof A.v)return B.dTe(d)
if(typeof d=="string"){w=A.lr(C.i.M(d))
return w==null?null:B.dTe(w)}return null},
dTe(d){return""+A.z(d)+"-"+C.i.C(C.h.j(A.F(d)),2,"0")+"-"+C.i.C(C.h.j(A.M(d)),2,"0")},
ekq(d){var w
if(d instanceof A.v)return d.dO()
if(typeof d=="string"){w=A.lr(C.i.M(d))
return w==null?null:w.dO()}return null},
ek1(d){var w=B.b_H(d)
if(w==null)return null
return C.i.M(C.i.kx(w,$.e_w(),""))},
ejt(d){var w,v,u=B.b_H(d)
if(u==null)return null
w=$.e_s().hD(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.C(v,3,"0")},
ejs(d){var w,v,u=B.b_H(d)
if(u==null)return null
w=$.e_r().hD(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.C(v,3,"0")},
ejm(d){var w,v,u,t=d==null?null:J.e2(d)
if(t==null)t=""
w=C.i.M(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.as(w,t,u)}return w},
bhH:function bhH(d,e){this.a=d
this.b=e},
bhI:function bhI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bhJ:function bhJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhK:function bhK(d,e,f){this.a=d
this.b=e
this.c=f},
bhD:function bhD(d,e,f){this.a=d
this.b=e
this.c=f},
bhE:function bhE(d){this.a=d},
bhF:function bhF(d){this.a=d},
bhG:function bhG(d){this.a=d},
bhu:function bhu(d,e){this.a=d
this.b=e},
bhv:function bhv(d,e,f){this.a=d
this.b=e
this.c=f},
bhw:function bhw(d,e){this.a=d
this.b=e},
bhL:function bhL(d){this.a=d},
bhM:function bhM(d){this.a=d},
bhA:function bhA(){},
bhB:function bhB(){},
bhx:function bhx(d,e){this.a=d
this.b=e},
bhC:function bhC(d){this.a=d},
auN:function auN(d,e){this.b=d
this.c=e},
rx:function rx(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p},
dqE:function dqE(d){this.a=d},
dqF:function dqF(d){this.a=d},
dnZ:function dnZ(d){this.a=d},
do0:function do0(d){this.a=d},
do_:function do_(d){this.a=d},
dGH(){var w=0,v=A.m(x.E),u,t,s,r
var $async$dGH=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.bp($.bD,x.g)
t=new A.cn(s,x.U)
new A.GS(r,"change",!1,x.a).gL(0).dh(new B.duJ(r,t),x.H)
r.addEventListener("cancel",A.iv(new B.duK(r,t)))
r.click()
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dGH,v)},
duJ:function duJ(d,e){this.a=d
this.b=e},
duK:function duK(d,e){this.a=d
this.b=e},
baz(d){var w=0,v=A.m(x.H),u,t,s
var $async$baz=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.S().b
t===$&&A.c()
s=x.z
w=3
return A.e(t.aD("edificio_top_seccao_gravar",A.V(["p_num_loja",d],x.N,s),s),$async$baz)
case 3:case 1:return A.k(u,v)}})
return A.l($async$baz,v)},
Rs(d,e,f){return B.e5N(d,e,f)},
e5N(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$Rs=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.cj8.h(0,d)
if(k==null){w=1
break}w=3
return A.e(A.HX(k),$async$Rs)
case 3:p=h
o=x.N
n=x.K
m=A.w(o,n)
m.k(0,"origem",d)
m.k(0,"metricas",p)
if(f!=null)m.k(0,"num_loja",f)
r=m
w=e!=null?4:5
break
case 4:t=7
m=$.S().b
m===$&&A.c()
m=m.W("metricas_historico")
q=A.dI(r,o,n)
J.bk(q,"data_referencia",e)
w=10
return A.e(m.dt(0,q),$async$Rs)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.T(j) instanceof A.ku))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.S().b
q===$&&A.c()
w=11
return A.e(q.W("metricas_historico").dt(0,r),$async$Rs)
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Rs,v)},
bH8(d){var w=0,v=A.m(x.O),u,t,s,r,q,p
var $async$bH8=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=$.S().b
q===$&&A.c()
t=x.z
p=x.j
w=3
return A.e(q.aD("sscc_gerar_acertos",A.V(["p_num_loja",d],x.N,t),t),$async$bH8)
case 3:s=p.a(f)
q=J.G(s)
if(q.ga5(s)){u=D.cwo
w=1
break}r=x.P.a(q.gL(s))
q=J.G(r)
t=A.a4(q.h(r,"aplicados"))
t=t==null?null:C.f.v(t)
if(t==null)t=0
q=A.a4(q.h(r,"propostos"))
q=q==null?null:C.f.v(q)
u=new A.afY(t,q==null?0:q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bH8,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[7]
E=c[6]
F=c[8]
B.Ex.prototype={
X(){return new B.ady(C.pb)}}
B.ady.prototype={
a2(){this.ad()
this.Ov()},
Ov(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Ov=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.e(A.T0(),$async$Ov)
case 7:q=e
if(q==null){w=1
break}w=8
return A.e(A.uf(),$async$Ov)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.P(p);m.n();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.m(new B.cqH(n,r,q,p))
r.HX()
t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ov,v)},
HX(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$HX=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.m(new B.cqE(r))
t=4
w=7
return A.e(A.b0s(r.e),$async$HX)
case 7:q=e
if(r.c==null){w=1
break}r.m(new B.cqF(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.T(n)
if(r.c==null){w=1
break}r.m(new B.cqG(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$HX,v)},
Ir(){var w=0,v=A.m(x.H),u=this,t,s
var $async$Ir=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.e(A.aD(null,null,!0,null,new B.cqQ(),s,null,!0,x.N),$async$Ir)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.e(u.Qo(),$async$Ir)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.e(u.Qn(),$async$Ir)
case 9:case 8:case 4:return A.k(null,v)}})
return A.l($async$Ir,v)},
Qo(){var w=0,v=A.m(x.H),u,t=this,s
var $async$Qo=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.e(A.dWb(A.a([C.iN],x.F)),$async$Qo)
case 3:s=e
if(J.be(s)){w=1
break}w=4
return A.e(t.Qm(s),$async$Qo)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Qo,v)},
Qn(){var w=0,v=A.m(x.H),u,t=this,s
var $async$Qn=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.e(B.dGH(),$async$Qn)
case 3:s=e
if(J.be(s)){w=1
break}w=4
return A.e(t.Qm(s),$async$Qn)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Qn,v)},
Qm(d){return this.brP(d)},
brP(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Qm=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.m(new B.cqT(r,d))
t=4
o=r.e
n=r.f
m=r.d?r.gbhR():null
w=7
return A.e(B.vH(d,n,o,new B.cqU(r),new B.cqV(r),m),$async$Qm)
case 7:q=f
if(r.c==null){w=1
break}r.m(new B.cqW(r,q))
if(q.b.length!==0)r.HX()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.T(k)
if(r.c==null){w=1
break}r.m(new B.cqX(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Qm,v)},
bhS(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aD(v,v,!1,v,new B.cqN(u,this,e),w,v,!0,x.N)},
E(d){var w=this,v=null,u=A.x(d).ok,t=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,u.w,v,v,v),s=w.cx,r=w.cy,q=w.w,p=q?v:w.gbhW(),o=q?C.jY:D.b88,n=x.p
p=A.a([t,C.H,new B.abe(s,r,w.gb9o(),v),C.H,A.fL(o,A.f(q?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),p)],n)
if(w.w&&w.x.length!==0)C.e.u(p,A.a([C.M,A.f(w.x,v,v,v,v,v,u.Q,v,v,v),C.b7,A.l_(v,v,v,6,w.y)],n))
if(!w.w&&w.as!=null){u=w.as
u.toString
t=w.at
t.toString
C.e.u(p,A.a([C.H,new B.aot(u,t,v)],n))}return A.bq(new A.dG(F.Wg,A.c5(A.D(A.a([A.D(p,C.K,C.j,C.l,0,C.t)],n),C.K,C.j,C.F,0,C.t),v,C.bD,v,v,C.an),v),v,v)}}
B.abe.prototype={
X(){return new B.aJD()}}
B.aJD.prototype={
E(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.x(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.ca2
else{v=A.a([],x.n)
for(u=0;u<30;++u){t=$.dvj[u]
if(f.ak(0,t.a))v.push(t)}w=v}s=l.d?$.dvj:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aM(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gn8(0)+" ("+w.length+" de 30 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.R(A.f(p,k,k,k,k,k,n==null?k:n.bi(C.bJ),k,k,k),1)],m)
if(g&&e==null)n.push(C.Tk)
g=A.a([A.K(n,C.r,C.j,C.l,0,k,k),C.M],m)
if(e!=null){i=v.fy
v=A.aJ(C.y,i,k,16)
o=o.Q
i=o==null?k:o.a0(i)
g.push(new A.y(C.eR,A.K(A.a([v,C.a1,A.R(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.ax(!1,C.TM,k,k,!0,k,k,l.a.e,k,k)],m),C.A,C.j,C.l,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a0(n==null?v.k3:n)}p.push(new A.y(C.eE,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.p)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.brO(j,t.b,o))}i=l.d
v=A.aJ(i?C.p_:D.b6i,k,k,18)
p.push(new A.cI(C.aX,k,k,A.h6(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (30)",k,k,k,k,k,k,k,k,k),new B.bZj(l),k),k))
C.e.u(g,p)}return A.aN(k,A.D(g,C.A,C.j,C.l,0,C.t),C.C,k,k,new A.aV(r,k,k,q,k,k,C.ae),k,k,k,k,C.cx,k,k,k)},
brO(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=f!=null&&J.cA(f),m=d.ax
if(n)w=m.b
else{v=m.rx
w=v==null?m.k3:v}m=n?C.j3:F.a_y
m=A.aJ(m,n?w:w.aa(0.5),o,16)
v=d.ok.Q
u=v==null
if(u)t=o
else t=v.a0(n?o:w)
s=x.p
t=A.a([m,C.a1,A.R(A.f(e,o,o,o,o,o,t,o,o,o),1)],s)
if(n){m=A.a([],x.s)
r=J.G(f)
if(r.gA(f)>3)m.push(""+r.gA(f)+"\xd7")
r=r.m_(f,r.gA(f)>3?r.gA(f)-3:0)
q=r.$ti
r=new A.bt(r,r.gA(0),q.i("bt<aw.E>"))
q=q.i("aw.E")
while(r.n()){p=r.d
if(p==null)p=q.a(p)
m.push(C.i.C(C.h.j(A.cR(p)),2,"0")+":"+C.i.C(C.h.j(A.dl(p)),2,"0"))}m=C.e.aj(m," \xb7 ")
C.e.u(t,A.a([C.a1,A.f(m,o,o,o,o,o,u?o:v.a0(w),C.jn,o,o)],s))}return new A.y(C.kt,A.K(t,C.r,C.j,C.l,0,o,o),o)}}
B.aot.prototype={
E(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.x(d),k=this.c,j=k.length,i=this.d,h=i.length,g=new A.a7(k,B.enJ(),A.a0(k).i("a7<1>")).gA(0),f=l.ax,e=f.RG
if(e==null)e=f.k2
w=A.aM(12)
v=k.length
u=i.length
u=u===0?"":", "+u+" com erro"
t=g===0?"":", "+g+" com aviso"
s=l.ok
r=s.z
r=r==null?m:r.bi(C.bJ)
q=x.p
r=A.a([A.f(""+v+" de "+(j+h)+" importado(s) com sucesso"+u+t+".",m,m,m,m,m,r,m,m,m),C.M],q)
for(j=k.length,h=f.b,s=s.Q,p=0;p<k.length;k.length===j||(0,A.p)(k),++p){o=k[p]
r.push(B.dKh(o)?this.bu6(l,o):new A.y(C.kt,A.K(A.a([A.aJ(C.j3,h,m,18),C.a1,new A.bm(1,C.aj,A.f(o,m,m,m,m,m,s,m,m,m),m)],q),C.A,C.j,C.l,0,m,m),m))}for(k=i.length,f=f.fy,p=0;p<i.length;i.length===k||(0,A.p)(i),++p){n=i[p]
r.push(new A.y(C.kt,A.K(A.a([A.aJ(C.a__,f,m,18),C.a1,new A.bm(1,C.aj,A.f(n,m,m,m,m,m,s,m,m,m),m)],q),C.A,C.j,C.l,0,m,m),m))}return A.aN(m,A.D(r,C.A,C.j,C.l,0,C.t),C.C,m,m,new A.aV(e,m,m,w,m,m,C.ae),m,m,m,m,C.cx,m,m,m)},
bu6(d,e){var w,v,u,t,s=null,r=e.split("\n"),q=A.a([],x.R)
for(w=0;w<r.length;++w){if(w===0){v=r[w]
u=v}else{v=r[w]
u="\n"+v
t=u
u=v
v=t}u=C.i.bg(u,"Aviso")?D.cIM:s
q.push(new A.ih(v,s,s,C.ci,s,s,s,s,s,s,u))}return new A.y(C.kt,A.K(A.a([D.b8W,C.a1,A.R(A.a8W(A.eY(q,s,s,s,s,s,s,s,s,d.ok.Q,s),s,s),1)],x.p),C.A,C.j,C.l,0,s,s),s)}}
B.anG.prototype={}
B.DF.prototype={
j(d){return this.a},
$icN:1}
B.auN.prototype={}
B.rx.prototype={}
var z=a.updateTypes(["ai<~>()","ai<d?>(rx,d)","u(d)","ai<A<rx>>(eO)"])
B.cqH.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.Z(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.cqE.prototype={
$0(){return this.a.cy=null},
$S:0}
B.cqF.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cqG.prototype={
$0(){return this.a.cy=A.ao(this.b)},
$S:0}
B.cqQ.prototype={
$1(d){return A.Md(A.a([A.bFs(D.cNa,new B.cqO(d)),A.bFs(D.cO0,new B.cqP(d))],x.p),D.cMW)},
$S:144}
B.cqO.prototype={
$0(){return A.U(this.a,!1).V("ficheiros")},
$S:0}
B.cqP.prototype={
$0(){return A.U(this.a,!1).V("pasta")},
$S:0}
B.cqT.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.y=null
w.z=0
w.Q=J.au(this.b)
w.at=w.as=null},
$S:0}
B.cqV.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.m(new B.cqR(w,d,e,f))},
$S:2072}
B.cqR.prototype={
$0(){var w,v=this,u=v.a,t=u.z=v.b,s=u.Q=v.c
u.y=t===0?null:t/s
w=v.d
u.x=w.length===0?"Conclu\xeddo.":'A importar "'+w+'" ('+(t+1)+"/"+s+")\u2026"},
$S:0}
B.cqU.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.m(new B.cqS(w,d))},
$S:109}
B.cqS.prototype={
$0(){var w=this.a
w.y=(w.z+this.b)/w.Q},
$S:0}
B.cqW.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.as=w.b
v.at=w.c},
$S:0}
B.cqX.prototype={
$0(){var w=this.a
w.w=!1
w.as=C.x
w.at=A.a(["Erro ao importar: "+A.ao(this.b)],x.s)},
$S:0}
B.cqN.prototype={
$1(d){return new A.dD(new B.cqM(this.a,this.b,this.c),null)},
$S:13}
B.cqM.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.x(d).ok.Q
if(o==null)o=p
else{w=A.x(d).ax
v=w.rx
o=o.a0(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.P(this.b.r),s=x.r;t.n();){r=t.gt(t)
q=r.b
u.push(new A.b2(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p,p),C.ac,p,s))}t=x.p
u=A.D(A.a([o,C.H,new A.N(p,44,new A.bM(v,p,u,new B.cqJ(w,e),C.AV,p,!0,p,x.B),p)],t),C.A,C.j,C.F,0,C.t)
v=A.ax(!1,D.cS1,p,p,!0,p,p,new B.cqK(d),p,p)
return A.aP(A.a([v,A.aZ(C.m4,w.a==null?p:new B.cqL(w,d),p)],t),p,p,p,u,p,p,p,D.cMd)},
$S:14}
B.cqJ.prototype={
$1(d){return this.b.$1(new B.cqI(this.a,d))},
$S:5}
B.cqI.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cqK.prototype={
$0(){return A.U(this.a,!1).b8()},
$S:0}
B.cqL.prototype={
$0(){return A.U(this.b,!1).V(this.a.a)},
$S:0}
B.bZj.prototype={
$0(){var w=this.a
return w.m(new B.bZi(w))},
$S:0}
B.bZi.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b7f.prototype={
$1(d){return C.i.bg(d,"Aviso")},
$S:10}
B.dq4.prototype={
$0(){var w,v,u,t,s=null,r=this.a,q=r.c
if(q==null)w=s
else{q=q.a
w=q.charCodeAt(0)==0?q:q}if(r.d==="s"&&w!=null){v=A.c1(w,s)
w=v==null||v<0||v>=this.b.length?s:this.b[v]}while(q=r.a,u=q.length,t=r.b,u<=t)q.push(s)
q[t]=w
r.b=t+1
r.c=null},
$S:0}
B.dvK.prototype={
$1(d){var w,v,u=this.a.h(0,d)
if(u==null||u>=J.au(this.b))return null
w=J.q(this.b,u)
v=w==null?null:C.i.M(w)
return v==null||v.length===0?null:v},
$S:248}
B.dvI.prototype={
$1(d){var w=this.a.$1(d),v=w==null?null:A.fB(w)
return v==null||!isFinite(v)?null:v},
$S:175}
B.dvJ.prototype={
$1(d){var w=this.a.$1(d)
return w==null?null:w*100},
$S:175}
B.dvH.prototype={
$1(d){return C.f.a4(d*100)/100},
$S:2}
B.dyv.prototype={
$2(d,e){var w=A.n(J.q(d,"num_loja"))
return this.a.c5(0,w+"|"+e,new B.dyw(w,e))},
$S:2073}
B.dyw.prototype={
$0(){return A.V(["num_loja",this.a,"dia",this.b,"entradas_sscc",0,"entradas_unidades",0,"saidas_sscc",0,"saidas_unidades",0],x.N,x.z)},
$S:258}
B.dys.prototype={
$0(){return A.aB(x.N)},
$S:585}
B.dyt.prototype={
$0(){return A.aB(x.N)},
$S:585}
B.dyu.prototype={
$2(d,e){return C.i.af(A.n(J.q(d,"dia")),A.n(J.q(e,"dia")))},
$S:602}
B.bhH.prototype={
$0(){var w=x.z
return this.a.aD("benchmark_gravar",A.V(["p_linhas",this.b],x.N,w),w)},
$S:167}
B.bhI.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:s=t.a,r=t.r,q=t.f,p=t.d,o=t.e,n=x.z,m=t.c,l=m!=null,k=t.b,j=q==null
case 3:i=s.a
h=k.length
if(i>=h){w=1
break}g=i+1
s.a=g
f=k[i]
e="ao gravar o lote "+g+" de "+h
w=l&&m.length!==0?5:7
break
case 5:w=8
return A.e(B.rf(e,new B.bhJ(p,o,f,m),D.oC,3,n),$async$$0)
case 8:w=6
break
case 7:w=9
return A.e(B.rf(e,new B.bhK(p,o,f),D.oC,3,n),$async$$0)
case 9:case 6:d=s.b+f.length
s.b=d
if(!j)q.$2(d,r)
w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.bhJ.prototype={
$0(){var w=this
return w.a.W(w.b).td(w.c,w.d)},
$S:167}
B.bhK.prototype={
$0(){return this.a.W(this.b).dt(0,this.c)},
$S:167}
B.bhD.prototype={
$0(){return B.Rs(this.a,this.c.z,this.b)},
$S:1}
B.bhE.prototype={
$0(){var w,v=$.S().b
v===$&&A.c()
w=x.z
return v.aD("relex_stock_seccao_gravar",A.V(["p_num_loja",this.a],x.N,w),w)},
$S:167}
B.bhF.prototype={
$0(){return B.Rs("edificios",null,this.a)},
$S:1}
B.bhG.prototype={
$0(){return B.baz(this.a)},
$S:1}
B.bhu.prototype={
$0(){var w=$.S().b
w===$&&A.c()
return w.W(this.a.c).dQ(0).Z("num_loja",this.b)},
$S:167}
B.bhv.prototype={
$0(){var w=$.S().b
w===$&&A.c()
w=w.W(this.a.c).dQ(0).Z("num_loja",this.b)
return A.da(w.ca(w.cb("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:167}
B.bhw.prototype={
$0(){var w=$.S().b
w===$&&A.c()
return w.W(this.a.c).dQ(0).Z("num_loja",this.b)},
$S:167}
B.bhL.prototype={
$1(d){return A.a1(J.q(d,this.a))},
$S:589}
B.bhM.prototype={
$1(d){return d!==this.a},
$S:10}
B.bhA.prototype={
$1(d){return A.n(J.q(d,"dia"))},
$S:44}
B.bhB.prototype={
$2(d,e){return C.i.af(d,e)<0?d:e},
$S:272}
B.bhx.prototype={
$0(){var w=J.q(this.a,"periodo_fim"),v=A.n(w==null?"":w)
return v.length!==0&&C.i.af(v,this.b)<0?v:this.b},
$S:51}
B.bhC.prototype={
$2(d,e){var w=e===0?1:d/e
return this.a.$1(w)},
$S:312}
B.dqE.prototype={
$1(d){var w=this.a.h(0,d)
return J.e2(w==null?"":w).length===0},
$S:10}
B.dqF.prototype={
$1(d){var w=this.a.h(0,d)
return A.n(w==null?"":w)},
$S:24}
B.dnZ.prototype={
$1(d){return C.e.eC(d,new B.do0(this.a))},
$S:579}
B.do0.prototype={
$1(d){return C.e.b5(this.a,new B.do_(d))},
$S:10}
B.do_.prototype={
$1(d){return C.i.l(d,this.a)},
$S:10}
B.duJ.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.h6(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.zd(t,new A.v(A.n1(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.fq(0,n)},
$S:49}
B.duK.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.fq(0,D.ca3)},
$S:49};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_2u
w(B,"enJ","dKh",2)
var t
v(t=B.ady.prototype,"gb9o","HX",0)
v(t,"gbhW","Ir",0)
u(t,"gbhR","bhS",1)
w(B,"enM","b00",3)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.a9,[B.Ex,B.abe])
w(A.ab,[B.ady,B.aJD])
w(A.IB,[B.cqH,B.cqE,B.cqF,B.cqG,B.cqO,B.cqP,B.cqT,B.cqR,B.cqS,B.cqW,B.cqX,B.cqI,B.cqK,B.cqL,B.bZj,B.bZi,B.dq4,B.dyw,B.dys,B.dyt,B.bhH,B.bhI,B.bhJ,B.bhK,B.bhD,B.bhE,B.bhF,B.bhG,B.bhu,B.bhv,B.bhw,B.bhx])
w(A.tA,[B.cqQ,B.cqV,B.cqU,B.cqN,B.cqJ,B.b7f,B.dvK,B.dvI,B.dvJ,B.dvH,B.bhL,B.bhM,B.bhA,B.dqE,B.dqF,B.dnZ,B.do0,B.do_,B.duJ,B.duK])
w(A.Qi,[B.cqM,B.dyv,B.dyu,B.bhB,B.bhC])
v(B.aot,A.at)
w(A.aj,[B.anG,B.DF,B.auN,B.rx])})()
A.aXP(b.typeUniverse,JSON.parse('{"abe":{"a9":[],"o":[]},"Ex":{"a9":[],"o":[]},"ady":{"ab":["Ex"]},"aJD":{"ab":["abe"]},"aot":{"at":[],"o":[]},"DF":{"cN":[]}}'))
var y={g:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.',b:"N\xe3o foram encontradas linhas de dados v\xe1lidas."}
var x=(function rtii(){var w=A.ay
return{r:w("b2<d>"),x:w("ai<~>"),D:w("auN"),I:w("B<b2<d>>"),n:w("B<hn>"),R:w("B<kX>"),G:w("B<A<a2<d,@>>>"),t:w("B<a2<d,@>>"),i:w("B<rx>"),s:w("B<d>"),p:w("B<o>"),S:w("B<ky>"),F:w("B<rQ>"),m:w("B<d?>"),J:w("A<a2<d,@>>"),e:w("A<rx>"),E:w("A<ky>"),j:w("A<@>"),L:w("A<b>"),P:w("a2<d,@>"),M:w("a6<a2<d,@>,d>"),K:w("aj"),o:w("rx"),O:w("+aplicados,propostos(b,b)"),B:w("bM<d>"),C:w("bv<d>"),N:w("d"),Q:w("eO"),_:w("pm<jX>"),y:w("dj<d>"),U:w("cn<A<ky>>"),a:w("GS<b8>"),g:w("bp<A<ky>>"),u:w("jd<A<d?>>"),v:w("u"),z:w("@"),q:w("b"),V:w("anG?"),X:w("aj?"),Z:w("rx?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aKP=new B.DF("O export veio cortado (excedeu o volume) e n\xe3o foi importado: os dados que j\xe1 estavam continuam. Exporta-o de novo.")
D.aKQ=new B.DF("O Benchmark \xe9 sempre o ano todo: exporta desde 1 de janeiro. Os dados que j\xe1 estavam continuam.")
D.aKR=new B.DF(y.b)
D.aKS=new B.DF("O ficheiro n\xe3o indica o per\xedodo (filtro de datas DAT_REF). Exporta-o de novo com o ano todo.")
D.oC=new A.ch(3e6)
D.MQ=new A.ch(5e6)
D.aWZ=new A.ch(8e4)
D.b6i=new A.ar(58244,"MaterialIcons",!0)
D.b88=new A.aX(C.a_i,null,null,null,null)
D.b8W=new A.aX(C.AK,18,C.hC,null,null)
D.bcy=new E.oS("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.bcz=new E.oS("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.bcA=new E.oS("O ficheiro n\xe3o tem linhas de dados.")
D.bcC=new E.oS("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.bcD=new E.oS("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.bcE=new E.oS("O nome do ficheiro tem de come\xe7ar pela data do export (AAAAMMDD), por exemplo 20261214_VENDAS.xlsx: \xe9 dela que se sabe at\xe9 que dia h\xe1 vendas.")
D.bcF=new E.oS(y.b)
D.a1a=new E.oS(y.g)
D.c1G=w(["loja","seccao","sub-seccao","tipo","vendas","vendas prog","quantidades"],x.s)
D.ca2=w([],x.n)
D.ca3=w([],x.S)
D.caE=w(["Aviso: ficheiro sem movimentos \u2014 nada a importar."],x.s)
D.cn8={relex:0,opcom:1,reserva:2,promessa:3,valorizacoes:4,preparar:5,localizacao_oc:6,edificios:7}
D.cj8=new A.ap(D.cn8,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_valorizacoes_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.ay("ap<d,d>"))
D.cwo=new A.afY(0,0)
D.co1={ADJ_DEPART_CUSTOMER_ORDER:0,ADJ_DEPART_MANUFACTURER_RECALL:1,ADJ_STORE_TRANSFER:2,ADJ_WHD_STORE:3,ADJ_WHD_CHA:4}
D.cDW=new A.eL(D.co1,5,A.ay("eL<d>"))
D.cIM=new A.al(!0,C.hC,null,null,null,null,null,C.bJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cMd=new A.L("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cMW=new A.L("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cNa=new A.L("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cO0=new A.L("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cS1=new A.L("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eyD","e_t",()=>A.bn("^\\s*(\\d+)\\s*-\\s*(.+?)\\s*$",!0,!1,!1))
w($,"eyz","e_p",()=>A.bn("DAT_REF\\s+(\\d{2})-(\\d{2})-(\\d{4})\\s*-\\s*(\\d{2})-(\\d{2})-(\\d{4})",!0,!1,!1))
w($,"eti","dXy",()=>A.bn("^(\\d{4})(\\d{2})(\\d{2})",!0,!1,!1))
w($,"etj","dXz",()=>A.bn("sem(\\d{1,2})",!1,!1,!1))
w($,"eyH","dIL",()=>A.bn("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"eyI","e_v",()=>A.bn("Store\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"eyF","dIJ",()=>A.bn("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"eyG","dIK",()=>A.bn("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"eyE","e_u",()=>A.bn("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"eyJ","e_w",()=>A.bn("\\s*-\\s*$",!0,!1,!1))
w($,"eyC","e_s",()=>A.bn("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"eyB","e_r",()=>A.bn("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["bWPi7qGRW0BUHOeSZXs+E1UHEwg="]=a.current})($__dart_deferred_initializers__);