const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],by=id=>MEN.find(m=>m.id===id);
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const DRAGONS=PAIRS.map(p=>p[1]),isD=id=>DRAGONS.includes(id);
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});

// ---- the windows, the chains and the coffin
const links=(()=>{let l="",r="";for(let i=0;i<13;i++){const x=22+i*29.7,t=(x-200)/178,y=14+34*(1-t*t);if(i===6)continue;
 const a=-t*21*(1)+0,s=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})">${i%2?'<rect x="-19" y="-4" width="38" height="8" rx="4" fill="#8d939b" stroke="#23272c" stroke-width="2"/>':'<rect x="-19" y="-9" width="38" height="18" rx="9" fill="none" stroke="#23272c" stroke-width="10"/><rect x="-19" y="-9" width="38" height="18" rx="9" fill="none" stroke="#a9b0b8" stroke-width="6"/>'}</g>`;i<6?l+=s:r+=s}
 return `<svg class="chain" viewBox="0 0 400 62" aria-hidden="true"><g class="half l">${l}</g><g class="half r">${r}</g></svg>`})();
const padlock='<svg viewBox="0 0 64 72" aria-hidden="true"><path class="sh" d="M16 36V22a16 16 0 0 1 32 0v14" fill="none" stroke="#c9ced4" stroke-width="8"/><rect x="6" y="32" width="52" height="38" rx="6" fill="#e2b44c" stroke="#5d430f" stroke-width="3"/><path d="M32 43a6 6 0 0 0-3 11l-2 9h10l-2-9a6 6 0 0 0-3-11z" fill="#3b2a08"/></svg>';
const knocker='<svg viewBox="0 0 64 72" aria-hidden="true"><rect x="4" y="2" width="56" height="68" rx="4" fill="#2f6fd0" stroke="#122c55" stroke-width="3"/><g class="sh"><circle cx="32" cy="40" r="15" fill="none" stroke="#e2b44c" stroke-width="6"/></g><circle cx="32" cy="23" r="8" fill="#e2b44c" stroke="#5d430f" stroke-width="2"/></svg>';
let open=new Set;try{open=new Set(JSON.parse(localStorage.getItem("aldermoor")||"[]"))}catch{}
const foil='<svg class="foil" viewBox="0 0 40 40" aria-hidden="true"><g fill="#c4bdad"><circle cx="20" cy="11" r="9"/><circle cx="20" cy="29" r="9"/><circle cx="11" cy="20" r="9"/><circle cx="29" cy="20" r="9"/></g><g fill="#e2b44c"><circle cx="20" cy="12" r="5"/><circle cx="20" cy="28" r="5"/><circle cx="12" cy="20" r="5"/><circle cx="28" cy="20" r="5"/></g></svg>';
$(".pairs").innerHTML=PAIRS.map(([a,b,t])=>{const m=by(a),d=by(b),k=b==="balthazar";
 return `<article class="pair" data-p="${b}"><div class="lights"><a class="light" href="#${a}" aria-label="${m.name}"><span><img src="img/men/${a}.jpg" alt="" loading="lazy"></span></a><a class="light" href="#${b}" aria-label="${d.name}"><span><img src="img/men/${b}.jpg" alt="" loading="lazy"><img class="wyrm" src="img/dragons/${b}.jpg" alt="" loading="lazy"></span></a>${foil}${k?"":links}<button class="lock" aria-pressed="false" aria-label="${k?"Knock on Balthazar's door":"Open "+d.s+"'s collar"}">${k?knocker:padlock}</button></div>
 <div class="names"><a href="#${a}">${m.s}<small>${m.title}</small></a><a href="#${b}">${d.s}<small>${d.title}</small></a></div><p class="fate" hidden>${t}</p></article>`}).join("");
const cof=$(".coffin");
function tally(){const n=open.size,all=n===8;$$(".pair").forEach(p=>{const o=open.has(p.dataset.p);p.classList.toggle("open",o);$(".lock",p).setAttribute("aria-pressed",o);$(".fate",p).hidden=!o});
 $$(".fl",cof).forEach((f,i)=>f.classList.toggle("on",i<n));cof.classList.toggle("open",all);
 $("h3",cof).textContent=all?"Well, go on, look":"It's nailed shut";
 $("p",cof).textContent=all?"It's empty. It always was. There's just a cork at the bottom, and it smells of absolutely terrible wine.":n?`${n===1?"One dragon's":n+" dragons are"} loose. Let the rest of them out, and somebody'll come and open it.`:"Let all of the dragons out, and one of them will take the lid off for you.";
 $(".plain",cof).textContent=all?"Lock them all up again":"Just let them all out";
 try{localStorage.setItem("aldermoor",JSON.stringify([...open]))}catch{}}
