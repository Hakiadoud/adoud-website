/* Dein Weg nach Deutschland – interface languages (AR default, DE, EN, TR, FR, KU, UK, FA).
   Translates the static interface text; German learning content and Arabic explanations stay unchanged.
   Shares the language choice with Adoud Education & Digital (localStorage key "adoud-lang").
   Learning progress (keys "dwnd-*") is never touched. */
(function(){
"use strict";
var D=document,H=D.documentElement,KEY="adoud-lang",LANGS={ar:"العربية",de:"Deutsch",en:"English",tr:"Türkçe",fr:"Français",ku:"Kurdî (Kurmancî)",uk:"Українська",fa:"فارسی"},ORDER=["de","ar","en","tr","fr","ku","uk","fa"],RTL=/^(ar|fa)$/;
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
var m=location.search.match(/[?&]lang=(ar|de|en|tr|fr|ku|uk|fa)\b/);if(m)set(m[1]);
var lang=window.DW_LANG||(m&&m[1])||get();if(!LANGS[lang])lang="ar";
/* Links innerhalb der Akademie tragen die Sprache dieser Seite. Der gemeinsame Speicher gilt nur für Besuche ohne ?lang=,
   sonst würde ein zweiter Tab die Sprache dieses Tabs ändern. */
var HOME=new URL("./",location.href);
function keepLang(a){
 var raw=a.getAttribute("href");if(!raw||raw.charAt(0)==="#"||a.hasAttribute("download"))return;
 var u;try{u=new URL(raw,location.href)}catch(e){return}
 if(u.origin!==HOME.origin||u.pathname.indexOf(HOME.pathname)!==0||!/^([^\/]+\.html)?$/.test(u.pathname.slice(HOME.pathname.length)))return;
 if(LANGS[u.searchParams.get("lang")])return;
 u.searchParams.set("lang",lang);a.setAttribute("href",raw.split(/[?#]/)[0]+u.search+u.hash);
}
function keepLangIn(n){if(n.nodeType!==1)return;if(n.matches("a[href]"))keepLang(n);n.querySelectorAll("a[href]").forEach(keepLang)}
function langLinks(){
 keepLangIn(D.body);
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==="attributes")keepLangIn(m.target);else m.addedNodes.forEach(keepLangIn)})}).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
}
function langUrl(l){var u=new URL(location.href);u.searchParams.set("lang",l);return u.pathname+u.search+u.hash}
var UI={
 ar:{label:"اختر اللغة",parent:"علامة تابعة لـ Adoud Education & Digital",back:"الصفحة الرئيسية",note:""},
 de:{label:"Sprache wählen",parent:"Eine Marke von Adoud Education & Digital",back:"Startseite",note:"Erklärungen und Übungsanleitungen sind derzeit überwiegend auf Arabisch."},
 en:{label:"Choose language",parent:"A brand of Adoud Education & Digital",back:"Home",note:"Explanations and exercise instructions are currently mostly in Arabic."},
 tr:{label:"Dil seçin",parent:"Adoud Education & Digital markasıdır",back:"Ana sayfa",note:"Açıklamalar ve alıştırma yönergeleri şu anda çoğunlukla Arapçadır."},
 fr:{label:"Choisir la langue",parent:"Une marque d'Adoud Education & Digital",back:"Accueil",note:"Les explications et les consignes des exercices sont actuellement surtout en arabe."},
 ku:{label:"Zimên hilbijêre",parent:"Markeyeke Adoud Education & Digital",back:"Destpêk",note:"Ravekirin û rêwerzên xebatan niha bi piranî bi erebî ne."},
 uk:{label:"Виберіть мову",parent:"Бренд Adoud Education & Digital",back:"Головна",note:"Ця програма вивчення німецької мови розроблена спеціально для арабомовних учнів. Інтерфейс доступний українською мовою, однак навчальні матеріали та пояснення подано переважно німецькою й арабською мовами."},
 fa:{label:"انتخاب زبان",parent:"برندی از Adoud Education & Digital",back:"صفحه اصلی",note:"این برنامه آموزش زبان آلمانی به‌طور ویژه برای زبان‌آموزان عرب‌زبان طراحی شده است. رابط کاربری به زبان فارسی در دسترس است، اما محتوای آموزشی و توضیحات عمدتاً به زبان‌های آلمانی و عربی ارائه می‌شوند."}
};
function switcher(){
 var nav=D.querySelector("nav .w")||D.querySelector("nav");if(!nav||D.getElementById("dw-lang"))return;
 var box=D.createElement("div");box.id="dw-lang";box.className="dw-lang";
 var b=D.createElement("button");b.type="button";b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","dw-lang-menu");
 b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg><span aria-hidden="true">'+'<b class="cur">'+lang.toUpperCase()+'</b>'+'</span>';b.setAttribute("aria-label","DE AR EN TR FR KU UK FA – "+UI[lang].label+" ("+LANGS[lang]+")");
 var ul=D.createElement("ul");ul.id="dw-lang-menu";ul.hidden=true;
 ORDER.forEach(function(l){var li=D.createElement("li"),a=D.createElement("a");a.href=langUrl(l);a.lang=l;a.hreflang=l;a.textContent=LANGS[l];if(l===lang)a.setAttribute("aria-current","true");a.addEventListener("click",function(){a.href=langUrl(l);set(l)});li.appendChild(a);ul.appendChild(li)});
 b.addEventListener("click",function(e){e.stopPropagation();var o=ul.hidden;ul.hidden=!o;b.setAttribute("aria-expanded",String(o))});
 D.addEventListener("click",function(){ul.hidden=true;b.setAttribute("aria-expanded","false")});
 box.addEventListener("keydown",function(e){if(e.key==="Escape"){ul.hidden=true;b.setAttribute("aria-expanded","false");b.focus()}});
 box.appendChild(b);box.appendChild(ul);nav.appendChild(box);
}
function topLink(){
 var a=D.querySelector("#dw-top a");if(!a)return;a.href=(lang=="de"?"../":"../"+lang+"/");a.lang=lang;a.setAttribute("hreflang",lang);var x=a.querySelector(".t");if(x)x.textContent=UI[lang].back;
}
var LEGAL={
 ar:["معلومات قانونية",["imprint","بيانات الناشر (Impressum)"],["privacy","حماية البيانات"],["terms","الشروط العامة"],["withdrawal","حق الانسحاب"],["cookies","الكوكيز والتخزين المحلي"],["credits","مصادر الصور"],["ai","ملاحظات الذكاء الاصطناعي"]],
 de:["Rechtliches",["imprint","Impressum"],["privacy","Datenschutz"],["terms","AGB"],["withdrawal","Widerrufsbelehrung"],["cookies","Cookies und lokale Speicherung"],["credits","Bildnachweise"],["ai","KI-Hinweise"]],
 en:["Legal",["imprint","Legal notice (Impressum)"],["privacy","Privacy"],["terms","Terms"],["withdrawal","Right of withdrawal"],["cookies","Cookies and local storage"],["credits","Image credits"],["ai","AI notice"]],
 tr:["Yasal bilgiler",["imprint","Künye (Impressum)"],["privacy","Gizlilik"],["terms","Genel koşullar"],["withdrawal","Cayma hakkı"],["cookies","Çerezler ve yerel depolama"],["credits","Görsel kaynakları"],["ai","Yapay zekâ notu"]],
 fr:["Informations légales",["imprint","Mentions légales (Impressum)"],["privacy","Confidentialité"],["terms","CGV"],["withdrawal","Droit de rétractation"],["cookies","Cookies et stockage local"],["credits","Crédits images"],["ai","Note sur l'IA"]],
 ku:["Agahiyên hiqûqî",["imprint","Agahiyên weşanê (Impressum)"],["privacy","Parastina daneyan"],["terms","Şertên giştî"],["withdrawal","Mafê vegerê"],["cookies","Cookie û hilanîna herêmî"],["credits","Çavkaniyên wêneyan"],["ai","Têbiniya AI"]],
 uk:["Правова інформація",["imprint","Вихідні дані (Impressum)"],["privacy","Конфіденційність"],["terms","Загальні умови"],["withdrawal","Право на відмову"],["cookies","Cookie та локальне зберігання"],["credits","Джерела зображень"],["ai","Примітка щодо ШІ"]],
 fa:["اطلاعات حقوقی",["imprint","مشخصات قانونی (Impressum)"],["privacy","حریم خصوصی"],["terms","شرایط عمومی"],["withdrawal","حق انصراف"],["cookies","کوکی و ذخیره محلی"],["credits","منابع تصویر"],["ai","توضیح هوش مصنوعی"]]
};
function legalLinks(){
 var f=D.querySelector("footer");if(!f||D.getElementById("dw-legal"))return;
 var L=LEGAL[lang]||LEGAL.de,base=(lang=="de"?"../":"../"+lang+"/");
 var n=D.createElement("nav");n.id="dw-legal";n.className="dw-legal";n.setAttribute("aria-label",L[0]);n.lang=lang;n.dir=(RTL.test(lang)?"rtl":"ltr");
 var h=D.createElement("b");h.textContent=L[0];n.appendChild(h);
 L.slice(1).forEach(function(x){var a=D.createElement("a");a.href=base+"legal-"+x[0]+".html";a.textContent=x[1];n.appendChild(a)});
 f.appendChild(n);
}
function parentLink(){
 var f=D.querySelector("footer")||D.body;if(D.getElementById("dw-parent"))return;
 var p=D.createElement("p");p.id="dw-parent";p.className="dw-parent";
 var a=D.createElement("a");a.href=(lang=="de"?"../":"../"+lang+"/");a.textContent="Adoud Education & Digital";
 var parts=UI[lang].parent.split("Adoud Education & Digital");if(parts[0].trim())p.appendChild(D.createTextNode(parts[0].trim()+" "));p.appendChild(a);if(parts[1]&&parts[1].trim())p.appendChild(D.createTextNode(" "+parts[1].trim()));
 f.appendChild(p);
}
var DICT=null,AR=/[\u0600-\u06FF]/;
var PAT=null;
function rx(s){return s.replace(/[.*+?^$()|[\]\\]/g,"\\$&")}
function compile(){PAT=(window.DW_I18N_PAT||[]).map(function(p){var kinds=[];var src="^"+rx(p[0]).replace(/\{([tr]?)(\d)\}/g,function(_,k,d){kinds.push([k,d]);return k===""?"([0-9\u0660-\u0669]+(?:[.,][0-9]+)?|[ABC][12])":"(.+?)"})+"$";return [new RegExp(src),p[1],kinds]})}
function look(k){
 var v=DICT[k];if(v!=null)return v;
 var m=k.match(/^((?:[\s·,،:.()←→✓★☆▶○]|🏅|🎉)*)(.*?)([\s·,،:.()←→✓★☆▶]*)$/);
 if(m&&m[2]!==k&&m[2]&&DICT[m[2]]!=null){var o0=m[1]+DICT[m[2]]+m[3];return RTL.test(lang)?o0:o0.replace(/،/g,",")};
 if(!PAT)compile();
 outer:for(var i=0;i<PAT.length;i++){var r=k.match(PAT[i][0]);if(!r)continue;var o=PAT[i][1],kinds=PAT[i][2];
  for(var j=1;j<r.length;j++){var kd=kinds[j-1],g=r[j],gt=DICT[g.trim()];
   if(kd[0]==="t"){if(gt==null)continue outer;g=gt}
   else if(kd[0]==="r"&&gt!=null)g=gt;
   o=o.split("{"+kd[0]+kd[1]+"}").join(g)}
  return o}
 return null}
