const PRODUCTS = [
  {
    id: 'resma-a4',
    name: 'Resma Papel Bond A4 (75g)',
    category: 'papeleria',
    categoryLabel: 'Papelería',
    unit: '500 hojas',
    price: 4.90,
    desc: 'Alta blancura, ideal para impresión láser e inyección sin atascos.'
  },
  {
    id: 'boligrafos-caja',
    name: 'Caja Bolígrafos Negros Punto Fino',
    category: 'papeleria',
    categoryLabel: 'Papelería',
    unit: '12 unidades',
    price: 3.50,
    desc: 'Tinta de secado rápido y trazo uniforme de 0.7 mm.'
  },
  {
    id: 'combo-tech',
    name: 'Combo Productividad Inalámbrico Pro',
    category: 'tecnologia',
    categoryLabel: 'Tecnología',
    unit: 'kit completo',
    price: 24.99,
    desc: 'Teclado silencioso + mouse ergonómico Plug & Play + pad antideslizante.'
  },
  {
    id: 'pack-universitario',
    name: 'Pack Universitario Semestral',
    category: 'estudio',
    categoryLabel: 'Estudio',
    unit: 'set 6 piezas',
    price: 14.50,
    desc: '3 cuadernos espiral 100 hojas + set de resaltadores pastel + notas adhesivas.'
  },
  {
    id: 'archivadores-palanca',
    name: 'Pack Archivadores de Palanca Lomo Ancho',
    category: 'papeleria',
    categoryLabel: 'Papelería',
    unit: '4 unidades',
    price: 11.20,
    desc: 'Cartón rígido plastificado tamaño oficio con tarjetero identificador.'
  },
  {
    id: 'calculadora-cientifica',
    name: 'Calculadora Científica 240 Funciones',
    category: 'estudio',
    categoryLabel: 'Estudio',
    unit: '1 unidad',
    price: 12.80,
    desc: 'Pantalla de 2 líneas para estadística, ingeniería y contabilidad.'
  }
];

const SHIPPING_THRESHOLD = 30.00;
const SHIPPING_FEE = 3.50;
const WHATSAPP_NUMBER = '593990000000'; // Número de demostración para proyecto conceptual

const state = {
  quantities: {},
  activeCategory: 'todos'
};

PRODUCTS.forEach(p => { state.quantities[p.id] = 0; });

// Referencias DOM
const productGrid = document.getElementById('product-grid');
const selectedItemsList = document.getElementById('selected-items-list');
const itemsCountEl = document.getElementById('items-count');
const subtotalEl = document.getElementById('subtotal-val');
const discountLabelEl = document.getElementById('discount-label');
const discountValEl = document.getElementById('discount-val');
const shippingEl = document.getElementById('shipping-val');
const totalEl = document.getElementById('total-val');
const promoHintEl = document.getElementById('promo-hint');
const promoBarEl = document.getElementById('promo-bar');
const btnWhatsapp = document.getElementById('btn-whatsapp');
const btnCopy = document.getElementById('btn-copy');
const clientNameInput = document.getElementById('client-name');
const feedbackMsgEl = document.getElementById('feedback-msg');

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function sanitizeQty(raw) {
  const parsed = parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed < 0) return 0;
  return Math.min(parsed, 999);
}

function calculateTotals() {
  let subtotal = 0;
  let totalUnits = 0;
  const selected = [];

  PRODUCTS.forEach(product => {
    const qty = state.quantities[product.id] || 0;
    if (qty > 0) {
      const lineTotal = product.price * qty;
      subtotal += lineTotal;
      totalUnits += qty;
      selected.push({ ...product, qty, lineTotal });
    }
  });

  let discountRate = 0;
  if (subtotal >= 120) {
    discountRate = 0.10;
  } else if (subtotal >= 50) {
    discountRate = 0.05;
  }

  const discountAmount = subtotal * discountRate;
  const afterDiscount = subtotal - discountAmount;
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE);
  const grandTotal = afterDiscount + shipping;

  return {
    selected,
    totalUnits,
    subtotal,
    discountRate,
    discountAmount,
    shipping,
    grandTotal
  };
}

