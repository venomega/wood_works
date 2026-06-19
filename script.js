let products = [];

let cart = [];

function getProductSVG(product) {
  const c = product.color;
  const patterns = {
    bracket: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <path d="M60 10 L60 110" stroke="${c}" stroke-width="4" fill="none"/>
      <path d="M60 25 Q90 20 100 30 Q95 35 60 35" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2"/>
      <path d="M60 55 Q90 50 100 60 Q95 65 60 65" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2"/>
      <path d="M60 85 Q90 80 100 90 Q95 95 60 95" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2"/>
      <circle cx="60" cy="25" r="3" fill="${c}" fill-opacity="0.6"/>
      <circle cx="60" cy="55" r="3" fill="${c}" fill-opacity="0.6"/>
      <circle cx="60" cy="85" r="3" fill="${c}" fill-opacity="0.6"/>
      <path d="M55 15 Q58 20 55 25" stroke="${c}" stroke-width="0.8" fill="none" opacity="0.4"/>
      <path d="M50 18 Q53 22 50 28" stroke="${c}" stroke-width="0.8" fill="none" opacity="0.4"/>
    </svg>`,
    'bracket-small': `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <path d="M40 20 L40 100 L80 100 L80 20 Z" fill="${c}" fill-opacity="0.15" stroke="${c}" stroke-width="2" rx="4"/>
      <path d="M40 35 Q60 30 80 35" stroke="${c}" stroke-width="2" fill="none"/>
      <path d="M40 55 Q60 50 80 55" stroke="${c}" stroke-width="2" fill="none"/>
      <path d="M40 75 Q60 70 80 75" stroke="${c}" stroke-width="2" fill="none"/>
      <circle cx="60" cy="45" r="4" fill="${c}" fill-opacity="0.5"/>
      <circle cx="60" cy="65" r="4" fill="${c}" fill-opacity="0.5"/>
      <path d="M50 22 Q55 28 50 34" stroke="${c}" stroke-width="0.8" fill="none" opacity="0.3"/>
      <path d="M70 22 Q75 28 70 34" stroke="${c}" stroke-width="0.8" fill="none" opacity="0.3"/>
    </svg>`,
    accordion: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <path d="M20 20 L50 60 L20 100" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 60 L80 20" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M50 60 L80 100" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M80 20 L100 60" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M80 100 L100 60" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="20" cy="20" r="5" fill="${c}" fill-opacity="0.6"/>
      <circle cx="20" cy="100" r="5" fill="${c}" fill-opacity="0.6"/>
      <circle cx="50" cy="60" r="5" fill="${c}" fill-opacity="0.6"/>
      <circle cx="80" cy="20" r="5" fill="${c}" fill-opacity="0.6"/>
      <circle cx="80" cy="100" r="5" fill="${c}" fill-opacity="0.6"/>
      <circle cx="100" cy="60" r="5" fill="${c}" fill-opacity="0.6"/>
    </svg>`,
    trivet: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <circle cx="60" cy="60" r="50" fill="${c}" fill-opacity="0.15" stroke="${c}" stroke-width="2.5"/>
      <line x1="20" y1="40" x2="100" y2="40" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="60" x2="100" y2="60" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="80" x2="100" y2="80" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="30" cy="40" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="50" cy="40" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="70" cy="40" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="90" cy="40" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="30" cy="60" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="50" cy="60" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="70" cy="60" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="90" cy="60" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="30" cy="80" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="50" cy="80" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="70" cy="80" r="3" fill="${c}" fill-opacity="0.4"/>
      <circle cx="90" cy="80" r="3" fill="${c}" fill-opacity="0.4"/>
    </svg>`,
    hook: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <path d="M40 20 L40 70 Q40 90 60 90 Q80 90 80 70 L80 50" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="40" cy="20" r="4" fill="${c}" fill-opacity="0.6"/>
      <circle cx="80" cy="50" r="4" fill="${c}" fill-opacity="0.6"/>
      <path d="M35 25 Q38 30 35 35" stroke="${c}" stroke-width="0.8" fill="none" opacity="0.4"/>
      <path d="M75 25 Q78 30 75 35" stroke="${c}" stroke-width="0.8" fill="none" opacity="0.4"/>
      <rect x="35" y="15" width="10" height="8" rx="2" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="1"/>
    </svg>`,
    'bracket-set': `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" width="80" height="80">
      <rect x="10" y="10" width="45" height="45" rx="6" fill="${c}" fill-opacity="0.15" stroke="${c}" stroke-width="1.5"/>
      <rect x="65" y="10" width="45" height="45" rx="6" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="1.5"/>
      <rect x="10" y="65" width="45" height="45" rx="6" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="1.5"/>
      <rect x="65" y="65" width="45" height="45" rx="6" fill="${c}" fill-opacity="0.15" stroke="${c}" stroke-width="1.5"/>
      <path d="M20 25 Q32 20 45 25" stroke="${c}" stroke-width="1.5" fill="none"/>
      <path d="M75 25 Q87 20 100 25" stroke="${c}" stroke-width="1.5" fill="none"/>
      <path d="M20 80 Q32 75 45 80" stroke="${c}" stroke-width="1.5" fill="none"/>
      <path d="M75 80 Q87 75 100 80" stroke="${c}" stroke-width="1.5" fill="none"/>
      <circle cx="32" cy="32" r="3" fill="${c}" fill-opacity="0.5"/>
      <circle cx="87" cy="32" r="3" fill="${c}" fill-opacity="0.5"/>
      <circle cx="32" cy="87" r="3" fill="${c}" fill-opacity="0.5"/>
      <circle cx="87" cy="87" r="3" fill="${c}" fill-opacity="0.5"/>
    </svg>`
  };
  return patterns[product.pattern] || patterns.bracket;
}

