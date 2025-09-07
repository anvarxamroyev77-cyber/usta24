> Anvar:
// Demo script: render masters, search, filter, modal, localStorage persistence

const SAMPLE = [
  { id: 'm1', name:'Rustam Akbarov', cat:'electrical', skills:['Elektrik','Lamp o\'rnatish'], city:'Tashkent', price:'30-50$', rating:4.9, about:'10 yillik tajriba, kafolat 6 oy.'},
  { id: 'm2', name:'Sardor Ismoilov', cat:'plumbing', skills:['Santexnika','Kran almashtirish'], city:'Tashkent', price:'20-40$', rating:4.7, about:'Yuqori sifatli ish va tez xizmat.'},
  { id: 'm3', name:'Madina Xolmatova', cat:'painting', skills:['Bo\'yash','Dekor'], city:'Samarkand', price:'15-30$', rating:4.95, about:'Interyer bo\'yashda mohir.'},
  { id: 'm4', name:'Bekzod Mirzaev', cat:'carpentry', skills:['Mebel ta\'miri','Daraxt ishlari'], city:'Bukhara', price:'25-60$', rating:4.6, about:'Mustahkam va ixcham mebellar yarataman.'}
];

const STORAGE_KEY = 'ustaconnect_masters_v1';

function loadMasters(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) { localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE)); return SAMPLE.slice(); }
    return JSON.parse(raw);
  } catch(e){
    console.error('load error', e);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE));
    return SAMPLE.slice();
  }
}

