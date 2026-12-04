(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,40626,e=>{e.v({box:"BKoWqq_box",grain:"BKoWqq_grain"})},36700,e=>{"use strict";let a;var t=e.i(43476),s=e.i(71645);let r={glow:0,wave:1,ripple:2,corners:3},i=`
attribute vec2 pos;
void main() { gl_Position = vec4(pos, 0., 1.); }`,o=`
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
}`;function l(e){let a=parseInt(e.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(255&a)/255]}function n(e,a,t){let s=e.createShader(a);return s?(e.shaderSource(s,t),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS))?s:(console.warn("grain shader:",e.getShaderInfoLog(s)),null):null}function d(e,t){let s=function(){if(void 0!==a)return a;a=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!t)return null;let s=n(t,t.VERTEX_SHADER,i),r=n(t,t.FRAGMENT_SHADER,o),l=t.createProgram();if(!s||!r||!l||(t.attachShader(l,s),t.attachShader(l,r),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)))return null;t.useProgram(l),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let d=t.getAttribLocation(l,"pos");t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);let c={};for(let e of["res","time","shape","grain","ground","mid","core"])c[e]=t.getUniformLocation(l,`u_${e}`);return e.addEventListener("webglcontextlost",()=>{a=void 0}),a={gl:t,canvas:e,u:c}}();if(!s)return!1;let{gl:d,canvas:c,u:f}=s;return(c.width<t.w||c.height<t.h)&&(c.width=Math.max(c.width,t.w),c.height=Math.max(c.height,t.h)),d.viewport(0,0,t.w,t.h),d.uniform2f(f.res,t.w,t.h),d.uniform1f(f.time,t.time),d.uniform1f(f.shape,r[t.shape]),d.uniform1f(f.grain,t.grain),d.uniform3fv(f.ground,l(t.colors.ground)),d.uniform3fv(f.mid,l(t.colors.mid)),d.uniform3fv(f.core,l(t.colors.core)),d.drawArrays(d.TRIANGLE_STRIP,0,4),e.globalCompositeOperation="copy",e.drawImage(c,0,c.height-t.h,t.w,t.h,0,0,t.w,t.h),!0}var c=e.i(40626);let f={ground:"#fa560c",mid:"#ff9b5e",core:"#ffe8d6"},u=new Set,p=0,h=0,m=0;function g(e){if(p=0,m||(m=e),e-h>=33){h=e;let a=(e-m)/1e3;u.forEach(e=>{e.visible&&e.w>0&&e.h>0&&d(e.ctx,{w:e.w,h:e.h,time:e.seed+a*e.speed,shape:e.shape,colors:e.colors,grain:e.grain})})}[...u].some(e=>e.visible)&&(p=requestAnimationFrame(g))}let b={"#ffe3d3":["#ffb48a","#fff8f3"],"#e7e0ff":["#b9acff","#ffffff"],"#d6f3e4":["#9fd9bb","#fbfffd"],"#dce8ff":["#a9c4ff","#ffffff"],"#ffdcea":["#ffa9c8","#fff7fa"]};e.s(["Grain",0,function({shape:e="glow",colors:a=f,grain:r=.45,speed:i=.6,className:o=""}){let l=(0,s.useRef)(null);return(0,s.useEffect)(()=>{let t=l.current,s=t?.getContext("2d");if(!t||!s)return;let o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n={ctx:s,el:t,w:0,h:0,visible:!1,shape:e,colors:a,grain:r,speed:i,seed:40*Math.random()},c=new ResizeObserver(([i])=>{let l=Math.round(i.contentRect.width),c=Math.round(i.contentRect.height);(l!==n.w||c!==n.h)&&(n.w=t.width=l,n.h=t.height=c,(o||!n.visible)&&d(s,{w:n.w,h:n.h,time:n.seed,shape:e,colors:a,grain:r}))});if(c.observe(t),o)return()=>c.disconnect();let f=new IntersectionObserver(([e])=>{n.visible=e.isIntersecting,n.visible&&(p||(p=requestAnimationFrame(g)))},{rootMargin:"120px"});return f.observe(t),u.add(n),()=>{u.delete(n),f.disconnect(),c.disconnect()}},[e,a,r,i]),(0,t.jsx)("span",{className:`${c.default.box} ${o}`,"aria-hidden":"true",children:(0,t.jsx)("canvas",{ref:l,className:c.default.grain})})},"NIGHT_GRAIN",0,{ground:"#0f0f0e",mid:"#c2410c",core:"#ffb48a"},"glowOn",0,e=>{let[a,t]=b[e.toLowerCase()]??["#ffb48a","#ffffff"];return{ground:e,mid:a,core:t}}],36700)},6122,e=>{e.v({block:"JNuhUq_block",dot:"JNuhUq_dot",float:"JNuhUq_float",hop:"JNuhUq_hop",inline:"JNuhUq_inline"})},66295,e=>{e.v({art:"_1fm2Yq_art",card:"_1fm2Yq_card",glow:"_1fm2Yq_glow",head:"_1fm2Yq_head",headline:"_1fm2Yq_headline",ink:"_1fm2Yq_ink",item:"_1fm2Yq_item",lilac:"_1fm2Yq_lilac",name:"_1fm2Yq_name",orange:"_1fm2Yq_orange",peach:"_1fm2Yq_peach",price:"_1fm2Yq_price",sage:"_1fm2Yq_sage",section:"_1fm2Yq_section",top:"_1fm2Yq_top",track:"_1fm2Yq_track",wrap:"_1fm2Yq_wrap"})},53779,e=>{"use strict";var a=e.i(43476),t=e.i(22016),s=e.i(71645),r=e.i(65506),i=e.i(40462),o=e.i(83495),l=e.i(75324),n=e.i(65747),d=e.i(93158),c=e.i(36700),f=e.i(1760);let u=({className:e,color:t})=>(0,a.jsx)("svg",{className:`${f.default.sparkle} ${e}`,viewBox:"0 0 20 20","data-twinkle":!0,"aria-hidden":"true",children:(0,a.jsx)("path",{d:"M10 0C10 7 13 10 20 10 13 10 10 13 10 20 10 13 7 10 0 10 7 10 10 7 10 0Z",fill:t})}),p={"google-profile":(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:`${f.default.circle} ${f.default.g1}`,"data-float":!0}),(0,a.jsx)("div",{className:`${f.default.halfDome} ${f.default.g2}`}),(0,a.jsx)("div",{className:f.default.gCardWrap,"data-float":!0,children:(0,a.jsxs)("div",{className:f.default.gCard,children:[(0,a.jsx)("p",{className:f.default.gName,children:"Juniper Coffee"}),(0,a.jsxs)("p",{className:f.default.gLine,children:[[0,1,2,3,4].map(e=>(0,a.jsx)("span",{className:f.default.star,"data-star":!0,children:"★"},e))," ","4.9 · 212 reviews"]}),(0,a.jsx)("p",{className:f.default.gMuted,children:"Open · Closes 6 PM"})]})}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagInk} ${f.default.g3}`,"data-burst":!0,children:"Correct hours"}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagCream} ${f.default.g4}`,"data-burst":!0,children:"10 of your photos"}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagPeach} ${f.default.g5}`,"data-burst":!0,children:"Review link"}),(0,a.jsx)(u,{className:f.default.g6,color:"#fffdf8"}),(0,a.jsx)(u,{className:f.default.g7,color:"#2e211b"})]}),"lead-form":(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:`${f.default.circle} ${f.default.f1}`,"data-float":!0}),(0,a.jsxs)("div",{className:f.default.phone,children:[(0,a.jsx)("p",{className:f.default.phoneTitle,children:"Book a class"}),[60,82,44].map(e=>(0,a.jsx)("div",{className:f.default.field,children:(0,a.jsx)("div",{className:f.default.fieldText,style:{width:`${e}%`},"data-bar":!0})},e)),(0,a.jsx)("div",{className:f.default.send,"data-press":!0,children:"Send request"})]}),(0,a.jsx)("div",{className:f.default.toastWrap,"data-toast":!0,children:(0,a.jsxs)("span",{className:f.default.toast,children:["New booking",(0,a.jsx)("br",{}),"from Jordan"]})}),(0,a.jsx)(u,{className:f.default.f2,color:"#cfc6ff"})]}),"website-refresh":(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:f.default.browserWrap,"data-float":!0,children:(0,a.jsxs)("div",{className:f.default.browser,children:[(0,a.jsxs)("div",{className:f.default.dots,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.sage}`,"data-fill":!0,style:{height:120}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.inkBlock}`,"data-fill":!0,style:{height:10,width:"70%",margin:"12px 4px 0"}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.sandBlock}`,style:{height:7,width:"90%",margin:"8px 4px 0"}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.sandBlock}`,style:{height:7,width:"60%",margin:"6px 4px 0"}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.orangeBlock}`,"data-fill":!0,style:{height:26,width:96,margin:"12px 4px 4px"}})]})}),(0,a.jsx)("div",{className:f.default.miniWrap,children:(0,a.jsxs)("div",{className:f.default.mini,children:[(0,a.jsx)("div",{className:`${f.default.block} ${f.default.sage}`,"data-fill":!0,style:{height:70}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.inkBlock}`,"data-fill":!0,style:{height:7,marginTop:8}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.sandBlock}`,style:{height:5,width:"70%",marginTop:6}}),(0,a.jsx)("div",{className:`${f.default.block} ${f.default.orangeBlock}`,"data-fill":!0,style:{height:20,width:60,marginTop:10}})]})}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagInk} ${f.default.w1}`,"data-burst":!0,children:"Checked on mobile"})]}),"short-videos":(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{className:f.default.reels,children:[(0,a.jsx)("div",{className:`${f.default.reel} ${f.default.reelL}`,children:(0,a.jsx)("span",{className:f.default.playSmall})}),(0,a.jsxs)("div",{className:`${f.default.reel} ${f.default.reelC}`,"data-float":!0,children:[(0,a.jsx)("span",{className:f.default.playBig,"data-play":!0}),(0,a.jsx)("span",{className:f.default.progress,"data-bar":!0})]}),(0,a.jsx)("div",{className:`${f.default.reel} ${f.default.reelR}`,children:(0,a.jsx)("span",{className:f.default.playSmall})})]}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagCream} ${f.default.v1}`,"data-burst":!0,children:"Text overlays"}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagInk} ${f.default.v2}`,"data-burst":!0,children:"Ready to post"})]}),"social-plan":(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{className:f.default.grid,children:["#fa560c","#fffdf8","#2e211b","#7fb08a","#ffd9c2","#6b2f55","#fffdf8","#fa560c","#e9b99a","#2e211b","#cfe3c6","#fffdf8"].map((e,t)=>(0,a.jsx)("div",{className:f.default.tile,style:{background:e},"data-tile":!0},t))}),(0,a.jsx)("span",{className:`${f.default.tag} ${f.default.tagInk} ${f.default.p1}`,"data-burst":!0,children:"Captions included"}),(0,a.jsx)(u,{className:f.default.p2,color:"#fffdf8"})]})};var h=e.i(6122);function m({ink:e=!1,inline:t=!0,size:s}){return(0,a.jsx)("span",{className:t?h.default.inline:h.default.block,style:s?{width:s,height:s}:void 0,"aria-hidden":"true",children:(0,a.jsxs)("svg",{viewBox:"0 0 48 48",width:"100%",height:"100%",overflow:"visible",children:[(0,a.jsx)("rect",{width:"48",height:"48",rx:"12",fill:e?"#2E211B":"#FA560C"}),(0,a.jsx)("rect",{className:h.default.dot,x:"9",y:"25",width:"7",height:"7",rx:"1.6",fill:"#FFFDF8"}),(0,a.jsx)("rect",{className:h.default.dot,style:{animationDelay:"0.12s"},x:"18.5",y:"25",width:"7",height:"7",rx:"1.6",fill:"#FFFDF8"}),(0,a.jsx)("rect",{className:h.default.dot,style:{animationDelay:"0.24s"},x:"28",y:"25",width:"7",height:"7",rx:"1.6",fill:"#FFFDF8"}),(0,a.jsx)("rect",{className:h.default.hop,x:"33",y:"13",width:"7",height:"7",rx:"1.6",fill:e?"#FA560C":"#231915"})]})})}var g=e.i(42998),b=e.i(66295);let x={"google-profile":{headline:"Clean up your Google listing.",tone:b.default.orange,glow:{ground:"#fa560c",mid:"#ff9b5e",core:"#ffe8d6"}},"lead-form":{headline:"Turn visitors into bookings.",tone:b.default.ink,glow:{ground:"#2e211b",mid:"#8a3b14",core:"#ffb48a"}},"website-refresh":{headline:"Refresh up to five pages.",tone:b.default.peach,glow:{ground:"#ffd9c2",mid:"#ffb48a",core:"#fff6ef"}},"short-videos":{headline:"Four reels from your footage.",tone:b.default.sage,glow:{ground:"#cfe3c6",mid:"#a5cc98",core:"#f6fbf3"}},"social-plan":{headline:"Twelve posts, every month.",tone:b.default.lilac,glow:{ground:"#cfc6ff",mid:"#a99cf5",core:"#f7f5ff"}}},v=[{sel:"[data-burst]",from:{scale:0,rotation:()=>i.f.utils.random(-24,24),autoAlpha:0},to:{scale:1,rotation:0,autoAlpha:1,duration:.8,stagger:.09},at:.15},{sel:"[data-star]",from:{scale:.3,autoAlpha:.15},to:{scale:1,autoAlpha:1,duration:.5,stagger:.1,ease:"back.out(3)"},at:.1},{sel:"[data-bar]",from:{scaleX:0},to:{scaleX:1,duration:.55,stagger:.25,ease:"power2.out"},at:.1},{sel:"[data-tile]",from:{scale:0,rotation:-25},to:{scale:1,rotation:0,duration:.6,stagger:.045,ease:"back.out(2)"},at:0},{sel:"[data-fill]",to:{backgroundColor:"#eadbca",duration:.5,stagger:.12,ease:"power1.out"},at:.1},{sel:"[data-press]",from:{scale:1},to:{scale:.92,duration:.12,yoyo:!0,repeat:1,ease:"power1.inOut"},at:.95},{sel:"[data-toast]",from:{y:-34,autoAlpha:0,scale:.9},to:{y:0,autoAlpha:1,scale:1,duration:.7,ease:"back.out(2.2)"},at:1.1}];function w(e){let a=i.f.utils.selector(e),t=i.f.timeline({paused:!0,defaults:{ease:"back.out(1.8)"}});return v.forEach(({sel:e,from:s,to:r,at:i})=>{let o=a(e);o.length&&(s?t.fromTo(o,s,r,i):t.from(o,r,i))}),t}e.s(["ProjectCards",0,function({glow:e=!1}={}){let f=(0,s.useRef)(null);return(0,n.f)(()=>{let e=i.f.matchMedia();e.add(r.f,()=>{let e,a=f.current;if(!a)return;let t=a.querySelector("h2"),s=t?l.f.create(t,{type:"words",wordsClass:"pcw"}):null;return s&&i.f.fromTo(s.words,{autoAlpha:0,filter:"blur(12px)",yPercent:30},{autoAlpha:1,filter:"blur(0px)",yPercent:0,duration:1.1,stagger:.06,ease:"power3.out",scrollTrigger:{trigger:t,start:"top 82%"}}),i.f.fromTo("[data-more]",{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:t,start:"top 75%"}}),(e=i.f.utils.selector(a))("[data-float]").forEach((e,a)=>i.f.to(e,{y:-10,duration:2.6+a%3*.5,ease:"sine.inOut",yoyo:!0,repeat:-1,delay:.2*a})),e("[data-twinkle]").forEach((e,a)=>i.f.fromTo(e,{scale:.2,autoAlpha:0,rotation:0},{scale:1,autoAlpha:1,rotation:90,duration:1,ease:"sine.inOut",yoyo:!0,repeat:-1,delay:.45*a})),e("[data-play]").forEach(e=>i.f.to(e,{scale:1.18,duration:.7,ease:"sine.inOut",yoyo:!0,repeat:-1})),()=>s?.revert()}),e.add(`${r.f} and (min-width: 900px)`,()=>{let e=f.current?.querySelector("[data-wrap]"),a=f.current?.querySelector("[data-track]");if(!e||!a)return;let t=()=>Math.max(0,a.scrollWidth-e.clientWidth),s=i.f.to(a,{x:()=>-t(),ease:"none",scrollTrigger:{trigger:e,start:"center center",end:()=>`+=${t()}`,pin:!0,scrub:.8,invalidateOnRefresh:!0}});i.f.utils.toArray("[data-card]",a).forEach(e=>{let a=w(e);o.f.create({trigger:e,containerAnimation:s,start:"left 92%",once:!0,onEnter:()=>a.play()}),e.addEventListener("mouseenter",()=>a.restart())})}),e.add(`${r.f} and (max-width: 899px)`,()=>{let e=f.current?.querySelector("[data-track]");e&&i.f.utils.toArray("[data-card]",e).forEach((a,t)=>{let s=w(a);o.f.create({trigger:e,start:"top 80%",once:!0,onEnter:()=>i.f.delayedCall(.15*t,()=>s.play())})})})},{scope:f}),(0,a.jsxs)("section",{ref:f,id:"projects",className:b.default.section,"aria-labelledby":"projects-title",children:[(0,a.jsxs)("div",{className:b.default.head,children:[(0,a.jsxs)("h2",{id:"projects-title",className:g.default.h,children:["Five projects for",(0,a.jsx)("br",{}),(0,a.jsx)(m,{})," every business"]}),(0,a.jsxs)(t.default,{href:"/projects",className:`${g.default.pill} ${g.default.pillSmall} ${g.default.sand}`,"data-more":!0,children:["See what's included",(0,a.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 12 12","aria-hidden":"true",children:(0,a.jsx)("path",{d:"M3 9 9 3M4 3h5v5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),(0,a.jsx)("div",{className:b.default.wrap,"data-wrap":!0,children:(0,a.jsx)("ul",{className:b.default.track,"data-track":!0,children:d.H.map(s=>(0,a.jsx)("li",{className:b.default.item,children:(0,a.jsxs)(t.default,{href:`/apply/business?offer=${s.id}`,className:`${b.default.card} ${x[s.id].tone}`,"data-card":!0,children:[(0,a.jsxs)("span",{className:b.default.top,children:[(0,a.jsx)("span",{className:b.default.headline,children:x[s.id].headline}),(0,a.jsx)("span",{className:b.default.price,children:(0,d.I)(s)})]}),(0,a.jsx)("span",{className:b.default.name,children:s.name}),(0,a.jsxs)("span",{className:b.default.art,"aria-hidden":"true",children:[e&&(0,a.jsx)(c.Grain,{shape:"glow",colors:x[s.id].glow,grain:.45,speed:.5,className:b.default.glow}),p[s.id]]})]})},s.id))})})]})}],53779)},1760,e=>{e.v({block:"B_GbYW_block",browser:"B_GbYW_browser",browserWrap:"B_GbYW_browserWrap",circle:"B_GbYW_circle",dots:"B_GbYW_dots",f1:"B_GbYW_f1",f2:"B_GbYW_f2",field:"B_GbYW_field",fieldText:"B_GbYW_fieldText",g1:"B_GbYW_g1",g2:"B_GbYW_g2",g3:"B_GbYW_g3",g4:"B_GbYW_g4",g5:"B_GbYW_g5",g6:"B_GbYW_g6",g7:"B_GbYW_g7",gCard:"B_GbYW_gCard",gCardWrap:"B_GbYW_gCardWrap",gLine:"B_GbYW_gLine",gMuted:"B_GbYW_gMuted",gName:"B_GbYW_gName",grid:"B_GbYW_grid",halfDome:"B_GbYW_halfDome",inkBlock:"B_GbYW_inkBlock",mini:"B_GbYW_mini",miniWrap:"B_GbYW_miniWrap",orangeBlock:"B_GbYW_orangeBlock",p1:"B_GbYW_p1",p2:"B_GbYW_p2",phone:"B_GbYW_phone",phoneTitle:"B_GbYW_phoneTitle",playBig:"B_GbYW_playBig",playSmall:"B_GbYW_playSmall",progress:"B_GbYW_progress",reel:"B_GbYW_reel",reelC:"B_GbYW_reelC",reelL:"B_GbYW_reelL",reelR:"B_GbYW_reelR",reels:"B_GbYW_reels",sage:"B_GbYW_sage",sandBlock:"B_GbYW_sandBlock",send:"B_GbYW_send",sparkle:"B_GbYW_sparkle",star:"B_GbYW_star",tag:"B_GbYW_tag",tagCream:"B_GbYW_tagCream",tagInk:"B_GbYW_tagInk",tagPeach:"B_GbYW_tagPeach",tile:"B_GbYW_tile",toast:"B_GbYW_toast",toastWrap:"B_GbYW_toastWrap",v1:"B_GbYW_v1",v2:"B_GbYW_v2",w1:"B_GbYW_w1"})},42998,e=>{e.v({cream:"oTg1Oq_cream",glass:"oTg1Oq_glass",h:"oTg1Oq_h",ink:"oTg1Oq_ink",peach:"oTg1Oq_peach",pill:"oTg1Oq_pill",pillBig:"oTg1Oq_pillBig",pillSmall:"oTg1Oq_pillSmall",sand:"oTg1Oq_sand"})},81120,e=>{"use strict";var a=e.i(43476),t=e.i(71645),s=e.i(34900);e.s(["HopVideo",0,function({className:e=""}){let r=(0,t.useRef)(null);return(0,t.useEffect)(()=>{let e=r.current;if(!e)return;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void e.pause();let a=new IntersectionObserver(([a])=>{a.isIntersecting?e.play().catch(()=>void 0):e.pause()});return a.observe(e),()=>a.disconnect()},[]),(0,a.jsxs)("video",{ref:r,className:e,muted:!0,loop:!0,playsInline:!0,autoPlay:!0,preload:"metadata",poster:(0,s.N)("/motion/hop-poster.webp"),"aria-hidden":"true",children:[(0,a.jsx)("source",{src:(0,s.N)("/motion/hop.mov"),type:'video/quicktime; codecs="hvc1"'}),(0,a.jsx)("source",{src:(0,s.N)("/motion/hop.webm"),type:"video/webm"})]})}])},384,e=>{"use strict";var a=e.i(71645),t=e.i(34900);let s=e=>(0,t.N)(`/sp/icons/${e}.webp`),r=[[["café",s("coffee")],["bakery",s("croissant")],["taco truck",s("taco")],["coffee bar",s("coffee")]],[["salon",s("scissors")],["barbershop",s("barber")],["florist",s("bouquet")],["dentist",s("tooth")]],[["gym",s("dumbbell")],["yoga studio",s("yoga")],["bike shop",s("bicycle")],["music school",s("guitar")]]],i=e=>import((0,t.N)(`/showpiece/js/${e}`));e.s(["ShowpieceRuntime",0,function(){return(0,a.useEffect)(()=>{let e=!0;return(async()=>{let[a,s]=await Promise.all([i("reveal.js"),i("typed.js")]);if(!e)return;document.querySelectorAll("[data-split]").forEach(e=>{e.querySelector(".w")||s.splitWords(e,{every:Number(e.dataset.every??90),start:Number(e.dataset.start??0)})}),a.initReveal(),s.cyclePills(Array.from(document.querySelectorAll(".sp-pill")),r,{every:1400,firstDelay:4200});let o=document.querySelector("[data-hop-name]");o&&window.setTimeout(()=>s.typeLetters(o,"Hop says hi"),1300);let l=document.querySelector("[data-sticker-field]");if(l){let e=new IntersectionObserver(async([a])=>{if(a.isIntersecting){e.disconnect();try{let[e,a]=await Promise.all([i("sticker-field.js"),i("sticker-shapes.js")]);await e.initStickerField(l,{shapes:a.STICKER_SHAPES,textures:(0,t.N)("/sp/field/"),three:(0,t.N)("/vendor/three.module.min.js"),headline:window.matchMedia("(max-width: 600px)").matches?["Made for","every kind","of Austin","business."]:["Made for every kind","of Austin business."],headlineFont:getComputedStyle(l).fontFamily,groundColor:0xfa560c,count:64,seed:11,fallback:()=>l.classList.add("is-flat")})}catch(e){console.error("[showpiece] sticker field failed",e),l.classList.add("is-flat")}}},{rootMargin:"100% 0px"});e.observe(l)}})().catch(e=>console.error("[showpiece] runtime failed",e)),()=>{e=!1}},[]),null}])},54111,e=>{"use strict";var a=e.i(43476),t=e.i(71645),s=e.i(36700);let r=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,i=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:r("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:r("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:r("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:r("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:r("1498050108023-c5249f4df085")}],o=`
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
`;e.s(["default",0,function({eyebrow:e="",items:r=i,defaultOpen:l=0,glow:n=!1}){let[d,c]=(0,t.useState)(l),[f,u]=(0,t.useState)(l);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("style",{children:o}),(0,a.jsxs)("div",{className:"fa-stage",children:[(0,a.jsxs)("aside",{className:"fa-panel-left",children:[e?(0,a.jsx)("span",{className:"fa-eyebrow",children:e}):null,(0,a.jsx)("div",{className:"fa-faq",children:r.map((e,t)=>(0,a.jsxs)("div",{className:`fa-item${d===t?" open":""}`,children:[(0,a.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":d===t,"aria-controls":`fa-answer-${e.num}`,id:`fa-question-${e.num}`,onClick:()=>{d===t?c(null):(c(t),u(t))},children:[(0,a.jsx)("span",{className:"fa-q",children:e.question}),(0,a.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"fa-v"}),(0,a.jsx)("span",{className:"fa-h"})]})]}),(0,a.jsxs)("div",{className:"fa-body",id:`fa-answer-${e.num}`,role:"region","aria-labelledby":`fa-question-${e.num}`,"aria-hidden":d!==t,inert:d!==t,children:[(0,a.jsx)("div",{className:"fa-content-wrap",children:(0,a.jsx)("div",{className:"fa-content",children:(0,a.jsx)("p",{children:e.answer})})}),(0,a.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,a.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:r.map((e,t)=>e.visual?(0,a.jsxs)("div",{className:`fa-visual${f===t?" active":""}`,style:{background:e.tone??"#ffe3d3"},children:[n&&(0,a.jsx)(s.Grain,{shape:"glow",colors:(0,s.glowOn)(e.tone??"#ffe3d3"),grain:.45,speed:.5,className:"fa-glow"}),(0,a.jsx)("div",{className:"fa-visual-card",children:e.visual})]},e.num):(0,a.jsx)("img",{className:f===t?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])},93158,e=>{"use strict";let a=[{id:"google-profile",name:"Google profile cleanup",price:199,monthly:!1,scope:"Fix your verified Google Business Profile, add your photos, set up a review-request link.",includes:["Name, hours, categories, services, description","Up to 10 of your photos","A review-request link and message"],excludes:"new or suspended profiles, review replies, ads, buying reviews.",access:"Manager access on your profile. Never the owner password."},{id:"lead-form",name:"Lead form fix",price:249,monthly:!1,scope:"One working contact or booking form that sends every lead to your inbox.",includes:["One form on your site, or your booking embed","Test submissions and a confirmation message","Every lead routed to your inbox"],excludes:"new booking software, CRM setup, follow-up automation, payments.",access:"A contributor seat on your site builder."},{id:"website-refresh",name:"Website refresh",price:599,monthly:!1,scope:"Refresh up to 5 pages on your existing Squarespace, Wix or Mindbody site.",includes:["Up to 5 existing pages, checked on mobile","Light copy edits from your text","Your existing forms keep working"],excludes:"new builds, platform moves, domains, e-commerce, new copy.",access:"A contributor seat on your site builder."},{id:"short-videos",name:"Short-form videos",price:349,monthly:!1,scope:"4 edited reels from footage you supply.",includes:["4 edited vertical reels","Text overlays","Music the platform licenses"],excludes:"filming, posting or scheduling, ads.",access:"No logins. Footage arrives in a shared folder."},{id:"social-plan",name:"Social content plan",price:399,monthly:!0,scope:"12 designed posts plus captions a month, month to month.",includes:["12 designed posts a month","A caption for each post","Made from your photos and a monthly brief"],excludes:"posting from your account, DMs, comment replies, ads.",access:"No logins required. A scheduler seat is optional."}],t=a.map(e=>e.id);e.s(["H",0,a,"$",0,t,"x",0,function(e){return a.find(a=>a.id===e)},"I",0,function(e){return`$${e.price}${e.monthly?"/mo":""}`}])}]);