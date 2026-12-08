((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dN8(){return new B.Di(null)},
Di:function Di(d){this.a=d},
aaW:function aaW(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.c=_.a=_.ch=_.ay=_.z=_.y=null},
ce6:function ce6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ce3:function ce3(d){this.a=d},
ce4:function ce4(d,e){this.a=d
this.b=e},
ce5:function ce5(d,e){this.a=d
this.b=e},
cef:function cef(){},
ced:function ced(d){this.a=d},
cee:function cee(d){this.a=d},
ceh:function ceh(d){this.a=d},
cei:function cei(d){this.a=d},
ceg:function ceg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cej:function cej(d,e){this.a=d
this.b=e},
cek:function cek(d,e){this.a=d
this.b=e},
cec:function cec(d,e,f){this.a=d
this.b=e
this.c=f},
ceb:function ceb(d,e,f){this.a=d
this.b=e
this.c=f},
ce8:function ce8(d,e){this.a=d
this.b=e},
ce7:function ce7(d,e){this.a=d
this.b=e},
ce9:function ce9(d){this.a=d},
cea:function cea(d,e){this.a=d
this.b=e},
a8M:function a8M(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGe:function aGe(){this.d=!1
this.c=this.a=null},
bQd:function bQd(d){this.a=d},
bQc:function bQc(d){this.a=d},
aGf:function aGf(d,e,f){this.c=d
this.d=e
this.a=f},
Zk(d){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Zk=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}w=3
return A.c(A.z1("vw_edificio_resumo"),$async$Zk)
case 3:t=a1
w=4
return A.c(A.z1("vw_edificio_top_av_za_pc"),$async$Zk)
case 4:s=a1
r=new B.b5v()
q=new A.E(Date.now(),0,!1)
p=C.i.E(C.h.j(A.C(q)),4,"0")+"-"+C.i.E(C.h.j(A.I(q)),2,"0")+"-"+C.i.E(C.h.j(A.V(q)),2,"0")
o=A.a([],x.t)
for(q=x.N,n=x.z,m=J.H(t),l=0;l<6;++l){k=D.bQ4[l]
j=k==="rl"?t:s
i=r.$2(j,k+"_pct_top0")
h=r.$2(j,k+"_pct_top1")
g=r.$2(j,k+"_pct_top2")
f=r.$2(j,k+"_pct_top0_ou_top2")
if(i==null&&h==null&&g==null)continue
e=A.a8(m.h(t,"n_"+k))
e=e==null?null:C.f.v(e)
o.push(A.U(["num_loja",d,"data",p,"corredor",k.toUpperCase(),"n_linhas",e,"pct_top0",i,"pct_top1",h,"pct_top2",g,"pct_top0_ou_top2",f,"capturado_em",new A.E(Date.now(),0,!1).mG().e1()],q,n))}if(o.length===0){w=1
break}q=$.S().b
q===$&&A.b()
w=5
return A.c(q.V("edificio_top_diario").tU(o,"num_loja,data,corredor"),$async$Zk)
case 5:case 1:return A.k(u,v)}})
return A.l($async$Zk,v)},
b5w(d){var w=0,v=A.m(x.H),u,t,s
var $async$b5w=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.S().b
t===$&&A.b()
s=x.z
w=3
return A.c(t.aK("edificio_top_seccao_gravar",A.U(["p_num_loja",d],x.N,s),s),$async$b5w)
case 3:case 1:return A.k(u,v)}})
return A.l($async$b5w,v)},
b5v:function b5v(){},
xb(d,e,f){var w=D.WY,v=3
return B.dNc(d,e,f,f)},
dNc(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$xb=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:l=D.WY
k=3
r=1,o=x.H
case 3:t=7
w=10
return A.c(e.$0(),$async$xb)
case 10:n=i
u=n
w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
n=A.R(j)
w=n instanceof A.ea?11:13
break
case 11:q=n
p=q.b==="57014"
if(!p)throw j
if(r>=k)throw A.t(new E.pq("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.h(r)+" tentativas). Tenta outra vez daqui a pouco."))
n=r
w=14
return A.c(A.dR(new A.ce(C.f.ae(l.a*n)),null,o),$async$xb)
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
return A.l($async$xb,v)},
bcw(d,e,f){return B.dNg(d,e,f)},
dNg(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$bcw=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:k={}
j=$.S().b
j===$&&A.b()
t=J.H(d)
s=t.gA(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.dV(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bcx(k,r,e,j,f,null,s)
if(4<o)o=4
l=J.hJ(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.c(A.f_(l,x.H),$async$bcw)
case 3:case 1:return A.k(u,v)}})
return A.l($async$bcw,v)},
Dj(d,e,f){return B.dNf(d,e,f)},
dNf(d,e,f){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$Dj=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.S()
k=l.b
k===$&&A.b()
k=k.V("import_runs")
p=d.a
o=d.e.length
n=d.w.length
l=l.b.gd9().e.a
l=l==null?null:l.r
l=l==null?null:l.a
w=3
return A.c(k.df(0,A.U(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",l,"num_loja",f],x.N,x.X)),$async$Dj)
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
return A.c(B.xb("ao registar o resumo do hist\xf3rico",new B.bct(r,f,d),x.H),$async$Dj)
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
return A.c(B.xb("ao registar o resumo dos edif\xedcios",new B.bcu(f),x.H),$async$Dj)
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
return A.c(B.Zk(f),$async$Dj)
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
return A.c(B.b5w(f),$async$Dj)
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
return A.c(B.bcp(f),$async$Dj)
case 26:l=a1
u=l==null?q:l
w=1
break
case 10:u=q
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dj,v)},
bcp(d){return B.dN9(d)},
dN9(d){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bcp=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.bAM(d),$async$bcp)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aD(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aD(q,""+r.b+" para validar")
p=q
q=J.rs(p,", ")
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
return A.l($async$bcp,v)},
bcv(d){var w,v
for(w=0;w<28;++w){v=C.Fv[w]
if(v.a===d)return v}return null},
a_T(d,e){var w=0,v=A.m(x.F),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a_T=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=B.bcv(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aG(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.q)(r),++p){o=r[p]
n=J.H(o)
m=n.h(o,"num_loja")
if(A.h(m==null?"":m).length!==0)s.H(0,A.h(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.b97)
s=A.dq(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.p()){w=6
break}m=s.d
w=7
return A.c(B.xb("ao apagar as linhas anteriores",new B.bcq(d,m==null?n.a(m):m),q),$async$a_T)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a_z)
w=j.ay?8:10
break
case 8:l=A.aG(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.q)(s),++p){q=J.p(s[p],"morada")
k=A.h(q==null?"":q).split("-")
if(k.length>=2)l.H(0,k[0]+"-"+k[1])}s=A.dq(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.p()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.c(B.xb("ao apagar as linhas anteriores (zona "+n+")",new B.bcr(d,t,n),r),$async$a_T)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.c(B.xb("ao apagar as linhas anteriores",new B.bcs(d,t),x.z),$async$a_T)
case 14:case 9:u=B.djU(d.e,t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_T,v)},
dNa(d,e){var w,v=B.bcv(d.a)
if(v==null||!v.ch)return d.e
w=e==null?d.y:e
if(w==null)throw A.t(D.a_z)
return B.djU(d.e,w)},
dNh(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.bcv(d.a)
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
p=A.d9(new A.ac(new A.di(new A.a5(u,new B.bcA(t),A.a_(u).i("a5<1,d?>")),r),new B.bcB(s),q),q.i("B.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.ai(0,", ")+n+s+")."},
djU(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.q)(d),++t){s=d[t]
r=A.A3(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
dNb(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.ba(w))throw A.t(D.b9b)
return w},
dNd(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dDM().kB(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.eu(w,null)
if(v<1||v>53)return d
u=A.a2(A.C(new A.E(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aN(0-A.cl(A.cJ(u)-1,0,0,0,0,0).a).aN(A.cl((v-1)*7,0,0,0,0,0).a)
s=A.a2(A.C(t),A.I(t),A.V(t),0,0,0,0,0).e1()
w=A.a([],x.t)
for(r=J.P(d),q=x.N,p=x.z;r.p();){o=r.gt(r)
n=A.A3(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
zV(d,e,f,g,h){return B.dNe(d,e,f,g,h)},
dNe(b6,b7,b8,b9,c0){var w=0,v=A.m(x.C),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$zV=A.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b0=0
b1=x.s
b2=A.a([],b1)
b3=A.a([],b1)
b1=J.H(b6),f=c0!=null,e=x.H,d=x.J,a0=x.e,a1=0
case 3:if(!(a1<b1.gA(b6))){w=5
break}r=b1.h(b6,a1)
b9.$3(a1,b1.gA(b6),r.b)
t=7
w=10
return A.c(r.ru(),$async$zV)
case 10:q=c2
w=11
return A.c(A.dR(D.aUc,null,e),$async$zV)
case 11:w=12
return A.c(A.aWZ(B.e3a(),q,null,d,a0),$async$zV)
case 12:p=c2
a2=J.P(p)
case 13:if(!a2.p()){w=14
break}o=a2.gt(a2)
n=J.as(p)>1?r.b+" ("+o.b+")":r.b
t=16
m=B.dNh(o,b7,b8)
if(m!=null){J.aD(b3,A.h(n)+": "+m)
w=13
break}l=B.bcv(o.a)
k=b8
a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&f?19:20
break
case 19:w=21
return A.c(c0.$2(o,n),$async$zV)
case 21:k=c2
if(k==null){J.aD(b3,A.h(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&k!=null?22:24
break
case 22:a4=B.djU(o.e,k)
w=23
break
case 24:a3=l
w=(a3==null?null:a3.ch)===!0?25:27
break
case 25:c2=B.dNa(o,b8)
w=26
break
case 27:w=28
return A.c(B.a_T(o,b8),$async$zV)
case 28:case 26:a4=c2
case 23:j=a4
a3=l
if((a3==null?null:a3.db)===!0)j=B.dNd(j,r.b)
j=B.dNb(j,l)
a3=j
a5=o.c
w=29
return A.c(B.bcw(a3,o.d,a5),$async$zV)
case 29:a5=r.b
a3=k
if(a3==null)a3=o.y
w=30
return A.c(B.Dj(o,a5,a3),$async$zV)
case 30:i=c2;++b0
a3=A.h(n)
a5=o.b
a6=J.as(j)
a7=B.e4a(o)
a8=i==null?"":"\n"+i
J.aD(b2,a3+" \u2014 "+a5+" ("+a6+" registos)"+a7+a8)
t=7
w=18
break
case 16:t=15
b4=s.pop()
h=A.R(b4)
J.aD(b3,A.h(n)+": "+A.h(h))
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
g=A.R(b5)
J.aD(b3,r.b+": "+A.h(g))
w=9
break
case 6:w=2
break
case 9:case 4:++a1
w=3
break
case 5:b9.$3(b1.gA(b6),b1.gA(b6),"")
u=new B.arq(b2,b3)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zV,v)},
daj(d){return B.e_e(d)},
e_e(d){var w=0,v=A.m(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$daj=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=E.dzq(d)
if(m.gU9().a===0)throw A.t(D.b9c)
r=A.a([],x.i)
o=m.gU9(),o=new A.bB(o,o.r,o.e,A.y(o).i("bB<2>"))
case 3:if(!o.p()){w=4
break}q=o.d.gaMO(0)
p=B.dY5(q)
if(p==null){w=3
break}t=6
k=J
j=r
w=9
return A.c(B.dak(q,p),$async$daj)
case 9:k.aD(j,f)
t=2
w=8
break
case 6:t=5
l=s.pop()
if(!(A.R(l) instanceof E.pq))throw l
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.as(r)===0)throw A.t(D.b98)
u=r
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$daj,v)},
dak(c4,c5){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$dak=A.i(function(c6,c7){if(c6===1)return A.j(c7,v)
for(;;)switch(w){case 0:c2=c5.d
c3=c2+1
if(c4.length<=c3)throw A.t(D.b99)
if(c5.z!=null){t=c4[1]
s=B.dnh(B.Nr(1<t.length?t[1]:null))
t=c4[1]
r=B.dnh(B.Nr(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.v(t,x.P)
o=A.a([],x.t)
n=x.z
m=A.v(t,n)
for(l=c5.CW,k=null,j=null,i=null,h=0;h<c2;++h){g=c4[h]
f=B.Nr(0<g.length?g[0]:null)
if(typeof f!="string")continue
if(l)i=i==null?B.dzm(f):i
if(A.jt(f,"storeName2",0)){e=$.dpv().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
k=C.i.S(d)
g=g[2]
g.toString
j="ST"+g}}else if(A.jt(f,"magasin",0)){e=$.dpt().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.E(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}else if(A.jt(f,"lojaFinal",0)){e=$.dpu().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.E(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}}c2=c5.x,g=A.a_(c2).i("a5<1,d>"),d=c2.length!==0,a0=c5.w,a1=a0!=null,a2=r!=null,a3=s!=null,a4=c5.y,a5=a4.length,a6=c5.e,a7=a6.length,a8=c5.cx,a9=a8!=null,b0=x.H,h=c3
case 3:if(!(h<c4.length)){w=5
break}w=C.h.a1(h-c3,500)===0?6:7
break
case 6:w=8
return A.c(A.dR(C.bl,null,b0),$async$dak)
case 8:case 7:b1=c4[h]
if(B.e_D(b1,a7)){w=4
break}if(a9)if(B.aWw(B.Nr(0<b1.length?b1[0]:null))===a8){w=4
break}f=B.Nr(0<b1.length?b1[0]:null)
b2=typeof f=="string"
if(b2&&l)i=i==null?B.dzm(f):i
if(b2)b3=A.jt(f,"storeName2",0)
else b3=!1
if(b3){e=$.dpv().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
k=C.i.S(b3)
b2=b2[2]
b2.toString
j="ST"+b2}w=4
break}if(b2)b3=A.jt(f,"magasin",0)
else b3=!1
if(b3){e=$.dpt().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.E(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b3=A.jt(f,"lojaFinal",0)
else b3=!1
if(b3){e=$.dpu().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.E(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b2=A.jt(f,"Filtros aplicados",0)
else b2=!1
if(b2){w=4
break}b4=A.v(t,n)
for(b5=0;b5<a7;++b5){b6=a6[b5]
b7=b6.a
if(b7==null)continue
b4.k(0,b7,B.dXL(B.Nr(b5<b1.length?b1[b5]:null),b6.b))}for(b8=0;b8<a5;++b8){b7=a4[b8]
if(b4.h(0,b7)==null||J.r(b4.h(0,b7),""))b4.k(0,b7,m.h(0,b7))
else m.k(0,b7,b4.h(0,b7))}if(a3)b4.k(0,"periodo_inicio",s)
if(a2)b4.k(0,"periodo_fim",r)
if(C.e.b7(c2,new B.dal(b4))){w=4
break}b9=!a1||a0.length===0
if(!d||b9){o.push(b4)
w=4
break}c0=new A.a5(c2,new B.dam(b4),g).ai(0,"||")
if(p.ar(0,c0))q.push("Linha "+(h+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c0,b4)
case 4:++h
w=3
break
case 5:if(p.a===0)c1=o
else{c2=p.$ti.i("bb<2>")
c2=A.J(new A.bb(p,c2),c2.i("B.E"))
c2.$flags=1
c1=c2}if(c1.length===0)throw A.t(D.b9d)
u=new B.xC(c5.a,c5.b,c5.c,a0,c1,s,r,q,k,j,i)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dak,v)},
e4a(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
dzm(d){var w,v,u,t,s,r,q,p=null,o=$.dGD().kB(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.eu(v,p)
u=w[2]
u.toString
u=A.eu(u,p)
t=w[1]
t.toString
s=A.a2(v,u,A.eu(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.eu(v,p)
u=w[5]
u.toString
u=A.eu(u,p)
w=w[4]
w.toString
r=A.a2(v,u,A.eu(w,p)-1,0,0,0,0,0)
q=!r.dc(s)?r:s}else q=s
return C.i.E(C.h.j(A.C(q)),4,"0")+"-"+C.i.E(C.h.j(A.I(q)),2,"0")+"-"+C.i.E(C.h.j(A.V(q)),2,"0")},
dY5(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=C.Fv[v]
t=u.d
if(t>=d.length)continue
s=d[t]
t=A.a([],w)
for(r=s.length,q=0;q<s.length;s.length===r||(0,A.q)(s),++q)t.push(B.e_3(B.Nr(s[q])))
t=new B.d7L(t)
if(!t.$1(u.f)){r=u.r
t=r.length!==0&&t.$1(r)}else t=!0
if(t)return u}return null},
e_D(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.Nr(d[w])!=null)return!1
return!0},
Nr(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dh){w=v.a.j(0)
return C.i.S(w)==="#"?null:w}if(v instanceof A.kz)return v.a
if(v instanceof A.kr)return v.a
if(v instanceof A.rG)return v.a
if(v instanceof A.qo)return A.a2(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.qp)return A.a2(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.pO)return v.aFk()
if(v instanceof A.pl)return v.a
return v.j(0)},
dXL(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.aWw(d)
return w==null||w.length===0?t:w
case 1:return B.d63(d)
case 2:v=B.d63(d)
return v==null?t:C.f.ae(v)
case 3:if(A.q3(d))return d
u=B.d63(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.S(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dnh(d)
case 5:return B.dZ6(d)
case 6:return B.dYa(d)
case 7:u=B.d63(d)
return u==null?t:u*100
case 8:return B.e02(d)
case 9:return B.e_a(d)
case 10:return B.e_F(d)
case 11:return B.e_9(d)}},
dZ6(d){var w,v,u
if(d instanceof A.ce)w=d
else w=d instanceof A.E?A.cl(0,A.d_(d),0,0,A.dk(d),0):null
if(w==null)return null
v=w.a
u=C.h.aj(v,36e8)
v=C.h.aj(v,6e7)
return C.i.E(C.h.j(u%24),2,"0")+":"+C.i.E(C.h.j(v%60),2,"0")},
dYa(d){if(d instanceof A.ce)return C.h.aj(d.a,1000)/6e4
if(d instanceof A.E)return A.d_(d)*60+A.dk(d)
return null},
aWw(d){if(d==null)return null
if(typeof d=="string")return C.i.S(d)
if(typeof d=="number"&&d===C.f.dU(d))return C.h.j(C.f.v(d))
if(d instanceof A.E)return d.e1()
return C.i.S(J.dO(d))},
d63(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.S(d)
v=A.aF(w,",",".")
if(v.length===0)return null
return A.dgb(v)}return null},
dnh(d){var w
if(d==null)return null
if(d instanceof A.E)return B.dzQ(d)
if(typeof d=="string"){w=A.m2(C.i.S(d))
return w==null?null:B.dzQ(w)}return null},
dzQ(d){return""+A.C(d)+"-"+C.i.E(C.h.j(A.I(d)),2,"0")+"-"+C.i.E(C.h.j(A.V(d)),2,"0")},
e02(d){var w
if(d instanceof A.E)return d.e1()
if(typeof d=="string"){w=A.m2(C.i.S(d))
return w==null?null:w.e1()}return null},
e_F(d){var w=B.aWw(d)
if(w==null)return null
return C.i.S(C.i.kY(w,$.dGE(),""))},
e_a(d){var w,v,u=B.aWw(d)
if(u==null)return null
w=$.dGC().kB(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.E(v,3,"0")},
e_9(d){var w,v,u=B.aWw(d)
if(u==null)return null
w=$.dGB().kB(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.E(v,3,"0")},
e_3(d){var w,v,u,t=d==null?null:J.dO(d)
if(t==null)t=""
w=C.i.S(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.aF(w,t,u)}return w},
bcx:function bcx(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bcy:function bcy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcz:function bcz(d,e,f){this.a=d
this.b=e
this.c=f},
bct:function bct(d,e,f){this.a=d
this.b=e
this.c=f},
bcu:function bcu(d){this.a=d},
bcq:function bcq(d,e){this.a=d
this.b=e},
bcr:function bcr(d,e,f){this.a=d
this.b=e
this.c=f},
bcs:function bcs(d,e){this.a=d
this.b=e},
bcA:function bcA(d){this.a=d},
bcB:function bcB(d){this.a=d},
arq:function arq(d,e){this.b=d
this.c=e},
xC:function xC(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dal:function dal(d){this.a=d},
dam:function dam(d){this.a=d},
d7L:function d7L(d){this.a=d},
d7N:function d7N(d){this.a=d},
d7M:function d7M(d){this.a=d},
dnF(){var w=0,v=A.m(x.E),u,t,s,r
var $async$dnF=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.bh($.bv,x.g)
t=new A.cg(s,x.R)
new A.FI(r,"change",!1,x.a).gL(0).cW(new B.dek(r,t),x.H)
r.addEventListener("cancel",A.iz(new B.del(r,t)))
r.click()
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dnF,v)},
dek:function dek(d,e){this.a=d
this.b=e},
del:function del(d,e){this.a=d
this.b=e},
PX(d,e,f){return B.dMO(d,e,f)},
dMO(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$PX=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.ceA.h(0,d)
if(k==null){w=1
break}w=3
return A.c(A.z1(k),$async$PX)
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
m=$.S().b
m===$&&A.b()
m=m.V("metricas_historico")
q=A.dY(r,o,n)
J.bj(q,"data_referencia",e)
w=10
return A.c(m.df(0,q),$async$PX)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.R(j) instanceof A.ea))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.S().b
q===$&&A.b()
w=11
return A.c(q.V("metricas_historico").df(0,r),$async$PX)
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$PX,v)},
bAM(d){var w=0,v=A.m(x.O),u,t,s,r,q,p
var $async$bAM=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=$.S().b
q===$&&A.b()
t=x.z
p=x.j
w=3
return A.c(q.aK("sscc_gerar_acertos",A.U(["p_num_loja",d],x.N,t),t),$async$bAM)
case 3:s=p.a(f)
q=J.H(s)
if(q.ga3(s)){u=D.cr5
w=1
break}r=x.P.a(q.gL(s))
q=J.H(r)
t=A.a8(q.h(r,"aplicados"))
t=t==null?null:C.f.v(t)
if(t==null)t=0
q=A.a8(q.h(r,"propostos"))
q=q==null?null:C.f.v(q)
u=new A.ada(t,q==null?0:q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bAM,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[12]
E=c[8]
F=c[13]
B.Di.prototype={
X(){return new B.aaW(C.oI)}}
B.aaW.prototype={
a2(){this.ab()
this.MP()},
MP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$MP=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.c(A.Ro(),$async$MP)
case 7:q=e
if(q==null){w=1
break}w=8
return A.c(A.ts(),$async$MP)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.P(p);m.p();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.n(new B.ce6(n,r,q,p))
r.Gx()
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
return A.l($async$MP,v)},
Gx(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gx=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.n(new B.ce3(r))
t=4
w=7
return A.c(A.aXb(r.e),$async$Gx)
case 7:q=e
if(r.c==null){w=1
break}r.n(new B.ce4(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.R(n)
if(r.c==null){w=1
break}r.n(new B.ce5(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Gx,v)},
GX(){var w=0,v=A.m(x.H),u=this,t,s
var $async$GX=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.c(A.aB(null,null,!0,null,new B.cef(),s,null,!0,x.N),$async$GX)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.c(u.Ov(),$async$GX)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.c(u.Ou(),$async$GX)
case 9:case 8:case 4:return A.k(null,v)}})
return A.l($async$GX,v)},
Ov(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$Ov=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=A.a([C.iw],x.D)
w=3
return A.c($.doC().ES(s,null,null),$async$Ov)
case 3:r=e
if(J.ba(r)){w=1
break}w=4
return A.c(t.Ot(r),$async$Ov)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Ov,v)},
Ou(){var w=0,v=A.m(x.H),u,t=this,s
var $async$Ou=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.c(B.dnF(),$async$Ou)
case 3:s=e
if(J.ba(s)){w=1
break}w=4
return A.c(t.Ot(s),$async$Ou)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Ou,v)},
Ot(d){return this.bkQ(d)},
bkQ(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Ot=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.n(new B.ceh(r))
t=4
o=r.e
n=r.f
m=r.d?r.gbbq():null
w=7
return A.c(B.zV(d,n,o,new B.cei(r),m),$async$Ot)
case 7:q=f
if(r.c==null){w=1
break}r.n(new B.cej(r,q))
if(q.b.length!==0)r.Gx()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.R(k)
if(r.c==null){w=1
break}r.n(new B.cek(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ot,v)},
bbr(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aB(v,v,!1,v,new B.cec(u,this,e),w,v,!0,x.N)},
F(d){var w=this,v=null,u=A.w(d),t=u.ok,s=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,t.w,v,v,v),r=w.ay,q=w.ch,p=w.w,o=p?v:w.gbbv(),n=p?C.kE:D.b4T,m=x.p
o=A.a([s,C.G,new B.a8M(r,q,w.gb3x(),v),C.G,A.fD(n,A.f(p?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),o)],m)
if(w.w&&w.x.length!==0){t=t.Q
s=A.a([C.M,A.f(w.x,v,v,v,v,v,t,v,v,v)],m)
if(t==null)t=v
else{r=u.ax
q=r.rx
t=t.a0(q==null?r.k3:q)}s.push(new A.z(C.fF,A.f("Ficheiros grandes (dezenas de milhares de linhas) s\xe3o lidos no pr\xf3prio browser e podem deixar o separador sem resposta durante um ou dois minutos. Se aparecer \xabEsta p\xe1gina n\xe3o est\xe1 a responder\xbb, escolhe \xabEsperar\xbb. Na app Windows/Android n\xe3o acontece.",v,v,v,v,v,t,v,v,v),v))
C.e.u(o,s)}if(!w.w&&w.y!=null){t=w.y
t.toString
s=w.z
s.toString
C.e.u(o,A.a([C.G,new B.aGf(t,s,v)],m))}return A.bo(new A.dD(F.UX,A.ca(A.F(A.a([A.F(o,C.U,C.k,C.m,0,C.u)],m),C.U,C.k,C.H,0,C.u),v,C.bB,v,v,C.an),v),v,v)}}
B.a8M.prototype={
X(){return new B.aGe()}}
B.aGe.prototype={
F(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.c5L
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=C.Fv[u]
if(f.ar(0,t.a))v.push(t)}w=v}s=l.d?C.Fv:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aM(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gmH(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.T(A.f(p,k,k,k,k,k,n==null?k:n.bs(C.bG),k,k,k),1)],m)
if(g&&e==null)n.push(C.S8)
g=A.a([A.M(n,C.t,C.k,C.m,0,k,k),C.M],m)
if(e!=null){i=v.fy
v=A.aL(C.z,i,k,16)
o=o.Q
i=o==null?k:o.a0(i)
g.push(new A.z(C.ex,A.M(A.a([v,C.a5,A.T(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.at(!1,F.aw9,k,k,!0,k,k,l.a.e,k,k)],m),C.C,C.k,C.m,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a0(n==null?v.k3:n)}p.push(new A.z(C.ey,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.q)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.bkP(j,t.b,o))}i=l.d
v=A.aL(i?C.ow:D.b36,k,k,18)
p.push(new A.cG(C.b5,k,k,A.h5(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k,k),new B.bQd(l),k),k))
C.e.u(g,p)}return A.aO(k,A.F(g,C.C,C.k,C.m,0,C.u),C.D,k,k,new A.aW(r,k,k,q,k,k,C.aj),k,k,k,k,C.cz,k,k,k)},
bkP(d,e,f){var w,v,u,t,s,r,q=null,p=f!=null&&J.cB(f),o=d.ax
if(p)w=o.b
else{v=o.rx
w=v==null?o.k3:v}o=p?C.iM:F.Z3
o=A.aL(o,p?w:w.an(0.5),q,16)
v=d.ok.Q
u=v==null
if(u)t=q
else t=v.a0(p?q:w)
t=A.a([o,C.a5,A.T(A.f(e,q,q,q,q,q,t,q,q,q),1)],x.p)
if(p){o=A.a([],x.s)
for(s=J.P(f);s.p();){r=s.gt(s)
o.push(C.i.E(C.h.j(A.d_(r)),2,"0")+":"+C.i.E(C.h.j(A.dk(r)),2,"0"))}o=C.e.ai(o," \xb7 ")
t.push(A.f(o,q,q,q,q,q,u?q:v.a0(w),C.kH,q,q))}return new A.z(C.k4,A.M(t,C.t,C.k,C.m,0,q,q),q)}}
B.aGf.prototype={
F(d){var w,v,u,t,s,r,q,p,o=null,n=A.w(d),m=this.c,l=m.length,k=this.d,j=k.length,i=n.ax,h=i.RG
if(h==null)h=i.k2
w=A.aM(12)
v=j===0?"":", "+j+" com erro"
u=n.ok
t=u.z
t=t==null?o:t.bs(C.bG)
s=x.p
t=A.a([A.f(""+l+" de "+(l+j)+" importado(s) com sucesso"+v+".",o,o,o,o,o,t,o,o,o),C.M],s)
for(l=m.length,j=i.b,u=u.Q,r=0;r<m.length;m.length===l||(0,A.q)(m),++r){q=m[r]
t.push(new A.z(C.k4,A.M(A.a([A.aL(C.iM,j,o,18),C.a5,new A.bu(1,C.am,A.f(q,o,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.m,0,o,o),o))}for(m=k.length,i=i.fy,r=0;r<k.length;k.length===m||(0,A.q)(k),++r){p=k[r]
t.push(new A.z(C.k4,A.M(A.a([A.aL(C.YA,i,o,18),C.a5,new A.bu(1,C.am,A.f(p,o,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.m,0,o,o),o))}return A.aO(o,A.F(t,C.C,C.k,C.m,0,C.u),C.D,o,o,new A.aW(h,o,o,w,o,o,C.aj),o,o,o,o,C.cz,o,o,o)}}
B.arq.prototype={}
B.xC.prototype={}
var z=a.updateTypes(["am<~>()","am<d?>(xC,d)","am<A<xC>>(eD)"])
B.ce6.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a1(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.ce3.prototype={
$0(){return this.a.ch=null},
$S:0}
B.ce4.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.ce5.prototype={
$0(){return this.a.ch=A.h(this.b)},
$S:0}
B.cef.prototype={
$1(d){return A.KV(A.a([A.bzB(D.cGg,new B.ced(d)),A.bzB(D.cGY,new B.cee(d))],x.p),D.cG0)},
$S:127}
B.ced.prototype={
$0(){return A.O(this.a,!1).T("ficheiros")},
$S:0}
B.cee.prototype={
$0(){return A.O(this.a,!1).T("pasta")},
$S:0}
B.ceh.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.z=w.y=null},
$S:0}
B.cei.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.n(new B.ceg(w,f,d,e))},
$S:1839}
B.ceg.prototype={
$0(){var w=this,v=w.b
v=v.length===0?"Conclu\xeddo.":'A importar "'+v+'" ('+w.c+"/"+w.d+")\u2026"
w.a.x=v},
$S:0}
B.cej.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.y=w.b
v.z=w.c},
$S:0}
B.cek.prototype={
$0(){var w=this.a
w.w=!1
w.y=C.x
w.z=A.a(["Erro ao importar: "+A.h(this.b)],x.s)},
$S:0}
B.cec.prototype={
$1(d){return new A.dv(new B.ceb(this.a,this.b,this.c),null)},
$S:13}
B.ceb.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.w(d).ok.Q
if(o==null)o=p
else{w=A.w(d).ax
v=w.rx
o=o.a0(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.P(this.b.r),s=x.r;t.p();){r=t.gt(t)
q=r.b
u.push(new A.b_(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p,p),C.ac,p,s))}t=x.p
u=A.F(A.a([o,C.G,new A.Q(p,44,new A.bR(v,p,u,new B.ce8(w,e),C.A7,p,!0,p,x.B),p)],t),C.C,C.k,C.H,0,C.u)
v=A.at(!1,D.cKC,p,p,!0,p,p,new B.ce9(d),p,p)
return A.aJ(A.a([v,A.aZ(C.lA,w.a==null?p:new B.cea(w,d),p)],t),p,p,u,p,p,p,D.cFl)},
$S:14}
B.ce8.prototype={
$1(d){return this.b.$1(new B.ce7(this.a,d))},
$S:6}
B.ce7.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.ce9.prototype={
$0(){return A.O(this.a,!1).b4()},
$S:0}
B.cea.prototype={
$0(){return A.O(this.b,!1).T(this.a.a)},
$S:0}
B.bQd.prototype={
$0(){var w=this.a
return w.n(new B.bQc(w))},
$S:0}
B.bQc.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b5v.prototype={
$2(d,e){var w=A.a8(J.p(d,e))
return w==null?null:w},
$S:1840}
B.bcx.prototype={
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
return A.c(B.xb(h,new B.bcy(r,q,i,o),p),$async$$0)
case 8:w=6
break
case 7:w=9
return A.c(B.xb(h,new B.bcz(r,q,i),p),$async$$0)
case 9:case 6:s.b=s.b+i.length
w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.bcy.prototype={
$0(){var w=this
return w.a.V(w.b).tU(w.c,w.d)},
$S:181}
B.bcz.prototype={
$0(){return this.a.V(this.b).df(0,this.c)},
$S:181}
B.bct.prototype={
$0(){return B.PX(this.a,this.c.z,this.b)},
$S:1}
B.bcu.prototype={
$0(){return B.PX("edificios",null,this.a)},
$S:1}
B.bcq.prototype={
$0(){var w=$.S().b
w===$&&A.b()
return w.V(this.a.c).dK(0).Z("num_loja",this.b)},
$S:181}
B.bcr.prototype={
$0(){var w=$.S().b
w===$&&A.b()
w=w.V(this.a.c).dK(0).Z("num_loja",this.b)
return A.dg(w.ca(w.cb("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:181}
B.bcs.prototype={
$0(){var w=$.S().b
w===$&&A.b()
return w.V(this.a.c).dK(0).Z("num_loja",this.b)},
$S:181}
B.bcA.prototype={
$1(d){return A.a0(J.p(d,this.a))},
$S:527}
B.bcB.prototype={
$1(d){return d!==this.a},
$S:12}
B.dal.prototype={
$1(d){var w=this.a.h(0,d)
return J.dO(w==null?"":w).length===0},
$S:12}
B.dam.prototype={
$1(d){var w=this.a.h(0,d)
return A.h(w==null?"":w)},
$S:24}
B.d7L.prototype={
$1(d){return C.e.eT(d,new B.d7N(this.a))},
$S:513}
B.d7N.prototype={
$1(d){return C.e.b7(this.a,new B.d7M(d))},
$S:12}
B.d7M.prototype={
$1(d){return C.i.l(d,this.a)},
$S:12}
B.dek.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hd(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.yf(t,new A.E(A.ns(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.f6(0,n)},
$S:43}
B.del.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.f6(0,D.c5M)},
$S:43};(function installTearOffs(){var w=a._instance_0u,v=a._instance_2u,u=a._static_1
var t
w(t=B.aaW.prototype,"gb3x","Gx",0)
w(t,"gbbv","GX",0)
v(t,"gbbq","bbr",1)
u(B,"e3a","daj",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.a9,[B.Di,B.a8M])
w(A.ab,[B.aaW,B.aGe])
w(A.wE,[B.ce6,B.ce3,B.ce4,B.ce5,B.ced,B.cee,B.ceh,B.ceg,B.cej,B.cek,B.ce7,B.ce9,B.cea,B.bQd,B.bQc,B.bcx,B.bcy,B.bcz,B.bct,B.bcu,B.bcq,B.bcr,B.bcs])
w(A.nr,[B.cef,B.cei,B.cec,B.ce8,B.bcA,B.bcB,B.dal,B.dam,B.d7L,B.d7N,B.d7M,B.dek,B.del])
w(A.wF,[B.ceb,B.b5v])
v(B.aGf,A.av)
w(A.ag,[B.arq,B.xC])})()
A.Gh(b.typeUniverse,JSON.parse('{"a8M":{"a9":[],"o":[]},"Di":{"a9":[],"o":[]},"aaW":{"ab":["Di"]},"aGe":{"ab":["a8M"]},"aGf":{"av":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.aq
return{r:w("b_<d>"),x:w("am<~>"),C:w("arq"),I:w("x<b_<d>>"),n:w("x<hx>"),G:w("x<A<a3<d,@>>>"),t:w("x<a3<d,@>>"),i:w("x<xC>"),s:w("x<d>"),p:w("x<o>"),S:w("x<k9>"),D:w("x<tS>"),F:w("A<a3<d,@>>"),e:w("A<xC>"),E:w("A<k9>"),j:w("A<@>"),P:w("a3<d,@>"),K:w("ag"),m:w("xC"),O:w("+aplicados,propostos(e,e)"),B:w("bR<d>"),N:w("d"),J:w("eD"),y:w("di<d>"),R:w("cg<A<k9>>"),a:w("FI<aY>"),g:w("bh<A<k9>>"),z:w("@"),X:w("ag?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WY=new A.ce(3e6)
D.aUc=new A.ce(8e4)
D.b36=new A.ao(58244,"MaterialIcons",!0)
D.b4T=new A.aV(C.YO,null,null,null,null)
D.b97=new E.pq("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.b98=new E.pq("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.b99=new E.pq("O ficheiro n\xe3o tem linhas de dados.")
D.b9b=new E.pq("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.b9c=new E.pq("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.b9d=new E.pq("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.a_z=new E.pq(y.c)
D.bQ4=w(["av","za","rl","pc","ext","eml"],x.s)
D.c5L=w([],x.n)
D.c5M=w([],x.S)
D.cir={relex:0,opcom:1,reserva:2,promessa:3,valorizacoes:4,preparar:5,localizacao_oc:6,edificios:7}
D.ceA=new A.an(D.cir,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_valorizacoes_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.aq("an<d,d>"))
D.cr5=new A.ada(0,0)
D.cFl=new A.K("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cG0=new A.K("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cGg=new A.K("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cGY=new A.K("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cKC=new A.K("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"e8e","dDM",()=>A.bL("sem(\\d{1,2})",!1,!1,!1))
w($,"edo","dpv",()=>A.bL("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"edm","dpt",()=>A.bL("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"edn","dpu",()=>A.bL("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"edl","dGD",()=>A.bL("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"edp","dGE",()=>A.bL("\\s*-\\s*$",!0,!1,!1))
w($,"edk","dGC",()=>A.bL("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"edj","dGB",()=>A.bL("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["4CiPp9Wz6WzAWmazgB3Ov3QAs2k="]=a.current})($__dart_deferred_initializers__);