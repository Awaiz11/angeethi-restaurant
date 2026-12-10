(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rs=n=>'Rs '+n.toLocaleString('en-US');

/* ---------- data (sample menu) ---------- */
const popular=[
  ['red','Chicken karahi','Tomato, ginger and green chili in desi ghee.',1250,'half'],
  ['mutton','Mutton karahi','Slow cooked on the bone, finished with ginger.',2600,'half'],
  ['tikka','Chicken tikka','Charcoal grilled, with mint chutney and salad.',450,'piece'],
  ['kebab','Beef seekh kebab','Four skewers over charcoal, with mint chutney.',850,'plate'],
  ['biryani','Chicken biryani','Long rice, saffron and fried onion.',520,'plate'],
  ['naan','Naan basket','Four naan, hot from the clay tandoor.',360,'basket'],
  ['halwa','Gajar ka halwa','Khoya, almonds and pistachio. Winter only.',350,'bowl'],
  ['lassi','Meethi lassi','Thick, churned to order, with pistachio.',250,'glass']
];
const deals=[
  {n:'Dostana',for:'For 2 people',img:'kebab',p:2150,items:['Half chicken karahi','2 seekh kebab','4 roghni naan','Raita and salad','2 soft drinks']},
  {n:'Gharana',for:'For 4 people',img:'red',p:4290,items:['Full chicken karahi','4 seekh kebab and 4 malai boti','8 naan','2 chicken biryani','Kheer for 4','1.5 litre drink']},
  {n:'Dawat',for:'For 6 to 8 people',img:'mutton',p:8900,items:['Full mutton karahi','Half safed karahi','Mixed charcoal platter','4 chicken biryani','16 naan and roti','Gajar halwa and Kashmiri chai']}
];
const menu={
  'Karahi':[['Chicken karahi, half','',1250],['Chicken karahi, full','',2300],['Mutton karahi, half','',2600],['Mutton karahi, full','',4900],['Safed karahi, half','',1400],['Namkeen karahi, half','Mutton, salt and fat only',2700],['Qeema karahi','Hand-minced beef',1350]],
  'Handi':[['Chicken makhni handi','Boneless, butter and cream',1450],['Chicken achari handi','Pickle spices',1350],['Mutton handi','On the bone',2800],['Paneer handi','',1100],['Daal makhni','Cooked overnight',620],['Mixed sabzi','',480]],
  'Charcoal':[['Chicken tikka, leg','',450],['Chicken tikka, chest','',480],['Seekh kebab, 4','Beef',850],['Chicken seekh, 4','',820],['Malai boti, 8','',950],['Mutton chops, 6','Papaya marinade',1900],['Mixed grill platter','For two to three',2450],['Grilled fish tikka','Seasonal',1200]],
  'Rice':[['Chicken biryani','',520],['Mutton biryani','',850],['Beef yakhni pulao','',620],['Zeera rice','',320],['Egg fried rice','',450]],
  'Tandoor':[['Tandoori roti','',30],['Khameeri roti','',40],['Roghni naan','',90],['Garlic naan','',180],['Qeema naan','',390],['Taftan','Saffron milk',120],['Puri paratha','',140]],
  'Sides':[['Raita','',90],['Fresh salad','',150],['Mint chutney','',60],['Chana chaat','',320],['Chicken corn soup','',380],['French fries','',300]],
  'Sweet':[['Kheer','Clay pot',280],['Gajar ka halwa','Winter',350],['Gulab jamun, 4','',260],['Shahi tukray','',320],['Kulfa','',290]],
  'Drinks':[['Meethi lassi','',250],['Namkeen lassi','',220],['Kashmiri chai','',220],['Doodh patti','',140],['Qehwa','',100],['Fresh lime soda','',200],['Soft drink, 1.5 L','',230],['Water, 1.5 L','',120]]
};
const names={};
const addBtn=(name,price)=>{names[name]=price;return `<button class="add" type="button" data-add="${name}" aria-label="Add ${name} to basket">+</button>`};

$('#dishes').innerHTML=popular.map(([i,n,d,p,u])=>`<li><figure><img src="img/${i}.webp" alt="${n}" width="828" height="621" loading="lazy"></figure><div class="in"><h3>${n}</h3><p>${d}</p><div class="buy"><b>${rs(p)} <small>per ${u}</small></b>${addBtn(n,p)}</div></div></li>`).join('');
$('#picks').innerHTML=[['red','Chicken karahi',1250],['kebab','Beef seekh kebab',850],['halwa','Gajar ka halwa',350]].map(([i,n,p])=>`<li><img src="img/${i}.webp" alt=""><div><b>${n}</b><span>${rs(p)}</span></div>${addBtn(n,p)}</li>`).join('');
$('#dealList').innerHTML=deals.map(d=>{const n=d.n+' deal';names[n]=d.p;return `<article class="deal"><img src="img/${d.img}.webp" alt="" loading="lazy"><div class="in"><h3>${d.n}</h3><p class="for">${d.for}</p><ul>${d.items.map(x=>`<li>${x}</li>`).join('')}</ul><div class="buy"><b>${rs(d.p)}</b><button class="btn dark" type="button" data-add="${n}">Add to basket</button></div></div></article>`}).join('');
$('#fullMenu').innerHTML=Object.entries(menu).map(([g,l])=>`<details class="group" ${innerWidth>860||g==='Karahi'?'open':''}><summary><h3>${g}</h3></summary><ul>${l.map(([n,d,p])=>`<li><span>${n}${d?`<small>${d}</small>`:''}</span><b>${p.toLocaleString('en-US')}</b>${addBtn(n,p)}</li>`).join('')}</ul></details>`).join('');
const tk=['Chicken karahi','Seekh kebab','Roghni naan','Safed karahi','Biryani','Malai boti','Gajar halwa','Kashmiri chai','Mutton chops','Lassi'].map(x=>`<span>${x}</span>`).join('');
$('#ticker').innerHTML=tk+tk;

/* ---------- basket ---------- */
let cart={};try{cart=JSON.parse(localStorage.getItem('angeethi-basket'))||{}}catch(e){}
for(const k in cart)if(!(k in names))delete cart[k];
const basket=$('#basket'),sheet=$('#sheet'),bar=$('#bar');
function draw(){
  const rows=Object.entries(cart),n=rows.reduce((s,r)=>s+r[1],0),total=rows.reduce((s,[k,q])=>s+names[k]*q,0);
  basket.hidden=!n;if(!n){sheet.hidden=true;bar.setAttribute('aria-expanded','false')}
  $('#count').textContent=n+(n===1?' item':' items');$('#total').textContent=rs(total);
  $('#lines').innerHTML=rows.map(([k,q])=>`<li><span>${k}<br><b>${rs(names[k]*q)}</b></span><button type="button" class="add" data-less="${k}" aria-label="Remove one ${k}">−</button>${q}<button type="button" class="add" data-add="${k}" aria-label="Add one ${k}">+</button></li>`).join('');
  const addr=$('#addr').value.trim();
  $('#orderWa').href='https://wa.me/?text='+encodeURIComponent('Salam Angeethi, my order:\n'+rows.map(([k,q])=>q+' x '+k).join('\n')+'\nTotal: '+rs(total)+'\n'+(addr?'Deliver to: '+addr:'Takeaway'));
  try{localStorage.setItem('angeethi-basket',JSON.stringify(cart))}catch(e){}
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'),l=e.target.closest('[data-less]');
  if(a){const k=a.dataset.add;cart[k]=(cart[k]||0)+1;draw();if(!sheet.contains(a)){a.classList.add('did');setTimeout(()=>a.classList.remove('did'),500)}}
  if(l){const k=l.dataset.less;if(--cart[k]<1)delete cart[k];draw()}
});
bar.addEventListener('click',()=>{sheet.hidden=!sheet.hidden;bar.setAttribute('aria-expanded',!sheet.hidden)});
$('#addr').addEventListener('input',draw);
draw();

