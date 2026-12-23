{
const $=i=>document.getElementById(i);
const WA={toString(){return "https://wa.me/"+(window.WA_NUM||"491795944229")+"?text="}};
document.querySelectorAll('.wa-link').forEach(a=>a.href=WA+encodeURIComponent("مرحباً، جرّبت التمارين المجانية وأريد التسجيل في دورة اللغة الألمانية."));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi=t=>{t=esc(t);return /[\u0600-\u06FF]/.test(t)?t.replace(/[A-Za-zÄÖÜäöüß„(][^\u0600-\u06FF]*[A-Za-zÄÖÜäöüß0-9.!?…“)]/g,m=>`<span class="de">${m}</span>`):t};
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('dwnd-'+k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem('dwnd-'+k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=t=>t.trim().toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.!?,]/g,'').replace(/\s+/g,' ');

/* ---------- speech ---------- */
let deVoice=null;
const pickVoice=()=>{try{const v=speechSynthesis.getVoices();deVoice=v.find(x=>/^de[-_]DE/i.test(x.lang))||v.find(x=>/^de/i.test(x.lang))||null}catch(e){}};
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const tt=null;
function say(t,rate){
 if(tt){tt.speak(t,{language:"de",rate:Math.max(0.7,rate||0.9)}).catch(e=>{if(e&&e.code==='not_granted')tt=null;sayWeb(t,rate)});return true}
 return sayWeb(t,rate);
}
function sayWeb(t,rate){
 if(!('speechSynthesis' in window))return false;
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';if(deVoice)u.voice=deVoice;u.rate=rate||0.9;speechSynthesis.speak(u);return true}catch(e){return false}
}
const sayBtns=(t)=>`<div class="row2"><button class="say" data-say="${esc(t)}" data-r="0.9">▶ استمع</button><button class="say slow" data-say="${esc(t)}" data-r="0.6">▶ ببطء</button><button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" data-show>اعرض النص</button></div><p class="tpl" hidden>${esc(t)}</p>`;
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-say]');
 if(b){if(!say(b.dataset.say,+b.dataset.r)){const p=b.parentElement.nextElementSibling;if(p){p.hidden=false}}return}
 const s=e.target.closest('[data-show]');if(s){const p=s.parentElement.nextElementSibling;p.hidden=!p.hidden}
});
const noTTS=()=>('speechSynthesis' in window)?'':'<p class="note">جهازك لا يدعم القراءة الصوتية في هذا المتصفح. اضغط «اعرض النص» واقرأ بدلاً من الاستماع.</p>';

/* ---------- generic multiple choice runner ---------- */
// items: [prompt, options, correctIndex, explanation?, extraHTML?]
function quiz(el,items,opt={}){
 let i=0,sc=0;
 const draw=()=>{
  if(i>=items.length){
   el.innerHTML=`<p class="prog">النتيجة</p><div class="score">${sc} من ${items.length}</div><p>${sc===items.length?"ممتاز!":sc>=items.length/2?"جيد. راجع الأخطاء وأعد المحاولة.":"لا بأس. هذا ما نتدرب عليه في الدورة خطوة بخطوة."}</p><div class="row2"><button class="btn nx" data-again>أعد التمرين</button><a class="btn wa" href="index.html#test">اختبر مستواك الكامل</a></div>`;
   el.querySelector('[data-again]').onclick=()=>{i=0;sc=0;items=shuffle(items);draw()};
   opt.done&&opt.done(sc,items.length);return}
  const [q,o,a,ex,extra]=items[i];
  const ord=shuffle(o.map((t,k)=>k));
  el.innerHTML=`<p class="prog">سؤال ${i+1} من ${items.length}</p>${extra||''}<p class="q ${opt.ar||!/[A-Za-zÄÖÜäöüß]/.test(q)?'':'de'}">${q}</p><div class="opts">${ord.map(k=>`<button class="${/^[\u0600-\u06FF]/.test(o[k])?'':'de'}" data-o="${k}">${esc(o[k])}</button>`).join('')}</div><p class="fb" role="status" aria-live="polite"></p><button class="btn nx" data-next hidden>السؤال التالي</button>`;
 };
 el.addEventListener('click',e=>{
  const b=e.target.closest('[data-o]');
  if(b&&!b.disabled){
   const [q,o,a,ex,extra]=items[i],k=+b.dataset.o,first=!el.querySelector('[data-o].no');
   if(k!==a&&first&&o.length>2){b.classList.add('no');b.disabled=true;el.querySelector('.fb').innerHTML='<span class="no-t">ليس هذا.</span> فكّر مرة أخرى: ما القاعدة التي يختبرها السؤال؟';if(!extra&&window.REV)REV.add({id:REV.id('m',q+o[a]),k:'mc',q,o,a:o[a],x:ex||'',src:opt.src||'تمارين'});return}
   el.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(+x.dataset.o===a)x.classList.add('ok')});
   if(k===a&&first)sc++;else if(k!==a){b.classList.add('no');if(!extra&&window.REV)REV.add({id:REV.id('m',q+o[a]),k:'mc',q,o,a:o[a],x:ex||'',src:opt.src||'تمارين'})}
   el.querySelector('.fb').innerHTML=(k===a?(first?'<span class="ok-t">صحيح!</span> ':'<span class="ok-t">صحيح في المحاولة الثانية.</span> أضفناه إلى مراجعتك. '):'<span class="no-t">خطأ.</span> الجواب: <span class="de">'+esc(o[a])+'</span>. أضفناه إلى مراجعتك. ')+(ex?esc(ex):'');
   const n=el.querySelector('[data-next]');n.hidden=false;n.focus();return}
  if(e.target.closest('[data-next]')){i++;draw()}
 });
 draw();
}