/* [data-ar]: arabischer Erklärtext, bleibt als Ganzes unübersetzt (sonst werden einzelne Wörter darin ersetzt) */
function keepAr(e){return !!(e&&e.closest&&e.closest("[data-ar]"))}
function trText(n){
 if(keepAr(n.parentNode))return;
 var raw=n.nodeValue;if(!AR.test(raw))return;
 var k=raw.replace(/\s+/g," ").trim(),v=look(k);
 if(v!=null){var lead=raw.match(/^\s*/)[0],tail=raw.match(/\s*$/)[0];if(!tail&&n.nextSibling&&n.nextSibling.nodeType===1&&(/[,;:،؛]$/.test(v)||/[\s،]و$/.test(raw)))tail=" ";if(/^\s*[,.;:،؛؟!](\s|$)/.test(v)){lead="";v=v.replace(/^\s+/,"")}n.nodeValue=lead+v+tail}
 else{var el=n.parentNode;if(el&&el.nodeType===1&&!el.hasAttribute("dir")&&el!==D.body)el.setAttribute("dir","auto")}
}
/* Titel mit deutschen Wörtern dazwischen („النفي بـ <nicht> و<kein>“): als Ganzes übersetzen, nicht Stück für Stück */
function trMixed(el){
 if(keepAr(el))return;
 if(!el.firstElementChild||el.childElementCount>12||!/^(H[1-4]|A|P|SPAN|B|LI|SUMMARY|BUTTON)$/.test(el.nodeName))return;
 for(var c=el.firstElementChild;c;c=c.nextElementSibling)if(c.firstElementChild||!(c.nodeName==="BDI"||c.classList.contains("de"))||c.dataset.say)return;
 var k=el.textContent.replace(/\s+/g," ").trim();if(k.length>240||!AR.test(k))return;
 var v=look(k);if(v==null||(lang!=="fa"&&AR.test(v)))return;
 el.textContent=v}