/* ---------- header ---------- */
const top_=$('.top'),burger=$('.burger');
burger.addEventListener('click',()=>{const o=top_.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{top_.classList.remove('open');burger.setAttribute('aria-expanded','false')}));

/* ---------- the cooking sequence: 65 pre-rendered frames, drawn only when the frame changes ---------- */
const LAST=64,view=$('#view'),canvas=$('#pan'),g=canvas.getContext('2d'),steps=$$('.step'),marks=$$('#rail li'),frames=[];
let target=0,cur=0,drawn=-1,raf=0,loading=false;
/* phones draw a smaller canvas: far less to decode and upload for the same look */
const SIZE=Math.min(innerWidth,innerHeight)<=560?520:720;canvas.width=canvas.height=SIZE;
/* keep a small window of decoded bitmaps round the current frame; decoding while scrolling is what stutters */
const bits=new Map(),busy=new Set(),canBit='createImageBitmap' in window;
const has=i=>canBit?bits.has(i):!!(frames[i]&&frames[i].ok);
const near=i=>{for(let d=0;d<=LAST;d++){if(has(i-d))return i-d;if(has(i+d))return i+d}return -1};
function decode(i){
  if(!canBit||i<0||i>LAST||bits.has(i)||busy.has(i)||busy.size>3||!frames[i]||!frames[i].ok)return;
  busy.add(i);
  (SIZE<720?createImageBitmap(frames[i],{resizeWidth:SIZE,resizeHeight:SIZE,resizeQuality:'medium'}):createImageBitmap(frames[i])).then(b=>{busy.delete(i);bits.set(i,b);prune();paint();fill()},()=>{busy.delete(i)});
}
function fill(){
  const c=Math.round(cur),t=Math.round(target),dir=t<c?-1:1;
  decode(c);for(let n=1;n<=9;n++)decode(c+n*dir);decode(t);for(let n=1;n<=3;n++)decode(c-n*dir);
}
function prune(){
  if(bits.size<=22)return;
  const c=Math.round(cur),t=Math.round(target),d=k=>Math.min(Math.abs(k-c),k===t?0:99),far=[...bits.keys()].sort((a,b)=>d(b)-d(a));
  while(bits.size>22){const k=far.shift();if(k===drawn)continue;bits.get(k).close();bits.delete(k)}
}
function paint(){
  const i=near(Math.round(cur));if(i<0||i===drawn)return;drawn=i;
  g.clearRect(0,0,SIZE,SIZE);g.drawImage(canBit?bits.get(i):frames[i],0,0,SIZE,SIZE);
}
function tick(){raf=0;cur+=(target-cur)*.3;if(Math.abs(target-cur)<.4)cur=target;fill();paint();if(cur!==target)raf=requestAnimationFrame(tick)}
const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function load(){
  if(loading)return;loading=true;
  const order=[...new Set([0,16,32,48,64,...[8,4,2,1].flatMap(s=>[...Array(65).keys()].filter(i=>i%s===0))])];
  let n=0;
  const next=()=>{if(n>=order.length)return;const i=order[n++],im=new Image();frames[i]=im;
    im.onload=()=>{im.ok=true;if(Math.abs(i-cur)<10||!bits.size){fill();if(!canBit){drawn=-1;paint()}}next()};im.onerror=next;im.src='f/'+String(i).padStart(2,'0')+'.webp'};
  for(let k=0;k<4;k++)next();
}
function scrolled(){
  const mids=steps.map(s=>{const r=s.getBoundingClientRect();return r.top+r.height/2});
  const vb=view.getBoundingClientRect(),stacked=vb.width>innerWidth*.9;
  const ref=stacked?(Math.min(vb.bottom,innerHeight*.7)+innerHeight)/2:innerHeight/2;
  let s=0;
  if(ref>=0&&mids[0]<ref){s=4;for(let i=0;i<4;i++)if(mids[i+1]>=ref){s=i+(ref-mids[i])/(mids[i+1]-mids[i]);break}}
  /* hold each step for a moment, cook in between */
  const k=Math.floor(s),f=Math.min(1,Math.max(0,(s-k-.15)/.7));
  target=Math.min(LAST,Math.round((k+f)*16));
  marks.forEach((m,i)=>m.classList.toggle('is',i<=Math.round(s)));
  wake();
}
let queued=false;
const onScroll=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scrolled()})};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);scrolled();
if('IntersectionObserver' in window){
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'150% 0px'}).observe($('#kitchen'));
  const pause=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
  [$('#hero'),$('#view')].forEach(el=>pause.observe(el));
}else load();

