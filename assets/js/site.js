/* Adoud Education & Digital – shared UI (language switcher, navigation, search, library). No tracking, no personal data. */
(function(){
"use strict";
var D=document, root=D.documentElement, LANG=root.lang, KEY="adoud-lang";
function store(v){try{localStorage.setItem(KEY,v)}catch(e){}}
function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function closeAll(except){D.querySelectorAll(".lang.open,.dd.open").forEach(function(el){if(el!==except){el.classList.remove("open");var b=el.querySelector("button");if(b)b.setAttribute("aria-expanded","false")}})}
// Popovers: language switcher + services dropdown
D.querySelectorAll(".lang,.dd").forEach(function(box){
 var btn=box.querySelector("button");
 btn.addEventListener("click",function(e){e.stopPropagation();var o=!box.classList.contains("open");closeAll(box);box.classList.toggle("open",o);btn.setAttribute("aria-expanded",String(o));if(o){var f=box.querySelector("a");if(f&&e.detail===0)f.focus()}});
 box.addEventListener("keydown",function(e){if(e.key==="Escape"){box.classList.remove("open");btn.setAttribute("aria-expanded","false");btn.focus()}});
});
D.addEventListener("click",function(){closeAll(null)});
// Remember language choice when the user switches
function langLinks(){var p=new URLSearchParams(location.search);p.delete("lang");var q=p.toString();D.querySelectorAll("[data-setlang]").forEach(function(a){a.setAttribute("href",a.getAttribute("href").split(/[?#]/)[0]+(q?"?"+q:"")+location.hash)})}
langLinks();addEventListener("hashchange",langLinks);
D.querySelectorAll("[data-setlang]").forEach(function(a){a.addEventListener("click",function(){langLinks();store(a.getAttribute("data-setlang"))})});
// Mobile menu
var mb=D.querySelector(".menu-btn"),mn=D.getElementById("mnav");
if(mb&&mn){mb.addEventListener("click",function(){var o=!mn.classList.contains("open");mn.classList.toggle("open",o);mb.setAttribute("aria-expanded",String(o));mb.setAttribute("aria-label",o?mb.dataset.close:mb.dataset.open);mb.innerHTML=o?mb.dataset.iconClose:mb.dataset.iconOpen})}
// Suggest another language (only on German pages for first-time visitors whose browser prefers another site language)
var hint=D.getElementById("lang-hint");
if(hint&&!sessionStorage.getItem("adoud-hint")){
 var nav=(navigator.languages||[navigator.language||""]).map(function(x){return String(x).slice(0,2)});
 var pick=null;for(var i=0;i<nav.length;i++){if(nav[i]==="de")break;if(nav[i]==="kmr")nav[i]="ku";if(["ar","en","tr","fr","ku","uk","fa"].indexOf(nav[i])>=0){pick=nav[i];break}}
 if(pick&&pick!==LANG&&hint.querySelector('[data-for="'+pick+'"]')){hint.hidden=false;hint.querySelectorAll("[data-for]").forEach(function(p){p.hidden=p.dataset.for!==pick})}
 hint.querySelectorAll(".x").forEach(function(x){x.addEventListener("click",function(){hint.hidden=true;try{sessionStorage.setItem("adoud-hint","1")}catch(e){}})});
}
// Year
D.querySelectorAll("[data-year]").forEach(function(el){el.textContent=el.textContent.replace(/\{year\}|\b20\d\d\b/,new Date().getFullYear())});
// Clear stored language (cookie page)
D.querySelectorAll("[data-clear-storage]").forEach(function(b){b.addEventListener("click",function(){try{localStorage.removeItem(KEY)}catch(e){}var s=b.parentNode.querySelector(".clear-status");if(s)s.textContent="✓"})});
// Plural forms "one||few||many" (Ukrainian); other languages use a single form
function plural(s,n){var f=s.split("||");if(f.length<2)return s;var c="other";try{c=new Intl.PluralRules(LANG).select(n)}catch(e){}return f[c==="one"?0:c==="few"?1:f.length-1]}
// Site search
var sf=D.getElementById("site-search");
if(sf){var q=sf.querySelector("input"),out=D.getElementById("results"),cnt=D.getElementById("count"),idx=null;
 var norm=function(s){return String(s).replace(/\u0640/g,"").toLowerCase().replace(/ß/g,"ss").replace(/ı/g,"i").normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/ة/g,"ه").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/\u200c/g," ").replace(/[۰-۹]/g,function(c){return String(c.charCodeAt(0)-1776)}).replace(/[’'`´ʼ‘]/g,"'").replace(/\s+/g," ")};
 // Suchwort in der Adresse halten, damit es Sprachwechsel und Neuladen übersteht
 function keepQ(){var p=new URLSearchParams(location.search);if(q.value.trim())p.set("q",q.value);else p.delete("q");var s=p.toString();history.replaceState(history.state,"",location.pathname+(s?"?"+s:"")+location.hash);langLinks()}
 // norm() hat й/ї bereits zu и/і vereinfacht; die Endungen unten stehen deshalb in dieser Form
 // Ukrainisch: Fallendungen (книга/книги, мова/мови) und «штучний інтелект» in jedem Fall = «ШІ»
 var UK=LANG==="uk",AI=/штучн[а-яієґ]+ інтелект[а-яієґ]*(?: ші)?/g,SUF=/(?:ями|ами|ові|еві|ого|ому|ими|іи|ии|ою|ею|єю|ах|ях|ів|еи|ом|ем|єм|им|их|оі|ую|ю|а|я|и|і|у|о|е|є|ь)$/,RX={};
 function nx(s){s=norm(s);return UK?s.replace(AI,"$& ші"):s}
 function inflected(h,w){if(!RX[w])RX[w]=new RegExp("(^|[^\\p{L}])"+w.split(" ").map(function(x){var s=x.replace(SUF,"");if(s.length<3)s=x;return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\p{L}{0,4}"}).join(" ")+"($|[^\\p{L}])","u");return RX[w].test(h)}
 function run(){var t=norm(q.value.trim());if(UK)t=t.replace(AI,"ші");out.innerHTML="";cnt.textContent="";if(!t||!idx)return;var terms=t.split(/\s+/);
  var bare=function(w){return LANG!=="fa"&&w.length>4?w.replace(/^ال/,""):w},has=function(h,w){w=bare(w);if(UK&&w.length>3&&inflected(h,w))return true;var u=w.replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u");if(u!==w&&w.length>3&&h.indexOf(u)>-1)return true;if(w.length>3)return h.indexOf(w)>-1;return new RegExp("(^|[^\\p{L}])(?:وال|بال|لل|ال|و|ب|ل)?"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[^\\p{L}])","u").test(h)};
  // Rangfolge (Audit 12/2026): exakter Titel/Bereichsname > Titel > Marken-/Schlagwort > Zwischenüberschrift > Beschreibung > Text; Startseite ohne Vorrang
  var exact=function(x){return (UK?x.replace(AI,"ші"):x).split(/\s*[·–|]\s*/).some(function(y){return bare(y)===bare(t)})},sc=function(p){var T=nx(p.t),W=nx(p.w||""),Hh=nx(p.h||""),Dd=nx(p.d),s=0;
   if(exact(T)||exact(W))s+=200;else if(has(T,t))s+=80;else if(has(W,t))s+=60;else if(exact(Hh))s+=20;
   terms.forEach(function(w){s+=has(T,w)?12:has(W,w)?10:has(Hh,w)?6:has(Dd,w)?4:1});if(p.home)s-=30;
   // Absicht: Rechtsseiten nur vorn, wenn gezielt danach gesucht wird; sonst Bereich > Kurs > Werkzeug > Artikel
   if(p.c==="legal"){if(!(exact(W)||has(W,t)))s-=120}else s+=({service:14,course:10,tool:3,article:1,info:0}[p.c]||0);return s};
  // «الخصوصية» وحدها = Datenschutz؛ «الدروس الخصوصية» صفة لا تُحتسب تطابقاً إلا إذا كتب المستخدم «دروس/حصص» أيضاً
  var COL=/(^|\s)(?:وال|بال|لل|ال|و|ب|ل)?(?:دروس|حصص|دوره|دورات|معلم|مدرس)\s+(?:ال)?خصوصي[هة]?/g,col=LANG!=="fa"&&!/(دروس|حصص|دوره|دورات|معلم|مدرس)/.test(t);
  var hits=idx.filter(function(p){var h=nx(p.t+" "+p.d+" "+p.k+" "+(p.w||"")+" "+(p.h||""));if(col)h=h.replace(COL," ");return terms.every(function(w){return has(h,w)})}).map(function(p,i){return [sc(p),i,p]}).sort(function(a,b){return b[0]-a[0]||a[1]-b[1]}).map(function(x){return x[2]}).filter(function(p,i,A){return A.findIndex(function(o){return o.u===p.u})===i});
  // Persisch: ohne Halbabstand zusammengeschriebene Wörter (نرمافزار) ebenfalls finden
  if(LANG==="fa"&&!hits.length&&t.length>4){var tj=t.replace(/ /g,"");hits=idx.filter(function(p){return norm(p.t+" "+p.d+" "+(p.w||"")+" "+(p.h||"")).replace(/ /g,"").indexOf(tj)>-1})}
  cnt.textContent=hits.length?plural(sf.dataset.count,hits.length).replace("{n}",new Intl.NumberFormat(LANG==="fa"?"fa-u-nu-latn":LANG).format(hits.length)):sf.dataset.none;
  if(!hits.length&&sf.dataset.sugg){sf.dataset.sugg.split(";").forEach(function(x){var p=x.split("|"),li=D.createElement("li"),a=D.createElement("a"),s=D.createElement("strong");a.href=p[1];s.textContent=p[0];a.appendChild(s);li.className="sugg";li.appendChild(a);out.appendChild(li)})}
  hits.forEach(function(p){var li=D.createElement("li"),a=D.createElement("a"),s=D.createElement("strong"),sp=D.createElement("span");a.href=p.u;s.textContent=p.t;sp.textContent=p.d;a.appendChild(s);a.appendChild(sp);li.appendChild(a);out.appendChild(li)});
  if(sf.dataset.dict&&!(LANG==="fa"&&/[\u0600-\u06FF]/.test(q.value))&&/^(?:[A-Za-zÄÖÜäöüß\-]{2,30}|[\u0600-\u06FF]{2,30})(?: (?:[A-Za-zÄÖÜäöüß\-]{1,30}|[\u0600-\u06FF]{1,30})){0,2}$/.test(q.value.trim())){var dl=D.createElement("li"),da=D.createElement("a"),ds=D.createElement("strong");da.href=sf.dataset.dict+encodeURIComponent(q.value.trim());ds.textContent=sf.dataset.dtxt.replace("{q}",q.value.trim());da.appendChild(ds);dl.className="dict-hit";dl.appendChild(da);if(hits.length<=3)out.insertBefore(dl,out.firstChild);else out.appendChild(dl)}
 }
 fetch(sf.dataset.index).then(function(r){return r.json()}).then(function(j){idx=j;var m=location.search.match(/[?&]q=([^&]*)/);if(m){q.value=decodeURIComponent(m[1].replace(/\+/g," "))}run()}).catch(function(){});
 sf.addEventListener("submit",function(e){e.preventDefault();run();keepQ()});
 q.addEventListener("input",function(){run();keepQ()});
}
// Digital library filter
var lib=D.getElementById("library");
if(lib){var items=[].slice.call(lib.querySelectorAll("[data-item]")),ls=D.getElementById("lib-q"),sels=[].slice.call(D.querySelectorAll("[data-filter]")),empty=D.getElementById("lib-empty");
 function f(){var t=(ls.value||"").toLowerCase(),n=0;items.forEach(function(it){var ok=it.textContent.toLowerCase().indexOf(t)>-1;sels.forEach(function(s){if(s.value&&it.dataset[s.dataset.filter].indexOf(s.value)<0)ok=false});it.hidden=!ok;if(ok)n++});empty.hidden=n>0}
 ls.addEventListener("input",f);sels.forEach(function(s){s.addEventListener("change",f)});
}
})();
/* Elternweg-Finder: baut nur einen Link, sendet nichts */
(function(){var f=document.querySelector("form.finder");if(!f)return;
f.addEventListener("submit",function(e){e.preventDefault();
 var v=[].map.call(f.querySelectorAll("select"),function(s){return s.value});
 var svc=[];try{svc=JSON.parse(f.dataset.svc)}catch(x){}
 var note=f.dataset.prefix+": "+v.join(" · ");
 location.href=f.dataset.href+"&note="+encodeURIComponent(note)+"#contact-form";});
})();
