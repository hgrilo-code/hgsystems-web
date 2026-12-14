((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,A,B={bYr:function bYr(d){this.a=0
this.b=d},bTm:function bTm(d){this.a=0
this.b=d}}
J=c[1]
C=c[0]
A=c[2]
B=a.updateHolder(c[12],B)
B.bYr.prototype={
H(d,e){var y,x,w,v,u,t,s=this,r=e.length
if(r===0)return
y=s.a+r
x=s.b
w=x.length
if(w<y){v=y*2
if(v<1024)v=1024
else{u=v-1
u|=A.h.ab(u,1)
u|=u>>>2
u|=u>>>4
u|=u>>>8
v=((u|u>>>16)>>>0)+1}t=new Uint8Array(v)
A.a_.hg(t,0,w,x)
s.b=t
x=t}A.a_.hg(x,s.a,y,e)
s.a=y},
FW(){var y=this
if(y.a===0)return $.drf()
return new Uint8Array(C.c5(J.eA(A.a_.gau(y.b),y.b.byteOffset,y.a)))},
gA(d){return this.a},
ga3(d){return this.a===0}}
B.bTm.prototype={
H(d,e){this.b.push(e)
this.a=this.a+e.length},
bZ9(){var y,x,w,v,u,t,s,r=this,q=r.a
if(q===0)return $.drf()
y=r.b
x=y.length
if(x===1){w=y[0]
r.a=0
A.e.aa(y)
return w}w=new Uint8Array(q)
for(v=0,u=0;u<y.length;y.length===x||(0,C.q)(y),++u,v=s){t=y[u]
s=v+t.length
A.a_.hg(w,v,s,t)}r.a=0
A.e.aa(y)
return w},
gA(d){return this.a},
ga3(d){return this.a===0}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany
y(C.ag,[B.bYr,B.bTm])})();(function lazyInitializers(){var y=a.lazyFinal
y($,"el7","drf",()=>C.Ez(0))})()};
(a=>{a["SNp0zHyuyUSL5Mo07yJTwiy4B2w="]=a.current})($__dart_deferred_initializers__);