/* gentle depth on the table for mouse users */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const table=$('#table');let mx=0,my=0,p=0;
  $('#hero').addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*14;my=(e.clientY/innerHeight-.5)*10;
    if(!p)p=requestAnimationFrame(()=>{p=0;table.style.setProperty('--mx',mx);table.style.setProperty('--my',my)})},{passive:true});
}

/* ---------- booking ---------- */
const form=$('#form'),date=$('#f-date');
const today=new Date(),iso=new Date(today-today.getTimezoneOffset()*6e4).toISOString().slice(0,10);
date.min=iso;date.value=iso;
form.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  const miss=!v('f-name')?'Add your name so we know who to expect.':!v('f-date')||v('f-date')<iso?'Pick today or a later date.':!v('f-time')?'Pick a time.':'';
  $('#err').textContent=miss;$('#done').hidden=!!miss;if(miss)return;
  const m=`Salam Angeethi, I want to reserve a table. Name: ${v('f-name')}. Date: ${v('f-date')}. Time: ${v('f-time')}. Guests: ${v('f-guests')}. Seating: ${v('f-seat')}.`;
  $('#msg').textContent=m;$('#wa').href='https://wa.me/?text='+encodeURIComponent(m);
});
form.addEventListener('input',()=>{$('#done').hidden=true;$('#err').textContent=''});

})();