function walk(root){
 if(root.nodeType===3){trText(root);return}
 if(root.nodeType!==1||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(root.nodeName))return;
 ["placeholder","aria-label","title","alt"].forEach(function(a){var v=root.getAttribute&&root.getAttribute(a);if(v&&AR.test(v)){var t=look(v.replace(/\s+/g," ").trim());if(t!=null)root.setAttribute(a,t)}});
 var w=D.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null),n;
 if(root.nodeType===1)trMixed(root);
 var list=[];while((n=w.nextNode()))list.push(n);
 list.forEach(function(x){if(x.nodeType===1&&x.isConnected)trMixed(x)});
 list.forEach(function(x){if(x.nodeType===3){var p=x.parentNode;if(p&&!/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName))trText(x)}else{["placeholder","aria-label","title","alt"].forEach(function(a){var v=x.getAttribute(a);if(v&&AR.test(v)){var t=look(v.replace(/\s+/g," ").trim());if(t!=null)x.setAttribute(a,t)}})}});
}
function apply(){
 H.lang=lang;H.dir=RTL.test(lang)?"rtl":"ltr";if(H.dir==="ltr")H.classList.add("dw-ltr");
 if(DICT[D.title.trim()])D.title=DICT[D.title.trim()];
 walk(D.body);
 if(UI[lang].note){var n=D.createElement("p");n.className="dw-i18n-note";n.textContent=UI[lang].note;var main=D.querySelector("main")||D.body;var first=main.querySelector("h1");(first&&first.parentNode||main).insertBefore(n,first?first.nextSibling:main.firstChild)}
 new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(x){walk(x)});if(m.type==="characterData")trText(m.target)})}).observe(D.body,{childList:true,subtree:true});
}
function done(){try{D.querySelectorAll(".de:not([lang])").forEach(function(e){e.lang="de"})}catch(e){}H.classList.remove("dw-i18n-wait")}
function init(){
 langLinks();topLink();switcher();legalLinks();parentLink();
 if(lang==="ar"){done();return}
 var s=D.createElement("script");s.src="dw-i18n-"+lang+".js?v=397d95aa";
 s.onload=function(){DICT=window.DW_I18N||{};try{apply()}catch(e){}done()};
 s.onerror=done;D.head.appendChild(s);
 setTimeout(done,2500);
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",init);else init();
})();
