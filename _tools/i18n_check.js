// يفتح الموقع بالإنجليزي ويطلّع كل نص عربي لسه ظاهر (عشان يتضاف في i18n-en.js)
// node _tools/i18n_check.js [out.json]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const root=path.resolve(__dirname,'..');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({locale:'en-US',viewport:{width:390,height:900}});
const p=await ctx.newPage();await p.route(/fonts\.g|googletagmanager/,r=>r.abort());
const errs=[];p.on('pageerror',e=>errs.push(e.message));
const found={};
const grab=async(where)=>{const r=await p.evaluate(()=>{const AR=/[؀-ۿ]/,o=[];
 const w=document.createTreeWalker(document.documentElement,5);let n;
 while((n=w.nextNode())){
  if(n.nodeType===3){const pn=n.parentNode;if(!pn||/SCRIPT|STYLE|NOSCRIPT/.test(pn.nodeName)||pn.closest('[data-noi18n]'))continue;
   const t=n.nodeValue.replace(/\s+/g,' ').trim();if(AR.test(t))o.push(t)}
  else{for(const a of ['alt','aria-label','placeholder','title'])if(AR.test(n.getAttribute(a)||'')&&!n.closest('[data-noi18n]'))o.push(n.getAttribute(a).replace(/\s+/g,' ').trim());
   const h=n.getAttribute('href')||'';if(h.includes('wa.me')&&h.includes('text=')){try{const t=decodeURIComponent(h.split('text=')[1].split('&')[0]);t.split('\n').forEach(l=>{if(AR.test(l))o.push(l.trim())})}catch(e){}}
   if(n.tagName==='OPTION'&&AR.test(n.value))o.push(n.value)}}
 if(AR.test(document.title))o.push(document.title);return o});
 r.forEach(t=>{found[t]=found[t]||where})};
const extra=process.argv[3]?process.argv[3].split(','):[];
const files=['index.html'];
await p.goto('file://'+root+'/index.html#home');await p.waitForTimeout(600);
const routes=await p.evaluate(()=>['#home','#offers-all','#search','#calc','#brands','#book','#all',...CATS.map(c=>'#c-'+c.id),...Object.keys(TYPES).map(t=>{const x=PRODUCTS.find(p=>p.t===t&&LIVE(p));const c=x&&CATS.find(c=>c.match.includes(x.cat));return c?'#c-'+c.id+'/'+t:null}).filter(Boolean),...BRANDS.map(b=>'#b-'+b.id),...PRODUCTS.map(x=>'#p-'+x.id)]);
for(const r of routes){await p.evaluate(r=>{location.hash=r},r);await p.waitForTimeout(r.startsWith('#p-')?15:120);await grab(r)}
// menu + cart
await p.evaluate(()=>{location.hash='#p-'+PRODUCTS.find(x=>x.p).id});await p.waitForTimeout(100);
await p.evaluate(()=>{const b=document.querySelector('[data-add]');b&&b.click();document.getElementById('cartBtn').click();document.getElementById('menuBtn').click()});await p.waitForTimeout(200);await grab('cart/menu');
await p.evaluate(()=>{const s=document.getElementById('sendWa');s&&s.click()});await p.waitForTimeout(100);await grab('cart-send');
// static pages
if(process.argv.includes('--static')){const g=require('fs').readdirSync(root+'/services').map(f=>'services/'+f).concat(fs.readdirSync(root+'/areas').map(f=>'areas/'+f)).concat(fs.readdirSync(root+'/policies').map(f=>'policies/'+f)).concat(fs.readdirSync(root+'/p').map(f=>'p/'+f));
 for(const f of g){await p.goto('file://'+root+'/'+f);await p.waitForTimeout(40);await grab(f)}}
const out=process.argv[2]||'/tmp/i18n_missing.json';
fs.writeFileSync(out,JSON.stringify(found,null,0));
console.log('missing',Object.keys(found).length,'errors',errs.length,errs.slice(0,5));await b.close()})();