function fmt(n) {
  return CONFIG.currency.symbol + n.toLocaleString(CONFIG.currency.locale);
}

function getProductImage(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name}" loading="lazy">`;
  }
  return getProductSVG(product);
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img">
        ${p.badge ? `<span class="badge ${p.badgeType}">${p.badge}</span>` : ''}
        ${getProductImage(p)}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="product-footer">
          <div class="price"><span>${CONFIG.currency.code}</span>${fmt(p.price)}</div>
          <button class="add-btn" onclick="addToCart(${p.id})" title="Agregar al carrito">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function saveCart() {
  const data = cart.map(i => ({ id: i.id, qty: i.qty }));
  localStorage.setItem('woodworks_cart', JSON.stringify(data));
}

function loadCart() {
  try {
    const raw = localStorage.getItem('woodworks_cart');
    if (!raw) return;
    const data = JSON.parse(raw);
    cart = data.map(d => {
      const p = products.find(pr => pr.id === d.id);
      return p ? { ...p, qty: d.qty } : null;
    }).filter(Boolean);
  } catch (e) {
    cart = [];
  }
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`✓ ${product.name} agregado`);
  bumpCount();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); }
}

function getTotal() {
  return cart.reduce((s, i) => s + i.price * i.qty, 0);
}

function getTotalItems() {
  return cart.reduce((s, i) => s + i.qty, 0);
}

function updateCartUI() {
  const count = getTotalItems();
  document.getElementById('cartCount').textContent = count;
  document.getElementById('itemCount').textContent = count;

  const total = getTotal();
  document.getElementById('subtotalAmt').textContent = fmt(total);
  document.getElementById('totalAmt').textContent = fmt(total);

  const container = document.getElementById('drawerItems');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#8B7355" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <p>Tu carrito está vacío</p>
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${getProductImage(item)}</div>
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${fmt(item.price)}</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join('');
  }

  updateWhatsAppLink();
}

function getWhatsAppMessage() {
  let msg = `¡Hola! Quiero hacer un pedido de *${CONFIG.store.name}* 🪵\n\n`;
  msg += '*📋 Mi pedido:*\n';
  cart.forEach(item => {
    msg += `• ${item.name} x${item.qty} — ${fmt(item.price * item.qty)}\n`;
  });
  msg += `\n*💰 Total: ${fmt(getTotal())} ${CONFIG.currency.code}*\n`;
  msg += '\n¿Podría confirmarme disponibilidad y forma de pago? ¡Gracias!';
  return msg;
}

