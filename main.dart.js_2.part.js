((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e2y(){return new B.E4(null)},
dGW(d){return C.e.b7(A.a(d.split("\n"),x.s),new B.b64())},
E4:function E4(d){this.a=d},
acP:function acP(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.y=null
_.z=0
_.Q=1
_.c=_.a=_.cy=_.cx=_.at=_.as=null},
cn4:function cn4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cn1:function cn1(d){this.a=d},
cn2:function cn2(d,e){this.a=d
this.b=e},
cn3:function cn3(d,e){this.a=d
this.b=e},
cnd:function cnd(){},
cnb:function cnb(d){this.a=d},
cnc:function cnc(d){this.a=d},
cng:function cng(d,e){this.a=d
this.b=e},
cni:function cni(d){this.a=d},
cne:function cne(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cnh:function cnh(d){this.a=d},
cnf:function cnf(d,e){this.a=d
this.b=e},
cnj:function cnj(d,e){this.a=d
this.b=e},
cnk:function cnk(d,e){this.a=d
this.b=e},
cna:function cna(d,e,f){this.a=d
this.b=e
this.c=f},
cn9:function cn9(d,e,f){this.a=d
this.b=e
this.c=f},
cn6:function cn6(d,e){this.a=d
this.b=e},
cn5:function cn5(d,e){this.a=d
this.b=e},
cn7:function cn7(d){this.a=d},
cn8:function cn8(d,e){this.a=d
this.b=e},
aaw:function aaw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aIO:function aIO(){this.d=!1
this.c=this.a=null},
bWC:function bWC(d){this.a=d},
bWB:function bWB(d){this.a=d},
anD:function anD(d,e,f){this.c=d
this.d=e
this.a=f},
b64:function b64(){},
dQX(d){var w=A.n(d==null?"":d),v=A.bm("\\D",!0,!1,!1),u=A.as(w,v,"")
return u.length===20&&C.i.bf(u,"00")?C.i.cd(u,2):u},
em9(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="data",d=null,a0="num_loja",a1="saidas_unidades",a2="entradas_unidades",a3=x.N,a4=x.P,a5=A.x(a3,a4),a6=A.x(a3,a4)
a4=x.C
w=A.x(a3,a4)
v=A.x(a3,a4)
u=new B.dvp(a6)
for(a3=J.O(a7);a3.p();){a4=a3.gt(a3)
t=J.G(a4)
s=t.h(a4,e)
r=A.n(s==null?"":s)
if(r.length<10)continue
q=C.i.ak(r,0,10)
p=B.dQX(t.h(a4,"sscc"))
if(p.length===0)continue
s=t.h(a4,"evento")
o=A.n(s==null?"":s)
s=A.a3(t.h(a4,"qtd_mod"))
n=s==null?d:C.f.v(s)
if(n==null)n=0
s=A.a3(t.h(a4,"qtd_nova"))
m=s==null?d:C.f.v(s)
if(o==="ADJ_RECEIPT"&&n>0){l=A.n(t.h(a4,a0))+"|"+p+"|"+A.n(t.h(a4,"lm"))
k=a5.h(0,l)
if(k!=null){t=A.n(J.q(k,e))
if(r===t)t=0
else t=r<t?-1:1
t=t<0}else t=!0
if(t)a5.k(0,l,a4)}else if(D.cBk.l(0,o)&&m===0){j=u.$2(a4,q)
a4=J.G(j)
a4.k(j,a1,A.aS(a4.h(j,a1))+Math.abs(n))
v.c4(0,A.n(a4.h(j,a0))+"|"+q,new B.dvm()).H(0,p)}}for(a3=new A.bG(a5,a5.r,a5.e,a5.$ti.i("bG<2>"));a3.p();){a4=a3.d
t=J.G(a4)
q=C.i.ak(A.n(t.h(a4,e)),0,10)
j=u.$2(a4,q)
s=J.G(j)
s.k(j,a2,A.aS(s.h(j,a2))+C.f.v(A.aA(t.h(a4,"qtd_mod"))))
w.c4(0,A.n(s.h(j,a0))+"|"+q,new B.dvn()).H(0,B.dQX(t.h(a4,"sscc")))}for(a3=a6.$ti,a4=new A.b2(a6,a3.i("b2<1,2>")).gS(0);a4.p();){i=a4.d
t=i.b
s=i.a
h=w.h(0,s)
h=h==null?d:h.gA(h)
if(h==null)h=0
g=J.c6(t)
g.k(t,"entradas_sscc",h)
s=v.h(0,s)
s=s==null?d:s.gA(s)
g.k(t,"saidas_sscc",s==null?0:s)}a3=a3.i("ba<2>")
f=A.K(new A.ba(a6,a3),a3.i("E.E"))
C.e.b2(f,new B.dvo())
return f},
dvp:function dvp(d){this.a=d},
dvq:function dvq(d,e){this.a=d
this.b=e},
dvm:function dvm(){},
dvn:function dvn(){},
dvo:function dvo(){},
tF(d,e,f,g,h){return B.e2D(d,e,f,g,h,h)},
e2D(d,e,f,g,h,i){var w=0,v=A.l(i),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$tF=A.h(function(j,a0){if(j===1){s.push(a0)
w=t}for(;;)switch(w){case 0:r=1,o=f.a,n=x.H
case 3:t=7
w=10
return A.e(e.$0(),$async$tF)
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
w=m instanceof A.kr?11:13
break
case 11:q=m
p=q.b==="57014"
if(!p)throw k
if(r>=g)throw A.t(new E.oE("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.n(r)+" tentativas). Tenta outra vez daqui a pouco."))
w=14
return A.e(A.dR(new A.cl(C.f.a6(o*r)),null,n),$async$tF)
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
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$tF,v)},
bgB(d,e){return B.e2F(d,e)},
e2F(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bgB=A.h(function(f,g){if(f===1){s.push(g)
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
return A.e(B.a1y(B.el9(m,o),"num_loja,data,lm,evento,localizacao,localizacao_ant",null,"morada_movimentos"),$async$bgB)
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$bgB,v)},
a1y(d,e,f,g){return B.e2I(d,e,f,g)},
e2I(d,e,f,g){var w=0,v=A.l(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a1y=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:k={}
j=$.S().b
j===$&&A.b()
t=J.G(d)
s=t.gA(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.e2(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bgK(k,r,e,j,g,f,s)
if(4<o)o=4
l=J.hM(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.e(A.f3(l,x.H),$async$a1y)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a1y,v)},
E5(d,e,f){return B.e2H(d,e,f)},
e2H(d,e,a0){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$E5=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:k=$.S()
j=k.b
j===$&&A.b()
j=j.V("import_runs")
p=d.a
o=d.e.length
n=d.w.length
k=k.b.gdz().e.a
k=k==null?null:k.r
k=k==null?null:k.a
w=3
return A.e(j.dq(0,A.V(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",k,"num_loja",a0],x.N,x.X)),$async$E5)
case 3:k=null
switch(p){case"reserva_moradas":k="reserva"
break
case"promessa_encomendas":k="promessa"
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
case"lean_rupturas_visuais_dpt":break
case"lean_rupturas_visuais_dpt_lista_ref":break
default:k=C.i.bf(p,"opcom_")?"opcom":"relex"
break}r=k
if(r==null){u=null
w=1
break}q=null
t=5
w=8
return A.e(B.tF("ao registar o resumo do hist\xf3rico",new B.bgG(r,a0,d),D.MS,5,x.H),$async$E5)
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
return A.e(B.tF("ao registar a evolu\xe7\xe3o do stock",new B.bgH(a0),D.qN,3,x.z),$async$E5)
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
return A.e(B.tF("ao registar o resumo dos edif\xedcios",new B.bgI(a0),D.MS,5,x.H),$async$E5)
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
return A.e(B.tF("ao registar a evolu\xe7\xe3o do Top",new B.bgJ(a0),D.MS,5,x.H),$async$E5)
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
return A.e(B.bgw(a0),$async$E5)
case 28:l=a2
k=A.a([],x.s)
if(l!=null)k.push(l)
j=q
if(j!=null)k.push(j)
u=k.length===0?null:C.e.ag(k,"\n")
w=1
break
case 17:u=q
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$E5,v)},
bgw(d){return B.e2z(d)},
e2z(d){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bgw=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.e(B.bG7(d),$async$bgw)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aC(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aC(q,""+r.b+" para validar")
p=q
q=J.qF(p,", ")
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
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$bgw,v)},
atV(d){var w,v
for(w=0;w<28;++w){v=$.dsn[w]
if(v.a===d)return v}return null},
a1x(d,e){var w=0,v=A.l(x.J),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a1x=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:j=B.atV(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aD(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.p)(r),++p){o=r[p]
n=J.G(o)
m=n.h(o,"num_loja")
if(A.n(m==null?"":m).length!==0)s.H(0,A.n(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.bbl)
s=A.du(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.p()){w=6
break}m=s.d
w=7
return A.e(B.tF("ao apagar as linhas anteriores",new B.bgx(d,m==null?n.a(m):m),D.qN,3,q),$async$a1x)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a0K)
w=j.ay?8:10
break
case 8:l=A.aD(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.p)(s),++p){q=J.q(s[p],"morada")
k=A.n(q==null?"":q).split("-")
if(k.length>=2)l.H(0,k[0]+"-"+k[1])}s=A.du(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.p()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.e(B.tF("ao apagar as linhas anteriores (zona "+n+")",new B.bgy(d,t,n),D.qN,3,r),$async$a1x)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.e(B.tF("ao apagar as linhas anteriores",new B.bgz(d,t),D.qN,3,x.z),$async$a1x)
case 14:case 9:u=B.dzA(d.e,t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a1x,v)},
e2A(d,e){var w,v,u=B.atV(d.a)
if(u==null||!u.ch)return d.e
w=u.a==="sscc_eventos"?d.y:null
v=w==null?e:w
if(v==null)v=d.y
if(v==null)throw A.t(D.a0K)
return B.dzA(d.e,v)},
e2J(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.atV(d.a)
if(w==null)return o
if(w.at){v=d.y
if(v==null)return y.c
if(w.a==="sscc_eventos"&&v!=="ST017")return o
if(v!==f){u=d.x
return"Este ficheiro \xe9 da loja "+(u==null?v:u)+" ("+v+n+f+")."}return o}t=w.Q
if(t==null)return o
s=w.as?f:e
if(s==null)return"N\xe3o foi poss\xedvel confirmar a tua loja \u2014 tenta mais tarde."
u=d.e
r=x.y
q=r.i("a8<E.E>")
p=A.da(new A.a8(new A.dx(new A.a6(u,new B.bgN(t),A.a1(u).i("a6<1,d?>")),r),new B.bgO(s),q),q.i("E.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.ag(0,", ")+n+s+")."},
dzA(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.p)(d),++t){s=d[t]
r=A.xZ(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
e2B(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.be(w))throw A.t(D.bbp)
return w},
bgC(d,e,f){var w=0,v=A.l(x.v),u,t,s,r,q,p,o,n,m,l,k
var $async$bgC=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:if((e==null?null:e.a)!=="sscc_eventos"||J.be(d)){u=!1
w=1
break}t=B.em9(d)
s=new A.w(Date.now(),0,!1)
r=C.i.D(C.h.j(A.A(s)),4,"0")+"-"+C.i.D(C.h.j(A.F(s)),2,"0")+"-"+C.i.D(C.h.j(A.M(s)),2,"0")
q=x.t
p=A.a([],q)
for(o=t.length,n=0;n<t.length;t.length===o||(0,A.p)(t),++n){m=t[n]
l=A.n(J.q(m,"dia"))
if(l===r)l=0
else l=l<r?-1:1
if(l<0)p.push(m)}if(f&&p.length!==0){k=new A.a6(p,new B.bgD(),x.M).ds(0,new B.bgE())
q=A.a([],q)
for(o=p.length,n=0;n<p.length;p.length===o||(0,A.p)(p),++n){m=p[n]
if(A.n(J.q(m,"dia"))!==k)q.push(m)}t=q}else t=p
w=t.length!==0?3:4
break
case 3:w=5
return A.e(B.a1y(t,"num_loja,dia",null,"sscc_rede_dia"),$async$bgC)
case 5:case 4:u=A.n(J.q(J.eH(d),"num_loja"))!=="ST017"
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bgC,v)},
e2C(d,e){var w,v,u,t,s,r,q,p,o=null,n=$.dU_().i0(e)
if(n==null)throw A.t(D.bbr)
w=n.b
v=w[1]
v.toString
v=A.dW(v,o)
u=w[2]
u.toString
u=A.dW(u,o)
w=w[3]
w.toString
t=A.Y(v,u,A.dW(w,o)-1,0,0,0,0,0)
s=C.i.D(C.h.j(A.A(t)),4,"0")+"-"+C.i.D(C.h.j(A.F(t)),2,"0")+"-"+C.i.D(C.h.j(A.M(t)),2,"0")
w=A.a([],x.t)
for(v=J.O(d),u=x.N,r=x.z;v.p();){q=v.gt(v)
p=A.xZ(o,o,u,r)
p.u(0,q)
p.k(0,"dados_ate",new B.bgA(q,s).$0())
w.push(p)}return w},
e2E(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dU0().i0(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.dW(w,null)
if(v<1||v>53)return d
u=A.Y(A.A(new A.w(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aM(0-A.cq(A.cB(u)-1,0,0,0,0,0).a).aM(A.cq((v-1)*7,0,0,0,0,0).a)
s=A.Y(A.A(t),A.F(t),A.M(t),0,0,0,0,0).dQ()
w=A.a([],x.t)
for(r=J.O(d),q=x.N,p=x.z;r.p();){o=r.gt(r)
n=A.xZ(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
vs(d,e,f,g,h,i){return B.e2G(d,e,f,g,h,i)},
e2G(b9,c0,c1,c2,c3,c4){var w=0,v=A.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$vs=A.h(function(c5,c6){if(c5===1){s.push(c6)
w=t}for(;;)switch(w){case 0:b3=0
b4=x.s
b5=A.a([],b4)
b6=A.a([],b4)
b4=J.G(b9),e=c4!=null,d=x.H,a0=x.L,a1=x.e,a2=0
case 3:if(!(a2<b4.gA(b9))){w=5
break}r=b4.h(b9,a2)
c3.$3(a2,b4.gA(b9),r.b)
t=7
w=10
return A.e(r.t2(),$async$vs)
case 10:q=c6
w=11
return A.e(A.dR(D.aVX,null,d),$async$vs)
case 11:w=12
return A.e(A.b_k(B.ek5(),q,null,a0,a1),$async$vs)
case 12:p=c6
a3=J.O(p)
case 13:if(!a3.p()){w=14
break}o=a3.gt(a3)
n=J.au(p)>1?r.b+" ("+o.b+")":r.b
if(o.e.length===0){a4=B.atV(o.a)
a4=(a4==null?null:a4.fy)===!0}else a4=!1
if(a4){J.aC(b5,A.n(n)+" \u2014 "+o.b+"\nAviso: ficheiro sem movimentos \u2014 nada a importar.")
w=13
break}t=16
m=B.e2J(o,c0,c1)
if(m!=null){J.aC(b6,A.n(n)+": "+m)
w=13
break}l=B.atV(o.a)
k=c1
a4=l
if(a4==null)a4=null
else if(a4.Q==null)a4=!a4.at
else a4=!1
w=a4===!0&&e?19:20
break
case 19:w=21
return A.e(c4.$2(o,n),$async$vs)
case 21:k=c6
if(k==null){J.aC(b6,A.n(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a4=l
if(a4==null)a4=null
else if(a4.Q==null)a4=!a4.at
else a4=!1
w=a4===!0&&k!=null?22:24
break
case 22:a5=B.dzA(o.e,k)
w=23
break
case 24:a4=l
w=(a4==null?null:a4.ch)===!0?25:27
break
case 25:c6=B.e2A(o,c1)
w=26
break
case 27:w=28
return A.e(B.a1x(o,c1),$async$vs)
case 28:case 26:a5=c6
case 23:j=a5
a4=l
if((a4==null?null:a4.db)===!0)j=B.e2E(j,r.b)
if((l==null&&null)===!0)j=B.e2C(j,r.b)
j=B.e2B(j,l)
w=29
return A.e(B.bgC(j,l,o.Q),$async$vs)
case 29:if(c6){++b3
J.aC(b5,A.n(n)+" \u2014 "+o.b+" (de outra loja: s\xf3 fica o resumo di\xe1rio)")
w=13
break}a4=j
a6=o.c
a7=o.d
w=30
return A.e(B.a1y(a4,a7,new B.bgF(c2),a6),$async$vs)
case 30:w=31
return A.e(B.bgB(o,c1),$async$vs)
case 31:i=c6
a4=r.b
a6=k
if(a6==null)a6=o.y
w=32
return A.e(B.E5(o,a4,a6),$async$vs)
case 32:h=c6;++b3
a6=A.n(n)
a4=o.b
a7=J.au(j)
a8=B.elc(o)
a9=h==null?"":"\n"+h
b0=i==null?"":"\n"+i
b1=o.Q?"\nAviso: o ficheiro veio cortado na exporta\xe7\xe3o (excedeu o volume) e faltam movimentos. Exporta por per\xedodos mais curtos, um dia de cada vez.":""
J.aC(b5,a6+" \u2014 "+a4+" ("+a7+" registos)"+a8+a9+b0+b1)
t=7
w=18
break
case 16:t=15
b7=s.pop()
g=A.T(b7)
J.aC(b6,A.n(n)+": "+A.ao(g))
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
J.aC(b6,r.b+": "+A.ao(f))
w=9
break
case 6:w=2
break
case 9:case 4:++a2
w=3
break
case 5:c3.$3(b4.gA(b9),b4.gA(b9),"")
u=new B.atU(b5,b6)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$vs,v)},
el9(d,e){var w,v,u,t,s,r,q,p,o,n,m="localizacao",l="localizacao_ant",k=x.N,j=A.x(k,x.P)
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
j.k(0,C.e.ag([n.h(0,"data"),n.h(0,"lm"),n.h(0,"evento"),n.h(0,m),n.h(0,l)],"|"),n)}k=j.$ti.i("ba<2>")
k=A.K(new A.ba(j,k),k.i("E.E"))
return k},
dnC(d){return B.efY(d)},
efY(d){var w=0,v=A.l(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$dnC=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:j=E.dPs(d)
if(j.gW6().a===0)throw A.t(D.bbq)
r=A.a([],x.i)
q=null
m=j.gW6(),m=new A.bG(m,m.r,m.e,A.B(m).i("bG<2>"))
case 3:if(!m.p()){w=4
break}p=m.d.gaQL(0)
o=B.edI(p)
if(o==null){w=3
break}t=6
h=J
g=r
w=9
return A.e(B.dnD(p,o),$async$dnC)
case 9:h.aC(g,f)
t=2
w=8
break
case 6:t=5
i=s.pop()
k=A.T(i)
if(k instanceof E.oE){n=k
q=n}else throw i
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.au(r)===0){if(q!=null)throw A.t(q)
throw A.t(D.bbm)}u=r
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dnC,v)},
dQE(d,e,f,g,h,i){return new B.vN(d.a,d.b,d.c,d.w,C.c9,i,h,D.c94,f,g,e,!1,C.c9)},
dnD(c9,d0){var w=0,v=A.l(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$dnD=A.h(function(d1,d2){if(d1===1)return A.i(d2,v)
for(;;)switch(w){case 0:c7=d0.d
c8=c7+1
if(c9.length<=c8){if(d0.fy){u=B.dQE(d0,null,null,null,null,null)
w=1
break}throw A.t(D.bbn)}if(d0.z!=null){t=c9[1]
s=B.dCY(B.Op(1<t.length?t[1]:null))
t=c9[1]
r=B.dCY(B.Op(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.x(t,x.P)
o=x.t
n=A.a([],o)
m=x.z
l=A.x(t,m)
for(k=d0.CW,j=null,i=null,h=null,g=0;g<c7;++g){f=c9[g]
e=B.Op(0<f.length?f[0]:null)
if(typeof e!="string")continue
if(k)h=h==null?B.dPo(e):h
if(A.io(e,"storeName2",0)){d=$.dFp().i0(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
j=C.i.M(a0)
f=f[2]
f.toString
i="ST"+f}}else if(A.io(e,"magasin",0)){d=$.dFn().i0(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
i="ST"+C.i.D(a0,3,"0")
f=f[2]
f.toString
j=C.i.M(f)}}else if(A.io(e,"lojaFinal",0)){d=$.dFo().i0(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
i="ST"+C.i.D(a0,3,"0")
f=f[2]
f.toString
j=C.i.M(f)}}}a1=A.a([],o)
c7=d0.x,o=A.a1(c7).i("a6<1,d>"),f=c7.length!==0,a0=d0.w,a2=a0!=null,a3=d0.a,a4=a3==="sscc_eventos",a5=r!=null,a6=s!=null,a7=d0.y,a8=a7.length,a9=d0.e,b0=a9.length,b1=d0.cx,b2=b1!=null,b3=x.H,b4=d0.fx,g=c8,b5=!1
case 3:if(!(g<c9.length)){w=5
break}w=C.h.a2(g-c8,500)===0?6:7
break
case 6:w=8
return A.e(A.dR(C.bc,null,b3),$async$dnD)
case 8:case 7:b6=c9[g]
if(B.egn(b6,b0)){w=4
break}if(b2)if(B.aZO(B.Op(0<b6.length?b6[0]:null))===b1){w=4
break}e=B.Op(0<b6.length?b6[0]:null)
b7=typeof e=="string"
if(b7&&k)h=h==null?B.dPo(e):h
if(b7)b8=A.io(e,"storeName2",0)
else b8=!1
if(b8){d=$.dFp().i0(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
j=C.i.M(b8)
b7=b7[2]
b7.toString
i="ST"+b7}w=4
break}if(b7)b8=A.io(e,"magasin",0)
else b8=!1
if(b8){d=$.dFn().i0(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
i="ST"+C.i.D(b8,3,"0")
b7=b7[2]
b7.toString
j=C.i.M(b7)}w=4
break}if(b7)b8=A.io(e,"lojaFinal",0)
else b8=!1
if(b8){d=$.dFo().i0(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
i="ST"+C.i.D(b8,3,"0")
b7=b7[2]
b7.toString
j=C.i.M(b7)}w=4
break}if(b7)b8=A.io(e,"Filtros aplicados",0)
else b8=!1
if(b8){if(i==null){d=$.dX_().i0(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
j=C.i.M(b8)
b7=b7[2]
b7.toString
i="ST"+b7}}w=4
break}b8=!1
if(b7)if(b4)b7=A.io(e,"Exported data exceeded",0)
else b7=b8
else b7=b8
if(b7){b5=!0
w=4
break}b9=A.x(t,m)
for(c0=0;c0<b0;++c0){c1=a9[c0]
c2=c1.a
if(c2==null)continue
b9.k(0,c2,B.edk(B.Op(c0<b6.length?b6[c0]:null),c1.b))}for(c3=0;c3<a8;++c3){c2=a7[c3]
if(b9.h(0,c2)==null||J.r(b9.h(0,c2),""))b9.k(0,c2,l.h(0,c2))
else l.k(0,c2,b9.h(0,c2))}if(a6)b9.k(0,"periodo_inicio",s)
if(a5)b9.k(0,"periodo_fim",r)
if(a4){b7=b9.h(0,"localizacao")
b7=A.n(b7==null?"":b7)
if(!A.io(b7,"-RR-",0)){b7=b9.h(0,"localizacao_ant")
b7=A.n(b7==null?"":b7)
b7=A.io(b7,"-RR-",0)}else b7=!0}else b7=!1
if(b7)a1.push(b9)
if(C.e.b7(c7,new B.dnE(b9))){w=4
break}c4=!a2||a0.length===0
if(!f||c4){n.push(b9)
w=4
break}c5=new A.a6(c7,new B.dnF(b9),o).ag(0,"||")
if(p.ap(0,c5))q.push("Linha "+(g+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c5,b9)
case 4:++g
w=3
break
case 5:if(p.a===0)c6=n
else{c7=p.$ti.i("ba<2>")
c7=A.K(new A.ba(p,c7),c7.i("E.E"))
c7.$flags=1
c6=c7}if(b4&&b5)q.push("O export foi cortado (excedeu o volume): faltam movimentos. Exporta por per\xedodos mais curtos para ficar completo.")
if(c6.length===0){if(d0.fy){u=B.dQE(d0,h,j,i,r,s)
w=1
break}throw A.t(D.bbs)}u=new B.vN(a3,d0.b,d0.c,a0,c6,s,r,q,j,i,h,b5,a1)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dnD,v)},
elc(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
dPo(d){var w,v,u,t,s,r,q,p=null,o=$.dWZ().i0(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.dW(v,p)
u=w[2]
u.toString
u=A.dW(u,p)
t=w[1]
t.toString
s=A.Y(v,u,A.dW(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.dW(v,p)
u=w[5]
u.toString
u=A.dW(u,p)
w=w[4]
w.toString
r=A.Y(v,u,A.dW(w,p)-1,0,0,0,0,0)
q=!r.cD(s)?r:s}else q=s
return C.i.D(C.h.j(A.A(q)),4,"0")+"-"+C.i.D(C.h.j(A.F(q)),2,"0")+"-"+C.i.D(C.h.j(A.M(q)),2,"0")},
edI(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=$.dsn[v]
t=u.d
s=d.length
if(t>=s)continue
r=d[t]
t=A.a([],w)
for(s=r.length,q=0;q<r.length;r.length===s||(0,A.p)(r),++q)t.push(B.efN(B.Op(r[q])))
t=new B.dkX(t)
if(!t.$1(u.f)){s=u.r
t=s.length!==0&&t.$1(s)}else t=!0
if(t)return u}return null},
egn(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.Op(d[w])!=null)return!1
return!0},
Op(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dk){w=v.a.j(0)
return C.i.M(w)==="#"?null:w}if(v instanceof A.kV)return v.a
if(v instanceof A.kN)return v.a
if(v instanceof A.t9)return v.a
if(v instanceof A.qR)return A.Y(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.qS)return A.Y(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.qh)return v.aJ4()
if(v instanceof A.pS)return v.a
return v.j(0)},
edk(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.aZO(d)
return w==null||w.length===0?t:w
case 1:return B.djf(d)
case 2:v=B.djf(d)
return v==null?t:C.f.a6(v)
case 3:if(A.qt(d))return d
u=B.djf(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.M(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dCY(d)
case 5:return B.eeN(d)
case 6:return B.edO(d)
case 7:u=B.djf(d)
return u==null?t:u*100
case 8:return B.egP(d)
case 9:return B.efU(d)
case 10:return B.egp(d)
case 11:return B.efT(d)}},
eeN(d){var w,v,u
if(d instanceof A.cl)w=d
else w=d instanceof A.w?A.cq(0,A.cT(d),0,0,A.ds(d),0):null
if(w==null)return null
v=w.a
u=C.h.am(v,36e8)
v=C.h.am(v,6e7)
return C.i.D(C.h.j(u%24),2,"0")+":"+C.i.D(C.h.j(v%60),2,"0")},
edO(d){if(d instanceof A.cl)return C.h.am(d.a,1000)/6e4
if(d instanceof A.w)return A.cT(d)*60+A.ds(d)
return null},
aZO(d){if(d==null)return null
if(typeof d=="string")return C.i.M(d)
if(typeof d=="number"&&d===C.f.e7(d))return C.h.j(C.f.v(d))
if(d instanceof A.w)return d.dQ()
return C.i.M(J.dX(d))},
djf(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.M(d)
v=A.as(w,",",".")
if(v.length===0)return null
return A.dux(v)}return null},
dCY(d){var w
if(d==null)return null
if(d instanceof A.w)return B.dPR(d)
if(typeof d=="string"){w=A.lO(C.i.M(d))
return w==null?null:B.dPR(w)}return null},
dPR(d){return""+A.A(d)+"-"+C.i.D(C.h.j(A.F(d)),2,"0")+"-"+C.i.D(C.h.j(A.M(d)),2,"0")},
egP(d){var w
if(d instanceof A.w)return d.dQ()
if(typeof d=="string"){w=A.lO(C.i.M(d))
return w==null?null:w.dQ()}return null},
egp(d){var w=B.aZO(d)
if(w==null)return null
return C.i.M(C.i.jw(w,$.dX0(),""))},
efU(d){var w,v,u=B.aZO(d)
if(u==null)return null
w=$.dWY().i0(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
efT(d){var w,v,u=B.aZO(d)
if(u==null)return null
w=$.dWX().i0(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
efN(d){var w,v,u,t=d==null?null:J.dX(d)
if(t==null)t=""
w=C.i.M(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.as(w,t,u)}return w},
bgK:function bgK(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bgL:function bgL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgM:function bgM(d,e,f){this.a=d
this.b=e
this.c=f},
bgG:function bgG(d,e,f){this.a=d
this.b=e
this.c=f},
bgH:function bgH(d){this.a=d},
bgI:function bgI(d){this.a=d},
bgJ:function bgJ(d){this.a=d},
bgx:function bgx(d,e){this.a=d
this.b=e},
bgy:function bgy(d,e,f){this.a=d
this.b=e
this.c=f},
bgz:function bgz(d,e){this.a=d
this.b=e},
bgN:function bgN(d){this.a=d},
bgO:function bgO(d){this.a=d},
bgD:function bgD(){},
bgE:function bgE(){},
bgA:function bgA(d,e){this.a=d
this.b=e},
bgF:function bgF(d){this.a=d},
atU:function atU(d,e){this.b=d
this.c=e},
vN:function vN(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dnE:function dnE(d){this.a=d},
dnF:function dnF(d){this.a=d},
dkX:function dkX(d){this.a=d},
dkZ:function dkZ(d){this.a=d},
dkY:function dkY(d){this.a=d},
dDn(){var w=0,v=A.l(x.E),u,t,s,r
var $async$dDn=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.bp($.bC,x.g)
t=new A.cn(s,x.U)
new A.Gq(r,"change",!1,x.a).gL(0).dg(new B.drM(r,t),x.H)
r.addEventListener("cancel",A.il(new B.drN(r,t)))
r.click()
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dDn,v)},
drM:function drM(d,e){this.a=d
this.b=e},
drN:function drN(d,e){this.a=d
this.b=e},
b9o(d){var w=0,v=A.l(x.H),u,t,s
var $async$b9o=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.S().b
t===$&&A.b()
s=x.z
w=3
return A.e(t.aG("edificio_top_seccao_gravar",A.V(["p_num_loja",d],x.N,s),s),$async$b9o)
case 3:case 1:return A.j(u,v)}})
return A.k($async$b9o,v)},
R2(d,e,f){return B.e2d(d,e,f)},
e2d(d,e,f){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$R2=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.ckk.h(0,d)
if(k==null){w=1
break}w=3
return A.e(A.OQ(k),$async$R2)
case 3:p=h
o=x.N
n=x.K
m=A.x(o,n)
m.k(0,"origem",d)
m.k(0,"metricas",p)
if(f!=null)m.k(0,"num_loja",f)
r=m
w=e!=null?4:5
break
case 4:t=7
m=$.S().b
m===$&&A.b()
m=m.V("metricas_historico")
q=A.dS(r,o,n)
J.bo(q,"data_referencia",e)
w=10
return A.e(m.dq(0,q),$async$R2)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.T(j) instanceof A.kr))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.S().b
q===$&&A.b()
w=11
return A.e(q.V("metricas_historico").dq(0,r),$async$R2)
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$R2,v)},
bG7(d){var w=0,v=A.l(x.O),u,t,s,r,q,p
var $async$bG7=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=$.S().b
q===$&&A.b()
t=x.z
p=x.j
w=3
return A.e(q.aG("sscc_gerar_acertos",A.V(["p_num_loja",d],x.N,t),t),$async$bG7)
case 3:s=p.a(f)
q=J.G(s)
if(q.ga4(s)){u=D.cuE
w=1
break}r=x.P.a(q.gL(s))
q=J.G(r)
t=A.a3(q.h(r,"aplicados"))
t=t==null?null:C.f.v(t)
if(t==null)t=0
q=A.a3(q.h(r,"propostos"))
q=q==null?null:C.f.v(q)
u=new A.aff(t,q==null?0:q)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bG7,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[7]
E=c[6]
F=c[8]
B.E4.prototype={
W(){return new B.acP(C.p4)}}
B.acP.prototype={
a3(){this.ad()
this.Oi()},
Oi(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Oi=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.e(A.SB(),$async$Oi)
case 7:q=e
if(q==null){w=1
break}w=8
return A.e(A.tZ(),$async$Oi)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.O(p);m.p();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.m(new B.cn4(n,r,q,p))
r.HK()
t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oi,v)},
HK(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$HK=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.m(new B.cn1(r))
t=4
w=7
return A.e(A.b_y(r.e),$async$HK)
case 7:q=e
if(r.c==null){w=1
break}r.m(new B.cn2(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.T(n)
if(r.c==null){w=1
break}r.m(new B.cn3(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HK,v)},
Ic(){var w=0,v=A.l(x.H),u=this,t,s
var $async$Ic=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.e(A.aF(null,null,!0,null,new B.cnd(),s,null,!0,x.N),$async$Ic)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.e(u.Q7(),$async$Ic)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.e(u.Q6(),$async$Ic)
case 9:case 8:case 4:return A.j(null,v)}})
return A.k($async$Ic,v)},
Q7(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Q7=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=A.a([C.iN],x.F)
w=3
return A.e($.dEw().FX(s,null,null),$async$Q7)
case 3:r=e
if(J.be(r)){w=1
break}w=4
return A.e(t.Q5(r),$async$Q7)
case 4:case 1:return A.j(u,v)}})
return A.k($async$Q7,v)},
Q6(){var w=0,v=A.l(x.H),u,t=this,s
var $async$Q6=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.e(B.dDn(),$async$Q6)
case 3:s=e
if(J.be(s)){w=1
break}w=4
return A.e(t.Q5(s),$async$Q6)
case 4:case 1:return A.j(u,v)}})
return A.k($async$Q6,v)},
Q5(d){return this.bqU(d)},
bqU(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Q5=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.m(new B.cng(r,d))
t=4
o=r.e
n=r.f
m=r.d?r.gbgY():null
w=7
return A.e(B.vs(d,n,o,new B.cnh(r),new B.cni(r),m),$async$Q5)
case 7:q=f
if(r.c==null){w=1
break}r.m(new B.cnj(r,q))
if(q.b.length!==0)r.HK()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.T(k)
if(r.c==null){w=1
break}r.m(new B.cnk(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Q5,v)},
bgZ(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aF(v,v,!1,v,new B.cna(u,this,e),w,v,!0,x.N)},
F(d){var w=this,v=null,u=A.v(d).ok,t=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,u.w,v,v,v),s=w.cx,r=w.cy,q=w.w,p=q?v:w.gbh2(),o=q?C.jU:D.b72,n=x.p
p=A.a([t,C.H,new B.aaw(s,r,w.gb8E(),v),C.H,A.fH(o,A.f(q?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),p)],n)
if(w.w&&w.x.length!==0)C.e.u(p,A.a([C.L,A.f(w.x,v,v,v,v,v,u.Q,v,v,v),C.b3,A.kX(v,v,v,6,w.y)],n))
if(!w.w&&w.as!=null){u=w.as
u.toString
t=w.at
t.toString
C.e.u(p,A.a([C.H,new B.anD(u,t,v)],n))}return A.bq(new A.dD(F.VW,A.c8(A.D(A.a([A.D(p,C.K,C.j,C.l,0,C.t)],n),C.K,C.j,C.F,0,C.t),v,C.bD,v,v,C.ap),v),v,v)}}
B.aaw.prototype={
W(){return new B.aIO()}}
B.aIO.prototype={
F(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.v(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.c8y
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=$.dsn[u]
if(f.ap(0,t.a))v.push(t)}w=v}s=l.d?$.dsn:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aK(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gn5(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.R(A.f(p,k,k,k,k,k,n==null?k:n.bg(C.bF),k,k,k),1)],m)
if(g&&e==null)n.push(C.Tb)
g=A.a([A.J(n,C.r,C.j,C.l,0,k,k),C.L],m)
if(e!=null){i=v.fy
v=A.aJ(C.y,i,k,16)
o=o.Q
i=o==null?k:o.a_(i)
g.push(new A.y(C.eR,A.J(A.a([v,C.a_,A.R(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.ay(!1,C.TA,k,k,!0,k,k,l.a.e,k,k)],m),C.z,C.j,C.l,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a_(n==null?v.k3:n)}p.push(new A.y(C.eZ,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.p)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.bqT(j,t.b,o))}i=l.d
v=A.aJ(i?C.oU:D.b59,k,k,18)
p.push(new A.cG(C.bd,k,k,A.h6(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k,k),new B.bWC(l),k),k))
C.e.u(g,p)}return A.aM(k,A.D(g,C.z,C.j,C.l,0,C.t),C.B,k,k,new A.aT(r,k,k,q,k,k,C.ad),k,k,k,k,C.cw,k,k,k)},
bqT(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=f!=null&&J.cE(f),m=d.ax
if(n)w=m.b
else{v=m.rx
w=v==null?m.k3:v}m=n?C.j1:F.a_a
m=A.aJ(m,n?w:w.a7(0.5),o,16)
v=d.ok.Q
u=v==null
if(u)t=o
else t=v.a_(n?o:w)
s=x.p
t=A.a([m,C.a_,A.R(A.f(e,o,o,o,o,o,t,o,o,o),1)],s)
if(n){m=A.a([],x.s)
r=J.G(f)
if(r.gA(f)>3)m.push(""+r.gA(f)+"\xd7")
r=r.lX(f,r.gA(f)>3?r.gA(f)-3:0)
q=r.$ti
r=new A.bz(r,r.gA(0),q.i("bz<aw.E>"))
q=q.i("aw.E")
while(r.p()){p=r.d
if(p==null)p=q.a(p)
m.push(C.i.D(C.h.j(A.cT(p)),2,"0")+":"+C.i.D(C.h.j(A.ds(p)),2,"0"))}m=C.e.ag(m," \xb7 ")
C.e.u(t,A.a([C.a_,A.f(m,o,o,o,o,o,u?o:v.a_(w),C.jl,o,o)],s))}return new A.y(C.km,A.J(t,C.r,C.j,C.l,0,o,o),o)}}
B.anD.prototype={
F(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.v(d),k=this.c,j=k.length,i=this.d,h=i.length,g=new A.a8(k,B.ek2(),A.a1(k).i("a8<1>")).gA(0),f=l.ax,e=f.RG
if(e==null)e=f.k2
w=A.aK(12)
v=k.length
u=i.length
u=u===0?"":", "+u+" com erro"
t=g===0?"":", "+g+" com aviso"
s=l.ok
r=s.z
r=r==null?m:r.bg(C.bF)
q=x.p
r=A.a([A.f(""+v+" de "+(j+h)+" importado(s) com sucesso"+u+t+".",m,m,m,m,m,r,m,m,m),C.L],q)
for(j=k.length,h=f.b,s=s.Q,p=0;p<k.length;k.length===j||(0,A.p)(k),++p){o=k[p]
r.push(B.dGW(o)?this.bte(l,o):new A.y(C.km,A.J(A.a([A.aJ(C.j1,h,m,18),C.a_,new A.br(1,C.ak,A.f(o,m,m,m,m,m,s,m,m,m),m)],q),C.z,C.j,C.l,0,m,m),m))}for(k=i.length,f=f.fy,p=0;p<i.length;i.length===k||(0,A.p)(i),++p){n=i[p]
r.push(new A.y(C.km,A.J(A.a([A.aJ(D.b4N,f,m,18),C.a_,new A.br(1,C.ak,A.f(n,m,m,m,m,m,s,m,m,m),m)],q),C.z,C.j,C.l,0,m,m),m))}return A.aM(m,A.D(r,C.z,C.j,C.l,0,C.t),C.B,m,m,new A.aT(e,m,m,w,m,m,C.ad),m,m,m,m,C.cw,m,m,m)},
bte(d,e){var w,v,u,t,s=null,r=e.split("\n"),q=A.a([],x.R)
for(w=0;w<r.length;++w){if(w===0){v=r[w]
u=v}else{v=r[w]
u="\n"+v
t=u
u=v
v=t}u=C.i.bf(u,"Aviso")?D.cGd:s
q.push(new A.i9(v,s,s,C.ci,s,s,s,s,s,s,u))}return new A.y(C.km,A.J(A.a([D.b7P,C.a_,A.R(A.a8h(A.eQ(q,s,s,s,s,s,s,s,s,d.ok.Q,s),s,s),1)],x.p),C.z,C.j,C.l,0,s,s),s)}}
B.atU.prototype={}
B.vN.prototype={}
var z=a.updateTypes(["an<~>()","an<d?>(vN,d)","u(d)","an<z<vN>>(f_)"])
B.cn4.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a0(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.cn1.prototype={
$0(){return this.a.cy=null},
$S:0}
B.cn2.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.cn3.prototype={
$0(){return this.a.cy=A.ao(this.b)},
$S:0}
B.cnd.prototype={
$1(d){return A.LK(A.a([A.bEr(D.cKw,new B.cnb(d)),A.bEr(D.cLk,new B.cnc(d))],x.p),D.cKh)},
$S:144}
B.cnb.prototype={
$0(){return A.U(this.a,!1).U("ficheiros")},
$S:0}
B.cnc.prototype={
$0(){return A.U(this.a,!1).U("pasta")},
$S:0}
B.cng.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.y=null
w.z=0
w.Q=J.au(this.b)
w.at=w.as=null},
$S:0}
B.cni.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.m(new B.cne(w,d,e,f))},
$S:2048}
B.cne.prototype={
$0(){var w,v=this,u=v.a,t=u.z=v.b,s=u.Q=v.c
u.y=t===0?null:t/s
w=v.d
u.x=w.length===0?"Conclu\xeddo.":'A importar "'+w+'" ('+(t+1)+"/"+s+")\u2026"},
$S:0}
B.cnh.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.m(new B.cnf(w,d))},
$S:113}
B.cnf.prototype={
$0(){var w=this.a
w.y=(w.z+this.b)/w.Q},
$S:0}
B.cnj.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.as=w.b
v.at=w.c},
$S:0}
B.cnk.prototype={
$0(){var w=this.a
w.w=!1
w.as=C.x
w.at=A.a(["Erro ao importar: "+A.ao(this.b)],x.s)},
$S:0}
B.cna.prototype={
$1(d){return new A.dC(new B.cn9(this.a,this.b,this.c),null)},
$S:13}
B.cn9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.v(d).ok.Q
if(o==null)o=p
else{w=A.v(d).ax
v=w.rx
o=o.a_(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.O(this.b.r),s=x.r;t.p();){r=t.gt(t)
q=r.b
u.push(new A.b4(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p,p),C.af,p,s))}t=x.p
u=A.D(A.a([o,C.H,new A.P(p,44,new A.bQ(v,p,u,new B.cn6(w,e),C.AX,p,!0,p,x.B),p)],t),C.z,C.j,C.F,0,C.t)
v=A.ay(!1,D.cPe,p,p,!0,p,p,new B.cn7(d),p,p)
return A.aP(A.a([v,A.aY(C.m5,w.a==null?p:new B.cn8(w,d),p)],t),p,p,u,p,p,p,D.cJA)},
$S:14}
B.cn6.prototype={
$1(d){return this.b.$1(new B.cn5(this.a,d))},
$S:5}
B.cn5.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cn7.prototype={
$0(){return A.U(this.a,!1).b6()},
$S:0}
B.cn8.prototype={
$0(){return A.U(this.b,!1).U(this.a.a)},
$S:0}
B.bWC.prototype={
$0(){var w=this.a
return w.m(new B.bWB(w))},
$S:0}
B.bWB.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b64.prototype={
$1(d){return C.i.bf(d,"Aviso")},
$S:10}
B.dvp.prototype={
$2(d,e){var w=A.n(J.q(d,"num_loja"))
return this.a.c4(0,w+"|"+e,new B.dvq(w,e))},
$S:2049}
B.dvq.prototype={
$0(){return A.V(["num_loja",this.a,"dia",this.b,"entradas_sscc",0,"entradas_unidades",0,"saidas_sscc",0,"saidas_unidades",0],x.N,x.z)},
$S:255}
B.dvm.prototype={
$0(){return A.aD(x.N)},
$S:725}
B.dvn.prototype={
$0(){return A.aD(x.N)},
$S:725}
B.dvo.prototype={
$2(d,e){return C.i.an(A.n(J.q(d,"dia")),A.n(J.q(e,"dia")))},
$S:630}
B.bgK.prototype={
$0(){var w=0,v=A.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.h(function(a0,a1){if(a0===1)return A.i(a1,v)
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
return A.e(B.tF(e,new B.bgL(p,o,f,m),D.qN,3,n),$async$$0)
case 8:w=6
break
case 7:w=9
return A.e(B.tF(e,new B.bgM(p,o,f),D.qN,3,n),$async$$0)
case 9:case 6:d=s.b+f.length
s.b=d
if(!j)q.$2(d,r)
w=3
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:1}
B.bgL.prototype={
$0(){var w=this
return w.a.V(w.b).uv(w.c,w.d)},
$S:165}
B.bgM.prototype={
$0(){return this.a.V(this.b).dq(0,this.c)},
$S:165}
B.bgG.prototype={
$0(){return B.R2(this.a,this.c.z,this.b)},
$S:1}
B.bgH.prototype={
$0(){var w,v=$.S().b
v===$&&A.b()
w=x.z
return v.aG("relex_stock_seccao_gravar",A.V(["p_num_loja",this.a],x.N,w),w)},
$S:165}
B.bgI.prototype={
$0(){return B.R2("edificios",null,this.a)},
$S:1}
B.bgJ.prototype={
$0(){return B.b9o(this.a)},
$S:1}
B.bgx.prototype={
$0(){var w=$.S().b
w===$&&A.b()
return w.V(this.a.c).dV(0).Y("num_loja",this.b)},
$S:165}
B.bgy.prototype={
$0(){var w=$.S().b
w===$&&A.b()
w=w.V(this.a.c).dV(0).Y("num_loja",this.b)
return A.dg(w.ca(w.cb("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:165}
B.bgz.prototype={
$0(){var w=$.S().b
w===$&&A.b()
return w.V(this.a.c).dV(0).Y("num_loja",this.b)},
$S:165}
B.bgN.prototype={
$1(d){return A.a_(J.q(d,this.a))},
$S:458}
B.bgO.prototype={
$1(d){return d!==this.a},
$S:10}
B.bgD.prototype={
$1(d){return A.n(J.q(d,"dia"))},
$S:44}
B.bgE.prototype={
$2(d,e){return C.i.an(d,e)<0?d:e},
$S:295}
B.bgA.prototype={
$0(){var w=J.q(this.a,"periodo_fim"),v=A.n(w==null?"":w)
return v.length!==0&&C.i.an(v,this.b)<0?v:this.b},
$S:51}
B.bgF.prototype={
$2(d,e){var w=e===0?1:d/e
return this.a.$1(w)},
$S:361}
B.dnE.prototype={
$1(d){var w=this.a.h(0,d)
return J.dX(w==null?"":w).length===0},
$S:10}
B.dnF.prototype={
$1(d){var w=this.a.h(0,d)
return A.n(w==null?"":w)},
$S:24}
B.dkX.prototype={
$1(d){return C.e.eS(d,new B.dkZ(this.a))},
$S:468}
B.dkZ.prototype={
$1(d){return C.e.b7(this.a,new B.dkY(d))},
$S:10}
B.dkY.prototype={
$1(d){return C.i.l(d,this.a)},
$S:10}
B.drM.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hj(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.yY(t,new A.w(A.mX(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.ft(0,n)},
$S:48}
B.drN.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.ft(0,D.c8z)},
$S:48};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_2u
w(B,"ek2","dGW",2)
var t
v(t=B.acP.prototype,"gb8E","HK",0)
v(t,"gbh2","Ic",0)
u(t,"gbgY","bgZ",1)
w(B,"ek5","dnC",3)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.aa,[B.E4,B.aaw])
w(A.ab,[B.acP,B.aIO])
w(A.I7,[B.cn4,B.cn1,B.cn2,B.cn3,B.cnb,B.cnc,B.cng,B.cne,B.cnf,B.cnj,B.cnk,B.cn5,B.cn7,B.cn8,B.bWC,B.bWB,B.dvq,B.dvm,B.dvn,B.bgK,B.bgL,B.bgM,B.bgG,B.bgH,B.bgI,B.bgJ,B.bgx,B.bgy,B.bgz,B.bgA])
w(A.tg,[B.cnd,B.cni,B.cnh,B.cna,B.cn6,B.b64,B.bgN,B.bgO,B.bgD,B.dnE,B.dnF,B.dkX,B.dkZ,B.dkY,B.drM,B.drN])
w(A.PQ,[B.cn9,B.dvp,B.dvo,B.bgE,B.bgF])
v(B.anD,A.av)
w(A.ai,[B.atU,B.vN])})()
A.aWX(b.typeUniverse,JSON.parse('{"aaw":{"aa":[],"o":[]},"E4":{"aa":[],"o":[]},"acP":{"ab":["E4"]},"aIO":{"ab":["aaw"]},"anD":{"av":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.ax
return{r:w("b4<d>"),x:w("an<~>"),D:w("atU"),I:w("C<b4<d>>"),n:w("C<hL>"),R:w("C<kU>"),G:w("C<z<a2<d,@>>>"),t:w("C<a2<d,@>>"),i:w("C<vN>"),s:w("C<d>"),p:w("C<o>"),S:w("C<kv>"),F:w("C<ry>"),J:w("z<a2<d,@>>"),e:w("z<vN>"),E:w("z<kv>"),j:w("z<@>"),P:w("a2<d,@>"),M:w("a6<a2<d,@>,d>"),K:w("ai"),m:w("vN"),O:w("+aplicados,propostos(c,c)"),B:w("bQ<d>"),C:w("bv<d>"),N:w("d"),L:w("f_"),y:w("dx<d>"),U:w("cn<z<kv>>"),a:w("Gq<b9>"),g:w("bp<z<kv>>"),v:w("u"),z:w("@"),X:w("ai?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.qN=new A.cl(3e6)
D.MS=new A.cl(5e6)
D.aVX=new A.cl(8e4)
D.b4N=new A.ar(57911,"MaterialIcons",!1)
D.b59=new A.ar(58244,"MaterialIcons",!0)
D.b72=new A.aX(C.ZU,null,null,null,null)
D.b7P=new A.aX(C.AM,18,C.hC,null,null)
D.bbl=new E.oE("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.bbm=new E.oE("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.bbn=new E.oE("O ficheiro n\xe3o tem linhas de dados.")
D.bbp=new E.oE("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.bbq=new E.oE("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.bbr=new E.oE("O nome do ficheiro tem de come\xe7ar pela data do export (AAAAMMDD), por exemplo 20261214_VENDAS.xlsx: \xe9 dela que se sabe at\xe9 que dia h\xe1 vendas.")
D.bbs=new E.oE("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.a0K=new E.oE(y.c)
D.c8y=w([],x.n)
D.c8z=w([],x.S)
D.c94=w(["Aviso: ficheiro sem movimentos \u2014 nada a importar."],x.s)
D.clv={relex:0,opcom:1,reserva:2,promessa:3,preparar:4,localizacao_oc:5,edificios:6}
D.ckk=new A.aq(D.clv,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.ax("aq<d,d>"))
D.cuE=new A.aff(0,0)
D.cml={ADJ_DEPART_CUSTOMER_ORDER:0,ADJ_DEPART_MANUFACTURER_RECALL:1,ADJ_STORE_TRANSFER:2,ADJ_WHD_STORE:3,ADJ_WHD_CHA:4}
D.cBk=new A.eI(D.cml,5,A.ax("eI<d>"))
D.cGd=new A.ak(!0,C.hC,null,null,null,null,null,C.bF,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cJA=new A.L("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cKh=new A.L("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cKw=new A.L("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cLk=new A.L("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cPe=new A.L("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"epv","dU_",()=>A.bm("^(\\d{4})(\\d{2})(\\d{2})",!0,!1,!1))
w($,"epw","dU0",()=>A.bm("sem(\\d{1,2})",!1,!1,!1))
w($,"euT","dFp",()=>A.bm("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"euU","dX_",()=>A.bm("Store\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"euR","dFn",()=>A.bm("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"euS","dFo",()=>A.bm("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"euQ","dWZ",()=>A.bm("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"euV","dX0",()=>A.bm("\\s*-\\s*$",!0,!1,!1))
w($,"euP","dWY",()=>A.bm("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"euO","dWX",()=>A.bm("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["rsakxMpbC7DES+AH5K+qKen5O0E="]=a.current})($__dart_deferred_initializers__);