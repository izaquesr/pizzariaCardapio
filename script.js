// ============================================================
// PRODUTOS - Edite aqui para adicionar/remover itens
// ============================================================
const products = [
  // PIZZAS GRANDES
  {
    id: 1, cat: 'grandes',
    name: 'Margherita',
    ingredients: 'Molho de tomate, mussarela, tomate fresco, manjericão fresco e azeite',
    price: 49.90,
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 2, cat: 'grandes',
    name: 'Calabresa',
    ingredients: 'Molho de tomate, mussarela, calabresa fatiada, cebola e azeitona',
    price: 52.90,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 3, cat: 'grandes',
    name: 'Frango com Catupiry',
    ingredients: 'Molho de tomate, mussarela, frango desfiado temperado, catupiry cremoso e milho',
    price: 55.90,
    img: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 4, cat: 'grandes',
    name: 'Portuguesa',
    ingredients: 'Molho de tomate, mussarela, presunto, ovo, cebola, ervilha, pimentão e azeitona',
    price: 54.90,
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 5, cat: 'grandes',
    name: 'Quatro Queijos',
    ingredients: 'Molho de tomate, mussarela, catupiry, cheddar e parmesão ralado',
    price: 57.90,
    img: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=350&fit=crop&auto=format',
    emoji: '🧀'
  },
  {
    id: 6, cat: 'grandes',
    name: 'Pepperoni',
    ingredients: 'Molho de tomate, mussarela e pepperoni fatiado importado',
    price: 58.90,
    img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 7, cat: 'grandes',
    name: 'Napolitana',
    ingredients: 'Molho de tomate, mussarela, tomate, orégano e alho dourado',
    price: 50.90,
    img: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 8, cat: 'grandes',
    name: 'Bruguni Especial',
    ingredients: 'Molho de tomate, mussarela, carne moída refogada, bacon crocante, cebola caramelizada e azeitona',
    price: 62.90,
    img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&h=350&fit=crop&auto=format',
    emoji: '⭐'
  },

  // PIZZAS PEQUENAS
  {
    id: 9, cat: 'pequenas',
    name: 'Margherita',
    ingredients: 'Molho de tomate, mussarela, tomate fresco, manjericão fresco e azeite',
    price: 32.90,
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 10, cat: 'pequenas',
    name: 'Calabresa',
    ingredients: 'Molho de tomate, mussarela, calabresa fatiada, cebola e azeitona',
    price: 34.90,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 11, cat: 'pequenas',
    name: 'Frango com Catupiry',
    ingredients: 'Molho de tomate, mussarela, frango desfiado temperado, catupiry cremoso e milho',
    price: 36.90,
    img: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 12, cat: 'pequenas',
    name: 'Quatro Queijos',
    ingredients: 'Molho de tomate, mussarela, catupiry, cheddar e parmesão ralado',
    price: 37.90,
    img: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=350&fit=crop&auto=format',
    emoji: '🧀'
  },
  {
    id: 13, cat: 'pequenas',
    name: 'Pepperoni',
    ingredients: 'Molho de tomate, mussarela e pepperoni fatiado importado',
    price: 38.90,
    img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },
  {
    id: 14, cat: 'pequenas',
    name: 'Portuguesa',
    ingredients: 'Molho de tomate, mussarela, presunto, ovo, cebola, ervilha, pimentão e azeitona',
    price: 35.90,
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=350&fit=crop&auto=format',
    emoji: '🍕'
  },

  // BEBIDAS
  {
    id: 15, cat: 'bebidas',
    name: 'Coca-Cola 2L',
    ingredients: 'Garrafa 2 litros gelada',
    price: 12.00,
    img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=350&fit=crop&auto=format',
    emoji: '🥤'
  },
  {
    id: 16, cat: 'bebidas',
    name: 'Coca-Cola Lata',
    ingredients: 'Lata 350ml gelada',
    price: 6.00,
    img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=350&fit=crop&auto=format',
    emoji: '🥤'
  },
  {
    id: 17, cat: 'bebidas',
    name: 'Guaraná Antarctica 2L',
    ingredients: 'Garrafa 2 litros gelada',
    price: 11.00,
    img: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=500&h=350&fit=crop&auto=format',
    emoji: '🥤'
  },
  {
    id: 18, cat: 'bebidas',
    name: 'Suco de Laranja',
    ingredients: 'Copo 400ml feito na hora',
    price: 8.00,
    img: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&h=350&fit=crop&auto=format',
    emoji: '🍊'
  },
  {
    id: 19, cat: 'bebidas',
    name: 'Água Mineral',
    ingredients: 'Garrafa 500ml com ou sem gás',
    price: 4.00,
    img: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?w=500&h=350&fit=crop&auto=format',
    emoji: '💧'
  },
  {
    id: 20, cat: 'bebidas',
    name: 'Cerveja Heineken',
    ingredients: 'Long neck 330ml gelada',
    price: 9.00,
    img: 'https://images.unsplash.com/photo-1618183479302-1e0aa382c36b?w=500&h=350&fit=crop&auto=format',
    emoji: '🍺'
  }
];

