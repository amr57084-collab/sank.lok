'use strict';
const rooms=[{name:'ساحة النجوم',detail:'لقاءات ومسابقات',accent:'#eab3bb',card:'#d5d8ef'},{name:'المقهى العربي',detail:'قهوة وحكايات',accent:'#d6ae8f',card:'#ebcdb1'},{name:'حديقة الأحلام',detail:'استرخاء واكتشاف',accent:'#81b7a2',card:'#b9d9cf'},{name:'مسرح بلبل',detail:'عروض ومواهب',accent:'#9b8eca',card:'#cbc1e8'},{name:'المكتبة الهادئة',detail:'قراءة ودردشة',accent:'#879fbd',card:'#bccbdc'},{name:'الشاطئ الساحر',detail:'أجواء الصيف',accent:'#80bdd7',card:'#b6dae7'}];
const products=[['فستان مِهرجان','👗','260'],['نظارة نجوم','🕶️','180'],['وسادة قمر','🌙','145'],['نبتة دافئة','🪴','120']];
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
function notify(text){const t=$('#toast');t.textContent=text;t.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.classList.remove('show'),1800)}
function renderRooms(){const grid=$('#room-grid');grid.innerHTML=rooms.slice(0,3).map(r=>roomCard(r)).join('');$('#all-rooms').innerHTML=rooms.map(r=>roomCard(r)).join('');$('#admin-rooms').innerHTML=rooms.map((r,i)=>`<div class="table-row"><b>${r.name}</b><span>نشطة</span><b>${24+i*7}</b><button data-remove-room="${i}">إدارة</button></div>`).join('')}
function roomCard(r){return `<article class="room-card" style="--card:${r.card};--accent:${r.accent}"><div class="room-visual"><i class="desk"></i><i class="plant"></i></div><b>● مفتوحة</b><h3>${r.name}</h3><span>${r.detail}</span></article>`}
function renderShop(){ $('#shop-grid').innerHTML=products.map((p,i)=>`<article class="product-card"><div class="product-art">${p[1]}</div><h3>${p[0]}</h3><button data-buy="${i}">◆ ${p[2]}</button></article>`).join('')}
function renderAdmin(){ $('#admin-rooms').onclick=e=>{const btn=e.target.closest('[data-remove-room]');if(!btn)return;notify(`تم فتح إعدادات ${rooms[Number(btn.dataset.removeRoom)].name}`)}}
function setView(name){$$('.view').forEach(v=>v.classList.toggle('active',v.id===name+'-view'));$$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===name));$('.sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'})}
$$('[data-view]').forEach(el=>el.addEventListener('click',()=>setView(el.dataset.view)));
$('#mobile-menu').addEventListener('click',()=>$('.sidebar').classList.toggle('open'));
$('#main-nav').addEventListener('click',e=>{const item=e.target.closest('[data-view]');if(item)setView(item.dataset.view)});
renderRooms();renderShop();renderAdmin();
const hairColors=['#42374e','#d2a46e','#9b6b55','#2e2e3d'];const shirtColors=['#7774d8','#ef9eae','#68b89e','#efbb66'];
$('#hair-options').innerHTML=hairColors.map(c=>`<button data-hair="${c}" style="background:${c}" aria-label="لون الشعر"></button>`).join('');$('#color-options').innerHTML=shirtColors.map(c=>`<button data-shirt="${c}" style="background:${c}" aria-label="لون الملابس"></button>`).join('');
$$('[data-hair]').forEach(b=>b.onclick=()=>notify('تم اختيار لون الشعر'));
$$('[data-shirt]').forEach(b=>b.onclick=()=>{$('.preview-body').style.background=b.dataset.shirt;notify('تم اختيار الملابس')});
$('#save-avatar').onclick=()=>notify('تم حفظ شكل أفاتارك');
$('#shop-grid').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;const p=products[Number(b.dataset.buy)];let balance=Number($('#balance').textContent.replace(/,/g,''));if(balance<Number(p[2]))return notify('رصيدك غير كافٍ');balance-=Number(p[2]);$('#balance').textContent=balance.toLocaleString('en-US');$('#profile-coins').textContent=balance.toLocaleString('en-US');notify(`تم شراء ${p[0]}`)});
$('#add-room').onclick=()=>notify('يمكنك الآن ضبط بيانات الغرفة الجديدة');
const dialog=$('#game-dialog'),arena=$('#game-arena'),star=$('#game-star');let score=0,timer=null;
$$('[data-game="stars"]').forEach(b=>b.onclick=()=>dialog.showModal());$('.dialog-close').onclick=()=>{clearInterval(timer);dialog.close()};
function moveStar(){const r=arena.getBoundingClientRect(),m=35;star.style.left=(m+Math.random()*Math.max(10,r.width-m*2))+'px';star.style.top=(m+Math.random()*Math.max(10,r.height-m*2))+'px'}
star.onclick=()=>{score++;$('#game-score').textContent=score;moveStar()};
$('#game-start').onclick=()=>{clearInterval(timer);score=0;$('#game-score').textContent='0';star.style.display='block';moveStar();let left=30;$('#game-start').textContent='الجولة تجري...';timer=setInterval(()=>{left--;if(left<=0){clearInterval(timer);star.style.display='none';$('#game-start').textContent='جولة جديدة';notify(`انتهت الجولة: ${score} نقطة`)}},1000)};
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
