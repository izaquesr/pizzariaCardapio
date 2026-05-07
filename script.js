const pizzas = [
  { id:'p1', name:'Margherita', emoji:'🍕', desc:'Molho de tomate, mussarela frescas, manjericão e azeite.', price:45, badges:['veg'] },
  { id:'p2', name:'Calabresa', emoji:'🍕', desc:'Calabresa fatiada, cebola roxa, mussarela e orégano.', price:47 },
  { id:'p3', name:'Frango c/ Catupiry', emoji:'🍕', desc:'Frango desfiado temperado, catupiry cremoso e milho.', price:50 },
  { id:'p4', name:'Portuguesa', emoji:'🍕', desc:'Presunto, ovo, cebola, pimentão, azeitona e mussarela.', price:52 },
  { id:'p5', name:'Quatro Queijos', emoji:'🍕', desc:'Mussarela, parmesão, gorgonzola e provolone.', price:58, badges:['veg'] },
  { id:'p6', name:'Pepperoni', emoji:'🍕', desc:'Farto pepperoni americano com mussarela derretida.', price:55, badges:['spicy'] },
  { id:'p7', name:'Vegetariana', emoji:'🍕', desc:'Tomate, pimentão, abobrinha, berinjela e mussarela.', price:50, badges:['veg','new'] },
  { id:'p8', name:'Bruguni Especial', emoji:'🍕', desc:'Criação da casa: presunto, cogumelo, tomate seco e brie.', price:65, badges:['new'] },
];
 
const pizzaSabores = pizzas.map(p => p.name);
 
const bebidas = [
  { id:'b1', name:'Coca-Cola 350ml', emoji:'🥤', desc:'Gelada, lata.', price:6 },
  { id:'b2', name:'Coca-Cola 2L', emoji:'🥤', desc:'Garrafa de 2 litros.', price:14 },
  { id:'b3', name:'Guaraná Antarctica 350ml', emoji:'🥤', desc:'Gelado, lata.', price:6 },
  { id:'b4', name:'Suco de Laranja', emoji:'🍊', desc:'Natural, 300ml.', price:10 },
  { id:'b5', name:'Água Mineral 500ml', emoji:'💧', desc:'Com ou sem gás.', price:4 },
  { id:'b6', name:'Cerveja Long Neck', emoji:'🍺', desc:'Heineken ou Budweiser, 330ml.', price:12 },
];
 
const sobremesas = [
  { id:'s1', name:'Petit Gâteau', emoji:'🍰', desc:'Bolinho quente de chocolate com sorvete de baunilha.', price:22, badges:['new'] },
  { id:'s2', name:'Brownie c/ Sorvete', emoji:'🍫', desc:'Brownie artesanal quentinho com 2 bolas de sorvete.', price:20 },
  { id:'s3', name:'Tiramisù', emoji:'☕', desc:'Clássico italiano com mascarpone e café.', price:24, badges:['new'] },
  { id:'s4', name:'Pizza Doce de Nutella', emoji:'🍕', desc:'Massa crocante com Nutella e morango fresco.', price:38 },
];
 
// ── STATE ──
let cart = [];
let modalPizza = null;
let currentSelections = {};
 
// ── RENDER ──
function badgeHTML(badges=[]) {
  return badges.map(b => {
    if(b==='spicy') return '<span class="badge badge-spicy">🌶 Apimentada</span>';
    if(b==='veg')   return '<span class="badge badge-veg">🌿 Vegana</span>';
    if(b==='new')   return '<span class="badge badge-new">✨ Novidade</span>';
    return '';
  }).join('');
}
 
function renderGrid(items, containerId, isPizza=false) {
  const el = document.getElementById(containerId);
  el.innerHTML = items.map(item => `
    <div class="card">
      <div class="card-img">${item.emoji}</div>
      <div class="card-body">
        <div class="card-name">${item.name}</div>
        <div style="margin-bottom:6px;">${badgeHTML(item.badges)}</div>
        <div class="card-desc">${item.desc}</div>
        <div class="card-footer">
          <span class="card-price">R$ ${item.price.toFixed(2).replace('.',',')}</span>
          ${isPizza
            ? `<button class="add-btn" onclick="openPizzaModal('${item.id}')">Personalizar 🍕</button>`
            : `<button class="add-btn" onclick="addSimple('${item.id}')">Adicionar</button>`
          }
        </div>
      </div>
    </div>
  `).join('');
}
 
renderGrid(pizzas, 'grid-pizzas', true);
renderGrid(bebidas, 'grid-bebidas');
renderGrid(sobremesas, 'grid-sobremesas');
 
// ── TABS ──
function showTab(name, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('sec-'+name).classList.add('active');
  btn.classList.add('active');
}
 
