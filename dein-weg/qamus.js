{
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('dwnd-'+k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem('dwnd-'+k,JSON.stringify(v))}catch(e){}}};
document.querySelectorAll('.wa-link').forEach(a=>a.href="https://wa.me/491795944229");
let deVoice=null;const pv=()=>{try{const v=speechSynthesis.getVoices();deVoice=v.find(x=>/^de[-_]DE/i.test(x.lang))||v.find(x=>/^de/i.test(x.lang))||null}catch(e){}};
if('speechSynthesis' in window){pv();speechSynthesis.onvoiceschanged=pv}
const tt=null;
const say=t=>{if(tt){tt.speak(t,{language:"de",rate:0.85}).catch(()=>{});return}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';if(deVoice)u.voice=deVoice;u.rate=.85;speechSynthesis.speak(u)}catch(e){}};

/* ---- build entries ---- */
const ART={m:'der',f:'die',n:'das',pl:'die','m/f':'der/die'};
const GN={m:'مذكّر',f:'مؤنّث',n:'محايد',pl:'جمع فقط','m/f':'مذكّر أو مؤنّث'};
const TY={n:'اسم',v:'فعل',adj:'صفة',adv:'ظرف','adj/adv':'صفة / ظرف','präp':'حرف جر',konj:'أداة ربط',phr:'عبارة'};
const E=[],seen=new Set();
const lines=s=>(s||'').trim().split('\n').map(l=>l.trim()).filter(Boolean);
const nseen=new Set();(lines(window.DICT_N).concat(lines(window.DICT_N2),lines(window.DICT_N3))).forEach(l=>{const [w,g,pl,ar]=l.split(';');if(!ar)return;const key=w+'|'+g+'|'+pl;if(nseen.has(key))return;nseen.add(key);E.push({w,t:'n',g,pl,ar,say:(ART[g]||'')+' '+w});seen.add(w.toLowerCase())});
const vseen=new Set();lines(window.DICT_V).concat(lines(window.DICT_V2),lines(window.DICT_V3)).forEach(l=>{const [w,p3,prt,pf,ar,rk]=l.split(';');if(vseen.has(w+'|'+prt))return;vseen.add(w+'|'+prt);E.push({w,t:'v',p3,prt,pf,ar,rk,say:w});seen.add(w.toLowerCase())});
const xseen=new Set();lines(window.DICT_X).concat(lines(window.DICT_X2)).forEach(l=>{const [w,t,inf,ar]=l.split(';');if(xseen.has(w+'|'+t))return;xseen.add(w+'|'+t);E.push({w,t,inf,ar,say:w.replace('…','')});seen.add(w.toLowerCase())});
/* extra words from the course vocabulary */
const V=window.VOC||{};Object.keys(V).forEach(lv=>lines(V[lv]).forEach(l=>{let [de,ar]=l.split('|');if(!de||!ar)return;const m=de.match(/^(der|die|das) (.+)$/);const head=(m?m[2]:de).toLowerCase();if(seen.has(head)||seen.has(de.toLowerCase()))return;seen.add(head);
 if(m)E.push({w:m[2],t:'n',g:{der:'m',die:'f',das:'n'}[m[1]],pl:'',ar,say:de,lv});else E.push({w:de,t:/[.?!]$/.test(de)||de.includes(' ')?'phr':'x',ar,say:de,lv,voc:1})}));
TY.x='كلمة';
const fold=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[()…!?.,;]/g,'').trim();
const arFold=s=>s.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
/* levels */
const DL=window.DLV||{},LVM={};['A1','A2','B1','B2','C1'].forEach(l=>(DL[l]||'').split(/\s+/).filter(Boolean).forEach(w=>{if(!LVM[w])LVM[w]=l}));
const PH=DL.PHR||{};Object.keys(PH).forEach(l=>PH[l].forEach(w=>{LVM[w]=l}));
const N3=new Set(lines(window.DICT_N3).map(l=>l.split(';')[0])),V3=new Set(lines(window.DICT_V3).map(l=>l.split(';')[0]));
E.forEach(e=>{if(e.lv)return;e.lv=LVM[e.w]||((e.t==='n'&&N3.has(e.w))||(e.t==='v'&&V3.has(e.w))?'B2':'B1');if(e.lv==='B2'&&LVM[e.w]==='A1')e.lv='A1'});
E.forEach((e,i)=>{e.i=i;e.k=fold(e.w);e.ka=arFold(e.ar)});
E.sort((a,b)=>a.k.localeCompare(b.k,'de'));
/* extra dictionary parts, loaded after the page shows */
const REN={};
/* أسماء تُصرَّف تصريف الصفة صُحِّحت كلمتها (Zollbeamter ← Zollbeamte): تنتقل علامة الحفظ القديمة، ويبقى البحث بالصيغة القديمة ممكناً */
const ADJN={Beamter:'Beamte',Zollbeamter:'Zollbeamte',Verwaltungsbeamter:'Verwaltungsbeamte',Staatsbeamter:'Staatsbeamte',Polizeibeamter:'Polizeibeamte',Grenzbeamter:'Grenzbeamte'},ALT={};Object.keys(ADJN).forEach(o=>{REN[o+'|n']=ADJN[o]+'|n';ALT[ADJN[o]]=o});
const remapFav=()=>{if(!Object.keys(REN).length)return;let F,live=true;try{F=fav}catch(e){live=false;F=store.get('dfav',[])}
 if(!Array.isArray(F))return;let ch=false;F=F.map(k=>{const r=REN[k];if(r&&!F.includes(r)){ch=true;return r}return k});if(ch){if(live)fav=F;store.set('dfav',F)}};
