/* Interactive learning road (index #weg). Stations are placed along the SVG road; Hudhud the hoopoe walks to the chosen one. */
(function(){
var svg=document.getElementById('rmsvg');if(!svg)return;
var road=document.getElementById('rmroad'),G=document.getElementById('rmst'),W=document.getElementById('rmwalker'),P=document.getElementById('rmpanel');
var NS='http://www.w3.org/2000/svg';
var D=[
{l:'A1',f:.13,t:'المبتدئ',m:'شهران ونصف',c:'لم الشمل',can:['تقدّم نفسك وتسأل عن الاسم والعمر والبلد','تفهم جملاً يومية قصيرة وتملأ استمارة بسيطة','تتعامل مع مواقف بسيطة: التسوق والمواعيد والطريق'],g:'هدف شائع: امتحان A1 للم الشمل.'},
{l:'A2',f:.29,t:'الأساسي',m:'شهران ونصف',c:'',can:['تتحدث عن الماضي وعن عملك وعائلتك','تكتب رسالة قصيرة أو بريداً بسيطاً','تفهم الإعلانات والمعلومات اليومية القصيرة'],g:''},
{l:'B1',f:.46,t:'المتوسط',m:'3 أشهر',c:'التدريب المهني والعمل',can:['تفهم النقاط الرئيسية في العمل والحياة اليومية','تكتب رسائل رسمية بسيطة وتعبّر عن رأيك','تشارك في محادثة عن موضوع مألوف دون تحضير'],g:'يُطلب عادة للتدريب المهني (Ausbildung) والعمل.'},
{l:'B2',f:.63,t:'فوق المتوسط',m:'3 إلى 4 أشهر',c:'المهن الصحية والتمريض',can:['تناقش موضوعات عامة ومهنية بطلاقة معقولة','تفهم نصوصاً أطول ومقالات صحفية','تكتب نصاً واضحاً تعرض فيه الإيجابيات والسلبيات'],g:'يُطلب عادة في كثير من المهن الصحية.'},
{l:'C1',f:.81,t:'المتقدم',m:'4 أشهر',c:'الدراسة الجامعية',can:['تفهم المحاضرات والنصوص الأكاديمية','تكتب مقالاً منظماً بلغة دقيقة','تعبّر عن أفكارك بمرونة في الدراسة والعمل'],g:'يُطلب عادة للدراسة في الجامعات (مثل DSH وTestDaF).'},
{l:'C2',f:.95,t:'الإتقان',m:'تعلّم ذاتي',c:'',can:['تفهم كل ما تسمعه أو تقرؤه تقريباً','تعبّر بدقة عن أدق الفروق في المعنى'],g:'لا توجد دورة C2 حالياً، لكن في دليل القواعد دروس وتمارين C2 مجانية.'}];
var TOT={A1:19,A2:21,B1:27,B2:21,C1:15,C2:15};
function done(){var d={};try{d=JSON.parse(localStorage.getItem('dwnd-gdone'))||{}}catch(e){}var r={};Object.keys(d).forEach(function(id){var l=id.slice(0,2).toUpperCase();r[l]=(r[l]||0)+1});return r}
var L=road.getTotalLength(),pts=[],cur=-1,dn=done();
function bdi(t){return t.replace(/[A-Za-zÄÖÜäöüß][A-Za-z0-9ÄÖÜäöüß.\-]*(?: [A-Za-z0-9ÄÖÜäöüß.\-]+)*/g,function(m){return '<bdi class="de">'+m+'</bdi>'})}
D.forEach(function(s,i){
 var p=road.getPointAtLength(L*s.f);pts.push(p);
 var g=document.createElementNS(NS,'g');g.setAttribute('class','st'+((dn[s.l]||0)>=TOT[s.l]?' done':''));g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-pressed','false');
 g.setAttribute('aria-label','المستوى '+s.l+': '+s.t);
 g.innerHTML='<circle class="ring" cx="'+p.x+'" cy="'+p.y+'" r="27" fill="none" stroke="transparent"/><circle class="o" cx="'+p.x+'" cy="'+p.y+'" r="21"/><text x="'+p.x+'" y="'+(p.y+5)+'" text-anchor="middle">'+s.l+'</text>';
 g.addEventListener('click',function(){pick(i,true)});
 g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i,true)}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();var n=Math.max(0,Math.min(D.length-1,i+(e.key==='ArrowLeft'?1:-1)));G.children[n].focus();pick(n,true)}});
 G.appendChild(g);
});
var start=road.getPointAtLength(0);W.setAttribute('transform','translate('+start.x+' '+start.y+')');
function pick(i,user){
 cur=i;var s=D[i],p=pts[i];
 W.style.transform='translate('+p.x+'px,'+p.y+'px)';W.removeAttribute('transform');
 [].forEach.call(G.children,function(g,k){g.setAttribute('aria-pressed',k===i?'true':'false')});
 var t=TOT[s.l]||0,n=Math.min(dn[s.l]||0,t),pc=t?Math.round(n/t*100):0;
 P.innerHTML='<div class="lvl"><b>'+s.l+'</b><div><h3 style="margin:0">المستوى '+s.t+'</h3><span class="prog">المدة التقريبية: '+s.m+'</span></div></div>'+
 '<p style="margin:10px 0 0;font-weight:600">في هذا المستوى تستطيع:</p><ul>'+s.can.map(function(x){return '<li>'+bdi(x)+'</li>'}).join('')+'</ul>'+
 (s.g?'<p class="note" style="margin-top:0">'+bdi(s.g)+'</p>':'')+
 '<p style="margin:12px 0 2px;font-size:15px">تقدّمك في دروس القواعد لهذا المستوى: <b>'+n+' من '+t+'</b></p><div class="pbar" role="img" aria-label="'+pc+'٪"><i style="width:'+pc+'%"></i></div>'+
 (n?'':'<p class="note" style="margin:2px 0 0">لم تُكمل درساً بعد في هذا المستوى. يظهر التقدّم هنا عندما تُنهي دروساً في دليل القواعد.</p>')+
 '<div class="row2" style="margin-top:14px"><a class="btn nx" href="qawaid.html#lv='+s.l+'">دروس '+s.l+' المجانية</a>'+(s.c?'<a class="btn line" href="dawrat.html#courses">دورة '+s.c+'</a>':'')+'</div>';
}
pick(0,false);
})();
