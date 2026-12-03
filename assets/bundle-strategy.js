(() => {
 const members = {"bundle-fokus": ["schluss-mit-aufschieben", "fokus-statt-scrollen"], "bundle-feierabend": ["ruhe-im-kopf", "nein-sagen-ohne-schlechtes-gewissen"], "bundle-neustart": ["schluss-mit-aufschieben", "fokus-statt-scrollen", "kleine-schritte"], "bundle-komplett": ["ruhe-im-kopf", "schluss-mit-aufschieben", "fokus-statt-scrollen", "nein-sagen-ohne-schlechtes-gewissen", "kleine-schritte"], "bundle-dating-selbstwert": ["dating-ohne-spielchen", "selbstwert-beim-dating"], "bundle-neustart-nach-trennung": ["nach-der-trennung", "selbstwert-beim-dating"], "bundle-nahe-beziehung": ["wieder-naherkommen", "nahe-ohne-dich-zu-verlieren"], "bundle-dating-neustart-selbstwert": ["nach-der-trennung", "dating-ohne-spielchen", "selbstwert-beim-dating"], "bundle-beziehungen": ["nach-der-trennung", "dating-ohne-spielchen", "wieder-naherkommen", "selbstwert-beim-dating", "nahe-ohne-dich-zu-verlieren"]};
 const coveredBy = handle => members[handle] || [handle];
 const plan = (cart, offers) => {
  const covered = new Set(cart.items.flatMap(item => coveredBy(item.handle)));
  return offers.flatMap(offer => {
   const books = members[offer.handle];
   if (!books || cart.items.some(item => item.handle === offer.handle)) return [];
   const overlaps = books.some(book => covered.has(book));
   const lines = cart.items.filter(item => coveredBy(item.handle).some(book => books.includes(book)));
   if (overlaps && lines.some(item => item.quantity !== 1 || item.selling_plan_allocation || Object.keys(item.properties || {}).length || !coveredBy(item.handle).every(book => books.includes(book)))) return [];
   const lineCredit = lines.reduce((sum,item) => sum + item.final_line_price,0);
   const credit = cart.items_subtotal_price > 0 && cart.total_price < cart.items_subtotal_price ? Math.round(lineCredit * cart.total_price / cart.items_subtotal_price) : lineCredit;
   const delta = offer.price - credit;
   if (!overlaps && delta <= 0) return [];
   if (books.every(book => covered.has(book)) && delta >= 0) return [];
   return [{...offer, replace:lines.map(item=>item.key), delta, books, upgrade:overlaps}];
  }).sort((a,b) => Number(b.upgrade)-Number(a.upgrade) || a.delta-b.delta).slice(0,2);
 };
 window.DHBundleStrategy = {members, coveredBy, plan};
})();
