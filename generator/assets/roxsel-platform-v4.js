/* ============================================================================
 * Roxsel Tickets v5 — Multi-Organiser, Seeded Events, Editable Showcase/Rates
 * & SeatLayer Existing Map Cloning Runtime (QA Fixed)
 * ============================================================================ */
(function () {
  if (window.__rxPlatformLoaded) return;
  window.__rxPlatformLoaded = true;

  var STORE_KEY = 'roxsel_db_v4_sig';
  var PLAT_KEY = 'roxsel_platform_v4_cfg';

  var SEATLAYER_TEMPLATES = [
    { key: 'autumn-gala-2026', label: 'Royal Albert Hall · Main Auditorium', venue: 'Royal Albert Hall, London', seats: 1201, currency: 'GBP', mode: 'Reserved Seating + Boxes' },
    { key: 'colombo-cricket-fiesta-2026', label: 'Sugathadasa Stadium Oval', venue: 'Sugathadasa Stadium, Colombo', seats: 4170, currency: 'LKR', mode: 'Stadium Bowl' },
    { key: 'winter-carols-2026', label: 'Symphony Hall · Birmingham', venue: 'Symphony Hall, Birmingham', seats: 872, currency: 'GBP', mode: 'Concert Hall' },
    { key: 'chennai-margazhi-2026', label: 'Music Academy Auditorium · Chennai', venue: 'Music Academy, Chennai', seats: 946, currency: 'INR', mode: 'Reserved Auditorium' },
    { key: 'london-festival-2026', label: 'Troxy Hall · London Arena', venue: 'Troxy Hall, London', seats: 9492, currency: 'GBP', mode: 'Large Arena + Standing' },
    { key: 'ga-only', label: 'General Admission (No Seat Map)', venue: 'Flexible Venue', seats: 0, currency: 'GBP', mode: 'General Admission' }
  ];

  var DEFAULT_ORGANISERS = [
    {
      id: 'smoke-arts',
      name: 'Smoke Arts Charitable Trust',
      slug: 'smoke-arts',
      email: 'ops@smokearts.org',
      supportEmail: 'tickets@smokearts.org',
      country: 'GB',
      currency: 'GBP',
      timezone: 'Europe/London',
      charity: true,
      charityDiscountPct: 30,
      charityNo: 'UK Charity No. 1184290',
      customDomain: 'tickets.smokearts.org',
      about: 'UK registered performing arts trust producing symphonic concerts, chamber series, and community music programmes across London and Birmingham.',
      rateNote: 'Verified charity rate (-30% off paid ticket platform fees). Free events always £0.'
    },
    {
      id: 'harbourlight-live',
      name: 'Harbourlight Live Ltd',
      slug: 'harbourlight-live',
      email: 'hello@harbourlightlive.co.uk',
      supportEmail: 'boxoffice@harbourlightlive.co.uk',
      country: 'GB',
      currency: 'GBP',
      timezone: 'Europe/London',
      charity: false,
      charityDiscountPct: 0,
      charityNo: '',
      customDomain: 'tickets.harbourlightlive.co.uk',
      about: 'Independent UK live promoter curating fusion festivals, indie showcases, and arena tours with interactive 2D/3D seat selection.',
      rateNote: 'Flat event-type rates (£0.50 GA · £1.00 Seated). Free events £0; no prepaid credits.'
    },
    {
      id: 'colombo-cultural',
      name: 'Colombo Cultural Collective',
      slug: 'colombo-cultural',
      email: 'team@colombocultural.lk',
      supportEmail: 'help@colombocultural.lk',
      country: 'LK',
      currency: 'LKR',
      timezone: 'Asia/Colombo',
      charity: true,
      charityDiscountPct: 25,
      charityNo: 'LK-NPO-40291',
      customDomain: '',
      about: 'Sri Lankan non-profit bringing stadium cricket fiestas, cultural galas, and diaspora performances to Colombo and Kandy.',
      rateNote: 'Registered non-profit rate (-25%). Local LKR pricing with automatic UTC timezone clarity.'
    },
    {
      id: 'margazhi-heritage',
      name: 'Margazhi Heritage Foundation',
      slug: 'margazhi-heritage',
      email: 'events@margazhiheritage.in',
      supportEmail: 'seating@margazhiheritage.in',
      country: 'IN',
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      charity: true,
      charityDiscountPct: 30,
      charityNo: 'IN-80G-88310',
      customDomain: '',
      about: 'Classical Carnatic music, dance, and acoustic heritage trust hosting reserved-seat recitals in Chennai every December season.',
      rateNote: 'Verified heritage charity (-30%). Instant QR + EAN-13 entry passes in INR.'
    },
    {
      id: 'eurostage-eu',
      name: 'EuroStage Productions GmbH',
      slug: 'eurostage-eu',
      email: 'desk@eurostage.eu',
      supportEmail: 'support@eurostage.eu',
      country: 'EU',
      currency: 'EUR',
      timezone: 'Europe/Paris',
      charity: false,
      charityDiscountPct: 0,
      charityNo: '',
      customDomain: 'boxoffice.eurostage.eu',
      about: 'European arts and summit organiser producing multi-track conferences, theatre residencies, and jazz nights across Dublin, Paris, and Berlin.',
      rateNote: 'Standard commercial EUR billing with optional Klarna via Stripe BNPL.'
    }
  ];

  var DEFAULT_SHOWCASE = {
    eyebrow: '04 / WHY ROXSEL',
    headlineLine1: 'More than a ticket.',
    headlineLine2: 'Built to serve.',
    intro: 'Honest per-ticket pricing, fast interactive seat maps, and seamless local timezone support for global audiences.',
    ctaText: 'Calculate your fees ↗',
    ctaHref: './pricing.html',
    highlights: [
      { title: 'Zero fees on free events', body: 'Publish free community events in seconds with £0 platform charges.' },
      { title: '2D & 3D SeatLayer floorplans', body: 'Let guests preview stage perspective and choose exact seats on mobile or desktop.' },
      { title: 'Automatic local timezones', body: "Every showtime adapts cleanly to the viewer's timezone with zero regional site splits." },
      { title: 'Verified {disc}% charity discount', body: 'Registered charities save automatically on paid tickets with full fee clarity.' }
    ],
    experience: [
      { title: 'Built on real event experience', body: 'Connecting people through events since 2018.' },
      { title: 'For organisers of every size', body: 'From community gatherings and charity fundraisers to concerts and major festivals.' },
      { title: 'A team that understands events', body: 'Practical event experience, backed by direct support and offline-capable check-in.' }
    ]
  };

  var EXTRA_EVENTS = [
    {
      slug: 'bristol-harbour-indie-2027',
      organiserId: 'harbourlight-live',
      seatMapTemplate: 'london-festival-2026',
      title: 'Bristol Harbour Indie Weekender',
      venue: 'Harbourside Arena, Bristol',
      cat: 'music',
      iso: '2027-02-14T19:00:00Z',
      vtz: 'Europe/London',
      currency: 'GBP',
      priceFrom: 42,
      priceText: 'From £42.00',
      img: '../assets/event-festival.jpg',
      tag: 'Arena + Standing',
      tagCls: 'badge-blue',
      isFree: false,
      isCharity: false,
      isPrivate: false,
      passcode: '',
      capacity: 3200,
      sold: 1480,
      status: 'published',
      description: 'Two nights of indie bands, acoustic waterfront stages, and late DJ sets with mobile QR & EAN-13 entry.',
      hasSeatMap: true
    },
    {
      slug: 'edinburgh-jazz-quartet-2027',
      organiserId: 'smoke-arts',
      seatMapTemplate: 'winter-carols-2026',
      title: 'Edinburgh Candlelight Jazz Quartet',
      venue: 'Queen’s Hall, Edinburgh',
      cat: 'music',
      iso: '2027-02-26T20:00:00Z',
      vtz: 'Europe/London',
      currency: 'GBP',
      priceFrom: 28,
      priceText: 'From £28.00',
      img: '../assets/hero-symphony.jpg',
      tag: 'Verified Charity',
      tagCls: 'badge-gold',
      isFree: false,
      isCharity: true,
      isPrivate: false,
      passcode: '',
      capacity: 872,
      sold: 394,
      status: 'published',
      description: 'Intimate acoustic jazz evening supporting youth music bursaries across Scotland.',
      hasSeatMap: true
    },
    {
      slug: 'dublin-winter-summit-2027',
      organiserId: 'eurostage-eu',
      seatMapTemplate: 'ga-only',
      title: 'European Live Events Summit 2027',
      venue: 'Convention Centre, Dublin',
      cat: 'sport',
      iso: '2027-03-09T09:00:00Z',
      vtz: 'Europe/Dublin', // M-3 fix: correct IANA timezone for Dublin
      currency: 'EUR',
      priceFrom: 65,
      priceText: 'From €65.00',
      img: '../assets/event-festival.jpg',
      tag: 'Conference · GA',
      tagCls: 'badge-slate',
      isFree: false,
      isCharity: false,
      isPrivate: false,
      passcode: '',
      capacity: 1200,
      sold: 512,
      status: 'published',
      description: 'Full-day venue operations, ticketing compliance, and box office growth summit for European promoters.',
      hasSeatMap: false
    },
    {
      slug: 'kandy-heritage-gala-2027',
      organiserId: 'colombo-cultural',
      seatMapTemplate: 'colombo-cricket-fiesta-2026',
      title: 'Kandy Perahera Heritage Gala',
      venue: 'Kandy Cultural Grounds',
      cat: 'sport',
      iso: '2027-03-18T13:00:00Z',
      vtz: 'Asia/Colombo',
      currency: 'LKR',
      priceFrom: 6500,
      priceText: 'From LKR 6,500',
      img: '../assets/event-charity.jpg',
      tag: 'Cultural Gala',
      tagCls: 'badge-gold',
      isFree: false,
      isCharity: true,
      isPrivate: false,
      passcode: '',
      capacity: 2400,
      sold: 930,
      status: 'published',
      description: 'Traditional drumming, cultural showcase, and charity dinner with reserved seating bowls.',
      hasSeatMap: true
    },
    {
      slug: 'chennai-fusion-chamber-2027',
      organiserId: 'margazhi-heritage',
      seatMapTemplate: 'chennai-margazhi-2026',
      title: 'Chennai Classical & Strings Fusion',
      venue: 'Music Academy Mini Hall, Chennai',
      cat: 'music',
      iso: '2027-01-16T13:30:00Z',
      vtz: 'Asia/Kolkata',
      currency: 'INR',
      priceFrom: 1850,
      priceText: 'From ₹1,850',
      img: '../assets/hero-symphony.jpg',
      tag: 'Reserved Seating',
      tagCls: 'badge-gold',
      isFree: false,
      isCharity: true,
      isPrivate: false,
      passcode: '',
      capacity: 946,
      sold: 412,
      status: 'published',
      description: 'Evening recital pairing Carnatic violinists with contemporary string quartets.',
      hasSeatMap: true
    },
    {
      slug: 'london-youth-strings-2027',
      organiserId: 'smoke-arts',
      seatMapTemplate: 'autumn-gala-2026',
      title: 'London Youth Strings Open Showcase',
      venue: 'Royal Albert Hall, London',
      cat: 'free',
      iso: '2027-03-28T16:00:00Z',
      vtz: 'Europe/London',
      currency: 'GBP',
      priceFrom: 0,
      priceText: 'FREE (£0.00)',
      img: '../assets/event-charity.jpg',
      tag: 'Free Admission · £0 Fee',
      tagCls: 'badge-green',
      isFree: true,
      isCharity: true,
      isPrivate: false,
      passcode: '',
      capacity: 1201,
      sold: 688,
      status: 'published',
      description: 'Free community matinee featuring London youth orchestras — £0 Roxsel fees and instant digital passes.',
      hasSeatMap: true
    }
  ];

  var ORIGINAL_META = {
    'autumn-gala-2026': { organiserId: 'smoke-arts', seatMapTemplate: 'autumn-gala-2026' },
    'colombo-cricket-fiesta-2026': { organiserId: 'colombo-cultural', seatMapTemplate: 'colombo-cricket-fiesta-2026' },
    'winter-carols-2026': { organiserId: 'smoke-arts', seatMapTemplate: 'winter-carols-2026' },
    'chennai-margazhi-2026': { organiserId: 'margazhi-heritage', seatMapTemplate: 'chennai-margazhi-2026' },
    'london-festival-2026': { organiserId: 'harbourlight-live', seatMapTemplate: 'london-festival-2026' }
  };

  function esc(v) {
    if (window.rxEsc) return window.rxEsc(v);
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function slugify(s) {
    return String(s || 'organiser').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('org-' + Date.now());
  }

  function currencySym(c) {
    return ({ GBP: '£', EUR: '€', USD: '$', AUD: 'A$', LKR: 'LKR ', INR: '₹' })[c] || '£';
  }

  function formatPriceText(price, currency) {
    var n = Number(price || 0);
    if (n <= 0) return 'FREE (£0.00)';
    var dp = (currency === 'LKR' || currency === 'INR') ? 0 : 2;
    return 'From ' + currencySym(currency) + n.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  }

  function loadPlat() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(PLAT_KEY) || 'null'); } catch (e) {}
    if (!raw || typeof raw !== 'object') {
      raw = {
        activeOrganiserId: 'smoke-arts',
        organisers: clone(DEFAULT_ORGANISERS),
        showcase: clone(DEFAULT_SHOWCASE),
        eventsSeededV4: false,
        mapAssignments: {}
      };
      savePlat(raw);
    }
    if (!Array.isArray(raw.organisers) || !raw.organisers.length) raw.organisers = clone(DEFAULT_ORGANISERS);
    if (!raw.showcase || !Array.isArray(raw.showcase.highlights)) raw.showcase = clone(DEFAULT_SHOWCASE);
    if (!raw.mapAssignments) raw.mapAssignments = {};
    return raw;
  }

  function savePlat(cfg) {
    try { localStorage.setItem(PLAT_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  function loadDb() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { return null; }
  }

  function saveDb(db) {
    try {
      db._savedAt = Date.now();
      var raw = JSON.stringify(db);
      localStorage.setItem(STORE_KEY, raw);
      if (typeof window !== 'undefined') window.name = 'ROXSEL_DB4:' + raw;
    } catch (e) {}
  }

  function seedExtraEventsIntoStore() {
    var cfg = loadPlat();
    var db = loadDb();
    if (!db && window.RoxselStore && window.RoxselStore.getState) {
      db = window.RoxselStore.getState();
    }
    if (!db || !Array.isArray(db.events)) return;

    var dirty = false;
    db.events.forEach(function (ev) {
      var m = ORIGINAL_META[ev.slug];
      if (m) {
        if (!ev.organiserId) { ev.organiserId = m.organiserId; dirty = true; }
        if (!ev.seatMapTemplate) { ev.seatMapTemplate = m.seatMapTemplate; dirty = true; }
      }
      // M-3 migration: fix existing cached Dublin event timezone if previously seeded as Europe/Paris
      if (ev.slug === 'dublin-winter-summit-2027' && ev.vtz === 'Europe/Paris') {
        ev.vtz = 'Europe/Dublin';
        dirty = true;
      }
      if (!ev.organiserId) { ev.organiserId = cfg.activeOrganiserId || 'smoke-arts'; dirty = true; }
      if (cfg.mapAssignments[ev.slug] && ev.seatMapTemplate !== cfg.mapAssignments[ev.slug]) {
        ev.seatMapTemplate = cfg.mapAssignments[ev.slug];
        ev.hasSeatMap = ev.seatMapTemplate !== 'ga-only';
        dirty = true;
      }
    });

    if (!cfg.eventsSeededV4) {
      EXTRA_EVENTS.forEach(function (ex) {
        if (!db.events.some(function (e) { return e.slug === ex.slug; })) {
          db.events.push(clone(ex));
          dirty = true;
        }
      });
      cfg.eventsSeededV4 = true;
      savePlat(cfg);
    }

    if (!db.accountRegistry) db.accountRegistry = {};
    cfg.organisers.forEach(function (org) {
      var em = String(org.email || '').toLowerCase();
      if (em && !db.accountRegistry[em]) {
        db.accountRegistry[em] = { hasBoxOffice: true, name: org.name, org: org.name };
        dirty = true;
      }
    });

    if (dirty) saveDb(db);
  }

  function getOrganiserById(id) {
    var cfg = loadPlat();
    return cfg.organisers.find(function (o) { return o.id === id; }) || cfg.organisers[0];
  }

  function getActiveOrganiser() {
    var cfg = loadPlat();
    return getOrganiserById(cfg.activeOrganiserId);
  }

  function setActiveOrganiser(id) {
    var cfg = loadPlat();
    var found = cfg.organisers.find(function (o) { return o.id === id; });
    if (!found) return null;
    cfg.activeOrganiserId = found.id;
    savePlat(cfg);
    if (window.RoxselStore && window.RoxselStore.saveBoxOffice) {
      window.RoxselStore.saveBoxOffice({
        name: found.name,
        contactEmail: found.supportEmail || found.email,
        country: found.country,
        currency: found.currency,
        customDomain: found.customDomain || ''
      });
    }
    return found;
  }

  function upsertOrganiser(orgInput) {
    var cfg = loadPlat();
    var baseSlug = slugify(orgInput.name || orgInput.id);
    var id = orgInput.id || baseSlug;
    var idx = cfg.organisers.findIndex(function (o) { return o.id === id; });
    var row = Object.assign({
      id: id,
      slug: baseSlug,
      country: 'GB',
      currency: 'GBP',
      timezone: 'Europe/London',
      charity: false,
      charityDiscountPct: 0,
      charityNo: '',
      customDomain: '',
      about: '',
      rateNote: ''
    }, idx >= 0 ? cfg.organisers[idx] : {}, orgInput);
    if (idx >= 0) cfg.organisers[idx] = row;
    else cfg.organisers.unshift(row);
    cfg.activeOrganiserId = row.id;
    savePlat(cfg);
    return row;
  }

  function updateEventDetails(slug, patch) {
    var db = loadDb();
    if (!db || !Array.isArray(db.events)) return null;
    var ev = db.events.find(function (e) { return e.slug === slug; });
    if (!ev) return null;
    Object.assign(ev, patch);
    if (patch.priceFrom !== undefined || patch.currency !== undefined) {
      var pr = Number(ev.priceFrom || 0);
      var cur = ev.currency || 'GBP';
      ev.isFree = pr <= 0;
      ev.priceText = formatPriceText(pr, cur);
      if (ev.isFree) { ev.cat = 'free'; ev.tag = 'Free Admission · £0 Fee'; ev.tagCls = 'badge-green'; }
    }
    if (patch.seatMapTemplate) {
      ev.hasSeatMap = patch.seatMapTemplate !== 'ga-only';
      var cfg = loadPlat();
      cfg.mapAssignments[ev.slug] = patch.seatMapTemplate;
      savePlat(cfg);
    }
    saveDb(db);
    return ev;
  }

  function assignSeatMapToEvent(eventSlug, templateKey, title) {
    var cfg = loadPlat();
    cfg.mapAssignments[eventSlug] = templateKey;
    savePlat(cfg);
    updateEventDetails(eventSlug, { seatMapTemplate: templateKey, hasSeatMap: templateKey !== 'ga-only' });
    var isHttp = /^https?:$/i.test(window.location.protocol);
    if (!isHttp || templateKey === 'ga-only') {
      return Promise.resolve({ ok: true, mode: 'local-template', eventSlug: eventSlug, templateEventKey: templateKey });
    }
    var ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var t = setTimeout(function () { if (ac) ac.abort(); }, 1500);
    return fetch('/api/seatlayer/events/clone-map', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventSlug: eventSlug, title: title || eventSlug, templateEventKey: templateKey }),
      signal: ac ? ac.signal : undefined
    }).then(function (r) { clearTimeout(t); return r.ok ? r.json() : { ok: true, mode: 'local-template', eventSlug: eventSlug, templateEventKey: templateKey }; })
      .catch(function () { clearTimeout(t); return { ok: true, mode: 'local-template', eventSlug: eventSlug, templateEventKey: templateKey }; });
  }

  function resolveMapSlug(eventSlug) {
    var cfg = loadPlat();
    if (cfg.mapAssignments && cfg.mapAssignments[eventSlug]) return cfg.mapAssignments[eventSlug];
    var db = loadDb();
    var ev = db && Array.isArray(db.events) ? db.events.find(function (e) { return e.slug === eventSlug; }) : null;
    if (ev && ev.seatMapTemplate) return ev.seatMapTemplate;
    return ORIGINAL_META[eventSlug] ? ORIGINAL_META[eventSlug].seatMapTemplate : 'autumn-gala-2026';
  }

  function aliasClonedStages() {
    if (!window.ROXSEL_STAGES) return;
    var db = loadDb();
    if (!db || !Array.isArray(db.events)) return;
    db.events.forEach(function (ev) {
      if (window.ROXSEL_STAGES[ev.slug]) return;
      var tpl = resolveMapSlug(ev.slug);
      if (tpl && tpl !== 'ga-only' && window.ROXSEL_STAGES[tpl]) {
        var base = window.ROXSEL_STAGES[tpl];
        window.ROXSEL_STAGES[ev.slug] = Object.assign({}, base, {
          venue: ev.venue || base.venue,
          currency: ev.currency || base.currency,
          _clonedFrom: tpl
        });
      }
    });
  }

  function formatEventDayMonth(iso, vtz) {
    try {
      var dt = iso ? new Date(iso) : new Date('2027-01-20T18:00:00Z');
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: vtz || 'Europe/London', day: '2-digit', month: 'short' }).formatToParts(dt);
      var day = (parts.find(function (p) { return p.type === 'day'; }) || {}).value || '20';
      var mon = ((parts.find(function (p) { return p.type === 'month'; }) || {}).value || 'JAN').toUpperCase();
      return { day: day, mon: mon };
    } catch (e) {
      return { day: '20', mon: 'JAN' };
    }
  }

  function hydrateHomepage() {
    var diff = document.getElementById('difference');
    if (diff) {
      var cfg = loadPlat();
      var sc = cfg.showcase || DEFAULT_SHOWCASE;
      var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig && window.RoxselStore.getPricingConfig()) || { charityDiscountPct: 30 };
      var disc = String(pc.charityDiscountPct != null ? pc.charityDiscountPct : 30);

      var stmt = diff.querySelector('.sig-value-statement');
      if (stmt) {
        stmt.innerHTML =
          '<span class="micro light">' + esc(sc.eyebrow) + '</span>' +
          '<h2>' + esc(sc.headlineLine1) + '<br/><em>' + esc(sc.headlineLine2) + '</em></h2>' +
          '<p style="font-size:13.5px;color:#d6e4e0;line-height:1.55;max-width:34ch;">' + esc(sc.intro) + '</p>' +
          '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:16px;">' +
            '<a href="' + esc(sc.ctaHref || './pricing.html') + '" style="color:var(--mint);font-weight:700;font-size:13px;text-decoration:none;">' + esc(sc.ctaText || 'Calculate your fees ↗') + '</a>' +
            '<a href="../02_organiser_studio/settings-basics.html#showcase-editor" style="color:rgba(255,255,255,0.72);font-size:11.5px;text-decoration:underline;">Edit in Studio</a>' +
          '</div>';
      }

      var list = diff.querySelector('.sig-value-list');
      if (list && Array.isArray(sc.highlights)) {
        list.innerHTML = sc.highlights.map(function (h) {
          var t = String(h.title || '').replace(/\{disc\}/g, disc);
          var b = String(h.body || '').replace(/\{disc\}/g, disc);
          return '<div><strong style="display:block;font-size:14.5px;">' + esc(t) + '</strong>' +
            '<p class="rx-muted" style="margin:6px 0 0;">' + esc(b) + '</p></div>';
        }).join('');
      }

      var strip = diff.querySelector('.rx-exp-strip');
      if (strip && Array.isArray(sc.experience) && sc.experience.length >= 3) {
        var icons = [
          '',
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>'
        ];
        strip.innerHTML =
          '<div><strong style="font-size:16px;display:block;line-height:1.25;">' + esc(sc.experience[0].title) + '</strong>' +
          '<span class="rx-subtle" style="display:block;margin-top:4px;">' + esc(sc.experience[0].body) + '</span></div>' +
          '<div style="display:flex;gap:10px;align-items:flex-start;"><span class="rx-ico" style="color:var(--jade);flex-shrink:0;">' + icons[1] + '</span><div>' +
          '<strong style="font-size:13.5px;display:block;">' + esc(sc.experience[1].title) + '</strong>' +
          '<span class="rx-muted" style="font-size:12.5px;">' + esc(sc.experience[1].body) + '</span></div></div>' +
          '<div style="display:flex;gap:10px;align-items:flex-start;"><span class="rx-ico" style="color:var(--jade);flex-shrink:0;">' + icons[2] + '</span><div>' +
          '<strong style="font-size:13.5px;display:block;">' + esc(sc.experience[2].title) + '</strong>' +
          '<span class="rx-muted" style="font-size:12.5px;">' + esc(sc.experience[2].body) + '</span></div></div>';
      }
    }

    var rowsHost = document.getElementById('homeEventRows');
    var trendHost = document.getElementById('homeTrendingStrip');
    var db = loadDb();
    if (rowsHost && db && Array.isArray(db.events)) {
      var liveEvs = db.events.filter(function (e) { return e.status !== 'incomplete'; });
      // Always refresh when any event field changes (not just count)
      var sig = liveEvs.map(function (e) { return [e.slug, e.title, e.venue, e.priceFrom, e.iso, e.vtz, e.isFree].join('|'); }).join(';;');
      if (rowsHost.getAttribute('data-rx-sig') !== sig) {
        rowsHost.setAttribute('data-rx-sig', sig);
        if (trendHost) {
          trendHost.innerHTML = liveEvs.map(function (ev) {
            return '<a href="./event.html?event=' + encodeURIComponent(ev.slug) + '" class="card" style="padding:0;overflow:hidden;text-decoration:none;display:flex;flex-direction:column;">' +
              '<img src="' + esc(ev.img || '../assets/hero-symphony.jpg') + '" alt="' + esc(ev.title) + '" style="width:100%;height:142px;object-fit:cover;display:block;">' +
              '<div style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;flex:1;">' +
              '<span class="badge ' + esc(ev.tagCls || 'badge-slate') + '" style="align-self:flex-start;">' + esc(ev.tag || 'Live Event') + '</span>' +
              '<strong style="font-size:15px;color:var(--ink);">' + esc(ev.title) + '</strong>' +
              '<span class="rx-subtle">' + esc(ev.venue) + '</span>' +
              '<div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;">' +
              '<strong class="tabular" style="color:var(--jade);font-size:13.5px;" data-rx-price-gbp="' + esc(ev.priceFrom) + '" data-rx-base-cur="' + esc(ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + esc(ev.priceText) + '</strong>' +
              '<span class="rx-inline-link" style="font-size:12px;font-weight:700;color:var(--jade);">View ↗</span></div></div></a>';
          }).join('');
        }
        rowsHost.innerHTML = liveEvs.map(function (ev) {
          var dm = formatEventDayMonth(ev.iso, ev.vtz);
          // C-4 fix: preserve &event=<slug> on free event checkout links
          var href = ev.isFree
            ? ('./checkout.html?free=1&event=' + encodeURIComponent(ev.slug))
            : (ev.hasSeatMap === false ? ('./event.html?event=' + encodeURIComponent(ev.slug)) : ('./seats.html?event=' + encodeURIComponent(ev.slug)));
          var cta = ev.isFree ? 'Claim Pass ↗' : (ev.hasSeatMap === false ? 'Book Tickets ↗' : 'Select Seats ↗');
          return '<article class="sig-event-row" data-event="' + esc((ev.title + ' ' + ev.venue + ' ' + ev.cat).toLowerCase()) + '" data-category="' + esc(ev.cat || 'music') + '">' +
            '<div class="sig-event-date tabular">' + dm.day + '<small>' + dm.mon + '</small></div>' +
            '<img src="' + esc(ev.img || '../assets/hero-symphony.jpg') + '" alt="' + esc(ev.title) + '"/>' +
            '<div><span class="micro jade">' + esc(ev.tag || 'Live Event') + '</span><h3 class="rx-h3" style="font-size:18px;margin-top:3px;">' + esc(ev.title) + '</h3></div>' +
            '<div class="event-location"><div class="rx-muted tabular" style="font-weight:600;color:var(--ink);" data-iso="' + esc(ev.iso || '') + '" data-venue-tz="' + esc(ev.vtz || 'Europe/London') + '">Loading...</div>' +
            '<div class="rx-subtle">' + esc(ev.venue) + ' · <strong class="rx-inline-link" style="color:var(--jade);" data-rx-price-gbp="' + esc(ev.priceFrom) + '" data-rx-base-cur="' + esc(ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + esc(ev.priceText) + '</strong></div></div>' +
            '<a class="btn btn-sm btn-outline" href="' + href + '">' + cta + '</a></article>';
        }).join('');
        var cntEl = document.getElementById('event-count');
        if (cntEl) cntEl.textContent = liveEvs.length + ' live events';
        if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
        if (window.rxSyncLocaleUi) window.rxSyncLocaleUi();
      }
    }
  }

  function enhanceSettingsBasics() {
    var sbName = document.getElementById('sbName');
    var sbAbout = document.getElementById('sbAbout');
    var hostCard = sbName && sbName.closest('.card');
    if (!hostCard || document.getElementById('rxOrgSwitchCard')) return;

    var cfg = loadPlat();
    var active = getActiveOrganiser();
    var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig && window.RoxselStore.getPricingConfig()) || {
      paygTicketFee: 0.50, paygSeatFee: 1.00, customDesignFee: 0.10, printedFee: 0.10, charityDiscountPct: 30
    };

    var sw = document.createElement('div');
    sw.id = 'rxOrgSwitchCard';
    sw.className = 'card';
    sw.style.cssText = 'margin-bottom:16px;padding:16px 20px;display:flex;flex-direction:column;gap:12px;';
    sw.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
          '<strong style="font-size:13px;">Active Organiser:</strong>' +
          '<select id="rxOrgPicker" class="select" style="width:auto;min-width:240px;height:36px;padding:4px 10px;font-size:13px;"></select>' +
          '<span id="rxOrgMetaBadge" class="badge badge-green"></span>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" id="rxAddOrgBtn" class="btn btn-sm btn-outline">+ Add Organiser</button>' +
          '<a href="./events.html" class="btn btn-sm btn-outline">Manage Events</a>' +
        '</div>' +
      '</div>' +
      '<form id="rxAddOrgForm" style="display:none;padding-top:12px;border-top:1px solid var(--line);gap:10px;flex-direction:column;">' +
        '<div class="grid-3">' +
          '<div class="field"><label for="rxNewOrgName">Organiser Name *</label><input id="rxNewOrgName" class="input" required placeholder="e.g. Northern Symphony Trust"></div>' +
          '<div class="field"><label for="rxNewOrgCur">Currency (ISO 4217)</label><select id="rxNewOrgCur" class="select"><option value="GBP">GBP (£)</option><option value="EUR">EUR (€)</option><option value="LKR">LKR (Rs)</option><option value="INR">INR (₹)</option><option value="USD">USD ($)</option><option value="AUD">AUD (A$)</option></select></div>' +
          '<div class="field"><label for="rxNewOrgEmail">Contact Email</label><input id="rxNewOrgEmail" type="email" class="input" placeholder="ops@example.org"></div>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
          '<button type="button" id="rxCancelAddOrg" class="btn btn-sm btn-outline">Cancel</button>' +
          '<button type="submit" class="btn btn-sm btn-gold">Create Organiser</button>' +
        '</div>' +
      '</form>';
    hostCard.parentNode.insertBefore(sw, hostCard);

    function syncPicker() {
      var c = loadPlat();
      var sel = document.getElementById('rxOrgPicker');
      var cur = getActiveOrganiser();
      if (sel) {
        sel.innerHTML = c.organisers.map(function (o) {
          return '<option value="' + esc(o.id) + '">' + esc(o.name) + ' (' + esc(o.country) + ' · ' + esc(o.currency) + ')</option>';
        }).join('');
        sel.value = cur.id;
      }
      var mb = document.getElementById('rxOrgMetaBadge');
      if (mb) {
        mb.className = 'badge ' + (cur.charity ? 'badge-green' : 'badge-slate');
        mb.textContent = cur.charity ? ('Charity -' + (cur.charityDiscountPct || 0) + '%') : 'Standard Rate';
      }
      if (sbName) sbName.value = cur.name || '';
      if (sbAbout) sbAbout.value = cur.about || '';
      var domEl = document.getElementById('sbDomain');
      if (domEl) domEl.value = cur.customDomain || '';
      var urlEl = document.getElementById('sbUrl');
      if (urlEl) urlEl.value = 'https://roxsel.com/o/' + (cur.slug || slugify(cur.name));
      var rNote = document.getElementById('rxOrgRateNote');
      if (rNote) rNote.value = cur.rateNote || '';
      var cChk = document.getElementById('rxOrgCharityChk');
      if (cChk) cChk.checked = !!cur.charity;
      var cPct = document.getElementById('rxOrgCharPct');
      if (cPct) cPct.value = String(cur.charityDiscountPct || 0);
      var cNo = document.getElementById('rxOrgCharNo');
      if (cNo) cNo.value = cur.charityNo || '';
    }

    document.getElementById('rxOrgPicker').addEventListener('change', function () {
      var o = setActiveOrganiser(this.value);
      syncPicker();
      if (window.rxToast && o) window.rxToast('Switched to organiser: ' + o.name, 'info');
    });

    var addForm = document.getElementById('rxAddOrgForm');
    document.getElementById('rxAddOrgBtn').addEventListener('click', function () {
      addForm.style.display = addForm.style.display === 'none' ? 'flex' : 'none';
      if (addForm.style.display === 'flex') document.getElementById('rxNewOrgName').focus();
    });
    document.getElementById('rxCancelAddOrg').addEventListener('click', function () {
      addForm.style.display = 'none';
    });
    addForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nm = (document.getElementById('rxNewOrgName').value || '').trim();
      if (!nm) { if (window.rxToast) window.rxToast('Please enter an organiser name.', 'danger'); return; }
      var candidateSlug = slugify(nm);
      if (loadPlat().organisers.some(function (o) { return o.id === candidateSlug; })) {
        if (window.rxToast) window.rxToast('An organiser with that name already exists.', 'danger');
        return;
      }
      var curCode = (document.getElementById('rxNewOrgCur').value || 'GBP').toUpperCase();
      var emIn = (document.getElementById('rxNewOrgEmail').value || '').trim();
      var email = emIn || ('ops@' + candidateSlug.slice(0, 18) + '.org');
      var org = upsertOrganiser({
        name: nm,
        email: email,
        supportEmail: emIn || ('tickets@' + candidateSlug.slice(0, 18) + '.org'),
        country: curCode === 'LKR' ? 'LK' : (curCode === 'INR' ? 'IN' : (curCode === 'EUR' ? 'EU' : (curCode === 'USD' ? 'US' : (curCode === 'AUD' ? 'AU' : 'GB')))),
        currency: curCode,
        timezone: curCode === 'LKR' ? 'Asia/Colombo' : (curCode === 'INR' ? 'Asia/Kolkata' : 'Europe/London'),
        about: 'New organiser box office managed in Roxsel Studio.',
        rateNote: 'Standard PAYG rates. Free events £0.'
      });
      seedExtraEventsIntoStore();
      addForm.reset();
      addForm.style.display = 'none';
      syncPicker();
      if (window.rxToast) window.rxToast('Added organiser: ' + org.name, 'success');
    });

    var extra = document.createElement('div');
    extra.id = 'showcase-editor';
    extra.style.cssText = 'display:flex;flex-direction:column;gap:16px;margin-top:16px;';
    var sc = cfg.showcase || DEFAULT_SHOWCASE;
    extra.innerHTML =
      '<div class="card" style="display:flex;flex-direction:column;gap:14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<h2 class="rx-h3" style="margin:0;">Organiser Charity Status &amp; Platform Rates</h2>' +
          '<span class="badge badge-gold">Per-Organiser Charity · Synced Fees</span>' +
        '</div>' +
        '<div class="grid-3">' +
          '<div class="field"><label for="rxRatePayg">Paid GA Fee (£)</label><input id="rxRatePayg" type="number" step="0.01" min="0" class="input tabular" value="' + esc(pc.paygTicketFee) + '"></div>' +
          '<div class="field"><label for="rxRateSeat">Reserved Seat Fee (£)</label><input id="rxRateSeat" type="number" step="0.01" min="0" class="input tabular" value="' + esc(pc.paygSeatFee) + '"></div>' +
          '<div class="field"><label for="rxRateDesign">Own Ticket Design Fee (£)</label><input id="rxRateDesign" type="number" step="0.01" min="0" class="input tabular" value="' + esc(pc.customDesignFee != null ? pc.customDesignFee : 0.10) + '"></div>' +
        '</div>' +
        '<div class="grid-3">' +
          '<div class="field"><label for="rxRatePrinted">Printed Fee (£)</label><input id="rxRatePrinted" type="number" step="0.01" min="0" class="input tabular" value="' + esc(pc.printedFee) + '"></div>' +
          '<div class="field"><label for="rxOrgCharPct">This Organiser Charity Discount (%)</label><input id="rxOrgCharPct" type="number" step="1" min="0" max="100" class="input tabular" value="' + esc(active.charityDiscountPct || 0) + '"></div>' +
          '<div class="field"><label for="rxOrgCharNo">Charity / Reg. No.</label><input id="rxOrgCharNo" class="input" value="' + esc(active.charityNo || '') + '" placeholder="e.g. UK Charity No. 1184290"></div>' +
        '</div>' +
        '<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;"><input id="rxOrgCharityChk" type="checkbox"' + (active.charity ? ' checked' : '') + '> <span>Verified charity / non-profit discount active for this organiser</span></label>' +
        '<div class="field"><label for="rxOrgRateNote">Rate / Fee Summary Note</label><input id="rxOrgRateNote" class="input" value="' + esc(active.rateNote || '') + '"></div>' +
        '<div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">' +
          '<button type="button" id="rxSaveRatesBtn" class="btn btn-gold">Save Rates &amp; Organiser Details</button>' +
        '</div>' +
      '</div>' +

      '<div class="card" style="display:flex;flex-direction:column;gap:14px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
          '<div><h2 class="rx-h3" style="margin:0;">Homepage “04 / WHY ROXSEL” &amp; Highlights Editor</h2>' +
          '<p class="rx-subtle" style="margin:3px 0 0;">Edits the public homepage section live in your browser preview. Use <code>{disc}</code> to insert the live charity discount percentage.</p></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<a href="../01_public_web/index.html#difference" class="btn btn-sm btn-outline">Preview Section ↗</a>' +
            '<button type="button" id="rxResetShowcaseBtn" class="btn btn-sm btn-outline">Reset Defaults</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid-3">' +
          '<div class="field"><label for="scEyebrow">Eyebrow Label</label><input id="scEyebrow" class="input" value="' + esc(sc.eyebrow) + '"></div>' +
          '<div class="field"><label for="scH1">Headline Line 1</label><input id="scH1" class="input" value="' + esc(sc.headlineLine1) + '"></div>' +
          '<div class="field"><label for="scH2">Headline Line 2 (Italic)</label><input id="scH2" class="input" value="' + esc(sc.headlineLine2) + '"></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<div class="field"><label for="scIntro">Intro Paragraph</label><textarea id="scIntro" class="textarea" rows="2">' + esc(sc.intro) + '</textarea></div>' +
          '<div class="field"><label for="scCta">CTA Link Text</label><input id="scCta" class="input" value="' + esc(sc.ctaText) + '"></div>' +
        '</div>' +
        '<div style="border-top:1px solid var(--line);padding-top:12px;">' +
          '<strong style="font-size:12.5px;display:block;margin-bottom:8px;">4 Value Highlight Cards</strong>' +
          '<div class="grid-2" id="scHighlightsWrap">' +
            sc.highlights.map(function (h, i) {
              return '<div class="field" style="padding:10px;border:1px solid var(--line);border-radius:8px;">' +
                '<input data-hl-t="' + i + '" class="input" style="margin-bottom:6px;font-weight:700;" value="' + esc(h.title) + '">' +
                '<input data-hl-b="' + i + '" class="input" value="' + esc(h.body) + '"></div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="border-top:1px solid var(--line);padding-top:12px;">' +
          '<strong style="font-size:12.5px;display:block;margin-bottom:8px;">3 Experience Strip Cards</strong>' +
          '<div class="grid-3" id="scExpWrap">' +
            sc.experience.map(function (h, i) {
              return '<div class="field" style="padding:10px;border:1px solid var(--line);border-radius:8px;">' +
                '<input data-ex-t="' + i + '" class="input" style="margin-bottom:6px;font-weight:700;" value="' + esc(h.title) + '">' +
                '<input data-ex-b="' + i + '" class="input" value="' + esc(h.body) + '"></div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;gap:10px;">' +
          '<button type="button" id="rxSaveShowcaseBtn" class="btn btn-gold">Save Showcase Copy</button>' +
        '</div>' +
      '</div>';
    hostCard.parentNode.appendChild(extra);

    syncPicker();

    var origSave = window.saveBasics;
    window.saveBasics = function () {
      var cur = getActiveOrganiser();
      upsertOrganiser({
        id: cur.id,
        name: (sbName && sbName.value.trim()) || cur.name,
        about: sbAbout ? sbAbout.value.trim() : cur.about,
        customDomain: (document.getElementById('sbDomain') && document.getElementById('sbDomain').value.trim()) || ''
      });
      if (typeof origSave === 'function') origSave();
      syncPicker();
    };

    document.getElementById('rxSaveRatesBtn').addEventListener('click', function () {
      var cur = getActiveOrganiser();
      var payg = parseFloat(document.getElementById('rxRatePayg').value || '0.50');
      var seat = parseFloat(document.getElementById('rxRateSeat').value || '1.00');
      var des = parseFloat(document.getElementById('rxRateDesign').value || '0.10');
      var prn = parseFloat(document.getElementById('rxRatePrinted').value || '0.10');
      var pct = Math.min(100, Math.max(0, parseInt(document.getElementById('rxOrgCharPct').value || '0', 10)));
      var isCh = !!document.getElementById('rxOrgCharityChk').checked;
      // H-6 fix: store charityDiscountPct strictly per organiser; do NOT clobber global platform charityDiscountPct
      upsertOrganiser({
        id: cur.id,
        charity: isCh,
        charityDiscountPct: pct,
        charityNo: (document.getElementById('rxOrgCharNo').value || '').trim(),
        rateNote: (document.getElementById('rxOrgRateNote').value || '').trim()
      });
      if (window.RoxselStore && window.RoxselStore.savePricingConfig) {
        window.RoxselStore.savePricingConfig({
          paygTicketFee: payg,
          paygSeatFee: seat,
          customDesignFee: des,
          printedFee: prn
        }, cur.name);
      }
      if (window.rxSyncPricingCopy) window.rxSyncPricingCopy();
      syncPicker();
      if (window.rxToast) window.rxToast('Saved organiser charity status & platform rates.', 'success');
    });

    document.getElementById('rxSaveShowcaseBtn').addEventListener('click', function () {
      var c = loadPlat();
      c.showcase = {
        eyebrow: document.getElementById('scEyebrow').value.trim() || DEFAULT_SHOWCASE.eyebrow,
        headlineLine1: document.getElementById('scH1').value.trim() || DEFAULT_SHOWCASE.headlineLine1,
        headlineLine2: document.getElementById('scH2').value.trim() || DEFAULT_SHOWCASE.headlineLine2,
        intro: document.getElementById('scIntro').value.trim() || DEFAULT_SHOWCASE.intro,
        ctaText: document.getElementById('scCta').value.trim() || DEFAULT_SHOWCASE.ctaText,
        ctaHref: './pricing.html',
        highlights: [0, 1, 2, 3].map(function (i) {
          return {
            title: (document.querySelector('[data-hl-t="' + i + '"]').value || '').trim(),
            body: (document.querySelector('[data-hl-b="' + i + '"]').value || '').trim()
          };
        }),
        experience: [0, 1, 2].map(function (i) {
          return {
            title: (document.querySelector('[data-ex-t="' + i + '"]').value || '').trim(),
            body: (document.querySelector('[data-ex-b="' + i + '"]').value || '').trim()
          };
        })
      };
      savePlat(c);
      if (window.rxToast) window.rxToast('Saved homepage “04 / WHY ROXSEL” & highlights copy.', 'success');
    });

    document.getElementById('rxResetShowcaseBtn').addEventListener('click', function () {
      var c = loadPlat();
      c.showcase = clone(DEFAULT_SHOWCASE);
      savePlat(c);
      location.reload();
    });
  }

  function enhanceEventsPage() {
    var tbody = document.getElementById('studioEvRows');
    if (!tbody || document.getElementById('rxEvOrgFilterBar')) return;
    var listWrap = document.getElementById('evListWrap');
    if (!listWrap) return;

    var cfg = loadPlat();
    var filterBar = document.createElement('div');
    filterBar.id = 'rxEvOrgFilterBar';
    filterBar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;';
    filterBar.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<select id="rxEvOrgFilter" class="select" style="width:auto;min-width:230px;height:36px;padding:4px 10px;font-size:12.5px;">' +
          '<option value="all">All Organisers (' + cfg.organisers.length + ')</option>' +
          cfg.organisers.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.name) + '</option>'; }).join('') +
        '</select>' +
        '<span id="rxEvCountBadge" class="badge badge-slate tabular"></span>' +
      '</div>' +
      '<a href="./settings-basics.html" class="btn btn-sm btn-outline">Edit Organisers &amp; Rates</a>';
    listWrap.parentNode.insertBefore(filterBar, listWrap);

    function drawTable() {
      var f = document.getElementById('rxEvOrgFilter').value || 'all';
      var db = loadDb();
      var all = (db && Array.isArray(db.events)) ? db.events : [];
      var rows = all.filter(function (ev) { return f === 'all' || (ev.organiserId || 'smoke-arts') === f; });
      var cnt = document.getElementById('rxEvCountBadge');
      if (cnt) cnt.textContent = rows.length + ' event' + (rows.length === 1 ? '' : 's');
      tbody.innerHTML = rows.map(function (ev) {
        var org = getOrganiserById(ev.organiserId);
        var isInc = ev.status === 'incomplete';
        var mapKey = resolveMapSlug(ev.slug);
        var mapLabel = (SEATLAYER_TEMPLATES.find(function (t) { return t.key === mapKey; }) || {}).mode || mapKey;
        return '<tr><td><strong>' + esc(ev.title) + '</strong>' +
          '<div class="rx-subtle">' + esc(ev.venue) + ' · <em>' + esc(org.name) + '</em></div>' +
          '<div class="rx-subtle">Map: ' + esc(mapLabel) + '</div></td>' +
          '<td class="tabular">' + (ev.iso ? '<span data-iso="' + esc(ev.iso) + '" data-venue-tz="' + esc(ev.vtz || 'Europe/London') + '"></span>' : 'Date TBC') + '<div class="rx-subtle">' + esc(ev.vtz || 'Europe/London') + '</div></td>' +
          '<td><span class="badge ' + esc(ev.tagCls || 'badge-slate') + '">' + esc(ev.priceText) + '</span></td>' +
          '<td class="tabular">' + Number(ev.sold || 0) + ' / ' + Number(ev.capacity || 0) + '</td>' +
          '<td><span class="badge ' + (isInc ? 'badge-slate' : 'badge-green') + '">' + (isInc ? 'Incomplete Draft' : 'Published') + '</span></td>' +
          '<td style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<a href="./event-create.html?edit=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-gold">Edit</a>' +
            '<button type="button" class="btn btn-sm btn-outline" data-edit-ev="' + esc(ev.slug) + '">Map &amp; Quick Edit</button>' +
            '<a href="../01_public_web/event.html?event=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-outline">Preview</a>' +
          '</td></tr>';
      }).join('');
      if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
    }

    var modal = document.createElement('div');
    modal.id = 'rxEditEventModal';
    modal.className = 'rx-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML =
      '<div class="rx-modal rx-modal-zoned" style="max-width:560px;">' +
        '<form id="rxEditEventForm">' +
          '<div class="rx-modal-hdr"><div><h2 class="rx-h3" style="margin:0;">Edit Event &amp; SeatLayer Map</h2><p class="rx-muted" style="margin:4px 0 0;font-size:12.5px;">Update organiser, rates, capacity, or linked existing SeatLayer map.</p></div>' +
          '<button type="button" class="btn btn-sm btn-outline" id="rxCloseEditEv">✕</button></div>' +
          '<div class="rx-modal-body" style="gap:12px;">' +
            '<input type="hidden" id="eeSlug">' +
            '<div class="field"><label for="eeTitle">Event Title *</label><input id="eeTitle" class="input" required></div>' +
            '<div class="grid-2">' +
              '<div class="field"><label for="eeOrg">Organiser</label><select id="eeOrg" class="select"></select></div>' +
              '<div class="field"><label for="eeStatus">Status</label><select id="eeStatus" class="select"><option value="published">Published</option><option value="incomplete">Incomplete Draft</option></select></div>' +
            '</div>' +
            '<div class="grid-3">' +
              '<div class="field"><label for="eePrice">From Price</label><input id="eePrice" type="number" min="0" step="0.01" class="input tabular"></div>' +
              '<div class="field"><label for="eeCur">Currency</label><select id="eeCur" class="select"><option value="GBP">GBP</option><option value="EUR">EUR</option><option value="LKR">LKR</option><option value="INR">INR</option><option value="USD">USD</option><option value="AUD">AUD</option></select></div>' +
              '<div class="field"><label for="eeCap">Capacity</label><input id="eeCap" type="number" min="1" class="input tabular"></div>' +
            '</div>' +
            '<div class="field"><label for="eeVenue">Venue</label><input id="eeVenue" class="input"></div>' +
            '<div class="field"><label for="eeMap">SeatLayer Existing Map Template</label><select id="eeMap" class="select">' +
              SEATLAYER_TEMPLATES.map(function (t) { return '<option value="' + t.key + '">' + esc(t.label) + (t.seats ? (' (' + t.seats.toLocaleString('en-GB') + ' seats)') : '') + '</option>'; }).join('') +
            '</select></div>' +
            '<div class="field"><label for="eeDesc">Description</label><textarea id="eeDesc" class="textarea" rows="2"></textarea></div>' +
          '</div>' +
          '<div class="rx-modal-ftr">' +
            '<button type="button" class="btn btn-outline" id="rxCancelEditEv">Cancel</button>' +
            '<button type="submit" class="btn btn-gold">Save Event</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(modal);

    function closeEE() { modal.classList.remove('is-open'); }
    modal.addEventListener('click', function (ev) { if (ev.target === modal) closeEE(); });
    document.getElementById('rxCloseEditEv').onclick = closeEE;
    document.getElementById('rxCancelEditEv').onclick = closeEE;

    tbody.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest && ev.target.closest('[data-edit-ev]');
      if (!btn) return;
      var slug = btn.getAttribute('data-edit-ev');
      var db = loadDb();
      var item = db && db.events.find(function (x) { return x.slug === slug; });
      if (!item) return;
      var c = loadPlat();
      document.getElementById('eeSlug').value = item.slug;
      document.getElementById('eeTitle').value = item.title || '';
      document.getElementById('eeOrg').innerHTML = c.organisers.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.name) + '</option>'; }).join('');
      document.getElementById('eeOrg').value = item.organiserId || 'smoke-arts';
      document.getElementById('eeStatus').value = item.status === 'incomplete' ? 'incomplete' : 'published';
      document.getElementById('eePrice').value = Number(item.priceFrom || 0);
      document.getElementById('eeCur').value = item.currency || 'GBP';
      document.getElementById('eeCap').value = Number(item.capacity || 500);
      document.getElementById('eeVenue').value = item.venue || '';
      document.getElementById('eeMap').value = resolveMapSlug(item.slug);
      document.getElementById('eeDesc').value = item.description || '';
      modal.classList.add('is-open');
    });

    document.getElementById('rxEditEventForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var slug = document.getElementById('eeSlug').value;
      var tpl = document.getElementById('eeMap').value;
      var title = document.getElementById('eeTitle').value.trim();
      updateEventDetails(slug, {
        title: title,
        organiserId: document.getElementById('eeOrg').value,
        status: document.getElementById('eeStatus').value,
        priceFrom: parseFloat(document.getElementById('eePrice').value || '0'),
        currency: document.getElementById('eeCur').value,
        capacity: parseInt(document.getElementById('eeCap').value || '500', 10),
        venue: document.getElementById('eeVenue').value.trim(),
        description: document.getElementById('eeDesc').value.trim(),
        seatMapTemplate: tpl
      });
      assignSeatMapToEvent(slug, tpl, title);
      closeEE();
      drawTable();
      if (window.rxToast) window.rxToast('Event & SeatLayer map updated.', 'success');
    });

    document.getElementById('rxEvOrgFilter').addEventListener('change', drawTable);
    drawTable();
  }

  function enhanceEventCreatePage() {
    var seatMode = document.getElementById('ecSeatingMode');
    if (!seatMode || document.getElementById('ecSeatMap')) return;
    var cfg = loadPlat();
    var active = getActiveOrganiser();
    var infoCard = seatMode.closest('.card');
    if (!infoCard) return;

    var orgRow = document.createElement('div');
    orgRow.className = 'grid-2';
    orgRow.innerHTML =
      '<div class="field"><label for="ecOrganiser">Organiser / Box Office</label>' +
        '<select id="ecOrganiser" class="select">' +
          cfg.organisers.map(function (o) { return '<option value="' + esc(o.id) + '"' + (o.id === active.id ? ' selected' : '') + '>' + esc(o.name) + ' (' + esc(o.currency) + ')</option>'; }).join('') +
        '</select>' +
      '</div>' +
      '<div class="field"><label for="ecCurrency">Currency</label>' +
        '<select id="ecCurrency" class="select"><option value="GBP">GBP (£)</option><option value="EUR">EUR (€)</option><option value="LKR">LKR (Rs)</option><option value="INR">INR (₹)</option><option value="USD">USD ($)</option><option value="AUD">AUD (A$)</option></select>' +
      '</div>';
    var titleField = document.getElementById('ecTitle').closest('.field');
    if (titleField) titleField.parentNode.insertBefore(orgRow, titleField);
    document.getElementById('ecCurrency').value = active.currency || 'GBP';

    var mapBox = document.createElement('div');
    mapBox.className = 'field';
    mapBox.style.cssText = 'padding:12px 14px;border:1px solid var(--line);border-radius:9px;background:var(--paper);';
    mapBox.innerHTML =
      '<label for="ecSeatMap">SeatLayer Existing Map Template (clone for this event)</label>' +
      '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
        '<select id="ecSeatMap" class="select" style="flex:1;min-width:220px;">' +
          SEATLAYER_TEMPLATES.map(function (t) { return '<option value="' + t.key + '">' + esc(t.label) + (t.seats ? (' · ' + t.seats.toLocaleString('en-GB') + ' seats') : '') + '</option>'; }).join('') +
        '</select>' +
        '<a id="ecMapPreviewLink" href="./settings-seating.html?event=autumn-gala-2026" target="_blank" class="btn btn-sm btn-outline">Preview Map ↗</a>' +
      '</div>' +
      '<span class="field-hint">New events inherit the selected SeatLayer map immediately on <code>seats.html</code> and clone cleanly when SeatLayer API / MCP is connected.</span>';
    var seatGrid = seatMode.closest('.grid-2');
    if (seatGrid && seatGrid.parentNode) seatGrid.parentNode.insertBefore(mapBox, seatGrid.nextSibling);

    document.getElementById('ecSeatMap').addEventListener('change', function () {
      var tpl = this.value;
      var lnk = document.getElementById('ecMapPreviewLink');
      if (lnk) lnk.href = './settings-seating.html?event=' + encodeURIComponent(tpl === 'ga-only' ? 'autumn-gala-2026' : tpl);
      var meta = SEATLAYER_TEMPLATES.find(function (t) { return t.key === tpl; });
      if (meta && meta.venue && tpl !== 'ga-only') {
        var vEl = document.getElementById('ecVenue');
        if (vEl && (!vEl.value || vEl.value === 'Wigmore Hall, London')) vEl.value = meta.venue;
      }
    });

    // H-4 fix: await SeatLayer clone (max 1.5s) before redirecting to events.html
    var origSaveEv = window.saveEventDraft;
    window.saveEventDraft = function (status) {
      var beforeSlugs = ((loadDb() && loadDb().events) || []).map(function (e) { return e.slug; });
      var createdSlug = (typeof origSaveEv === 'function') ? origSaveEv(status, { deferRedirect: true }) : null;
      var db = loadDb();
      if (!db || !Array.isArray(db.events)) return;
      var created = (createdSlug && db.events.find(function (e) { return e.slug === createdSlug; }))
        || db.events.find(function (e) { return beforeSlugs.indexOf(e.slug) < 0; });
      if (created) {
        var tpl = document.getElementById('ecSeatMap').value || 'autumn-gala-2026';
        var orgId = document.getElementById('ecOrganiser').value || active.id;
        var cur = document.getElementById('ecCurrency').value || 'GBP';
        var tplObj = SEATLAYER_TEMPLATES.find(function (t) { return t.key === tpl; });
        var isEditQs = !!new URLSearchParams(window.location.search).get('edit');
        updateEventDetails(created.slug, {
          organiserId: orgId,
          currency: cur,
          seatMapTemplate: tpl,
          hasSeatMap: tpl !== 'ga-only',
          capacity: isEditQs ? Number(created.capacity || 500) : (tplObj && tplObj.seats ? tplObj.seats : (created.capacity || 500))
        });
        assignSeatMapToEvent(created.slug, tpl, created.title).finally(function () {
          window.location.href = './events.html';
        });
      }
    };
  }

  function enhanceSeatingSettingsPage() {
    var preview = document.getElementById('studioSeatPreview');
    if (!preview || document.getElementById('rxSlMcpCard')) return;
    var grid = preview.closest('.rx-seating-settings-grid');
    if (!grid) return;

    var db = loadDb();
    var evs = (db && Array.isArray(db.events)) ? db.events : [];

    var card = document.createElement('div');
    card.id = 'rxSlMcpCard';
    card.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-top:18px;';
    card.innerHTML =
      '<div class="card" style="display:flex;flex-direction:column;gap:12px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<h2 class="rx-h3" style="margin:0;">Clone Existing Map to Event</h2>' +
          '<span class="badge badge-green">Instant Local Clone</span>' +
        '</div>' +
        '<div class="field"><label for="slCloneEv">Target Event</label><select id="slCloneEv" class="select">' +
          evs.map(function (e) { return '<option value="' + esc(e.slug) + '">' + esc(e.title) + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="field"><label for="slCloneTpl">Existing SeatLayer Map Template</label><select id="slCloneTpl" class="select">' +
          SEATLAYER_TEMPLATES.filter(function (t) { return t.key !== 'ga-only'; }).map(function (t) {
            return '<option value="' + t.key + '">' + esc(t.label) + ' (' + t.seats.toLocaleString('en-GB') + ' seats)</option>';
          }).join('') +
        '</select></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" id="slCloneBtn" class="btn btn-gold">Clone &amp; Link Map</button>' +
          '<button type="button" id="slClonePrevBtn" class="btn btn-outline">Preview Selected</button>' +
        '</div>' +
        '<div id="slCloneStatus" class="rx-subtle"></div>' +
      '</div>' +

      '<div class="card" style="display:flex;flex-direction:column;gap:12px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<h2 class="rx-h3" style="margin:0;">SeatLayer Designer MCP</h2>' +
          '<span class="badge badge-gold">OAuth 2.1 Browser Sign-In</span>' +
        '</div>' +
        '<p class="rx-muted" style="margin:0;font-size:12.5px;line-height:1.5;">Connect <code>https://mcp.seatlayer.io/mcp</code> in your MCP client to design or clone cloud maps interactively. SeatLayer MCP requires OAuth 2.1 browser sign-in rather than <code>sk_test_…</code> keys.</p>' +
        '<pre id="slMcpJson" class="mono" style="margin:0;padding:10px 12px;border-radius:8px;border:1px solid var(--line);background:var(--paper);font-size:11.5px;overflow-x:auto;">{\n  "mcpServers": {\n    "seatlayer": {\n      "url": "https://mcp.seatlayer.io/mcp"\n    }\n  }\n}</pre>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" id="slCopyMcpBtn" class="btn btn-sm btn-outline">Copy MCP Config</button>' +
          '<button type="button" id="slCheckApiBtn" class="btn btn-sm btn-outline">Check Local SeatLayer API</button>' +
        '</div>' +
        '<div id="slMcpStatus" class="rx-subtle"></div>' +
      '</div>';
    grid.parentNode.appendChild(card);

    document.getElementById('slCloneBtn').addEventListener('click', function () {
      var evSlug = document.getElementById('slCloneEv').value;
      var tpl = document.getElementById('slCloneTpl').value;
      var stEl = document.getElementById('slCloneStatus');
      stEl.textContent = 'Linking map template…';
      assignSeatMapToEvent(evSlug, tpl, evSlug).then(function (res) {
        stEl.textContent = res && res.mode === 'seatlayer-cloud'
          ? ('Cloned on SeatLayer Cloud for ' + evSlug + '.')
          : ('Linked existing map "' + tpl + '" to "' + evSlug + '" (ready on seats.html & settings-seating.html).');
        if (window.previewChart) window.previewChart(tpl);
        if (window.rxToast) window.rxToast('Map template linked to ' + evSlug + '.', 'success');
      });
    });

    document.getElementById('slClonePrevBtn').addEventListener('click', function () {
      var tpl = document.getElementById('slCloneTpl').value;
      if (window.previewChart) window.previewChart(tpl);
    });

    document.getElementById('slCopyMcpBtn').addEventListener('click', function () {
      var txt = document.getElementById('slMcpJson').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
      }
      if (window.rxToast) window.rxToast('Copied SeatLayer MCP config JSON.', 'success');
    });

    document.getElementById('slCheckApiBtn').addEventListener('click', function () {
      var out = document.getElementById('slMcpStatus');
      out.textContent = 'Checking /api/seatlayer/maps…';
      fetch('/api/seatlayer/maps')
        .then(function (r) { return r.json(); })
        .then(function (d) {
          out.textContent = d.cloudConnected
            ? ('SeatLayer API live (' + (d.maps ? d.maps.length : 0) + ' maps available).')
            : ('Offline local templates ready (' + (d.maps ? d.maps.length : 5) + ' bundled maps). Configure SEATLAYER_SECRET_KEY for Cloud.');
        })
        .catch(function () {
          out.textContent = 'Proxy endpoint unavailable — start node serve.mjs inside netlify_deploy/ or deploy Netlify Functions.';
        });
    });
  }

  window.RoxselPlatform = {
    SEATLAYER_TEMPLATES: SEATLAYER_TEMPLATES,
    getConfig: loadPlat,
    getOrganisers: function () { return loadPlat().organisers; },
    getActiveOrganiser: getActiveOrganiser,
    setActiveOrganiser: setActiveOrganiser,
    upsertOrganiser: upsertOrganiser,
    updateEventDetails: updateEventDetails,
    assignSeatMapToEvent: assignSeatMapToEvent,
    resolveMapSlug: resolveMapSlug,
    aliasClonedStages: aliasClonedStages
  };

  function enhanceBuyerSeatsPage() {
    var sel = document.getElementById('venueSel');
    if (!sel || !window.ROXSEL_STAGES) return;
    aliasClonedStages();
    var db = loadDb();
    var evs = (db && Array.isArray(db.events)) ? db.events : [];
    evs.forEach(function (ev) {
      if (ev.hasSeatMap === false || !window.ROXSEL_STAGES[ev.slug]) return;
      if (!Array.prototype.some.call(sel.options, function (o) { return o.value === ev.slug; })) {
        var opt = document.createElement('option');
        opt.value = ev.slug;
        opt.textContent = ev.title + ' · ' + (ev.venue || 'Cloned Map');
        sel.appendChild(opt);
      }
    });
    var want = new URLSearchParams(window.location.search).get('event') || '';
    if (want && window.ROXSEL_STAGES[want] && sel.value !== want && typeof window.loadSelectedVenue === 'function') {
      sel.value = want;
      window.loadSelectedVenue(want);
    }
  }

  function boot() {
    seedExtraEventsIntoStore();
    aliasClonedStages();
    hydrateHomepage();
    var p = (window.location.pathname || '').replace(/\\/g, '/');
    if (/\/settings-basics\.html$/i.test(p)) enhanceSettingsBasics();
    else if (/\/events\.html$/i.test(p) && /\/02_organiser_studio\//i.test(p)) enhanceEventsPage();
    else if (/\/event-create\.html$/i.test(p)) enhanceEventCreatePage();
    else if (/\/settings-seating\.html$/i.test(p)) enhanceSeatingSettingsPage();
    else if (/\/seats\.html$/i.test(p)) enhanceBuyerSeatsPage();
  }

  /* ---------------------------------------------------------------------------
   * Hide injected elements by class name (e.g. Netlify's `.nl-wrap` badge
   * widget on deployed sites). Accepts a class name ('nl-wrap') or a full
   * selector list. Defence in depth:
   *   1. stylesheet with !important  — beats Netlify's own !important rules
   *      of equal specificity (ours is injected later);
   *   2. inline !important per match — beats ANY stylesheet;
   *   3. MutationObserver childList  — catches elements injected later
   *      (SPAs, route changes, delayed scripts);
   *   4. MutationObserver attributes — re-applies if their script rewrites
   *      style/class to make the badge visible again (guarded, no loops);
   *   5. open Shadow DOM roots are scanned AND observed;
   *   6. rescans on DOMContentLoaded and window load as safety nets.
   * ------------------------------------------------------------------------ */
  function hideByClassName(className) {
    const selector = /^[.#]/.test(className) ? className : `.${CSS.escape(className)}`;
    const styleId = `hide-style-${className.replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '')}`;
    const observedRoots = [];

    // 1. Inject a CSS rule so matching elements stay hidden immediately
    const injectHideStyle = (root) => {
      const target = root === document ? (document.head || document.documentElement) : root;
      if (!target || target.querySelector?.(`#${CSS.escape(styleId)}`)) return;

      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `${selector} { display: none !important; visibility: hidden !important; pointer-events: none !important; }`;
      target.appendChild(style);
    };

    const applyHide = (el) => {
      el.style.setProperty('display', 'none', 'important');
      el.style.setProperty('visibility', 'hidden', 'important');
      el.style.setProperty('pointer-events', 'none', 'important');
      if (el.getAttribute('aria-hidden') !== 'true') el.setAttribute('aria-hidden', 'true');
    };

    // 2. Hide matching elements inside a node or root
    const hideInNode = (node) => {
      if (!node || (node !== document && node.nodeType !== Node.ELEMENT_NODE && !(node instanceof ShadowRoot))) {
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE && node.matches?.(selector)) {
        applyHide(node);
      }

      node.querySelectorAll?.(selector).forEach(applyHide);
    };

    const observeRoot = (root) => {
      if (!root || observedRoots.indexOf(root) !== -1) return;
      observedRoots.push(root);
      observer.observe(root, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class', 'hidden'],
      });
    };

    // 3. Scan document and any open Shadow DOMs (hide + start observing each root)
    const scanAll = (root = document) => {
      injectHideStyle(root);
      hideInNode(root);
      observeRoot(root);

      root.querySelectorAll?.('*').forEach((el) => {
        if (el.shadowRoot) {
          scanAll(el.shadowRoot);
        }
      });
    };

    // 4. Watch for elements added later and for style/class rewrites
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          for (const node of mutation.addedNodes) {
            if (node.nodeType === Node.ELEMENT_NODE) {
              hideInNode(node);
              if (node.shadowRoot) scanAll(node.shadowRoot);

              node.querySelectorAll?.('*').forEach((child) => {
                if (child.shadowRoot) scanAll(child.shadowRoot);
              });
            }
          }
        } else if (mutation.type === 'attributes') {
          const target = mutation.target;
          // Re-apply only when a rewrite actually un-hid the element (no loops)
          if (
            target.nodeType === Node.ELEMENT_NODE &&
            target.matches?.(selector) &&
            target.style.getPropertyValue('display') !== 'none'
          ) {
            applyHide(target);
          }
        }
      }
    });

    // Run immediately, after DOM finishes loading, and once more on full load
    scanAll();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => scanAll());
    }
    window.addEventListener('load', () => scanAll());
  }

  // Hide the whole Netlify badge widget: wrapper + popup card + badge button
  hideByClassName('.nl-wrap,.nl-badge,.nl-card,#nl-badge,#nl-card');

  seedExtraEventsIntoStore();
  aliasClonedStages();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