function saveMasters(list){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

let masters = loadMasters();

const mastersEl = document.getElementById('masters');
const stat1 = document.getElementById && document.getElementById('stat-1');
const stat2 = document.getElementById && document.getElementById('stat-2');
const stat3 = document.getElementById && document.getElementById('stat-3');

function computeStats(){
  if(!stat1) return;
  stat1.textContent = masters.length;
  const avg = (masters.reduce((s,m)=>s+(m.rating||0),0)/Math.max(1,masters.length)).toFixed(2);
  stat2.textContent = avg;
  stat3.textContent = new Set(masters.map(m=>m.city)).size;
}

function renderMasters(list){
  if(!mastersEl) return;
  mastersEl.innerHTML = '';
  list.forEach(m=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="row">
        <div class="avatar">${initials(m.name)}</div>
        <div class="meta" style="min-width:0">
          <div style="display:flex;align-items:center;gap:8px">
            <h3 style="margin:0">${escapeHtml(m.name)}</h3>
            <div style="background:rgba(255,255,255,0.02);padding:6px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);font-weight:700;margin-left:auto">${m.rating || '—'} ★</div>
          </div>
          <div class="muted">${escapeHtml(m.city)} • ${escapeHtml(m.about)}</div>
        </div>
      </div>
      <div class="skills">${(m.skills||[]).map(s=>`<div class="chip">${escapeHtml(s)}</div>`).join('')}</div>
      <div style="display:flex;gap:8px;align-items:center">
        <div class="price">${escapeHtml(m.price || '')}</div>
        <div style="flex:1"></div>
        <button class="action" data-view="${m.id}">Profil</button>
        <button class="action primary" data-hire="${m.id}">Taklif yuborish</button>
      </div>
    `;
    mastersEl.appendChild(card);
  });

  // bind card buttons
  document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click', e=>{
    const id = e.currentTarget.getAttribute('data-view'); viewProfile(id);
  }));
  document.querySelectorAll('[data-hire]').forEach(b=>b.addEventListener('click', e=>{
    const id = e.currentTarget.getAttribute('data-hire'); hire(id);
  }));
}

function initials(name){
  return name.split(' ').map(p=>p[0]).slice(0,2).join('').toUpperCase();
}
function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]); }

/* search & filters */
document.addEventListener('DOMContentLoaded', ()=>{
  renderMasters(masters);
  computeStats();

  const btnSearch = document.getElementById('btn-search');
  if(btnSearch) btnSearch.addEventListener('click', ()=> {
    const q = (document.getElementById('q')⠺⠺⠞⠟⠞⠟⠺⠵⠺⠟⠞⠟⠺'';
    const city = (document.

> Anvar:
getElementById('city')⠟⠞⠵⠺⠞⠺⠞⠞⠞⠟⠟⠵⠞'';
    const filtered = masters.filter(m=>{
      const mq = q.trim().toLowerCase();
      const matchQ = !mq⠺⠺⠺⠟⠟⠵⠞⠵⠵⠞⠺⠞⠞⠞⠵⠟⠺⠟⠵⠺⠟⠺⠺⠟⠟⠵⠺⠺⠟⠟⠵⠟⠞⠟⠺⠺⠞(m.skills||[]).join(' ').toLowerCase().includes(mq) || (m.about||'').toLowerCase().includes(mq);
      const matchCity = !city || m.city === city;
      return matchQ && matchCity;
    });
    renderMasters(filtered);
  });

  const btnApply = document.getElementById('btn-apply');
  if(btnApply) btnApply.addEventListener('click', ()=> {
    const cat = (document.getElementById('filter-cat')||{}).value || '';
    const rating = parseFloat((document.getElementById('filter-rating')||{}).value || 0);
    const filtered = masters.filter(m => {
      const okCat = !cat || m.cat === cat;
      const okRating = (m.rating||0) >= rating;
      return okCat && okRating;
    });
    renderMasters(filtered);
  });

  const btnReset = document.getElementById('btn-reset');
  if(btnReset) btnReset.addEventListener('click', ()=> {
    document.getElementById('filter-cat').value='';
    document.getElementById('filter-rating').value='0';
    renderMasters(masters);
  });

  // modal
  const modalBack = document.getElementById('modal-back');
  const btnCreate = document.getElementById('btn-create');
  const closeModal = document.getElementById('close-modal');
  const modalCancel = document.getElementById('modal-cancel');
  const modalSubmit = document.getElementById('modal-submit');

  if(btnCreate) btnCreate.addEventListener('click', ()=> openModal());
  if(closeModal) closeModal.addEventListener('click', ()=> closeModalFn());
  if(modalCancel) modalCancel.addEventListener('click', ()=> closeModalFn());

  if(modalSubmit){
    modalSubmit.addEventListener('click', ()=>{
      const title = (document.getElementById('order-title')||{}).value || '';
      const desc = (document.getElementById('order-desc')||{}).value || '';
      const cat = (document.getElementById('order-cat')||{}).value || '';
      const city = (document.getElementById('order-city')||{}).value || '';
      const budget = (document.getElementById('order-budget')||{}).value || '';

      if(!title⠵⠟⠟⠵⠞⠟⠞⠟⠵!cat || !city){ alert('Iltimos barcha majburiy maydonlarni to‘ldiring.'); return; }

      // Create lightweight "order" as master-like demo or show confirmation
      alert('Buyurtma joylandi! Ustalar sizga taklif yuborishadi.\n\n' + title + (budget ? '\nBudjet: '+budget : ''));
      closeModalFn();
    });
  }
});

/* modal helpers */
function openModal(){
  const m = document.getElementById('modal-back');
  if(m){ m.style.display='flex'; m.setAttribute('aria-hidden','false'); }
}
function closeModalFn(){
  const m = document.getElementById('modal-back');
  if(m){ m.style.display='none'; m.setAttribute('aria-hidden','true'); }
}

/* view/hire actions */
function viewProfile(id){
  const m = masters.find(x=>x.id===id);
  if(!m) return alert('Topilmadi');
  const info = ${m.name}\nKasb: ${(m.skills||[]).join(', ')}\nShahar: ${m.city}\nReyting: ${m.rating}\nNarx: ${m.price}\n\n${m.about};
  alert(info);
}
function hire(id){
  const m = masters.find(x=>x.id===id);
  if(!m) return alert('Topilmadi');
  const message = prompt(`Taklif matnini yozing (${m.name} ga):`, `Salom ${m.name}, men sizni ishga taklif qilmoqchiman...`);
  if(message) alert('Taklif yuborildi (simulyatsiya). Usta javob beradi!');
}

/* Utility: allow adding a master via console for quick testing:
   addMaster({name,city,cat,skills,price,about,rating})
*/
function addMaster(obj){
  const id = 'm' + Date.now();
  const m = Object.assign({id, name:'No name', city:'Unknown', cat:'other', skills:[], price:'-', about:'', rating:4.5}, obj);
  masters.unshift(m);
  saveMasters(masters);
  renderMasters(masters);
  computeStats();
}