// ============================================================
// ESTADO
// ============================================================
let cart = [];
let selectedBorda = 'Sem borda';
let modalProduct = null;
let currentFilter = 'grandes';
let deliveryType = 'retirada';

// ============================================================
// RENDER MENU
// ============================================================
function renderMenu(filter) {
  const grid = document.getElementById('menu-grid');
  const filtered = products.filter(p => p.cat === filter);
  const catLabel = { grandes: 'Pizza Grande', pequenas: 'Pizza Pequena', bebidas: 'Bebida' }[filter];

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
          onerror="this.parentElement.innerHTML='<div class=\\'card-img-fallback\\'>${p.emoji}</div>'" />
      </div>
      <div class="card-body">
        <div class="card-cat">${catLabel}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-ingredients">${p.ingredients}</div>
      </div>
      <div class="card-footer">
        <div class="card-price">${fmt(p.price)}</div>
        <div class="card-actions">
          <button class="btn-add" onclick="openModal(${p.id},'cart')">+ Carrinho</button>
          <button class="btn-buy" onclick="openModal(${p.id},'buy')">Comprar</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterMenu(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

// ============================================================
// MODAL
// ============================================================
function openModal(productId, action) {
  modalProduct = products.find(p => p.id === productId);
  window._modalAction = action;
  selectedBorda = 'Sem borda';

  // image
  const wrap = document.getElementById('modal-img-wrap');
  wrap.innerHTML = `<div class="modal-product-img-wrap">
    <img src="${modalProduct.img}" alt="${modalProduct.name}"
      onerror="this.parentElement.innerHTML='<div class=\\'modal-product-img-fallback\\'>${modalProduct.emoji}</div>'" />
  </div>`;

  document.getElementById('modal-product-name').textContent = modalProduct.name;
  document.getElementById('modal-product-price').textContent = fmt(modalProduct.price);

  // hide/show borda for drinks
  const isBebida = modalProduct.cat === 'bebidas';
  document.getElementById('borda-section').style.display = isBebida ? 'none' : 'block';
  document.getElementById('no-borda-note').style.display = isBebida ? 'block' : 'none';

  updateBordaUI();
  document.getElementById('borda-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('borda-modal').classList.remove('open');
}

const bordaMap = { 'Sem borda': 'bo-sem', 'Catupiry': 'bo-catupiry', 'Cheddar': 'bo-cheddar', 'Queijo': 'bo-queijo', 'Chocolate': 'bo-chocolate' };

function selectBorda(b) { selectedBorda = b; updateBordaUI(); }

function updateBordaUI() {
  Object.entries(bordaMap).forEach(([k, id]) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('selected', k === selectedBorda);
  });
}

function confirmAction(action) {
  if (!modalProduct) return;
  const isBebida = modalProduct.cat === 'bebidas';
  const borda = isBebida ? 'Sem borda' : selectedBorda;
  const bordaExtra = borda !== 'Sem borda' ? 5 : 0;
  const item = {
    uid: Date.now() + Math.random(),
    id: modalProduct.id,
    name: modalProduct.name,
    cat: modalProduct.cat,
    borda,
    price: modalProduct.price + bordaExtra,
    img: modalProduct.img,
    emoji: modalProduct.emoji,
    obs: ''
  };
  closeModal();
  addToCart(item);
  if (action === 'buy') {
    showNotification('Adicionado! Finalizando pedido... 🎉');
    setTimeout(() => goCheckout(), 600);
  } else {
    showNotification('Adicionado ao carrinho! 🛒');
  }
}

// ============================================================
// CART
// ============================================================
function addToCart(item) { cart.push(item); updateCartUI(); }

function removeFromCart(uid) {
  cart = cart.filter(i => i.uid !== uid);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById('cart-count').textContent = cart.length;
  renderCartItems();
  renderOrderSummary();
  updateTotals();
}

function renderCartItems() {
  const el = document.getElementById('cart-items');
  if (cart.length === 0) {
    el.innerHTML = `<div class="cart-empty"><div style="font-size:48px;opacity:.3">🛒</div><p>Seu carrinho está vazio</p></div>`;
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="ci-img" src="${item.img}" alt="${item.name}" loading="lazy"
        onerror="this.outerHTML='<div class=\\'ci-img-fallback\\'>${item.emoji}</div>'" />
      <div class="ci-content">
        <div class="ci-top">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">${fmt(item.price)}</div>
        </div>
        ${item.borda !== 'Sem borda' ? `<div class="ci-borda">🧀 Borda: ${item.borda}</div>` : ''}
        ${item.obs ? `<div class="ci-obs">💬 ${item.obs}</div>` : ''}
        <div class="ci-actions">
          <button class="ci-btn" onclick="toggleObs(${item.uid}, 'cart')">✏️ Obs</button>
          <button class="ci-btn remove" onclick="removeFromCart(${item.uid})">🗑 Remover</button>
        </div>
        <div class="obs-edit-area" id="obs-${item.uid}">
          <textarea class="obs-input" rows="2" placeholder="Ex: sem cebola, bem passada..." id="obs-txt-${item.uid}">${item.obs}</textarea>
          <button class="obs-save" onclick="saveObs(${item.uid}, 'cart')">Salvar</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleObs(uid, src) {
  const id = src === 'cart' ? `obs-${uid}` : `obs-co-${uid}`;
  document.getElementById(id)?.classList.toggle('open');
}

function saveObs(uid, src) {
  const txtId = src === 'cart' ? `obs-txt-${uid}` : `obs-co-txt-${uid}`;
  const val = document.getElementById(txtId)?.value || '';
  const item = cart.find(i => i.uid === uid);
  if (item) item.obs = val;
  renderCartItems();
  renderOrderSummary();
}

function updateTotals() {
  const total = cart.reduce((s, i) => s + i.price, 0);
  document.getElementById('cart-total').textContent = fmt(total);
  document.getElementById('checkout-total-val').textContent = fmt(total);
}

function openCart() {
  document.getElementById('cart-panel').classList.add('open');
  document.getElementById('cart-backdrop').classList.add('open');
}
function closeCart() {
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('cart-backdrop').classList.remove('open');
}
function goCheckout() { closeCart(); showSection('checkout'); }

// ============================================================
// CHECKOUT
// ============================================================
function selectDelivery(type) {
  deliveryType = type;
  document.getElementById('opt-retirada').classList.toggle('selected', type === 'retirada');
  document.getElementById('opt-entrega').classList.toggle('selected', type === 'entrega');
  document.getElementById('delivery-fields').style.display = type === 'entrega' ? 'block' : 'none';
  document.getElementById('retirada-info').style.display = type === 'retirada' ? 'block' : 'none';
}

function renderOrderSummary() {
  const el = document.getElementById('order-summary-list');
  if (!el) return;
  if (cart.length === 0) {
    el.innerHTML = '<p style="color:var(--text-muted);font-size:13px;text-align:center;padding:20px 0;">Nenhum item no carrinho</p>';
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="os-item">
      <img class="os-img" src="${item.img}" alt="${item.name}" loading="lazy"
        onerror="this.outerHTML='<div class=\\'os-img-fallback\\'>${item.emoji}</div>'" />
      <div class="os-info">
        <div class="os-name">${item.name}</div>
        <div class="os-detail">
          ${item.borda !== 'Sem borda' ? `Borda: ${item.borda}` : ''}
          ${item.obs ? ` • Obs: ${item.obs}` : ''}
        </div>
        <div class="os-actions">
          <button class="os-btn" onclick="toggleObs(${item.uid}, 'co')">✏️ Observação</button>
          <button class="os-btn rm" onclick="removeFromCart(${item.uid})">🗑 Remover</button>
        </div>
        <div class="obs-edit-area" id="obs-co-${item.uid}">
          <textarea class="obs-input" rows="2" placeholder="Ex: sem cebola..." id="obs-co-txt-${item.uid}">${item.obs}</textarea>
          <button class="obs-save" onclick="saveObs(${item.uid}, 'co')">Salvar</button>
        </div>
      </div>
      <div class="os-price">${fmt(item.price)}</div>
    </div>
  `).join('');
}

// ============================================================
// WHATSAPP
// ============================================================
function sendWhatsApp() {
  if (cart.length === 0) { alert('Seu carrinho está vazio!'); return; }
  if (deliveryType === 'entrega') {
    const nome = document.getElementById('cl-nome').value.trim();
    const tel = document.getElementById('cl-tel').value.trim();
    const end = document.getElementById('cl-end').value.trim();
    if (!nome || !tel || !end) { alert('Preencha nome, telefone e endereço para entrega.'); return; }
  }
  const lines = ['🍕 *PEDIDO – BRUGUNI II PIZZARIA*', ''];
  cart.forEach((item, i) => {
    lines.push(`${i + 1}. *${item.name}*`);
    if (item.borda !== 'Sem borda') lines.push(`   🧀 Borda: ${item.borda}`);
    if (item.obs) lines.push(`   💬 Obs: ${item.obs}`);
    lines.push(`   💰 Valor: ${fmt(item.price)}`);
    lines.push('');
  });
  const total = cart.reduce((s, i) => s + i.price, 0);
  lines.push(`💰 *TOTAL: ${fmt(total)}*`);
  lines.push('');
  if (deliveryType === 'entrega') {
    lines.push('🛵 *ENTREGA EM DOMICÍLIO*');
    lines.push(`👤 Nome: ${document.getElementById('cl-nome').value}`);
    lines.push(`📱 Telefone: ${document.getElementById('cl-tel').value}`);
    lines.push(`📍 Endereço: ${document.getElementById('cl-end').value}`);
  } else {
    lines.push('🏪 *RETIRADA NO LOCAL*');
    lines.push('📍 Rua Francisco Costabilli Paluri, 56 – Jardim Germânia');
  }
  const msg = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/5511983383025?text=${msg}`, '_blank');
}

// ============================================================
// NAVEGAÇÃO
// ============================================================
function showSection(section) {
  document.getElementById('hero-section').style.display = 'none';
  document.getElementById('stripe-section').style.display = 'none';
  document.getElementById('cardapio-section').style.display = 'none';
  const co = document.getElementById('checkout-page');
  co.style.display = 'none'; co.classList.remove('active');

  if (section === 'home') {
    document.getElementById('hero-section').style.display = '';
    document.getElementById('stripe-section').style.display = '';
    document.getElementById('cardapio-section').style.display = '';
  } else if (section === 'menu') {
    document.getElementById('cardapio-section').style.display = '';
  } else if (section === 'checkout') {
    co.style.display = 'block'; co.classList.add('active');
    renderOrderSummary(); updateTotals();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function fmt(v) { return 'R$ ' + v.toFixed(2).replace('.', ','); }

function showNotification(msg) {
  const n = document.getElementById('notification');
  n.textContent = msg; n.classList.add('show');
  setTimeout(() => n.classList.remove('show'), 2500);
}

function toggleMenu() { document.getElementById('main-nav').classList.toggle('mobile-open'); }

// INIT
renderMenu('grandes');
