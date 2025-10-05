// Demo data
const demoProducts = [
  {id: 'p1', title: 'Camiseta Barça 2024/25 - Titular', type: 'camiseta', size: 'M', price: 2499, desc:'Camiseta oficial réplica 2024/25, con escudo bordado.', img: '', condition:'Nueva'},
  {id: 'p2', title: 'Camiseta Barça 2020 - Retro', type: 'camiseta', size: 'L', price: 1299, desc:'Edición retro, usado en buen estado.', img: '', condition:'Usada'},
  {id: 'p3', title: 'Sudadera Barça Crest', type: 'sudadera', size: 'XL', price: 1799, desc:'Sudadera con capucha, logo estampado.', img: '', condition:'Nueva'},
  {id: 'p4', title: 'Bufanda Barça - Edición Fan', type: 'accesorio', size:'-', price: 349, desc:'Bufanda de punto, ideal para partidos.', img:'', condition:'Nueva'},
];

// Utilities
const $ = (id)=>document.getElementById(id);
function priceFmt(v){return '$' + Number(v).toLocaleString('es-MX');}

// Storage keys
const K_PRODUCTS = 'tienda_barca_products_v1';
const K_CART = 'tienda_barca_cart_v1';

// Initialize products
function loadProducts(){
  const raw = localStorage.getItem(K_PRODUCTS);
  if(!raw){ localStorage.setItem(K_PRODUCTS, JSON.stringify(demoProducts)); return demoProducts; }
  try{ return JSON.parse(raw);}catch(e){ localStorage.setItem(K_PRODUCTS, JSON.stringify(demoProducts)); return demoProducts; }
}
function saveProducts(arr){ localStorage.setItem(K_PRODUCTS, JSON.stringify(arr)); }
let products = loadProducts();

// Cart
function loadCart(){ try{ return JSON.parse(localStorage.getItem(K_CART) || '[]'); }catch(e){ return []; } }
function saveCart(c){ localStorage.setItem(K_CART, JSON.stringify(c)); }
let cart = loadCart();

function renderCatalog(list){
  const el = $('catalog'); el.innerHTML='';
  list.forEach(p=>{
    const card = document.createElement('div'); card.className='card';
    const img = document.createElement('div'); img.className='product-img';
    img.style.background = `linear-gradient(135deg, rgba(163,0,47,0.9), rgba(255,203,5,0.85))`;
    card.appendChild(img);
    const t = document.createElement('div'); t.className='p-title'; t.textContent = p.title; card.appendChild(t);
    const m = document.createElement('div'); m.className='p-meta'; m.innerHTML = `${p.type} • Talla: ${p.size} • <span class="price">${priceFmt(p.price)}</span>`; card.appendChild(m);
    const actions = document.createElement('div'); actions.className='p-actions';
    const buy = document.createElement('button'); buy.className='btn primary'; buy.textContent='Comprar'; buy.onclick = ()=>addToCart(p.id);
    const view = document.createElement('button'); view.className='btn'; view.textContent='Ver'; view.onclick = ()=>openProduct(p.id);
    actions.appendChild(buy); actions.appendChild(view); card.appendChild(actions);
    el.appendChild(card);
  });
  $('resultCount').textContent = list.length;
}

function refresh(){ products = loadProducts(); renderCatalog(products); updateCartUI(); }

// Filters & search
function applyFilters(){
  const q = $('q').value.toLowerCase();
  const type = $('typeFilter').value;
  const maxp = Number($('priceMax').value) || Infinity;
  const size = $('sizeFilter').value;
  const filtered = products.filter(p=>{
    if(type && p.type !== type) return false;
    if(size && p.size !== size) return false;
    if(p.price > maxp) return false;
    if(q && !(p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))) return false;
    return true;
  });
  renderCatalog(filtered);
}

