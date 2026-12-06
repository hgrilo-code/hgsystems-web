((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dMy(){return new B.Dh(null)},
Dh:function Dh(d){this.a=d},
aaR:function aaR(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.c=_.a=_.ch=_.ay=_.z=_.y=null},
cdV:function cdV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cdS:function cdS(d){this.a=d},
cdT:function cdT(d,e){this.a=d
this.b=e},
cdU:function cdU(d,e){this.a=d
this.b=e},
ce3:function ce3(){},
ce1:function ce1(d){this.a=d},
ce2:function ce2(d){this.a=d},
ce5:function ce5(d){this.a=d},
ce6:function ce6(d){this.a=d},
ce4:function ce4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ce7:function ce7(d,e){this.a=d
this.b=e},
ce8:function ce8(d,e){this.a=d
this.b=e},
ce0:function ce0(d,e,f){this.a=d
this.b=e
this.c=f},
ce_:function ce_(d,e,f){this.a=d
this.b=e
this.c=f},
cdX:function cdX(d,e){this.a=d
this.b=e},
cdW:function cdW(d,e){this.a=d
this.b=e},
cdY:function cdY(d){this.a=d},
cdZ:function cdZ(d,e){this.a=d
this.b=e},
a8H:function a8H(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aG7:function aG7(){this.d=!1
this.c=this.a=null},
bQ1:function bQ1(d){this.a=d},
bQ0:function bQ0(d){this.a=d},
aG8:function aG8(d,e,f){this.c=d
this.d=e
this.a=f},
Zh(d){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Zh=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}w=3
return A.c(A.z_("vw_edificio_resumo"),$async$Zh)
case 3:t=a1
w=4
return A.c(A.z_("vw_edificio_top_av_za_pc"),$async$Zh)
case 4:s=a1
r=new B.b5n()
q=new A.H(Date.now(),0,!1)
p=C.i.F(C.h.j(A.D(q)),4,"0")+"-"+C.i.F(C.h.j(A.J(q)),2,"0")+"-"+C.i.F(C.h.j(A.W(q)),2,"0")
o=A.a([],x.t)
for(q=x.N,n=x.z,m=J.F(t),l=0;l<6;++l){k=D.bPI[l]
j=k==="rl"?t:s
i=r.$2(j,k+"_pct_top0")
h=r.$2(j,k+"_pct_top1")
g=r.$2(j,k+"_pct_top2")
f=r.$2(j,k+"_pct_top0_ou_top2")
if(i==null&&h==null&&g==null)continue
e=A.a8(m.h(t,"n_"+k))
e=e==null?null:C.f.v(e)
o.push(A.U(["num_loja",d,"data",p,"corredor",k.toUpperCase(),"n_linhas",e,"pct_top0",i,"pct_top1",h,"pct_top2",g,"pct_top0_ou_top2",f,"capturado_em",new A.H(Date.now(),0,!1).mF().e1()],q,n))}if(o.length===0){w=1
break}q=$.S().b
q===$&&A.b()
w=5
return A.c(q.V("edificio_top_diario").tU(o,"num_loja,data,corredor"),$async$Zh)
case 5:case 1:return A.k(u,v)}})
return A.l($async$Zh,v)},
b5o(d){var w=0,v=A.m(x.H),u,t,s
var $async$b5o=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.S().b
t===$&&A.b()
s=x.z
w=3
return A.c(t.aM("edificio_top_seccao_gravar",A.U(["p_num_loja",d],x.N,s),s),$async$b5o)
case 3:case 1:return A.k(u,v)}})
return A.l($async$b5o,v)},
b5n:function b5n(){},
x9(d,e,f){var w=D.WR,v=3
return B.dMC(d,e,f,f)},
dMC(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$x9=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:l=D.WR
k=3
r=1,o=x.H
case 3:t=7
w=10
return A.c(e.$0(),$async$x9)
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
w=n instanceof A.ea?11:13
break
case 11:q=n
p=q.b==="57014"
if(!p)throw j
if(r>=k)throw A.t(new E.pq("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.h(r)+" tentativas). Tenta outra vez daqui a pouco."))
n=r
w=14
return A.c(A.dR(new A.ce(C.f.ad(l.a*n)),null,o),$async$x9)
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
return A.l($async$x9,v)},
bco(d,e,f){return B.dMG(d,e,f)},
dMG(d,e,f){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$bco=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:k={}
j=$.S().b
j===$&&A.b()
t=J.F(d)
s=t.gA(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.dV(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bcp(k,r,e,j,f,null,s)
if(4<o)o=4
l=J.hJ(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.c(A.f_(l,x.H),$async$bco)
case 3:case 1:return A.k(u,v)}})
return A.l($async$bco,v)},
Di(d,e,f){return B.dMF(d,e,f)},
dMF(d,e,f){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$Di=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:l=$.S()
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
return A.c(k.df(0,A.U(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",l,"num_loja",f],x.N,x.X)),$async$Di)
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
return A.c(B.x9("ao registar o resumo do hist\xf3rico",new B.bcl(r,f,d),x.H),$async$Di)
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
return A.c(B.x9("ao registar o resumo dos edif\xedcios",new B.bcm(f),x.H),$async$Di)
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
return A.c(B.Zh(f),$async$Di)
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
return A.c(B.b5o(f),$async$Di)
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
return A.c(B.bch(f),$async$Di)
case 26:l=a1
u=l==null?q:l
w=1
break
case 10:u=q
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Di,v)},
bch(d){return B.dMz(d)},
dMz(d){var w=0,v=A.m(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bch=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.c(B.bAA(d),$async$bch)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aD(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aD(q,""+r.b+" para validar")
p=q
q=J.rr(p,", ")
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
return A.l($async$bch,v)},
bcn(d){var w,v
for(w=0;w<28;++w){v=C.Fr[w]
if(v.a===d)return v}return null},
a_Q(d,e){var w=0,v=A.m(x.F),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a_Q=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:j=B.bcn(d.a)
if(j==null||!j.ax){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.Q==="num_loja"&&j.as?3:4
break
case 3:s=A.aG(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.q)(r),++p){o=r[p]
n=J.F(o)
m=n.h(o,"num_loja")
if(A.h(m==null?"":m).length!==0)s.G(0,A.h(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.b8T)
s=A.dq(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.p()){w=6
break}m=s.d
w=7
return A.c(B.x9("ao apagar as linhas anteriores",new B.bci(d,m==null?n.a(m):m),q),$async$a_Q)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a_t)
w=j.ay?8:10
break
case 8:l=A.aG(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.q)(s),++p){q=J.p(s[p],"morada")
k=A.h(q==null?"":q).split("-")
if(k.length>=2)l.G(0,k[0]+"-"+k[1])}s=A.dq(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.p()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.c(B.x9("ao apagar as linhas anteriores (zona "+n+")",new B.bcj(d,t,n),r),$async$a_Q)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.c(B.x9("ao apagar as linhas anteriores",new B.bck(d,t),x.z),$async$a_Q)
case 14:case 9:u=B.djm(d.e,t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_Q,v)},
dMA(d,e){var w,v=B.bcn(d.a)
if(v==null||!v.ch)return d.e
w=e==null?d.y:e
if(w==null)throw A.t(D.a_t)
return B.djm(d.e,w)},
dMH(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.bcn(d.a)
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
p=A.d8(new A.ac(new A.di(new A.a5(u,new B.bcs(t),A.a_(u).i("a5<1,d?>")),r),new B.bct(s),q),q.i("B.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.ai(0,", ")+n+s+")."},
djm(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.q)(d),++t){s=d[t]
r=A.A2(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
dMB(d,e){var w,v=e==null?null:e.dx
if(v==null)return d
w=v.$1(d)
if(J.bb(w))throw A.t(D.b8X)
return w},
dMD(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dDe().kB(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.eu(w,null)
if(v<1||v>53)return d
u=A.a2(A.D(new A.H(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aN(0-A.cl(A.cI(u)-1,0,0,0,0,0).a).aN(A.cl((v-1)*7,0,0,0,0,0).a)
s=A.a2(A.D(t),A.J(t),A.W(t),0,0,0,0,0).e1()
w=A.a([],x.t)
for(r=J.P(d),q=x.N,p=x.z;r.p();){o=r.gt(r)
n=A.A2(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
zU(d,e,f,g,h){return B.dME(d,e,f,g,h)},
dME(b6,b7,b8,b9,c0){var w=0,v=A.m(x.C),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$zU=A.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b0=0
b1=x.s
b2=A.a([],b1)
b3=A.a([],b1)
b1=J.F(b6),f=c0!=null,e=x.H,d=x.J,a0=x.e,a1=0
case 3:if(!(a1<b1.gA(b6))){w=5
break}r=b1.h(b6,a1)
b9.$3(a1,b1.gA(b6),r.b)
t=7
w=10
return A.c(r.ru(),$async$zU)
case 10:q=c2
w=11
return A.c(A.dR(D.aTX,null,e),$async$zU)
case 11:w=12
return A.c(A.aWR(B.e2y(),q,null,d,a0),$async$zU)
case 12:p=c2
a2=J.P(p)
case 13:if(!a2.p()){w=14
break}o=a2.gt(a2)
n=J.as(p)>1?r.b+" ("+o.b+")":r.b
t=16
m=B.dMH(o,b7,b8)
if(m!=null){J.aD(b3,A.h(n)+": "+m)
w=13
break}l=B.bcn(o.a)
k=b8
a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&f?19:20
break
case 19:w=21
return A.c(c0.$2(o,n),$async$zU)
case 21:k=c2
if(k==null){J.aD(b3,A.h(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a3=l
if(a3==null)a3=null
else a3=a3.Q==null&&!a3.at
w=a3===!0&&k!=null?22:24
break
case 22:a4=B.djm(o.e,k)
w=23
break
case 24:a3=l
w=(a3==null?null:a3.ch)===!0?25:27
break
case 25:c2=B.dMA(o,b8)
w=26
break
case 27:w=28
return A.c(B.a_Q(o,b8),$async$zU)
case 28:case 26:a4=c2
case 23:j=a4
a3=l
if((a3==null?null:a3.db)===!0)j=B.dMD(j,r.b)
j=B.dMB(j,l)
a3=j
a5=o.c
w=29
return A.c(B.bco(a3,o.d,a5),$async$zU)
case 29:a5=r.b
a3=k
if(a3==null)a3=o.y
w=30
return A.c(B.Di(o,a5,a3),$async$zU)
case 30:i=c2;++b0
a3=A.h(n)
a5=o.b
a6=J.as(j)
a7=B.e3y(o)
a8=i==null?"":"\n"+i
J.aD(b2,a3+" \u2014 "+a5+" ("+a6+" registos)"+a7+a8)
t=7
w=18
break
case 16:t=15
b4=s.pop()
h=A.Q(b4)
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
g=A.Q(b5)
J.aD(b3,r.b+": "+A.h(g))
w=9
break
case 6:w=2
break
case 9:case 4:++a1
w=3
break
case 5:b9.$3(b1.gA(b6),b1.gA(b6),"")
u=new B.arj(b2,b3)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zU,v)},
d9N(d){return B.dZD(d)},
dZD(d){var w=0,v=A.m(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$d9N=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=E.dyS(d)
if(m.gU5().a===0)throw A.t(D.b8Y)
r=A.a([],x.i)
o=m.gU5(),o=new A.bz(o,o.r,o.e,A.x(o).i("bz<2>"))
case 3:if(!o.p()){w=4
break}q=o.d.gaMH(0)
p=B.dXv(q)
if(p==null){w=3
break}t=6
k=J
j=r
w=9
return A.c(B.d9O(q,p),$async$d9N)
case 9:k.aD(j,f)
t=2
w=8
break
case 6:t=5
l=s.pop()
if(!(A.Q(l) instanceof E.pq))throw l
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.as(r)===0)throw A.t(D.b8U)
u=r
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$d9N,v)},
d9O(c4,c5){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$d9O=A.i(function(c6,c7){if(c6===1)return A.j(c7,v)
for(;;)switch(w){case 0:c2=c5.d
c3=c2+1
if(c4.length<=c3)throw A.t(D.b8V)
if(c5.z!=null){t=c4[1]
s=B.dmK(B.No(1<t.length?t[1]:null))
t=c4[1]
r=B.dmK(B.No(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.v(t,x.P)
o=A.a([],x.t)
n=x.z
m=A.v(t,n)
for(l=c5.CW,k=null,j=null,i=null,h=0;h<c2;++h){g=c4[h]
f=B.No(0<g.length?g[0]:null)
if(typeof f!="string")continue
if(l)i=i==null?B.dyO(f):i
if(A.js(f,"storeName2",0)){e=$.doY().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
k=C.i.S(d)
g=g[2]
g.toString
j="ST"+g}}else if(A.js(f,"magasin",0)){e=$.doW().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.F(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}else if(A.js(f,"lojaFinal",0)){e=$.doX().kB(f)
if(e!=null){g=e.b
d=g[1]
d.toString
j="ST"+C.i.F(d,3,"0")
g=g[2]
g.toString
k=C.i.S(g)}}}c2=c5.x,g=A.a_(c2).i("a5<1,d>"),d=c2.length!==0,a0=c5.w,a1=a0!=null,a2=r!=null,a3=s!=null,a4=c5.y,a5=a4.length,a6=c5.e,a7=a6.length,a8=c5.cx,a9=a8!=null,b0=x.H,h=c3
case 3:if(!(h<c4.length)){w=5
break}w=C.h.a1(h-c3,500)===0?6:7
break
case 6:w=8
return A.c(A.dR(C.bk,null,b0),$async$d9O)
case 8:case 7:b1=c4[h]
if(B.e_1(b1,a7)){w=4
break}if(a9)if(B.aWn(B.No(0<b1.length?b1[0]:null))===a8){w=4
break}f=B.No(0<b1.length?b1[0]:null)
b2=typeof f=="string"
if(b2&&l)i=i==null?B.dyO(f):i
if(b2)b3=A.js(f,"storeName2",0)
else b3=!1
if(b3){e=$.doY().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
k=C.i.S(b3)
b2=b2[2]
b2.toString
j="ST"+b2}w=4
break}if(b2)b3=A.js(f,"magasin",0)
else b3=!1
if(b3){e=$.doW().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.F(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b3=A.js(f,"lojaFinal",0)
else b3=!1
if(b3){e=$.doX().kB(f)
if(e!=null){b2=e.b
b3=b2[1]
b3.toString
j="ST"+C.i.F(b3,3,"0")
b2=b2[2]
b2.toString
k=C.i.S(b2)}w=4
break}if(b2)b2=A.js(f,"Filtros aplicados",0)
else b2=!1
if(b2){w=4
break}b4=A.v(t,n)
for(b5=0;b5<a7;++b5){b6=a6[b5]
b7=b6.a
if(b7==null)continue
b4.k(0,b7,B.dXa(B.No(b5<b1.length?b1[b5]:null),b6.b))}for(b8=0;b8<a5;++b8){b7=a4[b8]
if(b4.h(0,b7)==null||J.r(b4.h(0,b7),""))b4.k(0,b7,m.h(0,b7))
else m.k(0,b7,b4.h(0,b7))}if(a3)b4.k(0,"periodo_inicio",s)
if(a2)b4.k(0,"periodo_fim",r)
if(C.e.b7(c2,new B.d9P(b4))){w=4
break}b9=!a1||a0.length===0
if(!d||b9){o.push(b4)
w=4
break}c0=new A.a5(c2,new B.d9Q(b4),g).ai(0,"||")
if(p.ar(0,c0))q.push("Linha "+(h+1)+": registo repetido \u2014 fica a \xfaltima vers\xe3o.")
p.k(0,c0,b4)
case 4:++h
w=3
break
case 5:if(p.a===0)c1=o
else{c2=p.$ti.i("ba<2>")
c2=A.I(new A.ba(p,c2),c2.i("B.E"))
c2.$flags=1
c1=c2}if(c1.length===0)throw A.t(D.b8Z)
u=new B.xA(c5.a,c5.b,c5.c,a0,c1,s,r,q,k,j,i)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$d9O,v)},
e3y(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
dyO(d){var w,v,u,t,s,r,q,p=null,o=$.dG2().kB(d)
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
return C.i.F(C.h.j(A.D(q)),4,"0")+"-"+C.i.F(C.h.j(A.J(q)),2,"0")+"-"+C.i.F(C.h.j(A.W(q)),2,"0")},
dXv(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=C.Fr[v]
t=u.d
if(t>=d.length)continue
s=d[t]
t=A.a([],w)
for(r=s.length,q=0;q<s.length;s.length===r||(0,A.q)(s),++q)t.push(B.dZs(B.No(s[q])))
t=new B.d7g(t)
if(!t.$1(u.f)){r=u.r
t=r.length!==0&&t.$1(r)}else t=!0
if(t)return u}return null},
e_1(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.No(d[w])!=null)return!1
return!0},
No(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dh){w=v.a.j(0)
return C.i.S(w)==="#"?null:w}if(v instanceof A.ky)return v.a
if(v instanceof A.kq)return v.a
if(v instanceof A.rG)return v.a
if(v instanceof A.qn)return A.a2(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.qo)return A.a2(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.pO)return v.aFc()
if(v instanceof A.pl)return v.a
return v.j(0)},
dXa(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.aWn(d)
return w==null||w.length===0?t:w
case 1:return B.d5z(d)
case 2:v=B.d5z(d)
return v==null?t:C.f.ad(v)
case 3:if(A.q3(d))return d
u=B.d5z(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.S(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dmK(d)
case 5:return B.dYw(d)
case 6:return B.dXA(d)
case 7:u=B.d5z(d)
return u==null?t:u*100
case 8:return B.e_r(d)
case 9:return B.dZz(d)
case 10:return B.e_3(d)
case 11:return B.dZy(d)}},
dYw(d){var w,v,u
if(d instanceof A.ce)w=d
else w=d instanceof A.H?A.cl(0,A.cY(d),0,0,A.dk(d),0):null
if(w==null)return null
v=w.a
u=C.h.aj(v,36e8)
v=C.h.aj(v,6e7)
return C.i.F(C.h.j(u%24),2,"0")+":"+C.i.F(C.h.j(v%60),2,"0")},
dXA(d){if(d instanceof A.ce)return C.h.aj(d.a,1000)/6e4
if(d instanceof A.H)return A.cY(d)*60+A.dk(d)
return null},
aWn(d){if(d==null)return null
if(typeof d=="string")return C.i.S(d)
if(typeof d=="number"&&d===C.f.dU(d))return C.h.j(C.f.v(d))
if(d instanceof A.H)return d.e1()
return C.i.S(J.dO(d))},
d5z(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.S(d)
v=A.aF(w,",",".")
if(v.length===0)return null
return A.dfF(v)}return null},
dmK(d){var w
if(d==null)return null
if(d instanceof A.H)return B.dzh(d)
if(typeof d=="string"){w=A.mD(C.i.S(d))
return w==null?null:B.dzh(w)}return null},
dzh(d){return""+A.D(d)+"-"+C.i.F(C.h.j(A.J(d)),2,"0")+"-"+C.i.F(C.h.j(A.W(d)),2,"0")},
e_r(d){var w
if(d instanceof A.H)return d.e1()
if(typeof d=="string"){w=A.mD(C.i.S(d))
return w==null?null:w.e1()}return null},
e_3(d){var w=B.aWn(d)
if(w==null)return null
return C.i.S(C.i.kY(w,$.dG3(),""))},
dZz(d){var w,v,u=B.aWn(d)
if(u==null)return null
w=$.dG1().kB(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.F(v,3,"0")},
dZy(d){var w,v,u=B.aWn(d)
if(u==null)return null
w=$.dG0().kB(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.F(v,3,"0")},
dZs(d){var w,v,u,t=d==null?null:J.dO(d)
if(t==null)t=""
w=C.i.S(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.aF(w,t,u)}return w},
bcp:function bcp(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bcq:function bcq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcr:function bcr(d,e,f){this.a=d
this.b=e
this.c=f},
bcl:function bcl(d,e,f){this.a=d
this.b=e
this.c=f},
bcm:function bcm(d){this.a=d},
bci:function bci(d,e){this.a=d
this.b=e},
bcj:function bcj(d,e,f){this.a=d
this.b=e
this.c=f},
bck:function bck(d,e){this.a=d
this.b=e},
bcs:function bcs(d){this.a=d},
bct:function bct(d){this.a=d},
arj:function arj(d,e){this.b=d
this.c=e},
xA:function xA(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d9P:function d9P(d){this.a=d},
d9Q:function d9Q(d){this.a=d},
d7g:function d7g(d){this.a=d},
d7i:function d7i(d){this.a=d},
d7h:function d7h(d){this.a=d},
dn7(){var w=0,v=A.m(x.E),u,t,s,r
var $async$dn7=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.bh($.bu,x.g)
t=new A.cg(s,x.R)
new A.FG(r,"change",!1,x.a).gL(0).cW(new B.ddO(r,t),x.H)
r.addEventListener("cancel",A.iz(new B.ddP(r,t)))
r.click()
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dn7,v)},
ddO:function ddO(d,e){this.a=d
this.b=e},
ddP:function ddP(d,e){this.a=d
this.b=e},
PU(d,e,f){return B.dMd(d,e,f)},
dMd(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$PU=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.ceg.h(0,d)
if(k==null){w=1
break}w=3
return A.c(A.z_(k),$async$PU)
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
J.bk(q,"data_referencia",e)
w=10
return A.c(m.df(0,q),$async$PU)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.Q(j) instanceof A.ea))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.S().b
q===$&&A.b()
w=11
return A.c(q.V("metricas_historico").df(0,r),$async$PU)
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$PU,v)},
bAA(d){var w=0,v=A.m(x.O),u,t,s,r,q,p
var $async$bAA=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=$.S().b
q===$&&A.b()
t=x.z
p=x.j
w=3
return A.c(q.aM("sscc_gerar_acertos",A.U(["p_num_loja",d],x.N,t),t),$async$bAA)
case 3:s=p.a(f)
q=J.F(s)
if(q.ga3(s)){u=D.cqM
w=1
break}r=x.P.a(q.gL(s))
q=J.F(r)
t=A.a8(q.h(r,"aplicados"))
t=t==null?null:C.f.v(t)
if(t==null)t=0
q=A.a8(q.h(r,"propostos"))
q=q==null?null:C.f.v(q)
u=new A.ad4(t,q==null?0:q)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$bAA,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[12]
E=c[8]
F=c[13]
B.Dh.prototype={
Y(){return new B.aaR(C.oH)}}
B.aaR.prototype={
a2(){this.ab()
this.MM()},
MM(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$MM=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.c(A.Rl(),$async$MM)
case 7:q=e
if(q==null){w=1
break}w=8
return A.c(A.ts(),$async$MM)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.P(p);m.p();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.n(new B.cdV(n,r,q,p))
r.Gw()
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
return A.l($async$MM,v)},
Gw(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gw=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.n(new B.cdS(r))
t=4
w=7
return A.c(A.aX3(r.e),$async$Gw)
case 7:q=e
if(r.c==null){w=1
break}r.n(new B.cdT(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.Q(n)
if(r.c==null){w=1
break}r.n(new B.cdU(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Gw,v)},
GW(){var w=0,v=A.m(x.H),u=this,t,s
var $async$GW=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.c(A.aC(null,null,!0,null,new B.ce3(),s,null,!0,x.N),$async$GW)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.c(u.Ot(),$async$GW)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.c(u.Os(),$async$GW)
case 9:case 8:case 4:return A.k(null,v)}})
return A.l($async$GW,v)},
Ot(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$Ot=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=A.a([C.iu],x.D)
w=3
return A.c($.do4().ER(s,null,null),$async$Ot)
case 3:r=e
if(J.bb(r)){w=1
break}w=4
return A.c(t.Or(r),$async$Ot)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Ot,v)},
Os(){var w=0,v=A.m(x.H),u,t=this,s
var $async$Os=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.c(B.dn7(),$async$Os)
case 3:s=e
if(J.bb(s)){w=1
break}w=4
return A.c(t.Or(s),$async$Os)
case 4:case 1:return A.k(u,v)}})
return A.l($async$Os,v)},
Or(d){return this.bkI(d)},
bkI(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Or=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.n(new B.ce5(r))
t=4
o=r.e
n=r.f
m=r.d?r.gbbi():null
w=7
return A.c(B.zU(d,n,o,new B.ce6(r),m),$async$Or)
case 7:q=f
if(r.c==null){w=1
break}r.n(new B.ce7(r,q))
if(q.b.length!==0)r.Gw()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.Q(k)
if(r.c==null){w=1
break}r.n(new B.ce8(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Or,v)},
bbj(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aC(v,v,!1,v,new B.ce0(u,this,e),w,v,!0,x.N)},
E(d){var w=this,v=null,u=A.w(d),t=u.ok,s=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,t.w,v,v,v),r=w.ay,q=w.ch,p=w.w,o=p?v:w.gbbn(),n=p?C.kD:D.b4E,m=x.p
o=A.a([s,C.G,new B.a8H(r,q,w.gb3q(),v),C.G,A.fD(n,A.f(p?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),o)],m)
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
C.e.u(o,A.a([C.G,new B.aG8(t,s,v)],m))}return A.bo(new A.dD(F.US,A.cb(A.G(A.a([A.G(o,C.U,C.k,C.m,0,C.u)],m),C.U,C.k,C.I,0,C.u),v,C.bB,v,v,C.ao),v),v,v)}}
B.a8H.prototype={
Y(){return new B.aG7()}}
B.aG7.prototype={
E(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.w(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.c5j
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=C.Fr[u]
if(f.ar(0,t.a))v.push(t)}w=v}s=l.d?C.Fr:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aM(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gmG(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.T(A.f(p,k,k,k,k,k,n==null?k:n.bs(C.bP),k,k,k),1)],m)
if(g&&e==null)n.push(C.S3)
g=A.a([A.M(n,C.t,C.k,C.m,0,k,k),C.M],m)
if(e!=null){i=v.fy
v=A.aL(C.z,i,k,16)
o=o.Q
i=o==null?k:o.a0(i)
g.push(new A.z(C.ex,A.M(A.a([v,C.a5,A.T(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.at(!1,F.aw4,k,k,!0,k,k,l.a.e,k,k)],m),C.C,C.k,C.m,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.a0(n==null?v.k3:n)}p.push(new A.z(C.ey,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.q)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.bkH(j,t.b,o))}i=l.d
v=A.aL(i?C.ov:D.b2Q,k,k,18)
p.push(new A.cG(C.b5,k,k,A.h5(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k,k),new B.bQ1(l),k),k))
C.e.u(g,p)}return A.aO(k,A.G(g,C.C,C.k,C.m,0,C.u),C.D,k,k,new A.aX(r,k,k,q,k,k,C.aj),k,k,k,k,C.cz,k,k,k)},
bkH(d,e,f){var w,v,u,t,s,r,q=null,p=f!=null&&J.cC(f),o=d.ax
if(p)w=o.b
else{v=o.rx
w=v==null?o.k3:v}o=p?C.iL:F.YX
o=A.aL(o,p?w:w.an(0.5),q,16)
v=d.ok.Q
u=v==null
if(u)t=q
else t=v.a0(p?q:w)
t=A.a([o,C.a5,A.T(A.f(e,q,q,q,q,q,t,q,q,q),1)],x.p)
if(p){o=A.a([],x.s)
for(s=J.P(f);s.p();){r=s.gt(s)
o.push(C.i.F(C.h.j(A.cY(r)),2,"0")+":"+C.i.F(C.h.j(A.dk(r)),2,"0"))}o=C.e.ai(o," \xb7 ")
t.push(A.f(o,q,q,q,q,q,u?q:v.a0(w),C.kG,q,q))}return new A.z(C.k3,A.M(t,C.t,C.k,C.m,0,q,q),q)}}
B.aG8.prototype={
E(d){var w,v,u,t,s,r,q,p,o=null,n=A.w(d),m=this.c,l=m.length,k=this.d,j=k.length,i=n.ax,h=i.RG
if(h==null)h=i.k2
w=A.aM(12)
v=j===0?"":", "+j+" com erro"
u=n.ok
t=u.z
t=t==null?o:t.bs(C.bP)
s=x.p
t=A.a([A.f(""+l+" de "+(l+j)+" importado(s) com sucesso"+v+".",o,o,o,o,o,t,o,o,o),C.M],s)
for(l=m.length,j=i.b,u=u.Q,r=0;r<m.length;m.length===l||(0,A.q)(m),++r){q=m[r]
t.push(new A.z(C.k3,A.M(A.a([A.aL(C.iL,j,o,18),C.a5,new A.bv(1,C.am,A.f(q,o,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.m,0,o,o),o))}for(m=k.length,i=i.fy,r=0;r<k.length;k.length===m||(0,A.q)(k),++r){p=k[r]
t.push(new A.z(C.k3,A.M(A.a([A.aL(C.Yt,i,o,18),C.a5,new A.bv(1,C.am,A.f(p,o,o,o,o,o,u,o,o,o),o)],s),C.C,C.k,C.m,0,o,o),o))}return A.aO(o,A.G(t,C.C,C.k,C.m,0,C.u),C.D,o,o,new A.aX(h,o,o,w,o,o,C.aj),o,o,o,o,C.cz,o,o,o)}}
B.arj.prototype={}
B.xA.prototype={}
var z=a.updateTypes(["am<~>()","am<d?>(xA,d)","am<A<xA>>(eD)"])
B.cdV.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a1(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.cdS.prototype={
$0(){return this.a.ch=null},
$S:0}
B.cdT.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.cdU.prototype={
$0(){return this.a.ch=A.h(this.b)},
$S:0}
B.ce3.prototype={
$1(d){return A.KT(A.a([A.bzt(D.cFP,new B.ce1(d)),A.bzt(D.cGv,new B.ce2(d))],x.p),D.cFz)},
$S:128}
B.ce1.prototype={
$0(){return A.O(this.a,!1).T("ficheiros")},
$S:0}
B.ce2.prototype={
$0(){return A.O(this.a,!1).T("pasta")},
$S:0}
B.ce5.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.z=w.y=null},
$S:0}
B.ce6.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.n(new B.ce4(w,f,d,e))},
$S:1836}
B.ce4.prototype={
$0(){var w=this,v=w.b
v=v.length===0?"Conclu\xeddo.":'A importar "'+v+'" ('+w.c+"/"+w.d+")\u2026"
w.a.x=v},
$S:0}
B.ce7.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.y=w.b
v.z=w.c},
$S:0}
B.ce8.prototype={
$0(){var w=this.a
w.w=!1
w.y=C.x
w.z=A.a(["Erro ao importar: "+A.h(this.b)],x.s)},
$S:0}
B.ce0.prototype={
$1(d){return new A.dv(new B.ce_(this.a,this.b,this.c),null)},
$S:13}
B.ce_.prototype={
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
u=A.G(A.a([o,C.G,new A.R(p,44,new A.bR(v,p,u,new B.cdX(w,e),C.A4,p,!0,p,x.B),p)],t),C.C,C.k,C.I,0,C.u)
v=A.at(!1,D.cK7,p,p,!0,p,p,new B.cdY(d),p,p)
return A.aK(A.a([v,A.aZ(C.lA,w.a==null?p:new B.cdZ(w,d),p)],t),p,p,u,p,p,p,D.cEU)},
$S:14}
B.cdX.prototype={
$1(d){return this.b.$1(new B.cdW(this.a,d))},
$S:6}
B.cdW.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.cdY.prototype={
$0(){return A.O(this.a,!1).b5()},
$S:0}
B.cdZ.prototype={
$0(){return A.O(this.b,!1).T(this.a.a)},
$S:0}
B.bQ1.prototype={
$0(){var w=this.a
return w.n(new B.bQ0(w))},
$S:0}
B.bQ0.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b5n.prototype={
$2(d,e){var w=A.a8(J.p(d,e))
return w==null?null:w},
$S:1837}
B.bcp.prototype={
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
return A.c(B.x9(h,new B.bcq(r,q,i,o),p),$async$$0)
case 8:w=6
break
case 7:w=9
return A.c(B.x9(h,new B.bcr(r,q,i),p),$async$$0)
case 9:case 6:s.b=s.b+i.length
w=3
break
case 4:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:1}
B.bcq.prototype={
$0(){var w=this
return w.a.V(w.b).tU(w.c,w.d)},
$S:178}
B.bcr.prototype={
$0(){return this.a.V(this.b).df(0,this.c)},
$S:178}
B.bcl.prototype={
$0(){return B.PU(this.a,this.c.z,this.b)},
$S:1}
B.bcm.prototype={
$0(){return B.PU("edificios",null,this.a)},
$S:1}
B.bci.prototype={
$0(){var w=$.S().b
w===$&&A.b()
return w.V(this.a.c).dK(0).Z("num_loja",this.b)},
$S:178}
B.bcj.prototype={
$0(){var w=$.S().b
w===$&&A.b()
w=w.V(this.a.c).dK(0).Z("num_loja",this.b)
return A.dg(w.ca(w.cb("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:178}
B.bck.prototype={
$0(){var w=$.S().b
w===$&&A.b()
return w.V(this.a.c).dK(0).Z("num_loja",this.b)},
$S:178}
B.bcs.prototype={
$1(d){return A.a0(J.p(d,this.a))},
$S:448}
B.bct.prototype={
$1(d){return d!==this.a},
$S:11}
B.d9P.prototype={
$1(d){var w=this.a.h(0,d)
return J.dO(w==null?"":w).length===0},
$S:11}
B.d9Q.prototype={
$1(d){var w=this.a.h(0,d)
return A.h(w==null?"":w)},
$S:24}
B.d7g.prototype={
$1(d){return C.e.eT(d,new B.d7i(this.a))},
$S:457}
B.d7i.prototype={
$1(d){return C.e.b7(this.a,new B.d7h(d))},
$S:11}
B.d7h.prototype={
$1(d){return C.i.l(d,this.a)},
$S:11}
B.ddO.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hc(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.yd(t,new A.H(A.nr(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.f6(0,n)},
$S:42}
B.ddP.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.f6(0,D.c5k)},
$S:42};(function installTearOffs(){var w=a._instance_0u,v=a._instance_2u,u=a._static_1
var t
w(t=B.aaR.prototype,"gb3q","Gw",0)
w(t,"gbbn","GW",0)
v(t,"gbbi","bbj",1)
u(B,"e2y","d9N",2)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.a9,[B.Dh,B.a8H])
w(A.ab,[B.aaR,B.aG7])
w(A.wC,[B.cdV,B.cdS,B.cdT,B.cdU,B.ce1,B.ce2,B.ce5,B.ce4,B.ce7,B.ce8,B.cdW,B.cdY,B.cdZ,B.bQ1,B.bQ0,B.bcp,B.bcq,B.bcr,B.bcl,B.bcm,B.bci,B.bcj,B.bck])
w(A.nq,[B.ce3,B.ce6,B.ce0,B.cdX,B.bcs,B.bct,B.d9P,B.d9Q,B.d7g,B.d7i,B.d7h,B.ddO,B.ddP])
w(A.wD,[B.ce_,B.b5n])
v(B.aG8,A.av)
w(A.ag,[B.arj,B.xA])})()
A.Gf(b.typeUniverse,JSON.parse('{"a8H":{"a9":[],"o":[]},"Dh":{"a9":[],"o":[]},"aaR":{"ab":["Dh"]},"aG7":{"ab":["a8H"]},"aG8":{"av":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.ar
return{r:w("b_<d>"),x:w("am<~>"),C:w("arj"),I:w("y<b_<d>>"),n:w("y<hx>"),G:w("y<A<a4<d,@>>>"),t:w("y<a4<d,@>>"),i:w("y<xA>"),s:w("y<d>"),p:w("y<o>"),S:w("y<k9>"),D:w("y<tR>"),F:w("A<a4<d,@>>"),e:w("A<xA>"),E:w("A<k9>"),j:w("A<@>"),P:w("a4<d,@>"),K:w("ag"),m:w("xA"),O:w("+aplicados,propostos(e,e)"),B:w("bR<d>"),N:w("d"),J:w("eD"),y:w("di<d>"),R:w("cg<A<k9>>"),a:w("FG<aY>"),g:w("bh<A<k9>>"),z:w("@"),X:w("ag?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WR=new A.ce(3e6)
D.aTX=new A.ce(8e4)
D.b2Q=new A.ao(58244,"MaterialIcons",!0)
D.b4E=new A.aV(C.YH,null,null,null,null)
D.b8T=new E.pq("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.b8U=new E.pq("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.b8V=new E.pq("O ficheiro n\xe3o tem linhas de dados.")
D.b8X=new E.pq("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.b8Y=new E.pq("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.b8Z=new E.pq("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.a_t=new E.pq(y.c)
D.bPI=w(["av","za","rl","pc","ext","eml"],x.s)
D.c5j=w([],x.n)
D.c5k=w([],x.S)
D.ci7={relex:0,opcom:1,reserva:2,promessa:3,valorizacoes:4,preparar:5,localizacao_oc:6,edificios:7}
D.ceg=new A.an(D.ci7,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_valorizacoes_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.ar("an<d,d>"))
D.cqM=new A.ad4(0,0)
D.cEU=new A.K("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cFz=new A.K("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cFP=new A.K("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cGv=new A.K("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cK7=new A.K("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"e7C","dDe",()=>A.bL("sem(\\d{1,2})",!1,!1,!1))
w($,"ecJ","doY",()=>A.bL("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"ecH","doW",()=>A.bL("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"ecI","doX",()=>A.bL("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"ecG","dG2",()=>A.bL("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"ecK","dG3",()=>A.bL("\\s*-\\s*$",!0,!1,!1))
w($,"ecF","dG1",()=>A.bL("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"ecE","dG0",()=>A.bL("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["4Eup9+NSDjNhKX8w5T6j44DL4lU="]=a.current})($__dart_deferred_initializers__);