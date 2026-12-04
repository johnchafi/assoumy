// Queen Assoumy boutique: products, illustrations, filters and a bag saved in the browser.

const LOGO = `
<svg viewBox="0 0 360 96" role="img" aria-label="Queen Assoumy">
  <defs><linearGradient id="qa-gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F3D98B"/><stop offset=".5" stop-color="#C9A24B"/><stop offset="1" stop-color="#9C7A2E"/>
  </linearGradient></defs>
  <g transform="translate(14 14)">
    <path d="M4 52 L0 14 L18 30 L32 4 L46 30 L64 14 L60 52 Z" fill="url(#qa-gold)"/>
    <rect x="4" y="56" width="56" height="8" rx="3" fill="url(#qa-gold)"/>
    <circle cx="0" cy="14" r="4" fill="#C9A24B"/><circle cx="32" cy="4" r="4.5" fill="#C9A24B"/><circle cx="64" cy="14" r="4" fill="#C9A24B"/>
    <circle cx="32" cy="38" r="5" fill="#7A1E48"/>
  </g>
  <text x="94" y="42" font-family="'Playfair Display', Georgia, serif" font-size="20" letter-spacing="8" fill="#C9A24B">QUEEN</text>
  <text class="wordmark" x="92" y="80" font-family="'Playfair Display', Georgia, serif" font-style="italic" font-weight="700" font-size="40" fill="#3B0D2C">Assoumy</text>
</svg>`;

const PRODUCTS = [
  { id: 'sovereign-tote', name: 'Sovereign Tote', cat: 'bags', shape: 'tote', price: 129, colors: ['#3B0D2C', '#C9A24B', '#1F1F1F'], badge: 'Bestseller', note: 'Vegan leather · fits a laptop' },
  { id: 'empress-gown', name: 'Empress Gown', cat: 'dresses', shape: 'gown', price: 189, colors: ['#7A1E48', '#1C2B4A', '#C9A24B'], badge: 'Bestseller', note: 'Satin · floor length' },
  { id: 'majesty-crossbody', name: 'Majesty Crossbody', cat: 'bags', shape: 'crossbody', price: 89, colors: ['#7A1E48', '#E8C4B8', '#1F1F1F'], note: 'Gold chain strap' },
  { id: 'golden-hour-mini', name: 'Golden Hour Mini', cat: 'dresses', shape: 'mini', price: 150, colors: ['#C9A24B', '#1F1F1F'], note: 'Sequin · party ready' },
  { id: 'gala-clutch', name: 'Gala Clutch', cat: 'bags', shape: 'clutch', price: 69, colors: ['#C9A24B', '#B23A6B', '#F2EDE6'], note: 'Evening · magnetic clasp' },
  { id: 'assoumy-wrap', name: 'Assoumy Wrap Dress', cat: 'dresses', shape: 'wrap', price: 119, colors: ['#B23A6B', '#2E4A3F', '#E86A4A'], badge: 'New', note: 'Flowy crepe · tie waist' },
  { id: 'duchess-tote', name: 'Duchess Tote', cat: 'bags', shape: 'tote', price: 149, colors: ['#8B5A3C', '#F2EDE6'], badge: 'New', note: 'Structured · gold hardware' },
  { id: 'midnight-gown', name: 'Midnight Gown', cat: 'dresses', shape: 'gown', price: 210, colors: ['#1C2B4A', '#3B0D2C'], note: 'Velvet · made for galas' },
  { id: 'velvet-crossbody', name: 'Velvet Crossbody', cat: 'bags', shape: 'crossbody', price: 95, colors: ['#2E4A3F', '#7A1E48'], note: 'Soft velvet · everyday' },
  { id: 'blush-wrap', name: 'Blush Wrap Dress', cat: 'dresses', shape: 'wrap', price: 109, colors: ['#E8C4B8', '#F2EDE6'], note: 'Light and breezy' },
  { id: 'pearl-clutch', name: 'Pearl Clutch', cat: 'bags', shape: 'clutch', price: 59, colors: ['#F2EDE6', '#E8C4B8'], badge: 'New', note: 'Pearl-trim · bridal' },
  { id: 'ruby-mini', name: 'Ruby Mini', cat: 'dresses', shape: 'mini', price: 135, colors: ['#9E1B32', '#1F1F1F'], note: 'Bodycon · stretch' },
];

/* ---------- Illustrations ---------- */

function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c * (1 - amount));
  const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

const GOLD = '#C9A24B';
const shine = `<ellipse cx="0" cy="0" rx="14" ry="40" fill="#fff" opacity=".18"/>`;

