const CATEGORY_IMAGES = {
  'Vegetables': 'assets/prod-tomatoes-greens.jpg',
  'Fruits': 'assets/prod-citrus-mangoes-berries.jpg',
  'Chicken & Poultry': 'assets/prod-chicken.jpg',
  'Beef & Meat': 'assets/prod-beef.jpg',
  'Pork & Meat': 'assets/prod-pork.jpg',
  'Dairy & Eggs': 'assets/prod-eggs.jpg',
  'Grains & Honey': 'assets/prod-honey-grains.jpg'
};

const PHOTO_PRESETS = {
  'tomatoes-greens': 'assets/prod-tomatoes-greens.jpg',
  'carrots-peppers': 'assets/prod-carrots-peppers.jpg',
  'onions-potatoes': 'assets/prod-onions-potatoes.jpg',
  'citrus-mangoes': 'assets/prod-citrus-mangoes-berries.jpg',
  'bananas-papayas': 'assets/prod-bananas-papayas.jpg',
  'apples': 'assets/prod-apples.jpg',
  'chicken-cuts': 'assets/prod-chicken.jpg',
  'beef-cuts': 'assets/prod-beef.jpg',
  'pork-cuts': 'assets/prod-pork.jpg',
  'eggs': 'assets/prod-eggs.jpg',
  'honey-grains': 'assets/prod-honey-grains.jpg'
};

// Nicaragua market reference prices in Cordobas (C$)
const INITIAL_PRODUCE = [
  {
    id: 'prod-1',
    name: 'Tomates Criollos & Hortalizas',
    category: 'Vegetables',
    farm: 'Finca Las Brisas',
    origin: 'Matagalpa Highland Plot',
    price: 40.00,
    unit: 'libra',
    stock: 48,
    harvestDate: '2026-12-17',
    badge: 'Harvested Today',
    image: 'assets/prod-tomatoes-greens.jpg'
  },
  {
    id: 'prod-2',
    name: 'Zanahorias & Chiltomas Frescas',
    category: 'Vegetables',
    farm: 'Huerta San Pedro',
    origin: 'Esteli Valley North',
    price: 49.50,
    unit: 'libra',
    stock: 65,
    harvestDate: '2026-12-17',
    badge: 'Harvested Today',
    image: 'assets/prod-carrots-peppers.jpg'
  },
  {
    id: 'prod-3',
    name: 'Cebolla Amarilla & Papa Nacional',
    category: 'Vegetables',
    farm: 'Cooperativa El Trapiche',
    origin: 'Jinotega Norte',
    price: 33.27,
    unit: 'libra',
    stock: 80,
    harvestDate: '2026-12-17',
    badge: 'Canasta Basica',
    image: 'assets/prod-onions-potatoes.jpg'
  },
  {
    id: 'prod-4',
    name: 'Naranjas, Mangos & Citricos',
    category: 'Fruits',
    farm: 'Quinta El Sol',
    origin: 'Masaya Fruit Belt',
    price: 20.37,
    unit: 'libra',
    stock: 44,
    harvestDate: '2026-12-17',
    badge: 'Peak Ripeness',
    image: 'assets/prod-citrus-mangoes-berries.jpg'
  },
  {
    id: 'prod-5',
    name: 'Platanos, Bananos & Papayas',
    category: 'Fruits',
    farm: 'Finca La Esperanza',
    origin: 'Rivas Pacific Basin',
    price: 11.00,
    unit: 'libra',
    stock: 72,
    harvestDate: '2026-12-17',
    badge: 'Fresh Cut',
    image: 'assets/prod-bananas-papayas.jpg'
  },
  {
    id: 'prod-6',
    name: 'Manzanas Rojas & Verdes',
    category: 'Fruits',
    farm: 'Lomas de Jinotega',
    origin: 'Jinotega Cloud Ridge',
    price: 48.00,
    unit: 'libra',
    stock: 35,
    harvestDate: '2026-12-16',
    badge: 'Cold-Cured',
    image: 'assets/prod-apples.jpg'
  },
  {
    id: 'prod-7',
    name: 'Pollo Entero & Pierna con Muslo',
    category: 'Chicken & Poultry',
    farm: 'Avicola San Martin',
    origin: 'Tipitapa Poultry Corridor',
    price: 47.00,
    unit: 'libra',
    stock: 55,
    harvestDate: '2026-12-17',
    badge: 'Fresh Poultry',
    image: 'assets/prod-chicken.jpg'
  },
  {
    id: 'prod-8',
    name: 'Pechuga de Pollo Fresca',
    category: 'Chicken & Poultry',
    farm: 'Granja La Paz',
    origin: 'Masaya Valley',
    price: 75.80,
    unit: 'libra',
    stock: 38,
    harvestDate: '2026-12-17',
    badge: 'Lean Cut',
    image: 'assets/prod-chicken.jpg'
  },
  {
    id: 'prod-9',
    name: 'Posta de Res & Cortes de Carne',
    category: 'Beef & Meat',
    farm: 'Hacienda El Roble',
    origin: 'Chontales Pasture Ranch',
    price: 151.40,
    unit: 'libra',
    stock: 30,
    harvestDate: '2026-12-17',
    badge: 'Pasture Beef',
    image: 'assets/prod-beef.jpg'
  },
  {
    id: 'prod-10',
    name: 'Posta de Cerdo & Chuleta Fresca',
    category: 'Pork & Meat',
    farm: 'Finca Santa Rosa',
    origin: 'Boaco Livestock Hub',
    price: 68.00,
    unit: 'libra',
    stock: 34,
    harvestDate: '2026-12-17',
    badge: 'Cold-Chilled',
    image: 'assets/prod-pork.jpg'
  },
  {
    id: 'prod-11',
    name: 'Huevos Grandes de Campo',
    category: 'Dairy & Eggs',
    farm: 'Corral Verde',
    origin: 'Granada Pasture Coop',
    price: 185.33,
    unit: 'cajilla (30)',
    stock: 26,
    harvestDate: '2026-12-17',
    badge: 'Cajilla Fresca',
    image: 'assets/prod-eggs.jpg'
  },
  {
    id: 'prod-12',
    name: 'Frijoles Rojos, Arroz & Miel',
    category: 'Grains & Honey',
    farm: 'Apiario & Granero Don Luis',
    origin: 'Boaco Savanna Hub',
    price: 31.27,
    unit: 'libra',
    stock: 60,
    harvestDate: '2026-12-16',
    badge: 'Cosecha Nacional',
    image: 'assets/prod-honey-grains.jpg'
  }
];

