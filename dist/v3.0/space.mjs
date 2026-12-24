var B={three:"three.mjs",selene:"selene.mjs",shanghai:"shanghai.mjs",prints:"prints.webp",visibility:"visibility.webp",finish:"finish.webp",atlas:"atlas.webp",city:"city.webp",smallatlas:"smallatlas.webp",smallfinish:"smallfinish.webp",smallprints:"smallprints.webp",smallvisibility:"smallvisibility.webp"};var ye=new Set("time date location weather outfit activity mood diary photo search want next xhs douyin fans thought music socialpic cover".split(" "));function oe(e,n=0){let l=String(e).match(/\\?<JZY_STATUS>[\s\S]*?\\?<\/JZY_STATUS>/gi)?.[n];if(!l)return;let a=Object.create(null);for(let[,o,r]of l.matchAll(/\[(\w+)\s*[丨|｜│]\s*([^\]]*)\]/g))ye.has(o)&&!(o in a)&&(a[o]=r.trim().slice(0,2500));return a}var ke=[{id:"shanghai",matches:e=>/^(?:中国)?上海市?(?:[·•/，,。>—-]|的)*(?:(?:姜?知宜的?|她的?|自己的?)?(?:家中|家里?|住处|公寓里?)|自家(?:公寓)?)(?:[·•/，,。>—-]|的)*(?:客厅|主卧室?|卧室|厨房|餐厅|衣帽间|书房|客卧|客房|浴室|卫浴间?|卫生间|阳台|玄关|起居室|书桌(?:旁|前)?|沙发(?:上|旁)?|梳妆台(?:前)?|室内)?$/.test((e||"").replace(/\s/g,""))}];function G(e){return ke.find(n=>n.matches(e?.location))}function ee(e){let n=e?.time?.match(/(?:^|\s)([01]?\d|2[0-3])[:：]([0-5]\d)/),l=n?Number(n[1])+n[2]/60:15.5,a=Number(e?.date?.match(/(?:\d{4}[年./-])?(\d{1,2})(?:月|[./-])/)?.[1])||4,o=["winter","spring","summer","autumn","winter"][Math.floor(a/3)]||"spring",r=(e?.weather||"").split(/转/).pop().replace(/[雨雪](?:刚?停|后|已停|过天晴)|无[雨雪]|不下[雨雪]/g,""),S=/雪/.test(r)?"snow":/雨/.test(r)?"rain":/阴|多云|雾/.test(r)?"cloud":"sun",s=e?.activity||"",x=/烹饪|洗碗|做饭|炒菜|厨房/.test(s)?"kitchen":/卧室|躺在床|睡觉/.test(s)?"bedroom":/化妆|穿搭|换衣|梳妆|香水/.test(s)?"vanity":/工作|电脑|书桌|写字|日记|看书/.test(s)?"desk":/行李|收拾箱/.test(s)?"case":/花|洋桔梗|玫瑰|茶几|沙发|咖啡|看剧/.test(s)?"salon":null;return{hour:l,night:l<6||l>=(o==="summer"?19:o==="winter"?17.5:18.5),sky:S,highlight:x,environment:{time:n?n[1].padStart(2,"0")+":"+n[2]:"15:30",weather:S==="sun"?"sunny":"cloudy",season:o}}}var ae=`:host{all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483645;color-scheme:light;--w:min(356px,100vw - 20px)}
*{box-sizing:border-box}
article,.chip{pointer-events:auto;position:absolute;bottom:max(72px,env(safe-area-inset-bottom));right:clamp(10px,3vw,32px);background:#fffaf0;color:#463123;border-radius:22px;box-shadow:0 12px 56px #301e1845,0 0 0 1px #b6846442;font:14px/1.6 system-ui,sans-serif}
article{--gold:#925b3e;--soft:#f0dfcb;--accent:#663e2e;--text:#fff7e7;display:flex;flex-direction:column;width:var(--w);max-height:calc(100% - 90px);overflow:hidden;overscroll-behavior:contain}
.night{background:#232435;color:#fff3d9;--gold:#eac69b;--soft:#35374f;--accent:#f6d3a4;--text:#302333}
button{font:inherit;color:inherit;border:0;background:none;min-height:44px;min-width:44px;cursor:pointer;touch-action:manipulation;padding:0 6px}
.chip{padding:0 16px}
header,.strip,.pager,nav{display:flex;align-items:center;justify-content:space-between;padding:0 11px;flex:none}
header strong{font:600 17px/46px "Songti SC",serif;cursor:move;flex:auto;touch-action:none;user-select:none;-webkit-user-select:none;padding-left:5px}
header button{font-size:13px;color:var(--gold)}
.strip{font-size:12px;padding:0 16px 8px;color:var(--gold);gap:5px}
.strip span{flex:none}.strip b{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
section{margin:0 8px;position:relative;height:clamp(155px,32vh,256px);border-radius:15px;background:radial-gradient(ellipse at top,#fff7e2,#dfc6a6);overflow:hidden;flex-shrink:.4}
.night section{background:radial-gradient(ellipse at top,#554459,#16182b)}
.stage{position:absolute;inset:1px 0 11px}
canvas{touch-action:none}
.tools{position:absolute;bottom:0;right:0;background:#2316108a;color:white;border-radius:16px 0 0 0}
section small{position:absolute;top:44%;width:100%;text-align:center;pointer-events:none}
nav{padding:5px;gap:1px;overflow:auto}
nav button{font-size:13px;padding:0 4px;white-space:nowrap;flex:auto;border-radius:13px}
button[aria-pressed=true]{background:var(--accent);color:var(--text)}
.page{overflow:auto;overscroll-behavior:contain;height:147px;min-height:80px;padding:0 16px 14px;overflow-wrap:anywhere}
.page small{display:block;color:var(--gold);margin:4px 0}
.page button{background:var(--soft);border-radius:10px;font-size:13px;padding:0 10px}
p{margin:0 0 7px;font-size:14px}
.pager{font-size:11px;padding:0;gap:5px}
[hidden]{display:none!important}
@media(max-height:545px){article{max-height:calc(100% - 12px);bottom:6px}section{height:38vh}header strong{line-height:44px}.strip{padding-bottom:2px}.page{min-height:54px}}

`;var F={salon:["\u6B64\u523B",["activity","\u6B63\u5728\u505A"],["mood","\u5FC3\u60C5"],["search","\u6700\u8FD1\u641C\u7D22"],["want","\u60F3\u8981"],["next","\u4E0B\u4E00\u6B65"]],vanity:["\u8863\u5E3D\u95F4",["outfit","\u4ECA\u65E5\u7A7F\u642D"]],desk:["\u65E5\u8BB0",["diary","\u79C1\u4EBA\u65E5\u8BB0"],["thought","\u5185\u5FC3\u72EC\u767D"]],case:["\u76F8\u518C",["photo","\u7167\u7247\u8BB0\u5F55"],["socialpic","\u793E\u4EA4\u5F71\u50CF"],["diary","\u5F53\u5929\u65E5\u8BB0"]],map:["\u8DB3\u8FF9",["location","\u751F\u6D3B\u5730\u56FE"],["activity","\u5F53\u65F6\u7684\u6D3B\u52A8"]],social:["\u793E\u4EA4",["xhs","\u5C0F\u7EA2\u4E66"],["douyin","\u6296\u97F3"],["fans","\u5173\u6CE8\u52A8\u6001"]]};function re(e,n,l,a){let{data:o,restore:r,browse:S}=n,s=e.document,x=s.createElement("div");x.dataset.jzyPocketWindow="";let h=x.attachShadow({mode:"open"});function t(c,A,I,L){let E=s.createElement(A);return I&&(E.textContent=I),L&&(E.className=L),c.append(E),E}function p(c,A,I,L){let E=t(c,"button",A,L);return E.type="button",E.onclick=I,E}t(h,"style",ae);let b=()=>x.remove();if(n.folded)return p(h,"\u2302  \u77E5\u5B9C",()=>r(),"chip"),s.body.append(x),{el:x,remove:b};let z=!!G(o)&&!n.textOnly,w=t(h,"article",null,l.night?"night":"");w.setAttribute("role","dialog"),w.setAttribute("aria-label","\u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4");let R=t(w,"header"),D=t(R,"strong","\u77E5\u5B9C  /  \u751F\u6D3B\u7A7A\u95F4");p(R,"\u6536\u8D77",()=>r({folded:!0,textOnly:!0})),p(R,"\u5173\u95ED",a,"close");let M;D.onpointerdown=c=>{if(c.button!==0)return;let A=w.getBoundingClientRect();M=[c.clientX-A.left,c.clientY-A.top],D.setPointerCapture(c.pointerId)},D.onpointermove=c=>{if(!M)return;let A=(I,L)=>Math.min(Math.max(0,I),Math.max(0,L));w.style.left="min("+A(c.clientX-M[0],e.innerWidth-w.offsetWidth)+"px, 100vw - var(--w))",w.style.top="min("+A(c.clientY-M[1],e.innerHeight-w.offsetHeight)+"px, max(0px, 100vh - "+w.offsetHeight+"px))"},D.onlostpointercapture=()=>{M=null};let q=t(w,"div",null,"strip");t(q,"span",[o.date,o.time].filter(Boolean).join("  \xB7  ")),t(q,"b",o.location||"\u6682\u65E0\u72B6\u6001");let y=t(w,"section");y.hidden=!z;let U=t(y,"div",null,"stage"),v=t(y,"small","\u6B63\u5728\u6253\u5F00\u516C\u5BD3 \u2026"),j=t(y,"div",null,"tools");p(j,"\u5168\u666F",()=>C.focus?.()),p(j,"\u2212",()=>C.zoom?.(1.2)),p(j,"\uFF0B",()=>C.zoom?.(.83));let Y=t(w,"nav"),m=t(w,"div",null,"page"),C={el:x,stage:U,remove:b,width:()=>U.clientWidth,height:()=>U.clientHeight,ready(){v.hidden=!0},pin(){},select(c){H({wardrobe:"vanity",library:"desk"}[c]||c)}},J={};for(let c of Object.keys(F))J[c]=p(Y,F[c][0],()=>H(c));function H(c,A,I=!1){if(!F[c]){C.focus?.(c);return}let L=c==="case"||c==="map",E=A||{data:o,index:n.index};I||(C.pending=c==="vanity"?"wardrobe":c==="social"?null:c==="map"?"globe":c,C.focus?.(C.pending));for(let[T,k]of Object.entries(J))k.setAttribute("aria-pressed",String(T===c));if(m.replaceChildren(),m.scrollTop=0,L){let k=function(K){let i=S(E.index,K,c);i?H(c,i,!0):T.querySelector("span").textContent=K<0?"\u5DF2\u5230\u6700\u65E9\u8BB0\u5F55":"\u5DF2\u5230\u672C\u6761\u8BB0\u5F55"},T=t(m,"div",null,"pager");p(T,"\u2039 \u524D\u4E00\u6761",()=>k(-1)),t(T,"span",[E.data.date,E.data.time].join(" ")),p(T,"\u540E\u4E00\u6761 \u203A",()=>k(1))}c==="salon"&&(o.weather&&t(m,"small",o.weather),n.textOnly&&t(m,"small","3D \u6682\u4E0D\u53EF\u7528\uFF0C\u663E\u793A\u6587\u5B57\u8BB0\u5F55"),o.location||t(m,"p","\u5F53\u524D\u804A\u5929\u8FD8\u6CA1\u6709\u751F\u6D3B\u8BB0\u5F55\u3002")),z&&c==="vanity"&&p(m,"\u770B\u68B3\u5986\u53F0  \u2197",()=>C.focus?.("vanity"));for(let[T,k]of F[c].slice(1))E.data[T]&&(t(m,"small",k),t(m,"p",E.data[T].replace(/[丨｜│|]/g,"  \xB7  ")));c==="map"&&E.data.diary&&t(m,"p",E.data.diary),c==="social"&&n.phone&&p(m,"\u67E5\u770B\u539F\u72B6\u6001\u680F\u52A8\u6001  \u2197",()=>{a(),n.phone()}),m.querySelector("p")||t(m,"p","\u6682\u65E0\u8BB0\u5F55")}return h.addEventListener("keydown",c=>{c.key==="Escape"&&a(),c.stopPropagation()}),s.body.append(x),H("salon",null,!0),z&&(C.pending=l.highlight),C}var se=`:host{all:initial;display:block;position:fixed;inset:0;z-index:2147483646;color-scheme:light;isolation:isolate}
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
`;var V={salon:["\u5BA2\u5385\u8336\u51E0","\u65E5\u5E38\u76F8\u9047\u4E0E\u6682\u4F4F",[2,3,4,9,11,17]],case:["\u65C5\u884C\u7BB1","\u5C71\u6D77\u4E4B\u95F4",[1,6,7]],vanity:["\u68B3\u5986\u53F0","\u5A5A\u793C\u4E0E\u7EA6\u4F1A",[5,8,10,12]],desk:["\u7559\u5B66\u7EAA\u5FF5\u518C","\u5341\u516B\u5C81 \xB7 \u58A8\u5C14\u672C",[13,14,15,16]]},te={desk:"\u79C1\u4EBA\u65E5\u8BB0",vanity:"\u4ECA\u65E5\u7A7F\u642D",case:"\u56DE\u5FC6\u76F8\u518C",salon:"\u6B64\u523B\u751F\u6D3B",map:"\u751F\u6D3B\u5730\u56FE",phone:"\u624B\u673A\u4E0E\u793E\u4EA4\u52A8\u6001"},Ee={desk:[["diary","\u65E5\u8BB0"],["thought","\u5185\u5FC3\u72EC\u767D"]],vanity:[["outfit","\u4ECA\u65E5\u7A7F\u642D"]],case:[["photo","\u6700\u8FD1\u4E00\u5F20"],["socialpic","\u5F71\u50CF\u624B\u8BB0"]],salon:[["activity","\u6B63\u5728\u505A"],["mood","\u5FC3\u60C5"],["search","\u6700\u8FD1\u641C\u7D22"],["want","\u73B0\u5728\u60F3\u8981"],["next","\u4E0B\u4E00\u6B65"]],map:[["location","\u5F53\u524D\u4F4D\u7F6E"],["weather","\u5929\u6C14"]]};function le(e,n,l,a){let{data:o,opening:r,phone:S}=n,s=e.document,x=s.createElement("div");x.dataset.jzySpace="1";let h=x.attachShadow({mode:"open"}),t=(i,u,f,g)=>{let d=s.createElement(u);return g&&(d.className=g),f!=null&&(d.textContent=f),i.append(d),d},p=(i,u,f,g)=>{let d=t(i,"button",u,g);return d.type="button",d.onclick=f,d};t(h,"style",se);let b=t(h,"main",null,l.night?"night":"");b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-label","\u59DC\u77E5\u5B9C\u7684\u516C\u5BD3");let z=t(b,"section"),w=t(z,"div",null,"city"),R=t(z,"header"),D=t(R,"div");t(D,"small",r?"SHANGHAI   /   ZHIYI\u2019S HOME":[o.date,o.time].join("  \xB7  ")),t(D,"h1",r?"\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4":o.location);let M=p(R,r?"\u5207\u6362 2D  \u2197":"\u5173\u95ED  \xD7",()=>{a(),r?.legacy()},"pill"),q=t(z,"div",null,"stage"),y=t(z,"footer"),U=t(z,"div","\u6B63\u5728\u5E03\u7F6E\u516C\u5BD3 \u2026","loading"),v=t(y,"div",null,"tools");if(p(v,"\u5168\u666F",()=>k()),p(v,"\u2212",()=>c.zoom?.(1.18)).ariaLabel="\u7F29\u5C0F",p(v,"+",()=>c.zoom?.(.845)).ariaLabel="\u653E\u5927",r){let i=t(y,"select",null,"climate");i.setAttribute("aria-label","\u73AF\u5883\u9884\u89C8");for(let[u,f]of[["\u6674\u65E5","15:30"],["\u9EC4\u660F","17:25"],["\u9634\u5929","10:45"],["\u591C\u666F","20:00"],["\u96E8\u591C","21:42"],["\u843D\u96EA","08:25"]])t(i,"option",u).value=f;i.disabled=!0,i.onchange=async()=>{i.disabled=!0,await c.changeSky?.({time:i.value,weather:i.selectedOptions[0].textContent}),i.disabled=!1}}t(y,"span","\u62D6\u52A8\u65CB\u8F6C  \xB7  \u634F\u5408\u7F29\u653E  \xB7  \u70B9\u9009\u7269\u54C1","tip");let j=t(b,"aside"),Y=t(j,"div",null,"top"),m=t(j,"div",null,"body"),C=t(j,"div",null,"settings"),J={kitchen:"\u9910\u53A8",bedroom:"\u4E3B\u5367",wardrobe:"\u8863\u5E3D\u95F4",guest:"\u5BA2\u5367",library:"\u4E66\u623F",bath:"\u6D74\u5BA4",terrace:"\u9633\u53F0"},H={};for(let[i,[u]]of Object.entries(V)){let f=r?u:te[i],g=p(q,"",()=>k(i),"pin");g.hidden=!0,g.setAttribute("aria-label",f),t(g,"span",f),H[i]=g}let c={stage:q,width:()=>q.clientWidth,height:()=>q.clientHeight,sky(i,u){b.classList.toggle("night",i.night),w.className="city "+i.sky+(i.hour>16&&!i.night?" dusk":""),w.style.backgroundImage="url("+u+")"},ready:()=>{U.hidden=!0;let i=y.querySelector("select");i&&(i.disabled=!1)},select:k,pin(i,u,f,g){let d=H[i];d&&(d.hidden=!g||u<0||u>1||f<0||f>1,d.style.left=u*100+"%",d.style.top=f*100+"%")}},A,I,L=!1;function E(i,u){t(Y,"div",i,"eyebrow");let f=t(Y,"div",null,"lineTitle");t(f,"h2",u)}function T(i,u,f,g){let d=p(m,"",g,"line");return t(d,"b",String(i).padStart(2,"0")),t(d,"strong",u),f&&t(d,"em",f),t(d,"i","\u203A"),d}function k(i,u){if(i==="phone"){a(),S();return}(i!==A||!i)&&c.focus?.(i==="map"?null:i),c.pending=i==="map"?null:i,A=i,I=u;for(let[f,g]of Object.entries(H))g.classList.toggle("active",f===(i||l.highlight));if(Y.replaceChildren(),m.replaceChildren(),m.scrollTop=0,!i||J[i]){E(r?"THE PROLOGUE   /   17":"DAILY JOURNAL",r?"\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F":"\u77E5\u5B9C\u7684\u751F\u6D3B");let f=t(m,"div",null,"tour");for(let[d,P]of Object.entries(J))p(f,i===d?"\u2039  \u8FD4\u56DE\u5168\u666F":P+"  \u2197",()=>k(i===d?null:d)).setAttribute("aria-pressed",String(i===d));i==="wardrobe"&&T("\xB7",r?"\u68B3\u5986\u53F0 \xB7 \u5A5A\u793C\u4E0E\u7EA6\u4F1A":"\u4ECA\u65E5\u7A7F\u642D","",()=>k("vanity")),r||(t(m,"div",o.weather,"label"),t(m,"p",o.activity,"desc")),(r?Object.keys(V):["salon","desk","vanity","map","case","phone"]).forEach((d,P)=>T(P+1,r?V[d][0]:te[d],r?V[d][1]:d===l.highlight?"\u6B64\u523B":"",()=>k(d)))}else if(p(Y,u?"\u2039  "+V[i][0]:"\u2039  \u516C\u5BD3\u5168\u666F",()=>u?k(i):k(),"back"),r){let[f,g,d]=V[i];if(u)t(m,"div","No. "+String(u.no).padStart(2,"0")+"   /   "+f,"label"),t(m,"h3",u.title),t(m,"p",u.description,"desc"),p(m,"\u786E\u8BA4\u8FDB\u5165  \xB7  "+u.title+"   \u2192",()=>{L||!n.valid()||(a(),r.enter(u.id))},"confirm");else{t(m,"h3",g);for(let P of d){let Q=r.routes.find(ve=>Number(ve.no)===P);T(P,Q.title,"",()=>k(i,Q))}}}else{t(m,"h3",te[i]);for(let[f,g]of Ee[i])t(m,"div",g,"label"),t(m,"p",o[f]?.replace(/[丨｜│|]/g,"  \xB7  ")||"\u6682\u65E0\u8BB0\u5F55","desc");if(i==="map"){let f=t(m,"div",null,"plan");for(let g of["salon","vanity","desk","case"])p(f,V[g][0],()=>k(g)).classList.toggle("here",l.highlight===g);t(m,"p","\u70B9\u9009\u516C\u5BD3\u91CC\u7684\u7269\u54C1\uFF0C\u67E5\u770B\u5BF9\u5E94\u8BB0\u5F55\u3002","label")}}if(r){C.replaceChildren();for(let[f,g,d]of[["\u624B\u52A8 18 \u5C81",r.manual,r.toggleAge],["\u53E0\u52A0\u65C5\u884C\u7EBF",r.travel,r.toggleTravel]]){let P=p(C,f+(g()?" \xB7 \u5F00":" \xB7 \u5173"),async()=>{if(!(L||!n.valid())){L=!0,P.disabled=!0;try{await d()}finally{L=!1,x.isConnected&&k(A,I)}}});P.setAttribute("aria-pressed",String(g()))}}}C.hidden=!r,k(),s.body.append(x);let K=s.activeElement;return M.focus({preventScroll:!0}),h.addEventListener("keydown",i=>{if(i.key==="Escape"&&(i.preventDefault(),a()),i.key==="Tab"){let u=[...h.querySelectorAll("button")].filter(f=>!f.hidden&&!f.disabled);i.shiftKey&&h.activeElement===u[0]?(i.preventDefault(),u[u.length-1]?.focus()):!i.shiftKey&&h.activeElement===u[u.length-1]&&(i.preventDefault(),u[0].focus())}i.stopPropagation()}),c.remove=()=>{x.remove(),K?.isConnected&&K.focus?.({preventScroll:!0})},c.el=x,c}var ce=B,Z=new Map,X=e=>new URL(ce[e],import.meta.url).href;function ne(e){return import(X(e))}function pe(e){let n,l=Promise.resolve();function a(s){if(!s)return;let x=s.canvas;s.diagnostics.contextLost||(l=new Promise(h=>{let t=()=>{e.clearTimeout(p),x.removeEventListener("webglcontextlost",t),h()},p=e.setTimeout(t,250);x.addEventListener("webglcontextlost",t,{once:!0})})),s.dispose()}function o(){let s=n;if(s){n=null,s.abort.abort(),e.clearTimeout(s.timeout),s.images?.forEach(x=>x.removeAttribute("src"));try{a(s.engine)}catch(x){console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u91CA\u653E\u6E32\u67D3\u5668\u5931\u8D25",x)}finally{s.view?.remove(),s.options.done?.()}}}function r(){n&&(!n.options.valid()||!n.view?.el.isConnected)&&o()}async function S(s){o();let x=s.opening?"shanghai":G(s.data)?.id;if(!x&&!s.mini||!s.valid()){s.done?.();return}let h=n={options:s,abort:new e.AbortController},{signal:t}=h.abort,p=b=>{n===h&&(console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u5DF2\u56DE\u5230\u4E8C\u7EF4\u89C6\u56FE",b),o(),s.fallback?.())};try{let b=ee(s.data),z=h.view=(s.makeView||le)(e,s,b,o);if(!x||s.textOnly)return;let w=s.mini||e.innerWidth<=540||e.matchMedia("(pointer: coarse)").matches;z.sky?.(b,X("city")),h.timeout=e.setTimeout(()=>p(Error("\u52A0\u8F7D\u8D85\u65F6")),18e3);let[R,{SeleneEngine:D},{furnish:M}]=await Promise.all([ne("three"),ne("selene"),ne(x)]);if(t.aborted||(r(),t.aborted))return;let q={};if(h.images=["atlas","finish","visibility","prints"].map(v=>{let j=q[v]=new Image;return j.crossOrigin="anonymous",j.src=X(w?"small"+v:v),j}),await Promise.all([l,...h.images.map(v=>v.decode())]),r(),t.aborted)return;let y=h.engine=new D({THREE:R,container:z.stage,quality:w?"low":"auto",createRenderer:()=>{let v=new R.WebGLRenderer({canvas:e.document.createElement("canvas"),alpha:!0,antialias:!0,powerPreference:"low-power"});return v.shadowMap.enabled=!0,v.shadowMap.type=R.PCFSoftShadowMap,v}});y.on("error",p),y.on("contextlost",p),y.on("select",({id:v})=>{v&&z.select(v)}),z.zoom=v=>y.zoom(v);let U=()=>e.document.hidden?y.pause():y.resume();if(e.document!==document&&e.document.addEventListener("visibilitychange",U,{signal:t}),e.document.hidden&&y.pause(),await M(y,b,q,z),t.aborted)return;e.clearTimeout(h.timeout),s.opening&&(z.changeSky=async v=>{if(!(t.aborted||h.changing)){h.changing=!0;try{let j=ee(v);await M(y,j,q,z),t.aborted||z.sky(j,X("city"))}catch(j){p(j)}finally{h.changing=!1}}})}catch(b){p(b)}}return{open:S,close:o,check:r,closeFor:s=>{n?.options.anchor===s&&o()},diagnostics:()=>({loaded:[...Z.keys()],open:!!n,engine:n?.engine?.diagnostics})}}var _=window;try{for(;_.parent!==_;)_.parent.document,_=_.parent}catch{}var $="__JZY_SPACE_1__";_[$]?.dispose();var W=pe(_),N=()=>_.SillyTavern?.getContext?.();function ie(e){let n=N(),l=n?.characterId,a=n?.chatId,o=n?.chat?.[0];return()=>{let r=N();return e.isConnected&&!!e.ownerDocument.defaultView&&l===r?.characterId&&a===r?.chatId&&o===r?.chat?.[0]}}var xe=(e,n=0)=>{let l=oe(e,n),a=N()?.name1;if(l&&a)for(let o in l)l[o]=l[o].split("{{user}}").join(a);return l};function de(e){let n=e;for(;n;){let a=n.closest("[mesid]");if(a){let o=N()?.chat?.[Number(a.getAttribute("mesid"))]?.mes,r=[...a.querySelectorAll("[data-jzy32],[data-jzy-pocket]")].indexOf(e),S=xe(o,Math.max(0,r));if(S)return{data:S,index:Number(a.getAttribute("mesid"))};break}try{n=n.ownerDocument.defaultView.frameElement}catch{break}}let l={};for(let a of e.querySelectorAll("[data-life]"))l[a.dataset.life]=a.textContent.trim().slice(0,2500);return{data:l,index:-1}}function ue(e){let n=e.querySelector("details");if(!n||!e.isConnected)return;n.open=!0;let l=n.querySelector("details");l&&(l.open=!0),e.querySelector('[data-page="social"]')?.click(),n.scrollIntoView({block:"nearest"})}function fe(){let e=N();return e&&!e.groupId&&e.name2==="\u59DC\u77E5\u5B9C"}function me(e){let n=N()?.chat?.[e];if(!n||n.is_user||n.is_system)return;let l=xe(n.mes);if(l?.location||l?.time)return{index:e,data:l}}function he(e,n,l){let a=ie(e),{data:o,index:r}=n,S=N()?.chat?.[r]?.mes,s={anchor:e,data:o,index:r,phone:l,mini:!0,makeView:re,valid:()=>a()&&S===N()?.chat?.[r]?.mes,browse(x,h,t){if(s.valid())for(let p=x+h;p>=0&&p<=r;p+=h){let b=p===r?n:me(p);if(b&&(t==="case"?b.data.photo||b.data.diary:b.data.location))return b}},restore(x){s.valid()&&W.open({...s,...x})},fallback(){s.restore({textOnly:!0,fallback:null})}};W.open(s)}var O;function ge(){if(W.check(),!fe()){O?.remove();return}if(O?.isConnected)return;let e=_.document,n=e.getElementById("extensionsMenu");if(!n)return;O=e.createElement("div"),O.dataset.jzyLauncher="",O.className="list-group-item flex-container flexGap5 interactable",O.tabIndex=0,O.setAttribute("role","button");let l=e.createElement("i");l.className="fa-solid fa-house-chimney",O.append(l,e.createTextNode(" \u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4")),O.onclick=()=>{if(!fe())return;let a;for(let o=(N().chat?.length||0)-1;o>=0&&!a;o--)a=me(o);if(!a&&N().chat?.[0]?.mes?.trim()==="\u300A\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4\u300B"){let o=e.querySelector('#chat [mesid="0"]'),r=o?.querySelector("button[data-apartment]");for(let S of o?.querySelectorAll("iframe")||[])try{r=r||S.contentDocument?.querySelector("button[data-apartment]")}catch{}if(r){r.click();return}}he(O,a||{index:-1,data:{}})},O.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),O.click())},n.append(O)}function je(e){let n=e.querySelector("details"),l=e.hasAttribute("data-jzy-pocket"),a=e.querySelector("[data-jzy-launch]");if(a||(a=e.ownerDocument.createElement("button"),a.type="button",a.dataset.jzyLaunch="",a.style.cssText="display:block;min-height:44px;border:1px solid #b5846236;background:#b5846217;color:inherit;font:inherit;font-size:13px;border-radius:18px;cursor:pointer;padding:0 14px;margin:4px auto;flex:none",a.textContent=l?"\u751F\u6D3B\u7A7A\u95F4 \u2197":"\u2302  \u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4  \u2197",l?e.querySelector("[data-jzy-strip]").append(a):e.prepend(a)),a.onclick=()=>he(e,de(e),l?null:()=>ue(e)),l||!n)return;let o=e.querySelector("[data-jzy-room]"),r=e.querySelector("[data-scene-location]")?.textContent;if(!G({location:r})){o?.remove();return}o||(o=e.ownerDocument.createElement("button"),o.type="button",o.dataset.jzyRoom="",o.textContent="\u2302   \u4E0A\u6D77\u516C\u5BD3   \xB7   3D \u751F\u6D3B\u7A7A\u95F4   \u2197",o.style.cssText="display:block;width:94%;margin:8px auto;padding:10px 6px;color:inherit;background:#bb92771c;border:1px solid #ac806b47;border-radius:14px;font:inherit;font-size:13px;cursor:pointer",n.querySelector("summary").after(o)),o.onclick=()=>{let{data:S}=de(e);if(!G(S))return;let s=ie(e);W.open({anchor:e,data:S,valid:()=>s()&&e.contains(o),phone(){s()&&ue(e)},fallback(){n.open=!0,o.textContent="3D \u6682\u4E0D\u53EF\u7528 \xB7 \u70B9\u6B64\u91CD\u8BD5"}})}}var be=_[$]={...W,check:ge,bind:je,opening(e,n){let l=ie(e);return W.open({anchor:e,opening:n,valid:()=>l()&&n.valid(),fallback:n.fallback,done:n.done})},dispose(){O?.remove(),W.close(),_[$]===be&&delete _[$]}};ge();window.addEventListener("pagehide",()=>be.dispose(),{once:!0});

// Matching inline adapter: one global instance, no per-message runtime.
(() => {
  'use strict';
  let host=window;
  try {for(let n=0;n<12;n++){const p=host.parent;if(!p||p===host)break;const next=p.document.defaultView||p;if(next===host)break;host=next;}}catch{}
  const KEY='__JZY_INLINE_COMPAT_V41__';
  const REVISION='41-room-1';
  try{host[KEY]?.cleanup?.();}catch{}
  const docs=new Map(),pending=new Set(),seen=new WeakMap();
  const SELECTOR='[data-jzy32],[data-jzy-pocket]';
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
    if(root.hasAttribute('data-jzy-pocket')){host.__JZY_SPACE_1__?.bind(root);return;}const signature=[root.ownerDocument,...root.querySelectorAll('[data-cover-video],[data-jzy-track],[data-track-play],[data-track-progress],summary,[data-page],[data-panel]')];
    const old=seen.get(root);
    if(!old||old.length!==signature.length||signature.some((node,i)=>node!==old[i])){
      host.__JZY_SPACE_1__?.bind(root);seen.set(root,signature);normalize(root);root.querySelectorAll('[class]').forEach(el=>normalize(el));needsScan=true;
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
    for(const name of ['MESSAGE_RECEIVED','MESSAGE_UPDATED','MESSAGE_SWIPED','CHARACTER_MESSAGE_RENDERED','USER_MESSAGE_RENDERED','MESSAGE_DELETED'])listen(name,refresh);
  }
  function request(){if(disposed||timer)return;timer=host.setTimeout(flush,40);}
  function visit(doc,found){
    if(!doc?.documentElement||found.has(doc))return;found.add(doc);
    const registered=docs.get(doc);if(registered&&registered.element!==doc.documentElement){registered();docs.delete(doc);}
    if(!docs.has(doc)){
      const observer=new host.MutationObserver(records=>{host.__JZY_SPACE_1__?.check();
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
      const clean=()=>{observer.disconnect();doc.removeEventListener('load',load,true);doc.removeEventListener('playing',playing,true);};clean.element=doc.documentElement;docs.set(doc,clean);
    }
    doc.querySelectorAll(SELECTOR).forEach(prepare);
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