const ingest=()=>{const A=window.DADD||[];let n=0;while(A.length){const c=A.shift();lines(c.d).forEach(l=>{const p=l.split(';');let e;
 if(c.t==='n'){const [w,g,pl,ar,lv]=p;if(!ar)return;const key=w+'|'+g+'|'+pl;if(nseen.has(key))return;nseen.add(key);e={w,t:'n',g,pl,ar,say:(ART[g]||'')+' '+w,lv:lv||LVM[w]||c.lv}}
 else if(c.t==='v'){const [w,p3,prt,pf,ar,rk,lv]=p;if(!ar||vseen.has(w+'|'+prt))return;vseen.add(w+'|'+prt);e={w,t:'v',p3,prt,pf,ar,rk,say:w,lv:lv||LVM[w]||c.lv}}
 else{const [w,t,inf,ar,lv]=p;if(!ar||xseen.has(w+'|'+t))return;xseen.add(w+'|'+t);e={w,t,inf,ar,say:w.replace('…',''),lv:lv||LVM[w]||c.lv}}
 /* كلمة من مفردات الدورة لها مدخل أغنى في ملف لاحق: يبقى المدخل الأغنى وحده، وتنتقل علامة الحفظ إليه */
 if(e.t!=='n'){const lw=e.w.toLowerCase(),j=E.findIndex(x=>x.voc&&x.w.toLowerCase()===lw);if(j>=0){const o=E.splice(j,1)[0];REN[o.w+'|'+o.t]=e.w+'|'+e.t}}
 e.k=fold(e.w);e.ka=arFold(e.ar);E.push(e);seen.add(e.w.toLowerCase());n++})}
 remapFav();
 if(n&&!window.DICT_DEFER_SORT){E.sort((a,b)=>a.k.localeCompare(b.k,'de'));E.forEach((e,i)=>e.i=i)}return n};
ingest();

