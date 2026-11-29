((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dBO(){return new B.CM(null)},
CM:function CM(d){this.a=d},
a9P:function a9P(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.c=_.a=_.ch=_.ay=_.z=_.y=null},
c8i:function c8i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c8f:function c8f(d){this.a=d},
c8g:function c8g(d,e){this.a=d
this.b=e},
c8h:function c8h(d,e){this.a=d
this.b=e},
c8r:function c8r(){},
c8p:function c8p(d){this.a=d},
c8q:function c8q(d){this.a=d},
c8t:function c8t(d){this.a=d},
c8u:function c8u(d){this.a=d},
c8s:function c8s(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c8v:function c8v(d,e){this.a=d
this.b=e},
c8w:function c8w(d,e){this.a=d
this.b=e},
c8o:function c8o(d,e,f){this.a=d
this.b=e
this.c=f},
c8n:function c8n(d,e,f){this.a=d
this.b=e
this.c=f},
c8k:function c8k(d,e){this.a=d
this.b=e},
c8j:function c8j(d,e){this.a=d
this.b=e},
c8l:function c8l(d){this.a=d},
c8m:function c8m(d,e){this.a=d
this.b=e},
a7D:function a7D(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDA:function aDA(){this.d=!1
this.c=this.a=null},
bLu:function bLu(d){this.a=d},
bLt:function bLt(d){this.a=d},
aDB:function aDB(d,e,f){this.c=d
this.d=e
this.a=f},
Yp(d){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Yp=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}w=3
return A.c(A.ys("vw_edificio_resumo"),$async$Yp)
case 3:t=a1
w=4
return A.c(A.ys("vw_edificio_top_av_za_pc"),$async$Yp)
case 4:s=a1
r=new B.b1A()
q=new A.F(Date.now(),0,!1)
p=C.i.D(C.f.j(A.D(q)),4,"0")+"-"+C.i.D(C.f.j(A.I(q)),2,"0")+"-"+C.i.D(C.f.j(A.S(q)),2,"0")
o=A.a([],x.t)
for(q=x.N,n=x.z,m=J.G(t),l=0;l<6;++l){k=D.bIW[l]
j=k==="rl"?t:s
i=r.$2(j,k+"_pct_top0")
h=r.$2(j,k+"_pct_top1")
g=r.$2(j,k+"_pct_top2")
f=r.$2(j,k+"_pct_top0_ou_top2")
if(i==null&&h==null&&g==null)continue
e=A.a9(m.h(t,"n_"+k))
e=e==null?null:C.h.A(e)
o.push(A.T(["num_loja",d,"data",p,"corredor",k.toUpperCase(),"n_linhas",e,"pct_top0",i,"pct_top1",h,"pct_top2",g,"pct_top0_ou_top2",f,"capturado_em",new A.F(Date.now(),0,!1).mw().dL()],q,n))}if(o.length===0){w=1
break}q=$.Q().b
q===$&&A.b()
w=5
return A.c(q.U("edificio_top_diario").tx(o,"num_loja,data,corredor"),$async$Yp)
case 5:case 1:return A.k(u,v)}})
return A.l($async$Yp,v)},
b1B(d){var w=0,v=A.m(x.H),u,t,s
var $async$b1B=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.Q().b
t===$&&A.b()
s=x.z
w=3
return A.c(t.aY("edificio_top_seccao_gravar",A.T(["p_num_loja",d],x.N,s),s),$async$b1B)
case 3:case 1:return A.k(u,v)}})
return A.l($async$b1B,v)},
b1A:function b1A(){},
wI(d,e,f){var w=D.Vi,v=3
return B.dBS(d,e,f,f)},
dBS(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$wI=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:l=D.Vi
k=3
r=1,o=x.H
case 3:t=7
w=10
return A.c(e.$0(),$async$wI)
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
w=n instanceof A.e0?11:13
break
case 11:q=n
p=q.b==="57014"
if(!p)throw j
if(r>=k)throw A.t(new E.pg("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.h(r)+" tentativas). Tenta outra vez daqui a pouco."))
n=r
w=14
return A.c(A.dN(new A.cc(C.h.ac(l.a*n)),null,o),$async$wI)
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
return A.l($async$wI,v)},
b8z(d,e,f){return B.dBW(d,e,f)},
dBW(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b8z=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:k={}
j=$.Q().b
j===$&&A.b()
t=J.G(d)
s=t.gv(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.dM(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.b8A(k,r,e,j,f,null,s)
if(4<o)o=4
l=J.hn(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.c(A.eY(l,x.H),$async$b8z)
case 3:case 1:return A.k(u,v)}})
return A.l($async$b8z,v)},
CN(d,e,f){return B.dBV(d,e,f)},
dBV(d,e,f){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$CN=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.Q()
k=l.b
k===$&&A.b()
k=k.U("import_runs")
p=d.a
o=d.e.length
n=d.w.length
l=l.b.gd6().e.a
l=l==null?null:l.r
l=l==null?null:l.a
w=3
return A.c(k.d8(0,A.T(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",l,"num_loja",f],x.N,x.X)),$async$CN)
case 3:A:{l=null
if("reserva_moradas"===p){l="reserva"
break A}if("promessa_encomendas"===p){l="promessa"
break A}if("valorizacoes_pendentes"===p){l="valorizacoes"
break A}if("promessa_linhas_preparar"===p){l="preparar"
break A}if("promessa_linhas_localizadas_oc"===p){l="localizacao_oc"
break A}if("relex_linhas_preparadas"===p)break A
if("lean_pedidos_nao_valorizados"===p)break A
if("lean_quebras"===p)break A
if("reserva_eml_buffer"===p)break A
if("reserva_contentores"===p)break A
if("lean_triagem"===p)break A
if("lean_otif_semanal"===p)break A
if("lean_rupturas_visuais"===p)break A
if("lean_preparacao_on_time"===p)break A
if("relex_disponibilidade"===p)break A
if("lean_rupturas_visuais_dpt"===p)break A
if("lean_rupturas_visuais_dpt_lista_ref"===p)break A
l=C.i.bv(p,"opcom_")?"opcom":"relex"
break A}r=l
if(r==null){u=null
w=1
break}q=null
t=5
w=8
return A.c(B.wI("ao registar o resumo do hist\xf3rico",new B.b8w(r,f,d),x.H),$async$CN)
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
return A.c(B.wI("ao registar o resumo dos edif\xedcios",new B.b8x(f),x.H),$async$CN)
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
return A.c(B.Yp(f),$async$CN)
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
return A.c(B.b1B(f),$async$CN)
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
return A.c(B.b8s(f),$async$CN)
case 26:l=a1
u=l==null?q:l
w=1
break
case 10:u=q
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$CN,v)},
b8s(d){return B.dBP(d)},
dBP(d){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$b8s=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.bwx(d),$async$b8s)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aA(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aA(q,""+r.b+" para validar")
p=q
q=J.q0(p,", ")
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
return A.l($async$b8s,v)},
b8y(d){var w,v
for(w=0;w<28;++w){v=C.DN[w]
if(v.a===d)return v}return null},
ZW(d,e){var w=0,v=A.m(x.F),u,t,s,r,q,p,o,n,m,l,k,j
var $async$ZW=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=B.b8y(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aE(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.q)(r),++p){o=r[p]
n=J.G(o)
m=n.h(o,"num_loja")
if(A.h(m==null?"":m).length!==0)s.F(0,A.h(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.b2b)
s=A.dG(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.n()){w=6
break}m=s.d
w=7
return A.c(B.wI("ao apagar as linhas anteriores",new B.b8t(d,m==null?n.a(m):m),q),$async$ZW)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.YT)
w=j.ay?8:10
break
case 8:l=A.aE(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.q)(s),++p){q=J.p(s[p],"morada")
k=A.h(q==null?"":q).split("-")
if(k.length>=2)l.F(0,k[0]+"-"+k[1])}s=A.dG(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.n()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.c(B.wI("ao apagar as linhas anteriores (zona "+n+")",new B.b8u(d,t,n),r),$async$ZW)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.c(B.wI("ao apagar as linhas anteriores",new B.b8v(d,t),x.z),$async$ZW)
case 14:case 9:u=B.d9F(d.e,t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ZW,v)},
dBQ(d,e){var w,v=B.b8y(d.a)
if(v==null||!v.ch)return d.e
w=e==null?d.y:e
if(w==null)throw A.t(D.YT)
return B.d9F(d.e,w)},
dBX(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.b8y(d.a)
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
q=r.i("ac<A.E>")
p=A.dr(new A.ac(new A.di(new A.a5(u,new B.b8D(t),A.Z(u).i("a5<1,d?>")),r),new B.b8E(s),q),q.i("A.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.ao(0,", ")+n+s+")."},
d9F(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.q)(d),++t){s=d[t]
r=A.zo(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
dBR(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.bf(w))throw A.t(D.b2f)
return w},
dBT(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dsU().kr(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.ey(w,null)
if(v<1||v>53)return d
u=A.a1(A.D(new A.F(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aH(0-A.ck(A.cJ(u)-1,0,0,0,0,0).a).aH(A.ck((v-1)*7,0,0,0,0,0).a)
s=A.a1(A.D(t),A.I(t),A.S(t),0,0,0,0,0).dL()
w=A.a([],x.t)
for(r=J.R(d),q=x.N,p=x.z;r.n();){o=r.gt(r)
n=A.zo(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
zf(d,e,f,g,h){return B.dBU(d,e,f,g,h)},
dBU(b6,b7,b8,b9,c0){var w=0,v=A.m(x.C),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$zf=A.i(function(c1,c2){if(c1===1){s.push(c2)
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
return A.c(r.ra(),$async$zf)
case 10:q=c2
w=11
return A.c(A.dN(D.aNP,null,e),$async$zf)
case 11:w=12
return A.c(A.aT7(B.dS2(),q,null,d,a0),$async$zf)
case 12:p=c2
a2=J.R(p)
case 13:if(!a2.n()){w=14
break}o=a2.gt(a2)
n=J.ar(p)>1?r.b+" ("+o.b+")":r.b
t=16
m=B.dBX(o,b7,b8)
if(m!=null){J.aA(b3,A.h(n)+": "+m)
w=13
break}l=B.b8y(o.a)
k=b8
a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&f?19:20
break
case 19:w=21
return A.c(c0.$2(o,n),$async$zf)
case 21:k=c2
if(k==null){J.aA(b3,A.h(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&k!=null?22:24
break
case 22:a4=B.d9F(o.e,k)
w=23
break
case 24:a3=l
w=(a3==null?null:a3.ch)===!0?25:27
break
case 25:c2=B.dBQ(o,b8)
w=26
break
case 27:w=28
return A.c(B.ZW(o,b8),$async$zf)
case 28:case 26:a4=c2
case 23:j=a4
a3=l
if((a3==null?null:a3.db)===!0)j=B.dBT(j,r.b)
j=B.dBR(j,l)
a3=j
a5=o.c
w=29
return A.c(B.b8z(a3,o.d,a5),$async$zf)
case 29:a5=r.b
a3=k
if(a3==null)a3=o.y
w=30
return A.c(B.CN(o,a5,a3),$async$zf)
case 30:i=c2;++b0
a3=A.h(n)
a5=o.b
a6=J.ar(j)
a7=B.dT1(o)
a8=i==null?"":"\n"+i
J.aA(b2,a3+" \u2014 "+a5+" ("+a6+" registos)"+a7+a8)
t=7
w=18
break
case 16:t=15
b4=s.pop()
h=A.P(b4)
J.aA(b3,A.h(n)+": "+A.h(h))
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
J.aA(b3,r.b+": "+A.h(g))
w=9
break
case 6:w=2
break
case 9:case 4:++a1
w=3
break
case 5:b9.$3(b1.gv(b6),b1.gv(b6),"")
u=new B.apt(b2,b3)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zf,v)},
d0R(d){return B.dOl(d)},
dOl(d){var w=0,v=A.m(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$d0R=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=E.doN(d)
if(m.gSR().a===0)throw A.t(D.b2g)
r=A.a([],x.i)
o=m.gSR(),o=new A.bF(o,o.r,o.e,A.x(o).i("bF<2>"))
case 3:if(!o.n()){w=4
break}q=o.d.gaJj(0)
p=B.dMj(q)
if(p==null){w=3
break}t=6
k=J
j=r
w=9
return A.c(B.d0S(q,p),$async$d0R)
case 9:k.aA(j,f)
t=2
w=8
break
case 6:t=5
l=s.pop()
if(!(A.P(l) instanceof E.pg))throw l
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.ar(r)===0)throw A.t(D.b2c)
u=r
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$d0R,v)},
d0S(c4,c5){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$d0S=A.i(function(c6,c7){if(c6===1)return A.j(c7,v)
for(;;)switch(w){case 0:c2=c5.d
c3=c2+1
if(c4.length<=c3)throw A.t(D.b2d)
if(c5.z!=null){t=c4[1]
s=B.dd0(B.Mg(1<t.length?t[1]:null))
t=c4[1]
r=B.dd0(B.Mg(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.v(t,x.P)
o=A.a([],x.t)
n=x.z
m=A.v(t,n)
for(l=c5.CW,k=null,j=null,i=null,h=0;h<c2;++h){g=c4[h]
f=B.Mg(0<g.length?g[0]:null)
if(typeof f!="string")continue
if(l)i=i==null?B.doJ(f):i
if(A.jJ(f,"storeName2",0)){e=$.df8().kr(f)
if(e!=null){g=e.b
d=g[1]
d.toString
k=C.i.R(d)
g=g[2]
g.toString
j="ST"+g}}else if(A.jJ(f,"magasin",0)){e=$.df6().kr(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.D(d,3,"0")
g=g[2]
g.toString
k=C.i.R(g)}}else if(A.jJ(f,"lojaFinal",0)){e=$.df7().kr(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.D(d,3,"0")
g=g[2]
g.toString
k=C.i.R(g)}}}c2=c5.x,g=A.Z(c2).i("a5<1,d>"),d=c2.length!==0,a0=c5.w,a1=a0!=null,a2=r!=null,a3=s!=null,a4=c5.y,a5=a4.length,a6=c5.e,a7=a6.length,a8=c5.cx,a9=a8!=null,b0=x.H,h=c3
case 3:if(!(h<c4.length)){w=5
break}w=C.f.a0(h-c3,500)===0?6:7
break
case 6:w=8
return A.c(A.dN(C.bd,null,b0),$async$d0S)
case 8:case 7:b1=c4[h]
if(B.dOI(b1,a7)){w=4
break}if(a9)if(B.aSH(B.Mg(0<b1.length?b1[0]:null))===a8){w=4
break}f=B.Mg(0<b1.length?b1[0]:null)
b2=typeof f=="string"
if(b2&&l)i=i==null?B.doJ(f):i
if(b2)b3=A.jJ(f,"storeName2",0)
else b3=!1
if(b3){e=$.df8().kr(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
k=C.i.R(b3)
b2=b2[2]
b2.toString
j="ST"+b2}w=4
break}if(b2)b3=A.jJ(f,"magasin",0)
else b3=!1
if(b3){e=$.df6().kr(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.D(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.R(b2)}w=4
break}if(b2)b3=A.jJ(f,"lojaFinal",0)
else b3=!1
if(b3){e=$.df7().kr(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.D(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.R(b2)}w=4
break}if(b2)b2=A.jJ(f,"Filtros aplicados",0)
else b2=!1
if(b2){w=4
break}b4=A.v(t,n)
for(b5=0;b5<a7;++b5){b6=a6[b5]
b7=b6.a
if(b7==null)continue
b4.k(0,b7,B.dM_(B.Mg(b5<b1.length?b1[b5]:null),b6.b))}for(b8=0;b8<a5;++b8){b7=a4[b8]
if(b4.h(0,b7)==null||J.r(b4.h(0,b7),""))b4.k(0,b7,m.h(0,b7))
else m.k(0,b7,b4.h(0,b7))}if(a3)b4.k(0,"periodo_inicio",s)
if(a2)b4.k(0,"periodo_fim",r)
if(C.e.ba(c2,new B.d0T(b4))){w=4
break}b9=!a1||a0.length===0
if(!d||b9){o.push(b4)
w=4
break}c0=new A.a5(c2,new B.d0U(b4),g).ao(0,"||")
if(p.ap(0,c0))q.push("Linha "+(h+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c0,b4)
case 4:++h
w=3
break
case 5:if(p.a===0)c1=o
else{c2=p.$ti.i("bh<2>")
c2=A.H(new A.bh(p,c2),c2.i("A.E"))
c2.$flags=1
c1=c2}if(c1.length===0)throw A.t(D.b2h)
u=new B.x8(c5.a,c5.b,c5.c,a0,c1,s,r,q,k,j,i)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$d0S,v)},
dT1(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
doJ(d){var w,v,u,t,s,r,q,p=null,o=$.dvv().kr(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.ey(v,p)
u=w[2]
u.toString
u=A.ey(u,p)
t=w[1]
t.toString
s=A.a1(v,u,A.ey(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.ey(v,p)
u=w[5]
u.toString
u=A.ey(u,p)
w=w[4]
w.toString
r=A.a1(v,u,A.ey(w,p)-1,0,0,0,0,0)
q=!r.dg(s)?r:s}else q=s
return C.i.D(C.f.j(A.D(q)),4,"0")+"-"+C.i.D(C.f.j(A.I(q)),2,"0")+"-"+C.i.D(C.f.j(A.S(q)),2,"0")},
dMj(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=C.DN[v]
t=u.d
if(t>=d.length)continue
s=d[t]
t=A.a([],w)
for(r=s.length,q=0;q<s.length;s.length===r||(0,A.q)(s),++q)t.push(B.dOa(B.Mg(s[q])))
t=new B.cZi(t)
if(!t.$1(u.f)){r=u.r
t=r.length!==0&&t.$1(r)}else t=!0
if(t)return u}return null},
dOI(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.Mg(d[w])!=null)return!1
return!0},
Mg(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dc){w=v.a.j(0)
return C.i.R(w)==="#"?null:w}if(v instanceof A.km)return v.a
if(v instanceof A.kg)return v.a
if(v instanceof A.rp)return v.a
if(v instanceof A.q9)return A.a1(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.qa)return A.a1(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.pz)return v.aBZ()
if(v instanceof A.pc)return v.a
return v.j(0)},
dM_(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.aSH(d)
return w==null||w.length===0?t:w
case 1:return B.cXB(d)
case 2:v=B.cXB(d)
return v==null?t:C.h.ac(v)
case 3:if(A.pR(d))return d
u=B.cXB(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.R(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dd0(d)
case 5:return B.dNi(d)
case 6:return B.dMo(d)
case 7:u=B.cXB(d)
return u==null?t:u*100
case 8:return B.dP6(d)
case 9:return B.dOh(d)
case 10:return B.dOK(d)
case 11:return B.dOg(d)}},
dNi(d){var w,v,u
if(d instanceof A.cc)w=d
else w=d instanceof A.F?A.ck(0,A.cX(d),0,0,A.dh(d),0):null
if(w==null)return null
v=w.a
u=C.f.ak(v,36e8)
v=C.f.ak(v,6e7)
return C.i.D(C.f.j(u%24),2,"0")+":"+C.i.D(C.f.j(v%60),2,"0")},
dMo(d){if(d instanceof A.cc)return C.f.ak(d.a,1000)/6e4
if(d instanceof A.F)return A.cX(d)*60+A.dh(d)
return null},
aSH(d){if(d==null)return null
if(typeof d=="string")return C.i.R(d)
if(typeof d=="number"&&d===C.h.f7(d))return C.f.j(C.h.A(d))
if(d instanceof A.F)return d.dL()
return C.i.R(J.dI(d))},
cXB(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.R(d)
v=A.aT(w,",",".")
if(v.length===0)return null
return A.d6h(v)}return null},
dd0(d){var w
if(d==null)return null
if(d instanceof A.F)return B.dpa(d)
if(typeof d=="string"){w=A.p0(C.i.R(d))
return w==null?null:B.dpa(w)}return null},
dpa(d){return""+A.D(d)+"-"+C.i.D(C.f.j(A.I(d)),2,"0")+"-"+C.i.D(C.f.j(A.S(d)),2,"0")},
dP6(d){var w
if(d instanceof A.F)return d.dL()
if(typeof d=="string"){w=A.p0(C.i.R(d))
return w==null?null:w.dL()}return null},
dOK(d){var w=B.aSH(d)
if(w==null)return null
return C.i.R(C.i.lh(w,$.dvw(),""))},
dOh(d){var w,v,u=B.aSH(d)
if(u==null)return null
w=$.dvu().kr(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
dOg(d){var w,v,u=B.aSH(d)
if(u==null)return null
w=$.dvt().kr(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
dOa(d){var w,v,u,t=d==null?null:J.dI(d)
if(t==null)t=""
w=C.i.R(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.aT(w,t,u)}return w},
b8A:function b8A(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b8B:function b8B(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8C:function b8C(d,e,f){this.a=d
this.b=e
this.c=f},
b8w:function b8w(d,e,f){this.a=d
this.b=e
this.c=f},
b8x:function b8x(d){this.a=d},
b8t:function b8t(d,e){this.a=d
this.b=e},
b8u:function b8u(d,e,f){this.a=d
this.b=e
this.c=f},
b8v:function b8v(d,e){this.a=d
this.b=e},
b8D:function b8D(d){this.a=d},
b8E:function b8E(d){this.a=d},
apt:function apt(d,e){this.b=d
this.c=e},
x8:function x8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d0T:function d0T(d){this.a=d},
d0U:function d0U(d){this.a=d},
cZi:function cZi(d){this.a=d},
cZk:function cZk(d){this.a=d},
cZj:function cZj(d){this.a=d},
ddm(){var w=0,v=A.m(x.E),u,t,s,r
var $async$ddm=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.b9($.bs,x.g)
t=new A.c6(s,x.R)
new A.F7(r,"change",!1,x.a).gM(0).cU(new B.d4A(r,t),x.H)
r.addEventListener("cancel",A.ir(new B.d4B(r,t)))
r.click()
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ddm,v)},
d4A:function d4A(d,e){this.a=d
this.b=e},
d4B:function d4B(d,e){this.a=d
this.b=e},
OW(d,e,f){return B.dBv(d,e,f)},
dBv(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$OW=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.c77.h(0,d)
if(k==null){w=1
break}w=3
return A.c(A.ys(k),$async$OW)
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
m=$.Q().b
m===$&&A.b()
m=m.U("metricas_historico")
q=A.e3(r,o,n)
J.bk(q,"data_referencia",e)
w=10
return A.c(m.d8(0,q),$async$OW)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.P(j) instanceof A.e0))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.Q().b
q===$&&A.b()
w=11
return A.c(q.U("metricas_historico").d8(0,r),$async$OW)
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$OW,v)},
bwx(d){var w=0,v=A.m(x.O),u,t,s,r,q,p
var $async$bwx=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=$.Q().b
q===$&&A.b()
t=x.z
p=x.j
w=3
return A.c(q.aY("sscc_gerar_acertos",A.T(["p_num_loja",d],x.N,t),t),$async$bwx)
case 3:s=p.a(f)
q=J.G(s)
if(q.ga3(s)){u=D.cje
w=1
break}r=x.P.a(q.gM(s))
q=J.G(r)
t=A.a9(q.h(r,"aplicados"))
t=t==null?null:C.h.A(t)
if(t==null)t=0
q=A.a9(q.h(r,"propostos"))
q=q==null?null:C.h.A(q)
u=new A.abV(t,q==null?0:q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bwx,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[12]
E=c[8]
F=c[13]
B.CM.prototype={
Z(){return new B.a9P(C.nX)}}
B.a9P.prototype={
a2(){this.ad()
this.LM()},
LM(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$LM=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.c(A.Qn(),$async$LM)
case 7:q=e
if(q==null){w=1
break}w=8
return A.c(A.t8(),$async$LM)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.R(p);m.n();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.m(new B.c8i(n,r,q,p))
r.FC()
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
return A.l($async$LM,v)},
FC(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$FC=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.m(new B.c8f(r))
t=4
w=7
return A.c(A.aTi(r.e),$async$FC)
case 7:q=e
if(r.c==null){w=1
break}r.m(new B.c8g(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.P(n)
if(r.c==null){w=1
break}r.m(new B.c8h(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$FC,v)},
G2(){var w=0,v=A.m(x.H),u=this,t,s
var $async$G2=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.c(A.aD(null,null,!0,null,new B.c8r(),s,null,!0,x.N),$async$G2)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.c(u.Nv(),$async$G2)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.c(u.Nu(),$async$G2)
case 9:case 8:case 4:return A.k(null,v)}})
return A.l($async$G2,v)},
Nv(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$Nv=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=A.a([C.i3],x.D)
w=3
return A.c($.def().E3(s,null,null),$async$Nv)
case 3:r=e
if(J.bf(r)){w=1
break}w=4
return A.c(t.Nt(r),$async$Nv)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Nv,v)},
Nu(){var w=0,v=A.m(x.H),u,t=this,s
var $async$Nu=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.c(B.ddm(),$async$Nu)
case 3:s=e
if(J.bf(s)){w=1
break}w=4
return A.c(t.Nt(s),$async$Nu)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Nu,v)},
Nt(d){return this.bgq(d)},
bgq(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Nt=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.m(new B.c8t(r))
t=4
o=r.e
n=r.f
m=r.d?r.gb7d():null
w=7
return A.c(B.zf(d,n,o,new B.c8u(r),m),$async$Nt)
case 7:q=f
if(r.c==null){w=1
break}r.m(new B.c8v(r,q))
if(q.b.length!==0)r.FC()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.P(k)
if(r.c==null){w=1
break}r.m(new B.c8w(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Nt,v)},
b7e(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aD(v,v,!1,v,new B.c8o(u,this,e),w,v,!0,x.N)},
E(d){var w=this,v=null,u=A.y(d),t=u.ok,s=A.f("Importar v\xe1rios ficheiros",v,v,v,v,t.w,v,v,v),r=w.ay,q=w.ch,p=w.w,o=p?v:w.gb7i(),n=p?C.k4:D.aZ5,m=x.p
o=A.a([s,C.H,new B.a7D(r,q,w.gb_E(),v),C.H,A.h3(n,A.f(p?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v),o)],m)
if(w.w&&w.x.length!==0){t=t.Q
s=A.a([C.L,A.f(w.x,v,v,v,v,t,v,v,v)],m)
if(t==null)t=v
else{r=u.ax
q=r.rx
t=t.a1(q==null?r.k3:q)}s.push(new A.B(C.fl,A.f("Ficheiros grandes (dezenas de milhares de linhas) s\xe3o lidos no pr\xf3prio browser e podem deixar o separador sem resposta durante um ou dois minutos. Se aparecer \xabEsta p\xe1gina n\xe3o est\xe1 a responder\xbb, escolhe \xabEsperar\xbb. Na app Windows/Android n\xe3o acontece.",v,v,v,v,t,v,v,v),v))
C.e.u(o,s)}if(!w.w&&w.y!=null){t=w.y
t.toString
s=w.z
s.toString
C.e.u(o,A.a([C.H,new B.aDB(t,s,v)],m))}return A.br(new A.dw(F.T7,A.cl(A.J(A.a([A.J(o,C.V,C.k,C.q,0,C.u)],m),C.V,C.k,C.I,0,C.u),v,C.bI,v,v,C.an),v),v,v)}}
B.a7D.prototype={
Z(){return new B.aDA()}}
B.aDA.prototype={
E(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.y(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.bZo
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=C.DN[u]
if(f.ap(0,t.a))v.push(t)}w=v}s=l.d?C.DN:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aP(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gmx(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.X(A.f(p,k,k,k,k,n==null?k:n.bR(C.bK),k,k,k),1)],m)
if(g&&e==null)n.push(C.Qc)
g=A.a([A.N(n,C.t,C.k,C.q,0,k,k),C.L],m)
if(e!=null){i=v.fy
v=A.aH(C.z,i,k,16)
o=o.Q
i=o==null?k:o.a1(i)
g.push(new A.B(C.f6,A.N(A.a([v,C.a6,A.X(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,i,k,k,k),1),A.ay(!1,F.aqT,k,k,!0,k,k,l.a.e,k,k)],m),C.C,C.k,C.q,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a1(n==null?v.k3:n)}p.push(new A.B(C.eg,A.f("Ainda nada importado hoje.",k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.q)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.bgp(j,t.b,o))}i=l.d
v=A.aH(i?C.nM:D.aXf,k,k,18)
p.push(new A.cQ(C.bb,k,k,A.h7(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k),new B.bLu(l),k),k))
C.e.u(g,p)}return A.aS(k,A.J(g,C.C,C.k,C.q,0,C.u),C.D,k,k,new A.b7(r,k,k,q,k,k,C.al),k,k,k,k,C.cH,k,k,k)},
bgp(d,e,f){var w,v,u,t,s,r,q=null,p=f!=null&&J.cK(f),o=d.ax
if(p)w=o.b
else{v=o.rx
w=v==null?o.k3:v}o=p?C.iQ:F.Xp
o=A.aH(o,p?w:w.aW(0.5),q,16)
v=d.ok.Q
u=v==null
if(u)t=q
else t=v.a1(p?q:w)
t=A.a([o,C.a6,A.X(A.f(e,q,q,q,q,t,q,q,q),1)],x.p)
if(p){o=A.a([],x.s)
for(s=J.R(f);s.n();){r=s.gt(s)
o.push(C.i.D(C.f.j(A.cX(r)),2,"0")+":"+C.i.D(C.f.j(A.dh(r)),2,"0"))}o=C.e.ao(o," \xb7 ")
t.push(A.f(o,q,q,q,q,u?q:v.a1(w),C.k7,q,q))}return new A.B(C.iP,A.N(t,C.t,C.k,C.q,0,q,q),q)}}
B.aDB.prototype={
E(d){var w,v,u,t,s,r,q,p,o=null,n=A.y(d),m=this.c,l=m.length,k=this.d,j=k.length,i=n.ax,h=i.RG
if(h==null)h=i.k2
w=A.aP(12)
v=j===0?"":", "+j+" com erro"
u=n.ok
t=u.z
t=t==null?o:t.bR(C.bK)
s=x.p
t=A.a([A.f(""+l+" de "+(l+j)+" importado(s) com sucesso"+v+".",o,o,o,o,t,o,o,o),C.L],s)
for(l=m.length,j=i.b,u=u.Q,r=0;r<m.length;m.length===l||(0,A.q)(m),++r){q=m[r]
t.push(new A.B(C.iP,A.N(A.a([A.aH(C.iQ,j,o,18),C.a6,new A.bK(1,C.ar,A.f(q,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.q,0,o,o),o))}for(m=k.length,i=i.fy,r=0;r<k.length;k.length===m||(0,A.q)(k),++r){p=k[r]
t.push(new A.B(C.iP,A.N(A.a([A.aH(C.WX,i,o,18),C.a6,new A.bK(1,C.ar,A.f(p,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.q,0,o,o),o))}return A.aS(o,A.J(t,C.C,C.k,C.q,0,C.u),C.D,o,o,new A.b7(h,o,o,w,o,o,C.al),o,o,o,o,C.cH,o,o,o)}}
B.apt.prototype={}
B.x8.prototype={}
var z=a.updateTypes(["al<~>()","al<d?>(x8,d)","al<z<x8>>(eE)"])
B.c8i.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a3(u.e)===C.v
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.c8f.prototype={
$0(){return this.a.ch=null},
$S:0}
B.c8g.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.c8h.prototype={
$0(){return this.a.ch=A.h(this.b)},
$S:0}
B.c8r.prototype={
$1(d){return A.JT(A.a([A.bvq(D.czR,new B.c8p(d)),A.bvq(D.cAr,new B.c8q(d))],x.p),D.czB)},
$S:114}
B.c8p.prototype={
$0(){return A.O(this.a,!1).T("ficheiros")},
$S:0}
B.c8q.prototype={
$0(){return A.O(this.a,!1).T("pasta")},
$S:0}
B.c8t.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.z=w.y=null},
$S:0}
B.c8u.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.m(new B.c8s(w,f,d,e))},
$S:1757}
B.c8s.prototype={
$0(){var w=this,v=w.b
v=v.length===0?"Conclu\xeddo.":'A importar "'+v+'" ('+w.c+"/"+w.d+")\u2026"
w.a.x=v},
$S:0}
B.c8v.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.y=w.b
v.z=w.c},
$S:0}
B.c8w.prototype={
$0(){var w=this.a
w.w=!1
w.y=C.w
w.z=A.a(["Erro ao importar: "+A.h(this.b)],x.s)},
$S:0}
B.c8o.prototype={
$1(d){return new A.dv(new B.c8n(this.a,this.b,this.c),null)},
$S:11}
B.c8n.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.y(d).ok.Q
if(o==null)o=p
else{w=A.y(d).ax
v=w.rx
o=o.a1(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.R(this.b.r),s=x.r;t.n();){r=t.gt(t)
q=r.b
u.push(new A.b3(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p),C.ad,p,s))}t=x.p
u=A.J(A.a([o,C.H,new A.U(p,44,new A.bW(v,p,u,new B.c8k(w,e),C.ys,p,!0,p,x.B),p)],t),C.C,C.k,C.I,0,C.u)
v=A.ay(!1,D.cDH,p,p,!0,p,p,new B.c8l(d),p,p)
return A.aJ(A.a([v,A.b_(C.oF,w.a==null?p:new B.c8m(w,d),p)],t),p,p,u,p,p,p,D.cyZ)},
$S:13}
B.c8k.prototype={
$1(d){return this.b.$1(new B.c8j(this.a,d))},
$S:5}
B.c8j.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.c8l.prototype={
$0(){return A.O(this.a,!1).b9()},
$S:0}
B.c8m.prototype={
$0(){return A.O(this.b,!1).T(this.a.a)},
$S:0}
B.bLu.prototype={
$0(){var w=this.a
return w.m(new B.bLt(w))},
$S:0}
B.bLt.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b1A.prototype={
$2(d,e){var w=A.a9(J.p(d,e))
return w==null?null:w},
$S:1758}
B.b8A.prototype={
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
return A.c(B.wI(h,new B.b8B(r,q,i,o),p),$async$$0)
case 8:w=6
break
case 7:w=9
return A.c(B.wI(h,new B.b8C(r,q,i),p),$async$$0)
case 9:case 6:s.b=s.b+i.length
w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.b8B.prototype={
$0(){var w=this
return w.a.U(w.b).tx(w.c,w.d)},
$S:174}
B.b8C.prototype={
$0(){return this.a.U(this.b).d8(0,this.c)},
$S:174}
B.b8w.prototype={
$0(){return B.OW(this.a,this.c.z,this.b)},
$S:1}
B.b8x.prototype={
$0(){return B.OW("edificios",null,this.a)},
$S:1}
B.b8t.prototype={
$0(){var w=$.Q().b
w===$&&A.b()
return w.U(this.a.c).dz(0).Y("num_loja",this.b)},
$S:174}
B.b8u.prototype={
$0(){var w=$.Q().b
w===$&&A.b()
w=w.U(this.a.c).dz(0).Y("num_loja",this.b)
return A.dg(w.c8(w.ca("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:174}
B.b8v.prototype={
$0(){var w=$.Q().b
w===$&&A.b()
return w.U(this.a.c).dz(0).Y("num_loja",this.b)},
$S:174}
B.b8D.prototype={
$1(d){return A.a_(J.p(d,this.a))},
$S:478}
B.b8E.prototype={
$1(d){return d!==this.a},
$S:9}
B.d0T.prototype={
$1(d){var w=this.a.h(0,d)
return J.dI(w==null?"":w).length===0},
$S:9}
B.d0U.prototype={
$1(d){var w=this.a.h(0,d)
return A.h(w==null?"":w)},
$S:23}
B.cZi.prototype={
$1(d){return C.e.f4(d,new B.cZk(this.a))},
$S:487}
B.cZk.prototype={
$1(d){return C.e.ba(this.a,new B.cZj(d))},
$S:9}
B.cZj.prototype={
$1(d){return C.i.l(d,this.a)},
$S:9}
B.d4A.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hg(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.xK(t,new A.F(A.nc(u.lastModified,0,!1),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.eM(0,n)},
$S:43}
B.d4B.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.eM(0,D.bZp)},
$S:43};(function installTearOffs(){var w=a._instance_0u,v=a._instance_2u,u=a._static_1
var t
w(t=B.a9P.prototype,"gb_E","FC",0)
w(t,"gb7i","G2",0)
v(t,"gb7d","b7e",1)
u(B,"dS2","d0R",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.a8,[B.CM,B.a7D])
w(A.aa,[B.a9P,B.aDA])
w(A.wf,[B.c8i,B.c8f,B.c8g,B.c8h,B.c8p,B.c8q,B.c8t,B.c8s,B.c8v,B.c8w,B.c8j,B.c8l,B.c8m,B.bLu,B.bLt,B.b8A,B.b8B,B.b8C,B.b8w,B.b8x,B.b8t,B.b8u,B.b8v])
w(A.na,[B.c8r,B.c8u,B.c8o,B.c8k,B.b8D,B.b8E,B.d0T,B.d0U,B.cZi,B.cZk,B.cZj,B.d4A,B.d4B])
w(A.wg,[B.c8n,B.b1A])
v(B.aDB,A.aw)
w(A.ae,[B.apt,B.x8])})()
A.FA(b.typeUniverse,JSON.parse('{"a7D":{"a8":[],"o":[]},"CM":{"a8":[],"o":[]},"a9P":{"aa":["CM"]},"aDA":{"aa":["a7D"]},"aDB":{"aw":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.aq
return{r:w("b3<d>"),x:w("al<~>"),C:w("apt"),I:w("w<b3<d>>"),n:w("w<hm>"),G:w("w<z<a7<d,@>>>"),t:w("w<a7<d,@>>"),i:w("w<x8>"),s:w("w<d>"),p:w("w<o>"),S:w("w<jZ>"),D:w("w<vm>"),F:w("z<a7<d,@>>"),e:w("z<x8>"),E:w("z<jZ>"),j:w("z<@>"),P:w("a7<d,@>"),K:w("ae"),m:w("x8"),O:w("+aplicados,propostos(e,e)"),B:w("bW<d>"),N:w("d"),J:w("eE"),y:w("di<d>"),R:w("c6<z<jZ>>"),a:w("F7<aV>"),g:w("b9<z<jZ>>"),z:w("@"),X:w("ae?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Vi=new A.cc(3e6)
D.aNP=new A.cc(8e4)
D.aXf=new A.an(58244,"MaterialIcons",!0)
D.aZ5=new A.aX(C.X9,null,null,null,null)
D.b2b=new E.pg("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.b2c=new E.pg("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.b2d=new E.pg("O ficheiro n\xe3o tem linhas de dados.")
D.b2f=new E.pg("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.b2g=new E.pg("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.b2h=new E.pg("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.YT=new E.pg(y.c)
D.bIW=w(["av","za","rl","pc","ext","eml"],x.s)
D.bZo=w([],x.n)
D.bZp=w([],x.S)
D.cb_={relex:0,opcom:1,reserva:2,promessa:3,valorizacoes:4,preparar:5,localizacao_oc:6,edificios:7}
D.c77=new A.am(D.cb_,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_valorizacoes_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.aq("am<d,d>"))
D.cje=new A.abV(0,0)
D.cyZ=new A.L("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.czB=new A.L("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.czR=new A.L("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cAr=new A.L("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cDH=new A.L("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"dWZ","dsU",()=>A.ce("sem(\\d{1,2})",!1,!1,!1))
w($,"e0U","df8",()=>A.ce("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"e0S","df6",()=>A.ce("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"e0T","df7",()=>A.ce("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"e0R","dvv",()=>A.ce("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"e0V","dvw",()=>A.ce("\\s*-\\s*$",!0,!1,!1))
w($,"e0Q","dvu",()=>A.ce("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"e0P","dvt",()=>A.ce("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["5PKUpKF2oolYV8YthFZc4rRSpHw="]=a.current})($__dart_deferred_initializers__);