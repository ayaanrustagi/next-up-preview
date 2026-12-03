(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,20296,e=>{e.v({field:"-tqKBG_field",ink:"-tqKBG_ink",orange:"-tqKBG_orange",paper:"-tqKBG_paper"})},9429,e=>{"use strict";var a=e.i(43476),s=e.i(20296);e.s(["f",0,function({tone:e,id:t,className:i="",children:r,label:l}){return(0,a.jsx)("section",{id:t,className:`${s.default.field} ${s.default[e]} ${i}`,"aria-label":l,children:r})}])},76432,e=>{e.v({accent:"L8HCKa_accent",btn:"L8HCKa_btn",btns:"L8HCKa_btns",card:"L8HCKa_card",dark:"L8HCKa_dark",p1:"L8HCKa_p1",p2:"L8HCKa_p2",p3:"L8HCKa_p3",p4:"L8HCKa_p4",pop:"L8HCKa_pop",popCard:"L8HCKa_popCard",section:"L8HCKa_section",sub:"L8HCKa_sub",title:"L8HCKa_title"})},36476,e=>{"use strict";var a=e.i(43476),s=e.i(22016),t=e.i(71645),i=e.i(65506),r=e.i(40462),l=e.i(75324),n=e.i(65747),o=e.i(7690),d=e.i(76432);let c=[{kind:"review",className:d.default.p1},{kind:"post",className:d.default.p2},{kind:"thanks",className:d.default.p3},{kind:"reel2",className:d.default.p4}];e.s(["FinalCta",0,function({title:e="Got a project,",accent:f="or want one?",sub:u="Pick a fixed-price project for your business, or apply to work on one. Either way, Modus checks the work.",primary:p={label:"Get a project",href:"/apply/business"},secondary:h={label:"Apply as a student",href:"/apply/student"}}){let m=(0,t.useRef)(null);return(0,n.f)(()=>{r.f.matchMedia().add(i.f,()=>{let e=m.current?.querySelector("h2"),a={trigger:"[data-final]",start:"top 70%"};if(e){let s=l.f.create(e,{type:"words",mask:"words",wordsClass:"fw"});r.f.from(s.words,{yPercent:110,duration:1.1,stagger:.07,ease:"power4.out",scrollTrigger:a})}r.f.fromTo("[data-final]",{scale:.9,y:60},{scale:1,y:0,ease:"none",scrollTrigger:{trigger:"[data-final]",start:"top bottom",end:"top 30%",scrub:.6}}),r.f.fromTo("[data-pop]",{scale:0,rotate:e=>e%2?30:-30},{scale:1,rotate:0,duration:1.2,stagger:.09,delay:.3,ease:"back.out(2)",scrollTrigger:a}),r.f.utils.toArray("[data-pop] > span").forEach((e,a)=>{r.f.to(e,{y:-12,duration:2.4+.35*a,ease:"sine.inOut",repeat:-1,yoyo:!0})}),r.f.fromTo("[data-final-in]",{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.1,delay:.4,ease:"power3.out",scrollTrigger:a})})},{scope:m}),(0,a.jsx)("section",{ref:m,className:d.default.section,"aria-labelledby":"cta-title",children:(0,a.jsxs)("div",{className:d.default.card,"data-final":!0,children:[c.map(e=>(0,a.jsx)("span",{className:`${d.default.pop} ${e.className}`,"data-pop":!0,"aria-hidden":"true",children:(0,a.jsx)("span",{className:d.default.popCard,children:(0,a.jsx)(o.v,{item:(0,o.h)(e.kind)})})},e.kind)),(0,a.jsxs)("h2",{id:"cta-title",className:d.default.title,children:[e," ",(0,a.jsx)("em",{className:d.default.accent,children:f})]}),(0,a.jsx)("p",{className:d.default.sub,"data-final-in":!0,children:u}),(0,a.jsxs)("div",{className:d.default.btns,"data-final-in":!0,children:[(0,a.jsx)(s.default,{href:p.href,className:d.default.btn,children:p.label}),(0,a.jsx)(s.default,{href:h.href,className:`${d.default.btn} ${d.default.dark}`,children:h.label})]})]})})}])},60211,e=>{e.v({bars:"fFax3q_bars",big:"fFax3q_big",blush:"fFax3q_blush",card:"fFax3q_card",center:"fFax3q_center",chips:"fFax3q_chips",field:"fFax3q_field",form:"fFax3q_form",hours:"fFax3q_hours",lilacBg:"fFax3q_lilacBg",listing:"fFax3q_listing",map:"fFax3q_map",mid:"fFax3q_mid",mintBg:"fFax3q_mintBg",note:"fFax3q_note",on:"fFax3q_on",orange:"fFax3q_orange",orangeBg:"fFax3q_orangeBg",pad:"fFax3q_pad",peachBg:"fFax3q_peachBg",phone:"fFax3q_phone",phoneBtn:"fFax3q_phoneBtn",phoneHero:"fFax3q_phoneHero",phoneLine:"fFax3q_phoneLine",pill:"fFax3q_pill",pin:"fFax3q_pin",plumBg:"fFax3q_plumBg",posts:"fFax3q_posts",qr:"fFax3q_qr",reel:"fFax3q_reel",roadA:"fFax3q_roadA",roadB:"fFax3q_roadB",sand:"fFax3q_sand",send:"fFax3q_send",site:"fFax3q_site",siteCards:"fFax3q_siteCards",siteNav:"fFax3q_siteNav",sky:"fFax3q_sky",skyBlue:"fFax3q_skyBlue",status:"fFax3q_status",tile:"fFax3q_tile"})},7690,e=>{"use strict";var a=e.i(43476),s=e.i(60211);let t=[{project:"google-profile",kind:"listing"},{project:"google-profile",kind:"review"},{project:"google-profile",kind:"hours"},{project:"lead-form",kind:"form"},{project:"lead-form",kind:"inbox"},{project:"lead-form",kind:"thanks"},{project:"website-refresh",kind:"site"},{project:"website-refresh",kind:"sitemap"},{project:"website-refresh",kind:"mobile"},{project:"short-videos",kind:"reel"},{project:"short-videos",kind:"delivery"},{project:"short-videos",kind:"reel2"},{project:"social-plan",kind:"post"},{project:"social-plan",kind:"grid"},{project:"social-plan",kind:"post2"}],i=["1110111","1010001","1110101","0001010","1101011","0010101","1110110"],r=["#fa560c","#d2cbff","#b3c8dd","#ddc8ae","#642f50","#ffdcea","#d6f3e4","#111110","#9a8cf0"];function l({tone:e,children:t}){return(0,a.jsx)("div",{className:`${s.default.tile} ${e}`,children:t})}function n({kind:e}){switch(e){case"listing":return(0,a.jsxs)("div",{className:s.default.listing,children:[(0,a.jsxs)("div",{className:s.default.map,children:[(0,a.jsx)("i",{className:s.default.roadA}),(0,a.jsx)("i",{className:s.default.roadB}),(0,a.jsx)("i",{className:s.default.pin})]}),(0,a.jsx)("strong",{children:"Your Studio"}),(0,a.jsx)("span",{children:"Fitness studio · Austin"}),(0,a.jsxs)("span",{children:[(0,a.jsx)("b",{children:"Open"})," · Closes 9 PM"]}),(0,a.jsxs)("div",{className:s.default.chips,children:[(0,a.jsx)("i",{children:"Directions"}),(0,a.jsx)("i",{children:"Call"}),(0,a.jsx)("i",{children:"Website"})]})]});case"review":return(0,a.jsxs)("div",{className:`${s.default.pad} ${s.default.peachBg}`,children:[(0,a.jsx)("strong",{className:s.default.big,children:"Loved your class?"}),(0,a.jsx)("div",{className:s.default.qr,"aria-hidden":"true",children:i.flatMap((e,t)=>[...e].map((e,i)=>(0,a.jsx)("i",{className:"1"===e?s.default.on:""},`${i}-${t}`)))}),(0,a.jsx)("span",{className:s.default.pill,children:"Leave a review"})]});case"hours":return(0,a.jsxs)("div",{className:s.default.pad,children:[(0,a.jsx)("strong",{className:s.default.mid,children:"Hours"}),(0,a.jsxs)("dl",{className:s.default.hours,children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Mon–Fri"}),(0,a.jsx)("dd",{children:"6 AM – 9 PM"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Sat"}),(0,a.jsx)("dd",{children:"8 AM – 2 PM"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Sun"}),(0,a.jsx)("dd",{children:"Closed"})]})]}),(0,a.jsxs)("span",{className:s.default.status,children:[(0,a.jsx)("i",{}),"Updated on Google"]})]});case"form":return(0,a.jsxs)("div",{className:s.default.form,children:[(0,a.jsx)("strong",{children:"Book a free class"}),(0,a.jsx)("span",{className:s.default.field,children:"Jordan"}),(0,a.jsx)("span",{className:s.default.field,children:"jordan@email.com"}),(0,a.jsx)("span",{className:s.default.field,children:"Saturday, 9 AM"}),(0,a.jsx)("span",{className:s.default.send,children:"Send request"})]});case"inbox":return(0,a.jsx)(l,{tone:s.default.orange,children:(0,a.jsx)("strong",{children:"Sent to your inbox"})});case"thanks":return(0,a.jsxs)("div",{className:`${s.default.pad} ${s.default.mintBg}`,children:[(0,a.jsx)("strong",{className:s.default.big,children:"Thanks, Jordan."}),(0,a.jsx)("span",{className:s.default.note,children:"See you Saturday at 9 AM. A confirmation is on its way to your email."})]});case"site":return(0,a.jsxs)("div",{className:`${s.default.site}`,children:[(0,a.jsxs)("div",{className:s.default.siteNav,children:[(0,a.jsx)("b",{children:"your studio"}),(0,a.jsx)("i",{children:"Book"})]}),(0,a.jsx)("strong",{children:"Move with us."}),(0,a.jsxs)("div",{className:s.default.siteCards,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]})]});case"sitemap":return(0,a.jsx)(l,{tone:s.default.sky,children:(0,a.jsx)("strong",{children:"Classes, pricing, booking"})});case"mobile":return(0,a.jsx)("div",{className:`${s.default.pad} ${s.default.lilacBg} ${s.default.center}`,children:(0,a.jsxs)("div",{className:s.default.phone,children:[(0,a.jsx)("div",{className:s.default.phoneHero,children:(0,a.jsx)("strong",{children:"Move with us."})}),(0,a.jsx)("span",{className:s.default.phoneBtn,children:"Book a class"}),(0,a.jsx)("i",{className:s.default.phoneLine}),(0,a.jsx)("i",{className:s.default.phoneLine})]})});case"reel":case"reel2":return(0,a.jsxs)("div",{className:`${s.default.reel} ${"reel"===e?s.default.plumBg:s.default.orangeBg}`,children:[(0,a.jsxs)("div",{className:s.default.bars,children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]}),(0,a.jsx)("strong",{children:"reel"===e?"Saturday 9 AM crew":"New PRs this week"})]});case"delivery":return(0,a.jsx)(l,{tone:s.default.sand,children:(0,a.jsx)("strong",{children:"4 reels, cut from your footage"})});case"post":return(0,a.jsx)(l,{tone:s.default.skyBlue,children:(0,a.jsx)("strong",{children:"Sunrise flow, Sat 7 AM"})});case"post2":return(0,a.jsx)(l,{tone:s.default.blush,children:(0,a.jsx)("strong",{children:"Bring a friend free"})});case"grid":return(0,a.jsxs)("div",{className:s.default.pad,children:[(0,a.jsx)("strong",{className:s.default.mid,children:"yourstudio"}),(0,a.jsx)("span",{className:s.default.note,children:"12 new posts this month"}),(0,a.jsx)("div",{className:s.default.posts,children:r.map(e=>(0,a.jsx)("i",{style:{background:e}},e))})]})}}e.s(["m",0,{"google-profile":["listing","review"],"lead-form":["form","thanks"],"website-refresh":["site","mobile"],"short-videos":["reel","reel2"],"social-plan":["grid","post"]},"d",0,t,"v",0,function({item:e}){return(0,a.jsx)("div",{className:s.default.card,children:(0,a.jsx)(n,{kind:e.kind})})},"h",0,e=>t.find(a=>a.kind===e)??t[0]])},73339,e=>{e.v({dark:"amPABa_dark",fill:"amPABa_fill",flow:"amPABa_flow",head:"amPABa_head",inner:"amPABa_inner",mark:"amPABa_mark",step:"amPABa_step",stepText:"amPABa_stepText",stepTitle:"amPABa_stepTitle",steps:"amPABa_steps",stepsWrap:"amPABa_stepsWrap",sub:"amPABa_sub",title:"amPABa_title",track:"amPABa_track"})},88097,e=>{"use strict";var a=e.i(43476),s=e.i(71645),t=e.i(65506),i=e.i(40462),r=e.i(65747),l=e.i(73339);e.s(["HowItRuns",0,function({id:e,title:n,sub:o,steps:d,tone:c="light"}){let f=(0,s.useRef)(null);return(0,r.f)(()=>{i.f.matchMedia().add(t.f,()=>{i.f.fromTo("[data-fill]",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:"[data-flow]",start:"top 70%",end:"bottom 60%",scrub:.6}}),i.f.utils.toArray("[data-step]").forEach(e=>{i.f.fromTo(e,{y:40,autoAlpha:.15},{y:0,autoAlpha:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 82%"}});let a=e.querySelector("[data-mark]");a&&i.f.fromTo(a,{scale:.4,backgroundColor:"#e6e6e1"},{scale:1,backgroundColor:"#fa560c",duration:.6,ease:"back.out(2.4)",scrollTrigger:{trigger:e,start:"top 70%"}})})})},{scope:f}),(0,a.jsx)("section",{ref:f,id:e,className:`${l.default.flow} ${"dark"===c?l.default.dark:""}`,"aria-labelledby":`${e}-title`,children:(0,a.jsxs)("div",{className:l.default.inner,children:[(0,a.jsxs)("div",{className:l.default.head,children:[(0,a.jsx)("h2",{id:`${e}-title`,className:l.default.title,children:n}),o&&(0,a.jsx)("p",{className:l.default.sub,children:o})]}),(0,a.jsxs)("div",{className:l.default.stepsWrap,"data-flow":!0,children:[(0,a.jsx)("span",{className:l.default.track,"aria-hidden":"true",children:(0,a.jsx)("span",{className:l.default.fill,"data-fill":!0})}),(0,a.jsx)("ol",{className:l.default.steps,children:d.map((e,s)=>(0,a.jsxs)("li",{className:l.default.step,"data-step":!0,children:[(0,a.jsx)("span",{className:l.default.mark,"data-mark":!0,"aria-hidden":"true",children:String(s+1).padStart(2,"0")}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h3",{className:l.default.stepTitle,children:e.title}),(0,a.jsx)("p",{className:l.default.stepText,children:e.text})]})]},e.title))})]})]})})}])},80933,e=>{e.v({blush:"DEJm2a_blush",body:"DEJm2a_body",card:"DEJm2a_card",detail:"DEJm2a_detail",fan:"DEJm2a_fan",fanCard:"DEJm2a_fanCard",go:"DEJm2a_go",grid:"DEJm2a_grid",head:"DEJm2a_head",lilac:"DEJm2a_lilac",list:"DEJm2a_list",media:"DEJm2a_media",menu:"DEJm2a_menu",mint:"DEJm2a_mint",more:"DEJm2a_more",name:"DEJm2a_name",open:"DEJm2a_open",peach:"DEJm2a_peach",plus:"DEJm2a_plus",price:"DEJm2a_price",ruleList:"DEJm2a_ruleList",rules:"DEJm2a_rules",rulesBody:"DEJm2a_rulesBody",rulesGo:"DEJm2a_rulesGo",rulesNote:"DEJm2a_rulesNote",scope:"DEJm2a_scope",sky:"DEJm2a_sky",sub:"DEJm2a_sub",title:"DEJm2a_title",toggle:"DEJm2a_toggle"})},97041,e=>{"use strict";var a=e.i(43476),s=e.i(22016),t=e.i(71645),i=e.i(65506),r=e.i(40462),l=e.i(65747),n=e.i(93158),o=e.i(7690),d=e.i(80933);let c={"google-profile":d.default.peach,"lead-form":d.default.mint,"website-refresh":d.default.lilac,"short-videos":d.default.sky,"social-plan":d.default.blush},f={"google-profile":"Clean up a real business's Google listing: hours, services, photos and a review link.","lead-form":"Make one contact or booking form work properly, and route every lead to the owner.","website-refresh":"Refresh up to five pages on an existing Squarespace, Wix or Mindbody site.","short-videos":"Cut four vertical reels from footage the business sends you.","social-plan":"Design 12 posts a month, with captions, from the business's own photos."},u={business:{title:"Every project includes",items:["A Modus QA check before you see anything","One revision round","A 14-day support window","A refund if Modus can't make it right","Access revoked when the job closes"],note:"You supply the copy, photos and footage. Anything outside a project's list is quoted as a new job."},student:{title:"On every project",items:["You can decline any project","You work from home, never on-site","You post an update on the work every 48 hours","Modus QA checks the work, not your hours","Business files stay in the shared folder"],note:"Tell us your finals and AP weeks and we won't offer you work then."}};e.s(["OfferMenu",0,function({audience:e="business",id:p="projects",title:h,sub:m}){let x=(0,t.useRef)(null),[g,j]=(0,t.useState)(null),b="student"===e,y=u[e];return(0,l.f)(()=>{r.f.matchMedia().add(i.f,()=>{r.f.fromTo("[data-offer]",{y:70,autoAlpha:0},{y:0,autoAlpha:1,duration:1,stagger:.08,ease:"power3.out",scrollTrigger:{trigger:"[data-offers]",start:"top 82%"}})})},{scope:x}),(0,a.jsxs)("section",{ref:x,id:p,className:d.default.menu,"aria-labelledby":`${p}-title`,children:[(0,a.jsxs)("div",{className:d.default.head,children:[(0,a.jsx)("h2",{id:`${p}-title`,className:d.default.title,children:h??(b?"Five kinds of projects.":"Five projects. Fixed prices.")}),(0,a.jsx)("p",{className:d.default.sub,children:m??(b?"Every project is small, clearly scoped and done from home for a local Austin business.":"Each one has a written scope. Open a card to see exactly what's in, what's out and what access it needs.")})]}),(0,a.jsxs)("ul",{className:d.default.grid,"data-offers":!0,children:[n.H.map(e=>{let t=g===e.id,i=`${p}-${e.id}-scope`;return(0,a.jsxs)("li",{className:`${d.default.card} ${t?d.default.open:""}`,"data-offer":!0,children:[(0,a.jsxs)("div",{className:`${d.default.media} ${c[e.id]}`,children:[(0,a.jsx)("div",{className:d.default.fan,"aria-hidden":"true",children:o.m[e.id].map(e=>(0,a.jsx)("div",{className:d.default.fanCard,children:(0,a.jsx)(o.v,{item:(0,o.h)(e)})},e))}),!b&&(0,a.jsxs)("span",{className:d.default.price,children:[(0,n.I)(e),e.monthly?"":" fixed"]})]}),(0,a.jsxs)("div",{className:d.default.body,children:[(0,a.jsx)("h3",{className:d.default.name,children:e.name}),(0,a.jsx)("p",{className:d.default.scope,children:b?f[e.id]:e.scope}),(0,a.jsx)("ul",{className:d.default.list,children:e.includes.map(e=>(0,a.jsx)("li",{children:e},e))}),(0,a.jsxs)("button",{type:"button",className:d.default.toggle,"aria-expanded":t,"aria-controls":i,onClick:()=>j(t?null:e.id),children:[t?"Hide scope details":"Scope details",(0,a.jsx)("span",{className:d.default.plus,"aria-hidden":"true"})]}),(0,a.jsx)("div",{id:i,className:d.default.more,inert:!t,"aria-hidden":!t,children:(0,a.jsxs)("div",{children:[(0,a.jsxs)("p",{className:d.default.detail,children:[(0,a.jsx)("b",{children:"Not included:"})," ",e.excludes]}),(0,a.jsxs)("p",{className:d.default.detail,children:[(0,a.jsx)("b",{children:b?"Access you'd use:":"Access it needs:"})," ",e.access]})]})}),!b&&(0,a.jsxs)(s.default,{href:`/apply/business?offer=${e.id}`,className:d.default.go,children:["Start this project ",(0,a.jsx)("span",{"aria-hidden":"true",children:"→"})]})]})]},e.id)}),(0,a.jsx)("li",{className:`${d.default.card} ${d.default.rules}`,"data-offer":!0,children:(0,a.jsxs)("div",{className:d.default.rulesBody,children:[(0,a.jsx)("h3",{className:d.default.name,children:y.title}),(0,a.jsx)("ul",{className:d.default.ruleList,children:y.items.map(e=>(0,a.jsx)("li",{children:e},e))}),(0,a.jsx)("p",{className:d.default.rulesNote,children:y.note}),(0,a.jsxs)(s.default,{href:b?"/apply/student":"/apply/business",className:d.default.rulesGo,children:[b?"Apply as a student":"Request a project"," ",(0,a.jsx)("span",{"aria-hidden":"true",children:"→"})]})]})})]})]})}])},33145,e=>{e.v({ctas:"k8ayWW_ctas",facts:"k8ayWW_facts",inkBtn:"k8ayWW_inkBtn",lineBtn:"k8ayWW_lineBtn",notice:"k8ayWW_notice",sub:"k8ayWW_sub",title:"k8ayWW_title",top:"k8ayWW_top"})},32333,e=>{"use strict";var a=e.i(43476),s=e.i(22016),t=e.i(71645),i=e.i(9429),r=e.i(65506),l=e.i(40462),n=e.i(75324),o=e.i(65747),d=e.i(33145);e.s(["PageIntro",0,function({title:e,sub:c,ctas:f=[],facts:u=[],notice:p,children:h}){let m=(0,t.useRef)(null);return(0,o.f)(()=>{l.f.matchMedia().add(r.f,()=>{let e=m.current?.querySelector("h1");if(!e)return;let a=n.f.create(e,{type:"words",wordsClass:"pw"});return l.f.timeline({defaults:{ease:"power3.out"}}).set(e,{autoAlpha:1}).fromTo(a.words,{autoAlpha:0,filter:"blur(14px)",yPercent:25},{autoAlpha:1,filter:"blur(0px)",yPercent:0,duration:1.1,stagger:.06},.1).fromTo("[data-rise]",{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.08},.45),()=>a.revert()})},{scope:m}),(0,a.jsx)(i.f,{tone:"orange",children:(0,a.jsxs)("div",{ref:m,className:d.default.top,children:[(0,a.jsx)("h1",{className:d.default.title,"data-intro":!0,children:e}),(0,a.jsx)("p",{className:d.default.sub,"data-rise":!0,"data-intro":!0,children:c}),f.length>0&&(0,a.jsx)("div",{className:d.default.ctas,"data-rise":!0,"data-intro":!0,children:f.map(e=>"line"===e.kind?(0,a.jsx)(s.default,{href:e.href,className:d.default.lineBtn,children:e.label},e.label):(0,a.jsx)(s.default,{href:e.href,className:d.default.inkBtn,children:e.label},e.label))}),u.length>0&&(0,a.jsx)("ul",{className:d.default.facts,"data-rise":!0,"data-intro":!0,children:u.map(e=>(0,a.jsx)("li",{children:e},e))}),p&&(0,a.jsxs)("p",{className:d.default.notice,"data-rise":!0,"data-intro":!0,children:[(0,a.jsx)("i",{"aria-hidden":"true"}),p]}),h]})})}])},79581,e=>{e.v({blush:"PeZ82a_blush",card:"PeZ82a_card",cardText:"PeZ82a_cardText",cardTitle:"PeZ82a_cardTitle",grid:"PeZ82a_grid",head:"PeZ82a_head",lilac:"PeZ82a_lilac",mint:"PeZ82a_mint",peach:"PeZ82a_peach",rules:"PeZ82a_rules",sand:"PeZ82a_sand",sky:"PeZ82a_sky",sub:"PeZ82a_sub",title:"PeZ82a_title"})},99468,e=>{"use strict";var a=e.i(43476),s=e.i(71645),t=e.i(65506),i=e.i(40462),r=e.i(65747),l=e.i(79581);let n=[l.default.peach,l.default.lilac,l.default.mint,l.default.sky,l.default.blush,l.default.sand];e.s(["RuleGrid",0,function({id:e,title:o,sub:d,rules:c}){let f=(0,s.useRef)(null);return(0,r.f)(()=>{i.f.matchMedia().add(t.f,()=>{i.f.fromTo("[data-rule-card]",{y:60,autoAlpha:0,rotate:e=>e%2?2:-2},{y:0,autoAlpha:1,rotate:0,duration:1,stagger:.07,ease:"power3.out",scrollTrigger:{trigger:f.current,start:"top 75%"}})})},{scope:f}),(0,a.jsxs)("section",{ref:f,id:e,className:l.default.rules,"aria-labelledby":`${e}-title`,children:[(0,a.jsxs)("div",{className:l.default.head,children:[(0,a.jsx)("h2",{id:`${e}-title`,className:l.default.title,children:o}),d&&(0,a.jsx)("p",{className:l.default.sub,children:d})]}),(0,a.jsx)("ul",{className:l.default.grid,children:c.map((e,s)=>(0,a.jsxs)("li",{className:`${l.default.card} ${n[s%n.length]}`,"data-rule-card":!0,children:[(0,a.jsx)("h3",{className:l.default.cardTitle,children:e.title}),(0,a.jsx)("p",{className:l.default.cardText,children:e.text})]},e.title))})]})}])},54111,e=>{"use strict";var a=e.i(43476),s=e.i(71645);let t=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,i=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:t("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:t("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:t("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:t("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:t("1498050108023-c5249f4df085")}],r=`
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
`;e.s(["default",0,function({eyebrow:e="",items:t=i,defaultOpen:l=0}){let[n,o]=(0,s.useState)(l),[d,c]=(0,s.useState)(l);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("style",{children:r}),(0,a.jsxs)("div",{className:"fa-stage",children:[(0,a.jsxs)("aside",{className:"fa-panel-left",children:[e?(0,a.jsx)("span",{className:"fa-eyebrow",children:e}):null,(0,a.jsx)("div",{className:"fa-faq",children:t.map((e,s)=>(0,a.jsxs)("div",{className:`fa-item${n===s?" open":""}`,children:[(0,a.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":n===s,"aria-controls":`fa-answer-${e.num}`,id:`fa-question-${e.num}`,onClick:()=>{n===s?o(null):(o(s),c(s))},children:[(0,a.jsx)("span",{className:"fa-q",children:e.question}),(0,a.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"fa-v"}),(0,a.jsx)("span",{className:"fa-h"})]})]}),(0,a.jsxs)("div",{className:"fa-body",id:`fa-answer-${e.num}`,role:"region","aria-labelledby":`fa-question-${e.num}`,"aria-hidden":n!==s,inert:n!==s,children:[(0,a.jsx)("div",{className:"fa-content-wrap",children:(0,a.jsx)("div",{className:"fa-content",children:(0,a.jsx)("p",{children:e.answer})})}),(0,a.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,a.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:t.map((e,s)=>e.visual?(0,a.jsx)("div",{className:`fa-visual${d===s?" active":""}`,style:{background:e.tone??"#ffe3d3"},children:(0,a.jsx)("div",{className:"fa-visual-card",children:e.visual})},e.num):(0,a.jsx)("img",{className:d===s?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])},93158,e=>{"use strict";let a=[{id:"google-profile",name:"Google profile cleanup",price:199,monthly:!1,scope:"Fix your verified Google Business Profile, add your photos, set up a review-request link.",includes:["Name, hours, categories, services, description","Up to 10 of your photos","A review-request link and message"],excludes:"new or suspended profiles, review replies, ads, buying reviews.",access:"Manager access on your profile. Never the owner password."},{id:"lead-form",name:"Lead form fix",price:249,monthly:!1,scope:"One working contact or booking form that sends every lead to your inbox.",includes:["One form on your site, or your booking embed","Test submissions and a confirmation message","Every lead routed to your inbox"],excludes:"new booking software, CRM setup, follow-up automation, payments.",access:"A contributor seat on your site builder."},{id:"website-refresh",name:"Website refresh",price:599,monthly:!1,scope:"Refresh up to 5 pages on your existing Squarespace, Wix or Mindbody site.",includes:["Up to 5 existing pages, checked on mobile","Light copy edits from your text","Your existing forms keep working"],excludes:"new builds, platform moves, domains, e-commerce, new copy.",access:"A contributor seat on your site builder."},{id:"short-videos",name:"Short-form videos",price:349,monthly:!1,scope:"4 edited reels from footage you supply.",includes:["4 edited vertical reels","Text overlays","Music the platform licenses"],excludes:"filming, posting or scheduling, ads.",access:"No logins. Footage arrives in a shared folder."},{id:"social-plan",name:"Social content plan",price:399,monthly:!0,scope:"12 designed posts plus captions a month, month to month.",includes:["12 designed posts a month","A caption for each post","Made from your photos and a monthly brief"],excludes:"posting from your account, DMs, comment replies, ads.",access:"No logins required. A scheduler seat is optional."}],s=a.map(e=>e.id);e.s(["H",0,a,"$",0,s,"x",0,function(e){return a.find(a=>a.id===e)},"I",0,function(e){return`$${e.price}${e.monthly?"/mo":""}`}])}]);