function updateWhatsAppLink() {
  const btn = document.getElementById('waBtn');
  if (cart.length === 0) {
    btn.href = '#';
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0.5';
    return;
  }

  btn.style.pointerEvents = 'auto';
  btn.style.opacity = '1';

  const msg = getWhatsAppMessage();
  const encoded = encodeURIComponent(msg);
  btn.href = `https://wa.me/${CONFIG.whatsapp.number}?text=${encoded}`;
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── PHONE NUMBER NATIVE ──
let _devicePhone = '';
let _phoneReady = false;

async function initPhonePermission() {
  try {
    console.log('PhonePlugin initPhonePermission');
    const hasCap = !!(window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.PhoneNumber);
    console.log('PhonePlugin PhoneNumber available:', hasCap);
    if (hasCap) {
      const result = await window.Capacitor.Plugins.PhoneNumber.getPhoneNumber();
      console.log('PhonePlugin result:', result);
      _devicePhone = result.phoneNumber || '';
    }
  } catch (e) {
    console.warn('Phone plugin error:', e);
  }
  _phoneReady = true;
  showPhone();
}

function showPhone() {
  const el = document.getElementById('phoneDisplay');
  if (!el) return;
  if (_devicePhone) {
    el.textContent = '📱 ' + _devicePhone;
    el.style.display = '';
  } else {
    el.style.display = 'none';
  }
}

async function sendWhatsApp(event) {
  event.preventDefault();
  if (cart.length === 0) return;

  let phone = _devicePhone;
  if (!phone && window.Capacitor?.Plugins?.PhoneNumber) {
    try {
      const r = await window.Capacitor.Plugins.PhoneNumber.getPhoneNumber();
      phone = r.phoneNumber || '';
      _devicePhone = phone;
    } catch (_) {}
  }
  _phoneReady = true;
  showPhone();

  const btn = document.getElementById('waBtn');
  const msg = getWhatsAppMessage();

  const payload = { message: msg, userAgent: navigator.userAgent };
  if (phone) payload.phone = phone;

  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), 3000);
  fetch('https://api.ipify.org?format=json', { signal: ctrl.signal })
    .then(r => r.json())
    .then(d => { payload.ip = d.ip; })
    .catch(() => {})
    .finally(() => {
      clearTimeout(tid);
      fetch('https://enviaplatica.com.co:8444/woodworks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {});
    });

  localStorage.removeItem('woodworks_cart');
  window.open(btn.href, '_blank');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

function bumpCount() {
  const el = document.getElementById('cartCount');
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

function scrollToProducts() {
  document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
}

const FALLBACK_PRODUCTS = [
  {id:1,name:'Cortineros para Puertas y Ventanas',desc:'Soportes de madera maciza para cortinas, diseño hoja decorativa. Disponible en varios tonos de madera. Par de piezas.',price:500,badge:'Popular',badgeType:'hot',color:'#8B6914',pattern:'bracket'},
  {id:2,name:'Cortineros para Closets',desc:'Soportes compactos de madera para cortinas de closet. Acabado natural y barnizado. Par de piezas.',price:500,color:'#A0522D',pattern:'bracket-small'},
  {id:3,name:'Acordeón Extensible de Madera',desc:'Rack extensible de madera con clavijas para colgar ropa, toallas o accesorios. Diseño plegable tipo acordeón.',price:500,badge:'Nuevo',badgeType:'',color:'#6B4226',pattern:'accordion'},
  {id:4,name:'Trivet para Ollas Calientes',desc:'Base redonda de madera para proteger superficies de ollas y sartenes calientes. Trenzado de tiras de madera con cuerda.',price:350,color:'#B8860B',pattern:'trivet'},
  {id:5,name:'Cortineros Decorativos Diamante',desc:'Soportes de madera con diseño geométrico diamante. Varias tonalidades de madera natural y barnizada. Par de piezas.',price:500,color:'#CD853F',pattern:'bracket'},
  {id:6,name:'Ganchos de Madera Multiusos',desc:'Ganchos artesanales de madera para colgar cortinas, ropa o accesorios. Diseño simple y funcional. Par de piezas.',price:500,color:'#8B4513',pattern:'hook'},
  {id:7,name:'Set de Cortineros Mixtos',desc:'Juego de cortineros de madera en diferentes estilos y tonos. Ideal para decorar varias ventanas o puertas. Incluye 4 pares.',price:1800,badge:'Oferta',badgeType:'hot',color:'#A0522D',pattern:'bracket-set'},
  {id:8,name:'Cortineros Estilo Patilla',desc:'Soportes de madera con diseño de alas laterales. Acabado barnizado en tonos oscuro y claro. Par de piezas.',price:500,color:'#654321',pattern:'bracket'},
];

async function loadProducts() {
  try {
    const manifest = await fetch('productos/lista.json').then(r => r.json());
    products = await Promise.all(manifest.map(async file => {
      const text = await fetch('productos/' + file).then(r => r.text());
      return jsyaml.load(text);
    }));
  } catch (e) {
    console.warn('Fallback a datos embebidos (fetch no disponible con file://)');
    products = FALLBACK_PRODUCTS;
  }
}

(async () => {
  await loadProducts();
  loadCart();
  CONFIG.applyTheme();
  renderProducts();
  updateCartUI();
  initPhonePermission();
})();
