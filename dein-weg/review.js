/* مراجعة الأخطاء بالتكرار المتباعد (صناديق Leitner): 1، 3، 7، 14، 30 يوماً */
(function(){
const KEY='dwnd-rev',D=[1,3,7,14,30],DAY=864e5;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{i:{},m:0}}catch(e){return{i:{},m:0}}};
const save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const h=s=>{let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))|0;return (x>>>0).toString(36)};
const REV={
 id:(p,s)=>p+h(s),
 add(it){const o=load(),c=o.i[it.id];o.i[it.id]=Object.assign({},it,{b:1,due:Date.now()+DAY,n:(c?c.n:0)+1});save(o);REV.badge()},
 grade(id,ok){const o=load(),c=o.i[id];if(!c)return;
  if(ok){c.b++;if(c.b>D.length){delete o.i[id];o.m=(o.m||0)+1}else c.due=Date.now()+D[c.b-1]*DAY}
  else{c.b=1;c.due=Date.now()+DAY;c.n=(c.n||0)+1}
  save(o);REV.badge()},
 all:()=>Object.values(load().i),
 due:()=>REV.all().filter(x=>x.due<=Date.now()),
 mastered:()=>load().m||0,
 badge(){const n=REV.due().length,t=REV.all().length;document.querySelectorAll('[data-rev]').forEach(e=>{e.textContent=n?`(${n})`:t?`(${t})`:'';e.title=n?`${n} للمراجعة اليوم`:''})}
};
window.REV=REV;
document.addEventListener('DOMContentLoaded',()=>REV.badge());
})();
