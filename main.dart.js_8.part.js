((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dK7(){return new B.De(null)},
De:function De(d){this.a=d},
aaH:function aaH(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.c=_.a=_.ch=_.ay=_.z=_.y=null},
cdd:function cdd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cda:function cda(d){this.a=d},
cdb:function cdb(d,e){this.a=d
this.b=e},
cdc:function cdc(d,e){this.a=d
this.b=e},
cdm:function cdm(){},
cdk:function cdk(d){this.a=d},
cdl:function cdl(d){this.a=d},
cdo:function cdo(d){this.a=d},
cdp:function cdp(d){this.a=d},
cdn:function cdn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cdq:function cdq(d,e){this.a=d
this.b=e},
cdr:function cdr(d,e){this.a=d
this.b=e},
cdj:function cdj(d,e,f){this.a=d
this.b=e
this.c=f},
cdi:function cdi(d,e,f){this.a=d
this.b=e
this.c=f},
cdf:function cdf(d,e){this.a=d
this.b=e},
cde:function cde(d,e){this.a=d
this.b=e},
cdg:function cdg(d){this.a=d},
cdh:function cdh(d,e){this.a=d
this.b=e},
a8x:function a8x(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFP:function aFP(){this.d=!1
this.c=this.a=null},
bPp:function bPp(d){this.a=d},
bPo:function bPo(d){this.a=d},
aFQ:function aFQ(d,e,f){this.c=d
this.d=e
this.a=f},
Z9(d){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Z9=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}w=3
return A.c(A.yZ("vw_edificio_resumo"),$async$Z9)
case 3:t=a1
w=4
return A.c(A.yZ("vw_edificio_top_av_za_pc"),$async$Z9)
case 4:s=a1
r=new B.b53()
q=new A.F(Date.now(),0,!1)
p=C.i.D(C.f.j(A.D(q)),4,"0")+"-"+C.i.D(C.f.j(A.J(q)),2,"0")+"-"+C.i.D(C.f.j(A.S(q)),2,"0")
o=A.a([],x.t)
for(q=x.N,n=x.z,m=J.H(t),l=0;l<6;++l){k=D.bP6[l]
j=k==="rl"?t:s
i=r.$2(j,k+"_pct_top0")
h=r.$2(j,k+"_pct_top1")
g=r.$2(j,k+"_pct_top2")
f=r.$2(j,k+"_pct_top0_ou_top2")
if(i==null&&h==null&&g==null)continue
e=A.ad(m.h(t,"n_"+k))
e=e==null?null:C.h.A(e)
o.push(A.W(["num_loja",d,"data",p,"corredor",k.toUpperCase(),"n_linhas",e,"pct_top0",i,"pct_top1",h,"pct_top2",g,"pct_top0_ou_top2",f,"capturado_em",new A.F(Date.now(),0,!1).mE().e0()],q,n))}if(o.length===0){w=1
break}q=$.R().b
q===$&&A.b()
w=5
return A.c(q.V("edificio_top_diario").tT(o,"num_loja,data,corredor"),$async$Z9)
case 5:case 1:return A.k(u,v)}})
return A.l($async$Z9,v)},
b54(d){var w=0,v=A.m(x.H),u,t,s
var $async$b54=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.R().b
t===$&&A.b()
s=x.z
w=3
return A.c(t.aZ("edificio_top_seccao_gravar",A.W(["p_num_loja",d],x.N,s),s),$async$b54)
case 3:case 1:return A.k(u,v)}})
return A.l($async$b54,v)},
b53:function b53(){},
x8(d,e,f){var w=D.WL,v=3
return B.dKb(d,e,f,f)},
dKb(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$x8=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:l=D.WL
k=3
r=1,o=x.H
case 3:t=7
w=10
return A.c(e.$0(),$async$x8)
case 10:n=i
u=n
w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
n=A.Q(j)
w=n instanceof A.e9?11:13
break
case 11:q=n
p=q.b==="57014"
if(!p)throw j
if(r>=k)throw A.t(new E.pm("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.h(r)+" tentativas). Tenta outra vez daqui a pouco."))
n=r
w=14
return A.c(A.dQ(new A.cc(C.h.ad(l.a*n)),null,o),$async$x8)
case 14:w=12
break
case 13:throw j
case 12:w=9
break
case 6:w=2
break
case 9:case 4:++r
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$x8,v)},
bc4(d,e,f){return B.dKf(d,e,f)},
dKf(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$bc4=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:k={}
j=$.R().b
j===$&&A.b()
t=J.H(d)
s=t.gv(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.dU(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bc5(k,r,e,j,f,null,s)
if(4<o)o=4
l=J.hH(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.c(A.eZ(l,x.H),$async$bc4)
case 3:case 1:return A.k(u,v)}})
return A.l($async$bc4,v)},
Df(d,e,f){return B.dKe(d,e,f)},
dKe(d,e,f){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$Df=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.R()
k=l.b
k===$&&A.b()
k=k.V("import_runs")
p=d.a
o=d.e.length
n=d.w.length
l=l.b.gd8().e.a
l=l==null?null:l.r
l=l==null?null:l.a
w=3
return A.c(k.df(0,A.W(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",l,"num_loja",f],x.N,x.X)),$async$Df)
case 3:l=null
switch(p){case"reserva_moradas":l="reserva"
break
case"promessa_encomendas":l="promessa"
break
case"valorizacoes_pendentes":l="valorizacoes"
break
case"promessa_linhas_preparar":l="preparar"
break
case"promessa_linhas_localizadas_oc":l="localizacao_oc"
break
case"relex_linhas_preparadas":break
case"lean_pedidos_nao_valorizados":break
case"lean_quebras":break
case"reserva_eml_buffer":break
case"reserva_contentores":break
case"lean_triagem":break
case"lean_otif_semanal":break
case"lean_rupturas_visuais":break
case"lean_preparacao_on_time":break
case"relex_disponibilidade":break
case"lean_rupturas_visuais_dpt":break
case"lean_rupturas_visuais_dpt_lista_ref":break
default:l=C.i.bp(p,"opcom_")?"opcom":"relex"
break}r=l
if(r==null){u=null
w=1
break}q=null
t=5
w=8
return A.c(B.x8("ao registar o resumo do hist\xf3rico",new B.bc1(r,f,d),x.H),$async$Df)
case 8:t=2
w=7
break
case 5:t=4
j=s.pop()
q="Aviso: os dados de "+d.b+" foram importados, mas n\xe3o foi poss\xedvel guardar o resumo do hist\xf3rico (servidor ocupado). Importa outra vez mais tarde para o registar."
w=7
break
case 4:w=2
break
case 7:w=r==="reserva"?9:10
break
case 9:t=12
w=15
return A.c(B.x8("ao registar o resumo dos edif\xedcios",new B.bc2(f),x.H),$async$Df)
case 15:t=2
w=14
break
case 12:t=11
i=s.pop()
if(q==null)q="Aviso: a Reserva foi importada, mas n\xe3o foi poss\xedvel guardar o resumo dos edif\xedcios no hist\xf3rico (servidor ocupado)."
w=14
break
case 11:w=2
break
case 14:t=17
w=20
return A.c(B.Z9(f),$async$Df)
case 20:t=2
w=19
break
case 17:t=16
h=s.pop()
w=19
break
case 16:w=2
break
case 19:t=22
w=25
return A.c(B.b54(f),$async$Df)
case 25:t=2
w=24
break
case 22:t=21
g=s.pop()
w=24
break
case 21:w=2
break
case 24:w=26
return A.c(B.bbY(f),$async$Df)
case 26:l=a1
u=l==null?q:l
w=1
break
case 10:u=q
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Df,v)},
bbY(d){return B.dK8(d)},
dK8(d){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bbY=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.bAa(d),$async$bbY)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aB(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aB(q,""+r.b+" para validar")
p=q
q=J.rp(p,", ")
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
return A.l($async$bbY,v)},
bc3(d){var w,v
for(w=0;w<28;++w){v=C.Fl[w]
if(v.a===d)return v}return null},
a_I(d,e){var w=0,v=A.m(x.F),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a_I=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=B.bc3(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aD(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.q)(r),++p){o=r[p]
n=J.H(o)
m=n.h(o,"num_loja")
if(A.h(m==null?"":m).length!==0)s.F(0,A.h(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.b8h)
s=A.dq(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.p()){w=6
break}m=s.d
w=7
return A.c(B.x8("ao apagar as linhas anteriores",new B.bbZ(d,m==null?n.a(m):m),q),$async$a_I)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a_k)
w=j.ay?8:10
break
case 8:l=A.aD(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.q)(s),++p){q=J.p(s[p],"morada")
k=A.h(q==null?"":q).split("-")
if(k.length>=2)l.F(0,k[0]+"-"+k[1])}s=A.dq(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.p()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.c(B.x8("ao apagar as linhas anteriores (zona "+n+")",new B.bc_(d,t,n),r),$async$a_I)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.c(B.x8("ao apagar as linhas anteriores",new B.bc0(d,t),x.z),$async$a_I)
case 14:case 9:u=B.dgX(d.e,t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_I,v)},
dK9(d,e){var w,v=B.bc3(d.a)
if(v==null||!v.ch)return d.e
w=e==null?d.y:e
if(w==null)throw A.t(D.a_k)
return B.dgX(d.e,w)},
dKg(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.bc3(d.a)
if(w==null)return o
if(w.at){v=d.y
if(v==null)return y.c
if(v!==f){u=d.x
return"Este ficheiro \xe9 da loja "+(u==null?v:u)+" ("+v+n+f+")."}return o}t=w.Q
if(t==null)return o
s=w.as?f:e
if(s==null)return"N\xe3o foi poss\xedvel confirmar a tua loja \u2014 tenta mais tarde."
u=d.e
r=x.y
q=r.i("ac<B.E>")
p=A.da(new A.ac(new A.dg(new A.a5(u,new B.bc8(t),A.a_(u).i("a5<1,d?>")),r),new B.bc9(s),q),q.i("B.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.am(0,", ")+n+s+")."},
dgX(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.q)(d),++t){s=d[t]
r=A.A1(null,null,v,u)
r.t(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
dKa(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.bc(w))throw A.t(D.b8l)
return w},
dKc(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dAO().kB(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.er(w,null)
if(v<1||v>53)return d
u=A.a1(A.D(new A.F(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aM(0-A.cl(A.cH(u)-1,0,0,0,0,0).a).aM(A.cl((v-1)*7,0,0,0,0,0).a)
s=A.a1(A.D(t),A.J(t),A.S(t),0,0,0,0,0).e0()
w=A.a([],x.t)
for(r=J.P(d),q=x.N,p=x.z;r.p();){o=r.gu(r)
n=A.A1(null,null,q,p)
n.t(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
zT(d,e,f,g,h){return B.dKd(d,e,f,g,h)},
dKd(b6,b7,b8,b9,c0){var w=0,v=A.m(x.C),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$zT=A.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b0=0
b1=x.s
b2=A.a([],b1)
b3=A.a([],b1)
b1=J.H(b6),f=c0!=null,e=x.H,d=x.J,a0=x.e,a1=0
case 3:if(!(a1<b1.gv(b6))){w=5
break}r=b1.h(b6,a1)
b9.$3(a1,b1.gv(b6),r.b)
t=7
w=10
return A.c(r.rs(),$async$zT)
case 10:q=c2
w=11
return A.c(A.dQ(D.aTy,null,e),$async$zT)
case 11:w=12
return A.c(A.aWx(B.e03(),q,null,d,a0),$async$zT)
case 12:p=c2
a2=J.P(p)
case 13:if(!a2.p()){w=14
break}o=a2.gu(a2)
n=J.as(p)>1?r.b+" ("+o.b+")":r.b
t=16
m=B.dKg(o,b7,b8)
if(m!=null){J.aB(b3,A.h(n)+": "+m)
w=13
break}l=B.bc3(o.a)
k=b8
a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&f?19:20
break
case 19:w=21
return A.c(c0.$2(o,n),$async$zT)
case 21:k=c2
if(k==null){J.aB(b3,A.h(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&k!=null?22:24
break
case 22:a4=B.dgX(o.e,k)
w=23
break
case 24:a3=l
w=(a3==null?null:a3.ch)===!0?25:27
break
case 25:c2=B.dK9(o,b8)
w=26
break
case 27:w=28
return A.c(B.a_I(o,b8),$async$zT)
case 28:case 26:a4=c2
case 23:j=a4
a3=l
if((a3==null?null:a3.db)===!0)j=B.dKc(j,r.b)
j=B.dKa(j,l)
a3=j
a5=o.c
w=29
return A.c(B.bc4(a3,o.d,a5),$async$zT)
case 29:a5=r.b
a3=k
if(a3==null)a3=o.y
w=30
return A.c(B.Df(o,a5,a3),$async$zT)
case 30:i=c2;++b0
a3=A.h(n)
a5=o.b
a6=J.as(j)
a7=B.e12(o)
a8=i==null?"":"\n"+i
J.aB(b2,a3+" \u2014 "+a5+" ("+a6+" registos)"+a7+a8)
t=7
w=18
break
case 16:t=15
b4=s.pop()
h=A.Q(b4)
J.aB(b3,A.h(n)+": "+A.h(h))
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
b5=s.pop()
g=A.Q(b5)
J.aB(b3,r.b+": "+A.h(g))
w=9
break
case 6:w=2
break
case 9:case 4:++a1
w=3
break
case 5:b9.$3(b1.gv(b6),b1.gv(b6),"")
u=new B.ar1(b2,b3)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zT,v)},
d7t(d){return B.dXb(d)},
dXb(d){var w=0,v=A.m(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$d7t=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=E.dws(d)
if(m.gTI().a===0)throw A.t(D.b8m)
r=A.a([],x.i)
o=m.gTI(),o=new A.bE(o,o.r,o.e,A.w(o).i("bE<2>"))
case 3:if(!o.p()){w=4
break}q=o.d.gaM_(0)
p=B.dV3(q)
if(p==null){w=3
break}t=6
k=J
j=r
w=9
return A.c(B.d7u(q,p),$async$d7t)
case 9:k.aB(j,f)
t=2
w=8
break
case 6:t=5
l=s.pop()
if(!(A.Q(l) instanceof E.pm))throw l
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.as(r)===0)throw A.t(D.b8i)
u=r
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$d7t,v)},
d7u(c4,c5){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$d7u=A.i(function(c6,c7){if(c6===1)return A.j(c7,v)
for(;;)switch(w){case 0:c2=c5.d
c3=c2+1
if(c4.length<=c3)throw A.t(D.b8j)
if(c5.z!=null){t=c4[1]
s=B.dkk(B.Ng(1<t.length?t[1]:null))
t=c4[1]
r=B.dkk(B.Ng(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.v(t,x.P)
o=A.a([],x.t)
n=x.z
m=A.v(t,n)
for(l=c5.CW,k=null,j=null,i=null,h=0;h<c2;++h){g=c4[h]
f=B.Ng(0<g.length?g[0]:null)
if(typeof f!="string")continue
if(l)i=i==null?B.dwo(f):i
if(A.jp(f,"storeName2",0)){e=$.dmy().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
k=C.i.S(d)
g=g[2]
g.toString
j="ST"+g}}else if(A.jp(f,"magasin",0)){e=$.dmw().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.D(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}else if(A.jp(f,"lojaFinal",0)){e=$.dmx().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.D(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}}c2=c5.x,g=A.a_(c2).i("a5<1,d>"),d=c2.length!==0,a0=c5.w,a1=a0!=null,a2=r!=null,a3=s!=null,a4=c5.y,a5=a4.length,a6=c5.e,a7=a6.length,a8=c5.cx,a9=a8!=null,b0=x.H,h=c3
case 3:if(!(h<c4.length)){w=5
break}w=C.f.a1(h-c3,500)===0?6:7
break
case 6:w=8
return A.c(A.dQ(C.bi,null,b0),$async$d7u)
case 8:case 7:b1=c4[h]
if(B.dXA(b1,a7)){w=4
break}if(a9)if(B.aW3(B.Ng(0<b1.length?b1[0]:null))===a8){w=4
break}f=B.Ng(0<b1.length?b1[0]:null)
b2=typeof f=="string"
if(b2&&l)i=i==null?B.dwo(f):i
if(b2)b3=A.jp(f,"storeName2",0)
else b3=!1
if(b3){e=$.dmy().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
k=C.i.S(b3)
b2=b2[2]
b2.toString
j="ST"+b2}w=4
break}if(b2)b3=A.jp(f,"magasin",0)
else b3=!1
if(b3){e=$.dmw().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.D(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b3=A.jp(f,"lojaFinal",0)
else b3=!1
if(b3){e=$.dmx().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.D(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b2=A.jp(f,"Filtros aplicados",0)
else b2=!1
if(b2){w=4
break}b4=A.v(t,n)
for(b5=0;b5<a7;++b5){b6=a6[b5]
b7=b6.a
if(b7==null)continue
b4.k(0,b7,B.dUJ(B.Ng(b5<b1.length?b1[b5]:null),b6.b))}for(b8=0;b8<a5;++b8){b7=a4[b8]
if(b4.h(0,b7)==null||J.r(b4.h(0,b7),""))b4.k(0,b7,m.h(0,b7))
else m.k(0,b7,b4.h(0,b7))}if(a3)b4.k(0,"periodo_inicio",s)
if(a2)b4.k(0,"periodo_fim",r)
if(C.e.b9(c2,new B.d7v(b4))){w=4
break}b9=!a1||a0.length===0
if(!d||b9){o.push(b4)
w=4
break}c0=new A.a5(c2,new B.d7w(b4),g).am(0,"||")
if(p.au(0,c0))q.push("Linha "+(h+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c0,b4)
case 4:++h
w=3
break
case 5:if(p.a===0)c1=o
else{c2=p.$ti.i("ba<2>")
c2=A.I(new A.ba(p,c2),c2.i("B.E"))
c2.$flags=1
c1=c2}if(c1.length===0)throw A.t(D.b8n)
u=new B.xz(c5.a,c5.b,c5.c,a0,c1,s,r,q,k,j,i)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$d7u,v)},
e12(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
dwo(d){var w,v,u,t,s,r,q,p=null,o=$.dDC().kB(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.er(v,p)
u=w[2]
u.toString
u=A.er(u,p)
t=w[1]
t.toString
s=A.a1(v,u,A.er(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.er(v,p)
u=w[5]
u.toString
u=A.er(u,p)
w=w[4]
w.toString
r=A.a1(v,u,A.er(w,p)-1,0,0,0,0,0)
q=!r.dc(s)?r:s}else q=s
return C.i.D(C.f.j(A.D(q)),4,"0")+"-"+C.i.D(C.f.j(A.J(q)),2,"0")+"-"+C.i.D(C.f.j(A.S(q)),2,"0")},
dV3(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=C.Fl[v]
t=u.d
if(t>=d.length)continue
s=d[t]
t=A.a([],w)
for(r=s.length,q=0;q<s.length;s.length===r||(0,A.q)(s),++q)t.push(B.dX0(B.Ng(s[q])))
t=new B.d4W(t)
if(!t.$1(u.f)){r=u.r
t=r.length!==0&&t.$1(r)}else t=!0
if(t)return u}return null},
dXA(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.Ng(d[w])!=null)return!1
return!0},
Ng(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dk){w=v.a.j(0)
return C.i.S(w)==="#"?null:w}if(v instanceof A.kw)return v.a
if(v instanceof A.ko)return v.a
if(v instanceof A.rE)return v.a
if(v instanceof A.qk)return A.a1(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.ql)return A.a1(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.pK)return v.aEx()
if(v instanceof A.ph)return v.a
return v.j(0)},
dUJ(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.aW3(d)
return w==null||w.length===0?t:w
case 1:return B.d3e(d)
case 2:v=B.d3e(d)
return v==null?t:C.h.ad(v)
case 3:if(A.q0(d))return d
u=B.d3e(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.S(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dkk(d)
case 5:return B.dW4(d)
case 6:return B.dV8(d)
case 7:u=B.d3e(d)
return u==null?t:u*100
case 8:return B.dY_(d)
case 9:return B.dX7(d)
case 10:return B.dXC(d)
case 11:return B.dX6(d)}},
dW4(d){var w,v,u
if(d instanceof A.cc)w=d
else w=d instanceof A.F?A.cl(0,A.cY(d),0,0,A.di(d),0):null
if(w==null)return null
v=w.a
u=C.f.ai(v,36e8)
v=C.f.ai(v,6e7)
return C.i.D(C.f.j(u%24),2,"0")+":"+C.i.D(C.f.j(v%60),2,"0")},
dV8(d){if(d instanceof A.cc)return C.f.ai(d.a,1000)/6e4
if(d instanceof A.F)return A.cY(d)*60+A.di(d)
return null},
aW3(d){if(d==null)return null
if(typeof d=="string")return C.i.S(d)
if(typeof d=="number"&&d===C.h.f4(d))return C.f.j(C.h.A(d))
if(d instanceof A.F)return d.e0()
return C.i.S(J.dN(d))},
d3e(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.S(d)
v=A.aN(w,",",".")
if(v.length===0)return null
return A.ddg(v)}return null},
dkk(d){var w
if(d==null)return null
if(d instanceof A.F)return B.dwS(d)
if(typeof d=="string"){w=A.o_(C.i.S(d))
return w==null?null:B.dwS(w)}return null},
dwS(d){return""+A.D(d)+"-"+C.i.D(C.f.j(A.J(d)),2,"0")+"-"+C.i.D(C.f.j(A.S(d)),2,"0")},
dY_(d){var w
if(d instanceof A.F)return d.e0()
if(typeof d=="string"){w=A.o_(C.i.S(d))
return w==null?null:w.e0()}return null},
dXC(d){var w=B.aW3(d)
if(w==null)return null
return C.i.S(C.i.kY(w,$.dDD(),""))},
dX7(d){var w,v,u=B.aW3(d)
if(u==null)return null
w=$.dDB().kB(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
dX6(d){var w,v,u=B.aW3(d)
if(u==null)return null
w=$.dDA().kB(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
dX0(d){var w,v,u,t=d==null?null:J.dN(d)
if(t==null)t=""
w=C.i.S(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.aN(w,t,u)}return w},
bc5:function bc5(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bc6:function bc6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bc7:function bc7(d,e,f){this.a=d
this.b=e
this.c=f},
bc1:function bc1(d,e,f){this.a=d
this.b=e
this.c=f},
bc2:function bc2(d){this.a=d},
bbZ:function bbZ(d,e){this.a=d
this.b=e},
bc_:function bc_(d,e,f){this.a=d
this.b=e
this.c=f},
bc0:function bc0(d,e){this.a=d
this.b=e},
bc8:function bc8(d){this.a=d},
bc9:function bc9(d){this.a=d},
ar1:function ar1(d,e){this.b=d
this.c=e},
xz:function xz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
d7v:function d7v(d){this.a=d},
d7w:function d7w(d){this.a=d},
d4W:function d4W(d){this.a=d},
d4Y:function d4Y(d){this.a=d},
d4X:function d4X(d){this.a=d},
dkI(){var w=0,v=A.m(x.E),u,t,s,r
var $async$dkI=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.bg($.bu,x.g)
t=new A.cf(s,x.R)
new A.FD(r,"change",!1,x.a).gL(0).cW(new B.dbq(r,t),x.H)
r.addEventListener("cancel",A.iw(new B.dbr(r,t)))
r.click()
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dkI,v)},
dbq:function dbq(d,e){this.a=d
this.b=e},
dbr:function dbr(d,e){this.a=d
this.b=e},
PO(d,e,f){return B.dJN(d,e,f)},
dJN(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$PO=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.cdB.h(0,d)
if(k==null){w=1
break}w=3
return A.c(A.yZ(k),$async$PO)
case 3:p=h
o=x.N
n=x.K
m=A.v(o,n)
m.k(0,"origem",d)
m.k(0,"metricas",p)
if(f!=null)m.k(0,"num_loja",f)
r=m
w=e!=null?4:5
break
case 4:t=7
m=$.R().b
m===$&&A.b()
m=m.V("metricas_historico")
q=A.dY(r,o,n)
J.bk(q,"data_referencia",e)
w=10
return A.c(m.df(0,q),$async$PO)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.Q(j) instanceof A.e9))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.R().b
q===$&&A.b()
w=11
return A.c(q.V("metricas_historico").df(0,r),$async$PO)
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$PO,v)},
bAa(d){var w=0,v=A.m(x.O),u,t,s,r,q,p
var $async$bAa=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=$.R().b
q===$&&A.b()
t=x.z
p=x.j
w=3
return A.c(q.aZ("sscc_gerar_acertos",A.W(["p_num_loja",d],x.N,t),t),$async$bAa)
case 3:s=p.a(f)
q=J.H(s)
if(q.ga3(s)){u=D.cpZ
w=1
break}r=x.P.a(q.gL(s))
q=J.H(r)
t=A.ad(q.h(r,"aplicados"))
t=t==null?null:C.h.A(t)
if(t==null)t=0
q=A.ad(q.h(r,"propostos"))
q=q==null?null:C.h.A(q)
u=new A.acS(t,q==null?0:q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bAa,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[12]
E=c[8]
F=c[13]
B.De.prototype={
Y(){return new B.aaH(C.oD)}}
B.aaH.prototype={
a2(){this.ab()
this.Mz()},
Mz(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Mz=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.c(A.Rf(),$async$Mz)
case 7:q=e
if(q==null){w=1
break}w=8
return A.c(A.tp(),$async$Mz)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.P(p);m.p();){o=m.gu(m)
if(o.b===q.r){n.a=o.a
break}}r.n(new B.cdd(n,r,q,p))
r.Go()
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
return A.l($async$Mz,v)},
Go(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Go=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.n(new B.cda(r))
t=4
w=7
return A.c(A.aWJ(r.e),$async$Go)
case 7:q=e
if(r.c==null){w=1
break}r.n(new B.cdb(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.Q(n)
if(r.c==null){w=1
break}r.n(new B.cdc(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Go,v)},
GN(){var w=0,v=A.m(x.H),u=this,t,s
var $async$GN=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.c(A.aE(null,null,!0,null,new B.cdm(),s,null,!0,x.N),$async$GN)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.c(u.Of(),$async$GN)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.c(u.Oe(),$async$GN)
case 9:case 8:case 4:return A.k(null,v)}})
return A.l($async$GN,v)},
Of(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$Of=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=A.a([C.ir],x.D)
w=3
return A.c($.dlF().EJ(s,null,null),$async$Of)
case 3:r=e
if(J.bc(r)){w=1
break}w=4
return A.c(t.Od(r),$async$Of)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Of,v)},
Oe(){var w=0,v=A.m(x.H),u,t=this,s
var $async$Oe=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.c(B.dkI(),$async$Oe)
case 3:s=e
if(J.bc(s)){w=1
break}w=4
return A.c(t.Od(s),$async$Oe)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Oe,v)},
Od(d){return this.bjE(d)},
bjE(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Od=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.n(new B.cdo(r))
t=4
o=r.e
n=r.f
m=r.d?r.gbam():null
w=7
return A.c(B.zT(d,n,o,new B.cdp(r),m),$async$Od)
case 7:q=f
if(r.c==null){w=1
break}r.n(new B.cdq(r,q))
if(q.b.length!==0)r.Go()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.Q(k)
if(r.c==null){w=1
break}r.n(new B.cdr(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Od,v)},
ban(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aE(v,v,!1,v,new B.cdj(u,this,e),w,v,!0,x.N)},
E(d){var w=this,v=null,u=A.y(d),t=u.ok,s=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,t.w,v,v,v),r=w.ay,q=w.ch,p=w.w,o=p?v:w.gbar(),n=p?C.kB:D.b49,m=x.p
o=A.a([s,C.I,new B.a8x(r,q,w.gb2E(),v),C.I,A.h5(n,A.f(p?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),o)],m)
if(w.w&&w.x.length!==0){t=t.Q
s=A.a([C.M,A.f(w.x,v,v,v,v,v,t,v,v,v)],m)
if(t==null)t=v
else{r=u.ax
q=r.rx
t=t.a0(q==null?r.k3:q)}s.push(new A.A(C.fB,A.f("Ficheiros grandes (dezenas de milhares de linhas) s\xe3o lidos no pr\xf3prio browser e podem deixar o separador sem resposta durante um ou dois minutos. Se aparecer \xabEsta p\xe1gina n\xe3o est\xe1 a responder\xbb, escolhe \xabEsperar\xbb. Na app Windows/Android n\xe3o acontece.",v,v,v,v,v,t,v,v,v),v))
C.e.t(o,s)}if(!w.w&&w.y!=null){t=w.y
t.toString
s=w.z
s.toString
C.e.t(o,A.a([C.I,new B.aFQ(t,s,v)],m))}return A.bo(new A.dC(F.UK,A.cg(A.G(A.a([A.G(o,C.U,C.k,C.p,0,C.u)],m),C.U,C.k,C.H,0,C.u),v,C.bO,v,v,C.ap),v),v,v)}}
B.a8x.prototype={
Y(){return new B.aFP()}}
B.aFP.prototype={
E(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.c4E
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=C.Fl[u]
if(f.au(0,t.a))v.push(t)}w=v}s=l.d?C.Fl:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aL(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gmF(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.X(A.f(p,k,k,k,k,k,n==null?k:n.bu(C.bP),k,k,k),1)],m)
if(g&&e==null)n.push(C.RW)
g=A.a([A.N(n,C.t,C.k,C.p,0,k,k),C.M],m)
if(e!=null){i=v.fy
v=A.aI(C.A,i,k,16)
o=o.Q
i=o==null?k:o.a0(i)
g.push(new A.A(C.ex,A.N(A.a([v,C.a9,A.X(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.ax(!1,F.avS,k,k,!0,k,k,l.a.e,k,k)],m),C.C,C.k,C.p,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a0(n==null?v.k3:n)}p.push(new A.A(C.ey,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.q)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.bjD(j,t.b,o))}i=l.d
v=A.aI(i?C.or:D.b2k,k,k,18)
p.push(new A.cK(C.b7,k,k,A.hc(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k,k),new B.bPp(l),k),k))
C.e.t(g,p)}return A.aR(k,A.G(g,C.C,C.k,C.p,0,C.u),C.E,k,k,new A.aZ(r,k,k,q,k,k,C.aj),k,k,k,k,C.cz,k,k,k)},
bjD(d,e,f){var w,v,u,t,s,r,q=null,p=f!=null&&J.cE(f),o=d.ax
if(p)w=o.b
else{v=o.rx
w=v==null?o.k3:v}o=p?C.jh:F.YP
o=A.aI(o,p?w:w.an(0.5),q,16)
v=d.ok.Q
u=v==null
if(u)t=q
else t=v.a0(p?q:w)
t=A.a([o,C.a9,A.X(A.f(e,q,q,q,q,q,t,q,q,q),1)],x.p)
if(p){o=A.a([],x.s)
for(s=J.P(f);s.p();){r=s.gu(s)
o.push(C.i.D(C.f.j(A.cY(r)),2,"0")+":"+C.i.D(C.f.j(A.di(r)),2,"0"))}o=C.e.am(o," \xb7 ")
t.push(A.f(o,q,q,q,q,q,u?q:v.a0(w),C.kE,q,q))}return new A.A(C.k1,A.N(t,C.t,C.k,C.p,0,q,q),q)}}
B.aFQ.prototype={
E(d){var w,v,u,t,s,r,q,p,o=null,n=A.y(d),m=this.c,l=m.length,k=this.d,j=k.length,i=n.ax,h=i.RG
if(h==null)h=i.k2
w=A.aL(12)
v=j===0?"":", "+j+" com erro"
u=n.ok
t=u.z
t=t==null?o:t.bu(C.bP)
s=x.p
t=A.a([A.f(""+l+" de "+(l+j)+" importado(s) com sucesso"+v+".",o,o,o,o,o,t,o,o,o),C.M],s)
for(l=m.length,j=i.b,u=u.Q,r=0;r<m.length;m.length===l||(0,A.q)(m),++r){q=m[r]
t.push(new A.A(C.k1,A.N(A.a([A.aI(C.jh,j,o,18),C.a9,new A.by(1,C.an,A.f(q,o,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.p,0,o,o),o))}for(m=k.length,i=i.fy,r=0;r<k.length;k.length===m||(0,A.q)(k),++r){p=k[r]
t.push(new A.A(C.k1,A.N(A.a([A.aI(C.Ym,i,o,18),C.a9,new A.by(1,C.an,A.f(p,o,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.p,0,o,o),o))}return A.aR(o,A.G(t,C.C,C.k,C.p,0,C.u),C.E,o,o,new A.aZ(h,o,o,w,o,o,C.aj),o,o,o,o,C.cz,o,o,o)}}
B.ar1.prototype={}
B.xz.prototype={}
var z=a.updateTypes(["am<~>()","am<d?>(xz,d)","am<z<xz>>(eC)"])
B.cdd.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a2(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.cda.prototype={
$0(){return this.a.ch=null},
$S:0}
B.cdb.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.cdc.prototype={
$0(){return this.a.ch=A.h(this.b)},
$S:0}
B.cdm.prototype={
$1(d){return A.KN(A.a([A.bz3(D.cEI,new B.cdk(d)),A.bz3(D.cFj,new B.cdl(d))],x.p),D.cEs)},
$S:126}
B.cdk.prototype={
$0(){return A.O(this.a,!1).U("ficheiros")},
$S:0}
B.cdl.prototype={
$0(){return A.O(this.a,!1).U("pasta")},
$S:0}
B.cdo.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.z=w.y=null},
$S:0}
B.cdp.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.n(new B.cdn(w,f,d,e))},
$S:1829}
B.cdn.prototype={
$0(){var w=this,v=w.b
v=v.length===0?"Conclu\xeddo.":'A importar "'+v+'" ('+w.c+"/"+w.d+")\u2026"
w.a.x=v},
$S:0}
B.cdq.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.y=w.b
v.z=w.c},
$S:0}
B.cdr.prototype={
$0(){var w=this.a
w.w=!1
w.y=C.x
w.z=A.a(["Erro ao importar: "+A.h(this.b)],x.s)},
$S:0}
B.cdj.prototype={
$1(d){return new A.dw(new B.cdi(this.a,this.b,this.c),null)},
$S:12}
B.cdi.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.y(d).ok.Q
if(o==null)o=p
else{w=A.y(d).ax
v=w.rx
o=o.a0(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.P(this.b.r),s=x.r;t.p();){r=t.gu(t)
q=r.b
u.push(new A.b9(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p,p),C.ai,p,s))}t=x.p
u=A.G(A.a([o,C.I,new A.T(p,44,new A.bW(v,p,u,new B.cdf(w,e),C.zZ,p,!0,p,x.B),p)],t),C.C,C.k,C.H,0,C.u)
v=A.ax(!1,D.cIC,p,p,!0,p,p,new B.cdg(d),p,p)
return A.aJ(A.a([v,A.b4(C.pi,w.a==null?p:new B.cdh(w,d),p)],t),p,p,u,p,p,p,D.cDP)},
$S:14}
B.cdf.prototype={
$1(d){return this.b.$1(new B.cde(this.a,d))},
$S:6}
B.cde.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cdg.prototype={
$0(){return A.O(this.a,!1).b6()},
$S:0}
B.cdh.prototype={
$0(){return A.O(this.b,!1).U(this.a.a)},
$S:0}
B.bPp.prototype={
$0(){var w=this.a
return w.n(new B.bPo(w))},
$S:0}
B.bPo.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b53.prototype={
$2(d,e){var w=A.ad(J.p(d,e))
return w==null?null:w},
$S:1830}
B.bc5.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a,r=t.d,q=t.e,p=x.z,o=t.c,n=o!=null,m=t.b
case 3:l=s.a
k=m.length
if(l>=k){w=1
break}j=l+1
s.a=j
i=m[l]
h="ao gravar o lote "+j+" de "+k
w=n&&o.length!==0?5:7
break
case 5:w=8
return A.c(B.x8(h,new B.bc6(r,q,i,o),p),$async$$0)
case 8:w=6
break
case 7:w=9
return A.c(B.x8(h,new B.bc7(r,q,i),p),$async$$0)
case 9:case 6:s.b=s.b+i.length
w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.bc6.prototype={
$0(){var w=this
return w.a.V(w.b).tT(w.c,w.d)},
$S:187}
B.bc7.prototype={
$0(){return this.a.V(this.b).df(0,this.c)},
$S:187}
B.bc1.prototype={
$0(){return B.PO(this.a,this.c.z,this.b)},
$S:1}
B.bc2.prototype={
$0(){return B.PO("edificios",null,this.a)},
$S:1}
B.bbZ.prototype={
$0(){var w=$.R().b
w===$&&A.b()
return w.V(this.a.c).dK(0).Z("num_loja",this.b)},
$S:187}
B.bc_.prototype={
$0(){var w=$.R().b
w===$&&A.b()
w=w.V(this.a.c).dK(0).Z("num_loja",this.b)
return A.df(w.ca(w.cb("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:187}
B.bc0.prototype={
$0(){var w=$.R().b
w===$&&A.b()
return w.V(this.a.c).dK(0).Z("num_loja",this.b)},
$S:187}
B.bc8.prototype={
$1(d){return A.a0(J.p(d,this.a))},
$S:445}
B.bc9.prototype={
$1(d){return d!==this.a},
$S:10}
B.d7v.prototype={
$1(d){var w=this.a.h(0,d)
return J.dN(w==null?"":w).length===0},
$S:10}
B.d7w.prototype={
$1(d){var w=this.a.h(0,d)
return A.h(w==null?"":w)},
$S:24}
B.d4W.prototype={
$1(d){return C.e.eY(d,new B.d4Y(this.a))},
$S:454}
B.d4Y.prototype={
$1(d){return C.e.b9(this.a,new B.d4X(d))},
$S:10}
B.d4X.prototype={
$1(d){return C.i.l(d,this.a)},
$S:10}
B.dbq.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hc(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.yc(t,new A.F(A.nn(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.f6(0,n)},
$S:42}
B.dbr.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.f6(0,D.c4F)},
$S:42};(function installTearOffs(){var w=a._instance_0u,v=a._instance_2u,u=a._static_1
var t
w(t=B.aaH.prototype,"gb2E","Go",0)
w(t,"gbar","GN",0)
v(t,"gbam","ban",1)
u(B,"e03","d7t",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.a9,[B.De,B.a8x])
w(A.ab,[B.aaH,B.aFP])
w(A.wB,[B.cdd,B.cda,B.cdb,B.cdc,B.cdk,B.cdl,B.cdo,B.cdn,B.cdq,B.cdr,B.cde,B.cdg,B.cdh,B.bPp,B.bPo,B.bc5,B.bc6,B.bc7,B.bc1,B.bc2,B.bbZ,B.bc_,B.bc0])
w(A.nm,[B.cdm,B.cdp,B.cdj,B.cdf,B.bc8,B.bc9,B.d7v,B.d7w,B.d4W,B.d4Y,B.d4X,B.dbq,B.dbr])
w(A.wC,[B.cdi,B.b53])
v(B.aFQ,A.au)
w(A.af,[B.ar1,B.xz])})()
A.Gb(b.typeUniverse,JSON.parse('{"a8x":{"a9":[],"o":[]},"De":{"a9":[],"o":[]},"aaH":{"ab":["De"]},"aFP":{"ab":["a8x"]},"aFQ":{"au":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.ar
return{r:w("b9<d>"),x:w("am<~>"),C:w("ar1"),I:w("x<b9<d>>"),n:w("x<hw>"),G:w("x<z<a4<d,@>>>"),t:w("x<a4<d,@>>"),i:w("x<xz>"),s:w("x<d>"),p:w("x<o>"),S:w("x<k8>"),D:w("x<tN>"),F:w("z<a4<d,@>>"),e:w("z<xz>"),E:w("z<k8>"),j:w("z<@>"),P:w("a4<d,@>"),K:w("af"),m:w("xz"),O:w("+aplicados,propostos(e,e)"),B:w("bW<d>"),N:w("d"),J:w("eC"),y:w("dg<d>"),R:w("cf<z<k8>>"),a:w("FD<aV>"),g:w("bg<z<k8>>"),z:w("@"),X:w("af?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WL=new A.cc(3e6)
D.aTy=new A.cc(8e4)
D.b2k=new A.ao(58244,"MaterialIcons",!0)
D.b49=new A.aW(C.Yz,null,null,null,null)
D.b8h=new E.pm("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.b8i=new E.pm("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.b8j=new E.pm("O ficheiro n\xe3o tem linhas de dados.")
D.b8l=new E.pm("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.b8m=new E.pm("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.b8n=new E.pm("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.a_k=new E.pm(y.c)
D.bP6=w(["av","za","rl","pc","ext","eml"],x.s)
D.c4E=w([],x.n)
D.c4F=w([],x.S)
D.chs={relex:0,opcom:1,reserva:2,promessa:3,valorizacoes:4,preparar:5,localizacao_oc:6,edificios:7}
D.cdB=new A.an(D.chs,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_valorizacoes_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.ar("an<d,d>"))
D.cpZ=new A.acS(0,0)
D.cDP=new A.L("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cEs=new A.L("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cEI=new A.L("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cFj=new A.L("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cIC=new A.L("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"e56","dAO",()=>A.c2("sem(\\d{1,2})",!1,!1,!1))
w($,"ead","dmy",()=>A.c2("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"eab","dmw",()=>A.c2("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"eac","dmx",()=>A.c2("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"eaa","dDC",()=>A.c2("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"eae","dDD",()=>A.c2("\\s*-\\s*$",!0,!1,!1))
w($,"ea9","dDB",()=>A.c2("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"ea8","dDA",()=>A.c2("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["CMoegAWItVgyxD5EVK8VLrR9kOc="]=a.current})($__dart_deferred_initializers__);