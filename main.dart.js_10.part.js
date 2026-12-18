((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
ef6(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="xl/_rels/workbook.xml.rels",a1="xl/sharedStrings.xml",a2="xl/worksheets/",a3=new A.MO().TW(a9),a4=y.N,a5=y.H,a6=A.v(a4,a5),a7=A.by('xmlns:(\\w+)="http://schemas\\.openxmlformats\\.org/spreadsheetml/2006/main"',!0,!1,!1),a8=A.v(a4,a4)
for(x=a3.a,w=y.j,v=new A.pg(x,w),u=w.i("bt<bi.E>"),v=new A.bt(v,v.gA(0),u),t=y.F,s=w.i("bi.E");v.n();){r=v.d
if(r==null)r=s.a(r)
q={}
if(r.a!==a0)continue
p=r.ax
if((p instanceof A.pk?r.ax=p.gjB(0):p)==null)r.mh()
r=a5.a(r.ax)
o=new A.rX(!1).uY(r,0,null,!0)
q.a=1
for(r=A.by('Id="([^"]+)"',!0,!1,!1).Ef(0,o),r=new A.MS(r.a,r.b,r.c);r.n();){n=r.d
p=(n==null?t.a(n):n).b[1]
p.toString
m=A.by("^rId\\d+$",!0,!1,!1)
if(m.b.test(p))continue
a8.c4(0,p,new B.dmR(q))}}for(x=new A.pg(x,w),u=new A.bt(x,x.gA(0),u),x=a8.$ti.i("hQ<1,2>"),l=!1;u.n();){w=u.d
if(w==null)w=s.a(w)
if(!w.r)continue
v=w.ax
if((v instanceof A.pk?w.ax=v.gjB(0):v)==null)w.mh()
k=a5.a(w.ax)
v=J.G(k)
if(v.gA(k)>=3&&v.h(k,0)===239&&v.h(k,1)===187&&v.h(k,2)===191)k=v.ji(k,3)
v=w.a
if(v===a1)l=!0
if(C.i.h4(v,".xml")||C.i.h4(v,".rels")){o=new A.rX(!1).uY(k,0,null,!0)
j=a7.iN(o)
if(j!=null){v=j.b[1]
v.toString
t=A.ar(o,"<"+v+":","<")
t=A.ar(t,"</"+v+":","</")
o=A.ar(t,"xmlns:"+v+"=","xmlns=")}if(C.i.h4(w.a,".rels")){o=A.ar(o,'Target="/xl/','Target="')
if(w.a===a0)v=!A.iw(o,"relationships/sharedStrings",0)
else v=!1
if(v)o=A.dDp(o,"</Relationships>",'<Relationship Id="rIdSharedStringsGerado" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml" /></Relationships>',0)}if(C.i.bg(w.a,a2)){v=A.by("<mergeCells\\b[^>]*>.*?</mergeCells>",!0,!0,!1)
o=A.ar(o,v,"")
v=A.by("<f\\b[^>]*/>|<f\\b[^>]*>.*?</f>",!0,!0,!1)
o=B.ecz(A.ar(o,v,""))}for(v=new A.hQ(a8,a8.r,a8.e,x);v.n();){i=v.d
t=i.a
r=i.b
p=A.ar(o,'Id="'+t+'"','Id="'+r+'"')
o=A.ar(p,'r:id="'+t+'"','r:id="'+r+'"')}k=C.cm.bu(o)}a6.k(0,w.a,k)}if(!l)a6.k(0,a1,C.cm.bu('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="0" uniqueCount="0"/>'))
else{h=a6.h(0,a1)
if(h!=null){g=B.ecV(h)
a6.k(0,a1,g.a)
a5=g.b
if(a5!=null){x=a6.$ti.i("bc<1>")
x=A.J(new A.bc(a6,x),x.i("D.E"))
w=x.length
f=0
for(;f<x.length;x.length===w||(0,A.p)(x),++f){e=x[f]
if(!C.i.bg(e,a2))continue
v=a6.h(0,e)
v.toString
a6.k(0,e,B.eft(v,a5))}}}}d=new A.Dp(A.a([],y.L),A.v(a4,y.S))
for(a4=new A.b0(a6,a6.$ti.i("b0<1,2>")).gS(0);a4.n();){i=a4.d
a5=i.a
x=i.b
w=J.au(x)
v=new A.jV(a5,w,C.h.al(Date.now(),1000),0)
v.C5(a5,w,x,0)
d.xp(0,v)}a4=A.bKS().k0(d)
a4.toString
return new Uint8Array(A.c8(a4))},
ecV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=null
try{f=A.MM(C.bl.cU(0,d))}catch(x){return new B.ahU(d,g)}w=A.dY(new A.eq(f),"si",g)
v=A.J(w,w.$ti.i("D.E"))
u=new B.dk6()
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
s[p]=m}}if(!q)return new B.ahU(d,g)
w=A.cf("sst",g)
l=A.a([A.dV(A.cf("xmlns",g),"http://schemas.openxmlformats.org/spreadsheetml/2006/main",C.aY),A.dV(A.cf("count",g),""+r.length,C.aY),A.dV(A.cf("uniqueCount",g),""+r.length,C.aY)],y.f)
k=y.m
j=A.a([],k)
for(i=r.length,h=0;h<r.length;r.length===i||(0,A.p)(r),++h)j.push(r[h].mg())
return new B.ahU(C.cm.bu(A.dAB(A.a([A.er(w,l,j,!0)],k)).Mi()),s)},
eft(d,e){return C.cm.bu(A.HC(C.bl.cU(0,d),A.by('(<c\\b[^>]*\\bt="s"[^>]*>\\s*<v>)(\\d+)(</v>)',!0,!1,!1),new B.dna(e),null))},
ecz(d){var x={}
x.a=x.b=x.c=0
return A.HC(d,$.dWf(),new B.djP(x),null)},
eeA(d){var x,w
for(x="";d>0;){w=d-1
x=A.iI(65+C.h.a3(w,26))+x
d=C.h.al(w,26)}return x},
dOK(d){var x,w,v=B.efv(B.efW(d))
try{x=A.nS(v)
return x}catch(w){try{x=A.nS(B.ef6(v))
return x}catch(w){throw A.t(D.bbz)}}},
efW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d.length<4194304)return d
x=null
try{x=new A.MO().TW(d)}catch(w){return d}v=new A.Dp(A.a([],y.L),A.v(y.N,y.S))
for(u=y.j,t=new A.pg(x.a,u),t=new A.bt(t,t.gA(0),u.i("bt<bi.E>")),s=y.p,r=y.H,u=u.i("bi.E"),q=!1;t.n();){p=t.d
if(p==null)p=u.a(p)
if(!p.r)continue
o=p.ax
if((o instanceof A.pk?p.ax=o.gjB(0):o)==null)p.mh()
n=r.a(p.ax)
m=s.b(n)?n:new Uint8Array(A.c8(n))
o=p.a
if(C.i.bg(o,"xl/worksheets/")&&C.i.h4(o,".xml")&&m.length>4194304){l=B.edv(m)
if(l!=null){p=p.a
o=l.length
k=new A.jV(p,o,C.h.al(Date.now(),1000),0)
k.C5(p,o,l,0)
v.xp(0,k)
q=!0
continue}}p=p.a
o=m.length
k=new A.jV(p,o,C.h.al(Date.now(),1000),0)
k.C5(p,o,m,0)
v.xp(0,k)}if(!q)return d
u=A.bKS().k0(v)
u.toString
return new Uint8Array(A.c8(u))},
dPn(d,e,f){var x,w,v,u=e[0],t=e.length,s=d.length-t
for(x=f;x<=s;++x){if(d[x]!==u)continue
v=1
for(;;){if(!(v<t)){w=!0
break}if(d[x+v]!==e[v]){w=!1
break}++v}if(w)return x}return-1},
edv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.length,i=C.bl.KN(0,C.a_.e1(d,0,j<6000?j:6000),!0)
if(!C.i.l(i,"Event_description")||!C.i.l(i,"SSCC anterior"))return k
if(C.i.l(i,' r="A1"'))return k
x=A.by("<(?:(\\w+):)?row[\\s/>]",!0,!1,!1).iN(i)
if(x==null)return k
j=x.b[1]
w=j==null?"":A.n(j)+":"
j="<"+w
v=C.cm.bu(j+"row")
u=C.cm.bu("</"+w+"row>")
t=j+"c"
s=new E.bV9(A.a([],y.a))
for(j=u.length,r=v.length,q=0;;q=n){p=B.dPn(d,v,q)
if(p<0)break
o=C.a_.j9(d,62,p+r)
if(o<0)return k
if(d[o-1]===47)n=o+1
else{m=B.dPn(d,u,o)
if(m<0)return k
n=m+j}s.H(0,A.wm(d,q,p))
l=A.wm(d,p,n)
if(B.eeC(l,t))s.H(0,l)}s.H(0,A.wm(d,q,k))
return s.c1_()},
eeC(d,e){var x,w,v,u=C.bl.KN(0,d,!0)
for(x=-1,w=0;w<5;++w){x=C.i.j9(u,e,x+1)
if(x<0)return!0}v=C.i.j9(u,">",x)
if(v<0)return!0
return u.charCodeAt(v-1)!==47},
efv(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
try{j=new A.MO().TW(d)}catch(x){return d}w=A.by("<f\\b[^>]*>.*?</f>|<f\\b[^>]*/>",!0,!0,!1)
v=new A.Dp(A.a([],y.L),A.v(y.N,y.S))
for(u=y.j,t=new A.pg(j.a,u),t=new A.bt(t,t.gA(0),u.i("bt<bi.E>")),s=y.H,u=u.i("bi.E"),r=!1;t.n();){q=t.d
if(q==null)q=u.a(q)
if(!q.r)continue
p=q.a
if(C.i.bg(p,"xl/worksheets/")&&C.i.h4(p,".xml")){p=q.ax
if((p instanceof A.pk?q.ax=p.gjB(0):p)==null)q.mh()
p=s.a(q.ax)
o=new A.rX(!1).uY(p,0,null,!0)
n=A.ar(o,w,"")
if(n!==o)r=!0
m=C.cm.bu(n)
q=q.a
p=m.length
l=new A.jV(q,p,C.h.al(Date.now(),1000),0)
l.C5(q,p,m,0)
v.xp(0,l)}else{p=q.ax
if((p instanceof A.pk?q.ax=p.gjB(0):p)==null)q.mh()
k=s.a(q.ax)
q=q.a
p=J.au(k)
l=new A.jV(q,p,C.h.al(Date.now(),1000),0)
l.C5(q,p,k,0)
v.xp(0,l)}}if(!r)return d
u=A.bKS().k0(v)
u.toString
return new Uint8Array(A.c8(u))},
oJ:function oJ(d){this.a=d},
dmR:function dmR(d){this.a=d},
ahU:function ahU(d,e){this.a=d
this.b=e},
dk6:function dk6(){},
dna:function dna(d){this.a=d},
djP:function djP(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[8],B)
D=c[14]
E=c[12]
B.oJ.prototype={
j(d){return this.a},
$icM:1}
B.ahU.prototype={}
var z=a.updateTypes([])
B.dmR.prototype={
$0(){return"rId"+this.a.a++},
$S:50}
B.dk6.prototype={
$1(d){var x,w,v,u,t=new A.eR("")
for(x=A.dY(new A.eq(d),"t",null),w=J.N(x.a),x=new A.fx(w,x.b,x.$ti.i("fx<1>"));x.n();){v=w.gt(w)
u=A.bKG(v)
if(u!=null&&u.b.gFC()==="rPh")continue
v=A.Gq(v)
t.a+=v}x=t.a
return x.charCodeAt(0)==0?x:x},
$S:2007}
B.dna.prototype={
$1(d){var x,w=d.oH(2)
w.toString
x=A.dW(w,null)
if(x<0||x>=this.a.length){w=d.oH(0)
w.toString
return w}return A.n(d.oH(1))+this.a[x]+A.n(d.oH(3))},
$S:95}
B.djP.prototype={
$1(d){var x,w,v,u,t,s=d.oH(1)
s.toString
x=d.oH(2)
x.toString
w=$.dWd().iN(x)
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
return s}return"<c"+x+' r="'+B.eeA(v)+s.a+'"'+A.n(d.oH(3))+">"},
$S:95};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ah,[B.oJ,B.ahU])
w(B.dmR,A.xm)
x(A.nP,[B.dk6,B.dna,B.djP])})()
A.Hg(b.typeUniverse,JSON.parse('{"oJ":{"cM":[]}}'))
var y=(function rtii(){var x=A.av
return{L:x("B<jV>"),a:x("B<ek>"),f:x("B<iZ>"),y:x("B<l3>"),m:x("B<h7>"),H:x("y<b>"),F:x("a5u"),N:x("d"),p:x("ek"),j:x("pg<jV>"),S:x("b")}})();(function constants(){D.VU=new A.aO(0,560,0,1/0)
D.a_1=new A.as(61267,"MaterialIcons",!1)
D.bbz=new B.oJ("N\xe3o foi poss\xedvel ler o ficheiro. Confirma que \xe9 um .xlsx v\xe1lido.")
D.axy=new A.K("Tentar novamente",null,null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eu6","dWf",()=>A.by("<(row|c)\\b((?:[^>\"']|\"[^\"]*\"|'[^']*')*?)(/?)>",!0,!1,!1))
x($,"eu4","dWd",()=>A.by("\\sr\\s*=\\s*([\"'])(.*?)\\1",!0,!1,!1))})()};
(a=>{a["VvjYZOEB52pRTIHdqKizuy0QJUQ="]=a.current})($__dart_deferred_initializers__);