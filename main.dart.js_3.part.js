((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eiP(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="xl/_rels/workbook.xml.rels",a1="xl/sharedStrings.xml",a2="xl/worksheets/",a3=new A.MS().Ue(a9),a4=y.N,a5=y.H,a6=A.w(a4,a5),a7=A.bo('xmlns:(\\w+)="http://schemas\\.openxmlformats\\.org/spreadsheetml/2006/main"',!0,!1,!1),a8=A.w(a4,a4)
for(x=a3.a,w=y.j,v=new A.pl(x,w),u=w.i("bt<bj.E>"),v=new A.bt(v,v.gA(0),u),t=y.F,s=w.i("bj.E");v.n();){r=v.d
if(r==null)r=s.a(r)
q={}
if(r.a!==a0)continue
p=r.ax
if((p instanceof A.pp?r.ax=p.gjA(0):p)==null)r.mi()
r=a5.a(r.ax)
o=new A.t2(!1).v0(r,0,null,!0)
q.a=1
for(r=A.bo('Id="([^"]+)"',!0,!1,!1).Ep(0,o),r=new A.MW(r.a,r.b,r.c);r.n();){n=r.d
p=(n==null?t.a(n):n).b[1]
p.toString
m=A.bo("^rId\\d+$",!0,!1,!1)
if(m.b.test(p))continue
a8.c5(0,p,new B.dqc(q))}}for(x=new A.pl(x,w),u=new A.bt(x,x.gA(0),u),x=a8.$ti.i("hS<1,2>"),l=!1;u.n();){w=u.d
if(w==null)w=s.a(w)
if(!w.r)continue
v=w.ax
if((v instanceof A.pp?w.ax=v.gjA(0):v)==null)w.mi()
k=a5.a(w.ax)
v=J.G(k)
if(v.gA(k)>=3&&v.h(k,0)===239&&v.h(k,1)===187&&v.h(k,2)===191)k=v.jj(k,3)
v=w.a
if(v===a1)l=!0
if(C.i.h6(v,".xml")||C.i.h6(v,".rels")){o=new A.t2(!1).v0(k,0,null,!0)
j=a7.hP(o)
if(j!=null){v=j.b[1]
v.toString
t=A.as(o,"<"+v+":","<")
t=A.as(t,"</"+v+":","</")
o=A.as(t,"xmlns:"+v+"=","xmlns=")}if(C.i.h6(w.a,".rels")){o=A.as(o,'Target="/xl/','Target="')
if(w.a===a0)v=!A.ii(o,"relationships/sharedStrings",0)
else v=!1
if(v)o=A.dGX(o,"</Relationships>",'<Relationship Id="rIdSharedStringsGerado" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml" /></Relationships>',0)}if(C.i.bg(w.a,a2)){v=A.bo("<mergeCells\\b[^>]*>.*?</mergeCells>",!0,!0,!1)
o=A.as(o,v,"")
v=A.bo("<f\\b[^>]*/>|<f\\b[^>]*>.*?</f>",!0,!0,!1)
o=B.egf(A.as(o,v,""))}for(v=new A.hS(a8,a8.r,a8.e,x);v.n();){i=v.d
t=i.a
r=i.b
p=A.as(o,'Id="'+t+'"','Id="'+r+'"')
o=A.as(p,'r:id="'+t+'"','r:id="'+r+'"')}k=C.cm.bt(o)}a6.k(0,w.a,k)}if(!l)a6.k(0,a1,C.cm.bt('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="0" uniqueCount="0"/>'))
else{h=a6.h(0,a1)
if(h!=null){g=B.egC(h)
a6.k(0,a1,g.a)
a5=g.b
if(a5!=null){x=a6.$ti.i("bd<1>")
x=A.J(new A.bd(a6,x),x.i("E.E"))
w=x.length
f=0
for(;f<x.length;x.length===w||(0,A.p)(x),++f){e=x[f]
if(!C.i.bg(e,a2))continue
v=a6.h(0,e)
v.toString
a6.k(0,e,B.ejb(v,a5))}}}}d=new A.Dp(A.a([],y.L),A.w(a4,y.S))
for(a4=new A.b_(a6,a6.$ti.i("b_<1,2>")).gT(0);a4.n();){i=a4.d
a5=i.a
x=i.b
w=J.au(x)
v=new A.jV(a5,w,C.h.al(Date.now(),1000),0)
v.Cg(a5,w,x,0)
d.xy(0,v)}a4=A.bM2().k5(d)
a4.toString
return new Uint8Array(A.c6(a4))},
egC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=null
try{f=A.MQ(C.bn.cV(0,d))}catch(x){return new B.aic(d,g)}w=A.dZ(new A.eq(f),"si",g)
v=A.J(w,w.$ti.i("E.E"))
u=new B.dnp()
w=y.S
t=A.w(y.N,w)
s=A.c8(v.length,0,!1,w)
r=A.a([],y.y)
for(q=!1,p=0;p<v.length;++p){o=u.$1(v[p])
n=t.h(0,o)
if(n!=null){s[p]=n
q=!0}else{m=r.length
t.k(0,o,m)
r.push(v[p])
s[p]=m}}if(!q)return new B.aic(d,g)
w=A.cf("sst",g)
l=A.a([A.dV(A.cf("xmlns",g),"http://schemas.openxmlformats.org/spreadsheetml/2006/main",C.aY),A.dV(A.cf("count",g),""+r.length,C.aY),A.dV(A.cf("uniqueCount",g),""+r.length,C.aY)],y.f)
k=y.m
j=A.a([],k)
for(i=r.length,h=0;h<r.length;r.length===i||(0,A.p)(r),++h)j.push(r[h].mh())
return new B.aic(C.cm.bt(A.dE8(A.a([A.er(w,l,j,!0)],k)).Mt()),s)},
ejb(d,e){return C.cm.bt(A.HF(C.bn.cV(0,d),A.bo('(<c\\b[^>]*\\bt="s"[^>]*>\\s*<v>)(\\d+)(</v>)',!0,!1,!1),new B.dqw(e),null))},
egf(d){var x={}
x.a=x.b=x.c=0
return A.HF(d,$.dZT(),new B.dn7(x),null)},
eih(d){var x,w
for(x="";d>0;){w=d-1
x=A.iE(65+C.h.a3(w,26))+x
d=C.h.al(w,26)}return x},
dSj(d){var x,w,v=B.ejd(B.ejE(d))
try{x=A.n6(v)
return x}catch(w){try{x=A.n6(B.eiP(v))
return x}catch(w){throw A.t(D.bch)}}},
ejE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d.length<4194304)return d
x=null
try{x=new A.MS().Ue(d)}catch(w){return d}v=new A.Dp(A.a([],y.L),A.w(y.N,y.S))
for(u=y.j,t=new A.pl(x.a,u),t=new A.bt(t,t.gA(0),u.i("bt<bj.E>")),s=y.p,r=y.H,u=u.i("bj.E"),q=!1;t.n();){p=t.d
if(p==null)p=u.a(p)
if(!p.r)continue
o=p.ax
if((o instanceof A.pp?p.ax=o.gjA(0):o)==null)p.mi()
n=r.a(p.ax)
m=s.b(n)?n:new Uint8Array(A.c6(n))
o=p.a
if(C.i.bg(o,"xl/worksheets/")&&C.i.h6(o,".xml")&&m.length>4194304){l=B.ehc(m)
if(l!=null){p=p.a
o=l.length
k=new A.jV(p,o,C.h.al(Date.now(),1000),0)
k.Cg(p,o,l,0)
v.xy(0,k)
q=!0
continue}}p=p.a
o=m.length
k=new A.jV(p,o,C.h.al(Date.now(),1000),0)
k.Cg(p,o,m,0)
v.xy(0,k)}if(!q)return d
u=A.bM2().k5(v)
u.toString
return new Uint8Array(A.c6(u))},
dSX(d,e,f){var x,w,v,u=e[0],t=e.length,s=d.length-t
for(x=f;x<=s;++x){if(d[x]!==u)continue
v=1
for(;;){if(!(v<t)){w=!0
break}if(d[x+v]!==e[v]){w=!1
break}++v}if(w)return x}return-1},
ehc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.length,i=C.bn.KX(0,C.a_.e4(d,0,j<6000?j:6000),!0)
if(!C.i.l(i,"Event_description")||!C.i.l(i,"SSCC anterior"))return k
if(C.i.l(i,' r="A1"'))return k
x=A.bo("<(?:(\\w+):)?row[\\s/>]",!0,!1,!1).hP(i)
if(x==null)return k
j=x.b[1]
w=j==null?"":A.n(j)+":"
j="<"+w
v=C.cm.bt(j+"row")
u=C.cm.bt("</"+w+"row>")
t=j+"c"
s=new A.bWr(A.a([],y.a))
for(j=u.length,r=v.length,q=0;;q=n){p=B.dSX(d,v,q)
if(p<0)break
o=C.a_.ja(d,62,p+r)
if(o<0)return k
if(d[o-1]===47)n=o+1
else{m=B.dSX(d,u,o)
if(m<0)return k
n=m+j}s.H(0,A.ww(d,q,p))
l=A.ww(d,p,n)
if(B.eij(l,t))s.H(0,l)}s.H(0,A.ww(d,q,k))
return s.c2j()},
eij(d,e){var x,w,v,u=C.bn.KX(0,d,!0)
for(x=-1,w=0;w<5;++w){x=C.i.ja(u,e,x+1)
if(x<0)return!0}v=C.i.ja(u,">",x)
if(v<0)return!0
return u.charCodeAt(v-1)!==47},
ejd(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
try{j=new A.MS().Ue(d)}catch(x){return d}w=A.bo("<f\\b[^>]*>.*?</f>|<f\\b[^>]*/>",!0,!0,!1)
v=new A.Dp(A.a([],y.L),A.w(y.N,y.S))
for(u=y.j,t=new A.pl(j.a,u),t=new A.bt(t,t.gA(0),u.i("bt<bj.E>")),s=y.H,u=u.i("bj.E"),r=!1;t.n();){q=t.d
if(q==null)q=u.a(q)
if(!q.r)continue
p=q.a
if(C.i.bg(p,"xl/worksheets/")&&C.i.h6(p,".xml")){p=q.ax
if((p instanceof A.pp?q.ax=p.gjA(0):p)==null)q.mi()
p=s.a(q.ax)
o=new A.t2(!1).v0(p,0,null,!0)
n=A.as(o,w,"")
if(n!==o)r=!0
m=C.cm.bt(n)
q=q.a
p=m.length
l=new A.jV(q,p,C.h.al(Date.now(),1000),0)
l.Cg(q,p,m,0)
v.xy(0,l)}else{p=q.ax
if((p instanceof A.pp?q.ax=p.gjA(0):p)==null)q.mi()
k=s.a(q.ax)
q=q.a
p=J.au(k)
l=new A.jV(q,p,C.h.al(Date.now(),1000),0)
l.Cg(q,p,k,0)
v.xy(0,l)}}if(!r)return d
u=A.bM2().k5(v)
u.toString
return new Uint8Array(A.c6(u))},
oR:function oR(d){this.a=d},
dqc:function dqc(d){this.a=d},
aic:function aic(d,e){this.a=d
this.b=e},
dnp:function dnp(){},
dqw:function dqw(d){this.a=d},
dn7:function dn7(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.oR.prototype={
j(d){return this.a},
$icM:1}
B.aic.prototype={}
var z=a.updateTypes([])
B.dqc.prototype={
$0(){return"rId"+this.a.a++},
$S:51}
B.dnp.prototype={
$1(d){var x,w,v,u,t=new A.eS("")
for(x=A.dZ(new A.eq(d),"t",null),w=J.N(x.a),x=new A.fx(w,x.b,x.$ti.i("fx<1>"));x.n();){v=w.gt(w)
u=A.bLR(v)
if(u!=null&&u.b.gFM()==="rPh")continue
v=A.Gv(v)
t.a+=v}x=t.a
return x.charCodeAt(0)==0?x:x},
$S:2075}
B.dqw.prototype={
$1(d){var x,w=d.oK(2)
w.toString
x=A.dO(w,null)
if(x<0||x>=this.a.length){w=d.oK(0)
w.toString
return w}return A.n(d.oK(1))+this.a[x]+A.n(d.oK(3))},
$S:101}
B.dn7.prototype={
$1(d){var x,w,v,u,t,s=d.oK(1)
s.toString
x=d.oK(2)
x.toString
w=$.dZR().hP(x)
if(s==="row"){s=this.a;++s.c
s.b=0
v=w==null
u=v?null:w.b[2]
t=A.c0(u==null?"":u,null)
s.a=t==null?s.c:t
if(!v){s=d.oK(0)
s.toString
return s}return"<row"+x+' r="'+s.c+'"'+A.n(d.oK(3))+">"}s=this.a
v=++s.b
if(w!=null){s=d.oK(0)
s.toString
return s}return"<c"+x+' r="'+B.eih(v)+s.a+'"'+A.n(d.oK(3))+">"},
$S:101};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aj,[B.oR,B.aic])
w(B.dqc,A.Iu)
x(A.tx,[B.dnp,B.dqw,B.dn7])})()
A.aXx(b.typeUniverse,JSON.parse('{"oR":{"cM":[]}}'))
var y=(function rtii(){var x=A.ay
return{L:x("B<jV>"),a:x("B<eN>"),f:x("B<iY>"),y:x("B<l6>"),m:x("B<h8>"),H:x("A<b>"),F:x("a5I"),N:x("d"),p:x("eN"),j:x("pl<jV>"),S:x("b")}})();(function constants(){D.Wa=new A.aP(0,560,0,1/0)
D.a_l=new A.ar(61267,"MaterialIcons",!1)
D.bch=new B.oR("N\xe3o foi poss\xedvel ler o ficheiro. Confirma que \xe9 um .xlsx v\xe1lido.")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"exZ","dZT",()=>A.bo("<(row|c)\\b((?:[^>\"']|\"[^\"]*\"|'[^']*')*?)(/?)>",!0,!1,!1))
x($,"exX","dZR",()=>A.bo("\\sr\\s*=\\s*([\"'])(.*?)\\1",!0,!1,!1))})()};
(a=>{a["Kg8J4KMYUg66ZECVqEPMwdOjScY="]=a.current})($__dart_deferred_initializers__);