/* ---- render ---- */
const FIL=[['all','الكل'],['n','أسماء'],['v','أفعال'],['adj','صفات'],['adv','ظروف'],['präp','حروف جر'],['konj','روابط'],['phr','عبارات']];
let q=store.get('dq',''),f=store.get('df','all'),L=store.get('dl','all'),lim=60,fav=store.get('dfav',[]);
$('dm').innerHTML=`<div class="box" style="margin-bottom:16px"><label for="dq" class="prog">ابحث بالألمانية أو بالعربية</label><input id="dq" type="search" dir="auto" placeholder="مثل: طلب أو Antrag" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:100%;font-size:20px;padding:14px;border:2px solid var(--edge);border-radius:12px;margin-top:6px"><p class="prog" style="margin:8px 0 0"><span id="dcw" hidden><span id="dcount">${E.length}</span> كلمة وعبارة. </span><span id="dload" role="status" aria-live="polite"></span><progress id="dprog" class="dprog" max="1" value="0" aria-label="تقدّم تحميل القاموس" hidden></progress> يمكنك الكتابة دون ä ö ü ß، مثلاً «fuer» بدل «für».</p></div>
<div class="tabs" id="df">${FIL.map(([k,l])=>`<button data-f="${k}" aria-pressed="${k===f}">${l}</button>`).join('')}<button data-f="fav" aria-pressed="${f==='fav'}">★ محفوظة</button></div>
<div class="tabs" id="dlv" aria-label="المستوى">${[["all","كل المستويات"],["A1","A1"],["A2","A2"],["B1","B1"],["B2","B2"],["C1","C1"]].map(([k,l])=>`<button data-l="${k}" aria-pressed="${k===L}">${l}</button>`).join('')}</div>
<p class="prog" style="margin:-4px 0 12px">المستوى تقريبي: يبيّن متى يحتاج المتعلم الكلمة عادةً.</p>
<div id="dr"></div>`;
$('dq').value=q;
const al=x=>x.replace(/^(وال|بال|لل|ال)(?=..)/,'');
/* صيغة مصرّفة مطابقة تماماً (الجمع، Präteritum، Perfekt، er/sie) تأتي بعد الكلمة نفسها مباشرة؛ تُحسب مرة واحدة لكل مدخل */
const FX=e=>e._f||(e._f=[e.pl,e.prt,e.pf,e.p3,e.t==='n'&&ALT[e.w]].filter(Boolean).map(x=>fold(x).replace(/^(hat|ist|hat\/ist|ist\/hat) /,'')));
const rank=(e,qq,qa,isAr)=>{if(isAr){const a=al(qa),parts=e.ka.split(/[؛;]/).map(x=>x.trim()),first=parts[0].split(/[،,(]/)[0].trim();if(e.ka===qa||al(first)===a)return 0;const tk=e.ka.split(/[،,؛;()\s]+/).map(al);if(tk.includes(a))return tk.indexOf(a)<2?1:2;if(e.ka.includes(qa)||e.ka.includes(a))return 3;return 9}
 if(e.k===qq)return 0;if(FX(e).includes(qq))return 0.5;if(e.k.startsWith(qq))return 1;if(e.k.split(' ').some(x=>x.startsWith(qq)))return 2;if(e.k.includes(qq))return 3;if(e.pl&&fold(e.pl).startsWith(qq))return 4;if(e.p3&&fold(e.p3).includes(qq))return 5;if(e.pf&&fold(e.pf).includes(qq))return 5;if(e.prt&&fold(e.prt).includes(qq))return 5;return 9};
const card=e=>{
 const isF=fav.includes(e.w+'|'+e.t);
 let head='',meta='';
 if(e.t==='n'){const a=ART[e.g]||'';const col={der:'g-der',die:'g-die',das:'g-das'}[a]||'';head=`<b class="${col}">${a}</b> ${esc(e.w)}`;meta=`<span class="pill">${GN[e.g]||'اسم'}</span>${e.pl?` <span class="prog">الجمع: <bdi class="de">die ${esc(e.pl)}</bdi></span>`:(e.g&&e.lv?'':(e.g?' <span class="prog">لا جمع له عادةً</span>':''))}`}
 else if(e.t==='v'){head=esc(e.w);meta=`<span class="pill">فعل</span><div class="de prog" dir="ltr" style="text-align:left;margin-top:6px">${esc(e.p3)} · ${esc(e.prt)} · ${esc(e.pf)}</div>${e.rk?`<br><span class="prog">يُستعمل مع: <bdi class="de">${esc(e.rk)}</bdi></span>`:''}`}
 else{head=esc(e.w);meta=`<span class="pill">${TY[e.t]||'كلمة'}</span>${e.inf?` <bdi class="de prog">${esc(e.inf)}</bdi>`:''}`}
 return `<div class="box" style="padding:14px 16px;margin-bottom:10px"><div class="row2" style="justify-content:space-between;align-items:flex-start;gap:8px"><div style="min-width:0;flex:1"><div class="de" dir="ltr" style="font-size:21px;text-align:left">${head} <span class="pill" style="font-size:12px;vertical-align:middle" title="المستوى التقريبي">${e.lv}</span></div><div style="font-size:18px;margin:6px 0">${esc(e.ar)}</div><div>${meta}</div></div><div style="display:flex;gap:6px;flex-shrink:0"><button class="say" data-say="${esc(e.say)}" aria-label="استمع">▶</button><button class="say" data-fav="${esc(e.w+'|'+e.t)}" aria-label="احفظ" style="${isF?'background:var(--y);color:#08292d':''}">${isF?'★':'☆'}</button></div></div></div>`};
const draw=()=>{
 const raw=q.trim(),isAr=/[\u0600-\u06FF]/.test(raw),qq=fold(raw),qa=arFold(raw);
 let R=E.filter(e=>L==='all'||e.lv===L).filter(e=>f==='all'||(f==='fav'?fav.includes(e.w+'|'+e.t):f==='adj'?e.t.startsWith('adj'):f==='adv'?e.t==='adv'||e.t==='adj/adv':e.t===f));
 if(raw){R=R.map(e=>[rank(e,qq,qa,isAr),e]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1].k.length-b[1].k.length).map(x=>x[1])}
 const n=R.length;
 const ld=window.DICT_LOADING?window.DICT_LOADING():((window.DICT_MORE||[]).length>0&&!window.DICT_READY);$('dr').setAttribute('aria-busy',ld?'true':'false');
 $('dr').innerHTML=(n?`<p class="prog">${n} نتيجة</p>`:(raw&&ld?`<div class="box"><p>ما زال القاموس يُحمَّل، وستظهر النتائج هنا تلقائياً عند وصولها.</p></div>`:`<div class="box"><p>لم نجد هذه الكلمة في القاموس بعد.${raw?` جرّب كتابتها دون أداة التعريف، أو بصيغة المصدر للفعل.`:''}${raw&&window.DICT_LOADING&&window.DICT_LOADING()?` <b>ما زال القاموس يُحمَّل، فقد تظهر الكلمة بعد لحظات.</b>`:''}</p><p class="prog">القاموس يكبر باستمرار. إن كنت طالباً عندنا فاسأل الأستاذ حقي في المجموعة.</p></div>`))+R.slice(0,lim).map(card).join('')+(n>lim?`<button class="btn nx" id="dmore" style="width:100%">اعرض المزيد (${n-lim})</button>`:'');
};
let tmr;$('dq').addEventListener('input',e=>{clearTimeout(tmr);tmr=setTimeout(()=>{q=e.target.value;lim=60;store.set('dq',q);keepQ();draw()},120)});
$('dlv').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;L=b.dataset.l;lim=60;store.set('dl',L);$('dlv').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
$('df').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;f=b.dataset.f;lim=60;store.set('df',f);$('df').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
$('dr').onclick=e=>{const s=e.target.closest('[data-say]');if(s){say(s.dataset.say);return}
 const v=e.target.closest('[data-fav]');if(v){const k=v.dataset.fav;fav=fav.includes(k)?fav.filter(x=>x!==k):fav.concat(k);store.set('dfav',fav);draw();return}
 if(e.target.id==='dmore'){lim+=60;draw()}};