/* ---------- 1. mock exam A1 ---------- */
const EX={
hoeren:[
["Hallo Ahmad, hier ist Lina. Wir sehen uns morgen um halb acht vor dem Kino. Bis morgen!","متى يلتقيان؟",["7:30","8:30","8:00"],0],
["Achtung am Gleis fünf: Der Zug nach Hamburg hat zwanzig Minuten Verspätung.","كم دقيقة تأخير القطار؟",["20 Minuten","12 Minuten","2 Minuten"],0],
["Die Praxis Doktor Weber ist von Montag bis Freitag von acht bis zwölf Uhr geöffnet.","هل العيادة مفتوحة يوم السبت؟",["Nein","Ja","Nur nachmittags"],0],
["Ich möchte bitte ein Kilo Tomaten und zwei Gurken.","ماذا يشتري؟",["1 kg Tomaten, 2 Gurken","2 kg Tomaten, 1 Gurke","1 kg Gurken, 2 Tomaten"],0]],
lesen:[
["Liebe Maria,\nich bin jetzt in Berlin. Die Wohnung ist klein, aber schön. Am Samstag habe ich Zeit. Kommst du?\nViele Grüße\nOmar",[["Omar wohnt jetzt in Berlin.",1],["Die Wohnung ist groß.",0],["Omar hat am Samstag Zeit.",1]]],
["Bürgerbüro\nÖffnungszeiten: Mo–Do 8–16 Uhr, Fr 8–12 Uhr\nTermine nur online!",[["Am Freitagnachmittag ist das Büro geöffnet.",0],["Man braucht einen Termin online.",1]]],
["Deutschkurs A1 für Anfänger\nDreimal pro Woche, abends von 18 bis 19:30 Uhr\n120 Euro pro Monat",[["Der Kurs ist am Morgen.",0],["Der Kurs ist für Anfänger.",1]]]],
form:{text:"Ich heiße Khaled Darwish. Ich bin 29 Jahre alt und komme aus Latakia. Ich bin verheiratet und habe zwei Kinder.",f:[["Vorname","الاسم الأول",["khaled"]],["Alter","العمر",["29","neunundzwanzig"]],["Herkunft (Stadt)","المدينة",["latakia","lattakia"]],["Familienstand","الحالة الاجتماعية",["verheiratet"]],["Kinder (Anzahl)","عدد الأولاد",["2","zwei"]]]}
};
function exam(){
 const el=$('sec-exam');
 el.innerHTML=`<h2>امتحان تجريبي A1 على نمط امتحان لم الشمل</h2><p class="lead">هذا تدريب على شكل امتحان Start Deutsch 1، وليس امتحاناً رسمياً. أجب عن الأجزاء الثلاثة ثم اضغط «احسب النتيجة». النجاح في الامتحان الحقيقي يبدأ من 60%.</p>${noTTS()}
<div class="box"><h3>الجزء 1: الاستماع <span class="pill">4 نقاط</span></h3>${EX.hoeren.map(([t,q,o],k)=>`<div style="margin:18px 0"><b>${k+1}. ${q}</b>${sayBtns(t)}<div class="opts" data-g="h${k}">${o.map((x,j)=>`<button class="de" data-v="${j}">${esc(x)}</button>`).join('')}</div></div>`).join('')}</div>
<div class="box"><h3>الجزء 2: القراءة <span class="pill">7 نقاط</span></h3><p class="prog">اقرأ النص واختر: صحيح (richtig) أو خطأ (falsch).</p>${EX.lesen.map(([t,st],k)=>`<div class="tpl">${esc(t)}</div>${st.map(([s],j)=>`<div class="row2" style="justify-content:space-between"><span class="de">${esc(s)}</span><span class="opts" style="grid-template-columns:repeat(2,110px)" data-g="l${k}_${j}"><button class="de" data-v="1">richtig</button><button class="de" data-v="0">falsch</button></span></div>`).join('')}`).join('')}</div>
<div class="box"><h3>الجزء 3: الكتابة، ملء استمارة <span class="pill">5 نقاط</span></h3><p class="prog">اقرأ النص واملأ الاستمارة بالألمانية.</p><div class="tpl">${EX.form.text}</div>${EX.form.f.map(([l,a],k)=>`<label class="field"><span><span class="de">${l}</span><br><small class="prog">${a}</small></span><input type="text" class="de" id="ff${k}" autocomplete="off"><span id="fr${k}"></span></label>`).join('')}</div>
<div class="box"><h3>الجزء 4: الكتابة، رسالة قصيرة <span class="pill">مراجعة ذاتية</span></h3><p>لا تستطيع الذهاب إلى درس الألمانية غداً. اكتب لمعلّمتك، السيدة Schmidt، نحو 30 كلمة: <b>لماذا</b> لن تأتي، و<b>متى</b> تعود، واسأل عن <b>الواجب</b>.</p><textarea id="letter" placeholder="Liebe Frau Schmidt, ..."></textarea><p class="prog" id="wc">0 كلمة</p><div class="row2"><button class="btn wa" id="aiFix">راجع رسالتي</button><button class="btn nx" id="model">اعرض نموذج الإجابة</button></div><div id="aiOut" aria-live="polite"></div><div class="tpl" id="modelt" hidden>Liebe Frau Schmidt,

leider kann ich morgen nicht zum Kurs kommen. Ich bin krank und muss zum Arzt gehen. Am Donnerstag komme ich wieder. Was sind die Hausaufgaben? Können Sie mir bitte eine E-Mail schreiben?

Viele Grüße
Rami</div></div>
<div class="box"><button class="btn wa" id="calc">احسب النتيجة</button><div id="exres" aria-live="polite"></div></div>`;
 const ans={};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-g] [data-v]');if(!b)return;const g=b.parentElement;g.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b));g.querySelectorAll('[data-v]').forEach(x=>x.style.outline=x===b?'3px solid var(--deep)':'');ans[g.dataset.g]=+b.dataset.v});
 $('letter').addEventListener('input',e=>{const n=e.target.value.trim().split(/\s+/).filter(Boolean).length;$('wc').textContent=n+' كلمة'});
 $('model').onclick=()=>{$('modelt').hidden=!$('modelt').hidden};
 $('aiFix').onclick=()=>selfCheck('A1','اكتب لمعلّمتك أنك لن تأتي غداً: السبب، ومتى تعود، واسأل عن الواجب (نحو 30 كلمة).',$('letter').value,$('aiOut'),$('aiFix'));
 $('calc').onclick=()=>{
  let h=0,l=0,f=0;
  EX.hoeren.forEach((x,k)=>{const g=el.querySelector(`[data-g="h${k}"]`);g.querySelectorAll('[data-v]').forEach(b=>{b.classList.toggle('ok',+b.dataset.v===x[3]);b.classList.toggle('no',ans['h'+k]===+b.dataset.v&&+b.dataset.v!==x[3])});if(ans['h'+k]===x[3])h++});
  EX.lesen.forEach(([t,st],k)=>st.forEach(([s,r],j)=>{const id=`l${k}_${j}`,g=el.querySelector(`[data-g="${id}"]`);g.querySelectorAll('[data-v]').forEach(b=>{b.classList.toggle('ok',+b.dataset.v===r);b.classList.toggle('no',ans[id]===+b.dataset.v&&+b.dataset.v!==r)});if(ans[id]===r)l++}));
  EX.form.f.forEach(([,,ok],k)=>{const v=norm($('ff'+k).value),good=ok.some(o=>v===o||v.includes(o));if(good)f++;$('fr'+k).innerHTML=good?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>'});
  const tot=h+l+f,max=16,pc=Math.round(tot/max*100);
  $('exres').innerHTML=`<div class="score" style="margin-top:14px">${pc}%</div><p>الاستماع ${h}/4 · القراءة ${l}/7 · الاستمارة ${f}/5</p><p><b>${pc>=60?"أحسنت! أنت على الطريق الصحيح. في الدورة نكمل الكتابة والمحادثة ونتدرب على امتحانات كاملة.":"تحتاج إلى تدريب أكثر قبل الامتحان. دورة لم الشمل A1 تحضّرك خلال شهرين ونصف."}</b></p><a class="btn wa" href="${WA+encodeURIComponent('مرحباً، حصلت على '+pc+'% في الامتحان التجريبي A1 على موقعكم، وأريد التسجيل في دورة لم الشمل.')}">سجّل في دورة لم الشمل</a>`;
  store.set('exam',{pc,at:new Date().toLocaleDateString('ar')});
 };
}

/* ---------- 2. listening ---------- */
const LI=[
["Ich heiße Sara und komme aus Homs.","من أين سارة؟",["من حمص","من حلب","من دمشق"],0],
["Der Termin ist am Dienstag um neun Uhr.","متى الموعد؟",["الثلاثاء الساعة 9","الخميس الساعة 9","الثلاثاء الساعة 10"],0],
["Das kostet zwölf Euro fünfzig.","كم السعر؟",["12,50 €","20,50 €","12,15 €"],0],
["Meine Telefonnummer ist null eins sieben neun, vier fünf sechs.","ما الرقم؟",["0179 456","0197 456","0179 465"],0],
["Der Zug nach Berlin fährt von Gleis drei.","من أي رصيف؟",["3","13","30"],0],
["Ich habe zwei Kinder, einen Sohn und eine Tochter.","كم ولداً عنده؟",["ابن وابنة","ابنان","ابنتان"],0],
["Wir treffen uns am Samstag im Café.","أين ومتى يلتقون؟",["السبت في المقهى","الأحد في المقهى","السبت في المطعم"],0],
["Bitte öffnen Sie das Fenster.","ماذا يطلب؟",["فتح النافذة","إغلاق الباب","فتح الباب"],0],
["Ich bin dreiundzwanzig Jahre alt.","كم عمره؟",["23","32","33"],0],
["Die Apotheke ist neben der Bank.","أين الصيدلية؟",["بجانب البنك","مقابل البنك","خلف البنك"],0]];
const DICT=["Hallo","Danke","Wasser","Montag","Bahnhof","Wohnung","Prüfung","Familie"];
function listen(){
 const el=$('sec-listen');
 el.innerHTML=`<h2>تمارين استماع</h2><p class="lead">استمع إلى الجملة واختر معناها. يمكنك الاستماع ببطء، أو عرض النص إن لم تفهم.</p>${noTTS()}<div class="box" id="lq"></div><div class="box"><h3>إملاء: اكتب الكلمة التي تسمعها</h3><div id="dq"></div></div>`;
 quiz($('lq'),shuffle(LI).map(([t,q,o,a])=>[q,o,a,'',sayBtns(t)]),{ar:true});
 let d=0,ds=0;const dq=$('dq');
 const dd=()=>{if(d>=DICT.length){dq.innerHTML=`<div class="score">${ds} من ${DICT.length}</div><button class="btn nx" id="dag">ابدأ الإملاء من جديد</button>`;$('dag').onclick=()=>{d=0;ds=0;dd()};return}
  dq.innerHTML=`<p class="prog">كلمة ${d+1} من ${DICT.length}</p>${sayBtns(DICT[d])}<div class="row2"><input type="text" class="de" id="din" autocomplete="off" style="max-width:280px"><button class="btn nx" id="dok">تحقّق من جوابي</button></div><p class="fb" role="status" aria-live="polite" id="dfb"></p>`;
  const check=()=>{const v=$('din').value;if(!v.trim())return;const w=DICT[d],good=v.trim()===w,close=norm(v)===norm(w);if(close)ds++;$('dfb').innerHTML=(good?'<span class="ok-t">صحيح!</span>':close?'<span class="ok-t">صحيح تقريباً.</span> انتبه للحرف الكبير أو ä ö ü ß: ':'<span class="no-t">خطأ.</span> الصحيح: ')+`<span class="de">${w}</span>`;$('dok').textContent='التالي';$('dok').onclick=()=>{d++;dd()}};
  $('dok').onclick=check;$('din').addEventListener('keydown',e=>{if(e.key==='Enter')$('dok').click()})};
 dd();
}

/* ---------- 3. der/die/das ---------- */
const W={der:"Tisch Stuhl Vater Bruder Sohn Mann Lehrer Arzt Tag Monat Montag Freitag Januar Mai Sommer Winter Morgen Abend Apfel Kaffee Tee Zug Bus Bahnhof Kühlschrank Computer Schlüssel Garten Löffel Kopf Fuß Arm Name Freund Hund Regen Schnee Saft Käse Termin Pass Beruf Brief Markt Weg",
die:"Mutter Schwester Tochter Frau Lehrerin Ärztin Freundin Lampe Tasche Küche Schule Straße Stadt Wohnung Zeitung Rechnung Prüfung Übung Freiheit Gesundheit Möglichkeit Universität Information Nation Bäckerei Polizei Familie Blume Katze Uhr Tür Woche Zeit Hand Nase Milch Banane Tomate Sprache Musik",
das:"Buch Haus Auto Kind Mädchen Brötchen Fenster Zimmer Bett Bad Brot Wasser Ei Handy Foto Kino Hotel Restaurant Geld Jahr Wetter Essen Lernen Schwimmen Datum Museum Zentrum Instrument Dokument Problem Land Bild Heft Fahrrad Flugzeug Glas Ohr Auge Herz Formular"};
const AR={Tisch:"طاولة",Stuhl:"كرسي",Vater:"أب",Bruder:"أخ",Sohn:"ابن",Mann:"رجل",Lehrer:"معلّم",Arzt:"طبيب",Tag:"يوم",Monat:"شهر",Montag:"الاثنين",Freitag:"الجمعة",Januar:"كانون الثاني",Mai:"أيار",Sommer:"صيف",Winter:"شتاء",Morgen:"صباح",Abend:"مساء",Apfel:"تفاحة",Kaffee:"قهوة",Tee:"شاي",Zug:"قطار",Bus:"باص",Bahnhof:"محطة قطار",Kühlschrank:"براد",Computer:"كمبيوتر",Schlüssel:"مفتاح",Garten:"حديقة",Löffel:"ملعقة",Kopf:"رأس",Fuß:"قدم",Arm:"ذراع",Name:"اسم",Freund:"صديق",Hund:"كلب",Regen:"مطر",Schnee:"ثلج",Saft:"عصير",Käse:"جبنة",Termin:"موعد",Pass:"جواز سفر",Beruf:"مهنة",Brief:"رسالة",Markt:"سوق",Weg:"طريق",Mutter:"أم",Schwester:"أخت",Tochter:"ابنة",Frau:"امرأة",Lehrerin:"معلّمة",Ärztin:"طبيبة",Freundin:"صديقة",Lampe:"مصباح",Tasche:"حقيبة",Küche:"مطبخ",Schule:"مدرسة",Straße:"شارع",Stadt:"مدينة",Wohnung:"شقة",Zeitung:"جريدة",Rechnung:"فاتورة",Prüfung:"امتحان",Übung:"تمرين",Freiheit:"حرية",Gesundheit:"صحة",Möglichkeit:"إمكانية",Universität:"جامعة",Information:"معلومة",Nation:"أمة",Bäckerei:"مخبز",Polizei:"شرطة",Familie:"عائلة",Blume:"وردة",Katze:"قطة",Uhr:"ساعة",Tür:"باب",Woche:"أسبوع",Zeit:"وقت",Hand:"يد",Nase:"أنف",Milch:"حليب",Banane:"موزة",Tomate:"بندورة",Sprache:"لغة",Musik:"موسيقى",Buch:"كتاب",Haus:"بيت",Auto:"سيارة",Kind:"طفل",Mädchen:"فتاة",Brötchen:"خبزة صغيرة",Fenster:"نافذة",Zimmer:"غرفة",Bett:"سرير",Bad:"حمّام",Brot:"خبز",Wasser:"ماء",Ei:"بيضة",Handy:"موبايل",Foto:"صورة",Kino:"سينما",Hotel:"فندق",Restaurant:"مطعم",Geld:"مال",Jahr:"سنة",Wetter:"طقس",Essen:"طعام",Lernen:"التعلّم",Schwimmen:"السباحة",Datum:"تاريخ",Museum:"متحف",Zentrum:"مركز",Instrument:"آلة",Dokument:"وثيقة",Problem:"مشكلة",Land:"بلد",Bild:"صورة، لوحة",Heft:"دفتر",Fahrrad:"دراجة",Flugzeug:"طائرة",Glas:"كأس",Ohr:"أذن",Auge:"عين",Herz:"قلب",Formular:"استمارة"};
const W2={"der": [["Vertrag", "عقد"], ["Antrag", "طلب رسمي"], ["Nachweis", "إثبات"], ["Lebenslauf", "سيرة ذاتية"], ["Vermieter", "مؤجّر"], ["Nachbar", "جار"], ["Strom", "كهرباء"], ["Flughafen", "مطار"], ["Urlaub", "إجازة"], ["Kollege", "زميل"], ["Chef", "مدير"], ["Erfolg", "نجاح"], ["Vorteil", "ميزة"], ["Nachteil", "عيب"], ["Unterricht", "تعليم، درس"], ["Schalter", "شبّاك"], ["Husten", "سعال"], ["Schmerz", "ألم"], ["Verkehr", "حركة المرور"], ["Führerschein", "رخصة قيادة"], ["Ausflug", "رحلة قصيرة"], ["Wunsch", "أمنية"], ["Grund", "سبب"], ["Zweck", "غرض"], ["Betrieb", "منشأة"]], "die": [["Miete", "إيجار"], ["Heizung", "تدفئة"], ["Versicherung", "تأمين"], ["Krankenkasse", "صندوق التأمين الصحي"], ["Bewerbung", "طلب توظيف"], ["Stelle", "وظيفة"], ["Firma", "شركة"], ["Erfahrung", "خبرة"], ["Meinung", "رأي"], ["Lösung", "حل"], ["Gesellschaft", "مجتمع"], ["Umwelt", "بيئة"], ["Zukunft", "مستقبل"], ["Vergangenheit", "ماضٍ"], ["Ausbildung", "تدريب مهني"], ["Kündigung", "إنهاء العقد"], ["Bescheinigung", "إفادة رسمية"], ["Frist", "مهلة"], ["Voraussetzung", "شرط"], ["Behörde", "دائرة رسمية"], ["Reise", "رحلة"], ["Größe", "مقاس"], ["Erkältung", "زكام"], ["Tablette", "حبة دواء"], ["Verspätung", "تأخير"]], "das": [["Gehalt", "راتب"], ["Konto", "حساب بنكي"], ["Rezept", "وصفة طبية"], ["Fieber", "حرارة"], ["Gepäck", "أمتعة"], ["Gleis", "رصيف المحطة"], ["Ergebnis", "نتيجة"], ["Ziel", "هدف"], ["Angebot", "عرض"], ["Gespräch", "محادثة"], ["Studium", "دراسة جامعية"], ["Praktikum", "تدريب عملي"], ["Zeugnis", "شهادة مدرسية"], ["Unternehmen", "شركة"], ["Verhalten", "سلوك"], ["Gefühl", "شعور"], ["Verständnis", "فهم"], ["Gerät", "جهاز"], ["Werkzeug", "أداة"], ["Medikament", "دواء"]]};
for(const a in W2)W2[a].forEach(([w,t])=>AR[w]=t);
const RULES=[[/(ung|heit|keit|ität|tion|ei|schaft)$/,"die","الكلمات المنتهية بـ ‎-ung -heit -keit -ität -tion -ei -schaft‎ مؤنثة دائماً: die."],[/(chen|lein)$/,"das","المنتهية بـ ‎-chen -lein‎ (التصغير) دائماً das، حتى das Mädchen."],[/(um|ment)$/,"das","المنتهية بـ ‎-um -ment‎ غالباً das."],[/^(Montag|Freitag|Januar|Mai|Sommer|Winter|Morgen|Abend)$/,"der","أيام الأسبوع والأشهر والفصول وأوقات اليوم: der."],[/^(Lernen|Schwimmen|Essen|Unternehmen|Verhalten)$/,"das","الفعل عندما يصبح اسماً: das (das Lernen)."],[/nis$/,"das","المنتهية بـ ‎-nis‎ غالباً das (das Ergebnis، das Zeugnis)."],[/^Ge/,"das","كثير من الأسماء التي تبدأ بـ ‎Ge-‎ محايدة: das Gespräch، das Gefühl."],[/in$/,"die","المؤنث من المهن والأشخاص بـ ‎-in‎: die (die Lehrerin)."],[/^(Vater|Bruder|Sohn|Mann|Lehrer|Arzt|Freund|Kollege|Chef|Nachbar|Vermieter)$/,"der","الذكور من الأشخاص: der."],[/e$/,"die","أغلب الكلمات المنتهية بـ ‎-e‎ مؤنثة: die (مع استثناءات مثل der Name، der Käse)."]];
const hint=w=>{for(const[r,a,t]of RULES)if(r.test(w))return{a,t};return null};
function artikel(){
 const el=$('sec-artikel');
 const A1=[],A2=[];for(const a in W)W[a].split(' ').forEach(w=>A1.push([w,a]));for(const a in W2)W2[a].forEach(([w])=>A2.push([w,a]));
 let lvl=store.get('artL','all');const pool=()=>lvl==='A1'?A1:lvl==='A2'?A2:A1.concat(A2);let all=pool();
 let st=store.get('art',{ok:0,n:0,best:0}),streak=0,cur=null,q=shuffle(all);
 el.innerHTML=`<h2>مدرّب der/die/das</h2><p class="lead">${A1.length+A2.length} كلمة شائعة. اختر أداة التعريف، وتعلّم القاعدة التي تساعدك على التخمين.</p><div class="tabs" id="alv">${[["all","كل الكلمات"],["A1","A1"],["A2","A2 وB1"]].map(([k,t])=>`<button data-l="${k}" aria-selected="${k===lvl}">${t}</button>`).join("")}</div>
<div class="box"><div class="row2" style="justify-content:space-between"><span class="prog" id="ast"></span><span class="pill" id="astr"></span></div><div class="flash" id="aw"></div><div class="big3" style="margin-top:12px"><button class="de" data-a="der">der</button><button class="de" data-a="die">die</button><button class="de" data-a="das">das</button></div><p class="fb" role="status" aria-live="polite" id="afb"></p></div>
<details class="box" style="padding:4px 22px"><summary>قواعد تساعدك على التخمين</summary>${RULES.map(r=>`<div class="rule">${r[2]}</div>`).join('')}<div class="rule">المنتهية بـ ‎-er‎ غالباً der، لكن انتبه: das Fenster، das Zimmer، das Wasser.</div></details>`;
 const stat=()=>{$('ast').textContent=`صحيح ${st.ok} من ${st.n} · أفضل سلسلة: ${st.best}`;$('astr').textContent=`سلسلة: ${streak}`};
 const next=()=>{if(!q.length)q=shuffle(all);cur=q.pop();$('aw').innerHTML=`<div class="w1 de">${cur[0]}</div><div class="w2">${AR[cur[0]]||''}</div><button class="say slow" data-say="${cur[0]}" data-r="0.8" aria-label="استمع">▶</button>`;$('afb').textContent='';el.querySelectorAll('[data-a]').forEach(b=>{b.disabled=false;b.className='de'});stat()};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const ok=b.dataset.a===cur[1];st.n++;if(ok){st.ok++;streak++;st.best=Math.max(st.best,streak)}else streak=0;store.set('art',st);
  el.querySelectorAll('[data-a]').forEach(x=>{x.disabled=true;if(x.dataset.a===cur[1])x.classList.add('ok')});if(!ok)b.classList.add('no');
  const h=hint(cur[0]);$('afb').innerHTML=(ok?'<span class="ok-t">صحيح!</span> ':'<span class="no-t">خطأ.</span> ')+`<span class="de">${cur[1]} ${cur[0]}</span>`+(h&&h.a===cur[1]?' · '+h.t:'');stat();setTimeout(next,ok?1100:2600)});
 $('alv').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lvl=b.dataset.l;store.set('artL',lvl);$('alv').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));all=pool();q=shuffle(all);next()};
 next();
}

