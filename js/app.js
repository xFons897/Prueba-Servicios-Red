/* CARTUCHO · interacciones */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const img = (id, w = 700) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
  const eur = n => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } }
  };

  /* ---------- Datos ---------- */
  const BAND = { 'PS5': '#0046be', 'Xbox': '#0e7a0d', 'Switch 2': '#e4000f', 'PC': '#2b2b34', 'Retro': '#8a6a1c' };
  const PRODUCTS = [
    { id: 'yotei', name: 'Ghost of Yōtei', cat: 'juegos', plat: ['PS5'], price: 79.99, img: '1464822759023-fed622ff2c3b', badge: 'Juego de la semana', genre: 'Acción · Mundo abierto', pegi: 18, tags: ['solo', 'historia', 'accion', 'long'], blurb: 'Un viaje de venganza por el Hokkaido de 1603 con el mejor combate de katana de la generación.' },
    { id: 'mkw', name: 'Mario Kart World', cat: 'juegos', plat: ['Switch 2'], price: 79.99, img: '1502877338535-766e1452684a', badge: 'Top ventas', genre: 'Carreras', pegi: 3, tags: ['familia', 'coop', 'competir', 'chill', 'short'], blurb: 'Un mundo abierto de circuitos para 24 pilotos. El rey de las tardes en el sofá.' },
    { id: 'fc26', name: 'EA Sports FC 26', cat: 'juegos', plat: ['PS5', 'Xbox'], price: 69.99, img: '1574629810360-7efbbe195018', badge: 'Top ventas', genre: 'Deportes', pegi: 3, tags: ['online', 'competir', 'coop', 'short'], blurb: 'El juego oficial de nuestra liga de barrio. Ven a jugar la jornada del sábado.' },
    { id: 'silksong', name: 'Hollow Knight: Silksong', cat: 'juegos', plat: ['Switch 2', 'PC'], price: 19.99, img: '1518709268805-4e9042af9f23', badge: 'Indie', genre: 'Metroidvania', pegi: 7, tags: ['solo', 'accion', 'long'], blurb: 'Precioso, exigente y enorme. Una joya indie por menos de 20 €.' },
    { id: 'e33', name: 'Clair Obscur: Expedition 33', cat: 'juegos', plat: ['PS5', 'Xbox', 'PC'], price: 34.99, old: 49.99, img: '1617791160505-6f00504e3519', genre: 'RPG por turnos', pegi: 16, tags: ['solo', 'historia', 'long'], blurb: 'El RPG que conquistó a todos: combate por turnos con reflejos y una historia inolvidable.' },
    { id: 'split', name: 'Split Fiction', cat: 'juegos', plat: ['PS5', 'Xbox', 'PC'], price: 29.99, old: 49.99, img: '1509773896068-7fd415d91e2e', genre: 'Aventura cooperativa', pegi: 12, tags: ['coop', 'historia', 'accion'], blurb: 'Para jugar sí o sí en pareja: cada nivel cambia las reglas del juego.' },
    { id: 'pkza', name: 'Pokémon Legends: Z-A', cat: 'juegos', plat: ['Switch 2'], price: 69.99, img: '1626379953822-baec19c3accd', genre: 'Rol · Aventura', pegi: 7, tags: ['familia', 'solo', 'chill', 'long'], blurb: 'Ciudad Luminalia, combates en tiempo real y horas de captura para toda la familia.' },
    { id: 'gt7', name: 'Gran Turismo 7', cat: 'juegos', plat: ['PS5'], price: 29.99, old: 49.99, img: '1494905998402-395d579af36f', genre: 'Simulación de conducción', pegi: 3, tags: ['solo', 'online', 'competir', 'chill', 'long'], blurb: 'Más de 400 coches y la mejor física de conducción en consola. Prueba el volante en tienda.' },

    { id: 'ps5pro', name: 'PlayStation 5 Pro 2 TB', cat: 'consolas', plat: ['PS5'], price: 799.99, img: '1606144042614-b2417e99c4e3', badge: 'Nuevo', genre: 'Consola' },
    { id: 'ps5slim', name: 'PS5 Slim Digital + 2.º DualSense', cat: 'consolas', plat: ['PS5'], price: 449.99, old: 529.98, img: '1486401899868-0e435ed85128', genre: 'Pack consola' },
    { id: 'switch2', name: 'Nintendo Switch 2 + Mario Kart World', cat: 'consolas', plat: ['Switch 2'], price: 509.99, img: '1617096200347-cb04ae810b1d', badge: 'Pack', genre: 'Pack consola' },
    { id: 'xsx', name: 'Xbox Series X 1 TB', cat: 'consolas', plat: ['Xbox'], price: 549.99, img: '1621259182978-fbf93132d53d', genre: 'Consola' },
    { id: 'xss', name: 'Xbox Series S 512 GB', cat: 'consolas', plat: ['Xbox'], price: 349.99, img: '1605901309584-818e25960a8f', genre: 'Consola' },
    { id: 'swoled', name: 'Nintendo Switch OLED · revisada', cat: 'consolas', plat: ['Switch 2'], price: 219.99, img: '1578303512597-81e6cc155b3e', used: true, genre: 'Segunda mano · 12 meses garantía' },

    { id: 'dualsense', name: 'Mando DualSense · Midnight', cat: 'accesorios', plat: ['PS5', 'PC'], price: 74.99, img: '1612287230202-1ff1d85d1bdf', genre: 'Mando inalámbrico' },
    { id: 'xpad', name: 'Mando inalámbrico Xbox · Robot White', cat: 'accesorios', plat: ['Xbox', 'PC'], price: 59.99, img: '1600080972464-8e5f35f63d08', genre: 'Mando inalámbrico' },
    { id: 'headset', name: 'SteelSeries Arctis Nova 7 Wireless', cat: 'accesorios', plat: ['PS5', 'PC', 'Switch 2'], price: 107.99, old: 179.99, img: '1599669454699-248893623440', genre: 'Auriculares gaming', blurb: 'Batería de 38 horas, doble conexión 2,4 GHz + Bluetooth y micrófono retráctil. El más vendido de la tienda.' },
    { id: 'kbd', name: 'Logitech G Pro X TKL Lightspeed', cat: 'accesorios', plat: ['PC'], price: 189.99, img: '1538481199705-c710c4e965fc', genre: 'Teclado mecánico' },
    { id: 'mouse', name: 'Logitech G Pro X Superlight 2', cat: 'accesorios', plat: ['PC'], price: 119.99, old: 159.99, img: '1615663245857-ac93bb7c39e7', genre: 'Ratón ultraligero · 60 g' },
    { id: 'keycaps', name: 'Set de keycaps PBT «Arcade 84»', cat: 'accesorios', plat: ['PC'], price: 39.99, img: '1595225476474-87563907a212', badge: 'Exclusivo', genre: 'Personalización' },
    { id: 'ds4', name: 'DualShock 4 · revisado', cat: 'accesorios', plat: ['PS5', 'PC'], price: 27.99, img: '1593118247619-e2d6f056869e', used: true, genre: 'Segunda mano · compatible PS4/PC' },

    { id: 'gbc', name: 'Game Boy amarilla restaurada', cat: 'retro', plat: ['Retro'], price: 129.99, img: '1531525645387-7f14be1bdbbd', badge: 'Pieza única', genre: 'Retro · pantalla IPS nueva' },
    { id: 'dmg', name: 'Game Boy DMG + 3 cartuchos', cat: 'retro', plat: ['Retro'], price: 149.99, img: '1555864326-5cf22ef123cf', used: true, genre: 'Retro · lote revisado' },
    { id: 'retrolot', name: 'Rincón retro: lote consola 8 bits + TV', cat: 'retro', plat: ['Retro'], price: 189.99, img: '1550745165-9bc0b252726f', used: true, genre: 'Retro · funcionando' }
  ];
  const UPCOMING = [
    { id: 'res-witcher4', name: 'The Witcher IV', plat: 'PS5 · Xbox · PC', when: 'Fecha por confirmar', img: '1478760329108-5c3ed9d495a0' },
    { id: 'res-intergalactic', name: 'Intergalactic: The Heretic Prophet', plat: 'PS5', when: 'Fecha por confirmar', img: '1534447677768-be436bb09401' },
    { id: 'res-kh4', name: 'Kingdom Hearts IV', plat: 'Multiplataforma', when: 'Fecha por confirmar', img: '1509773896068-7fd415d91e2e' }
  ];
  const RES = UPCOMING.map(u => ({ id: u.id, name: 'Reserva · ' + u.name, price: 5, img: u.img, genre: 'Señal de reserva', plat: [u.plat] }));
  const ALL = [...PRODUCTS, ...RES];
  const byId = id => ALL.find(p => p.id === id);
  const off = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;

  /* ---------- Fallback de imágenes ---------- */
  document.addEventListener('error', e => {
    const t = e.target;
    if (t.tagName === 'IMG' && !t.dataset.failed) {
      t.dataset.failed = '1';
      const d = document.createElement('div');
      d.className = 'img-fallback';
      d.textContent = t.alt || 'Cartucho';
      t.replaceWith(d);
    }
  }, true);

  /* ---------- Toasts / logros ---------- */
  const toastsEl = $('#toasts');
  function toast(title, text, { ach = false, icon = '+' } = {}) {
    const t = document.createElement('div');
    t.className = 'toast' + (ach ? ' toast--ach' : '');
    t.innerHTML = `<span class="toast__ic">${icon}</span><div><span class="toast__t">${title}</span><b>${text}</b></div>`;
    toastsEl.appendChild(t);
    while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 3200);
  }
  const unlocked = new Set(store.get('ct-ach', []));
  function achieve(key, text) {
    if (unlocked.has(key)) return;
    unlocked.add(key); store.set('ct-ach', [...unlocked]);
    setTimeout(() => toast('Logro desbloqueado', text, { ach: true, icon: '★' }), 500);
  }

  /* ---------- Carrito ---------- */
  let cart = store.get('ct-cart', {});
  Object.keys(cart).forEach(k => { if (!byId(k)) delete cart[k]; });
  const countEl = $('#cartCount');
  function saveCart() { store.set('ct-cart', cart); renderCart(); }
  function addToCart(id, qty = 1) {
    const p = byId(id); if (!p) return;
    cart[id] = (cart[id] || 0) + qty;
    saveCart();
    countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
    toast('Añadido al carrito', p.name);
    achieve('first', 'Primer botín — tu primer producto en el carrito');
    if (Object.keys(cart).length >= 3) achieve('collector', 'Coleccionista — 3 productos distintos');
  }
  function renderCart() {
    const ids = Object.keys(cart);
    const n = ids.reduce((s, k) => s + cart[k], 0);
    countEl.textContent = n;
    const total = ids.reduce((s, k) => s + byId(k).price * cart[k], 0);
    $('#cartTotal').textContent = eur(total);
    const left = Math.max(0, 60 - total);
    $('#shipText').textContent = left > 0 ? `Te faltan ${eur(left)} para envío gratis a domicilio en València` : '¡Envío a domicilio gratis desbloqueado!';
    $('#shipFill').style.width = Math.min(100, total / 60 * 100) + '%';
    $('#checkoutBtn').disabled = !ids.length;
    $('#cartFoot').style.display = ids.length ? '' : 'none';
    const box = $('#cartItems');
    if (!ids.length) {
      box.innerHTML = `<div class="cart-empty"><b>Inventario vacío</b>Añade algo del catálogo y lo apartamos para ti.<br><br><a class="btn btn--ghost" href="#catalogo" data-close>Ir al catálogo</a></div>`;
      return;
    }
    box.innerHTML = ids.map(k => {
      const p = byId(k);
      return `<div class="ci">
        <img src="${img(p.img, 200)}" alt="${p.name}">
        <div><span class="mono">${p.plat.join(' · ')}</span><h4>${p.name}</h4>
          <div class="qty"><button data-dec="${k}" aria-label="Quitar uno">−</button><span>${cart[k]}</span><button data-inc="${k}" aria-label="Añadir uno">+</button></div></div>
        <div class="ci__side"><b>${eur(p.price * cart[k])}</b><button class="rm" data-rm="${k}">Eliminar</button></div>
      </div>`;
    }).join('');
  }
  $('#cartItems').addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    if (b.dataset.inc) cart[b.dataset.inc]++;
    else if (b.dataset.dec) { cart[b.dataset.dec]--; if (cart[b.dataset.dec] <= 0) delete cart[b.dataset.dec]; }
    else if (b.dataset.rm) delete cart[b.dataset.rm];
    else if (b.hasAttribute('data-close')) { closeCart(); return; }
    else return;
    saveCart();
  });

  const drawer = $('#drawer'), scrim = $('#scrim');
  function openCart() { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); scrim.hidden = false; document.body.classList.add('lock'); setTimeout(() => $('#cartClose').focus(), 50); }
  function closeCart() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); scrim.hidden = true; document.body.classList.remove('lock'); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);

  /* delegación global para botones "añadir" */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    addToCart(b.dataset.add);
    b.classList.add('added');
    const label = b.querySelector('span');
    const prev = label ? label.textContent : null;
    if (label) label.textContent = '¡Hecho!';
    setTimeout(() => { b.classList.remove('added'); if (label) label.textContent = prev; }, 1300);
  });

  /* ---------- Modal / pedido ---------- */
  const modal = $('#modal'), modalContent = $('#modalContent');
  function openModal(html) { modalContent.innerHTML = html; modal.hidden = false; document.body.classList.add('lock'); }
  function closeModal() { modal.hidden = true; if (!drawer.classList.contains('open')) document.body.classList.remove('lock'); }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  $('#checkoutBtn').addEventListener('click', () => {
    const total = Object.keys(cart).reduce((s, k) => s + byId(k).price * cart[k], 0);
    openModal(`<span class="mono muted">Recogida en tienda · Ruzafa</span>
      <h3>Lo apartamos para ti</h3>
      <p>Total: <b>${eur(total)}</b>. Pagas al recoger, en efectivo o con tarjeta. Te avisamos por WhatsApp cuando esté listo (normalmente en 2 horas).</p>
      <form id="orderForm" novalidate>
        <label>Nombre<input name="name" autocomplete="name" required></label>
        <label>Teléfono móvil<input name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="6XX XXX XXX" required></label>
        <button class="btn btn--primary btn--block" type="submit">Confirmar reserva</button>
      </form>`);
    closeCart(); document.body.classList.add('lock');
    $('#orderForm').addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target; let ok = true;
      const name = f.name.value.trim(), tel = f.tel.value.replace(/\s/g, '');
      f.name.classList.toggle('err', name.length < 2); if (name.length < 2) ok = false;
      const telOk = /^(\+34)?[6789]\d{8}$/.test(tel); f.tel.classList.toggle('err', !telOk); if (!telOk) ok = false;
      if (!ok) { toast('Revisa el formulario', 'Nombre y un teléfono español válido', { icon: '!' }); return; }
      const code = 'CT-' + Math.floor(10000 + Math.random() * 89999);
      cart = {}; saveCart();
      modalContent.innerHTML = `<span class="mono muted">Reserva confirmada</span>
        <p class="order-id">${code}</p>
        <h3>¡Gracias, ${name.split(' ')[0].replace(/[<>&"]/g, '')}!</h3>
        <p>Te escribiremos al ${tel} cuando tu pedido esté listo. Te esperamos en Carrer de Sueca, 42.</p>
        <a class="btn btn--ghost" href="https://www.google.com/maps/dir/?api=1&destination=Carrer+de+Sueca+42+46006+Valencia" target="_blank" rel="noopener">Cómo llegar</a>`;
      achieve('order', 'Misión cumplida — primera reserva hecha');
    });
  });

  /* ---------- Catálogo ---------- */
  const grid = $('#productGrid');
  const state = { cat: 'all', plat: 'all', sort: 'rel', q: '', offer: false };
  function cardHTML(p, i) {
    const isGame = p.cat === 'juegos';
    const band = isGame ? `<div class="case-band" style="--band:${BAND[p.plat[0]]}">${p.plat[0].toUpperCase()}<small>${p.plat.length > 1 ? '+' + (p.plat.length - 1) + ' plat.' : 'PAL ESP'}</small></div>` : '';
    let badge = '';
    if (p.old) badge = `<span class="badge badge--off">−${off(p)}%</span>`;
    else if (p.used) badge = `<span class="badge badge--used">2.ª mano</span>`;
    else if (p.badge) badge = `<span class="badge">${p.badge}</span>`;
    return `<article class="card ${isGame ? 'is-game' : 'no-band'}" style="animation-delay:${Math.min(i, 10) * 40}ms">
      <div class="card__media">
        ${band}${badge}
        <img src="${img(p.img, 600)}" alt="${p.name}" loading="lazy">
        ${isGame ? `<span class="pegi case-pegi">${p.pegi}</span><h3 class="case-title">${p.name}<small>${p.genre}</small></h3>` : ''}
      </div>
      <div class="card__body">
        <p class="card__meta">${isGame ? p.plat.join(' · ') : p.genre}</p>
        <h3 class="card__name">${p.name}</h3>
        <div class="card__row">
          <span class="price">${p.old ? `<s>${eur(p.old)}</s>` : ''}${eur(p.price)}</span>
          <button class="add" data-add="${p.id}" aria-label="Añadir ${p.name} al carrito"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span>Añadir</span></button>
        </div>
      </div>
    </article>`;
  }
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function renderGrid() {
    let list = PRODUCTS.filter(p =>
      (state.cat === 'all' || p.cat === state.cat) &&
      (state.plat === 'all' || p.plat.includes(state.plat)) &&
      (!state.offer || p.old) &&
      (!state.q || norm([p.name, p.genre, p.cat, p.plat.join(' '), p.used ? 'segunda mano usado' : ''].join(' ')).includes(norm(state.q))));
    if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'off') list.sort((a, b) => off(b) - off(a));
    grid.innerHTML = list.map(cardHTML).join('');
    $('#emptyState').hidden = list.length > 0;
    $('#resultCount').textContent = list.length ? `Mostrando ${list.length} de ${PRODUCTS.length} productos` : '';
  }
  $('#catTabs').addEventListener('click', e => {
    const t = e.target.closest('.tab'); if (!t) return;
    $$('.tab').forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', x === t); });
    state.cat = t.dataset.cat; renderGrid();
  });
  let qTimer;
  $('#searchInput').addEventListener('input', e => { clearTimeout(qTimer); qTimer = setTimeout(() => { state.q = e.target.value.trim(); renderGrid(); }, 120); });
  $('#platSelect').addEventListener('change', e => { state.plat = e.target.value; renderGrid(); });
  $('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
  $('#offerOnly').addEventListener('change', e => { state.offer = e.target.checked; renderGrid(); });
  $('#resetFilters').addEventListener('click', () => {
    Object.assign(state, { cat: 'all', plat: 'all', sort: 'rel', q: '', offer: false });
    $('#searchInput').value = ''; $('#platSelect').value = 'all'; $('#sortSelect').value = 'rel'; $('#offerOnly').checked = false;
    $$('.tab').forEach((x, i) => { x.classList.toggle('is-active', i === 0); x.setAttribute('aria-selected', i === 0); });
    renderGrid();
  });
  function focusSearch() { $('#catalogo').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#searchInput').focus({ preventScroll: true }), 450); }
  $('#searchShortcut').addEventListener('click', focusSearch);

  /* ---------- Ofertas (editorial) ---------- */
  const lead = byId('headset');
  $('#offerLead').innerHTML = `
    <span class="stamp">−${off(lead)}%<small>SOLO ESTA SEMANA</small></span>
    <figure><img src="${img(lead.img, 1000)}" alt="${lead.name}" loading="lazy"></figure>
    <div class="offer-lead__body">
      <div><span class="mono">Portada · Auriculares</span><h3>${lead.name}</h3></div>
      <div class="price-paper"><s>${eur(lead.old)}</s>${eur(lead.price)}</div>
      <p>${lead.blurb}</p>
      <div><button class="btn btn--primary" data-add="${lead.id}">Añadir al carrito</button></div>
    </div>`;
  $('#offerList').innerHTML = PRODUCTS.filter(p => p.old && p.id !== 'headset').sort((a, b) => off(b) - off(a)).map(p => `
    <li class="offer-row">
      <span class="offer-row__pct">−${off(p)}%</span>
      <img src="${img(p.img, 200)}" alt="${p.name}" loading="lazy">
      <div><span class="mono">${p.plat.join(' · ')}</span><h4>${p.name}</h4></div>
      <div class="offer-row__buy"><s>${eur(p.old)}</s><b>${eur(p.price)}</b><button class="add add--paper" data-add="${p.id}" aria-label="Añadir ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span>Añadir</span></button></div>
    </li>`).join('');

  /* cuenta atrás hasta el domingo 23:59 */
  const cd = $('#countdown');
  function tickCountdown() {
    const now = new Date(), end = new Date(now);
    end.setDate(now.getDate() + ((7 - now.getDay()) % 7)); end.setHours(23, 59, 59, 999);
    const ms = end - now, d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    cd.textContent = `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  }
  tickCountdown(); setInterval(tickCountdown, 1000);

  /* ---------- Quiz ---------- */
  const QUIZ = [
    { q: '¿Con quién vas a jugar?', o: [['Yo solo, a mi ritmo', 'solo'], ['Con amigos o pareja en el sofá', 'coop'], ['Online, contra quien sea', 'online'], ['Con los peques de casa', 'familia']] },
    { q: '¿Qué te pide el cuerpo?', o: [['Una historia que me atrape', 'historia'], ['Acción y reflejos', 'accion'], ['Competir y ganar', 'competir'], ['Desconectar tranquilo', 'chill']] },
    { q: '¿Cuánto tiempo le vas a dedicar?', o: [['Partidas rápidas entre semana', 'short'], ['Algo para semanas enteras', 'long']] }
  ];
  const LABEL = { solo: 'juegas a tu ritmo', coop: 'juegas acompañado', online: 'te va el online', familia: 'juegas en familia', historia: 'buscas una buena historia', accion: 'quieres acción', competir: 'te gusta ganar', chill: 'quieres desconectar', short: 'partidas cortas', long: 'para semanas' };
  let answers = [];
  const qBody = $('#quizBody'), qStep = $('#quizStep'), qDots = $$('#quizDots i');
  function renderQuiz() {
    const i = answers.length;
    qDots.forEach((d, k) => d.classList.toggle('on', k <= i));
    if (i < QUIZ.length) {
      qStep.textContent = `Pregunta ${i + 1}/${QUIZ.length}`;
      qBody.innerHTML = `<p class="q">${QUIZ[i].q}</p><ul class="opts">${QUIZ[i].o.map((o, k) => `<li><button class="opt" data-a="${o[1]}" style="animation-delay:${k * 60}ms">${o[0]}<small>${String.fromCharCode(65 + k)}</small></button></li>`).join('')}</ul>`;
      return;
    }
    qStep.textContent = 'Resultado';
    const games = PRODUCTS.filter(p => p.cat === 'juegos');
    const best = games.map((g, k) => ({ g, s: answers.reduce((s, a) => s + (g.tags.includes(a) ? 1 : 0), 0) - k * 0.01 })).sort((a, b) => b.s - a.s)[0].g;
    qBody.innerHTML = `<div class="result">
      <img src="${img(best.img, 400)}" alt="${best.name}">
      <div><span class="unlock">▶ Tu partida ideal</span><h3>${best.name}</h3>
        <p>Porque ${answers.map(a => LABEL[a]).join(', ').replace(/, ([^,]*)$/, ' y $1')}. ${best.blurb}</p>
        <div class="result__actions"><button class="btn btn--primary" data-add="${best.id}">Añadir · ${eur(best.price)}</button><button class="linkbtn" id="quizRestart">Repetir</button></div>
      </div></div>`;
    achieve('quiz', 'Autoconocimiento — descubriste tu juego ideal');
  }
  qBody.addEventListener('click', e => {
    const b = e.target.closest('.opt');
    if (b) { answers.push(b.dataset.a); renderQuiz(); return; }
    if (e.target.id === 'quizRestart') { answers = []; renderQuiz(); }
  });

  /* ---------- Tasador ---------- */
  const tf = $('#tradeForm');
  function trade() {
    const v = +tf.age.value * +tf.plat.value * +tf.cond.value;
    const cash = Math.max(2, Math.round(v)), credit = Math.round(cash * 1.2);
    [['#tradeCash', cash], ['#tradeCredit', credit]].forEach(([s, n]) => { const el = $(s); el.textContent = n; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); });
  }
  tf.addEventListener('change', trade); trade();

  /* ---------- Próximos lanzamientos ---------- */
  $('#upcoming').innerHTML = UPCOMING.map(u => `<li class="up">
    <img src="${img(u.img, 160)}" alt="${u.name}" loading="lazy">
    <div><h4>${u.name}</h4><span class="mono">${u.plat} · ${u.when}</span></div>
    <button class="add" data-add="${u.id}" aria-label="Reservar ${u.name}"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16"/></svg><span>Reservar</span></button>
  </li>`).join('');

  /* ---------- Eventos ---------- */
  const EVENTS = [
    { id: 'ev-fc', d: '12', m: 'Dic · Sáb', t: 'Liga de barrio FC 26 · Jornada 12', p: '18:00 · PS5 · Inscripción gratuita', cap: 16, taken: 11 },
    { id: 'ev-mk', d: '18', m: 'Dic · Vie', t: 'Mario Kart World Grand Prix nocturno', p: '20:30 · Switch 2 · 3 € con refresco incluido', cap: 24, taken: 17 },
    { id: 'ev-retro', d: '26', m: 'Dic · Sáb', t: 'Noche retro: 16 bits y pizza', p: '19:00 · Super Nintendo y Mega Drive · Trae tus cartuchos', cap: 30, taken: 9 },
    { id: 'ev-speed', d: '02', m: 'Ene · Sáb', t: 'Speedrun Hollow Knight: Silksong', p: '17:00 · PC · Premio: vale de 50 €', cap: 12, taken: 4 }
  ];
  let joined = new Set(store.get('ct-events', []));
  function renderEvents() {
    $('#eventList').innerHTML = EVENTS.map(ev => {
      const j = joined.has(ev.id), taken = ev.taken + (j ? 1 : 0);
      return `<li class="ev"><div class="ev__date"><b>${ev.d}</b><span>${ev.m}</span></div>
        <div><h4>${ev.t}</h4><p>${ev.p}</p>
          <div class="ev__row"><div class="slots"><span>${taken}/${ev.cap} plazas</span><i><b style="width:${taken / ev.cap * 100}%"></b></i></div>
          <button class="add ${j ? 'added' : ''}" data-ev="${ev.id}">${j ? '✓ Apuntado' : 'Apuntarme'}</button></div>
        </div></li>`;
    }).join('');
  }
  $('#eventList').addEventListener('click', e => {
    const b = e.target.closest('[data-ev]'); if (!b) return;
    const ev = EVENTS.find(x => x.id === b.dataset.ev);
    if (joined.has(ev.id)) { joined.delete(ev.id); toast('Inscripción cancelada', ev.t, { icon: '−' }); }
    else { joined.add(ev.id); toast('¡Estás dentro!', ev.t, { icon: '✓' }); achieve('comp', 'Espíritu competitivo — primer torneo'); }
    store.set('ct-events', [...joined]); renderEvents();
  });

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#newsEmail').value.trim(), msg = $('#newsMsg');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = '✕ Ese correo no parece válido'; return; }
    msg.textContent = '✓ Bienvenido al clan. Revisa tu bandeja de entrada.';
    e.target.reset();
    achieve('clan', 'Miembro del clan — suscripción completada');
  });

  /* ---------- Horario: abierto / cerrado ---------- */
  const HOURS = { 0: [], 1: [[630, 840], [1020, 1260]], 2: [[630, 840], [1020, 1260]], 3: [[630, 840], [1020, 1260]], 4: [[630, 840], [1020, 1260]], 5: [[630, 840], [1020, 1260]], 6: [[630, 1260]] };
  const hhmm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const DAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  function openStatus() {
    const now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    const cur = HOURS[d].find(([a, b]) => m >= a && m < b);
    let open = !!cur, text;
    if (cur) text = `Abierto · cierra ${hhmm(cur[1])}`;
    else {
      const later = HOURS[d].find(([a]) => a > m);
      if (later) text = `Cerrado · abre ${hhmm(later[0])}`;
      else { let k = 1; while (!HOURS[(d + k) % 7].length) k++; text = `Cerrado · abre ${DAYS[(d + k) % 7]} ${hhmm(HOURS[(d + k) % 7][0][0])}`; }
    }
    [$('#statusPill'), $('#statusLine')].forEach(el => { el.classList.toggle('closed', !open); el.querySelector('b').textContent = text; });
    $$('#hoursList li').forEach(li => li.classList.toggle('today', (d === 0 && li.dataset.d === '0') || (d === 6 && li.dataset.d === '6') || (d >= 1 && d <= 5 && li.dataset.d === '1')));
  }
  openStatus(); setInterval(openStatus, 60000);

  /* ---------- Menú móvil ---------- */
  const burger = $('#burger'), nav = $('#nav'), header = $('#header');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('open', open); header.classList.toggle('menu-open', open); document.body.classList.toggle('lock', open);
  }
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- Scroll: header, barra XP, secciones activas ---------- */
  const xp = $('#xpBar');
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('is-scrolled', y > 30);
    xp.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const links = $$('.nav a[href^="#"]');
  const secObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['catalogo', 'ofertas', 'descubre', 'servicios', 'tienda', 'comunidad'].forEach(id => secObs.observe(document.getElementById(id)));

  const revObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => revObs.observe(el));

  /* inclinación sutil del cartucho del hero */
  const frame = $('#cartFrame');
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    const art = $('.hero__art');
    art.addEventListener('mousemove', e => {
      const r = art.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      frame.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    art.addEventListener('mouseleave', () => { frame.style.transform = ''; });
  }

  /* ---------- Teclado: "/" busca, Esc cierra, código Konami ---------- */
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let kpos = 0;
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (e.key === 'Escape') { closeCart(); closeModal(); setMenu(false); }
    if (e.key === '/' && !typing) { e.preventDefault(); focusSearch(); }
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kpos = k === KONAMI[kpos] ? kpos + 1 : (k === KONAMI[0] ? 1 : 0);
    if (kpos === KONAMI.length) {
      kpos = 0;
      toast('Código secreto', 'Di «CARTUCHO10» en caja: −10 % en tu compra', { ach: true, icon: '↑↑' });
      achieve('konami', 'Old school — conoces el código Konami');
    }
  });

  /* ---------- Init ---------- */
  renderGrid(); renderCart(); renderQuiz(); renderEvents();
})();
