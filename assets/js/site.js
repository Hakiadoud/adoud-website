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
D.querySelectorAll("[data-setlang]").forEach(function(a){var q=location.search.replace(/([?&])lang=[^&]*&?/,"$1").replace(/[?&]$/,"");if((q||location.hash)&&a.getAttribute("href").indexOf("?")<0)a.setAttribute("href",a.getAttribute("href").split("#")[0]+q+location.hash);a.addEventListener("click",function(){store(a.getAttribute("data-setlang"))})});
// Mobile menu
var mb=D.querySelector(".menu-btn"),mn=D.getElementById("mnav");
if(mb&&mn){mb.addEventListener("click",function(){var o=!mn.classList.contains("open");mn.classList.toggle("open",o);mb.setAttribute("aria-expanded",String(o));mb.setAttribute("aria-label",o?mb.dataset.close:mb.dataset.open);mb.innerHTML=o?mb.dataset.iconClose:mb.dataset.iconOpen})}
// Suggest another language (only on German pages for first-time visitors whose browser prefers ar/en)
var hint=D.getElementById("lang-hint");
if(hint&&!sessionStorage.getItem("adoud-hint")){
 var nav=(navigator.languages||[navigator.language||""]).map(function(x){return String(x).slice(0,2)});
 var pick=null;for(var i=0;i<nav.length;i++){if(nav[i]==="de")break;if(nav[i]==="kmr")nav[i]="ku";if(["ar","en","tr","fr","ku"].indexOf(nav[i])>=0){pick=nav[i];break}}
 if(pick&&pick!==LANG&&hint.querySelector('[data-for="'+pick+'"]')){hint.hidden=false;hint.querySelectorAll("[data-for]").forEach(function(p){p.hidden=p.dataset.for!==pick})}
 hint.querySelectorAll(".x").forEach(function(x){x.addEventListener("click",function(){hint.hidden=true;try{sessionStorage.setItem("adoud-hint","1")}catch(e){}})});
}
// Year
D.querySelectorAll("[data-year]").forEach(function(el){el.textContent=el.textContent.replace("{year}",new Date().getFullYear())});
// Clear stored language (cookie page)
D.querySelectorAll("[data-clear-storage]").forEach(function(b){b.addEventListener("click",function(){try{localStorage.removeItem(KEY)}catch(e){}var s=b.parentNode.querySelector(".clear-status");if(s)s.textContent="✓"})});
// Site search
var sf=D.getElementById("site-search");
if(sf){var q=sf.querySelector("input"),out=D.getElementById("results"),cnt=D.getElementById("count"),idx=null;
 var norm=function(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")};
 function run(){var t=norm(q.value.trim());out.innerHTML="";cnt.textContent="";if(!t||!idx)return;var terms=t.split(/\s+/);
  var hits=idx.filter(function(p){var h=norm(p.t+" "+p.d+" "+p.k);return terms.every(function(w){return h.indexOf(w)>-1})});
  cnt.textContent=hits.length?sf.dataset.count.replace("{n}",new Intl.NumberFormat(root.lang).format(hits.length)):sf.dataset.none;
  hits.slice(0,40).forEach(function(p){var li=D.createElement("li"),a=D.createElement("a"),s=D.createElement("strong"),sp=D.createElement("span");a.href=p.u;s.textContent=p.t;sp.textContent=p.d;a.appendChild(s);a.appendChild(sp);li.appendChild(a);out.appendChild(li)});
 }
 fetch(sf.dataset.index).then(function(r){return r.json()}).then(function(j){idx=j;var m=location.search.match(/[?&]q=([^&]*)/);if(m){q.value=decodeURIComponent(m[1].replace(/\+/g," "))}run()}).catch(function(){});
 sf.addEventListener("submit",function(e){e.preventDefault();run();history.replaceState(null,"","?q="+encodeURIComponent(q.value))});
 q.addEventListener("input",run);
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
