import{a as e}from"./index-Dnmo6X-r.js";import{a as t,i as n,n as r,r as i,t as a}from"./swordMotion-BxI3k4PM.js";var o=`#version 300 es
in vec2 c;
uniform vec4 rect;      // x, y, w, h — в «краевых» координатах страницы (пиксель i = [i, i+1])
uniform float s;
uniform vec2 sizeS, off;   // off — где в кадре начинается страница: на широком экране кадр больше неё
out vec2 vPage;
void main() {
  vec2 page = rect.xy + c * rect.zw;
  vPage = page;
  vec2 e = (page * s + off) / sizeS;
  gl_Position = vec4(e.x * 2.0 - 1.0, 1.0 - e.y * 2.0, 0.0, 1.0);
}`,s=`#version 300 es
precision highp float;
precision highp int;    // иначе на части драйверов int 16-битный, и шум на хэше ломается
uniform float s;
uniform vec2 sizeS, off;
vec2 pagePy() { return (vec2(gl_FragCoord.x, sizeS.y - gl_FragCoord.y) - off) / s - 0.5; }
vec2 rtUV(vec2 q) { vec2 e = (q + 0.5) * s + off; return vec2(e.x / sizeS.x, 1.0 - e.y / sizeS.y); }
float smooth01(float x) { x = clamp(x, 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
// холст отдаёт обычный (не предумноженный) цвет: часть сборок Chrome при копировании
// предумноженного WebGL-холста на страницу умножала цвет на альфу второй раз — всё темнело
vec4 straight(vec3 P, float A) { return vec4(A > 1e-5 ? P / A : vec3(0.0), A); }
`,c=`${s}
uniform sampler2D atlas, inkMap;   // atlas: разводы, карта налива; inkMap: рисунок буквы
uniform vec2 atlasSize;
uniform vec4 rect;
uniform vec2 atlasXY;
uniform float p, soft, wet;
in vec2 vPage;
out vec4 o;
void main() {
  vec2 uv = (atlasXY + vPage - rect.xy) / atlasSize;
  vec3 a = texture(atlas, uv).rgb;
  float ink = texture(inkMap, uv).r, stain = a.g, field = a.b;
  float f = p * (1.0 + soft + wet);
  float q = smooth01((f - field) / soft);
  float body = ink * q;
  float d = f - field;
  float e = d > 0.0 ? d / wet : d / (wet * 0.25);
  float band = exp(-e * e);
  band *= 1.0 - smooth01((p - 0.9) / 0.1);
  o = vec4(max(body, stain * band * 1.25), 0.0, 0.0, 0.0);
}`,l=`#version 300 es
in vec2 c;
uniform vec4 at;        // где на странице острие и куда оно смотрит
uniform float s;
uniform vec2 sizeS, off;
out vec2 vSrc;
void main() {
  const vec4 box = vec4(${i.map(e=>e.toFixed(1)).join(`, `)});
  vSrc = box.xy + c * box.zw;
  vec2 dst = at.xy + at.zw * (vSrc.x - 759.0) + vec2(-at.w, at.z) * vSrc.y + 0.5;
  vec2 e = (dst * s + off) / sizeS;
  gl_Position = vec4(e.x * 2.0 - 1.0, 1.0 - e.y * 2.0, 0.0, 1.0);
}`,u=`${s}
uniform sampler2D blade;    // чернила, силуэт, розовое (swordGL.js)
uniform float invN, lod;
in vec2 vSrc;
out vec4 o;
${n}
void main() { o = vec4(swordTap(blade, vSrc, dFdx(vSrc), dFdy(vSrc), lod), 0.0) * invN; }`,d=`${s}
uniform sampler2D rose;
uniform vec2 rsz;
uniform mat3 Minv;          // страница → спрайт
uniform float flipX, reveal, redK, lod;
out vec4 o;
// уровень детализации задаётся явно: выборка внутри ветвлений, производных там нет
vec3 rs(vec2 q) {
  if (q.x < -0.5 || q.y < -0.5 || q.x > rsz.x - 0.5 || q.y > rsz.y - 0.5) return vec3(0.0);
  if (flipX > 0.5) q.x = rsz.x - 1.0 - q.x;
  return textureLod(rose, (q + 0.5) / rsz, lod).rgb;
}
void main() {
  vec2 p = pagePy();
  vec3 a = rs((Minv * vec3(p, 1.0)).xy);
  float cs = a.b * reveal;
  // halo: cv2.dilate эллипсом 7×7 по силуэту на странице
  float hal = cs;
  for (int dy = -3; dy <= 3; dy++) {
    for (int dx = -3; dx <= 3; dx++) {
      int ady = dy < 0 ? -dy : dy, adx = dx < 0 ? -dx : dx;
      if (ady == 3 && adx != 0) continue;     // верх и низ ядра — одна точка
      if (ady == 2 && adx == 3) continue;
      hal = max(hal, rs((Minv * vec3(p + vec2(dx, dy), 1.0)).xy).b * reveal);
    }
  }
  o = vec4(a.r * reveal, max(hal, cs), a.g * redK, 0.0);
}`,f=`${s}
uniform vec2 at;
uniform float rb, bud;
out vec4 o;
void main() {
  vec2 p = pagePy();
  float r = length(vec2(p.x - at.x, (p.y - at.y) / 1.15));
  float disc = clamp(rb - r + 0.5, 0.0, 1.0) * bud;
  float ring = clamp(1.2 - abs(r - rb), 0.0, 1.0) * bud;
  o = vec4(ring, clamp(disc * 1.5, 0.0, 1.0), disc, 0.0);
}`,p=`${s}
uniform vec3 circ;          // центр, радиус
out vec4 o;
void main() {
  o = vec4(0.0, 0.0, 0.0, clamp(circ.z - length(pagePy() - circ.xy) + 0.5, 0.0, 1.0));
}`,m=`${s}
uniform sampler2D deco, halo;
uniform vec4 rect;
in vec2 vPage;
out vec4 o;
void main() {
  vec2 uv = (vPage - rect.xy) / rect.zw;
  o = vec4(texture(deco, uv).a, texture(halo, uv).a, 0.0, 0.0);
}`,h=`${s}
uniform float seed;
out vec4 o;
uint hash(uint x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16; return x; }
float u01(uint h) { return (float(h >> 8) + 0.5) / 16777216.0; }
float gauss(uvec2 q, uint k) {
  uint h = hash(q.x * 0x9E3779B1u ^ hash(q.y + 0x85EBCA77u * (k + 1u)) ^ uint(seed));
  float a = u01(h), b = u01(hash(h ^ 0x68E31DA4u));
  return sqrt(-2.0 * log(a)) * cos(6.28318530718 * b);
}
void main() {
  uvec2 q = uvec2(gl_FragCoord.xy);
  o = vec4(gauss(q, 0u), gauss(q, 1u), gauss(q, 2u), gauss(q, 3u));
}`,ee=`${s}
uniform sampler2D src;
uniform vec2 dir;
uniform vec4 sigma;        // по каналам, в пикселях цели
out vec4 o;
void main() {
  vec4 acc = vec4(0.0), wsum = vec4(0.0);
  for (int k = -6; k <= 6; k++) {
    vec4 w = exp(-0.5 * float(k * k) / max(sigma * sigma, vec4(1e-4)));
    acc += w * texelFetch(src, ivec2(gl_FragCoord.xy) + ivec2(dir) * k, 0);
    wsum += w;
  }
  o = acc / wsum;
}`,te=`${s}
uniform sampler2D blurred, blot;
uniform vec4 norm;          // делители до единичного разброса после размытия
out vec4 o;
void main() {
  vec4 n = texelFetch(blurred, ivec2(gl_FragCoord.xy), 0) / norm;
  vec2 p = pagePy();
  float bl = texture(blot, (p + 0.5) / vec2(1920.0, 1080.0)).r;
  float wear = 0.9 + 0.08 * clamp(bl * 0.5 + 0.5, 0.0, 1.0) - 0.06 * max(n.r, 0.0) * 0.5;
  wear = clamp(wear, 0.7, 1.0);
  o = vec4((wear - 0.7) / 0.3, clamp(0.5 + n.gba / 8.0, 0.0, 1.0));
}`,ne=`${s}
#define NB __NB__
uniform sampler2D title, deco, sword, paper, jag;
uniform float t, gp;
uniform vec2 shake;
uniform vec4 box;
uniform vec2 C, U, N, SLIDE;
uniform float GAP, T0, T1, XE, XEND, EASE;
uniform vec4 jagK;          // k0 и шаг для двух рядов, число узлов
uniform vec2 jagN;
uniform vec4 beadA[NB];     // x, r, top, drip
uniform float beadD[NB];    // задержка
uniform vec3 cPrint, cBlood, cRed, cPink;
uniform vec4 glint;         // x, y (центр), k, угол
uniform float glintOn;
uniform int mode;           // 0 — кадр; 1 — без меча
out vec4 o;

float tPass(float x) {
  float f = clamp((XE - x) / (XE - XEND), 0.0, 0.9999);
  return T0 + (1.0 - pow(1.0 - f, 1.0 / EASE)) * (T1 - T0);
}
float cutY(float x) { return C.y - (x - C.x) * tan(atan(-U.y, U.x)); }
// pow() в GLSL не определён для отрицательного основания — степени умножением
float easeOutBack(float x, float k) { x = clamp(x, 0.0, 1.0); float m = x - 1.0; return 1.0 + (k + 1.0) * m * m * m + k * m * m; }
float jagRow(float s, float row, float k0, float st, float n) {
  float f = clamp((s - k0) / st, 0.0, n - 1.0);
  float i0 = floor(f);
  float a = texelFetch(jag, ivec2(int(i0), int(row)), 0).r;
  float b = texelFetch(jag, ivec2(int(min(i0 + 1.0, n - 1.0)), int(row)), 0).r;
  return mix(a, b, f - i0);
}
float dField(vec2 q) {
  vec2 r = q - C;
  float s = dot(r, U);
  return dot(r, N) + jagRow(s, 0.0, jagK.x, jagK.y, jagN.x) + jagRow(s, 1.0, jagK.z, jagK.w, jagN.y);
}
float titleAt(vec2 q) { return texture(title, rtUV(q)).r; }
bool inBox(vec2 q) { return q.x >= box.x && q.y >= box.y && q.x < box.z && q.y < box.w; }

// кровь верхнего (top = true) или нижнего края в точке q (координаты самой половины)
float bloodHalf(vec2 q, bool upper) {
  float sub = titleAt(q);
  float d = dField(q);
  float grow = smooth01((t - tPass(q.x) - 0.12) / 0.45);
  float w = 0.5 + 5.0 * grow;
  float v = 0.0;
  if (grow > 0.0) {
    if (upper && d > 0.0) v = sub * exp(-max(d, 0.0) / max(w, 1e-3)) * 0.95;
    if (!upper && d < 0.0) v = sub * exp(-max(-d, 0.0) / max(w, 1e-3)) * 0.95;
  }
  for (int i = 0; i < NB; i++) {
    vec4 b = beadA[i];
    float tb = tPass(b.x) + beadD[i];
    float g = smooth01((t - tb) / 0.35);
    if (g <= 0.0) continue;
    float yl = cutY(b.x);
    float r = b.y * (0.3 + 0.7 * g);
    if (b.z > 0.5) {
      if (!upper) continue;
      float cy = yl - 1.5 + r * 0.9;
      float blob = clamp(r - length(vec2((q.x - b.x) / 0.85, (q.y - cy) / 1.3)) + 0.5, 0.0, 1.0);
      if (abs(q.x - b.x) < r + 3.0) v = max(v, blob);
    } else {
      if (upper) continue;
      float cy = yl + 1.0 + r * 0.6;
      float on = sub > 0.3 ? 1.0 : 0.0;
      v = max(v, clamp(r - length(q - vec2(b.x, cy)) + 0.5, 0.0, 1.0) * on);
      if (b.w > 0.0) {
        float L = b.w * smooth01((t - tb - 0.25) / 1.3);
        if (L > 0.5) {
          float wd = 1.6 + 1.3 * b.y / 5.0;
          float col = clamp(wd - abs(q.x - b.x) + 0.5, 0.0, 1.0);
          float run = col * ((q.y > cy && q.y < cy + L) ? 1.0 : 0.0);
          float en = clamp(wd * 1.35 - length(q - vec2(b.x, cy + L)) + 0.5, 0.0, 1.0);
          v = max(v, max(run, en) * on);
        }
      }
    }
  }
  return v;
}

void main() {
  vec2 p = pagePy() - shake;               // тряска: весь кадр сдвинут
  float ink = titleAt(p);
  float blood = 0.0;
  if (t > T0 && inBox(p)) {
    float passed = t - tPass(p.x) > 0.0 ? 1.0 : 0.0;
    float sp = easeOutBack((t - tPass(p.x) - 0.02) / 0.38, 1.2) * passed;
    vec2 src = p - SLIDE * sp;
    float g = GAP * passed;
    float moved = inBox(src) ? titleAt(src) : 0.0;
    float top = moved * clamp(dField(src) - g / 2.0 + 0.5, 0.0, 1.0);
    float bot = ink * clamp(-dField(p) - g / 2.0 + 0.5, 0.0, 1.0);
    // кровь — только у разреза: дальше 140 px от линии её нет
    if (abs(dot(p - C, N)) < 160.0) blood = max(bloodHalf(src, true), bloodHalf(p, false));
    ink = max(top, bot);
  }
  vec4 dc = texture(deco, rtUV(p));
  ink = max(ink, dc.a);
  vec3 sw = clamp(texture(sword, rtUV(p)).rgb, 0.0, 1.0);
  if (mode == 1) sw = vec3(0.0);

  vec4 pp = texture(paper, rtUV(p));
  float wear = 0.7 + 0.3 * pp.r;
  vec3 gr3 = (pp.gba - 0.5) * 8.0;
  vec3 wts = 0.5 + 0.5 * cos(6.28318530718 * (vec3(gp) - vec3(0.0, 1.0, 2.0) / 3.0));
  float gr = dot(wts, gr3) / (wts.x + wts.y + wts.z);
  float dens = wear * (1.0 + 0.05 * gr);

  vec3 P = vec3(0.0);
  float A = 0.0;
  float c;
  #define LAY(cov, col) c = clamp(cov, 0.0, 1.0); P = col * c + P * (1.0 - c); A = c + A * (1.0 - c);
  LAY(ink * dens, cPrint)
  LAY(blood * (0.9 + 0.1 * dens), cBlood)
  c = clamp(dc.g, 0.0, 1.0); P *= 1.0 - c; A *= 1.0 - c;
  LAY(dc.b * dens * 0.95, cRed)
  LAY(dc.r * dens, cPrint)
  if (glintOn > 0.5) {
    vec2 r = p - glint.xy;
    if (abs(r.x) <= 34.0 && abs(r.y) <= 34.0) {
      float cs = cos(glint.w), sn = sin(glint.w);
      float a_ = r.x * cs + r.y * sn, b_ = -r.x * sn + r.y * cs;
      float star = exp(-abs(a_) / 1.3) * exp(-abs(b_) / (34.0 * 0.45)) + exp(-abs(b_) / 1.3) * exp(-abs(a_) / (34.0 * 0.45));
      star = clamp(star * 1.2 + exp(-dot(r, r) / 18.0), 0.0, 1.0) * glint.z;
      P *= 1.0 - star; A *= 1.0 - star;
    }
  }
  if (t >= T0 && t <= T1 + 0.35) {
    float d0 = dot(p - C, N);
    float age = t - tPass(p.x);
    if (age > 0.0 && abs(d0) < 70.0) {
      float w = 34.0 * pow(clamp(age / 0.05, 0.0, 1.0), 0.7) * exp(-max(age, 0.0) / 0.14);
      float k = exp(-max(age, 0.0) / 0.11);
      float smear = pow(clamp(1.0 - abs(d0 + 0.35 * w) / max(w, 1e-3), 0.0, 1.0), 1.2) * k * 0.8;
      float core = clamp(1.0 + 0.16 * w - abs(d0), 0.0, 1.0) * clamp(k * 1.5, 0.0, 1.0);
      LAY(smear, cPrint)
      P *= 1.0 - core; A *= 1.0 - core;
    }
  }
  P *= 1.0 - sw.g; A *= 1.0 - sw.g;
  LAY(sw.b * 0.9, cPink)
  LAY(sw.r, cPrint)
  o = straight(P, A);
}`;function g(e,t,n){let r=(t,n)=>{let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r},i=e.createProgram();if(e.attachShader(i,r(e.VERTEX_SHADER,t)),e.attachShader(i,r(e.FRAGMENT_SHADER,n)),e.bindAttribLocation(i,0,`c`),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(e.getProgramInfoLog(i));let a={},o=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<o;t++){let n=e.getActiveUniform(i,t).name.replace(/\[0\]$/,``);a[n]=e.getUniformLocation(i,n)}return{p:i,loc:a}}var re=2,_=e=>(e=Math.min(Math.max(e,0),1),e*e*(3-2*e)),v=(e,t,n)=>Math.min(Math.max((e-t)/(n-t),0),1),ie=e=>.5-.5*Math.cos(Math.PI*Math.min(Math.max(e,0),1)),ae=(e,t=1.4)=>(e=Math.min(Math.max(e,0),1),1+(t+1)*(e-1)**3+t*(e-1)**2),y=(e,t)=>[0,1].map(n=>(1-t)**3*e[0][n]+3*(1-t)**2*t*e[1][n]+3*(1-t)*t*t*e[2][n]+t**3*e[3][n]);function oe(e,t,n,r){let i=r*Math.cos(n*Math.PI/180),a=r*Math.sin(n*Math.PI/180);return[i,a,(1-i)*e-a*t,-a,i,a*e+(1-i)*t]}var se=e=>new Float32Array([e[0],e[3],0,e[1],e[4],0,e[2],e[5],1]);function ce(e){let[t,n,r,i,a,o]=e,s=t*a-n*i;return[a/s,-n/s,(n*o-r*a)/s,-i/s,t/s,(r*i-t*o)/s]}async function b(n,i){let[s,b,le,ue]=await Promise.all([i.json(`${n}/intro.json`),i.image(`${n}/letters.png`),i.image(`${n}/letters-ink.webp`),i.image(`${n}/rose.png`)]),x=document.createElement(`canvas`),S=x.getContext(`webgl2`,{premultipliedAlpha:!1,alpha:!0,antialias:!1,preserveDrawingBuffer:!0});if(!S)throw Error(`WebGL2 недоступен`);if(!S.getExtension(`EXT_color_buffer_float`))throw Error(`нет EXT_color_buffer_float`);let C=s.W,de=s.H,fe=s.fps,w=s.cut,T=s.timing,E=w.u,D=w.n,O=e=>w.c[1]-(e-w.c[0])*Math.tan(w.ang),k=S.createVertexArray();S.bindVertexArray(k);let pe=S.createBuffer();S.bindBuffer(S.ARRAY_BUFFER,pe),S.bufferData(S.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),S.STATIC_DRAW),S.enableVertexAttribArray(0),S.vertexAttribPointer(0,2,S.FLOAT,!1,0,0);let A=(e,t=!0)=>{let n=S.createTexture();return S.bindTexture(S.TEXTURE_2D,n),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),S.pixelStorei(S.UNPACK_COLORSPACE_CONVERSION_WEBGL,S.NONE),S.texImage2D(S.TEXTURE_2D,0,S.RGBA,S.RGBA,S.UNSIGNED_BYTE,e),t&&S.generateMipmap(S.TEXTURE_2D),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,t?S.LINEAR_MIPMAP_LINEAR:S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE),n},me=A(b),he=A(le),ge=A(ue),j=Math.max(w.jag1.v.length,w.jag2.v.length),M=new Float32Array(j*2);M.set(w.jag1.v,0),M.set(w.jag2.v,j);let N=S.createTexture();S.bindTexture(S.TEXTURE_2D,N),S.texImage2D(S.TEXTURE_2D,0,S.R32F,j,2,0,S.RED,S.FLOAT,M),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,S.NEAREST),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.NEAREST);let P=t(S,g),_e=s.beads.length,F={letter:g(S,o,c),sword:g(S,l,u),rose:g(S,o,d),bud:g(S,o,f),chip:g(S,o,p),stems:g(S,o,m),noise:g(S,o,h),blur:g(S,o,ee),paper:g(S,o,te),final:g(S,o,ne.replace(`__NB__`,String(_e)))},I=(e,t,n)=>{let r=S.createTexture();S.bindTexture(S.TEXTURE_2D,r),n?S.texImage2D(S.TEXTURE_2D,0,S.RGBA16F,e,t,0,S.RGBA,S.HALF_FLOAT,null):S.texImage2D(S.TEXTURE_2D,0,S.RGBA8,e,t,0,S.RGBA,S.UNSIGNED_BYTE,null),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE);let i=S.createFramebuffer();return S.bindFramebuffer(S.FRAMEBUFFER,i),S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,r,0),{tx:r,fb:i,w:e,h:t}},ve=e=>{e&&(S.deleteTexture(e.tx),S.deleteFramebuffer(e.fb))},ye=(()=>{let e=C/8,t=de/8,n=7,r=()=>(n=n*1664525+1013904223>>>0,(n+.5)/4294967296),i=new Float32Array(e*t).map(()=>Math.sqrt(-2*Math.log(r()))*Math.cos(2*Math.PI*r())),a=[];for(let e=-27;e<=27;e++)a.push(Math.exp(-.5*e*e/81));let o=a.reduce((e,t)=>e+t,0),s=(n,r,i)=>{let s=new Float32Array(e*t);for(let c=0;c<t;c++)for(let l=0;l<e;l++){let u=0;for(let o=-27;o<=27;o++){let s=Math.min(Math.max(l+o*r,0),e-1),d=Math.min(Math.max(c+o*i,0),t-1);u+=a[o+27]*n[d*e+s]}s[c*e+l]=u/o}return s};i=s(s(i,1,0),0,1);let c=0,l=0;i.forEach(e=>c+=e),c/=i.length,i.forEach(e=>l+=(e-c)**2);let u=Math.sqrt(l/i.length),d=i.map(e=>e/u),f=S.createTexture();return S.bindTexture(S.TEXTURE_2D,f),S.texImage2D(S.TEXTURE_2D,0,S.R16F,e,t,0,S.RED,S.FLOAT,d),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE),f})(),[L,R,be,xe]=w.box,z=[document.createElement(`canvas`),document.createElement(`canvas`)],Se=[S.createTexture(),S.createTexture()];Se.forEach(e=>{S.bindTexture(S.TEXTURE_2D,e),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MIN_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE)});let B=0,V=0,H=0,U=[0,0],W={},G=(e,t=[V,H])=>(S.useProgram(e.p),e.loc.s&&S.uniform1f(e.loc.s,B),e.loc.sizeS&&S.uniform2f(e.loc.sizeS,t[0],t[1]),e.loc.off&&S.uniform2f(e.loc.off,U[0],U[1]),e.loc),K=(e,t,n)=>{S.activeTexture(S.TEXTURE0+e),S.bindTexture(S.TEXTURE_2D,t),S.uniform1i(n,e)},q=(e,t,n,r,i)=>{S.uniform4f(e.rect,t,n,r,i),S.drawArrays(S.TRIANGLE_STRIP,0,4)},J=e=>q(e,-U[0]/B,-U[1]/B,V/B,H/B),Y=e=>{S.bindFramebuffer(S.FRAMEBUFFER,e?e.fb:null),S.viewport(0,0,V,H)};function Ce(){let e=I(V,H,!0),t=I(V,H,!0),n=I(V,H,!0);S.bindVertexArray(k),S.disable(S.BLEND);let r=G(F.noise);S.uniform1f(r.seed,7),Y(e),J(r);let i=[.7,1.1,1.1,1.1].map(e=>e*B);r=G(F.blur),S.uniform4f(r.sigma,...i),K(0,e.tx,r.src),S.uniform2f(r.dir,1,0),Y(t),J(r),K(0,t.tx,r.src),S.uniform2f(r.dir,0,1),Y(n),J(r);let a=i.map(e=>{let t=[];for(let n=-6;n<=6;n++)t.push(Math.exp(-.5*n*n/Math.max(e*e,1e-4)));let n=t.reduce((e,t)=>e+t,0);return t.reduce((e,t)=>e+(t/n)**2,0)});r=G(F.paper),K(0,n.tx,r.blurred),K(1,ye,r.blot),S.uniform4f(r.norm,...a),Y(W.paper),J(r),[e,t,n].forEach(ve)}function we({scale:e,px:t,py:n}){let r=Math.round(C*Math.min(Math.max(e,.15),re)),i=Math.round(de*r/C);return r+2*t===V&&i+2*n===H&&t===U[0]?B:(B=r/C,U=[t,n],V=r+2*t,H=i+2*n,x.width=V,x.height=H,Object.values(W).forEach(ve),W={title:I(V,H,!1),deco:I(V,H,!1),sword:I(V,H,!0),paper:I(V,H,!1)},z.forEach(e=>{e.width=Math.ceil((be-L)*B),e.height=Math.ceil((xe-R)*B)}),Ce(),P.resize(B),B)}function X(e){if(e<w.t[0]-.4)return null;let t=s.sword.balance,n=(e,n)=>{let r=[Math.cos(n),-Math.sin(n)];return[[e[0]+r[0]*t,e[1]+r[1]*t],r]};if(e<w.t[0]){let t=w.xEnter+(w.xEnter-w.xEnd)*w.ease*(w.t[0]-e)/(w.t[1]-w.t[0]);return[[t,O(t)],[-E[0],-E[1]]]}if(e<T.tremble[0]){let t=w.xEnter+(w.xEnd-w.xEnter)*(1-(1-v(e,w.t[0],w.t[1]))**w.ease);return[[t,O(t)],[-E[0],-E[1]]]}let r=Math.atan2(E[1],-E[0]),i=[w.xEnd,O(w.xEnd)],a=[Math.cos(r),-Math.sin(r)],o=[i[0]-a[0]*t,i[1]-a[1]*t],c=-Math.PI/2-2*Math.PI,l=s.plant.tip,u=[l[0],l[1]-t],d=[u[0],u[1]-140];if(e<T.tremble[1]){let t=e-T.tremble[0];return n(o,r+1.8*Math.PI/180*Math.exp(-t/.05)*Math.sin(2*Math.PI*22*t))}if(e<T.toss[1]){let t=v(e,T.toss[0],T.toss[1]),i=1-(1-t)**2.4,a=[o,[o[0]+60,o[1]-420],[d[0]-160,d[1]-90],d],s=1-(1-t)**2;return n(y(a,i),r+(c-r)*s)}if(e<T.drop[1]){let t=v(e,T.drop[0],T.drop[1])**2;return n([d[0]+(u[0]-d[0])*t,d[1]+(u[1]-d[1])*t],c)}let f=e-T.impact,p=c+1.6*Math.PI/180*Math.exp(-f/.16)*Math.sin(2*Math.PI*7*f);return[l.slice(),[Math.cos(p),-Math.sin(p)]]}function Te(t){let n=0,r=0,i=(t-w.t[0])/e;if(i>=0&&i<=1){let e=7*(1-i)**2;n+=e*Math.sin(2*Math.PI*23*i),r+=e*.6*Math.cos(2*Math.PI*17*i+.7)}if(i=(t-T.impact)/.22,i>=0&&i<=1){let e=3.5*(1-i)**2;n+=e*.4*Math.sin(2*Math.PI*19*i),r+=e*Math.cos(2*Math.PI*14*i)}return[n,r]}let Z=74,Q=(e,t)=>(Z=Z*1664525+1013904223>>>0,e+(t-e)*(Z/4294967296)),Ee=e=>{let t=Math.min(Math.max((w.xEnter-e)/(w.xEnter-w.xEnd),0),.9999);return w.t[0]+(1-(1-t)**(1/w.ease))*(w.t[1]-w.t[0])},De=[...Array.from({length:26},()=>{let e=Q(250,1700);return{x:e,y:O(e),t0:Ee(e),life:.9,vx:-Q(250,700),vy:Q(-260,60),g:900,r:Q(1.2,3.2)}}),...Array.from({length:14},(e,t)=>({x:s.plant.x+Q(-14,14),y:Q(450,560),t0:T.impact,life:.8,vx:(t%2?1:-1)*Q(120,420),vy:-Q(80,380),g:1100,r:Q(1.2,3)}))],Oe=e=>De.flatMap(t=>{let n=e-t.t0,r=t.r*(1-n/t.life);return n<0||r<.2?[]:[[t.x+t.vx*n,t.y+t.vy*n+t.g*n*n,r]]}),ke=Math.min(...s.roses.map(e=>e.t0))-.5,Ae=!1;function je(e){if(e<=ke&&!Ae)return!1;let[t,n]=z.map(e=>e.getContext(`2d`));for(let e of[t,n])e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,e.canvas.width,e.canvas.height),e.setTransform(B,0,0,B,(.5-L)*B,(.5-R)*B),e.lineCap=`round`,e.lineJoin=`round`,e.fillStyle=e.strokeStyle=`#fff`;let r=!1,i=(e,t,n)=>{e.lineWidth=n,e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.stroke()},a=(e,t)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.closePath(),e.fill()},o=(e,o,s,c,l)=>{let u=e;if(u.length*o<2)return;r=!0;let d=Math.min(u.length*o,u.length)-1,f=Math.floor(d),p=d-f;if(u=u.slice(0,f+1),p>.01){let t=e[f+1],n=e[f];u.push([n[0]+(t[0]-n[0])*p,n[1]+(t[1]-n[1])*p])}let m=d+1;for(let e=0;e<u.length-1;e+=3){let r=u.slice(e,e+4),a=Math.min(1,(m-e)/18),o=Math.max(1,s*a);i(n,r,o+5),i(t,r,o+1)}for(let e=9;e<Math.min(m-1,u.length-1);e+=11){let r=u[e],o=[u[e+1][0]-u[e-1][0],u[e+1][1]-u[e-1][1]],s=Math.hypot(o[0],o[1])+1e-9;o=[o[0]/s,o[1]/s];let d=(Math.floor(e/11)+c)%2?1:-1,f=[-o[1]*d,o[0]*d],p=5.5*Math.min(1,(m-e)/20);if(p<.3)continue;let h=[[r[0]-o[0]*p*.45,r[1]-o[1]*p*.45],[r[0]+o[0]*p*.45,r[1]+o[1]*p*.45],[r[0]+f[0]*p*1.15-o[0]*p*.8,r[1]+f[1]*p*1.15-o[1]*p*.8]];if(a(n,h),a(t,h),l&&(Math.floor(e/11)+c)%3==1){let s=13*Math.min(1,(m-e)/26);if(s>.5){let e=[r[0]+f[0]*2,r[1]+f[1]*2],c=[e[0]+(f[0]*.85-o[0]*.5)*s*1.7,e[1]+(f[1]*.85-o[1]*.5)*s*1.7],l=[(e[0]+c[0])/2,(e[1]+c[1])/2],u=[-(c[1]-e[1]),c[0]-e[0]],d=Math.hypot(u[0],u[1])+1e-9;u=[u[0]/d*s*.42,u[1]/d*s*.42];let p=[],m=[l[0]+u[0],l[1]+u[1]],h=[l[0]-u[0],l[1]-u[1]];for(let t=0;t<8;t++)p.push(y([e,m,m,c],t/7));for(let t=0;t<8;t++)p.push(y([c,h,h,e],t/7));a(n,p),a(t,p),t.globalCompositeOperation=`destination-out`,i(t,[e,c],1),t.globalCompositeOperation=`source-over`}}}};return s.roses.forEach((t,n)=>{let r=t.x,i=[r,O(r)],a=[r+t.dx,O(r)-t.off],s=t.off>0?-1:1,c=[i[0]-t.dx*.6,i[1]+s*30],l=[a[0]+t.dx*.5,a[1]-s*26],u=[];for(let e=0;e<60;e++)u.push(y([i,c,l,a],e/59));let d=_((e-(t.t0-.5))/.55);d>0&&o(u,d,3,n,!0);for(let[i,a,s]of[[1,95+n%2*25,2],[-1,120-n%2*20,3]]){let c=_((e-(t.t0-.3))/.8);if(c<=0)continue;let l=[];for(let e=0;e<a;e+=2){let t=r+i*e,a=5*Math.sin((t-r)/17+n+s)*Math.min(1,Math.abs(t-r)/25);l.push([t+D[0]*a,O(t)+D[1]*a])}o(l,c,2,n+s,!0)}}),Ae=r,r}function $(e,t=0,n=1/fe){let i=X(e),o=i&&P.render({...a(e),...r(e),dir:i[1],scale:B});S.bindVertexArray(k),S.enable(S.BLEND),Y(W.title),S.clearColor(0,0,0,0),S.clear(S.COLOR_BUFFER_BIT),S.blendEquation(S.MAX);let c=G(F.letter);K(0,me,c.atlas),S.uniform2f(c.atlasSize,b.width,b.height),K(1,he,c.inkMap);for(let t of s.letters){let[n,r,i]=t.t,a=ie(v(e,n,r))**i;a<=0||(S.uniform1f(c.p,a),S.uniform1f(c.soft,t.soft),S.uniform1f(c.wet,t.wet),S.uniform2f(c.atlasXY,t.atlas[0],t.atlas[1]),q(c,...t.page))}Y(W.deco),S.clear(S.COLOR_BUFFER_BIT),je(e)&&(c=G(F.stems),z.forEach((e,t)=>{S.activeTexture(S.TEXTURE0+t),S.bindTexture(S.TEXTURE_2D,Se[t]),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),S.texImage2D(S.TEXTURE_2D,0,S.RGBA,S.RGBA,S.UNSIGNED_BYTE,e)}),S.uniform1i(c.deco,0),S.uniform1i(c.halo,1),q(c,L,R,z[0].width/B,z[0].height/B));for(let t of s.roses){let n=(e-t.t0)/s.rose.open;if(n<=0)continue;let r=t.x+t.dx,i=O(t.x)-t.off,a=_(n/.3)*(1-_((n-.45)/.3));a>0&&(c=G(F.bud),S.uniform2f(c.at,r,i),S.uniform1f(c.rb,3+8*_(n/.3)),S.uniform1f(c.bud,a),q(c,Math.trunc(r-20),Math.trunc(i-20),41,41));let o=(n-.25)/.75;if(o<=0)continue;let l=t.size*(.3+.7*ae(o,1.1)),u=t.rot+55*(1-_(o)),{w:d,h:f}=s.rose,p=oe(d/2,f/2,u,l);p[2]+=r-d/2,p[5]+=i-f/2;let m=Math.trunc(Math.max(f,d)*l)+8;c=G(F.rose),K(0,ge,c.rose),S.uniform2f(c.rsz,d,f),S.uniformMatrix3fv(c.Minv,!1,se(ce(p))),S.uniform1f(c.flipX,+!!t.flip),S.uniform1f(c.reveal,_(o*4)),S.uniform1f(c.redK,_(o*3)),S.uniform1f(c.lod,Math.max(0,Math.log2(1/B))),q(c,Math.trunc(r)-m,Math.trunc(i)-m,2*m,2*m)}let l=Oe(e);if(l.length){c=G(F.chip);for(let e of l)S.uniform3f(c.circ,...e),q(c,e[0]-e[2]-2,e[1]-e[2]-2,2*e[2]+5,2*e[2]+5)}Y(W.sword),S.clear(S.COLOR_BUFFER_BIT);let u=1;n*=.5;let d=X(e-.5*n),f=X(e+.5*n);if(d&&f){let e=s.sword.len,t=t=>[t[0][0]-t[1][0]*e,t[0][1]-t[1][1]*e],n=t(d),r=t(f),i=Math.max(Math.hypot(f[0][0]-d[0][0],f[0][1]-d[0][1]),Math.hypot(r[0]-n[0],r[1]-n[1]));u=Math.trunc(Math.min(Math.max(i/3,1),48))}S.blendEquation(S.FUNC_ADD),S.blendFunc(S.ONE,S.ONE),c=G(F.sword,[V,H]),K(0,o,c.blade),S.uniform1f(c.lod,Math.log2(P.scale/B));for(let t=0;o&&t<u;t++){let r=X(u>1?e+((t+.5)/u-.5)*n:e);r&&(S.uniform1f(c.invN,u>1?(1-Math.cos(2*Math.PI*(t+.5)/u))/u:1),S.uniform4f(c.at,...r[0],...r[1]),S.drawArrays(S.TRIANGLE_STRIP,0,4))}S.disable(S.BLEND),Y(null),c=G(F.final),K(0,W.title.tx,c.title),K(1,W.deco.tx,c.deco),K(2,W.sword.tx,c.sword),K(3,W.paper.tx,c.paper),K(4,N,c.jag),S.uniform1f(c.t,e),S.uniform1i(c.mode,t),S.uniform1f(c.gp,e*.6),S.uniform2f(c.shake,...Te(e)),S.uniform4f(c.box,L,R,be,xe),S.uniform2f(c.C,...w.c),S.uniform2f(c.U,...E),S.uniform2f(c.N,...D),S.uniform2f(c.SLIDE,...w.slide),S.uniform1f(c.GAP,w.gap),S.uniform1f(c.T0,w.t[0]),S.uniform1f(c.T1,w.t[1]),S.uniform1f(c.XE,w.xEnter),S.uniform1f(c.XEND,w.xEnd),S.uniform1f(c.EASE,w.ease),S.uniform4f(c.jagK,w.jag1.k0,w.jag1.step,w.jag2.k0,w.jag2.step),S.uniform2f(c.jagN,w.jag1.v.length,w.jag2.v.length),S.uniform4fv(c.beadA,new Float32Array(s.beads.flatMap(e=>[e.x,e.r,+!!e.top,e.drip]))),S.uniform1fv(c.beadD,new Float32Array(s.beads.map(e=>e.delay))),S.uniform3f(c.cPrint,...s.colors.print),S.uniform3f(c.cBlood,...s.colors.blood),S.uniform3f(c.cRed,...s.colors.red),S.uniform3f(c.cPink,...s.colors.pink);let p=(e-(T.lFlow[1]-.12))/.4;S.uniform1f(c.glintOn,+(p>0&&p<1)),S.uniform4f(c.glint,Math.trunc(s.lily[0]),Math.trunc(s.lily[1]),Math.max(0,Math.sin(Math.PI*p))**1.5,.6*p),J(c)}return{canvas:x,resize:we,render:$,get scale(){return B},get pad(){return U},probe(){let e=new Uint8Array(4),t=()=>{$(3.75,0,1/30),S.readPixels(0,0,1,1,S.RGBA,S.UNSIGNED_BYTE,e)},n=1/0;for(let e=0;e<7;e++){let e=performance.now();t(),n=Math.min(n,performance.now()-e)}return n},dispose(){S.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{b as createIntroRenderer};