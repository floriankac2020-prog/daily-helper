(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const supported = typeof Element.prototype.animate === 'function';
  const enabled = () => supported && !preference.matches && !window.Shopify?.designMode;
  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const active = new Set();
  const registered = new WeakSet();
  const disclosures = new WeakMap();
  const play = (element, frames, options = {}) => {
    if (!enabled() || !element.isConnected) return null;
    const animation = element.animate(frames, { duration: 300, easing: ease, ...options });
    active.add(animation);
    animation.finished.then(() => active.delete(animation), () => active.delete(animation));
    return animation;
  };
  const revealSelector = '.problem-option, .excerpt-card, .topic-card, .product-card, .method-steps > li, .preview-grid > figure, .trust-reasons > div, .faq-list > details, .editorial-bundle, [data-reveal] > .section-heading';
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    let order = 0;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      if (!entry.target.contains(document.activeElement)) {
        play(entry.target, [{ opacity: 0.12, translate: '0 16px' }, { opacity: 1, translate: '0 0' }], { duration: 400, delay: Math.min(order++, 5) * 45 });
      }
    });
  }, { threshold: 0.08 }) : null;
  const register = root => {
    root.querySelectorAll(revealSelector).forEach(element => {
      if (registered.has(element)) return;
      registered.add(element);
      if (enabled() && element.getBoundingClientRect().top >= window.innerHeight && observer) observer.observe(element);
    });
  };
  register(document);
  document.addEventListener('shopify:section:load', event => register(event.target));
  document.addEventListener('click', event => {
    if (!enabled() || !(event.target instanceof Element)) return;
    const summary = event.target.closest('.product-disclosure > summary, .faq-list > details > summary, .bundle-contents > summary');
    if (!summary || event.target.closest('a, button, input, select')) return;
    const detail = summary.parentElement;
    event.preventDefault();
    const previous = disclosures.get(detail);
    const expanded = !(previous ? previous.expanded : detail.open);
    const from = detail.getBoundingClientRect().height;
    if (previous?.animation) previous.animation.cancel();
    detail.style.height = '';
    detail.style.overflow = '';
    detail.open = true;
    const to = expanded ? detail.getBoundingClientRect().height : summary.getBoundingClientRect().height + parseFloat(getComputedStyle(detail).borderTopWidth || 0) + parseFloat(getComputedStyle(detail).borderBottomWidth || 0);
    detail.style.overflow = 'hidden';
    const animation = play(detail, [{ height: from + 'px' }, { height: to + 'px' }], { duration: expanded ? 240 : 150 });
    const state = { expanded, animation };
    disclosures.set(detail, state);
    const finish = () => {
      if (disclosures.get(detail) !== state) return;
      detail.open = expanded;
      detail.style.height = '';
      detail.style.overflow = '';
      disclosures.delete(detail);
    };
    if (animation) animation.finished.then(finish, finish);
    else finish();
  });
  const cart = document.getElementById('CartDrawer');
  const cartContent = cart?.querySelector('[data-cart-content]');
  if (cartContent) new MutationObserver(() => {
    if (!cart.open || !enabled()) return;
    cartContent.querySelectorAll('.drawer-line, .drawer-offer').forEach((element, index) => {
      play(element, [{ opacity: 0.35, translate: '8px 0' }, { opacity: 1, translate: '0 0' }], { duration: 230, delay: Math.min(index, 3) * 35 });
    });
  }).observe(cartContent, { childList: true });
  document.querySelectorAll('[data-cart-count]').forEach(badge => {
    let count = Number(badge.textContent);
    new MutationObserver(() => {
      const next = Number(badge.textContent);
      if (next > count) play(badge, [{ scale: '1' }, { scale: '1.22', offset: 0.4 }, { scale: '1' }], { duration: 260 });
      count = next;
    }).observe(badge, { childList: true, characterData: true, subtree: true });
  });
  const announcement = document.querySelector('.announcement');
  if (announcement && 'IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
    document.documentElement.classList.toggle('has-scrolled', !entry.isIntersecting);
  }).observe(announcement);
  preference.addEventListener('change', () => {
    if (preference.matches) {
      observer?.disconnect();
      active.forEach(animation => animation.cancel());
    }
  });
  window.addEventListener('pagehide', () => active.forEach(animation => animation.cancel()));
})();