/* ---------- 4. flashcards (Leitner) ---------- */
const LV=Object.fromEntries(Object.entries(window.VOC||{}).map(([k,t])=>[k,t.trim().split("\n").map(l=>l.split("|"))]));
function cards(){
 const el=$('sec-cards');
 const ALL=Object.values(LV).flat(),d=new Date(),dayN=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),wod=ALL[(dayN*7)%ALL.length];
 let box=store.get('box',{}),lvl=store.get('cardL','A1');if(!LV[lvl])lvl='A1';let V=LV[lvl];
 el.innerHTML=`<h2>بطاقات المفردات</h2><div class="wod"><span>كلمة اليوم</span><b class="de">${esc(wod[0])}</b><span>${esc(wod[1])}</span><button class="say" data-say="${esc(wod[0])}" data-r="0.85" aria-label="استمع">▶</button></div><p class="lead">${ALL.length} كلمة وعبارة من A1 حتى B2. الكلمة التي تعرفها تظهر أقل، والتي تنساها تعود بسرعة.</p><div class="tabs" id="clv">${Object.keys(LV).map(k=>`<button data-l="${k}" aria-selected="${k===lvl}" class="de">${k} · ${LV[k].length}</button>`).join("")}</div><div class="box"><p class="prog" id="cst"></p><div class="flash" id="cf" style="cursor:pointer" role="button" tabindex="0" aria-label="اقلب البطاقة"></div><div class="row2" id="cb" hidden style="justify-content:center"><button class="btn" style="background:#c8372d;color:#fff" data-k="0">لم أعرفها</button><button class="btn" style="background:#1c9c52;color:#fff" data-k="1">عرفتها</button></div><p class="row2"><button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="creset">ابدأ من جديد</button></p></div>`;
 let cur=null,flipped=false;
 const pick=()=>{const w=V.map(v=>{const b=box[v[0]]||0;return[v,1/(1+b*b)]});let r=Math.random()*w.reduce((a,x)=>a+x[1],0);for(const[v,p]of w){if((r-=p)<=0)return v}return V[0]};
 const stat=()=>{const known=V.filter(v=>(box[v[0]]||0)>=3).length;$('cst').textContent=`حفظت ${known} من ${V.length} كلمة`};
 const show=()=>{let n;do{n=pick()}while(V.length>1&&n===cur);cur=n;flipped=false;$('cf').innerHTML=`<div class="w1 de">${esc(cur[0])}</div><span class="prog">اضغط لترى المعنى</span>`;$('cb').hidden=true;stat()};
 const flip=()=>{if(flipped)return;flipped=true;say(cur[0],0.85);$('cf').innerHTML=`<div class="w1 de">${esc(cur[0])}</div><div class="w2">${esc(cur[1])}</div>`;$('cb').hidden=false};
 $('cf').onclick=flip;$('cf').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};
 $('cb').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=cur[0];box[k]=b.dataset.k==='1'?Math.min((box[k]||0)+1,5):0;store.set('box',box);show()};
 $('creset').onclick=()=>{V.forEach(v=>delete box[v[0]]);store.set('box',box);show()};
 $('clv').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lvl=b.dataset.l;store.set('cardL',lvl);V=LV[lvl];$('clv').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));cur=null;show()};
 show();
}

