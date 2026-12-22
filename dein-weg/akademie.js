/* أكاديمية التعلّم الذاتي: محتوى اليوم، المتابعة، المحفوظات، المفضلة، المراجعة. كل البيانات على جهاز الطالب فقط. */
(function(){
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('dwnd-'+k));return v??d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem('dwnd-'+k,JSON.stringify(v))}catch(e){}};
const AK=window.AK||{w:[],s:[],r:[]};
const now=new Date(),dayNo=Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
const dkey=now.getFullYear()+'-'+(now.getMonth()+1)+'-'+now.getDate();
const pick=a=>a.length?a[dayNo%a.length]:null;
const lvTag=l=>`<span class="pill lv-${esc(l).toLowerCase()}"><bdi class="de">${esc(l)}</bdi></span>`;

/* German speech, browser only */
let voice=null;const pv=()=>{try{const v=speechSynthesis.getVoices();voice=v.find(x=>/^de[-_]DE/i.test(x.lang))||v.find(x=>/^de/i.test(x.lang))||null}catch(e){}};
try{pv();speechSynthesis.onvoiceschanged=pv}catch(e){}
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.85;if(voice)u.voice=voice;speechSynthesis.speak(u)}catch(e){}};
const sayBtn=t=>('speechSynthesis' in window)?`<button class="say" type="button" data-say="${esc(t)}" aria-label="استمع إلى النطق">▶</button>`:'';

/* challenges of the day: each one is a real exercise in the site */
const CH=[
 ['tamarin.html#fehler','اكتشف 5 أخطاء','جمل فيها خطأ شائع عند المتعلمين العرب. جد الخطأ وصحّحه.'],
 ['tamarin.html#cards','راجع 10 بطاقات مفردات','بطاقات تعود إليك في الوقت المناسب حتى تحفظها.'],
 ['tamarin.html#artikel','10 أسماء: der أم die أم das؟','خمّن أداة التعريف، ثم اقرأ القاعدة التي تساعدك.'],
 ['tamarin.html#listen','تمرين استماع','استمع إلى جمل قصيرة، واختر معناها أو اكتبها.'],
 ['tamarin.html#gap','املأ 10 فراغات','جمل حقيقية ينقصها فعل أو أداة أو حرف جر.'],
 ['tamarin.html#trans','حوّل 5 جمل','من الحاضر إلى الماضي، ومن المعلوم إلى المجهول.'],
 ['tamarin.html#schritte','قاعدة خطوة بخطوة','مثال محلول، ثم مسائل تساعدك، ثم مسائل وحدك.'],
 ['tamarin.html#read','اقرأ نصاً قصيراً','نص بمستواك مع أسئلة فهم.'],
 ['tamarin.html#match','وصّل الكلمات بمعانيها','مجموعة سريعة من الكلمات ومعانيها.'],
 ['tamarin.html#choose','10 أسئلة اختيار من متعدد','أسئلة قواعد ومفردات في موضوع واحد.']
];

function today(){
 const w=pick(AK.w),s=pick(AK.s),r=pick(AK.r),c=CH[dayNo%CH.length],done=get('chd','')===dkey;
 $('ak-today').innerHTML=
 (w?`<article class="akc"><p class="akk">كلمة اليوم ${lvTag(w[2])}</p><p class="akde de" dir="ltr">${esc(w[0])} ${sayBtn(w[0])}</p><p class="akar">${esc(w[1])}</p><a class="aklink" href="qamus.html#${encodeURIComponent(w[0].replace(/^(der|die|das)\s+/i,'').split(/[ ,(]/)[0])}">ابحث عنها في القاموس</a></article>`:'')+
 (s?`<article class="akc"><p class="akk">جملة اليوم ${lvTag(s[2])}</p><p class="akde de" dir="ltr">${esc(s[0])} ${sayBtn(s[0])}</p><p class="akar">${esc(s[1])}</p><a class="aklink" href="qawaid.html#${esc(s[3])}">القاعدة وراء هذه الجملة</a></article>`:'')+
 (r?`<article class="akc"><p class="akk">قاعدة اليوم ${lvTag(r[1])}</p><h3>${esc(r[2])}</h3><p class="akmut de" dir="ltr">${esc(r[3])}</p><p>${esc(r[4])}</p><a class="aklink" href="qawaid.html#${esc(r[0])}">اقرأ الدرس وتمرّن</a></article>`:'')+
 `<article class="akc akch${done?' done':''}"><p class="akk">تحدّي اليوم</p><h3>${esc(c[1])}</h3><p>${esc(c[2])}</p><div class="akrow"><a class="btn nx" href="${c[0]}">ابدأ التحدي</a><button class="favb" type="button" id="ak-chd" aria-pressed="${done}">${done?'✓ أنهيته اليوم':'أنهيته'}</button></div></article>`;
}

