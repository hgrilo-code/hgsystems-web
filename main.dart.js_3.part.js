((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
ehk(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="xl/_rels/workbook.xml.rels",a1="xl/sharedStrings.xml",a2="xl/worksheets/",a3=new A.MO().U9(a9),a4=y.N,a5=y.H,a6=A.w(a4,a5),a7=A.bp('xmlns:(\\w+)="http://schemas\\.openxmlformats\\.org/spreadsheetml/2006/main"',!0,!1,!1),a8=A.w(a4,a4)
for(x=a3.a,w=y.j,v=new A.ph(x,w),u=w.i("bt<bi.E>"),v=new A.bt(v,v.gA(0),u),t=y.F,s=w.i("bi.E");v.n();){r=v.d
if(r==null)r=s.a(r)
q={}
if(r.a!==a0)continue
p=r.ax
if((p instanceof A.pl?r.ax=p.gjB(0):p)==null)r.mi()
r=a5.a(r.ax)
o=new A.rX(!1).v_(r,0,null,!0)
q.a=1
for(r=A.bp('Id="([^"]+)"',!0,!1,!1).Em(0,o),r=new A.MS(r.a,r.b,r.c);r.n();){n=r.d
p=(n==null?t.a(n):n).b[1]
p.toString
m=A.bp("^rId\\d+$",!0,!1,!1)
if(m.b.test(p))continue
a8.c4(0,p,new B.doT(q))}}for(x=new A.ph(x,w),u=new A.bt(x,x.gA(0),u),x=a8.$ti.i("hQ<1,2>"),l=!1;u.n();){w=u.d
if(w==null)w=s.a(w)
if(!w.r)continue
v=w.ax
if((v instanceof A.pl?w.ax=v.gjB(0):v)==null)w.mi()
k=a5.a(w.ax)
v=J.G(k)
if(v.gA(k)>=3&&v.h(k,0)===239&&v.h(k,1)===187&&v.h(k,2)===191)k=v.jj(k,3)
v=w.a
if(v===a1)l=!0
if(C.i.h5(v,".xml")||C.i.h5(v,".rels")){o=new A.rX(!1).v_(k,0,null,!0)
j=a7.hO(o)
if(j!=null){v=j.b[1]
v.toString
t=A.ar(o,"<"+v+":","<")
t=A.ar(t,"</"+v+":","</")
o=A.ar(t,"xmlns:"+v+"=","xmlns=")}if(C.i.h5(w.a,".rels")){o=A.ar(o,'Target="/xl/','Target="')
if(w.a===a0)v=!A.ij(o,"relationships/sharedStrings",0)
else v=!1
if(v)o=A.dFy(o,"</Relationships>",'<Relationship Id="rIdSharedStringsGerado" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml" /></Relationships>',0)}if(C.i.bg(w.a,a2)){v=A.bp("<mergeCells\\b[^>]*>.*?</mergeCells>",!0,!0,!1)
o=A.ar(o,v,"")
v=A.bp("<f\\b[^>]*/>|<f\\b[^>]*>.*?</f>",!0,!0,!1)
o=B.eeN(A.ar(o,v,""))}for(v=new A.hQ(a8,a8.r,a8.e,x);v.n();){i=v.d
t=i.a
r=i.b
p=A.ar(o,'Id="'+t+'"','Id="'+r+'"')
o=A.ar(p,'r:id="'+t+'"','r:id="'+r+'"')}k=C.cm.bt(o)}a6.k(0,w.a,k)}if(!l)a6.k(0,a1,C.cm.bt('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="0" uniqueCount="0"/>'))
else{h=a6.h(0,a1)
if(h!=null){g=B.ef8(h)
a6.k(0,a1,g.a)
a5=g.b
if(a5!=null){x=a6.$ti.i("bd<1>")
x=A.J(new A.bd(a6,x),x.i("D.E"))
w=x.length
f=0
for(;f<x.length;x.length===w||(0,A.p)(x),++f){e=x[f]
if(!C.i.bg(e,a2))continue
v=a6.h(0,e)
v.toString
a6.k(0,e,B.ehH(v,a5))}}}}d=new A.Do(A.a([],y.L),A.w(a4,y.S))
for(a4=new A.aZ(a6,a6.$ti.i("aZ<1,2>")).gT(0);a4.n();){i=a4.d
a5=i.a
x=i.b
w=J.at(x)
v=new A.jW(a5,w,C.h.ak(Date.now(),1000),0)
v.Cd(a5,w,x,0)
d.xw(0,v)}a4=A.bLC().k5(d)
a4.toString
return new Uint8Array(A.c6(a4))},
ef8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=null
try{f=A.MM(C.bm.cV(0,d))}catch(x){return new B.ai3(d,g)}w=A.dX(new A.en(f),"si",g)
v=A.J(w,w.$ti.i("D.E"))
u=new B.dm8()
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
s[p]=m}}if(!q)return new B.ai3(d,g)
w=A.cf("sst",g)
l=A.a([A.dU(A.cf("xmlns",g),"http://schemas.openxmlformats.org/spreadsheetml/2006/main",C.aY),A.dU(A.cf("count",g),""+r.length,C.aY),A.dU(A.cf("uniqueCount",g),""+r.length,C.aY)],y.f)
k=y.m
j=A.a([],k)
for(i=r.length,h=0;h<r.length;r.length===i||(0,A.p)(r),++h)j.push(r[h].mh())
return new B.ai3(C.cm.bt(A.dCK(A.a([A.eo(w,l,j,!0)],k)).Mq()),s)},
ehH(d,e){return C.cm.bt(A.HC(C.bm.cV(0,d),A.bp('(<c\\b[^>]*\\bt="s"[^>]*>\\s*<v>)(\\d+)(</v>)',!0,!1,!1),new B.dpc(e),null))},
eeN(d){var x={}
x.a=x.b=x.c=0
return A.HC(d,$.dYr(),new B.dlR(x),null)},
egO(d){var x,w
for(x="";d>0;){w=d-1
x=A.iG(65+C.h.a3(w,26))+x
d=C.h.ak(w,26)}return x},
dQT(d){var x,w,v=B.ehJ(B.ei9(d))
try{x=A.n5(v)
return x}catch(w){try{x=A.n5(B.ehk(v))
return x}catch(w){throw A.t(D.bbW)}}},
ei9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d.length<4194304)return d
x=null
try{x=new A.MO().U9(d)}catch(w){return d}v=new A.Do(A.a([],y.L),A.w(y.N,y.S))
for(u=y.j,t=new A.ph(x.a,u),t=new A.bt(t,t.gA(0),u.i("bt<bi.E>")),s=y.p,r=y.H,u=u.i("bi.E"),q=!1;t.n();){p=t.d
if(p==null)p=u.a(p)
if(!p.r)continue
o=p.ax
if((o instanceof A.pl?p.ax=o.gjB(0):o)==null)p.mi()
n=r.a(p.ax)
m=s.b(n)?n:new Uint8Array(A.c6(n))
o=p.a
if(C.i.bg(o,"xl/worksheets/")&&C.i.h5(o,".xml")&&m.length>4194304){l=B.efJ(m)
if(l!=null){p=p.a
o=l.length
k=new A.jW(p,o,C.h.ak(Date.now(),1000),0)
k.Cd(p,o,l,0)
v.xw(0,k)
q=!0
continue}}p=p.a
o=m.length
k=new A.jW(p,o,C.h.ak(Date.now(),1000),0)
k.Cd(p,o,m,0)
v.xw(0,k)}if(!q)return d
u=A.bLC().k5(v)
u.toString
return new Uint8Array(A.c6(u))},
dRw(d,e,f){var x,w,v,u=e[0],t=e.length,s=d.length-t
for(x=f;x<=s;++x){if(d[x]!==u)continue
v=1
for(;;){if(!(v<t)){w=!0
break}if(d[x+v]!==e[v]){w=!1
break}++v}if(w)return x}return-1},
efJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.length,i=C.bm.KU(0,C.a_.dZ(d,0,j<6000?j:6000),!0)
if(!C.i.l(i,"Event_description")||!C.i.l(i,"SSCC anterior"))return k
if(C.i.l(i,' r="A1"'))return k
x=A.bp("<(?:(\\w+):)?row[\\s/>]",!0,!1,!1).hO(i)
if(x==null)return k
j=x.b[1]
w=j==null?"":A.n(j)+":"
j="<"+w
v=C.cm.bt(j+"row")
u=C.cm.bt("</"+w+"row>")
t=j+"c"
s=new A.bVU(A.a([],y.a))
for(j=u.length,r=v.length,q=0;;q=n){p=B.dRw(d,v,q)
if(p<0)break
o=C.a_.j9(d,62,p+r)
if(o<0)return k
if(d[o-1]===47)n=o+1
else{m=B.dRw(d,u,o)
if(m<0)return k
n=m+j}s.H(0,A.wr(d,q,p))
l=A.wr(d,p,n)
if(B.egQ(l,t))s.H(0,l)}s.H(0,A.wr(d,q,k))
return s.c1Q()},
egQ(d,e){var x,w,v,u=C.bm.KU(0,d,!0)
for(x=-1,w=0;w<5;++w){x=C.i.j9(u,e,x+1)
if(x<0)return!0}v=C.i.j9(u,">",x)
if(v<0)return!0
return u.charCodeAt(v-1)!==47},
ehJ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
try{j=new A.MO().U9(d)}catch(x){return d}w=A.bp("<f\\b[^>]*>.*?</f>|<f\\b[^>]*/>",!0,!0,!1)
v=new A.Do(A.a([],y.L),A.w(y.N,y.S))
for(u=y.j,t=new A.ph(j.a,u),t=new A.bt(t,t.gA(0),u.i("bt<bi.E>")),s=y.H,u=u.i("bi.E"),r=!1;t.n();){q=t.d
if(q==null)q=u.a(q)
if(!q.r)continue
p=q.a
if(C.i.bg(p,"xl/worksheets/")&&C.i.h5(p,".xml")){p=q.ax
if((p instanceof A.pl?q.ax=p.gjB(0):p)==null)q.mi()
p=s.a(q.ax)
o=new A.rX(!1).v_(p,0,null,!0)
n=A.ar(o,w,"")
if(n!==o)r=!0
m=C.cm.bt(n)
q=q.a
p=m.length
l=new A.jW(q,p,C.h.ak(Date.now(),1000),0)
l.Cd(q,p,m,0)
v.xw(0,l)}else{p=q.ax
if((p instanceof A.pl?q.ax=p.gjB(0):p)==null)q.mi()
k=s.a(q.ax)
q=q.a
p=J.at(k)
l=new A.jW(q,p,C.h.ak(Date.now(),1000),0)
l.Cd(q,p,k,0)
v.xw(0,l)}}if(!r)return d
u=A.bLC().k5(v)
u.toString
return new Uint8Array(A.c6(u))},
oM:function oM(d){this.a=d},
doT:function doT(d){this.a=d},
ai3:function ai3(d,e){this.a=d
this.b=e},
dm8:function dm8(){},
dpc:function dpc(d){this.a=d},
dlR:function dlR(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.oM.prototype={
j(d){return this.a},
$icM:1}
B.ai3.prototype={}
var z=a.updateTypes([])
B.doT.prototype={
$0(){return"rId"+this.a.a++},
$S:52}
B.dm8.prototype={
$1(d){var x,w,v,u,t=new A.eR("")
for(x=A.dX(new A.en(d),"t",null),w=J.N(x.a),x=new A.fy(w,x.b,x.$ti.i("fy<1>"));x.n();){v=w.gt(w)
u=A.bLq(v)
if(u!=null&&u.b.gFJ()==="rPh")continue
v=A.Gs(v)
t.a+=v}x=t.a
return x.charCodeAt(0)==0?x:x},
$S:2064}
B.dpc.prototype={
$1(d){var x,w=d.oI(2)
w.toString
x=A.dO(w,null)
if(x<0||x>=this.a.length){w=d.oI(0)
w.toString
return w}return A.n(d.oI(1))+this.a[x]+A.n(d.oI(3))},
$S:103}
B.dlR.prototype={
$1(d){var x,w,v,u,t,s=d.oI(1)
s.toString
x=d.oI(2)
x.toString
w=$.dYp().hO(x)
if(s==="row"){s=this.a;++s.c
s.b=0
v=w==null
u=v?null:w.b[2]
t=A.c_(u==null?"":u,null)
s.a=t==null?s.c:t
if(!v){s=d.oI(0)
s.toString
return s}return"<row"+x+' r="'+s.c+'"'+A.n(d.oI(3))+">"}s=this.a
v=++s.b
if(w!=null){s=d.oI(0)
s.toString
return s}return"<c"+x+' r="'+B.egO(v)+s.a+'"'+A.n(d.oI(3))+">"},
$S:103};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ai,[B.oM,B.ai3])
w(B.doT,A.Iq)
x(A.ts,[B.dm8,B.dpc,B.dlR])})()
A.aXe(b.typeUniverse,JSON.parse('{"oM":{"cM":[]}}'))
var y=(function rtii(){var x=A.ay
return{L:x("C<jW>"),a:x("C<eN>"),f:x("C<iZ>"),y:x("C<l4>"),m:x("C<h6>"),H:x("A<b>"),F:x("a5A"),N:x("d"),p:x("eN"),j:x("ph<jW>"),S:x("b")}})();(function constants(){D.W4=new A.aO(0,560,0,1/0)
D.a_e=new A.as(61267,"MaterialIcons",!1)
D.bbW=new B.oM("N\xe3o foi poss\xedvel ler o ficheiro. Confirma que \xe9 um .xlsx v\xe1lido.")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ews","dYr",()=>A.bp("<(row|c)\\b((?:[^>\"']|\"[^\"]*\"|'[^']*')*?)(/?)>",!0,!1,!1))
x($,"ewq","dYp",()=>A.bp("\\sr\\s*=\\s*([\"'])(.*?)\\1",!0,!1,!1))})()};
(a=>{a["inGHLboZF4fikbtfma2FgHypNSw="]=a.current})($__dart_deferred_initializers__);