const INITIAL_SHIPMENTS = [
  {
    id: 'SHP-101',
    farm: 'Avicola San Martin',
    product: 'Pollo Entero & Pierna con Muslo',
    category: 'Chicken & Poultry',
    unitPrice: 47.00,
    quantity: 55,
    unit: 'libra',
    method: 'Cold-Chain Truck',
    origin: 'Tipitapa Poultry Corridor',
    harvestDate: '2026-12-17',
    status: 'In Transit'
  },
  {
    id: 'SHP-102',
    farm: 'Hacienda El Roble',
    product: 'Posta de Res & Cortes de Carne',
    category: 'Beef & Meat',
    unitPrice: 151.40,
    quantity: 30,
    unit: 'libra',
    method: 'Cold-Chain Truck',
    origin: 'Chontales Pasture Ranch',
    harvestDate: '2026-12-17',
    status: 'Scheduled'
  },
  {
    id: 'SHP-103',
    farm: 'Finca Santa Rosa',
    product: 'Posta de Cerdo & Chuleta Fresca',
    category: 'Pork & Meat',
    unitPrice: 68.00,
    quantity: 34,
    unit: 'libra',
    method: 'Regional Hub Drop-Off',
    origin: 'Boaco Livestock Hub',
    harvestDate: '2026-12-17',
    status: 'Delivered'
  }
];

const STATUS_ORDER = ['Scheduled', 'In Transit', 'Delivered'];

const state = {
  authenticated: false,
  accessRole: 'user', // 'user' | 'admin'
  userName: '',
  activeTab: 'buyer', // 'buyer' | 'farmer'
  category: 'All',
  search: '',
  sort: 'featured',
  produce: INITIAL_PRODUCE.map(item => ({ ...item })),
  shipments: INITIAL_SHIPMENTS.map(item => ({ ...item })),
  cart: [],
  orders: [],
  drawerOpen: false
};

let toastTimeout = null;

function formatCordobas(amount) {
  const safe = Number.isFinite(amount) ? amount : 0;
  return 'C$' + safe.toFixed(2);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const banner = document.getElementById('toast-banner');
  const textEl = document.getElementById('toast-message');
  if (!banner || !textEl) return;
  textEl.textContent = message;
  banner.classList.remove('hidden');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    banner.classList.add('hidden');
  }, 2800);
}