const h=decodeURIComponent(location.hash.slice(1));if(h){q=h;$('dq').value=h}
/* كلمة البحث تبقى في الرابط، فلا تضيع عند تبديل اللغة ولا يغيّرها تبويب آخر */
function keepQ(){const w=q.trim();history.replaceState(history.state,'',location.pathname+location.search+(w?'#'+encodeURIComponent(w):''))}
keepQ();
draw();
window.DICT_ALL=E;
const MORE=window.DICT_MORE||[];
let FAIL=[];
const dl=()=>$('dload');
const fmt=n=>n.toLocaleString('en-US');
const prog=(v,m)=>{const p=$('dprog');if(!p)return;if(v==null){p.hidden=true;return}p.hidden=false;p.max=m;p.value=v};
const showLoad=i=>{const d=dl();if(!d)return;if(i<MORE.length){d.textContent=`جارٍ تحميل القاموس… تم تحميل ${fmt(E.length)} كلمة وعبارة.`;prog(i,MORE.length);return}
 prog(null);
 if(FAIL.length){d.innerHTML='<span>تعذّر تحميل جزء من القاموس.</span> <button type="button" id="dretry" class="btn" style="min-height:36px;padding:4px 12px">أعد المحاولة</button>';$('dretry').onclick=()=>{const f=FAIL;FAIL=[];loadList(f,0)};return}
 d.textContent=`اكتمل تحميل القاموس: ${fmt(E.length)} كلمة وعبارة.`};
const finish=()=>{window.DICT_DEFER_SORT=false;E.sort((a,b)=>a.k.localeCompare(b.k,'de'));E.forEach((e,i)=>e.i=i);window.DICT_READY=!FAIL.length;showLoad(MORE.length);const c=$('dcount');if(c)c.textContent=E.length;draw()};
const loadList=(L2,i)=>{if(L2===MORE)showLoad(i);else if(dl())dl().textContent='جارٍ إعادة المحاولة…';if(i>=L2.length){finish();return}
 const sc=document.createElement('script');sc.src=L2[i];
 sc.onload=()=>{if(ingest()&&(q.trim()||f==='fav'))draw();loadList(L2,i+1)};
 sc.onerror=()=>{FAIL.push(L2[i]);sc.remove();loadList(L2,i+1)};document.body.appendChild(sc)};
window.DICT_LOADING=()=>!window.DICT_READY&&!FAIL.length&&MORE.length>0;
window.DICT_DEFER_SORT=MORE.length>0;if(MORE.length){showLoad(0);$('dr').setAttribute('aria-busy','true')}
setTimeout(()=>loadList(MORE,0),300);
}
