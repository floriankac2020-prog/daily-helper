const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');let c={window:{}};vm.runInNewContext(fs.readFileSync('assets/bundle-strategy.js','utf8'),c);const {plan}=c.window.DHBundleStrategy;
const offer=(handle,price)=>({handle,price,variant:handle});const offers=[offer('bundle-fokus',2499),offer('bundle-neustart',2999),offer('bundle-komplett',4499),offer('bundle-feierabend',2499)];const line=(handle,price=1499,quantity=1)=>({handle,key:handle,final_line_price:price,quantity});
let p=plan({items:[line('schluss-mit-aufschieben')]},offers);assert.equal(p[0].handle,'bundle-fokus');assert.equal(p[0].delta,1000);assert.deepEqual(Array.from(p[0].replace),['schluss-mit-aufschieben']);
p=plan({items:[line('bundle-fokus',2499)]},offers);assert.equal(p[0].handle,'bundle-neustart');assert.equal(p[0].delta,500);
p=plan({items:[line('bundle-komplett',4499)]},offers);assert.equal(p.length,0);
p=plan({items:[line('bundle-neustart',2999)]},offers);assert(!p.some(x=>x.handle==='bundle-fokus'));assert.equal(p[0].handle,'bundle-komplett');
p=plan({items:[line('schluss-mit-aufschieben'),line('fokus-statt-scrollen')]},offers);assert.equal(p[0].handle,'bundle-fokus');assert.equal(p[0].delta,-499);
p=plan({items:[line('schluss-mit-aufschieben',2998,2)]},offers);assert(!p.some(x=>x.upgrade));
p=plan({items:[{...line('schluss-mit-aufschieben'),properties:{gift:'yes'}}]},offers);assert(!p.some(x=>x.upgrade));
p=plan({items:[line('ruhe-im-kopf')]},offers);assert.equal(p[0].handle,'bundle-feierabend');
console.log('8 bundle selection, price, overlap and protected-line scenarios passed');
const campaignOffers=offers.map(o=>({...o,price:Math.ceil(o.price*.7)}));
p=plan({items:[line('schluss-mit-aufschieben',1050)]},campaignOffers);assert.equal(p[0].handle,'bundle-fokus');assert.equal(p[0].delta,700);
p=plan({items:[line('bundle-fokus',1750)]},campaignOffers);assert.equal(p[0].handle,'bundle-neustart');assert.equal(p[0].delta,350);
console.log('2 active 30-percent campaign upgrade scenarios passed');

p=plan({items:[line('schluss-mit-aufschieben',1499)],items_subtotal_price:1499,total_price:1050},campaignOffers);assert.equal(p[0].delta,700);console.log('Order-level discount allocation scenario passed');