const BAGS = {
  tote: (c) => `
    <path d="M62 78 C62 18 138 18 138 78" fill="none" stroke="${shade(c, .25)}" stroke-width="9" stroke-linecap="round"/>
    <path d="M32 74 H168 L154 180 Q152 190 142 190 H58 Q48 190 46 180 Z" fill="${c}"/>
    <path d="M40 92 H160" stroke="${shade(c, .3)}" stroke-width="2" stroke-dasharray="5 5"/>
    <rect x="88" y="70" width="24" height="16" rx="4" fill="${GOLD}"/>
    <g transform="translate(64 130) rotate(-12)">${shine}</g>`,
  clutch: (c) => `
    <rect x="18" y="66" width="164" height="96" rx="18" fill="${c}"/>
    <path d="M18 84 Q18 66 36 66 H164 Q182 66 182 84 L100 128 Z" fill="${shade(c, .18)}"/>
    <circle cx="100" cy="124" r="9" fill="${GOLD}"/><circle cx="100" cy="124" r="4" fill="${shade(GOLD, .3)}"/>
    <g transform="translate(46 128) rotate(-70)">${shine}</g>`,
  crossbody: (c) => `
    <path d="M48 98 C38 6 162 6 152 98" fill="none" stroke="${GOLD}" stroke-width="5" stroke-dasharray="9 4" stroke-linecap="round"/>
    <rect x="34" y="92" width="132" height="96" rx="28" fill="${c}"/>
    <path d="M34 120 Q34 92 62 92 H138 Q166 92 166 120 V132 H34 Z" fill="${shade(c, .2)}"/>
    <rect x="90" y="124" width="20" height="18" rx="5" fill="${GOLD}"/>
    <g transform="translate(60 160) rotate(-20)">${shine}</g>`,
};

const DRESSES = {
  gown: (c) => `
    <path d="M82 34 L86 8 M118 34 L114 8" stroke="${shade(c, .3)}" stroke-width="3"/>
    <path d="M80 30 Q100 50 120 30 L130 42 Q134 72 124 102 H76 Q66 72 70 42 Z" fill="${c}"/>
    <path d="M76 102 Q42 180 18 252 Q100 266 182 252 Q158 180 124 102 Z" fill="${shade(c, .1)}"/>
    <path d="M90 104 Q80 180 70 256 M110 104 Q120 180 132 256" stroke="${shade(c, .28)}" stroke-width="2" fill="none" opacity=".6"/>
    <rect x="74" y="96" width="52" height="9" rx="4" fill="${GOLD}"/>`,
  wrap: (c) => `
    <path d="M72 28 L46 50 L58 74 L72 64 Q70 92 78 112 Q62 168 58 204 Q100 214 142 204 Q138 168 122 112 Q130 92 128 64 L142 74 L154 50 L128 28 L100 82 Z" fill="${c}"/>
    <path d="M100 82 Q112 108 124 112" stroke="${shade(c, .3)}" stroke-width="2.5" fill="none"/>
    <path d="M122 112 Q134 130 128 150 M122 112 Q140 124 142 140" stroke="${shade(c, .25)}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M80 110 Q100 116 122 112" stroke="${shade(c, .25)}" stroke-width="3" fill="none"/>`,
  mini: (c) => `
    <path d="M84 32 L88 8 M116 32 L112 8" stroke="${shade(c, .3)}" stroke-width="3"/>
    <path d="M82 30 Q100 46 118 30 L126 42 Q130 72 120 98 Q138 140 146 176 Q100 188 54 176 Q62 140 80 98 Q70 72 74 42 Z" fill="${c}"/>
    <g fill="#fff" opacity=".35">
      <circle cx="90" cy="60" r="2"/><circle cx="108" cy="72" r="2"/><circle cx="96" cy="120" r="2.4"/>
      <circle cx="118" cy="140" r="2"/><circle cx="80" cy="150" r="2.4"/><circle cx="104" cy="164" r="2"/>
    </g>`,
};

function art(kind, shape, color) {
  if (kind === 'bag') return `<svg viewBox="0 0 200 200" aria-hidden="true">${BAGS[shape](color)}</svg>`;
  return `<svg viewBox="0 0 200 264" aria-hidden="true">${DRESSES[shape](color)}</svg>`;
}

const artFor = (p, color) => art(p.cat === 'bags' ? 'bag' : 'dress', p.shape, color);

/* ---------- State ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = (n) => `RWF ${n.toLocaleString('en-US')}`;

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
let cart = load('qa-cart', []); // [{ id, color, qty }]
let favs = new Set(load('qa-favs', []));
let filter = 'all';
let sort = 'featured';
const chosen = {}; // product id -> selected colour

const save = () => {
  localStorage.setItem('qa-cart', JSON.stringify(cart));
  localStorage.setItem('qa-favs', JSON.stringify([...favs]));
};

/* ---------- Product grid ---------- */

