/* Contact centre: builds a message locally. Nothing is stored or sent by this website.
   The visitor reviews the text and sends it personally via WhatsApp or e-mail. */
(function(){
"use strict";
var D=document,cfg=JSON.parse(D.getElementById("form-config").textContent),L=cfg.labels;
var form=D.getElementById("contact-form"),box=D.getElementById("fields"),ready=D.getElementById("ready"),sum=D.getElementById("err-summary");
var FIELDS={
 service:{type:"select",label:L.f_service,req:true},
 level:{type:"select",label:L.f_level,req:true,options:["A0","A1","A2","B1","B2","C1",L.f_level_unknown]},
 language:{type:"select",label:L.f_language,req:true},
 teach:{type:"select",label:cfg.teachLabel,hint:cfg.teachHint},
 mode:{type:"select",label:L.f_mode,options:[L.f_mode_video,L.f_mode_phone,L.f_mode_open]},
 participants:{type:"number",label:L.f_participants},
 age:{type:"text",label:L.f_age},
 times:{type:"text",label:L.f_times,hint:L.f_times_hint},
 location:{type:"text",label:L.f_location},
 org:{type:"text",label:L.f_org,req:true,auto:"organization"},
 org_type:{type:"select",label:L.f_org_type},
 coop:{type:"select",label:L.f_coop,options:[L.f_coop_single,L.f_coop_frame,L.f_coop_hours,L.f_coop_project]},
 name:{type:"text",label:L.f_name,req:true,auto:"name"},
 contact:{type:"text",label:L.f_contact,req:true,auto:"tel"},
 goal:{type:"text",label:L.f_goal},
 budget:{type:"text",label:L.f_budget,hint:L.f_budget_hint},
 timeline:{type:"select",label:L.f_timeline,options:[L.f_tl_1,L.f_tl_2,L.f_tl_3,L.f_tl_4]},
 message:{type:"textarea",label:L.f_message,req:true,hint:L.f_message_hint}
};
var TYPES={
 course:["level","teach","times","location","name","contact","message"],
 tutoring:["service","age","teach","times","location","name","contact","message"],
 interpreting:["service","language","mode","times","location","name","contact","message"],
 institution:["org","org_type","service","coop","participants","times","location","name","contact","message"],
 quote:["service","participants","mode","location","name","contact","message"],
 software:["service","goal","budget","timeline","name","contact","message"],
 ki:["service","teach","mode","times","name","contact","message"],
 support:["service","language","times","location","name","contact","message"],
 books:["service","language","name","contact","message"],
 media:["service","goal","timeline","name","contact","message"],
 general:["name","contact","message"]
};
var keep={};
function opts(type,key){var f=FIELDS[key];if(key==="service")return cfg.services[type]||[];if(key==="language")return cfg.languages[type]||cfg.languages.default;if(key==="org_type")return cfg.orgTypes;if(key==="teach")return Array.isArray(cfg.teach)?cfg.teach:(cfg.teach[type]||cfg.teach.default);return f.options||[]}
function el(t,a,txt){var e=D.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}
function render(type){
 box.querySelectorAll("input,select,textarea").forEach(function(i){if(i.name==="teach"&&!i.value&&keep.teach&&keep.teach.v&&!has(i,keep.teach.v))return;keep[i.name]=i.tagName==="SELECT"?{ix:i.selectedIndex,v:i.value}:i.value});
 box.innerHTML="";
 TYPES[type].forEach(function(key){
  var f=FIELDS[key],id="f-"+key,w=el("div",{"class":"field"}),lab=el("label",{"for":id},f.label);
  if(f.req){var r=el("span",{"class":"req","aria-hidden":"true"}," *");lab.appendChild(r)}else{lab.appendChild(el("span",{"class":"opt"}," ("+L.optional+")"))}
  w.appendChild(lab);
  var inp;
  if(f.type==="select"){inp=el("select",{id:id,name:key});inp.appendChild(el("option",{value:""},L.select));opts(type,key).forEach(function(o){var v=Array.isArray(o)?o[0]:o,lb=Array.isArray(o)?o[1]:o;inp.appendChild(el("option",{value:v},lb))})}
  else if(f.type==="textarea"){inp=el("textarea",{id:id,name:key,maxlength:"800",rows:"5"})}
  else{inp=el("input",{id:id,name:key,type:f.type==="number"?"number":"text"});if(f.type==="number"){inp.min="1";inp.max="500";inp.inputMode="numeric"}if(f.auto)inp.setAttribute("autocomplete",f.auto)}
  if(key==="contact"){inp.dir="ltr";if(D.documentElement.dir==="rtl")inp.style.textAlign="right"}
  else if(f.type==="text"||f.type==="textarea")inp.addEventListener("input",function(){if(this.value)this.dir="auto";else this.removeAttribute("dir")});
  if(f.req){inp.required=true;inp.setAttribute("aria-required","true")}
  var describedBy=[];
  if(f.hint){var h=el("div",{"class":"hint",id:id+"-hint"},f.hint);w.appendChild(h);describedBy.push(id+"-hint")}
  var er=el("div",{"class":"err",id:id+"-err"});describedBy.push(id+"-err");
  inp.setAttribute("aria-describedby",describedBy.join(" "));
  var kv=keep[key];if(kv!=null&&kv!==""){if(f.type==="select"){if((key==="service"||key==="teach")&&kv.v){if(has(inp,kv.v))inp.value=kv.v}else if(kv.ix>0&&kv.ix<inp.options.length){inp.selectedIndex=kv.ix}}else{inp.value=kv}}
  if(f.hint)w.insertBefore(inp,w.querySelector(".hint"));else w.appendChild(inp);
  w.appendChild(er);box.appendChild(w);
 });
 var pre=cfg.preset||{};if(pre.service){var s=box.querySelector("[name=service]"),sv=pre.service,al=(cfg.alias||{})[type]||{};if(s&&!has(s,sv)&&al[sv])sv=al[sv];if(s&&has(s,sv)){if(!s.value)s.value=sv}else{var m0=box.querySelector("[name=message]");if(m0&&!m0.value){m0.value=String(pre.service).slice(0,120)+": "}}}
 if(pre.level){var lvs=box.querySelector("[name=level]");if(lvs&&!lvs.value&&has(lvs,pre.level))lvs.value=pre.level}
}
function has(s,v){return [].some.call(s.options,function(o){return o.value===v})}
var radios=form.querySelectorAll("input[name=type]");
var params=new URLSearchParams(location.search),t0=params.get("type");
cfg.preset={service:params.get("service"),level:params.get("level")};
if(t0&&TYPES[t0]){form.querySelector("input[name=type][value="+t0+"]").checked=true}
// Sprachwechsel: Auswahl (nur Auswahlfelder, keine persönlichen Angaben) für diesen Tab merken
var SK="adoud-form";
try{var st=JSON.parse(sessionStorage.getItem(SK)||"null");if(st&&TYPES[st.type]&&(!t0||t0===st.type)&&(st.src||"")===(params.get("service")||"")){form.querySelector("input[name=type][value="+st.type+"]").checked=true;keep=st.sel||{}}}catch(x){}
function save(){try{var sel={};box.querySelectorAll("select").forEach(function(i){sel[i.name]={ix:i.selectedIndex,v:i.value}});sessionStorage.setItem(SK,JSON.stringify({type:cur(),sel:sel,src:params.get("service")||""}))}catch(x){}}
box.addEventListener("change",save);
function cur(){var c=form.querySelector("input[name=type]:checked");return c?c.value:"general"}
radios.forEach(function(r){r.addEventListener("change",function(){render(cur());ready.hidden=true;save()})});
render(cur());
(function(){var n=params.get("note"),m=box.querySelector("[name=message]");if(n&&m&&!m.value){m.value=n.slice(0,400)}})();
// Deutsche Kurzfassung der festen Auswahlfelder (nur uk/fa); freie Texte bleiben unverändert in der Originalsprache
function german(){var G=cfg.de,t=cur(),g=["","— "+G.title+" —",G.typeLabels[t]],DL=G.labels;
 var O={level:["A0","A1","A2","B1","B2","C1",DL.f_level_unknown],mode:[DL.f_mode_video,DL.f_mode_phone,DL.f_mode_open],coop:[DL.f_coop_single,DL.f_coop_frame,DL.f_coop_hours,DL.f_coop_project],timeline:[DL.f_tl_1,DL.f_tl_2,DL.f_tl_3,DL.f_tl_4],org_type:G.orgTypes,language:G.languages[t]||G.languages.default};
 box.querySelectorAll("select").forEach(function(i){if(!i.value)return;var k=i.name,v;
  if(k==="service"){var m=(G.services[t]||[]).filter(function(x){return x[0]===i.value})[0];v=m&&m[1]}else if(k==="teach")v=G.teach[i.value];else v=(O[k]||[])[i.selectedIndex-1];
  if(v)g.push((k==="teach"?G.teachLabel:DL["f_"+k])+": "+v)});
 return g}
function setErr(inp,msg){inp.setAttribute("aria-invalid",msg?"true":"false");var e=D.getElementById(inp.id+"-err");if(e)e.textContent=msg||""}
form.addEventListener("submit",function(e){
 e.preventDefault();var bad=[];
 box.querySelectorAll("input,select,textarea").forEach(function(i){var v=i.value.trim(),m="";
  if(i.required&&!v)m=L.err_required;else if(i.type==="number"&&v&&(+v<1||+v>500))m=L.err_number;else if(i.id==="f-contact"&&v&&!(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||/^\+?[0-9 ()\/.-]{6,22}$/.test(v)&&v.replace(/\D/g,"").length>=6))m=L.err_contact;setErr(i,m);if(m)bad.push(i)});
 var pv=D.getElementById("privacy"),pe=D.getElementById("privacy-err");
 if(!pv.checked){pe.textContent=L.err_privacy;pv.setAttribute("aria-invalid","true");bad.push(pv)}else{pe.textContent="";pv.removeAttribute("aria-invalid")}
 if(bad.length){sum.textContent=L.err_summary;sum.hidden=false;bad[0].focus();return}
 sum.hidden=true;
 var lines=[L.msg_intro,"",cfg.typeLabels[cur()]];
 box.querySelectorAll("input,select,textarea").forEach(function(i){var v=i.tagName==="SELECT"?(i.value?i.options[i.selectedIndex].text:""):i.value.trim();if(v)lines.push((FIELDS[i.name].label)+": "+v)});
 if(cfg.de)lines=lines.concat(german());
 var text=lines.join("\n");
 D.getElementById("ready-text").textContent=text;
 D.getElementById("wa-link").href="https://wa.me/"+cfg.whatsapp+"?text="+encodeURIComponent(text);
 var ml=D.getElementById("mail-link");if(cfg.email){ml.hidden=false;ml.href="mailto:"+cfg.email+"?subject="+encodeURIComponent(cfg.typeLabels[cur()])+"&body="+encodeURIComponent(text)}else{ml.hidden=true}
 ready.hidden=false;D.getElementById("ready-title").focus();
});
D.getElementById("copy-btn").addEventListener("click",function(){var b=this,t=D.getElementById("ready-text").textContent;if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){b.textContent=L.copied})}});
D.getElementById("edit-btn").addEventListener("click",function(){ready.hidden=true;var f=box.querySelector("input,select,textarea");if(f)f.focus()});
})();
