((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eeh(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="xl/_rels/workbook.xml.rels",a1="xl/sharedStrings.xml",a2="xl/worksheets/",a3=new A.ML().TS(a9),a4=y.N,a5=y.H,a6=A.v(a4,a5),a7=A.by('xmlns:(\\w+)="http://schemas\\.openxmlformats\\.org/spreadsheetml/2006/main"',!0,!1,!1),a8=A.v(a4,a4)
for(x=a3.a,w=y.j,v=new A.pf(x,w),u=w.i("bv<bi.E>"),v=new A.bv(v,v.gA(0),u),t=y.F,s=w.i("bi.E");v.p();){r=v.d
if(r==null)r=s.a(r)
q={}
if(r.a!==a0)continue
p=r.ax
if((p instanceof A.pj?r.ax=p.gjA(0):p)==null)r.mg()
r=a5.a(r.ax)
o=new A.rW(!1).uY(r,0,null,!0)
q.a=1
for(r=A.by('Id="([^"]+)"',!0,!1,!1).Ed(0,o),r=new A.MP(r.a,r.b,r.c);r.p();){n=r.d
p=(n==null?t.a(n):n).b[1]
p.toString
m=A.by("^rId\\d+$",!0,!1,!1)
if(m.b.test(p))continue
a8.c4(0,p,new B.dm9(q))}}for(x=new A.pf(x,w),u=new A.bv(x,x.gA(0),u),x=a8.$ti.i("hO<1,2>"),l=!1;u.p();){w=u.d
if(w==null)w=s.a(w)
if(!w.r)continue
v=w.ax
if((v instanceof A.pj?w.ax=v.gjA(0):v)==null)w.mg()
k=a5.a(w.ax)
v=J.G(k)
if(v.gA(k)>=3&&v.h(k,0)===239&&v.h(k,1)===187&&v.h(k,2)===191)k=v.jh(k,3)
v=w.a
if(v===a1)l=!0
if(C.i.h4(v,".xml")||C.i.h4(v,".rels")){o=new A.rW(!1).uY(k,0,null,!0)
j=a7.iN(o)
if(j!=null){v=j.b[1]
v.toString
t=A.ar(o,"<"+v+":","<")
t=A.ar(t,"</"+v+":","</")
o=A.ar(t,"xmlns:"+v+"=","xmlns=")}if(C.i.h4(w.a,".rels")){o=A.ar(o,'Target="/xl/','Target="')
if(w.a===a0)v=!A.j_(o,"relationships/sharedStrings",0)
else v=!1
if(v)o=A.dRT(o,"</Relationships>",'<Relationship Id="rIdSharedStringsGerado" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml" /></Relationships>',0)}if(C.i.bh(w.a,a2)){v=A.by("<mergeCells\\b[^>]*>.*?</mergeCells>",!0,!0,!1)
o=A.ar(o,v,"")
v=A.by("<f\\b[^>]*/>|<f\\b[^>]*>.*?</f>",!0,!0,!1)
o=B.ebK(A.ar(o,v,""))}for(v=new A.hO(a8,a8.r,a8.e,x);v.p();){i=v.d
t=i.a
r=i.b
p=A.ar(o,'Id="'+t+'"','Id="'+r+'"')
o=A.ar(p,'r:id="'+t+'"','r:id="'+r+'"')}k=C.cl.bu(o)}a6.k(0,w.a,k)}if(!l)a6.k(0,a1,C.cl.bu('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="0" uniqueCount="0"/>'))
else{h=a6.h(0,a1)
if(h!=null){g=B.ec5(h)
a6.k(0,a1,g.a)
a5=g.b
if(a5!=null){x=a6.$ti.i("ba<1>")
x=A.J(new A.ba(a6,x),x.i("D.E"))
w=x.length
f=0
for(;f<x.length;x.length===w||(0,A.p)(x),++f){e=x[f]
if(!C.i.bh(e,a2))continue
v=a6.h(0,e)
v.toString
a6.k(0,e,B.eeE(v,a5))}}}}d=new A.Dk(A.a([],y.L),A.v(a4,y.S))
for(a4=new A.b0(a6,a6.$ti.i("b0<1,2>")).gS(0);a4.p();){i=a4.d
a5=i.a
x=i.b
w=J.au(x)
v=new A.jU(a5,w,C.h.al(Date.now(),1000),0)
v.C3(a5,w,x,0)
d.xo(0,v)}a4=A.bKA().k_(d)
a4.toString
return new Uint8Array(A.c8(a4))},
ec5(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=null
try{f=A.MJ(C.bl.cU(0,d))}catch(x){return new B.ahS(d,g)}w=A.dY(new A.eq(f),"si",g)
v=A.J(w,w.$ti.i("D.E"))
u=new B.djp()
w=y.S
t=A.v(y.N,w)
s=A.c7(v.length,0,!1,w)
r=A.a([],y.y)
for(q=!1,p=0;p<v.length;++p){o=u.$1(v[p])
n=t.h(0,o)
if(n!=null){s[p]=n
q=!0}else{m=r.length
t.k(0,o,m)
r.push(v[p])
s[p]=m}}if(!q)return new B.ahS(d,g)
w=A.cf("sst",g)
l=A.a([A.dV(A.cf("xmlns",g),"http://schemas.openxmlformats.org/spreadsheetml/2006/main",C.aV),A.dV(A.cf("count",g),""+r.length,C.aV),A.dV(A.cf("uniqueCount",g),""+r.length,C.aV)],y.f)
k=y.m
j=A.a([],k)
for(i=r.length,h=0;h<r.length;r.length===i||(0,A.p)(r),++h)j.push(r[h].mf())
return new B.ahS(C.cl.bu(A.dzQ(A.a([A.er(w,l,j,!0)],k)).Mh()),s)},
eeE(d,e){return C.cl.bu(A.Hz(C.bl.cU(0,d),A.by('(<c\\b[^>]*\\bt="s"[^>]*>\\s*<v>)(\\d+)(</v>)',!0,!1,!1),new B.dmt(e),null))},
ebK(d){var x={}
x.a=x.b=x.c=0
return A.Hz(d,$.dVs(),new B.dj7(x),null)},
edL(d){var x,w
for(x="";d>0;){w=d-1
x=A.iG(65+C.h.a3(w,26))+x
d=C.h.al(w,26)}return x},
dNX(d){var x,w,v=B.eeG(B.ef6(d))
try{x=A.nR(v)
return x}catch(w){try{x=A.nR(B.eeh(v))
return x}catch(w){throw A.t(D.bbb)}}},
ef6(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d.length<4194304)return d
x=null
try{x=new A.ML().TS(d)}catch(w){return d}v=new A.Dk(A.a([],y.L),A.v(y.N,y.S))
for(u=y.j,t=new A.pf(x.a,u),t=new A.bv(t,t.gA(0),u.i("bv<bi.E>")),s=y.p,r=y.H,u=u.i("bi.E"),q=!1;t.p();){p=t.d
if(p==null)p=u.a(p)
if(!p.r)continue
o=p.ax
if((o instanceof A.pj?p.ax=o.gjA(0):o)==null)p.mg()
n=r.a(p.ax)
m=s.b(n)?n:new Uint8Array(A.c8(n))
o=p.a
if(C.i.bh(o,"xl/worksheets/")&&C.i.h4(o,".xml")&&m.length>4194304){l=B.ecG(m)
if(l!=null){p=p.a
o=l.length
k=new A.jU(p,o,C.h.al(Date.now(),1000),0)
k.C3(p,o,l,0)
v.xo(0,k)
q=!0
continue}}p=p.a
o=m.length
k=new A.jU(p,o,C.h.al(Date.now(),1000),0)
k.C3(p,o,m,0)
v.xo(0,k)}if(!q)return d
u=A.bKA().k_(v)
u.toString
return new Uint8Array(A.c8(u))},
dOA(d,e,f){var x,w,v,u=e[0],t=e.length,s=d.length-t
for(x=f;x<=s;++x){if(d[x]!==u)continue
v=1
for(;;){if(!(v<t)){w=!0
break}if(d[x+v]!==e[v]){w=!1
break}++v}if(w)return x}return-1},
ecG(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.length,i=C.bl.KM(0,C.a_.e1(d,0,j<6000?j:6000),!0)
if(!C.i.l(i,"Event_description")||!C.i.l(i,"SSCC anterior"))return k
if(C.i.l(i,' r="A1"'))return k
x=A.by("<(?:(\\w+):)?row[\\s/>]",!0,!1,!1).iN(i)
if(x==null)return k
j=x.b[1]
w=j==null?"":A.n(j)+":"
j="<"+w
v=C.cl.bu(j+"row")
u=C.cl.bu("</"+w+"row>")
t=j+"c"
s=new E.bUS(A.a([],y.a))
for(j=u.length,r=v.length,q=0;;q=n){p=B.dOA(d,v,q)
if(p<0)break
o=C.a_.j8(d,62,p+r)
if(o<0)return k
if(d[o-1]===47)n=o+1
else{m=B.dOA(d,u,o)
if(m<0)return k
n=m+j}s.H(0,A.wk(d,q,p))
l=A.wk(d,p,n)
if(B.edN(l,t))s.H(0,l)}s.H(0,A.wk(d,q,k))
return s.c0J()},
edN(d,e){var x,w,v,u=C.bl.KM(0,d,!0)
for(x=-1,w=0;w<5;++w){x=C.i.j8(u,e,x+1)
if(x<0)return!0}v=C.i.j8(u,">",x)
if(v<0)return!0
return u.charCodeAt(v-1)!==47},
eeG(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
try{j=new A.ML().TS(d)}catch(x){return d}w=A.by("<f\\b[^>]*>.*?</f>|<f\\b[^>]*/>",!0,!0,!1)
v=new A.Dk(A.a([],y.L),A.v(y.N,y.S))
for(u=y.j,t=new A.pf(j.a,u),t=new A.bv(t,t.gA(0),u.i("bv<bi.E>")),s=y.H,u=u.i("bi.E"),r=!1;t.p();){q=t.d
if(q==null)q=u.a(q)
if(!q.r)continue
p=q.a
if(C.i.bh(p,"xl/worksheets/")&&C.i.h4(p,".xml")){p=q.ax
if((p instanceof A.pj?q.ax=p.gjA(0):p)==null)q.mg()
p=s.a(q.ax)
o=new A.rW(!1).uY(p,0,null,!0)
n=A.ar(o,w,"")
if(n!==o)r=!0
m=C.cl.bu(n)
q=q.a
p=m.length
l=new A.jU(q,p,C.h.al(Date.now(),1000),0)
l.C3(q,p,m,0)
v.xo(0,l)}else{p=q.ax
if((p instanceof A.pj?q.ax=p.gjA(0):p)==null)q.mg()
k=s.a(q.ax)
q=q.a
p=J.au(k)
l=new A.jU(q,p,C.h.al(Date.now(),1000),0)
l.C3(q,p,k,0)
v.xo(0,l)}}if(!r)return d
u=A.bKA().k_(v)
u.toString
return new Uint8Array(A.c8(u))},
oI:function oI(d){this.a=d},
dm9:function dm9(d){this.a=d},
ahS:function ahS(d,e){this.a=d
this.b=e},
djp:function djp(){},
dmt:function dmt(d){this.a=d},
dj7:function dj7(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[14]
E=c[12]
B.oI.prototype={
j(d){return this.a},
$icM:1}
B.ahS.prototype={}
var z=a.updateTypes([])
B.dm9.prototype={
$0(){return"rId"+this.a.a++},
$S:50}
B.djp.prototype={
$1(d){var x,w,v,u,t=new A.eP("")
for(x=A.dY(new A.eq(d),"t",null),w=J.N(x.a),x=new A.fw(w,x.b,x.$ti.i("fw<1>"));x.p();){v=w.gt(w)
u=A.bKo(v)
if(u!=null&&u.b.gFA()==="rPh")continue
v=A.Gl(v)
t.a+=v}x=t.a
return x.charCodeAt(0)==0?x:x},
$S:1996}
B.dmt.prototype={
$1(d){var x,w=d.oH(2)
w.toString
x=A.dW(w,null)
if(x<0||x>=this.a.length){w=d.oH(0)
w.toString
return w}return A.n(d.oH(1))+this.a[x]+A.n(d.oH(3))},
$S:101}
B.dj7.prototype={
$1(d){var x,w,v,u,t,s=d.oH(1)
s.toString
x=d.oH(2)
x.toString
w=$.dVq().iN(x)
if(s==="row"){s=this.a;++s.c
s.b=0
v=w==null
u=v?null:w.b[2]
t=A.c_(u==null?"":u,null)
s.a=t==null?s.c:t
if(!v){s=d.oH(0)
s.toString
return s}return"<row"+x+' r="'+s.c+'"'+A.n(d.oH(3))+">"}s=this.a
v=++s.b
if(w!=null){s=d.oH(0)
s.toString
return s}return"<c"+x+' r="'+B.edL(v)+s.a+'"'+A.n(d.oH(3))+">"},
$S:101};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ah,[B.oI,B.ahS])
w(B.dm9,A.xj)
x(A.nO,[B.djp,B.dmt,B.dj7])})()
A.He(b.typeUniverse,JSON.parse('{"oI":{"cM":[]}}'))
var y=(function rtii(){var x=A.aw
return{L:x("B<jU>"),a:x("B<ek>"),f:x("B<iW>"),y:x("B<l2>"),m:x("B<h7>"),H:x("z<c>"),F:x("a5r"),N:x("d"),p:x("ek"),j:x("pf<jU>"),S:x("c")}})();(function constants(){D.VN=new A.aO(0,560,0,1/0)
D.ZU=new A.as(61267,"MaterialIcons",!1)
D.bbb=new B.oI("N\xe3o foi poss\xedvel ler o ficheiro. Confirma que \xe9 um .xlsx v\xe1lido.")
D.axl=new A.K("Tentar novamente",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ete","dVs",()=>A.by("<(row|c)\\b((?:[^>\"']|\"[^\"]*\"|'[^']*')*?)(/?)>",!0,!1,!1))
x($,"etc","dVq",()=>A.by("\\sr\\s*=\\s*([\"'])(.*?)\\1",!0,!1,!1))})()};
(a=>{a["1hWrJlm+Dcb56VKh3qEaQpJj2FI="]=a.current})($__dart_deferred_initializers__);