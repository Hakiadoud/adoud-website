{
const $=i=>document.getElementById(i);
const CF=window.GCFG||{},G=window.GR||[],LV=CF.lv||["A1","A2","B1","B2","C1","C2"],LN=CF.names||{},K=CF.key||"g",lname=l=>LN[l]||l,lcls=l=>/[\u0600-\u06FF]/.test(lname(l))?"":"de";
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem('dwnd-'+k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem('dwnd-'+k,JSON.stringify(v))}catch(e){}}};
const bi=t=>{t=esc(t);return /[\u0600-\u06FF]/.test(t)?t.replace(/[A-Za-zÄÖÜäöüß„(][^\u0600-\u06FF]*[A-Za-zÄÖÜäöüß0-9.!?…“)]/g,m=>`<span class="de">${m}</span>`):t};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
document.querySelectorAll('.wa-link').forEach(a=>a.href="https://wa.me/491795944229");
let deVoice=null;const pv=()=>{try{const v=speechSynthesis.getVoices();deVoice=v.find(x=>/^de[-_]DE/i.test(x.lang))||v.find(x=>/^de/i.test(x.lang))||null}catch(e){}};
if('speechSynthesis' in window){pv();speechSynthesis.onvoiceschanged=pv}
const tt=null;
const say=t=>{if(tt){tt.speak(t,{language:"de",rate:0.85}).catch(()=>{});return}try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';if(deVoice)u.voice=deVoice;u.rate=.85;speechSynthesis.speak(u)}catch(e){}};
/* دروس لها صفحة مستقلة: المعرّف ← qawaid-<slug>.html (من tools/lesson_pages.js) */
const PG={"a2-perfekt":"perfekt","a1-artikel":"der-die-das","a1-sein-haben":"sein-haben","a1-praesens":"praesens","a1-akkusativ":"akkusativ","a2-dativ":"dativ","b1-genitiv":"genitiv","a1-negation":"nicht-kein","a1-satzbau":"satzbau","a1-modalverben":"modalverben","a1-trennbar":"trennbare-verben","a2-praep-dat-akk":"praepositionen","a2-wechsel":"wechselpraepositionen","b1-adjektiv-tabelle":"adjektivdeklination","a2-nebensatz":"weil-dass-wenn","a2-zeitformen":"zeitformen","b1-praeteritum":"praeteritum","b1-konjunktiv2":"konjunktiv-2","b1-passiv":"passiv","b1-starke-verben":"starke-verben"};
const url=id=>K==='g'&&PG[id]?`qawaid-${PG[id]}.html`:'#'+id;
let done=store.get(K+'done',{}),flt=store.get(K+'lv','all'),qs='';if(flt!=='all'&&!LV.includes(flt))flt='all';

function list(){
 const m=$('gm');
 const cnt=LV.map(l=>[l,G.filter(x=>x.l===l).length]);
 m.innerHTML=`<div class="row2" style="gap:12px;align-items:stretch"><input type="text" id="gs" placeholder="${CF.ph||'ابحث: Dativ، المجهول، weil…'}" value="${esc(qs)}" style="max-width:420px" aria-label="بحث في الدروس"></div>
<div class="tabs" id="gf"><button data-l="all" aria-pressed="${flt==='all'}">${CF.all||'كل المستويات'} · ${G.length}</button>${cnt.map(([l,n])=>`<button data-l="${l}" class="${lcls(l)}" aria-pressed="${flt===l}">${esc(lname(l))} · ${n}</button>`).join('')}</div>
<p class="prog" id="gp"></p><div id="gl"></div>
<details class="box" style="padding:4px 22px;margin-top:24px">${CF.ref||`<summary>مراجع ألمانية موثوقة للتعمّق</summary><p>كُتبت هذه الدروس بالعربية خصيصاً لهذا الموقع، وراجعنا المستويات العليا على مصادر ألمانية متخصصة: <a href="https://www.duden.de/sprachwissen">Duden Sprachwissen</a> لحالات الشك والأسلوب، و<a href="https://grammis.ids-mannheim.de">grammis</a> من معهد اللغة الألمانية (IDS Mannheim) للقواعد العلمية المفصّلة.</p>`}</details>`;
 const draw=()=>{
  const q=qs.trim().toLowerCase();
  const L=G.filter(x=>(flt==='all'||x.l===flt)&&(!q||(x.t+' '+x.d+' '+x.x.replace(/<[^>]+>/g,'')).toLowerCase().includes(q)));
  const nd=G.filter(x=>done[x.id]).length;
  $('gp').textContent=`أنهيت ${nd} من ${G.length} درساً`;
  $('gl').innerHTML=L.length?LV.filter(l=>L.some(x=>x.l===l)).map(l=>`<h2 class="${lcls(l)}" style="margin-top:24px">${esc(lname(l))}</h2>${q?'':`<div class="box" style="padding:14px 18px;margin:0 0 16px"><div class="row2" style="justify-content:space-between"><span>اختبر ذاكرتك: 10 أسئلة مختلطة من دروس هذا المستوى، دون النظر إلى الشرح.</span><button class="btn nx" data-mix="${l}">ابدأ الاختبار المختلط</button></div><div id="mx_${l}"></div></div>`}<div class="grid">${L.filter(x=>x.l===l).map(x=>`<a class="card tool" href="${url(x.id)}"><span class="tag de" style="color:var(--mute);font-weight:400">${esc(x.d)}</span><h3>${bi(x.t)}</h3><span>${done[x.id]?'✓ أنهيته':'ادرس ←'}</span></a>`).join('')}</div>`).join(''):'<p>لم نجد درساً بهذه الكلمة. جرّب كلمة أخرى، مثل <bdi class="de">Dativ</bdi> أو «المجهول».</p>';
 };
 $('gl').onclick=e=>{const b=e.target.closest('[data-mix]');if(b)mixQuiz($('mx_'+b.dataset.mix),b.dataset.mix)};
 $('gs').oninput=e=>{qs=e.target.value;draw()};
 $('gf').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;flt=b.dataset.l;store.set(K+'lv',flt);$('gf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
 draw();
}

function mixQuiz(el,l){
 let items=shuffle(G.filter(x=>x.l===l).flatMap(x=>x.q.map(q=>[...q,x]))).slice(0,10),k=0,sc=0;
 const draw=()=>{
  if(k>=items.length){el.innerHTML=`<div class="score">${sc} من ${items.length}</div><p>${sc>=8?'ذاكرتك قوية في هذا المستوى.':'الأسئلة التي أخطأت فيها محفوظة في <a href="tamarin.html#review">مراجعة أخطائي</a>، وستعود إليك غداً.'}</p><button class="btn nx" id="mxa">اختبار مختلط جديد</button>`;$('mxa').onclick=()=>mixQuiz(el,l);return}
  const [q,o,exp,L]=items[k],ord=shuffle(o.map((t,j)=>j));
  el.innerHTML=`<p class="prog">سؤال ${k+1} من ${items.length} · من درس: ${bi(L.t)}</p><p class="q ${/[\u0600-\u06FF]/.test(q)?'':'de'}" style="font-size:20px">${bi(q)}</p><div class="opts">${ord.map(j=>`<button class="${/[\u0600-\u06FF]/.test(o[j])?'':'de'}" data-o="${j}">${bi(o[j])}</button>`).join('')}</div><p class="fb" role="status" aria-live="polite"></p><button class="btn nx" id="mxn" hidden>السؤال التالي</button>`;
  el.onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;const j=+b.dataset.o;
   el.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(x.dataset.o==='0')x.classList.add('ok')});
   if(j===0)sc++;else{b.classList.add('no');if(window.REV)REV.add({id:REV.id('g',q+o[0]),k:'mc',q,o,a:o[0],x:exp||'',src:L.t})}
   el.querySelector('.fb').innerHTML=(j===0?'<span class="ok-t">صحيح!</span> ':'<span class="no-t">ليس هذا.</span> الصحيح: <span class="de">'+esc(o[0])+'</span>. <a href="'+url(L.id)+'">راجع الدرس</a>. ')+bi(exp||'');
   const n=$('mxn');n.hidden=false;n.onclick=()=>{k++;draw()};n.focus()};
 };
 draw();el.scrollIntoView({block:'nearest'});
}