$(".pairs").addEventListener("click",e=>{const l=e.target.closest(".lock");if(!l)return;const p=l.closest(".pair"),id=p.dataset.p;
 if(open.has(id))open.delete(id);else{open.add(id);p.classList.add("flash");setTimeout(()=>p.classList.remove("flash"),1200)}tally()});
$(".plain",cof).onclick=()=>{open=open.size===8?new Set:new Set(DRAGONS);tally()};tally();

// ---- snow
(()=>{if(still)return;const c=$("#snow"),x=c.getContext("2d");let w,h,on=true;const F=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*2,s:.3+Math.random()*.7,p:Math.random()*6}));
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)};size();addEventListener("resize",size);
 function draw(t){if(!on)return;x.clearRect(0,0,w,h);x.fillStyle="#fff";for(const f of F){const y=(f.y*h+t*.035*f.s)%h,px=f.x*w+Math.sin(t*.0006+f.p)*16;x.globalAlpha=.3+f.r*.24;x.beginPath();x.arc(px,y,f.r,0,7);x.fill()}requestAnimationFrame(draw)}
 new IntersectionObserver(e=>{const was=on;on=e[0].isIntersecting;if(on&&!was)requestAnimationFrame(draw)}).observe(c);requestAnimationFrame(draw)})();

// ---- each man's own page
const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).s}</button><br>${v}</li>`).join("")}</ul>`;
const FRAMED=window.FRAMED||[];
const TITLE=document.title,dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const d=isD(m.id),link=(window.BOT_LINKS||{})[m.id],i=MEN.indexOf(m),n=MEN[i+1],pr=PAIRS.find(p=>p.includes(m.id)),other=by(pr[d?0:1]);
 dlg.className=FRAMED.includes(m.id)?"framed f-"+m.id:"";
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="show"><div class="pic"><img src="img/men/${m.id}.jpg" alt="${m.name}">${d?`<img class="wyrm" src="img/dragons/${m.id}.jpg" alt="${m.name} as a dragon">`:""}</div>${d?`<button class="shiftb" aria-pressed="false">Make him a dragon</button>`:""}</div><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p class="ti">${m.title}. ${m.looks}.</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.last?'<p class="warn">Leave him until last. Everybody turns up at the end of his.</p>':m.id==="aurelian"?'<p class="warn">Keep his tenth greeting back until you\'ve played the others.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.s}</a>`:""}
 <video class="mban" ${matchMedia("(prefers-reduced-motion:reduce)").matches?"":"autoplay"} muted loop playsinline preload="metadata" src="img/banners/${m.id}.mp4?v=2" poster="img/banners/${m.id}.jpg?v=2" aria-hidden="true"></video>
 <p class="said">"${m.quote}"</p>

 <h3>${d?(m.last?"The man who read to him":"The man who got him"):(m.id==="aurelian"?"The dragon who listened":"The dragon he got")}</h3><p>${pr[2]}</p>
 <h3>Everybody else</h3>${ties(m)}
 ${n?`<button class="next" data-man="${n.id}"><img src="img/faces/${n.id}.jpg" alt=""><span>Next in the story<b>${n.name}</b></span></button>`:""}</div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;snap();document.title=m.name+" | "+TITLE}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))return dlg.close();
 const s=e.target.closest(".shiftb");if(s){const o=dlg.querySelector(".pic").classList.toggle("shift");s.textContent=o?"Bring him back":"Make him a dragon";s.setAttribute("aria-pressed",o)}});
