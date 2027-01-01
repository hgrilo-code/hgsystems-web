((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
e5y(){return new B.Ea(null)},
dJX(d){return C.e.b7(A.a(d.split("\n"),x.s),new B.b6i())},
Ea:function Ea(d){this.a=d},
acX:function acX(d){var _=this
_.d=!1
_.f=_.e=null
_.r=d
_.w=!1
_.x=""
_.y=null
_.z=0
_.Q=1
_.c=_.a=_.cy=_.cx=_.at=_.as=null},
co9:function co9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
co6:function co6(d){this.a=d},
co7:function co7(d,e){this.a=d
this.b=e},
co8:function co8(d,e){this.a=d
this.b=e},
coi:function coi(){},
cog:function cog(d){this.a=d},
coh:function coh(d){this.a=d},
col:function col(d,e){this.a=d
this.b=e},
con:function con(d){this.a=d},
coj:function coj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
com:function com(d){this.a=d},
cok:function cok(d,e){this.a=d
this.b=e},
coo:function coo(d,e){this.a=d
this.b=e},
cop:function cop(d,e){this.a=d
this.b=e},
cof:function cof(d,e,f){this.a=d
this.b=e
this.c=f},
coe:function coe(d,e,f){this.a=d
this.b=e
this.c=f},
cob:function cob(d,e){this.a=d
this.b=e},
coa:function coa(d,e){this.a=d
this.b=e},
coc:function coc(d){this.a=d},
cod:function cod(d,e){this.a=d
this.b=e},
aaE:function aaE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aIY:function aIY(){this.d=!1
this.c=this.a=null},
bX5:function bX5(d){this.a=d},
bX4:function bX4(d){this.a=d},
anP:function anP(d,e,f){this.c=d
this.d=e
this.a=f},
b6i:function b6i(){},
dTV(d){var w=A.n(d==null?"":d),v=A.bm("\\D",!0,!1,!1),u=A.aj(w,v,"")
return u.length===20&&C.i.bg(u,"00")?C.i.cd(u,2):u},
ep9(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e="data",d=null,a0="num_loja",a1="saidas_unidades",a2="entradas_unidades",a3=x.N,a4=x.P,a5=A.x(a3,a4),a6=A.x(a3,a4)
a4=x.C
w=A.x(a3,a4)
v=A.x(a3,a4)
u=new B.dyo(a6)
for(a3=J.O(a7);a3.p();){a4=a3.gt(a3)
t=J.G(a4)
s=t.h(a4,e)
r=A.n(s==null?"":s)
if(r.length<10)continue
q=C.i.al(r,0,10)
p=B.dTV(t.h(a4,"sscc"))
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
if(t)a5.k(0,l,a4)}else if(D.cBD.l(0,o)&&m===0){j=u.$2(a4,q)
a4=J.G(j)
a4.k(j,a1,A.aS(a4.h(j,a1))+Math.abs(n))
v.c4(0,A.n(a4.h(j,a0))+"|"+q,new B.dyl()).H(0,p)}}for(a3=new A.bH(a5,a5.r,a5.e,a5.$ti.i("bH<2>"));a3.p();){a4=a3.d
t=J.G(a4)
q=C.i.al(A.n(t.h(a4,e)),0,10)
j=u.$2(a4,q)
s=J.G(j)
s.k(j,a2,A.aS(s.h(j,a2))+C.f.v(A.aA(t.h(a4,"qtd_mod"))))
w.c4(0,A.n(s.h(j,a0))+"|"+q,new B.dym()).H(0,B.dTV(t.h(a4,"sscc")))}for(a3=a6.$ti,a4=new A.b0(a6,a3.i("b0<1,2>")).gS(0);a4.p();){i=a4.d
t=i.b
s=i.a
h=w.h(0,s)
h=h==null?d:h.gA(h)
if(h==null)h=0
g=J.c5(t)
g.k(t,"entradas_sscc",h)
s=v.h(0,s)
s=s==null?d:s.gA(s)
g.k(t,"saidas_sscc",s==null?0:s)}a3=a3.i("ba<2>")
f=A.K(new A.ba(a6,a3),a3.i("E.E"))
C.e.b0(f,new B.dyn())
return f},
dyo:function dyo(d){this.a=d},
dyp:function dyp(d,e){this.a=d
this.b=e},
dyl:function dyl(){},
dym:function dym(){},
dyn:function dyn(){},
tI(d,e,f,g,h){return B.e5D(d,e,f,g,h,h)},
e5D(d,e,f,g,h,i){var w=0,v=A.l(i),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$tI=A.h(function(j,a0){if(j===1){s.push(a0)
w=t}for(;;)switch(w){case 0:r=1,o=f.a,n=x.H
case 3:t=7
w=10
return A.e(e.$0(),$async$tI)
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
w=m instanceof A.kv?11:13
break
case 11:q=m
p=q.b==="57014"
if(!p)throw k
if(r>=g)throw A.t(new E.oG("O servidor demorou demasiado "+d+" (tempo esgotado, "+A.n(r)+" tentativas). Tenta outra vez daqui a pouco."))
w=14
return A.e(A.dS(new A.cl(C.f.a6(o*r)),null,n),$async$tI)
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
return A.k($async$tI,v)},
bgP(d,e){return B.e5F(d,e)},
e5F(d,e){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l
var $async$bgP=A.h(function(f,g){if(f===1){s.push(g)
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
return A.e(B.a1C(B.eo9(m,o),"num_loja,data,lm,evento,localizacao,localizacao_ant",null,"morada_movimentos"),$async$bgP)
case 7:u=null
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.T(l)
m=A.ap(q)
u="Aviso: os movimentos do RR n\xe3o ficaram guardados. "+m
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$bgP,v)},
a1C(d,e,f,g){return B.e5I(d,e,f,g)},
e5I(d,e,f,g){var w=0,v=A.l(x.H),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a1C=A.h(function(h,i){if(h===1)return A.i(i,v)
for(;;)switch(w){case 0:k={}
j=$.S().b
j===$&&A.c()
t=J.G(d)
s=t.gA(d)
r=A.a([],x.G)
for(q=0;q<s;q=p){p=q+500
r.push(t.e2(d,q,p<s?p:s))}o=r.length
if(o===0){w=1
break}n=k.a=k.b=0
m=new B.bgY(k,r,e,j,g,f,s)
if(4<o)o=4
l=J.hN(o,x.x)
for(;n<o;++n)l[n]=m.$0()
w=3
return A.e(A.f6(l,x.H),$async$a1C)
case 3:case 1:return A.j(u,v)}})
return A.k($async$a1C,v)},
Eb(d,e,f){return B.e5H(d,e,f)},
e5H(d,e,a0){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Eb=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:k=$.S()
j=k.b
j===$&&A.c()
j=j.V("import_runs")
p=d.a
o=d.e.length
n=d.w.length
k=k.b.gdz().e.a
k=k==null?null:k.r
k=k==null?null:k.a
w=3
return A.e(j.dq(0,A.V(["profile_id",p,"tabela",d.c,"ficheiro_nome",e,"ficheiro_tamanho",null,"ficheiro_modificado_em",null,"linhas",o,"periodo_inicio",d.f,"periodo_fim",d.r,"avisos",n,"importado_por",k,"num_loja",a0],x.N,x.X)),$async$Eb)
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
default:k=C.i.bg(p,"opcom_")?"opcom":"relex"
break}r=k
if(r==null){u=null
w=1
break}q=null
t=5
w=8
return A.e(B.tI("ao registar o resumo do hist\xf3rico",new B.bgU(r,a0,d),D.MV,5,x.H),$async$Eb)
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
return A.e(B.tI("ao registar a evolu\xe7\xe3o do stock",new B.bgV(a0),D.qQ,3,x.z),$async$Eb)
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
return A.e(B.tI("ao registar o resumo dos edif\xedcios",new B.bgW(a0),D.MV,5,x.H),$async$Eb)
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
return A.e(B.tI("ao registar a evolu\xe7\xe3o do Top",new B.bgX(a0),D.MV,5,x.H),$async$Eb)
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
return A.e(B.bgK(a0),$async$Eb)
case 28:l=a2
k=A.a([],x.s)
if(l!=null)k.push(l)
j=q
if(j!=null)k.push(j)
u=k.length===0?null:C.e.ah(k,"\n")
w=1
break
case 17:u=q
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Eb,v)},
bgK(d){return B.e5z(d)},
e5z(d){var w=0,v=A.l(x.T),u,t=2,s=[],r,q,p,o,n
var $async$bgK=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.e(B.bGB(d),$async$bgK)
case 7:r=f
if(r.a===0&&r.b===0){u=null
w=1
break}q=A.a([],x.s)
if(r.a>0)J.aB(q,""+r.a+" atualizado(s) sozinho(s)")
if(r.b>0)J.aB(q,""+r.b+" para validar")
p=q
q=J.qJ(p,", ")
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
return A.k($async$bgK,v)},
au6(d){var w,v
for(w=0;w<28;++w){v=$.dvm[w]
if(v.a===d)return v}return null},
a1B(d,e){var w=0,v=A.l(x.J),u,t,s,r,q,p,o,n,m,l,k,j
var $async$a1B=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:j=B.au6(d.a)
if(j==null||!j.ay){u=d.e
w=1
break}t=e==null?d.y:e
s=t==null
w=s&&j.as==="num_loja"&&j.at?3:4
break
case 3:s=A.aC(x.N)
for(r=d.e,q=r.length,p=0;p<r.length;r.length===q||(0,A.p)(r),++p){o=r[p]
n=J.G(o)
m=n.h(o,"num_loja")
if(A.n(m==null?"":m).length!==0)s.H(0,A.n(n.h(o,"num_loja")))}if(s.a===0)throw A.t(D.bbx)
s=A.dv(s,s.r,s.$ti.c),q=x.z,n=s.$ti.c
case 5:if(!s.p()){w=6
break}m=s.d
w=7
return A.e(B.tI("ao apagar as linhas anteriores",new B.bgL(d,m==null?n.a(m):m),D.qQ,3,q),$async$a1B)
case 7:w=5
break
case 6:u=r
w=1
break
case 4:if(s)throw A.t(D.a0W)
w=j.ch?8:10
break
case 8:l=A.aC(x.N)
for(s=d.e,r=s.length,p=0;p<s.length;s.length===r||(0,A.p)(s),++p){q=J.q(s[p],"morada")
k=A.n(q==null?"":q).split("-")
if(k.length>=2)l.H(0,k[0]+"-"+k[1])}s=A.dv(l,l.r,l.$ti.c),r=x.z,q=s.$ti.c
case 11:if(!s.p()){w=12
break}n=s.d
if(n==null)n=q.a(n)
w=13
return A.e(B.tI("ao apagar as linhas anteriores (zona "+n+")",new B.bgM(d,t,n),D.qQ,3,r),$async$a1B)
case 13:w=11
break
case 12:w=9
break
case 10:w=14
return A.e(B.tI("ao apagar as linhas anteriores",new B.bgN(d,t),D.qQ,3,x.z),$async$a1B)
case 14:case 9:u=B.dCz(d.e,t)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a1B,v)},
e5A(d,e){var w,v,u=B.au6(d.a)
if(u==null||!u.CW)return d.e
w=u.a==="sscc_eventos"?d.y:null
v=w==null?e:w
if(v==null)v=d.y
if(v==null)throw A.t(D.a0W)
return B.dCz(d.e,v)},
e5J(d,e,f){var w,v,u,t,s,r,q,p,o=null,n="), n\xe3o da tua loja ("
if(f==null)return o
w=B.au6(d.a)
if(w==null)return o
if(w.ax){v=d.y
if(v==null)return y.c
if(w.a==="sscc_eventos"&&v!=="ST017")return o
if(v!==f){u=d.x
return"Este ficheiro \xe9 da loja "+(u==null?v:u)+" ("+v+n+f+")."}return o}t=w.as
if(t==null)return o
s=w.at?f:e
if(s==null)return"N\xe3o foi poss\xedvel confirmar a tua loja \u2014 tenta mais tarde."
u=d.e
r=x.y
q=r.i("a8<E.E>")
p=A.d3(new A.a8(new A.dy(new A.a6(u,new B.bh0(t),A.a1(u).i("a6<1,d?>")),r),new B.bh1(s),q),q.i("E.E"))
if(p.a===0)return o
return"Este ficheiro tem dados de outra loja ("+p.ah(0,", ")+n+s+")."},
dCz(d,e){var w,v,u,t,s,r,q=A.a([],x.t)
for(w=d.length,v=x.N,u=x.z,t=0;t<d.length;d.length===w||(0,A.p)(d),++t){s=d[t]
r=A.y_(null,null,v,u)
r.u(0,s)
r.k(0,"num_loja",e)
q.push(r)}return q},
e5B(d,e){var w,v=e==null?null:e.dy
if(v==null)return d
w=v.$1(d)
if(J.bd(w))throw A.t(D.bbB)
return w},
bgQ(d,e,f){var w=0,v=A.l(x.v),u,t,s,r,q,p,o,n,m,l,k
var $async$bgQ=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:if((e==null?null:e.a)!=="sscc_eventos"||J.bd(d)){u=!1
w=1
break}t=B.ep9(d)
s=new A.w(Date.now(),0,!1)
r=C.i.D(C.h.j(A.A(s)),4,"0")+"-"+C.i.D(C.h.j(A.F(s)),2,"0")+"-"+C.i.D(C.h.j(A.M(s)),2,"0")
q=x.t
p=A.a([],q)
for(o=t.length,n=0;n<t.length;t.length===o||(0,A.p)(t),++n){m=t[n]
l=A.n(J.q(m,"dia"))
if(l===r)l=0
else l=l<r?-1:1
if(l<0)p.push(m)}if(f&&p.length!==0){k=new A.a6(p,new B.bgR(),x.M).ds(0,new B.bgS())
q=A.a([],q)
for(o=p.length,n=0;n<p.length;p.length===o||(0,A.p)(p),++n){m=p[n]
if(A.n(J.q(m,"dia"))!==k)q.push(m)}t=q}else t=p
w=t.length!==0?3:4
break
case 3:w=5
return A.e(B.a1C(t,"num_loja,dia",null,"sscc_rede_dia"),$async$bgQ)
case 5:case 4:u=A.n(J.q(J.eF(d),"num_loja"))!=="ST017"
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bgQ,v)},
e5C(d,e){var w,v,u,t,s,r,q,p,o=null,n=$.dWZ().i1(e)
if(n==null)throw A.t(D.bbD)
w=n.b
v=w[1]
v.toString
v=A.e_(v,o)
u=w[2]
u.toString
u=A.e_(u,o)
w=w[3]
w.toString
t=A.Y(v,u,A.e_(w,o)-1,0,0,0,0,0)
s=C.i.D(C.h.j(A.A(t)),4,"0")+"-"+C.i.D(C.h.j(A.F(t)),2,"0")+"-"+C.i.D(C.h.j(A.M(t)),2,"0")
w=A.a([],x.t)
for(v=J.O(d),u=x.N,r=x.z;v.p();){q=v.gt(v)
p=A.y_(o,o,u,r)
p.u(0,q)
p.k(0,"dados_ate",new B.bgO(q,s).$0())
w.push(p)}return w},
e5E(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.dX_().i1(e)
if(m==null)return d
w=m.b[1]
w.toString
v=A.e_(w,null)
if(v<1||v>53)return d
u=A.Y(A.A(new A.w(Date.now(),0,!1)),1,4,0,0,0,0,0)
t=u.aK(0-A.cq(A.cD(u)-1,0,0,0,0,0).a).aK(A.cq((v-1)*7,0,0,0,0,0).a)
s=A.Y(A.A(t),A.F(t),A.M(t),0,0,0,0,0).dQ()
w=A.a([],x.t)
for(r=J.O(d),q=x.N,p=x.z;r.p();){o=r.gt(r)
n=A.y_(null,null,q,p)
n.u(0,o)
n.k(0,"importado_em",s)
w.push(n)}return w},
vx(d,e,f,g,h,i){return B.e5G(d,e,f,g,h,i)},
e5G(b9,c0,c1,c2,c3,c4){var w=0,v=A.l(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8
var $async$vx=A.h(function(c5,c6){if(c5===1){s.push(c6)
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
return A.e(r.t3(),$async$vx)
case 10:q=c6
w=11
return A.e(A.dS(D.aW9,null,d),$async$vx)
case 11:w=12
return A.e(A.b_y(B.en5(),q,null,a0,a1),$async$vx)
case 12:p=c6
a3=J.O(p)
case 13:if(!a3.p()){w=14
break}o=a3.gt(a3)
n=J.at(p)>1?r.b+" ("+o.b+")":r.b
if(o.e.length===0){a4=B.au6(o.a)
a4=(a4==null?null:a4.go)===!0}else a4=!1
if(a4){J.aB(b5,A.n(n)+" \u2014 "+o.b+"\nAviso: ficheiro sem movimentos \u2014 nada a importar.")
w=13
break}t=16
m=B.e5J(o,c0,c1)
if(m!=null){J.aB(b6,A.n(n)+": "+m)
w=13
break}l=B.au6(o.a)
k=c1
a4=l
if(a4==null)a4=null
else if(a4.as==null)a4=!a4.ax
else a4=!1
w=a4===!0&&e?19:20
break
case 19:w=21
return A.e(c4.$2(o,n),$async$vx)
case 21:k=c6
if(k==null){J.aB(b6,A.n(n)+": sem loja escolhida \u2014 ignorado.")
w=13
break}case 20:a4=l
if(a4==null)a4=null
else if(a4.as==null)a4=!a4.ax
else a4=!1
w=a4===!0&&k!=null?22:24
break
case 22:a5=B.dCz(o.e,k)
w=23
break
case 24:a4=l
w=(a4==null?null:a4.CW)===!0?25:27
break
case 25:c6=B.e5A(o,c1)
w=26
break
case 27:w=28
return A.e(B.a1B(o,c1),$async$vx)
case 28:case 26:a5=c6
case 23:j=a5
a4=l
if((a4==null?null:a4.dx)===!0)j=B.e5E(j,r.b)
if((l==null&&null)===!0)j=B.e5C(j,r.b)
j=B.e5B(j,l)
w=29
return A.e(B.bgQ(j,l,o.Q),$async$vx)
case 29:if(c6){++b3
J.aB(b5,A.n(n)+" \u2014 "+o.b+" (de outra loja: s\xf3 fica o resumo di\xe1rio)")
w=13
break}a4=j
a6=o.c
a7=o.d
w=30
return A.e(B.a1C(a4,a7,new B.bgT(c2),a6),$async$vx)
case 30:w=31
return A.e(B.bgP(o,c1),$async$vx)
case 31:i=c6
a4=r.b
a6=k
if(a6==null)a6=o.y
w=32
return A.e(B.Eb(o,a4,a6),$async$vx)
case 32:h=c6;++b3
a6=A.n(n)
a4=o.b
a7=J.at(j)
a8=B.eoc(o)
a9=h==null?"":"\n"+h
b0=i==null?"":"\n"+i
b1=o.Q?"\nAviso: o ficheiro veio cortado na exporta\xe7\xe3o (excedeu o volume) e faltam movimentos. Exporta por per\xedodos mais curtos, um dia de cada vez.":""
J.aB(b5,a6+" \u2014 "+a4+" ("+a7+" registos)"+a8+a9+b0+b1)
t=7
w=18
break
case 16:t=15
b7=s.pop()
g=A.T(b7)
J.aB(b6,A.n(n)+": "+A.ap(g))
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
J.aB(b6,r.b+": "+A.ap(f))
w=9
break
case 6:w=2
break
case 9:case 4:++a2
w=3
break
case 5:c3.$3(b4.gA(b9),b4.gA(b9),"")
u=new B.au5(b5,b6)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$vx,v)},
eo9(d,e){var w,v,u,t,s,r,q,p,o,n,m="localizacao",l="localizacao_ant",k=x.N,j=A.x(k,x.P)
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
j.k(0,C.e.ah([n.h(0,"data"),n.h(0,"lm"),n.h(0,"evento"),n.h(0,m),n.h(0,l)],"|"),n)}k=j.$ti.i("ba<2>")
k=A.K(new A.ba(j,k),k.i("E.E"))
return k},
dqB(d){return B.eiY(d)},
eiY(d){var w=0,v=A.l(x.e),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$dqB=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:j=E.dSq(d)
if(j.gWn().a===0)throw A.t(D.bbC)
r=A.a([],x.i)
q=null
m=j.gWn(),m=new A.bH(m,m.r,m.e,A.B(m).i("bH<2>"))
case 3:if(!m.p()){w=4
break}p=m.d.gaRp(0)
o=B.egI(p)
if(o==null){w=3
break}t=6
h=J
g=r
w=9
return A.e(B.dqC(p,o),$async$dqB)
case 9:h.aB(g,f)
t=2
w=8
break
case 6:t=5
i=s.pop()
k=A.T(i)
if(k instanceof E.oG){n=k
q=n}else throw i
w=8
break
case 5:w=2
break
case 8:w=3
break
case 4:if(J.at(r)===0){if(q!=null)throw A.t(q)
throw A.t(D.bby)}u=r
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dqB,v)},
dTC(d,e,f,g,h,i){return new B.vR(d.a,d.b,d.c,d.w,C.c9,i,h,D.c9h,f,g,e,!1,C.c9)},
dqC(c9,d0){var w=0,v=A.l(x.m),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8
var $async$dqC=A.h(function(d1,d2){if(d1===1)return A.i(d2,v)
for(;;)switch(w){case 0:c7=d0.d
c8=c7+1
if(c9.length<=c8){if(d0.go){u=B.dTC(d0,null,null,null,null,null)
w=1
break}throw A.t(D.bbz)}if(d0.Q!=null){t=c9[1]
s=B.dFZ(B.Oy(1<t.length?t[1]:null))
t=c9[1]
r=B.dFZ(B.Oy(3<t.length?t[3]:null))}else{s=null
r=null}q=A.a([],x.s)
t=x.N
p=A.x(t,x.P)
o=x.t
n=A.a([],o)
m=x.z
l=A.x(t,m)
for(k=d0.cx,j=null,i=null,h=null,g=0;g<c7;++g){f=c9[g]
e=B.Oy(0<f.length?f[0]:null)
if(typeof e!="string")continue
if(k)h=h==null?B.dSm(e):h
if(A.id(e,"storeName2",0)){d=$.dIq().i1(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
j=C.i.M(a0)
f=f[2]
f.toString
i="ST"+f}}else if(A.id(e,"magasin",0)){d=$.dIo().i1(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
i="ST"+C.i.D(a0,3,"0")
f=f[2]
f.toString
j=C.i.M(f)}}else if(A.id(e,"lojaFinal",0)){d=$.dIp().i1(e)
if(d!=null){f=d.b
a0=f[1]
a0.toString
i="ST"+C.i.D(a0,3,"0")
f=f[2]
f.toString
j=C.i.M(f)}}}a1=A.a([],o)
c7=d0.x,o=A.a1(c7).i("a6<1,d>"),f=c7.length!==0,a0=d0.w,a2=a0!=null,a3=d0.a,a4=a3==="sscc_eventos",a5=r!=null,a6=s!=null,a7=d0.z,a8=a7.length,a9=d0.e,b0=a9.length,b1=d0.cy,b2=b1!=null,b3=x.H,b4=d0.fy,g=c8,b5=!1
case 3:if(!(g<c9.length)){w=5
break}w=C.h.a2(g-c8,500)===0?6:7
break
case 6:w=8
return A.e(A.dS(C.bf,null,b3),$async$dqC)
case 8:case 7:b6=c9[g]
if(B.ejn(b6,b0)){w=4
break}if(b2)if(B.b_1(B.Oy(0<b6.length?b6[0]:null))===b1){w=4
break}e=B.Oy(0<b6.length?b6[0]:null)
b7=typeof e=="string"
if(b7&&k)h=h==null?B.dSm(e):h
if(b7)b8=A.id(e,"storeName2",0)
else b8=!1
if(b8){d=$.dIq().i1(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
j=C.i.M(b8)
b7=b7[2]
b7.toString
i="ST"+b7}w=4
break}if(b7)b8=A.id(e,"magasin",0)
else b8=!1
if(b8){d=$.dIo().i1(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
i="ST"+C.i.D(b8,3,"0")
b7=b7[2]
b7.toString
j=C.i.M(b7)}w=4
break}if(b7)b8=A.id(e,"lojaFinal",0)
else b8=!1
if(b8){d=$.dIp().i1(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
i="ST"+C.i.D(b8,3,"0")
b7=b7[2]
b7.toString
j=C.i.M(b7)}w=4
break}if(b7)b8=A.id(e,"Filtros aplicados",0)
else b8=!1
if(b8){if(i==null){d=$.e__().i1(e)
if(d!=null){b7=d.b
b8=b7[1]
b8.toString
j=C.i.M(b8)
b7=b7[2]
b7.toString
i="ST"+b7}}w=4
break}b8=!1
if(b7)if(b4)b7=A.id(e,"Exported data exceeded",0)
else b7=b8
else b7=b8
if(b7){b5=!0
w=4
break}b9=A.x(t,m)
for(c0=0;c0<b0;++c0){c1=a9[c0]
c2=c1.a
if(c2==null)continue
b9.k(0,c2,B.egk(B.Oy(c0<b6.length?b6[c0]:null),c1.b))}for(c3=0;c3<a8;++c3){c2=a7[c3]
if(b9.h(0,c2)==null||J.r(b9.h(0,c2),""))b9.k(0,c2,l.h(0,c2))
else l.k(0,c2,b9.h(0,c2))}if(a6)b9.k(0,"periodo_inicio",s)
if(a5)b9.k(0,"periodo_fim",r)
if(a4){b7=b9.h(0,"localizacao")
b7=A.n(b7==null?"":b7)
if(!A.id(b7,"-RR-",0)){b7=b9.h(0,"localizacao_ant")
b7=A.n(b7==null?"":b7)
b7=A.id(b7,"-RR-",0)}else b7=!0}else b7=!1
if(b7)a1.push(b9)
if(C.e.b7(c7,new B.dqD(d0,b9))){w=4
break}c4=!a2||a0.length===0
if(!f||c4){n.push(b9)
w=4
break}c5=new A.a6(c7,new B.dqE(b9),o).ah(0,"||")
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
if(c6.length===0){if(d0.go){u=B.dTC(d0,h,j,i,r,s)
w=1
break}throw A.t(D.bbE)}u=new B.vR(a3,d0.b,d0.c,a0,c6,s,r,q,j,i,h,b5,a1)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dqC,v)},
eoc(d){var w,v=d.z
if(v==null)return""
w=v.split("-")
return w.length===3?" \xb7 dia "+w[2]+"/"+w[1]+"/"+w[0]:""},
dSm(d){var w,v,u,t,s,r,q,p=null,o=$.dZZ().i1(d)
if(o==null)return p
w=o.b
v=w[3]
v.toString
v=A.e_(v,p)
u=w[2]
u.toString
u=A.e_(u,p)
t=w[1]
t.toString
s=A.Y(v,u,A.e_(t,p),0,0,0,0,0)
if(w[4]!=null){v=w[6]
v.toString
v=A.e_(v,p)
u=w[5]
u.toString
u=A.e_(u,p)
w=w[4]
w.toString
r=A.Y(v,u,A.e_(w,p)-1,0,0,0,0,0)
q=!r.cm(s)?r:s}else q=s
return C.i.D(C.h.j(A.A(q)),4,"0")+"-"+C.i.D(C.h.j(A.F(q)),2,"0")+"-"+C.i.D(C.h.j(A.M(q)),2,"0")},
egI(d){var w,v,u,t,s,r,q
for(w=x.s,v=0;v<28;++v){u=$.dvm[v]
t=u.d
s=d.length
if(t>=s)continue
r=d[t]
t=A.a([],w)
for(s=r.length,q=0;q<r.length;r.length===s||(0,A.p)(r),++q)t.push(B.eiN(B.Oy(r[q])))
t=new B.dnW(t)
if(!t.$1(u.f)){s=u.r
t=s.length!==0&&t.$1(s)}else t=!0
if(t)return u}return null},
ejn(d,e){var w,v=d.length
if(e<v)v=e
for(w=0;w<v;++w)if(B.Oy(d[w])!=null)return!1
return!0},
Oy(d){var w,v=d==null?null:d.b
if(v==null)return null
if(v instanceof A.dm){w=v.a.j(0)
return C.i.M(w)==="#"?null:w}if(v instanceof A.l_)return v.a
if(v instanceof A.kS)return v.a
if(v instanceof A.td)return v.a
if(v instanceof A.qX)return A.Y(v.a,v.b,v.c,0,0,0,0,0)
if(v instanceof A.qY)return A.Y(v.a,v.b,v.c,v.d,v.e,v.f,v.r,v.w)
if(v instanceof A.qm)return v.aJI()
if(v instanceof A.pW)return v.a
return v.j(0)},
egk(d,e){var w,v,u,t=null
if(d==null)return t
switch(e.a){case 0:w=B.b_1(d)
return w==null||w.length===0?t:w
case 1:return B.dme(d)
case 2:v=B.dme(d)
return v==null?t:C.f.a6(v)
case 3:if(A.qy(d))return d
u=B.dme(d)
if(u!=null)return u!==0
if(typeof d=="string"){w=C.i.M(d).toLowerCase()
if(w==="sim"||w==="yes"||w==="true")return!0
if(w==="nao"||w==="n\xe3o"||w==="no"||w==="false")return!1
return w.length!==0}return t
case 4:return B.dFZ(d)
case 5:return B.ehN(d)
case 6:return B.egO(d)
case 7:u=B.dme(d)
return u==null?t:u*100
case 8:return B.ejP(d)
case 9:return B.eiU(d)
case 10:return B.ejp(d)
case 11:return B.eiT(d)}},
ehN(d){var w,v,u
if(d instanceof A.cl)w=d
else w=d instanceof A.w?A.cq(0,A.cV(d),0,0,A.dt(d),0):null
if(w==null)return null
v=w.a
u=C.h.an(v,36e8)
v=C.h.an(v,6e7)
return C.i.D(C.h.j(u%24),2,"0")+":"+C.i.D(C.h.j(v%60),2,"0")},
egO(d){if(d instanceof A.cl)return C.h.an(d.a,1000)/6e4
if(d instanceof A.w)return A.cV(d)*60+A.dt(d)
return null},
b_1(d){if(d==null)return null
if(typeof d=="string")return C.i.M(d)
if(typeof d=="number"&&d===C.f.e7(d))return C.h.j(C.f.v(d))
if(d instanceof A.w)return d.dQ()
return C.i.M(J.e0(d))},
dme(d){var w,v
if(typeof d=="number")return d
if(typeof d=="string"){w=C.i.M(d)
v=A.aj(w,",",".")
if(v.length===0)return null
return A.dxw(v)}return null},
dFZ(d){var w
if(d==null)return null
if(d instanceof A.w)return B.dSP(d)
if(typeof d=="string"){w=A.lQ(C.i.M(d))
return w==null?null:B.dSP(w)}return null},
dSP(d){return""+A.A(d)+"-"+C.i.D(C.h.j(A.F(d)),2,"0")+"-"+C.i.D(C.h.j(A.M(d)),2,"0")},
ejP(d){var w
if(d instanceof A.w)return d.dQ()
if(typeof d=="string"){w=A.lQ(C.i.M(d))
return w==null?null:w.dQ()}return null},
ejp(d){var w=B.b_1(d)
if(w==null)return null
return C.i.M(C.i.jw(w,$.e_0(),""))},
eiU(d){var w,v,u=B.b_1(d)
if(u==null)return null
w=$.dZY().i1(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
eiT(d){var w,v,u=B.b_1(d)
if(u==null)return null
w=$.dZX().i1(u)
if(w==null)return null
v=w.b[1]
v.toString
return"ST"+C.i.D(v,3,"0")},
eiN(d){var w,v,u,t=d==null?null:J.e0(d)
if(t==null)t=""
w=C.i.M(t.toLowerCase())
for(v=0;v<23;++v){t="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7"[v]
u="aaaaaeeeeiiiiooooouuuuc"[v]
w=A.aj(w,t,u)}return w},
bgY:function bgY(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bgZ:function bgZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bh_:function bh_(d,e,f){this.a=d
this.b=e
this.c=f},
bgU:function bgU(d,e,f){this.a=d
this.b=e
this.c=f},
bgV:function bgV(d){this.a=d},
bgW:function bgW(d){this.a=d},
bgX:function bgX(d){this.a=d},
bgL:function bgL(d,e){this.a=d
this.b=e},
bgM:function bgM(d,e,f){this.a=d
this.b=e
this.c=f},
bgN:function bgN(d,e){this.a=d
this.b=e},
bh0:function bh0(d){this.a=d},
bh1:function bh1(d){this.a=d},
bgR:function bgR(){},
bgS:function bgS(){},
bgO:function bgO(d,e){this.a=d
this.b=e},
bgT:function bgT(d){this.a=d},
au5:function au5(d,e){this.b=d
this.c=e},
vR:function vR(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dqD:function dqD(d,e){this.a=d
this.b=e},
dqE:function dqE(d){this.a=d},
dnW:function dnW(d){this.a=d},
dnY:function dnY(d){this.a=d},
dnX:function dnX(d){this.a=d},
dGo(){var w=0,v=A.l(x.E),u,t,s,r
var $async$dGo=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=b.G
r=s.document.createElement("input")
r.type="file"
r.multiple=!0
r.webkitdirectory=!0
s.document.body.appendChild(r)
s=new A.br($.bC,x.g)
t=new A.cn(s,x.U)
new A.Gw(r,"change",!1,x.a).gL(0).dg(new B.duL(r,t),x.H)
r.addEventListener("cancel",A.iq(new B.duM(r,t)))
r.click()
u=s
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dGo,v)},
duL:function duL(d,e){this.a=d
this.b=e},
duM:function duM(d,e){this.a=d
this.b=e},
b9C(d){var w=0,v=A.l(x.H),u,t,s
var $async$b9C=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(d==null){w=1
break}t=$.S().b
t===$&&A.c()
s=x.z
w=3
return A.e(t.aC("edificio_top_seccao_gravar",A.V(["p_num_loja",d],x.N,s),s),$async$b9C)
case 3:case 1:return A.j(u,v)}})
return A.k($async$b9C,v)},
Rb(d,e,f){return B.e5d(d,e,f)},
e5d(d,e,f){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$Rb=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:k=D.ckA.h(0,d)
if(k==null){w=1
break}w=3
return A.e(A.P_(k),$async$Rb)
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
m===$&&A.c()
m=m.V("metricas_historico")
q=A.dU(r,o,n)
J.bp(q,"data_referencia",e)
w=10
return A.e(m.dq(0,q),$async$Rb)
case 10:w=1
break
t=2
w=9
break
case 7:t=6
j=s.pop()
if(!(A.T(j) instanceof A.kv))throw j
w=9
break
case 6:w=2
break
case 9:case 5:q=$.S().b
q===$&&A.c()
w=11
return A.e(q.V("metricas_historico").dq(0,r),$async$Rb)
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Rb,v)},
bGB(d){var w=0,v=A.l(x.O),u,t,s,r,q,p
var $async$bGB=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=$.S().b
q===$&&A.c()
t=x.z
p=x.j
w=3
return A.e(q.aC("sscc_gerar_acertos",A.V(["p_num_loja",d],x.N,t),t),$async$bGB)
case 3:s=p.a(f)
q=J.G(s)
if(q.ga4(s)){u=D.cuW
w=1
break}r=x.P.a(q.gL(s))
q=J.G(r)
t=A.a3(q.h(r,"aplicados"))
t=t==null?null:C.f.v(t)
if(t==null)t=0
q=A.a3(q.h(r,"propostos"))
q=q==null?null:C.f.v(q)
u=new A.afn(t,q==null?0:q)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$bGB,v)}},D,E,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[7]
E=c[6]
F=c[8]
B.Ea.prototype={
W(){return new B.acX(C.p6)}}
B.acX.prototype={
a3(){this.ad()
this.Ow()},
Ow(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Ow=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n={}
w=7
return A.e(A.a4T(),$async$Ow)
case 7:q=e
if(q==null){w=1
break}w=8
return A.e(A.u2(),$async$Ow)
case 8:p=e
if(r.c==null){w=1
break}n.a=null
for(m=J.O(p);m.p();){o=m.gt(m)
if(o.b===q.r){n.a=o.a
break}}r.m(new B.co9(n,r,q,p))
r.HW()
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
return A.k($async$Ow,v)},
HW(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$HW=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.m(new B.co6(r))
t=4
w=7
return A.e(A.b_M(r.e),$async$HW)
case 7:q=e
if(r.c==null){w=1
break}r.m(new B.co7(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.T(n)
if(r.c==null){w=1
break}r.m(new B.co8(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HW,v)},
Iq(){var w=0,v=A.l(x.H),u=this,t,s
var $async$Iq=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=2
return A.e(A.aE(null,null,!0,null,new B.coi(),s,null,!0,x.N),$async$Iq)
case 2:t=e
w=t==="ficheiros"?3:5
break
case 3:w=6
return A.e(u.Ql(),$async$Iq)
case 6:w=4
break
case 5:w=t==="pasta"?7:8
break
case 7:w=9
return A.e(u.Qk(),$async$Iq)
case 9:case 8:case 4:return A.j(null,v)}})
return A.k($async$Iq,v)},
Ql(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Ql=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=A.a([C.iP],x.F)
w=3
return A.e($.dHx().G7(s,null,null),$async$Ql)
case 3:r=e
if(J.bd(r)){w=1
break}w=4
return A.e(t.Qj(r),$async$Ql)
case 4:case 1:return A.j(u,v)}})
return A.k($async$Ql,v)},
Qk(){var w=0,v=A.l(x.H),u,t=this,s
var $async$Qk=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=3
return A.e(B.dGo(),$async$Qk)
case 3:s=e
if(J.bd(s)){w=1
break}w=4
return A.e(t.Qj(s),$async$Qk)
case 4:case 1:return A.j(u,v)}})
return A.k($async$Qk,v)},
Qj(d){return this.brR(d)},
brR(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Qj=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.m(new B.col(r,d))
t=4
o=r.e
n=r.f
m=r.d?r.gbhV():null
w=7
return A.e(B.vx(d,n,o,new B.com(r),new B.con(r),m),$async$Qj)
case 7:q=f
if(r.c==null){w=1
break}r.m(new B.coo(r,q))
if(q.b.length!==0)r.HW()
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.T(k)
if(r.c==null){w=1
break}r.m(new B.cop(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Qj,v)},
bhW(d,e){var w,v=null,u={}
u.a=null
w=this.c
w.toString
return A.aE(v,v,!1,v,new B.cof(u,this,e),w,v,!0,x.N)},
F(d){var w=this,v=null,u=A.v(d).ok,t=A.f("Importar v\xe1rios ficheiros",v,v,v,v,v,u.w,v,v,v),s=w.cx,r=w.cy,q=w.w,p=q?v:w.gbi_(),o=q?C.jU:D.b7g,n=x.p
p=A.a([t,C.H,new B.aaE(s,r,w.gb9p(),v),C.H,A.fC(o,A.f(q?"A importar\u2026":"Escolher ficheiros ou pasta",v,v,v,v,v,v,v,v,v),p)],n)
if(w.w&&w.x.length!==0)C.e.u(p,A.a([C.L,A.f(w.x,v,v,v,v,v,u.Q,v,v,v),C.aX,A.jU(v,v,v,6,w.y)],n))
if(!w.w&&w.as!=null){u=w.as
u.toString
t=w.at
t.toString
C.e.u(p,A.a([C.H,new B.anP(u,t,v)],n))}return A.bn(new A.dC(F.W4,A.c7(A.D(A.a([A.D(p,C.J,C.j,C.l,0,C.t)],n),C.J,C.j,C.F,0,C.t),v,C.bz,v,v,C.ao),v),v,v)}}
B.aaE.prototype={
W(){return new B.aIY()}}
B.aIY.prototype={
F(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.v(d),i=l.a,h=i.c,g=h==null,f=g?k:h.a,e=i.d
i=f==null
if(i)w=D.c8L
else{v=A.a([],x.n)
for(u=0;u<28;++u){t=$.dvm[u]
if(f.ap(0,t.a))v.push(t)}w=v}s=l.d?$.dvm:w
v=j.ax
r=v.RG
if(r==null)r=v.k2
q=A.aK(12)
p=g?"J\xe1 importado hoje":"Uploads hoje: "+h.gn9(0)+" ("+w.length+" de 28 formatos)"
o=j.ok
n=o.z
m=x.p
n=A.a([A.R(A.f(p,k,k,k,k,k,n==null?k:n.bc(C.bE),k,k,k),1)],m)
if(g&&e==null)n.push(C.Tg)
g=A.a([A.I(n,C.r,C.j,C.l,0,k,k),C.L],m)
if(e!=null){i=v.fy
v=A.aI(C.y,i,k,16)
o=o.Q
i=o==null?k:o.Z(i)
g.push(new A.y(C.eR,A.I(A.a([v,C.a_,A.R(A.f("N\xe3o foi poss\xedvel carregar: "+e,k,k,k,k,k,i,k,k,k),1),A.aw(!1,C.TG,k,k,!0,k,k,l.a.e,k,k)],m),C.z,C.j,C.l,0,k,k),k))}else{p=A.a([],m)
if(!i&&s.length===0){o=o.Q
if(o==null)v=k
else{n=v.rx
v=o.Z(n==null?v.k3:n)}p.push(new A.y(C.eZ,A.f("Ainda nada importado hoje.",k,k,k,k,k,v,k,k,k),k))}for(v=s.length,u=0;u<s.length;s.length===v||(0,A.p)(s),++u){t=s[u]
o=i?k:f.h(0,t.a)
p.push(l.brQ(j,t.b,o))}i=l.d
v=A.aI(i?C.oV:D.b5o,k,k,18)
p.push(new A.cH(C.bd,k,k,A.fR(v,A.f(i?"Mostrar s\xf3 os importados hoje":"Mostrar todos os formatos (28)",k,k,k,k,k,k,k,k,k),new B.bX5(l),k),k))
C.e.u(g,p)}return A.aM(k,A.D(g,C.z,C.j,C.l,0,C.t),C.B,k,k,new A.aT(r,k,k,q,k,k,C.ad),k,k,k,k,C.cs,k,k,k)},
brQ(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=f!=null&&J.cA(f),m=d.ax
if(n)w=m.b
else{v=m.rx
w=v==null?m.k3:v}m=n?C.j3:F.a_i
m=A.aI(m,n?w:w.a8(0.5),o,16)
v=d.ok.Q
u=v==null
if(u)t=o
else t=v.Z(n?o:w)
s=x.p
t=A.a([m,C.a_,A.R(A.f(e,o,o,o,o,o,t,o,o,o),1)],s)
if(n){m=A.a([],x.s)
r=J.G(f)
if(r.gA(f)>3)m.push(""+r.gA(f)+"\xd7")
r=r.lX(f,r.gA(f)>3?r.gA(f)-3:0)
q=r.$ti
r=new A.bz(r,r.gA(0),q.i("bz<ay.E>"))
q=q.i("ay.E")
while(r.p()){p=r.d
if(p==null)p=q.a(p)
m.push(C.i.D(C.h.j(A.cV(p)),2,"0")+":"+C.i.D(C.h.j(A.dt(p)),2,"0"))}m=C.e.ah(m," \xb7 ")
C.e.u(t,A.a([C.a_,A.f(m,o,o,o,o,o,u?o:v.Z(w),C.jl,o,o)],s))}return new A.y(C.kn,A.I(t,C.r,C.j,C.l,0,o,o),o)}}
B.anP.prototype={
F(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.v(d),k=this.c,j=k.length,i=this.d,h=i.length,g=new A.a8(k,B.en2(),A.a1(k).i("a8<1>")).gA(0),f=l.ax,e=f.RG
if(e==null)e=f.k2
w=A.aK(12)
v=k.length
u=i.length
u=u===0?"":", "+u+" com erro"
t=g===0?"":", "+g+" com aviso"
s=l.ok
r=s.z
r=r==null?m:r.bc(C.bE)
q=x.p
r=A.a([A.f(""+v+" de "+(j+h)+" importado(s) com sucesso"+u+t+".",m,m,m,m,m,r,m,m,m),C.L],q)
for(j=k.length,h=f.b,s=s.Q,p=0;p<k.length;k.length===j||(0,A.p)(k),++p){o=k[p]
r.push(B.dJX(o)?this.bud(l,o):new A.y(C.kn,A.I(A.a([A.aI(C.j3,h,m,18),C.a_,new A.bq(1,C.ak,A.f(o,m,m,m,m,m,s,m,m,m),m)],q),C.z,C.j,C.l,0,m,m),m))}for(k=i.length,f=f.fy,p=0;p<i.length;i.length===k||(0,A.p)(i),++p){n=i[p]
r.push(new A.y(C.kn,A.I(A.a([A.aI(D.b51,f,m,18),C.a_,new A.bq(1,C.ak,A.f(n,m,m,m,m,m,s,m,m,m),m)],q),C.z,C.j,C.l,0,m,m),m))}return A.aM(m,A.D(r,C.z,C.j,C.l,0,C.t),C.B,m,m,new A.aT(e,m,m,w,m,m,C.ad),m,m,m,m,C.cs,m,m,m)},
bud(d,e){var w,v,u,t,s=null,r=e.split("\n"),q=A.a([],x.R)
for(w=0;w<r.length;++w){if(w===0){v=r[w]
u=v}else{v=r[w]
u="\n"+v
t=u
u=v
v=t}u=C.i.bg(u,"Aviso")?D.cGw:s
q.push(new A.ib(v,s,s,C.ck,s,s,s,s,s,s,u))}return new A.y(C.kn,A.I(A.a([D.b82,C.a_,A.R(A.a8o(A.eS(q,s,s,s,s,s,s,s,s,d.ok.Q,s),s,s),1)],x.p),C.z,C.j,C.l,0,s,s),s)}}
B.au5.prototype={}
B.vR.prototype={}
var z=a.updateTypes(["an<~>()","an<d?>(vR,d)","u(d)","an<z<vR>>(f2)"])
B.co9.prototype={
$0(){var w=this,v=w.b,u=w.c
v.d=A.a0(u.e)===C.w
v.e=u.r
v.r=w.d
v.f=w.a.a},
$S:0}
B.co6.prototype={
$0(){return this.a.cy=null},
$S:0}
B.co7.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.co8.prototype={
$0(){return this.a.cy=A.ap(this.b)},
$S:0}
B.coi.prototype={
$1(d){return A.LR(A.a([A.bET(D.cKQ,new B.cog(d)),A.bET(D.cLE,new B.coh(d))],x.p),D.cKB)},
$S:132}
B.cog.prototype={
$0(){return A.U(this.a,!1).U("ficheiros")},
$S:0}
B.coh.prototype={
$0(){return A.U(this.a,!1).U("pasta")},
$S:0}
B.col.prototype={
$0(){var w=this.a
w.w=!0
w.x=""
w.y=null
w.z=0
w.Q=J.at(this.b)
w.at=w.as=null},
$S:0}
B.con.prototype={
$3(d,e,f){var w=this.a
if(w.c==null)return
w.m(new B.coj(w,d,e,f))},
$S:2066}
B.coj.prototype={
$0(){var w,v=this,u=v.a,t=u.z=v.b,s=u.Q=v.c
u.y=t===0?null:t/s
w=v.d
u.x=w.length===0?"Conclu\xeddo.":'A importar "'+w+'" ('+(t+1)+"/"+s+")\u2026"},
$S:0}
B.com.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.m(new B.cok(w,d))},
$S:117}
B.cok.prototype={
$0(){var w=this.a
w.y=(w.z+this.b)/w.Q},
$S:0}
B.coo.prototype={
$0(){var w,v=this.a
v.w=!1
w=this.b
v.as=w.b
v.at=w.c},
$S:0}
B.cop.prototype={
$0(){var w=this.a
w.w=!1
w.as=C.x
w.at=A.a(["Erro ao importar: "+A.ap(this.b)],x.s)},
$S:0}
B.cof.prototype={
$1(d){return new A.dF(new B.coe(this.a,this.b,this.c),null)},
$S:13}
B.coe.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.v(d).ok.Q
if(o==null)o=p
else{w=A.v(d).ax
v=w.rx
o=o.Z(v==null?w.k3:v)}o=A.f(this.c,p,p,p,p,p,o,p,p,p)
w=this.a
v=w.a
u=A.a([],x.I)
for(t=J.O(this.b.r),s=x.r;t.p();){r=t.gt(t)
q=r.b
u.push(new A.b4(q,A.f(q+" \u2014 "+r.a,p,p,p,p,p,p,p,p,p),C.af,p,s))}t=x.p
u=A.D(A.a([o,C.H,new A.N(p,44,new A.bR(v,p,u,new B.cob(w,e),C.AZ,p,!0,p,x.B),p)],t),C.z,C.j,C.F,0,C.t)
v=A.aw(!1,D.cPA,p,p,!0,p,p,new B.coc(d),p,p)
return A.aP(A.a([v,A.aY(C.m6,w.a==null?p:new B.cod(w,d),p)],t),p,p,u,p,p,p,D.cJT)},
$S:14}
B.cob.prototype={
$1(d){return this.b.$1(new B.coa(this.a,d))},
$S:5}
B.coa.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.coc.prototype={
$0(){return A.U(this.a,!1).b6()},
$S:0}
B.cod.prototype={
$0(){return A.U(this.b,!1).U(this.a.a)},
$S:0}
B.bX5.prototype={
$0(){var w=this.a
return w.m(new B.bX4(w))},
$S:0}
B.bX4.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.b6i.prototype={
$1(d){return C.i.bg(d,"Aviso")},
$S:10}
B.dyo.prototype={
$2(d,e){var w=A.n(J.q(d,"num_loja"))
return this.a.c4(0,w+"|"+e,new B.dyp(w,e))},
$S:2067}
B.dyp.prototype={
$0(){return A.V(["num_loja",this.a,"dia",this.b,"entradas_sscc",0,"entradas_unidades",0,"saidas_sscc",0,"saidas_unidades",0],x.N,x.z)},
$S:264}
B.dyl.prototype={
$0(){return A.aC(x.N)},
$S:308}
B.dym.prototype={
$0(){return A.aC(x.N)},
$S:308}
B.dyn.prototype={
$2(d,e){return C.i.ak(A.n(J.q(d,"dia")),A.n(J.q(e,"dia")))},
$S:638}
B.bgY.prototype={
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
return A.e(B.tI(e,new B.bgZ(p,o,f,m),D.qQ,3,n),$async$$0)
case 8:w=6
break
case 7:w=9
return A.e(B.tI(e,new B.bh_(p,o,f),D.qQ,3,n),$async$$0)
case 9:case 6:d=s.b+f.length
s.b=d
if(!j)q.$2(d,r)
w=3
break
case 4:case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:1}
B.bgZ.prototype={
$0(){var w=this
return w.a.V(w.b).uz(w.c,w.d)},
$S:191}
B.bh_.prototype={
$0(){return this.a.V(this.b).dq(0,this.c)},
$S:191}
B.bgU.prototype={
$0(){return B.Rb(this.a,this.c.z,this.b)},
$S:1}
B.bgV.prototype={
$0(){var w,v=$.S().b
v===$&&A.c()
w=x.z
return v.aC("relex_stock_seccao_gravar",A.V(["p_num_loja",this.a],x.N,w),w)},
$S:191}
B.bgW.prototype={
$0(){return B.Rb("edificios",null,this.a)},
$S:1}
B.bgX.prototype={
$0(){return B.b9C(this.a)},
$S:1}
B.bgL.prototype={
$0(){var w=$.S().b
w===$&&A.c()
return w.V(this.a.c).dV(0).Y("num_loja",this.b)},
$S:191}
B.bgM.prototype={
$0(){var w=$.S().b
w===$&&A.c()
w=w.V(this.a.c).dV(0).Y("num_loja",this.b)
return A.di(w.ca(w.cb("morada","like."+(this.c+"-%"))),w.$ti.c)},
$S:191}
B.bgN.prototype={
$0(){var w=$.S().b
w===$&&A.c()
return w.V(this.a.c).dV(0).Y("num_loja",this.b)},
$S:191}
B.bh0.prototype={
$1(d){return A.Z(J.q(d,this.a))},
$S:462}
B.bh1.prototype={
$1(d){return d!==this.a},
$S:10}
B.bgR.prototype={
$1(d){return A.n(J.q(d,"dia"))},
$S:42}
B.bgS.prototype={
$2(d,e){return C.i.ak(d,e)<0?d:e},
$S:268}
B.bgO.prototype={
$0(){var w=J.q(this.a,"periodo_fim"),v=A.n(w==null?"":w)
return v.length!==0&&C.i.ak(v,this.b)<0?v:this.b},
$S:52}
B.bgT.prototype={
$2(d,e){var w=e===0?1:d/e
return this.a.$1(w)},
$S:374}
B.dqD.prototype={
$1(d){var w
if(!C.e.l(this.a.y,d)){w=this.b.h(0,d)
w=J.e0(w==null?"":w).length===0}else w=!1
return w},
$S:10}
B.dqE.prototype={
$1(d){var w=this.a.h(0,d)
return A.n(w==null?"":w)},
$S:25}
B.dnW.prototype={
$1(d){return C.e.eS(d,new B.dnY(this.a))},
$S:472}
B.dnY.prototype={
$1(d){return C.e.b7(this.a,new B.dnX(d))},
$S:10}
B.dnX.prototype={
$1(d){return C.i.l(d,this.a)},
$S:10}
B.duL.prototype={
$1(d){var w,v,u,t,s,r,q,p=this.a,o=p.files,n=A.a([],x.S)
if(o!=null)for(w=b.G,v=0;v<o.length;++v){u=o.item(v)
if(u==null)continue
if(!C.i.hj(u.name.toLowerCase(),".xlsx"))continue
t=w.URL.createObjectURL(u)
s=u.name
r=u.type
q=u.size
n.push(A.yZ(t,new A.w(A.mZ(u.lastModified,0),0,!1),q,r,s))}p.remove()
p=this.b
if((p.a.a&30)===0)p.ft(0,n)},
$S:49}
B.duM.prototype={
$1(d){var w
this.a.remove()
w=this.b
if((w.a.a&30)===0)w.ft(0,D.c8M)},
$S:49};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_2u
w(B,"en2","dJX",2)
var t
v(t=B.acX.prototype,"gb9p","HW",0)
v(t,"gbi_","Iq",0)
u(t,"gbhV","bhW",1)
w(B,"en5","dqB",3)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.aa,[B.Ea,B.aaE])
w(A.ab,[B.acX,B.aIY])
w(A.Ic,[B.co9,B.co6,B.co7,B.co8,B.cog,B.coh,B.col,B.coj,B.cok,B.coo,B.cop,B.coa,B.coc,B.cod,B.bX5,B.bX4,B.dyp,B.dyl,B.dym,B.bgY,B.bgZ,B.bh_,B.bgU,B.bgV,B.bgW,B.bgX,B.bgL,B.bgM,B.bgN,B.bgO])
w(A.tk,[B.coi,B.con,B.com,B.cof,B.cob,B.b6i,B.bh0,B.bh1,B.bgR,B.dqD,B.dqE,B.dnW,B.dnY,B.dnX,B.duL,B.duM])
w(A.Q_,[B.coe,B.dyo,B.dyn,B.bgS,B.bgT])
v(B.anP,A.av)
w(A.ai,[B.au5,B.vR])})()
A.aXa(b.typeUniverse,JSON.parse('{"aaE":{"aa":[],"o":[]},"Ea":{"aa":[],"o":[]},"acX":{"ab":["Ea"]},"aIY":{"ab":["aaE"]},"anP":{"av":[],"o":[]}}'))
var y={c:'N\xe3o foi poss\xedvel identificar a loja deste ficheiro (rodap\xe9 "Filtros aplicados" em falta) \u2014 exporta-o de novo.'}
var x=(function rtii(){var w=A.ax
return{r:w("b4<d>"),x:w("an<~>"),D:w("au5"),I:w("C<b4<d>>"),n:w("C<hM>"),R:w("C<kZ>"),G:w("C<z<a2<d,@>>>"),t:w("C<a2<d,@>>"),i:w("C<vR>"),s:w("C<d>"),p:w("C<o>"),S:w("C<kz>"),F:w("C<rF>"),J:w("z<a2<d,@>>"),e:w("z<vR>"),E:w("z<kz>"),j:w("z<@>"),P:w("a2<d,@>"),M:w("a6<a2<d,@>,d>"),K:w("ai"),m:w("vR"),O:w("+aplicados,propostos(b,b)"),B:w("bR<d>"),C:w("bu<d>"),N:w("d"),L:w("f2"),y:w("dy<d>"),U:w("cn<z<kz>>"),a:w("Gw<b9>"),g:w("br<z<kz>>"),v:w("u"),z:w("@"),X:w("ai?"),T:w("d?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.qQ=new A.cl(3e6)
D.MV=new A.cl(5e6)
D.aW9=new A.cl(8e4)
D.b51=new A.as(57911,"MaterialIcons",!1)
D.b5o=new A.as(58244,"MaterialIcons",!0)
D.b7g=new A.aX(C.a_1,null,null,null,null)
D.b82=new A.aX(C.AO,18,C.hE,null,null)
D.bbx=new E.oG("N\xe3o foi poss\xedvel identificar a loja deste ficheiro \u2014 exporta-o de novo.")
D.bby=new E.oG("Formato n\xe3o reconhecido. Este ficheiro n\xe3o corresponde a nenhum formato conhecido. Verifica se \xe9 o ficheiro certo.")
D.bbz=new E.oG("O ficheiro n\xe3o tem linhas de dados.")
D.bbB=new E.oG("O ficheiro n\xe3o tem linhas reconhec\xedveis para este formato \u2014 exporta-o de novo.")
D.bbC=new E.oG("O ficheiro n\xe3o tem folhas de c\xe1lculo.")
D.bbD=new E.oG("O nome do ficheiro tem de come\xe7ar pela data do export (AAAAMMDD), por exemplo 20261214_VENDAS.xlsx: \xe9 dela que se sabe at\xe9 que dia h\xe1 vendas.")
D.bbE=new E.oG("N\xe3o foram encontradas linhas de dados v\xe1lidas.")
D.a0W=new E.oG(y.c)
D.c8L=w([],x.n)
D.c8M=w([],x.S)
D.c9h=w(["Aviso: ficheiro sem movimentos \u2014 nada a importar."],x.s)
D.clL={relex:0,opcom:1,reserva:2,promessa:3,preparar:4,localizacao_oc:5,edificios:6}
D.ckA=new A.ar(D.clL,["vw_param_resumo","vw_opcom_resumo","vw_reserva_resumo","vw_promessa_resumo","vw_preparar_resumo","vw_localizacao_oc_resumo","vw_edificio_resumo"],A.ax("ar<d,d>"))
D.cuW=new A.afn(0,0)
D.cmB={ADJ_DEPART_CUSTOMER_ORDER:0,ADJ_DEPART_MANUFACTURER_RECALL:1,ADJ_STORE_TRANSFER:2,ADJ_WHD_STORE:3,ADJ_WHD_CHA:4}
D.cBD=new A.eJ(D.cmB,5,A.ax("eJ<d>"))
D.cGw=new A.al(!0,C.hE,null,null,null,null,null,C.bE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cJT=new A.L("De que loja \xe9 este ficheiro?",null,null,null,null,null,null,null,null,null,null)
D.cKB=new A.L("Importar v\xe1rios ficheiros",null,null,null,null,null,null,null,null,null,null)
D.cKQ=new A.L("Ficheiros individuais",null,null,null,null,null,null,null,null,null,null)
D.cLE=new A.L("Pasta inteira",null,null,null,null,null,null,null,null,null,null)
D.cPA=new A.L("Ignorar ficheiro",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"esw","dWZ",()=>A.bm("^(\\d{4})(\\d{2})(\\d{2})",!0,!1,!1))
w($,"esx","dX_",()=>A.bm("sem(\\d{1,2})",!1,!1,!1))
w($,"exV","dIq",()=>A.bm("storeName2\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"exW","e__",()=>A.bm("Store\\s+\xe9\\s+(.+?)\\s*\\((\\d+)\\)",!0,!1,!1))
w($,"exT","dIo",()=>A.bm("magasin\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+)",!0,!1,!1))
w($,"exU","dIp",()=>A.bm("lojaFinal\\s+\xe9\\s+(\\d+)\\s*-\\s*(.+?)(?:\\n|$)",!0,!1,!1))
w($,"exS","dZZ",()=>A.bm("Date\\s+\xe9\\s+em\\s+ou\\s+posterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4})(?:\\s+e\\s+\xe9\\s+anterior\\s+a\\s+(\\d{2})-(\\d{2})-(\\d{4}))?",!0,!1,!1))
w($,"exX","e_0",()=>A.bm("\\s*-\\s*$",!0,!1,!1))
w($,"exR","dZY",()=>A.bm("\\((\\d+)\\)\\s*$",!0,!1,!1))
w($,"exQ","dZX",()=>A.bm("^(\\d+)\\s*-",!0,!1,!1))})()};
(a=>{a["Y+T4BChbDbXnwquiBcYHWi++eO4="]=a.current})($__dart_deferred_initializers__);