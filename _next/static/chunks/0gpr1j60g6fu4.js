(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,20296,e=>{e.v({field:"-tqKBG_field",ink:"-tqKBG_ink",orange:"-tqKBG_orange",paper:"-tqKBG_paper",sky:"-tqKBG_sky"})},9429,e=>{"use strict";var a=e.i(43476),s=e.i(20296);e.s(["f",0,function({tone:e,id:t,className:i="",children:r,label:o}){return(0,a.jsx)("section",{id:t,className:`${s.default.field} ${s.default[e]} ${i}`,"aria-label":o,children:r})}])},40626,e=>{e.v({box:"BKoWqq_box",grain:"BKoWqq_grain"})},36700,e=>{"use strict";let a;var s=e.i(43476),t=e.i(71645);let i={glow:0,wave:1,ripple:2,corners:3},r=`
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
}`;function l(e){let a=parseInt(e.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(255&a)/255]}function n(e,a,s){let t=e.createShader(a);return t?(e.shaderSource(t,s),e.compileShader(t),e.getShaderParameter(t,e.COMPILE_STATUS))?t:(console.warn("grain shader:",e.getShaderInfoLog(t)),null):null}function d(e,s){let t=function(){if(void 0!==a)return a;a=null;let e=document.createElement("canvas"),s=e.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!s)return null;let t=n(s,s.VERTEX_SHADER,r),i=n(s,s.FRAGMENT_SHADER,o),l=s.createProgram();if(!t||!i||!l||(s.attachShader(l,t),s.attachShader(l,i),s.linkProgram(l),!s.getProgramParameter(l,s.LINK_STATUS)))return null;s.useProgram(l),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW);let d=s.getAttribLocation(l,"pos");s.enableVertexAttribArray(d),s.vertexAttribPointer(d,2,s.FLOAT,!1,0,0);let c={};for(let e of["res","time","shape","grain","ground","mid","core"])c[e]=s.getUniformLocation(l,`u_${e}`);return e.addEventListener("webglcontextlost",()=>{a=void 0}),a={gl:s,canvas:e,u:c}}();if(!t)return!1;let{gl:d,canvas:c,u:f}=t;return(c.width<s.w||c.height<s.h)&&(c.width=Math.max(c.width,s.w),c.height=Math.max(c.height,s.h)),d.viewport(0,0,s.w,s.h),d.uniform2f(f.res,s.w,s.h),d.uniform1f(f.time,s.time),d.uniform1f(f.shape,i[s.shape]),d.uniform1f(f.grain,s.grain),d.uniform3fv(f.ground,l(s.colors.ground)),d.uniform3fv(f.mid,l(s.colors.mid)),d.uniform3fv(f.core,l(s.colors.core)),d.drawArrays(d.TRIANGLE_STRIP,0,4),e.globalCompositeOperation="copy",e.drawImage(c,0,c.height-s.h,s.w,s.h,0,0,s.w,s.h),!0}var c=e.i(40626);let f={ground:"#fa560c",mid:"#ff9b5e",core:"#ffe8d6"},u=new Set,p=0,h=0,m=0;function g(e){if(p=0,m||(m=e),e-h>=33){h=e;let a=(e-m)/1e3;u.forEach(e=>{e.visible&&e.w>0&&e.h>0&&d(e.ctx,{w:e.w,h:e.h,time:e.seed+a*e.speed,shape:e.shape,colors:e.colors,grain:e.grain})})}[...u].some(e=>e.visible)&&(p=requestAnimationFrame(g))}let x={"#ffe3d3":["#ffb48a","#fff8f3"],"#e7e0ff":["#b9acff","#ffffff"],"#d6f3e4":["#9fd9bb","#fbfffd"],"#dce8ff":["#a9c4ff","#ffffff"],"#ffdcea":["#ffa9c8","#fff7fa"]};e.s(["Grain",0,function({shape:e="glow",colors:a=f,grain:i=.45,speed:r=.6,className:o=""}){let l=(0,t.useRef)(null);return(0,t.useEffect)(()=>{let s=l.current,t=s?.getContext("2d");if(!s||!t)return;let o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n={ctx:t,el:s,w:0,h:0,visible:!1,shape:e,colors:a,grain:i,speed:r,seed:40*Math.random()},c=new ResizeObserver(([r])=>{let l=Math.round(r.contentRect.width),c=Math.round(r.contentRect.height);(l!==n.w||c!==n.h)&&(n.w=s.width=l,n.h=s.height=c,(o||!n.visible)&&d(t,{w:n.w,h:n.h,time:n.seed,shape:e,colors:a,grain:i}))});if(c.observe(s),o)return()=>c.disconnect();let f=new IntersectionObserver(([e])=>{n.visible=e.isIntersecting,n.visible&&(p||(p=requestAnimationFrame(g)))},{rootMargin:"120px"});return f.observe(s),u.add(n),()=>{u.delete(n),f.disconnect(),c.disconnect()}},[e,a,i,r]),(0,s.jsx)("span",{className:`${c.default.box} ${o}`,"aria-hidden":"true",children:(0,s.jsx)("canvas",{ref:l,className:c.default.grain})})},"NIGHT_GRAIN",0,{ground:"#0f0f0e",mid:"#c2410c",core:"#ffb48a"},"glowOn",0,e=>{let[a,s]=x[e.toLowerCase()]??["#ffb48a","#ffffff"];return{ground:e,mid:a,core:s}}],36700)},76432,e=>{e.v({accent:"L8HCKa_accent",btn:"L8HCKa_btn",btns:"L8HCKa_btns",card:"L8HCKa_card",dark:"L8HCKa_dark",glow:"L8HCKa_glow",p1:"L8HCKa_p1",p2:"L8HCKa_p2",p3:"L8HCKa_p3",p4:"L8HCKa_p4",pop:"L8HCKa_pop",popCard:"L8HCKa_popCard",section:"L8HCKa_section",sub:"L8HCKa_sub",title:"L8HCKa_title"})},36476,e=>{"use strict";var a=e.i(43476),s=e.i(22016),t=e.i(71645),i=e.i(65506),r=e.i(40462),o=e.i(75324),l=e.i(65747),n=e.i(36700),d=e.i(7690),c=e.i(76432);let f=[{kind:"review",className:c.default.p1},{kind:"post",className:c.default.p2},{kind:"thanks",className:c.default.p3},{kind:"reel2",className:c.default.p4}];e.s(["FinalCta",0,function({title:e="Got a project,",accent:u="or want one?",sub:p="Pick a fixed-price project for your business, or apply to work on one. Either way, Modus checks the work.",primary:h={label:"Get a project",href:"/apply/business"},secondary:m={label:"Apply as a student",href:"/apply/student"},glow:g=!1}){let x=(0,t.useRef)(null);return(0,l.f)(()=>{r.f.matchMedia().add(i.f,()=>{let e=x.current?.querySelector("h2"),a={trigger:"[data-final]",start:"top 70%"};if(e){let s=o.f.create(e,{type:"words",mask:"words",wordsClass:"fw"});r.f.from(s.words,{yPercent:110,duration:1.1,stagger:.07,ease:"power4.out",scrollTrigger:a})}r.f.fromTo("[data-final]",{scale:.9,y:60},{scale:1,y:0,ease:"none",scrollTrigger:{trigger:"[data-final]",start:"top bottom",end:"top 30%",scrub:.6}}),r.f.fromTo("[data-pop]",{scale:0,rotate:e=>e%2?30:-30},{scale:1,rotate:0,duration:1.2,stagger:.09,delay:.3,ease:"back.out(2)",scrollTrigger:a}),r.f.utils.toArray("[data-pop] > span").forEach((e,a)=>{r.f.to(e,{y:-12,duration:2.4+.35*a,ease:"sine.inOut",repeat:-1,yoyo:!0})}),r.f.fromTo("[data-final-in]",{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.1,delay:.4,ease:"power3.out",scrollTrigger:a})})},{scope:x}),(0,a.jsx)("section",{ref:x,className:c.default.section,"aria-labelledby":"cta-title",children:(0,a.jsxs)("div",{className:c.default.card,"data-final":!0,children:[g&&(0,a.jsx)(n.Grain,{shape:"glow",colors:(0,n.glowOn)("#e7e0ff"),grain:.45,speed:.45,className:c.default.glow}),f.map(e=>(0,a.jsx)("span",{className:`${c.default.pop} ${e.className}`,"data-pop":!0,"aria-hidden":"true",children:(0,a.jsx)("span",{className:c.default.popCard,children:(0,a.jsx)(d.v,{item:(0,d.h)(e.kind)})})},e.kind)),(0,a.jsxs)("h2",{id:"cta-title",className:c.default.title,children:[e," ",(0,a.jsx)("em",{className:c.default.accent,children:u})]}),(0,a.jsx)("p",{className:c.default.sub,"data-final-in":!0,children:p}),(0,a.jsxs)("div",{className:c.default.btns,"data-final-in":!0,children:[(0,a.jsx)(s.default,{href:h.href,className:c.default.btn,children:h.label}),(0,a.jsx)(s.default,{href:m.href,className:`${c.default.btn} ${c.default.dark}`,children:m.label})]})]})})}])},60211,e=>{e.v({bars:"fFax3q_bars",big:"fFax3q_big",blush:"fFax3q_blush",card:"fFax3q_card",center:"fFax3q_center",chips:"fFax3q_chips",field:"fFax3q_field",form:"fFax3q_form",hours:"fFax3q_hours",lilacBg:"fFax3q_lilacBg",listing:"fFax3q_listing",map:"fFax3q_map",mid:"fFax3q_mid",mintBg:"fFax3q_mintBg",note:"fFax3q_note",on:"fFax3q_on",orange:"fFax3q_orange",orangeBg:"fFax3q_orangeBg",pad:"fFax3q_pad",peachBg:"fFax3q_peachBg",phone:"fFax3q_phone",phoneBtn:"fFax3q_phoneBtn",phoneHero:"fFax3q_phoneHero",phoneLine:"fFax3q_phoneLine",pill:"fFax3q_pill",pin:"fFax3q_pin",plumBg:"fFax3q_plumBg",posts:"fFax3q_posts",qr:"fFax3q_qr",reel:"fFax3q_reel",roadA:"fFax3q_roadA",roadB:"fFax3q_roadB",sand:"fFax3q_sand",send:"fFax3q_send",site:"fFax3q_site",siteCards:"fFax3q_siteCards",siteNav:"fFax3q_siteNav",sky:"fFax3q_sky",skyBlue:"fFax3q_skyBlue",status:"fFax3q_status",tile:"fFax3q_tile"})},7690,e=>{"use strict";var a=e.i(43476),s=e.i(60211);let t=[{project:"google-profile",kind:"listing"},{project:"google-profile",kind:"review"},{project:"google-profile",kind:"hours"},{project:"lead-form",kind:"form"},{project:"lead-form",kind:"inbox"},{project:"lead-form",kind:"thanks"},{project:"website-refresh",kind:"site"},{project:"website-refresh",kind:"sitemap"},{project:"website-refresh",kind:"mobile"},{project:"short-videos",kind:"reel"},{project:"short-videos",kind:"delivery"},{project:"short-videos",kind:"reel2"},{project:"social-plan",kind:"post"},{project:"social-plan",kind:"grid"},{project:"social-plan",kind:"post2"}],i=["1110111","1010001","1110101","0001010","1101011","0010101","1110110"],r=["#fa560c","#d2cbff","#b3c8dd","#ddc8ae","#642f50","#ffdcea","#d6f3e4","#111110","#9a8cf0"];function o({tone:e,children:t}){return(0,a.jsx)("div",{className:`${s.default.tile} ${e}`,children:t})}function l({kind:e}){switch(e){case"listing":return(0,a.jsxs)("div",{className:s.default.listing,children:[(0,a.jsxs)("div",{className:s.default.map,children:[(0,a.jsx)("i",{className:s.default.roadA}),(0,a.jsx)("i",{className:s.default.roadB}),(0,a.jsx)("i",{className:s.default.pin})]}),(0,a.jsx)("strong",{children:"Your Studio"}),(0,a.jsx)("span",{children:"Fitness studio · Austin"}),(0,a.jsxs)("span",{children:[(0,a.jsx)("b",{children:"Open"})," · Closes 9 PM"]}),(0,a.jsxs)("div",{className:s.default.chips,children:[(0,a.jsx)("i",{children:"Directions"}),(0,a.jsx)("i",{children:"Call"}),(0,a.jsx)("i",{children:"Website"})]})]});case"review":return(0,a.jsxs)("div",{className:`${s.default.pad} ${s.default.peachBg}`,children:[(0,a.jsx)("strong",{className:s.default.big,children:"Loved your class?"}),(0,a.jsx)("div",{className:s.default.qr,"aria-hidden":"true",children:i.flatMap((e,t)=>[...e].map((e,i)=>(0,a.jsx)("i",{className:"1"===e?s.default.on:""},`${i}-${t}`)))}),(0,a.jsx)("span",{className:s.default.pill,children:"Leave a review"})]});case"hours":return(0,a.jsxs)("div",{className:s.default.pad,children:[(0,a.jsx)("strong",{className:s.default.mid,children:"Hours"}),(0,a.jsxs)("dl",{className:s.default.hours,children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Mon–Fri"}),(0,a.jsx)("dd",{children:"6 AM – 9 PM"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Sat"}),(0,a.jsx)("dd",{children:"8 AM – 2 PM"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Sun"}),(0,a.jsx)("dd",{children:"Closed"})]})]}),(0,a.jsxs)("span",{className:s.default.status,children:[(0,a.jsx)("i",{}),"Updated on Google"]})]});case"form":return(0,a.jsxs)("div",{className:s.default.form,children:[(0,a.jsx)("strong",{children:"Book a free class"}),(0,a.jsx)("span",{className:s.default.field,children:"Jordan"}),(0,a.jsx)("span",{className:s.default.field,children:"jordan@email.com"}),(0,a.jsx)("span",{className:s.default.field,children:"Saturday, 9 AM"}),(0,a.jsx)("span",{className:s.default.send,children:"Send request"})]});case"inbox":return(0,a.jsx)(o,{tone:s.default.orange,children:(0,a.jsx)("strong",{children:"Sent to your inbox"})});case"thanks":return(0,a.jsxs)("div",{className:`${s.default.pad} ${s.default.mintBg}`,children:[(0,a.jsx)("strong",{className:s.default.big,children:"Thanks, Jordan."}),(0,a.jsx)("span",{className:s.default.note,children:"See you Saturday at 9 AM. A confirmation is on its way to your email."})]});case"site":return(0,a.jsxs)("div",{className:`${s.default.site}`,children:[(0,a.jsxs)("div",{className:s.default.siteNav,children:[(0,a.jsx)("b",{children:"your studio"}),(0,a.jsx)("i",{children:"Book"})]}),(0,a.jsx)("strong",{children:"Move with us."}),(0,a.jsxs)("div",{className:s.default.siteCards,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]})]});case"sitemap":return(0,a.jsx)(o,{tone:s.default.sky,children:(0,a.jsx)("strong",{children:"Classes, pricing, booking"})});case"mobile":return(0,a.jsx)("div",{className:`${s.default.pad} ${s.default.lilacBg} ${s.default.center}`,children:(0,a.jsxs)("div",{className:s.default.phone,children:[(0,a.jsx)("div",{className:s.default.phoneHero,children:(0,a.jsx)("strong",{children:"Move with us."})}),(0,a.jsx)("span",{className:s.default.phoneBtn,children:"Book a class"}),(0,a.jsx)("i",{className:s.default.phoneLine}),(0,a.jsx)("i",{className:s.default.phoneLine})]})});case"reel":case"reel2":return(0,a.jsxs)("div",{className:`${s.default.reel} ${"reel"===e?s.default.plumBg:s.default.orangeBg}`,children:[(0,a.jsxs)("div",{className:s.default.bars,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]}),(0,a.jsx)("strong",{children:"reel"===e?"Saturday 9 AM crew":"New PRs this week"})]});case"delivery":return(0,a.jsx)(o,{tone:s.default.sand,children:(0,a.jsx)("strong",{children:"4 reels, cut from your footage"})});case"post":return(0,a.jsx)(o,{tone:s.default.skyBlue,children:(0,a.jsx)("strong",{children:"Sunrise flow, Sat 7 AM"})});case"post2":return(0,a.jsx)(o,{tone:s.default.blush,children:(0,a.jsx)("strong",{children:"Bring a friend free"})});case"grid":return(0,a.jsxs)("div",{className:s.default.pad,children:[(0,a.jsx)("strong",{className:s.default.mid,children:"yourstudio"}),(0,a.jsx)("span",{className:s.default.note,children:"12 new posts this month"}),(0,a.jsx)("div",{className:s.default.posts,children:r.map(e=>(0,a.jsx)("i",{style:{background:e}},e))})]})}}e.s(["m",0,{"google-profile":["listing","review"],"lead-form":["form","thanks"],"website-refresh":["site","mobile"],"short-videos":["reel","reel2"],"social-plan":["grid","post"]},"d",0,t,"v",0,function({item:e}){return(0,a.jsx)("div",{className:s.default.card,children:(0,a.jsx)(l,{kind:e.kind})})},"h",0,e=>t.find(a=>a.kind===e)??t[0]])},73339,e=>{e.v({dark:"amPABa_dark",fill:"amPABa_fill",flow:"amPABa_flow",head:"amPABa_head",inner:"amPABa_inner",mark:"amPABa_mark",step:"amPABa_step",stepText:"amPABa_stepText",stepTitle:"amPABa_stepTitle",steps:"amPABa_steps",stepsWrap:"amPABa_stepsWrap",sub:"amPABa_sub",title:"amPABa_title",track:"amPABa_track"})},88097,e=>{"use strict";var a=e.i(43476),s=e.i(71645),t=e.i(65506),i=e.i(40462),r=e.i(65747),o=e.i(73339);e.s(["HowItRuns",0,function({id:e,title:l,sub:n,steps:d,tone:c="light"}){let f=(0,s.useRef)(null);return(0,r.f)(()=>{i.f.matchMedia().add(t.f,()=>{i.f.fromTo("[data-fill]",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:"[data-flow]",start:"top 70%",end:"bottom 60%",scrub:.6}}),i.f.utils.toArray("[data-step]").forEach(e=>{i.f.fromTo(e,{y:40,autoAlpha:.15},{y:0,autoAlpha:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 82%"}});let a=e.querySelector("[data-mark]");a&&i.f.fromTo(a,{scale:.4,backgroundColor:"#e6e6e1"},{scale:1,backgroundColor:"#fa560c",duration:.6,ease:"back.out(2.4)",scrollTrigger:{trigger:e,start:"top 70%"}})})})},{scope:f}),(0,a.jsx)("section",{ref:f,id:e,className:`${o.default.flow} ${"dark"===c?o.default.dark:""}`,"aria-labelledby":`${e}-title`,children:(0,a.jsxs)("div",{className:o.default.inner,children:[(0,a.jsxs)("div",{className:o.default.head,children:[(0,a.jsx)("h2",{id:`${e}-title`,className:o.default.title,children:l}),n&&(0,a.jsx)("p",{className:o.default.sub,children:n})]}),(0,a.jsxs)("div",{className:o.default.stepsWrap,"data-flow":!0,children:[(0,a.jsx)("span",{className:o.default.track,"aria-hidden":"true",children:(0,a.jsx)("span",{className:o.default.fill,"data-fill":!0})}),(0,a.jsx)("ol",{className:o.default.steps,children:d.map((e,s)=>(0,a.jsxs)("li",{className:o.default.step,"data-step":!0,children:[(0,a.jsx)("span",{className:o.default.mark,"data-mark":!0,"aria-hidden":"true",children:String(s+1).padStart(2,"0")}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h3",{className:o.default.stepTitle,children:e.title}),(0,a.jsx)("p",{className:o.default.stepText,children:e.text})]})]},e.title))})]})]})})}])},80933,e=>{e.v({blush:"DEJm2a_blush",body:"DEJm2a_body",card:"DEJm2a_card",detail:"DEJm2a_detail",fan:"DEJm2a_fan",fanCard:"DEJm2a_fanCard",go:"DEJm2a_go",grid:"DEJm2a_grid",head:"DEJm2a_head",lilac:"DEJm2a_lilac",list:"DEJm2a_list",media:"DEJm2a_media",menu:"DEJm2a_menu",mint:"DEJm2a_mint",more:"DEJm2a_more",name:"DEJm2a_name",open:"DEJm2a_open",peach:"DEJm2a_peach",plus:"DEJm2a_plus",price:"DEJm2a_price",ruleList:"DEJm2a_ruleList",rules:"DEJm2a_rules",rulesBody:"DEJm2a_rulesBody",rulesGo:"DEJm2a_rulesGo",rulesNote:"DEJm2a_rulesNote",scope:"DEJm2a_scope",sky:"DEJm2a_sky",sub:"DEJm2a_sub",title:"DEJm2a_title",toggle:"DEJm2a_toggle"})},97041,e=>{"use strict";var a=e.i(43476),s=e.i(22016),t=e.i(71645),i=e.i(65506),r=e.i(40462),o=e.i(65747),l=e.i(93158),n=e.i(7690),d=e.i(80933);let c={"google-profile":d.default.peach,"lead-form":d.default.mint,"website-refresh":d.default.lilac,"short-videos":d.default.sky,"social-plan":d.default.blush},f={"google-profile":"Clean up a real business's Google listing: hours, services, photos and a review link.","lead-form":"Make one contact or booking form work properly, and route every lead to the owner.","website-refresh":"Refresh up to five pages on an existing Squarespace, Wix or Mindbody site.","short-videos":"Cut four vertical reels from footage the business sends you.","social-plan":"Design 12 posts a month, with captions, from the business's own photos."},u={business:{title:"Every project includes",items:["A Modus QA check before you see anything","One revision round","A 14-day support window","A refund if Modus can't make it right","Access revoked when the job closes"],note:"You supply the copy, photos and footage. Anything outside a project's list is quoted as a new job."},student:{title:"On every project",items:["You can decline any project","You work from home, never on-site","You post an update on the work every 48 hours","Modus QA checks the work, not your hours","Business files stay in the shared folder"],note:"Tell us your finals and AP weeks and we won't offer you work then."}};e.s(["OfferMenu",0,function({audience:e="business",id:p="projects",title:h,sub:m}){let g=(0,t.useRef)(null),[x,b]=(0,t.useState)(null),v="student"===e,j=u[e];return(0,o.f)(()=>{r.f.matchMedia().add(i.f,()=>{r.f.fromTo("[data-offer]",{y:70,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.08,ease:"power3.out",scrollTrigger:{trigger:"[data-offers]",start:"top 82%"}})})},{scope:g}),(0,a.jsxs)("section",{ref:g,id:p,className:d.default.menu,"aria-labelledby":`${p}-title`,children:[(0,a.jsxs)("div",{className:d.default.head,children:[(0,a.jsx)("h2",{id:`${p}-title`,className:d.default.title,children:h??(v?"Five kinds of projects.":"Five projects. Fixed prices.")}),(0,a.jsx)("p",{className:d.default.sub,children:m??(v?"Every project is small, clearly scoped and done from home for a local Austin business.":"Each one has a written scope. Open a card to see exactly what's in, what's out and what access it needs.")})]}),(0,a.jsxs)("ul",{className:d.default.grid,"data-offers":!0,children:[l.H.map(e=>{let t=x===e.id,i=`${p}-${e.id}-scope`;return(0,a.jsxs)("li",{className:`${d.default.card} ${t?d.default.open:""}`,"data-offer":!0,children:[(0,a.jsxs)("div",{className:`${d.default.media} ${c[e.id]}`,children:[(0,a.jsx)("div",{className:d.default.fan,"aria-hidden":"true",children:n.m[e.id].map(e=>(0,a.jsx)("div",{className:d.default.fanCard,children:(0,a.jsx)(n.v,{item:(0,n.h)(e)})},e))}),!v&&(0,a.jsxs)("span",{className:d.default.price,children:[(0,l.I)(e),e.monthly?"":" fixed"]})]}),(0,a.jsxs)("div",{className:d.default.body,children:[(0,a.jsx)("h3",{className:d.default.name,children:e.name}),(0,a.jsx)("p",{className:d.default.scope,children:v?f[e.id]:e.scope}),(0,a.jsx)("ul",{className:d.default.list,children:e.includes.map(e=>(0,a.jsx)("li",{children:e},e))}),(0,a.jsxs)("button",{type:"button",className:d.default.toggle,"aria-expanded":t,"aria-controls":i,onClick:()=>b(t?null:e.id),children:[t?"Hide scope details":"Scope details",(0,a.jsx)("span",{className:d.default.plus,"aria-hidden":"true"})]}),(0,a.jsx)("div",{id:i,className:d.default.more,inert:!t,"aria-hidden":!t,children:(0,a.jsxs)("div",{children:[(0,a.jsxs)("p",{className:d.default.detail,children:[(0,a.jsx)("b",{children:"Not included:"})," ",e.excludes]}),(0,a.jsxs)("p",{className:d.default.detail,children:[(0,a.jsx)("b",{children:v?"Access you'd use:":"Access it needs:"})," ",e.access]})]})}),!v&&(0,a.jsxs)(s.default,{href:`/apply/business?offer=${e.id}`,className:d.default.go,children:["Start this project ",(0,a.jsx)("span",{"aria-hidden":"true",children:"→"})]})]})]},e.id)}),(0,a.jsx)("li",{className:`${d.default.card} ${d.default.rules}`,"data-offer":!0,children:(0,a.jsxs)("div",{className:d.default.rulesBody,children:[(0,a.jsx)("h3",{className:d.default.name,children:j.title}),(0,a.jsx)("ul",{className:d.default.ruleList,children:j.items.map(e=>(0,a.jsx)("li",{children:e},e))}),(0,a.jsx)("p",{className:d.default.rulesNote,children:j.note}),(0,a.jsxs)(s.default,{href:v?"/apply/student":"/apply/business",className:d.default.rulesGo,children:[v?"Apply as a student":"Request a project"," ",(0,a.jsx)("span",{"aria-hidden":"true",children:"→"})]})]})})]})]})}])},33145,e=>{e.v({cloud:"k8ayWW_cloud",cloudA:"k8ayWW_cloudA",cloudB:"k8ayWW_cloudB",ctas:"k8ayWW_ctas",facts:"k8ayWW_facts",inkBtn:"k8ayWW_inkBtn",lineBtn:"k8ayWW_lineBtn",notice:"k8ayWW_notice",sub:"k8ayWW_sub",title:"k8ayWW_title",top:"k8ayWW_top"})},32333,e=>{"use strict";var a=e.i(43476),s=e.i(22016),t=e.i(71645),i=e.i(9429),r=e.i(34900),o=e.i(65506),l=e.i(40462),n=e.i(75324),d=e.i(65747),c=e.i(33145);e.s(["PageIntro",0,function({title:e,sub:f,ctas:u=[],facts:p=[],notice:h,children:m}){let g=(0,t.useRef)(null);return(0,d.f)(()=>{l.f.matchMedia().add(o.f,()=>{let e=g.current?.querySelector("h1");if(!e)return;let a=n.f.create(e,{type:"words",wordsClass:"pw"});return l.f.timeline({defaults:{ease:"power3.out"}}).set(e,{autoAlpha:1}).fromTo(a.words,{autoAlpha:0,filter:"blur(14px)",yPercent:25},{autoAlpha:1,filter:"blur(0px)",yPercent:0,duration:1.1,stagger:.06},.1).fromTo("[data-rise]",{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.08},.45),()=>a.revert()})},{scope:g}),(0,a.jsxs)(i.f,{tone:"sky",children:[(0,a.jsx)("img",{className:`${c.default.cloud} ${c.default.cloudA}`,src:(0,r.N)("/sp/hero/cloud-a.svg"),alt:""}),(0,a.jsx)("img",{className:`${c.default.cloud} ${c.default.cloudB}`,src:(0,r.N)("/sp/hero/cloud-b.svg"),alt:""}),(0,a.jsxs)("div",{ref:g,className:c.default.top,children:[(0,a.jsx)("h1",{className:c.default.title,"data-intro":!0,children:e}),(0,a.jsx)("p",{className:c.default.sub,"data-rise":!0,"data-intro":!0,children:f}),u.length>0&&(0,a.jsx)("div",{className:c.default.ctas,"data-rise":!0,"data-intro":!0,children:u.map(e=>"line"===e.kind?(0,a.jsx)(s.default,{href:e.href,className:c.default.lineBtn,children:e.label},e.label):(0,a.jsx)(s.default,{href:e.href,className:c.default.inkBtn,children:e.label},e.label))}),p.length>0&&(0,a.jsx)("ul",{className:c.default.facts,"data-rise":!0,"data-intro":!0,children:p.map(e=>(0,a.jsx)("li",{children:e},e))}),h&&(0,a.jsxs)("p",{className:c.default.notice,"data-rise":!0,"data-intro":!0,children:[(0,a.jsx)("i",{"aria-hidden":"true"}),h]}),m]})]})}])},54111,e=>{"use strict";var a=e.i(43476),s=e.i(71645),t=e.i(36700);let i=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,r=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:i("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:i("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:i("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:i("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:i("1498050108023-c5249f4df085")}],o=`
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
`;e.s(["default",0,function({eyebrow:e="",items:i=r,defaultOpen:l=0,glow:n=!1}){let[d,c]=(0,s.useState)(l),[f,u]=(0,s.useState)(l);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("style",{children:o}),(0,a.jsxs)("div",{className:"fa-stage",children:[(0,a.jsxs)("aside",{className:"fa-panel-left",children:[e?(0,a.jsx)("span",{className:"fa-eyebrow",children:e}):null,(0,a.jsx)("div",{className:"fa-faq",children:i.map((e,s)=>(0,a.jsxs)("div",{className:`fa-item${d===s?" open":""}`,children:[(0,a.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":d===s,"aria-controls":`fa-answer-${e.num}`,id:`fa-question-${e.num}`,onClick:()=>{d===s?c(null):(c(s),u(s))},children:[(0,a.jsx)("span",{className:"fa-q",children:e.question}),(0,a.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"fa-v"}),(0,a.jsx)("span",{className:"fa-h"})]})]}),(0,a.jsxs)("div",{className:"fa-body",id:`fa-answer-${e.num}`,role:"region","aria-labelledby":`fa-question-${e.num}`,"aria-hidden":d!==s,inert:d!==s,children:[(0,a.jsx)("div",{className:"fa-content-wrap",children:(0,a.jsx)("div",{className:"fa-content",children:(0,a.jsx)("p",{children:e.answer})})}),(0,a.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,a.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:i.map((e,s)=>e.visual?(0,a.jsxs)("div",{className:`fa-visual${f===s?" active":""}`,style:{background:e.tone??"#ffe3d3"},children:[n&&(0,a.jsx)(t.Grain,{shape:"glow",colors:(0,t.glowOn)(e.tone??"#ffe3d3"),grain:.45,speed:.5,className:"fa-glow"}),(0,a.jsx)("div",{className:"fa-visual-card",children:e.visual})]},e.num):(0,a.jsx)("img",{className:f===s?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])},93158,e=>{"use strict";let a=[{id:"google-profile",name:"Google profile cleanup",price:199,monthly:!1,scope:"Fix your verified Google Business Profile, add your photos, set up a review-request link.",includes:["Name, hours, categories, services, description","Up to 10 of your photos","A review-request link and message"],excludes:"new or suspended profiles, review replies, ads, buying reviews.",access:"Manager access on your profile. Never the owner password."},{id:"lead-form",name:"Lead form fix",price:249,monthly:!1,scope:"One working contact or booking form that sends every lead to your inbox.",includes:["One form on your site, or your booking embed","Test submissions and a confirmation message","Every lead routed to your inbox"],excludes:"new booking software, CRM setup, follow-up automation, payments.",access:"A contributor seat on your site builder."},{id:"website-refresh",name:"Website refresh",price:599,monthly:!1,scope:"Refresh up to 5 pages on your existing Squarespace, Wix or Mindbody site.",includes:["Up to 5 existing pages, checked on mobile","Light copy edits from your text","Your existing forms keep working"],excludes:"new builds, platform moves, domains, e-commerce, new copy.",access:"A contributor seat on your site builder."},{id:"short-videos",name:"Short-form videos",price:349,monthly:!1,scope:"4 edited reels from footage you supply.",includes:["4 edited vertical reels","Text overlays","Music the platform licenses"],excludes:"filming, posting or scheduling, ads.",access:"No logins. Footage arrives in a shared folder."},{id:"social-plan",name:"Social content plan",price:399,monthly:!0,scope:"12 designed posts plus captions a month, month to month.",includes:["12 designed posts a month","A caption for each post","Made from your photos and a monthly brief"],excludes:"posting from your account, DMs, comment replies, ads.",access:"No logins required. A scheduler seat is optional."}],s=a.map(e=>e.id);e.s(["H",0,a,"$",0,s,"x",0,function(e){return a.find(a=>a.id===e)},"I",0,function(e){return`$${e.price}${e.monthly?"/mo":""}`}])}]);