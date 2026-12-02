{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon={Coffee:'i-coffee',Tea:'i-tea',Desserts:'i-dessert',Breakfast:'i-food'};
const cats=['All','Coffee','Tea','Desserts','Breakfast'];
let menu=[],cat='All';
const fmt=n=>Number(n||0).toLocaleString('en-US').replace(/,/g,' ')+' so’m';

$('#tabs').innerHTML=cats.map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===cat}">${c}</button>`).join('');
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$('#tabs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderMenu()});

function renderMenu(){
 const list=menu.filter(m=>cat==='All'||m.cat===cat);
 $('#menuGrid').innerHTML=list.length?list.map(m=>`<article class="item"><svg width="64" height="64" aria-hidden="true"><use href="#${icon[m.cat]||'i-coffee'}"/></svg><div><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><p class="price">${esc(fmt(m.price))}</p></div></article>`).join(''):'<p class="empty">No items in this category yet.</p>';
}
function renderNews(news){
 const d=x=>{const t=new Date(x);return isNaN(t)?'':t.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
 news=[...news].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
 $('#newsList').innerHTML=news.length?news.map(n=>`<article class="post"><time>${esc(d(n.date))}</time><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p></article>`).join(''):'<p class="empty">No news yet.</p>';
}
function renderInfo(i){
 const set=(s,v)=>{if(v)$(s).textContent=v};
 set('#tag',i.tagline);set('#intro',i.intro);set('#addr',i.address);set('#hours',i.hours);set('#phone',i.phone);
 if(typeof i.agentUrl==='string'&&i.agentUrl.startsWith('https://'))['#bookNav','#bookVisit'].forEach(s=>{const a=$(s);if(!a)return;a.href=i.agentUrl;a.target='_blank';a.rel='noopener';a.style.display=''});
}
fetch('data.json?t='+Date.now()).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
 menu=d.menu||[];renderMenu();renderNews(d.news||[]);renderInfo(d.info||{});
}).catch(()=>{$('#menuGrid').innerHTML='<p class="empty">The menu can’t be loaded right now. Please refresh.</p>';$('#newsList').innerHTML=''});
}
{const x=document.getElementById('aiTipX');if(x)x.addEventListener('click',()=>{document.getElementById('aiTip').remove()});}
