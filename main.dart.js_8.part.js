((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dIy(){return new B.Db(null)},
Db:function Db(d){this.a=d},
aay:function aay(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.c=_.a=_.ch=_.ay=_.z=_.y=null},
ccK:function ccK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ccH:function ccH(d){this.a=d},
ccI:function ccI(d,e){this.a=d
this.b=e},
ccJ:function ccJ(d,e){this.a=d
this.b=e},
ccT:function ccT(){},
ccR:function ccR(d){this.a=d},
ccS:function ccS(d){this.a=d},
ccV:function ccV(d){this.a=d},
ccW:function ccW(d){this.a=d},
ccU:function ccU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ccX:function ccX(d,e){this.a=d
this.b=e},
ccY:function ccY(d,e){this.a=d
this.b=e},
ccQ:function ccQ(d,e,f){this.a=d
this.b=e
this.c=f},
ccP:function ccP(d,e,f){this.a=d
this.b=e
this.c=f},
ccM:function ccM(d,e){this.a=d
this.b=e},
ccL:function ccL(d,e){this.a=d
this.b=e},
ccN:function ccN(d){this.a=d},
ccO:function ccO(d,e){this.a=d
this.b=e},
a8p:function a8p(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFD:function aFD(){this.d=!1
this.c=this.a=null},
bP0:function bP0(d){this.a=d},
bP_:function bP_(d){this.a=d},
aFE:function aFE(d,e,f){this.c=d
this.d=e
this.a=f},
Z1(d){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Z1=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}w=3
return A.c(A.yV("vw_edificio_resumo"),$async$Z1)
case 3:t=a1
w=4
return A.c(A.yV("vw_edificio_top_av_za_pc"),$async$Z1)
case 4:s=a1
r=new B.b4A()
q=new A.F(Date.now(),0,!1)
p=C.i.D(C.f.j(A.D(q)),4,"0")+"-"+C.i.D(C.f.j(A.J(q)),2,"0")+"-"+C.i.D(C.f.j(A.S(q)),2,"0")
o=A.a([],x.t)
for(q=x.N,n=x.z,m=J.G(t),l=0;l<6;++l){k=D.bOR[l]
j=k==="rl"?t:s
i=r.$2(j,k+"_pct_top0")
h=r.$2(j,k+"_pct_top1")
g=r.$2(j,k+"_pct_top2")
f=r.$2(j,k+"_pct_top0_ou_top2")
if(i==null&&h==null&&g==null)continue
e=A.ad(m.h(t,"n_"+k))
e=e==null?null:C.h.A(e)
o.push(A.U(["num_loja",d,"data",p,"corredor",k.toUpperCase(),"n_linhas",e,"pct_top0",i,"pct_top1",h,"pct_top2",g,"pct_top0_ou_top2",f,"capturado_em",new A.F(Date.now(),0,!1).mB().e0()],q,n))}if(o.length===0){w=1
break}q=$.R().b
q===$&&A.b()
w=5
return A.c(q.V("edificio_top_diario").tT(o,"num_loja,data,corredor"),$async$Z1)
case 5:case 1:return A.k(u,v)}})
return A.l($async$Z1,v)},
b4B(d){var w=0,v=A.m(x.H),u,t,s
var $async$b4B=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.R().b
t===$&&A.b()
s=x.z
w=3
return A.c(t.aZ("edificio_top_seccao_gravar",A.U(["p_num_loja",d],x.N,s),s),$async$b4B)
case 3:case 1:return A.k(u,v)}})
return A.l($async$b4B,v)},
b4A:function b4A(){},
x2(d,e,f){var w=D.WE,v=3
return B.dIC(d,e,f,f)},
dIC(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$x2=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:l=D.WE
k=3
r=1,o=x.H
case 3:t=7
w=10
return A.c(e.$0(),$async$x2)
case 10:n=i
u=n
w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
n=A.P(j)
w=n instanceof A.e6?11:13
break
case 11:q=n
p=q.b==="57014"
if(!p)throw j
if(r>=k)throw A.t(new E.pm("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.h(r)+" tentativas). Tenta outra vez daqui a pouco."))
n=r
w=14
return A.c(A.dQ(new A.cc(C.h.ad(l.a*n)),null,o),$async$x2)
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
return A.l($async$x2,v)},
bbC(d,e,f){return B.dIG(d,e,f)},
dIG(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$bbC=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:k={}
j=$.R().b
j===$&&A.b()
t=J.G(d)
s=t.gv(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.dT(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bbD(k,r,e,j,f,null,s)
if(4<o)o=4
l=J.hG(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.c(A.eX(l,x.H),$async$bbC)
case 3:case 1:return A.k(u,v)}})
return A.l($async$bbC,v)},
Dc(d,e,f){return B.dIF(d,e,f)},
dIF(d,e,f){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$Dc=A.i(function(a0,a1){if(a0===1){s.push(a1)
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
return A.c(k.dc(0,A.U(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",l,"num_loja",f],x.N,x.X)),$async$Dc)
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
default:l=C.i.br(p,"opcom_")?"opcom":"relex"
break}r=l
if(r==null){u=null
w=1
break}q=null
t=5
w=8
return A.c(B.x2("ao registar o resumo do hist\xf3rico",new B.bbz(r,f,d),x.H),$async$Dc)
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
return A.c(B.x2("ao registar o resumo dos edif\xedcios",new B.bbA(f),x.H),$async$Dc)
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
return A.c(B.Z1(f),$async$Dc)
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
return A.c(B.b4B(f),$async$Dc)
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
return A.c(B.bbv(f),$async$Dc)
case 26:l=a1
u=l==null?q:l
w=1
break
case 10:u=q
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dc,v)},
bbv(d){return B.dIz(d)},
dIz(d){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bbv=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.bzM(d),$async$bbv)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aC(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aC(q,""+r.b+" para validar")
p=q
q=J.q9(p,", ")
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
return A.l($async$bbv,v)},
bbB(d){var w,v
for(w=0;w<28;++w){v=C.F6[w]
if(v.a===d)return v}return null},
a_A(d,e){var w=0,v=A.m(x.F),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a_A=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=B.bbB(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aD(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.q)(r),++p){o=r[p]
n=J.G(o)
m=n.h(o,"num_loja")
if(A.h(m==null?"":m).length!==0)s.F(0,A.h(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.b82)
s=A.du(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.p()){w=6
break}m=s.d
w=7
return A.c(B.x2("ao apagar as linhas anteriores",new B.bbw(d,m==null?n.a(m):m),q),$async$a_A)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a_e)
w=j.ay?8:10
break
case 8:l=A.aD(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.q)(s),++p){q=J.p(s[p],"morada")
k=A.h(q==null?"":q).split("-")
if(k.length>=2)l.F(0,k[0]+"-"+k[1])}s=A.du(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.p()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.c(B.x2("ao apagar as linhas anteriores (zona "+n+")",new B.bbx(d,t,n),r),$async$a_A)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.c(B.x2("ao apagar as linhas anteriores",new B.bby(d,t),x.z),$async$a_A)
case 14:case 9:u=B.dfx(d.e,t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_A,v)},
dIA(d,e){var w,v=B.bbB(d.a)
if(v==null||!v.ch)return d.e
w=e==null?d.y:e
if(w==null)throw A.t(D.a_e)
return B.dfx(d.e,w)},
dIH(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.bbB(d.a)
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
p=A.d9(new A.ac(new A.de(new A.a6(u,new B.bbG(t),A.a_(u).i("a6<1,d?>")),r),new B.bbH(s),q),q.i("B.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.ao(0,", ")+n+s+")."},
dfx(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.q)(d),++t){s=d[t]
r=A.zX(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
dIB(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.bh(w))throw A.t(D.b86)
return w},
dID(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dzf().kz(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.eI(w,null)
if(v<1||v>53)return d
u=A.a1(A.D(new A.F(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aM(0-A.ck(A.cG(u)-1,0,0,0,0,0).a).aM(A.ck((v-1)*7,0,0,0,0,0).a)
s=A.a1(A.D(t),A.J(t),A.S(t),0,0,0,0,0).e0()
w=A.a([],x.t)
for(r=J.Q(d),q=x.N,p=x.z;r.p();){o=r.gt(r)
n=A.zX(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
zO(d,e,f,g,h){return B.dIE(d,e,f,g,h)},
dIE(b6,b7,b8,b9,c0){var w=0,v=A.m(x.C),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$zO=A.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b0=0
b1=x.s
b2=A.a([],b1)
b3=A.a([],b1)
b1=J.G(b6),f=c0!=null,e=x.H,d=x.J,a0=x.e,a1=0
case 3:if(!(a1<b1.gv(b6))){w=5
break}r=b1.h(b6,a1)
b9.$3(a1,b1.gv(b6),r.b)
t=7
w=10
return A.c(r.rp(),$async$zO)
case 10:q=c2
w=11
return A.c(A.dQ(D.aTn,null,e),$async$zO)
case 11:w=12
return A.c(A.aW9(B.dZu(),q,null,d,a0),$async$zO)
case 12:p=c2
a2=J.Q(p)
case 13:if(!a2.p()){w=14
break}o=a2.gt(a2)
n=J.as(p)>1?r.b+" ("+o.b+")":r.b
t=16
m=B.dIH(o,b7,b8)
if(m!=null){J.aC(b3,A.h(n)+": "+m)
w=13
break}l=B.bbB(o.a)
k=b8
a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&f?19:20
break
case 19:w=21
return A.c(c0.$2(o,n),$async$zO)
case 21:k=c2
if(k==null){J.aC(b3,A.h(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&k!=null?22:24
break
case 22:a4=B.dfx(o.e,k)
w=23
break
case 24:a3=l
w=(a3==null?null:a3.ch)===!0?25:27
break
case 25:c2=B.dIA(o,b8)
w=26
break
case 27:w=28
return A.c(B.a_A(o,b8),$async$zO)
case 28:case 26:a4=c2
case 23:j=a4
a3=l
if((a3==null?null:a3.db)===!0)j=B.dID(j,r.b)
j=B.dIB(j,l)
a3=j
a5=o.c
w=29
return A.c(B.bbC(a3,o.d,a5),$async$zO)
case 29:a5=r.b
a3=k
if(a3==null)a3=o.y
w=30
return A.c(B.Dc(o,a5,a3),$async$zO)
case 30:i=c2;++b0
a3=A.h(n)
a5=o.b
a6=J.as(j)
a7=B.e_t(o)
a8=i==null?"":"\n"+i
J.aC(b2,a3+" \u2014 "+a5+" ("+a6+" registos)"+a7+a8)
t=7
w=18
break
case 16:t=15
b4=s.pop()
h=A.P(b4)
J.aC(b3,A.h(n)+": "+A.h(h))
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
g=A.P(b5)
J.aC(b3,r.b+": "+A.h(g))
w=9
break
case 6:w=2
break
case 9:case 4:++a1
w=3
break
case 5:b9.$3(b1.gv(b6),b1.gv(b6),"")
u=new B.aqQ(b2,b3)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zO,v)},
d6h(d){return B.dVE(d)},
dVE(d){var w=0,v=A.m(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$d6h=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=E.duZ(d)
if(m.gTz().a===0)throw A.t(D.b87)
r=A.a([],x.i)
o=m.gTz(),o=new A.bC(o,o.r,o.e,A.w(o).i("bC<2>"))
case 3:if(!o.p()){w=4
break}q=o.d.gaLD(0)
p=B.dTx(q)
if(p==null){w=3
break}t=6
k=J
j=r
w=9
return A.c(B.d6i(q,p),$async$d6h)
case 9:k.aC(j,f)
t=2
w=8
break
case 6:t=5
l=s.pop()
if(!(A.P(l) instanceof E.pm))throw l
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.as(r)===0)throw A.t(D.b83)
u=r
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$d6h,v)},
d6i(c4,c5){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$d6i=A.i(function(c6,c7){if(c6===1)return A.j(c7,v)
for(;;)switch(w){case 0:c2=c5.d
c3=c2+1
if(c4.length<=c3)throw A.t(D.b84)
if(c5.z!=null){t=c4[1]
s=B.diX(B.N6(1<t.length?t[1]:null))
t=c4[1]
r=B.diX(B.N6(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.v(t,x.P)
o=A.a([],x.t)
n=x.z
m=A.v(t,n)
for(l=c5.CW,k=null,j=null,i=null,h=0;h<c2;++h){g=c4[h]
f=B.N6(0<g.length?g[0]:null)
if(typeof f!="string")continue
if(l)i=i==null?B.duV(f):i
if(A.jO(f,"storeName2",0)){e=$.dla().kz(f)
if(e!=null){g=e.b
d=g[1]
d.toString
k=C.i.S(d)
g=g[2]
g.toString
j="ST"+g}}else if(A.jO(f,"magasin",0)){e=$.dl8().kz(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.D(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}else if(A.jO(f,"lojaFinal",0)){e=$.dl9().kz(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.D(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}}c2=c5.x,g=A.a_(c2).i("a6<1,d>"),d=c2.length!==0,a0=c5.w,a1=a0!=null,a2=r!=null,a3=s!=null,a4=c5.y,a5=a4.length,a6=c5.e,a7=a6.length,a8=c5.cx,a9=a8!=null,b0=x.H,h=c3
case 3:if(!(h<c4.length)){w=5
break}w=C.f.a1(h-c3,500)===0?6:7
break
case 6:w=8
return A.c(A.dQ(C.bi,null,b0),$async$d6i)
case 8:case 7:b1=c4[h]
if(B.dW1(b1,a7)){w=4
break}if(a9)if(B.aVI(B.N6(0<b1.length?b1[0]:null))===a8){w=4
break}f=B.N6(0<b1.length?b1[0]:null)
b2=typeof f=="string"
if(b2&&l)i=i==null?B.duV(f):i
if(b2)b3=A.jO(f,"storeName2",0)
else b3=!1
if(b3){e=$.dla().kz(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
k=C.i.S(b3)
b2=b2[2]
b2.toString
j="ST"+b2}w=4
break}if(b2)b3=A.jO(f,"magasin",0)
else b3=!1
if(b3){e=$.dl8().kz(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.D(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b3=A.jO(f,"lojaFinal",0)
else b3=!1
if(b3){e=$.dl9().kz(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.D(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b2=A.jO(f,"Filtros aplicados",0)
else b2=!1
if(b2){w=4
break}b4=A.v(t,n)
for(b5=0;b5<a7;++b5){b6=a6[b5]
b7=b6.a
if(b7==null)continue
b4.k(0,b7,B.dTc(B.N6(b5<b1.length?b1[b5]:null),b6.b))}for(b8=0;b8<a5;++b8){b7=a4[b8]
if(b4.h(0,b7)==null||J.r(b4.h(0,b7),""))b4.k(0,b7,m.h(0,b7))
else m.k(0,b7,b4.h(0,b7))}if(a3)b4.k(0,"periodo_inicio",s)
if(a2)b4.k(0,"periodo_fim",r)
if(C.e.bb(c2,new B.d6j(b4))){w=4
break}b9=!a1||a0.length===0
if(!d||b9){o.push(b4)
w=4
break}c0=new A.a6(c2,new B.d6k(b4),g).ao(0,"||")
if(p.au(0,c0))q.push("Linha "+(h+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c0,b4)
case 4:++h
w=3
break
case 5:if(p.a===0)c1=o
else{c2=p.$ti.i("bb<2>")
c2=A.I(new A.bb(p,c2),c2.i("B.E"))
c2.$flags=1
c1=c2}if(c1.length===0)throw A.t(D.b88)
u=new B.xt(c5.a,c5.b,c5.c,a0,c1,s,r,q,k,j,i)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$d6i,v)},
e_t(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
duV(d){var w,v,u,t,s,r,q,p=null,o=$.dC3().kz(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.eI(v,p)
u=w[2]
u.toString
u=A.eI(u,p)
t=w[1]
t.toString
s=A.a1(v,u,A.eI(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.eI(v,p)
u=w[5]
u.toString
u=A.eI(u,p)
w=w[4]
w.toString
r=A.a1(v,u,A.eI(w,p)-1,0,0,0,0,0)
q=!r.dd(s)?r:s}else q=s
return C.i.D(C.f.j(A.D(q)),4,"0")+"-"+C.i.D(C.f.j(A.J(q)),2,"0")+"-"+C.i.D(C.f.j(A.S(q)),2,"0")},
dTx(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=C.F6[v]
t=u.d
if(t>=d.length)continue
s=d[t]
t=A.a([],w)
for(r=s.length,q=0;q<s.length;s.length===r||(0,A.q)(s),++q)t.push(B.dVt(B.N6(s[q])))
t=new B.d3K(t)
if(!t.$1(u.f)){r=u.r
t=r.length!==0&&t.$1(r)}else t=!0
if(t)return u}return null},
dW1(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.N6(d[w])!=null)return!1
return!0},
N6(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.di){w=v.a.j(0)
return C.i.S(w)==="#"?null:w}if(v instanceof A.kw)return v.a
if(v instanceof A.kq)return v.a
if(v instanceof A.rE)return v.a
if(v instanceof A.qk)return A.a1(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.ql)return A.a1(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.pI)return v.aEb()
if(v instanceof A.pi)return v.a
return v.j(0)},
dTc(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.aVI(d)
return w==null||w.length===0?t:w
case 1:return B.d21(d)
case 2:v=B.d21(d)
return v==null?t:C.h.ad(v)
case 3:if(A.q_(d))return d
u=B.d21(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.S(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.diX(d)
case 5:return B.dUx(d)
case 6:return B.dTC(d)
case 7:u=B.d21(d)
return u==null?t:u*100
case 8:return B.dWr(d)
case 9:return B.dVA(d)
case 10:return B.dW3(d)
case 11:return B.dVz(d)}},
dUx(d){var w,v,u
if(d instanceof A.cc)w=d
else w=d instanceof A.F?A.ck(0,A.cY(d),0,0,A.dh(d),0):null
if(w==null)return null
v=w.a
u=C.f.ak(v,36e8)
v=C.f.ak(v,6e7)
return C.i.D(C.f.j(u%24),2,"0")+":"+C.i.D(C.f.j(v%60),2,"0")},
dTC(d){if(d instanceof A.cc)return C.f.ak(d.a,1000)/6e4
if(d instanceof A.F)return A.cY(d)*60+A.dh(d)
return null},
aVI(d){if(d==null)return null
if(typeof d=="string")return C.i.S(d)
if(typeof d=="number"&&d===C.h.f5(d))return C.f.j(C.h.A(d))
if(d instanceof A.F)return d.e0()
return C.i.S(J.dK(d))},
d21(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.S(d)
v=A.aT(w,",",".")
if(v.length===0)return null
return A.dbW(v)}return null},
diX(d){var w
if(d==null)return null
if(d instanceof A.F)return B.dvo(d)
if(typeof d=="string"){w=A.p7(C.i.S(d))
return w==null?null:B.dvo(w)}return null},
dvo(d){return""+A.D(d)+"-"+C.i.D(C.f.j(A.J(d)),2,"0")+"-"+C.i.D(C.f.j(A.S(d)),2,"0")},
dWr(d){var w
if(d instanceof A.F)return d.e0()
if(typeof d=="string"){w=A.p7(C.i.S(d))
return w==null?null:w.e0()}return null},
dW3(d){var w=B.aVI(d)
if(w==null)return null
return C.i.S(C.i.lo(w,$.dC4(),""))},
dVA(d){var w,v,u=B.aVI(d)
if(u==null)return null
w=$.dC2().kz(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
dVz(d){var w,v,u=B.aVI(d)
if(u==null)return null
w=$.dC1().kz(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
dVt(d){var w,v,u,t=d==null?null:J.dK(d)
if(t==null)t=""
w=C.i.S(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.aT(w,t,u)}return w},
bbD:function bbD(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bbE:function bbE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbF:function bbF(d,e,f){this.a=d
this.b=e
this.c=f},
bbz:function bbz(d,e,f){this.a=d
this.b=e
this.c=f},
bbA:function bbA(d){this.a=d},
bbw:function bbw(d,e){this.a=d
this.b=e},
bbx:function bbx(d,e,f){this.a=d
this.b=e
this.c=f},
bby:function bby(d,e){this.a=d
this.b=e},
bbG:function bbG(d){this.a=d},
bbH:function bbH(d){this.a=d},
aqQ:function aqQ(d,e){this.b=d
this.c=e},
xt:function xt(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d6j:function d6j(d){this.a=d},
d6k:function d6k(d){this.a=d},
d3K:function d3K(d){this.a=d},
d3M:function d3M(d){this.a=d},
d3L:function d3L(d){this.a=d},
djk(){var w=0,v=A.m(x.E),u,t,s,r
var $async$djk=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.bd($.bt,x.g)
t=new A.ce(s,x.R)
new A.FB(r,"change",!1,x.a).gL(0).cW(new B.da9(r,t),x.H)
r.addEventListener("cancel",A.iv(new B.daa(r,t)))
r.click()
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$djk,v)},
da9:function da9(d,e){this.a=d
this.b=e},
daa:function daa(d,e){this.a=d
this.b=e},
PC(d,e,f){return B.dId(d,e,f)},
dId(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$PC=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.cdl.h(0,d)
if(k==null){w=1
break}w=3
return A.c(A.yV(k),$async$PC)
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
q=A.dW(r,o,n)
J.bj(q,"data_referencia",e)
w=10
return A.c(m.dc(0,q),$async$PC)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.P(j) instanceof A.e6))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.R().b
q===$&&A.b()
w=11
return A.c(q.V("metricas_historico").dc(0,r),$async$PC)
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$PC,v)},
bzM(d){var w=0,v=A.m(x.O),u,t,s,r,q,p
var $async$bzM=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=$.R().b
q===$&&A.b()
t=x.z
p=x.j
w=3
return A.c(q.aZ("sscc_gerar_acertos",A.U(["p_num_loja",d],x.N,t),t),$async$bzM)
case 3:s=p.a(f)
q=J.G(s)
if(q.ga3(s)){u=D.cpN
w=1
break}r=x.P.a(q.gL(s))
q=J.G(r)
t=A.ad(q.h(r,"aplicados"))
t=t==null?null:C.h.A(t)
if(t==null)t=0
q=A.ad(q.h(r,"propostos"))
q=q==null?null:C.h.A(q)
u=new A.acI(t,q==null?0:q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bzM,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[12]
E=c[8]
F=c[13]
B.Db.prototype={
Y(){return new B.aay(C.oy)}}
B.aay.prototype={
a2(){this.ab()
this.Mp()},
Mp(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Mp=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.c(A.R4(),$async$Mp)
case 7:q=e
if(q==null){w=1
break}w=8
return A.c(A.tp(),$async$Mp)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.Q(p);m.p();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.n(new B.ccK(n,r,q,p))
r.Ge()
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
return A.l($async$Mp,v)},
Ge(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Ge=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.n(new B.ccH(r))
t=4
w=7
return A.c(A.aWl(r.e),$async$Ge)
case 7:q=e
if(r.c==null){w=1
break}r.n(new B.ccI(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.P(n)
if(r.c==null){w=1
break}r.n(new B.ccJ(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ge,v)},
GD(){var w=0,v=A.m(x.H),u=this,t,s
var $async$GD=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.c(A.aE(null,null,!0,null,new B.ccT(),s,null,!0,x.N),$async$GD)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.c(u.O6(),$async$GD)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.c(u.O5(),$async$GD)
case 9:case 8:case 4:return A.k(null,v)}})
return A.l($async$GD,v)},
O6(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$O6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=A.a([C.ir],x.D)
w=3
return A.c($.dkh().EB(s,null,null),$async$O6)
case 3:r=e
if(J.bh(r)){w=1
break}w=4
return A.c(t.O4(r),$async$O6)
case 4:case 1:return A.k(u,v)}})
return A.l($async$O6,v)},
O5(){var w=0,v=A.m(x.H),u,t=this,s
var $async$O5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.c(B.djk(),$async$O5)
case 3:s=e
if(J.bh(s)){w=1
break}w=4
return A.c(t.O4(s),$async$O5)
case 4:case 1:return A.k(u,v)}})
return A.l($async$O5,v)},
O4(d){return this.bj8(d)},
bj8(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$O4=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.n(new B.ccV(r))
t=4
o=r.e
n=r.f
m=r.d?r.gb9U():null
w=7
return A.c(B.zO(d,n,o,new B.ccW(r),m),$async$O4)
case 7:q=f
if(r.c==null){w=1
break}r.n(new B.ccX(r,q))
if(q.b.length!==0)r.Ge()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.P(k)
if(r.c==null){w=1
break}r.n(new B.ccY(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$O4,v)},
b9V(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aE(v,v,!1,v,new B.ccQ(u,this,e),w,v,!0,x.N)},
E(d){var w=this,v=null,u=A.y(d),t=u.ok,s=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,t.w,v,v,v),r=w.ay,q=w.ch,p=w.w,o=p?v:w.gb9Z(),n=p?C.kz:D.b3W,m=x.p
o=A.a([s,C.H,new B.a8p(r,q,w.gb2c(),v),C.H,A.h4(n,A.f(p?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),o)],m)
if(w.w&&w.x.length!==0){t=t.Q
s=A.a([C.M,A.f(w.x,v,v,v,v,v,t,v,v,v)],m)
if(t==null)t=v
else{r=u.ax
q=r.rx
t=t.a0(q==null?r.k3:q)}s.push(new A.A(C.fz,A.f("Ficheiros grandes (dezenas de milhares de linhas) s\xe3o lidos no pr\xf3prio browser e podem deixar o separador sem resposta durante um ou dois minutos. Se aparecer \xabEsta p\xe1gina n\xe3o est\xe1 a responder\xbb, escolhe \xabEsperar\xbb. Na app Windows/Android n\xe3o acontece.",v,v,v,v,v,t,v,v,v),v))
C.e.u(o,s)}if(!w.w&&w.y!=null){t=w.y
t.toString
s=w.z
s.toString
C.e.u(o,A.a([C.H,new B.aFE(t,s,v)],m))}return A.bq(new A.dG(F.UA,A.cl(A.H(A.a([A.H(o,C.V,C.k,C.p,0,C.v)],m),C.V,C.k,C.J,0,C.v),v,C.bP,v,v,C.ap),v),v,v)}}
B.a8p.prototype={
Y(){return new B.aFD()}}
B.aFD.prototype={
E(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.c4n
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=C.F6[u]
if(f.au(0,t.a))v.push(t)}w=v}s=l.d?C.F6:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aL(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gmC(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.X(A.f(p,k,k,k,k,k,n==null?k:n.bB(C.bQ),k,k,k),1)],m)
if(g&&e==null)n.push(C.RM)
g=A.a([A.N(n,C.t,C.k,C.p,0,k,k),C.M],m)
if(e!=null){i=v.fy
v=A.aJ(C.A,i,k,16)
o=o.Q
i=o==null?k:o.a0(i)
g.push(new A.A(C.ev,A.N(A.a([v,C.a9,A.X(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.ay(!1,F.avN,k,k,!0,k,k,l.a.e,k,k)],m),C.D,C.k,C.p,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a0(n==null?v.k3:n)}p.push(new A.A(C.ex,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.q)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.bj7(j,t.b,o))}i=l.d
v=A.aJ(i?C.on:D.b26,k,k,18)
p.push(new A.cL(C.b9,k,k,A.ha(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k,k),new B.bP0(l),k),k))
C.e.u(g,p)}return A.aR(k,A.H(g,C.D,C.k,C.p,0,C.v),C.E,k,k,new A.b1(r,k,k,q,k,k,C.al),k,k,k,k,C.cF,k,k,k)},
bj7(d,e,f){var w,v,u,t,s,r,q=null,p=f!=null&&J.cI(f),o=d.ax
if(p)w=o.b
else{v=o.rx
w=v==null?o.k3:v}o=p?C.jg:F.YJ
o=A.aJ(o,p?w:w.am(0.5),q,16)
v=d.ok.Q
u=v==null
if(u)t=q
else t=v.a0(p?q:w)
t=A.a([o,C.a9,A.X(A.f(e,q,q,q,q,q,t,q,q,q),1)],x.p)
if(p){o=A.a([],x.s)
for(s=J.Q(f);s.p();){r=s.gt(s)
o.push(C.i.D(C.f.j(A.cY(r)),2,"0")+":"+C.i.D(C.f.j(A.dh(r)),2,"0"))}o=C.e.ao(o," \xb7 ")
t.push(A.f(o,q,q,q,q,q,u?q:v.a0(w),C.kC,q,q))}return new A.A(C.jf,A.N(t,C.t,C.k,C.p,0,q,q),q)}}
B.aFE.prototype={
E(d){var w,v,u,t,s,r,q,p,o=null,n=A.y(d),m=this.c,l=m.length,k=this.d,j=k.length,i=n.ax,h=i.RG
if(h==null)h=i.k2
w=A.aL(12)
v=j===0?"":", "+j+" com erro"
u=n.ok
t=u.z
t=t==null?o:t.bB(C.bQ)
s=x.p
t=A.a([A.f(""+l+" de "+(l+j)+" importado(s) com sucesso"+v+".",o,o,o,o,o,t,o,o,o),C.M],s)
for(l=m.length,j=i.b,u=u.Q,r=0;r<m.length;m.length===l||(0,A.q)(m),++r){q=m[r]
t.push(new A.A(C.jf,A.N(A.a([A.aJ(C.jg,j,o,18),C.a9,new A.bH(1,C.aq,A.f(q,o,o,o,o,o,u,o,o,o),o)],s),C.D,C.k,C.p,0,o,o),o))}for(m=k.length,i=i.fy,r=0;r<k.length;k.length===m||(0,A.q)(k),++r){p=k[r]
t.push(new A.A(C.jf,A.N(A.a([A.aJ(C.Yh,i,o,18),C.a9,new A.bH(1,C.aq,A.f(p,o,o,o,o,o,u,o,o,o),o)],s),C.D,C.k,C.p,0,o,o),o))}return A.aR(o,A.H(t,C.D,C.k,C.p,0,C.v),C.E,o,o,new A.b1(h,o,o,w,o,o,C.al),o,o,o,o,C.cF,o,o,o)}}
B.aqQ.prototype={}
B.xt.prototype={}
var z=a.updateTypes(["am<~>()","am<d?>(xt,d)","am<z<xt>>(ew)"])
B.ccK.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a3(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.ccH.prototype={
$0(){return this.a.ch=null},
$S:0}
B.ccI.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.ccJ.prototype={
$0(){return this.a.ch=A.h(this.b)},
$S:0}
B.ccT.prototype={
$1(d){return A.KI(A.a([A.byG(D.cEt,new B.ccR(d)),A.byG(D.cF4,new B.ccS(d))],x.p),D.cEd)},
$S:124}
B.ccR.prototype={
$0(){return A.O(this.a,!1).T("ficheiros")},
$S:0}
B.ccS.prototype={
$0(){return A.O(this.a,!1).T("pasta")},
$S:0}
B.ccV.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.z=w.y=null},
$S:0}
B.ccW.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.n(new B.ccU(w,f,d,e))},
$S:1814}
B.ccU.prototype={
$0(){var w=this,v=w.b
v=v.length===0?"Conclu\xeddo.":'A importar "'+v+'" ('+w.c+"/"+w.d+")\u2026"
w.a.x=v},
$S:0}
B.ccX.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.y=w.b
v.z=w.c},
$S:0}
B.ccY.prototype={
$0(){var w=this.a
w.w=!1
w.y=C.x
w.z=A.a(["Erro ao importar: "+A.h(this.b)],x.s)},
$S:0}
B.ccQ.prototype={
$1(d){return new A.dw(new B.ccP(this.a,this.b,this.c),null)},
$S:12}
B.ccP.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.y(d).ok.Q
if(o==null)o=p
else{w=A.y(d).ax
v=w.rx
o=o.a0(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.Q(this.b.r),s=x.r;t.p();){r=t.gt(t)
q=r.b
u.push(new A.b7(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p,p),C.ai,p,s))}t=x.p
u=A.H(A.a([o,C.H,new A.T(p,44,new A.bV(v,p,u,new B.ccM(w,e),C.zJ,p,!0,p,x.B),p)],t),C.D,C.k,C.J,0,C.v)
v=A.ay(!1,D.cIo,p,p,!0,p,p,new B.ccN(d),p,p)
return A.aI(A.a([v,A.b3(C.pd,w.a==null?p:new B.ccO(w,d),p)],t),p,p,u,p,p,p,D.cDA)},
$S:14}
B.ccM.prototype={
$1(d){return this.b.$1(new B.ccL(this.a,d))},
$S:5}
B.ccL.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.ccN.prototype={
$0(){return A.O(this.a,!1).b7()},
$S:0}
B.ccO.prototype={
$0(){return A.O(this.b,!1).T(this.a.a)},
$S:0}
B.bP0.prototype={
$0(){var w=this.a
return w.n(new B.bP_(w))},
$S:0}
B.bP_.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b4A.prototype={
$2(d,e){var w=A.ad(J.p(d,e))
return w==null?null:w},
$S:1815}
B.bbD.prototype={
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
return A.c(B.x2(h,new B.bbE(r,q,i,o),p),$async$$0)
case 8:w=6
break
case 7:w=9
return A.c(B.x2(h,new B.bbF(r,q,i),p),$async$$0)
case 9:case 6:s.b=s.b+i.length
w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.bbE.prototype={
$0(){var w=this
return w.a.V(w.b).tT(w.c,w.d)},
$S:205}
B.bbF.prototype={
$0(){return this.a.V(this.b).dc(0,this.c)},
$S:205}
B.bbz.prototype={
$0(){return B.PC(this.a,this.c.z,this.b)},
$S:1}
B.bbA.prototype={
$0(){return B.PC("edificios",null,this.a)},
$S:1}
B.bbw.prototype={
$0(){var w=$.R().b
w===$&&A.b()
return w.V(this.a.c).dI(0).Z("num_loja",this.b)},
$S:205}
B.bbx.prototype={
$0(){var w=$.R().b
w===$&&A.b()
w=w.V(this.a.c).dI(0).Z("num_loja",this.b)
return A.dg(w.cc(w.ce("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:205}
B.bby.prototype={
$0(){var w=$.R().b
w===$&&A.b()
return w.V(this.a.c).dI(0).Z("num_loja",this.b)},
$S:205}
B.bbG.prototype={
$1(d){return A.a0(J.p(d,this.a))},
$S:532}
B.bbH.prototype={
$1(d){return d!==this.a},
$S:10}
B.d6j.prototype={
$1(d){var w=this.a.h(0,d)
return J.dK(w==null?"":w).length===0},
$S:10}
B.d6k.prototype={
$1(d){var w=this.a.h(0,d)
return A.h(w==null?"":w)},
$S:24}
B.d3K.prototype={
$1(d){return C.e.eZ(d,new B.d3M(this.a))},
$S:539}
B.d3M.prototype={
$1(d){return C.e.bb(this.a,new B.d3L(d))},
$S:10}
B.d3L.prototype={
$1(d){return C.i.l(d,this.a)},
$S:10}
B.da9.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hc(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.y7(t,new A.F(A.nm(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.eR(0,n)},
$S:43}
B.daa.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.eR(0,D.c4o)},
$S:43};(function installTearOffs(){var w=a._instance_0u,v=a._instance_2u,u=a._static_1
var t
w(t=B.aay.prototype,"gb2c","Ge",0)
w(t,"gb9Z","GD",0)
v(t,"gb9U","b9V",1)
u(B,"dZu","d6h",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.aa,[B.Db,B.a8p])
w(A.ab,[B.aay,B.aFD])
w(A.ww,[B.ccK,B.ccH,B.ccI,B.ccJ,B.ccR,B.ccS,B.ccV,B.ccU,B.ccX,B.ccY,B.ccL,B.ccN,B.ccO,B.bP0,B.bP_,B.bbD,B.bbE,B.bbF,B.bbz,B.bbA,B.bbw,B.bbx,B.bby])
w(A.nl,[B.ccT,B.ccW,B.ccQ,B.ccM,B.bbG,B.bbH,B.d6j,B.d6k,B.d3K,B.d3M,B.d3L,B.da9,B.daa])
w(A.wx,[B.ccP,B.b4A])
v(B.aFE,A.aw)
w(A.af,[B.aqQ,B.xt])})()
A.G9(b.typeUniverse,JSON.parse('{"a8p":{"aa":[],"o":[]},"Db":{"aa":[],"o":[]},"aay":{"ab":["Db"]},"aFD":{"ab":["a8p"]},"aFE":{"aw":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.ar
return{r:w("b7<d>"),x:w("am<~>"),C:w("aqQ"),I:w("x<b7<d>>"),n:w("x<hv>"),G:w("x<z<a4<d,@>>>"),t:w("x<a4<d,@>>"),i:w("x<xt>"),s:w("x<d>"),p:w("x<o>"),S:w("x<ka>"),D:w("x<tL>"),F:w("z<a4<d,@>>"),e:w("z<xt>"),E:w("z<ka>"),j:w("z<@>"),P:w("a4<d,@>"),K:w("af"),m:w("xt"),O:w("+aplicados,propostos(e,e)"),B:w("bV<d>"),N:w("d"),J:w("ew"),y:w("de<d>"),R:w("ce<z<ka>>"),a:w("FB<aV>"),g:w("bd<z<ka>>"),z:w("@"),X:w("af?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WE=new A.cc(3e6)
D.aTn=new A.cc(8e4)
D.b26=new A.ao(58244,"MaterialIcons",!0)
D.b3W=new A.aX(C.Yu,null,null,null,null)
D.b82=new E.pm("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.b83=new E.pm("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.b84=new E.pm("O ficheiro n\xe3o tem linhas de dados.")
D.b86=new E.pm("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.b87=new E.pm("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.b88=new E.pm("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.a_e=new E.pm(y.c)
D.bOR=w(["av","za","rl","pc","ext","eml"],x.s)
D.c4n=w([],x.n)
D.c4o=w([],x.S)
D.chb={relex:0,opcom:1,reserva:2,promessa:3,valorizacoes:4,preparar:5,localizacao_oc:6,edificios:7}
D.cdl=new A.an(D.chb,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_valorizacoes_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.ar("an<d,d>"))
D.cpN=new A.acI(0,0)
D.cDA=new A.L("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cEd=new A.L("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cEt=new A.L("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cF4=new A.L("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cIo=new A.L("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"e3w","dzf",()=>A.c7("sem(\\d{1,2})",!1,!1,!1))
w($,"e8D","dla",()=>A.c7("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"e8B","dl8",()=>A.c7("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"e8C","dl9",()=>A.c7("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"e8A","dC3",()=>A.c7("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"e8E","dC4",()=>A.c7("\\s*-\\s*$",!0,!1,!1))
w($,"e8z","dC2",()=>A.c7("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"e8y","dC1",()=>A.c7("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["+RODnKbsm1R/7khsRxBIgr3THUE="]=a.current})($__dart_deferred_initializers__);