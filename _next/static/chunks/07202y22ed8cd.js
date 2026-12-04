(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,92372,e=>{"use strict";var t=e.i(43476),a=e.i(54111);e.s(["default",0,function(){return(0,t.jsx)(a.default,{})}])},40626,e=>{e.v({box:"BKoWqq_box",grain:"BKoWqq_grain"})},36700,e=>{"use strict";let t;var a=e.i(43476),i=e.i(71645);let o={glow:0,wave:1,ripple:2,corners:3},r=`
attribute vec2 pos;
void main() { gl_Position = vec4(pos, 0., 1.); }`,n=`
precision highp float;
uniform vec2 u_res;
uniform float u_time, u_shape, u_grain;
uniform vec3 u_ground, u_mid, u_core;

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.07 + 11.; a *= .5; } return s; }

// light level: 0 is the field, .5 the mid colour, 1 the pale core
float glow(vec2 p, float t) {
  float r = length(p * vec2(.9, 1.05)) + .06 * sin(atan(p.y, p.x) * 3. + t * .5);
  return 1. - smoothstep(.05, .62, r);
}
float wave(vec2 p, float t) {
  float d = p.y + .08 + .13 * sin(p.x * 2.4 + t * .5) + .05 * sin(p.x * 5.3 - t * .33);
  float m = d > 0. ? 1. - smoothstep(0., .45, d) : 1. - smoothstep(0., .28, -d);
  return m * (.6 + .4 * m);
}
float ripple(vec2 p, float t) {
  float r = length(p * vec2(.85, 1.)) + .04 * sin(atan(p.y, p.x) * 4. + t * .4);
  float ring = 1. - smoothstep(0., .16, abs(r - .42 - .03 * sin(t * .35)));
  return max(ring * .85, (1. - smoothstep(.0, .3, r)) * .7);
}
float corners(vec2 p, float t) {
  float across = (p.x - p.y) * .7071 + .07 * sin((p.x + p.y) * 2.6 + t * .45);
  return smoothstep(.1, .75, abs(across));
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 p = (px - .5 * u_res) / min(u_res.x, u_res.y);
  float t = u_time;
  p += .22 * (vec2(fbm(p * 1.6 + t * .05), fbm(p * 1.6 + 5.2 - t * .05)) - .5);

  float m = u_shape < .5 ? glow(p, t) : u_shape < 1.5 ? wave(p, t) : u_shape < 2.5 ? ripple(p, t) : corners(p, t);

  vec2 cell = floor(px);
  float n = hash(cell), n2 = hash(cell + 47.3);
  float clump = vnoise(px / 3.2) - .5;
  float lv = clamp(m + ((n - .5) * 1.1 + clump * .6) * u_grain * (.25 + .75 * smoothstep(0., .25, m)), 0., 1.);

  vec3 col = mix(u_ground, u_mid, smoothstep(.2, .8, clamp(lv * 2., 0., 1.)));
  col = mix(col, u_core, smoothstep(.2, .8, clamp(lv * 2. - 1., 0., 1.)));
  // light specks where the field starts to lift, and field specks inside the light
  col = mix(col, u_mid, step(1. - .5 * smoothstep(.02, .3, m) * (1. - smoothstep(.3, .5, m)), n2) * .85);
  col = mix(col, u_ground, step(.96, n) * smoothstep(.3, .6, m) * .8);

  // fade to nothing at the edges: an ellipse touching all four sides, so the halo ends in grain, not a line
  vec2 at = px / u_res - .5;
  float fade = 1. - clamp((length(at * 2.) - .45) / .55, 0., 1.);
  fade *= step(n2 * .9, fade + .1);
  gl_FragColor = vec4(col * fade, fade);
}`;function s(e){let t=parseInt(e.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(255&t)/255]}function f(e,t,a){let i=e.createShader(t);return i?(e.shaderSource(i,a),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS))?i:(console.warn("grain shader:",e.getShaderInfoLog(i)),null):null}function l(e,a){let i=function(){if(void 0!==t)return t;t=null;let e=document.createElement("canvas"),a=e.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!a)return null;let i=f(a,a.VERTEX_SHADER,r),o=f(a,a.FRAGMENT_SHADER,n),s=a.createProgram();if(!i||!o||!s||(a.attachShader(s,i),a.attachShader(s,o),a.linkProgram(s),!a.getProgramParameter(s,a.LINK_STATUS)))return null;a.useProgram(s),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW);let l=a.getAttribLocation(s,"pos");a.enableVertexAttribArray(l),a.vertexAttribPointer(l,2,a.FLOAT,!1,0,0);let c={};for(let e of["res","time","shape","grain","ground","mid","core"])c[e]=a.getUniformLocation(s,`u_${e}`);return e.addEventListener("webglcontextlost",()=>{t=void 0}),t={gl:a,canvas:e,u:c}}();if(!i)return!1;let{gl:l,canvas:c,u:d}=i;return(c.width<a.w||c.height<a.h)&&(c.width=Math.max(c.width,a.w),c.height=Math.max(c.height,a.h)),l.viewport(0,0,a.w,a.h),l.uniform2f(d.res,a.w,a.h),l.uniform1f(d.time,a.time),l.uniform1f(d.shape,o[a.shape]),l.uniform1f(d.grain,a.grain),l.uniform3fv(d.ground,s(a.colors.ground)),l.uniform3fv(d.mid,s(a.colors.mid)),l.uniform3fv(d.core,s(a.colors.core)),l.drawArrays(l.TRIANGLE_STRIP,0,4),e.globalCompositeOperation="copy",e.drawImage(c,0,c.height-a.h,a.w,a.h,0,0,a.w,a.h),!0}var c=e.i(40626);let d={ground:"#fa560c",mid:"#ff9b5e",core:"#ffe8d6"},p=new Set,h=0,m=0,u=0;function g(e){if(h=0,u||(u=e),e-m>=33){m=e;let t=(e-u)/1e3;p.forEach(e=>{e.visible&&e.w>0&&e.h>0&&l(e.ctx,{w:e.w,h:e.h,time:e.seed+t*e.speed,shape:e.shape,colors:e.colors,grain:e.grain})})}[...p].some(e=>e.visible)&&(h=requestAnimationFrame(g))}let v={"#ffe3d3":["#ffb48a","#fff8f3"],"#e7e0ff":["#b9acff","#ffffff"],"#d6f3e4":["#9fd9bb","#fbfffd"],"#dce8ff":["#a9c4ff","#ffffff"],"#ffdcea":["#ffa9c8","#fff7fa"]};e.s(["Grain",0,function({shape:e="glow",colors:t=d,grain:o=.45,speed:r=.6,className:n=""}){let s=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let a=s.current,i=a?.getContext("2d");if(!a||!i)return;let n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f={ctx:i,el:a,w:0,h:0,visible:!1,shape:e,colors:t,grain:o,speed:r,seed:40*Math.random()},c=new ResizeObserver(([r])=>{let s=Math.round(r.contentRect.width),c=Math.round(r.contentRect.height);(s!==f.w||c!==f.h)&&(f.w=a.width=s,f.h=a.height=c,(n||!f.visible)&&l(i,{w:f.w,h:f.h,time:f.seed,shape:e,colors:t,grain:o}))});if(c.observe(a),n)return()=>c.disconnect();let d=new IntersectionObserver(([e])=>{f.visible=e.isIntersecting,f.visible&&(h||(h=requestAnimationFrame(g)))},{rootMargin:"120px"});return d.observe(a),p.add(f),()=>{p.delete(f),d.disconnect(),c.disconnect()}},[e,t,o,r]),(0,a.jsx)("span",{className:`${c.default.box} ${n}`,"aria-hidden":"true",children:(0,a.jsx)("canvas",{ref:s,className:c.default.grain})})},"NIGHT_GRAIN",0,{ground:"#0f0f0e",mid:"#c2410c",core:"#ffb48a"},"glowOn",0,e=>{let[t,a]=v[e.toLowerCase()]??["#ffb48a","#ffffff"];return{ground:e,mid:t,core:a}}],36700)},54111,e=>{"use strict";var t=e.i(43476),a=e.i(71645),i=e.i(36700);let o=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,r=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:o("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:o("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:o("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:o("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:o("1498050108023-c5249f4df085")}],n=`
.fa-stage, .fa-stage *, .fa-stage *::before, .fa-stage *::after { box-sizing: border-box; }

.fa-stage {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  min-height: 100vh;
  font-family: var(--font);
  background: #000;
  color: #fff;
  -webkit-font-smoothing: antialiased;
}

/* ============ LEFT PANEL ============ */
.fa-panel-left {
  position: relative;
  background: #000;
  padding: 56px 72px;
  display: flex; flex-direction: column;
}
.fa-eyebrow {
  font-family: var(--font);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  color: #fff;
  margin-bottom: auto;
}
.fa-faq { margin-top: 0; }
.fa-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.20);
}
.fa-row {
  appearance: none;
  border: none; background: transparent;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22px;
  column-gap: 24px;
  align-items: center;
  padding: 22px 0;
  cursor: pointer;
  color: #fff;
  text-align: left;
  opacity: 0.62;
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  font-family: inherit;
}
.fa-item.open .fa-row { opacity: 1; }
.fa-item:not(.open):hover .fa-row { opacity: 0.85; }
.fa-row:focus-visible { outline: 1px solid #fff; outline-offset: 4px; opacity: 1; }

.fa-q {
  font-family: var(--font);
  font-size: 18px;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.fa-icon {
  position: relative;
  width: 14px; height: 14px;
  justify-self: end;
  display: inline-block;
}
.fa-icon .fa-v, .fa-icon .fa-h {
  position: absolute;
  background: #fff;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-icon .fa-v { left: 50%; top: 0;  width: 1px; height: 100%; transform: translateX(-50%); }
.fa-icon .fa-h { left: 0;  top: 50%; width: 100%; height: 1px; transform: translateY(-50%); }
.fa-item.open .fa-icon .fa-v { transform: translateX(-50%) rotate(90deg); }
.fa-item.open .fa-icon .fa-h { transform: translateY(-50%) rotate(180deg); }

.fa-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 22px;
  column-gap: 24px;
}
.fa-content-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-item.open .fa-content-wrap { grid-template-rows: 1fr; }
.fa-content { overflow: hidden; min-height: 0; }
.fa-body p {
  padding: 0 0 26px 0;
  margin: 0;
  font-family: var(--font);
  font-size: 16px;
  line-height: 1.5;
  letter-spacing: -0.005em;
  color: rgba(255, 255, 255, 0.6);
}

/* ============ RIGHT PANEL ============ */
.fa-panel-right {
  position: relative;
  overflow: hidden;
  background: #0E1214;
}
.fa-panel-right img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  filter: blur(28px) saturate(1.15);
  transform: scale(1.18);
  opacity: 0;
  transition:
    opacity   0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 1.2s cubic-bezier(0.22, 1, 0.36, 1),
    filter    0.8s cubic-bezier(0.22, 1, 0.36, 1);
}
/* The shown photo is sharp; only the outgoing one blurs as it fades, so each swap reads as a focus pull. */
.fa-panel-right img.active {
  opacity: 1;
  filter: blur(0) saturate(1);
  transform: scale(1.02);
}

.fa-visual {
  position: absolute; inset: 0;
  display: grid; place-items: center;
  opacity: 0;
  transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.fa-visual.active { opacity: 1; }
.fa-glow { inset: 8% 6%; }
.fa-visual-card {
  font-size: min(20px, 3.4vh);
  border-radius: 1.6em;
  box-shadow: 0 40px 70px -36px rgba(17, 17, 16, 0.55);
  transform: rotate(-4deg) translateY(30px) scale(0.92);
  transition: transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fa-visual.active .fa-visual-card { transform: rotate(-3deg); }
/* 3D renders carry their own shadow, so the card frame goes. */
.fa-visual-card:has(.fa-render) { border-radius: 0; box-shadow: none; }
.fa-panel-right img.fa-render { position: static; display: block; width: min(250px, 19vw); height: auto; object-fit: contain; filter: drop-shadow(0 26px 22px rgba(46, 33, 27, 0.22)); transform: none; opacity: 1; }
/* the object on show drifts and tilts slowly while its question is open */
.fa-visual.active img.fa-render { animation: fa-bob 4.2s ease-in-out infinite; }
@keyframes fa-bob { 50% { translate: 0 -12px; rotate: 4deg; } }

@media (max-width: 900px) {
  .fa-visual-card { font-size: 1.55vh; }
  .fa-panel-right img.fa-render { width: auto; height: 22vh; }
  .fa-stage { grid-template-columns: 1fr; grid-template-rows: auto 40vh; }
  .fa-panel-left { padding: 32px 24px; }
  .fa-eyebrow { margin-bottom: 32px; }
  .fa-q { font-size: 16px; line-height: 1.25; }
}
@media (prefers-reduced-motion: reduce) {
  .fa-content-wrap, .fa-row, .fa-icon .fa-v, .fa-icon .fa-h, .fa-panel-right img {
    transition-duration: 0.15s !important;
  }
  .fa-visual.active img.fa-render { animation: none; }
}
`;e.s(["default",0,function({eyebrow:e="",items:o=r,defaultOpen:s=0,glow:f=!1}){let[l,c]=(0,a.useState)(s),[d,p]=(0,a.useState)(s);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{children:n}),(0,t.jsxs)("div",{className:"fa-stage",children:[(0,t.jsxs)("aside",{className:"fa-panel-left",children:[e?(0,t.jsx)("span",{className:"fa-eyebrow",children:e}):null,(0,t.jsx)("div",{className:"fa-faq",children:o.map((e,a)=>(0,t.jsxs)("div",{className:`fa-item${l===a?" open":""}`,children:[(0,t.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":l===a,"aria-controls":`fa-answer-${e.num}`,id:`fa-question-${e.num}`,onClick:()=>{l===a?c(null):(c(a),p(a))},children:[(0,t.jsx)("span",{className:"fa-q",children:e.question}),(0,t.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,t.jsx)("span",{className:"fa-v"}),(0,t.jsx)("span",{className:"fa-h"})]})]}),(0,t.jsxs)("div",{className:"fa-body",id:`fa-answer-${e.num}`,role:"region","aria-labelledby":`fa-question-${e.num}`,"aria-hidden":l!==a,inert:l!==a,children:[(0,t.jsx)("div",{className:"fa-content-wrap",children:(0,t.jsx)("div",{className:"fa-content",children:(0,t.jsx)("p",{children:e.answer})})}),(0,t.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,t.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:o.map((e,a)=>e.visual?(0,t.jsxs)("div",{className:`fa-visual${d===a?" active":""}`,style:{background:e.tone??"#ffe3d3"},children:[f&&(0,t.jsx)(i.Grain,{shape:"glow",colors:(0,i.glowOn)(e.tone??"#ffe3d3"),grain:.45,speed:.5,className:"fa-glow"}),(0,t.jsx)("div",{className:"fa-visual-card",children:e.visual})]},e.num):(0,t.jsx)("img",{className:d===a?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])}]);