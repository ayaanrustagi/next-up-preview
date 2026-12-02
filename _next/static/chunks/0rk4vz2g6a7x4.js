(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,99212,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let l={monthly:{revenue:326,labelLeft:"MAY $3,250",labelRight:"JUN $12,392",raw:[{val:2,type:"light"},{val:2,type:"light"},{val:2,type:"light"},{val:3,type:"light"},{val:6,type:"light"},{val:8,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:4,type:"light"},{val:5,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:1,type:"light"},{val:1,type:"light"},{val:2,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:1,type:"light"},{val:3,type:"dark"},{val:4,type:"dark"},{val:5,type:"dark"},{val:7,type:"dark"},{val:13,type:"dark"},{val:9,type:"dark"},{val:7,type:"dark"},{val:8,type:"dark"},{val:6,type:"dark"},{val:5,type:"dark"},{val:4,type:"dark"},{val:4,type:"dark"},{val:3,type:"dark"},{val:2,type:"dark"},{val:2,type:"dark"},{val:1,type:"dark"},{val:2,type:"dark"},{val:1,type:"dark"},{val:4,type:"dark"},{val:2,type:"dark"},{val:3,type:"dark"},{val:4,type:"dark"},{val:5,type:"dark"},{val:4,type:"dark"},{val:3,type:"dark"},{val:4,type:"dark"}]},weekly:{revenue:84,labelLeft:"LAST WK $1,120",labelRight:"THIS WK $2,840",raw:[{val:1,type:"light"},{val:2,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:5,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:4,type:"light"},{val:5,type:"light"},{val:3,type:"light"},{val:2,type:"light"},{val:2,type:"light"},{val:4,type:"dark"},{val:5,type:"dark"},{val:8,type:"dark"},{val:11,type:"dark"},{val:9,type:"dark"},{val:7,type:"dark"},{val:6,type:"dark"},{val:8,type:"dark"},{val:5,type:"dark"},{val:4,type:"dark"},{val:3,type:"dark"},{val:6,type:"dark"}]},daily:{revenue:12,labelLeft:"YESTERDAY $420",labelRight:"TODAY $680",raw:[{val:1,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:3,type:"light"},{val:4,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:2,type:"light"},{val:1,type:"light"},{val:3,type:"dark"},{val:5,type:"dark"},{val:7,type:"dark"},{val:4,type:"dark"},{val:6,type:"dark"},{val:8,type:"dark"},{val:5,type:"dark"},{val:3,type:"dark"},{val:4,type:"dark"}]}},r=["daily","weekly","monthly"];e.s(["default",0,function(){let[e,i]=(0,a.useState)("monthly"),o=(0,a.useRef)(null),n=(0,a.useRef)(null),p=(0,a.useRef)(null),d=(0,a.useRef)(null),c=(0,a.useRef)(null),s=(0,a.useRef)(0),g=(0,a.useRef)(null);return(0,a.useEffect)(()=>{var t;let a,r,i,y,v=o.current,h=n.current;if(!v||!h)return;let u=l[e];v.innerHTML="",d.current&&(d.current.innerText=u.labelLeft),c.current&&(c.current.innerText=u.labelRight),t=u.revenue,g.current&&cancelAnimationFrame(g.current),r=t-(a=s.current),i=performance.now(),y=e=>{let l=Math.min((e-i)/1200,1);s.current=Math.round(a+r*(1-Math.pow(1-l,4))),p.current&&(p.current.innerText=String(s.current)),l<1?g.current=requestAnimationFrame(y):(s.current=t,p.current&&(p.current.innerText=String(t)))},g.current=requestAnimationFrame(y);let m=1;return u.raw.map((t,a)=>{let l="";return"monthly"===e&&(l="light"===t.type?"May":"Jun"),"weekly"===e&&(l="light"===t.type?"Last Wk":"This Wk"),"daily"===e&&(l="light"===t.type?"Yest":"Today"),a>0&&u.raw[a-1].type!==t.type&&(m=1),{val:t.val,type:t.type,label:`${l} ${m++}`,amount:`$${(240*t.val+100).toLocaleString()}`}}).forEach((e,t)=>{let a=document.createElement("div");a.className="graph-col",a.addEventListener("mouseenter",()=>{let t=a.getBoundingClientRect(),l=v.getBoundingClientRect(),r=t.left-l.left+t.width/2;h.innerHTML=`${e.label} <span class="amount">${e.amount}</span>`,h.style.opacity="1",h.style.left=`${r}px`,h.style.top="-15px"}),a.addEventListener("mouseleave",()=>{h.style.opacity="0"});for(let l=0;l<e.val;l++){let r=document.createElement("div");r.className=`dot ${e.type}`,r.style.animationDelay=`${.02*t+.04*l}s`,a.appendChild(r)}v.appendChild(a)}),()=>{g.current&&cancelAnimationFrame(g.current)}},[e]),(0,t.jsxs)("div",{className:"dgc-root",children:[(0,t.jsx)("style",{children:`
        .dgc-root {
          display: flex; justify-content: center; align-items: center;
          min-height: 100vh;
          background-color: #e5e5e5;
          margin: 0;
          font-family: 'Inter', sans-serif;
        }
        .dgc-root .graph-card {
          width: 460px;
          background-color: #f9f9f9;
          border-radius: 24px;
          border: 1px solid #eaeaea;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          display: flex; flex-direction: column;
          overflow: hidden; position: relative;
        }
        .dgc-root .card-header {
          display: flex; justify-content: space-between; align-items: flex-start;
          padding: 24px 32px 20px 32px;
        }
        .dgc-root .header-left { display: flex; flex-direction: column; gap: 4px; }
        .dgc-root .label-title {
          font-size: 11px; font-weight: 500; color: #777;
          letter-spacing: 0.5px; text-transform: uppercase;
        }
        .dgc-root .revenue-value {
          font-size: 42px; font-weight: 300; color: #111;
          line-height: 1; letter-spacing: -1px;
          display: flex; align-items: baseline;
        }
        .dgc-root .revenue-value .percent {
          font-size: 24px; font-weight: 300; margin-left: 2px;
        }
        .dgc-root .header-right { display: flex; gap: 16px; padding-top: 4px; }
        .dgc-root .time-tab {
          font-size: 11px; font-weight: 500; color: #aaa;
          letter-spacing: 0.5px; text-transform: uppercase;
          cursor: pointer; transition: color 0.2s;
          background: none; border: none; padding: 0;
          font-family: inherit;
        }
        .dgc-root .time-tab:hover  { color: #666; }
        .dgc-root .time-tab.active { color: #111; }
        .dgc-root .divider { height: 1px; background-color: #eaeaea; width: 100%; }
        .dgc-root .card-body { padding: 32px 32px 24px 32px; position: relative; }
        .dgc-root .graph-container {
          display: flex; align-items: flex-end; gap: 5px;
          height: 120px;
          -webkit-mask-image: linear-gradient(to right, black 85%, transparent 100%);
                  mask-image: linear-gradient(to right, black 85%, transparent 100%);
          position: relative;
        }
        .dgc-root .graph-col {
          display: flex; flex-direction: column-reverse; gap: 5px;
          cursor: crosshair;
          padding: 20px 0 0 0; margin-top: -20px;
          transition: opacity 0.3s ease;
        }
        .dgc-root .graph-container:hover .graph-col { opacity: 0.25; }
        .dgc-root .graph-container .graph-col:hover { opacity: 1; }
        .dgc-root .graph-col:hover .dot             { transform: scale(1.4); }

        .dgc-root .dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background-color: #555;
          opacity: 0;
          animation: dgc-popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .dgc-root .dot.light { background-color: #c4c4c4; }
        .dgc-root .dot.dark  { background-color: #555;    }

        @keyframes dgc-popIn {
          0%   { opacity: 0; transform: translateY(10px) scale(0); }
          100% { opacity: 1; transform: translateY(0)    scale(1); }
        }

        .dgc-root .graph-labels {
          display: flex; justify-content: space-between;
          margin-top: 16px;
          font-size: 12px; font-weight: 500;
          font-family: 'Inter', monospace;
        }
        .dgc-root .label-may { color: #a0a0a0; padding-left: 0px; }
        .dgc-root .label-jun { color: #111; position: absolute; left: 215px; }

        .dgc-root .tooltip {
          position: absolute; top: 0; left: 0;
          background: #111; color: #fff;
          padding: 6px 10px; border-radius: 6px;
          font-size: 11px; font-weight: 500;
          pointer-events: none; opacity: 0;
          transform: translate(-50%, -10px);
          transition: opacity 0.2s, transform 0.1s ease-out;
          z-index: 10; white-space: nowrap;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .dgc-root .tooltip .amount { color: #a0a0a0; margin-left: 4px; }

        @media (prefers-reduced-motion: reduce) {
          .dgc-root .dot { animation: none !important; opacity: 1; transform: none; }
          .dgc-root .graph-col,
          .dgc-root .time-tab,
          .dgc-root .tooltip { transition: none !important; }
        }
      `}),(0,t.jsxs)("div",{className:"graph-card",children:[(0,t.jsxs)("div",{className:"card-header",children:[(0,t.jsxs)("div",{className:"header-left",children:[(0,t.jsx)("div",{className:"label-title",children:"Revenue"}),(0,t.jsxs)("div",{className:"revenue-value",children:["+",(0,t.jsx)("span",{ref:p,children:"0"}),(0,t.jsx)("span",{className:"percent",children:"%"})]})]}),(0,t.jsx)("div",{className:"header-right",children:r.map(a=>(0,t.jsx)("button",{type:"button",className:`time-tab${e===a?" active":""}`,"data-tab":a,onClick:()=>i(a),children:a.charAt(0).toUpperCase()+a.slice(1)},a))})]}),(0,t.jsx)("div",{className:"divider"}),(0,t.jsxs)("div",{className:"card-body",children:[(0,t.jsx)("div",{ref:n,className:"tooltip"}),(0,t.jsx)("div",{ref:o,className:"graph-container"}),(0,t.jsxs)("div",{className:"graph-labels",children:[(0,t.jsx)("div",{ref:d,className:"label-may",children:"MAY $3,250"}),(0,t.jsx)("div",{ref:c,className:"label-jun",children:"JUN $12,392"})]})]})]})]})}])}]);