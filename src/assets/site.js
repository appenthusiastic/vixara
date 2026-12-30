// Vixara site script. Each block runs only on pages that contain its element.
(() => {
document.documentElement.classList.add('js');
const store = { set(v){ window.__rfq = v; try{ sessionStorage.setItem('rfq', JSON.stringify(v)); }catch{} },
  get(){ if(window.__rfq) return window.__rfq; try{ return JSON.parse(sessionStorage.getItem('rfq')) || {}; }catch{ return {}; } } };
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

document.addEventListener('click', e => {
  const b = e.target.closest('.burger');
  if (b) { const n = $('nav.main'), o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); return; }
  const a = e.target.closest('a[data-product],a[data-dest]');
  if (a) store.set({ product: a.dataset.product || '', dest: a.dataset.dest || '', spec: a.dataset.spec || '' });
});

window.vixaraInit = () => {
  $('nav.main')?.classList.remove('open');
  // Home page: request box, route, duty check and country threads
  window.vixaraJourney?.();
  const ck = $('#checker');
  if (ck) {
    const D = JSON.parse($('#trade-data').textContent), p = $('#ck-product'), d = $('#ck-dest'), out = $('#ck-answer'), go = $('#ck-go'), ask = $('#ask'), say = $('#ask-out');
    const pack = parts => parts.map(([h, t]) => { const x = document.createElement('div'), a = document.createElement('h3'), b = document.createElement('p'); a.textContent = h; b.textContent = t; x.append(a, b); return x; });
    let typed = '';
    const show = () => {
      const pr = D.products.find(x => x.slug === p.value), de = D.destinations.find(x => x.id === d.value);
      const duty = (pr.dutyNote || {})[de.id] || de.line, air = pr.slug === 'lab-grown-diamonds-jewellery';
      out.replaceChildren(...pack([
        [de.status === 'force' ? 'Agreement in force' : 'Agreement not in force yet', de.pact + ' (' + de.since + '). ' + duty],
        ['Product rules: ' + de.name, pr.rules[de.rule] || 'We confirm the product rules for this market with your enquiry.'],
        ['Indian export side', pr.india + '. HS code to start from: ' + pr.hs + '.']]));
      $('#ck-title').textContent = pr.name + ' to ' + (/^United|^European/.test(de.name) ? 'the ' : '') + de.name;
      const tx = $$('.j-text');
      tx[0].textContent = 'First check: ' + pr.check + '. ' + pr.pack;
      tx[1].textContent = 'The sealed goods travel to the port. Usual route for this product: ' + pr.port + '.' + (air ? ' High-value parcels normally fly, but the steps are the same.' : '');
      tx[4].textContent = 'Example port: ' + de.port + '. ' + duty;
      $('#j-port').textContent = de.port;
      $$('.threads g[data-d]').forEach(g => { const on = g.dataset.d === de.id; g.classList.toggle('on', on); g.setAttribute('aria-pressed', on); });
      $('#r-info').replaceChildren(...pack([[de.name, de.pact + ' (' + de.since + '). ' + de.line]]));
      go.dataset.product = pr.name; go.dataset.dest = de.name;
      if (typed) go.dataset.spec = typed; else delete go.dataset.spec;
    };
    const has = (text, words) => words.split(',').filter(w => new RegExp('(^|[^a-z0-9])' + w.replace(/[.]/g, '\\.') + '($|[^a-z0-9])').test(text)).sort((a, b) => b.length - a.length)[0];
    const best = (list, text) => list.map(x => [x, has(text, x.words)]).filter(x => x[1]).sort((a, b) => b[1].length - a[1].length)[0]?.[0];
    ask.onsubmit = e => { e.preventDefault(); const raw = $('#ask-text').value.trim(); if (!raw) { say.textContent = 'Type a product and a place first, for example: turmeric to Dubai.'; $('#ask-text').focus(); return; }
      const text = raw.toLowerCase(), pr = best(D.products, text), de = best(D.destinations, text); typed = raw;
      if (pr) p.value = pr.slug; if (de) d.value = de.id; show();
      say.textContent = pr && de ? 'Showing ' + pr.name.toLowerCase() + ' to ' + de.name + '. Your words go into the enquiry.' : pr ? 'Product found. Choose the country below, or send the enquiry as you wrote it.' : de ? 'Country found. Choose the closest product below, or send the enquiry as you wrote it.' : 'We could not match that here. Choose below, or press “Ask for a quote” and we will check it.';
      if (!pr) go.dataset.product = ''; if (!de) go.dataset.dest = '';
      if (pr && de) { window.vixaraJourneyRestart?.(); $('#journey').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } };
    p.onchange = d.onchange = () => { typed = ''; show(); };
    $$('.threads g[data-d]').forEach(g => { const pick = () => { d.value = g.dataset.d; show(); }; g.onclick = pick; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } }; });
    show();
  }
  // Product search
  const f = $('#find');
  if (f) f.oninput = () => { const q = f.value.trim().toLowerCase().split(/\s+/); let n = 0;
    $$('.swatches li').forEach(li => { const ok = q.every(w => li.dataset.k.includes(w)); li.hidden = !ok; n += ok; }); $('#none').hidden = n > 0; };
  // Landed cost
  const lc = $('#lc');
  if (lc) { const v = i => Math.max(0, parseFloat($('#' + i).value) || 0);
    const calc = () => { const goods = v('lc-price') * v('lc-qty'), cif = goods + v('lc-freight') + v('lc-ins');
      const base = $('#lc-basis').value === 'fob' ? goods : cif, duty = base * v('lc-duty') / 100;
      const tax = (cif + duty) * v('lc-tax') / 100, total = cif + duty + v('lc-local'), q = v('lc-qty');
      const m = x => x.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      $('#o-cif').textContent = m(cif); $('#o-duty').textContent = m(duty); $('#o-total').textContent = m(total);
      $('#o-unit').textContent = q ? m(total / q) : 'Enter a quantity'; $('#o-tax').textContent = m(tax); };
    lc.oninput = calc; lc.onsubmit = e => e.preventDefault(); calc(); }
  // Enquiry form
  const r = $('#rfq');
  if (r) { const s = store.get();
    if (s.product && !r.product.value) r.product.value = s.product; if (s.dest && !r.destination.value) r.destination.value = s.dest; if (s.spec && !r.spec.value) r.spec.value = s.spec;
    r.onsubmit = async e => { e.preventDefault(); if (r.website.value) return;
      const rows = [['Requirement','type'],['Product','product'],['Quantity','quantity'],['Destination','destination'],['Delivery terms','terms'],['Needed by','date'],['Specification','spec'],['Name','name'],['Company','company'],['Email','email'],['Phone or WhatsApp','phone']]
        .filter(([, k]) => r[k].value.trim()).map(([l, k]) => l + ': ' + r[k].value.trim());
      const subject = 'Enquiry: ' + r.product.value + (r.destination.value ? ' to ' + r.destination.value : ''), text = rows.join('\n'), ep = r.dataset.endpoint, out = $('#rfq-out');
      out.hidden = false;
      if (ep) { const st = $('#rfq-status'), b = $('button[type=submit]', r); b.disabled = true; st.textContent = 'Sending your enquiry…';
        try { const fd = new FormData(r); fd.append('subject', subject); const res = await fetch(ep, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }); if (!res.ok) throw 0;
          st.textContent = 'Enquiry sent. We will reply to ' + r.email.value + '.'; r.reset(); b.disabled = false; return; } catch { b.disabled = false; st.textContent = 'The form could not be sent. Use one of the options below instead.'; } }
      else $('#rfq-status').textContent = 'Your enquiry is ready. Send it with one of these options.';
      $('#rfq-text').textContent = text; $('#rfq-ways').hidden = false;
      $('#rfq-mail').href = 'mailto:' + r.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
      const w = $('#rfq-wa'); if (w) w.href = 'https://wa.me/' + r.dataset.wa + '?text=' + encodeURIComponent(subject + '\n' + text);
      $('#rfq-copy').onclick = async ev => { try { await navigator.clipboard.writeText(text); ev.target.textContent = 'Enquiry copied'; } catch { ev.target.textContent = 'Select the text above to copy'; } };
      out.scrollIntoView({ block: 'nearest' }); }; }
};
window.vixaraInit();
})();