let favs=store.get(K+'fav',[]);const isFav=id=>favs.some(x=>x.id===id);
const toggleFav=L=>{favs=isFav(L.id)?favs.filter(x=>x.id!==L.id):favs.concat({id:L.id,t:L.t,l:L.l});store.set(K+'fav',favs)};
function lesson(L){
 const m=$('gm'),i=G.indexOf(L),prev=G[i-1],next=G[i+1];
 const tb=L.tb?`<div class="scroll"${/[\u0600-\u06FF]/.test(L.tb[0].join(""))?"":" dir=\"ltr\""}><table class="gt"${/[\u0600-\u06FF]/.test(L.tb[0].join(""))?"":" dir=\"ltr\""}><thead><tr>${L.tb[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${L.tb.slice(1).map(r=>`<tr>${r.map((c,k)=>`<td class="${/[\u0600-\u06FF]/.test(c)?'':'de'}${c.replace(/<[^>]+>/g,'').length<26?' nw':''}">${/[\u0600-\u06FF]/.test(c)?c.replace(/^([^\u0600-\u06FF(<]+?)\s*(\([^)]*[\u0600-\u06FF][^)]*\))$/,'<span class="de">$1</span> $2'):c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
 const ex=(L.ex||[]).map(e=>{const[d,a]=e.split('|');return`<div class="exm"><button class="say slow" data-say="${esc(d)}" aria-label="استمع">▶</button><div><b class="de">${esc(d)}</b><br><span class="prog">${bi(a)}</span></div></div>`}).join('');
 m.innerHTML=`<p><a href="#" style="font-weight:700">← كل الدروس</a></p>
<span class="pill ${lcls(L.l)}">${esc(lname(L.l))}</span> <span class="prog de">${esc(L.d)}</span>
<h1 style="font-size:clamp(28px,4.5vw,40px);margin-top:8px">${bi(L.t)}</h1>
<p><button class="favb" type="button" data-fav aria-pressed="${isFav(L.id)}">${isFav(L.id)?'★ في مفضلتك':'☆ أضف إلى المفضلة'}</button></p>
<div class="gx">${L.x}</div>${tb}
${ex?`<h3 style="margin-top:24px">أمثلة</h3>${ex}`:''}
${L.src?`<p class="note">مرجع: ${L.src.map(([t,u])=>`<a href="${u}">${esc(t)}</a>`).join('، ')}</p>`:''}
<div class="box" style="margin-top:24px"><h3>تمرّن</h3><div id="gq"></div></div>
<div class="row2" style="justify-content:space-between;margin-top:20px">${next?`<a class="btn nx" href="${url(next.id)}"><span>الدرس التالي: ${bi(next.t)}</span></a>`:'<span></span>'}${prev?`<a href="${url(prev.id)}">الدرس السابق</a>`:''}</div>
<p class="soft-cta">هل تحتاج إلى مدرّس يشرح لك هذه القاعدة؟ <a href="dawrat.html">تعرّف على دوراتنا المباشرة</a></p>`;
 bind(L);
}

/* الأزرار والتمرين: للدرس المعروض هنا وللصفحات المستقلة */
function bind(L){
 const m=$('gm'),fb=m.querySelector('[data-fav]');
 fb.setAttribute('aria-pressed',isFav(L.id));fb.textContent=isFav(L.id)?'★ في مفضلتك':'☆ أضف إلى المفضلة';
 m.onclick=e=>{const v=e.target.closest('[data-fav]');if(v){toggleFav(L);v.setAttribute('aria-pressed',isFav(L.id));v.textContent=isFav(L.id)?'★ في مفضلتك':'☆ أضف إلى المفضلة';return}const b=e.target.closest('[data-say]');if(b)say(b.dataset.say)};
 const el=$('gq');let items=shuffle(L.q),k=0,sc=0;
 const draw=()=>{
  if(k>=items.length){el.innerHTML=`<div class="score">${sc} من ${items.length}</div><p>${sc===items.length?'ممتاز! أتقنت هذا الدرس.':'راجع الشرح وأعد المحاولة.'}</p><button class="btn nx" id="gr">أعد التمرين</button>`;$('gr').onclick=()=>{items=shuffle(L.q);k=0;sc=0;draw()};if(sc===items.length){done[L.id]=1;store.set(K+'done',done)}return}
  const[q,o,exp]=items[k],ord=shuffle(o.map((t,j)=>j));
  el.innerHTML=`<p class="prog">سؤال ${k+1} من ${items.length}</p><p class="q ${/[\u0600-\u06FF]/.test(q)?'':'de'}" style="font-size:20px">${bi(q)}</p><div class="opts">${ord.map(j=>`<button class="${/[\u0600-\u06FF]/.test(o[j])?'':'de'}" data-o="${j}">${bi(o[j])}</button>`).join('')}</div><p class="fb" role="status" aria-live="polite"></p><button class="btn nx" id="gn" hidden>السؤال التالي</button>`;
 };
 el.onclick=e=>{const b=e.target.closest('[data-o]');
  if(b&&!b.disabled){const[q,o,exp]=items[k],j=+b.dataset.o,first=!el.querySelector('[data-o].no'),rv=()=>{if(window.REV)REV.add({id:REV.id('g',q+o[0]),k:'mc',q,o,a:o[0],x:exp||'',src:L.t})};
   if(j!==0&&first&&o.length>2){b.classList.add('no');b.disabled=true;rv();el.querySelector('.fb').innerHTML='<span class="no-t">ليس هذا.</span> ارجع إلى الشرح والجدول أعلاه، ثم حاول مرة أخرى.';return}
   el.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(x.dataset.o==='0')x.classList.add('ok')});if(j===0&&first)sc++;else if(j!==0){b.classList.add('no');rv()}el.querySelector('.fb').innerHTML=(j===0?(first?'<span class="ok-t">صحيح!</span> ':'<span class="ok-t">صحيح في المحاولة الثانية.</span> أضفناه إلى <a href="tamarin.html#review">مراجعتك</a>. '):'<span class="no-t">ليس هذا.</span> الصحيح: <span class="de">'+esc(o[0])+'</span>. أضفناه إلى <a href="tamarin.html#review">مراجعتك</a>. ')+bi(exp||'');const n=$('gn');n.hidden=false;n.focus();return}
  if(e.target.id==='gn'){k++;draw()}};
 draw();
}

function route(){
 const h=decodeURIComponent(location.hash.slice(1)),L=G.find(x=>x.id===h);
 try{speechSynthesis.cancel()}catch(e){}
 if(L&&url(h)[0]!=='#'){location.replace(url(h)+(window.DW_LANG?'?lang='+window.DW_LANG:''));return}
 if(L)lesson(L);else list();
 scrollTo({top:0});
}
if(CF.page)bind(G[0]);else{addEventListener('hashchange',route);route()}
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
}
