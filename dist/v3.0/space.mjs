var Y={three:"three.mjs",selene:"selene.mjs",shanghai:"shanghai.mjs",keepsakes:"keepsakes.mjs",prints:"prints.webp",visibility:"visibility.webp",finish:"finish.webp",atlas:"atlas.webp",city:"city.webp",smallatlas:"smallatlas.webp",smallfinish:"smallfinish.webp",smallprints:"smallprints.webp",smallvisibility:"smallvisibility.webp"};var Me=new Set("time date location weather outfit activity mood diary photo search want next xhs douyin fans thought music socialpic cover".split(" "));function de(e,t=0){let r=String(e).match(/\\?<JZY_STATUS>[\s\S]*?\\?<\/JZY_STATUS>/gi)?.[t];if(!r)return;let l=Object.create(null);for(let[,s,i]of r.matchAll(/\[(\w+)\s*[丨|｜│]\s*([^\]]*)\]/g))Me.has(s)&&!(s in l)&&(l[s]=i.trim().slice(0,2500));return l}var _e=[{id:"shanghai",matches:e=>/^(?:中国)?上海市?(?:[·•/，,。>—-]|的)*(?:(?:姜?知宜的?|她的?|自己的?)?(?:家中|家里?|住处|公寓里?)|自家(?:公寓)?)(?:[·•/，,。>—-]|的)*(?:客厅|主卧室?|卧室|厨房|餐厅|衣帽间|书房|客卧|客房|浴室|卫浴间?|卫生间|阳台|玄关|起居室|书桌(?:旁|前)?|沙发(?:上|旁)?|梳妆台(?:前)?|室内)?$/.test((e||"").replace(/\s/g,""))}];function F(e){return _e.find(t=>t.matches(e?.location))}function Q(e){let t=e?.time?.match(/(?:^|\s)([01]?\d|2[0-3])[:：]([0-5]\d)/),r=t?Number(t[1])+t[2]/60:15.5,l=Number(e?.date?.match(/(?:\d{4}[年./-])?(\d{1,2})(?:月|[./-])/)?.[1])||4,s=["winter","spring","summer","autumn","winter"][Math.floor(l/3)]||"spring",i=(e?.weather||"").split(/转/).pop().replace(/[雨雪](?:刚?停|后|已停|过天晴)|无[雨雪]|不下[雨雪]/g,""),A=/雪/.test(i)?"snow":/雨/.test(i)?"rain":/阴|多云|雾/.test(i)?"cloud":"sun",o=e?.activity||"",u=/烹饪|洗碗|做饭|炒菜|厨房/.test(o)?"kitchen":/卧室|躺在床|睡觉/.test(o)?"bedroom":/化妆|穿搭|换衣|梳妆|香水/.test(o)?"vanity":/工作|电脑|书桌|写字|日记|看书/.test(o)?"desk":/行李|收拾箱/.test(o)?"case":/花|洋桔梗|玫瑰|茶几|沙发|咖啡|看剧/.test(o)?"salon":null;return{hour:r,night:r<6||r>=(s==="summer"?19:s==="winter"?17.5:18.5),sky:A,highlight:u,environment:{time:t?t[1].padStart(2,"0")+":"+t[2]:"15:30",weather:A==="sun"?"sunny":"cloudy",season:s}}}function ue(e){let t=e.defaultView?.__JZY_OPENING_V4__;if(!t?.refreshMedia)return;let r=e.getElementById("jzyBook"),l=r?.querySelector("[data-preview-video]"),s=r?.closest(".jzy-opening");if(!s||!l||!s.querySelector("[data-apartment]"))return;let i=r.querySelector("[data-media-start]"),A=r.querySelector("[data-media-status]"),o=e.defaultView,u=[],d,n,c=(q,T,V)=>{q.addEventListener(T,V),u.push(()=>q.removeEventListener(T,V))},b=()=>r.open&&!r.hidden&&!e.hidden&&!s.dataset.apartment&&l.isConnected&&!l.hidden,x=()=>o.clearTimeout(d),R=()=>{if(o.cancelAnimationFrame(n),!r.open||r.hidden||s.dataset.apartment){x();return}n=o.requestAnimationFrame(()=>t.refreshMedia())},S=()=>{x(),!(!b()||!l.hasAttribute("src"))&&(d=o.setTimeout(()=>{!b()||!l.paused&&l.readyState>=3||(s.dataset.previewState="blocked",i.hidden=!1,A.hidden=!1,A.textContent="\u52A0\u8F7D\u8F83\u6162\uFF0C\u70B9\u64AD\u653E\u91CD\u8BD5")},5500))};return l.preload="metadata",l.setAttribute("playsinline",""),c(r,"toggle",R),c(l,"loadstart",S),c(l,"waiting",S),c(l,"playing",x),c(l,"error",x),c(l,"emptied",x),c(i,"click",S),r.open&&R(),()=>{x(),o.cancelAnimationFrame(n),u.forEach(q=>q())}}var ie=`:host{all:initial;display:block;color-scheme:light}
*{box-sizing:border-box}
article{font:14px/1.6 system-ui,-apple-system,sans-serif;--sub:#885437;--tint:#f5e8d8;background:#fffbf4;color:#4c382e;overflow:hidden;border-radius:20px;box-shadow:0 6px 20px #68361f0d,0 0 0 1px #65351e1a;overflow-wrap:anywhere}
.night{--sub:#81516a;--tint:#f3e6e8}
header{position:relative;isolation:isolate;padding:14px 19px 13px;min-height:113px;color:#fff9ef;background:linear-gradient(120deg,#35344f,#645673 65%,#dca287)}
header:before,header:after{content:"";position:absolute;inset:0;z-index:-1}
.bund header:before{background:url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzOTAgMTMwIj4KPGRlZnM+CiA8bGluZWFyR3JhZGllbnQgaWQ9InNreSIgeDI9IjAiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjMjYyNTNmIi8+PHN0b3Agb2Zmc2V0PSIuNDciIHN0b3AtY29sb3I9IiM1ZTU2N2EiLz48c3RvcCBvZmZzZXQ9Ii44NCIgc3RvcC1jb2xvcj0iI2RhOGY4MyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzQxMzk1MiIvPjwvbGluZWFyR3JhZGllbnQ+CiA8bGluZWFyR3JhZGllbnQgaWQ9Imdsb3ciIHgyPSIwIiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmYzk5MSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VkOTk5MSIgc3RvcC1vcGFjaXR5PSIuMSIvPjwvbGluZWFyR3JhZGllbnQ+CiA8cmFkaWFsR3JhZGllbnQgaWQ9Im1pc3QiPjxzdG9wIHN0b3AtY29sb3I9IiNmZmQ1YTkiIHN0b3Atb3BhY2l0eT0iLjU4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZmZiZTk5IiBzdG9wLW9wYWNpdHk9IjAiLz48L3JhZGlhbEdyYWRpZW50PgogPHBhdHRlcm4gaWQ9IndpbmRvd3MiIHdpZHRoPSIxNyIgaGVpZ2h0PSIxMyIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggc3Ryb2tlPSIjZmZkZGFhIiBkPSJNMiAzaDJtNiA1aDJtLTcgM2gybTgtOGgxIi8+PC9wYXR0ZXJuPgogPHBhdGggaWQ9ImNpdHkiIGQ9Ik0xMTAgMTExVjg3aDlWNjhoMTF2MTVoMTJ2MTBoOFY3NWgxOHYxOGgxMFY3MmgxM3YxOGg2Vjc2aDExdjloN1Y2NmgxNXYzMmg5Vjg2aDE1Vjc1aDh2MTZoOVY3M2gxMnYxOGgzVjgwaDE2djE1aDlWODBoMTFWNjVoMTJ2MTVoNVY3MGg5djI1aDlWODVoMTBWNjVoOHYxOGg2VjY5aDEydjQyWiIvPgo8L2RlZnM+CjxwYXRoIGZpbGw9InVybCgjc2t5KSIgZD0iTTAgMGgzOTB2MTMwSDB6Ii8+CjxlbGxpcHNlIGN4PSIyODAiIGN5PSI5OCIgcng9IjEwNSIgcnk9IjYzIiBmaWxsPSJ1cmwoI21pc3QpIi8+CjxnIGZpbGw9IiNmZmU1YmMiPjxjaXJjbGUgY3g9IjIyMiIgY3k9IjI3IiByPSIxIi8+PGNpcmNsZSBjeD0iMTk0IiBjeT0iNDkiIHI9Ii44Ii8+PGNpcmNsZSBjeD0iMjUyIiBjeT0iMTYiIHI9Ii42Ii8+PGNpcmNsZSBjeD0iMzEwIiBjeT0iMjkiIHI9IjEiLz48Y2lyY2xlIGN4PSIyNjQiIGN5PSI0MSIgcj0iLjkiLz48Y2lyY2xlIGN4PSIyODAiIGN5PSIxMiIgcj0iLjYiLz48Y2lyY2xlIGN4PSIxNTAiIGN5PSIzMCIgcj0iLjgiLz48Y2lyY2xlIGN4PSIzMzciIGN5PSIxNyIgcj0iLjciLz48cGF0aCBkPSJNMjcwIDI2bDEgMyAzIDEtMyAuNy0xIDMtLjctMy0zLS43IDMtMXpNMTc2IDEybC44IDMgMyAuNy0zIC44LS44IDMtLjctMy0zLS44IDMtLjd6Ii8+PC9nPgo8ZyBmaWxsPSIjZmZkZGJkIiBvcGFjaXR5PSIuMjEiPjxwYXRoIGQ9Ik0yNDQgNTRsNDQtMyAzOCAxLTQ0IDJabS05MyAxMSA3MC00IDI2IDEtMjUgMlptMTQzLTIzIDY2LTMgMzAgMi02NiAyeiIvPjwvZz4KPHVzZSBocmVmPSIjY2l0eSIgZmlsbD0iIzU1NDM2MSIgb3BhY2l0eT0iLjQ1Ii8+CjxwYXRoIGZpbGw9IiMzMDMwNGUiIGQ9Ik0xNzUgMTA4Vjg1aDEzVjc0aDh2MTdoMTJ2LTdoMTF2OWg1VjgwaDd2MTloMTZWODdoOHY4aDhWODFoNXYxNWg1Vjg2aDEzdi05aDZ2LTloM3YtNWgzdi05aDJ2OWgzdjVoM3Y5aDN2OWg0VjU2aDEybC0yIDQ4aC0ybDEtNDRoLTd2NDJoMTNxMC00MCA1LTU1bDEwLTNxLTQgMjggMSA1M2g2Vjc1aDEydjIwaDRWODVoOXYxMGg1Vjc2aDEydjMyeiIvPgo8dXNlIGhyZWY9IiNjaXR5IiBmaWxsPSJ1cmwoI3dpbmRvd3MpIiBvcGFjaXR5PSIuNzUiLz4KPGcgc3Ryb2tlPSIjNDUzNDRmIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0yNDEgMTAzVjQ0bS0xMSA2MCAxMS0yNCAxMCAyNG0tMTMtMTlWNThtNiAyN1Y1OCIvPjxwYXRoIHN0cm9rZS13aWR0aD0iMSIgZD0iTTI0MSA1MVYyNSIvPjwvZz4KPGcgZmlsbD0iIzU1Mzg0ZCIgc3Ryb2tlPSIjZmZhY2EyIiBzdHJva2Utd2lkdGg9Ii45Ij48Y2lyY2xlIGN4PSIyNDEiIGN5PSI4MSIgcj0iOCIvPjxjaXJjbGUgY3g9IjI0MSIgY3k9IjU3IiByPSI1Ii8+PGNpcmNsZSBjeD0iMjQxIiBjeT0iNDIiIHI9IjIiLz48L2c+CjxnIHN0cm9rZT0iI2ZmZDE5OSIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTIzNCA4MGgxNG0tMTMgM2gxMm0tMTAtMjZoOG0tNC0yM3YtNk0zMzMgNDlsOC0zbS05IDcgOC0zbS00MCAxM3YtOG0tNCAxOGg4bS0xMCA0aDEwbS03IDRoMTAiLz48cGF0aCBvcGFjaXR5PSIuOCIgZD0iTTE5MCAxMDNoMjAwbS0xOTEtMmgxMm05IDBoMjVtMTQgMGgzbTEyIDBoNDRtNyAwaDEzbTUgMGg4bTUgMGgzNCIvPjwvZz4KPHBhdGggZmlsbD0iIzNjMzk1NyIgZD0iTTAgMTA1aDM5MHYyNUgweiIvPgo8cGF0aCBmaWxsPSJ1cmwoI2dsb3cpIiBvcGFjaXR5PSIuNzYiIGQ9Ik0yMzcgMTA2aDEwbC01IDIzem05MyAwaDE3bC04IDE5em0tMzcgMGgxMWwtNSAxNXptLTg1IDBoOWwtNiAxNnptNjQgMGgxMWwtOSAxMHoiLz4KPHBhdGggc3Ryb2tlPSIjZmZjYjk3IiBvcGFjaXR5PSIuNjgiIHN0cm9rZS13aWR0aD0iLjciIGQ9Ik0xOTAgMTA4aDIxbTE2IDBoMzRtMjggMGg4bTQgMWgzOW0tMTA4IDNoMThtMTUgMGgxMW0xOCAxaDE1bTIxIDBoMjJtLTE0NCA0aDEzbTE1IDFoMTFtNTEgMGgxMG0yNS0xaDE1bTE5LTNoMTNtLTQ1IDdoNm0tMTAwIDJoOCIvPgo8cGF0aCBmaWxsPSIjMmQyYTQ2IiBkPSJNMCAxMTZsMTI4LTcgODMgMjFIMHptMzkwLTEwLTMxIDEwLTUzIDE0aDg0eiIvPgo8L3N2Zz4K') center right/cover no-repeat}
header:after{background:linear-gradient(90deg,#222338ed,#28223a91 36%,transparent 69%),linear-gradient(0deg,#231e384d,transparent 52%)}
.day header{background:#886647}
.day header:before{filter:sepia(.8) brightness(1.64)}
.day header:after{background:linear-gradient(90deg,#523321e8,#70432487 45%,#ac6c3d0d)}
header small{font:500 11px/1.3 system-ui;letter-spacing:.12em;color:#ffe2c6}
strong{display:block;font:normal 36px/1.13 Georgia,serif;letter-spacing:.02em;margin:3px 0}
.where{font-size:14px;font-weight:500;text-shadow:0 1px 4px #221b30;letter-spacing:.04em}
button{border:0;background:none;padding:0;color:inherit;cursor:pointer;font:inherit;touch-action:manipulation}
button:focus-visible{outline:2px solid var(--sub);outline-offset:-3px}
.weather{display:flex;align-items:center;gap:8px;justify-content:space-between;width:100%;min-height:44px;padding:9px 16px;font-size:13px;text-align:left}
.weather b{color:var(--sub);font-size:12px;white-space:nowrap;font-weight:500}
.weather b:after{content:"";display:inline-block;width:6px;height:6px;transform:rotate(45deg);border:solid currentColor;border-width:0 1px 1px 0;margin:0 2px 3px 9px}
.weather[aria-expanded=true] b:after{transform:rotate(225deg);margin-bottom:0}
nav{display:flex;gap:3px;margin:0 10px;padding:4px;background:#f2eae3;border-radius:15px}
nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1;font-size:12px;min-height:49px;gap:2px;color:#735c53;border-radius:12px}
nav button[aria-pressed=true]{background:#fffdf9;color:var(--sub);box-shadow:0 2px 6px #6c44301c;font-weight:600}
svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linejoin:round;stroke-linecap:round}
.body{max-height:285px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:14px 18px 18px}
.entry+.entry{margin-top:13px;border-top:1px dashed #b796813d;padding-top:11px}
h4{display:flex;align-items:center;gap:8px;font:600 12px/1.6 system-ui;letter-spacing:.13em;color:var(--sub);margin:0 0 5px}
h4:before{content:"";width:6px;height:6px;transform:rotate(45deg);background:currentColor;opacity:.64}
p{font:14px/1.76 system-ui,sans-serif;margin:0;white-space:pre-line}
.body small{color:#816b60}
.p2 p{font:15px/26px "Songti SC","Noto Serif CJK SC",serif;background:repeating-linear-gradient(transparent 0 25px,#9d6d5720 25px 26px)}
.p2 .entry+.entry{background:var(--tint);border:0;border-radius:12px;padding:10px 13px}
.p2 .entry+.entry p{background:none}
.tags{display:flex;flex-wrap:wrap;gap:6px}
.tags span{padding:5px 11px;background:var(--tint);border-radius:14px}
[hidden]{display:none!important}
`;var fe=[["\u6B64\u523B","activity","mood"],["\u8863\u6A71","outfit"],["\u65E5\u8BB0","diary","thought"],["\u8BA1\u5212","search","want","next"],["\u52A8\u6001","photo","xhs","douyin","fans","socialpic","music"]],Te={activity:"\u6B63\u5728\u505A",mood:"\u5FC3\u60C5",outfit:"\u4ECA\u65E5\u7A7F\u642D",diary:"\u79C1\u4EBA\u65E5\u8BB0",thought:"\u5185\u5FC3\u72EC\u767D",search:"\u6700\u8FD1\u641C\u7D22",want:"\u6B64\u523B\u60F3\u8981",next:"\u4E0B\u4E00\u6B65",photo:"\u56DE\u5FC6\u76F8\u518C",xhs:"\u5C0F\u7EA2\u4E66",douyin:"\u6296\u97F3",fans:"\u5173\u6CE8\u52A8\u6001",socialpic:"\u5F71\u50CF\u624B\u8BB0",music:"\u6B63\u5728\u542C"},ae=new WeakMap,he=new WeakMap,qe=["M3 11L12 3L21 11M5 10V21H19V10M10 21V15H14V21","M9.5 6a2.5 2.5 0 1 1 3 2.5L12 10L2 17V19H22V17L12 10","M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20","M6 4H3V21H21V4H18M8 3H16V7H8ZM8 14L11 17L17 11","M3 4H21V20H3ZM3 16L9 10L14 15L17 12L21 16M16 7V8"];function Ve(e,t){let r=e.defaultView?.CSSStyleSheet;if(r?.prototype.replaceSync&&"adoptedStyleSheets"in t)try{if(!ae.has(e)){let s=new r;s.replaceSync(ie),ae.set(e,s)}t.adoptedStyleSheets=[ae.get(e)];return}catch{}let l=e.createElement("style");l.textContent=ie,t.append(l)}function me(e,t,r){let l=e.ownerDocument;if(!e.attachShadow||he.get(e)===t)return;let s=e.shadowRoot||e.attachShadow({mode:"open"});s.replaceChildren(),Ve(l,s);let i=(f,y,z,v)=>{let C=l.createElement(y);return z&&(C.textContent=z),v&&(C.className=v),f.append(C),C},A=(f,y,z,v)=>{let C=i(f,"button",y,z);return C.type="button",C.onclick=v,C},o=f=>e.querySelector('[data-life="'+f+'"]')?.textContent.trim()||"",u=o("time"),d=o("date"),n=o("location"),c=o("weather"),{night:b}=Q({time:u,date:d,weather:c}),x=i(s,"article",null,(b?"night ":"day ")+(/上海/.test(n)?"bund":"")),R=i(x,"header");i(R,"small",d.replace(/-/g," . ")),i(R,"strong",u),i(R,"div",n.replace(/·/g," \xB7 "),"where"),t.parentNode!==e&&e.append(t),t.slot="launch",t.style.cssText="all:initial;box-sizing:border-box;position:absolute;right:10px;top:6px;cursor:pointer;color:inherit;font:500 13px/1.5 system-ui,sans-serif;padding:0 13px;border-radius:22px;background:#231f3abb;border:1px solid #ffffff61;height:42px;touch-action:manipulation",i(R,"slot").name="launch";let S=A(x,null,"weather",()=>j(T.hidden));i(S,"span",c.replace(/\s*\/\s*/g,"  \xB7  ")||"\u751F\u6D3B\u624B\u8BB0");let q=i(S,"b","\u5C55\u5F00"),T=i(x,"section");T.hidden=!0,S.setAttribute("aria-expanded","false");let V=0,H,D;function j(f){if(S.setAttribute("aria-expanded",String(f)),q.textContent=f?"\u6536\u8D77":"\u5C55\u5F00",T.hidden=!f,!!f){if(!D){let y=i(T,"nav");D=fe.map(([z],v)=>{let C=A(y,null,"",()=>L(v)),E=l.createElementNS("http://www.w3.org/2000/svg","svg");E.setAttribute("viewBox","0 0 24 24");let M=l.createElementNS(E.namespaceURI,"path");return M.setAttribute("d",qe[v]),E.append(M),C.append(E),i(C,"span",z),C}),H=i(T,"div",null,"body")}L(V)}}function L(f){V=f,D.forEach((z,v)=>z.setAttribute("aria-pressed",String(f===v))),H.replaceChildren(),H.scrollTop=0,H.className="body p"+f;let y=r();for(let z of fe[f].slice(1)){let v=y[z];if(!v)continue;let C=i(H,"div",null,"entry");if(i(C,"h4",Te[z]),z==="outfit"){let E=i(C,"div",null,"tags");v.split(/\s*[/／]\s*/).filter(Boolean).forEach(M=>i(E,"span",M))}else{let E=v.split(/\s*[丨｜│|]\s*/);E.length>=3?(i(C,"p",E[1]),i(C,"small",[E[0],...E.slice(2)].join("  \xB7  "))):i(C,"p",E.join("  \xB7  "))}}H.childElementCount||i(H,"p","\u6682\u65E0\u8BB0\u5F55")}e.style.cssText="display:block;box-sizing:border-box;width:100%;max-width:390px;margin:12px auto;padding:0;border:0;background:none",he.set(e,t)}var xe=`:host{all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483645;color-scheme:light;--w:min(356px,100vw - 20px)}
*{box-sizing:border-box}
article,.chip{pointer-events:auto;position:absolute;bottom:max(72px,env(safe-area-inset-bottom));right:clamp(10px,3vw,32px);background:#fffaf0;color:#463123;border-radius:22px;box-shadow:0 12px 56px #301e1845,0 0 0 1px #b6846442;font:14px/1.6 system-ui,sans-serif}
article{--panel-h:530px;height:fit-content;--gold:#925b3e;--soft:#f0dfcb;--accent:#663e2e;--text:#fff7e7;display:flex;flex-direction:column;width:var(--w);max-height:calc(100% - 90px);overflow:hidden;overscroll-behavior:contain}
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
p{margin:0 0 7px;font-size:14px}.page .meta{opacity:.8;margin:-5px 0 13px;font-size:11px}
.pager{font-size:11px;padding:0;gap:5px}
[hidden]{display:none!important}
@media(max-height:545px){article{max-height:calc(100% - 12px);bottom:6px}section{height:38vh}header strong{line-height:44px}.strip{padding-bottom:2px}.page{min-height:54px}}

.reading .page{height:auto;min-height:0;max-height:min(355px,55vh)}
.modes{display:flex;gap:6px;margin-bottom:5px}
.modes button{flex:1}
.modes [aria-pressed=true]{background:var(--accent);color:var(--text)}
.page:has(.modes){height:188px}
.stage{transition:opacity .14s}
@media(prefers-reduced-motion:reduce){.stage{transition:none}}
`;var $={salon:["\u6B64\u523B",["activity","\u6B63\u5728\u505A"],["mood","\u5FC3\u60C5"],["search","\u6700\u8FD1\u641C\u7D22"],["want","\u60F3\u8981"],["next","\u4E0B\u4E00\u6B65"]],vanity:["\u8863\u5E3D\u95F4",["outfit","\u4ECA\u65E5\u7A7F\u642D"]],desk:["\u65E5\u8BB0",["diary","\u79C1\u4EBA\u65E5\u8BB0"],["thought","\u5185\u5FC3\u72EC\u767D"]],case:["\u76F8\u518C",["photo","\u7167\u7247\u8BB0\u5F55"],["socialpic","\u793E\u4EA4\u5F71\u50CF"],["diary","\u5F53\u5929\u65E5\u8BB0"]],map:["\u8DB3\u8FF9",["location","\u751F\u6D3B\u5730\u56FE"],["activity","\u5F53\u65F6\u7684\u6D3B\u52A8"]],social:["\u793E\u4EA4",["xhs","\u5C0F\u7EA2\u4E66"],["douyin","\u6296\u97F3"],["fans","\u5173\u6CE8\u52A8\u6001"]]};function ge(e,t,r,l){let{data:s,restore:i,browse:A}=t,o=e.document,u=o.createElement("div");u.dataset.jzyPocketWindow="";let d=u.attachShadow({mode:"open"});function n(p,N,_,O){let a=o.createElement(N);return _&&(a.textContent=_),O&&(a.className=O),p.append(a),a}function c(p,N,_,O){let a=n(p,"button",N,O);return a.type="button",a.onclick=_,a}n(d,"style",xe);let b=e.ResizeObserver?new e.ResizeObserver(p=>{let N=p[0];N.target.style.setProperty("--panel-h",N.contentRect.height+"px")}):null,x=()=>{b?.disconnect(),u.remove()};if(t.folded)return c(d,"\u2302  \u77E5\u5B9C",()=>i(),"chip"),o.body.append(u),{el:u,remove:x};let R=!!F(s)&&!t.textOnly,S=n(d,"article",null,r.night?"night":"");b?.observe(S),S.setAttribute("role","dialog"),S.setAttribute("aria-label","\u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4");let q=n(S,"header"),T=n(q,"strong","\u77E5\u5B9C  /  \u751F\u6D3B\u7A7A\u95F4");c(q,"\u6536\u8D77",()=>i({folded:!0,textOnly:!0})),c(q,"\u5173\u95ED",l,"close");let V;T.onpointerdown=p=>{if(p.button!==0)return;let N=S.getBoundingClientRect();V=[p.clientX-N.left,p.clientY-N.top],T.setPointerCapture(p.pointerId)},T.onpointermove=p=>{if(!V)return;let N=(O,a)=>Math.min(Math.max(0,O),Math.max(0,a));S.style.right="auto",S.style.left="min("+N(p.clientX-V[0],e.innerWidth-S.offsetWidth)+"px, 100vw - var(--w))";let _=e.innerHeight-S.offsetHeight-p.clientY+V[1];S.style.bottom="min("+N(_,e.innerHeight-S.offsetHeight)+"px, max(0px, 100% - var(--panel-h)))"},T.onlostpointercapture=()=>{V=null};let H=n(S,"div",null,"strip");n(H,"span",[s.date,s.time].filter(Boolean).join("  \xB7  ")),n(H,"b",s.location||"\u6682\u65E0\u72B6\u6001");let D=n(S,"section");D.hidden=!R;let j=n(D,"div",null,"stage"),L=n(D,"small","\u6B63\u5728\u6253\u5F00\u516C\u5BD3 \u2026"),f=n(D,"div",null,"tools"),y=c(f,"\u590D\u4F4D",()=>M.request?.room?t.full():M.swap?.(M.request));c(f,"\u2212",()=>M.zoom?.(1.2)),c(f,"\uFF0B",()=>M.zoom?.(.83));let z=n(S,"nav"),v=n(S,"div",null,"page"),C,E="map",M={el:u,stage:j,remove:x,width:()=>j.clientWidth,height:()=>j.clientHeight,ready(){L.hidden=!0,j.style.opacity="1"},pin(){},select(p){C?.(p)}},B={};for(let p of Object.keys($))B[p]=c(z,$[p][0],()=>W(p));function W(p,N){if(!$[p]){M.focus?.(p);return}let _=p==="case"||p==="map",O=N||{data:s,index:t.index},a=p==="vanity"?"wardrobe":p==="salon"?r.highlight==="vanity"?"wardrobe":r.highlight||"salon":null,g=p==="map"?t.places(O):[],h=_&&!t.textOnly?{archive:p==="map"?E:p,item:O,items:g}:R&&a?{room:a}:null;y.textContent=h?.room?"\u5168\u666F":"\u590D\u4F4D",D.hidden=!h,S.classList.toggle("reading",!h),h&&(j.style.opacity="0",L.textContent="\u6B63\u5728\u5E03\u7F6E \u2026",L.hidden=!1),M.request=h,M.swap?.(h),C=k=>{if(k.startsWith("place")){let I=g[Number(k.slice(5))];I&&W("map",I,!0)}else k==="left"||k==="right"?m(k==="left"?-1:1):k==="wardrobe"||k==="vanity"?M.focus?.(k):k==="desk"&&W("desk")};for(let[k,I]of Object.entries(B))I.setAttribute("aria-pressed",String(k===p));v.replaceChildren(),v.scrollTop=0;let w;function m(k){let I=A(O.index,k,p);I?W(p,I,!0):w&&(w.querySelector("span").textContent=k<0?"\u5DF2\u5230\u6700\u65E9\u8BB0\u5F55":"\u5DF2\u5230\u672C\u6761\u8BB0\u5F55")}if(p==="map"){let k=n(v,"div",null,"modes");for(let[I,K]of[["map","\u751F\u6D3B\u5730\u56FE"],["travel","\u65C5\u884C"]])c(k,K,()=>{E=I,W("map",O,!0)}).setAttribute("aria-pressed",String(I===E));E==="travel"&&n(v,"small","\u57CE\u5E02\u793A\u610F \xB7 \u4EC5\u6807\u8BB0\u53EF\u8BC6\u522B\u7684\u5730\u70B9")}_&&(w=n(v,"div",null,"pager"),c(w,"\u2039 \u524D\u4E00\u6761",()=>m(-1)),n(w,"span",[O.data.date,O.data.time].join(" ")),c(w,"\u540E\u4E00\u6761 \u203A",()=>m(1))),p==="salon"&&(s.weather&&n(v,"small",s.weather),t.textOnly&&n(v,"small","3D \u6682\u4E0D\u53EF\u7528\uFF0C\u663E\u793A\u6587\u5B57\u8BB0\u5F55"),s.location||n(v,"p","\u5F53\u524D\u804A\u5929\u8FD8\u6CA1\u6709\u751F\u6D3B\u8BB0\u5F55\u3002")),R&&p==="vanity"&&c(v,"\u770B\u68B3\u5986\u53F0  \u2197",()=>M.focus?.("vanity"));for(let[k,I]of $[p].slice(1))if(O.data[k]){if(n(v,"small",p==="map"&&k==="location"?"\u8BB0\u5F55\u5730\u70B9":I),k==="xhs"||k==="douyin"){let[K,ne,je]=O.data[k].split(/[丨｜│|]/);if(ne){n(v,"p",ne),n(v,"small",[K,je].filter(Boolean).join("  \xB7  "),"meta");continue}}n(v,"p",O.data[k].replace(/[丨｜│|]/g,"  \xB7  "))}p==="map"&&O.data.diary&&n(v,"p",O.data.diary),p==="social"&&t.phone&&c(v,"\u67E5\u770B\u539F\u72B6\u6001\u680F\u52A8\u6001  \u2197",()=>{l(),t.phone()}),v.querySelector("p")||n(v,"p","\u6682\u65E0\u8BB0\u5F55")}return d.addEventListener("keydown",p=>{p.key==="Escape"&&l(),p.stopPropagation()}),o.body.append(u),W(t.tab||"salon"),M}var be=`:host{all:initial;display:block;position:fixed;inset:0;z-index:2147483646;color-scheme:light;isolation:isolate}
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
`;var Z={salon:["\u5BA2\u5385\u8336\u51E0","\u65E5\u5E38\u76F8\u9047\u4E0E\u6682\u4F4F",[2,3,4,9,11,17]],case:["\u65C5\u884C\u7BB1","\u5C71\u6D77\u4E4B\u95F4",[1,6,7]],vanity:["\u68B3\u5986\u53F0","\u5A5A\u793C\u4E0E\u7EA6\u4F1A",[5,8,10,12]],desk:["\u7559\u5B66\u7EAA\u5FF5\u518C","\u5341\u516B\u5C81 \xB7 \u58A8\u5C14\u672C",[13,14,15,16]]},oe={desk:"\u79C1\u4EBA\u65E5\u8BB0",vanity:"\u4ECA\u65E5\u7A7F\u642D",case:"\u56DE\u5FC6\u76F8\u518C",salon:"\u6B64\u523B\u751F\u6D3B",map:"\u751F\u6D3B\u5730\u56FE",phone:"\u624B\u673A\u4E0E\u793E\u4EA4\u52A8\u6001"},He={desk:[["diary","\u65E5\u8BB0"],["thought","\u5185\u5FC3\u72EC\u767D"]],vanity:[["outfit","\u4ECA\u65E5\u7A7F\u642D"]],case:[["photo","\u6700\u8FD1\u4E00\u5F20"],["socialpic","\u5F71\u50CF\u624B\u8BB0"]],salon:[["activity","\u6B63\u5728\u505A"],["mood","\u5FC3\u60C5"],["search","\u6700\u8FD1\u641C\u7D22"],["want","\u73B0\u5728\u60F3\u8981"],["next","\u4E0B\u4E00\u6B65"]],map:[["location","\u5F53\u524D\u4F4D\u7F6E"],["weather","\u5929\u6C14"]]};function ve(e,t,r,l){let{data:s,opening:i,phone:A}=t,o=e.document,u=o.createElement("div");u.dataset.jzySpace="1";let d=u.attachShadow({mode:"open"}),n=(a,g,h,w)=>{let m=o.createElement(g);return w&&(m.className=w),h!=null&&(m.textContent=h),a.append(m),m},c=(a,g,h,w)=>{let m=n(a,"button",g,w);return m.type="button",m.onclick=h,m};n(d,"style",be);let b=n(d,"main",null,r.night?"night":"");b.setAttribute("role","dialog"),b.setAttribute("aria-modal","true"),b.setAttribute("aria-label","\u59DC\u77E5\u5B9C\u7684\u516C\u5BD3");let x=n(b,"section"),R=n(x,"div",null,"city"),S=n(x,"header"),q=n(S,"div");n(q,"small",i?"SHANGHAI   /   ZHIYI\u2019S HOME":[s.date,s.time].join("  \xB7  ")),n(q,"h1",i?"\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4":s.location);let T=c(S,i?"\u5207\u6362 2D  \u2197":"\u5173\u95ED  \xD7",()=>{l(),i?.legacy()},"pill"),V=n(x,"div",null,"stage"),H=n(x,"footer"),D=n(x,"div","\u6B63\u5728\u5E03\u7F6E\u516C\u5BD3 \u2026","loading"),j=n(H,"div",null,"tools");if(c(j,"\u5168\u666F",()=>_()),c(j,"\u2212",()=>E.zoom?.(1.18)).ariaLabel="\u7F29\u5C0F",c(j,"+",()=>E.zoom?.(.845)).ariaLabel="\u653E\u5927",i){let a=n(H,"select",null,"climate");a.setAttribute("aria-label","\u73AF\u5883\u9884\u89C8");for(let[g,h]of[["\u6674\u65E5","15:30"],["\u9EC4\u660F","17:25"],["\u9634\u5929","10:45"],["\u591C\u666F","20:00"],["\u96E8\u591C","21:42"],["\u843D\u96EA","08:25"]])n(a,"option",g).value=h;a.disabled=!0,a.onchange=async()=>{a.disabled=!0,await E.changeSky?.({time:a.value,weather:a.selectedOptions[0].textContent}),a.disabled=!1}}n(H,"span","\u62D6\u52A8\u65CB\u8F6C  \xB7  \u634F\u5408\u7F29\u653E  \xB7  \u70B9\u9009\u7269\u54C1","tip");let L=n(b,"aside"),f=n(L,"div",null,"top"),y=n(L,"div",null,"body"),z=n(L,"div",null,"settings"),v={kitchen:"\u9910\u53A8",bedroom:"\u4E3B\u5367",wardrobe:"\u8863\u5E3D\u95F4",guest:"\u5BA2\u5367",library:"\u4E66\u623F",bath:"\u6D74\u5BA4",terrace:"\u9633\u53F0"},C={};for(let[a,[g]]of Object.entries(Z)){let h=i?g:oe[a],w=c(V,"",()=>_(a),"pin");w.hidden=!0,w.setAttribute("aria-label",h),n(w,"span",h),C[a]=w}let E={stage:V,width:()=>V.clientWidth,height:()=>V.clientHeight,sky(a,g){b.classList.toggle("night",a.night),R.className="city "+a.sky+(a.hour>16&&!a.night?" dusk":""),R.style.backgroundImage="url("+g+")"},ready:()=>{D.hidden=!0;let a=H.querySelector("select");a&&(a.disabled=!1)},select:_,pin(a,g,h,w){let m=C[a];m&&(m.hidden=!w||g<0||g>1||h<0||h>1,m.style.left=g*100+"%",m.style.top=h*100+"%")}},M,B,W=!1;function p(a,g){n(f,"div",a,"eyebrow");let h=n(f,"div",null,"lineTitle");n(h,"h2",g)}function N(a,g,h,w){let m=c(y,"",w,"line");return n(m,"b",String(a).padStart(2,"0")),n(m,"strong",g),h&&n(m,"em",h),n(m,"i","\u203A"),m}function _(a,g){if(a==="phone"){l(),A();return}(a!==M||!a)&&E.focus?.(a==="map"?null:a),E.pending=a==="map"?null:a,M=a,B=g;for(let[h,w]of Object.entries(C))w.classList.toggle("active",h===(a||r.highlight));if(f.replaceChildren(),y.replaceChildren(),y.scrollTop=0,!a||v[a]){p(i?"THE PROLOGUE   /   17":"DAILY JOURNAL",i?"\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F":"\u77E5\u5B9C\u7684\u751F\u6D3B");let h=n(y,"div",null,"tour");for(let[m,k]of Object.entries(v))c(h,a===m?"\u2039  \u8FD4\u56DE\u5168\u666F":k+"  \u2197",()=>_(a===m?null:m)).setAttribute("aria-pressed",String(a===m));a==="wardrobe"&&N("\xB7",i?"\u68B3\u5986\u53F0 \xB7 \u5A5A\u793C\u4E0E\u7EA6\u4F1A":"\u4ECA\u65E5\u7A7F\u642D","",()=>_("vanity")),i||(n(y,"div",s.weather,"label"),n(y,"p",s.activity,"desc")),(i?Object.keys(Z):["salon","desk","vanity","map","case","phone"]).forEach((m,k)=>N(k+1,i?Z[m][0]:oe[m],i?Z[m][1]:m===r.highlight?"\u6B64\u523B":"",()=>_(m)))}else if(c(f,g?"\u2039  "+Z[a][0]:"\u2039  \u516C\u5BD3\u5168\u666F",()=>g?_(a):_(),"back"),i){let[h,w,m]=Z[a];if(g)n(y,"div","No. "+String(g.no).padStart(2,"0")+"   /   "+h,"label"),n(y,"h3",g.title),n(y,"p",g.description,"desc"),c(y,"\u786E\u8BA4\u8FDB\u5165  \xB7  "+g.title+"   \u2192",()=>{W||!t.valid()||(l(),i.enter(g.id))},"confirm");else{n(y,"h3",w);for(let k of m){let I=i.routes.find(K=>Number(K.no)===k);N(k,I.title,"",()=>_(a,I))}}}else{n(y,"h3",oe[a]);for(let[h,w]of He[a])n(y,"div",w,"label"),n(y,"p",s[h]?.replace(/[丨｜│|]/g,"  \xB7  ")||"\u6682\u65E0\u8BB0\u5F55","desc");if(a==="map"){let h=n(y,"div",null,"plan");for(let w of["salon","vanity","desk","case"])c(h,Z[w][0],()=>_(w)).classList.toggle("here",r.highlight===w);n(y,"p","\u70B9\u9009\u516C\u5BD3\u91CC\u7684\u7269\u54C1\uFF0C\u67E5\u770B\u5BF9\u5E94\u8BB0\u5F55\u3002","label")}}if(i){z.replaceChildren();for(let[h,w,m]of[["\u624B\u52A8 18 \u5C81",i.manual,i.toggleAge],["\u53E0\u52A0\u65C5\u884C\u7EBF",i.travel,i.toggleTravel]]){let k=c(z,h+(w()?" \xB7 \u5F00":" \xB7 \u5173"),async()=>{if(!(W||!t.valid())){W=!0,k.disabled=!0;try{await m()}finally{W=!1,u.isConnected&&_(M,B)}}});k.setAttribute("aria-pressed",String(w()))}}}z.hidden=!i,_(),o.body.append(u);let O=o.activeElement;return T.focus({preventScroll:!0}),d.addEventListener("keydown",a=>{if(a.key==="Escape"&&(a.preventDefault(),l()),a.key==="Tab"){let g=[...d.querySelectorAll("button")].filter(h=>!h.hidden&&!h.disabled);a.shiftKey&&d.activeElement===g[0]?(a.preventDefault(),g[g.length-1]?.focus()):!a.shiftKey&&d.activeElement===g[g.length-1]&&(a.preventDefault(),g[0].focus())}a.stopPropagation()}),E.remove=()=>{u.remove(),O?.isConnected&&O.focus?.({preventScroll:!0})},E.el=u,E}var we=Y,X=new Map,ee=e=>new URL(we[e],import.meta.url).href;function re(e){return import(ee(e))}function ye(e){let t,r=Promise.resolve();function l(o){if(!o)return;let u=o.canvas;o.diagnostics.contextLost||(r=new Promise(d=>{let n=()=>{e.clearTimeout(c),u.removeEventListener("webglcontextlost",n),d()},c=e.setTimeout(n,250);u.addEventListener("webglcontextlost",n,{once:!0})})),o.dispose()}function s(){let o=t;if(o){t=null,o.abort.abort(),e.clearTimeout(o.timeout),e.clearTimeout(o.switchTimer),o.images?.forEach(u=>u.removeAttribute("src"));try{l(o.engine)}catch(u){console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u91CA\u653E\u6E32\u67D3\u5668\u5931\u8D25",u)}finally{o.view?.remove(),o.options.done?.()}}}function i(){t&&(!t.options.valid()||!t.view?.el.isConnected)&&s()}async function A(o){s();let u=o.opening?"shanghai":F(o.data)?.id;if(!u&&!o.mini||!o.valid()){o.done?.();return}let d=t={options:o,abort:new e.AbortController},{signal:n}=d.abort,c=b=>{t===d&&(console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u5DF2\u56DE\u5230\u4E8C\u7EF4\u89C6\u56FE",b),s(),o.fallback?.())};try{let V=function(){return T||(q={},d.images=["atlas","finish","visibility","prints"].map(j=>{let L=q[j]=new Image;return L.crossOrigin="anonymous",L.src=ee(R?"small"+j:j),L}),T=Promise.all(d.images.map(j=>j.decode()))),T},H=function(j,L){let f=d.engine=new L({THREE:j,container:x.stage,quality:R?"low":"auto",createRenderer:()=>{let z=new j.WebGLRenderer({canvas:e.document.createElement("canvas"),alpha:!0,antialias:!0,powerPreference:"low-power"});return z.shadowMap.enabled=!0,z.shadowMap.type=j.PCFSoftShadowMap,z}});f.on("error",c),f.on("contextlost",c),f.on("select",({id:z})=>{z&&x.select(z)}),x.zoom=z=>f.zoom(z);let y=()=>e.document.hidden?f.pause():f.resume();return e.document!==document&&(e.document.addEventListener("visibilitychange",y),n.addEventListener("abort",()=>e.document.removeEventListener("visibilitychange",y),{once:!0})),e.document.hidden&&f.pause(),f},b=Q(o.data),x=d.view=(o.makeView||ve)(e,o,b,s);if(o.textOnly)return;let R=o.mini||e.innerWidth<=540||e.matchMedia("(pointer: coarse)").matches,S=0,q,T;async function D(j,L){let f=()=>!n.aborted&&S===j,y=L.archive;d.timeout=e.setTimeout(()=>{f()&&c(Error("\u52A0\u8F7D\u8D85\u65F6"))},18e3);try{let[z,{SeleneEngine:v},C]=await Promise.all([re("three"),re("selene"),re(y?"keepsakes":u),r,y?null:V()]);if(i(),!f())return;let E=d.engine||H(z,v);x.focus=null,y?await C.exhibit(E,L,x):(await C.furnish(E,b,q,x,L.room),o.opening&&(x.changeSky=async M=>{if(!(!f()||d.changing)){d.changing=!0;try{let B=Q(M);await C.furnish(E,B,q,x),f()&&x.sky(B,ee("city"))}catch(B){c(B)}finally{d.changing=!1}}})),f()&&e.clearTimeout(d.timeout)}catch(z){f()&&c(z)}}o.mini?(x.swap=j=>{let L=++S;if(e.clearTimeout(d.switchTimer),e.clearTimeout(d.timeout),!j){d.engine?.unloadScene();return}d.switchTimer=e.setTimeout(()=>D(L,j),80)},x.swap(x.request)):(x.sky(b,ee("city")),await D(++S,{}))}catch(b){c(b)}}return{open:A,close:s,check:i,closeFor:o=>{t?.options.anchor===o&&s()},diagnostics:()=>({loaded:[...X.keys()],open:!!t,engine:t?.engine?.diagnostics})}}var U=window;try{for(;U.parent!==U;)U.parent.document,U=U.parent}catch{}var te="__JZY_SPACE_1__";U[te]?.dispose();var J=ye(U),G=()=>U.SillyTavern?.getContext?.();function pe(e){let t=G(),r=t?.characterId,l=t?.chatId,s=t?.chat?.[0];return()=>{let i=G();return e.isConnected&&!!e.ownerDocument.defaultView&&r===i?.characterId&&l===i?.chatId&&s===i?.chat?.[0]}}var Se=(e,t=0)=>{let r=de(e,t),l=G()?.name1||"\u4F60";if(r)for(let s in r)r[s]=r[s].replace(/{{\s*user\s*}}/gi,()=>l);return r};function le(e){let t=e;for(;t;){let l=t.closest("[mesid]");if(l){let s=G()?.chat?.[Number(l.getAttribute("mesid"))]?.mes,i=[...l.querySelectorAll("[data-jzy32],[data-jzy-pocket]")].indexOf(e),A=Se(s,Math.max(0,i));if(A)return{data:A,index:Number(l.getAttribute("mesid"))};break}try{t=t.ownerDocument.defaultView.frameElement}catch{break}}let r={};for(let l of e.querySelectorAll("[data-life]"))r[l.dataset.life]=l.textContent.trim().slice(0,2500).replace(/{{\s*user\s*}}/gi,()=>G()?.name1||"\u4F60");return{data:r,index:-1}}function ze(e){let t=e.querySelector("details");if(!t||!e.isConnected)return;t.open=!0;let r=t.querySelector("details");r&&(r.open=!0),e.querySelector('[data-page="social"]')?.click(),t.scrollIntoView({block:"nearest"})}function ke(){let e=G();return e&&!e.groupId&&e.name2==="\u59DC\u77E5\u5B9C"}function ce(e){let t=G()?.chat?.[e];if(!t||t.is_user||t.is_system)return;let r=Se(t.mes);if(r?.location||r?.time)return{index:e,data:r}}function Ee(e,t,r){let l=pe(e),{data:s,index:i}=t,A=G()?.chat?.[i]?.mes,o={anchor:e,data:s,index:i,phone:r,mini:!0,makeView:ge,valid:()=>l()&&A===G()?.chat?.[i]?.mes,browse(u,d,n){if(o.valid())for(let c=u+d;c>=0&&c<=i;c+=d){let b=c===i?t:ce(c);if(b&&(n==="case"?b.data.photo||b.data.diary:b.data.location))return b}},places(u){let d=new Set,n=[];function c(b){let x=b?.data?.location;!x||d.has(x)||(d.add(x),n.push(b))}c(u);for(let b=i;b>=Math.max(0,i-119)&&n.length<6;b--)c(b===i?t:ce(b));return n},full(){o.valid()&&J.open({anchor:e,data:s,valid:o.valid,phone:r||(()=>o.restore({tab:"social"})),fallback:o.fallback})},restore(u){o.valid()&&J.open({...o,...u})},fallback(){o.restore({textOnly:!0,fallback:null})}};J.open(o)}var P;function Ce(e=!1){if(J.check(),e&&P?.isConnected)return;if(!ke()){P?.remove();return}if(P?.isConnected)return;let t=U.document,r=t.getElementById("extensionsMenu");if(!r)return;P=t.createElement("div"),P.dataset.jzyLauncher="",P.className="list-group-item flex-container flexGap5 interactable",P.tabIndex=0,P.setAttribute("role","button");let l=t.createElement("i");l.className="fa-solid fa-house-chimney",P.append(l,t.createTextNode(" \u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4")),P.onclick=()=>{if(!ke())return;let s;for(let A=(G().chat?.length||0)-1;A>=0&&!s;A--)s=ce(A);if(!s&&G().chat?.[0]?.mes?.trim()==="\u300A\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4\u300B"){let A=t.querySelector('#chat [mesid="0"]'),o=A?.querySelector("button[data-apartment]");for(let u of A?.querySelectorAll("iframe")||[])try{o=o||u.contentDocument?.querySelector("button[data-apartment]")}catch{}if(o){o.click();return}}let i=s&&t.querySelector('#chat [mesid="'+s.index+'"] [data-jzy32]');Ee(P,s||{index:-1,data:{}},i?()=>ze(i):null)},P.onkeydown=s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),P.click())},r.append(P)}function Ie(e){let t=e?.querySelector("details");if(!t)return;let{data:r}=le(e);if(!F(r))return;let l=pe(e);J.open({anchor:e,data:r,valid:l,phone(){l()&&ze(e)},fallback(){t.open=!0}})}var se=new WeakMap;function Pe(e){if(!e.hasAttribute("data-jzy-pocket")){for(let r of e.querySelectorAll("[data-jzy-launch],[data-jzy-room]"))r.remove();return}if(se.has(e)&&e.contains(se.get(e)))return;let t=e.querySelector("[data-jzy-launch]")||e.ownerDocument.createElement("button");t.type="button",t.dataset.jzyLaunch="",t.textContent="\u751F\u6D3B\u7A7A\u95F4 \u2197",t.onclick=()=>Ee(e,le(e)),me(e,t,()=>le(e).data),se.set(e,t)}var Ae=U[te]={...J,check:Ce,bind:Pe,fullRoom:Ie,attachPreview:ue,opening(e,t){let r=pe(e);return J.open({anchor:e,opening:t,valid:()=>r()&&t.valid(),fallback:t.fallback,done:t.done})},dispose(){P?.remove(),J.close(),U[te]===Ae&&delete U[te]}};Ce();window.addEventListener("pagehide",()=>Ae.dispose(),{once:!0});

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
            const owner=ownRoot(node);if(owner?.hasAttribute('data-jzy-pocket')){pending.add(owner);continue;}if(owner){normalize(node);node.querySelectorAll('[class]').forEach(el=>normalize(el));pending.add(owner);}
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