function selectLoginRole(role) {
  state.accessRole = role === 'admin' ? 'admin' : 'user';
  const userCard = document.getElementById('role-card-user');
  const adminCard = document.getElementById('role-card-admin');
  const emailInput = document.getElementById('login-email');
  const passInput = document.getElementById('login-password');
  const labelEl = document.getElementById('login-submit-label');

  if (state.accessRole === 'admin') {
    adminCard.className = 'p-4 rounded-2xl border-2 border-[#C86D2D] bg-[#FDF2EA]/60 text-left transition space-y-1.5';
    userCard.className = 'p-4 rounded-2xl border-2 border-[#E5E0D5] bg-white hover:border-[#245B3B]/40 text-left transition space-y-1.5';
    if (!emailInput.value.trim()) emailInput.value = 'admin@agroterra.ni';
    if (!passInput.value.trim()) passInput.value = 'admin2026';
    labelEl.textContent = 'Continue as Admin';
  } else {
    userCard.className = 'p-4 rounded-2xl border-2 border-[#245B3B] bg-[#245B3B]/5 text-left transition space-y-1.5';
    adminCard.className = 'p-4 rounded-2xl border-2 border-[#E5E0D5] bg-white hover:border-[#C86D2D]/40 text-left transition space-y-1.5';
    if (!emailInput.value.trim()) emailInput.value = 'comprador@agroterra.ni';
    if (!passInput.value.trim()) passInput.value = 'user2026';
    labelEl.textContent = 'Continue as User';
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function completeLogin(role, identityText) {
  const errEl = document.getElementById('login-error-msg');
  const cleanId = (identityText || '').trim();
  if (!cleanId) {
    errEl.textContent = 'Please enter an account email or name to sign in.';
    errEl.classList.remove('hidden');
    return;
  }

  errEl.classList.add('hidden');
  state.authenticated = true;
  state.accessRole = role === 'admin' ? 'admin' : 'user';
  state.userName = cleanId;
  state.activeTab = state.accessRole === 'admin' ? 'farmer' : 'buyer';
  state.drawerOpen = false;
  showToast('Signed in with ' + (state.accessRole === 'admin' ? 'Admin Access' : 'User Access'));
  render();
}

function logoutSession() {
  state.authenticated = false;
  state.drawerOpen = false;
  render();
}

function resolveShipmentImage(presetKey, category) {
  if (presetKey && presetKey !== 'auto' && PHOTO_PRESETS[presetKey]) {
    return PHOTO_PRESETS[presetKey];
  }
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES['Vegetables'];
}

function updateShipmentPhotoPreview() {
  const presetEl = document.getElementById('product-photo-preset');
  const catEl = document.getElementById('product-category');
  const previewEl = document.getElementById('shipment-photo-preview');
  if (!presetEl || !catEl || !previewEl) return;
  previewEl.src = resolveShipmentImage(presetEl.value, catEl.value);
}

function getFilteredProduce() {
  const q = state.search.trim().toLowerCase();
  let list = state.produce.filter(item => {
    const matchesCat = state.category === 'All' || item.category === state.category;
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.farm.toLowerCase().includes(q) ||
      item.origin.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'stock-desc') {
    list = [...list].sort((a, b) => b.stock - a.stock);
  }
  return list;
}

function getCartCount() {
  return state.cart.reduce((sum, entry) => sum + entry.quantity, 0);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, entry) => {
    const prod = state.produce.find(p => p.id === entry.productId);
    return sum + (prod ? prod.price * entry.quantity : 0);
  }, 0);
}

function addToCart(productId) {
  const prod = state.produce.find(p => p.id === productId);
  if (!prod || prod.stock <= 0) return;

  const existing = state.cart.find(c => c.productId === productId);
  const currentQty = existing ? existing.quantity : 0;
  if (currentQty >= prod.stock) {
    showToast('Maximum available stock reached for ' + prod.name);
    return;
  }

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ productId, quantity: 1 });
  }
  showToast('Added ' + prod.name + ' to basket');
  render();
}

function updateCartQty(productId, delta) {
  const prod = state.produce.find(p => p.id === productId);
  const idx = state.cart.findIndex(c => c.productId === productId);
  if (idx === -1) return;

  const nextQty = state.cart[idx].quantity + delta;
  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else if (prod && nextQty > prod.stock) {
    showToast('Only ' + prod.stock + ' ' + prod.unit + ' available');
    return;
  } else {
    state.cart[idx].quantity = nextQty;
  }
  render();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(c => c.productId !== productId);
  render();
}

function checkoutBasket() {
  if (state.cart.length === 0) return;

  const orderItems = [];
  let total = 0;

  for (const entry of state.cart) {
    const prod = state.produce.find(p => p.id === entry.productId);
    if (!prod) continue;
    const buyQty = Math.min(entry.quantity, prod.stock);
    if (buyQty <= 0) continue;
    prod.stock -= buyQty;
    const lineTotal = prod.price * buyQty;
    total += lineTotal;
    orderItems.push({
      name: prod.name,
      farm: prod.farm,
      quantity: buyQty,
      unit: prod.unit,
      lineTotal
    });
  }

  if (orderItems.length > 0) {
    const newOrder = {
      id: 'ORD-' + String(Math.floor(1000 + Math.random() * 9000)),
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: orderItems,
      total
    };
    state.orders.unshift(newOrder);
    state.cart = [];
    showToast('Order ' + newOrder.id + ' confirmed (' + formatCordobas(total) + ')');
  }
  render();
}

