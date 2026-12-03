(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76432,e=>{e.v({accent:"L8HCKa_accent",btn:"L8HCKa_btn",btns:"L8HCKa_btns",card:"L8HCKa_card",dark:"L8HCKa_dark",p1:"L8HCKa_p1",p2:"L8HCKa_p2",p3:"L8HCKa_p3",p4:"L8HCKa_p4",pop:"L8HCKa_pop",popCard:"L8HCKa_popCard",section:"L8HCKa_section",sub:"L8HCKa_sub",title:"L8HCKa_title"})},36476,e=>{"use strict";var a=e.i(43476),t=e.i(22016),s=e.i(71645),r=e.i(65506),i=e.i(40462),o=e.i(75324),n=e.i(65747),l=e.i(7690),d=e.i(76432);let c=[{kind:"review",className:d.default.p1},{kind:"post",className:d.default.p2},{kind:"thanks",className:d.default.p3},{kind:"reel2",className:d.default.p4}];e.s(["FinalCta",0,function({title:e="Got a project,",accent:f="or want one?",sub:u="Pick a fixed-price project for your business, or apply to work on one. Either way, Modus checks the work.",primary:p={label:"Get a project",href:"/apply/business"},secondary:h={label:"Apply as a student",href:"/apply/student"}}){let m=(0,s.useRef)(null);return(0,n.f)(()=>{i.f.matchMedia().add(r.f,()=>{let e=m.current?.querySelector("h2"),a={trigger:"[data-final]",start:"top 70%"};if(e){let t=o.f.create(e,{type:"words",mask:"words",wordsClass:"fw"});i.f.from(t.words,{yPercent:110,duration:1.1,stagger:.07,ease:"power4.out",scrollTrigger:a})}i.f.fromTo("[data-final]",{scale:.9,y:60},{scale:1,y:0,ease:"none",scrollTrigger:{trigger:"[data-final]",start:"top bottom",end:"top 30%",scrub:.6}}),i.f.fromTo("[data-pop]",{scale:0,rotate:e=>e%2?30:-30},{scale:1,rotate:0,duration:1.2,stagger:.09,delay:.3,ease:"back.out(2)",scrollTrigger:a}),i.f.utils.toArray("[data-pop] > span").forEach((e,a)=>{i.f.to(e,{y:-12,duration:2.4+.35*a,ease:"sine.inOut",repeat:-1,yoyo:!0})}),i.f.fromTo("[data-final-in]",{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.1,delay:.4,ease:"power3.out",scrollTrigger:a})})},{scope:m}),(0,a.jsx)("section",{ref:m,className:d.default.section,"aria-labelledby":"cta-title",children:(0,a.jsxs)("div",{className:d.default.card,"data-final":!0,children:[c.map(e=>(0,a.jsx)("span",{className:`${d.default.pop} ${e.className}`,"data-pop":!0,"aria-hidden":"true",children:(0,a.jsx)("span",{className:d.default.popCard,children:(0,a.jsx)(l.v,{item:(0,l.h)(e.kind)})})},e.kind)),(0,a.jsxs)("h2",{id:"cta-title",className:d.default.title,children:[e," ",(0,a.jsx)("em",{className:d.default.accent,children:f})]}),(0,a.jsx)("p",{className:d.default.sub,"data-final-in":!0,children:u}),(0,a.jsxs)("div",{className:d.default.btns,"data-final-in":!0,children:[(0,a.jsx)(t.default,{href:p.href,className:d.default.btn,children:p.label}),(0,a.jsx)(t.default,{href:h.href,className:`${d.default.btn} ${d.default.dark}`,children:h.label})]})]})})}])},78677,e=>{e.v({arrow:"M9_mQG_arrow",caption:"M9_mQG_caption",price:"M9_mQG_price",ring:"M9_mQG_ring",selector:"M9_mQG_selector",slot:"M9_mQG_slot",stage:"M9_mQG_stage",start:"M9_mQG_start",viewport:"M9_mQG_viewport",what:"M9_mQG_what",window:"M9_mQG_window"})},64563,e=>{"use strict";var a=e.i(43476),t=e.i(22016),s=e.i(71645),r=e.i(65506),i=e.i(40462),o=e.i(83495),n=e.i(93158),l=e.i(7690),d=e.i(78677);let c=[...l.d,...l.d],f=c.length;l.d.length;let u=360/f,p=e=>(Math.round(-e/u)%f+f)%f;e.s(["f",0,function(){let e=(0,s.useRef)(null),f=(0,s.useRef)(null),h=(0,s.useRef)(null),m=(0,s.useRef)({rot:0,boost:0,held:!1,paused:!1}),[g,x]=(0,s.useState)(0);(0,s.useEffect)(()=>{let a=f.current,t=e.current;if(!a||!t)return;let s=m.current,n=parseFloat(getComputedStyle(a).getPropertyValue("--r"))||410,l=()=>{a.style.transform=`translateZ(${-n}px) rotateY(${s.rot}deg)`;let e=p(s.rot);x(a=>a===e?a:e)},d=()=>{n=parseFloat(getComputedStyle(a).getPropertyValue("--r"))||n,l()};if(window.addEventListener("resize",d),l(),!window.matchMedia(r.f).matches)return()=>window.removeEventListener("resize",d);s.rot=150,s.paused=!0;let c=i.f.to(s,{rot:0,duration:2.6,ease:"expo.out",delay:.5,onUpdate:l,onComplete:()=>void(s.paused=!1)}),u=(e,a)=>{s.paused||s.held||(s.rot+=-4.5*(1+s.boost)*a/1e3,s.boost*=.94,l())};i.f.ticker.add(u);let h=o.f.create({trigger:t,start:"top bottom",end:"bottom top",onUpdate:e=>{s.boost=Math.min(Math.abs(e.getVelocity())/220,8)}}),g=0,b=0,j=0,v=e=>{e.target?.closest("a, button")||(i.f.killTweensOf(s),s.held=!0,g=e.clientX,b=performance.now(),t.setPointerCapture(e.pointerId))},y=e=>{if(!s.held)return;let a=e.clientX-g,t=performance.now();j=.22*a/Math.max(t-b,1),s.rot+=.22*a,g=e.clientX,b=t,l()},w=()=>{s.held&&(s.held=!1,i.f.to(s,{rot:s.rot+420*j,duration:1.2,ease:"power3.out",onUpdate:l,onComplete:()=>void(s.paused=!1)}))};return t.addEventListener("pointerdown",v),t.addEventListener("pointermove",y),t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w),()=>{c.kill(),i.f.killTweensOf(s),i.f.ticker.remove(u),h.kill(),window.removeEventListener("resize",d),t.removeEventListener("pointerdown",v),t.removeEventListener("pointermove",y),t.removeEventListener("pointerup",w),t.removeEventListener("pointercancel",w)}},[]),(0,s.useEffect)(()=>{if(!h.current||!window.matchMedia(r.f).matches)return;let e=i.f.fromTo(h.current,{scale:.9,opacity:.4},{scale:1,opacity:1,duration:.5,ease:"back.out(2)"});return()=>void e.kill()},[g]);let b=e=>{let a=m.current,t=(Math.round(a.rot/u)-e)*u;a.paused=!0,i.f.killTweensOf(a);let s=()=>{let e=f.current;if(!e)return;let t=parseFloat(getComputedStyle(e).getPropertyValue("--r"))||410;e.style.transform=`translateZ(${-t}px) rotateY(${a.rot}deg)`,x(p(a.rot))};i.f.to(a,{rot:t,duration:.7*!!window.matchMedia(r.f).matches,ease:"power3.out",onUpdate:s,onComplete:()=>{s(),i.f.to(a,{delay:3,duration:0,onComplete:()=>void(a.paused=!1)})}})},j=c[g],v=(0,n.x)(j.project);return(0,a.jsxs)("div",{ref:e,id:"ring",className:d.default.stage,"data-stage":!0,children:[(0,a.jsx)("div",{className:d.default.viewport,"aria-hidden":"true",children:(0,a.jsx)("div",{ref:f,className:d.default.ring,children:c.map((e,t)=>(0,a.jsx)("div",{className:d.default.slot,style:{"--a":`${t*u}deg`},children:(0,a.jsx)(l.v,{item:e})},t))})}),(0,a.jsx)("div",{className:d.default.selector,"aria-hidden":"true","data-selector":!0,children:(0,a.jsx)("div",{ref:h,className:d.default.window,children:(0,a.jsx)(l.v,{item:j})})}),(0,a.jsxs)("div",{className:d.default.caption,"data-caption":!0,children:[(0,a.jsx)("button",{type:"button",className:d.default.arrow,onClick:()=>b(-1),"aria-label":"Previous project",children:"←"}),(0,a.jsxs)("p",{className:d.default.what,children:[(0,a.jsx)("span",{children:v?.name}),(0,a.jsxs)("span",{className:d.default.price,children:[v?(0,n.I)(v):"",v&&!v.monthly?" fixed":""]})]}),(0,a.jsx)(t.default,{href:`/apply/business?offer=${j.project}`,className:d.default.start,children:"Start this project →"}),(0,a.jsx)("button",{type:"button",className:d.default.arrow,onClick:()=>b(1),"aria-label":"Next project",children:"→"})]})]})}])},26291,e=>{e.v({about:"Gtgosq_about",aboutText:"Gtgosq_aboutText",aboutTitle:"Gtgosq_aboutTitle",col:"Gtgosq_col",grid:"Gtgosq_grid",h2:"Gtgosq_h2",head:"Gtgosq_head",label:"Gtgosq_label",lede:"Gtgosq_lede",lilac:"Gtgosq_lilac",mint:"Gtgosq_mint",orange:"Gtgosq_orange",panel:"Gtgosq_panel",rule:"Gtgosq_rule",section:"Gtgosq_section",sky:"Gtgosq_sky",text:"Gtgosq_text"})},16739,e=>{"use strict";var a=e.i(43476),t=e.i(71645),s=e.i(65506),r=e.i(40462),i=e.i(75324),o=e.i(65747),n=e.i(26291);let l=[{tone:n.default.orange,label:"QA guarantee",text:"Nothing reaches you until it passes a Modus checklist."},{tone:n.default.lilac,label:"Access",text:"A delegated seat or a password-manager share. Never your main password."},{tone:n.default.mint,label:"Close-out",text:"Access revoked and your files deleted when the job closes."},{tone:n.default.sky,label:"Support",text:"One revision round and a 14-day support window on every project."}];e.s(["Trust",0,function(){let e=(0,t.useRef)(null);return(0,o.f)(()=>{r.f.matchMedia().add(s.f,()=>{r.f.fromTo("[data-panel]",{scale:.92,borderRadius:96},{scale:1,borderRadius:48,ease:"none",scrollTrigger:{trigger:e.current,start:"top bottom",end:"top 25%",scrub:.6}});let a=e.current?.querySelector("h2");if(a){let e=i.f.create(a,{type:"words",mask:"words",wordsClass:"tw"});r.f.from(e.words,{yPercent:110,duration:1.1,stagger:.06,ease:"power4.out",scrollTrigger:{trigger:a,start:"top 85%"}})}r.f.fromTo("[data-col]",{y:60,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.1,ease:"power3.out",scrollTrigger:{trigger:"[data-grid]",start:"top 85%"}}),r.f.fromTo("[data-rule]",{scaleX:0},{scaleX:1,duration:1,stagger:.1,delay:.2,ease:"power4.inOut",scrollTrigger:{trigger:"[data-grid]",start:"top 85%"}})})},{scope:e}),(0,a.jsx)("section",{ref:e,id:"trust",className:n.default.section,"aria-labelledby":"trust-title",children:(0,a.jsxs)("div",{className:n.default.panel,"data-panel":!0,children:[(0,a.jsxs)("div",{className:n.default.head,children:[(0,a.jsx)("h2",{id:"trust-title",className:n.default.h2,children:"Built so you never share a password."}),(0,a.jsx)("p",{className:n.default.lede,children:"All work is remote. Students work from home with the files and access you supply. No one comes on-site."})]}),(0,a.jsx)("ul",{className:n.default.grid,"data-grid":!0,children:l.map(e=>(0,a.jsxs)("li",{className:n.default.col,"data-col":!0,children:[(0,a.jsx)("span",{className:`${n.default.rule} ${e.tone}`,"data-rule":!0,"aria-hidden":"true"}),(0,a.jsx)("span",{className:n.default.label,children:e.label}),(0,a.jsx)("p",{className:n.default.text,children:e.text})]},e.label))}),(0,a.jsxs)("div",{className:n.default.about,children:[(0,a.jsx)("h3",{className:n.default.aboutTitle,children:"Run by Modus, checked by Modus"}),(0,a.jsx)("p",{className:n.default.aboutText,children:"Modus builds AI sales and booking agents for local businesses. Next Up puts Austin students to work on the projects around them. Every student is vetted by Modus, and students contract with Modus, not with your business."})]})]})})}])},60211,e=>{e.v({bars:"fFax3q_bars",big:"fFax3q_big",blush:"fFax3q_blush",card:"fFax3q_card",center:"fFax3q_center",chips:"fFax3q_chips",field:"fFax3q_field",form:"fFax3q_form",hours:"fFax3q_hours",lilacBg:"fFax3q_lilacBg",listing:"fFax3q_listing",map:"fFax3q_map",mid:"fFax3q_mid",mintBg:"fFax3q_mintBg",note:"fFax3q_note",on:"fFax3q_on",orange:"fFax3q_orange",orangeBg:"fFax3q_orangeBg",pad:"fFax3q_pad",peachBg:"fFax3q_peachBg",phone:"fFax3q_phone",phoneBtn:"fFax3q_phoneBtn",phoneHero:"fFax3q_phoneHero",phoneLine:"fFax3q_phoneLine",pill:"fFax3q_pill",pin:"fFax3q_pin",plumBg:"fFax3q_plumBg",posts:"fFax3q_posts",qr:"fFax3q_qr",reel:"fFax3q_reel",roadA:"fFax3q_roadA",roadB:"fFax3q_roadB",sand:"fFax3q_sand",send:"fFax3q_send",site:"fFax3q_site",siteCards:"fFax3q_siteCards",siteNav:"fFax3q_siteNav",sky:"fFax3q_sky",skyBlue:"fFax3q_skyBlue",status:"fFax3q_status",tile:"fFax3q_tile"})},7690,e=>{"use strict";var a=e.i(43476),t=e.i(60211);let s=[{project:"google-profile",kind:"listing"},{project:"google-profile",kind:"review"},{project:"google-profile",kind:"hours"},{project:"lead-form",kind:"form"},{project:"lead-form",kind:"inbox"},{project:"lead-form",kind:"thanks"},{project:"website-refresh",kind:"site"},{project:"website-refresh",kind:"sitemap"},{project:"website-refresh",kind:"mobile"},{project:"short-videos",kind:"reel"},{project:"short-videos",kind:"delivery"},{project:"short-videos",kind:"reel2"},{project:"social-plan",kind:"post"},{project:"social-plan",kind:"grid"},{project:"social-plan",kind:"post2"}],r=["1110111","1010001","1110101","0001010","1101011","0010101","1110110"],i=["#fa560c","#d2cbff","#b3c8dd","#ddc8ae","#642f50","#ffdcea","#d6f3e4","#111110","#9a8cf0"];function o({tone:e,children:s}){return(0,a.jsx)("div",{className:`${t.default.tile} ${e}`,children:s})}function n({kind:e}){switch(e){case"listing":return(0,a.jsxs)("div",{className:t.default.listing,children:[(0,a.jsxs)("div",{className:t.default.map,children:[(0,a.jsx)("i",{className:t.default.roadA}),(0,a.jsx)("i",{className:t.default.roadB}),(0,a.jsx)("i",{className:t.default.pin})]}),(0,a.jsx)("strong",{children:"Your Studio"}),(0,a.jsx)("span",{children:"Fitness studio · Austin"}),(0,a.jsxs)("span",{children:[(0,a.jsx)("b",{children:"Open"})," · Closes 9 PM"]}),(0,a.jsxs)("div",{className:t.default.chips,children:[(0,a.jsx)("i",{children:"Directions"}),(0,a.jsx)("i",{children:"Call"}),(0,a.jsx)("i",{children:"Website"})]})]});case"review":return(0,a.jsxs)("div",{className:`${t.default.pad} ${t.default.peachBg}`,children:[(0,a.jsx)("strong",{className:t.default.big,children:"Loved your class?"}),(0,a.jsx)("div",{className:t.default.qr,"aria-hidden":"true",children:r.flatMap((e,s)=>[...e].map((e,r)=>(0,a.jsx)("i",{className:"1"===e?t.default.on:""},`${r}-${s}`)))}),(0,a.jsx)("span",{className:t.default.pill,children:"Leave a review"})]});case"hours":return(0,a.jsxs)("div",{className:t.default.pad,children:[(0,a.jsx)("strong",{className:t.default.mid,children:"Hours"}),(0,a.jsxs)("dl",{className:t.default.hours,children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Mon–Fri"}),(0,a.jsx)("dd",{children:"6 AM – 9 PM"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Sat"}),(0,a.jsx)("dd",{children:"8 AM – 2 PM"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Sun"}),(0,a.jsx)("dd",{children:"Closed"})]})]}),(0,a.jsxs)("span",{className:t.default.status,children:[(0,a.jsx)("i",{}),"Updated on Google"]})]});case"form":return(0,a.jsxs)("div",{className:t.default.form,children:[(0,a.jsx)("strong",{children:"Book a free class"}),(0,a.jsx)("span",{className:t.default.field,children:"Jordan"}),(0,a.jsx)("span",{className:t.default.field,children:"jordan@email.com"}),(0,a.jsx)("span",{className:t.default.field,children:"Saturday, 9 AM"}),(0,a.jsx)("span",{className:t.default.send,children:"Send request"})]});case"inbox":return(0,a.jsx)(o,{tone:t.default.orange,children:(0,a.jsx)("strong",{children:"Sent to your inbox"})});case"thanks":return(0,a.jsxs)("div",{className:`${t.default.pad} ${t.default.mintBg}`,children:[(0,a.jsx)("strong",{className:t.default.big,children:"Thanks, Jordan."}),(0,a.jsx)("span",{className:t.default.note,children:"See you Saturday at 9 AM. A confirmation is on its way to your email."})]});case"site":return(0,a.jsxs)("div",{className:`${t.default.site}`,children:[(0,a.jsxs)("div",{className:t.default.siteNav,children:[(0,a.jsx)("b",{children:"your studio"}),(0,a.jsx)("i",{children:"Book"})]}),(0,a.jsx)("strong",{children:"Move with us."}),(0,a.jsxs)("div",{className:t.default.siteCards,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]})]});case"sitemap":return(0,a.jsx)(o,{tone:t.default.sky,children:(0,a.jsx)("strong",{children:"Classes, pricing, booking"})});case"mobile":return(0,a.jsx)("div",{className:`${t.default.pad} ${t.default.lilacBg} ${t.default.center}`,children:(0,a.jsxs)("div",{className:t.default.phone,children:[(0,a.jsx)("div",{className:t.default.phoneHero,children:(0,a.jsx)("strong",{children:"Move with us."})}),(0,a.jsx)("span",{className:t.default.phoneBtn,children:"Book a class"}),(0,a.jsx)("i",{className:t.default.phoneLine}),(0,a.jsx)("i",{className:t.default.phoneLine})]})});case"reel":case"reel2":return(0,a.jsxs)("div",{className:`${t.default.reel} ${"reel"===e?t.default.plumBg:t.default.orangeBg}`,children:[(0,a.jsxs)("div",{className:t.default.bars,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]}),(0,a.jsx)("strong",{children:"reel"===e?"Saturday 9 AM crew":"New PRs this week"})]});case"delivery":return(0,a.jsx)(o,{tone:t.default.sand,children:(0,a.jsx)("strong",{children:"4 reels, cut from your footage"})});case"post":return(0,a.jsx)(o,{tone:t.default.skyBlue,children:(0,a.jsx)("strong",{children:"Sunrise flow, Sat 7 AM"})});case"post2":return(0,a.jsx)(o,{tone:t.default.blush,children:(0,a.jsx)("strong",{children:"Bring a friend free"})});case"grid":return(0,a.jsxs)("div",{className:t.default.pad,children:[(0,a.jsx)("strong",{className:t.default.mid,children:"yourstudio"}),(0,a.jsx)("span",{className:t.default.note,children:"12 new posts this month"}),(0,a.jsx)("div",{className:t.default.posts,children:i.map(e=>(0,a.jsx)("i",{style:{background:e}},e))})]})}}e.s(["m",0,{"google-profile":["listing","review"],"lead-form":["form","thanks"],"website-refresh":["site","mobile"],"short-videos":["reel","reel2"],"social-plan":["grid","post"]},"d",0,s,"v",0,function({item:e}){return(0,a.jsx)("div",{className:t.default.card,children:(0,a.jsx)(n,{kind:e.kind})})},"h",0,e=>s.find(a=>a.kind===e)??s[0]])},54111,e=>{"use strict";var a=e.i(43476),t=e.i(71645);let s=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,r=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:s("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:s("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:s("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:s("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:s("1498050108023-c5249f4df085")}],i=`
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
  font-family: 'Inter Tight', 'Inter', sans-serif;
  font-size: 15px;
  line-height: 1.48;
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
.fa-panel-right img.fa-render { position: static; display: block; width: min(420px, 34vw); height: auto; object-fit: contain; filter: none; transform: none; opacity: 1; }

@media (max-width: 900px) {
  .fa-visual-card { font-size: 1.55vh; }
  .fa-panel-right img.fa-render { width: auto; height: 32vh; }
  .fa-stage { grid-template-columns: 1fr; grid-template-rows: auto 40vh; }
  .fa-panel-left { padding: 32px 24px; }
  .fa-eyebrow { margin-bottom: 32px; }
  .fa-q { font-size: 16px; line-height: 1.25; }
}
@media (prefers-reduced-motion: reduce) {
  .fa-content-wrap, .fa-row, .fa-icon .fa-v, .fa-icon .fa-h, .fa-panel-right img {
    transition-duration: 0.15s !important;
  }
}
`;e.s(["default",0,function({eyebrow:e="",items:s=r,defaultOpen:o=0}){let[n,l]=(0,t.useState)(o),[d,c]=(0,t.useState)(o);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("style",{children:i}),(0,a.jsxs)("div",{className:"fa-stage",children:[(0,a.jsxs)("aside",{className:"fa-panel-left",children:[e?(0,a.jsx)("span",{className:"fa-eyebrow",children:e}):null,(0,a.jsx)("div",{className:"fa-faq",children:s.map((e,t)=>(0,a.jsxs)("div",{className:`fa-item${n===t?" open":""}`,children:[(0,a.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":n===t,"aria-controls":`fa-answer-${e.num}`,id:`fa-question-${e.num}`,onClick:()=>{n===t?l(null):(l(t),c(t))},children:[(0,a.jsx)("span",{className:"fa-q",children:e.question}),(0,a.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"fa-v"}),(0,a.jsx)("span",{className:"fa-h"})]})]}),(0,a.jsxs)("div",{className:"fa-body",id:`fa-answer-${e.num}`,role:"region","aria-labelledby":`fa-question-${e.num}`,"aria-hidden":n!==t,inert:n!==t,children:[(0,a.jsx)("div",{className:"fa-content-wrap",children:(0,a.jsx)("div",{className:"fa-content",children:(0,a.jsx)("p",{children:e.answer})})}),(0,a.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,a.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:s.map((e,t)=>e.visual?(0,a.jsx)("div",{className:`fa-visual${d===t?" active":""}`,style:{background:e.tone??"#ffe3d3"},children:(0,a.jsx)("div",{className:"fa-visual-card",children:e.visual})},e.num):(0,a.jsx)("img",{className:d===t?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])},93158,e=>{"use strict";let a=[{id:"google-profile",name:"Google profile cleanup",price:199,monthly:!1,scope:"Fix your verified Google Business Profile, add your photos, set up a review-request link.",includes:["Name, hours, categories, services, description","Up to 10 of your photos","A review-request link and message"],excludes:"new or suspended profiles, review replies, ads, buying reviews.",access:"Manager access on your profile. Never the owner password."},{id:"lead-form",name:"Lead form fix",price:249,monthly:!1,scope:"One working contact or booking form that sends every lead to your inbox.",includes:["One form on your site, or your booking embed","Test submissions and a confirmation message","Every lead routed to your inbox"],excludes:"new booking software, CRM setup, follow-up automation, payments.",access:"A contributor seat on your site builder."},{id:"website-refresh",name:"Website refresh",price:599,monthly:!1,scope:"Refresh up to 5 pages on your existing Squarespace, Wix or Mindbody site.",includes:["Up to 5 existing pages, checked on mobile","Light copy edits from your text","Your existing forms keep working"],excludes:"new builds, platform moves, domains, e-commerce, new copy.",access:"A contributor seat on your site builder."},{id:"short-videos",name:"Short-form videos",price:349,monthly:!1,scope:"4 edited reels from footage you supply.",includes:["4 edited vertical reels","Text overlays","Music the platform licenses"],excludes:"filming, posting or scheduling, ads.",access:"No logins. Footage arrives in a shared folder."},{id:"social-plan",name:"Social content plan",price:399,monthly:!0,scope:"12 designed posts plus captions a month, month to month.",includes:["12 designed posts a month","A caption for each post","Made from your photos and a monthly brief"],excludes:"posting from your account, DMs, comment replies, ads.",access:"No logins required. A scheduler seat is optional."}],t=a.map(e=>e.id);e.s(["H",0,a,"$",0,t,"x",0,function(e){return a.find(a=>a.id===e)},"I",0,function(e){return`$${e.price}${e.monthly?"/mo":""}`}])}]);