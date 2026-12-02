(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,54111,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let o=e=>`https://images.unsplash.com/photo-${e}?w=1200&q=80&auto=format&fit=crop`,i=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:o("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:o("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:o("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:o("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:o("1498050108023-c5249f4df085")}],s=`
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
  opacity: 0.30;
  transition: opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  font-family: inherit;
}
.fa-item.open .fa-row { opacity: 1; }
.fa-item:not(.open):hover .fa-row { opacity: 0.55; }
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
`;e.s(["default",0,function({eyebrow:e="tab switcher",items:o=i,defaultOpen:n=0}){let[r,l]=(0,a.useState)(n),[c,f]=(0,a.useState)(n);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{children:s}),(0,t.jsxs)("div",{className:"fa-stage",children:[(0,t.jsxs)("aside",{className:"fa-panel-left",children:[(0,t.jsx)("span",{className:"fa-eyebrow",children:e}),(0,t.jsx)("div",{className:"fa-faq",children:o.map((e,a)=>(0,t.jsxs)("div",{className:`fa-item${r===a?" open":""}`,children:[(0,t.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":r===a,onClick:()=>{r===a?l(null):(l(a),f(a))},children:[(0,t.jsx)("span",{className:"fa-num",children:e.num}),(0,t.jsx)("span",{className:"fa-q",children:e.question}),(0,t.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,t.jsx)("span",{className:"fa-v"}),(0,t.jsx)("span",{className:"fa-h"})]})]}),(0,t.jsxs)("div",{className:"fa-body",children:[(0,t.jsx)("span",{className:"fa-spacer1"}),(0,t.jsx)("div",{className:"fa-content-wrap",children:(0,t.jsx)("div",{className:"fa-content",children:(0,t.jsx)("p",{children:e.answer})})}),(0,t.jsx)("span",{className:"fa-spacer2"})]})]},e.num))})]}),(0,t.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:o.map((e,a)=>(0,t.jsx)("img",{className:c===a?"active":"",src:e.img,alt:"",draggable:!1},e.num))})]})]})}])},93158,e=>{"use strict";let t=[{id:"google-profile",name:"Google profile cleanup",price:199,monthly:!1,scope:"Fix your verified Google Business Profile, add your photos, set up a review-request link.",includes:["Name, hours, categories, services, description","Up to 10 of your photos","A review-request link and message"],excludes:"new or suspended profiles, review replies, ads, buying reviews.",access:"Manager access on your profile. Never the owner password."},{id:"lead-form",name:"Lead form fix",price:249,monthly:!1,scope:"One working contact or booking form that sends every lead to your inbox.",includes:["One form on your site, or your booking embed","Test submissions and a confirmation message","Every lead routed to your inbox"],excludes:"new booking software, CRM setup, follow-up automation, payments.",access:"A contributor seat on your site builder."},{id:"website-refresh",name:"Website refresh",price:599,monthly:!1,scope:"Refresh up to 5 pages on your existing Squarespace, Wix or Mindbody site.",includes:["Up to 5 existing pages, checked on mobile","Light copy edits from your text","Your existing forms keep working"],excludes:"new builds, platform moves, domains, e-commerce, new copy.",access:"A contributor seat on your site builder."},{id:"short-videos",name:"Short-form videos",price:349,monthly:!1,scope:"4 edited reels from footage you supply.",includes:["4 edited vertical reels","Text overlays","Music the platform licenses"],excludes:"filming, posting or scheduling, ads.",access:"No logins. Footage arrives in a shared folder."},{id:"social-plan",name:"Social content plan",price:399,monthly:!0,scope:"12 designed posts plus captions a month, month to month.",includes:["12 designed posts a month","A caption for each post","Made from your photos and a monthly brief"],excludes:"posting from your account, DMs, comment replies, ads.",access:"No logins required. A scheduler seat is optional."}],a=t.map(e=>e.id);e.s(["H",0,t,"$",0,a,"x",0,function(e){return t.find(t=>t.id===e)},"I",0,function(e){return`$${e.price}${e.monthly?"/mo":""}`}])}]);