function renderProducts() {
  const filtered = state.activeCategory === 'todos'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === state.activeCategory);

  productGrid.innerHTML = filtered.map(product => {
    const qty = state.quantities[product.id] || 0;
    return `
      <article class="product-card ${qty > 0 ? 'has-qty' : ''}">
        <div>
          <span class="prod-cat">${product.categoryLabel}</span>
          <h3>${product.name}</h3>
          <p class="prod-desc">${product.desc}</p>
        </div>
        <div class="prod-footer">
          <div class="prod-price">
            ${formatMoney(product.price)} <small>/ ${product.unit}</small>
          </div>
          <div class="qty-control" role="group" aria-label="Cantidad de ${product.name}">
            <button type="button" class="qty-btn" data-action="dec" data-id="${product.id}" aria-label="Disminuir">−</button>
            <input type="number" class="qty-input" min="0" max="999" value="${qty}" data-id="${product.id}" aria-label="Cantidad" />
            <button type="button" class="qty-btn" data-action="inc" data-id="${product.id}" aria-label="Aumentar">+</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderSummary() {
  const calc = calculateTotals();

  itemsCountEl.textContent = `${calc.totalUnits} ${calc.totalUnits === 1 ? 'ítem' : 'ítems'}`;
  subtotalEl.textContent = formatMoney(calc.subtotal);
  discountLabelEl.textContent = `Descuento por volumen (${Math.round(calc.discountRate * 100)}%)`;
  discountValEl.textContent = `-${formatMoney(calc.discountAmount)}`;
  shippingEl.textContent = calc.subtotal === 0 ? '$0.00' : (calc.shipping === 0 ? 'GRATIS' : formatMoney(calc.shipping));
  totalEl.textContent = formatMoney(calc.grandTotal);

  // Progreso promocional
  if (calc.subtotal === 0) {
    promoHintEl.innerHTML = 'Agrega <strong>$30.00</strong> para desbloquear envío gratis.';
    promoBarEl.style.width = '0%';
  } else if (calc.subtotal < 30) {
    const diff = 30 - calc.subtotal;
    promoHintEl.innerHTML = `Te faltan <strong>${formatMoney(diff)}</strong> para obtener <strong>envío gratis</strong>.`;
    promoBarEl.style.width = `${Math.min(100, (calc.subtotal / 30) * 100)}%`;
  } else if (calc.subtotal < 50) {
    const diff = 50 - calc.subtotal;
    promoHintEl.innerHTML = `¡Envío gratis activo! Suma <strong>${formatMoney(diff)}</strong> para <strong>5% OFF</strong>.`;
    promoBarEl.style.width = `${Math.min(100, (calc.subtotal / 50) * 100)}%`;
  } else if (calc.subtotal < 120) {
    const diff = 120 - calc.subtotal;
    promoHintEl.innerHTML = `Tienes <strong>5% OFF</strong>. Suma <strong>${formatMoney(diff)}</strong> para subir a <strong>10% OFF</strong>.`;
    promoBarEl.style.width = `${Math.min(100, (calc.subtotal / 120) * 100)}%`;
  } else {
    promoHintEl.innerHTML = '¡Nivel máximo desbloqueado! <strong>10% OFF + Envío gratis</strong>.';
    promoBarEl.style.width = '100%';
  }

  // Lista de ítems seleccionados
  if (calc.selected.length === 0) {
    selectedItemsList.innerHTML = '<p class="empty-msg">Aún no has seleccionado productos. Usa los botones <strong>+</strong> para armar tu cotización.</p>';
    btnWhatsapp.disabled = true;
    btnCopy.disabled = true;
  } else {
    selectedItemsList.innerHTML = calc.selected.map(item => `
      <div class="sel-row">
        <span>${item.qty}× ${item.name}</span>
        <strong>${formatMoney(item.lineTotal)}</strong>
      </div>
    `).join('');
    btnWhatsapp.disabled = false;
    btnCopy.disabled = false;
  }
}

function buildQuoteText() {
  const calc = calculateTotals();
  const client = clientNameInput.value.trim();
  const lines = [
    '*COTIZACIÓN — NEXO SUMINISTROS*',
    client ? `Cliente/Empresa: ${client}` : null,
    '--------------------------------',
    ...calc.selected.map(i => `• ${i.qty}x ${i.name}: ${formatMoney(i.lineTotal)}`),
    '--------------------------------',
    `Subtotal: ${formatMoney(calc.subtotal)}`,
    `Descuento (${Math.round(calc.discountRate * 100)}%): -${formatMoney(calc.discountAmount)}`,
    `Envío: ${calc.shipping === 0 ? 'GRATIS' : formatMoney(calc.shipping)}`,
    `*TOTAL ESTIMADO: ${formatMoney(calc.grandTotal)}*`
  ].filter(Boolean);

  return lines.join('\n');
}

function updateUI() {
  renderProducts();
  renderSummary();
}

// Eventos delegados en el catálogo
productGrid.addEventListener('click', e => {
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  const current = state.quantities[id] || 0;
  state.quantities[id] = action === 'inc' ? Math.min(999, current + 1) : Math.max(0, current - 1);
  updateUI();
});

productGrid.addEventListener('change', e => {
  const input = e.target.closest('.qty-input');
  if (!input) return;
  const id = input.dataset.id;
  state.quantities[id] = sanitizeQty(input.value);
  updateUI();
});

// Filtros por categoría
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeCategory = btn.dataset.category;
    renderProducts();
  });
});

// Preset Pack Oficina
document.getElementById('btn-preset-office').addEventListener('click', () => {
  state.quantities['resma-a4'] = 4;
  state.quantities['boligrafos-caja'] = 2;
  state.quantities['combo-tech'] = 1;
  state.quantities['archivadores-palanca'] = 1;
  feedbackMsgEl.textContent = 'Pack Oficina cargado con descuento activo.';
  updateUI();
});

// Limpiar todo
document.getElementById('btn-reset').addEventListener('click', () => {
  PRODUCTS.forEach(p => { state.quantities[p.id] = 0; });
  clientNameInput.value = '';
  feedbackMsgEl.textContent = '';
  updateUI();
});

// Copiar al portapapeles
btnCopy.addEventListener('click', async () => {
  const text = buildQuoteText();
  try {
    await navigator.clipboard.writeText(text);
    feedbackMsgEl.textContent = '✓ Cotización copiada al portapapeles.';
  } catch {
    feedbackMsgEl.textContent = 'No se pudo copiar automáticamente; usa el botón de WhatsApp.';
  }
});

// Abrir WhatsApp con resumen
btnWhatsapp.addEventListener('click', () => {
  const text = encodeURIComponent(buildQuoteText());
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
});

// Inicializar vista
updateUI();
