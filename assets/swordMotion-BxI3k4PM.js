import{n as e,r as t,t as n}from"./index-Dnmo6X-r.js";var r=[[0,.82,.72,.72],[.05,1,.88,.86],[.13,.93,.8,.72],[.3,.66,.62,.44],[.55,.55,.54,.36],[.76,.62,.5,.42],[.89,.82,.56,.64],[.96,.84,.56,.7],[1,.74,.46,.6]],i=[[0,.84,.7,.7],[.07,1,.86,.82],[.17,.9,.74,.66],[.36,.62,.56,.42],[.58,.54,.48,.36],[.76,.64,.46,.42],[.9,.82,.5,.6],[.96,.82,.5,.62],[1,.7,.4,.5]],a=[[0,.86,.7,.7],[.09,1,.82,.82],[.22,.82,.62,.6],[.45,.5,.4,.36],[.66,.44,.32,.3],[.82,.58,.32,.3],[.93,.56,.28,.26],[1,.36,.2,.2]],o=[[0,.92,.86,.8],[.05,1,.95,.9],[.12,.86,.82,.72],[.26,.56,.58,.44],[.5,.47,.5,.38],[.72,.55,.54,.44],[.86,.78,.72,.7],[.94,.88,.84,.92],[1,.8,.78,.86]],s=[[0,1.05,1.05,1.05],[.025,1.12,1.12,1.12],[.055,.82,.82,.82],[.11,.74,.74,.92],[.16,.72,.72,.84],[.3,.74,.68,.64],[.55,.78,.66,.6],[.75,.9,.7,.64],[.88,1.24,.86,.84],[.95,1.56,1.02,1.04],[1,1.5,.96,.98]],c=[[0,.95,1.1,.9],[.03,1.2,1.35,1.2],[.07,1.2,1.25,1.35],[.12,1,1.05,1.25],[.2,.82,.86,.8],[.45,.68,.7,.62],[.72,.54,.56,.5],[.88,.52,.54,.5],[.95,.74,.74,.72],[1,.68,.66,.64]],l=[[0,2.2,2.2,2.2],[.05,2.4,2.3,2.3],[.12,1.7,1.6,1.6],[.25,1.15,1.15,1.15],[.55,1.05,1.05,1],[.75,1.3,.95,.95],[.88,2.3,.85,.9],[.95,3,1,1.1],[1,2.6,1,1.05]],u=(e,t,n)=>{let r=0;for(;r<e.length-2&&t>e[r+1][0];)r++;let i=t=>e[Math.min(Math.max(t,0),e.length-1)],a=i(r),o=i(r+1),s=o[0]-a[0],c=Math.min(Math.max((t-a[0])/s,0),1),l=(e,t)=>(t[n]-e[n])/Math.max(t[0]-e[0],1e-6),u=l(a,o),d=e=>e*u<=0?0:Math.sign(u)*Math.min(Math.abs(e),3*Math.abs(u)),f=r===0?u:d((l(i(r-1),a)+u)/2),p=r===e.length-2?u:d((u+l(o,i(r+2)))/2),m=c*c,h=m*c;return(2*h-3*m+1)*a[n]+(h-2*m+c)*s*f+(-2*h+3*m)*o[n]+(h-m)*s*p},d=(e,t,n)=>(n=Math.min(Math.max((n-e)/(t-e),0),1),n*n*(3-2*n));function f(){let e=[],t=[],n=[],r=[],i=[],a=[],o=[],s=0,c=(c,l,u,d,f,p)=>{let m=e.length/3,h=[];for(let e=0;e<=l;e++)for(let t=0;t<=u;t++)h.push(d(e/l,t%u/u));let g=(e,t)=>h[Math.min(Math.max(e,0),l)*(u+1)+(t%u+u)%u],_=++s;for(let o=0;o<=l;o++)for(let s=0;s<=u;s++){let d=h[o*(u+1)+s],m=g(o+1,s),v=g(o-1,s),y=g(o,s+1),b=g(o,s-1),x=[m[0]-v[0],m[1]-v[1],m[2]-v[2]],S=[y[0]-b[0],y[1]-b[1],y[2]-b[2]],C=[x[1]*S[2]-x[2]*S[1],x[2]*S[0]-x[0]*S[2],x[0]*S[1]-x[1]*S[0]],w=Math.hypot(...C);w<1e-7&&(C=o<l/2?[0,-1,0]:[0,1,0],w=1),e.push(...d),t.push(C[0]/w,C[1]/w,C[2]/w);let[T,E]=f(o/l,s/u);n.push(T,E*p),r.push(c),i.push(_),a.push(o/l)}for(let e=0;e<l;e++)for(let t=0;t<u;t++){let n=m+e*(u+1)+t,r=n+u+1;o.push(n,r,n+1,r,r+1,n+1)}};return{pos:e,nrm:t,uv:n,bone:r,seed:i,end:a,idx:o,long:(e,t)=>{let{L:n,B:r,tab:i,cap0:a=.35,cap1:o=.5,notch:s=0,bow:l=0,lines:f=20,NV:p=34,NS:m=26,place:h=e=>e,shape:g}=t,_=e=>n*(.55*(.5-.5*Math.cos(Math.PI*e))+.45*e),v=e=>{let t=Math.min(e/(a*r),1),i=Math.min((n-e)/(o*r),1);return Math.sqrt(Math.max(1-(1-t)**2.4,0))*Math.sqrt(Math.max(1-(1-i)**2.2,0))};c(e,p,m,(e,t)=>{let a=_(e),o=a/n,c=Math.cos(2*Math.PI*t),f=Math.sin(2*Math.PI*t),p=v(a)*r,m=1+.07*(1-Math.cos(8*Math.PI*t))/2,y=c*u(i,o,1)*p*m,b=f*u(i,o,f>0?3:2)*p*m,x=a;if(s){let e=d(.8,.97,o)*Math.exp(-((y/(.26*r))**2));x-=s*e*d(.9,1,o),b>0&&(b*=1-.3*e)}b-=l*Math.sin(Math.PI*o);let S=[y,x,b];return g&&(S=g(S,o,c,f,a)),h(S)},(e,t)=>[_(e),t],f)},pebble:(e,t,n,r,i)=>{let[a,o]=[Math.cos(r),Math.sin(r)];c(e,16,18,(e,r)=>{let s=Math.PI*e,c=2*Math.PI*r,l=[Math.sin(s)*Math.cos(c),-Math.cos(s),Math.sin(s)*Math.sin(c)],u=1+.07*Math.sin(3.1*l[0]+i*1.7)*Math.cos(2.7*l[1]+i)+.05*Math.sin(4.3*l[2]+i*2.3),d=l.map((e,t)=>Math.sign(e)*Math.abs(e)**.72*n[t]*u);return[t[0]+d[0]*a-d[1]*o,t[1]+d[0]*o+d[1]*a,t[2]+d[2]]},(e,t)=>[e*2*n[1],t],16)}}}var p=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],m=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],g=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],v=e=>h(e,1/Math.max(Math.hypot(...e),1e-9)),y=[{name:`index`,mc:[[1.15,3,-.05],[2.25,9.55,0]],L:[4.3,2.55,1.95],B:[.8,.66,.54],mb:.84},{name:`middle`,mc:[[.05,3.15,-.2],[.2,9.6,-.3]],L:[4.8,3,2.05],B:[.84,.7,.56],mb:.86},{name:`ring`,mc:[[-.95,2.95,-.1],[-1.65,8.85,-.12]],L:[4.45,2.85,2],B:[.78,.65,.53],mb:.74},{name:`little`,mc:[[-1.8,2.6,.12],[-3.25,7.95,.3]],L:[3.55,2.1,1.75],B:[.68,.57,.47],mb:.72}],b={base:[1.95,1.75,.75],L:[4.7,3.4,2.5],B:[.95,.88,.72]},x=.07,S=(e,t)=>e*(t===`meta`?.8:.56),C={palm:0,thumb:1,finger:4,radius:16,ulna:17,humerus:18,count:19},w=25.5,T=[1.15,-24.2,0],E=[-1.55,-.75,-.05];function D(){let e=f(),t=(e,t,n=[0,0,1])=>{let r=v(m(t,e)),i=v(_(r,n)),a=_(i,r);return t=>p(e,p(h(i,t[0]),p(h(r,t[1]),h(a,t[2]))))};return[[[1.2,.72,.12],[.72,.92,.62],-.5],[[.08,.5,0],[.66,.72,.72],0],[[-.98,.72,-.05],[.58,.62,.62],.4],[[-1.2,.95,.78],[.42,.46,.4],0],[[1.88,1.6,.5],[.62,.6,.62],-.6],[[1.08,2.25,0],[.52,.62,.62],-.2],[[.12,1.95,-.05],[.62,1.12,.74],0],[[-.98,1.98,.05],[.68,.82,.72],.25]].forEach(([t,n,r],i)=>e.pebble(C.palm,t,n,r,i+1)),y.forEach(n=>{let[r,i]=n.mc;e.long(C.palm,{L:Math.hypot(...m(i,r))+S(n.mb,`meta`),B:n.mb,tab:o,cap0:.3,cap1:.85,bow:.28,lines:24,place:t(r,i)})}),y.forEach((t,n)=>[r,i,a].forEach((r,i)=>e.long(C.finger+n*3+i,{L:t.L[i],B:t.B[i],tab:r,cap0:.32,cap1:i===2?.5:.6,notch:i===2?0:.2*t.B[i],bow:i===0?.14:.05,lines:i===2?16:24,NV:i===2?26:34}))),[o,r,a].forEach((t,n)=>e.long(C.thumb+n,{L:b.L[n],B:b.B[n],tab:t,cap0:.32,cap1:n===0?.8:.6,notch:n===1?.2:0,bow:n===0?.15:.1,lines:24})),e.long(C.radius,{L:24.4,B:1,tab:s,cap0:.3,cap1:.4,bow:0,lines:40,NV:64,NS:32,place:e=>p([O(T[0],.72,e[1]/24.4),e[1]-24.6,0],[e[0]+1*Math.sin(Math.PI*d(.12,1,e[1]/24.4))*.55,0,e[2]]),shape:(e,t,n)=>[e[0],e[1]+.55*d(.95,1,t)*Math.max(n,0),e[2]]}),e.long(C.ulna,{L:25.6,B:1,tab:c,cap0:.7,cap1:.5,lines:32,NV:64,NS:30,place:e=>[O(-.75,E[0],e[1]/25.6)+e[0]-.25*Math.sin(Math.PI*e[1]/25.6),e[1]-26.4,e[2]-.05],shape:(e,t,n,r)=>[e[0],e[1]+.45*d(.97,1,t)*Math.max(-n,0)+.9*d(.1,0,t)*Math.max(-r,0),e[2]]}),e.long(C.humerus,{L:30,B:1,tab:l,cap0:.8,cap1:.9,lines:48,NV:56,NS:34}),e}var O=(e,t,n)=>e+(t-e)*n,ee={add:p,sub:m,mulS:h,dot:g,cross:_,norm:v,lerp:O,smooth:d},k=`
#define STEP 0.30      // доля шага линий на пиксель: линия через ~3.3 px
float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
float h2(vec2 q) { q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
float n2(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + 1.0), f.x), f.y);
}
// штрих: c — координата поперёк линий, w — какую долю шага занимает светлая линия
float lineAt(float c, float w, float fw) {
  float d = abs(fract(c) - 0.5) * 2.0;            // 0 на оси линии, 1 между линиями
  float aa = clamp(fw * 1.5, 0.02, 1.0);
  return 1.0 - smoothstep(w - aa, w + aa, d);
}
// линий на экране всегда примерно поровну: рука уменьшается — соседние линии сливаются по две
float hatch(float c, float w, float fw) {
  float l = max(log2(max(fw, 1e-5) / STEP), 0.0);
  float a = floor(l), k = smoothstep(0.35, 0.65, l - a), m = exp2(-a);
  float v = mix(lineAt(c * m, w, fw * m), lineAt(c * m * 0.5, w, fw * m * 0.5), k);
  return mix(v, clamp(w, 0.0, 1.0), smoothstep(2.4, 3.4, l));
}`,te=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNrm;
layout(location = 2) in vec2 aUV;
layout(location = 3) in vec3 aId;       // кость, номер детали, доля длины
uniform vec4 bones[${C.count*3}];  // 3 строки на кость
uniform vec4 view;                      // куда на странице попадает начало сцены (x, y), px на см, даль камеры в см
uniform vec4 page;                      // ширина и высота страницы, толщина контура (см), зеркало
uniform vec2 turn;                      // cos, sin поворота вместе с мечом
uniform mat4 lightM;
uniform int pass;                       // 0 — рука, 1 — контур, 2 — карта теней
out vec3 vPos, vNrm;
out vec2 vUV;
flat out float vSeed;
out float vEnd, vFade;
out vec4 vLight;
void main() {
  int b = int(aId.x + 0.5) * 3;
  vec4 p = vec4(aPos, 1.0);
  vec3 w = vec3(dot(bones[b], p), dot(bones[b + 1], p), dot(bones[b + 2], p));
  vec3 n = vec3(dot(bones[b].xyz, aNrm), dot(bones[b + 1].xyz, aNrm), dot(bones[b + 2].xyz, aNrm));
  if (pass == 1) w += normalize(n) * page.z;
  vLight = lightM * vec4(w + n * 0.06, 1.0);
  w.x *= page.w; n.x *= page.w;
  vPos = w; vNrm = n; vUV = aUV; vSeed = aId.y; vEnd = aId.z;
  // плечо уходит в темноту: на высоком экране рука короче, чем путь до его верхнего края
  vFade = b == ${C.humerus*3} ? smoothstep(4.0, 24.0, aUV.x) : 1.0;   // 0 — у плеча, 30 — у локтя
  if (pass == 2) { gl_Position = vLight; return; }
  float k = view.w / max(view.w - w.z, 1.0);
  vec2 f = vec2(w.x, -w.y) * view.z * k;
  vec2 q = view.xy + vec2(f.x * turn.x - f.y * turn.y, f.x * turn.y + f.y * turn.x);
  gl_Position = vec4((q.x / page.x * 2.0 - 1.0), 1.0 - q.y / page.y * 2.0, clamp(-w.z / 60.0, -1.0, 1.0), 1.0);
}`,A=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
in vec3 vPos, vNrm;
in vec2 vUV;
flat in float vSeed;
in float vEnd, vFade;
in vec4 vLight;
uniform int pass, side;                 // side: 1 — ближе меча, −1 — дальше
uniform sampler2DShadow shadow;
uniform vec3 light, cPrint, cDark;
uniform float grip;                     // насколько рука у рукояти
out vec4 o;

${k}
void main() {
  if (pass == 2) { o = vec4(1.0); return; }
  if (side > 0 ? vPos.z < 0.0 : vPos.z >= 0.0) discard;
  if (pass == 1) { o = vec4(cDark, 1.0) * vFade; return; }
  vec3 N = normalize(vNrm);
  vec3 q = vLight.xyz * 0.5 + 0.5;
  float sh = 0.0;
  for (int y = 0; y < 3; y++) for (int x = 0; x < 3; x++)
    sh += texture(shadow, vec3(q.xy + (vec2(x, y) - 1.0) * 1.4 / 1024.0, q.z - 0.004));
  sh /= 9.0;
  float nl = dot(N, light);
  float dif = smoothstep(0.04, 1.08, nl) * mix(0.10, 1.0, sh);
  float facing = clamp(N.z, 0.0, 1.0);
  // тонкий холодный край с другой стороны — как серебряная кромка
  float rim = pow(1.0 - facing, 2.0) * smoothstep(0.1, 0.8, dot(N, normalize(vec3(-sign(light.x), 0.15, 0.0))));
  float tone = dif * 0.98 + rim * 0.45 + 0.06 * facing;
  // у рукояти — тень от неё на ладони
  if (vPos.z < 0.0) tone *= 1.0 - 0.75 * grip * exp(-pow(abs(vPos.x) / 1.7, 2.0)) * step(-3.2, vPos.z);
  // рисованная неровность: линии то толще, то тоньше, сходят на нет к свету и в тени
  float id = floor(vUV.y);
  float rough = n1(vUV.x * 0.75 + 11.0 * h1(id + vSeed * 17.0)) - 0.5;
  float mid = smoothstep(0.0, 0.2, tone) * (1.0 - smoothstep(0.75, 1.0, tone));
  float w = tone + rough * 0.5 * mid;
  // тёмные линии на свету — тонкие и длинные; самый свет чистый
  w = mix(w, 1.35, smoothstep(0.86, 0.98, w));
  float wob = 0.2 * (n1(vUV.x * 0.7 + vSeed * 4.0) - 0.5);
  float v = hatch(vUV.y + wob, w, fwidth(vUV.y));
  // суставы: у самых концов кости штрих гаснет в тон — там линии сходятся в точку
  v = mix(v, smoothstep(0.25, 0.7, w), smoothstep(0.93, 0.99, abs(vEnd * 2.0 - 1.0)));
  // потёртость печати: редкие длинные проплешины вдоль штриха
  v *= 1.0 - 0.55 * smoothstep(0.80, 0.95, n2(vec2(vUV.x * 1.3, vUV.y * 0.35) + vSeed * 7.0)) * mid;
  vec3 col = mix(cDark, cPrint, clamp(v, 0.0, 1.0) * (0.55 + 0.45 * smoothstep(0.05, 0.55, tone)));
  o = vec4(col, 1.0) * vFade;
}`,j=(e,t)=>{let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)for(let a=0;a<4;a++)n[r*4+i]+=e[a*4+i]*t[r*4+a];return n};function ne(e,t,n){let r=D(),i=r.pos.length/3,a=n(e,te,A),o=e.createVertexArray();e.bindVertexArray(o);let s=(t,n,r)=>{e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,r,e.FLOAT,!1,0,0)};s(0,r.pos,3),s(1,r.nrm,3),s(2,r.uv,2);let c=new Float32Array(i*3);for(let e=0;e<i;e++)c.set([r.bone[e],r.seed[e],r.end[e]],e*3);s(3,c,3),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i>65535?new Uint32Array(r.idx):new Uint16Array(r.idx),e.STATIC_DRAW);let l=i>65535?e.UNSIGNED_INT:e.UNSIGNED_SHORT;e.bindVertexArray(null);let u=1024,d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,u,u);for(let[t,n]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE],[e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE],[e.TEXTURE_COMPARE_FUNC,e.LEQUAL]])e.texParameteri(e.TEXTURE_2D,t,n);let f=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,d,0);let p=null,m=Math.min(e.getParameter(e.MAX_SAMPLES),4);function h(t,n){p&&(e.deleteRenderbuffer(p.c),e.deleteRenderbuffer(p.d),e.deleteFramebuffer(p.fb));let r=e.createRenderbuffer(),i=e.createRenderbuffer(),a=e.createFramebuffer();e.bindRenderbuffer(e.RENDERBUFFER,r),e.renderbufferStorageMultisample(e.RENDERBUFFER,m,e.RGBA8,t,n),e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,m,e.DEPTH_COMPONENT24,t,n),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,i),p={c:r,d:i,fb:a,w:t,h:n}}function g(n,i,s,c,m){let h=a.loc;e.useProgram(a.p),e.bindVertexArray(o),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.disable(e.BLEND),e.depthMask(!0),e.uniform4fv(h.bones,n.bones);let g=n.mirror?-1:1;e.uniform4f(h.view,n.at[0],n.at[1],n.scale,n.camera??55),e.uniform2f(h.turn,Math.cos(n.turn??0),Math.sin(n.turn??0)),e.uniform4f(h.page,c,m,(n.outline??1.5)/n.scale,g);let _=n.light;e.uniform3f(h.light,_[0]*g,_[1],_[2]);let v=Math.abs(_[1])>.9?[0,0,1]:[0,1,0],y=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],b=(e=>{let t=1/Math.hypot(...e);return e.map(e=>e*t)})(y(v,_)),x=y(_,b),S=n.center,C=new Float32Array([b[0]/19,x[0]/19,-_[0]/45,0,b[1]/19,x[1]/19,-_[1]/45,0,b[2]/19,x[2]/19,-_[2]/45,0,0,0,0,1]),w=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,-S[0],-S[1],-S[2],1]);e.uniformMatrix4fv(h.lightM,!1,j(C,w)),e.uniform3f(h.cPrint,...t),e.uniform3f(h.cDark,.03,.028,.026),e.uniform1f(h.grip,n.grip??0),e.uniform1i(h.pass,2),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,null),e.uniform1i(h.shadow,0),e.bindFramebuffer(e.FRAMEBUFFER,f),e.viewport(0,0,u,u),e.clear(e.DEPTH_BUFFER_BIT),e.disable(e.CULL_FACE),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.5,3),e.drawElements(e.TRIANGLES,r.idx.length,l,0),e.disable(e.POLYGON_OFFSET_FILL),e.enable(e.CULL_FACE),e.bindTexture(e.TEXTURE_2D,d),e.clearColor(0,0,0,0);for(let[t,a]of[[1,i],[-1,s]]){e.uniform1i(h.side,t),e.bindFramebuffer(e.FRAMEBUFFER,p.fb),e.viewport(0,0,p.w,p.h),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT);let i=n.mirror?e.CW:e.CCW;e.frontFace(i),e.uniform1i(h.pass,0),e.cullFace(e.BACK),e.drawElements(e.TRIANGLES,r.idx.length,l,0),e.uniform1i(h.pass,1),e.cullFace(e.FRONT),e.drawElements(e.TRIANGLES,r.idx.length,l,0),e.bindFramebuffer(e.READ_FRAMEBUFFER,p.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fb),e.blitFramebuffer(0,0,p.w,p.h,0,0,p.w,p.h,e.COLOR_BUFFER_BIT,e.NEAREST)}e.frontFace(e.CCW),e.cullFace(e.BACK),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.bindVertexArray(null)}return{resize:h,render:g,triangles:r.idx.length/3}}var M={blade:[286,-28,430,56],guard:[-122,-14,244,28]},N=2.6,P=4;function re(r){let i=new n,a=new e(296,3),o=296,s=1,c=1,l=9.6;for(let n=0;n<9;n++){let r=25*s,u=n?l:3,d=l+c*6.6*s,f=[o,u];a.c(o+r*.2,n?l+c*5.4*s:3,o+r*.3,d,o+r*.52,d).c(o+r*.74,d,o+r*.84,l+c*4.4*s,o+r,l),i.curl(new e(f[0]+r*.9,l+c*3*s).c(f[0]+r*.98,l-c*2.6*s,f[0]+r*.72,l-c*7.4*s,f[0]+r*.44,l-c*5.2*s).s(3.9*s,1.7*s,.62,c),t(.4,.85,.55,.4),1.7*s,[0,1]),i.flame(f[0]+r*.56,d,c*.5,8*s,-c*.3,.95*s,[0,1]),i.flame(f[0]+r*.3,l+c*4.6*s,c*1.9,5.4*s,c*.3,.75*s,[0,1]),o+=r,s*=.93,c=-c}i.stroke(a,t(.5,1,.45,.3),[0,1]),i.flame(o-1,l,-.12,26,-.12,1.2,[0,1]).flame(o-3,l,.1,15,.22,.9,[0,1]),i.stroke(new e(o-40,3.6).c(o+40,5.2,o+110,4,o+170,1.2),t(.2,.6,.2),[0,1]);let u=(t,n,i,a)=>{let o=new e(t,r(t)-i);for(let e=t+2;e<=n;e+=2)o.p.push([e,r(e)-i-a*Math.abs(Math.sin((e-318)*Math.PI/30))*Math.max(0,1-(e-318)/190)]);return o};i.stroke(u(318,660,3.4,2.6),t(.5,.62,.15,.3),[0,1]),i.stroke(u(330,470,6,2.6),t(.15,.42,.1,.3),[0,1]);for(let e=0;e<6;e++)i.dot(318+e*30,r(318+e*30)-6.6,.95-e*.06,[0,1]);return i.mirror(([e,t])=>[e,-t])}function ie(){let t=new n;for(let e=0;e<9;e++)t.flame(27+e*8,.8,.5,8.4,-.2,.95,[0,1]);return t.stroke(new e(24,5.6).c(50,4.4,76,4,96,5.6),.32,[0,1]),t.curl(new e(99,1).c(104,1.4,109,3,110,5.4).s(2.6,1.3,.7,1),.6,1.1,[0,1]),t.dot(104,7.2,.8,[0,1]),t.mirror(([e,t])=>[e,-t]).flame(100,0,0,13,0,1.2,[0,1]),t.mirror(([e,t])=>[-e,t])}function ae(e){let t=document.createElement(`canvas`),n=Math.ceil(M.blade[2]*N),r={},i=[[`blade`,re(e)],[`guard`,ie()]];t.width=n,t.height=Math.ceil((M.blade[3]+M.guard[3])*N)+12;let a=t.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,t.width,t.height),a.globalCompositeOperation=`lighter`;let o=P;for(let[e,n]of i){let[i,s,,c]=M[e],l=n.whole();a.save(),a.translate(-i*N,o-s*N),a.scale(N,N),a.strokeStyle=`#0f0`,a.lineWidth=2.6,a.lineJoin=`round`,a.stroke(l),a.fillStyle=`#f00`,a.fill(l),a.restore(),r[e]=[N/t.width,N/t.height,-i*N/t.width,(o-s*N)/t.height],o+=Math.ceil(c*N)+P}return{canvas:t,at:r}}var F={facet:0,grip:1,lathe:2,stem:3,leaf:4,petal:5,heart:6,shade:7},I=99,L=(e,t,n)=>e+(t-e)*n,R=(e,t,n)=>(n=Math.min(Math.max((n-e)/(t-e),0),1),n*n*(3-2*n)),z=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],B=(e,t)=>z(e,t,-1),V=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],H=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],U=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},W=e=>t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,i]=[e[n],e[n+1]];return L(r[1],i[1],Math.min(Math.max((t-r[0])/(i[0]-r[0]),0),1))},G=[[240,17],[262,16.5],[276,18],[288,23],[296,29],[304,39],[307.5,29],[313,24.8],[322,23.6],[340,24],[400,24.4],[450,23.4],[500,21.6],[550,19],[600,15.8],[650,11.8],[700,6.6],[730,2.6],[747,0]],K=W(G);function oe(){let e={pos:[],nrm:[],uv:[],edge:[],info:[],base:[],idx:[]},t=0,n=(n,r,i,a,o,s=0,c=n)=>(e.pos.push(...n),e.nrm.push(...r),e.uv.push(...i),e.edge.push(...a),e.info.push(o,s,t),e.base.push(...c),e.pos.length/3-1),r=t=>e.pos.slice(t*3,t*3+3),i=t=>e.nrm.slice(t*3,t*3+3),a=(t,n,a)=>{let o=V(B(r(n),r(t)),B(r(a),r(t)));e.idx.push(...H(o,z(z(i(t),i(n)),i(a)))<0?[t,a,n]:[t,n,a])},o=e=>e.forEach((t,n)=>n&&t.forEach((r,i)=>i&&(a(e[n-1][i-1],t[i-1],t[i]),a(e[n-1][i-1],t[i],e[n-1][i])))),s=(e,r,i,a)=>{t++;for(let t of[-1,1])for(let s of[-1,1]){let c=i.dir([0,t*Math.sin(r),s*Math.cos(r)]);o(e.map(([e,r,o,l=0])=>[n(i.at([e,l,s*o]),c,[e,0],[r,0,a(e)],F.facet),n(i.at([e,l+t*r,0]),c,[e,t*r],[0,r,a(e)],F.facet)]))}};s([...new Set([...G.map(e=>e[0]),...Array.from({length:50},(e,t)=>240+t*10)])].sort((e,t)=>e-t).map(e=>[e,K(e),7*Math.min(1,K(e)/20)]),.58,{at:e=>e,dir:e=>e},()=>I);let c=W([[0,9],[18,7.6],[55,6],[88,6.6],[106,9.2],[115,12.5],[120,9]]);s(Array.from({length:49},(e,t)=>-120+t*5).map(e=>[e,c(Math.abs(e)),Math.abs(e)>119?0:9,232+9*(e/120)**2]),.62,{at:([e,t,n])=>[t,e,n],dir:([e,t,n])=>[t,e,n]},e=>120-Math.abs(e));for(let e of[-1,1]){t++;let r=[234,0,19*e],i=[[284,0,6*e],[234,23,5*e],[196,0,11*e],[234,-23,5*e]];i.forEach((t,o)=>{let s=i[(o+1)%4],c=U(V(B(t,r),B(s,r)));c[2]*e<0&&(c=c.map(e=>-e)),c=U([c[0]*.9,c[1]*1.1,c[2]]);let l=Math.hypot(...V(B(t,r),B(s,r))),u=[Math.hypot(...B(t,s)),Math.hypot(...B(s,r)),Math.hypot(...B(t,r))].map(e=>l/e);a(...[r,t,s].map((e,t)=>n(e,c,[e[0],e[1]],[0,1,2].map(e=>e===t?u[e]:0),F.facet)))})}let l=(e,r,i=28)=>{t++,o(r.map(([t,a],o)=>{let s=r[Math.max(o-1,0)],c=r[Math.min(o+1,r.length-1)],l=U([c[0]-s[0],c[1]-s[1],0]);return Array.from({length:i+1},(o,s)=>{let c=2*Math.PI*s/i,u=Math.cos(c),d=Math.sin(c);return n([t,a*u,a*d],U([-l[1],l[0]*u,l[0]*d]),[t,s/i],[t-r[0][0],r[r.length-1][0]-t,I],e)})}))},u=(e,t,n,r,i=10)=>Array.from({length:i+1},(a,o)=>{let s=o/i;return[L(e,t,.5-.5*Math.cos(Math.PI*s)),n+(r-n)*Math.sin(Math.PI*s)**.8]});l(F.grip,Array.from({length:21},(e,t)=>[104+t*5.6,11.4+1.9*Math.sin(Math.PI*(t/20)**.8)])),l(F.lathe,u(41,55,.1,7.2,12)),l(F.lathe,u(53,59,4,6,6)),l(F.lathe,u(57,99,5,16.5,18)),l(F.lathe,u(97,106,10,14,8)),l(F.lathe,u(208,219,10,14.5,8));let d=(e,r,i,a,s,c,l,{grow:u=0,bend:d=0,cup:f=0,blunt:p=0,from:m=r}={})=>{t++,a=U(B(a,i.map(e=>e*H(a,i))));let h=V(i,a),g=e=>c*Math.sin(Math.PI*e**(p?1.35:.7))**(p?.62:1.05);o(Array.from({length:11},(t,o)=>{let c=o/10,_=g(Math.min(c,.999))+u,v=c*(s+2*u)-u;return[-1,-.5,0,.5,1].map(t=>{let o=d*c*c+f*t*t*_,g=p?.07*s*R(.8,1,c)*(1-Math.abs(t)):0,y=z(z(z(r,i,v-g),h,t*_),a,o);return n(y,U(z(a,h,-f*t*1.4)),[c,t],[(1-Math.abs(t))*_,Math.abs(t)*_,I],u?F.shade:e,l,m)})}))},f=(e,t,n,r,i)=>{for(let a of[1.7,0])d(F.leaf,e,U(t),n,r,r*.24,i,{grow:a,bend:-r*.16,cup:.22})},p=(e,r,i,a,s,c=5)=>{r=U(r);let l=U(V(r,[.3,1,.2])),u=V(r,l);for(let t=0;t<c;t++){let n=a+t*2*Math.PI/c+.2*Math.sin(t*2.4+a*3),o=U(z(z([0,0,0],l,Math.cos(n)),u,Math.sin(n))),f=i*(1+.16*Math.sin(t*2.7+a*5)),p=z(e,o,i*.1);for(let n of[1.7,0])d(F.petal,p,U(z(o,r,.3)),r,f,f*(.4+.05*Math.sin(t*3.1+a)),s+.012*t,{grow:n,bend:-f*.22,cup:.3,blunt:1,from:e})}t++;let f=z(e,r,1.2);o(Array.from({length:5},(t,r)=>Array.from({length:9},(t,a)=>{let o=Math.PI*r/4,c=Math.PI*a/4,l=[Math.sin(o)*Math.cos(c),Math.sin(o)*Math.sin(c),Math.cos(o)];return n(z(f,l,i*.13),l,[r,a],[I,I,I],F.heart,s+.05,e)})))},m=(e,r,i,s,c,l,u=0)=>{t++;let d=Array.from({length:r+1},(t,n)=>e(n/r)),f=d.map((e,t)=>U(B(d[Math.min(t+1,r)],d[Math.max(t-1,0)]))),p=U(V(f[0],[0,0,1])),m=0,h=u,g=1,_=d.map((e,t)=>(p=U(B(p,f[t].map(e=>e*H(p,f[t])))),[p,V(f[t],p)]));o(d.map((e,t)=>{let a=t/r,o=t===r?.05:L(i,s,a);return Array.from({length:8},(r,i)=>{let s=2*Math.PI*i/7,u=z(_[t][0].map(e=>e*Math.cos(s)),_[t][1],Math.sin(s));return n(z(e,u,o),u,[t,i/7],[I,I,I],F.stem,L(c,l,a),e)})})),u&&d.forEach((e,t)=>{if(!t||t>r-3||(m+=Math.hypot(...B(e,d[t-1])),m<h))return;h+=u,g=-g;let i=U([0,e[1],e[2]]),o=U(z(V(f[t],i).map(e=>e*g),i,.35)),s=t/r,p=11*L(1,.65,s),_=z(z(e,o,p),f[t],-p*.45),v=V(f[t],o),y=[[1,0],[-.5,.87],[-.5,-.87]].map(([n,r])=>z(z(e,f[t],n*p*.32),v,r*p*.2));y.forEach((t,r)=>{let i=y[(r+1)%3],o=U(B(z(t,i).map(e=>e/2),e));a(...[t,i,_].map(t=>n(t,o,[0,0],[I,I,I],F.stem,L(c,l,s)+.02,e)))})})},h=(e,t,n,r,i,a)=>o=>{let s=L(e,t,o),c=n+2*Math.PI*r*o;return[s,i(s,o)*Math.cos(c),a(s)*Math.sin(c)]},g=(e,t,n,r,i,a=1)=>{let o=Math.atan2(t[1],t[0]),s=[e];for(let e=1;e<=26;e++){let t=e/26,i=o+n*t**1.8*5.2;s.push(z(s[e-1],[Math.cos(i),Math.sin(i),.12],r/26*(1.25-.8*t)))}m(e=>s[Math.round(e*26)],26,a,a*.45,i,i+.12)},_=h(250,716,.55,2.5,(e,t)=>K(e)*.96+5+9*Math.sin(Math.PI*Math.min(t*1.08,1))+5*Math.sin(t*17),e=>9+K(e)*.12);m(_,190,2.1,1,0,.78,27);let v=(e,t,n)=>r=>{let i=(r*Math.PI-t)/(2*Math.PI*n);return[e(i),i]},y=v(_,.55,2.5),b=Math.sign;[[1,19,.3,-.35],[2,0],[3,21,.7,.2],[4,15,.2,-.5],[5,11,.9,.4]].forEach(([e,t,n,r])=>{let[i,a]=y(e),o=b(i[1]),s=z(i,[3,o*t*.8,3]);t&&(m(e=>z(i,B(s,i),e),5,1.2,.9,a*.78,a*.78+.05),p(s,[r,o*.55,1],t,n,a*.78+.07)),f(z(_(a+.022),[0,0,1]),[.9,o*.75,.1],[-.1,-o*.2,1],25-e*1.6,a*.78+.05),f(z(_(a-.03),[0,0,1]),[-.75,o*.8,.15],[.1,-o*.15,1],21-e*1.4,a*.78+.02),g(_(a+.045),[.8,o,0],-o,40-3*e,a*.78+.08,.95)});let x=h(262,664,3.5,2.05,(e,t)=>K(e)*.94+3+6*Math.sin(Math.PI*t)+3*Math.sin(t*23),e=>8+K(e)*.1);m(x,150,1.15,.55,.06,.8,19);let S=v(x,3.5,2.05);[2,3,4,5].forEach(e=>{let[t,n]=S(e),r=b(t[1]),i=.06+n*.74;f(t,[.8,r*.7,.1],[0,-r*.2,1],19-e,i+.04),f(z(x(n-.035),[0,0,1]),[-.5,r,.1],[0,-r*.2,1],16-e,i+.02),f(z(x(n+.05),[0,0,1]),[.95,r*.35,.1],[0,-r*.2,1],14-e*.8,i+.06),g(x(n-.06),[-.7,r,0],r,30-2*e,i+.03,.75);let a=z(t,[9,r*13,2]);m(e=>z(z(t,B(a,t),e),[0,0,2*Math.sin(Math.PI*e)]),6,.8,.7,i+.03,i+.08),p(a,[.7,r*.8,.55],7.5,e,i+.09,4)}),g(_(1),[1,b(_(1)[1]-_(.985)[1])*.6,0],1,30,.8,.9);let C=e=>L(15,21,R(120,60,e)),w=2.2,T=h(222,58,w,1.5,(e,t)=>C(e)+2+3*Math.sin(t*13),e=>C(e));m(T,90,1.9,1.1,.02,.5,30);let E=v(T,w,1.5);[[1,16,.5,.4],[2,18,1.3,-.3],[3,20,.1,-.45]].forEach(([e,t,n,r])=>{let[i,a]=E(e),o=b(i[1]),s=z(i,[-4,o*t*.95,4]);m(e=>z(i,B(s,i),e),5,1.2,.9,.02+a*.48,.07+a*.48),p(s,[r,o*.55,1],t,n,.09+a*.48),f(z(T(a+.05),[0,0,1]),[-.85,o*.8,.1],[.1,-o*.2,1],24,.06+a*.48),e>1&&f(z(T(a-.07),[0,0,1]),[.6,o,.1],[0,-o*.2,1],20,.04+a*.48)});for(let e of[.24,.46,.68,.9]){let t=T(e),n=b(t[1]);g(t,[-.4,n,0],n,26,.04+e*.48,.75),f(z(t,[0,0,1]),[-.2,n,.1],[0,-n*.2,1],15,.05+e*.48)}let D=T(1),O=b(D[1]);return g(D,[-1,O*.5,0],O,62,.5,1.1),g(T(.93),[-.8,O,0],-O,52,.48,1),g(T(.8),[-.7,-O,0],O,46,.42,1),e}var q=[-50,-160,850,320],J=[-.499,-.679,.539],Y=2400,se=2.6,X=15,ce=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNrm;
layout(location = 2) in vec2 aUV;
layout(location = 3) in vec3 aEdge;     // расстояния до рёбер
layout(location = 4) in vec3 aInfo;     // вид детали, когда вырастает, номер
layout(location = 5) in vec3 aBase;     // точка, из которой вырастает
uniform vec4 box;
uniform vec4 spin;                      // cos, sin поворота вокруг оси; cos, sin наклона к зрителю
uniform float g, t, amp, rim;           // рост лозы; время и размах её качания; толщина контура
uniform int pass;
out vec3 vNrm, vEdge, vLoc;
out vec2 vUV;
flat out vec2 vInfo;
void main() {
  int kind = int(aInfo.x + 0.5);
  vec3 p = aPos;
  float edge = pass == 1 ? rim : 0.0;
  if (kind >= ${F.stem}) {
    float k = clamp((g * 1.16 - aInfo.y) / 0.14, 0.0, 1.0);
    // цветок и лист раскрываются с лёгким перелётом
    float m = k - 1.0;
    k = kind == ${F.stem} ? k * k * (3.0 - 2.0 * k) : (k <= 0.0 ? 0.0 : 1.0 + 2.1 * m * m * m + 1.1 * m * m);
    p = aBase + (p - aBase) * k;
    float reach = clamp((length(aBase.yz) - 14.0) / 60.0, 0.0, 1.0) + 0.012 * length(p - aBase);
    float ph = 6.2831853 * (aBase.x / 170.0 - t / 1.9);
    p += amp * reach * vec3(0.6 * cos(ph * 0.8 + 1.3), sin(ph) * sign(aBase.y), 0.8 * cos(ph));
    if (pass == 1 && kind > ${F.stem}) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    edge *= min(k * 2.0, 1.0);
  }
  p += aNrm * edge;
  vLoc = aPos;
  mat3 R = mat3(1.0, 0.0, 0.0,  0.0, spin.x, spin.y,  0.0, -spin.y, spin.x);
  mat3 Q = mat3(spin.z, 0.0, -spin.w,  0.0, 1.0, 0.0,  spin.w, 0.0, spin.z);
  vec3 w = Q * R * (p - vec3(259.0, 0.0, 0.0));
  vNrm = Q * R * aNrm;
  vEdge = aEdge; vUV = aUV; vInfo = vec2(aInfo.x, aInfo.z);
  float k = ${Y}.0 / (${Y}.0 - w.z);
  vec2 q = (w.xy * k + vec2(259.0, 0.0) - box.xy) / box.zw;
  // тёмная подложка листа и лепестка — всегда за ними, с какой стороны ни смотри
  gl_Position = vec4(q * 2.0 - 1.0, -w.z / 700.0 + (pass == 1 ? 0.0015 : 0.0) + (kind == ${F.shade} ? 0.003 : 0.0), 1.0);
}`,le=`#version 300 es
precision highp float;
precision highp int;
in vec3 vNrm, vEdge, vLoc;
in vec2 vUV;
flat in vec2 vInfo;
uniform int pass;
uniform float px, pk;                   // пикселей текстуры на пиксель экрана; розовое
uniform vec3 light;
uniform vec4 box;
uniform sampler2D etch;                 // гравировка (swordEtch.js) и где в ней клинок и гарда
uniform vec4 etchBlade, etchGuard;
out vec4 o;
${k}
float grad(float d) { return max(length(vec2(dFdx(d), dFdy(d))), 1e-5) * px; }
// линия вдоль d = 0, полуширина w — в пикселях экрана
float line(float d, float w) { return 1.0 - smoothstep(w - 0.5, w + 0.5, abs(d) / grad(d)); }
void main() {
  if (pass == 1) { o = vec4(0.0, 1.0, 0.0, 1.0); return; }
  int kind = int(vInfo.x + 0.5);
  float sd = vInfo.y;
  vec3 N = normalize(vNrm);
  if (kind >= ${F.leaf} && kind != ${F.heart} && N.z < 0.0) N = -N;
  float nl = dot(N, light), lit = smoothstep(0.0, 0.95, nl);
  float ink = 0.0, pink = 0.0;
  // бумага: линии местами истончаются
  float worn = n2(vLoc.xy * vec2(0.055, 0.11) + sd * 3.7);
  float thin = 0.75 + 0.5 * worn;
  if (kind == ${F.facet}) {
    // блик: грань вспыхивает, когда её плоскость ловит свет, и бежит вдоль меча
    vec3 V = normalize(vec3((vec2(259.0, 0.0) - vLoc.xy) / ${Y}.0 * 2.5, 1.0));
    float spec = smoothstep(0.955, 0.995, dot(N, normalize(light + V)));
    float across = vUV.y, id = floor(across / 2.5);
    float depth = clamp(vEdge.y / max(vEdge.x + vEdge.y, 1.0), 0.0, 1.0);        // 0 у ребра, 1 у лезвия
    // каждая линия штриха — своей длины: где-то сплошная, где-то сходит на нет
    float streak = 0.65 * n1(vUV.x / 70.0 + h1(id + sd * 5.0) * 40.0) + 0.35 * n1(vUV.x / 19.0 + h1(id * 1.7 + sd) * 40.0);
    float w = lit * lit * mix(0.12, 0.95, depth * depth) * smoothstep(0.25, 0.6, streak);
    w = mix(w, 1.4, spec);
    // гравировка: линии ярче на свету, штрих вокруг них расступается
    bool gem = sd > 2.5;                                  // пирамида перекрестья
    vec4 em = sd < 1.5 ? etchBlade : etchGuard;
    vec3 cut = gem ? vec3(0.0) : texture(etch, vUV * em.xy + em.zw, -0.35).rgb;
    w *= 1.0 - 0.85 * cut.g;
    float c = across / 2.5;
    ink = hatch(c + 0.12 * (n1(vUV.x * 0.05 + id) - 0.5), w, grad(c)) * smoothstep(0.02, 0.22, w);
    ink = max(ink, line(vEdge.x, 1.4 * thin));
    ink = max(ink, line(vEdge.x - 3.2, 0.5 * thin) * 0.55 * step(6.0, vEdge.x + vEdge.y));
    ink = max(ink, line(vEdge.y, 0.75 * thin) * (0.55 + 0.45 * lit));
    ink = max(ink, line(vEdge.z, 1.1 * thin));
    ink = max(ink, smoothstep(0.08, 0.72, cut.r) * (0.74 + 0.26 * lit));
    if (gem) {
      // грани в гранях и штрих к вершине
      float m = min(vEdge.x, min(vEdge.y, vEdge.z));
      ink = max(ink * step(0.02, w), max(line(m, 1.0 * thin), max(line(m - 2.6, 0.55 * thin), line(m - 4.6, 0.4) * 0.6)));
      ink = max(ink, hatch(vUV.x / 2.3, lit * 0.55 * smoothstep(5.0, 7.0, m), grad(vUV.x / 2.3)));
    }
  } else if (kind == ${F.grip}) {
    // оплётка: двойной шнур крест-накрест, между ним — кожа в мелкий штрих, по кромке стежки
    float a = vUV.x / 13.0 + vUV.y * 2.0, b = vUV.x / 13.0 - vUV.y * 2.0;
    float w = (0.022 + 0.04 * lit) * thin;
    float da = abs(fract(a) - 0.5), db = abs(fract(b) - 0.5), ga = grad(a), gb = grad(b);
    float over = step(0.5, fract(floor(a) * 0.5 + floor(b) * 0.5));                 // какой шнур сверху
    float la = 1.0 - smoothstep(w, w + ga, abs(da - 0.13)), lb = 1.0 - smoothstep(w, w + gb, abs(db - 0.13));
    float ia = 1.0 - smoothstep(0.13, 0.13 + ga, da), ib = 1.0 - smoothstep(0.13, 0.13 + gb, db);
    ink = max(la * (1.0 - over * ib), lb * (1.0 - (1.0 - over) * ia)) * (0.45 + 0.55 * lit);
    float hs = vUV.x / 1.9 + vUV.y * 2.0;
    ink = max(ink, hatch(hs, 0.5 * lit * thin * (1.0 - max(ia, ib)), grad(hs)) * 0.8);
    ink = max(ink, line(N.z, 2.4 * thin));
  } else if (kind == ${F.lathe}) {
    float c = vUV.y * 26.0;
    ink = hatch(c, lit * 0.95 * thin, grad(c));
    ink = max(ink, line(N.z, 2.4 * thin));
    ink = max(ink, max(line(vEdge.x, 0.9), line(vEdge.y, 0.9)) * 0.8);
    // пояски на навершии: тёмная бороздка между двумя светлыми линиями
    float q = min(abs(vUV.x - 67.0), abs(vUV.x - 88.5));
    float groove = 1.0 - smoothstep(1.7, 2.3, q);
    ink = max(ink * (1.0 - groove), max(line(q - 2.1, 0.7), line(q, 0.4) * 0.7) * step(q, 4.0) * (0.4 + 0.6 * lit));
    float bead = length(vec2(fract(vUV.y * 14.0) - 0.5, (vUV.x - 77.7) / 6.0));
    ink = max(ink * (1.0 - smoothstep(0.5, 0.42, bead) * step(0.02, lit)), line(bead - 0.36, 0.55) * (0.25 + 0.75 * lit));
  } else if (kind == ${F.stem}) {
    ink = mix(0.28, 1.0, smoothstep(-0.15, 0.35, nl));
  } else if (kind == ${F.leaf}) {
    // лист: зубчатый контур, прожилка, боковые жилки; освещённая половина — в штрих
    float c = (vUV.x * 1.3 - abs(vUV.y) * 0.5) * 5.0;
    float side = step(0.0, vUV.y * light.y + 0.02);
    ink = max(line(vEdge.x - 0.35 * abs(sin(vUV.x * 22.0)), 1.05 * thin), line(vEdge.y, 0.8) * step(vUV.x, 0.93));
    ink = max(ink, lineAt(c, 0.09 + 0.05 * lit, grad(c)) * (0.55 + 0.35 * lit) * step(0.06, vUV.x));
    float f = c * 3.0;
    ink = max(ink, lineAt(f, 0.26 * lit * side, grad(f)) * 0.75);
  } else if (kind == ${F.petal}) {
    // лепесток: контур, жилки от сердцевины; розовое — к краю, тень у сердцевины и на дальней половине
    float av = abs(vUV.y);
    float vein = min(av, abs(av - 0.42 - 0.12 * vUV.x));
    ink = max(line(vEdge.x, 1.05 * thin), line(vein, 0.5) * (1.0 - smoothstep(0.4, 0.66, vUV.x + 0.3 * av)) * 0.9);
    float s = smoothstep(0.22, 0.95, vUV.x + 0.25 * (worn - 0.5));
    pink = pk * s * mix(0.6, 0.95, lit) * smoothstep(0.05, 0.35, pk * 1.35 - vUV.x);
  } else if (kind == ${F.heart}) {
    ink = 0.4 + 0.6 * smoothstep(0.1, 0.6, nl);
  }
  // редкие сколы краски
  ink *= 1.0 - 0.6 * smoothstep(0.80, 0.93, n2(vLoc.xy * vec2(0.16, 0.30) + sd * 7.1));
  o = vec4(clamp(ink, 0.0, 1.0), 1.0, pink, 1.0);
}`,ue=`
vec3 swordTap(sampler2D tx, vec2 q, vec2 dx, vec2 dy, float lod) {
  const vec4 box = vec4(${q.map(e=>e.toFixed(1)).join(`, `)});
  vec3 c = vec3(0.0);
  for (int k = 0; k < 4; k++) {
    vec2 e = (q + dx * (float(k & 1) - 0.5) * 0.5 + dy * (float(k >> 1) - 0.5) * 0.5 - box.xy) / box.zw;
    if (all(greaterThan(e, vec2(0.0))) && all(lessThan(e, vec2(1.0)))) c += textureLod(tx, e, max(lod - 1.0, 0.0)).rgb;
  }
  return c * 0.25;
}`;function de(e,t){let n=oe(),r=t(e,ce,le),i=e.createVertexArray();if(e.bindVertexArray(i),[[n.pos,3],[n.nrm,3],[n.uv,2],[n.edge,3],[n.info,3],[n.base,3]].forEach(([t,n],r)=>{e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t),e.STATIC_DRAW),e.enableVertexAttribArray(r),e.vertexAttribPointer(r,n,e.FLOAT,!1,0,0)}),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(n.idx),e.STATIC_DRAW),n.pos.length/3>65535)throw Error(`меч: вершин больше 65535`);e.bindVertexArray(null);let a=ae(K),o=e.createTexture();e.activeTexture(e.TEXTURE0+X),e.bindTexture(e.TEXTURE_2D,o),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,a.canvas),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.activeTexture(e.TEXTURE0),e.useProgram(r.p),e.uniform1i(r.loc.etch,X),e.uniform4f(r.loc.etchBlade,...a.at.blade),e.uniform4f(r.loc.etchGuard,...a.at.guard);let s=Math.min(e.getParameter(e.MAX_SAMPLES),4),c=0,l=0,u=0,d=null,f=null,p=``;function m(t){let n=Math.min(t*2,se);if(n===c)return;c=n,l=Math.round(q[2]*c),u=Math.round(q[3]*c),p=``,d&&([d.c,d.d].forEach(t=>e.deleteRenderbuffer(t)),[d.fb,f.fb].forEach(t=>e.deleteFramebuffer(t)),e.deleteTexture(f.tx));let r=t=>{let n=e.createRenderbuffer();return e.bindRenderbuffer(e.RENDERBUFFER,n),e.renderbufferStorageMultisample(e.RENDERBUFFER,s,t,l,u),n};d={c:r(e.RGBA8),d:r(e.DEPTH_COMPONENT24),fb:e.createFramebuffer()},e.bindFramebuffer(e.FRAMEBUFFER,d.fb),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d.c),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,d.d),f={tx:e.createTexture(),fb:e.createFramebuffer()},e.bindTexture(e.TEXTURE_2D,f.tx),e.texStorage2D(e.TEXTURE_2D,Math.floor(Math.log2(Math.max(l,u)))+1,e.RGBA8,l,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,f.fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,f.tx,0)}function h({roll:t=0,pitch:a=0,dir:o=[0,1],grow:s=1,pink:m=1,sway:h=0,amp:g=0,scale:_}){let v=[t,a,...o,s,m,h,g,_].map(e=>e.toFixed(4)).join();if(v===p)return f.tx;p=v;let y=r.loc,b=c/_;return e.useProgram(r.p),e.bindVertexArray(i),e.uniform4f(y.box,...q),e.uniform4f(y.spin,Math.cos(t),Math.sin(t),Math.cos(a),Math.sin(a)),e.uniform1f(y.g,s),e.uniform1f(y.t,h),e.uniform1f(y.amp,g),e.uniform1f(y.rim,1.5/_),e.uniform1f(y.px,b),e.uniform1f(y.pk,m),e.uniform3f(y.light,J[0]*o[0]+J[1]*o[1],-J[0]*o[1]+J[1]*o[0],J[2]),e.bindFramebuffer(e.FRAMEBUFFER,d.fb),e.viewport(0,0,l,u),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1i(y.pass,0),e.drawElements(e.TRIANGLES,n.idx.length,e.UNSIGNED_SHORT,0),e.uniform1i(y.pass,1),e.enable(e.CULL_FACE),e.cullFace(e.FRONT),e.drawElements(e.TRIANGLES,n.idx.length,e.UNSIGNED_SHORT,0),e.cullFace(e.BACK),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.bindFramebuffer(e.READ_FRAMEBUFFER,d.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,f.fb),e.blitFramebuffer(0,0,l,u,0,0,l,u,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindTexture(e.TEXTURE_2D,f.tx),e.generateMipmap(e.TEXTURE_2D),e.bindVertexArray(null),f.tx}return{resize:m,render:h,get scale(){return c},triangles:n.idx.length/3}}var Z={cut:[2.62,3.46],toss:[3.6,4.1],impact:4.2,vines:[3,5.7],pink:[4.6,6.35]},Q=(e,[t,n])=>Math.min(Math.max((e-t)/(n-t),0),1),$=e=>(e=Math.min(Math.max(e,0),1),e*e*(3-2*e));function fe(e){let t=1-Q(e,Z.cut),n=Q(e,Z.toss),r=Math.max(e-Z.impact,0);return{roll:-Math.PI*t**2.2+2*Math.PI*$(n)+.3*Math.exp(-r/.15)*Math.sin(2*Math.PI*6.5*r),pitch:.62*Math.sin(Math.PI*$(n))**2+.1*Math.exp(-r/.12)*Math.sin(2*Math.PI*5*r)}}var pe=e=>({grow:Q(e,Z.vines),pink:Q(e,Z.pink),sway:e,amp:1.2+2.2*(1-$((e-Z.vines[1])/.8))});export{de as a,y as c,T as d,b as f,S as h,ue as i,w as l,ee as m,pe as n,ne as o,E as p,q as r,C as s,fe as t,x as u};