function advanceShipmentStatus(shipmentId) {
  if (state.accessRole !== 'admin') {
    showToast('Admin access required to update shipments');
    return;
  }
  const shp = state.shipments.find(s => s.id === shipmentId);
  if (!shp) return;
  const idx = STATUS_ORDER.indexOf(shp.status);
  if (idx >= 0 && idx < STATUS_ORDER.length - 1) {
    shp.status = STATUS_ORDER[idx + 1];
    showToast(shp.id + ' updated to ' + shp.status);
    render();
  }
}

function handleShipmentSubmit(event) {
  event.preventDefault();
  if (state.accessRole !== 'admin') {
    showToast('Sign in with Admin Access to submit shipments');
    return;
  }

  const errorEl = document.getElementById('form-error-msg');
  const farmInput = document.getElementById('farm-name');
  const nameInput = document.getElementById('product-name');
  const catInput = document.getElementById('product-category');
  const priceInput = document.getElementById('product-price');
  const unitInput = document.getElementById('product-unit');
  const qtyInput = document.getElementById('product-quantity');
  const dateInput = document.getElementById('harvest-date');
  const methodInput = document.getElementById('delivery-method');
  const originInput = document.getElementById('origin-zone');
  const presetInput = document.getElementById('product-photo-preset');

  const farm = farmInput.value.trim();
  const name = nameInput.value.trim();
  const category = catInput.value;
  const price = parseFloat(priceInput.value);
  const unit = unitInput.value.trim() || 'libra';
  const quantity = parseInt(qtyInput.value, 10);
  const harvestDate = dateInput.value || '2026-12-17';
  const method = methodInput.value;
  const origin = originInput.value.trim();
  const presetVal = presetInput ? presetInput.value : 'auto';

  if (!farm || !name || !origin || !Number.isFinite(price) || price <= 0 || !Number.isFinite(quantity) || quantity < 1) {
    errorEl.textContent = 'Please complete all required fields with a valid Cordoba price and quantity.';
    errorEl.classList.remove('hidden');
    return;
  }

  errorEl.classList.add('hidden');

  const shipmentId = 'SHP-' + String(Math.floor(200 + Math.random() * 799));
  const image = resolveShipmentImage(presetVal, category);

  state.shipments.unshift({
    id: shipmentId,
    farm,
    product: name,
    category,
    unitPrice: price,
    quantity,
    unit,
    method,
    origin,
    harvestDate,
    status: 'Scheduled'
  });

  state.produce.unshift({
    id: 'prod-' + Date.now(),
    name,
    category,
    farm,
    origin,
    price,
    unit,
    stock: quantity,
    harvestDate,
    badge: 'New Shipment',
    image
  });

  event.target.reset();
  dateInput.value = '2026-12-17';
  updateShipmentPhotoPreview();
  showToast('Shipment ' + shipmentId + ' published to catalog');
  render();
}

function setTab(tabName) {
  state.activeTab = tabName;
  render();
}

function setDrawerOpen(open) {
  state.drawerOpen = open;
  renderDrawer();
}

function renderAuthGate() {
  const loginScreen = document.getElementById('login-screen');
  const appShell = document.getElementById('app-shell');

  loginScreen.classList.toggle('hidden', state.authenticated);
  appShell.classList.toggle('hidden', !state.authenticated);

  if (!state.authenticated) {
    selectLoginRole(state.accessRole);
  }
}

function renderTabs() {
  const buyerTab = document.getElementById('tab-buyer');
  const farmerTab = document.getElementById('tab-farmer');
  const buyerView = document.getElementById('buyer-view');
  const farmerView = document.getElementById('farmer-view');
  const roleBadge = document.getElementById('session-role-badge');
  const lockBanner = document.getElementById('admin-lock-banner');
  const adminPanel = document.getElementById('admin-dispatch-panel');

  const isAdmin = state.accessRole === 'admin';
  roleBadge.textContent = (isAdmin ? 'Admin Access' : 'User Access') + (state.userName ? ' • ' + state.userName : '');

  const isBuyer = state.activeTab === 'buyer';
  buyerView.classList.toggle('hidden', !isBuyer);
  farmerView.classList.toggle('hidden', isBuyer);

  lockBanner.classList.toggle('hidden', isAdmin);
  adminPanel.classList.toggle('hidden', !isAdmin);

  buyerTab.className = isBuyer
    ? 'px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap bg-white text-[#245B3B] shadow-xs'
    : 'px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap text-[#4D6255] hover:text-[#1A2E22]';

  farmerTab.className = !isBuyer
    ? 'px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap bg-white text-[#245B3B] shadow-xs'
    : 'px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap text-[#4D6255] hover:text-[#1A2E22]';

  const triggerIcon = document.getElementById('drawer-trigger-icon');
  const triggerLabel = document.getElementById('drawer-trigger-label');
  const badge = document.getElementById('drawer-badge');

  if (isBuyer) {
    triggerIcon.setAttribute('data-lucide', 'shopping-bag');
    triggerLabel.textContent = 'Basket';
    badge.textContent = String(getCartCount());
  } else {
    triggerIcon.setAttribute('data-lucide', 'truck');
    triggerLabel.textContent = 'Shipments';
    badge.textContent = String(state.shipments.length);
  }
}

