(function () {
'use strict';
const B = { wa: '2348168876598', waShow: '+234 816 887 6598', waLink: 'https://wa.me/message/SDJQHAFSVJO7B1', tiktok: 'https://www.tiktok.com/@luxeshortletndrentals' };
const IC = {
  shield: '<path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z"/><path d="M9 12l2 2 4-4"/>', bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  wifi: '<path d="M2.500 9a14 14 0 0119 0M5.500 12.500a9.500 9.500 0 0113 0M8.700 16a5 5 0 016.600 0"/><circle cx="12" cy="19" r=".6"/>', play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.500l5 3.500-5 3.500z"/>',
  sparkle: '<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>', car: '<path d="M5 16l1.500-5a2 2 0 011.900-1.400h7.200a2 2 0 011.900 1.400L19 16M4 16h16v3H4zM7 19v1.500M17 19v1.500"/>',
  kitchen: '<path d="M6 3v7a2 2 0 002 2v9M10 3v7M8 3v7M17 3c-2 2-2 6 0 8v10"/>', pool: '<path d="M3 17c2 0 2-1.500 4.500-1.500S10 17 12 17s2.500-1.500 4.500-1.500S19 17 21 17M3 21c2 0 2-1.500 4.500-1.500S10 21 12 21s2.500-1.500 4.500-1.500S19 21 21 21M8 14V6a2 2 0 014 0M16 14V6a2 2 0 00-4 0"/>',
  gym: '<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>', cinema: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M7 6l3 4M12 6l3 4M17 6l3 4"/>', wine: '<path d="M8 3h8l-1 7a3 3 0 01-6 0zM12 13v7M8 21h8"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>', pad: '<path d="M7 9h10a4 4 0 014 4l-1 4a2 2 0 01-3.500 1L15 16H9l-1.500 2a2 2 0 01-3.500-1l-1-4a4 4 0 014-4zM8 12v2M7 13h2M16 12h.01M18 13h.01"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19c3-5 6-7 9-8"/>', door: '<path d="M6 21V4a1 1 0 011-1h10a1 1 0 011 1v17M4 21h16M14 12h.01"/>', drop: '<path d="M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13.500" r="4"/><path d="M7.500 6.500h2"/>', bed: '<path d="M3 19v-8a2 2 0 012-2h14a2 2 0 012 2v8M3 15.500h18M7 9V7.500A1.500 1.500 0 018.500 6h2A1.500 1.500 0 0112 7.500V9"/>',
  curtain: '<path d="M4 4h16M6 4c0 6-2 10-2 16M10 4c0 6 1 10 1 16M18 4c0 6 2 10 2 16M14 4c0 6-1 10-1 16"/>', mirror: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M10 8l3-2"/>', snow: '<path d="M12 3v18M4 7.500l16 9M20 7.500l-16 9"/>',
  star: '<path d="M12 3l2.600 5.600 6 .7-4.500 4.100 1.200 6L12 16.400l-5.300 3 1.200-6L3.400 9.300l6-.7z"/>', pin: '<path d="M12 21s7-6.200 7-11a7 7 0 10-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>', badge: '<path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6zM9 12l2 2 4-4"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', menu: '<path d="M4 8h16M4 16h16"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  wa: '<path d="M20 12a8 8 0 01-11.800 7L4 20l1.200-4A8 8 0 1120 12z"/><path d="M9.200 8.800c-.3 1.600 1.500 4.300 4 5.200l1.500-1.200-1.600-1-.9.600c-.7-.3-1.300-.9-1.600-1.600l.6-.9-1-1.600z"/>',
  tiktok: '<path d="M14 3v11.500a3.500 3.500 0 11-3.500-3.500M14 3c.3 2.400 2 4 4.500 4.200"/>', calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', home: '<path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z"/>',
  phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>', gen: '<rect x="3" y="8" width="18" height="10" rx="2"/><path d="M7 8V6M17 8V6M10 11l-1.500 2H12l-1.500 2"/>', sofa: '<path d="M5 11V8a2 2 0 012-2h10a2 2 0 012 2v3M3 13a2 2 0 014 0v1h10v-1a2 2 0 014 0v5H3z"/>'
};
const I = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const F = {
  gated: ['shield', 'Gated and secured estate'], power: ['bolt', '24 hours electricity'], house: ['sparkle', 'Housekeeping'], netflix: ['play', 'Netflix'], wifi: ['wifi', 'Super fast Wi-Fi'],
  parking: ['car', 'Ample parking space'], kitchen: ['kitchen', 'Fully equipped kitchen'], photo: ['cam', 'Tastefully furnished, perfect for pictures'], pool: ['pool', 'Swimming pool'],
  cellar: ['wine', 'Wine cellar'], cinema: ['cinema', 'Cinema'], red: ['cinema', 'Red room'], gym: ['gym', 'Gym'], outdoor: ['sofa', 'Beautiful outdoor seating area'], tvs: ['tv', 'Smart TVs in living room and bedroom'],
  mirror: ['mirror', 'Full length mirror in bedroom'], sdoor: ['door', 'Smart door'], spa: ['leaf', 'Spa services on request'], valet: ['car', 'Valet or self parking'], mattress: ['bed', 'Imported high quality mattress'],
  gen: ['gen', '24 hours power with automatic generator switch-over'], g5: ['wifi', 'Fast, reliable 5G internet'], washer: ['washer', 'Washing machine and dryer'], ro: ['drop', 'Very clean water, reverse osmosis treatment'],
  ps5: ['pad', 'PS5'], curtain: ['curtain', 'Auto-slide curtains'], ac: ['snow', 'Fully air conditioned'], dstv: ['tv', 'DSTV'], water: ['drop', 'Clean water'], bband: ['wifi', 'High-speed broadband internet'],
  cpark: ['car', 'Private car park'], sec24: ['shield', '24-hour power supply and security'], stv: ['tv', 'Smart TVs']
};
const UNITS = [
  { id: 'luxe-studio', name: 'Luxe Studio', type: 'Studio Apartment', loc: 'Lekki, Lagos', rate: 110000, caution: 50000, tag: 'Perfect for pictures', video: 'vid/lux.mp4', img: [1, 2, 3, 4, 5, 6].map(n => `img/lux-${n}.jpg`),
    blurb: 'Enjoy a relaxing stay in our beautiful studio apartment. Tastefully furnished and nestled in a serene environment.', feats: ['gated', 'power', 'house', 'netflix', 'wifi', 'parking', 'kitchen', 'photo'] },
  { id: 'terrace-duplex', name: 'Terrace Duplex', type: 'Deluxe 2 Bedroom Terrace Duplex', loc: 'MIJL Ikate, Lekki', rate: 200000, caution: 100000, decRate: 310000, tag: 'Pool and cinema', video: 'vid/dup.mp4', img: [1, 2, 3, 4, 5, 6, 7, 8].map(n => `img/dup-${n}.jpg`),
    blurb: 'A two bedroom terrace duplex with a swimming pool, a wine cellar and a red-lit private cinema, set in a gated estate in Ikate.', feats: ['gated', 'power', 'pool', 'cellar', 'cinema', 'red', 'wifi', 'kitchen'] },
  { id: 'sweet-one-bed', name: 'Sweet 1 Bedroom', type: 'Newly launched 1 Bedroom Deluxe', loc: 'Off Admiralty Way, Lekki Phase 1', rate: 150000, caution: 50000, tag: 'Pool, gym and PS-ready', video: 'vid/one.mp4', img: [1, 2, 3, 4, 5, 6, 7, 8].map(n => `img/one-${n}.jpg`),
    blurb: 'Newly launched 1 bedroom deluxe apartment with a swimming pool and a gym, in a gated estate off Admiralty Way.', feats: ['photo', 'pool', 'gym', 'outdoor', 'tvs', 'mirror', 'sdoor', 'house', 'spa', 'valet', 'mattress', 'gen', 'g5', 'kitchen', 'washer', 'ro', 'gated'] },
  { id: 'cinema-suite', name: 'Cinema Suite', type: 'Luxury Apartment with Private Cinema', loc: 'Lekki Phase 1', rate: 150000, caution: 100000, tag: 'Private cinema', video: '', img: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `img/cin-${n}.jpg`),
    blurb: 'Marble bathrooms, a grey-toned lounge and a private recliner cinema, fully air conditioned with 24-hour power and security.', feats: ['bband', 'curtain', 'cinema', 'kitchen', 'ps5', 'stv', 'ac', 'sec24', 'water', 'dstv', 'house', 'cpark', 'netflix', 'washer'] }
];
const FLEET = [
  { id: 'gle63s', name: 'Mercedes-AMG GLE 63 S', year: 2024, cls: 'Executive SUV', price: 280000, escort: true, video: 'vid/car.mp4', poster: 'img/car-1.jpg', note: 'Available to rent. N280,000 per day, with Mopol (police escort).' }
];
const CLASSES = ['Executive SUV', 'Executive Sedan', 'Basic SUV', 'Basic Sedan', 'Vans and Buses'];
const AREAS = ['Lekki', 'Victoria Island', 'Ikoyi', 'Ikeja and Airport', 'Other Lagos', 'Outside Lagos (nationwide)'];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₦' + Math.round(n).toLocaleString('en-NG');
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const todayISO = () => iso(new Date());
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const fmtD = s => s ? parse(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
const wa = t => `https://wa.me/${B.wa}?text=${encodeURIComponent(t)}`;
const unit = id => UNITS.find(u => u.id === id);
function estimate(u, a, b) {
  if (!a || !b || b <= a) return null; let reg = 0, dec = 0;
  for (let d = a; d < b; d = addDays(d, 1)) { if (u.decRate && parse(d).getMonth() === 11) dec++; else reg++; }
  const sub = reg * u.rate + dec * (u.decRate || 0); return { n: reg + dec, reg, dec, sub, caution: u.caution, total: sub + u.caution };
}
function toast(m) { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast glass'; document.body.appendChild(t); } t.textContent = m; requestAnimationFrame(() => t.classList.add('show')); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600); }
const st = { budget: 350000, period: 'Daily', sel: '', in: '', out: '', cls: 'all', cbud: 500000, car: '' };

/* ---------- shared UI ---------- */
function reelPlay(root = document) {
  const vs = $$('video[data-auto]', root); if (!vs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const o = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .25 }); vs.forEach(v => o.observe(v));
}
function slider(u) {
  const imgs = u.img;
  return `<div class="slider"><div class="slides">${imgs.map((s, i) => `<img src="${s}" alt="${esc(u.name)} photo ${i + 1}" loading="${i ? 'lazy' : 'eager'}" draggable="false">`).join('')}</div>
  <span class="tagp glass">${esc(u.tag)}</span>${u.video ? `<button class="vbtn glass" data-act="tour" data-id="${u.id}" aria-label="Play video tour of ${esc(u.name)}">${I('play')} Tour</button>` : ''}
  <button class="arr l glass" data-act="slide" data-dir="-1" aria-label="Previous photo">${I('left')}</button><button class="arr r glass" data-act="slide" data-dir="1" aria-label="Next photo">${I('right')}</button>
  <div class="dots">${imgs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>`;
}
function card(u, i = 0) {
  return `<article class="card rv" style="--i:${i}">${slider(u)}<div class="card-b"><h3>${esc(u.name)}</h3><div class="loc">${I('pin')}${esc(u.loc)}</div><p style="color:var(--muted);font-size:.93rem">${esc(u.type)}</p>
  <div class="mini-f">${u.feats.slice(0, 3).map(k => `<span>${I(F[k][0])}${F[k][1].split(',')[0]}</span>`).join('')}</div>
  <div class="card-f"><div><div class="price"><b class="num">${money(u.rate)}</b><small>/ night</small></div><div class="caut">Refundable caution ${money(u.caution)}</div></div><a class="btn btn-line btn-sm" href="#unit-${u.id}">View</a></div></div></article>`;
}
function footer() {
  return `<footer class="site"><div class="wrap"><div class="foot"><div><img src="img/logo-mark.png" alt="Dreamluxe monogram"><p style="max-width:34ch">Classic luxury apartments, executive car rentals and nationwide services.</p></div>
  <div><h5>Explore</h5><a href="#home">Home</a><a href="#apartments">Apartments</a><a href="#cars">Car rentals</a><a href="#services">Services</a><a href="#reserve">Reservations</a><a href="#contact">Contact</a></div>
  <div><h5>Rent</h5><a href="#apartments">Daily</a><a href="#apartments">Monthly</a><a href="#apartments">Annual</a><a href="#cars">Executive cars</a></div>
  <div><h5>Reach us</h5><a href="${B.waLink}" target="_blank" rel="noopener">WhatsApp ${B.waShow}</a><a href="${B.tiktok}" target="_blank" rel="noopener">TikTok @luxeshortletndrentals</a><p>Lekki, Lagos · Nationwide</p></div></div>
  <div class="copy"><span>© 2026 Dreamluxe. Shortlets, Rentals and More.</span><span>DM or WhatsApp ${B.waShow}</span></div></div></footer>`;
}
const head = (eb, title, lead) => `<header class="pg"><div class="wrap"><span class="eyebrow in-up">${eb}</span><h1 class="in-up" style="--d:.1">${title}</h1>${lead ? `<p class="lead in-up" style="--d:.2">${lead}</p>` : ''}</div></header>`;
const cta = () => `<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="cta rv"><img src="img/bg-blur.jpg" alt=""><span class="eyebrow" style="justify-content:center">Book now</span><h2>Your luxury experience <span class="gold">starts with a message.</span></h2><p class="lead">DM or WhatsApp us and we will confirm your apartment or car within minutes.</p><div style="display:flex;gap:.8rem;flex-wrap:wrap;justify-content:center"><a class="btn btn-gold" href="${B.waLink}" target="_blank" rel="noopener">${I('wa')} Chat on WhatsApp</a><a class="btn btn-line" href="#reserve">Reserve online</a></div></div></div></section>`;

/* ---------- pages ---------- */
const P = {};
P.home = () => {
  const mq = ['Classic luxury apartments', 'Daily rent', 'Monthly rent', 'Annual rent', 'Executive car rentals', 'Basic car rentals', 'Police escort', 'Nationwide services', 'Housekeeping', 'Gated estates'];
  const fl = FLEET[0];
  return `<section class="hero"><div class="hbg"><img src="img/bg-blur.jpg" alt=""></div><div class="wrap hg"><div>
    <span class="eyebrow in-up">Shortlets, rentals and more</span>
    <h1 class="in-up" style="--d:.1">Live luxe.<br><i class="gold">Ride in style.</i></h1>
    <p class="lead in-up" style="--d:.2">Classic luxury apartments for daily, monthly or annual rent, plus basic and executive car rentals with police escort. Available nationwide.</p>
    <div class="cta-row in-up" style="--d:.3"><a class="btn btn-gold" href="#reserve">Book your stay</a><a class="btn btn-line" href="#cars">Rent a car</a></div>
    <div class="chips in-up" style="--d:.4"><span class="chip">${I('calendar')} Daily</span><span class="chip">${I('calendar')} Monthly</span><span class="chip">${I('calendar')} Annual</span><span class="chip">${I('badge')} Police escort</span></div></div>
    <div class="reels in-up" style="--d:.25"><div class="reel r1"><video data-auto src="vid/one.mp4" poster="img/one-1.jpg" muted loop playsinline preload="metadata"></video></div><div class="reel r2"><video data-auto src="vid/lux.mp4" poster="img/lux-1.jpg" muted loop playsinline preload="metadata"></video></div><div class="badge glass">Studios from<b class="num">${money(110000)}</b>per night</div></div></div></section>
  <div class="mq" aria-hidden="true"><div>${[...mq, ...mq].map(m => `<span>${m}</span>`).join('')}</div></div>
  <section class="sec"><div class="wrap"><div class="sec-h"><div class="rv"><span class="eyebrow">Your luxury retreat</span><h2 class="h2">Turnkey living in <span class="gold">Lagos.</span></h2></div><a class="btn btn-line btn-sm rv" href="#reserve">Reserve now</a></div>
  <div class="feat">${[['shield', 'Safe and secure', 'Gated and secured estates, with smart door locks in selected apartments.'], ['bolt', '24 hours power', 'Round-the-clock electricity so the AC, TV and Wi-Fi never drop.'], ['wifi', 'Fast Wi-Fi and Netflix', 'Super fast internet, Netflix and smart TVs ready on arrival.'], ['sparkle', 'Elite hospitality', 'Housekeeping, plus spa services and valet parking on request.']].map((f, i) => `<div class="fc rv" style="--i:${i}">${I(f[0])}<h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}</div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-h"><div class="rv"><span class="eyebrow">Apartments</span><h2 class="h2">Four ways to stay.</h2></div><a class="link rv btn btn-line btn-sm" href="#apartments">All apartments</a></div><div class="grid">${UNITS.map((u, i) => card(u, i)).join('')}</div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-h"><div class="rv"><span class="eyebrow">Video tours</span><h2 class="h2">Walk through before you book.</h2></div></div>
  <div class="rstrip">${UNITS.filter(u => u.video).map((u, i) => `<button class="rl rv" style="--i:${i}" data-act="tour" data-id="${u.id}" aria-label="Play ${esc(u.name)} tour"><img src="${u.img[0]}" alt="" loading="lazy"><span class="play">${I('play')}</span><span><b>${esc(u.name)}</b><small>${esc(u.loc)} · ${money(u.rate)}</small></span></button>`).join('')}<button class="rl rv" style="--i:3" data-act="tour-car" aria-label="Play car video"><img src="img/car-2.jpg" alt="" loading="lazy"><span class="play">${I('play')}</span><span><b>${fl.name}</b><small>${money(fl.price)} per day with Mopol</small></span></button></div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap split"><div class="vid rv"><video data-auto src="vid/car.mp4" poster="img/car-1.jpg" muted loop playsinline preload="metadata"></video></div>
  <div><span class="eyebrow rv">Car rentals</span><h2 class="h2 rv" style="margin:1rem 0">Basic and <span class="gold">executive</span> cars, with police escort.</h2><p class="lead rv">From everyday runs to red-carpet arrivals. Pick a car, set your budget and tell us where you are headed, in Lagos or anywhere in Nigeria.</p>
  <ul class="list rv"><li>${I('car')}${fl.year} ${fl.name}: <b class="gold num">${money(fl.price)}</b> per day with Mopol</li><li>${I('badge')}Police escort available on request</li><li>${I('globe')}Nationwide trips arranged</li></ul><a class="btn btn-gold rv" href="#cars">See car rentals</a></div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><div class="band rv"><div class="stats"><div class="stat"><b class="gold cnt" data-to="4">4</b><span>Lekki apartments</span></div><div class="stat"><b class="gold cnt" data-to="24">24</b><span>Hours of power</span></div><div class="stat"><b class="gold cnt" data-to="3">3</b><span>Rent periods</span></div><div class="stat"><b class="gold" style="font-size:clamp(1.9rem,3.2vw,2.7rem);padding-top:.6rem">Nationwide</b><span>Services</span></div></div></div></div></section>
  ${cta()}${footer()}`;
};
P.apartments = () => `${head('Apartments', 'Classic luxury <i class="gold">apartments.</i>', 'Tastefully furnished homes in Lekki, rented by the day, month or year. Set your budget and see what fits.')}
  <section class="wrap"><div class="bar glass rv"><div class="seg" role="tablist" aria-label="Rent period">${['Daily', 'Monthly', 'Annual'].map(p => `<button class="${st.period === p ? 'on' : ''}" data-act="period" data-v="${p}">${p}</button>`).join('')}</div>
  <div class="range"><label for="bud">Budget per night</label><input id="bud" type="range" min="100000" max="350000" step="10000" value="${st.budget}" data-chg="bud"><b class="num" id="budv">${money(st.budget)}</b></div></div>
  <p class="note" id="pnote" style="margin:-.6rem 0 1.6rem">${periodNote()}</p><div id="alist">${aList()}</div></section>${cta()}${footer()}`;
const periodNote = () => st.period === 'Daily' ? 'Showing nightly rates. A refundable caution applies to every stay.' : `${st.period} rent is quoted per apartment. Pick one and send a request. We reply with your ${st.period.toLowerCase()} rate on WhatsApp.`;
function aList() {
  const l = UNITS.filter(u => u.rate <= st.budget);
  return l.length ? `<div class="grid">${l.map((u, i) => card(u, i)).join('')}</div>` : `<div class="empty"><h3>Nothing under that budget yet</h3><p>Raise the slider, or message us. We may have a new apartment opening.</p><a class="btn btn-gold btn-sm" href="${B.waLink}" target="_blank" rel="noopener">${I('wa')} Ask on WhatsApp</a></div>`;
}
P.unit = id => {
  const u = unit(id); if (!u) return nf();
  const dec = u.decRate ? `<div><span>December rate</span><span class="num">${money(u.decRate)} / night</span></div>` : '';
  return `<div class="u-page"><div class="wrap"><nav class="crumbs in-up"><a href="#home">Home</a>${I('right')}<a href="#apartments">Apartments</a>${I('right')}<span>${esc(u.name)}</span></nav>
  <div class="u-h in-up" style="--d:.1"><div><span class="eyebrow">${esc(u.type)}</span><h1 style="margin-top:.8rem">${esc(u.name)}</h1><div class="loc" style="margin-top:.6rem">${I('pin')}${esc(u.loc)}</div></div>${u.video ? `<button class="btn btn-line" data-act="tour" data-id="${u.id}">${I('play')} Play video tour</button>` : ''}</div>
  <div class="gal in-up" style="--d:.2">${u.img.slice(0, 5).map((s, i) => `<button data-act="lb" data-i="${i}" aria-label="Open photo ${i + 1}"><img src="${s}" alt="${esc(u.name)} photo ${i + 1}"></button>`).join('')}</div>
  <div class="u-g"><div><div class="u-sec rv"><h3>About this stay</h3><p class="lead">${esc(u.blurb)}</p></div>
  <div class="u-sec rv"><h3>Features</h3><div class="amen">${u.feats.map(k => `<div>${I(F[k][0])}${F[k][1]}</div>`).join('')}</div></div>
  ${u.video ? `<div class="u-sec rv"><h3>Video tour</h3><div class="vid"><video src="${u.video}" poster="${u.img[0]}" controls playsinline preload="none"></video></div></div>` : `<div class="u-sec rv"><h3>More photos</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))">${u.img.slice(5).map((s, i) => `<button data-act="lb" data-i="${i + 5}" style="border-radius:18px;overflow:hidden"><img src="${s}" alt="" loading="lazy" style="aspect-ratio:3/4;object-fit:cover;width:100%"></button>`).join('')}</div></div>`}
  <div class="u-sec rv"><h3>Good to know</h3><div class="amen"><div>${I('key')}Daily, monthly and annual rent</div><div>${I('shield')}Refundable caution deposit</div><div>${I('car')}Executive cars with escort on request</div><div>${I('wa')}Host replies on WhatsApp</div></div></div></div>
  <aside><div class="side glass" id="side"><div class="rate"><b class="num">${money(u.rate)}</b><span class="note">/ night</span></div><div class="rows">${dec}<div><span>Refundable caution</span><span class="num">${money(u.caution)}</span></div></div>
  <div class="f2"><div class="fld"><label for="e-in">Check in</label><input id="e-in" type="date" class="inp" min="${todayISO()}" value="${st.in}"></div><div class="fld"><label for="e-out">Check out</label><input id="e-out" type="date" class="inp" min="${todayISO()}" value="${st.out}"></div></div>
  <div id="est"></div><a class="btn btn-gold btn-block" href="#reserve" data-act="to-reserve" data-id="${u.id}">Reserve this apartment</a>
  <a class="btn btn-line btn-block btn-sm" href="${wa(`Hello Dreamluxe, is ${u.name} (${u.loc}) available?`)}" target="_blank" rel="noopener">${I('wa')} Ask on WhatsApp</a></div></aside></div></div></div>
  <div class="mbar glass"><div><b class="num">${money(u.rate)}</b><span class="note"> / night</span></div><a class="btn btn-gold btn-sm" href="#reserve" data-act="to-reserve" data-id="${u.id}">Reserve</a></div>${footer()}`;
};
function estHTML(u) {
  const e = estimate(u, st.in, st.out); if (!e) return `<p class="note">Pick your dates to see the full price.</p>`;
  return `<div class="rows"><div><span>${e.reg ? `${e.reg} night${e.reg > 1 ? 's' : ''} × ${money(u.rate)}` : ''}</span><span></span></div>${e.dec ? `<div><span>${e.dec} December night${e.dec > 1 ? 's' : ''} × ${money(u.decRate)}</span><span></span></div>` : ''}<div><span>Stay total</span><span class="num">${money(e.sub)}</span></div><div><span>Refundable caution</span><span class="num">${money(e.caution)}</span></div><div class="t"><span>Pay up front</span><b class="num">${money(e.total)}</b></div></div>`;
}
P.cars = () => `${head('Car rentals', 'Basic and <i class="gold">executive</i> cars.', 'Choose a car, set your budget and send your trip details. Police escort and nationwide trips are available on request.')}
  <section class="wrap"><div class="bar glass rv"><div style="display:flex;gap:.5rem;flex-wrap:wrap">${['all', ...CLASSES].map(c => `<button class="pill ${st.cls === c ? 'on' : ''}" data-act="cls" data-v="${c}">${c === 'all' ? 'All cars' : c}</button>`).join('')}</div>
  <div class="range"><label for="cbud">Budget per day</label><input id="cbud" type="range" min="50000" max="500000" step="10000" value="${st.cbud}" data-chg="cbud"><b class="num" id="cbudv">${money(st.cbud)}</b></div></div><div id="clist">${cList()}</div>
  <div class="fgrid" style="margin-top:clamp(40px,6vw,80px)" id="rentcar"><div class="panel glass rv"><h2>Rent a car</h2><p class="note" style="margin-bottom:1.4rem">Fill this in and we open WhatsApp with your request ready to send.</p>${carForm()}</div>
  <aside><div class="side glass rv" id="csum"></div></aside></div></section>${footer()}`;
function cList() {
  const known = FLEET.filter(c => (st.cls === 'all' || c.cls === st.cls) && c.price <= st.cbud);
  const req = CLASSES.filter(c => st.cls === 'all' || c === st.cls);
  const k = known.map((c, i) => `<article class="card rv" style="--i:${i}"><div class="slider" style="aspect-ratio:9/12"><video data-auto src="${c.video}" poster="${c.poster}" muted loop playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover"></video><span class="tagp glass">${c.cls}</span>${c.escort ? `<span class="vbtn glass">${I('badge')} With Mopol</span>` : ''}</div><div class="card-b"><h3>${c.year} ${c.name}</h3><p style="color:var(--muted);font-size:.93rem">${esc(c.note)}</p><div class="card-f"><div class="price"><b class="num">${money(c.price)}</b><small>/ day</small></div><button class="btn btn-gold btn-sm" data-act="pick-car" data-id="${c.id}">Book this car</button></div></div></article>`).join('');
  const r = req.map((c, i) => `<article class="card rv" style="--i:${known.length + i}"><div class="card-b" style="justify-content:space-between;gap:1.4rem"><div style="display:grid;gap:.8rem"><span class="fc" style="width:60px;height:60px;padding:0;place-items:center;border-radius:18px">${I(c.includes('Van') ? 'car' : 'key')}</span><h3>${c}</h3><p style="color:var(--muted);font-size:.93rem">${c.startsWith('Executive') ? 'Chauffeur-ready cars for meetings, weddings and arrivals.' : c.startsWith('Basic') ? 'Reliable everyday cars for errands, trips and events.' : 'Group transport for events and nationwide travel.'} Ask for today's list.</p></div><div class="card-f"><span class="caut">Price on request</span><button class="btn btn-line btn-sm" data-act="pick-car" data-id="${esc(c)}">Request</button></div></div></article>`).join('');
  return k || r ? `${k ? `<div class="grid">${k}</div>` : ''}${r ? `<h3 class="rv" style="font-size:1.8rem;margin:${k ? '2.6rem' : '0'} 0 1.2rem">${k ? 'Other classes, on request' : 'Classes, on request'}</h3><div class="grid">${r}</div>` : ''}` : `<div class="empty"><h3>No cars in that budget</h3><p>Raise the budget or tell us what you need.</p></div>`;
}
function carForm() {
  const opts = [...FLEET.map(c => `<option value="${c.id}" ${st.car === c.id ? 'selected' : ''}>${c.year} ${c.name} (${money(c.price)}/day)</option>`), ...CLASSES.map(c => `<option value="${c}" ${st.car === c ? 'selected' : ''}>${c} (price on request)</option>`)].join('');
  return `<form class="formc" data-form="car"><div class="fld"><label for="c-car">Car</label><select id="c-car" class="inp" data-chg="cc">${opts}</select></div>
  <div class="f2"><div class="fld"><label for="c-from">Pick-up date</label><input id="c-from" type="date" class="inp" min="${todayISO()}" data-chg="cc"></div><div class="fld"><label for="c-to">Return date</label><input id="c-to" type="date" class="inp" min="${todayISO()}" data-chg="cc"></div></div>
  <div class="f2"><div class="fld"><label for="c-area">Pick-up area</label><select id="c-area" class="inp">${AREAS.map(a => `<option>${a}</option>`).join('')}</select></div><div class="fld"><label for="c-drv">Driver</label><select id="c-drv" class="inp"><option>With driver</option><option>Self-drive</option></select></div></div>
  <label class="chk"><input type="checkbox" id="c-esc" checked> ${I('badge')} Add police escort (Mopol)</label>
  <div class="fld"><label for="c-bud">Your budget per day (₦)</label><input id="c-bud" type="number" min="0" step="5000" class="inp" placeholder="e.g. 250000" inputmode="numeric"></div>
  <div class="f2"><div class="fld"><label for="c-name">Name</label><input id="c-name" class="inp" autocomplete="name"></div><div class="fld"><label for="c-phone">Phone / WhatsApp</label><input id="c-phone" class="inp" inputmode="tel" autocomplete="tel"></div></div>
  <div class="fld"><label for="c-note">Trip details (optional)</label><textarea id="c-note" class="inp" placeholder="Destination, event, number of people..."></textarea></div><div class="err" id="c-err"></div>
  <button class="btn btn-gold" type="submit">${I('wa')} Send request on WhatsApp</button></form>`;
}
function carSum() {
  const el = $('#csum'); if (!el) return; const v = ($('#c-car') || {}).value, f = FLEET.find(c => c.id === v), a = ($('#c-from') || {}).value, b = ($('#c-to') || {}).value;
  let days = a && b && b >= a ? diff(a, b) + 1 : 0;
  el.innerHTML = `<h3 style="font-size:1.7rem">Your trip</h3><div class="rows"><div><span>Car</span><span>${f ? esc(f.name) : esc(v || '')}</span></div><div><span>Days</span><span class="num">${days || '-'}</span></div>${f ? `<div><span>Rate</span><span class="num">${money(f.price)} / day</span></div>` : ''}${f && days ? `<div class="t"><span>Estimate</span><b class="num">${money(f.price * days)}</b></div>` : ''}</div><p class="note">${f ? 'Estimate includes police escort where stated. Final price is confirmed on WhatsApp.' : 'We reply with a price for this class once you send your request.'}</p>`;
}
P.services = () => `${head('Services', 'Everything you need, <i class="gold">sorted.</i>', 'Dreamluxe puts apartments, cars and escort under one roof, so your trip or stay runs smoothly from the first message.')}
  <section class="wrap"><div class="feat" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['home', 'Classic luxury apartments', 'Tastefully furnished apartments in gated Lekki estates, rented daily, monthly or annually.', '#apartments', 'See apartments'], ['car', 'Basic and executive car rentals', 'Choose a car that fits your budget and the occasion, with or without a driver.', '#cars', 'See cars'], ['badge', 'Police escort', 'Mopol escort can be added to car rentals for safer, smoother movement.', '#cars', 'Add escort'], ['globe', 'Nationwide services', 'Travelling beyond Lagos? We arrange stays and rides across Nigeria.', '#contact', 'Plan a trip']].map((s, i) => `<div class="fc rv" style="--i:${i};padding:2rem">${I(s[0])}<h3>${s[1]}</h3><p>${s[2]}</p><a class="btn btn-line btn-sm" style="justify-self:start" href="${s[3]}">${s[4]}</a></div>`).join('')}</div>
  <div class="split" style="margin-top:clamp(50px,7vw,100px)"><div><span class="eyebrow rv">Extras</span><h2 class="h2 rv" style="margin:1rem 0">Little things that <span class="gold">add up.</span></h2><ul class="list rv"><li>${I('sparkle')}Housekeeping</li><li>${I('leaf')}Spa services on request</li><li>${I('car')}Valet or self parking</li><li>${I('play')}Netflix, DSTV and PS5 in selected apartments</li><li>${I('drop')}Reverse osmosis clean water in selected apartments</li></ul></div>
  <div class="band rv"><h3 style="font-size:2rem;margin-bottom:1.2rem">How booking works</h3>${['Send a DM or WhatsApp with your dates or trip.', 'We confirm availability and the full price.', 'Pay the rate and refundable caution.', 'Check in or hit the road.'].map((s, i) => `<div style="display:flex;gap:1rem;align-items:center;padding:.7rem 0;border-top:1px solid var(--line)"><b class="gold" style="font-family:var(--serif);font-size:1.8rem;min-width:2rem">${i + 1}</b><span>${s}</span></div>`).join('')}</div></div></section>${cta()}${footer()}`;
P.reserve = () => {
  const u = unit(st.sel) || UNITS[0];
  return `${head('Reservations', 'Reserve your <i class="gold">stay.</i>', 'Choose your apartment and dates. See the full price, then send it to us on WhatsApp to confirm.')}
  <section class="wrap"><div class="fgrid"><form class="panel glass formc" data-form="res"><div class="fld"><label for="r-unit">Apartment</label><select id="r-unit" class="inp" data-chg="rr">${UNITS.map(x => `<option value="${x.id}" ${x.id === u.id ? 'selected' : ''}>${x.name} · ${x.loc}</option>`).join('')}</select></div>
  <div class="fld"><label>Rent period</label><div class="seg" id="r-per">${['Daily', 'Monthly', 'Annual'].map(p => `<button type="button" class="${st.period === p ? 'on' : ''}" data-act="rper" data-v="${p}">${p}</button>`).join('')}</div></div>
  <div class="f2"><div class="fld"><label for="r-in" id="r-inl">${st.period === 'Daily' ? 'Check in' : 'Start date'}</label><input id="r-in" type="date" class="inp" min="${todayISO()}" value="${st.in}" data-chg="rr"></div><div class="fld" id="r-outw" ${st.period === 'Daily' ? '' : 'hidden'}><label for="r-out">Check out</label><input id="r-out" type="date" class="inp" min="${todayISO()}" value="${st.out}" data-chg="rr"></div></div>
  <div class="f2"><div class="fld"><label for="r-g">Guests</label><select id="r-g" class="inp">${[1, 2, 3, 4, 5, 6].map(n => `<option ${n === 2 ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div class="fld"><label for="r-name">Full name</label><input id="r-name" class="inp" autocomplete="name"></div></div>
  <div class="f2"><div class="fld"><label for="r-phone">Phone / WhatsApp</label><input id="r-phone" class="inp" inputmode="tel" autocomplete="tel"></div><div class="fld"><label for="r-mail">Email (optional)</label><input id="r-mail" type="email" class="inp" autocomplete="email"></div></div>
  <div class="fld"><label for="r-note">Special requests (optional)</label><textarea id="r-note" class="inp" placeholder="Early check-in, airport pickup, spa, car with escort..."></textarea></div><div class="err" id="r-err"></div><button class="btn btn-gold" type="submit">${I('wa')} Send reservation on WhatsApp</button><p class="note">Nothing is charged online. We confirm availability and payment details on WhatsApp.</p></form>
  <aside><div class="side glass" id="rsum"></div></aside></div></section>${footer()}`;
};
function resSum() {
  const el = $('#rsum'); if (!el) return; const u = unit($('#r-unit').value) || UNITS[0], a = $('#r-in').value, b = $('#r-out') ? $('#r-out').value : ''; st.sel = u.id;
  let body;
  if (st.period === 'Daily') { const e = estimate(u, a, b); body = e ? `<div class="rows"><div><span>${e.reg} night${e.reg !== 1 ? 's' : ''} × ${money(u.rate)}</span><span class="num">${money(e.reg * u.rate)}</span></div>${e.dec ? `<div><span>${e.dec} December night${e.dec > 1 ? 's' : ''} × ${money(u.decRate)}</span><span class="num">${money(e.dec * u.decRate)}</span></div>` : ''}<div><span>Refundable caution</span><span class="num">${money(e.caution)}</span></div><div class="t"><span>Pay up front</span><b class="num">${money(e.total)}</b></div></div>` : `<p class="note">Pick your check-in and check-out dates to see the full price.</p>`; }
  else body = `<div class="rows"><div><span>Refundable caution</span><span class="num">${money(u.caution)}</span></div></div><p class="note">${st.period} rent is quoted per apartment. Send your request and we reply with your ${st.period.toLowerCase()} rate.</p>`;
  el.innerHTML = `<div style="display:grid;grid-template-columns:96px 1fr;gap:1rem;align-items:center"><img src="${u.img[0]}" alt="" style="width:96px;height:96px;object-fit:cover;border-radius:18px"><div><h3 style="font-size:1.6rem">${esc(u.name)}</h3><div class="loc">${I('pin')}${esc(u.loc)}</div></div></div><div class="rows"><div><span>Nightly rate</span><span class="num">${money(u.rate)}</span></div></div>${body}`;
}
P.contact = () => `${head('Contact', 'Let us plan <i class="gold">your stay.</i>', 'DM or WhatsApp us for bookings and enquiries. We reply fast.')}
  <section class="wrap"><div class="split" style="align-items:start"><div class="cinfo">
  <div class="ci glass rv">${I('wa')}<div><small>WhatsApp</small><span class="num">${B.waShow}</span></div><a class="go" href="${B.waLink}" target="_blank" rel="noopener">Open chat</a></div>
  <div class="ci glass rv">${I('tiktok')}<div><small>TikTok</small>@luxeshortletndrentals</div><a class="go" href="${B.tiktok}" target="_blank" rel="noopener">Visit</a></div>
  <div class="ci glass rv">${I('pin')}<div><small>Where</small>Lekki, Lagos · Nationwide services</div></div>
  <div class="ci glass rv">${I('phone')}<div><small>Call or DM</small><span class="num">${B.waShow}</span></div></div></div>
  <form class="panel glass formc rv" data-form="contact"><h2>Send a message</h2><div class="f2"><div class="fld"><label for="m-name">Name</label><input id="m-name" class="inp" autocomplete="name"></div><div class="fld"><label for="m-phone">Phone</label><input id="m-phone" class="inp" inputmode="tel"></div></div>
  <div class="fld"><label for="m-topic">I am asking about</label><select id="m-topic" class="inp"><option>An apartment</option><option>A car rental</option><option>Police escort</option><option>Nationwide services</option><option>Something else</option></select></div>
  <div class="fld"><label for="m-msg">Message</label><textarea id="m-msg" class="inp"></textarea></div><div class="err" id="m-err"></div><button class="btn btn-gold" type="submit">${I('wa')} Send on WhatsApp</button><p class="note">Sending opens WhatsApp with your message ready to go.</p></form></div></section>${footer()}`;
const nf = () => `<div class="wrap" style="padding-top:170px"><div class="empty"><h3>We could not find that page</h3><a class="btn btn-gold btn-sm" href="#apartments">See apartments</a></div></div>${footer()}`;

/* ---------- lightbox / modals ---------- */
function lightbox(u, i) {
  const el = document.createElement('div'); el.className = 'lb'; let n = i; const L = u.img.length;
  const draw = () => { el.innerHTML = `<div class="lb-t"><span class="num">${n + 1} / ${L} · ${esc(u.name)}</span><button class="icon-btn" data-lb="x" aria-label="Close">${I('close')}</button></div><div class="lb-m"><button class="icon-btn" data-lb="-1" aria-label="Previous">${I('left')}</button><img src="${u.img[n]}" alt="${esc(u.name)} photo ${n + 1}"><button class="icon-btn" data-lb="1" aria-label="Next">${I('right')}</button></div>`; };
  draw(); document.body.appendChild(el);
  el.addEventListener('click', e => { const b = e.target.closest('[data-lb]'); if (!b) return; if (b.dataset.lb === 'x') return el.remove(); n = (n + Number(b.dataset.lb) + L) % L; draw(); });
  el._k = ev => { if (!document.body.contains(el)) return removeEventListener('keydown', el._k); if (ev.key === 'ArrowRight') { n = (n + 1) % L; draw(); } if (ev.key === 'ArrowLeft') { n = (n - 1 + L) % L; draw(); } if (ev.key === 'Escape') el.remove(); }; addEventListener('keydown', el._k);
}
function videoModal(title, src, poster, cta) {
  closeModal(); const m = document.createElement('div'); m.className = 'mod'; m.id = 'modal';
  m.innerHTML = `<div class="mod-b glass"><div class="mod-t"><b>${esc(title)}</b><button class="icon-btn" data-act="close-modal" aria-label="Close video">${I('close')}</button></div><video src="${src}" poster="${poster}" controls autoplay playsinline></video>${cta ? `<div style="padding:.9rem 1.1rem">${cta}</div>` : ''}</div>`;
  document.body.appendChild(m); m.addEventListener('mousedown', e => { if (e.target === m) closeModal(); });
}
const closeModal = () => { const m = $('#modal'); if (m) m.remove(); };

/* ---------- router ---------- */
const NAV = [['home', 'Home'], ['apartments', 'Apartments'], ['cars', 'Cars'], ['services', 'Services'], ['reserve', 'Reservations'], ['contact', 'Contact']];
function buildNav() {
  $('#nav').innerHTML = `<div class="wrap"><div class="nav-in glass"><a class="brand" href="#home" aria-label="Dreamluxe home"><img src="img/logo-mark.png" alt=""><b>DREAMLUXE</b></a><nav class="links" aria-label="Main">${NAV.map(n => `<a href="#${n[0]}" data-n="${n[0]}">${n[1]}</a>`).join('')}</nav><a class="btn btn-gold btn-sm" href="#reserve">Book now</a><button class="burger" data-act="menu" aria-label="Open menu">${I('menu')}</button></div></div>`;
  $('#drawer').innerHTML = `<nav class="glass">${NAV.map(n => `<a href="#${n[0]}" data-n="${n[0]}">${n[1]}</a>`).join('')}</nav>`;
}
function route() {
  closeModal(); $$('.lb').forEach(x => x.remove()); $('#drawer').classList.remove('open');
  const h = (location.hash || '#home').slice(1) || 'home'; let name = h, arg = ''; const m = h.match(/^unit-(.+)$/); if (m) { name = 'unit'; arg = m[1]; }
  const app = $('#app'); app.className = ''; app.innerHTML = (P[name] || nf)(arg); void app.offsetWidth; app.className = 'page'; scrollTo({ top: 0, behavior: 'instant' });
  const key = name === 'unit' ? 'apartments' : name; $$('[data-n]').forEach(a => a.classList.toggle('on', a.dataset.n === key));
  document.title = 'Dreamluxe' + (name === 'home' ? '' : ' | ' + (name === 'unit' ? (unit(arg) || {}).name || 'Apartment' : name[0].toUpperCase() + name.slice(1)));
  if (name === 'unit') { const u = unit(arg); if (u) { $('#est').innerHTML = estHTML(u); } }
  if (name === 'cars') carSum(); if (name === 'reserve') resSum();
  observe(); reelPlay(app);
}
let io;
function observe() {
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); if (en.target.classList.contains('cnt')) count(en.target); io.unobserve(en.target); } }), { threshold: .1, rootMargin: '0px 0px -5% 0px' });
  $$('.rv,.cnt').forEach(el => io.observe(el));
  setTimeout(() => $$('.rv:not(.in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }), 1500);
}
function count(el) { const to = Number(el.dataset.to), t0 = performance.now(); const s = t => { const p = Math.min(1, (t - t0) / 1500); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(s); }; requestAnimationFrame(s); }

/* ---------- actions ---------- */
const A = {
  menu() { $('#drawer').classList.toggle('open'); },
  slide(t) { const sl = $('.slides', t.closest('.slider')); sl.scrollBy({ left: sl.clientWidth * Number(t.dataset.dir), behavior: 'smooth' }); },
  tour(t) { const u = unit(t.dataset.id); videoModal(u.name + ' tour', u.video, u.img[0], `<a class="btn btn-gold btn-block btn-sm" href="#unit-${u.id}">View ${esc(u.name)}</a>`); },
  'tour-car'() { const c = FLEET[0]; videoModal(c.name, c.video, c.poster, `<a class="btn btn-gold btn-block btn-sm" href="#cars">Rent this car</a>`); },
  lb(t) { const u = unit(location.hash.slice(6)); if (u) lightbox(u, Number(t.dataset.i)); },
  'close-modal'() { closeModal(); },
  period(t) { st.period = t.dataset.v; $$('.seg button').forEach(b => b.classList.toggle('on', b.dataset.v === st.period)); $('#pnote').textContent = periodNote(); },
  cls(t) { st.cls = t.dataset.v; $$('[data-act=cls]').forEach(b => b.classList.toggle('on', b === t)); $('#clist').innerHTML = cList(); observe(); reelPlay($('#clist')); },
  'to-reserve'(t) { st.sel = t.dataset.id; },
  'pick-car'(t) { st.car = t.dataset.id; const s = $('#c-car'); if (s) { s.value = st.car; carSum(); } $('#rentcar').scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  rper(t) { st.period = t.dataset.v; $$('#r-per button').forEach(b => b.classList.toggle('on', b === t)); $('#r-inl').textContent = st.period === 'Daily' ? 'Check in' : 'Start date'; $('#r-outw').hidden = st.period !== 'Daily'; resSum(); }
};
document.addEventListener('click', e => { const t = e.target.closest('[data-act]'); if (!t || !A[t.dataset.act]) return; if (t.tagName === 'BUTTON') e.preventDefault(); A[t.dataset.act](t, e); });
const C = {
  bud(t) { st.budget = Number(t.value); $('#budv').textContent = money(st.budget); $('#alist').innerHTML = aList(); observe(); },
  cbud(t) { st.cbud = Number(t.value); $('#cbudv').textContent = money(st.cbud); $('#clist').innerHTML = cList(); observe(); reelPlay($('#clist')); },
  cc() { carSum(); },
  rr() { resSum(); }
};
document.addEventListener('change', e => {
  const t = e.target.closest('[data-chg]'); if (t && C[t.dataset.chg]) C[t.dataset.chg](t);
  if (e.target.id === 'e-in' || e.target.id === 'e-out') { st.in = $('#e-in').value; st.out = $('#e-out').value; if (st.out && st.in && st.out <= st.in && e.target.id === 'e-in') { st.out = ''; $('#e-out').value = ''; } const u = unit(location.hash.slice(6)); if (u) $('#est').innerHTML = estHTML(u); }
});
document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.chg === 'bud') C.bud(e.target); if (e.target.dataset && e.target.dataset.chg === 'cbud') C.cbud(e.target); });
const V = { ph: s => s.replace(/\D/g, '').length >= 7 };
const FM = {
  res(f) {
    const u = unit($('#r-unit').value), a = $('#r-in').value, b = $('#r-out') ? $('#r-out').value : '', err = $('#r-err'), name = $('#r-name').value.trim(), ph = $('#r-phone').value.trim();
    if (!a) return err.textContent = 'Please choose your ' + (st.period === 'Daily' ? 'check-in' : 'start') + ' date.';
    if (st.period === 'Daily' && (!b || b <= a)) return err.textContent = 'Please choose a check-out date after your check-in date.';
    if (name.length < 2) return err.textContent = 'Please enter your full name.'; if (!V.ph(ph)) return err.textContent = 'Please enter a phone number we can reach on WhatsApp.'; err.textContent = '';
    const e = st.period === 'Daily' ? estimate(u, a, b) : null;
    const msg = `Hello Dreamluxe, I would like to reserve ${u.name} (${u.loc}).\nRent period: ${st.period}\n${st.period === 'Daily' ? `Check in: ${fmtD(a)}\nCheck out: ${fmtD(b)}\n` : `Start date: ${fmtD(a)}\n`}Guests: ${$('#r-g').value}\nName: ${name}\nPhone: ${ph}${$('#r-mail').value ? '\nEmail: ' + $('#r-mail').value : ''}${e ? `\nEstimate: ${money(e.sub)} stay + ${money(e.caution)} refundable caution = ${money(e.total)}` : ''}${$('#r-note').value.trim() ? '\nNotes: ' + $('#r-note').value.trim() : ''}`;
    window.open(wa(msg), '_blank', 'noopener'); toast('Opening WhatsApp');
  },
  car(f) {
    const v = $('#c-car').value, c = FLEET.find(x => x.id === v), a = $('#c-from').value, b = $('#c-to').value, err = $('#c-err'), name = $('#c-name').value.trim(), ph = $('#c-phone').value.trim();
    if (!a || !b || b < a) return err.textContent = 'Please choose a pick-up date and a return date that is the same day or later.';
    if (name.length < 2) return err.textContent = 'Please enter your name.'; if (!V.ph(ph)) return err.textContent = 'Please enter a phone number we can reach on WhatsApp.'; err.textContent = '';
    const days = diff(a, b) + 1;
    const msg = `Hello Dreamluxe, I would like to rent a car.\nCar: ${c ? c.year + ' ' + c.name : v}\nPick-up: ${fmtD(a)}\nReturn: ${fmtD(b)} (${days} day${days > 1 ? 's' : ''})\nArea: ${$('#c-area').value}\nDriver: ${$('#c-drv').value}\nPolice escort: ${$('#c-esc').checked ? 'Yes' : 'No'}${$('#c-bud').value ? '\nBudget: ' + money($('#c-bud').value) + ' per day' : ''}${c ? `\nEstimate: ${money(c.price * days)}` : ''}\nName: ${name}\nPhone: ${ph}${$('#c-note').value.trim() ? '\nTrip: ' + $('#c-note').value.trim() : ''}`;
    window.open(wa(msg), '_blank', 'noopener'); toast('Opening WhatsApp');
  },
  contact(f) { const n = $('#m-name').value.trim(), msg = $('#m-msg').value.trim(), err = $('#m-err'); if (n.length < 2 || msg.length < 3) return err.textContent = 'Please add your name and a short message.'; err.textContent = ''; window.open(wa(`Hello Dreamluxe, I am ${n}${$('#m-phone').value ? ' (' + $('#m-phone').value + ')' : ''}. Topic: ${$('#m-topic').value}. ${msg}`), '_blank', 'noopener'); toast('Opening WhatsApp'); }
};
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (f && FM[f.dataset.form]) { e.preventDefault(); FM[f.dataset.form](f); } });
document.addEventListener('scroll', e => { const s = e.target; if (s && s.classList && s.classList.contains('slides')) { const i = Math.round(s.scrollLeft / s.clientWidth); $$('.dots i', s.parentElement).forEach((d, k) => d.classList.toggle('on', k === i)); } }, true);
let ly = 0; addEventListener('scroll', () => { const y = scrollY, n = $('#nav'); if (n) n.classList.toggle('hide', y > ly && y > 240 && !$('#drawer').classList.contains('open')); ly = y; }, { passive: true });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); $('#drawer').classList.remove('open'); } });

document.documentElement.classList.add('js'); buildNav(); addEventListener('hashchange', route); route();
})();
