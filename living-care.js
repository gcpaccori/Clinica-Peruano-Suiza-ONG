(()=>{"use strict";
const $=id=>document.getElementById(id), en=document.documentElement.lang==="en", tr=(es,eng)=>en?eng:es;
const menu=document.querySelector(".menu"), nav=$("nav");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("open",open)});
function closeMenu(){menu.setAttribute("aria-expanded","false");nav.classList.remove("open")}
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("click",e=>{
 if(nav.classList.contains("open")&&!menu.contains(e.target)&&!nav.contains(e.target)) closeMenu();
});
matchMedia("(max-width:1050px)").addEventListener?.("change",closeMenu);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){closeMenu();menu.focus()}});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>{const el=$(a.hash.slice(1));if(el&&el.tagName==="DETAILS")el.open=true}));
const fundButtons=[...document.querySelectorAll("[data-fund]")],fundPanels=[...document.querySelectorAll("[data-fund-key]")];
function syncFund(){const key=$("kind")?.value;const p=fundPanels.find(x=>x.dataset.fundKey===key);if(!p)return;const title=$("fund-preview-title"),copy=$("fund-preview-copy");if(title)title.textContent=p.querySelector("h3").textContent;if(copy)copy.textContent=p.querySelector("p").textContent;}
const prefersReduced=matchMedia("(prefers-reduced-motion: reduce)");
const canMove=()=>!prefersReduced.matches&&!document.body.classList.contains("motion-paused");
const fundStage=document.querySelector(".fund-panels");
let stageAnimation;
fundButtons.forEach((b,i)=>b.addEventListener("click",()=>{
 if(b.getAttribute("aria-pressed")==="true")return;
 const before=fundStage?.getBoundingClientRect().height||0;
 if(stageAnimation)stageAnimation.cancel();
 fundButtons.forEach((x,j)=>x.setAttribute("aria-pressed",String(i===j)));
 fundPanels.forEach((p,j)=>{p.classList.remove("motion-enter");p.hidden=i!==j;});
 const panel=fundPanels[i];
 if(canMove()){panel.classList.add("motion-enter");const after=fundStage.getBoundingClientRect().height;
 if(typeof fundStage.animate==="function"&&Math.abs(after-before)>2){stageAnimation=fundStage.animate([{height:before+"px"},{height:after+"px"}],{duration:540,easing:"cubic-bezier(.22,1,.36,1)"});stageAnimation.onfinish=()=>{stageAnimation=null};}
 }
}));
if($("planner")){
let amount=10,currency="USD",custom=false;
const fmt=n=>new Intl.NumberFormat(currency==="USD"?"en-US":"es-PE",{style:"currency",currency,maximumFractionDigits:2,minimumFractionDigits:0}).format(n);
const current=()=>custom?Number($("amount").value):amount;
function refresh(){syncFund();const n=current();$("donateSubmit").textContent=tr("Donar ","Donate ")+(Number.isFinite(n)&&n>0?fmt(n):"")+" →";$("donateSubmit").disabled=!(Number.isFinite(n)&&n>=1&&n<=1000000);$("result").textContent=""}
function pick(v){custom=v==="custom";if(!custom)amount=Number(v);$("customLabel").hidden=!custom;$("amount").required=custom;document.querySelectorAll("[data-amount]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.amount===v)));refresh();if(custom)$("amount").focus()}
document.querySelectorAll("[data-amount]").forEach(b=>b.addEventListener("click",()=>pick(b.dataset.amount)));
document.querySelectorAll('[name="donate-currency"]').forEach(b=>b.addEventListener("change",()=>{currency=b.value;document.querySelectorAll("[data-amount]").forEach(el=>{if(el.dataset.amount!=="custom")el.textContent=fmt(Number(el.dataset.amount))});refresh()}));
$("amount").addEventListener("input",refresh);$("kind").addEventListener("change",refresh);
document.querySelectorAll("[data-kind]").forEach(a=>a.addEventListener("click",()=>{$("kind").value=a.dataset.kind;refresh()}));
$("planner").addEventListener("submit",e=>{e.preventDefault();const n=current();if(!Number.isFinite(n)||n<1||n>1000000)return;$("result").textContent=tr("Aporte seleccionado: ","Selected contribution: ")+fmt(n)+" · "+$("kind").selectedOptions[0].textContent+"\n"+tr("Demostración finalizada. No se ha realizado ningún cobro.","Demo complete. No payment was collected.")});
const params=new URLSearchParams(location.search);const requestedCurrency=params.get("currency");if(["USD","PEN"].includes(requestedCurrency)){const radio=[...document.querySelectorAll('[name="donate-currency"]')].find(x=>x.value===requestedCurrency);if(radio){radio.checked=true;currency=requestedCurrency;document.querySelectorAll("[data-amount]").forEach(el=>{if(el.dataset.amount!=="custom")el.textContent=fmt(Number(el.dataset.amount));});}}
const raw=params.get("amount"),requestedAmount=Number(raw);if(raw!==null&&Number.isFinite(requestedAmount)&&requestedAmount>=1&&requestedAmount<=1000000){const preset=[...document.querySelectorAll("[data-amount]")].find(b=>b.dataset.amount===String(requestedAmount));if(preset)pick(preset.dataset.amount);else{$("amount").value=String(requestedAmount);pick("custom");}}else pick("10");
const requested=params.get("fund");if(requested&&[...$("kind").options].some(o=>o.value===requested)){$("kind").value=requested;refresh();}
}
const cfg=window.ONG_DONATIONS||{demo:true,accounts:[]};
const accounts=(cfg.accounts||[]).filter(a=>a.verified===true&&cfg.beneficiary&&a.beneficiary===cfg.beneficiary&&a.bank&&a.account&&a.cci&&/^(USD|PEN)$/.test(a.currency));
if(!cfg.demo&&accounts.length&&$("bankAccounts")){const root=$("bankAccounts");root.replaceChildren();for(const a of accounts){const article=document.createElement("article");const title=document.createElement("h3");title.textContent=a.currency==="USD"?tr("Cuenta en dólares","US dollar account"):tr("Cuenta en soles","Peruvian sol account");article.append(title);const dl=document.createElement("dl");for(const [k,v] of [[tr("Banco","Bank"),a.bank],[tr("Titular","Beneficiary"),a.beneficiary],[tr("Cuenta","Account"),a.account],["CCI",a.cci],["SWIFT",a.swift]]){if(!v)continue;const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=k;dd.textContent=v;if(v===a.account||v===a.cci){const b=document.createElement("button");b.type="button";b.textContent=tr("Copiar","Copy");b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(v);b.textContent=tr("Copiado","Copied")}catch{b.textContent=tr("Selecciona para copiar","Select to copy")}});dd.append(" ",b)}dl.append(dt,dd)}article.append(dl);root.append(article)}}
document.querySelectorAll("img").forEach(img=>{const fail=()=>{const f=img.closest("figure");if(f)f.hidden=true};img.addEventListener("error",fail);if(img.complete&&!img.naturalWidth)fail()});
/* Motion enhancement: no scroll interception, no external libraries, no hidden content without JS. */
const hero=document.querySelector(".hero"),photo=document.querySelector(".hero-image img");
const headline=hero?.querySelector("h1"),ribbon=hero?.querySelector(".ribbon"),thread=hero?.querySelector(".thread");
const process=document.querySelector(".process-connector path");
const media=Array.from(document.querySelectorAll(".program .media"));
if(headline){const lines=headline.innerHTML.split(/<br\s*\/?\s*>/i);if(lines.length===2){headline.innerHTML=lines.map((line,i)=>'<span class="kinetic-line"><span style="--line-i:'+i+'">'+line+'</span></span>').join("");}}
if(photo&&!photo.parentElement.classList.contains("image-window")){const windowEl=document.createElement("div");windowEl.className="image-window";photo.before(windowEl);windowEl.append(photo);}
fundPanels.forEach((panel,i)=>{const mask=document.createElement("span");mask.className="fund-mask";mask.setAttribute("aria-hidden","true");panel.append(mask);panel.querySelectorAll("h3, :scope > p, li, :scope > a").forEach((el,j)=>el.style.setProperty("--seq",String(j)));});
document.querySelectorAll(".process-item").forEach((el,i)=>el.style.setProperty("--step-i",String(i)));
const meter=document.createElement("div");meter.className="scroll-meter";meter.setAttribute("aria-hidden","true");meter.append(document.createElement("span"));document.body.append(meter);
let pathLength=0;try{pathLength=process?.getTotalLength()||0}catch{}
if(pathLength)process.style.setProperty("--trace-length",String(pathLength));
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const mix=(a,b,t)=>a+(b-a)*t;
let frame=0,px=0,py=0,tx=0,ty=0;
const pointer=matchMedia("(pointer:fine)");
let observer;
function clearMotion(){
 if(stageAnimation){stageAnimation.cancel();stageAnimation=null;}
 document.body.classList.remove("motion-ready");
 document.querySelectorAll("[data-reveal]").forEach(el=>el.classList.add("visible"));
 if(hero){["--fluid-x","--fluid-y","--fluid-angle","--fluid-radius","--copy-shift","--image-shift","--photo-scale","--frame-shift","--frame-rotate","--cut"].forEach(k=>hero.style.removeProperty(k));}
 media.forEach(el=>el.style.removeProperty("--program-scale"));
 if(process)process.style.setProperty("--trace-offset","0");
 if(ribbon)ribbon.setAttribute("d","M-100 710 C250 130 500 100 690 380 S1050 780 1550 120");
 if(thread)thread.setAttribute("d","M-80 750 C240 160 520 140 720 420 S1100 800 1500 160");
 fundPanels.forEach(p=>p.classList.remove("motion-enter"));
}
function render(){
 frame=0;if(!canMove())return;
 const viewport=window.innerHeight||document.documentElement.clientHeight;
 const doc=document.documentElement;const progress=clamp(window.scrollY/Math.max(1,doc.scrollHeight-viewport));
 meter.style.setProperty("--scroll-progress",String(progress));
 px=mix(px,tx,.16);py=mix(py,ty,.16);
 if(hero){const b=hero.getBoundingClientRect();if(b.bottom>0&&b.top<viewport){
 const t=clamp(-b.top/Math.max(1,b.height));const n=(v)=>Math.round(v);
 hero.style.setProperty("--copy-shift",n(t*70)+"px");
 hero.style.setProperty("--image-shift",n(-t*32)+"px");
 hero.style.setProperty("--photo-scale",(1+t*.09).toFixed(3));
 hero.style.setProperty("--frame-shift",n(px*12+t*26)+"px");
 hero.style.setProperty("--frame-rotate",(3-t*5+px*2).toFixed(2)+"deg");
 hero.style.setProperty("--fluid-x",n(px*24-t*35)+"px");
 hero.style.setProperty("--fluid-y",n(py*18+t*40)+"px");
 hero.style.setProperty("--fluid-angle",(-12+t*30+px*5).toFixed(2)+"deg");
 hero.style.setProperty("--cut",(88+10*t).toFixed(1)+"%");
 if(ribbon)ribbon.setAttribute("d","M-100 "+n(710-120*t)+" C"+n(250+40*px)+" "+n(130+130*t+25*py)+" "+n(500-80*t)+" "+n(100+180*t)+" 690 "+n(380-120*t)+" S1050 "+n(780-290*t)+" 1550 "+n(120+300*t));
 if(thread)thread.setAttribute("d","M-80 "+n(750-120*t)+" C"+n(240+40*px)+" "+n(160+130*t+25*py)+" "+n(520-80*t)+" "+n(140+180*t)+" 720 "+n(420-120*t)+" S1100 "+n(800-290*t)+" 1500 "+n(160+300*t));
 }}
 media.forEach(el=>{const b=el.getBoundingClientRect();if(b.bottom>=0&&b.top<=viewport){const t=clamp((viewport-b.top)/(viewport+b.height));el.style.setProperty("--program-scale",(1.02+.10*Math.sin(t*Math.PI)).toFixed(3));}});
 if(process&&pathLength){const b=process.getBoundingClientRect();const t=clamp((viewport*.9-b.top)/(viewport*.52));process.style.setProperty("--trace-offset",String(pathLength*(1-t)));}
 if(Math.abs(tx-px)>.02||Math.abs(ty-py)>.02)queue();
}
function queue(){if(!frame&&canMove())frame=requestAnimationFrame(render)}
function enable(){if(!canMove()){clearMotion();return;}
 if("IntersectionObserver" in window&&!observer){document.body.classList.add("motion-ready");observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll("[data-reveal]").forEach(el=>observer.observe(el));}
 queue();
}
if(hero){hero.addEventListener("pointermove",e=>{if(!pointer.matches||!canMove())return;const b=hero.getBoundingClientRect();tx=clamp((e.clientX-b.left)/b.width*2-1,-1,1);ty=clamp((e.clientY-b.top)/b.height*2-1,-1,1);queue()},{passive:true});hero.addEventListener("pointerleave",()=>{tx=ty=0;queue()},{passive:true});}
window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue,{passive:true});
prefersReduced.addEventListener?.("change",()=>{if(canMove())enable();else clearMotion()});
$("motion-toggle")?.addEventListener("click",()=>requestAnimationFrame(()=>{if(canMove()){queue()}else clearMotion()}));
enable();
})();