function renderCatalog() {
  const buttons = document.querySelectorAll('.cat-btn');
  buttons.forEach(btn => {
    const active = btn.getAttribute('data-category') === state.category;
    btn.className = active
      ? 'cat-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap bg-[#245B3B] text-white shadow-xs'
      : 'cat-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap bg-[#F2EFE9] text-[#4D6255] hover:bg-[#E7E2D8] hover:text-[#1A2E22]';
  });

  const items = getFilteredProduce();
  const grid = document.getElementById('produce-grid');
  const emptyState = document.getElementById('empty-catalog-state');
  const summaryEl = document.getElementById('results-summary');
  const resetBtn = document.getElementById('reset-filters-btn');

  const hasActiveFilter = state.category !== 'All' || state.search.trim() !== '' || state.sort !== 'featured';
  resetBtn.classList.toggle('hidden', !hasActiveFilter);
  summaryEl.textContent = 'Showing ' + items.length + ' of ' + state.produce.length + ' farm products (Nicaragua C$)';

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  grid.innerHTML = items
    .map(item => {
      const inCart = state.cart.find(c => c.productId === item.id);
      const cartQty = inCart ? inCart.quantity : 0;
      const outOfStock = item.stock <= 0;

      return `
        <article class="bg-white rounded-2xl border border-[#E5E0D5] overflow-hidden shadow-xs hover:shadow-md transition flex flex-col">
          <div class="relative aspect-[4/3] bg-[#F2EFE9] overflow-hidden">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.name)}"
              class="w-full h-full object-cover max-w-full"
            />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#1A2E22] shadow-xs">
              ${escapeHtml(item.badge)}
            </span>
            <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#1A2E22]/85 text-white">
              ${escapeHtml(item.category)}
            </span>
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div class="space-y-1.5">
              <div class="flex items-start justify-between gap-2">
                <h3 class="text-base font-bold text-[#1A2E22] leading-snug">${escapeHtml(item.name)}</h3>
                <span class="text-base font-bold text-[#245B3B] tabular-nums shrink-0">${formatCordobas(item.price)}<span class="text-xs font-medium text-[#4D6255]">/${escapeHtml(item.unit)}</span></span>
              </div>
              <p class="text-xs font-medium text-[#4D6255] flex items-center gap-1">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#C86D2D] shrink-0"></i>
                <span>${escapeHtml(item.farm)} &bull; ${escapeHtml(item.origin)}</span>
              </p>
              <p class="text-xs text-[#4D6255] tabular-nums">
                Harvested ${escapeHtml(item.harvestDate)} &bull; <strong class="text-[#1A2E22]">${item.stock}</strong> ${escapeHtml(item.unit)} available
              </p>
            </div>

            <div class="pt-2 border-t border-[#E5E0D5]/70 flex items-center justify-between gap-2">
              ${
                outOfStock
                  ? `<span class="w-full text-center py-2 px-3 rounded-xl bg-[#F2EFE9] text-[#4D6255] text-xs font-semibold">Sold Out</span>`
                  : cartQty > 0
                  ? `
                    <div class="flex items-center gap-2">
                      <button data-cart-dec="${escapeHtml(item.id)}" type="button" aria-label="Decrease quantity" class="w-8 h-8 rounded-lg border border-[#E5E0D5] bg-[#FBF9F5] hover:bg-[#F2EFE9] flex items-center justify-center font-bold text-[#1A2E22]">-</button>
                      <span class="text-sm font-bold text-[#1A2E22] tabular-nums min-w-[1.5rem] text-center">${cartQty}</span>
                      <button data-cart-inc="${escapeHtml(item.id)}" type="button" aria-label="Increase quantity" class="w-8 h-8 rounded-lg border border-[#E5E0D5] bg-[#FBF9F5] hover:bg-[#F2EFE9] flex items-center justify-center font-bold text-[#1A2E22]">+</button>
                    </div>
                    <button data-open-basket="true" type="button" class="px-3.5 py-2 rounded-xl bg-[#FDF2EA] hover:bg-[#F9E4D4] text-[#C86D2D] text-xs font-bold transition">
                      In Basket
                    </button>
                  `
                  : `
                    <button data-add-id="${escapeHtml(item.id)}" type="button" class="w-full py-2.5 px-4 rounded-xl bg-[#245B3B] hover:bg-[#1B472D] text-white text-xs sm:text-sm font-semibold transition inline-flex items-center justify-center gap-1.5">
                      <i data-lucide="plus" class="w-4 h-4"></i>
                      <span>Add to Basket</span>
                    </button>
                  `
              }
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderFarmerSection() {
  const totalUnits = state.shipments.reduce((sum, s) => sum + s.quantity, 0);
  const totalPayout = state.shipments.reduce((sum, s) => sum + s.unitPrice * s.quantity, 0);

  document.getElementById('farmer-queue-count').textContent = String(state.shipments.length);
  document.getElementById('kpi-listings-count').textContent = String(state.produce.length);
  document.getElementById('kpi-dispatch-units').textContent = totalUnits + ' units';
  document.getElementById('kpi-payout-value').textContent = formatCordobas(totalPayout);

  const tbody = document.getElementById('shipments-tbody');
  if (state.shipments.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="py-6 text-center text-[#4D6255]">No shipments logged yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = state.shipments
    .map(shp => {
      const isDelivered = shp.status === 'Delivered';
      const statusBadge =
        shp.status === 'Delivered'
          ? 'bg-[#245B3B]/12 text-[#245B3B]'
          : shp.status === 'In Transit'
          ? 'bg-[#FDF2EA] text-[#C86D2D]'
          : 'bg-[#F2EFE9] text-[#4D6255]';

      return `
        <tr class="hover:bg-[#FBF9F5]">
          <td class="py-3 pr-3">
            <div class="font-bold text-[#1A2E22]">${escapeHtml(shp.product)}</div>
            <div class="text-xs text-[#4D6255]">${escapeHtml(shp.id)} &bull; ${escapeHtml(shp.farm)} (${escapeHtml(shp.origin)})</div>
          </td>
          <td class="py-3 px-2 font-semibold text-[#1A2E22] tabular-nums whitespace-nowrap">
            ${shp.quantity} ${escapeHtml(shp.unit)}
          </td>
          <td class="py-3 px-2 text-xs text-[#4D6255] whitespace-nowrap">
            ${escapeHtml(shp.method)}
          </td>
          <td class="py-3 px-2 whitespace-nowrap">
            <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadge}">${escapeHtml(shp.status)}</span>
          </td>
          <td class="py-3 pl-2 text-right whitespace-nowrap">
            ${
              isDelivered
                ? `<span class="text-xs font-semibold text-[#245B3B]">Completed</span>`
                : `<button data-advance-id="${escapeHtml(shp.id)}" type="button" class="px-2.5 py-1.5 rounded-lg bg-[#F2EFE9] hover:bg-[#245B3B] text-[#1A2E22] hover:text-white text-xs font-semibold transition">
                    Advance
                  </button>`
            }
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderDrawer() {
  const overlay = document.getElementById('drawer-overlay');
  const titleEl = document.getElementById('drawer-title');
  const iconEl = document.getElementById('drawer-header-icon');
  const bodyEl = document.getElementById('drawer-body');
  const footerEl = document.getElementById('drawer-footer');

  overlay.classList.toggle('hidden', !state.drawerOpen);
  if (!state.drawerOpen) return;

  if (state.activeTab === 'buyer') {
    titleEl.textContent = 'Your Produce Basket';
    iconEl.setAttribute('data-lucide', 'shopping-bag');

    if (state.cart.length === 0) {
      bodyEl.innerHTML = `
        <div class="text-center py-8 space-y-2">
          <div class="w-12 h-12 rounded-full bg-[#F2EFE9] text-[#4D6255] flex items-center justify-center mx-auto">
            <i data-lucide="shopping-basket" class="w-6 h-6"></i>
          </div>
          <p class="text-sm font-bold text-[#1A2E22]">Your basket is empty</p>
          <p class="text-xs text-[#4D6255]">Add vegetables, fruits, chicken, beef, pork, or farm staples from the catalog.</p>
        </div>
      `;
    } else {
      bodyEl.innerHTML = state.cart
        .map(entry => {
          const prod = state.produce.find(p => p.id === entry.productId);
          if (!prod) return '';
          return `
            <div class="p-3.5 rounded-xl border border-[#E5E0D5] bg-[#FBF9F5] flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="text-sm font-bold text-[#1A2E22] truncate">${escapeHtml(prod.name)}</p>
                <p class="text-xs text-[#4D6255] tabular-nums">${formatCordobas(prod.price)} / ${escapeHtml(prod.unit)} &bull; ${escapeHtml(prod.farm)}</p>
                <p class="text-xs font-bold text-[#245B3B] mt-1 tabular-nums">${formatCordobas(prod.price * entry.quantity)}</p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button data-drawer-dec="${escapeHtml(prod.id)}" type="button" class="w-7 h-7 rounded-lg border border-[#E5E0D5] bg-white font-bold text-xs">-</button>
                <span class="text-xs font-bold tabular-nums w-6 text-center">${entry.quantity}</span>
                <button data-drawer-inc="${escapeHtml(prod.id)}" type="button" class="w-7 h-7 rounded-lg border border-[#E5E0D5] bg-white font-bold text-xs">+</button>
                <button data-drawer-rm="${escapeHtml(prod.id)}" type="button" aria-label="Remove item" class="p-1.5 text-[#4D6255] hover:text-[#C86D2D]">
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (state.orders.length > 0) {
      bodyEl.innerHTML += `
        <div class="pt-4 border-t border-[#E5E0D5] space-y-2.5">
          <h3 class="text-xs font-bold uppercase tracking-wider text-[#4D6255]">Recent Confirmed Orders</h3>
          ${state.orders
            .map(
              ord => `
              <div class="p-3 rounded-xl border border-[#E5E0D5] bg-white text-xs space-y-1">
                <div class="flex items-center justify-between font-bold text-[#1A2E22]">
                  <span>${escapeHtml(ord.id)}</span>
                  <span class="text-[#245B3B] tabular-nums">${formatCordobas(ord.total)}</span>
                </div>
                <p class="text-[#4D6255]">${ord.items.length} item(s) &bull; Placed at ${escapeHtml(ord.placedAt)}</p>
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    const subtotal = getCartSubtotal();
    footerEl.innerHTML = `
      <div class="flex items-center justify-between text-sm">
        <span class="font-medium text-[#4D6255]">Basket Subtotal</span>
        <span class="text-lg font-bold text-[#1A2E22] tabular-nums">${formatCordobas(subtotal)}</span>
      </div>
      <button
        id="checkout-btn"
        type="button"
        ${state.cart.length === 0 ? 'disabled' : ''}
        class="w-full py-2.5 px-4 rounded-xl bg-[#245B3B] hover:bg-[#1B472D] disabled:opacity-40 disabled:pointer-events-none text-white text-sm font-semibold transition"
      >
        Confirm Farm Order
      </button>
    `;
  } else {
    titleEl.textContent = 'Admin Dispatch Summary';
    iconEl.setAttribute('data-lucide', 'truck');

    const counts = { Scheduled: 0, 'In Transit': 0, Delivered: 0 };
    state.shipments.forEach(s => {
      if (counts[s.status] !== undefined) counts[s.status] += 1;
    });

    bodyEl.innerHTML = `
      <div class="grid grid-cols-3 gap-2.5 text-center">
        <div class="p-3 rounded-xl bg-[#F2EFE9]">
          <p class="text-lg font-bold text-[#1A2E22] tabular-nums">${counts.Scheduled}</p>
          <p class="text-[11px] font-semibold text-[#4D6255]">Scheduled</p>
        </div>
        <div class="p-3 rounded-xl bg-[#FDF2EA]">
          <p class="text-lg font-bold text-[#C86D2D] tabular-nums">${counts['In Transit']}</p>
          <p class="text-[11px] font-semibold text-[#C86D2D]">In Transit</p>
        </div>
        <div class="p-3 rounded-xl bg-[#245B3B]/10">
          <p class="text-lg font-bold text-[#245B3B] tabular-nums">${counts.Delivered}</p>
          <p class="text-[11px] font-semibold text-[#245B3B]">Delivered</p>
        </div>
      </div>
      <div class="space-y-2.5">
        ${state.shipments
          .map(
            s => `
            <div class="p-3.5 rounded-xl border border-[#E5E0D5] bg-[#FBF9F5] space-y-1">
              <div class="flex items-center justify-between text-xs font-bold text-[#1A2E22]">
                <span>${escapeHtml(s.id)} &bull; ${escapeHtml(s.product)}</span>
                <span class="text-[#245B3B] tabular-nums">${s.quantity} ${escapeHtml(s.unit)}</span>
              </div>
              <p class="text-xs text-[#4D6255]">${escapeHtml(s.farm)} &rarr; ${escapeHtml(s.origin)} (${escapeHtml(s.method)})</p>
              <p class="text-[11px] font-semibold text-[#C86D2D]">Status: ${escapeHtml(s.status)}</p>
            </div>
          `
          )
          .join('')}
      </div>
    `;

    footerEl.innerHTML = `
      <p class="text-xs text-[#4D6255]">Submit new farm shipments directly from the Admin Dispatch form.</p>
    `;
  }

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function render() {
  renderAuthGate();
  if (state.authenticated) {
    renderTabs();
    renderCatalog();
    renderFarmerSection();
    renderDrawer();
  }
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function bindEvents() {
  document.getElementById('role-card-user').addEventListener('click', () => selectLoginRole('user'));
  document.getElementById('role-card-admin').addEventListener('click', () => selectLoginRole('admin'));

  document.getElementById('login-form').addEventListener('submit', event => {
    event.preventDefault();
    const idVal = document.getElementById('login-email').value;
    completeLogin(state.accessRole, idVal);
  });

  document.getElementById('quick-user-btn').addEventListener('click', () => {
    selectLoginRole('user');
    completeLogin('user', 'comprador@agroterra.ni');
  });

  document.getElementById('quick-admin-btn').addEventListener('click', () => {
    selectLoginRole('admin');
    completeLogin('admin', 'admin@agroterra.ni');
  });

  document.getElementById('logout-btn').addEventListener('click', logoutSession);

  document.getElementById('switch-to-admin-login-btn').addEventListener('click', () => {
    state.authenticated = false;
    state.accessRole = 'admin';
    document.getElementById('login-email').value = 'admin@agroterra.ni';
    document.getElementById('login-password').value = 'admin2026';
    render();
  });

  document.getElementById('tab-buyer').addEventListener('click', () => setTab('buyer'));
  document.getElementById('tab-farmer').addEventListener('click', () => setTab('farmer'));
  document.getElementById('hero-switch-farmer-btn').addEventListener('click', () => setTab('farmer'));
  document.getElementById('hero-browse-btn').addEventListener('click', () => {
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('open-drawer-btn').addEventListener('click', () => setDrawerOpen(true));
  document.getElementById('close-drawer-btn').addEventListener('click', () => setDrawerOpen(false));
  document.getElementById('drawer-backdrop').addEventListener('click', () => setDrawerOpen(false));
  document.getElementById('farmer-view-shipments-btn').addEventListener('click', () => setDrawerOpen(true));

  document.getElementById('category-filters').addEventListener('click', event => {
    const btn = event.target.closest('.cat-btn');
    if (!btn) return;
    state.category = btn.getAttribute('data-category') || 'All';
    render();
  });

  document.getElementById('search-input').addEventListener('input', event => {
    state.search = event.target.value || '';
    renderCatalog();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  });

  document.getElementById('sort-select').addEventListener('change', event => {
    state.sort = event.target.value;
    render();
  });

  const clearFilters = () => {
    state.category = 'All';
    state.search = '';
    state.sort = 'featured';
    document.getElementById('search-input').value = '';
    document.getElementById('sort-select').value = 'featured';
    render();
  };

  document.getElementById('reset-filters-btn').addEventListener('click', clearFilters);
  document.getElementById('empty-reset-btn').addEventListener('click', clearFilters);

  document.getElementById('produce-grid').addEventListener('click', event => {
    const addBtn = event.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-add-id'));
      return;
    }
    const decBtn = event.target.closest('[data-cart-dec]');
    if (decBtn) {
      updateCartQty(decBtn.getAttribute('data-cart-dec'), -1);
      return;
    }
    const incBtn = event.target.closest('[data-cart-inc]');
    if (incBtn) {
      updateCartQty(incBtn.getAttribute('data-cart-inc'), 1);
      return;
    }
    const openBasketBtn = event.target.closest('[data-open-basket]');
    if (openBasketBtn) {
      setDrawerOpen(true);
    }
  });

  document.getElementById('farmer-shipment-form').addEventListener('submit', handleShipmentSubmit);
  document.getElementById('product-photo-preset').addEventListener('change', updateShipmentPhotoPreview);
  document.getElementById('product-category').addEventListener('change', updateShipmentPhotoPreview);

  document.getElementById('shipments-tbody').addEventListener('click', event => {
    const advBtn = event.target.closest('[data-advance-id]');
    if (!advBtn) return;
    advanceShipmentStatus(advBtn.getAttribute('data-advance-id'));
  });

  document.getElementById('drawer-body').addEventListener('click', event => {
    const decBtn = event.target.closest('[data-drawer-dec]');
    if (decBtn) {
      updateCartQty(decBtn.getAttribute('data-drawer-dec'), -1);
      return;
    }
    const incBtn = event.target.closest('[data-drawer-inc]');
    if (incBtn) {
      updateCartQty(incBtn.getAttribute('data-drawer-inc'), 1);
      return;
    }
    const rmBtn = event.target.closest('[data-drawer-rm]');
    if (rmBtn) {
      removeFromCart(rmBtn.getAttribute('data-drawer-rm'));
    }
  });

  document.getElementById('drawer-footer').addEventListener('click', event => {
    const checkoutBtn = event.target.closest('#checkout-btn');
    if (checkoutBtn) {
      checkoutBasket();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('harvest-date').value = '2026-12-17';
  bindEvents();
  updateShipmentPhotoPreview();
  render();
});