/* ---------- 5. quick grammar ---------- */
const Q={
"A1: أفعال وضمائر":[["Ich ___ Ahmad.",["bin","bist","ist"],0,"ich bin، du bist، er/sie ist."],["Du ___ sehr nett.",["bist","bin","sind"],0,"مع du نقول bist."],["Meine Mutter ___ Lehrerin.",["ist","sind","seid"],0,"المفرد الغائب (er/sie/es) يأخذ ist."],["Wir ___ aus Damaskus.",["sind","seid","ist"],0,"wir sind، ihr seid."],["Wie ___ du?",["heißt","heiße","heißen"],0,"du heißt."],["Er ___ in Aleppo.",["wohnt","wohne","wohnst"],0,"er/sie/es + ‎-t‎."]],
"A1: der/die/das وkein":[["Ich habe ___ Auto.",["kein","keine","nicht"],0,"das Auto → kein Auto. نستعمل kein مع الأسماء."],["Das ist ___ Lampe.",["eine","ein","einen"],0,"die Lampe → eine Lampe."],["Ich sehe ___ Mann.",["den","der","dem"],0,"المفعول به (Akkusativ) للمذكر: den."],["Ich trinke ___ Kaffee.",["keinen","kein","keine"],0,"der Kaffee في حالة النصب: keinen."]],
"A2: الماضي والجر":[["Ich ___ gestern nach Damaskus gefahren.",["bin","habe","war"],0,"أفعال الحركة من مكان إلى مكان تأخذ sein في الـ Perfekt."],["Ich gebe ___ Kind das Buch.",["dem","den","das"],0,"geben + Dativ: das Kind → dem Kind."],["Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.",["weil","denn","aber"],0,"بعد weil يذهب الفعل إلى آخر الجملة."],["Gestern ___ ich keine Zeit.",["hatte","habe","hätte"],0,"الماضي البسيط من haben: hatte."],["Kannst du ___ morgen anrufen?",["mich","mir","ich"],0,"anrufen يأخذ Akkusativ: mich."],["Das Wetter ist heute ___ als gestern.",["besser","gut","am besten"],0,"المقارنة: gut → besser → am besten."]],
"B1: جمل مركّبة":[["Das ist die Frau, ___ ich gestern geholfen habe.",["der","die","den"],0,"helfen + Dativ، والمؤنث في Dativ: der."],["Ich weiß nicht, ___ er heute kommt.",["ob","wenn","dass"],0,"للسؤال غير المباشر بنعم أو لا نستعمل ob."],["Die Briefe ___ gestern verschickt.",["wurden","werden","worden"],0,"المبني للمجهول في الماضي: wurden + Partizip II."],["Ich habe keine Lust, heute ___ .",["einzukaufen","einkaufen","zu einkaufen"],0,"مع الأفعال القابلة للفصل تدخل zu في الوسط: einzukaufen."],["___ ich nach Hause kam, war niemand da.",["Als","Wenn","Wann"],0,"als لحدث واحد في الماضي."],["Er spricht so gut Deutsch, ___ alle ihn verstehen.",["dass","damit","weil"],0,"so … dass: لدرجة أنّ."]],
"A1: الأفعال المساعدة":[["Ich ___ heute nicht kommen.",["kann","kannst","können"],0,"مع ich: kann، والفعل الثاني يذهب إلى آخر الجملة."],["___ du mir bitte helfen?",["Kannst","Kann","Könnt"],0,"مع du: kannst."],["Hier ___ man nicht rauchen.",["darf","dürfen","darfst"],0,"man مثل er: darf."],["Wir ___ jeden Tag Deutsch lernen.",["müssen","muss","musst"],0,"مع wir: müssen."],["Er ___ einen Tee trinken.",["möchte","möchtest","möchten"],0,"er möchte (يرغب بلطف)."],["Ihr ___ jetzt nach Hause gehen.",["sollt","soll","sollen"],0,"مع ihr: sollt."]],
"A1: الوقت والمكان":[["Ich komme ___ Montag.",["am","im","um"],0,"مع أيام الأسبوع: am."],["Der Kurs beginnt ___ 9 Uhr.",["um","am","im"],0,"مع الساعة: um."],["Ich habe ___ Juli Geburtstag.",["im","am","um"],0,"مع الأشهر والفصول: im."],["Ich wohne ___ Damaskus.",["in","nach","zu"],0,"مكان السكن: in."],["Morgen fahre ich ___ Deutschland.",["nach","in","zu"],0,"للذهاب إلى بلد أو مدينة بلا أداة تعريف: nach."],["Ich gehe ___ Arzt.",["zum","nach","in"],0,"للذهاب إلى شخص: zu (zum = zu dem)."]],
"A2: أين؟ وإلى أين؟":[["Ich lege das Buch auf ___ Tisch.",["den","dem","der"],0,"إلى أين؟ (حركة) → Akkusativ: den."],["Das Buch liegt auf ___ Tisch.",["dem","den","der"],0,"أين؟ (ثبات) → Dativ: dem."],["Ich hänge das Bild an ___ Wand.",["die","der","den"],0,"إلى أين؟ die Wand → die."],["Das Bild hängt an ___ Wand.",["der","die","den"],0,"أين؟ die Wand في Dativ → der."],["Die Katze springt unter ___ Bett.",["das","dem","den"],0,"حركة إلى مكان: Akkusativ، das Bett → das."],["Wir sitzen in ___ Küche.",["der","die","den"],0,"أين؟ die Küche في Dativ → der."]],
"A2: الأفعال الانعكاسية والصفات":[["Ich freue ___ auf den Urlaub.",["mich","mir","sich"],0,"sich freuen: ich freue mich."],["Er wäscht ___ die Hände.",["sich","ihm","ihn"],0,"للغائب: sich."],["Wir treffen ___ um acht Uhr.",["uns","euch","sich"],0,"wir → uns."],["Ich habe einen ___ Bruder.",["kleinen","kleiner","kleine"],0,"مذكر في Akkusativ بعد einen: ‎-en‎."],["Das ist eine ___ Idee.",["gute","guten","guter"],0,"مؤنث بعد eine في Nominativ: ‎-e‎."],["Ich wohne in einem ___ Haus.",["großen","großes","große"],0,"بعد einem (Dativ): ‎-en‎."]],
"B1: الشرط والمبني للمجهول":[["Ich ___ gern mehr Zeit.",["hätte","habe","hatte"],0,"للتمني: Konjunktiv II من haben = hätte."],["An deiner Stelle ___ ich zum Arzt gehen.",["würde","werde","wurde"],0,"للنصيحة: würde + Infinitiv."],["Wenn ich reich ___, würde ich viel reisen.",["wäre","bin","war"],0,"شرط غير واقعي: wäre."],["Das Auto ___ gerade repariert.",["wird","ist","hat"],0,"مجهول في الحاضر: wird + Partizip II."],["Der Brief muss heute geschrieben ___ .",["werden","wird","worden"],0,"مع الأفعال المساعدة: Partizip II + werden."],["Die Prüfung ___ letzte Woche korrigiert.",["wurde","wird","würde"],0,"مجهول في الماضي: wurde."]],
"B1: أدوات الربط":[["Ich bleibe zu Hause, ___ ich krank bin.",["weil","deshalb","trotzdem"],0,"weil + الفعل في آخر الجملة."],["Ich bin krank, ___ bleibe ich zu Hause.",["deshalb","weil","obwohl"],0,"deshalb يأتي بعده الفعل مباشرة."],["___ es kalt ist, gehe ich spazieren.",["Obwohl","Trotzdem","Weil"],0,"obwohl = رغم أنّ، والفعل في آخر الجملة."],["Ich lerne viel, ___ ich die Prüfung bestehe.",["damit","um","dass"],0,"damit + جملة كاملة بفاعل."],["Ich lerne viel, ___ die Prüfung zu bestehen.",["um","damit","für"],0,"um … zu + Infinitiv عندما يكون الفاعل نفسه."],["___ du Zeit hast, ruf mich bitte an.",["Falls","Ob","Als"],0,"falls = في حال."]],
"B2: تراكيب متقدمة":[["___ des Regens fand das Konzert statt.",["Trotz","Obwohl","Wegen"],0,"trotz + Genitiv = رغم."],["___ der hohen Kosten wurde das Projekt gestoppt.",["Aufgrund","Obwohl","Trotz"],0,"aufgrund + Genitiv = بسبب."],["Er tut so, als ob er krank ___ .",["wäre","ist","sei gewesen"],0,"als ob + Konjunktiv II."],["Die Firma sucht ___ Fachkräfte als auch Auszubildende.",["sowohl","weder","entweder"],0,"sowohl … als auch = كلٌّ من … و…"],["Ich habe ___ Zeit noch Geld.",["weder","sowohl","entweder"],0,"weder … noch = لا … ولا."],["Der Bericht ist bis Freitag ___ .",["abzugeben","abgeben","abgegeben"],0,"sein + zu + Infinitiv = يجب أن يُسلَّم."],["Das ___ Kind braucht seine Mutter.",["weinende","geweinte","weinend"],0,"Partizip I كصفة: weinend + نهاية الصفة."],["Je früher du anfängst, ___ besser.",["desto","als","so"],0,"je … desto = كلما … كلما."]],
"B2: لغة رسمية":[["Nach ___ des Vertrags beginnt die Arbeit.",["der Unterzeichnung","die Unterzeichnung","dem Unterzeichnung"],0,"nach + Dativ، و die Unterzeichnung → der Unterzeichnung."],["Wegen ___ Preise kaufen die Leute weniger.",["der steigenden","die steigenden","den steigenden"],0,"wegen + Genitiv جمع: der steigenden."],["Er hat einen Antrag auf Verlängerung ___ .",["gestellt","gemacht","getan"],0,"التعبير الثابت: einen Antrag stellen."],["Wir müssen alle Möglichkeiten in Betracht ___ .",["ziehen","nehmen","bringen"],0,"التعبير الثابت: in Betracht ziehen."],["Sie legt großen Wert ___ Pünktlichkeit.",["auf","an","für"],0,"Wert legen auf + Akkusativ."],["Das neue Gesetz tritt im Januar in ___ .",["Kraft","Wirkung","Geltung"],0,"التعبير الثابت: in Kraft treten."]]};
function quick(){
 const el=$('sec-quick'),ks=Object.keys(Q);
 el.innerHTML=`<h2>تمارين قواعد سريعة</h2><p class="lead">اختر مجموعة. بعد كل سؤال تظهر القاعدة بالعربية.</p><div class="tabs" id="qt">${ks.map((k,i)=>`<button data-q="${i}" aria-selected="${i===0}">${k}</button>`).join('')}</div><div class="ex" id="qx"></div>`;
 const run=i=>{const old=$('qx'),n=old.cloneNode(false);old.replaceWith(n);quiz(n,shuffle(Q[ks[i]]))};
 $('qt').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;$('qt').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));run(+b.dataset.q)};
 run(0);
 const SB=[["A1","Ich komme aus Syrien."],["A1","Wie alt bist du?"],["A1","Am Montag habe ich einen Termin."],["A2","Ich bin gestern ins Kino gegangen."],["A2","Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte."],["A2","Kannst du mich morgen anrufen?"],["B1","Ich weiß nicht, ob der Kurs heute stattfindet."],["B1","Wenn ich mehr Zeit hätte, würde ich mehr lesen."],["B1","Der Antrag muss bis Freitag eingereicht werden."],["B2","Trotz des schlechten Wetters sind wir spazieren gegangen."]];
 const box=document.createElement('div');box.className='box';box.style.marginTop='20px';el.appendChild(box);
 let si=0,built=[],pool=[];
 const sd=()=>{const [l,t]=SB[si];const w=t.replace(/[.?!]$/,'').split(' ');pool=shuffle(w.map((x,i)=>({x,i})));built=[];draw()};
 const draw=()=>{const [l,t]=SB[si];box.innerHTML=`<h3>رتّب الكلمات لتكوّن جملة صحيحة <span class="pill de">${l}</span></h3><p class="prog">جملة ${si+1} من ${SB.length}. اضغط الكلمات بالترتيب الصحيح.</p><div class="tpl" style="min-height:52px">${built.map(o=>esc(o.x)).join(' ')}</div><div class="row2 de" style="direction:ltr">${pool.map((o,k)=>`<button class="btn" style="min-height:44px;background:var(--bg);color:var(--ink);border:2px solid var(--edge)" data-w="${k}">${esc(o.x)}</button>`).join('')}</div><p class="fb" role="status" aria-live="polite" id="sbf"></p><div class="row2"><button class="btn nx" id="sbu">تراجع</button><button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="sbn">الجملة التالية</button></div>`;
  if(!pool.length){const ok=built.map(o=>o.x).join(' ')===t.replace(/[.?!]$/,'');$('sbf').innerHTML=ok?'<span class="ok-t">صحيح!</span>':'<span class="no-t">ليس بعد.</span> الصحيح: <span class="de">'+esc(t)+'</span>'}};
 box.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b){built.push(pool.splice(+b.dataset.w,1)[0]);draw();return}
  if(e.target.id==='sbu'&&built.length){pool.push(built.pop());draw()}
  if(e.target.id==='sbn'){si=(si+1)%SB.length;sd()}});
 sd();
}


/* ---------- self-check writing (free, no server) ---------- */
const CHK={
 A1:["في أول جملة تحية (Liebe/Lieber … أو Hallo …) وفي الآخر خاتمة (Viele Grüße …).","الفعل في المكان الثاني: Ich <b>komme</b> morgen nicht.","كل الأسماء تبدأ بحرف كبير: der <b>K</b>urs، die <b>H</b>ausaufgaben.","أجبت عن كل نقطة في المهمة.","استعملت du مع الأصدقاء، وSie مع المعلّمة أو الموظف."],
 A2:["التحية والخاتمة تناسبان الشخص (Liebe … / Sehr geehrte …).","الماضي بـ Perfekt صحيح: haben/sein + Partizip II في آخر الجملة.","بعد weil وdass يذهب الفعل إلى آخر الجملة.","الأسماء بحرف كبير، والأداة صحيحة (der/die/das).","أجبت عن كل نقطة في المهمة."],
 B1:["في الرسالة مقدمة وطلب واضح وخاتمة.","استعملت كلمات ربط: deshalb، trotzdem، außerdem، weil، obwohl.","الفعل في آخر الجمل الفرعية.","صيغة رسمية (Sie، Ihnen) في الرسائل الرسمية.","أجبت عن كل نقاط المهمة، وكل نقطة في جملتين على الأقل."],
 B2:["رأيك واضح ومعلّل بأمثلة.","فقرات مرتبة: مقدمة، حجج، خاتمة.","كلمات ربط متنوعة: einerseits … andererseits، zudem، folglich.","جمل متنوعة: جمل فرعية، Passiv، Konjunktiv II.","لم تكرر الكلمات نفسها كثيراً."],
 C1:["حجج وحجج مضادة، ثم موقف واضح.","أسلوب رسمي: صيغ اسمية (Nominalstil) عند الحاجة.","روابط دقيقة: wohingegen، infolgedessen، sofern.","لا لغة عامية، ولا جمل طويلة غامضة.","التزمت بالطول المطلوب."]
};
CHK.C2=CHK.C1;
function selfCheck(level,task,txt,out,btn){
 const t=txt.trim(),w=t.split(/\s+/).filter(Boolean);
 if(w.length<5){out.innerHTML='<p class="no-t">اكتب نصك أولاً (5 كلمات على الأقل).</p>';return}
 const lv=CHK[level]?level:'B1',tips=[];
 const m=task.match(/نحو (\d+) كلمة/),need=m?+m[1]:0;
 if(need)tips.push(w.length>=need*0.8?`<span class="ok-t">✓</span> الطول مناسب: ${w.length} كلمة.`:`<span class="no-t">✗</span> نصك ${w.length} كلمة، والمطلوب نحو ${need}.`);
 const sents=t.split(/(?<=[.!?])\s+/).filter(Boolean),low=sents.filter(x=>/^[a-zäöü]/.test(x)).length;
 tips.push(low?`<span class="no-t">✗</span> ${low} جملة تبدأ بحرف صغير.`:'<span class="ok-t">✓</span> كل الجمل تبدأ بحرف كبير.');
 if(!/[.!?]$/.test(t))tips.push('<span class="no-t">✗</span> ضع نقطة في آخر النص.');
 if(/[\u0600-\u06FF]/.test(t))tips.push('<span class="no-t">✗</span> في نصك كلمات عربية. اكتب بالألمانية فقط.');
 const wa=WA+encodeURIComponent(`مرحباً أستاذ حقي، هذا نصي للتصحيح (المستوى ${level}).\nالمهمة: ${task}\n\n${t}`);
 out.innerHTML=`<h3 style="margin-top:14px">فحص سريع</h3><div class="rule">${tips.join('<br>')}</div>
<h3>راجع نصك بنفسك</h3><p class="prog">اقرأ نصك مرة أخرى، وتأكد من كل نقطة:</p>${CHK[lv].map((c,i)=>`<label class="rule" style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" style="margin-top:5px"> <span>${c}</span></label>`).join('')}
<div class="row2"><a class="btn wa" href="${wa}" target="_blank" rel="noopener">أرسل نصي للمدرّس على واتساب</a></div><p class="note">يصل نصك إلى الأستاذ حقي كما هو، ويصحّحه بنفسه.</p>`;
}
const WT=[["A1","اكتب لمعلّمتك أنك لن تأتي غداً: السبب، ومتى تعود، واسأل عن الواجب (نحو 30 كلمة)."],["A1","ادعُ صديقك إلى عيد ميلادك: اليوم والساعة والمكان، واطلب منه أن يُحضر شيئاً (نحو 30 كلمة)."],["A2","اكتب للمؤجّر أن التدفئة في شقتك معطّلة منذ يومين، واطلب إصلاحها بسرعة (نحو 50 كلمة)."],["A2","اكتب لصديق عن عطلة نهاية الأسبوع الماضية: أين كنت وماذا فعلت (نحو 50 كلمة)."],["B1","اكتب رسالة شكوى لمتجر إلكتروني: وصلك جهاز معطّل، واطلب استبداله أو إعادة المال (نحو 80 كلمة)."],["B1","رأيك: هل العمل من البيت فكرة جيدة؟ اذكر ميزتين وعيباً واحداً (نحو 80 كلمة)."],["B2","اكتب رسالة رسمية لشركة تسأل فيها عن شروط التدريب المهني وموعد البدء ومستوى اللغة المطلوب (نحو 120 كلمة)."],["B2","مقال رأي: هل يمكن أن يحلّ التعليم الرقمي محلّ التعليم في الصف؟ (نحو 150 كلمة)."],["C1","مقال جدلي: مزايا الدراسة في الخارج وتحدياتها، مع خلاصة واضحة (نحو 200 كلمة)."],["حر","موضوع حر: اكتب ما تريد بالألمانية."]];
function freeWrite(host){
 const b=document.createElement('div');b.className='box';host.prepend(b);
 b.innerHTML=`<h3>اكتب وراجع نصك</h3><p class="prog">اختر مهمة حسب مستواك، اكتب نصك، ثم اضغط «راجع نصي». ستحصل على فحص سريع وقائمة مراجعة، وتستطيع أن ترسل نصك للمدرّس على واتساب.</p>
<label class="prog" for="wtk">المهمة</label><select id="wtk">${WT.map(([l,t],i)=>`<option value="${i}">${l} · ${t}</option>`).join('')}</select>
<p class="rule" id="wtt"></p><textarea id="wtx" placeholder="Schreiben Sie hier ..."></textarea><p class="prog" id="wtc">0 كلمة</p><button class="btn wa" id="wtb">راجع نصي</button><div id="wto" aria-live="polite"></div>`;
 const upd=()=>{$('wtt').textContent=WT[+$('wtk').value][1]};upd();$('wtk').onchange=upd;
 $('wtx').oninput=e=>{$('wtc').textContent=e.target.value.trim().split(/\s+/).filter(Boolean).length+' كلمة'};
 $('wtb').onclick=()=>{const [l,t]=WT[+$('wtk').value];selfCheck(l==='حر'?'B1':l,t,$('wtx').value,$('wto'),$('wtb'))};
}

/* ---------- 6. writing & speaking ---------- */
const TPL=[["الاعتذار عن الدرس","Liebe Frau Schmidt,\n\nleider kann ich morgen nicht zum Kurs kommen. Ich bin krank. Am Donnerstag komme ich wieder. Können Sie mir bitte die Hausaufgaben schicken?\n\nViele Grüße\n[Name]"],["قبول دعوة","Lieber Ali,\n\nvielen Dank für die Einladung! Ich komme gern zu deiner Party am Samstag. Soll ich etwas mitbringen? Ich kann einen Kuchen machen.\n\nBis Samstag!\n[Name]"],["تغيير موعد عند الطبيب","Sehr geehrte Damen und Herren,\n\nich habe am Montag um 10 Uhr einen Termin. Leider kann ich nicht kommen, weil ich arbeiten muss. Haben Sie am Mittwoch oder Donnerstag einen Termin frei?\n\nMit freundlichen Grüßen\n[Name]"],["تقديم النفس (المحادثة، الجزء 1)","Name: Ich heiße …\nAlter: Ich bin … Jahre alt.\nLand: Ich komme aus Syrien.\nWohnort: Ich wohne in …\nSprachen: Ich spreche Arabisch und ein bisschen Deutsch.\nBeruf: Ich bin … von Beruf.\nHobby: Mein Hobby ist …"]];
const TH=[["Essen","Frühstück","Was isst du zum Frühstück?"],["Essen","Lieblingsessen","Was ist dein Lieblingsessen?"],["Wohnen","Wohnung","Wie groß ist deine Wohnung?"],["Freizeit","Wochenende","Was machst du am Wochenende?"],["Familie","Geschwister","Hast du Geschwister?"],["Einkaufen","Supermarkt","Wann gehst du in den Supermarkt?"],["Arbeit","Beruf","Was bist du von Beruf?"],["Reisen","Urlaub","Wohin fährst du im Urlaub?"]];
const BI=[["فتح النافذة","Können Sie bitte das Fenster öffnen?"],["كأس ماء","Ich möchte bitte ein Glas Wasser."],["الإعادة ببطء","Können Sie das bitte langsam wiederholen?"],["قلم","Kannst du mir bitte einen Kuli geben?"],["إغلاق الباب","Mach bitte die Tür zu!"],["الحساب في المطعم","Die Rechnung, bitte!"]];
function write(){
 const el=$('sec-write');
 el.innerHTML=`<h2>الكتابة والمحادثة A1</h2><p class="lead">قوالب جاهزة لأكثر رسائل الامتحان شيوعاً، وبطاقات محادثة مثل امتحان Start Deutsch 1.</p>
${TPL.map(([t,x],k)=>`<div class="box"><h3>${t}</h3><div class="tpl" id="tp${k}">${esc(x)}</div><div class="row2"><button class="btn nx" data-copy="${k}">انسخ النص</button><button class="say slow" data-say="${esc(x.replace(/\[Name\]|…/g,''))}" data-r="0.8">▶ استمع</button></div></div>`).join('')}
<div class="box"><h3>المحادثة، الجزء 2: اسأل وأجب عن موضوع</h3><p class="prog">اسحب بطاقة، وكوّن سؤالاً بالكلمة، ثم أجب عنه.</p><div class="flash" id="th"></div><div class="row2"><button class="btn nx" id="thn">بطاقة جديدة</button><button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="ths">اعرض مثالاً</button></div></div>
<div class="box"><h3>المحادثة، الجزء 3: اطلب شيئاً بلطف</h3><p class="prog">قل الطلب بالألمانية، ثم قارن مع المثال.</p><div class="flash" id="bi"></div><div class="row2"><button class="btn nx" id="bin">بطاقة جديدة</button><button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="bis">اعرض الجواب</button></div></div>`;
 el.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;try{await navigator.clipboard.writeText(TPL[+b.dataset.copy][1]);b.textContent='نُسخ ✓'}catch(err){const r=document.createRange();r.selectNodeContents($('tp'+b.dataset.copy));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='حدّد النص وانسخه'}setTimeout(()=>b.textContent='انسخ النص',2000)});
 let t,bq;
 const tn=()=>{t=TH[Math.floor(Math.random()*TH.length)];$('th').innerHTML=`<span class="prog de">Thema: ${t[0]}</span><div class="w1 de">${t[1]}</div>`};
 const bn=()=>{bq=BI[Math.floor(Math.random()*BI.length)];$('bi').innerHTML=`<div class="w1" style="font-size:30px">${bq[0]}</div>`};
 $('thn').onclick=tn;$('ths').onclick=()=>{$('th').innerHTML+=`<div class="w2 de">${t[2]}</div>`};
 $('bin').onclick=bn;$('bis').onclick=()=>{$('bi').innerHTML+=`<div class="w2 de">${bq[1]}</div>`;say(bq[1],0.85)};
 tn();bn();
 const hd=el.querySelector('.lead');const holder=document.createElement('div');hd.after(holder);freeWrite(holder);
}

/* ---------- 7. visa checklist ---------- */
const VS={
"لم الشمل (الزوج أو الزوجة)":["جواز سفر ساري المفعول","صور بيومترية حديثة","استمارة طلب الفيزا مملوءة وموقّعة","عقد الزواج مصدّقاً ومترجماً إلى الألمانية","شهادة لغة ألمانية A1 (غوته أو telc أو ÖSD)","صورة عن جواز سفر الزوج أو الزوجة في ألمانيا وإقامته","إثبات السكن والدخل في ألمانيا إن طُلب","شهادات الميلاد للأطفال إن وُجدوا"],
"التدريب المهني (Ausbildung)":["جواز سفر ساري المفعول","صور بيومترية حديثة","استمارة طلب الفيزا","عقد التدريب المهني (Ausbildungsvertrag)","شهادة لغة ألمانية، غالباً B1","الشهادات المدرسية مترجمة ومعترف بها","إثبات القدرة المالية (راتب التدريب أو حساب مجمّد)","سيرة ذاتية بالألمانية","تأمين صحي"],
"الدراسة الجامعية":["جواز سفر ساري المفعول","صور بيومترية حديثة","استمارة طلب الفيزا","قبول جامعي (Zulassung) أو قبول مشروط","شهادة لغة (DSH أو TestDaF أو غيرها حسب البرنامج)","الشهادات الدراسية مصدّقة ومترجمة","إثبات التمويل، عادة حساب مجمّد (Sperrkonto)","تأمين صحي","سيرة ذاتية ورسالة دافع"],
"العمل (عامل مؤهَّل)":["جواز سفر ساري المفعول","صور بيومترية حديثة","استمارة طلب الفيزا","عقد عمل أو عرض عمل ملزم","الاعتراف بالشهادة المهنية أو الجامعية (Anerkennung)","شهادة لغة حسب المهنة","سيرة ذاتية بالألمانية","تأمين صحي"]};
function visa(){
 const el=$('sec-visa'),ks=Object.keys(VS);let chk=store.get('visa',{}),cur=store.get('visaT',0);
 el.innerHTML=`<h2>قائمة أوراق الفيزا</h2><p class="lead">اختر نوع الفيزا، وأشّر على الأوراق التي جهّزتها. تُحفظ علاماتك على جهازك.</p><div class="tabs" id="vt">${ks.map((k,i)=>`<button data-v="${i}">${k}</button>`).join('')}</div><div class="box" id="vl"></div>
<p class="note">هذه قائمة عامة للبدء، وليست استشارة قانونية ملزمة. الأوراق تختلف حسب حالتك وتتغير أحياناً، فتأكّد دائماً من القائمة الرسمية: <a href="https://digital.diplo.de/visa">بوابة الفيزا الألمانية</a>، والسفارة في <a href="https://beirut.diplo.de">بيروت</a> و<a href="https://amman.diplo.de">عمّان</a>. منذ 1.6.2026 يقدّم المقيمون في سوريا طلباتهم في عمّان أو بيروت أو أربيل. الطلاب المسجّلون عندنا يحصلون على إرشاد مجاني في تجهيز الأوراق.</p>`;
 const draw=()=>{$('vt').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-selected',i===cur));const k=ks[cur],L=VS[k],c=chk[k]||[],n=c.filter(Boolean).length;
  $('vl').innerHTML=`<div class="row2" style="justify-content:space-between"><h3 style="margin:0">${k}</h3><span class="pill">${n} من ${L.length}</span></div><div class="bar" style="margin:10px 0 6px"><i style="width:${n/L.length*100}%"></i></div>${L.map((x,i)=>`<label class="chk"><input type="checkbox" data-c="${i}" ${c[i]?'checked':''}><span>${x}</span></label>`).join('')}`};
 $('vt').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;cur=+b.dataset.v;store.set('visaT',cur);draw()};
 $('vl').addEventListener('change',e=>{const i=e.target.dataset.c;if(i==null)return;const k=ks[cur];chk[k]=chk[k]||[];chk[k][+i]=e.target.checked;store.set('visa',chk);draw()});
 draw();
}


/* ---------- 8. typed exercises (gap fill + transformation) ---------- */
const lev=(x,y)=>{const m=x.length,n=y.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(x[i-1]===y[j-1]?0:1));p=c}return p[n]};
const mask=a=>[...a].map((c,i)=>c===' '||i%2===0?c:'_').join('');
function hintFor(v,a,h,t){const A=a.split('|')[0].trim(),d=Math.min(...a.split('|').map(x=>lev(norm(x),norm(v))));
 if(t===1)return d<=2&&v.trim()?'قريب جداً! حرف أو حرفان فقط مختلفان. راجع النهاية والأوملاوت.':(h?'ليس بعد. فكّر في: <bdi class="de">'+esc(h)+'</bdi>':'ليس بعد. فكّر في القاعدة التي يطلبها التمرين.');
 if(t===2){const w=A.split(' ').length;return 'تلميح: يبدأ الجواب بـ <bdi class="de">«'+esc(A.slice(0,Math.min(2,A.length)))+'…»</bdi>، وفيه '+(w>1?w+' كلمات':A.length+' أحرف')+'.'}
 if(t===3)return 'تلميح أخير: <bdi class="de" dir="ltr">'+esc(mask(A))+'</bdi>';
 return 'الجواب: <bdi class="de">'+esc(A)+'</bdi>. قارن بجوابك: ما الذي اختلف؟ أضفناه إلى مراجعتك.'}
const okAns=(v,a)=>v.trim()!==''&&a.split('|').some(x=>norm(x)===norm(v));
function typed(sec,D,key,title,lead,wide){
 const el=$(sec),ks=Object.keys(D||{}),PER=10;let lv=store.get(key+'L',ks[0]),pg=0;if(!ks.includes(lv))lv=ks[0];
 el.innerHTML=`<h2>${title}</h2><p class="lead">${lead}</p><div class="tabs" id="${key}l">${ks.map(k=>`<button class="de" data-l="${k}" aria-selected="${k===lv}">${k} <small class="prog">(${D[k].length})</small></button>`).join('')}</div><div class="tabs" id="${key}p" style="margin-top:-10px"></div><div class="box" id="${key}b"></div>`;
 const draw=()=>{const A=D[lv],np=Math.ceil(A.length/PER);if(pg>=np)pg=0;
  $(key+'p').innerHTML=np>1?Array.from({length:np},(_,i)=>`<button data-p="${i}" aria-selected="${i===pg}">${i*PER+1}–${Math.min(A.length,(i+1)*PER)}</button>`).join(''):'';
  const L=A.slice(pg*PER,(pg+1)*PER),o=pg*PER,cols=wide?'minmax(0,1fr) 28px':'minmax(0,1fr) minmax(0,9em) 28px';
  $(key+'b').innerHTML=L.map((it,i)=>{const q=it[0],h=wide?'':it[1];const lab=wide?`<span style="grid-column:1/-1"><b>${o+i+1}.</b> <bdi class="de" dir="ltr">${esc(q.split(' → ')[0])}</bdi><br><small class="prog" dir="rtl">المطلوب: <bdi>${esc(q.split(' → ')[1]||'')}</bdi></small></span>`:`<span class="de" style="direction:ltr;text-align:left">${o+i+1}. ${esc(q).replace('___','<b>_____</b>')} <small class="prog">(${esc(h)})</small></span>`;
   return `<div class="field" style="grid-template-columns:${cols}">${lab}<input type="text" class="de" id="${key}${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="الجواب ${o+i+1}"><span id="${key}r${i}"></span></div>`}).join('')+`<div class="row2"><button class="btn nx" id="${key}c">صحّح إجاباتي</button><button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="${key}s">اعرض الحلول</button>${pg<np-1?`<button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="${key}n">المجموعة التالية</button>`:''}</div><p class="fb" role="status" aria-live="polite" id="${key}f"></p>`;
  const ans=it=>wide?it[1]:it[2];
  const tries=L.map(()=>0),hid=i=>{let e=$(key+'h'+i);if(!e){e=document.createElement('p');e.id=key+'h'+i;e.className='fb hint';e.style.cssText='grid-column:1/-1;margin:2px 0 0;font-size:15px';$(key+'r'+i).after(e)}return e};
  const addRev=it=>{if(window.REV)REV.add({id:REV.id('t',it[0]),k:'typed',q:it[0],h:wide?'':it[1],a:ans(it),src:title})};
  $(key+'c').onclick=()=>{let n=0;L.forEach((it,i)=>{const v=$(key+i).value,a=ans(it),ok=okAns(v,a);const exact=a.split('|').some(x=>x.trim()===v.trim());if(ok)n++;$(key+'r'+i).innerHTML=ok?(exact||wide?'<span class="ok-t">✓</span>':'<span class="ok-t" title="انتبه للحرف الكبير أو ä ö ü ß">✓؟</span>'):(v.trim()?'<span class="no-t">✗</span>':'');
   if(ok){if($(key+'h'+i))hid(i).innerHTML=tries[i]?'<span class="ok-t">أحسنت!</span>':''}else if(v.trim()&&tries[i]<4){tries[i]++;hid(i).innerHTML=hintFor(v,a,wide?'':it[1],tries[i]);if(tries[i]===4)addRev(it)}});
   $(key+'f').innerHTML=`<span class="${n===L.length?'ok-t':''}">${n} من ${L.length} صحيحة.</span> ${n<L.length?'اقرأ التلميح تحت كل خطأ وحاول مرة أخرى. كل محاولة تكشف تلميحاً أوضح.':'ممتاز!'}`};
  $(key+'s').onclick=()=>{L.forEach((it,i)=>{if(tries[i]&&tries[i]<4&&!okAns($(key+i).value,ans(it)))addRev(it);const a=ans(it).split('|')[0];$(key+'r'+i).innerHTML=`<span class="de prog" style="font-size:13px;${wide?'grid-column:1/-1;display:block':''}">${esc(a)}</span>`;if(wide)$(key+'r'+i).style.gridColumn='1/-1'})};
  const nx=$(key+'n');if(nx)nx.onclick=()=>{pg++;draw();el.scrollIntoView({behavior:'smooth'})};
 };
 $(key+'b').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const i=+e.target.id.slice(key.length);const n=$(key+(i+1));n?n.focus():$(key+'c').click()}});
 $(key+'l').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lv=b.dataset.l;pg=0;store.set(key+'L',lv);$(key+'l').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()};
 $(key+'p').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;pg=+b.dataset.p;draw()};
 draw();
}
function gap(){typed('sec-gap',window.GAP,'gp','اكتب الكلمة في الفراغ','اكتب الصيغة الصحيحة للكلمة بين القوسين. التصحيح يقبل ae وoe وue وss بدل ä ö ü ß.',false)}
function trans(){typed('sec-trans',window.TRANS,'tr','تحويل الجمل','حوّل الجملة كما هو مطلوب تحتها، واكتب الجملة كاملة. علامات الترقيم لا تؤثر في التصحيح.',true)}

/* ---------- 8b. multiple choice sets ---------- */
function choose(){
 const el=$('sec-choose'),C=window.MC||[];let ci=store.get('mcI',0);if(ci>=C.length)ci=0;
 el.innerHTML=`<h2>اختيار من متعدد</h2><p class="lead">اختر موضوعاً، ثم اختر الجواب الصحيح. بعد كل سؤال ترى شرحاً قصيراً.</p><div class="tabs" id="mcl">${C.map((c,i)=>`<button data-i="${i}" aria-selected="${i===ci}">${c[0]} <small class="prog de">${c[1]}</small></button>`).join('')}</div><div class="box" id="mcb"></div>`;
 const draw=()=>{const b=$('mcb').cloneNode(false);$('mcb').replaceWith(b);quiz(b,shuffle(C[ci][2].map(([q,o,ex])=>[q,o,0,ex])))};
 $('mcl').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;ci=+b.dataset.i;store.set('mcI',ci);$('mcl').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()};
 draw();
}

/* ---------- 9. matching ---------- */
function match(){
 const el=$('sec-match'),M=window.MATCH||[];let si=0;
 el.innerHTML=`<h2>توصيل</h2><p class="lead">اضغط كلمة من اليمين، ثم ما يناسبها من اليسار.</p><div class="tabs" id="mtl">${M.map((m,i)=>`<button data-i="${i}" aria-selected="${i===0}">${m[0]}</button>`).join('')}</div><div class="box" id="mtb"></div>`;
 const draw=()=>{const P=M[si][1],L=shuffle(P.map((p,i)=>i)),R=shuffle(P.map((p,i)=>i));let sel=null,done=0,err=0;
  const cls=t=>/[\u0600-\u06FF]/.test(t)?'':'de';
  $('mtb').innerHTML=`<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px"><div class="opts" style="grid-template-columns:1fr" id="mL">${L.map(i=>`<button class="${cls(P[i][0])}" data-a="${i}">${esc(P[i][0])}</button>`).join('')}</div><div class="opts" style="grid-template-columns:1fr" id="mR">${R.map(i=>`<button class="${cls(P[i][1])}" data-b="${i}">${esc(P[i][1])}</button>`).join('')}</div></div><p class="fb" role="status" aria-live="polite" id="mf"></p>`;
  $('mtb').onclick=e=>{const a=e.target.closest('[data-a]'),b=e.target.closest('[data-b]');
   if(a&&!a.disabled){$('mL').querySelectorAll('button').forEach(x=>x.style.outline='');a.style.outline='3px solid var(--y)';sel=a;return}
   if(b&&!b.disabled&&sel){if(b.dataset.b===sel.dataset.a){[sel,b].forEach(x=>{x.disabled=true;x.classList.add('ok');x.style.outline=''});done++;sel=null;if(done===P.length)$('mf').innerHTML=`<span class="ok-t">أحسنت!</span> ${err?`(محاولات إضافية: ${err})`:'بلا أخطاء.'} <button class="btn nx" id="mag" style="min-height:40px">أعد التوصيل</button>`}else{err++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),600)}}
   if(e.target.id==='mag')draw()};
 };
 $('mtl').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;si=+b.dataset.i;$('mtl').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()};
 draw();
}

