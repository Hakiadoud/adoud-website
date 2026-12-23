/* Adoud – interaktive Werkzeuge (Kursfinder, KI-Test, Prompt-Bibliothek, Lernwerkzeuge, Shop-Filter).
   Läuft vollständig im Browser. Keine Übertragung von Daten, kein Tracking.
   Gespeichert werden nur: gemerkte Prompts (adoud-pfav) und der Wochenplan (adoud-week) – auf diesem Gerät. */
(function(){
"use strict";
var D=document,LANG=D.documentElement.lang;
function $(id){return D.getElementById(id)}
function el(tag,attrs,text){var e=D.createElement(tag);if(attrs)for(var k in attrs){if(k==="class")e.className=attrs[k];else e.setAttribute(k,attrs[k])}if(text!=null)e.textContent=text;return e}
function add(p){for(var i=1;i<arguments.length;i++){var c=arguments[i];if(c!=null)p.appendChild(typeof c==="string"?D.createTextNode(c):c)}return p}
function data(id){var n=$(id);return n?JSON.parse(n.textContent):null}
function fmt(s,o){s=String(s);if(s.indexOf("||")>-1){var f=s.split("||"),c="other";try{c=new Intl.PluralRules(LANG).select(o.n)}catch(e){}s=f[c==="one"?0:c==="few"?1:f.length-1]}return s.replace(/\{(\w+)\}/g,function(m,k){return o[k]!=null?o[k]:m})}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function acad(base,path){var p=path.split("#");return base+p[0]+"?lang="+LANG+(p[1]?"#"+p[1]:"")}
function link(href,text,cls){return el("a",{href:href,"class":cls||"btn btn-ghost"},text)}
function focusFirst(box){var h=box.querySelector("h2,h3");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:false})}}

