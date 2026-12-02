(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76432,e=>{e.v({accent:"L8HCKa_accent",btn:"L8HCKa_btn",btns:"L8HCKa_btns",card:"L8HCKa_card",dark:"L8HCKa_dark",p1:"L8HCKa_p1",p2:"L8HCKa_p2",p3:"L8HCKa_p3",p4:"L8HCKa_p4",pop:"L8HCKa_pop",section:"L8HCKa_section",sub:"L8HCKa_sub",title:"L8HCKa_title"})},36476,e=>{"use strict";var a=e.i(43476),t=e.i(22016),s=e.i(71645),r=e.i(65506),i=e.i(40462),l=e.i(75324),o=e.i(65747),n=e.i(13983),d=e.i(76432);let c=[{shot:"downdog",className:d.default.p1},{shot:"students",className:d.default.p2},{shot:"spa",className:d.default.p3},{shot:"ropes",className:d.default.p4}];e.s(["FinalCta",0,function({title:e="Got a project,",accent:u="or want one?",sub:f="Pick a fixed-price project for your business, or apply to work on one. Either way, Modus checks the work.",primary:p={label:"Get a project",href:"/apply/business"},secondary:m={label:"Apply as a student",href:"/apply/student"}}){let h=(0,s.useRef)(null);return(0,o.f)(()=>{i.f.matchMedia().add(r.f,()=>{let e=h.current?.querySelector("h2"),a={trigger:"[data-final]",start:"top 70%"};if(e){let t=l.f.create(e,{type:"words",mask:"words",wordsClass:"fw"});i.f.from(t.words,{yPercent:110,duration:1.1,stagger:.07,ease:"power4.out",scrollTrigger:a})}i.f.fromTo("[data-final]",{scale:.9,y:60},{scale:1,y:0,ease:"none",scrollTrigger:{trigger:"[data-final]",start:"top bottom",end:"top 30%",scrub:.6}}),i.f.fromTo("[data-pop]",{scale:0,rotate:e=>e%2?30:-30},{scale:1,rotate:0,duration:1.2,stagger:.09,delay:.3,ease:"back.out(2)",scrollTrigger:a}),i.f.utils.toArray("[data-pop] img").forEach((e,a)=>{i.f.to(e,{y:-12,duration:2.4+.35*a,ease:"sine.inOut",repeat:-1,yoyo:!0})}),i.f.fromTo("[data-final-in]",{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.1,delay:.4,ease:"power3.out",scrollTrigger:a})})},{scope:h}),(0,a.jsx)("section",{ref:h,className:d.default.section,"aria-labelledby":"cta-title",children:(0,a.jsxs)("div",{className:d.default.card,"data-final":!0,children:[c.map(e=>(0,a.jsx)("span",{className:`${d.default.pop} ${e.className}`,"data-pop":!0,"aria-hidden":"true",children:(0,a.jsx)("img",{"data-deco":!0,src:(0,n.f)(e.shot,400),alt:"",loading:"lazy"})},e.shot)),(0,a.jsxs)("h2",{id:"cta-title",className:d.default.title,children:[e," ",(0,a.jsx)("em",{className:d.default.accent,children:u})]}),(0,a.jsx)("p",{className:d.default.sub,"data-final-in":!0,children:f}),(0,a.jsxs)("div",{className:d.default.btns,"data-final-in":!0,children:[(0,a.jsx)(t.default,{href:p.href,className:d.default.btn,children:p.label}),(0,a.jsx)(t.default,{href:m.href,className:`${d.default.btn} ${d.default.dark}`,children:m.label})]})]})})}])},68033,e=>{e.v({strip:"_66TDAa_strip"})},46113,e=>{"use strict";var a=e.i(43476),t=e.i(71645),s=e.i(65506);let r=["#fa560c","#9a8cf0","#ddc8ae","#4f6f8f","#d2cbff","#642f50","#e6e6e1","#b3c8dd"];var i=e.i(68033);e.s(["PixelStrip",0,function({className:e=""}){let l=(0,t.useRef)(null);return(0,t.useEffect)(()=>{let e=l.current;if(!e||!window.matchMedia(s.f).matches)return;let a=Array.from(e.children),t=window.setInterval(()=>{for(let e=0;e<3;e++)a[Math.floor(Math.random()*a.length)].style.background=r[Math.floor(Math.random()*r.length)]},160);return()=>window.clearInterval(t)},[]),(0,a.jsx)("div",{ref:l,className:`${i.default.strip} ${e}`,"aria-hidden":"true",children:Array.from({length:110},(e,t)=>(0,a.jsx)("i",{style:{background:r[(5*t+(t>>2))%r.length]},"data-px":!0},t))})}],46113)},26291,e=>{e.v({about:"Gtgosq_about",aboutText:"Gtgosq_aboutText",aboutTitle:"Gtgosq_aboutTitle",col:"Gtgosq_col",grid:"Gtgosq_grid",h2:"Gtgosq_h2",head:"Gtgosq_head",label:"Gtgosq_label",lede:"Gtgosq_lede",lilac:"Gtgosq_lilac",mint:"Gtgosq_mint",orange:"Gtgosq_orange",panel:"Gtgosq_panel",pill:"Gtgosq_pill",rule:"Gtgosq_rule",section:"Gtgosq_section",sky:"Gtgosq_sky",text:"Gtgosq_text"})},16739,e=>{"use strict";var a=e.i(43476),t=e.i(71645),s=e.i(65506),r=e.i(40462),i=e.i(75324),l=e.i(65747),o=e.i(26291);let n=[{tone:o.default.orange,label:"QA guarantee",text:"Nothing reaches you until it passes a Modus checklist."},{tone:o.default.lilac,label:"Access",text:"A delegated seat or a password-manager share. Never your main password."},{tone:o.default.mint,label:"Close-out",text:"Access revoked and your files deleted when the job closes."},{tone:o.default.sky,label:"Support",text:"One revision round and a 14-day support window on every project."}];e.s(["Trust",0,function(){let e=(0,t.useRef)(null);return(0,l.f)(()=>{r.f.matchMedia().add(s.f,()=>{r.f.fromTo("[data-panel]",{scale:.92,borderRadius:96},{scale:1,borderRadius:48,ease:"none",scrollTrigger:{trigger:e.current,start:"top bottom",end:"top 25%",scrub:.6}});let a=e.current?.querySelector("h2");if(a){let e=i.f.create(a,{type:"words",mask:"words",wordsClass:"tw"});r.f.from(e.words,{yPercent:110,duration:1.1,stagger:.06,ease:"power4.out",scrollTrigger:{trigger:a,start:"top 85%"}})}r.f.fromTo("[data-col]",{y:60,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.1,ease:"power3.out",scrollTrigger:{trigger:"[data-grid]",start:"top 85%"}}),r.f.fromTo("[data-rule]",{scaleX:0},{scaleX:1,duration:1,stagger:.1,delay:.2,ease:"power4.inOut",scrollTrigger:{trigger:"[data-grid]",start:"top 85%"}})})},{scope:e}),(0,a.jsx)("section",{ref:e,id:"trust",className:o.default.section,"aria-labelledby":"trust-title",children:(0,a.jsxs)("div",{className:o.default.panel,"data-panel":!0,children:[(0,a.jsxs)("div",{className:o.default.head,children:[(0,a.jsx)("span",{className:o.default.pill,children:"Trust and safety"}),(0,a.jsx)("h2",{id:"trust-title",className:o.default.h2,children:"Built so you never share a password."}),(0,a.jsx)("p",{className:o.default.lede,children:"All work is remote. Students work from home with the files and access you supply. No one comes on-site."})]}),(0,a.jsx)("ul",{className:o.default.grid,"data-grid":!0,children:n.map(e=>(0,a.jsxs)("li",{className:o.default.col,"data-col":!0,children:[(0,a.jsx)("span",{className:`${o.default.rule} ${e.tone}`,"data-rule":!0,"aria-hidden":"true"}),(0,a.jsx)("span",{className:o.default.label,children:e.label}),(0,a.jsx)("p",{className:o.default.text,children:e.text})]},e.label))}),(0,a.jsxs)("div",{className:o.default.about,children:[(0,a.jsx)("h3",{className:o.default.aboutTitle,children:"Run by Modus, checked by Modus"}),(0,a.jsx)("p",{className:o.default.aboutText,children:"Modus builds AI sales and booking agents for local businesses. Next Up puts Austin students to work on the projects around them. Every student is vetted by Modus, and students contract with Modus, not with your business."})]})]})})}])},13983,e=>{"use strict";let a={gym:"1540497077202-7c8a3999166f",classRoom:"1518611012118-696072aa579a",mural:"1522845015757-50bce044e5da",ropes:"1517130038641-a774d04afb3c",barbell:"1517836357463-d25dfeac3438",beach:"1545205597-3d9d02c29597",spa:"1600334129128-685c5582fd35",garage:"1576678927484-cc907957088c",sunset:"1544367567-0f2fcb009e0b",dumbbells:"1534438327276-14e5300c3a48",downdog:"1599901860904-17e6ed7083a0",massage:"1544161515-4ab6ce6db874",students:"1522202176988-66273c2fd55f",pair:"1531482615713-2afd69097998",code:"1517694712202-14dd9538aa97"};e.s(["f",0,(e,t=1200)=>`https://images.unsplash.com/photo-${a[e]}?w=${t}&q=80&auto=format&fit=crop`])},73339,e=>{e.v({dark:"amPABa_dark",fill:"amPABa_fill",flow:"amPABa_flow",head:"amPABa_head",inner:"amPABa_inner",mark:"amPABa_mark",pill:"amPABa_pill",step:"amPABa_step",stepText:"amPABa_stepText",stepTitle:"amPABa_stepTitle",steps:"amPABa_steps",stepsWrap:"amPABa_stepsWrap",sub:"amPABa_sub",title:"amPABa_title",track:"amPABa_track"})},88097,e=>{"use strict";var a=e.i(43476),t=e.i(71645),s=e.i(65506),r=e.i(40462),i=e.i(65747),l=e.i(73339);e.s(["HowItRuns",0,function({id:e,pill:o,title:n,sub:d,steps:c,tone:u="light"}){let f=(0,t.useRef)(null);return(0,i.f)(()=>{r.f.matchMedia().add(s.f,()=>{r.f.fromTo("[data-fill]",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:"[data-flow]",start:"top 70%",end:"bottom 60%",scrub:.6}}),r.f.utils.toArray("[data-step]").forEach(e=>{r.f.fromTo(e,{y:40,autoAlpha:.15},{y:0,autoAlpha:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 82%"}});let a=e.querySelector("[data-mark]");a&&r.f.fromTo(a,{scale:.4,backgroundColor:"#e6e6e1"},{scale:1,backgroundColor:"#fa560c",duration:.6,ease:"back.out(2.4)",scrollTrigger:{trigger:e,start:"top 70%"}})})})},{scope:f}),(0,a.jsx)("section",{ref:f,id:e,className:`${l.default.flow} ${"dark"===u?l.default.dark:""}`,"aria-labelledby":`${e}-title`,children:(0,a.jsxs)("div",{className:l.default.inner,children:[(0,a.jsxs)("div",{className:l.default.head,children:[(0,a.jsx)("span",{className:l.default.pill,children:o}),(0,a.jsx)("h2",{id:`${e}-title`,className:l.default.title,children:n}),d&&(0,a.jsx)("p",{className:l.default.sub,children:d})]}),(0,a.jsxs)("div",{className:l.default.stepsWrap,"data-flow":!0,children:[(0,a.jsx)("span",{className:l.default.track,"aria-hidden":"true",children:(0,a.jsx)("span",{className:l.default.fill,"data-fill":!0})}),(0,a.jsx)("ol",{className:l.default.steps,children:c.map((e,t)=>(0,a.jsxs)("li",{className:l.default.step,"data-step":!0,children:[(0,a.jsx)("span",{className:l.default.mark,"data-mark":!0,"aria-hidden":"true",children:String(t+1).padStart(2,"0")}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h3",{className:l.default.stepTitle,children:e.title}),(0,a.jsx)("p",{className:l.default.stepText,children:e.text})]})]},e.title))})]})]})})}])},80933,e=>{e.v({body:"DEJm2a_body",card:"DEJm2a_card",detail:"DEJm2a_detail",go:"DEJm2a_go",grid:"DEJm2a_grid",head:"DEJm2a_head",list:"DEJm2a_list",listLabel:"DEJm2a_listLabel",media:"DEJm2a_media",menu:"DEJm2a_menu",more:"DEJm2a_more",name:"DEJm2a_name",open:"DEJm2a_open",pill:"DEJm2a_pill",plus:"DEJm2a_plus",price:"DEJm2a_price",ruleList:"DEJm2a_ruleList",rules:"DEJm2a_rules",rulesBody:"DEJm2a_rulesBody",rulesGo:"DEJm2a_rulesGo",rulesNote:"DEJm2a_rulesNote",scope:"DEJm2a_scope",sub:"DEJm2a_sub",title:"DEJm2a_title",toggle:"DEJm2a_toggle"})},97041,e=>{"use strict";var a=e.i(43476),t=e.i(22016),s=e.i(71645),r=e.i(65506),i=e.i(40462),l=e.i(65747),o=e.i(93158),n=e.i(13983),d=e.i(80933);let c={"google-profile":"gym","lead-form":"classRoom","website-refresh":"mural","short-videos":"ropes","social-plan":"spa"},u={"google-profile":"Clean up a real business's Google listing: hours, services, photos and a review link.","lead-form":"Make one contact or booking form work properly, and route every lead to the owner.","website-refresh":"Refresh up to five pages on an existing Squarespace, Wix or Mindbody site.","short-videos":"Cut four vertical reels from footage the business sends you.","social-plan":"Design 12 posts a month, with captions, from the business's own photos."},f={business:{title:"Every project includes",items:["A Modus QA check before you see anything","One revision round","A 14-day support window","A refund if Modus can't make it right","Access revoked when the job closes"],note:"You supply the copy, photos and footage. Anything outside a project's list is quoted as a new job."},student:{title:"On every project",items:["You can decline any project","You work from home, never on-site","You post an update on the work every 48 hours","Modus QA checks the work, not your hours","Business files stay in the shared folder"],note:"Tell us your finals and AP weeks and we won't offer you work then."}};e.s(["OfferMenu",0,function({audience:e="business",id:p="projects",title:m,sub:h}){let g=(0,s.useRef)(null),[x,b]=(0,s.useState)(null),y="student"===e,w=f[e];return(0,l.f)(()=>{i.f.matchMedia().add(r.f,()=>{i.f.fromTo("[data-offer]",{y:70,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.08,ease:"power3.out",scrollTrigger:{trigger:"[data-offers]",start:"top 82%"}})})},{scope:g}),(0,a.jsxs)("section",{ref:g,id:p,className:d.default.menu,"aria-labelledby":`${p}-title`,children:[(0,a.jsxs)("div",{className:d.default.head,children:[(0,a.jsx)("span",{className:d.default.pill,children:y?"The work":"Projects"}),(0,a.jsx)("h2",{id:`${p}-title`,className:d.default.title,children:m??(y?"Five kinds of projects.":"Five projects. Fixed prices.")}),(0,a.jsx)("p",{className:d.default.sub,children:h??(y?"Every project is small, clearly scoped and done from home for a local Austin business.":"Each one has a written scope. Open a card to see exactly what's in, what's out and what access it needs.")})]}),(0,a.jsxs)("ul",{className:d.default.grid,"data-offers":!0,children:[o.H.map(e=>{let s=x===e.id,r=`${p}-${e.id}-scope`;return(0,a.jsxs)("li",{className:`${d.default.card} ${s?d.default.open:""}`,"data-offer":!0,children:[(0,a.jsxs)("div",{className:d.default.media,children:[(0,a.jsx)("img",{src:(0,n.f)(c[e.id],700),alt:"",loading:"lazy"}),!y&&(0,a.jsxs)("span",{className:d.default.price,children:[(0,o.I)(e),e.monthly?"":" fixed"]})]}),(0,a.jsxs)("div",{className:d.default.body,children:[(0,a.jsx)("h3",{className:d.default.name,children:e.name}),(0,a.jsx)("p",{className:d.default.scope,children:y?u[e.id]:e.scope}),(0,a.jsx)("p",{className:d.default.listLabel,children:y?"What you'd deliver":"What's included"}),(0,a.jsx)("ul",{className:d.default.list,children:e.includes.map(e=>(0,a.jsx)("li",{children:e},e))}),(0,a.jsxs)("button",{type:"button",className:d.default.toggle,"aria-expanded":s,"aria-controls":r,onClick:()=>b(s?null:e.id),children:[s?"Hide scope details":"Scope details",(0,a.jsx)("span",{className:d.default.plus,"aria-hidden":"true"})]}),(0,a.jsx)("div",{id:r,className:d.default.more,inert:!s,"aria-hidden":!s,children:(0,a.jsxs)("div",{children:[(0,a.jsx)("p",{className:d.default.listLabel,children:"Not included"}),(0,a.jsx)("p",{className:d.default.detail,children:e.excludes.charAt(0).toUpperCase()+e.excludes.slice(1)}),(0,a.jsx)("p",{className:d.default.listLabel,children:y?"Access you'd work with":"Access it needs"}),(0,a.jsx)("p",{className:d.default.detail,children:e.access})]})}),!y&&(0,a.jsxs)(t.default,{href:`/apply/business?offer=${e.id}`,className:d.default.go,children:["Start this project ",(0,a.jsx)("span",{"aria-hidden":"true",children:"→"})]})]})]},e.id)}),(0,a.jsx)("li",{className:`${d.default.card} ${d.default.rules}`,"data-offer":!0,children:(0,a.jsxs)("div",{className:d.default.rulesBody,children:[(0,a.jsx)("h3",{className:d.default.name,children:w.title}),(0,a.jsx)("ul",{className:d.default.ruleList,children:w.items.map(e=>(0,a.jsx)("li",{children:e},e))}),(0,a.jsx)("p",{className:d.default.rulesNote,children:w.note}),(0,a.jsxs)(t.default,{href:y?"/apply/student":"/apply/business",className:d.default.rulesGo,children:[y?"Apply as a student":"Request a project"," ",(0,a.jsx)("span",{"aria-hidden":"true",children:"→"})]})]})})]})]})}])},33145,e=>{e.v({ctas:"k8ayWW_ctas",facts:"k8ayWW_facts",frame:"k8ayWW_frame",intro:"k8ayWW_intro",lineBtn:"k8ayWW_lineBtn",notice:"k8ayWW_notice",pill:"k8ayWW_pill",pxBtn:"k8ayWW_pxBtn",pxCol:"k8ayWW_pxCol",pxLabel:"k8ayWW_pxLabel",pxRoll:"k8ayWW_pxRoll",roll:"k8ayWW_roll",sub:"k8ayWW_sub",title:"k8ayWW_title",top:"k8ayWW_top"})},32333,e=>{"use strict";var a=e.i(43476),t=e.i(22016),s=e.i(71645),r=e.i(65506),i=e.i(40462),l=e.i(75324),o=e.i(65747),n=e.i(46113),d=e.i(33145);let c=["#b3c8dd","#fa560c","#d2cbff","#ddc8ae","#642f50"];e.s(["PageIntro",0,function({pill:e,title:u,sub:f,ctas:p=[],facts:m=[],notice:h,children:g}){let x=(0,s.useRef)(null);return(0,o.f)(()=>{i.f.matchMedia().add(r.f,()=>{let e=x.current?.querySelector("h1");if(!e)return;let a=l.f.create(e,{type:"words",mask:"words",wordsClass:"pw"});return i.f.timeline({defaults:{ease:"power4.out"}}).fromTo("[data-frame]",{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:1.1,ease:"expo.out"},0).set(e,{autoAlpha:1},.2).from(a.words,{yPercent:115,duration:1.1,stagger:.06},.2).fromTo("[data-rise]",{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.08},.4).fromTo("[data-px]",{scaleY:0},{scaleY:1,duration:.5,stagger:{each:.005}},.5),()=>a.revert()})},{scope:x}),(0,a.jsx)("section",{ref:x,className:d.default.intro,children:(0,a.jsxs)("div",{className:d.default.frame,"data-frame":!0,"data-intro":!0,children:[(0,a.jsxs)("div",{className:d.default.top,children:[(0,a.jsx)("p",{className:d.default.pill,"data-rise":!0,"data-intro":!0,children:e}),(0,a.jsx)("h1",{className:d.default.title,"data-intro":!0,children:u}),(0,a.jsx)("p",{className:d.default.sub,"data-rise":!0,"data-intro":!0,children:f}),p.length>0&&(0,a.jsx)("div",{className:d.default.ctas,"data-rise":!0,"data-intro":!0,children:p.map(e=>"line"===e.kind?(0,a.jsx)(t.default,{href:e.href,className:d.default.lineBtn,children:e.label},e.label):(0,a.jsxs)(t.default,{href:e.href,className:d.default.pxBtn,children:[(0,a.jsx)("span",{className:d.default.pxCol,"aria-hidden":"true",children:(0,a.jsx)("span",{className:d.default.pxRoll,children:[...c,...c].map((e,t)=>(0,a.jsx)("i",{style:{background:e}},t))})}),(0,a.jsx)("span",{className:d.default.pxLabel,children:e.label})]},e.label))}),m.length>0&&(0,a.jsx)("ul",{className:d.default.facts,"data-rise":!0,"data-intro":!0,children:m.map(e=>(0,a.jsx)("li",{children:e},e))}),h&&(0,a.jsxs)("p",{className:d.default.notice,"data-rise":!0,"data-intro":!0,children:[(0,a.jsx)("i",{"aria-hidden":"true"}),h]}),g]}),(0,a.jsx)(n.PixelStrip,{})]})})}])},54111,e=>{"use strict";var a=e.i(43476),t=e.i(71645);let s=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,r=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:s("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:s("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:s("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:s("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:s("1498050108023-c5249f4df085")}],i=`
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
  grid-template-columns: 40px 1fr 22px;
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

.fa-num {
  font-family: var(--font);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  line-height: 1;
}
.fa-q {
  font-family: 'Inter Tight', 'Inter', sans-serif;
  font-size: 18px;
  letter-spacing: -0.01em;
  line-height: 1;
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
  grid-template-columns: 40px 1fr 22px;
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
.fa-panel-right img.active {
  opacity: 1;
  transform: scale(1.10);
}

@media (max-width: 900px) {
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
`;e.s(["default",0,function({eyebrow:e="tab switcher",items:s=r,defaultOpen:l=0}){let[o,n]=(0,t.useState)(l),[d,c]=(0,t.useState)(l);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("style",{children:i}),(0,a.jsxs)("div",{className:"fa-stage",children:[(0,a.jsxs)("aside",{className:"fa-panel-left",children:[(0,a.jsx)("span",{className:"fa-eyebrow",children:e}),(0,a.jsx)("div",{className:"fa-faq",children:s.map((e,t)=>(0,a.jsxs)("div",{className:`fa-item${o===t?" open":""}`,children:[(0,a.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":o===t,"aria-controls":`fa-answer-${e.num}`,id:`fa-question-${e.num}`,onClick:()=>{o===t?n(null):(n(t),c(t))},children:[(0,a.jsx)("span",{className:"fa-num",children:e.num}),(0,a.jsx)("span",{className:"fa-q",children:e.question}),(0,a.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"fa-v"}),(0,a.jsx)("span",{className:"fa-h"})]})]}),(0,a.jsxs)("div",{className:"fa-body",id:`fa-answer-${e.num}`,role:"region","aria-labelledby":`fa-question-${e.num}`,"aria-hidden":o!==t,inert:o!==t,children:[(0,a.jsx)("span",{className:"fa-spacer1"}),(0,a.jsx)("div",{className:"fa-content-wrap",children:(0,a.jsx)("div",{className:"fa-content",children:(0,a.jsx)("p",{children:e.answer})})}),(0,a.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,a.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:s.map((e,t)=>(0,a.jsx)("img",{className:d===t?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])},93158,e=>{"use strict";let a=[{id:"google-profile",name:"Google profile cleanup",price:199,monthly:!1,scope:"Fix your verified Google Business Profile, add your photos, set up a review-request link.",includes:["Name, hours, categories, services, description","Up to 10 of your photos","A review-request link and message"],excludes:"new or suspended profiles, review replies, ads, buying reviews.",access:"Manager access on your profile. Never the owner password."},{id:"lead-form",name:"Lead form fix",price:249,monthly:!1,scope:"One working contact or booking form that sends every lead to your inbox.",includes:["One form on your site, or your booking embed","Test submissions and a confirmation message","Every lead routed to your inbox"],excludes:"new booking software, CRM setup, follow-up automation, payments.",access:"A contributor seat on your site builder."},{id:"website-refresh",name:"Website refresh",price:599,monthly:!1,scope:"Refresh up to 5 pages on your existing Squarespace, Wix or Mindbody site.",includes:["Up to 5 existing pages, checked on mobile","Light copy edits from your text","Your existing forms keep working"],excludes:"new builds, platform moves, domains, e-commerce, new copy.",access:"A contributor seat on your site builder."},{id:"short-videos",name:"Short-form videos",price:349,monthly:!1,scope:"4 edited reels from footage you supply.",includes:["4 edited vertical reels","Text overlays","Music the platform licenses"],excludes:"filming, posting or scheduling, ads.",access:"No logins. Footage arrives in a shared folder."},{id:"social-plan",name:"Social content plan",price:399,monthly:!0,scope:"12 designed posts plus captions a month, month to month.",includes:["12 designed posts a month","A caption for each post","Made from your photos and a monthly brief"],excludes:"posting from your account, DMs, comment replies, ads.",access:"No logins required. A scheduler seat is optional."}],t=a.map(e=>e.id);e.s(["H",0,a,"$",0,t,"x",0,function(e){return a.find(a=>a.id===e)},"I",0,function(e){return`$${e.price}${e.monthly?"/mo":""}`}])}]);