// ── PIZZA MODAL ──
function openPizzaModal(id) {
  modalPizza = pizzas.find(p => p.id === id);
  currentSelections = { tipo:'inteira', sabor1: pizzaSabores[0], sabor2: pizzaSabores[1], borda:'Sem borda' };
  document.getElementById('modalPizzaName').textContent = '🍕 ' + modalPizza.name;
  
  // reset tipo
  document.querySelectorAll('[data-group="tipo"]').forEach(c => {
    c.classList.toggle('sel', c.dataset.val === 'inteira');
  });
  document.getElementById('sabor2Block').style.display = 'none';
  document.getElementById('s1label').textContent = 'Sabor';
 
  // render sabores
  buildSaborOpts('sabor1Opts', 'sabor1', pizzaSabores[0]);
  buildSaborOpts('sabor2Opts', 'sabor2', pizzaSabores[1]);
 
  // reset borda
  document.querySelectorAll('[data-group="borda"]').forEach(c => {
    c.classList.toggle('sel', c.dataset.val === 'Sem borda');
  });
 
  document.getElementById('pizzaModal').style.display = 'flex';
}
 
function buildSaborOpts(containerId, group, defaultVal) {
  const el = document.getElementById(containerId);
  el.innerHTML = pizzaSabores.map(s => `
    <div class="opt-chip ${s===defaultVal?'sel':''}" data-group="${group}" data-val="${s}" onclick="selectOpt(this)">${s}</div>
  `).join('');
}
 
function closeModal() {
  document.getElementById('pizzaModal').style.display = 'none';
}
 
function selectOpt(chip) {
  const group = chip.dataset.group;
  document.querySelectorAll(`[data-group="${group}"]`).forEach(c => c.classList.remove('sel'));
  chip.classList.add('sel');
  currentSelections[group] = chip.dataset.val;
 
  if(group === 'tipo') {
    const isMeia = chip.dataset.val === 'meia';
    document.getElementById('sabor2Block').style.display = isMeia ? 'block' : 'none';
    document.getElementById('s1label').textContent = isMeia ? '1º Sabor' : 'Sabor';
  }
}
 
function confirmPizzaAdd() {
  if(!modalPizza) return;
 
  const tipo   = currentSelections.tipo;
  const s1     = currentSelections.sabor1;
  const s2     = currentSelections.sabor2;
  const borda  = currentSelections.borda;
 
  let bordaExtra = borda === 'Sem borda' ? 0 : 5;
  let price = modalPizza.price + bordaExtra;
  let detail = tipo === 'meia' ? `Meia: ${s1} / ${s2}` : `Sabor: ${s1}`;
  detail += ` | ${borda}`;
 
  cart.push({
    id: Date.now().toString(),
    name: modalPizza.name,
    emoji: '🍕',
    detail,
    price,
  });
 
  updateCart();
  closeModal();
  showToast();
}
 
// ── SIMPLE ADD ──
function addSimple(id) {
  const all = [...bebidas, ...sobremesas];
  const item = all.find(i => i.id === id);
  if(!item) return;
  cart.push({ id: Date.now().toString(), name: item.name, emoji: item.emoji, detail:'', price: item.price });
  updateCart();
  showToast();
}
 
// ── CART ──
function updateCart() {
  document.getElementById('cartCount').textContent = cart.length;
  const total = cart.reduce((s, i) => s + i.price, 0);
  document.getElementById('totalPrice').textContent = 'R$ ' + total.toFixed(2).replace('.',',');
 
  const body = document.getElementById('drawerBody');
  if(cart.length === 0) {
    body.innerHTML = '<div class="drawer-empty">Seu carrinho está vazio.</div>';
    return;
  }
  body.innerHTML = cart.map(i => `
    <div class="cart-item">
      <span class="cart-item-emoji">${i.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name}</div>
        ${i.detail ? `<div class="cart-item-detail">${i.detail}</div>` : ''}
      </div>
      <span class="cart-item-price">R$ ${i.price.toFixed(2).replace('.',',')}</span>
      <button class="cart-item-remove" onclick="removeItem('${i.id}')">🗑</button>
    </div>
  `).join('');
}
 
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}
 
function toggleCart() {
  document.getElementById('drawer').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('open');
}
 
// ── FINALIZAR ──
function finalizarPedido() {
  const name = document.getElementById('clientName').value.trim();
  const addr = document.getElementById('clientAddress').value.trim();
  if(!name) { alert('Por favor, informe seu nome.'); return; }
  if(!addr) { alert('Por favor, informe seu endereço.'); return; }
  if(cart.length === 0) { alert('Seu carrinho está vazio.'); return; }
 
  const total = cart.reduce((s,i) => s+i.price, 0);
  let msg = `🍕 *Pedido Bruguni Pizzaria*\n\n`;
  msg += `👤 *Cliente:* ${name}\n`;
  msg += `📍 *Endereço:* ${addr}\n\n`;
  msg += `*Itens do pedido:*\n`;
  cart.forEach((i,idx) => {
    msg += `${idx+1}. ${i.emoji} ${i.name}`;
    if(i.detail) msg += ` (${i.detail})`;
    msg += ` — R$ ${i.price.toFixed(2).replace('.',',')}\n`;
  });
  msg += `\n💰 *Total: R$ ${total.toFixed(2).replace('.',',')}*\n`;
  msg += `\nObrigado pelo pedido! 🙏`;
 
  const phone = '5511999999999'; // ← substitua pelo número real da pizzaria
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}
 
// ── TOAST ──
function showToast() {
  const t = document.getElementById('toast');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}