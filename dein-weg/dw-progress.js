/* Honest local progress: XP, daily goal, streak and badges, counted only from real correct answers on this device (localStorage). */
(function(){
var KEY='dwnd-xp',GOAL=50;
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
var S=load()||{xp:0,ok:0,no:0,days:{},streak:0,best:0,last:'',b:{}};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function dayDiff(a,b){var p=function(s){var x=s.split('-');return new Date(+x[0],x[1]-1,+x[2])};return Math.round((p(b)-p(a))/864e5)}
var BADGES=[['first','أول إجابة صحيحة',function(){return S.ok>=1}],['ten','10 إجابات صحيحة',function(){return S.ok>=10}],['goal','حقّقت هدف اليوم',function(){return Object.keys(S.days).some(function(k){return S.days[k]>=GOAL})}],['s3','3 أيام متتالية',function(){return S.best>=3}],['s7','أسبوع كامل',function(){return S.best>=7}],['x500','500 نقطة',function(){return S.xp>=500}],['x2000','2000 نقطة',function(){return S.xp>=2000}],['h100','100 إجابة صحيحة',function(){return S.ok>=100}]];
function toast(h){var t=document.createElement('div');t.className='dw-toast';t.setAttribute('role','status');t.innerHTML=h;document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('on')});setTimeout(function(){t.classList.remove('on');setTimeout(function(){t.remove()},400)},3200)}
function award(n,el){
 var d=today();
 if(S.last!==d){S.streak=(S.last&&dayDiff(S.last,d)===1)?S.streak+1:1;S.last=d;S.best=Math.max(S.best,S.streak)}
 var before=S.days[d]||0;S.days[d]=before+n;S.xp+=n;S.ok++;
 var ks=Object.keys(S.days);if(ks.length>60){ks.sort(function(a,b){return dayDiff(b,a)});ks.slice(0,ks.length-60).forEach(function(k){delete S.days[k]})}
 var newB=[];BADGES.forEach(function(b){if(!S.b[b[0]]&&b[2]()){S.b[b[0]]=d;newB.push(b[1])}});
 save();render();
 if(el&&el.getBoundingClientRect){var r=el.getBoundingClientRect(),p=document.createElement('span');p.className='xp-pop';p.textContent='+'+n+' XP';p.style.left=(r.left+r.width/2-30)+'px';p.style.top=(r.top-6)+'px';document.body.appendChild(p);setTimeout(function(){p.remove()},1000)}
 if(before<GOAL&&S.days[d]>=GOAL)toast('🎉 <span>أحسنت! حقّقت <b>هدف اليوم</b> ('+GOAL+' نقطة). نلقاك غداً لتكمل سلسلتك.</span>');
 else if(newB.length)toast('🏅 <span>شارة جديدة: <b>'+newB[0]+'</b></span>');
}
/* count real correct-answer feedback rendered by the exercises (.ok-t), and wrong ones (.no-t) */
var seen=new WeakSet();
function scan(n){
 if(n.nodeType!==1)return;
 var list=n.matches&&n.matches('.ok-t,.no-t')?[n]:[];
 if(n.querySelectorAll)list=list.concat([].slice.call(n.querySelectorAll('.ok-t,.no-t')));
 list.forEach(function(e){if(seen.has(e))return;seen.add(e);
  if(e.closest('[data-no-xp]'))return;
  if(e.parentElement&&e.parentElement.classList.contains('rule'))return;
  if(e.classList.contains('ok-t')){var t=e.textContent;if(/صحيح|أحسنت|وجدت|✓|حللتها/.test(t))award(10,e)}else{S.no++;save()}});
}
function watch(){
 var root=document.querySelector('main')||document.body;
 new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,scan)})}).observe(root,{childList:true,subtree:true});
}
function render(){
 var d=today(),td=S.days[d]||0,live=S.last&&(S.last===d||dayDiff(S.last,d)===1)?S.streak:0;
 document.querySelectorAll('[data-dw-chip]').forEach(function(c){if(!S.xp){c.hidden=true;return}c.hidden=false;c.innerHTML='<span aria-hidden="true">⭐</span> '+S.xp+' XP'+(live?' · <span aria-hidden="true">🔥</span> '+live:'');c.setAttribute('aria-label','نقاطك '+S.xp+'، سلسلة الأيام '+live)});
 var box=document.querySelector('[data-dw-dash]');if(!box)return;
 if(!S.xp){box.innerHTML='<div class="pcard" style="grid-column:1/-1"><b>لم تبدأ بعد، وهذا وقت مناسب للبداية</b><p style="margin:8px 0 12px">أجب عن أول سؤال في أي تمرين، وستظهر هنا نقاطك وهدف يومك وسلسلة أيامك وشاراتك. هدف اليوم 50 نقطة، أي 5 إجابات صحيحة فقط.</p><a class="btn nx" href="tamarin.html#quick" style="min-height:44px;padding:8px 18px;font-size:15px">ابدأ بتمرين قصير</a></div>';return}
 var pc=Math.min(1,td/GOAL),C=2*Math.PI*38;
 box.innerHTML='<div class="pcard" style="display:flex;gap:16px;align-items:center"><svg class="ring" viewBox="0 0 88 88" role="img" aria-label="هدف اليوم '+td+' من '+GOAL+'"><circle class="bgc" cx="44" cy="44" r="38"/><circle class="fgc" cx="44" cy="44" r="38" stroke-dasharray="'+C+'" stroke-dashoffset="'+(C*(1-pc))+'" transform="rotate(-90 44 44)"/></svg><div><div class="big">'+td+'<small style="font-size:16px;color:var(--mute)"> / '+GOAL+'</small></div><p>هدف اليوم بالنقاط</p></div></div>'+
 '<div class="pcard"><div class="big">'+live+' <span aria-hidden="true">🔥</span></div><p>أيام متتالية من التعلّم'+(S.best>1?' · أفضل سلسلة: '+S.best:'')+'</p></div>'+
 '<div class="pcard"><div class="big">'+S.xp+'</div><p>مجموع نقاطك · '+S.ok+' إجابة صحيحة</p></div>'+
 '<div class="pcard" style="grid-column:1/-1"><b>شاراتك</b><div class="badges">'+BADGES.map(function(b){var on=!!S.b[b[0]];return '<span class="bdg'+(on?' on':'')+'">'+(on?'🏅':'○')+' '+b[1]+'</span>'}).join('')+'</div>'+
 (S.xp?'<p style="margin:12px 0 0"><a class="btn nx" href="tamarin.html#review" style="min-height:44px;padding:8px 18px;font-size:15px">راجع الكلمات والأسئلة التي أخطأت فيها</a></p>':'<p style="margin:12px 0 0;color:var(--mute)">ابدأ أي تمرين، وكل إجابة صحيحة تعطيك 10 نقاط. هدف اليوم 50 نقطة، أي 5 إجابات صحيحة فقط.</p>')+'</div>';
}
function reveal(){var els=document.querySelectorAll('.rv');if(!('IntersectionObserver' in window)){[].forEach.call(els,function(e){e.classList.add('in')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});[].forEach.call(els,function(e){io.observe(e)})}

/* remember where the learner stopped (this device only) */
var PAGES={'qawaid.html':'دليل القواعد','fach.html':'الألمانية كمادة مدرسية','qamus.html':'القاموس','tamarin.html':'التمارين'};
function track(){var f=(location.pathname.split('/').pop()||'index.html');var ls=/^qawaid-/.test(f),P=ls?PAGES['qawaid.html']:PAGES[f];if(!P)return;
 setTimeout(function(){var h=location.hash.slice(1),t='';
  if(ls){var q=document.querySelector('#gm h1');t=q?q.dataset.t:'';h=''}
  if(h){var g=document.querySelector('#gm h1');if(g&&(f==='qawaid.html'||f==='fach.html'))t=g.textContent.trim();
   if(!t){var a=document.querySelector('a[href="#'+h+'"]');if(a)t=a.textContent.replace(/\(\d+\)/,'').trim()}}
  try{localStorage.setItem('dwnd-last',JSON.stringify({u:f+(h?'#'+h:''),p:P,t:t,at:Date.now()}))}catch(e){}},500)}
function init(){render();watch();reveal();track();addEventListener('hashchange',track)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.DWP={award:award,state:function(){return S},goal:GOAL,today:today,live:function(){var d=today();return S.last&&(S.last===d||dayDiff(S.last,d)===1)?S.streak:0}};
})();
