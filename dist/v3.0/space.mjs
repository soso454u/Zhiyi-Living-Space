var G={three:"three.mjs",selene:"selene.mjs",shanghai:"shanghai.mjs",keepsakes:"keepsakes.mjs",prints:"prints.webp",visibility:"visibility.webp",finish:"finish.webp",atlas:"atlas.webp",city:"city.webp",smallatlas:"smallatlas.webp",smallfinish:"smallfinish.webp",smallprints:"smallprints.webp",smallvisibility:"smallvisibility.webp"};var je=new Set("time date location weather outfit activity mood diary photo search want next xhs douyin fans thought music socialpic cover".split(" "));function pe(e,t=0){let l=String(e).match(/\\?<JZY_STATUS>[\s\S]*?\\?<\/JZY_STATUS>/gi)?.[t];if(!l)return;let o=Object.create(null);for(let[,a,i]of l.matchAll(/\[(\w+)\s*[丨|｜│]\s*([^\]]*)\]/g))je.has(a)&&!(a in o)&&(o[a]=i.trim().slice(0,2500));return o}var Le=[{id:"shanghai",matches:e=>/^(?:中国)?上海市?(?:[·•/，,。>—-]|的)*(?:(?:姜?知宜的?|她的?|自己的?)?(?:家中|家里?|住处|公寓里?)|自家(?:公寓)?)(?:[·•/，,。>—-]|的)*(?:客厅|主卧室?|卧室|厨房|餐厅|衣帽间|书房|客卧|客房|浴室|卫浴间?|卫生间|阳台|玄关|起居室|书桌(?:旁|前)?|沙发(?:上|旁)?|梳妆台(?:前)?|室内)?$/.test((e||"").replace(/\s/g,""))}];function B(e){return Le.find(t=>t.matches(e?.location))}function F(e){let t=e?.time?.match(/(?:^|\s)([01]?\d|2[0-3])[:：]([0-5]\d)/),l=t?Number(t[1])+t[2]/60:15.5,o=Number(e?.date?.match(/(?:\d{4}[年./-])?(\d{1,2})(?:月|[./-])/)?.[1])||4,a=["winter","spring","summer","autumn","winter"][Math.floor(o/3)]||"spring",i=(e?.weather||"").split(/转/).pop().replace(/[雨雪](?:刚?停|后|已停|过天晴)|无[雨雪]|不下[雨雪]/g,""),E=/雪/.test(i)?"snow":/雨/.test(i)?"rain":/阴|多云|雾/.test(i)?"cloud":"sun",r=e?.activity||"",m=/烹饪|洗碗|做饭|炒菜|厨房/.test(r)?"kitchen":/卧室|躺在床|睡觉/.test(r)?"bedroom":/化妆|穿搭|换衣|梳妆|香水/.test(r)?"vanity":/工作|电脑|书桌|写字|日记|看书/.test(r)?"desk":/行李|收拾箱/.test(r)?"case":/花|洋桔梗|玫瑰|茶几|沙发|咖啡|看剧/.test(r)?"salon":null;return{hour:l,night:l<6||l>=(a==="summer"?19:a==="winter"?17.5:18.5),sky:E,highlight:m,environment:{time:t?t[1].padStart(2,"0")+":"+t[2]:"15:30",weather:E==="sun"?"sunny":"cloudy",season:a}}}function ce(e){let t=e.defaultView?.__JZY_OPENING_V4__;if(!t?.refreshMedia)return;let l=e.getElementById("jzyBook"),o=l?.querySelector("[data-preview-video]"),a=l?.closest(".jzy-opening");if(!a||!o||!a.querySelector("[data-apartment]"))return;let i=l.querySelector("[data-media-start]"),E=l.querySelector("[data-media-status]"),r=e.defaultView,m=[],h,n,p=(q,M,H)=>{q.addEventListener(M,H),m.push(()=>q.removeEventListener(M,H))},y=()=>l.open&&!l.hidden&&!e.hidden&&!a.dataset.apartment&&o.isConnected&&!o.hidden,g=()=>r.clearTimeout(h),S=()=>{if(r.cancelAnimationFrame(n),!l.open||l.hidden||a.dataset.apartment){g();return}n=r.requestAnimationFrame(()=>t.refreshMedia())},O=()=>{g(),!(!y()||!o.hasAttribute("src"))&&(h=r.setTimeout(()=>{!y()||!o.paused&&o.readyState>=3||(a.dataset.previewState="blocked",i.hidden=!1,E.hidden=!1,E.textContent="\u52A0\u8F7D\u8F83\u6162\uFF0C\u70B9\u64AD\u653E\u91CD\u8BD5")},5500))};return o.preload="metadata",o.setAttribute("playsinline",""),p(l,"toggle",S),p(o,"loadstart",O),p(o,"waiting",O),p(o,"playing",g),p(o,"error",g),p(o,"emptied",g),p(i,"click",O),l.open&&S(),()=>{g(),r.cancelAnimationFrame(n),m.forEach(q=>q())}}var te=`:host{all:initial;display:block;color-scheme:light}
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
`;var de=[["\u6B64\u523B","activity","mood"],["\u8863\u6A71","outfit"],["\u65E5\u8BB0","diary","thought"],["\u8BA1\u5212","search","want","next"],["\u52A8\u6001","photo","xhs","douyin","fans","socialpic","music"]],Me={activity:"\u6B63\u5728\u505A",mood:"\u5FC3\u60C5",outfit:"\u4ECA\u65E5\u7A7F\u642D",diary:"\u79C1\u4EBA\u65E5\u8BB0",thought:"\u5185\u5FC3\u72EC\u767D",search:"\u6700\u8FD1\u641C\u7D22",want:"\u6B64\u523B\u60F3\u8981",next:"\u4E0B\u4E00\u6B65",photo:"\u56DE\u5FC6\u76F8\u518C",xhs:"\u5C0F\u7EA2\u4E66",douyin:"\u6296\u97F3",fans:"\u5173\u6CE8\u52A8\u6001",socialpic:"\u5F71\u50CF\u624B\u8BB0",music:"\u6B63\u5728\u542C"},ne=new WeakMap,ue=new WeakMap,_e=["M3 11L12 3L21 11M5 10V21H19V10M10 21V15H14V21","M9.5 6a2.5 2.5 0 1 1 3 2.5L12 10L2 17V19H22V17L12 10","M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20","M6 4H3V21H21V4H18M8 3H16V7H8ZM8 14L11 17L17 11","M3 4H21V20H3ZM3 16L9 10L14 15L17 12L21 16M16 7V8"];function Oe(e,t){let l=e.defaultView?.CSSStyleSheet;if(l?.prototype.replaceSync&&"adoptedStyleSheets"in t)try{if(!ne.has(e)){let a=new l;a.replaceSync(te),ne.set(e,a)}t.adoptedStyleSheets=[ne.get(e)];return}catch{}let o=e.createElement("style");o.textContent=te,t.append(o)}function fe(e,t,l){let o=e.ownerDocument;if(!e.attachShadow||ue.get(e)===t)return;let a=e.shadowRoot||e.attachShadow({mode:"open"});a.replaceChildren(),Oe(o,a);let i=(b,f,k,j)=>{let v=o.createElement(f);return k&&(v.textContent=k),j&&(v.className=j),b.append(v),v},E=(b,f,k,j)=>{let v=i(b,"button",f,k);return v.type="button",v.onclick=j,v},r=b=>e.querySelector('[data-life="'+b+'"]')?.textContent.trim()||"",m=r("time"),h=r("date"),n=r("location"),p=r("weather"),{night:y}=F({time:m,date:h,weather:p}),g=i(a,"article",null,(y?"night ":"day ")+(/上海/.test(n)?"bund":"")),S=i(g,"header");i(S,"small",h.replace(/-/g," . ")),i(S,"strong",m),i(S,"div",n.replace(/·/g," \xB7 "),"where"),t.parentNode!==e&&e.append(t),t.slot="launch",t.style.cssText="all:initial;box-sizing:border-box;position:absolute;right:10px;top:6px;cursor:pointer;color:inherit;font:500 13px/1.5 system-ui,sans-serif;padding:0 13px;border-radius:22px;background:#231f3abb;border:1px solid #ffffff61;height:42px;touch-action:manipulation",i(S,"slot").name="launch";let O=E(g,null,"weather",()=>C(M.hidden));i(O,"span",p.replace(/\s*\/\s*/g,"  \xB7  ")||"\u751F\u6D3B\u624B\u8BB0");let q=i(O,"b","\u5C55\u5F00"),M=i(g,"section");M.hidden=!0,O.setAttribute("aria-expanded","false");let H=0,_,R;function C(b){if(O.setAttribute("aria-expanded",String(b)),q.textContent=b?"\u6536\u8D77":"\u5C55\u5F00",M.hidden=!b,!!b){if(!R){let f=i(M,"nav");R=de.map(([k],j)=>{let v=E(f,null,"",()=>L(j)),z=o.createElementNS("http://www.w3.org/2000/svg","svg");z.setAttribute("viewBox","0 0 24 24");let V=o.createElementNS(z.namespaceURI,"path");return V.setAttribute("d",_e[j]),z.append(V),v.append(z),i(v,"span",k),v}),_=i(M,"div",null,"body")}L(H)}}function L(b){H=b,R.forEach((k,j)=>k.setAttribute("aria-pressed",String(b===j))),_.replaceChildren(),_.scrollTop=0,_.className="body p"+b;let f=l();for(let k of de[b].slice(1)){let j=f[k];if(!j)continue;let v=i(_,"div",null,"entry");if(i(v,"h4",Me[k]),k==="outfit"){let z=i(v,"div",null,"tags");j.split(/\s*[/／]\s*/).filter(Boolean).forEach(V=>i(z,"span",V))}else{let z=j.split(/\s*[丨｜│|]\s*/);z.length>=3?(i(v,"p",z[1]),i(v,"small",[z[0],...z.slice(2)].join("  \xB7  "))):i(v,"p",z.join("  \xB7  "))}}_.childElementCount||i(_,"p","\u6682\u65E0\u8BB0\u5F55")}e.style.cssText="display:block;box-sizing:border-box;width:100%;max-width:390px;margin:12px auto;padding:0;border:0;background:none",ue.set(e,t)}var he=`:host{all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483645;color-scheme:light;--w:min(356px,100vw - 20px)}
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

.reading .page{height:auto;max-height:min(355px,55vh)}
.modes{display:flex;gap:6px;margin-bottom:5px}
.modes button{flex:1}
.modes [aria-pressed=true]{background:var(--accent);color:var(--text)}
.page:has(.modes){height:188px}
.stage{transition:opacity .14s}
@media(prefers-reduced-motion:reduce){.stage{transition:none}}
`;var X={salon:["\u6B64\u523B",["activity","\u6B63\u5728\u505A"],["mood","\u5FC3\u60C5"],["search","\u6700\u8FD1\u641C\u7D22"],["want","\u60F3\u8981"],["next","\u4E0B\u4E00\u6B65"]],vanity:["\u8863\u5E3D\u95F4",["outfit","\u4ECA\u65E5\u7A7F\u642D"]],desk:["\u65E5\u8BB0",["diary","\u79C1\u4EBA\u65E5\u8BB0"],["thought","\u5185\u5FC3\u72EC\u767D"]],case:["\u76F8\u518C",["photo","\u7167\u7247\u8BB0\u5F55"],["socialpic","\u793E\u4EA4\u5F71\u50CF"],["diary","\u5F53\u5929\u65E5\u8BB0"]],map:["\u8DB3\u8FF9",["location","\u751F\u6D3B\u5730\u56FE"],["activity","\u5F53\u65F6\u7684\u6D3B\u52A8"]],social:["\u793E\u4EA4",["xhs","\u5C0F\u7EA2\u4E66"],["douyin","\u6296\u97F3"],["fans","\u5173\u6CE8\u52A8\u6001"]]};function xe(e,t,l,o){let{data:a,restore:i,browse:E}=t,r=e.document,m=r.createElement("div");m.dataset.jzyPocketWindow="";let h=m.attachShadow({mode:"open"});function n(c,N,D,T){let A=r.createElement(N);return D&&(A.textContent=D),T&&(A.className=T),c.append(A),A}function p(c,N,D,T){let A=n(c,"button",N,T);return A.type="button",A.onclick=D,A}n(h,"style",he);let y=()=>m.remove();if(t.folded)return p(h,"\u2302  \u77E5\u5B9C",()=>i(),"chip"),r.body.append(m),{el:m,remove:y};let g=!!B(a)&&!t.textOnly,S=n(h,"article",null,l.night?"night":"");S.setAttribute("role","dialog"),S.setAttribute("aria-label","\u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4");let O=n(S,"header"),q=n(O,"strong","\u77E5\u5B9C  /  \u751F\u6D3B\u7A7A\u95F4");p(O,"\u6536\u8D77",()=>i({folded:!0,textOnly:!0})),p(O,"\u5173\u95ED",o,"close");let M;q.onpointerdown=c=>{if(c.button!==0)return;let N=S.getBoundingClientRect();M=[c.clientX-N.left,c.clientY-N.top],q.setPointerCapture(c.pointerId)},q.onpointermove=c=>{if(!M)return;let N=(D,T)=>Math.min(Math.max(0,D),Math.max(0,T));S.style.left="min("+N(c.clientX-M[0],e.innerWidth-S.offsetWidth)+"px, 100vw - var(--w))",S.style.top="min("+N(c.clientY-M[1],e.innerHeight-S.offsetHeight)+"px, max(0px, 100vh - "+S.offsetHeight+"px))"},q.onlostpointercapture=()=>{M=null};let H=n(S,"div",null,"strip");n(H,"span",[a.date,a.time].filter(Boolean).join("  \xB7  ")),n(H,"b",a.location||"\u6682\u65E0\u72B6\u6001");let _=n(S,"section");_.hidden=!g;let R=n(_,"div",null,"stage"),C=n(_,"small","\u6B63\u5728\u6253\u5F00\u516C\u5BD3 \u2026"),L=n(_,"div",null,"tools");p(L,"\u590D\u4F4D",()=>v.swap?.(v.request)),p(L,"\u2212",()=>v.zoom?.(1.2)),p(L,"\uFF0B",()=>v.zoom?.(.83));let b=n(S,"nav"),f=n(S,"div",null,"page"),k,j="map",v={el:m,stage:R,remove:y,width:()=>R.clientWidth,height:()=>R.clientHeight,ready(){C.hidden=!0,R.style.opacity="1"},pin(){},select(c){k?.(c)}},z={};for(let c of Object.keys(X))z[c]=p(b,X[c][0],()=>V(c));function V(c,N){if(!X[c]){v.focus?.(c);return}let D=c==="case"||c==="map",T=N||{data:a,index:t.index},A=c==="vanity"?"wardrobe":c==="salon"?l.highlight==="vanity"?"wardrobe":l.highlight||"salon":null,Z=c==="map"?t.places(T):[],s=D&&!t.textOnly?{archive:c==="map"?j:c,item:T,items:Z}:g&&A?{room:A}:null;_.hidden=!s,S.classList.toggle("reading",!s),s&&(R.style.opacity="0",C.textContent="\u6B63\u5728\u5E03\u7F6E \u2026",C.hidden=!1),v.request=s,v.swap?.(s),k=d=>{if(d.startsWith("place")){let u=Z[Number(d.slice(5))];u&&V("map",u,!0)}else d==="left"||d==="right"?w(d==="left"?-1:1):d==="wardrobe"||d==="vanity"?v.focus?.(d):d==="desk"&&V("desk")};for(let[d,u]of Object.entries(z))u.setAttribute("aria-pressed",String(d===c));f.replaceChildren(),f.scrollTop=0;let x;function w(d){let u=E(T.index,d,c);u?V(c,u,!0):x&&(x.querySelector("span").textContent=d<0?"\u5DF2\u5230\u6700\u65E9\u8BB0\u5F55":"\u5DF2\u5230\u672C\u6761\u8BB0\u5F55")}if(c==="map"){let d=n(f,"div",null,"modes");for(let[u,U]of[["map","\u751F\u6D3B\u5730\u56FE"],["travel","\u65C5\u884C"]])p(d,U,()=>{j=u,V("map",T,!0)}).setAttribute("aria-pressed",String(u===j));j==="travel"&&n(f,"small","\u57CE\u5E02\u793A\u610F \xB7 \u4EC5\u6807\u8BB0\u53EF\u8BC6\u522B\u7684\u5730\u70B9")}D&&(x=n(f,"div",null,"pager"),p(x,"\u2039 \u524D\u4E00\u6761",()=>w(-1)),n(x,"span",[T.data.date,T.data.time].join(" ")),p(x,"\u540E\u4E00\u6761 \u203A",()=>w(1))),c==="salon"&&(a.weather&&n(f,"small",a.weather),t.textOnly&&n(f,"small","3D \u6682\u4E0D\u53EF\u7528\uFF0C\u663E\u793A\u6587\u5B57\u8BB0\u5F55"),a.location||n(f,"p","\u5F53\u524D\u804A\u5929\u8FD8\u6CA1\u6709\u751F\u6D3B\u8BB0\u5F55\u3002")),g&&c==="vanity"&&p(f,"\u770B\u68B3\u5986\u53F0  \u2197",()=>v.focus?.("vanity"));for(let[d,u]of X[c].slice(1))T.data[d]&&(n(f,"small",c==="map"&&d==="location"?"\u8BB0\u5F55\u5730\u70B9":u),n(f,"p",T.data[d].replace(/[丨｜│|]/g,"  \xB7  ")));c==="map"&&T.data.diary&&n(f,"p",T.data.diary),c==="social"&&t.phone&&p(f,"\u67E5\u770B\u539F\u72B6\u6001\u680F\u52A8\u6001  \u2197",()=>{o(),t.phone()}),f.querySelector("p")||n(f,"p","\u6682\u65E0\u8BB0\u5F55")}return h.addEventListener("keydown",c=>{c.key==="Escape"&&o(),c.stopPropagation()}),r.body.append(m),V("salon",null,!0),v}var me=`:host{all:initial;display:block;position:fixed;inset:0;z-index:2147483646;color-scheme:light;isolation:isolate}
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
`;var Y={salon:["\u5BA2\u5385\u8336\u51E0","\u65E5\u5E38\u76F8\u9047\u4E0E\u6682\u4F4F",[2,3,4,9,11,17]],case:["\u65C5\u884C\u7BB1","\u5C71\u6D77\u4E4B\u95F4",[1,6,7]],vanity:["\u68B3\u5986\u53F0","\u5A5A\u793C\u4E0E\u7EA6\u4F1A",[5,8,10,12]],desk:["\u7559\u5B66\u7EAA\u5FF5\u518C","\u5341\u516B\u5C81 \xB7 \u58A8\u5C14\u672C",[13,14,15,16]]},ie={desk:"\u79C1\u4EBA\u65E5\u8BB0",vanity:"\u4ECA\u65E5\u7A7F\u642D",case:"\u56DE\u5FC6\u76F8\u518C",salon:"\u6B64\u523B\u751F\u6D3B",map:"\u751F\u6D3B\u5730\u56FE",phone:"\u624B\u673A\u4E0E\u793E\u4EA4\u52A8\u6001"},Ne={desk:[["diary","\u65E5\u8BB0"],["thought","\u5185\u5FC3\u72EC\u767D"]],vanity:[["outfit","\u4ECA\u65E5\u7A7F\u642D"]],case:[["photo","\u6700\u8FD1\u4E00\u5F20"],["socialpic","\u5F71\u50CF\u624B\u8BB0"]],salon:[["activity","\u6B63\u5728\u505A"],["mood","\u5FC3\u60C5"],["search","\u6700\u8FD1\u641C\u7D22"],["want","\u73B0\u5728\u60F3\u8981"],["next","\u4E0B\u4E00\u6B65"]],map:[["location","\u5F53\u524D\u4F4D\u7F6E"],["weather","\u5929\u6C14"]]};function ge(e,t,l,o){let{data:a,opening:i,phone:E}=t,r=e.document,m=r.createElement("div");m.dataset.jzySpace="1";let h=m.attachShadow({mode:"open"}),n=(s,x,w,d)=>{let u=r.createElement(x);return d&&(u.className=d),w!=null&&(u.textContent=w),s.append(u),u},p=(s,x,w,d)=>{let u=n(s,"button",x,d);return u.type="button",u.onclick=w,u};n(h,"style",me);let y=n(h,"main",null,l.night?"night":"");y.setAttribute("role","dialog"),y.setAttribute("aria-modal","true"),y.setAttribute("aria-label","\u59DC\u77E5\u5B9C\u7684\u516C\u5BD3");let g=n(y,"section"),S=n(g,"div",null,"city"),O=n(g,"header"),q=n(O,"div");n(q,"small",i?"SHANGHAI   /   ZHIYI\u2019S HOME":[a.date,a.time].join("  \xB7  ")),n(q,"h1",i?"\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4":a.location);let M=p(O,i?"\u5207\u6362 2D  \u2197":"\u5173\u95ED  \xD7",()=>{o(),i?.legacy()},"pill"),H=n(g,"div",null,"stage"),_=n(g,"footer"),R=n(g,"div","\u6B63\u5728\u5E03\u7F6E\u516C\u5BD3 \u2026","loading"),C=n(_,"div",null,"tools");if(p(C,"\u5168\u666F",()=>A()),p(C,"\u2212",()=>z.zoom?.(1.18)).ariaLabel="\u7F29\u5C0F",p(C,"+",()=>z.zoom?.(.845)).ariaLabel="\u653E\u5927",i){let s=n(_,"select",null,"climate");s.setAttribute("aria-label","\u73AF\u5883\u9884\u89C8");for(let[x,w]of[["\u6674\u65E5","15:30"],["\u9EC4\u660F","17:25"],["\u9634\u5929","10:45"],["\u591C\u666F","20:00"],["\u96E8\u591C","21:42"],["\u843D\u96EA","08:25"]])n(s,"option",x).value=w;s.disabled=!0,s.onchange=async()=>{s.disabled=!0,await z.changeSky?.({time:s.value,weather:s.selectedOptions[0].textContent}),s.disabled=!1}}n(_,"span","\u62D6\u52A8\u65CB\u8F6C  \xB7  \u634F\u5408\u7F29\u653E  \xB7  \u70B9\u9009\u7269\u54C1","tip");let L=n(y,"aside"),b=n(L,"div",null,"top"),f=n(L,"div",null,"body"),k=n(L,"div",null,"settings"),j={kitchen:"\u9910\u53A8",bedroom:"\u4E3B\u5367",wardrobe:"\u8863\u5E3D\u95F4",guest:"\u5BA2\u5367",library:"\u4E66\u623F",bath:"\u6D74\u5BA4",terrace:"\u9633\u53F0"},v={};for(let[s,[x]]of Object.entries(Y)){let w=i?x:ie[s],d=p(H,"",()=>A(s),"pin");d.hidden=!0,d.setAttribute("aria-label",w),n(d,"span",w),v[s]=d}let z={stage:H,width:()=>H.clientWidth,height:()=>H.clientHeight,sky(s,x){y.classList.toggle("night",s.night),S.className="city "+s.sky+(s.hour>16&&!s.night?" dusk":""),S.style.backgroundImage="url("+x+")"},ready:()=>{R.hidden=!0;let s=_.querySelector("select");s&&(s.disabled=!1)},select:A,pin(s,x,w,d){let u=v[s];u&&(u.hidden=!d||x<0||x>1||w<0||w>1,u.style.left=x*100+"%",u.style.top=w*100+"%")}},V,c,N=!1;function D(s,x){n(b,"div",s,"eyebrow");let w=n(b,"div",null,"lineTitle");n(w,"h2",x)}function T(s,x,w,d){let u=p(f,"",d,"line");return n(u,"b",String(s).padStart(2,"0")),n(u,"strong",x),w&&n(u,"em",w),n(u,"i","\u203A"),u}function A(s,x){if(s==="phone"){o(),E();return}(s!==V||!s)&&z.focus?.(s==="map"?null:s),z.pending=s==="map"?null:s,V=s,c=x;for(let[w,d]of Object.entries(v))d.classList.toggle("active",w===(s||l.highlight));if(b.replaceChildren(),f.replaceChildren(),f.scrollTop=0,!s||j[s]){D(i?"THE PROLOGUE   /   17":"DAILY JOURNAL",i?"\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F":"\u77E5\u5B9C\u7684\u751F\u6D3B");let w=n(f,"div",null,"tour");for(let[u,U]of Object.entries(j))p(w,s===u?"\u2039  \u8FD4\u56DE\u5168\u666F":U+"  \u2197",()=>A(s===u?null:u)).setAttribute("aria-pressed",String(s===u));s==="wardrobe"&&T("\xB7",i?"\u68B3\u5986\u53F0 \xB7 \u5A5A\u793C\u4E0E\u7EA6\u4F1A":"\u4ECA\u65E5\u7A7F\u642D","",()=>A("vanity")),i||(n(f,"div",a.weather,"label"),n(f,"p",a.activity,"desc")),(i?Object.keys(Y):["salon","desk","vanity","map","case","phone"]).forEach((u,U)=>T(U+1,i?Y[u][0]:ie[u],i?Y[u][1]:u===l.highlight?"\u6B64\u523B":"",()=>A(u)))}else if(p(b,x?"\u2039  "+Y[s][0]:"\u2039  \u516C\u5BD3\u5168\u666F",()=>x?A(s):A(),"back"),i){let[w,d,u]=Y[s];if(x)n(f,"div","No. "+String(x.no).padStart(2,"0")+"   /   "+w,"label"),n(f,"h3",x.title),n(f,"p",x.description,"desc"),p(f,"\u786E\u8BA4\u8FDB\u5165  \xB7  "+x.title+"   \u2192",()=>{N||!t.valid()||(o(),i.enter(x.id))},"confirm");else{n(f,"h3",d);for(let U of u){let Q=i.routes.find(Ce=>Number(Ce.no)===U);T(U,Q.title,"",()=>A(s,Q))}}}else{n(f,"h3",ie[s]);for(let[w,d]of Ne[s])n(f,"div",d,"label"),n(f,"p",a[w]?.replace(/[丨｜│|]/g,"  \xB7  ")||"\u6682\u65E0\u8BB0\u5F55","desc");if(s==="map"){let w=n(f,"div",null,"plan");for(let d of["salon","vanity","desk","case"])p(w,Y[d][0],()=>A(d)).classList.toggle("here",l.highlight===d);n(f,"p","\u70B9\u9009\u516C\u5BD3\u91CC\u7684\u7269\u54C1\uFF0C\u67E5\u770B\u5BF9\u5E94\u8BB0\u5F55\u3002","label")}}if(i){k.replaceChildren();for(let[w,d,u]of[["\u624B\u52A8 18 \u5C81",i.manual,i.toggleAge],["\u53E0\u52A0\u65C5\u884C\u7EBF",i.travel,i.toggleTravel]]){let U=p(k,w+(d()?" \xB7 \u5F00":" \xB7 \u5173"),async()=>{if(!(N||!t.valid())){N=!0,U.disabled=!0;try{await u()}finally{N=!1,m.isConnected&&A(V,c)}}});U.setAttribute("aria-pressed",String(d()))}}}k.hidden=!i,A(),r.body.append(m);let Z=r.activeElement;return M.focus({preventScroll:!0}),h.addEventListener("keydown",s=>{if(s.key==="Escape"&&(s.preventDefault(),o()),s.key==="Tab"){let x=[...h.querySelectorAll("button")].filter(w=>!w.hidden&&!w.disabled);s.shiftKey&&h.activeElement===x[0]?(s.preventDefault(),x[x.length-1]?.focus()):!s.shiftKey&&h.activeElement===x[x.length-1]&&(s.preventDefault(),x[0].focus())}s.stopPropagation()}),z.remove=()=>{m.remove(),Z?.isConnected&&Z.focus?.({preventScroll:!0})},z.el=m,z}var be=G,K=new Map,$=e=>new URL(be[e],import.meta.url).href;function ae(e){return import($(e))}function ve(e){let t,l=Promise.resolve();function o(r){if(!r)return;let m=r.canvas;r.diagnostics.contextLost||(l=new Promise(h=>{let n=()=>{e.clearTimeout(p),m.removeEventListener("webglcontextlost",n),h()},p=e.setTimeout(n,250);m.addEventListener("webglcontextlost",n,{once:!0})})),r.dispose()}function a(){let r=t;if(r){t=null,r.abort.abort(),e.clearTimeout(r.timeout),e.clearTimeout(r.switchTimer),r.images?.forEach(m=>m.removeAttribute("src"));try{o(r.engine)}catch(m){console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u91CA\u653E\u6E32\u67D3\u5668\u5931\u8D25",m)}finally{r.view?.remove(),r.options.done?.()}}}function i(){t&&(!t.options.valid()||!t.view?.el.isConnected)&&a()}async function E(r){a();let m=r.opening?"shanghai":B(r.data)?.id;if(!m&&!r.mini||!r.valid()){r.done?.();return}let h=t={options:r,abort:new e.AbortController},{signal:n}=h.abort,p=y=>{t===h&&(console.warn("[\u59DC\u77E5\u5B9C\xB7\u516C\u5BD3] \u5DF2\u56DE\u5230\u4E8C\u7EF4\u89C6\u56FE",y),a(),r.fallback?.())};try{let H=function(){return M||(q={},h.images=["atlas","finish","visibility","prints"].map(C=>{let L=q[C]=new Image;return L.crossOrigin="anonymous",L.src=$(S?"small"+C:C),L}),M=Promise.all(h.images.map(C=>C.decode()))),M},_=function(C,L){let b=h.engine=new L({THREE:C,container:g.stage,quality:S?"low":"auto",createRenderer:()=>{let k=new C.WebGLRenderer({canvas:e.document.createElement("canvas"),alpha:!0,antialias:!0,powerPreference:"low-power"});return k.shadowMap.enabled=!0,k.shadowMap.type=C.PCFSoftShadowMap,k}});b.on("error",p),b.on("contextlost",p),b.on("select",({id:k})=>{k&&g.select(k)}),g.zoom=k=>b.zoom(k);let f=()=>e.document.hidden?b.pause():b.resume();return e.document!==document&&(e.document.addEventListener("visibilitychange",f),n.addEventListener("abort",()=>e.document.removeEventListener("visibilitychange",f),{once:!0})),e.document.hidden&&b.pause(),b},y=F(r.data),g=h.view=(r.makeView||ge)(e,r,y,a);if(r.textOnly)return;let S=r.mini||e.innerWidth<=540||e.matchMedia("(pointer: coarse)").matches,O=0,q,M;async function R(C,L){let b=()=>!n.aborted&&O===C,f=L.archive;h.timeout=e.setTimeout(()=>{b()&&p(Error("\u52A0\u8F7D\u8D85\u65F6"))},18e3);try{let[k,{SeleneEngine:j},v]=await Promise.all([ae("three"),ae("selene"),ae(f?"keepsakes":m),l,f?null:H()]);if(i(),!b())return;let z=h.engine||_(k,j);g.focus=null,f?await v.exhibit(z,L,g):(await v.furnish(z,y,q,g,L.room),r.opening&&(g.changeSky=async V=>{if(!(!b()||h.changing)){h.changing=!0;try{let c=F(V);await v.furnish(z,c,q,g),b()&&g.sky(c,$("city"))}catch(c){p(c)}finally{h.changing=!1}}})),b()&&e.clearTimeout(h.timeout)}catch(k){b()&&p(k)}}r.mini?(g.swap=C=>{let L=++O;if(e.clearTimeout(h.switchTimer),e.clearTimeout(h.timeout),!C){h.engine?.unloadScene();return}h.switchTimer=e.setTimeout(()=>R(L,C),80)},g.swap(g.request)):(g.sky(y,$("city")),await R(++O,{}))}catch(y){p(y)}}return{open:E,close:a,check:i,closeFor:r=>{t?.options.anchor===r&&a()},diagnostics:()=>({loaded:[...K.keys()],open:!!t,engine:t?.engine?.diagnostics})}}var P=window;try{for(;P.parent!==P;)P.parent.document,P=P.parent}catch{}var ee="__JZY_SPACE_1__";P[ee]?.dispose();var J=ve(P),W=()=>P.SillyTavern?.getContext?.();function le(e){let t=W(),l=t?.characterId,o=t?.chatId,a=t?.chat?.[0];return()=>{let i=W();return e.isConnected&&!!e.ownerDocument.defaultView&&l===i?.characterId&&o===i?.chatId&&a===i?.chat?.[0]}}var ke=(e,t=0)=>{let l=pe(e,t),o=W()?.name1||"\u4F60";if(l)for(let a in l)l[a]=l[a].replace(/{{\s*user\s*}}/gi,()=>o);return l};function oe(e){let t=e;for(;t;){let o=t.closest("[mesid]");if(o){let a=W()?.chat?.[Number(o.getAttribute("mesid"))]?.mes,i=[...o.querySelectorAll("[data-jzy32],[data-jzy-pocket]")].indexOf(e),E=ke(a,Math.max(0,i));if(E)return{data:E,index:Number(o.getAttribute("mesid"))};break}try{t=t.ownerDocument.defaultView.frameElement}catch{break}}let l={};for(let o of e.querySelectorAll("[data-life]"))l[o.dataset.life]=o.textContent.trim().slice(0,2500).replace(/{{\s*user\s*}}/gi,()=>W()?.name1||"\u4F60");return{data:l,index:-1}}function we(e){let t=e.querySelector("details");if(!t||!e.isConnected)return;t.open=!0;let l=t.querySelector("details");l&&(l.open=!0),e.querySelector('[data-page="social"]')?.click(),t.scrollIntoView({block:"nearest"})}function ye(){let e=W();return e&&!e.groupId&&e.name2==="\u59DC\u77E5\u5B9C"}function se(e){let t=W()?.chat?.[e];if(!t||t.is_user||t.is_system)return;let l=ke(t.mes);if(l?.location||l?.time)return{index:e,data:l}}function Se(e,t,l){let o=le(e),{data:a,index:i}=t,E=W()?.chat?.[i]?.mes,r={anchor:e,data:a,index:i,phone:l,mini:!0,makeView:xe,valid:()=>o()&&E===W()?.chat?.[i]?.mes,browse(m,h,n){if(r.valid())for(let p=m+h;p>=0&&p<=i;p+=h){let y=p===i?t:se(p);if(y&&(n==="case"?y.data.photo||y.data.diary:y.data.location))return y}},places(m){let h=new Set,n=[];function p(y){let g=y?.data?.location;!g||h.has(g)||(h.add(g),n.push(y))}p(m);for(let y=i;y>=Math.max(0,i-119)&&n.length<6;y--)p(y===i?t:se(y));return n},restore(m){r.valid()&&J.open({...r,...m})},fallback(){r.restore({textOnly:!0,fallback:null})}};J.open(r)}var I;function ze(e=!1){if(J.check(),e&&I?.isConnected)return;if(!ye()){I?.remove();return}if(I?.isConnected)return;let t=P.document,l=t.getElementById("extensionsMenu");if(!l)return;I=t.createElement("div"),I.dataset.jzyLauncher="",I.className="list-group-item flex-container flexGap5 interactable",I.tabIndex=0,I.setAttribute("role","button");let o=t.createElement("i");o.className="fa-solid fa-house-chimney",I.append(o,t.createTextNode(" \u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4")),I.onclick=()=>{if(!ye())return;let a;for(let i=(W().chat?.length||0)-1;i>=0&&!a;i--)a=se(i);if(!a&&W().chat?.[0]?.mes?.trim()==="\u300A\u77E5\u5B9C\u5C81\u5C81\uFF0C\u6625\u5728\u4EBA\u95F4\u300B"){let i=t.querySelector('#chat [mesid="0"]'),E=i?.querySelector("button[data-apartment]");for(let r of i?.querySelectorAll("iframe")||[])try{E=E||r.contentDocument?.querySelector("button[data-apartment]")}catch{}if(E){E.click();return}}Se(I,a||{index:-1,data:{}})},I.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),I.click())},l.append(I)}var re=new WeakMap;function He(e){if(re.get(e)?.parentNode&&e.contains(re.get(e)))return;let t=e.querySelector("details"),l=e.hasAttribute("data-jzy-pocket"),o=e.querySelector("[data-jzy-launch]");if(o||(o=e.ownerDocument.createElement("button"),o.type="button",o.dataset.jzyLaunch="",o.style.cssText="display:block;min-height:44px;border:1px solid #b5846236;background:#b5846217;color:inherit;font:inherit;font-size:13px;border-radius:18px;cursor:pointer;padding:0 14px;margin:4px auto;flex:none",o.textContent=l?"\u751F\u6D3B\u7A7A\u95F4 \u2197":"\u2302  \u77E5\u5B9C\u751F\u6D3B\u7A7A\u95F4  \u2197",l?e.append(o):e.prepend(o)),o.onclick=()=>Se(e,oe(e),l?null:()=>we(e)),l){fe(e,o,()=>oe(e).data),re.set(e,o);return}if(!t)return;let a=e.querySelector("[data-jzy-room]"),i=e.querySelector("[data-scene-location]")?.textContent;if(!B({location:i})){a?.remove();return}a||(a=e.ownerDocument.createElement("button"),a.type="button",a.dataset.jzyRoom="",a.textContent="\u2302   \u4E0A\u6D77\u516C\u5BD3   \xB7   3D \u751F\u6D3B\u7A7A\u95F4   \u2197",a.style.cssText="display:block;width:94%;margin:8px auto;padding:10px 6px;color:inherit;background:#bb92771c;border:1px solid #ac806b47;border-radius:14px;font:inherit;font-size:13px;cursor:pointer",t.querySelector("summary").after(a)),a.onclick=()=>{let{data:E}=oe(e);if(!B(E))return;let r=le(e);J.open({anchor:e,data:E,valid:()=>r()&&e.contains(a),phone(){r()&&we(e)},fallback(){t.open=!0,a.textContent="3D \u6682\u4E0D\u53EF\u7528 \xB7 \u70B9\u6B64\u91CD\u8BD5"}})}}var Ee=P[ee]={...J,check:ze,bind:He,attachPreview:ce,opening(e,t){let l=le(e);return J.open({anchor:e,opening:t,valid:()=>l()&&t.valid(),fallback:t.fallback,done:t.done})},dispose(){I?.remove(),J.close(),P[ee]===Ee&&delete P[ee]}};ze();window.addEventListener("pagehide",()=>Ee.dispose(),{once:!0});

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