function cont(){
 const L=get('last',null),el=$('ak-cont');
 if(!L||!L.u){el.innerHTML=`<div class="akbar"><div><b>ابدأ من هنا</b><p>لا تعرف من أين تبدأ؟ ابدأ بدروس <bdi class="de">A1</bdi> في دليل القواعد، أو اعرف مستواك أولاً.</p></div><div class="akrow"><a class="btn nx" href="qawaid.html#lv=A1">دروس A1</a><a class="btn line" href="dawrat.html#test">اختبار المستوى</a></div></div>`;return}
 const ago=Math.max(0,Math.round((Date.now()-(L.at||0))/864e5));
 el.innerHTML=`<div class="akbar"><div><b>تابع من حيث توقفت</b><p>${esc(L.p)}${L.t?' · '+esc(L.t):''}${ago?` <span class="akmut">(قبل ${ago===1?'يوم':ago===2?'يومين':ago+' أيام'})</span>`:''}</p></div><a class="btn nx" href="${esc(L.u)}">تابع</a></div>`;
}

function mine(){
 const fav=get('dfav',[]),gf=get('gfav',[]),ff=get('f2fav',[]);
 const R=window.REV,due=R?R.due().length:0,all=R?R.all().length:0,mast=R?R.mastered():0;
 const words=fav.slice(-12).reverse().map(k=>{const w=String(k).split('|')[0];return `<a class="chipw de" dir="ltr" href="qamus.html#${encodeURIComponent(w)}">${esc(w)}</a>`}).join('');
 const less=gf.map(x=>[x,'qawaid.html']).concat(ff.map(x=>[x,'fach.html'])).slice(-8).reverse().map(([x,p])=>`<li><a href="${p}#${esc(x.id)}">${esc(x.t)}</a> ${lvTag(x.l)}</li>`).join('');
 $('ak-mine').innerHTML=
 `<article class="akc"><h3>الكلمات المحفوظة</h3>${words?`<div class="chips">${words}</div><a class="aklink" href="qamus.html">كل محفوظاتك في القاموس (${fav.length})</a>`:`<p>لم تحفظ كلمات بعد. في القاموس اضغط ☆ بجانب أي كلمة لتجدها هنا.</p><a class="aklink" href="qamus.html">افتح القاموس</a>`}</article>`+
 `<article class="akc"><h3>دروسي المفضلة</h3>${less?`<ul class="aklist">${less}</ul>`:`<p>لا دروس مفضلة بعد. اضغط «☆ أضف إلى المفضلة» في أعلى أي درس قواعد.</p><a class="aklink" href="qawaid.html">دليل القواعد</a>`}</article>`+
 `<article class="akc"><h3>مراجعة أخطائي</h3>${all?`<p class="akbig">${due}</p><p>${due?'سؤال ينتظر مراجعتك اليوم':'لا شيء للمراجعة اليوم'} · ${all} في صندوق المراجعة${mast?' · أتقنت '+mast:''}</p><a class="btn nx" href="tamarin.html#review">${due?'راجع الآن':'افتح صندوق المراجعة'}</a>`:`<p>كل سؤال تخطئ فيه في التمارين والقواعد يُحفظ هنا، ويعود إليك بعد 1 ثم 3 ثم 7 أيام حتى تتقنه.</p><a class="aklink" href="tamarin.html#quick">ابدأ تمريناً</a>`}</article>`;
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-say]');if(b){say(b.dataset.say);return}
 if(e.target.id==='ak-chd'){const d=get('chd','')===dkey;set('chd',d?'':dkey);today()}
});
function init(){today();cont();mine()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
