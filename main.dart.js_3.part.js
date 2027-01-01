((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
efO(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0="xl/_rels/workbook.xml.rels",a1="xl/sharedStrings.xml",a2="xl/worksheets/",a3=new A.UQ().a4W(a9),a4=y.N,a5=y.H,a6=A.x(a4,a5),a7=A.bm('xmlns:(\\w+)="http://schemas\\.openxmlformats\\.org/spreadsheetml/2006/main"',!0,!1,!1),a8=A.x(a4,a4)
for(x=a3.a,w=y.j,v=new A.ru(x,w),u=w.i("bz<bl.E>"),v=new A.bz(v,v.gA(0),u),t=y.F,s=w.i("bl.E");v.p();){r=v.d
if(r==null)r=s.a(r)
q={}
if(r.a!==a0)continue
p=r.ax
if((p instanceof A.pg?r.ax=p.gkG(0):p)==null)r.mf()
r=a5.a(r.ax)
o=new A.rM(!1).v_(r,0,null,!0)
q.a=1
for(r=A.bm('Id="([^"]+)"',!0,!1,!1).El(0,o),r=new A.MA(r.a,r.b,r.c);r.p();){n=r.d
p=(n==null?t.a(n):n).b[1]
p.toString
m=A.bm("^rId\\d+$",!0,!1,!1)
if(m.b.test(p))continue
a8.c4(0,p,new B.dnB(q))}}for(x=new A.ru(x,w),u=new A.bz(x,x.gA(0),u),x=a8.$ti.i("hN<1,2>"),l=!1;u.p();){w=u.d
if(w==null)w=s.a(w)
if(!w.r)continue
v=w.ax
if((v instanceof A.pg?w.ax=v.gkG(0):v)==null)w.mf()
k=a5.a(w.ax)
v=J.G(k)
if(v.gA(k)>=3&&v.h(k,0)===239&&v.h(k,1)===187&&v.h(k,2)===191)k=v.jn(k,3)
v=w.a
if(v===a1)l=!0
if(C.i.hj(v,".xml")||C.i.hj(v,".rels")){o=new A.rM(!1).v_(k,0,null,!0)
j=a7.i0(o)
if(j!=null){v=j.b[1]
v.toString
t=A.as(o,"<"+v+":","<")
t=A.as(t,"</"+v+":","</")
o=A.as(t,"xmlns:"+v+"=","xmlns=")}if(C.i.hj(w.a,".rels")){o=A.as(o,'Target="/xl/','Target="')
if(w.a===a0)v=!A.io(o,"relationships/sharedStrings",0)
else v=!1
if(v)o=A.dwM(o,"</Relationships>",'<Relationship Id="rIdSharedStringsGerado" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml" /></Relationships>',0)}if(C.i.bf(w.a,a2)){v=A.bm("<mergeCells\\b[^>]*>.*?</mergeCells>",!0,!0,!1)
o=A.as(o,v,"")
v=A.bm("<f\\b[^>]*/>|<f\\b[^>]*>.*?</f>",!0,!0,!1)
o=B.edb(A.as(o,v,""))}for(v=new A.hN(a8,a8.r,a8.e,x);v.p();){i=v.d
t=i.a
r=i.b
p=A.as(o,'Id="'+t+'"','Id="'+r+'"')
o=A.as(p,'r:id="'+t+'"','r:id="'+r+'"')}k=C.cn.bt(o)}a6.k(0,w.a,k)}if(!l)a6.k(0,a1,C.cn.bt('<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="0" uniqueCount="0"/>'))
else{h=a6.h(0,a1)
if(h!=null){g=B.edA(h)
a6.k(0,a1,g.a)
a5=g.b
if(a5!=null){x=a6.$ti.i("bb<1>")
x=A.K(new A.bb(a6,x),x.i("E.E"))
w=x.length
f=0
for(;f<x.length;x.length===w||(0,A.p)(x),++f){e=x[f]
if(!C.i.bf(e,a2))continue
v=a6.h(0,e)
v.toString
a6.k(0,e,B.eg7(v,a5))}}}}d=new A.D5(A.a([],y.L),A.x(a4,y.S))
for(a4=new A.b2(a6,a6.$ti.i("b2<1,2>")).gS(0);a4.p();){i=a4.d
a5=i.a
x=i.b
w=J.au(x)
v=new A.kd(a5,w,C.h.am(Date.now(),1000),0)
v.Cd(a5,w,x,0)
d.xy(0,v)}a4=A.bLr().k5(d)
a4.toString
return new Uint8Array(A.c5(a4))},
edA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=null
try{f=A.Mt(C.bw.d4(0,d))}catch(x){return new B.ahK(d,g)}w=A.e2(new A.er(f),"si",g)
v=A.K(w,w.$ti.i("E.E"))
u=new B.dkO()
w=y.S
t=A.x(y.N,w)
s=A.c9(v.length,0,!1,w)
r=A.a([],y.y)
for(q=!1,p=0;p<v.length;++p){o=u.$1(v[p])
n=t.h(0,o)
if(n!=null){s[p]=n
q=!0}else{m=r.length
t.k(0,o,m)
r.push(v[p])
s[p]=m}}if(!q)return new B.ahK(d,g)
w=A.ch("sst",g)
l=A.a([A.dV(A.ch("xmlns",g),"http://schemas.openxmlformats.org/spreadsheetml/2006/main",C.aZ),A.dV(A.ch("count",g),""+r.length,C.aZ),A.dV(A.ch("uniqueCount",g),""+r.length,C.aZ)],y.f)
k=y.m
j=A.a([],k)
for(i=r.length,h=0;h<r.length;r.length===i||(0,A.p)(r),++h)j.push(r[h].me())
return new B.ahK(C.cn.bt(A.dBp(A.a([A.es(w,l,j,!0)],k)).Mi()),s)},
eg7(d,e){return C.cn.bt(A.Hk(C.bw.d4(0,d),A.bm('(<c\\b[^>]*\\bt="s"[^>]*>\\s*<v>)(\\d+)(</v>)',!0,!1,!1),new B.dnV(e),null))},
edb(d){var x={}
x.a=x.b=x.c=0
return A.Hk(d,$.dWW(),new B.dkv(x),null)},
efi(d){var x,w
for(x="";d>0;){w=d-1
x=A.iy(65+C.h.a2(w,26))+x
d=C.h.am(w,26)}return x},
dPs(d){var x,w,v=B.eg9(B.egB(d))
try{x=A.n2(v)
return x}catch(w){try{x=A.n2(B.efO(v))
return x}catch(w){throw A.t(D.bbo)}}},
egB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d.length<4194304)return d
x=null
try{x=new A.UQ().a4W(d)}catch(w){return d}v=new A.D5(A.a([],y.L),A.x(y.N,y.S))
for(u=y.j,t=new A.ru(x.a,u),t=new A.bz(t,t.gA(0),u.i("bz<bl.E>")),s=y.p,r=y.H,u=u.i("bl.E"),q=!1;t.p();){p=t.d
if(p==null)p=u.a(p)
if(!p.r)continue
o=p.ax
if((o instanceof A.pg?p.ax=o.gkG(0):o)==null)p.mf()
n=r.a(p.ax)
m=s.b(n)?n:new Uint8Array(A.c5(n))
o=p.a
if(C.i.bf(o,"xl/worksheets/")&&C.i.hj(o,".xml")&&m.length>4194304){l=B.eeb(m)
if(l!=null){p=p.a
o=l.length
k=new A.kd(p,o,C.h.am(Date.now(),1000),0)
k.Cd(p,o,l,0)
v.xy(0,k)
q=!0
continue}}p=p.a
o=m.length
k=new A.kd(p,o,C.h.am(Date.now(),1000),0)
k.Cd(p,o,m,0)
v.xy(0,k)}if(!q)return d
u=A.bLr().k5(v)
u.toString
return new Uint8Array(A.c5(u))},
dQ4(d,e,f){var x,w,v,u=e[0],t=e.length,s=d.length-t
for(x=f;x<=s;++x){if(d[x]!==u)continue
v=1
for(;;){if(!(v<t)){w=!0
break}if(d[x+v]!==e[v]){w=!1
break}++v}if(w)return x}return-1},
eeb(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=d.length,i=C.bw.TY(0,C.a0.e2(d,0,j<6000?j:6000),!0)
if(!C.i.l(i,"Event_description")||!C.i.l(i,"SSCC anterior"))return k
if(C.i.l(i,' r="A1"'))return k
x=A.bm("<(?:(\\w+):)?row[\\s/>]",!0,!1,!1).i0(i)
if(x==null)return k
j=x.b[1]
w=j==null?"":A.n(j)+":"
j="<"+w
v=C.cn.bt(j+"row")
u=C.cn.bt("</"+w+"row>")
t=j+"c"
s=new A.bU6(A.a([],y.a))
for(j=u.length,r=v.length,q=0;;q=n){p=B.dQ4(d,v,q)
if(p<0)break
o=C.a0.jc(d,62,p+r)
if(o<0)return k
if(d[o-1]===47)n=o+1
else{m=B.dQ4(d,u,o)
if(m<0)return k
n=m+j}s.H(0,A.wk(d,q,p))
l=A.wk(d,p,n)
if(B.efk(l,t))s.H(0,l)}s.H(0,A.wk(d,q,k))
return s.c1i()},
efk(d,e){var x,w,v,u=C.bw.TY(0,d,!0)
for(x=-1,w=0;w<5;++w){x=C.i.jc(u,e,x+1)
if(x<0)return!0}v=C.i.jc(u,">",x)
if(v<0)return!0
return u.charCodeAt(v-1)!==47},
eg9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
try{j=new A.UQ().a4W(d)}catch(x){return d}w=A.bm("<f\\b[^>]*>.*?</f>|<f\\b[^>]*/>",!0,!0,!1)
v=new A.D5(A.a([],y.L),A.x(y.N,y.S))
for(u=y.j,t=new A.ru(j.a,u),t=new A.bz(t,t.gA(0),u.i("bz<bl.E>")),s=y.H,u=u.i("bl.E"),r=!1;t.p();){q=t.d
if(q==null)q=u.a(q)
if(!q.r)continue
p=q.a
if(C.i.bf(p,"xl/worksheets/")&&C.i.hj(p,".xml")){p=q.ax
if((p instanceof A.pg?q.ax=p.gkG(0):p)==null)q.mf()
p=s.a(q.ax)
o=new A.rM(!1).v_(p,0,null,!0)
n=A.as(o,w,"")
if(n!==o)r=!0
m=C.cn.bt(n)
q=q.a
p=m.length
l=new A.kd(q,p,C.h.am(Date.now(),1000),0)
l.Cd(q,p,m,0)
v.xy(0,l)}else{p=q.ax
if((p instanceof A.pg?q.ax=p.gkG(0):p)==null)q.mf()
k=s.a(q.ax)
q=q.a
p=J.au(k)
l=new A.kd(q,p,C.h.am(Date.now(),1000),0)
l.Cd(q,p,k,0)
v.xy(0,l)}}if(!r)return d
u=A.bLr().k5(v)
u.toString
return new Uint8Array(A.c5(u))},
oE:function oE(d){this.a=d},
dnB:function dnB(d){this.a=d},
ahK:function ahK(d,e){this.a=d
this.b=e},
dkO:function dkO(){},
dnV:function dnV(d){this.a=d},
dkv:function dkv(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.oE.prototype={
j(d){return this.a},
$icQ:1}
B.ahK.prototype={}
var z=a.updateTypes([])
B.dnB.prototype={
$0(){return"rId"+this.a.a++},
$S:51}
B.dkO.prototype={
$1(d){var x,w,v,u,t=new A.f7("")
for(x=A.e2(new A.er(d),"t",null),w=J.O(x.a),x=new A.fb(w,x.b,x.$ti.i("fb<1>"));x.p();){v=w.gt(w)
u=A.bLf(v)
if(u!=null&&u.b.gFH()==="rPh")continue
v=A.G9(v)
t.a+=v}x=t.a
return x.charCodeAt(0)==0?x:x},
$S:2055}
B.dnV.prototype={
$1(d){var x,w=d.oI(2)
w.toString
x=A.dW(w,null)
if(x<0||x>=this.a.length){w=d.oI(0)
w.toString
return w}return A.n(d.oI(1))+this.a[x]+A.n(d.oI(3))},
$S:97}
B.dkv.prototype={
$1(d){var x,w,v,u,t,s=d.oI(1)
s.toString
x=d.oI(2)
x.toString
w=$.dWV().i0(x)
if(s==="row"){s=this.a;++s.c
s.b=0
v=w==null
u=v?null:w.b[2]
t=A.c3(u==null?"":u,null)
s.a=t==null?s.c:t
if(!v){s=d.oI(0)
s.toString
return s}return"<row"+x+' r="'+s.c+'"'+A.n(d.oI(3))+">"}s=this.a
v=++s.b
if(w!=null){s=d.oI(0)
s.toString
return s}return"<c"+x+' r="'+B.efi(v)+s.a+'"'+A.n(d.oI(3))+">"},
$S:97};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ai,[B.oE,B.ahK])
w(B.dnB,A.I7)
x(A.tg,[B.dkO,B.dnV,B.dkv])})()
A.aWX(b.typeUniverse,JSON.parse('{"oE":{"cQ":[]}}'))
var y=(function rtii(){var x=A.ax
return{L:x("C<kd>"),a:x("C<f_>"),f:x("C<iS>"),y:x("C<l5>"),m:x("C<h8>"),H:x("z<c>"),F:x("a5k"),N:x("d"),p:x("f_"),j:x("ru<kd>"),S:x("c")}})();(function constants(){D.VW=new A.aO(0,560,0,1/0)
D.a_a=new A.ar(61267,"MaterialIcons",!1)
D.bbo=new B.oE("N\xe3o foi poss\xedvel ler o ficheiro. Confirma que \xe9 um .xlsx v\xe1lido.")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"euN","dWW",()=>A.bm("<(row|c)\\b((?:[^>\"']|\"[^\"]*\"|'[^']*')*?)(/?)>",!0,!1,!1))
x($,"euM","dWV",()=>A.bm("\\sr\\s*=\\s*([\"'])(.*?)\\1",!0,!1,!1))})()};
(a=>{a["Z3zoH3EHcJNCKdnWMA0nGK9LFkA="]=a.current})($__dart_deferred_initializers__);