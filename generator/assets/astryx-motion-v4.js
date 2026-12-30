/* ============================================================================
 * Roxsel × Astryx Motion, Quick-Jump Palette & Flow Runtime (v5 — QA Fixed)
 *  - Tokenized durations, easing curves, character presets & tempo multiplier
 *  - Pure GPU-composited transform/opacity only (zero layout thrash / jerks)
 *  - Zero opacity:0 page hides, zero fullscreen skeletons, zero press ripples
 *  - Hover/focus document prefetch for snappy page-to-page navigation
 *  - Fixed #rxToastBox GPU entrance animation
 *  - Theme Drawer motion controls (Crisp / Standard / Expressive + Tempo)
 *  - Ctrl+K / Cmd+K Quick Jump Command Palette across all 54 pages
 * ============================================================================ */
(function () {
  if (window.__rxAstryxLoaded) return;
  window.__rxAstryxLoaded = true;

  var ROOT = document.documentElement;

  function getRouteBase() {
    var p = (window.location.pathname || '').replace(/\\/g, '/');
    var inSub = /\/(01_public_web|02_organiser_studio|03_super_admin|04_buyer_mobile_app|05_organiser_mobile_app|06_gatekeeper_app)\//i.test(p);
    return inSub ? '..' : '.';
  }

  var CHAR_TEMPO = { crisp: 0.78, standard: 1, expressive: 1.25 };

  window.rxGetMotionState = function () {
    var ch = 'standard';
    var tp = 1;
    try {
      ch = localStorage.getItem('roxsel_motion_character') || 'standard';
      if (!CHAR_TEMPO[ch]) ch = 'standard';
      var rawTp = parseFloat(localStorage.getItem('roxsel_motion_tempo') || '');
      tp = !isNaN(rawTp) && rawTp >= 0.7 && rawTp <= 1.5 ? rawTp : CHAR_TEMPO[ch];
    } catch (e) {}
    return { character: ch, tempo: tp };
  };

  window.rxSyncMotionUi = function () {
    var st = window.rxGetMotionState();
    ROOT.setAttribute('data-motion', st.character);
    ROOT.style.setProperty('--rx-tempo', String(st.tempo));

    document.querySelectorAll('[data-rx-motion-opt]').forEach(function (btn) {
      btn.classList.toggle('is-selected', btn.getAttribute('data-rx-motion-opt') === st.character);
    });
    var slider = document.getElementById('rxTempoSlider');
    var lbl = document.getElementById('rxTempoVal');
    if (slider) slider.value = String(st.tempo);
    if (lbl) lbl.textContent = st.tempo.toFixed(2) + '×';

    document.querySelectorAll('iframe[data-rx-autoheight]').forEach(function (fr) {
      try {
        if (fr.contentWindow) {
          fr.contentWindow.postMessage({ type: 'rx-motion-sync', character: st.character, tempo: st.tempo }, '*');
        }
      } catch (e) {}
    });
  };

  window.rxSetMotionCharacter = function (character) {
    var ch = CHAR_TEMPO[character] ? character : 'standard';
    try {
      localStorage.setItem('roxsel_motion_character', ch);
      localStorage.setItem('roxsel_motion_tempo', String(CHAR_TEMPO[ch]));
    } catch (e) {}
    window.rxSyncMotionUi();
    if (window.rxToast) window.rxToast('Motion feel set to ' + ch + ' (' + CHAR_TEMPO[ch].toFixed(2) + '×).', 'success');
  };

  window.rxSetMotionTempo = function (val) {
    var n = Math.min(1.5, Math.max(0.75, parseFloat(val || '1') || 1));
    try { localStorage.setItem('roxsel_motion_tempo', String(n)); } catch (e) {}
    window.rxSyncMotionUi();
  };

  try { window.rxSyncMotionUi(); } catch (e) {}

  /* ---- Instant hover/focus prefetch for snappy page-to-page navigation ---- */
  function initLinkPrefetch() {
    if (!/^https?:$/i.test(window.location.protocol)) return;
    var seen = {};
    function prefetch(a) {
      if (!a || !a.href) return;
      var raw = a.getAttribute('href') || '';
      if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      var u;
      try { u = new URL(a.href, window.location.href); } catch (e) { return; }
      if (u.origin !== window.location.origin || u.pathname === window.location.pathname) return;
      if (!/\.html?$/i.test(u.pathname) || /\/contact\.html$/i.test(u.pathname)) return;
      var key = u.origin + u.pathname;
      if (seen[key]) return;
      seen[key] = true;
      var lk = document.createElement('link');
      lk.rel = 'prefetch';
      lk.as = 'document';
      lk.href = key;
      document.head.appendChild(lk);
    }
    document.addEventListener('pointerenter', function (ev) {
      var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
      if (a) prefetch(a);
    }, { capture: true, passive: true });
    document.addEventListener('focusin', function (ev) {
      var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
      if (a) prefetch(a);
    }, { passive: true });
  }

  /* ---- Motion Controls inside Theme & Banner Drawer ---- */
  function enhanceThemeDrawer() {
    var drawer = document.getElementById('rxSideDrawer');
    if (!drawer || document.getElementById('rxMotionDrawerSection')) return;
    var sec = document.createElement('div');
    sec.id = 'rxMotionDrawerSection';
    sec.style.cssText = 'padding-top:12px;border-top:1px solid var(--line,#dce4df);display:flex;flex-direction:column;gap:8px;';
    sec.innerHTML =
      '<div style="font-size:11px;font-weight:700;color:var(--slate);letter-spacing:0.04em;">MOTION SYSTEM</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<button type="button" class="rx-pill-choice" data-rx-motion-opt="crisp" onclick="window.rxSetMotionCharacter(\'crisp\')">Crisp</button>' +
        '<button type="button" class="rx-pill-choice" data-rx-motion-opt="standard" onclick="window.rxSetMotionCharacter(\'standard\')">Standard</button>' +
        '<button type="button" class="rx-pill-choice" data-rx-motion-opt="expressive" onclick="window.rxSetMotionCharacter(\'expressive\')">Expressive</button>' +
      '</div>' +
      '<label style="display:flex;align-items:center;gap:10px;font-size:11.5px;color:var(--slate);">' +
        '<span>Tempo</span>' +
        '<input id="rxTempoSlider" type="range" min="0.75" max="1.5" step="0.05" value="1" aria-label="Animation tempo multiplier" style="flex:1;accent-color:var(--jade,#176b65);" oninput="window.rxSetMotionTempo(this.value)">' +
        '<strong id="rxTempoVal" class="tabular" style="min-width:38px;text-align:right;color:var(--ink);">1.00×</strong>' +
      '</label>' +
      '<button type="button" class="btn btn-sm btn-outline" style="width:100%;justify-content:center;" onclick="window.rxToggleSideDrawer&&window.rxToggleSideDrawer();window.rxOpenCmdPalette&&window.rxOpenCmdPalette();">Quick Jump Palette <span class="rx-kbd">Ctrl K</span></button>';
    drawer.appendChild(sec);
    window.rxSyncMotionUi();
  }

  function wrapToast() {
    if (typeof window.rxToast !== 'function' || window.__rxToastWrapped) return;
    window.__rxToastWrapped = true;
    var orig = window.rxToast;
    window.rxToast = function () {
      var res = orig.apply(this, arguments);
      var box = document.getElementById('rxToastBox');
      if (box) {
        box.classList.remove('rx-toast-motion');
        requestAnimationFrame(function () { box.classList.add('rx-toast-motion'); });
      }
      return res;
    };
  }

  /* ---- Quick Jump Command Palette (Ctrl+K / Cmd+K) — All 54 Pages ---- */
  function buildCmdItems() {
    var base = getRouteBase();
    return [
      { g: 'Actions', t: 'Toggle Dark / Light Mode', s: 'Switch surface polarity across all pages', fn: function () { if (window.rxToggleSurfaceMode) window.rxToggleSurfaceMode(); } },
      { g: 'Actions', t: 'Motion: Crisp (0.78×)', s: 'Fast, tight motion character', fn: function () { window.rxSetMotionCharacter('crisp'); } },
      { g: 'Actions', t: 'Motion: Standard (1.00×)', s: 'Balanced motion character', fn: function () { window.rxSetMotionCharacter('standard'); } },
      { g: 'Actions', t: 'Motion: Expressive (1.25×)', s: 'Calm, spacious motion character', fn: function () { window.rxSetMotionCharacter('expressive'); } },
      { g: 'Actions', t: 'Open Theme & Banner Drawer', s: 'Palettes, hero concepts & motion tempo', fn: function () { if (window.rxToggleSideDrawer) window.rxToggleSideDrawer(); } },
      { g: 'Actions', t: 'Open Roxsel Assistant', s: 'Guided preview Q&A widget', fn: function () { if (window.rxToggleChat) window.rxToggleChat(); } },
      { g: 'Public Web', t: 'Home', s: 'Hero carousel, trending events & value overview', h: base + '/01_public_web/index.html' },
      { g: 'Public Web', t: 'Discover Events', s: 'Spotlight carousel, category filters & search', h: base + '/01_public_web/events.html' },
      { g: 'Public Web', t: 'Event Details', s: 'Event page, tiers, family packs & passcode gate', h: base + '/01_public_web/event.html' },
      { g: 'Public Web', t: 'Interactive Seating (2D/3D)', s: 'Retina Canvas floorplan & SeatLayer Cloud holds', h: base + '/01_public_web/seats.html' },
      { g: 'Public Web', t: 'Checkout', s: 'Fees, promos, Gift Aid, Klarna via Stripe & BACS', h: base + '/01_public_web/checkout.html' },
      { g: 'Public Web', t: 'Order Confirmation', s: 'Dual QR (RXT1:) & EAN-13 ticket credentials', h: base + '/01_public_web/confirmation.html' },
      { g: 'Public Web', t: 'Pricing & Fee Calculator', s: 'UK-draft-v5 flat pricing calculator', h: base + '/01_public_web/pricing.html' },
      { g: 'Public Web', t: 'Tickets for Resale', s: 'Guest-browsable verified resale marketplace', h: base + '/01_public_web/resale.html' },
      { g: 'Public Web', t: 'Feature Atlas (24 Capabilities)', s: 'Explore full platform capability showcase', h: base + '/01_public_web/features.html' },
      { g: 'Public Web', t: 'How Roxsel Works', s: 'Step-by-step organiser & buyer journey', h: base + '/01_public_web/how-it-works.html' },
      { g: 'Public Web', t: 'Who We Are / Our Story', s: 'About Roxsel Limited', h: base + '/01_public_web/about.html' },
      { g: 'Public Web', t: 'Box Office Storefront', s: 'Sample public organiser profile page', h: base + '/01_public_web/organiser-profile.html' },
      { g: 'Public Web', t: 'Help Centre & FAQs', s: 'Fees, barcodes, timezones & support', h: base + '/01_public_web/faq.html' },
      { g: 'Public Web', t: 'Contact & Book a Demo', s: 'Open quick demo / enquiry popup', fn: function () { if (window.rxOpenContactModal) window.rxOpenContactModal('demo'); } },
      { g: 'Public Web', t: 'Privacy & Cookie Preferences', s: 'Consent record & data rights DSAR form', h: base + '/01_public_web/privacy.html' },
      { g: 'Buyer & Account', t: 'My Tickets (Signature Wallet)', s: 'Orders, digital wallet passes & refunds', h: base + '/01_public_web/find-tickets.html' },
      { g: 'Buyer & Account', t: 'Priority Access & Waitlist', s: 'Register interest & manage waitlist entries', h: base + '/01_public_web/priority-access.html' },
      { g: 'Buyer & Account', t: 'My Account', s: 'Profile roles, passkeys & recent bookings', h: base + '/01_public_web/account.html' },
      { g: 'Buyer & Account', t: 'Communication Preferences', s: 'Email, SMS & WhatsApp opt-in settings', h: base + '/01_public_web/privacy-prefs.html' },
      { g: 'Buyer & Account', t: 'Sign In', s: 'Unified OTP, Passkey & OAuth login', h: base + '/01_public_web/login.html' },
      { g: 'Buyer & Account', t: 'Create Account (3-Step OTP)', s: 'OTP-first unified account onboarding', h: base + '/01_public_web/signup.html' },
      { g: 'Buyer & Account', t: 'Launch Box Office (Onboarding)', s: 'Free £0 or paid organiser setup flow', h: base + '/01_public_web/onboarding.html' },
      { g: 'Buyer & Account', t: 'Buyer Mobile App Wallet', s: 'Mobile companion QR & EAN-13 pass deck', h: base + '/04_buyer_mobile_app/index.html' },
      { g: 'Organiser Studio', t: 'Studio Overview', s: 'KPIs, readiness summary & quick actions', h: base + '/02_organiser_studio/index.html' },
      { g: 'Organiser Studio', t: 'Organiser Journey & Readiness', s: '7-step setup checklist & publishing gates', h: base + '/02_organiser_studio/journey.html' },
      { g: 'Organiser Studio', t: 'Events & Calendar', s: 'Published events, drafts & calendar grid', h: base + '/02_organiser_studio/events.html' },
      { g: 'Organiser Studio', t: 'Create & Edit Events', s: 'Event Builder, Ticket Types & Light Ticket Design', h: base + '/02_organiser_studio/event-create.html' },
      { g: 'Organiser Studio', t: 'Seller Connect (Box Office POS)', s: 'Email lookup POS, discounts, cash, card & printed', h: base + '/02_organiser_studio/seller-connect.html' },
      { g: 'Organiser Studio', t: 'Orders & Bank Transfers', s: 'BACS approval & compensating refunds', h: base + '/02_organiser_studio/orders.html' },
      { g: 'Organiser Studio', t: 'Promote & Discount Codes', s: 'Live checkout promo codes & workbench', h: base + '/02_organiser_studio/promote.html' },
      { g: 'Organiser Studio', t: 'Reports & Reconciliation', s: 'Fee ledger & offline scan sync review', h: base + '/02_organiser_studio/reports.html' },
      { g: 'Organiser Studio', t: 'Studio Sign In', s: 'Organiser Studio portal login', h: base + '/02_organiser_studio/login.html' },
      { g: 'Organiser Studio', t: 'Organiser Mobile App', s: 'Pocket ops, live check-ins & BACS confirm', h: base + '/05_organiser_mobile_app/index.html' },
      { g: 'Studio Settings', t: 'Basic Settings', s: 'Name, UK 24h formats, timezone & domain', h: base + '/02_organiser_studio/settings-basics.html' },
      { g: 'Studio Settings', t: 'Box Office Design', s: 'Storefront theme & device preview', h: base + '/02_organiser_studio/settings-design.html' },
      { g: 'Studio Settings', t: 'Emails & Contact Routing', s: 'Confirmation templates & support inboxes', h: base + '/02_organiser_studio/settings-emails-contact.html' },
      { g: 'Studio Settings', t: 'Checkout Form Questions', s: 'Buyer, event & attendee field rules', h: base + '/02_organiser_studio/settings-checkout.html' },
      { g: 'Studio Settings', t: 'Fees, Tax & Settlement', s: 'Flat ticket fees, VAT & direct settlement', h: base + '/02_organiser_studio/settings-fees-billing.html' },
      { g: 'Studio Settings', t: 'Payments & Service Agreement', s: 'Stripe Connect, Klarna BNPL & BACS', h: base + '/02_organiser_studio/settings-payments.html' },
      { g: 'Studio Settings', t: 'Seating Charts', s: 'Venue floorplan & 3D preview library', h: base + '/02_organiser_studio/settings-seating.html' },
      { g: 'Studio Settings', t: 'Team Access & Roles', s: 'Invite managers, POS & door scanners', h: base + '/02_organiser_studio/settings-team.html' },
      { g: 'Studio Settings', t: 'Banned Emails & Domains', s: 'Blocklists & bulk CSV import', h: base + '/02_organiser_studio/settings-banned.html' },
      { g: 'Studio Settings', t: 'Add-Ons & Growth Tools', s: 'Multi-checkout, refund protection & API', h: base + '/02_organiser_studio/extensions-p5.html' },
      { g: 'Roxsel Admin', t: 'Charity & Policies', s: 'Charity discount approval & theme switcher', h: base + '/03_super_admin/index.html' },
      { g: 'Roxsel Admin', t: 'Journey Readiness Review', s: 'Read-only organiser compliance inspection', h: base + '/03_super_admin/journey-review.html' },
      { g: 'Roxsel Admin', t: 'Pricing & Fees Configurator', s: 'Single source of truth UK-draft-v5 editor', h: base + '/03_super_admin/pricing.html' },
      { g: 'Roxsel Admin', t: 'Finance & Settlement Billing', s: 'PAYG ledger, payout approvals & settlements', h: base + '/03_super_admin/billing.html' },
      { g: 'Roxsel Admin', t: 'Modules, Barcode & Help Controls', s: '3-module grants, EAN-13/UPC-A & Roxsel Help', h: base + '/03_super_admin/modules.html' },
      { g: 'Roxsel Admin', t: 'Metrics & Cloud Costs', s: 'Illustrative sandbox telemetry overview', h: base + '/03_super_admin/metrics.html' },
      { g: 'Roxsel Admin', t: 'Audit & Activity Logs', s: 'Append-only cross-portal event trail', h: base + '/03_super_admin/audit.html' },
      { g: 'Roxsel Admin', t: 'Global Privacy & DSAR', s: '6-year legal hold & regional frameworks', h: base + '/03_super_admin/privacy.html' },
      { g: 'Roxsel Admin', t: 'Admin Sign In', s: 'Roxsel Super Admin portal login', h: base + '/03_super_admin/login.html' },
      { g: 'Roxsel Scan', t: 'Live Door Scanner', s: 'Dual RXT1: QR + EAN-13 gate check-in', h: base + '/06_gatekeeper_app/index.html' },
      { g: 'Roxsel Scan', t: 'Devices & Venue LAN', s: 'Handheld pairing, cache purge & relays', h: base + '/06_gatekeeper_app/devices.html' },
      { g: 'Roxsel Scan', t: 'Scanner Sign In', s: 'Door scanner operator sign in', h: base + '/06_gatekeeper_app/login.html' }
    ];
  }

  var cmdEl = null;
  var cmdActiveIdx = 0;
  var cmdFiltered = [];
  var lastFocused = null;

  function renderCmdList(query) {
    var listEl = document.getElementById('rxCmdList');
    if (!listEl) return;
    var q = (query || '').trim().toLowerCase();
    var all = buildCmdItems();
    cmdFiltered = all.filter(function (it) {
      return !q || (it.t + ' ' + it.s + ' ' + it.g).toLowerCase().indexOf(q) >= 0;
    });
    cmdActiveIdx = 0;
    if (!cmdFiltered.length) {
      listEl.innerHTML = '<div class="rx-cmd-empty">No matching pages or actions for "' + String(query).replace(/</g, '&lt;') + '".</div>';
      return;
    }
    var html = '';
    var lastGroup = '';
    cmdFiltered.forEach(function (it, i) {
      if (it.g !== lastGroup) {
        lastGroup = it.g;
        html += '<div class="rx-cmd-group">' + it.g + '</div>';
      }
      html += '<button type="button" class="rx-cmd-item' + (i === 0 ? ' is-selected' : '') + '" data-cmd-idx="' + i + '" role="option" aria-selected="' + (i === 0 ? 'true' : 'false') + '">' +
        '<div><strong>' + it.t + '</strong><span>' + it.s + '</span></div>' +
        '<span class="rx-cmd-go">' + (it.fn ? 'Run' : 'Open ↗') + '</span>' +
      '</button>';
    });
    listEl.innerHTML = html;
  }

  function runCmd(idx) {
    var it = cmdFiltered[idx];
    if (!it) return;
    window.rxCloseCmdPalette();
    if (typeof it.fn === 'function') it.fn();
    else if (it.h) window.location.href = it.h;
  }

  function moveCmd(delta) {
    if (!cmdFiltered.length) return;
    cmdActiveIdx = (cmdActiveIdx + delta + cmdFiltered.length) % cmdFiltered.length;
    var btns = cmdEl.querySelectorAll('.rx-cmd-item');
    btns.forEach(function (b, i) {
      var on = i === cmdActiveIdx;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && b.scrollIntoView) b.scrollIntoView({ block: 'nearest' });
    });
  }

  function ensureCmdPalette() {
    if (cmdEl) return cmdEl;
    var pageTotal = buildCmdItems().filter(function (it) { return !!it.h || it.t === 'Contact & Book a Demo'; }).length;
    cmdEl = document.createElement('div');
    cmdEl.id = 'rxCmdBackdrop';
    cmdEl.className = 'rx-cmd-backdrop';
    cmdEl.setAttribute('role', 'dialog');
    cmdEl.setAttribute('aria-modal', 'true');
    cmdEl.setAttribute('aria-label', 'Quick Jump Command Palette');
    cmdEl.innerHTML =
      '<div class="rx-cmd-dialog">' +
        '<div class="rx-cmd-head">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
          '<input id="rxCmdInput" type="search" placeholder="Jump to any page, setting, or action…" autocomplete="off" aria-label="Search pages and actions">' +
          '<button type="button" class="rx-cmd-esc" onclick="window.rxCloseCmdPalette()" aria-label="Close palette">ESC</button>' +
        '</div>' +
        '<div id="rxCmdList" class="rx-cmd-list" role="listbox"></div>' +
        '<div class="rx-cmd-foot">' +
          '<span><span class="rx-kbd">↑↓</span> navigate</span>' +
          '<span><span class="rx-kbd">↵</span> open</span>' +
          '<span><span class="rx-kbd">ESC</span> close</span>' +
          '<span style="margin-left:auto;">' + pageTotal + ' pages</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(cmdEl);

    cmdEl.addEventListener('click', function (ev) {
      if (ev.target === cmdEl) { window.rxCloseCmdPalette(); return; }
      var item = ev.target && ev.target.closest && ev.target.closest('.rx-cmd-item');
      if (item) runCmd(parseInt(item.getAttribute('data-cmd-idx') || '0', 10));
    });
    var inp = document.getElementById('rxCmdInput');
    inp.addEventListener('input', function () { renderCmdList(inp.value); });
    inp.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown') { ev.preventDefault(); moveCmd(1); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); moveCmd(-1); }
      else if (ev.key === 'Enter') { ev.preventDefault(); runCmd(cmdActiveIdx); }
    });
    return cmdEl;
  }

  window.rxOpenCmdPalette = function () {
    lastFocused = document.activeElement;
    var el = ensureCmdPalette();
    renderCmdList('');
    el.classList.add('is-open');
    var inp = document.getElementById('rxCmdInput');
    if (inp) { inp.value = ''; requestAnimationFrame(function () { inp.focus(); }); }
  };

  window.rxCloseCmdPalette = function () {
    if (!cmdEl) return;
    cmdEl.classList.remove('is-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      try { lastFocused.focus(); } catch (e) {}
    }
  };

  document.addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && String(ev.key || '').toLowerCase() === 'k') {
      ev.preventDefault();
      if (cmdEl && cmdEl.classList.contains('is-open')) window.rxCloseCmdPalette();
      else window.rxOpenCmdPalette();
      return;
    }
    if (ev.key === 'Escape') {
      if (cmdEl && cmdEl.classList.contains('is-open')) {
        window.rxCloseCmdPalette();
        return;
      }
      document.querySelectorAll('.rx-modal-backdrop.is-open,.rx-drawer-backdrop.is-open,.rx-chat-panel.is-open,.rx-side-drawer.is-open').forEach(function (el) {
        el.classList.remove('is-open');
      });
    }
  });

  var contactEl = null;
  var contactLastFocus = null;

  function ensureContactModal() {
    if (contactEl) return contactEl;
    contactEl = document.createElement('div');
    contactEl.id = 'rxContactModal';
    contactEl.className = 'rx-modal-backdrop';
    contactEl.setAttribute('role', 'dialog');
    contactEl.setAttribute('aria-modal', 'true');
    contactEl.setAttribute('aria-labelledby', 'rxCtTitle');
    contactEl.innerHTML =
      '<div class="rx-modal rx-modal-zoned" style="max-width:480px;">' +
        '<form id="rxContactModalForm">' +
          '<div class="rx-modal-hdr">' +
            '<div>' +
              '<h2 id="rxCtTitle" class="rx-h3" style="margin:0;font-size:20px;">Book a demo</h2>' +
              '<p id="rxCtSub" class="rx-muted" style="margin:4px 0 0;font-size:13px;">Book a demo or send us a message.</p>' +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-outline" style="padding:4px 9px;" onclick="window.rxCloseContactModal()" aria-label="Close popup">✕</button>' +
          '</div>' +
          '<div class="rx-modal-body" style="gap:14px;">' +
            '<div class="field"><label for="rxCtName">Full name *</label><input id="rxCtName" class="input" required placeholder="Your name"></div>' +
            '<div class="field"><label for="rxCtEmail">Email address *</label><input id="rxCtEmail" class="input" type="email" required placeholder="you@example.com"></div>' +
            '<div class="field">' +
              '<label for="rxCtTopic">Enquiry type *</label>' +
              '<select id="rxCtTopic" class="select">' +
                '<option value="demo">Book a demo</option>' +
                '<option value="charity">Charity pricing eligibility</option>' +
                '<option value="support">Event / ticket support</option>' +
                '<option value="partnerships">Enterprise &amp; partnerships</option>' +
              '</select>' +
            '</div>' +
            '<div class="field"><label for="rxCtMsg">Message *</label><textarea id="rxCtMsg" class="textarea" rows="3" required placeholder="Tell us about your event or question..."></textarea></div>' +
            '<div id="rxCtAck" class="badge badge-green" style="display:none;align-self:flex-start;">Enquiry recorded locally. No live email was sent in this preview.</div>' +
          '</div>' +
          '<div class="rx-modal-ftr">' +
            '<button type="button" class="btn btn-outline" onclick="window.rxCloseContactModal()">Cancel</button>' +
            '<button type="submit" class="btn btn-gold">Submit Enquiry &rarr;</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(contactEl);

    contactEl.addEventListener('click', function (ev) {
      if (ev.target === contactEl) window.rxCloseContactModal();
    });
    var form = document.getElementById('rxContactModalForm');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nameEl = document.getElementById('rxCtName');
      var emailEl = document.getElementById('rxCtEmail');
      var topicEl = document.getElementById('rxCtTopic');
      var msgEl = document.getElementById('rxCtMsg');
      var ackEl = document.getElementById('rxCtAck');
      if (window.RoxselStore && window.RoxselStore.addEnquiry) {
        window.RoxselStore.addEnquiry({
          name: nameEl ? nameEl.value : '',
          email: emailEl ? emailEl.value : '',
          type: topicEl ? topicEl.value : 'demo',
          message: msgEl ? msgEl.value : ''
        });
      }
      if (ackEl) ackEl.style.display = 'inline-flex';
      if (window.rxToast) window.rxToast('Enquiry saved locally.', 'success');
      if (msgEl) msgEl.value = '';
    });
    return contactEl;
  }

  window.rxOpenContactModal = function (topic) {
    contactLastFocus = document.activeElement;
    var el = ensureContactModal();
    var valid = { demo: 1, charity: 1, support: 1, partnerships: 1 };
    var chosen = valid[topic] ? topic : 'demo';
    var sel = document.getElementById('rxCtTopic');
    var titleEl = document.getElementById('rxCtTitle');
    var subEl = document.getElementById('rxCtSub');
    var ackEl = document.getElementById('rxCtAck');
    var nameEl = document.getElementById('rxCtName');
    var emailEl = document.getElementById('rxCtEmail');
    if (sel) sel.value = chosen;
    if (titleEl) titleEl.textContent = chosen === 'demo' ? 'Book a demo' : "Let's talk events.";
    if (subEl) subEl.textContent = chosen === 'demo' ? 'Send us a quick note to schedule a walkthrough.' : 'Send us a message and we will get back to you.';
    if (ackEl) ackEl.style.display = 'none';
    if (window.RoxselStore && window.RoxselStore.isAuthenticated && window.RoxselStore.isAuthenticated('buyer')) {
      var s = (window.RoxselStore.getSession && window.RoxselStore.getSession('buyer')) || {};
      if (s.name && nameEl && !nameEl.value) nameEl.value = s.name;
      if (s.email && emailEl && !emailEl.value) emailEl.value = s.email;
    }
    el.classList.add('is-open');
    requestAnimationFrame(function () {
      if (nameEl && !nameEl.value) nameEl.focus();
      else if (emailEl && !emailEl.value) emailEl.focus();
      else {
        var msgEl = document.getElementById('rxCtMsg');
        if (msgEl) msgEl.focus();
      }
    });
  };

  window.rxCloseContactModal = function () {
    if (!contactEl) return;
    contactEl.classList.remove('is-open');
    if (contactLastFocus && typeof contactLastFocus.focus === 'function') {
      try { contactLastFocus.focus(); } catch (e) {}
    }
  };

  function initContactModalLinks() {
    document.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      if (/\/contact\.html$/i.test(window.location.pathname || '')) return;
      var u;
      try { u = new URL(a.href, window.location.href); } catch (e) { return; }
      if (u.origin !== window.location.origin || !/\/contact\.html$/i.test(u.pathname)) return;
      ev.preventDefault();
      var rawTopic = u.searchParams.get('topic') || '';
      var fallback = /demo/i.test(a.textContent || '') ? 'demo' : 'support';
      window.rxOpenContactModal(rawTopic || fallback);
    });
  }

  function loadPlatformRuntime() {
    if (window.__rxPlatformLoaded || document.getElementById('rxPlatformScript')) return;
    var sc = document.createElement('script');
    sc.id = 'rxPlatformScript';
    sc.src = getRouteBase() + '/assets/roxsel-platform-v4.js';
    sc.defer = true;
    document.head.appendChild(sc);
  }

  // Inject platform runtime immediately so it runs right after inline page scripts without waiting for DOMContentLoaded
  loadPlatformRuntime();

  function boot() {
    loadPlatformRuntime();
    initLinkPrefetch();
    initContactModalLinks();
    enhanceThemeDrawer();
    wrapToast();
    window.addEventListener('storage', function (ev) {
      if (ev.key === 'roxsel_motion_character' || ev.key === 'roxsel_motion_tempo') window.rxSyncMotionUi();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