/* ---------- Kursfinder ---------- */
(function(){
 var box=$("finder"),C=data("finder-data");if(!box||!C)return;
 var L=C.L,Q=L.q,R=L.res;
 var FLOW={de:["de_goal","de_level","de_hours","de_time","de_mode"],ki:["ki_exp","ki_goal","ki_field","ki_tools","ki_dig"],dig:["dig_need"],tut:["tut_age","tut_need"]};
 var S={area:null,i:0,a:{}};
 function opts(map,onPick,cur){var w=el("ul",{"class":"opts"});Object.keys(map).forEach(function(k){var li=el("li"),b=el("button",{type:"button","class":"opt","aria-pressed":cur===k?"true":"false"},map[k]);b.addEventListener("click",function(){onPick(k)});li.appendChild(b);w.appendChild(li)});return w}
 function bar(){var f=S.area?FLOW[S.area]:[],tot=f.length+1,cur=S.area?S.i+1:0;var b=el("div",{"class":"progress-bar","aria-hidden":"true"});var s=el("span");s.style.width=Math.round(cur/tot*100)+"%";b.appendChild(s);return b}
 function nav(){var w=el("div",{"class":"btns"});if(S.area){var bk=el("button",{type:"button","class":"btn btn-ghost"},L.back);bk.addEventListener("click",function(){if(S.i>0)S.i--;else S.area=null;draw()});w.appendChild(bk)}return w}
 function draw(){
  box.textContent="";box.appendChild(bar());
  if(!S.area){add(box,el("h2",null,L.step_area),opts(L.areas,function(k){S.area=k;S.i=0;S.a={};draw()}));focusFirst(box);return}
  var f=FLOW[S.area];
  if(S.i<f.length){var key=f[S.i];add(box,el("h2",null,Q[key].t),opts(Q[key].o,function(v){S.a[key]=v;S.i++;draw()},S.a[key]),nav());focusFirst(box);return}
  result();
 }
 function result(){
  var a=S.a,main,why=[],plan=[],links=[],also=[];
  var q=function(k){return Q[k].o[a[k]]};
  if(S.area==="de"){
   var lvMap={"0":"A1","x":"A1",a1:"A2",a2:"B1",b1:"B2",b2:"C1"},lv=lvMap[a.de_level],cur={"0":0,x:0,a1:1,a2:2,b1:3,b2:4}[a.de_level];
   var tgt={fam:1,job:3,care:4,uni:5,daily:3}[a.de_goal];
   if(a.de_mode==="self"){main={t:R.self,u:acad(C.acad,"akademie.html")};why.push(R.why_self)}
   else{var tr=a.de_goal==="fam"&&cur<2?R.fam:a.de_goal==="job"&&cur<4?R.job:a.de_goal==="care"&&cur<5?R.care:a.de_goal==="uni"?R.uni:R.daily;
    main={t:fmt(R.de_course,{lv:lv})+" · "+tr,u:"contact.html?type=course&level="+lv+"&service="+encodeURIComponent(fmt(R.de_course,{lv:lv})+" – "+tr)};
    if(a.de_mode==="solo")why.push(R.why_solo)}
   why.unshift(fmt(R.why_goal,{g:q("de_goal")}));why.unshift(fmt(R.why_level,{lv:lv}));
   if(a.de_level==="x")why.push(R.why_test);
   var h={h3:3,h6:5,h10:8}[a.de_hours],m={m3:3,m6:6,m12:12}[a.de_time],need=Math.max(1,tgt-cur)*180,have=h*4.3*m;
   why.push(have<need?fmt(R.tight,{h:180}):R.ok);
   var d={h3:3,h6:5,h10:6}[a.de_hours];
   R.plan_de.forEach(function(p){plan.push(fmt(p,{d:d,m:Math.round(h*60/d/5)*5}))});
   links=[[acad(C.acad,"dawrat.html#test"),L.test_link],[acad(C.acad,"qamus.html"),(C.nm||{}).dict||"Qamus"],[acad(C.acad,"qawaid.html"),(C.nm||{}).gram||"Grammatik"],[acad(C.acad,"akademie.html"),R.self]];
   if(a.de_mode!=="self")links.unshift([main.u,L.register]);
  }else if(S.area==="ki"){
   var id;
   if(a.ki_exp==="none"||a.ki_dig==="low")id="ki-grundlagen";
   else id={daily:"chatgpt",office:"buero",teach:a.ki_field==="edu"?"lehrkraefte":"studium",biz:"kmu",create:"bild-video",dev:(a.ki_exp==="reg"&&a.ki_dig==="high")?"automation":"web-apps"}[a.ki_goal];
   main={t:C.courses[id],u:"ki-kurs-"+id+".html"};
   why.push(fmt(R.why_ki,{e:q("ki_exp"),g:q("ki_goal")}));
   if(a.ki_goal==="create")also.push("marketing");
   if(a.ki_tools==="chat"&&a.ki_exp==="reg"&&id!=="automation")also.push("claude");
   if(id!=="verantwortung")also.push("verantwortung");
   plan=R.plan_ki.slice();
   links=[["contact.html?type=ki&service="+encodeURIComponent(id),L.interest],["ki-lernen.html",L.free_links]];
  }else if(S.area==="dig"){
   var n=a.dig_need;
   if(n==="basic"||n==="forms"){main={t:R.dig_basic,u:"integration.html#leistungen"};also.push("ki-grundlagen")}
   else{var id2=n==="office"?"buero":"verantwortung";main={t:C.courses[id2],u:"ki-kurs-"+id2+".html"}}
   why.push(fmt(R.why_dig,{n:q("dig_need")}));plan=R.plan_ki.slice(0,2);
   links=[[(n==="basic"||n==="forms")?"contact.html?type=support":"contact.html?type=ki&service="+encodeURIComponent(id2),L.register]];
  }else{
   var tid={de:"german",math:"math",hw:"homework",exam:"exams",read:"reading"}[a.tut_need];
   if(a.tut_age==="ad"&&a.tut_need==="de"){main={t:R.daily,u:acad(C.acad,"index.html")}}
   else{if(!C.tut[tid])tid=Object.keys(C.tut)[0];main={t:C.tut[tid],u:"tutoring-"+tid+".html"}}
   why.push(fmt(R.why_tut,{a:q("tut_age"),n:q("tut_need")}));plan=R.plan_tut.slice();
   links=[[tid&&main.u.indexOf("tutoring-")===0?"contact.html?type=tutoring&service="+encodeURIComponent(tid):"contact.html?type=course",L.register]];
  }
  box.textContent="";box.appendChild(bar());
  var rb=el("div",{"class":"res-box"});
  add(rb,el("p",{"class":"kicker"},L.result_title));var h3=el("h3");h3.appendChild(link(main.u,main.t,""));rb.appendChild(h3);
  add(box,rb,el("h3",null,L.why));var ul=el("ul",{"class":"checks"});why.forEach(function(w){ul.appendChild(el("li",null,"✓ "+w))});box.appendChild(ul);
  if(also.length){add(box,el("p",{style:"margin:10px 0 0;font-weight:600"},R.also));var ua=el("ul");also.forEach(function(x){var li=el("li");li.appendChild(link("ki-kurs-"+x+".html",C.courses[x],""));ua.appendChild(li)});box.appendChild(ua)}
  add(box,el("h3",null,L.plan));var ol=el("ol",{"class":"num"});plan.forEach(function(p){ol.appendChild(el("li",null,p))});box.appendChild(ol);
  var bw=el("div",{"class":"btns",style:"margin-top:16px"});links.forEach(function(l,i){if(l[1])bw.appendChild(link(l[0],l[1],i===0?"btn btn-gold":"btn btn-ghost"))});
  var rs=el("button",{type:"button","class":"btn btn-ghost"},L.restart);rs.addEventListener("click",function(){S={area:null,i:0,a:{}};draw()});bw.appendChild(rs);
  var bk=el("button",{type:"button","class":"btn btn-ghost"},L.back);bk.addEventListener("click",function(){S.i--;draw()});bw.appendChild(bk);
  box.appendChild(bw);focusFirst(box);
 }
 draw();
})();

/* ---------- KI-Wissenstest ---------- */
(function(){
 var box=$("quiz"),C=data("quiz-data");if(!box||!C)return;
 var L=C.L,i=-1,score=0,picked=null,wrong={};
 /* Antwortreihenfolge mischen, damit die richtige Antwort nicht immer an derselben Stelle steht */
 var Q=C.q.map(function(q,n){var idx=q.o.map(function(_,j){return j});for(var k=idx.length-1;k>0;k--){var r=Math.floor(Math.random()*(k+1)),t=idx[k];idx[k]=idx[r];idx[r]=t}
  return{q:q.q,e:q.e,o:idx.map(function(j){return q.o[j]}),a:idx.indexOf(q.a),tp:(C.map||[])[n]}});
 function draw(){
  box.textContent="";
  if(i<0){var X=C.X||{},fl=el("ul",{"class":"quiz-facts"});(X.qz_facts||[]).forEach(function(f){fl.appendChild(el("li",null,fmt(f,{n:Q.length})))});box.appendChild(fl);var s=el("button",{type:"button","class":"btn btn-gold"},L.start);s.addEventListener("click",function(){i=0;score=0;wrong={};draw()});box.appendChild(s);return}
  if(i>=Q.length){var r=score<5?"r0":score<8?"r1":"r2",rec={r0:["ki-grundlagen","verantwortung"],r1:["chatgpt","buero"],r2:["automation","web-apps"]}[r];
   var X=C.X||{},T=X.qz_topics||{},rb=el("div",{"class":"res-box"});add(rb,el("h2",null,fmt(L.result,{s:score,n:Q.length})));
   if(X.qz_lv)rb.appendChild(el("p",{"class":"meta"},X.qz_level+": "+X.qz_lv[{r0:0,r1:1,r2:2}[r]]));rb.appendChild(el("p",null,L[r]));box.appendChild(rb);
   var seen={},strong=[],rev=[];Q.forEach(function(x){if(!x.tp||seen[x.tp])return;seen[x.tp]=1;(wrong[x.tp]?rev:strong).push(T[x.tp]||x.tp)});
   if(strong.length){add(box,el("h3",{style:"margin-top:16px"},X.qz_strong));var u1=el("ul",{"class":"checks"});strong.forEach(function(x){u1.appendChild(el("li",null,"✓ "+x))});box.appendChild(u1)}
   if(rev.length){add(box,el("h3",{style:"margin-top:12px"},X.qz_review));var u2=el("ul");rev.forEach(function(x){u2.appendChild(el("li",null,x))});box.appendChild(u2)}
   add(box,el("h3",{style:"margin-top:16px"},L.rec));var bw=el("div",{"class":"btns"});rec.forEach(function(id,j){bw.appendChild(link("ki-kurs-"+id+".html",C.courses[id],j?"btn btn-ghost":"btn btn-gold"))});
   if(X.qz_free)bw.appendChild(link("ki-lernen.html",X.qz_free,"btn btn-ghost"));var ag=el("button",{type:"button","class":"btn btn-ghost"},L.again);ag.addEventListener("click",function(){i=0;score=0;wrong={};draw()});bw.appendChild(ag);box.appendChild(bw);focusFirst(box);return}
  var q=Q[i];picked=null;
  var b=el("div",{"class":"progress-bar","aria-hidden":"true"}),sp=el("span");sp.style.width=Math.round(i/Q.length*100)+"%";b.appendChild(sp);
  add(box,b,el("p",{"class":"meta"},fmt(L.q_of,{i:i+1,n:Q.length})),el("h2",null,q.q));
  var w=el("div",{"class":"opts"});q.o.forEach(function(o,j){var ob=el("button",{type:"button","class":"opt","aria-pressed":"false"},o);ob.addEventListener("click",function(){if(fb.textContent)return;picked=j;w.querySelectorAll(".opt").forEach(function(x){x.setAttribute("aria-pressed","false")});ob.setAttribute("aria-pressed","true");chk.disabled=false});w.appendChild(ob)});
  var fb=el("p",{role:"status"}),chk=el("button",{type:"button","class":"btn btn-petrol",disabled:"disabled"},L.check);
  chk.addEventListener("click",function(){if(picked==null)return;if(fb.textContent){i++;draw();return}var ok=picked===q.a;if(ok)score++;else if(q.tp)wrong[q.tp]=1;
   w.querySelectorAll(".opt").forEach(function(x,j){if(j===q.a)x.classList.add("ok");else if(j===picked)x.classList.add("no")});
   fb.textContent=(ok?L.right:L.wrong)+" "+q.e;chk.textContent=L.next;chk.focus()});
  add(box,w,fb,chk);focusFirst(box);
 }
 draw();
})();

/* ---------- Prompt-Bibliothek ---------- */
(function(){
 var list=$("pr-list"),C=data("prompts-data");if(!list||!C)return;
 var L=C.L,q=$("pr-q"),cat=$("pr-cat"),fav=$("pr-fav"),cnt=$("pr-count"),F=load("adoud-pfav",[]);if(!Array.isArray(F))F=[];
 var norm=function(s){return String(s).toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/[ىی]/g,"ي").replace(/ک/g,"ك").replace(/\u200c/g," ").replace(/[’'`´ʼ‘]/g,"'")};
 function fieldsOf(p){var m=p.match(/\[[^\]]{1,60}\]/g)||[];return m.filter(function(x,i){return m.indexOf(x)===i})}
 function card(it){
  var c=el("article",{"class":"pr",id:"p-"+it.id});
  add(c,el("span",{"class":"status"},L.cats[it.cat]||it.cat),el("h3",null,it.t));
  var u=el("p",{"class":"meta"});add(u,el("b",null,L.use+": "),it.use);c.appendChild(u);
  var pre=el("pre",{dir:"auto"},it.p);
  var fl=fieldsOf(it.p);
  if(fl.length){var fs=el("div",{"class":"fields"});add(fs,el("p",{"class":"meta",style:"margin:0"},L.fields));fl.forEach(function(f,j){var id="f-"+it.id+"-"+j,lab=el("label",{"for":id,"class":"small"},f.slice(1,-1)),inp=el("input",{id:id,type:"text",maxlength:"200","data-ph":f});inp.addEventListener("input",function(){var t=it.p;fs.querySelectorAll("input").forEach(function(x){if(x.value.trim())t=t.split(x.dataset.ph).join(x.value.trim())});pre.textContent=t});add(fs,lab,inp)});c.appendChild(fs)}
  c.appendChild(pre);
  if(it.example){var ex=el("p",{"class":"small"});add(ex,el("b",null,L.example+": "),it.example);c.appendChild(ex)}
  var acts=el("div",{"class":"acts"}),cp=el("button",{type:"button","class":"btn btn-petrol"},L.copy);
  cp.addEventListener("click",function(){var t=pre.textContent;var done=function(){cp.textContent=L.copied;setTimeout(function(){cp.textContent=L.copy},1800)};var sel=function(){var r=D.createRange();r.selectNodeContents(pre);var s=getSelection();s.removeAllRanges();s.addRange(r)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,sel);else sel()});
  var on=F.indexOf(it.id)>-1,fv=el("button",{type:"button","class":"btn btn-ghost","aria-pressed":String(on)},on?"★ "+L.fav_remove:"☆ "+L.fav_add);
  fv.addEventListener("click",function(){var k=F.indexOf(it.id);if(k>-1)F.splice(k,1);else F.push(it.id);store("adoud-pfav",F);var o=F.indexOf(it.id)>-1;fv.setAttribute("aria-pressed",String(o));fv.textContent=o?"★ "+L.fav_remove:"☆ "+L.fav_add;if(fav.checked)run()});
  add(acts,cp,fv);c.appendChild(acts);return c}
 var cards=C.items.map(function(it){return{it:it,node:card(it),h:norm(it.t+" "+it.use+" "+it.p+" "+(L.cats[it.cat]||""))}});
 cards.forEach(function(c){list.appendChild(c.node)});
 function run(){var t=norm(q.value.trim()),terms=t?t.split(/\s+/):[],n=0;
  cards.forEach(function(c){var ok=(!cat.value||c.it.cat===cat.value)&&(!fav.checked||F.indexOf(c.it.id)>-1)&&terms.every(function(w){return c.h.indexOf(w)>-1});c.node.hidden=!ok;if(ok)n++});
  cnt.textContent=n?fmt(L.count,{n:n}):L.none}
 [q,cat,fav].forEach(function(x){x.addEventListener("input",run);x.addEventListener("change",run)});
 var hp=location.hash.match(/^#p-([\w-]+)$/);run();if(hp&&$("p-"+hp[1]))$("p-"+hp[1]).scrollIntoView();
})();

/* ---------- Lernwerkzeuge ---------- */
(function(){
 var P=data("tools-data");if(!P)return;
 var LV=["A0","A1","A2","B1","B2","C1","C2"],HRS={A1:150,A2:150,B1:200,B2:200,C1:250,C2:250};
 // Lernplan
 var go=$("pl-go");if(go)go.addEventListener("click",function(){
  var lv=$("pl-lv").value,goal=$("pl-goal").value,h=Math.min(40,Math.max(1,parseInt($("pl-h").value,10)||1));
  var days=h<=3?3:h<=6?5:6,m=Math.round(h*60/days/5)*5,A=P.plan.acts;
  var rot=goal==="exam"?["words","gram","exam","listen","read","write","review"]:goal==="job"?["words","speak","gram","write","listen","read","review"]:goal==="uni"?["read","gram","write","listen","words","speak","review"]:["words","listen","speak","gram","read","write","review"];
  if(lv==="A0"||lv==="A1")rot=["words","listen","speak","gram","words","speak","review"];
  var out=$("pl-out");out.textContent="";var wrap=el("div",{"class":"tbl-wrap"}),tb=el("table",{"class":"plan-t"}),tr=el("tr");
  add(tr,el("th",null,P.week.day),el("th",null,P.week.what));tb.appendChild(tr);
  var act=[0,2,4,1,3,5,6];
  P.plan.days.forEach(function(d,i){var r=el("tr");r.appendChild(el("th",{scope:"row"},d));var on=days===3?[0,2,4].indexOf(i)>-1:i<days;
   r.appendChild(el("td",null,on?A[rot[i%rot.length]]+" ("+Math.round(m*0.6/5)*5+" "+P.plan.min+") · "+A[rot[(i+3)%rot.length]]+" ("+Math.round(m*0.4/5)*5+" "+P.plan.min+")":A.rest));tb.appendChild(r)});
  wrap.appendChild(tb);out.appendChild(wrap);
  var nx=LV[Math.min(6,LV.indexOf(lv)+1)];out.appendChild(el("p",{"class":"meta",style:"margin-top:10px"},P.plan.target+": "+nx+" · "+P.plan.hours+": "+h));
 });
 // Lerndauer
 var cg=$("c-go");if(cg)cg.addEventListener("click",function(){
  var a=LV.indexOf($("c-from").value),b=LV.indexOf($("c-to").value),h=Math.min(40,Math.max(1,parseInt($("c-h").value,10)||1)),sum=0;
  if(b<=a){$("c-out").textContent="–";return}
  for(var i=a+1;i<=b;i++)sum+=HRS[LV[i]];var w=Math.ceil(sum/h);$("c-out").textContent=fmt(P.calc.res,{w:w,m:Math.round(w/4.3),h:h});
 });
 // Wochenplaner
 var wo=$("w-out");if(wo){
  var W=load("adoud-week",[]);if(!Array.isArray(W))W=[];
  W=W.filter(function(x){return x&&typeof x.what==="string"&&x.d>=0&&x.d<7&&/^\d{2}:\d{2}$/.test(x.time)}).slice(0,100);
  var drawW=function(){wo.textContent="";if(!W.length){wo.appendChild(el("p",{"class":"meta"},P.week.empty));return}
   P.plan.days.forEach(function(d,i){var es=W.filter(function(x){return x.d===i}).sort(function(x,y){return x.time<y.time?-1:1});if(!es.length)return;
    var box=el("div",{"class":"day"});box.appendChild(el("b",null,d));var ul=el("ul");
    es.forEach(function(x){var li=el("li"),rm=el("button",{type:"button","aria-label":"✕ "+x.what},"✕");rm.addEventListener("click",function(){W.splice(W.indexOf(x),1);store("adoud-week",W);drawW()});add(li,el("span",null,x.time+" – "+x.what),rm);ul.appendChild(li)});
    box.appendChild(ul);wo.appendChild(box)})};
  $("w-add").addEventListener("click",function(){var w=$("w-what").value.trim().slice(0,80);if(!w){$("w-what").focus();return}W.push({d:+$("w-day").value,time:$("w-time").value||"18:00",what:w});store("adoud-week",W);$("w-what").value="";drawW()});
  $("w-clear").addEventListener("click",function(){if(W.length&&confirm(P.week.clear+"?")){W=[];store("adoud-week",W);drawW()}});
  $("w-print").addEventListener("click",function(){window.print()});
  $("w-save").addEventListener("click",function(){var lines=[];P.plan.days.forEach(function(d,i){W.filter(function(x){return x.d===i}).forEach(function(x){lines.push(d+" "+x.time+" – "+x.what)})});
   var a=el("a",{href:URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain"})),download:"adoud-wochenplan.txt"});D.body.appendChild(a);a.click();a.remove()});
  drawW();
 }
 // Vorstellungsgespräch
 var iv=$("iv");if(iv){var k=0,I=P.interview;
  var drawI=function(){iv.textContent="";var q=I.qs[k];add(iv,el("p",{"class":"meta"},(k+1)+" / "+I.qs.length),el("h3",{lang:"de",dir:"ltr"},q.q));
   var tip=el("div",{"class":"note info",hidden:"hidden"});add(tip,el("p",null,q.tip),el("p",{lang:"de",dir:"ltr",style:"margin:0;font-style:italic"},q.b));
   var bs=el("div",{"class":"btns"}),sb=el("button",{type:"button","class":"btn btn-petrol"},I.show),nb=el("button",{type:"button","class":"btn btn-ghost"},I.next);
   sb.addEventListener("click",function(){tip.hidden=false});nb.addEventListener("click",function(){k=(k+1)%I.qs.length;drawI();iv.querySelector("h3").setAttribute("tabindex","-1");iv.querySelector("h3").focus()});
   add(bs,sb,nb);add(iv,bs,tip)};drawI()}
 // Lernstand sichern
 var ex=$("pg-exp");if(ex){var G=P.progress,msg=$("pg-msg"),OK=/^(dwnd-|adoud-)[\w.:-]{1,60}$/;
  var keys=function(){var o=[];try{for(var i=0;i<localStorage.length;i++){var kk=localStorage.key(i);if(OK.test(kk))o.push(kk)}}catch(e){}return o};
  var count=function(){var n=keys().length;$("pg-count").textContent=n?fmt(G.count,{n:n}):G.none};
  ex.addEventListener("click",function(){var d={};keys().forEach(function(kk){d[kk]=localStorage.getItem(kk)});
   var blob=new Blob([JSON.stringify({app:"adoud-progress",v:1,date:new Date().toISOString().slice(0,10),data:d},null,1)],{type:"application/json"});
   var a=el("a",{href:URL.createObjectURL(blob),download:"adoud-lernstand-"+new Date().toISOString().slice(0,10)+".json"});D.body.appendChild(a);a.click();a.remove()});
  $("pg-file").addEventListener("change",function(){var f=this.files[0];this.value="";if(!f)return;
   if(f.size>3*1024*1024){msg.textContent=G.big;return}
   var r=new FileReader();r.onload=function(){var j;try{j=JSON.parse(r.result)}catch(e){msg.textContent=G.bad;return}
    if(!j||j.app!=="adoud-progress"||j.v!==1||!j.data||typeof j.data!=="object"||Array.isArray(j.data)){msg.textContent=G.bad;return}
    var ks=Object.keys(j.data);if(!ks.length||ks.some(function(kk){return!OK.test(kk)||typeof j.data[kk]!=="string"||j.data[kk].length>2e6})){msg.textContent=G.bad;return}
    if(keys().length&&!confirm(G.confirm_imp))return;
    try{ks.forEach(function(kk){localStorage.setItem(kk,j.data[kk])})}catch(e){msg.textContent=G.big;return}
    msg.textContent=fmt(G.ok,{n:ks.length});count()};r.readAsText(f)});
  $("pg-reset").addEventListener("click",function(){var ks=keys();if(!ks.length){msg.textContent=G.none;return}if(!confirm(G.confirm_reset))return;ks.forEach(function(kk){localStorage.removeItem(kk)});msg.textContent=G.done_reset;count()});
  count();
 }
})();

/* ---------- Shop-Filter ---------- */
(function(){var s=$("shop-cat"),l=$("shop-list");if(!s||!l)return;s.addEventListener("change",function(){l.querySelectorAll("[data-item]").forEach(function(c){c.hidden=!!s.value&&c.dataset.cat!==s.value})})})();
})();
