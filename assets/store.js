(() => {
  const root = window.Shopify?.routes?.root || '/';
  const drawer = document.getElementById('CartDrawer');
  const content = drawer?.querySelector('[data-cart-content]');
  const status = document.getElementById('CartStatus');
  const offerData = JSON.parse(document.getElementById('CartDrawerOffers')?.textContent || '{"alltag":[],"relationships":[]}');
  const strings = JSON.parse(document.getElementById('CartDrawerStrings')?.textContent || '{}');
  const relationshipHandles = new Set(['nach-der-trennung','dating-ohne-spielchen','wieder-naherkommen','selbstwert-beim-dating','nahe-ohne-dich-zu-verlieren','bundle-beziehungen','bundle-dating-selbstwert','bundle-neustart-nach-trennung','bundle-nahe-beziehung','bundle-dating-neustart-selbstwert']);
  const conversion = JSON.parse(document.getElementById('ConversionStrings')?.textContent || '{}');
  let announceFrame;
  let mutating = false;
  let returnFocus;
  let currentOffers = [];

  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
  const money = (cents, currency = 'EUR') => new Intl.NumberFormat('de-DE', {style:'currency', currency}).format((Number(cents) || 0) / 100);
  const productHandle = item => item.handle || (item.url || '').split('/products/')[1]?.split('?')[0] || '';
  const announce = message => {
    if (!status) return;
    cancelAnimationFrame(announceFrame);
    status.textContent = '';
    announceFrame = requestAnimationFrame(() => { status.textContent = message; });
  };
  const updateCount = count => {
    document.querySelectorAll('[data-cart-count]').forEach(node => { node.textContent = count; });
    document.querySelectorAll('[data-cart-open]').forEach(node => node.setAttribute('aria-label', 'Warenkorb (' + count + ')'));
  };
  const getCart = async () => {
    const response = await fetch(root + 'cart.js', {headers:{Accept:'application/json'}});
    if (!response.ok) throw new Error('cart');
    return response.json();
  };
  const setBusy = state => { if (content) content.setAttribute('aria-busy', String(state)); };
  const drawerOffers = cart => window.DHBundleStrategy.plan(cart, Array.isArray(offerData) ? offerData : []);
  const offerMarkup = (offer,index) => '<article class="drawer-offer"><div class="drawer-offer-cover">' + (offer.image ? '<img src="' + escapeHtml(offer.image) + '" width="49" height="69" loading="lazy" alt="">' : '') + '</div><div><span>' + escapeHtml(offer.upgrade ? conversion.upgrade : strings.offerTag) + '</span><strong>' + escapeHtml(offer.title) + '</strong><em>' + money(Math.abs(offer.delta)) + (offer.upgrade ? ' ' + escapeHtml(offer.delta < 0 ? conversion.less : conversion.extra) : '') + '</em><small>' + escapeHtml(conversion.total) + ': ' + money(offer.price) + '</small><a href="' + escapeHtml(offer.url) + '">' + escapeHtml(conversion.detail) + '</a><small>' + escapeHtml(offer.upgrade ? conversion.replaceNote : conversion.addNote) + '</small><button type="button" class="drawer-add" data-bundle-upgrade="' + index + '">' + escapeHtml(offer.upgrade ? conversion.replace : strings.add) + ' →</button></div></article>';
  const lineMarkup = item => '<article class="drawer-line"><div>' + (item.image ? '<img src="' + escapeHtml(item.image) + '" width="65" height="92" alt="">' : '') + '</div><div><a href="' + escapeHtml(item.url || '#') + '">' + escapeHtml(item.product_title || item.title) + '</a><p>' + money(item.final_line_price ?? item.final_price, item.currency || 'EUR') + '</p><div class="drawer-quantity"><button type="button" data-cart-quantity data-line-key="' + escapeHtml(item.key) + '" data-quantity="' + Math.max(0, item.quantity - 1) + '" aria-label="' + escapeHtml(strings.decrease || '') + '">−</button><span>' + item.quantity + '</span><button type="button" data-cart-quantity data-line-key="' + escapeHtml(item.key) + '" data-quantity="' + (item.quantity + 1) + '" aria-label="' + escapeHtml(strings.increase || '') + '">+</button></div></div><button class="drawer-remove" type="button" data-cart-quantity data-line-key="' + escapeHtml(item.key) + '" data-quantity="0" aria-label="' + escapeHtml(strings.remove || '') + '">×</button></article>';
  const renderCart = cart => {
    if (!content) return;
    const focused = content.contains(document.activeElement);
    updateCount(cart.item_count);
    if (!cart.item_count) {
      content.innerHTML = '<div class="drawer-empty"><p>' + escapeHtml(strings.empty || '') + '</p><button class="button" type="button" data-cart-close>' + escapeHtml(strings.continue || '') + ' <span aria-hidden="true">→</span></button></div>';
      return;
    }
    const offers = drawerOffers(cart);
    currentOffers = offers;
    const savings = Math.max(0, cart.original_total_price - cart.total_price);
    const discountMarkup = savings ? '<div class="cart-discount"><span>' + escapeHtml(strings.savings) + '</span><strong>−' + money(savings,cart.currency) + '</strong></div>' : '';
    const upsell = offers.length ? '<aside class="drawer-upsells"><div class="drawer-upsell-heading"><div><span class="eyebrow">' + escapeHtml(strings.moreKicker || '') + '</span><h3>' + escapeHtml(strings.moreTitle || '') + '</h3></div></div><div class="drawer-offer-grid">' + offers.map(offerMarkup).join('') + '</div></aside>' : '';
    content.innerHTML = '<div class="drawer-lines">' + cart.items.map(lineMarkup).join('') + '</div>' + upsell + '<footer class="drawer-footer">' + discountMarkup + '<div class="drawer-total"><span>' + escapeHtml(strings.total || '') + '</span><strong>' + money(cart.total_price, cart.currency || 'EUR') + '</strong></div><p>' + escapeHtml(strings.delivery || '') + '</p><form action="' + root + 'cart" method="post"><button type="submit" name="checkout" class="button full">' + escapeHtml(strings.checkout || '') + ' <span aria-hidden="true">→</span></button></form><a class="text-link" href="' + root + 'cart">' + escapeHtml(strings.cartPage || '') + ' <span aria-hidden="true">→</span></a></footer>';
    if (focused && drawer.open) drawer.querySelector('[data-cart-close]')?.focus();
  };
  const openDrawer = async () => {
    if (!drawer || !content) return;
    if (!drawer.open) { returnFocus = document.activeElement; drawer.showModal(); }
    setBusy(true);
    try { renderCart(await getCart()); } catch { window.location.assign(root + 'cart'); } finally { setBusy(false); }
  };
  const closeDrawer = () => { if (drawer?.open) drawer.close(); };
  drawer?.addEventListener('close', () => { if (returnFocus?.isConnected) returnFocus.focus(); });
  const showError = () => { announce(conversion.error); let node = document.querySelector('.cart-error'); if (!node) { node = document.createElement('p'); node.className = 'cart-error'; node.setAttribute('role','alert'); (drawer?.open ? content : document.querySelector('.buy-form') || document.body).append(node); } node.textContent = conversion.error; };
  const request = async (path,body) => { const response = await fetch(root + path,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)}); if (!response.ok) throw new Error('cart'); return response.json(); };
  const upgradeBundle = async index => {
    if (mutating) return;
    const expected = currentOffers[index];
    if (!expected) return;
    mutating = true; setBusy(true);
    try {
      const cart = await getCart();
      const fresh = drawerOffers(cart).find(offer => offer.variant === expected.variant);
      if (!fresh || fresh.replace.join() !== expected.replace.join() || fresh.delta !== expected.delta) { renderCart(cart); return; }
      await request('cart/add.js',{items:[{id:fresh.variant,quantity:1}]});
      if (fresh.replace.length) {
        try { await request('cart/update.js',{updates:Object.fromEntries(fresh.replace.map(key=>[key,0]))}); }
        catch (error) { const state = await getCart(); if (fresh.replace.some(key => state.items.some(item => item.key === key))) { const added = state.items.find(item => Number(item.variant_id) === Number(fresh.variant)); if (added) await request('cart/change.js',{id:added.key,quantity:0}); throw error; } }
      }
      if (document.querySelector('[data-cart-page-offers]') && !drawer.open) { window.location.reload(); return; }
      await refreshDrawer(strings.updated);
    } catch { try { renderCart(await getCart()); } catch {} showError(); } finally { mutating = false; setBusy(false); }
  };
  const refreshDrawer = async message => {
    setBusy(true);
    try { renderCart(await getCart()); if (message) announce(message); } finally { setBusy(false); }
  };
  const addItem = async id => {
    if (mutating) return; mutating = true;
    setBusy(true);
    try {
      const response = await fetch(root + 'cart/add.js', {method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:[{id:Number(id),quantity:1}]})});
      if (!response.ok) throw new Error('add');
      if (!drawer.open) { returnFocus = document.activeElement; drawer.showModal(); }
      await refreshDrawer(strings.added);
    } catch { showError(); } finally { mutating = false; setBusy(false); }
  };
  const changeItem = async (key, quantity) => {
    if (mutating) return; mutating = true;
    setBusy(true);
    try {
      const response = await fetch(root + 'cart/change.js', {method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({id:key,quantity:Number(quantity)})});
      if (!response.ok) throw new Error('change');
      await refreshDrawer(strings.updated);
    } catch { showError(); } finally { mutating = false; setBusy(false); }
  };

  const cartPageOffers = document.querySelector('[data-cart-page-offers]');
  if (cartPageOffers) getCart().then(cart => { currentOffers = drawerOffers(cart); cartPageOffers.innerHTML = currentOffers.map(offerMarkup).join(''); }).catch(() => {});

  document.addEventListener('click', async event => {
    const bundleButton = event.target.closest('[data-bundle-upgrade]');
    if (bundleButton) { event.preventDefault(); await upgradeBundle(Number(bundleButton.dataset.bundleUpgrade)); return; }
    const open = event.target.closest('[data-cart-open]');
    if (open) { event.preventDefault(); openDrawer(); return; }
    const close = event.target.closest('[data-cart-close]');
    if (close) { closeDrawer(); return; }
    if (event.target === drawer) { closeDrawer(); return; }
    const quantity = event.target.closest('[data-cart-quantity]');
    if (quantity) { event.preventDefault(); await changeItem(quantity.dataset.lineKey, quantity.dataset.quantity); return; }
    const add = event.target.closest('[data-cart-add]');
    if (add) { event.preventDefault(); await addItem(add.dataset.variantId); return; }

    const upgrade = event.target.closest('[data-old-key][data-new-id]');
    if (!upgrade) return;
    const error = upgrade.closest('.cart-upgrade').querySelector('.upgrade-error');
    upgrade.disabled = true;
    error.hidden = true;
    try {
      const current = await getCart();
      if (current.items.length !== 1 || current.item_count !== 1 || current.items[0].key !== upgrade.dataset.oldKey) { window.location.reload(); return; }
      const response = await fetch(root + 'cart/update.js', {method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({updates:{[upgrade.dataset.oldKey]:0,[upgrade.dataset.newId]:1}})});
      if (!response.ok) throw new Error('upgrade');
      window.location.assign(root + 'cart');
    } catch {
      error.hidden = false;
      upgrade.disabled = false;
    }
  });

  document.addEventListener('submit', async event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.matches('form[action*="/cart/add"]')) return;
    if (!event.submitter?.classList.contains('button')) return;
    event.preventDefault();
    const id = new FormData(form).get('id');
    if (id) { const button = event.submitter; button.disabled = true; button.setAttribute('aria-busy','true'); try { await addItem(id); } finally { button.disabled = false; button.removeAttribute('aria-busy'); } }
  });
})();


(() => {
 const primary = document.getElementById('PrimaryBuy');
 const sticky = document.querySelector('.mobile-buy');
 if (!primary || !sticky || !('IntersectionObserver' in window)) return;
 new IntersectionObserver(([entry]) => { sticky.classList.toggle('is-visible', !entry.isIntersecting && entry.boundingClientRect.bottom < 0); }).observe(primary);
})();