dlg.addEventListener("close",()=>{document.title=TITLE;if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
// make a framed page or section a whole number of middle pieces tall, so the painted sides join up with the bottom
function snap(box,el){box=box&&box.nodeType?box:dlg;el=el||$("#prof .prof");if(!el||!box.classList.contains("framed"))return;
 el.style.minHeight="";const c=getComputedStyle(box),i=document.createElement("i");i.style.cssText="position:absolute;width:var(--fw)";el.append(i);const f=i.offsetWidth;i.remove();
 const v=k=>parseFloat(c.getPropertyValue(k))*f,H=Math.max(el.offsetHeight,box===dlg?dlg.clientHeight:0),m=v("--m"),r=H-v("--t")-v("--b");
 if(m<f*.6)el.style.minHeight=v("--t")+v("--b")+Math.max(0,Math.ceil(r/m-.02))*m+"px"}
addEventListener("resize",()=>snap());
if(window.ResizeObserver){const ro=new ResizeObserver(es=>es.forEach(e=>{const s=e.target.parentNode;snap(s,s)}));document.querySelectorAll(".sec.framed>.wrap").forEach(w=>ro.observe(w))}
addEventListener("hashchange",show);show();

// ---- where to start
const mb=$(".mood"),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{rootMargin:"80px"});
mb.insertAdjacentHTML("afterend",'<p class="say lede"></p>');
function mood(k){$$("button",mb).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));io.disconnect();$(".say").textContent=MOODS[k][2];
 $(".picks").innerHTML=MOODS[k][1].map(by).map(m=>`<button class="pick" data-man="${m.id}" aria-label="${m.name}, ${m.title}"><video src="img/banners/${m.id}.mp4?v=2" poster="img/banners/${m.id}.jpg?v=2" muted loop playsinline preload="none"></video><span>${m.hook}</span></button>`).join("");
 if(!still)$$(".picks video").forEach(v=>{v.muted=true;io.observe(v)})}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("funny");
$(".order").innerHTML=MEN.map(m=>`<li class="${isD(m.id)?"dr":""}"><button data-man="${m.id}"><img src="img/faces/${m.id}.jpg" alt="" loading="lazy" width="160" height="160"><span><b>${m.name}</b><span>${m.when}</span></span></button></li>`).join("");

// ---- the map
const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
function place(p){$$(".pin",ms).forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 $(".place").innerHTML=`${(window.SCENES||[]).includes(p.id)?`<img src="img/scenes/${p.id}.jpg" alt="${p.name}">`:""}<h3>${p.name}</h3><p>${p.text}</p>${p.who.map(w=>`<button class="meet" data-man="${w}">Meet ${by(w).s}</button>`).join("")}`}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="20" fill="transparent"/><circle class="h" r="13"/><circle class="c" r="8"/>';press(g,()=>place(p));ms.append(g)}
place(by&&PLACES.find(p=>p.id==="carrow"));

// ---- who knows who
const ws=$("#websvg"),pos={},seen=new Set;
ws.innerHTML='<defs><clipPath id="d1"><circle r="46"/></clipPath><clipPath id="d2"><circle r="38"/></clipPath></defs>';
PAIRS.forEach(([a,b],i)=>{const t=i/8*Math.PI*2-Math.PI/2;pos[a]=[320+Math.cos(t)*264,310+Math.sin(t)*258];const u=t+.39;pos[b]=[320+Math.cos(u)*146,316+Math.sin(u)*146]});
const tie=(a,b)=>{const k=[a,b].sort().join();if(seen.has(k))return;seen.add(k);const l=document.createElementNS(NS,"path"),[x,y]=pos[a],[u,v]=pos[b];l.setAttribute("d",`M${x} ${y}Q320 316 ${u} ${v}`);if(PAIRS.some(p=>p.includes(a)&&p.includes(b)))l.setAttribute("d",`M${x} ${y}L${u} ${v}`);l.setAttribute("class","tie");l.dataset.k=k;ws.append(l)};
for(const m of MEN)for(const k in m.ties)tie(m.id,k);
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of MEN){const d=isD(m.id),r=d?38:46,g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node"+(d?" dr":""));g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<image href="img/faces/${m.id}.jpg" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" clip-path="url(#d${d?2:1})"/><circle r="${r}"/><text y="${r+25}">${m.s}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){$$(".tie",ws).forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));
 $$(".node",ws).forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);
 $(".webtext").innerHTML=`<h3>${m.s}</h3>${ties(m)}${back.length?`<p class="also">Also mixed up with ${back.map(o=>`<button data-man="${o.id}">${o.s}</button>`).join(", ")}.</p>`:""}`}
web(by("hadrian"));

// ---- the secrets
$(".lids").innerHTML=SECRETS.map(([id,q,a])=>`<button class="lid2" aria-expanded="false"><svg viewBox="0 0 44 64" aria-hidden="true"><path d="M13 2h18l11 18-9 42H11L2 20z" fill="#020605" stroke="#6b4a2f" stroke-width="3"/><g class="top"><path d="M13 2h18l11 18-9 42H11L2 20z" fill="#7d5636" stroke="#a87848" stroke-width="2"/><path d="M22 12v30M14 21h16" stroke="#e2b44c" stroke-width="4"/></g></svg><span><b>${q}</b><small>Spoils ${by(id).s}</small><span class="truth">${a}</span></span></button>`).join("");
$(".lids").addEventListener("click",e=>{const b=e.target.closest(".lid2");b&&b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")});
