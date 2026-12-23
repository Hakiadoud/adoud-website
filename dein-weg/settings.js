/* يقرأ settings.json (تعدّله لوحة التحكم) ويطبّقه على الصفحة. إن تعذّرت القراءة يبقى المحتوى المكتوب في الصفحة كما هو. */
(function(){
 function apply(s){
  var wa=String(s.whatsapp||'').replace(/\D/g,'');
  if(wa.length>=8&&wa.length<=15){
   document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+wa)});
   window.WA_NUM=wa;
   document.querySelectorAll('.wa-num').forEach(function(e){e.textContent='+'+wa.replace(/^(\d{2})(\d{3})(\d+)$/,'$1 $2 $3')});
  }
  ['A1','A2','B1','B2','C1'].forEach(function(l){
   var v=Number(s['price_'+l.toLowerCase()]);
   if(!(v>0&&v<1000))return;
   document.querySelectorAll('#pr .price').forEach(function(c){
    var h=c.querySelector('h3 .de');
    if(h&&h.textContent.trim()===l){var n=c.querySelector('.n');if(n)n.textContent=v+' $';
     /* السعر الإجمالي: يظهر فقط إذا أدخلته الإدارة في لوحة التحكم (total_a1…)، ولا يُحسب تلقائياً */
     var tv=Number(s['total_'+l.toLowerCase()]),tp=c.querySelector('.tot');if(tp&&tv>0&&tv<10000){tp.querySelector('b').textContent=tv;tp.hidden=false}
     /* سعر الدورة المكثفة كاملة (int_a1…) من لوحة التحكم، وإلا يبقى المكتوب في الصفحة */
     var iv=Number(s['int_'+l.toLowerCase()]),ip=c.querySelector('.int b');if(ip&&iv>0&&iv<10000)ip.textContent=iv;}
   });
  });
  var box=document.getElementById('notice');
  if(box){
   var t=String(s.notice||'').trim(),d=String(s.start_date||'').trim(),parts=[];
   if(t)parts.push(t);
   if(d)parts.push('موعد بدء المجموعة القادمة: '+d);
   if(parts.length){box.textContent=parts.join(' · ');box.hidden=false}
  }
 }
 function load(){
  if(!window.fetch)return;
  fetch('settings.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(s){if(s)apply(s)}).catch(function(){});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
})();