// Cart functions
function addToCart(id){
  const prod = products.find(x=>x.id===id); if(!prod) return alert('Producto no encontrado');
  const found = cart.find(i=>i.id===id);
  if(found) found.qty += 1; else cart.push({id:id, qty:1});
  saveCart(cart); updateCartUI(); alert('Añadido al carrito');
}
function updateCartUI(){
  $('cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0);
  const items = $('cartItems'); items.innerHTML='';
  let total = 0;
  cart.forEach(ci=>{
    const p = products.find(pp=>pp.id===ci.id);
    const row = document.createElement('div'); row.className='cart-item';
    row.innerHTML = `<div style="flex:1"><div style="font-weight:700">${p.title}</div><div class="small">${p.size} • ${p.condition}</div></div><div style="text-align:right"><div class="small">${priceFmt(p.price)}</div><div class="small">x${ci.qty}</div></div>`;
    items.appendChild(row);
    total += p.price * ci.qty;
  });
  $('cartTotalStr').textContent = priceFmt(total);
}
function clearCart(){ cart=[]; saveCart(cart); updateCartUI(); }

// Modal helpers
function openModal(html){ $('modalPanel').innerHTML = html; $('modal').style.display='flex'; }
function closeModal(){ $('modalPanel').innerHTML=''; $('modal').style.display='none'; }
document.getElementById('modal').addEventListener('click', (e)=>{ if(e.target.id==='modal') closeModal(); });

// Product view
function openProduct(id){
  const p = products.find(x=>x.id===id); if(!p) return;
  const html = `<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:1"><div style="height:260px;border-radius:8px;background:linear-gradient(135deg, rgba(163,0,47,0.9), rgba(255,203,5,0.85))"></div></div><div style="flex:1"><h2 style="margin:0">${p.title}</h2><div class="small">${p.type} • Talla: ${p.size} • ${p.condition}</div><div style="margin-top:12px;font-weight:800;color:var(--accent2)">${priceFmt(p.price)}</div><p style="margin-top:12px;color:var(--muted)">${p.desc}</p><div style="display:flex;gap:8px;margin-top:14px"><button class="btn primary" id="buyNow">Comprar</button><button class="btn" id="msgSeller">Contactar vendedor</button></div></div></div>`;
  openModal(html);
  setTimeout(()=>{
    document.getElementById('buyNow').onclick = ()=>{ addToCart(id); closeModal(); };
    document.getElementById('msgSeller').onclick = ()=>{ alert('Función de mensajería demo.'); };
  },50);
}

// Sell form
function openSellForm(){
  const html = `<h3>Vender un artículo</h3><form id="sellForm"><div class="grid"><input name="title" placeholder="Título (ej: Camiseta Barça 2018)" class="full" required /><input name="type" placeholder="Tipo (camiseta / sudadera / accesorio)" required /><input name="size" placeholder="Talla (M / L / XL / -)" /><input name="price" placeholder="Precio en MXN" type="number" required /><input name="condition" placeholder="Condición (Nueva / Usada)" /><textarea class="full" name="desc" placeholder="Descripción" rows=4></textarea><div class="full" style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn" id="cancelSell">Cancelar</button><button type="submit" class="btn primary">Publicar</button></div></div></form>`;
  openModal(html);
  setTimeout(()=>{
    document.getElementById('cancelSell').onclick = closeModal;
    document.getElementById('sellForm').onsubmit = (e)=>{
      e.preventDefault(); 
      const fd = new FormData(e.target);
      const newP = { id: 'p' + Date.now(), title: fd.get('title'), type: fd.get('type'), size: fd.get('size')||'-', price: Number(fd.get('price'))||0, desc: fd.get('desc')||'', condition: fd.get('condition')||'Nueva' };
      products.push(newP); saveProducts(products); closeModal(); refresh(); alert('Artículo publicado en la tienda.');
    };
  },50);
}

// Login (demo)
function openLogin(){
  const html = `<h3>Mi cuenta (demo)</h3><div class="small">En esta demo la cuenta se guarda localmente en tu navegador.</div><form id="acctForm" style="margin-top:12px"><input name="name" placeholder="Nombre" required /><input name="email" placeholder="Email" type="email" required /><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px"><button type="button" class="btn" id="closeAcct">Cerrar</button><button class="btn primary">Guardar</button></div></form>`;
  openModal(html);
  setTimeout(()=>{
    document.getElementById('closeAcct').onclick = closeModal;
    document.getElementById('acctForm').onsubmit = (e)=>{ e.preventDefault(); const fd = new FormData(e.target); localStorage.setItem('tienda_barca_user', JSON.stringify({name:fd.get('name'), email:fd.get('email')})); alert('Datos guardados'); closeModal(); };
  },50);
}

// Checkout (demo)
function checkoutAction(){
  if(cart.length===0) return alert('Tu carrito está vacío');
  const total = cart.reduce((s,it)=>s + (products.find(p=>p.id===it.id).price * it.qty),0);
  const html = `<h3>Pago demo</h3><div class="small">Esto es una demostración: no se realiza ningún cobro.</div><div style="margin-top:12px">Total: <strong>${priceFmt(total)}</strong></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class="btn" id="cancelPay">Cancelar</button><button class="btn primary" id="confirmPay">Confirmar pago</button></div>`;
  openModal(html);
  setTimeout(()=>{
    document.getElementById('cancelPay').onclick = closeModal;
    document.getElementById('confirmPay').onclick = ()=>{ clearCart(); closeModal(); alert('Pago simulado: Pedido creado.'); };
  },50);
}

// Init events
document.getElementById('applyFilters').onclick = applyFilters;
document.getElementById('doSearch').onclick = applyFilters;
document.getElementById('clearFilters').onclick = ()=>{ $('q').value=''; $('typeFilter').value=''; $('priceMax').value=''; $('sizeFilter').value=''; refresh(); };
document.getElementById('openSell').onclick = openSellForm;
document.getElementById('openLogin').onclick = openLogin;
document.getElementById('viewCart').onclick = ()=>{ const d = $('cartDrawer'); d.style.display = d.style.display==='none'?'block':'none'; };
document.getElementById('clearCart').onclick = ()=>{ if(confirm('Vaciar carrito?')) clearCart(); };
document.getElementById('checkout').onclick = checkoutAction;
document.getElementById('exploreAll').onclick = ()=>{ $('q').value=''; $('typeFilter').value=''; $('priceMax').value=''; $('sizeFilter').value=''; refresh(); };
document.getElementById('latest').onclick = ()=>{ products = products.sort((a,b)=>b.id.localeCompare(a.id)); saveProducts(products); refresh(); };

// initial render
refresh();
window.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });
