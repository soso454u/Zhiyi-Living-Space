var P={three:"three.mjs",selene:"selene.mjs",shanghai:"shanghai.mjs",prints:"prints.webp",visibility:"visibility.webp",finish:"finish.webp",atlas:"atlas.webp",city:"city.webp",smallatlas:"smallatlas.webp",smallfinish:"smallfinish.webp",smallprints:"smallprints.webp",smallvisibility:"smallvisibility.webp"};function Z(n){let a=n.defaultView?.__JZY_OPENING_V4__;if(!a?.refreshMedia)return;let c=n.getElementById("jzyBook"),s=c?.querySelector("[data-preview-video]"),u=c?.closest(".jzy-opening");if(!u||!s||!u.querySelector("[data-apartment]"))return;let b=c.querySelector("[data-media-start]"),h=c.querySelector("[data-media-status]"),i=n.defaultView,t=[],p,f,m=(k,_,j)=>{k.addEventListener(_,j),t.push(()=>k.removeEventListener(_,j))},v=()=>c.open&&!c.hidden&&!n.hidden&&!u.dataset.apartment&&s.isConnected&&!s.hidden,g=()=>i.clearTimeout(p),L=()=>{if(i.cancelAnimationFrame(f),!c.open||c.hidden||u.dataset.apartment){g();return}f=i.requestAnimationFrame(()=>a.refreshMedia())},A=()=>{g(),!(!v()||!s.hasAttribute("src"))&&(p=i.setTimeout(()=>{!v()||!s.paused&&s.readyState>=3||(u.dataset.previewState="blocked",b.hidden=!1,h.hidden=!1,h.textContent="\u52A0\u8F7D\u8F83\u6162\uFF0C\u70B9\u64AD\u653E\u91CD\u8BD5")},5500))};return s.preload="metadata",s.setAttribute("playsinline",""),m(c,"toggle",L),m(s,"loadstart",A),m(s,"waiting",A),m(s,"playing",g),m(s,"error",g),m(s,"emptied",g),m(b,"click",A),c.open&&L(),()=>{g(),i.cancelAnimationFrame(f),t.forEach(k=>k())}}var X=`:host{all:initial;display:block;position:fixed;inset:0;z-index:2147483646;color-scheme:light;isolation:isolate}
*{box-sizing:border-box}
main{--ink:#422f25;--sub:#896e5b;--paper:#fffaf1;--line:#b599782f;--wine:#854935;--tint:#dfb57e29;--control:#fffbf1dc;position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(334px,28vw,414px);background:radial-gradient(ellipse at 37% 30%,#fffaeb,#e4d1b9 61%,#bba18a);color:var(--ink);font:14px/1.62 "PingFang SC",system-ui,sans-serif;letter-spacing:.03em;overscroll-behavior:contain}
main.night{--ink:#f6e6cd;--paper:#242234;--sub:#c9ae90;--line:#d4ba9229;--wine:#edbc8c;--tint:#f0bd851f;--control:#272439da;background:radial-gradient(ellipse at 40% 40%,#66506a,#23243e 60%,#111329)}
button{border:0;cursor:pointer;padding:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button:disabled{opacity:.6;cursor:wait}
button:focus-visible{outline:2px solid var(--wine);outline-offset:-3px}
button:hover{color:var(--wine)}
section{position:relative;min-width:0;min-height:0;overflow:hidden}
header,footer,.tools,.settings,.tabs,.line,.confirm{display:flex;align-items:center;justify-content:space-between;gap:8px}
header,footer{position:absolute;left:clamp(16px,3vw,50px);right:clamp(16px,3vw,50px);pointer-events:none;z-index:2}
header{top:max(22px,env(safe-area-inset-top));align-items:flex-start}
footer{bottom:max(22px,env(safe-area-inset-bottom))}
header button,footer button{pointer-events:auto}
small,.eyebrow{font:11px/1.5 Georgia,serif;letter-spacing:.21em;color:var(--sub);text-transform:uppercase}
h1,h2,h3,p{margin:0}
h1,h2,h3{font-family:"Songti SC","Noto Serif CJK SC",serif;font-weight:600}
h1{font-size:clamp(21px,2.05vw,34px);letter-spacing:.085em;margin-top:4px}
h2{font-size:26px;line-height:1.38;letter-spacing:.06em;margin:6px 0 12px}
h3{font-size:19px}
.stage{position:absolute;inset:92px 0 64px}
.stage canvas{touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
.stage canvas:active{cursor:grabbing}
.pin{position:absolute;width:44px;height:44px;border-radius:100%;transform:translate(-50%,-50%);z-index:1}
.pin:before,.pin:after{content:"";position:absolute;border-radius:100%;inset:10px;border:1px solid #fffffff2;background:#6e402e66;box-shadow:0 1px 8px #3e1d1666}
.pin:after{inset:17px;background:#fff9ed;border:0}
.pin:hover:before,.pin.active:before{inset:7px;border:2px solid white;background:#af6424b0;box-shadow:0 0 16px #ffc56c}
.pin span{position:absolute;white-space:nowrap;left:50%;bottom:98%;transform:translateX(-50%);padding:4px 11px;background:var(--control);border-radius:12px;font-size:12px;box-shadow:0 2px 9px #3d201327}
.pin:not(:hover,:focus-visible,.active) span{visibility:hidden}
.pill,.tools{font-size:13px;background:var(--control);box-shadow:0 3px 16px #4c2f2110;border-radius:28px;min-height:42px;padding:0 17px}
.tools{padding:0 5px;gap:0}
.tools button{width:42px;min-height:42px;font-size:18px}
.tools button:first-child{font-size:13px;width:auto;padding:0 10px}
.tip{font-size:12px;color:var(--ink);opacity:.78}
aside{position:relative;display:flex;flex-direction:column;min-height:0;min-width:0;background:var(--paper);box-shadow:-12px 0 56px #56372810;padding: max(32px,env(safe-area-inset-top)) clamp(20px,2vw,32px) max(24px,env(safe-area-inset-bottom))}
.top{padding-bottom:18px;border-bottom:1px solid var(--line)}
.body{flex:1;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:18px 0}
.line{width:100%;padding:16px 4px;text-align:left;border-bottom:1px solid var(--line)}
.line b{font:italic 17px Georgia;color:var(--sub);width:34px;flex:none}
.line strong{flex:1;font-weight:500}
.line em{font:12px Georgia,serif;color:var(--sub)}
.line i{font:20px Georgia;color:var(--sub)}
.line:hover,.line[aria-pressed=true]{background:var(--tint)}
.settings{padding-top:14px;border-top:1px solid var(--line)}
.settings button,.tabs button,.back{font-size:13px;background:var(--tint);padding:10px 12px;border-radius:11px}
.settings button[aria-pressed=true],.confirm{background:var(--ink);color:var(--paper)}
.confirm{padding:14px 18px;border-radius:14px;width:100%;margin:16px 0 0;font-weight:600}
.confirm:hover{color:var(--paper);opacity:.88}
.desc{font:16px/1.88 "Songti SC",serif;padding:12px 2px;white-space:pre-line;overflow-wrap:anywhere}
.label{font-size:12px;color:var(--sub);letter-spacing:.12em;margin:15px 0 0}
.loading{position:absolute;inset:48% 0 auto;text-align:center;pointer-events:none}
.tabs{flex-wrap:wrap;justify-content:start;margin-top:15px}
[hidden]{display:none!important}
@media(max-width:800px),(max-aspect-ratio:1/1){
main{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) clamp(260px,39%,422px)}
aside{border-radius:24px 24px 0 0;padding:18px 21px max(12px,env(safe-area-inset-bottom))}
header{top:max(12px,env(safe-area-inset-top))}
footer{bottom:10px}
.stage{inset:max(53px,env(safe-area-inset-top)) 0 42px}
h1{font-size:19px;margin-top:0}h2{font-size:21px;margin:0}
small{font-size:9px}.top{padding-bottom:9px}.body{padding:5px 0}
.line{padding:11px 5px}.tip{font-size:10px}.settings{padding-top:8px}
.top .eyebrow{display:none}.pill{min-height:38px;padding:0 13px}
.tools{min-height:36px}.tools button{min-height:36px;width:36px}
.confirm{margin-top:7px;padding:11px 14px}.desc{font-size:15px;padding:7px 0}
}
@media(max-height:540px) and (orientation:landscape){
main{grid-template:1fr/minmax(0,1fr) 310px}aside{border-radius:0}
.tip{display:none}
}
@media(max-height:680px){.tip{display:none}header small{display:none}.stage{inset:35px 0 40px}}

.plan{display:grid;grid-template-columns:1.28fr 1fr;gap:4px;margin:20px 0 6px;border:1px solid var(--sub);border-radius:12px;padding:4px}
.plan button{border-radius:7px;min-height:70px;background:var(--tint)}
.plan button.here{outline:1px solid var(--sub);outline-offset:-3px}
.tour{display:flex;gap:8px;margin:5px 0 16px}
.tour button{flex:1;border:1px solid var(--line);padding:10px;border-radius:12px;background:var(--tint)}
.tour [aria-pressed=true]{background:var(--ink);color:var(--paper)}
@media(max-width:800px),(max-aspect-ratio:1/1){.tour{margin:0}.tour button{font-size:13px;padding:6px}}
.city{position:absolute;inset:0 0 22%;background-size:100% 200%;background-position:top;pointer-events:none;opacity:.86;-webkit-mask-image:linear-gradient(#000 45%,transparent 100%);mask-image:linear-gradient(#000 45%,transparent 100%)}
.night .city{background-position:bottom}
.city.cloud,.city.snow{filter:saturate(.47)}
.city.dusk{filter:sepia(.52) saturate(1.5)}
.city.rain:after,.city.snow:after{content:"";position:absolute;inset:0;background:radial-gradient(circle,#fffc 1.5px,transparent 2.2px) 2px 7px /37px 51px,radial-gradient(circle,#fffa 1px,transparent 2px) 13px 17px /51px 46px,#e8f5ff59}
.city.rain:after{background:repeating-linear-gradient(105deg,transparent 0 17px,#d7edff21 17px 18px,transparent 18px 41px),#10184426}
section:after{content:"";position:absolute;inset:0 0 67%;pointer-events:none;background:linear-gradient(#fff4e2dc,transparent)}
.night section:after{background:linear-gradient(#14162dc9,transparent)}
header{text-shadow:0 1px 5px var(--paper)}
.climate{font:inherit;font-size:14px;padding:0 13px;background:var(--control);color:var(--ink);border:0;border-radius:30px;min-height:44px;pointer-events:auto;margin-right:auto;cursor:pointer}
.climate option{color:var(--ink);background:var(--paper)}
.tour{flex-wrap:wrap;gap:6px}
.tour button{flex:1 0 21%;padding:4px;font-size:13px;min-height:44px;white-space:nowrap}
.tour button:nth-child(n+5){flex-basis:29%}
.pill,.tools button,.settings button,.back{min-height:44px}
.tools button{min-width:44px}
@media(max-width:800px),(max-aspect-ratio:1/1){
.city{bottom:34%;background-size:auto 200%;background-repeat:no-repeat;background-position:center top}
.night .city{background-position:center bottom}
.tip{display:none}
.climate{margin-right:0}
.tour{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity}
.tour button,.tour button:nth-child(n+5){flex:0 0 auto;min-width:73px;padding:5px 9px;scroll-snap-align:start}
main{grid-template-rows:minmax(0,1fr) clamp(248px,41%,420px)}
aside{padding:12px 14px max(9px,env(safe-area-inset-bottom))}
.settings button{padding:6px 9px}
.stage{inset:max(60px,env(safe-area-inset-top)) 0 54px}
}
@media(max-width:369px){h1{font-size:15px}.line em{font-size:10px}.line b{width:24px}header{left:11px;right:11px}.pill{font-size:12px;padding:0 10px}}
@media(max-height:540px) and (orientation:landscape){main{grid-template:1fr/minmax(0,1fr) min(42vw,310px)}aside{padding:10px 12px}.stage{inset:48px 0 50px}h1{font-size:16px}.top{padding:0}.top .eyebrow{display:none}}
`;var R={salon:["\u5BA2\u5385\u8336\u51E0","\u65E5\u5E38\u76F8\u9047\u4E0E\u6682\u4F4F",[2,3,4,9,11,17]],case:["\u65C5\u884C\u7BB1","\u5C71\u6D77\u4E4B\u95F4",[1,6,7]],vanity:["\u68B3\u5986\u53F0","\u5A5A\u793C\u4E0E\u7EA6\u4F1A",[5,8,10,12]],desk:["\u7559\u5B66\u7EAA\u5FF5\u518C","\u5341\u516B\u5C81 \xB7 \u58A8\u5C14\u672C",[13,14,15,16]]};function Q(n,a,c,s){let{opening:u}=a,b=n.document,h=b.createElement("div");h.dataset.jzySpace="1";let i=h.attachShadow({mode:"open"}),t=(e,o,l,r)=>{let d=b.createElement(o);return r&&(d.className=r),l!=null&&(d.textContent=l),e.append(d),d},p=(e,o,l,r)=>{let d=t(e,"button",o,r);return d.type="button",d.onclick=l,d};t(i,"style",X);let f=t(i,"main",null,c.night?"night":"");f.setAttribute("role","dialog"),f.setAttribute("aria-modal","true"),f.setAttribute("aria-label","\u59DC\u77E5\u5B9C\u7684\u516C\u5BD3");let m=t(f,"section"),v=t(m,"div",null,"city"),g=t(m,"header"),L=t(g,"div");t(L,"small","SHANGHAI   /   ZHIYI\u2019S HOME"),t(L,"h1","\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4");let A=p(g,"\u5207\u6362 2D  \u2197",()=>{s(),u.legacy()},"pill"),k=t(m,"div",null,"stage"),_=t(m,"footer"),j=t(m,"div","\u6B63\u5728\u5E03\u7F6E\u516C\u5BD3 \u2026","loading"),w=t(_,"div",null,"tools");p(w,"\u5168\u666F",()=>S()),p(w,"\u2212",()=>T.zoom?.(1.18)).ariaLabel="\u7F29\u5C0F",p(w,"+",()=>T.zoom?.(.845)).ariaLabel="\u653E\u5927";let z=t(_,"select",null,"climate");z.setAttribute("aria-label","\u73AF\u5883\u9884\u89C8");for(let[e,o]of[["\u6674\u65E5","15:30"],["\u9EC4\u660F","17:25"],["\u9634\u5929","10:45"],["\u591C\u666F","20:00"],["\u96E8\u591C","21:42"],["\u843D\u96EA","08:25"]])t(z,"option",e).value=o;z.disabled=!0,z.onchange=async()=>{z.disabled=!0,await T.changeSky?.({time:z.value,weather:z.selectedOptions[0].textContent}),z.disabled=!1},t(_,"span","\u62D6\u52A8\u65CB\u8F6C  \xB7  \u634F\u5408\u7F29\u653E  \xB7  \u70B9\u9009\u7269\u54C1","tip");let x=t(f,"aside"),y=t(x,"div",null,"top"),C=t(x,"div",null,"body"),K=t(x,"div",null,"settings"),B={kitchen:"\u9910\u53A8",bedroom:"\u4E3B\u5367",wardrobe:"\u8863\u5E3D\u95F4",guest:"\u5BA2\u5367",library:"\u4E66\u623F",bath:"\u6D74\u5BA4",terrace:"\u9633\u53F0"},G={};for(let[e,[o]]of Object.entries(R)){let l=o,r=p(k,"",()=>S(e),"pin");r.hidden=!0,r.setAttribute("aria-label",l),t(r,"span",l),G[e]=r}let T={stage:k,width:()=>k.clientWidth,height:()=>k.clientHeight,sky(e,o){f.classList.toggle("night",e.night),v.className="city "+e.sky+(e.hour>16&&!e.night?" dusk":""),v.style.backgroundImage="url("+o+")"},ready:()=>{j.hidden=!0;let e=_.querySelector("select");e&&(e.disabled=!1)},select:S,pin(e,o,l,r){let d=G[e];d&&(d.hidden=!r||o<0||o>1||l<0||l>1,d.style.left=o*100+"%",d.style.top=l*100+"%")}},H,J,M=!1;function ie(e,o){t(y,"div",e,"eyebrow");let l=t(y,"div",null,"lineTitle");t(l,"h2",o)}function U(e,o,l,r){let d=p(C,"",r,"line");return t(d,"b",String(e).padStart(2,"0")),t(d,"strong",o),l&&t(d,"em",l),t(d,"i","\u203A"),d}function S(e,o){(e!==H||!e)&&T.focus?.(e),T.pending=e,H=e,J=o;for(let[l,r]of Object.entries(G))r.classList.toggle("active",l===e);if(y.replaceChildren(),C.replaceChildren(),C.scrollTop=0,!e||B[e]){ie("THE PROLOGUE   /   17","\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F");let l=t(C,"div",null,"tour");for(let[r,d]of Object.entries(B))p(l,e===r?"\u2039  \u8FD4\u56DE\u5168\u666F":d+"  \u2197",()=>S(e===r?null:r)).setAttribute("aria-pressed",String(e===r));e==="wardrobe"&&U("\xB7","\u68B3\u5986\u53F0 \xB7 \u5A5A\u793C\u4E0E\u7EA6\u4F1A","",()=>S("vanity")),Object.keys(R).forEach((r,d)=>U(d+1,R[r][0],R[r][1],()=>S(r)))}else{p(y,o?"\u2039  "+R[e][0]:"\u2039  \u516C\u5BD3\u5168\u666F",()=>o?S(e):S(),"back");let[l,r,d]=R[e];if(o)t(C,"div","No. "+String(o.no).padStart(2,"0")+"   /   "+l,"label"),t(C,"h3",o.title),t(C,"p",o.description,"desc"),p(C,"\u786E\u8BA4\u8FDB\u5165  \xB7  "+o.title+"   \u2192",()=>{M||!a.valid()||(s(),u.enter(o.id))},"confirm");else{t(C,"h3",r);for(let O of d){let Y=u.routes.find(ae=>Number(ae.no)===O);U(O,Y.title,"",()=>S(e,Y))}}}K.replaceChildren();for(let[l,r,d]of[["\u624B\u52A8 18 \u5C81",u.manual,u.toggleAge],["\u53E0\u52A0\u65C5\u884C\u7EBF",u.travel,u.toggleTravel]]){let O=p(K,l+(r()?" \xB7 \u5F00":" \xB7 \u5173"),async()=>{if(!(M||!a.valid())){M=!0,O.disabled=!0;try{await d()}finally{M=!1,h.isConnected&&S(H,J)}}});O.setAttribute("aria-pressed",String(r()))}}S(),b.body.append(h);let W=b.activeElement;return A.focus({preventScroll:!0}),i.addEventListener("keydown",e=>{if(e.key==="Escape"&&(e.preventDefault(),s()),e.key==="Tab"){let o=[...i.querySelectorAll("button")].filter(l=>!l.hidden&&!l.disabled);e.shiftKey&&i.activeElement===o[0]?(e.preventDefault(),o[o.length-1]?.focus()):!e.shiftKey&&i.activeElement===o[o.length-1]&&(e.preventDefault(),o[0].focus())}e.stopPropagation()}),T.remove=()=>{h.remove(),W?.isConnected&&W.focus?.({preventScroll:!0})},T.el=h,T}function F(n){let a=n?.time?.match(/(?:^|\s)([01]?\d|2[0-3])[:：]([0-5]\d)/),c=a?Number(a[1])+a[2]/60:15.5,s=Number(n?.date?.match(/(?:\d{4}[年./-])?(\d{1,2})(?:月|[./-])/)?.[1])||4,u=["winter","spring","summer","autumn","winter"][Math.floor(s/3)]||"spring",b=(n?.weather||"").split(/转/).pop().replace(/[雨雪](?:刚?停|后|已停|过天晴)|无[雨雪]|不下[雨雪]/g,""),h=/雪/.test(b)?"snow":/雨/.test(b)?"rain":/阴|多云|雾/.test(b)?"cloud":"sun";return{hour:c,night:c<6||c>=(u==="summer"?19:u==="winter"?17.5:18.5),sky:h,environment:{time:a?a[1].padStart(2,"0")+":"+a[2]:"15:30",weather:h==="sun"?"sunny":"cloudy",season:u}}}var $=P,I=new Map,N=n=>new URL($[n],import.meta.url).href;function V(n){return import(N(n))}function ee(n){let a,c=Promise.resolve();function s(i){if(!i)return;let t=i.canvas;i.diagnostics.contextLost||(c=new Promise(p=>{let f=()=>{n.clearTimeout(m),t.removeEventListener("webglcontextlost",f),p()},m=n.setTimeout(f,250);t.addEventListener("webglcontextlost",f,{once:!0})})),i.dispose()}function u(){let i=a;if(i){a=null,i.abort.abort(),n.clearTimeout(i.timeout),i.images?.forEach(t=>t.removeAttribute("src"));try{s(i.engine)}catch(t){console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u91CA\u653E\u6E32\u67D3\u5668\u5931\u8D25",t)}finally{i.view?.remove(),i.options.done?.()}}}function b(){a&&(!a.options.valid()||!a.view?.el.isConnected)&&u()}async function h(i){u();let t="shanghai";if(!i.opening||!i.valid()){i.done?.();return}let p=a={options:i,abort:new n.AbortController},{signal:f}=p.abort,m=v=>{a===p&&(console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u5DF2\u56DE\u5230\u4E8C\u7EF4\u89C6\u56FE",v),u(),i.fallback?.())};try{let v=F(i.data),g=p.view=Q(n,i,v,u),L=n.innerWidth<=540||n.matchMedia("(pointer: coarse)").matches;g.sky?.(v,N("city")),p.timeout=n.setTimeout(()=>m(Error("\u52A0\u8F7D\u8D85\u65F6")),18e3);let[A,{SeleneEngine:k},{furnish:_}]=await Promise.all([V("three"),V("selene"),V(t)]);if(f.aborted||(b(),f.aborted))return;let j={};if(p.images=["atlas","finish","visibility","prints"].map(x=>{let y=j[x]=new Image;return y.crossOrigin="anonymous",y.src=N(L?"small"+x:x),y}),await Promise.all([c,...p.images.map(x=>x.decode())]),b(),f.aborted)return;let w=p.engine=new k({THREE:A,container:g.stage,quality:L?"low":"auto",createRenderer:()=>{let x=new A.WebGLRenderer({canvas:n.document.createElement("canvas"),alpha:!0,antialias:!0,powerPreference:"low-power"});return x.shadowMap.enabled=!0,x.shadowMap.type=A.PCFSoftShadowMap,x}});w.on("error",m),w.on("contextlost",m),w.on("select",({id:x})=>{x&&g.select(x)}),g.zoom=x=>w.zoom(x);let z=()=>n.document.hidden?w.pause():w.resume();if(n.document!==document&&(n.document.addEventListener("visibilitychange",z),f.addEventListener("abort",()=>n.document.removeEventListener("visibilitychange",z),{once:!0})),n.document.hidden&&w.pause(),await _(w,v,j,g),f.aborted)return;n.clearTimeout(p.timeout),i.opening&&(g.changeSky=async x=>{if(!(f.aborted||p.changing)){p.changing=!0;try{let y=F(x);await _(w,y,j,g),f.aborted||g.sky(y,N("city"))}catch(y){m(y)}finally{p.changing=!1}}})}catch(v){m(v)}}return{open:h,close:u,check:b,closeFor:i=>{a?.options.anchor===i&&u()},diagnostics:()=>({loaded:[...I.keys()],open:!!a,engine:a?.engine?.diagnostics})}}var E=window;try{for(;E.parent!==E;)E.parent.document,E=E.parent}catch{}var q="__JZY_SPACE_1__";E[q]?.dispose();var D=ee(E),te=()=>E.SillyTavern?.getContext?.();function se(n){let a=te(),c=a?.characterId,s=a?.chatId,u=a?.chat?.[0];return()=>{let b=te();return n.isConnected&&!!n.ownerDocument.defaultView&&c===b?.characterId&&s===b?.chatId&&u===b?.chat?.[0]}}var ne=E[q]={...D,attachPreview:Z,opening(n,a){let c=se(n);return D.open({anchor:n,opening:a,valid:()=>c()&&a.valid(),fallback:a.fallback,done:a.done})},dispose(){D.close(),E[q]===ne&&delete E[q]}};window.addEventListener("pagehide",()=>ne.dispose(),{once:!0});

// Matching inline adapter: one global instance, no per-message runtime.
(() => {
  'use strict';
  let host=window;
  try {for(let n=0;n<12;n++){const p=host.parent;if(!p||p===host)break;const next=p.document.defaultView||p;if(next===host)break;host=next;}}catch{}
  const KEY='__JZY_INLINE_COMPAT_V41__';
  const REVISION='41-room-1';
  try{host[KEY]?.cleanup?.();}catch{}
  const docs=new Map(),pending=new Set(),seen=new WeakMap();
  const SELECTOR='[data-jzy32]';
  const dynamic=['is-ready','is-playing','is-disabled','ready','duplicate'];
  const isOwn=name=>/^(?:j32-|j34-|j37-|j38-|jzy(?:34|37|38|39|40|41)(?:$|-)|jzy-track-)/.test(name)&&!/^j32-cover-\d+$/.test(name);
  let timer=0,settleTimer=0,disposed=false,needsDiscovery=false,needsScan=false,scanCount=0,normalizations=0,lastError='',eventHost=null,eventCleanup=[];
  function findBridge(){for(let n=99;n>=16;n--){const bridge=host['__JZY_STATUS_MUSIC_BRIDGE_V'+n+'__'];if(typeof bridge?.scan==='function')return {bridge,version:n};}return null;}
  function ownRoot(el){return el?.nodeType===1?(el.matches(SELECTOR)?el:el.closest(SELECTOR)):null;}
  function normalize(el,oldClass){
    if(!el?.classList)return false;
    let changed=false,depth=1;
    for(const token of [...el.classList]){
      const prefix=token.match(/^(?:custom-)+/)?.[0]||'';
      const original=token.slice(prefix.length);
      if(prefix&&isOwn(original)){
        depth=Math.max(depth,Math.min(6,prefix.length/7));
        if(!el.classList.contains(original)){el.classList.add(original);changed=true;}
      }
    }
    const old=oldClass==null?null:new Set(oldClass.split(/\s+/));
    for(const name of dynamic){
      const variants=Array.from({length:depth+1},(_,n)=>'custom-'.repeat(n)+name);
      const added=old&&variants.some(v=>!old.has(v)&&el.classList.contains(v));
      const removed=old&&variants.some(v=>old.has(v)&&!el.classList.contains(v));
      const active=removed&&!added?false:variants.some(v=>el.classList.contains(v));
      for(const v of variants)if(el.classList.contains(v)!==active){el.classList.toggle(v,active);changed=true;}
    }
    if(changed)normalizations++;
    return changed;
  }
  function prepare(root){
    if(!root?.isConnected)return;
    const signature=[root.ownerDocument,...root.querySelectorAll('[data-cover-video],[data-jzy-track],[data-track-play],[data-track-progress],summary,[data-page],[data-panel]')];
    const old=seen.get(root);
    if(!old||old.length!==signature.length||signature.some((node,i)=>node!==old[i])){
      seen.set(root,signature);normalize(root);root.querySelectorAll('[class]').forEach(el=>normalize(el));needsScan=true;
    }
  }
  function subscribe(){
    let context;try{context=host.SillyTavern?.getContext?.();}catch{return;}
    const source=context?.eventSource,types=context?.event_types||context?.eventTypes;
    if(!source||typeof source.on!=='function'||!types||source===eventHost)return;
    eventCleanup.forEach(fn=>fn());eventCleanup=[];eventHost=source;
    const listen=(name,fn)=>{const key=types[name];if(!key)return;source.on(key,fn);eventCleanup.push(()=>{if(typeof source.removeListener==='function')source.removeListener(key,fn);else source.off?.(key,fn);});};
    const chatChanged=()=>{host.__JZY_SPACE_1__?.close();
      try{findBridge()?.bridge.chatChanged?.();}catch(e){lastError=String(e?.message||e);}
      refresh();host.clearTimeout(settleTimer);settleTimer=host.setTimeout(refresh,180);
    };
    listen('CHAT_CHANGED',chatChanged);
    for(const name of ['MESSAGE_RECEIVED','MESSAGE_UPDATED','MESSAGE_SWIPED','CHARACTER_MESSAGE_RENDERED','USER_MESSAGE_RENDERED','MESSAGE_DELETED'])listen(name,()=>{host.__JZY_SPACE_1__?.check();host.__JZY_ROUTE_HOME_BRIDGE_V9__?.refresh();});
  }
  function request(){if(disposed||timer)return;timer=host.setTimeout(flush,40);}
  function visit(doc,found){
    if(!doc?.documentElement||found.has(doc))return;found.add(doc);
    const registered=docs.get(doc);if(registered&&registered.element!==doc.documentElement){registered();docs.delete(doc);}
    if(!docs.has(doc)){
      const observer=new host.MutationObserver(records=>{host.__JZY_SPACE_1__?.check(true);
        for(const record of records){
          if(record.type==='attributes'){
            const root=ownRoot(record.target);if(root){normalize(record.target,record.oldValue);prepare(root);}
            continue;
          }
          for(const node of record.addedNodes){
            if(node.nodeType!==1)continue;
            if(node.matches('iframe')||node.querySelector('iframe'))needsDiscovery=true;
            if(node.matches(SELECTOR))pending.add(node);
            node.querySelectorAll(SELECTOR).forEach(root=>pending.add(root));
            const owner=ownRoot(node);if(owner){normalize(node);node.querySelectorAll('[class]').forEach(el=>normalize(el));pending.add(owner);}
          }
          for(const node of record.removedNodes)if(node.nodeType===1&&(node.matches('iframe')||node.querySelector('iframe')))needsDiscovery=true;
        }
        if(pending.size||needsDiscovery||needsScan)request();
      });
      observer.observe(doc,{subtree:true,childList:true,attributes:true,attributeFilter:['class','data-jzy32'],attributeOldValue:true});
      const load=e=>{if(e.target?.tagName==='IFRAME'){needsDiscovery=true;request();}};
      // Some early V37 exports dropped their document observers when switching songs.
      // Re-scan the existing bridge once playback starts; never create a player here.
      const playing=e=>{if(e.target===findBridge()?.bridge.player){needsScan=true;request();}};
      doc.addEventListener('load',load,true);doc.addEventListener('playing',playing,true);
      const clean=()=>{clean.media?.();observer.disconnect();doc.removeEventListener('load',load,true);doc.removeEventListener('playing',playing,true);};clean.element=doc.documentElement;docs.set(doc,clean);
    }
    const clean=docs.get(doc);if(!clean.media&&doc.defaultView?.__JZY_OPENING_V4__)clean.media=host.__JZY_SPACE_1__?.attachPreview(doc);doc.querySelectorAll(SELECTOR).forEach(prepare);
    doc.querySelectorAll('iframe').forEach(frame=>{try{visit(frame.contentDocument,found);}catch{}});
  }
  function discover(){subscribe();const found=new Set();visit(host.document,found);for(const [doc,clean]of docs)if(!found.has(doc)){clean();docs.delete(doc);}}
  function flush(){
    timer=0;if(disposed)return;
    if(needsDiscovery){needsDiscovery=false;discover();}
    for(const root of pending)prepare(root);pending.clear();
    if(needsScan){needsScan=false;const current=findBridge();if(current){try{current.bridge.scan();scanCount++;lastError='';}catch(e){lastError=String(e?.message||e);console.warn('[JZY inline compatibility]',e);}}}
  }
  function refresh(){host.__JZY_SPACE_1__?.check();host.__JZY_ROUTE_HOME_BRIDGE_V9__?.refresh();needsDiscovery=true;needsScan=true;request();}
  function refreshNow(root){if(disposed)return;if(root?.isConnected){normalize(root);root.querySelectorAll('[class]').forEach(el=>normalize(el));pending.add(root);}needsDiscovery=true;needsScan=true;host.clearTimeout(timer);timer=0;flush();}
  function cleanup(){disposed=true;host.clearTimeout(timer);host.clearTimeout(settleTimer);eventCleanup.forEach(fn=>fn());eventCleanup=[];host.removeEventListener('pageshow',refresh);host.document.removeEventListener('visibilitychange',visible);for(const clean of docs.values())clean();docs.clear();pending.clear();if(host[KEY]?.cleanup===cleanup)delete host[KEY];}
  const visible=()=>{if(!host.document.hidden)refresh();};
  host.addEventListener('pageshow',refresh);host.document.addEventListener('visibilitychange',visible);
  host[KEY]={refresh,refreshNow,cleanup,version:41,revision:REVISION,status:()=>{
    const found=findBridge();const roots=[...docs.keys()].flatMap(doc=>[...doc.querySelectorAll(SELECTOR)]);
    return {bridgeVersion:found?.version??null,bridgeRevision:found?.bridge.revision??null,revision:REVISION,documents:docs.size,roots:roots.length,scanCount,normalizations,lastError,chatEventsConnected:!!eventHost,bridge:found?.bridge.status?.(),details:roots.slice(0,8).map(root=>{
      const video=root.querySelector('[data-cover-video],[data-jzy-embedded-video]'),card=root.querySelector('[data-jzy-track]');
      return {connected:root.isConnected,controller:root.dataset.jzyController||null,coverState:root.dataset.coverState||null,coverObserver:root.dataset.coverObserver||null,coverOpen:!!root.querySelector('.j32-fold,.custom-j32-fold')?.open,phoneOpen:!!root.querySelector('.j32-phone-toggle,.custom-j32-phone-toggle')?.open,hasPoster:!!video?.poster,videoPaused:video?.paused??null,videoTime:video?.currentTime??null,decodedFrames:video?.getVideoPlaybackQuality?.().totalVideoFrames??null,nativeCover:root.hasAttribute('data-jzy-native-cover'),hasVideoSource:!!video?.hasAttribute('src'),videoReadyState:video?.readyState??null,videoError:video?.error?.message||null,trackTitle:card?.dataset.title||null,musicStatus:card?.querySelector('[data-track-status]')?.textContent||null,error:root.dataset.jzyBridgeError||null};
    })};
  }};
  window.addEventListener('pagehide',cleanup,{once:true});discover();flush();
})();
