(() => {
 const ticket = document.getElementById('WelcomeTicket');
 if (!ticket) return;
 let lastFocus;
 const show = focus => { ticket.hidden = false; if (focus) { lastFocus = document.activeElement; ticket.querySelector('[data-promo-close]').focus(); } };
 const dismiss = () => { ticket.hidden = true; try { sessionStorage.setItem('dh-welcome-ticket','seen'); } catch {} if (lastFocus?.isConnected) lastFocus.focus(); };
 document.addEventListener('click', event => { if (event.target.closest('[data-promo-open]')) show(true); if (event.target.closest('[data-promo-close],[data-promo-dismiss]')) dismiss(); });
 ticket.addEventListener('keydown', event => { if (event.key === 'Escape') dismiss(); });
 let seen = false; try { seen = sessionStorage.getItem('dh-welcome-ticket') === 'seen'; } catch {}
 if (!seen) setTimeout(() => { if (!document.querySelector('dialog[open]')) show(false); }, 1400);
})();