/* ---------- 10. reading ---------- */
function read(){
 const el=$('sec-read'),R=window.READ||[];let ri=0;
 el.innerHTML=`<h2>نصوص قراءة</h2><p class="lead">اقرأ النص، ثم أجب عن الأسئلة. يمكنك الاستماع إلى النص أيضاً.</p><div class="tabs" id="rdl">${R.map((r,i)=>`<button data-i="${i}" aria-selected="${i===0}"><span class="de">${r.l}</span> · ${r.t}</button>`).join('')}</div><div class="box" id="rdb"></div>`;
 const draw=()=>{const r=R[ri];$('rdb').innerHTML=`<div class="tpl">${esc(r.text)}</div><div class="row2"><button class="say" data-say="${esc(r.text)}" data-r="0.9">▶ استمع للنص</button></div><div id="rdq"></div>`;
  quiz($('rdq'),r.q.map(([q,o])=>[q,o,0,'']))};
 $('rdl').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;ri=+b.dataset.i;$('rdl').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()};
 draw();
}
/* ---------- routing ---------- */




/* ---------- worked examples with fading ---------- */
function schritte(){
 const el=$('sec-schritte'),S=window.SCHRITTE||[];let ti=store.get('scT',0);if(!S[ti])ti=0;
 const tb=(n,r,x)=>`<tr><td>${n}</td><td><bdi class="de" dir="ltr">${r}</bdi></td>${x!==undefined?`<td>${x}</td>`:''}</tr>`;
 el.innerHTML=`<h2>خطوة بخطوة</h2><p class="lead">ادرس أولاً مثالاً محلولاً كاملاً مع سبب كل خطوة. ثم حلّ مسائل تختفي فيها الخطوات واحدة بعد واحدة، حتى تحل وحدك تماماً.</p><div class="tabs" id="sct">${S.map((x,k)=>`<button data-t="${k}" aria-selected="${k===ti}">${bi(x.t)}</button>`).join('')}</div><div id="scb"></div>`;
 const draw=()=>{const X=S[ti],N=X.steps;
  $('scb').innerHTML=`<div class="box"><h3>المرحلة 1: مثال محلول <span class="pill de">${X.l}</span></h3><p class="q de" dir="ltr" style="text-align:left">${esc(X.ex.p)}</p><div class="scroll"><table class="gt"><tr><th>الخطوة</th><th>النتيجة</th><th>لماذا؟</th></tr>${X.ex.s.map(([r,why],k)=>tb((k+1)+'. '+esc(N[k]),esc(r),esc(why))).join('')}</table></div>
<h3>فكّر قبل أن تكمل</h3>${X.se.map(([q,m])=>`<details class="rule"><summary>${bi(q)}</summary><p style="margin:8px 0 0">${bi(m)}</p></details>`).join('')}<p class="prog">أجب في ذهنك أولاً، ثم افتح الجواب لتقارن.</p></div>
<div class="box"><h3>المرحلة 2: أكمل الحل</h3><p class="prog">في كل مسألة تختفي خطوة أخرى. اكتب الجملة النهائية. إذا أخطأت تظهر لك الخطوة الناقصة التالية.</p>${X.c.map((c,ci)=>`<div class="rule" style="margin:14px 0"><p class="q de" dir="ltr" style="text-align:left;margin:0 0 8px">${esc(c.p)}</p><div class="scroll"><table class="gt">${c.s.map((r,k)=>`<tr id="sc${ci}_${k}"><td>${k+1}. ${esc(N[k])}</td><td>${k<c.show?`<bdi class="de" dir="ltr">${esc(r)}</bdi>`:'<span class="prog">؟ فكّر فيها</span>'}</td></tr>`).join('')}<tr><td>${N.length}. ${esc(N[N.length-1])}</td><td><span class="prog">دورك</span></td></tr></table></div><div class="row2"><input type="text" class="de" dir="ltr" id="sci${ci}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="الجملة النهائية" style="flex:1;min-width:0"><button class="btn nx" data-c="${ci}">تحقّق من جوابي</button></div><p class="fb" role="status" aria-live="polite" id="scf${ci}"></p></div>`).join('')}</div>
<div class="box"><h3>المرحلة 3: وحدك تماماً</h3><p class="prog">لا خطوات ولا تلميحات في البداية. إذا حللت المسألة الثانية في المرحلة 2 من أول مرة، فابدأ من هنا مباشرة في المواضيع القادمة.</p>${X.ind.map(([q],ii)=>`<div class="rule" style="margin:14px 0"><p class="q de" dir="ltr" style="text-align:left;margin:0 0 8px">${esc(q)}</p><div class="row2"><input type="text" class="de" dir="ltr" id="scj${ii}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="الحل" style="flex:1;min-width:0"><button class="btn nx" data-i="${ii}">تحقّق من جوابي</button></div><p class="fb" role="status" aria-live="polite" id="scg${ii}"></p></div>`).join('')}</div>`;
  const tries={};
  $('scb').onclick=e=>{const b=e.target.closest('[data-c],[data-i]');if(!b)return;
   if(b.dataset.c!==undefined){const ci=+b.dataset.c,c=X.c[ci],v=$('sci'+ci).value;if(!v.trim())return;
    if(okAns(v,c.a)){$('scf'+ci).innerHTML='<span class="ok-t">صحيح!</span>';return}
    tries[ci]=(tries[ci]||c.show);
    if(tries[ci]<c.s.length){const k=tries[ci]++;$('sc'+ci+'_'+k).children[1].innerHTML=`<bdi class="de" dir="ltr">${esc(c.s[k])}</bdi>`;$('scf'+ci).innerHTML='<span class="no-t">ليس بعد.</span> أظهرنا لك الخطوة '+(k+1)+'. حاول مرة أخرى.'}
    else $('scf'+ci).innerHTML='<span class="no-t">الحل:</span> <bdi class="de">'+esc(c.a.split('|')[0])+'</bdi><br>قارن بجوابك خطوة خطوة.'}
   else{const ii=+b.dataset.i,[q,a]=X.ind[ii],v=$('scj'+ii).value;if(!v.trim())return;
    if(okAns(v,a)){$('scg'+ii).innerHTML='<span class="ok-t">صحيح! حللتها وحدك.</span>';return}
    const k='i'+ii;tries[k]=(tries[k]||0)+1;
    $('scg'+ii).innerHTML=tries[k]<2?'<span class="no-t">ليس بعد.</span> راجع الخطوات: '+N.map((n,j)=>(j+1)+'. '+esc(n)).join('، '):'<span class="no-t">الحل:</span> <bdi class="de">'+esc(a.split('|')[0])+'</bdi>';
    if(tries[k]===2&&window.REV)REV.add({id:REV.id('s',q),k:'typed',q:q+' → ___',h:'',a,src:'خطوة بخطوة: '+X.t})}
  };
 };
 $('sct').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;ti=+b.dataset.t;store.set('scT',ti);$('sct').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()};
 draw();
}

/* ---------- find the mistake (erroneous examples) ---------- */
function fehler(){
 const el=$('sec-fehler'),D=window.FEHLER||{},ks=Object.keys(D);let lv=store.get('feL',ks[0]);if(!ks.includes(lv))lv=ks[0];let L=[],i=0,sc=0;
 el.innerHTML=`<h2>اكتشف الخطأ</h2><p class="lead">كل جملة هنا فيها خطأ واحد يقع فيه كثير من المتعلمين العرب. اضغط على الكلمة الخاطئة، ثم اكتب الصواب، ثم اقرأ لماذا كان خطأً. افعل هذا بعد أن تدرس القاعدة، فهو يدرّبك على اكتشاف أخطائك أنت.</p><div class="tabs" id="fel">${ks.map(k=>`<button class="de" data-l="${k}" aria-selected="${k===lv}">${k} <small class="prog">(${D[k].length})</small></button>`).join('')}</div><div class="box" id="feb" aria-live="polite"></div>`;
 const tok=t=>t.split(' ');
 const begin=()=>{L=shuffle(D[lv].slice());i=0;sc=0;draw()};
 const draw=()=>{const box=$('feb');
  if(i>=L.length){box.innerHTML=`<div class="score">${sc} من ${L.length}</div><p>${sc===L.length?'ممتاز! وجدت كل الأخطاء.':'كل خطأ اكتشفته اليوم ستلاحظه غداً في كتابتك.'}</p><button class="btn nx" id="fer">أعد التمرين</button>`;$('fer').onclick=begin;return}
  const [sent,wr,ok,ex]=L[i],T=tok(sent),W=tok(wr);let st=-1;const sp=t=>t.replace(/[.,!?;:]+$/,'');for(let k=0;k<=T.length-W.length;k++)if(W.every((w,j)=>sp(T[k+j])===w)){st=k;break}const pun=st<0?'':(T[st+W.length-1].match(/[.,!?;:]+$/)||[''])[0];
  const inSpan=k=>k>=st&&k<st+W.length;let miss=0,first=true;
  box.innerHTML=`<p class="prog">جملة ${i+1} من ${L.length} · الخطوة 1: اضغط على الكلمة الخاطئة</p><p class="de" dir="ltr" style="text-align:left;font-size:22px;line-height:2.2" id="fes">${T.map((t,k)=>`<button class="tokb" data-k="${k}">${esc(t)}</button>`).join(' ')}</p><p class="fb" role="status" aria-live="polite" id="fef"></p><div id="fe2"></div>`;
  $('fes').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;const k=+b.dataset.k;
   if(!inSpan(k)){miss++;first=false;b.classList.add('no');b.disabled=true;$('fef').innerHTML='<span class="no-t">هذه الكلمة صحيحة.</span> '+(miss>=2?'تلميح: الخطأ في الجزء '+(st<T.length/2?'الأول':'الثاني')+' من الجملة.':'ابحث مرة أخرى.');return}
   $('fes').querySelectorAll('[data-k]').forEach(x=>{x.disabled=true;if(inSpan(+x.dataset.k))x.classList.add('mark')});
   $('fef').innerHTML='<span class="ok-t">وجدتَ الخطأ!</span>';
   $('fe2').innerHTML=`<p class="prog">الخطوة 2: ماذا يجب أن يُكتب مكان <bdi class="de">«${esc(wr)}»</bdi>؟</p><div class="row2"><input type="text" class="de" id="fei" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="الصواب" style="flex:1;min-width:0"><button class="btn nx" id="fec">تحقّق من جوابي</button></div><p class="fb" role="status" aria-live="polite" id="fef2"></p><button class="btn nx" id="fen" hidden>الجملة التالية</button>`;
   let tries=0;const inp=$('fei');inp.focus();
   const show=good=>{if(good&&first)sc++;inp.disabled=true;$('fec').disabled=true;const fixed=[...T.slice(0,st),ok.split('|')[0]+pun,...T.slice(st+W.length)].join(' ');
    $('fef2').innerHTML=(good?'<span class="ok-t">صحيح!</span>':'<span class="no-t">الصواب:</span> <bdi class="de">'+esc(ok.split('|')[0])+'</bdi>')+`<div class="rule" style="margin-top:10px"><bdi class="de" dir="ltr" style="display:block;text-align:left;font-size:18px">${esc(fixed)}</bdi><small>${esc(ex)}</small></div><p class="prog">الخطوة 3: قل لنفسك بجملة واحدة: ما القاعدة التي تمنعك من هذا الخطأ مرة أخرى؟</p>`;
    if(!good&&window.REV)REV.add({id:REV.id('f',sent),k:'typed',q:sent.replace(wr,'___'),h:'',a:ok,x:ex,src:'اكتشف الخطأ'});
    const n=$('fen');n.hidden=false;n.onclick=()=>{i++;draw()};n.focus()};
   const go=()=>{if(!inp.value.trim())return;if(okAns(inp.value,ok))return show(true);tries++;first=false;if(tries>=2)return show(false);$('fef2').innerHTML='<span class="no-t">ليس بعد.</span> تلميح: يبدأ الصواب بـ <bdi class="de">«'+esc(ok.split('|')[0].slice(0,2))+'…»</bdi>'};
   $('fec').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
  };
 };
 $('fel').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lv=b.dataset.l;store.set('feL',lv);$('fel').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));begin()};
 begin();
}

/* ---------- sentence frames ---------- */
function frames(){
 const el=$('sec-frames'),F=window.FRAMES||[];let fi=store.get('frF',0),lv=null;if(!F[fi])fi=0;
 el.innerHTML=`<h2>قوالب الجمل (Redemittel)</h2><p class="lead">جمل جاهزة تساعدك على الكلام والكتابة في الامتحان وفي الحياة. القالب بداية الجملة فقط: أكمله بفكرتك أنت، ثم أضف السبب أو المثال. جرّب بعد أسبوعين أن تكتب الجملة نفسها دون النظر إلى القالب.</p>
<div class="tabs" id="frf">${F.map((f,k)=>`<button data-f="${k}" aria-selected="${k===fi}">${esc(f.t)}</button>`).join('')}</div><div class="tabs" id="frl" style="margin-top:-10px"></div><div class="box" id="frb"></div>
<div class="box"><h3>كلمات الربط حسب المستوى</h3><div class="scroll"><table class="gt"><tr><th>الوظيفة</th><th>المستوى</th><th>للبداية</th><th>المستوى</th><th>للمتقدمين</th></tr>${(window.CONNECT||[]).map(r=>`<tr><td>${r[0]}</td><td class="de">${r[1]}</td><td class="de" dir="ltr">${r[2]}</td><td class="de">${r[3]}</td><td class="de" dir="ltr">${r[4]}</td></tr>`).join('')}</table></div></div>`;
 const draw=()=>{const f=F[fi],ks=Object.keys(f.lv);if(!ks.includes(lv))lv=ks[0];
  $('frl').innerHTML=ks.map(k=>`<button class="de" data-l="${k}" aria-selected="${k===lv}">${k}</button>`).join('');
  $('frb').innerHTML=`<h3>${esc(f.t)} · <span class="de">${lv}</span></h3>${f.lv[lv].map(([d,a])=>`<div class="rule"><bdi class="de" dir="ltr" style="display:block;text-align:left;font-size:18px">${esc(d)}</bdi><small>${esc(a)}</small></div>`).join('')}
<h3 style="margin-top:20px">تمرّن الآن</h3><p class="prog">اكتب 2–3 جمل عن نفسك أو عن موضوع تعرفه، واستعمل قالبين على الأقل من القائمة.</p><textarea id="frt" class="de" dir="ltr" placeholder="Meiner Meinung nach …"></textarea><div class="row2"><button class="btn wa" id="frc">راجع جملي</button></div><div id="fro" aria-live="polite"></div>`;
  $('frc').onclick=()=>selfCheck(lv,f.t,$('frt').value,$('fro'),$('frc'));
 };
 $('frf').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;fi=+b.dataset.f;store.set('frF',fi);$('frf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()};
 $('frl').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;lv=b.dataset.l;draw()};
 draw();
}

/* ---------- review: spaced repetition of mistakes ---------- */
function review(){
 /* الإجابة المقبولة من البيانات الحالية، حتى لا تُرفض بدائل أضيفت بعد حفظ السؤال في المراجعة */
 const curA=it=>{if(it.k!=='typed')return it.a;for(const [D,c] of [[window.GAP,2],[window.TRANS,1]])for(const k in D||{})for(const x of D[k])if(x[0]===it.q)return x[c];return it.a};
 const el=$('sec-review');
 const isDe=t=>/[A-Za-zÄÖÜäöüß]/.test(t)&&!/[\u0600-\u06FF]/.test(t);
 const start=(early)=>{
  let L=shuffle(early?REV.all():REV.due()).slice(0,15),i=0,sc=0;
  const box=el.querySelector('#rvb');
  const draw=()=>{
   if(i>=L.length){box.innerHTML=`<div class="score">${sc} من ${L.length}</div><p>${early?'تدريب إضافي: لا ينقل الأسئلة إلى صناديق أعلى، لكن الخطأ يعيدها إلى البداية.':(sc===L.length?'أحسنت! كل الأسئلة انتقلت إلى صندوق أعلى وستعود بعد مدة أطول.':'الأسئلة الصحيحة انتقلت إلى صندوق أعلى، وما أخطأت فيه يعود إليك غداً.')}</p><button class="btn nx" id="rvx">تم</button>`;$('rvx').onclick=home;return}
   const it=L[i];
   box.innerHTML=`<p class="prog">سؤال ${i+1} من ${L.length} · من: ${esc(it.src||'')} · صندوق ${it.b}</p>`+(it.k==='mc'?
    `<p class="q ${isDe(it.q)?'de':''}">${esc(it.q)}</p><div class="opts">${shuffle(it.o.slice()).map(t=>`<button class="${isDe(t)?'de':''}" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`:
    `<p class="q de" dir="ltr" style="text-align:left">${esc(it.q).replace('___','<b>_____</b>')}${it.h?` <small class="prog">(${esc(it.h)})</small>`:''}</p><div class="row2"><input type="text" class="de" id="rvi" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="الجواب" style="flex:1;min-width:0"><button class="btn nx" id="rvc">تحقّق من جوابي</button></div>`)+
    `<p class="fb" role="status" aria-live="polite"></p><button class="btn nx" id="rvn" hidden>السؤال التالي</button>`;
   const fin=ok=>{if(ok)sc++;if(!early||!ok)REV.grade(it.id,ok);const fb=box.querySelector('.fb');
    fb.innerHTML=(ok?'<span class="ok-t">صحيح!</span> ':'<span class="no-t">خطأ.</span> الجواب: <bdi class="de">'+esc(curA(it).split('|')[0])+'</bdi>. يعود إليك غداً. ')+(it.x?esc(it.x):'');
    const n=$('rvn');n.hidden=false;n.onclick=()=>{i++;draw()};n.focus()};
   if(it.k==='mc')box.querySelector('.opts').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;box.querySelectorAll('[data-v]').forEach(x=>{x.disabled=true;if(x.textContent===it.a)x.classList.add('ok')});const ok=b.textContent===it.a;if(!ok)b.classList.add('no');fin(ok)};
   else{const inp=$('rvi'),go=()=>{if(!inp.value.trim()||inp.disabled)return;inp.disabled=true;$('rvc').disabled=true;fin(okAns(inp.value,curA(it)))};$('rvc').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};inp.focus()}
  };
  draw();
 };
 const home=()=>{const A=REV.all(),d=REV.due(),bx=[1,2,3,4,5].map(b=>A.filter(x=>x.b===b).length),nx=A.filter(x=>x.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
  el.innerHTML=`<h2>مراجعة أخطائي</h2><p class="lead">كل سؤال تخطئ فيه في التمارين أو دروس القواعد يُحفظ هنا تلقائياً، ثم يعود إليك بعد يوم، ثم بعد 3 أيام، ثم أسبوع، ثم أسبوعين، ثم شهر. كل جواب صحيح ينقله إلى مدة أطول، وكل خطأ يعيده إلى البداية. هكذا تبقى القاعدة في ذاكرتك.</p>
<div class="box">${A.length?`<div class="rows">${['بعد يوم','بعد 3 أيام','بعد أسبوع','بعد أسبوعين','بعد شهر'].map((t,k)=>`<div class="row" style="grid-template-columns:7.5em minmax(0,1fr) 2.5em"><span>${t}</span><div class="bar"><i style="width:${bx[k]/A.length*100}%"></i></div><b>${bx[k]}</b></div>`).join('')}</div>`:''}
<p class="prog">${A.length} سؤالاً في المراجعة · ${REV.mastered()} سؤالاً أتقنتها نهائياً</p>
<div class="row2">${d.length?`<button class="btn nx" id="rvs">ابدأ مراجعة اليوم (${Math.min(15,d.length)} من ${d.length})</button>`:`<p style="margin:0">${A.length?'أنهيت مراجعة اليوم. الموعد القادم: '+new Date(nx.due).toLocaleDateString('ar-SY',{weekday:'long',day:'numeric',month:'long'})+'.':'لا أخطاء محفوظة بعد. ابدأ بأي تمرين أو درس قواعد.'}</p>`}${A.length?`<button class="btn" style="min-height:44px;background:transparent;color:inherit;border:2px solid var(--edge)" id="rve">تدرّب على كل أخطائي الآن</button>`:''}</div></div>
<div class="box" id="rvb" aria-live="polite"></div><p class="note">المراجعة محفوظة في هذا المتصفح فقط. 10–15 دقيقة يومياً تكفي.</p>`;
  const b=$('rvb');b.hidden=true;const s1=$('rvs'),s2=$('rve');if(s1)s1.onclick=()=>{b.hidden=false;start(false)};if(s2)s2.onclick=()=>{b.hidden=false;start(true)}};
 home();
}
const INIT={review,frames,fehler,schritte,exam,listen,artikel,cards,quick,gap,trans,choose,match,read,write,visa},done={};
function route(){
 let h=location.hash.slice(1);if(!INIT[h])h='exam';
 document.querySelectorAll('.tool-sec').forEach(s=>s.classList.toggle('on',s.id==='sec-'+h));
 document.querySelectorAll('.tnav a').forEach(a=>{if(a.dataset.t===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(!done[h]||h==='review'){done[h]=1;INIT[h]()}
 try{speechSynthesis.cancel()}catch(e){}
 try{tt&&tt.stop()}catch(e){}
}
addEventListener('hashchange',()=>{route();scrollTo({top:0})});
route();
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
}