function renderGrid() {
  let list = PRODUCTS.filter((p) => filter === 'all' || p.cat === filter);
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);

  $('[data-grid]').innerHTML = list.map((p, i) => {
    const color = chosen[p.id] ?? p.colors[0];
    return `
      <article class="card" style="animation-delay:${i * 40}ms">
        <div class="card-art" style="background:linear-gradient(160deg, #fff, ${color}22)">
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
          <button class="fav ${favs.has(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}">♥</button>
          <div>${artFor(p, color)}</div>
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <div class="meta">${p.note}</div>
          <div class="swatches">
            ${p.colors.map((c) => `<button class="swatch ${c === color ? 'on' : ''}" style="background:${c}" data-swatch="${p.id}" data-color="${c}" aria-label="Colour ${c}"></button>`).join('')}
          </div>
          <div class="card-foot">
            <span class="price">${money(p.price)}</span>
            <button class="add" data-add="${p.id}">Add to bag</button>
          </div>
        </div>
      </article>`;
  }).join('');
}

function setFilter(next) {
  filter = next;
  $$('[data-filter]').forEach((b) => b.classList.toggle('active', b.dataset.filter === next));
  renderGrid();
}

/* ---------- Bag ---------- */

function addToCart(id, color, quiet = false) {
  const line = cart.find((l) => l.id === id && l.color === color);
  if (line) line.qty += 1;
  else cart.push({ id, color, qty: 1 });
  save();
  renderCart();
  const count = $('[data-count]');
  count.classList.add('bump');
  setTimeout(() => count.classList.remove('bump'), 250);
  if (!quiet) toast(`${PRODUCTS.find((p) => p.id === id).name} added to your bag ✦`);
}

function renderCart() {
  const items = cart.map((l) => ({ ...l, product: PRODUCTS.find((p) => p.id === l.id) })).filter((l) => l.product);
  $('[data-count]').textContent = items.reduce((n, l) => n + l.qty, 0);
  $('[data-total]').textContent = money(items.reduce((n, l) => n + l.qty * l.product.price, 0));
  $('[data-items]').innerHTML = items.length
    ? items.map((l, i) => `
        <div class="line">
          <div class="line-art">${artFor(l.product, l.color)}</div>
          <div>
            <h4>${l.product.name}</h4>
            <div class="qty">
              <button data-qty="${i}" data-step="-1" aria-label="One less">−</button>
              <span>${l.qty}</span>
              <button data-qty="${i}" data-step="1" aria-label="One more">+</button>
            </div>
          </div>
          <strong>${money(l.qty * l.product.price)}</strong>
        </div>`).join('')
    : `<p class="empty">Your bag is empty.<br>Every queen deserves something new.</p>`;
}

function openCart(open) {
  $('[data-drawer]').classList.toggle('open', open);
  $('[data-drawer]').setAttribute('aria-hidden', String(!open));
  $('[data-scrim]').classList.toggle('show', open);
}

let toastTimer;
function toast(message) {
  const el = $('[data-toast]');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ---------- Wiring ---------- */

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  const d = t.dataset;

  if (d.filter) setFilter(d.filter);
  if (d.jump) setFilter(d.jump);
  if (d.add) addToCart(d.add, chosen[d.add] ?? PRODUCTS.find((p) => p.id === d.add).colors[0]);
  if (d.swatch) { chosen[d.swatch] = d.color; renderGrid(); }
  if (d.fav) {
    favs.has(d.fav) ? favs.delete(d.fav) : favs.add(d.fav);
    save();
    t.classList.toggle('on');
    toast(favs.has(d.fav) ? 'Saved to your wishlist ♥' : 'Removed from your wishlist');
  }
  if (d.qty !== undefined) {
    const line = cart[Number(d.qty)];
    line.qty += Number(d.step);
    if (line.qty <= 0) cart.splice(Number(d.qty), 1);
    save();
    renderCart();
  }
  if ('openCart' in d) openCart(true);
  if ('closeCart' in d) openCart(false);
  if ('menu' in d) $('[data-links]').classList.toggle('open');
  if (t.closest('[data-links]')) $('[data-links]').classList.remove('open');
  if ('addSet' in d) {
    addToCart('golden-hour-mini', '#C9A24B', true);
    addToCart('majesty-crossbody', '#7A1E48', true);
    toast('The Royal Edit is in your bag ✦');
    openCart(true);
  }
  if ('checkout' in d) {
    toast(cart.length ? 'Checkout is coming soon. Message us to order!' : 'Your bag is empty');
  }
});

$('[data-scrim]').addEventListener('click', () => openCart(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openCart(false); });
$('[data-sort]').addEventListener('change', (e) => { sort = e.target.value; renderGrid(); });
$('[data-newsletter]').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  toast('Welcome to the court, your highness ♛');
});

$$('[data-logo]').forEach((el) => { el.innerHTML = LOGO; });
$$('[data-art]').forEach((el) => {
  const [kind, shape, color] = el.dataset.art.split(':');
  el.innerHTML = art(kind, shape, color);
});
$('[data-year]').textContent = new Date().getFullYear();

renderGrid();
renderCart();
