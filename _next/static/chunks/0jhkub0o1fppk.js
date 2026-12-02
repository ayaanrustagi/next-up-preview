(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,92372,a=>{"use strict";var e=a.i(43476),t=a.i(54111);a.s(["default",0,function(){return(0,e.jsx)(t.default,{})}])},54111,a=>{"use strict";var e=a.i(43476),t=a.i(71645);let i=a=>`https://images.unsplash.com/photo-${a}?w=1200&q=80&auto=format&fit=crop`,n=[{num:"01",question:"What are these components?",answer:"These are carefully crafted Framer components focused on smooth motion, clean structure, and modern interaction patterns. Each component is built to feel intentional, lightweight, and ready to drop into real projects without extra setup.",img:i("1522202176988-66273c2fd55f")},{num:"02",question:"Can I customize them?",answer:"Every prop, color, and timing curve is exposed at the top of each file so you can wire it to your own design tokens without touching internals. Nothing is hardcoded — swap fonts, spacing, and durations and the motion stays balanced.",img:i("1531482615713-2afd69097998")},{num:"03",question:"Are they responsive?",answer:"Every component ships with a mobile breakpoint. Touch handlers, layout, and typography all adapt down to 320 px without losing the feel or the timing that makes the interaction read on desktop.",img:i("1517694712202-14dd9538aa97")},{num:"04",question:"Can I use them commercially?",answer:"Yes. Use them in production sites, client work, or personal projects. Attribution is appreciated but not required. Redistributing the collection itself as a template is the only thing off-limits.",img:i("1556761175-5973dc0f32e7")},{num:"05",question:"Do they work well together?",answer:"They're built on the same tokens, spacing scale, and easing curves — designed to compose. A hero, a filter row, and a CTA from this library will feel like they were made together.",img:i("1498050108023-c5249f4df085")}],o=`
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
`;a.s(["default",0,function({eyebrow:a="",items:i=n,defaultOpen:r=0}){let[s,l]=(0,t.useState)(r),[f,c]=(0,t.useState)(r);return(0,e.jsxs)(e.Fragment,{children:[(0,e.jsx)("style",{children:o}),(0,e.jsxs)("div",{className:"fa-stage",children:[(0,e.jsxs)("aside",{className:"fa-panel-left",children:[a?(0,e.jsx)("span",{className:"fa-eyebrow",children:a}):null,(0,e.jsx)("div",{className:"fa-faq",children:i.map((a,t)=>(0,e.jsxs)("div",{className:`fa-item${s===t?" open":""}`,children:[(0,e.jsxs)("button",{className:"fa-row",type:"button","aria-expanded":s===t,"aria-controls":`fa-answer-${a.num}`,id:`fa-question-${a.num}`,onClick:()=>{s===t?l(null):(l(t),c(t))},children:[(0,e.jsx)("span",{className:"fa-q",children:a.question}),(0,e.jsxs)("span",{className:"fa-icon","aria-hidden":"true",children:[(0,e.jsx)("span",{className:"fa-v"}),(0,e.jsx)("span",{className:"fa-h"})]})]}),(0,e.jsxs)("div",{className:"fa-body",id:`fa-answer-${a.num}`,role:"region","aria-labelledby":`fa-question-${a.num}`,"aria-hidden":s!==t,inert:s!==t,children:[(0,e.jsx)("div",{className:"fa-content-wrap",children:(0,e.jsx)("div",{className:"fa-content",children:(0,e.jsx)("p",{children:a.answer})})}),(0,e.jsx)("span",{className:"fa-spacer2"})]})]},a.num))})]}),(0,e.jsx)("aside",{className:"fa-panel-right","aria-hidden":"true",children:i.map((a,t)=>a.visual?(0,e.jsx)("div",{className:`fa-visual${f===t?" active":""}`,style:{background:a.tone??"#ffe3d3"},children:(0,e.jsx)("div",{className:"fa-visual-card",children:a.visual})},a.num):(0,e.jsx)("img",{className:f===t?"active":"",src:a.img,alt:"",draggable:!1},a.num))})]})]})}])}]);