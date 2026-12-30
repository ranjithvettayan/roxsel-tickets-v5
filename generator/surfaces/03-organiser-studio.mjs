import { SVG_ICONS } from '../tokens-v3.mjs';
import { studioShell, renderHtmlDocument, workspaceSwitcherDropdown, roxselWordmarkImg } from '../lib/chrome-v3.mjs';
import { buildSeatLayerRuntimeV3 } from '../lib/seatlayer-v3.mjs';

const STUDIO_SHARED_HEAD = `<style>
  html, body, main, .rx-studio-wrap { max-width: 100%; overflow-x: clip; }
  .rx-cal-cell { min-height: 78px; border: 1px solid var(--line, #dce4df); border-radius: 8px; padding: 8px; background: var(--white, #ffffff); }
  .rx-cal-cell.has-ev { background: var(--mint-soft, #e1f1e9); }
  @media (max-width: 1120px) {
    .rx-studio-top-inner { height: auto !important; min-height: 58px; padding: 10px 18px !important; flex-wrap: wrap !important; gap: 10px !important; }
    .rx-studio-top-inner > div:first-child { flex-wrap: wrap; max-width: 100%; min-width: 0; }
    .rx-studio-nav { max-width: 100%; }
    .rx-studio-right { flex-wrap: wrap; max-width: 100%; }
  }
  @media (max-width: 640px) {
    #aiEvPrompt, #aiTcPrompt { min-width: 0 !important; }
  }
  html[data-surface="dark"] .card-warm,
  html[data-surface="dark"] .card-orchid { background: #162432 !important; border-color: #284056 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] .rx-tab.is-active { color: var(--mint, #b8f2da) !important; border-bottom-color: var(--mint, #b8f2da) !important; }
  html[data-surface="dark"] .rx-cal-cell { background: #141f2b !important; border-color: #253647 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] .rx-cal-cell.has-ev { background: #122924 !important; border-color: #2b5e4f !important; }
  html[data-surface="dark"] .rx-studio-subbox,
  html[data-surface="dark"] label[style*="#f7f8f4"],
  html[data-surface="dark"] summary[style*="#f7f8f4"],
  html[data-surface="dark"] #saPreview,
  html[data-surface="dark"] #aiTcOut,
  html[data-surface="dark"] #scIssuedBox { background: #182534 !important; border-color: #2a3d50 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] .rx-studio-hdrbar { background: #141f2b !important; border-color: #253647 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] #dsPreviewFrame { background: #182534 !important; border-color: #2a3d50 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] .rx-studio-tile { background: #182534 !important; border-color: #2a3d50 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] a[style*="#176b65"],
  html[data-surface="dark"] span[style*="#176b65"],
  html[data-surface="dark"] td[style*="#176b65"],
  html[data-surface="dark"] div[style*="#176b65"] { color: var(--mint, #b8f2da) !important; }
  html[data-surface="dark"] div[style*="#087448"],
  html[data-surface="dark"] td[style*="#087448"],
  html[data-surface="dark"] strong[style*="#087448"] { color: #6ee7b7 !important; }
  html[data-surface="dark"] .rx-subtle { color: #9db0bd !important; }
  html[data-surface="dark"] [style*="border-top:1px solid #dce4df"],
  html[data-surface="dark"] [style*="border-bottom:1px solid #dce4df"] { border-color: #253647 !important; }
</style>`;

export function buildOrganiserStudioScreens(slManifest) {
  const out = {};
  const slJson = JSON.stringify(slManifest || {});
  const slRuntime = buildSeatLayerRuntimeV3();

  // 16B. UNIFIED LOGIN (/02_organiser_studio/login.html)
  out['02_organiser_studio/login.html'] = renderHtmlDocument({
    title: 'Sign In — Roxsel Studio',
    headExtra: `<style>
      html,body{max-width:100%;overflow-x:clip;}
      html[data-surface="dark"] .rx-org-pill{background:#182636 !important;color:var(--mint,#b8f2da) !important;border:1px solid #2a3e54;}
      html[data-surface="dark"] #orgLockMsg{background:#122924 !important;color:#b8f2da !important;border-color:#2b5e4f !important;}
      html[data-surface="dark"] #orgErrMsg{background:#3b1518 !important;color:#fecaca !important;border-color:#7f1d1d !important;}
      html[data-surface="dark"] .rx-org-turnstile{background:#111a24 !important;border-color:#253647 !important;color:#6ee7b7 !important;}
      html[data-surface="dark"] .rx-org-link{color:var(--mint,#b8f2da) !important;}
      html[data-surface="dark"] .rx-org-divider{color:#9db0bd !important;}
    </style>`,
    bodyHtml: `
    <main id="mainContent" tabindex="-1" style="min-height:100vh;position:relative;display:flex;align-items:center;justify-content:center;padding:20px;background:#082f35;overflow:hidden;">
      <img src="../assets/hero-symphony.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.18;filter:blur(4px);transform:scale(1.04);">
      <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 20%, rgba(23,107,101,0.45), rgba(8,47,53,0.92));"></div>

      <div class="card rx-modal rx-modal-sm" style="position:relative;z-index:2;width:100%;margin:auto;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
          <a href="../01_public_web/find-tickets.html" class="rx-org-pill" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#e1f1e9;color:#082f35;font-size:11.5px;font-weight:700;text-decoration:none;">Not an Event Creator? <u>Find your tickets ↗</u></a>
          <a href="../01_public_web/index.html" class="btn btn-sm btn-outline" aria-label="Return to home">✕</a>
        </div>
        <div style="margin-bottom:12px;"><span class="sig-brand-pill">${roxselWordmarkImg(true, 26)}</span></div>
        <h1 class="rx-h2" style="margin:0;">Good to see you again</h1>
        <p class="rx-muted" style="margin:6px 0 16px;font-size:13px;">Sign in once for your tickets &amp; box office. Don't have an account? <a href="../01_public_web/signup.html" class="rx-org-link" style="color:#176b65;font-weight:700;">Set one up</a></p>

        <div id="orgLockMsg" style="display:none;margin-bottom:14px;padding:10px 12px;border-radius:8px;background:#e1f1e9;color:#082f35;border:1px solid #b8f2da;font-size:12.5px;">
          Please sign in to access Organiser Studio.
        </div>
        <div id="orgErrMsg" style="display:none;margin-bottom:14px;padding:10px 12px;border-radius:8px;background:#FEE2E2;color:#991B1B;border:1px solid #FCA5A5;font-size:12.5px;"></div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <button type="button" class="btn btn-outline" style="width:100%;justify-content:center;" onclick="submitOrgPasskey('Google')">Continue with Google</button>
          <button type="button" class="btn btn-outline" style="width:100%;justify-content:center;" onclick="submitOrgPasskey('Apple')">Continue with Apple</button>
          <button type="button" class="btn btn-mint" style="width:100%;justify-content:center;" onclick="submitOrgPasskey('Passkey')">Continue with Passkey</button>
        </div>

        <div class="rx-org-divider" style="text-align:center;margin:14px 0;font-size:11.5px;color:#536568;">or sign in with email</div>

        <form onsubmit="event.preventDefault();submitOrgLogin();" style="display:flex;flex-direction:column;gap:10px;">
          <input id="orgEmail" type="email" class="input" value="ops@smokearts.org" placeholder="Email address" autocomplete="email">
          <input id="orgPw" type="password" class="input" value="••••••••••••" placeholder="Password" autocomplete="current-password">
          <div class="rx-org-turnstile" style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#087448;background:#f7f8f4;padding:7px 10px;border-radius:6px;border:1px solid #dce4df;flex-wrap:wrap;gap:6px;">
            <span>✓ Bot protection check ready</span>
            <button type="button" class="rx-org-link" style="background:none;border:none;font-size:11.5px;color:#176b65;font-weight:700;cursor:pointer;padding:0;" onclick="document.getElementById('orgForgotDrawer').classList.add('is-open')">Forgot password?</button>
          </div>
          <button id="orgSignInBtn" type="submit" class="btn btn-dark" style="width:100%;">Continue &rarr;</button>
        </form>
      </div>
    </main>

    <div id="orgForgotDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="orgFgTitle">
      <div class="rx-drawer">
        <div class="rx-drawer-hdr"><h2 id="orgFgTitle" class="rx-h3">Reset Password</h2><button type="button" class="btn btn-sm btn-outline" onclick="this.closest('.rx-drawer-backdrop').classList.remove('is-open')" aria-label="Close">✕</button></div>
        <div class="rx-drawer-body">
          <div class="field"><label for="orgFgEmail">Account Email</label><input id="orgFgEmail" type="email" class="input" placeholder="you@example.org"></div>
          <p class="rx-muted">In this preview, password reset emails are simulated locally.</p>
          <div id="orgFgAck" style="display:none;" class="badge badge-green">Preview reset request logged.</div>
        </div>
        <div class="rx-drawer-ftr">
          <button type="button" class="btn btn-outline" onclick="this.closest('.rx-drawer-backdrop').classList.remove('is-open')">Close</button>
          <button type="button" class="btn btn-dark" onclick="document.getElementById('orgFgAck').style.display='inline-flex';window.rxToast('Preview reset link recorded.','success')">Send Link</button>
        </div>
      </div>
    </div>`,
    scriptExtra: `
      if (new URLSearchParams(window.location.search).get('locked') === '1') {
        var m = document.getElementById('orgLockMsg');
        if (m) m.style.display = 'block';
      }
      function finishOrgSignIn(em, provider) {
        var hasBo = window.RoxselStore && window.RoxselStore.hasBoxOfficeForEmail ? window.RoxselStore.hasBoxOfficeForEmail(em) : false;
        if (window.RoxselStore) {
          window.RoxselStore.loginUnified({ email: em, name: em.split('@')[0], role: hasBo ? 'organiser' : 'visitor', hasBoxOffice: hasBo, provider: provider || 'Email' });
        }
        window.location.href = hasBo ? './index.html' : '../01_public_web/onboarding.html';
      }
      window.submitOrgLogin = function() {
        var em = (document.getElementById('orgEmail').value || '').trim();
        var pw = document.getElementById('orgPw').value || '';
        var err = document.getElementById('orgErrMsg');
        if (!em || em.indexOf('@') < 1 || pw.length < 4) {
          err.style.display = 'block';
          err.textContent = 'Enter a valid email and password to sign in.';
          return;
        }
        err.style.display = 'none';
        finishOrgSignIn(em, 'Email');
      };
      window.submitOrgPasskey = function(provider) {
        var em = (document.getElementById('orgEmail').value || 'ops@smokearts.org').trim();
        finishOrgSignIn(em, provider || 'Passkey');
      };
    `,
  });

  // 17. ORGANISER OVERVIEW DASHBOARD (M-6 wired timeframe selector + dynamic timezone subtitle!)
  out['02_organiser_studio/index.html'] = renderHtmlDocument({
    title: 'Box Office Overview',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'overview',
      pageTitle: 'Smoke Arts Charitable Trust',
      subtitle: 'Organiser Portal',
      actionsHtml: '<a href="./journey.html" class="btn btn-sm btn-outline">Organiser Journey</a><a href="../01_public_web/organiser-profile.html" class="btn btn-sm btn-outline">Public Storefront ↗</a><select id="kpiEventFilter" class="select" aria-label="Filter KPIs by event" style="width:auto;height:36px;max-width:200px;" onchange="renderOverviewKpis()"><option value="all">All events</option></select><select id="kpiTimeframe" class="select" aria-label="KPI timeframe" style="width:auto;height:36px;" onchange="renderOverviewKpis()"><option value="30">Last 30 days</option><option value="1">Today</option><option value="all">All time</option></select>',
      content: `
      <div class="grid-4" style="margin-bottom:26px;">
        <div class="card"><div class="rx-muted">Events in Studio</div><div id="kpiEvCnt" class="rx-h2 tabular" style="margin-top:6px;">5</div><div id="kpiDraftHint" class="rx-subtle" style="margin-top:4px;">0 incomplete drafts</div></div>
        <div class="card"><div class="rx-muted">Orders received</div><div id="kpiOrdCnt" class="rx-h2 tabular" style="margin-top:6px;">3</div><div class="rx-subtle" style="margin-top:4px;color:#087448;">Live synced with Checkout &amp; POS</div></div>
        <div class="card"><div class="rx-muted">Tickets issued</div><div id="kpiTixCnt" class="rx-h2 tabular" style="margin-top:6px;">4</div><div class="rx-subtle" style="margin-top:4px;">Free tickets pay £0 fee</div></div>
        <div class="card-dark"><div style="color:#d6e4e0;font-size:13px;">Gross sales (preview)</div><div id="kpiRev" class="tabular" style="font-size:28px;font-weight:800;color:#b8f2da;margin-top:6px;">£475.34</div><div id="kpiCharityTag" style="color:#d6e4e0;font-size:12px;margin-top:4px;">30% Charity Waiver Active</div></div>
      </div>

      <div class="grid-2" style="margin-bottom:26px;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
            <div>
              <h2 class="rx-h3" style="margin:0;">Organiser Journey Readiness</h2>
              <span class="rx-subtle">Live status of the 7 setup steps governing Free &amp; Paid publishing</span>
            </div>
            <span id="ovJourneyBadge" class="badge badge-green">7 / 7 Complete</span>
          </div>
          <progress id="ovJourneyBar" class="rx-journey-progress" max="7" value="7" aria-label="Organiser setup progress"></progress>
          <div id="ovJourneyList" style="display:flex;flex-direction:column;gap:8px;font-size:13px;margin:14px 0 16px;"></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a href="./journey.html" class="btn btn-sm btn-dark">Open Journey &amp; Evidence &rarr;</a>
            <a href="./settings-basics.html" class="btn btn-sm btn-outline">Box Office Settings</a>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:8px;flex-wrap:wrap;">
            <h2 class="rx-h3">Quick actions</h2>
            <a href="../05_organiser_mobile_app/index.html" class="btn btn-sm btn-outline">Organiser Mobile App ↗</a>
          </div>
          <div class="grid-2" style="gap:12px;">
            <a href="./event-create.html" class="card rx-studio-tile" style="text-decoration:none;padding:16px;background:#f7f8f4;"><strong>Create Event</strong><div class="rx-subtle" style="margin-top:4px;">Free £0 · GA <span data-rx-fee-payg>£0.50</span> · Seated <span data-rx-fee-seat>£1.00</span></div></a>
            <a href="./seller-connect.html" class="card rx-studio-tile" style="text-decoration:none;padding:16px;background:#f7f8f4;"><strong>Seller Connect POS</strong><div class="rx-subtle" style="margin-top:4px;">Cash, comp &amp; printed sales</div></a>
            <a href="./orders.html" class="card rx-studio-tile" style="text-decoration:none;padding:16px;background:#f7f8f4;"><strong>Orders &amp; BACS</strong><div id="kpiBacsHint" class="rx-subtle" style="margin-top:4px;">1 pending transfer</div></a>
            <a href="./reports.html" class="card rx-studio-tile" style="text-decoration:none;padding:16px;background:#f7f8f4;"><strong>Reports</strong><div class="rx-subtle" style="margin-top:4px;">Fee ledger &amp; CSV exports</div></a>
          </div>
          <div class="rx-sandbox-notice" style="margin-top:14px;padding:11px 13px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;font-size:12px;color:#536568;">
            <strong>Preview note:</strong> KPIs reflect local browser orders &amp; simplified UK-draft-v5 event pricing (£0 Free · <span data-rx-fee-payg>£0.50</span> GA · <span data-rx-fee-seat>£1.00</span> Seated · zero prepaid credits).
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h2 class="rx-h3">Events in Box Office</h2>
            <p class="rx-subtle" style="margin:2px 0 0;">Published and incomplete draft events synced locally with the storefront</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="./events.html" class="btn btn-sm btn-outline">Manage All Events ↗</a>
            <a href="./event-create.html" class="btn btn-sm btn-dark">+ New Event</a>
          </div>
        </div>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Event</th><th>Date &amp; Timezone</th><th>Sold / Cap</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody id="overviewEvRows"></tbody>
          </table>
        </div>
      </div>`,
    }),
    scriptExtra: `
      window.renderOverviewKpis = function() {
        if (!window.RoxselStore) return;
        var st = window.RoxselStore.getState();
        var tf = (document.getElementById('kpiTimeframe') && document.getElementById('kpiTimeframe').value) || '30';
        var evF = (document.getElementById('kpiEventFilter') && document.getElementById('kpiEventFilter').value) || 'all';
        var allOrders = st.orders || [];
        var now = Date.now();
        var orders = allOrders.filter(function(o){
          if (evF !== 'all' && o.eventKey !== evF) return false;
          if (tf === 'all') return true;
          var dt = o.createdAt ? new Date(o.createdAt.replace(' ', 'T')) : null;
          if (!dt || isNaN(dt.getTime())) return tf !== '1';
          var diffDays = (now - dt.getTime()) / 86400000;
          return tf === '1' ? diffDays <= 1.5 : diffDays <= 30;
        });
        var evsAll = window.RoxselStore.getEvents() || [];
        var evs = evF === 'all' ? evsAll : evsAll.filter(function(e){ return e.slug === evF; });
        var drafts = evs.filter(function(e){ return e.status === 'incomplete'; }).length;
        var tixTotal = orders.reduce(function(s, o){ return s + (o.qty || 0); }, 0);
        var revGross = orders.reduce(function(s, o){ return s + Math.max(0, Number(o.total || 0) - Number(o.refundedTotal || 0)); }, 0);
        var pc = window.RoxselStore.getPricingConfig();
        document.getElementById('kpiEvCnt').textContent = String(evs.length);
        document.getElementById('kpiDraftHint').textContent = drafts + ' incomplete draft' + (drafts === 1 ? '' : 's');
        document.getElementById('kpiOrdCnt').textContent = String(orders.length);
        document.getElementById('kpiTixCnt').textContent = String(tixTotal);
        document.getElementById('kpiRev').textContent = '£' + Math.max(0, revGross).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        document.getElementById('kpiCharityTag').textContent = st.charityApproved ? (pc.charityDiscountPct + '% Charity Waiver Active') : 'Standard Rate (Charity Pending)';
        var pendingBacs = allOrders.filter(function(o){ return (o.status || '').indexOf('Awaiting') >= 0; }).length;
        document.getElementById('kpiBacsHint').textContent = pendingBacs ? (pendingBacs + ' pending transfer') : 'All transfers settled';
      };
      if (window.RoxselStore) {
        var ovEvList = window.RoxselStore.getEvents() || [];
        var evFEl = document.getElementById('kpiEventFilter');
        if (evFEl && ovEvList.length) {
          evFEl.innerHTML = '<option value="all">All events (' + ovEvList.length + ')</option>' + ovEvList.map(function(e){
            return '<option value="' + window.rxEsc(e.slug) + '">' + window.rxEsc(e.title) + '</option>';
          }).join('');
        }
        renderOverviewKpis();
        var st = window.RoxselStore.getState();
        var evs = window.RoxselStore.getEvents() || [];
        var boOv = window.RoxselStore.getBoxOffice ? window.RoxselStore.getBoxOffice() : null;
        var ovH1 = document.querySelector('#mainContent h1.rx-h2');
        var ovSub = ovH1 && ovH1.nextElementSibling;
        if (boOv && boOv.name && ovH1) ovH1.textContent = boOv.name;
        if (ovSub) {
          var tzName = (window.RoxselStore.getLocale && window.RoxselStore.getLocale().timezone) || window.RoxselTZ || 'Europe/London';
          ovSub.textContent = 'Organiser Portal · Default Timezone: ' + tzName;
        }
        var defs = window.RoxselStore.getJourneyStepDefs();
        var j = window.RoxselStore.getJourneyState();
        var done = defs.filter(function(d){ return j.steps[d[0]] && j.steps[d[0]].status === 'Complete'; }).length;
        var bdg = document.getElementById('ovJourneyBadge');
        bdg.textContent = done + ' / ' + defs.length + ' Complete';
        bdg.className = 'badge ' + (done === defs.length ? 'badge-green' : (done >= 4 ? 'badge-gold' : 'badge-slate'));
        var bar = document.getElementById('ovJourneyBar');
        if (bar) { bar.max = defs.length; bar.value = done; }
        document.getElementById('ovJourneyList').innerHTML = defs.slice(0, 4).map(function(d) {
          var s = (j.steps[d[0]] && j.steps[d[0]].status) || 'Not started';
          var ok = s === 'Complete';
          return '<div class="rx-inline-row" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;gap:10px;">'
            + '<span>' + (ok ? '✓ ' : '○ ') + window.rxEsc(d[1]) + '</span>'
            + '<span class="rx-journey-badge-pill ' + (ok ? 'is-done' : (s === 'Needs review' ? 'is-warn' : 'is-blocked')) + '">' + window.rxEsc(s) + '</span></div>';
        }).join('');

        var ovBody = document.getElementById('overviewEvRows');
        if (ovBody && evs.length) {
          ovBody.innerHTML = evs.map(function(ev) {
            var isInc = ev.status === 'incomplete';
            var stBadge = isInc ? '<span class="badge badge-slate">Incomplete</span>' : '<span class="badge badge-green">Published</span>';
            return '<tr><td><strong>' + window.rxEsc(ev.title) + '</strong><div class="rx-subtle">' + window.rxEsc(ev.venue) + '</div></td>'
              + '<td class="tabular">' + (ev.iso ? '<span data-iso="' + window.rxEsc(ev.iso) + '" data-venue-tz="' + window.rxEsc(ev.vtz) + '"></span>' : 'Date TBC') + '<div class="rx-subtle">' + window.rxEsc(ev.vtz) + '</div></td>'
              + '<td class="tabular">' + ev.sold + ' / ' + ev.capacity + '</td>'
              + '<td>' + stBadge + '</td>'
              + '<td style="display:flex;gap:6px;flex-wrap:wrap;"><a href="./event-create.html?edit=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-dark">Edit</a><a href="../01_public_web/event.html?event=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-outline">Preview</a></td></tr>';
          }).join('');
          if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
        }
        if (window.rxSyncPricingCopy) window.rxSyncPricingCopy();
      }
    `,
  });

  // 17B. ORGANISER JOURNEY & READINESS
  out['02_organiser_studio/journey.html'] = renderHtmlDocument({
    title: 'Organiser Journey & Readiness',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'journey',
      pageTitle: 'Organiser Journey & Readiness',
      subtitle: 'Complete the 7 setup steps to unlock free (£0) publishing, paid ticket sales, and bank payouts.',
      actionsHtml: '<button type="button" class="btn btn-sm btn-outline" onclick="exportJourneyCsv()">Export CSV</button>',
      content: `
      <section class="card rx-jr-hero">
        <div class="rx-jr-hero-top">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:8px;">
              <div>
                <span class="micro jade">SETUP PROGRESS</span>
                <h2 id="jrHead" class="rx-h2" style="margin-top:2px;">7 of 7 complete</h2>
              </div>
              <strong id="jrPct" class="tabular" style="font-size:20px;color:var(--jade);">100%</strong>
            </div>
            <progress id="jrProgress" class="rx-journey-progress" max="7" value="7" aria-label="Setup completion"></progress>
            <p id="jrSub" class="rx-muted" style="margin:8px 0 0;font-size:13px;">All required steps for free and paid event publishing are recorded.</p>
          </div>
          <div id="jrMilestones" class="rx-jr-milestones"></div>
        </div>
        <div class="rx-jr-note">
          <span><strong>Preview mode:</strong> Evidence is saved locally in your browser (production connects live KYC/KYB &amp; Stripe Connect webhooks).</span>
          <span>Account: <strong id="jrAccountLbl" class="mono">ops@smokearts.org</strong></span>
        </div>
      </section>

      <div class="rx-jr-layout">
        <section class="card" style="padding:22px 26px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
            <div>
              <h2 class="rx-h3" style="margin:0;">Setup Checklist</h2>
              <span class="rx-subtle">Record sandbox evidence or jump directly to each configuration page</span>
            </div>
            <div class="rx-jr-filters" role="group" aria-label="Filter checklist">
              <button type="button" class="rx-jr-filter is-active" data-jf="all" onclick="setJrFilter('all',this)">All</button>
              <button type="button" class="rx-jr-filter" data-jf="todo" onclick="setJrFilter('todo',this)">Remaining</button>
              <button type="button" class="rx-jr-filter" data-jf="done" onclick="setJrFilter('done',this)">Complete</button>
            </div>
          </div>
          <div id="jrStepsList"></div>
        </section>

        <section class="card" style="padding:22px 24px;">
          <div style="margin-bottom:14px;">
            <h2 class="rx-h3" style="margin:0;">Publishing Gates</h2>
            <span class="rx-subtle">What unlocks as you finish each group of steps</span>
          </div>
          <div id="jrGatesList" class="rx-jr-gates"></div>
          <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap;">
            <a href="./event-create.html" class="btn btn-sm btn-dark">Test Event Gate &rarr;</a>
            <a href="./settings-payments.html" class="btn btn-sm btn-outline">Payment Setup</a>
          </div>
        </section>
      </div>

      <section class="card" style="padding:22px 26px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <div>
            <h2 class="rx-h3" style="margin:0;">Activity History</h2>
            <span class="rx-subtle">Append-only log of every setup confirmation &amp; reopen action</span>
          </div>
          <button type="button" class="btn btn-sm btn-outline" onclick="exportJourneyCsv()">Download CSV</button>
        </div>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Timestamp (UK / 24h)</th><th>Step</th><th>Status Change</th><th>Evidence / Detail</th><th>Actor</th></tr></thead>
            <tbody id="jrHistoryBody"></tbody>
          </table>
        </div>
      </section>

      <div id="jrModal" class="rx-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="jrModalTitle" onclick="if(event.target===this)this.classList.remove('is-open')">
        <div class="rx-modal rx-modal-sm rx-modal-zoned">
          <div class="rx-modal-hdr">
            <div>
              <span id="jrModalEyebrow" class="micro jade">SETUP EVIDENCE</span>
              <h2 id="jrModalTitle" class="rx-h3" style="margin:4px 0 0;font-size:21px;">Record Step Evidence</h2>
            </div>
            <button type="button" class="btn btn-sm btn-outline" style="min-height:32px;padding:4px 10px;" onclick="document.getElementById('jrModal').classList.remove('is-open')" aria-label="Close">✕</button>
          </div>
          <div class="rx-modal-body">
            <p id="jrModalDesc" class="rx-muted" style="font-size:13.5px;margin:0;line-height:1.5;"></p>
            <div class="field" style="gap:7px;">
              <label for="jrModalNote" style="font-size:13px;">Evidence note <span style="color:#d97706;">*</span></label>
              <input id="jrModalNote" class="input" style="min-height:42px;" placeholder="e.g. Support email verified (preview)">
              <span class="field-hint">Use masked values only — never enter real card, CVV, or bank account numbers.</span>
            </div>
            <label class="rx-modal-confirm-box">
              <input id="jrModalConfirm" type="checkbox">
              <span>I confirm this preview evidence should be recorded as <strong>Complete</strong> in the activity history.</span>
            </label>
          </div>
          <div class="rx-modal-ftr">
            <button type="button" class="btn btn-outline" onclick="document.getElementById('jrModal').classList.remove('is-open')">Cancel</button>
            <button type="button" class="btn btn-mint" onclick="submitJourneyEvidence()">Save completion</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var activeStepId = '';
      var jrFilter = 'all';
      var shortNames = { organisation: 'Organisation', contact: 'Contact', identity: 'Verification', settings: 'Settings', billing: 'Billing', gateway: 'Gateway', bank: 'Bank details' };
      function pillCls(s) { return s === 'Complete' ? 'is-done' : (s === 'Needs review' ? 'is-warn' : 'is-blocked'); }
      window.setJrFilter = function(f, btn) {
        jrFilter = f;
        document.querySelectorAll('.rx-jr-filter').forEach(function(b){ b.classList.remove('is-active'); });
        if (btn) btn.classList.add('is-active');
        renderJourney();
      };
      function renderJourney() {
        if (!window.RoxselStore) return;
        var st = window.RoxselStore.getState();
        var em = (st.sessions && st.sessions.organiser && st.sessions.organiser.email) || 'ops@smokearts.org';
        var defs = window.RoxselStore.getJourneyStepDefs();
        var j = window.RoxselStore.getJourneyState(em);
        var done = defs.filter(function(d){ return j.steps[d[0]] && j.steps[d[0]].status === 'Complete'; }).length;
        var pct = Math.round((done / Math.max(1, defs.length)) * 100);
        document.getElementById('jrAccountLbl').textContent = em;
        document.getElementById('jrHead').textContent = done + ' of ' + defs.length + ' complete';
        document.getElementById('jrPct').textContent = pct + '%';
        var bar = document.getElementById('jrProgress'); bar.max = defs.length; bar.value = done;
        var freeMiss = window.RoxselStore.getMissingForAction('free', em);
        var paidMiss = window.RoxselStore.getMissingForAction('paid', em);
        document.getElementById('jrSub').textContent = done === defs.length
          ? 'All required steps for free and paid event publishing are recorded.'
          : (freeMiss.length ? (freeMiss.length + ' more step' + (freeMiss.length === 1 ? '' : 's') + ' to unlock free (£0) event publishing.') : (paidMiss.length + ' more step' + (paidMiss.length === 1 ? '' : 's') + ' to unlock paid sales & bank payouts.'));

        var freeDone = 4 - freeMiss.length;
        var paidDone = 7 - paidMiss.length;
        document.getElementById('jrMilestones').innerHTML =
          '<div class="rx-jr-mile is-ready"><small>Drafts</small><strong>Always open</strong><span>✓ Unlocked</span></div>'
          + '<div class="rx-jr-mile ' + (freeMiss.length ? 'is-pending' : 'is-ready') + '"><small>Free (£0) Events</small><strong>' + freeDone + ' / 4 steps</strong><span>' + (freeMiss.length ? (freeMiss.length + ' remaining') : '✓ Ready to publish') + '</span></div>'
          + '<div class="rx-jr-mile ' + (paidMiss.length ? 'is-pending' : 'is-ready') + '"><small>Paid &amp; Payouts</small><strong>' + paidDone + ' / 7 steps</strong><span>' + (paidMiss.length ? (paidMiss.length + ' remaining') : '✓ Ready to sell') + '</span></div>';

        var visibleDefs = defs.map(function(d, idx){ return { d: d, idx: idx }; }).filter(function(item) {
          var s = (j.steps[item.d[0]] && j.steps[item.d[0]].status) || 'Not started';
          if (jrFilter === 'done') return s === 'Complete';
          if (jrFilter === 'todo') return s !== 'Complete';
          return true;
        });
        document.getElementById('jrStepsList').innerHTML = visibleDefs.length ? visibleDefs.map(function(item) {
          var d = item.d, idx = item.idx;
          var id = d[0], title = d[1], desc = d[2], link = d[3];
          var rec = j.steps[id] || { status: 'Not started', at: '', detail: '' };
          var isDone = rec.status === 'Complete';
          var metaTxt = rec.detail ? (rec.detail + (rec.at ? ' · ' + window.rxFormatDateUk(rec.at) : '')) : 'No evidence recorded yet';
          var openBtn = link ? '<a href="' + link + '" class="btn btn-sm btn-outline">Open ↗</a>' : '';
          var actBtn = isDone
            ? '<button type="button" class="btn btn-sm btn-outline" onclick="reopenJourneyStep(\\'' + id + '\\')">Reopen</button>'
            : '<button type="button" class="btn btn-sm btn-mint" onclick="openJourneyModal(\\'' + id + '\\',\\'' + window.rxEsc(title).replace(/'/g,'') + '\\',\\'' + window.rxEsc(desc).replace(/'/g,'') + '\\')">Mark complete</button>';
          return '<div class="rx-jr-row">'
            + '<div class="rx-jr-row-main">'
            + '<span class="rx-journey-num' + (isDone ? ' is-done' : '') + '">' + (isDone ? '✓' : (idx + 1)) + '</span>'
            + '<div class="rx-jr-row-body"><div class="rx-jr-row-title"><strong>' + window.rxEsc(title) + '</strong>'
            + '<span class="rx-journey-badge-pill ' + pillCls(rec.status) + '">' + window.rxEsc(rec.status) + '</span></div>'
            + '<p>' + window.rxEsc(desc) + '</p><small>' + window.rxEsc(metaTxt) + '</small></div></div>'
            + '<div class="rx-jr-actions">' + openBtn + actBtn + '</div></div>';
        }).join('') : '<p class="rx-muted" style="padding:14px 0;">Nothing in this filter — great work!</p>';

        var gateRules = [
          ['Save Incomplete Draft', []],
          ['Publish Free Event (£0)', ['organisation', 'contact', 'identity', 'settings']],
          ['Publish Paid Event', ['organisation', 'contact', 'identity', 'settings', 'billing', 'gateway', 'bank']],
          ['Receive Bank Payouts', ['identity', 'gateway', 'bank']]
        ];
        document.getElementById('jrGatesList').innerHTML = gateRules.map(function(g) {
          var reqs = g[1];
          var missing = reqs.filter(function(k){ return !j.steps[k] || j.steps[k].status !== 'Complete'; });
          var ok = missing.length === 0;
          var chips = !reqs.length
            ? '<span class="rx-jr-chip is-ok">No prerequisites</span>'
            : (ok ? '<span class="rx-jr-chip is-ok">✓ All ' + reqs.length + ' steps complete</span>' : missing.map(function(k){ return '<span class="rx-jr-chip is-missing">' + window.rxEsc(shortNames[k] || k) + '</span>'; }).join(''));
          return '<div class="rx-jr-gate"><div class="rx-jr-gate-top"><strong>' + window.rxEsc(g[0]) + '</strong>'
            + '<span class="rx-journey-badge-pill ' + (ok ? 'is-done' : 'is-warn') + '">' + (ok ? 'Ready' : (missing.length + ' left')) + '</span></div>'
            + '<div class="rx-jr-gate-chips">' + chips + '</div></div>';
        }).join('');

        document.getElementById('jrHistoryBody').innerHTML = (j.history || []).map(function(h) {
          return '<tr><td class="tabular rx-subtle">' + window.rxEsc(window.rxFormatDateUk(h.at)) + '</td>'
            + '<td class="mono">' + window.rxEsc(h.id) + '</td>'
            + '<td>' + window.rxEsc(h.from) + ' → <strong>' + window.rxEsc(h.to) + '</strong></td>'
            + '<td>' + window.rxEsc(h.detail) + '</td>'
            + '<td class="rx-subtle">' + window.rxEsc(h.actor) + '</td></tr>';
        }).join('') || '<tr><td colspan="5" class="rx-muted">No readiness updates recorded yet.</td></tr>';
        if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
      }
      var jrPlaceholders = {
        organisation: 'e.g. Smoke Arts Charitable Trust profile saved',
        contact: 'e.g. Support inbox tickets@smokearts.org verified',
        identity: 'e.g. UK Charity No. 1184290 verified (preview)',
        settings: 'e.g. Europe/London & 24-hour defaults saved',
        billing: 'e.g. Tokenised card ending 4242 · PAYG consent recorded',
        gateway: 'e.g. Stripe Connect sandbox acct_… linked',
        bank: 'e.g. Settlement account ending 6789 confirmed'
      };
      window.openJourneyModal = function(id, title, desc) {
        activeStepId = id;
        var defs = (window.RoxselStore && window.RoxselStore.getJourneyStepDefs()) || [];
        var stepIdx = defs.findIndex(function(d){ return d[0] === id; });
        document.getElementById('jrModalEyebrow').textContent = (stepIdx >= 0 ? ('STEP ' + (stepIdx + 1) + ' OF ' + defs.length + ' · ') : '') + 'SANDBOX EVIDENCE';
        document.getElementById('jrModalTitle').textContent = title;
        document.getElementById('jrModalDesc').textContent = desc;
        var inp = document.getElementById('jrModalNote');
        inp.value = '';
        inp.placeholder = jrPlaceholders[id] || 'e.g. Verified in sandbox preview';
        document.getElementById('jrModalConfirm').checked = false;
        document.getElementById('jrModal').classList.add('is-open');
        setTimeout(function(){ inp.focus(); }, 40);
      };
      document.addEventListener('keydown', function(ev) { if (ev.key === 'Escape') { var m = document.getElementById('jrModal'); if (m && m.classList.contains('is-open')) m.classList.remove('is-open'); } });
      window.submitJourneyEvidence = function() {
        var note = (document.getElementById('jrModalNote').value || '').trim();
        var chk = document.getElementById('jrModalConfirm').checked;
        if (!note || !chk) { window.rxToast('Enter evidence text and tick the confirmation box.', 'danger'); return; }
        window.RoxselStore.recordJourneyStep(activeStepId, 'Complete', note);
        document.getElementById('jrModal').classList.remove('is-open');
        renderJourney();
        window.rxToast('Marked "' + activeStepId + '" Complete & logged.', 'success');
      };
      window.reopenJourneyStep = function(id) {
        window.RoxselStore.recordJourneyStep(id, 'Needs review', 'Reopened for re-verification');
        renderJourney();
        window.rxToast('Step "' + id + '" reopened for review.', 'info');
      };
      window.exportJourneyCsv = function() {
        var j = window.RoxselStore.getJourneyState();
        var rows = [['Timestamp', 'Step', 'From', 'To', 'Detail', 'Actor']];
        (j.history || []).forEach(function(h) { rows.push([h.at, h.id, h.from, h.to, h.detail, h.actor]); });
        window.rxDownloadCsv('roxsel-organiser-journey.csv', rows);
        window.rxToast('Exported roxsel-organiser-journey.csv.', 'success');
      };
      renderJourney();
    `,
  });

  // 17C. SELLER CONNECT POS (Dec 25 Service Desk V5 Flow: Event -> Tiers -> Email Lookup -> Discount/Payment/Print)
  out['02_organiser_studio/seller-connect.html'] = renderHtmlDocument({
    title: 'Seller Connect — Box Office POS',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'seller',
      pageTitle: 'Seller Connect · Service Desk & Box Office POS',
      subtitle: 'Phase 2 Assisted Selling & Desk POS — Search customers by email first, pick available tickets, apply %/£/comp discounts, and issue QR + EAN-13 passes.',
      actionsHtml: '<span class="badge badge-gold">Optional Phase 2 Desk Preview</span><a href="./orders.html" class="btn btn-sm btn-outline">View Issued Orders</a>',
      content: `
      <div class="rx-seller-layout">
        <section class="card" style="display:flex;flex-direction:column;gap:18px;">
          <div>
            <span class="micro jade">1. ISSUANCE PURPOSE &amp; DELIVERY</span>
            <div class="rx-seller-purpose" style="margin-top:8px;">
              <button type="button" class="rx-purpose-btn is-selected" data-purpose="Direct Sale" onclick="setScPurpose(this)"><strong>Direct Sale</strong><small>Counter / Card</small></button>
              <button type="button" class="rx-purpose-btn" data-purpose="Cash Sale" onclick="setScPurpose(this)"><strong>Cash Sale</strong><small>Desk drawer</small></button>
              <button type="button" class="rx-purpose-btn" data-purpose="Sponsor / Guest" onclick="setScPurpose(this)"><strong>Complimentary</strong><small>£0 Sponsor / Guest</small></button>
              <button type="button" class="rx-purpose-btn" data-purpose="Printed Allocation" onclick="setScPurpose(this)"><strong>Printed Ticket</strong><small>Thermal EAN-13</small></button>
            </div>
          </div>

          <div class="grid-2">
            <div class="field"><label for="scEvent">2. Select Event</label><select id="scEvent" class="select" onchange="onScEventChange()"></select></div>
            <div class="field"><label for="scDelivery">Delivery Override</label><select id="scDelivery" class="select" onchange="updateScSummary()"><option value="eticket">Digital eTicket (Email QR + EAN-13)</option><option value="printed">Printed Ticket (+£0.10 Cash Desk)</option><option value="collection">Box Office Collection</option></select></div>
          </div>

          <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <strong style="font-size:12.5px;">Live Ticket Tiers &amp; Capacity</strong>
              <span id="scStockBadge" class="badge badge-green">Loading...</span>
            </div>
            <div id="scTierList" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;"></div>
            <div class="grid-2">
              <div class="field"><label for="scQty">Quantity (1–12)</label><input id="scQty" type="number" min="1" max="12" value="2" class="input tabular" oninput="updateScSummary()"></div>
              <div class="field"><label for="scSeatPick">Seat Label / Section</label><input id="scSeatPick" class="input" value="Stalls Row D" placeholder="e.g. B9, B10 or GA"></div>
            </div>
          </div>

          <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;gap:10px;">
            <strong style="font-size:12.5px;">3. Buyer / Recipient — Email Lookup First</strong>
            <div class="field">
              <label for="scEmail">Search Customer Email * (auto-fills existing buyer profile)</label>
              <input id="scEmail" type="email" maxlength="254" class="input" list="scCustomerList" value="ananya.patel@example.co.uk" placeholder="Type email to look up customer..." oninput="lookupScCustomer(this.value)">
              <datalist id="scCustomerList"></datalist>
              <span id="scLookupHint" class="field-hint">Type an email to search past buyers &amp; accounts.</span>
            </div>
            <div class="grid-2">
              <div class="field"><label for="scBuyer">Buyer / Guest Name *</label><input id="scBuyer" class="input" value="Ananya Patel" placeholder="Full name"></div>
              <div class="field"><label for="scPhone">Mobile (Optional)</label><input id="scPhone" type="tel" class="input" value="+447700900412" placeholder="+447700900123"></div>
            </div>
          </div>

          <div class="grid-3">
            <div class="field">
              <label for="scDiscMode">4. Desk Discount</label>
              <select id="scDiscMode" class="select" onchange="updateScSummary()">
                <option value="none">No discount</option>
                <option value="pct">Percentage off (%)</option>
                <option value="fixed">Fixed amount off (£)</option>
                <option value="comp">Complimentary (100% Comp)</option>
              </select>
            </div>
            <div class="field"><label for="scDiscVal">Discount Value</label><input id="scDiscVal" type="number" min="0" step="0.01" value="0" class="input tabular" oninput="updateScSummary()"></div>
            <div class="field">
              <label for="scTender">Tender / Settlement</label>
              <select id="scTender" class="select" onchange="updateScSummary()">
                <option value="Card (Desk)">External Card / MOTO</option>
                <option value="Cash (Seller Connect)">Cash at Box Office</option>
                <option value="Offline BACS">Bank Transfer (BACS · 48h hold)</option>
                <option value="Payment Link">Create &amp; Send Payment Link</option>
                <option value="No Payment (Comp)">No Payment (Comp / Internal)</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="scFeeMode">Platform Fee Handling</label>
            <select id="scFeeMode" class="select" onchange="updateScSummary()">
              <option value="absorb">Organiser absorbs Roxsel fee</option>
              <option value="pass">Add Roxsel fee to buyer total</option>
              <option value="waive">Waive fee (Complimentary / Free event)</option>
            </select>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:12px;border-top:1px solid var(--line);">
            <span class="rx-subtle">Every issued ticket gets a unique Order #, Ticket #, prefix-04 EAN-13 barcode &amp; RXT1 QR credential.</span>
            <button type="button" class="btn btn-mint" onclick="issueScOrder()">Issue Tickets &amp; Credentials &rarr;</button>
          </div>
        </section>

        <aside style="display:flex;flex-direction:column;gap:18px;">
          <div class="card-dark" style="padding:22px;">
            <span class="micro" style="color:var(--mint);">SERVICE DESK SUMMARY</span>
            <h2 id="scSumEvent" class="rx-h3" style="color:#ffffff;margin:6px 0 12px;">Autumn Gala &amp; Symphonic Sessions</h2>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;color:#d6e4e0;border-bottom:1px solid #285b5e;padding-bottom:12px;margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;"><span>Purpose · Tender</span><strong id="scSumPurpose" style="color:#ffffff;">Direct Sale</strong></div>
              <div style="display:flex;justify-content:space-between;"><span>Ticket subtotal</span><strong id="scSumSub" class="tabular" style="color:#ffffff;">£70.00</strong></div>
              <div id="scDiscRow" style="display:none;justify-content:space-between;color:#b8f2da;"><span>Desk discount</span><strong id="scSumDisc" class="tabular">-£0.00</strong></div>
              <div style="display:flex;justify-content:space-between;"><span id="scSumFeeLbl">Roxsel flat fee</span><strong id="scSumFee" class="tabular" style="color:#b8f2da;">£1.00</strong></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="color:#d6e4e0;font-size:13px;">Buyer / Customer pays</span>
              <strong id="scSumTotal" class="tabular" style="font-size:24px;color:var(--mint);">£70.00</strong>
            </div>
          </div>

          <div id="scIssuedBox" class="card" style="display:none;background:#f7f8f4;">
            <span class="badge badge-green">Issued · Service Desk</span>
            <div id="scIssuedContent" style="margin-top:10px;"></div>
          </div>
        </aside>
      </div>`,
    }),
    scriptExtra: `
      var scPurpose = 'Direct Sale';
      var scSelectedTierIdx = 0;
      var scEvs = (window.RoxselStore && window.RoxselStore.getEvents()) || [];
      var scSel = document.getElementById('scEvent');
      scSel.innerHTML = scEvs.filter(function(e){ return e.status !== 'incomplete'; }).map(function(e) {
        return '<option value="' + window.rxEsc(e.slug) + '">' + window.rxEsc(e.title) + ' (' + window.rxEsc(e.priceText) + ')</option>';
      }).join('');

      (function buildCustomerDirectory() {
        var dl = document.getElementById('scCustomerList');
        if (!dl || !window.RoxselStore) return;
        var st = window.RoxselStore.getState();
        var seen = {};
        (st.orders || []).forEach(function(o) {
          if (o.email && !seen[o.email.toLowerCase()]) seen[o.email.toLowerCase()] = o.buyer || 'Customer';
        });
        seen['priya.sharma@example.co.uk'] = seen['priya.sharma@example.co.uk'] || 'Priya Sharma';
        dl.innerHTML = Object.keys(seen).map(function(em) {
          return '<option value="' + window.rxEsc(em) + '">' + window.rxEsc(seen[em]) + '</option>';
        }).join('');
      })();

      window.lookupScCustomer = function(rawEmail) {
        var em = String(rawEmail || '').trim().toLowerCase();
        var hint = document.getElementById('scLookupHint');
        if (!em || !window.RoxselStore) return;
        var orders = window.RoxselStore.findOrdersByEmail(em);
        if (orders && orders.length) {
          document.getElementById('scBuyer').value = orders[0].buyer || '';
          if (hint) { hint.textContent = '✓ Found existing account (' + orders[0].buyer + ' · ' + orders.length + ' prior order' + (orders.length > 1 ? 's' : '') + ')'; hint.style.color = '#087448'; }
        } else if (em === 'priya.sharma@example.co.uk') {
          document.getElementById('scBuyer').value = 'Priya Sharma';
          if (hint) { hint.textContent = '✓ Profile matched from guest directory'; hint.style.color = '#087448'; }
        } else {
          if (hint) { hint.textContent = 'New customer record will be created on issue.'; hint.style.color = 'var(--slate)'; }
        }
      };

      function fmtCur(amt, cur) {
        return window.RoxselStore && window.RoxselStore.formatCurrencyAmount
          ? window.RoxselStore.formatCurrencyAmount(amt, cur)
          : ('£' + Number(amt || 0).toFixed(2));
      }

      window.setScPurpose = function(btn) {
        document.querySelectorAll('.rx-purpose-btn').forEach(function(b){ b.classList.remove('is-selected'); });
        btn.classList.add('is-selected');
        scPurpose = btn.getAttribute('data-purpose') || 'Direct Sale';
        if (scPurpose === 'Sponsor / Guest') {
          document.getElementById('scDiscMode').value = 'comp';
          document.getElementById('scTender').value = 'No Payment (Comp)';
          document.getElementById('scFeeMode').value = 'waive';
        } else if (scPurpose === 'Cash Sale') {
          document.getElementById('scTender').value = 'Cash (Seller Connect)';
        } else if (scPurpose === 'Printed Allocation') {
          document.getElementById('scDelivery').value = 'printed';
        }
        updateScSummary();
      };

      function getSelectedScEv() { return scEvs.find(function(e){ return e.slug === scSel.value; }) || scEvs[0]; }

      window.onScEventChange = function() {
        scSelectedTierIdx = 0;
        var ev = getSelectedScEv();
        if (!ev) return;
        var rem = Math.max(0, Number(ev.capacity || 0) - Number(ev.sold || 0));
        var sb = document.getElementById('scStockBadge');
        if (sb) {
          sb.className = 'badge ' + (rem === 0 ? 'badge-red' : 'badge-green');
          sb.textContent = rem === 0 ? 'Sold out' : (rem + ' available of ' + ev.capacity);
        }
        var tiers = (Array.isArray(ev.ticketTiers) && ev.ticketTiers.length) ? ev.ticketTiers : [
          { name: ev.isFree ? 'Free Admission' : (ev.hasSeatMap ? 'Reserved Seating' : 'General Admission'), kind: ev.hasSeatMap ? 'seat' : 'ga', price: Number(ev.priceFrom || 0) }
        ];
        document.getElementById('scTierList').innerHTML = tiers.map(function(t, idx) {
          var lbl = fmtCur(t.price || 0, ev.currency);
          return '<button type="button" class="rx-pill-choice ' + (idx === 0 ? 'is-selected' : '') + '" onclick="scSelectedTierIdx=' + idx + ';this.parentElement.querySelectorAll(\\'button\\').forEach(function(b){b.classList.remove(\\'is-selected\\')});this.classList.add(\\'is-selected\\');updateScSummary()">' + window.rxEsc(t.name) + ' · ' + window.rxEsc(lbl) + '</button>';
        }).join('');
        updateScSummary();
      };

      window.updateScSummary = function() {
        var ev = getSelectedScEv();
        if (!ev) return;
        var cur = ev.currency || 'GBP';
        var pc = window.RoxselStore.getPricingConfig();
        var tiers = (Array.isArray(ev.ticketTiers) && ev.ticketTiers.length) ? ev.ticketTiers : [{ name: 'Standard', kind: ev.hasSeatMap ? 'seat' : 'ga', price: Number(ev.priceFrom || 0) }];
        var tier = tiers[scSelectedTierIdx] || tiers[0];
        var qty = Math.min(12, Math.max(1, parseInt(document.getElementById('scQty').value || '1', 10)));
        var rawUnit = (ev.isFree || scPurpose === 'Sponsor / Guest') ? 0 : Number(tier.price != null ? tier.price : ev.priceFrom || 0);
        var dp = (cur === 'LKR' || cur === 'INR') ? 0 : 2;
        var rawSub = +(rawUnit * qty).toFixed(dp);

        var dMode = document.getElementById('scDiscMode').value;
        var dVal = Math.max(0, Number(document.getElementById('scDiscVal').value || 0));
        var discAmt = dMode === 'comp' ? rawSub : (dMode === 'pct' ? +(rawSub * Math.min(100, dVal) / 100).toFixed(dp) : (dMode === 'fixed' ? Math.min(rawSub, dVal) : 0));
        var sub = Math.max(0, +(rawSub - discAmt).toFixed(dp));
        var isFree = ev.isFree || sub === 0;

        var isPrinted = scPurpose === 'Printed Allocation' || document.getElementById('scDelivery').value === 'printed';
        var feePerGbp = isFree ? 0 : (isPrinted ? Number(pc.printedFee || 0.10) : (tier.kind === 'seat' || ev.hasSeatMap ? Number(pc.paygSeatFee || 1.00) : Number(pc.paygTicketFee || 0.50)));
        var fxRate = (window.RoxselStore.FX && window.RoxselStore.FX[cur]) || 1;
        var feePer = +(feePerGbp * fxRate).toFixed(dp);
        var feeMode = document.getElementById('scFeeMode').value;
        var feeTotal = (feeMode === 'waive' || isFree) ? 0 : +(feePer * qty).toFixed(dp);
        var total = feeMode === 'pass' ? +(sub + feeTotal).toFixed(dp) : sub;

        document.getElementById('scSumEvent').textContent = ev.title;
        document.getElementById('scSumPurpose').textContent = scPurpose + ' · ' + document.getElementById('scTender').value;
        document.getElementById('scSumSub').textContent = fmtCur(rawSub, cur);
        var dr = document.getElementById('scDiscRow');
        if (dr) { dr.style.display = discAmt > 0 ? 'flex' : 'none'; document.getElementById('scSumDisc').textContent = '-' + fmtCur(discAmt, cur); }
        document.getElementById('scSumFeeLbl').textContent = isPrinted ? ('Printed fee (' + fmtCur(feePer, cur) + ' × ' + qty + ')') : ('Roxsel ' + (tier.kind === 'seat' || ev.hasSeatMap ? 'Seated' : 'GA') + ' (' + fmtCur(feePer, cur) + ' × ' + qty + ')');
        document.getElementById('scSumFee').textContent = feeMode === 'absorb' ? (fmtCur(feeTotal, cur) + ' (absorbed)') : fmtCur(feeTotal, cur);
        document.getElementById('scSumTotal').textContent = fmtCur(total, cur);
        return { ev: ev, tier: tier, cur: cur, qty: qty, total: total, feeTotal: feeTotal, isFree: isFree };
      };
      onScEventChange();

      window.issueScOrder = function() {
        var calc = updateScSummary();
        if (!calc) return;
        var buyer = (document.getElementById('scBuyer').value || '').trim();
        var email = (document.getElementById('scEmail').value || '').trim();
        var tender = document.getElementById('scTender').value || 'Card (Desk)';
        var seatLabelBase = (document.getElementById('scSeatPick').value || '').trim() || 'POS Seat';
        if (!buyer || !email || email.indexOf('@') < 1) { window.rxToast('Enter buyer name and valid email.', 'danger'); return; }
        var seats = [];
        for (var i = 0; i < calc.qty; i++) seats.push({ label: seatLabelBase + ' #' + (i + 1), category: calc.tier ? calc.tier.name : scPurpose });
        var ord = window.RoxselStore.placeOrder({
          buyer: buyer, email: email,
          eventKey: calc.ev.slug, eventName: calc.ev.title, venue: calc.ev.venue,
          iso: calc.ev.iso, venueTz: calc.ev.vtz,
          seats: seats, currency: calc.cur, totalNum: calc.total,
          totalText: calc.total === 0 ? ('FREE (' + fmtCur(0, calc.cur) + ')') : fmtCur(calc.total, calc.cur),
          paymentMethod: tender,
          status: tender === 'Payment Link' ? 'Awaiting Payment Link' : undefined,
          channel: 'Seller Connect (' + scPurpose + ')'
        });
        if (ord && ord.error) { window.rxToast(ord.error, 'danger'); return; }
        var t0 = ord.tickets[0];
        var box = document.getElementById('scIssuedBox');
        box.style.display = 'block';
        document.getElementById('scIssuedContent').innerHTML =
          '<div style="font-size:13px;margin-bottom:10px;"><strong>Order #' + window.rxEsc(ord.id) + '</strong> · ' + ord.qty + ' ticket' + (ord.qty === 1 ? '' : 's') + ' (' + window.rxEsc(ord.status) + ')<br>'
          + '<span class="rx-subtle">First Ticket #: <code class="mono">' + window.rxEsc(t0.ticketNumber) + '</code></span></div>'
          + '<div class="rx-credential-strip">'
          + window.rxRenderCleanQrSvg(t0.code, 92)
          + window.rxRenderEan13Svg(t0.barcode, 158, 38)
          + '<span style="font-size:10px;color:#536568;word-break:break-all;text-align:center;">' + window.rxEsc(t0.code.slice(0, 26)) + '…</span>'
          + '</div>'
          + '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;"><a href="../06_gatekeeper_app/index.html" class="btn btn-sm btn-outline">Test at Roxsel Scan ↗</a><a href="./orders.html" class="btn btn-sm btn-dark">View in Orders</a></div>';
        onScEventChange();
        window.rxToast('Issued #' + ord.id + ' via Seller Connect!', 'success');
      };
    `,
  });

  // 18. STUDIO EVENTS LIST & DYNAMIC CALENDAR (M-6 fix!)
  out['02_organiser_studio/events.html'] = renderHtmlDocument({
    title: 'Events & Calendar',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'events',
      pageTitle: 'Events & Calendar',
      subtitle: 'Manage published events, incomplete drafts, capacities, passcodes, and interactive venue maps.',
      actionsHtml: '<button type="button" class="btn btn-sm btn-outline" onclick="toggleEvCal()">Toggle Calendar Grid</button><a href="./event-create.html" class="btn btn-sm btn-mint">+ New event</a>',
      content: `
      <div id="evListWrap" class="rx-table-wrap">
        <table class="rx-table">
          <thead><tr><th>Event Title</th><th>Date &amp; Timezone</th><th>Admission</th><th>Sold / Cap</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="studioEvRows"></tbody>
        </table>
      </div>

      <div id="evCalWrap" class="card" style="display:none;margin-top:22px;">
        <h2 id="evCalTitle" class="rx-h3" style="margin-bottom:14px;">Upcoming Event Schedule</h2>
        <div id="evCalGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;font-size:12.5px;"></div>
      </div>`,
    }),
    scriptExtra: `
      var evs = (window.RoxselStore && window.RoxselStore.getEvents()) || [];
      document.getElementById('studioEvRows').innerHTML = evs.map(function(ev) {
        var isInc = ev.status === 'incomplete';
        return '<tr><td><strong>' + window.rxEsc(ev.title) + '</strong><div class="rx-subtle">' + window.rxEsc(ev.venue) + '</div></td>'
          + '<td class="tabular">' + (ev.iso ? '<span data-iso="' + window.rxEsc(ev.iso) + '" data-venue-tz="' + window.rxEsc(ev.vtz) + '"></span>' : 'Date TBC') + '<div class="rx-subtle">' + window.rxEsc(ev.vtz) + '</div></td>'
          + '<td><span class="badge ' + ev.tagCls + '">' + window.rxEsc(ev.priceText) + '</span></td>'
          + '<td class="tabular">' + ev.sold + ' / ' + ev.capacity + '</td>'
          + '<td><span class="badge ' + (isInc ? 'badge-slate' : 'badge-green') + '">' + (isInc ? 'Incomplete Draft' : 'Published') + '</span></td>'
          + '<td style="display:flex;gap:6px;flex-wrap:wrap;"><a href="./event-create.html?edit=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-dark">Edit</a><a href="../01_public_web/event.html?event=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-outline">Preview</a></td></tr>';
      }).join('');
      function renderDynamicCalendar() {
        var curList = ((window.RoxselStore && window.RoxselStore.getEvents()) || []).slice().sort(function(a, b){
          return new Date(a.iso || '2099-01-01').getTime() - new Date(b.iso || '2099-01-01').getTime();
        });
        document.getElementById('evCalGrid').innerHTML = curList.map(function(ev){
          var lbl = ev.iso ? window.rxFormatIsoForTz(ev.iso, ev.vtz || 'Europe/London') : 'Date TBC';
          return '<div class="rx-cal-cell has-ev">'
            + '<strong class="tabular" style="display:block;font-size:12px;color:var(--jade);">' + window.rxEsc(lbl) + '</strong>'
            + '<div style="font-weight:700;margin-top:5px;">' + window.rxEsc(ev.title) + '</div>'
            + '<div class="rx-subtle" style="margin-top:2px;">' + window.rxEsc(ev.venue) + '</div>'
            + '<div style="margin-top:6px;"><span class="badge ' + ev.tagCls + '" style="font-size:10px;">' + window.rxEsc(ev.priceText) + '</span></div>'
            + '</div>';
        }).join('') || '<p class="rx-muted">No scheduled events.</p>';
      }
      renderDynamicCalendar();
      if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
      window.toggleEvCal = function() {
        var c = document.getElementById('evCalWrap');
        c.style.display = c.style.display === 'none' ? 'block' : 'none';
        if (c.style.display === 'block') renderDynamicCalendar();
      };
    `,
  });

  // 19. CREATE & EDIT EVENT BUILDER (Dec 25: Edit existing event + Ticket Types integrated + Clean ASCII URL Slug + Event Studio v4!)
  out['02_organiser_studio/event-create.html'] = renderHtmlDocument({
    title: 'Create or Edit Event',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'events',
      pageTitle: 'Create or Edit Event',
      subtitle: 'Configure event details, ticket types, seating map & light ticket design. Clean ASCII event URLs strip non-English/control characters.',
      actionsHtml: '<a href="./journey.html" class="btn btn-sm btn-outline">Organiser Journey</a><a href="./events.html" class="btn btn-sm btn-outline">&larr; Back to Events</a>',
      content: `
      <div id="ecEditLockBanner" class="card-warm" style="display:none;margin-bottom:16px;padding:14px 18px;border-left:4px solid #d97706;">
        <strong id="ecEditLockTitle" style="font-size:13.5px;">Editing Published Event</strong>
        <div id="ecEditLockDesc" class="rx-muted" style="font-size:12.5px;margin-top:4px;"></div>
      </div>

      <div id="ecReadinessGate" class="card" style="margin-bottom:18px;padding:16px 20px;border-left:4px solid var(--jade);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <strong style="font-size:13.5px;">Live Readiness Gating (Free vs Paid Publishing)</strong>
          <div id="ecReadinessItems" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;font-size:12px;"></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="ecCopyPrevBtn" type="button" class="btn btn-sm btn-outline" onclick="copyFromPrevEvent()">Copy existing event</button>
          <a href="./journey.html" class="btn btn-sm btn-outline">Resolve in Journey ↗</a>
        </div>
      </div>

      <div class="grid-2" style="align-items:start;">
        <div class="card" style="display:flex;flex-direction:column;gap:16px;">
          <h2 class="rx-h3">1. Event Information</h2>
          <div class="field">
            <label for="ecTitle">Event title *</label>
            <input id="ecTitle" class="input" value="New Year Chamber Concert 2027" oninput="syncEcSlugPreview()">
            <span class="field-hint">Clean ASCII URL slug: <code id="ecSlugPrev" class="mono">new-year-chamber-concert-2027-e106</code></span>
          </div>
          <div class="grid-2">
            <div class="field"><label for="ecDate">Start Date &amp; Time (24-hour, optional for draft)</label><input id="ecDate" class="input tabular" value="2027-01-24 19:30" placeholder="YYYY-MM-DD HH:MM"></div>
            <div class="field"><label for="ecEndDate">End Date &amp; Time (24-hour)</label><input id="ecEndDate" class="input tabular" value="2027-01-24 22:30" oninput="checkEcRules()"></div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label for="ecTz">Venue Timezone (IANA)</label>
              <select id="ecTz" data-rx-tz-picker class="select">
                <option value="Europe/London">Europe/London</option>
                <option value="Europe/Dublin">Europe/Dublin</option>
                <option value="Europe/Paris">Europe/Paris</option>
                <option value="Asia/Colombo">Asia/Colombo</option>
                <option value="Asia/Kolkata">Asia/Kolkata</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Australia/Sydney">Australia/Sydney</option>
              </select>
            </div>
            <div class="field">
              <label for="ecSeatingMode">Seating &amp; Map Template</label>
              <select id="ecSeatingMode" class="select">
                <option value="seat:autumn-gala-2026">Reserved Seating · Royal Albert Hall Map</option>
                <option value="seat:london-festival-2026">Reserved Seating · Troxy Arena Map</option>
                <option value="ga-only">General Admission (Standing / Unreserved)</option>
                <option value="mixed:autumn-gala-2026">Mixed Reserved + General Admission</option>
              </select>
            </div>
          </div>
          <div class="field"><label for="ecVenue">Venue / Location *</label><input id="ecVenue" class="input" value="Wigmore Hall, London"></div>
          <div class="field"><label for="ecDesc">Event Description</label><textarea id="ecDesc" class="input" rows="2">An evening of live chamber music with reserved seating and instant mobile QR &amp; EAN-13 tickets.</textarea></div>
          <div class="grid-2">
            <div class="field"><label for="ecVis">Visibility</label><select id="ecVis" class="select" onchange="toggleEcPass()"><option value="pub">Public Listing</option><option value="priv">Private (Passcode Required)</option><option value="unl">Unlisted (Direct Link)</option></select></div>
            <div id="ecPassWrap" class="field" style="display:none;"><label for="ecPassCode">Invite Passcode</label><input id="ecPassCode" class="input mono" value="ROX2027"></div>
          </div>
          <div id="ecDateErr" style="display:none;font-size:12px;color:#DC2626;">End date/time must be after start date/time.</div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <h2 class="rx-h3" style="margin:0;">2. Ticket Types &amp; Pricing</h2>
            <button type="button" class="btn btn-sm btn-outline" onclick="addEcTierRow()">+ Add Ticket Type</button>
          </div>
          <div id="ecTiersWrap" style="display:flex;flex-direction:column;gap:8px;"></div>
          <div class="grid-2">
            <div class="field"><label for="ecPrice">Lead / Starting Ticket Price (£)</label><input id="ecPrice" type="number" min="0" value="0" class="input tabular" oninput="checkEcRules()"></div>
            <div class="field"><label for="ecCapacity">Total Event Capacity</label><input id="ecCapacity" class="input tabular" type="number" min="1" value="500"></div>
          </div>
          <div id="ecFreeBanner" class="badge badge-green">Free event (£0) — Zero Roxsel fees; publish without Stripe.</div>
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">
            <input type="checkbox" id="ecCustomDesign" onchange="checkEcRules()">
            <span>Use Own Ticket Design (+<span data-rx-fee-design>£0.10</span> / paid online ticket)</span>
          </label>

          <div style="border-top:1px solid #dce4df;padding-top:14px;">
            <strong style="font-size:13.5px;">Admin-Approved Group Offer (Buy X Get Y Free)</strong>
            <div class="grid-2" style="margin-top:10px;">
              <div class="field"><label for="bogoBuy">Buy Quantity</label><input id="bogoBuy" type="number" value="3" class="input tabular" oninput="checkEcRules()"></div>
              <div class="field"><label for="bogoFree">Free Quantity</label><input id="bogoFree" type="number" value="1" class="input tabular" oninput="checkEcRules()"></div>
            </div>
            <div id="bogoMsg" style="margin-top:8px;font-size:12px;color:#087448;">✓ Buy 3 Get 1 Free valid.</div>
          </div>

          <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="btn btn-outline" onclick="saveEventDraft('incomplete')">Save Incomplete Draft</button>
            <button id="ecPublishBtn" type="button" class="btn btn-gold" onclick="saveEventDraft('published')">Publish Event &rarr;</button>
          </div>
        </div>
      </div>

      <details class="rx-embed-clean" open>
        <summary>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-blue">Ticket Designer</span>
            <strong>Event Studio v4 &amp; Light Ticket Designer (EAN-13 Admin Policy Synced)</strong>
            <span class="rx-subtle">Visual ticket design &amp; meal options inside event setup</span>
          </div>
          <a href="../assets/event-studio-v4.html" target="_blank" class="btn btn-sm btn-outline" onclick="event.stopPropagation()">Open Full Screen ↗</a>
        </summary>
        <iframe data-rx-autoheight="1" src="../assets/event-studio-v4.html?embed=1" title="Roxsel Event Studio Light Ticket Designer" loading="lazy" style="width:100%;height:820px;border:0;display:block;"></iframe>
      </details>`,
    }),
    scriptExtra: `
      var ecEditSlug = new URLSearchParams(window.location.search).get('edit') || '';
      var ecEditingEv = ecEditSlug && window.RoxselStore ? window.RoxselStore.getEvent(ecEditSlug) : null;
      if (ecEditingEv && ecEditingEv.slug !== ecEditSlug) ecEditingEv = null;
      var ecTiers = (ecEditingEv && Array.isArray(ecEditingEv.ticketTiers) && ecEditingEv.ticketTiers.length)
        ? JSON.parse(JSON.stringify(ecEditingEv.ticketTiers))
        : [{ id: 't1', name: 'General Admission', kind: 'ga', price: 0, cap: 300, mealOption: 'None' }];

      function renderEcTiers() {
        var wrap = document.getElementById('ecTiersWrap');
        if (!wrap) return;
        var hasSales = !!(ecEditingEv && Number(ecEditingEv.sold || 0) > 0);
        wrap.innerHTML = ecTiers.map(function(t, i) {
          return '<div class="rx-inline-row" style="padding:10px 12px;border-radius:8px;background:var(--paper);border:1px solid var(--line);display:grid;grid-template-columns:1.2fr 0.8fr 0.6fr 0.8fr;gap:8px;align-items:center;">'
            + '<input class="input" style="height:34px;font-size:12.5px;" value="' + window.rxEsc(t.name) + '" placeholder="Tier name" oninput="ecTiers[' + i + '].name=this.value">'
            + '<select class="select" style="height:34px;font-size:12px;" ' + (hasSales ? 'disabled' : '') + ' onchange="ecTiers[' + i + '].kind=this.value;syncLeadPriceFromTiers()">'
            + '<option value="ga" ' + (t.kind === 'ga' ? 'selected' : '') + '>GA (£0.50 fee)</option>'
            + '<option value="seat" ' + (t.kind === 'seat' ? 'selected' : '') + '>Seated (£1.00 fee)</option>'
            + '</select>'
            + '<input type="number" min="0" step="0.50" class="input tabular" style="height:34px;font-size:12.5px;" ' + (hasSales ? 'readonly' : '') + ' value="' + Number(t.price || 0) + '" oninput="ecTiers[' + i + '].price=parseFloat(this.value||0);syncLeadPriceFromTiers()">'
            + '<select class="select" style="height:34px;font-size:12px;" onchange="ecTiers[' + i + '].mealOption=this.value">'
            + '<option ' + (t.mealOption === 'None' ? 'selected' : '') + '>No Meal</option>'
            + '<option ' + (t.mealOption === '3-Course Meal' ? 'selected' : '') + '>3-Course Meal</option>'
            + '<option ' + (t.mealOption === 'VIP Drinks' ? 'selected' : '') + '>VIP Drinks</option>'
            + '</select></div>';
        }).join('');
      }
      window.addEcTierRow = function() {
        ecTiers.push({ id: 't' + (ecTiers.length + 1), name: 'VIP Tier', kind: 'seat', price: 45, cap: 100, mealOption: 'VIP Drinks' });
        renderEcTiers();
        syncLeadPriceFromTiers();
      };
      window.syncLeadPriceFromTiers = function() {
        var minP = ecTiers.length ? Math.min.apply(null, ecTiers.map(function(t){ return Number(t.price || 0); })) : 0;
        document.getElementById('ecPrice').value = String(minP);
        checkEcRules();
      };

      window.syncEcSlugPreview = function() {
        var title = document.getElementById('ecTitle').value || '';
        var slugEl = document.getElementById('ecSlugPrev');
        if (!slugEl || !window.RoxselStore) return;
        slugEl.textContent = ecEditingEv ? ecEditingEv.slug : window.RoxselStore.slugifyEventUrl(title, (window.RoxselStore.getState().nextEventSeq || 106));
      };

      if (ecEditingEv) {
        var hasSales = Number(ecEditingEv.sold || 0) > 0;
        document.getElementById('ecTitle').value = ecEditingEv.title || '';
        document.getElementById('ecVenue').value = ecEditingEv.venue || '';
        document.getElementById('ecDesc').value = ecEditingEv.description || '';
        document.getElementById('ecPrice').value = String(ecEditingEv.priceFrom || 0);
        document.getElementById('ecCapacity').value = String(ecEditingEv.capacity || 500);
        document.getElementById('ecCapacity').min = String(Math.max(1, Number(ecEditingEv.sold || 0)));
        if (ecEditingEv.vtz) document.getElementById('ecTz').value = ecEditingEv.vtz;
        document.getElementById('ecCustomDesign').checked = !!ecEditingEv.customDesign;
        if (ecEditingEv.isPrivate) { document.getElementById('ecVis').value = 'priv'; document.getElementById('ecPassWrap').style.display = 'block'; document.getElementById('ecPassCode').value = ecEditingEv.passcode || ''; }
        if (hasSales) {
          document.getElementById('ecPrice').readOnly = true;
          document.getElementById('ecSeatingMode').disabled = true;
        }
        document.getElementById('ecEditLockBanner').style.display = 'block';
        document.getElementById('ecEditLockTitle').textContent = 'Editing: ' + ecEditingEv.title + (hasSales ? (' (' + ecEditingEv.sold + ' tickets sold)') : '');
        document.getElementById('ecEditLockDesc').textContent = hasSales
          ? ('To protect existing buyers, starting price and seating mode are locked. Capacity cannot be lowered below ' + ecEditingEv.sold + ' sold.')
          : 'No tickets sold yet — all fields including price tiers and seating mode remain unlocked.';
        document.getElementById('ecPublishBtn').textContent = 'Save Event Changes →';
      }
      renderEcTiers();
      syncEcSlugPreview();

      function parseLocalIso(raw) {
        var s = String(raw || '').trim();
        if (!s) return null;
        var m = s.match(/^(\\d{4}-\\d{2}-\\d{2})[ T](\\d{2}:\\d{2})/);
        if (m) {
          var d = new Date(m[1] + 'T' + m[2] + ':00Z');
          return isNaN(d.getTime()) ? null : d.toISOString();
        }
        var d2 = new Date(s);
        return isNaN(d2.getTime()) ? null : d2.toISOString();
      }
      function syncCreateReadiness() {
        if (!window.RoxselStore) return;
        var missingFree = window.RoxselStore.getMissingForAction('free');
        var missingPaid = window.RoxselStore.getMissingForAction('paid');
        var itemsEl = document.getElementById('ecReadinessItems');
        var gateEl = document.getElementById('ecReadinessGate');
        var okFree = missingFree.length === 0;
        var okPaid = missingPaid.length === 0;
        itemsEl.innerHTML = [
          '<span class="badge badge-green">✓ Save Draft (incomplete): Always enabled</span>',
          '<span class="badge ' + (okFree ? 'badge-green' : 'badge-gold') + '">' + (okFree ? '✓ Publish Free (£0): Ready' : ('○ Free missing: ' + window.rxEsc(missingFree.join(', ')))) + '</span>',
          '<span class="badge ' + (okPaid ? 'badge-green' : 'badge-gold') + '">' + (okPaid ? '✓ Publish Paid: Ready' : ('○ Paid missing: ' + window.rxEsc(missingPaid.join(', ')))) + '</span>'
        ].join('');
        if (gateEl) gateEl.style.borderLeftColor = okPaid ? 'var(--jade)' : '#d97706';
        var evs = window.RoxselStore.getEvents() || [];
        var copyBtn = document.getElementById('ecCopyPrevBtn');
        if (copyBtn && evs.length === 0) { copyBtn.disabled = true; copyBtn.textContent = 'Copy existing event (0)'; }
      }
      syncCreateReadiness();

      window.copyFromPrevEvent = function() {
        var evs = (window.RoxselStore && window.RoxselStore.getEvents()) || [];
        if (!evs.length) { window.rxToast('No existing events to copy yet.', 'danger'); return; }
        var first = evs[0];
        if (first.title) document.getElementById('ecTitle').value = first.title + ' (Copy)';
        if (first.venue) document.getElementById('ecVenue').value = first.venue;
        syncEcSlugPreview();
        window.rxToast('Copied details from "' + (first.title || 'previous event') + '".', 'success');
      };
      window.toggleEcPass = function() {
        document.getElementById('ecPassWrap').style.display = document.getElementById('ecVis').value === 'priv' ? 'block' : 'none';
      };
      window.checkEcRules = function() {
        var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig()) || { paygTicketFee: 0.50, paygSeatFee: 1.00, customDesignFee: 0.10, charityDiscountPct: 30 };
        var p = parseFloat(document.getElementById('ecPrice').value || '0');
        var ban = document.getElementById('ecFreeBanner');
        var ownDes = document.getElementById('ecCustomDesign').checked;
        if (p === 0) {
          ban.className = 'badge badge-green';
          ban.textContent = 'Free event (£0) — Zero Roxsel fees; publish without Stripe.';
        } else {
          var isSeated = (document.getElementById('ecSeatingMode').value || '').indexOf('ga-only') !== 0;
          var fee = (isSeated ? Number(pc.paygSeatFee) : Number(pc.paygTicketFee)) + (ownDes ? Number(pc.customDesignFee || 0.10) : 0);
          var charNet = (fee * (1 - Number(pc.charityDiscountPct) / 100)).toFixed(2);
          ban.className = 'badge badge-gold';
          ban.textContent = 'Paid (£' + p.toFixed(2) + '): £' + fee.toFixed(2) + ' flat fee (' + (isSeated ? 'Seated' : 'GA') + (ownDes ? ' + Own Design' : '') + ' · £' + charNet + ' charity net).';
        }
        var st = document.getElementById('ecDate').value.trim();
        var en = document.getElementById('ecEndDate').value.trim();
        var badTime = st && en && en <= st;
        document.getElementById('ecDateErr').style.display = badTime ? 'block' : 'none';
        if (badTime) return false;
        var buy = parseInt(document.getElementById('bogoBuy').value || '0', 10);
        var fr = parseInt(document.getElementById('bogoFree').value || '0', 10);
        var msg = document.getElementById('bogoMsg');
        var isDark = document.documentElement.getAttribute('data-surface') === 'dark';
        if (fr <= 0 || fr > buy) {
          msg.style.color = isDark ? '#f87171' : '#DC2626';
          msg.textContent = fr <= 0 ? 'Free quantity must exceed zero.' : 'Free quantity cannot exceed buy quantity.';
          return false;
        }
        msg.style.color = isDark ? '#6ee7b7' : '#087448';
        msg.textContent = '✓ Offer valid: Buy ' + buy + ' Get ' + fr + ' Free.';
        return true;
      };
      if (document.getElementById('ecSeatingMode')) document.getElementById('ecSeatingMode').addEventListener('change', checkEcRules);
      checkEcRules();

      window.saveEventDraft = function(status, opts) {
        var isDraft = status === 'incomplete';
        if (!isDraft && !checkEcRules()) { window.rxToast('Fix validation error before publishing.', 'danger'); return null; }
        var priceVal = parseFloat(document.getElementById('ecPrice').value || '0');
        if (!isDraft && window.RoxselStore) {
          var action = priceVal > 0 ? 'paid' : 'free';
          var missing = window.RoxselStore.getMissingForAction(action);
          if (missing.length) {
            window.rxToast('Complete Organiser Journey before publishing ' + action + ' events: ' + missing.join(', '), 'danger');
            setTimeout(function() { window.location.href = './journey.html'; }, 1000);
            return null;
          }
        }
        var parsedIso = parseLocalIso(document.getElementById('ecDate').value);
        var parsedEndIso = parseLocalIso(document.getElementById('ecEndDate').value);
        var isPriv = document.getElementById('ecVis').value === 'priv';
        var seatVal = document.getElementById('ecSeatingMode').value || 'seat:autumn-gala-2026';
        var hasSeatMap = seatVal !== 'ga-only';
        var payload = {
          title: document.getElementById('ecTitle').value || 'Untitled Event',
          venue: document.getElementById('ecVenue').value || 'Venue TBC',
          vtz: document.getElementById('ecTz').value || 'Europe/London',
          iso: parsedIso,
          endIso: parsedEndIso,
          price: priceVal,
          capacity: Number(document.getElementById('ecCapacity').value || 500),
          hasSeatMap: hasSeatMap,
          customDesign: !!document.getElementById('ecCustomDesign').checked,
          ticketTiers: ecTiers,
          description: document.getElementById('ecDesc').value || '',
          passcode: isPriv ? (document.getElementById('ecPassCode').value || 'ROX2027') : '',
          status: status
        };
        var savedEv = null;
        if (window.RoxselStore) {
          savedEv = ecEditingEv
            ? window.RoxselStore.updateEvent(ecEditingEv.slug, payload)
            : window.RoxselStore.addEvent(payload);
        }
        window.rxToast(ecEditingEv ? 'Updated event!' : (isDraft ? 'Saved as incomplete draft.' : 'Event published!'), 'success');
        if (!(opts && opts.deferRedirect)) {
          setTimeout(function() { window.location.href = './events.html'; }, 400);
        }
        return savedEv ? savedEv.slug : null;
      };
    `,
  });

  // 20. ORDERS & PERSISTENT COMPENSATING REFUNDS (M-1 currency-aware!)
  out['02_organiser_studio/orders.html'] = renderHtmlDocument({
    title: 'Orders & Settlements',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'orders',
      pageTitle: 'Orders & Bank Transfers',
      subtitle: 'Review online and Seller Connect orders, approve pending BACS transfers, and record persistent partial or full refunds.',
      actionsHtml: '<select id="ordEventFilter" class="select" aria-label="Filter by event" style="width:auto;height:34px;max-width:210px;" onchange="filterOrders()"><option value="all">All events</option></select><input id="ordSearch" type="search" class="input" style="max-width:220px;height:34px;font-size:12.5px;" placeholder="Filter orders / buyer..." aria-label="Filter orders" oninput="filterOrders()"><button type="button" class="btn btn-sm btn-outline" onclick="exportOrdersCsv()">Export CSV</button>',
      content: `
      <div class="rx-table-wrap">
        <table class="rx-table" id="ordersTbl">
          <thead><tr><th>Order #</th><th>Buyer &amp; Event</th><th>Method / Channel</th><th>Total / Refunded</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="ordersBody"></tbody>
        </table>
      </div>

      <div id="refundDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="refTitle">
        <div class="rx-drawer">
          <div class="rx-drawer-hdr">
            <div><h2 id="refTitle" class="rx-h3">Issue Compensating Refund</h2><div id="refSub" class="rx-subtle">Order</div></div>
            <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('refundDrawer').classList.remove('is-open')" aria-label="Close">✕</button>
          </div>
          <div class="rx-drawer-body">
            <div class="card-warm"><strong style="font-size:13px;">Append-Only Compensating Ledger Entry</strong><div class="rx-subtle" style="margin-top:4px;">Never deletes the original order row; records refunded amount and updates status across page reloads.</div></div>
            <div class="field"><label id="refAmtLbl" for="refAmtIn">Refund Amount</label><input id="refAmtIn" type="number" step="0.01" min="0.01" class="input tabular" value="0.00"></div>
            <div class="field"><label for="refReason">Reason</label><select id="refReason" class="select"><option>Customer Requested</option><option>Event Change</option><option>Duplicate Order</option><option>Partial Adjustment</option></select></div>
          </div>
          <div class="rx-drawer-ftr">
            <button type="button" class="btn btn-outline" onclick="document.getElementById('refundDrawer').classList.remove('is-open')">Cancel</button>
            <button type="button" class="btn btn-danger" onclick="confirmRefund()">Confirm Refund</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      function fmtOrdCur(amt, cur) {
        return window.RoxselStore && window.RoxselStore.formatCurrencyAmount
          ? window.RoxselStore.formatCurrencyAmount(amt, cur || 'GBP')
          : ('£' + Number(amt || 0).toFixed(2));
      }
      function renderOrdersTbl() {
        var list = (window.RoxselStore && window.RoxselStore.getOrders()) || [];
        document.getElementById('ordersBody').innerHTML = list.map(function(o) {
          var cur = o.currency || 'GBP';
          var isPending = (o.status || '').indexOf('Awaiting') >= 0;
          var isRefunded = o.status === 'Refunded';
          var isPart = o.status === 'Partially Refunded';
          var stCls = isPending ? 'badge-gold' : (isRefunded ? 'badge-slate' : (isPart ? 'badge-blue' : 'badge-green'));
          var refunded = Number(o.refundedTotal || 0);
          var total = Number(o.total || 0);
          var rem = Math.max(0, +(total - refunded).toFixed(2));
          var amtHtml = '<strong>' + window.rxEsc(o.totalText) + '</strong>' + (refunded > 0 ? '<div class="rx-subtle" style="color:#991B1B;">-' + fmtOrdCur(refunded, cur) + ' refunded</div>' : '');
          var actHtml = isPending
            ? '<button type="button" class="btn btn-sm btn-mint" onclick="approveBacs(\\'' + window.rxEsc(o.id) + '\\')">Confirm Receipt</button>'
            : ((isRefunded || rem <= 0) ? '<span class="rx-subtle">Settled</span>' : '<button type="button" class="btn btn-sm btn-outline" onclick="openRefundDrawer(\\'' + window.rxEsc(o.id) + '\\')">Refund</button>');
          return '<tr data-ev="' + window.rxEsc(o.eventKey) + '"><td class="mono">#' + window.rxEsc(o.id) + '</td>'
            + '<td><strong>' + window.rxEsc(o.buyer) + '</strong><div class="rx-subtle">' + o.qty + ' × ' + window.rxEsc(o.eventName) + '</div></td>'
            + '<td>' + window.rxEsc(o.paymentMethod) + '<div class="rx-subtle">' + window.rxEsc(o.channel || 'Online') + '</div></td>'
            + '<td class="tabular">' + amtHtml + '</td>'
            + '<td><span class="badge ' + stCls + '">' + window.rxEsc(o.status) + '</span></td>'
            + '<td>' + actHtml + '</td></tr>';
        }).join('');
      }
      renderOrdersTbl();
      (function populateOrdEvs(){
        var sel = document.getElementById('ordEventFilter');
        var evs = (window.RoxselStore && window.RoxselStore.getEvents()) || [];
        if (sel && evs.length) {
          sel.innerHTML = '<option value="all">All events</option>' + evs.map(function(e){ return '<option value="' + window.rxEsc(e.slug) + '">' + window.rxEsc(e.title) + '</option>'; }).join('');
        }
      })();

      window.approveBacs = function(oid) {
        if (window.RoxselStore) window.RoxselStore.confirmBacsOrder(oid, 'Box Office Studio');
        renderOrdersTbl();
        window.rxToast('Bank transfer verified & tickets issued.', 'success');
      };
      var refId = null, refCur = 'GBP';
      window.openRefundDrawer = function(id) {
        var o = ((window.RoxselStore && window.RoxselStore.getOrders()) || []).find(function(x){ return x.id === id; });
        if (!o) return;
        refId = id;
        refCur = o.currency || 'GBP';
        var rem = Math.max(0, +(Number(o.total || 0) - Number(o.refundedTotal || 0)).toFixed(2));
        document.getElementById('refAmtLbl').textContent = 'Refund Amount (' + refCur + ')';
        document.getElementById('refSub').textContent = '#' + o.id + ' · ' + o.buyer + ' (Max refundable: ' + fmtOrdCur(rem, refCur) + ')';
        document.getElementById('refAmtIn').value = rem.toFixed(refCur === 'LKR' || refCur === 'INR' ? 0 : 2);
        document.getElementById('refAmtIn').max = String(rem);
        document.getElementById('refundDrawer').classList.add('is-open');
      };
      window.confirmRefund = function() {
        if (!refId || !window.RoxselStore) return;
        var amt = parseFloat(document.getElementById('refAmtIn').value || '0');
        var reason = document.getElementById('refReason').value || 'Customer Requested';
        var res = window.RoxselStore.refundOrder(refId, amt, reason, 'Box Office Studio');
        if (!res.ok) { window.rxToast(res.error || 'Invalid refund amount', 'danger'); return; }
        document.getElementById('refundDrawer').classList.remove('is-open');
        renderOrdersTbl();
        window.rxToast('Persisted ' + fmtOrdCur(res.refunded, refCur) + ' refund on #' + refId + ' (' + res.order.status + ').', 'success');
      };
      window.filterOrders = function() {
        var q = ((document.getElementById('ordSearch') && document.getElementById('ordSearch').value) || '').toLowerCase();
        var evK = (document.getElementById('ordEventFilter') && document.getElementById('ordEventFilter').value) || 'all';
        document.querySelectorAll('#ordersTbl tbody tr').forEach(function(r) {
          var mq = !q || r.textContent.toLowerCase().indexOf(q) >= 0;
          var me = evK === 'all' || r.getAttribute('data-ev') === evK;
          r.style.display = (mq && me) ? '' : 'none';
        });
      };
      window.exportOrdersCsv = function() {
        var rows = [['Order ID', 'Buyer', 'Event', 'Method', 'Channel', 'Currency', 'Total', 'Refunded', 'Status']];
        ((window.RoxselStore && window.RoxselStore.getOrders()) || []).forEach(function(o) {
          rows.push(['#' + o.id, o.buyer, o.eventName, o.paymentMethod, o.channel || 'Online', o.currency || 'GBP', o.totalText, Number(o.refundedTotal || 0).toFixed(2), o.status]);
        });
        window.rxDownloadCsv('roxsel-orders.csv', rows);
        window.rxToast('Exported roxsel-orders.csv.', 'success');
      };
    `,
  });

  // 21. PROMOTE & DISCOUNT CODES
  out['02_organiser_studio/promote.html'] = renderHtmlDocument({
    title: 'Promotions & Campaigns',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'promote',
      pageTitle: 'Promotions & Campaigns',
      subtitle: 'Create discount codes usable live at buyer checkout and manage SMS reminder campaigns.',
      actionsHtml: '<a href="../assets/promotions-v7.html" target="_blank" class="btn btn-sm btn-outline">Open Full Screen ↗</a><button type="button" class="btn btn-sm btn-mint" onclick="document.getElementById(\'promoDrawer\').classList.add(\'is-open\')">+ Create Discount Code</button>',
      content: `
      <div class="grid-3" style="margin-bottom:24px;">
        <div class="card"><div class="rx-muted">Active Codes</div><div id="promoCnt" class="rx-h2 tabular" style="margin-top:6px;">2</div></div>
        <div class="card"><div class="rx-muted">SMS Balance (preview)</div><div class="rx-h2 tabular" style="margin-top:6px;">£42.50 <span class="rx-subtle">(£0.05/SMS)</span></div></div>
        <div class="card"><div class="rx-muted">Subscribed Fans</div><div class="rx-h2 tabular" style="margin-top:6px;">2,840</div></div>
      </div>

      <div class="rx-table-wrap" style="margin-bottom:24px;">
        <table class="rx-table">
          <thead><tr><th>Promo Code</th><th>Offer Details</th><th>Usage</th><th>Status</th></tr></thead>
          <tbody id="promoBody"></tbody>
        </table>
      </div>

      <iframe id="promoWorkbenchFrame" data-rx-autoheight="1" src="../assets/promotions-v7.html?embed=1" title="Roxsel Promotions and Offers Workbench" style="width:100%;height:880px;border:0;display:block;background:transparent;"></iframe>

      <div id="promoDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="promoTitle">
        <div class="rx-drawer">
          <div class="rx-drawer-hdr">
            <h2 id="promoTitle" class="rx-h3">Create Discount Code</h2>
            <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('promoDrawer').classList.remove('is-open')" aria-label="Close">✕</button>
          </div>
          <div class="rx-drawer-body">
            <div class="field"><label for="prTplSel">Admin-Approved Offer Recipe</label><select id="prTplSel" class="select" onchange="applyPromoTpl(this.value)"></select></div>
            <div class="field"><label for="prCodeIn">Promo Code *</label><input id="prCodeIn" class="input mono" value="AUTUMN20"></div>
            <div class="field"><label for="prValIn">Discount Description *</label><input id="prValIn" class="input" value="20% Off"></div>
            <div class="field"><label for="prMaxIn">Max Uses</label><input id="prMaxIn" class="input tabular" type="number" value="150"></div>
          </div>
          <div class="rx-drawer-ftr">
            <button type="button" class="btn btn-outline" onclick="document.getElementById('promoDrawer').classList.remove('is-open')">Cancel</button>
            <button type="button" class="btn btn-mint" onclick="addPromoRow()">Save Code</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      function renderPromos() {
        var list = (window.RoxselStore && window.RoxselStore.getPromos()) || [];
        document.getElementById('promoCnt').textContent = String(list.length);
        document.getElementById('promoBody').innerHTML = list.map(function(p) {
          var maxed = Number(p.max || 0) > 0 && Number(p.used || 0) >= Number(p.max);
          return '<tr><td><strong class="mono">' + window.rxEsc(p.code) + '</strong></td><td>' + window.rxEsc(p.label) + '</td><td class="tabular">' + p.used + ' / ' + p.max + '</td><td><span class="badge ' + (maxed ? 'badge-slate' : 'badge-green') + '">' + (maxed ? 'Exhausted' : 'Active in Checkout') + '</span></td></tr>';
        }).join('');
      }
      renderPromos();
      (function populatePromoRecipes(){
        var sel = document.getElementById('prTplSel');
        var tpls = (window.RoxselStore && window.RoxselStore.getPromoTemplates && window.RoxselStore.getPromoTemplates()) || [];
        if (sel && tpls.length) {
          sel.innerHTML = tpls.map(function(t){ return '<option value="' + window.rxEsc(t.id) + '">' + window.rxEsc(t.name) + ' (' + window.rxEsc(t.scope) + ')</option>'; }).join('');
        }
      })();
      window.applyPromoTpl = function(id) {
        var tpls = (window.RoxselStore && window.RoxselStore.getPromoTemplates && window.RoxselStore.getPromoTemplates()) || [];
        var t = tpls.find(function(x){ return x.id === id; });
        if (!t) return;
        document.getElementById('prValIn').value = t.type === 'pct' ? (t.defaultValue + '% Off') : (t.type === 'fixed' ? ('£' + t.defaultValue + ' Off') : 'Buy 3 Get 1 Free');
      };
      (function(){
        var qEv = new URLSearchParams(window.location.search).get('event');
        var pf = document.getElementById('promoWorkbenchFrame');
        if (pf && qEv) pf.src = '../assets/promotions-v7.html?embed=1&event=' + encodeURIComponent(qEv);
      })();
      window.addPromoRow = function() {
        var code = (document.getElementById('prCodeIn').value || '').trim().toUpperCase();
        var val = document.getElementById('prValIn').value || '20% Off';
        var mx = document.getElementById('prMaxIn').value || '100';
        if (!code) return;
        if (window.RoxselStore) window.RoxselStore.addPromo(code, val, mx);
        renderPromos();
        document.getElementById('promoDrawer').classList.remove('is-open');
        window.rxToast('Created promo code ' + code + ' — works live in Checkout!', 'success');
      };
    `,
  });

  // 22. FINANCIAL & EVENT REPORTS (Dec 25: Event + Platform level reports, Event/Period filters, Print/CSV)
  out['02_organiser_studio/reports.html'] = renderHtmlDocument({
    title: 'Reports & Payout Reconciliation',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'reports',
      pageTitle: 'Reports & Payout Reconciliation',
      subtitle: 'Filter by Event or Period across Event Statements, Admission Lists, Gate Scans & Platform Fee Reconciliation.',
      actionsHtml: '<select id="repEventFilter" class="select" aria-label="Filter reports by event" style="width:auto;height:36px;max-width:210px;" onchange="renderReports()"><option value="all">All events (Platform Level)</option></select><select id="repPeriodFilter" class="select" aria-label="Filter reports by period" style="width:auto;height:36px;" onchange="renderReports()"><option value="all">All time</option><option value="30">Last 30 days</option><option value="7">Last 7 days</option></select><button type="button" class="btn btn-sm btn-dark" onclick="exportRepCsv()">Export CSV</button><button type="button" class="btn btn-sm btn-outline" onclick="window.print()">Print PDF</button>',
      content: `
      <div class="grid-4" style="margin-bottom:24px;">
        <div class="card"><div class="rx-muted">Net Sales (GBP eq., ex refunds)</div><div id="repGross" class="rx-h2 tabular" style="margin-top:6px;">£0.00</div></div>
        <div class="card"><div class="rx-muted">Free Ticket Fee Waivers</div><div id="repFreeWaiv" class="rx-h2 tabular" style="margin-top:6px;color:#087448;">£0.00</div></div>
        <div class="card"><div class="rx-muted">Refunds Recorded (GBP eq.)</div><div id="repRefunds" class="rx-h2 tabular" style="margin-top:6px;color:#991B1B;">£0.00</div></div>
        <div class="card"><div class="rx-muted">Gate Scan Alerts</div><div id="confMetric" class="rx-h2 tabular" style="margin-top:6px;color:#176b65;">0 Pending</div></div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <span class="badge badge-blue">Event-Based Report</span>
            <h2 class="rx-h3" style="margin:6px 0 0;">Event Ticket Inventory, Admission &amp; Scan Summary</h2>
          </div>
          <button type="button" class="btn btn-sm btn-outline" onclick="exportAdmissionCsv()">Export Admission List</button>
        </div>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Event</th><th>Capacity</th><th>Sold</th><th>Remaining</th><th>Admitted at Gate</th><th>Gross Value</th></tr></thead>
            <tbody id="repEvSummaryBody"></tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <span class="badge badge-green">Platform-Based Report</span>
        <h2 class="rx-h3" style="margin:6px 0 14px;">Order Fee &amp; Settlement Ledger (UK-draft-v5 Rates)</h2>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Order #</th><th>Event &amp; Channel</th><th>Gross Total</th><th>Est. Roxsel Fee</th><th>Refunded</th><th>Status</th></tr></thead>
            <tbody id="repLedgerBody"></tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2 class="rx-h3" style="margin-bottom:10px;">Offline Door Scan Sync Review</h2>
        <p class="rx-muted" style="margin-bottom:14px;">Reconcile overlapping offline door scans when disconnected handhelds reconnect. Resolutions persist across page reloads.</p>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Alert</th><th>Ticket # / Barcode</th><th>Gates</th><th>Note</th><th>Action</th></tr></thead>
            <tbody id="repAlertsBody"></tbody>
          </table>
        </div>
      </div>`,
    }),
    scriptExtra: `
      function toGbp(amt, cur) {
        var fx = (window.RoxselStore && window.RoxselStore.FX && window.RoxselStore.FX[cur]) || 1;
        return Number(amt || 0) / fx;
      }
      function fmtCur(amt, cur) {
        return window.RoxselStore && window.RoxselStore.formatCurrencyAmount
          ? window.RoxselStore.formatCurrencyAmount(amt, cur || 'GBP')
          : ('£' + Number(amt || 0).toFixed(2));
      }
      (function populateRepEv(){
        var sel = document.getElementById('repEventFilter');
        var evs = (window.RoxselStore && window.RoxselStore.getEvents()) || [];
        if (sel && evs.length) {
          sel.innerHTML = '<option value="all">All events (Platform Level)</option>' + evs.map(function(e){ return '<option value="' + window.rxEsc(e.slug) + '">' + window.rxEsc(e.title) + '</option>'; }).join('');
        }
      })();
      function renderReports() {
        if (!window.RoxselStore) return;
        var st = window.RoxselStore.getState();
        var evFilter = (document.getElementById('repEventFilter') && document.getElementById('repEventFilter').value) || 'all';
        var perFilter = (document.getElementById('repPeriodFilter') && document.getElementById('repPeriodFilter').value) || 'all';
        var now = Date.now();
        var orders = (st.orders || []).filter(function(o) {
          if (evFilter !== 'all' && o.eventKey !== evFilter) return false;
          if (perFilter !== 'all') {
            var dt = o.createdAt ? new Date(o.createdAt.replace(' ', 'T')) : null;
            if (dt && !isNaN(dt.getTime())) {
              var diff = (now - dt.getTime()) / 86400000;
              if (diff > Number(perFilter)) return false;
            }
          }
          return true;
        });
        var evs = (st.events || []).filter(function(e) { return evFilter === 'all' || e.slug === evFilter; });
        var tixAll = window.RoxselStore.getAllTickets ? window.RoxselStore.getAllTickets() : [];
        document.getElementById('repEvSummaryBody').innerHTML = evs.map(function(e) {
          var rem = Math.max(0, Number(e.capacity || 0) - Number(e.sold || 0));
          var admitted = tixAll.filter(function(t){ return t.eventKey === e.slug && t.admitted; }).length;
          var evOrders = orders.filter(function(o){ return o.eventKey === e.slug; });
          var evGross = evOrders.reduce(function(s, o){ return s + Math.max(0, toGbp(Number(o.total || 0) - Number(o.refundedTotal || 0), o.currency)); }, 0);
          return '<tr><td><strong>' + window.rxEsc(e.title) + '</strong><div class="rx-subtle">' + window.rxEsc(e.venue) + '</div></td>'
            + '<td class="tabular">' + e.capacity + '</td><td class="tabular">' + e.sold + '</td><td class="tabular">' + rem + '</td>'
            + '<td class="tabular">' + admitted + '</td><td class="tabular"><strong>£' + evGross.toFixed(2) + '</strong></td></tr>';
        }).join('');

        var pc = window.RoxselStore.getPricingConfig();
        var netSumGbp = 0, freeWaived = 0, refSumGbp = 0;
        var ledgerRows = orders.map(function(o) {
          var cur = o.currency || 'GBP';
          var gross = Number(o.total || 0);
          var ref = Number(o.refundedTotal || 0);
          netSumGbp += Math.max(0, toGbp(gross - ref, cur));
          refSumGbp += toGbp(ref, cur);
          var isFree = gross === 0;
          var isChar = !!st.charityApproved;
          var feeEachGbp = isFree ? 0 : (Number(pc.paygTicketFee || 0.50) * (isChar ? (1 - Number(pc.charityDiscountPct || 30) / 100) : 1));
          if (isFree) freeWaived += Number(pc.paygTicketFee || 0.50) * Number(o.qty || 1);
          var estFeeGbp = isFree ? 0 : +(feeEachGbp * Number(o.qty || 1)).toFixed(2);
          return '<tr><td class="mono">#' + window.rxEsc(o.id) + '</td>'
            + '<td><strong>' + window.rxEsc(o.eventName) + '</strong><div class="rx-subtle">' + window.rxEsc(o.channel || 'Online') + ' · ' + o.qty + ' tix · ' + window.rxEsc(cur) + '</div></td>'
            + '<td class="tabular">' + window.rxEsc(o.totalText) + '</td>'
            + '<td class="tabular">' + (isFree ? '<span style="color:#087448;font-weight:700;">£0.00 (Free)</span>' : ('£' + estFeeGbp.toFixed(2))) + '</td>'
            + '<td class="tabular">' + (ref > 0 ? ('-' + fmtCur(ref, cur)) : fmtCur(0, cur)) + '</td>'
            + '<td><span class="badge ' + (o.status === 'Refunded' ? 'badge-slate' : (o.status === 'Partially Refunded' ? 'badge-blue' : 'badge-green')) + '">' + window.rxEsc(o.status) + '</span></td></tr>';
        }).join('');
        document.getElementById('repGross').textContent = '£' + netSumGbp.toFixed(2);
        document.getElementById('repFreeWaiv').textContent = '£' + freeWaived.toFixed(2) + ' waived';
        document.getElementById('repRefunds').textContent = '£' + refSumGbp.toFixed(2);
        document.getElementById('repLedgerBody').innerHTML = ledgerRows || '<tr><td colspan="6" class="rx-muted">No orders in selected filter.</td></tr>';

        var alerts = window.RoxselStore.getScanAlerts();
        var pendingCnt = alerts.filter(function(a){ return !a.resolved; }).length;
        document.getElementById('confMetric').textContent = pendingCnt + ' Pending';
        document.getElementById('repAlertsBody').innerHTML = alerts.map(function(a) {
          var act = a.resolved
            ? '<span class="badge badge-green">Resolved</span>'
            : '<button type="button" class="btn btn-sm btn-outline" onclick="resolveAlert(\\'' + window.rxEsc(a.id) + '\\')">Resolve</button>';
          return '<tr><td class="mono">' + window.rxEsc(a.id) + '</td>'
            + '<td class="mono">#' + window.rxEsc(a.ticketNumber) + '<div class="rx-subtle">' + window.rxEsc(a.barcode) + '</div></td>'
            + '<td>' + window.rxEsc(a.gates) + '</td>'
            + '<td><span class="badge ' + (a.resolved ? 'badge-slate' : 'badge-red') + '">' + window.rxEsc(a.note) + '</span></td>'
            + '<td>' + act + '</td></tr>';
        }).join('');
      }
      window.resolveAlert = function(id) {
        if (window.RoxselStore) window.RoxselStore.resolveScanAlert(id);
        renderReports();
        window.rxToast('Scan alert ' + id + ' resolved & saved.', 'success');
      };
      window.exportRepCsv = function() {
        var rows = [['Order ID', 'Event', 'Channel', 'Currency', 'Total', 'Refunded', 'Status']];
        ((window.RoxselStore && window.RoxselStore.getOrders()) || []).forEach(function(o) {
          rows.push(['#' + o.id, o.eventName, o.channel || 'Online', o.currency || 'GBP', o.totalText, Number(o.refundedTotal || 0).toFixed(2), o.status]);
        });
        window.rxDownloadCsv('roxsel-reconciliation-report.csv', rows);
        window.rxToast('Exported roxsel-reconciliation-report.csv.', 'success');
      };
      window.exportAdmissionCsv = function() {
        var evFilter = (document.getElementById('repEventFilter') && document.getElementById('repEventFilter').value) || 'all';
        var rows = [['Ticket #', 'Barcode', 'Event', 'Category', 'Seat', 'Attendee', 'Admitted', 'Gate Time']];
        ((window.RoxselStore && window.RoxselStore.getAllTickets()) || []).filter(function(t){ return evFilter === 'all' || t.eventKey === evFilter; }).forEach(function(t){
          rows.push([t.ticketNumber, t.barcode, t.eventName, t.category, t.label, t.attendee, t.admitted ? 'Yes' : 'No', t.gateTime || '']);
        });
        window.rxDownloadCsv('roxsel-admission-list.csv', rows);
        window.rxToast('Exported roxsel-admission-list.csv.', 'success');
      };
      renderReports();
    `,
  });

  // 23. SETTINGS -> BASICS (M-4 full persistence for all fields!)
  out['02_organiser_studio/settings-basics.html'] = renderHtmlDocument({
    title: 'Box office settings — Basic settings',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'basics',
      pageTitle: 'Box office settings',
      subtitle: '',
      actionsHtml: '<a href="./journey.html" class="btn btn-sm btn-outline">Organiser Journey</a><a href="../01_public_web/organiser-profile.html" class="btn btn-sm btn-outline">Open Public Storefront ↗</a>',
      content: `
      <div class="card" style="display:flex;flex-direction:column;gap:18px;">
        <h2 class="rx-h3" style="margin:0;">Basic settings</h2>
        <div class="grid-2">
          <div class="field"><label for="sbName">Box office name *</label><input id="sbName" class="input" value="Smoke Arts Charitable Trust"></div>
          <div class="field"><label for="rxTzSelect">Default Timezone (IANA) *</label><select id="rxTzSelect" data-rx-tz-picker class="select"><option value="Europe/London">(UTC+00:00) Europe/London</option><option value="Europe/Dublin">(UTC+00:00) Europe/Dublin</option><option value="Europe/Paris">(UTC+01:00) Europe/Paris</option><option value="Asia/Colombo">(UTC+05:30) Asia/Colombo</option><option value="Asia/Kolkata">(UTC+05:30) Asia/Kolkata</option><option value="America/New_York">(UTC-05:00) America/New_York</option><option value="Australia/Sydney">(UTC+10:00) Australia/Sydney</option></select></div>
        </div>

        <div class="field">
          <label>Default box office logo</label>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <span class="sig-brand-pill"><img src="../assets/roxsel-wordmark.png" alt="Box office logo" style="height:24px;width:auto;"></span>
            <button type="button" class="btn btn-sm btn-outline" onclick="window.rxToast('Logo upload is disabled in static preview.', 'info')">Choose image</button>
            <span class="rx-subtle">Applied across your public storefront, checkout &amp; ticket passes.</span>
          </div>
        </div>

        <div class="field"><label for="sbAbout">About your organisation</label><textarea id="sbAbout" class="textarea" rows="3">UK registered performing arts trust producing concerts and community programmes.</textarea></div>

        <div class="grid-2">
          <div class="field"><label for="sbDateFmt">Date format (en-GB standard) *</label><select id="sbDateFmt" class="select"><option>17 Dec 2026 (Default UK)</option><option>DD/MM/YYYY</option><option>YYYY-MM-DD</option></select></div>
          <div class="field"><label for="sbTimeFmt">Time format *</label><select id="sbTimeFmt" class="select"><option>16:30 (24-hour, Default UK)</option><option>4:30 PM (12-hour)</option></select></div>
          <div class="field"><label for="sbWeek">First day of week *</label><select id="sbWeek" class="select"><option>Monday</option><option>Sunday</option></select></div>
          <div class="field"><label for="sbShowTz">Show timezone *</label><select id="sbShowTz" class="select"><option>Always show named IANA timezone</option><option>Show in viewer local time</option><option>Online events only</option></select></div>
          <div class="field"><label for="sbLang">Language *</label><select id="sbLang" class="select"><option>English (UK · en-GB)</option><option>English (US)</option><option>Tamil</option><option>Sinhala</option></select></div>
          <div class="field"><label for="sbHold">Basket timeout speed</label><select id="sbHold" class="select"><option>Default hold timer (15 min)</option><option>Fast checkout (10 min hold)</option><option>Extended accessibility (20 min hold)</option></select></div>
        </div>

        <div class="grid-2" style="padding-top:8px;border-top:1px solid #dce4df;">
          <div class="field">
            <label for="sbUrl">Box office link</label>
            <div style="display:flex;gap:8px;">
              <input id="sbUrl" class="input mono" style="min-width:0;flex:1;" value="https://roxsel.com/o/smoke-arts" readonly>
              <button type="button" class="btn btn-sm btn-outline" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('sbUrl').value).catch(function(){});window.rxToast('Box office link copied.', 'success')">Copy</button>
            </div>
          </div>
          <div class="field"><label for="sbDomain">Custom domain redirect (Included · £0 fee)</label><input id="sbDomain" class="input mono" placeholder="tickets.yourdomain.org"></div>
        </div>

        <div class="rx-inline-row" style="padding:14px 16px;border-radius:9px;background:var(--paper);border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <strong style="font-size:13px;">Ticket Barcode &amp; QR Format (Managed by Roxsel Admin)</strong>
            <div class="rx-subtle" id="sbBarcodeDesc" style="margin-top:3px;">Loading platform policy...</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <select id="sbBarcodeSel" class="select" disabled style="width:auto;height:36px;" title="Locked — controlled by Roxsel Super Admin">
              <option value="ean13">EAN-13 (UK Prefix 04)</option>
              <option value="upca">UPC-A (US Approved)</option>
            </select>
            <span class="badge badge-slate">Locked</span>
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
          <a href="./settings-design.html" class="btn btn-outline">Box office design</a>
          <button type="button" class="btn btn-gold" onclick="saveBasics()">Save Changes</button>
        </div>
      </div>`,
    }),
    scriptExtra: `
      (function(){
        var bo = window.RoxselStore && window.RoxselStore.getBoxOffice ? window.RoxselStore.getBoxOffice() : null;
        if (bo) {
          if (bo.name) document.getElementById('sbName').value = bo.name;
          if (bo.about) document.getElementById('sbAbout').value = bo.about;
          if (bo.slug) document.getElementById('sbUrl').value = 'https://roxsel.com/o/' + bo.slug;
          if (bo.customDomain) document.getElementById('sbDomain').value = bo.customDomain;
          [['sbDateFmt','dateFmt'],['sbTimeFmt','timeFmt'],['sbWeek','weekStart'],['sbShowTz','showTz'],['sbLang','lang'],['sbHold','holdMinutes']].forEach(function(p){
            var el = document.getElementById(p[0]);
            if (el && bo[p[1]] && Array.prototype.some.call(el.options, function(o){ return o.value === String(bo[p[1]]); })) el.value = String(bo[p[1]]);
          });
        }
        if (window.RoxselStore && window.RoxselStore.getBarcodePolicy) {
          var bp = window.RoxselStore.getBarcodePolicy();
          var sel = document.getElementById('sbBarcodeSel');
          var desc = document.getElementById('sbBarcodeDesc');
          if (sel) sel.value = bp.effectiveFormat || 'ean13';
          if (desc) desc.textContent = 'Country (' + bp.country + ') default: ' + bp.effectiveFormat.toUpperCase() + ' + QR Model ' + bp.qrModel + (bp.orgOverride ? ' (Admin override active)' : '') + ' · Contact Roxsel Admin to request changes.';
        }
      })();
      window.saveBasics = function() {
        if (window.RoxselStore) {
          var b = window.RoxselStore.saveBoxOffice({
            name: document.getElementById('sbName').value.trim() || 'Smoke Arts Charitable Trust',
            about: document.getElementById('sbAbout').value.trim(),
            customDomain: document.getElementById('sbDomain').value.trim(),
            dateFmt: document.getElementById('sbDateFmt').value,
            timeFmt: document.getElementById('sbTimeFmt').value,
            weekStart: document.getElementById('sbWeek').value,
            showTz: document.getElementById('sbShowTz').value,
            lang: document.getElementById('sbLang').value,
            holdMinutes: document.getElementById('sbHold').value,
            markSettingsComplete: true
          });
          document.getElementById('sbUrl').value = 'https://roxsel.com/o/' + b.slug;
        }
        if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
        window.rxToast('Basic settings saved & Journey step updated.', 'success');
      };
    `,
  });

  // 23b. SETTINGS -> BOX OFFICE DESIGN STUDIO (M-4 hydrate saved designTheme!)
  out['02_organiser_studio/settings-design.html'] = renderHtmlDocument({
    title: 'Box office design',
    headExtra: `${STUDIO_SHARED_HEAD}
      <style>
        .rx-design-grid { display: grid; grid-template-columns: 310px minmax(0, 1fr); gap: 18px; align-items: start; }
        .rx-design-grid > * { min-width: 0; }
        @media (max-width: 760px) { .rx-design-grid { grid-template-columns: 1fr; } }
      </style>
    `,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'design',
      pageTitle: 'Box office design',
      subtitle: 'Customise your Box office, Listings page, and Event pages with live Desktop, Mobile & Full-screen previews.',
      actionsHtml: '<div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" class="btn btn-sm btn-dark" onclick="setDesignDevice(\'desktop\',this)">Desktop</button><button type="button" class="btn btn-sm btn-outline" onclick="setDesignDevice(\'mobile\',this)">Mobile</button><a href="../01_public_web/organiser-profile.html" class="btn btn-sm btn-outline">Full screen ↗</a></div>',
      content: `
      <div class="rx-design-grid">
        <div class="card" style="display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;border-bottom:1px solid #dce4df;padding-bottom:10px;">
            <button type="button" class="rx-pill-choice is-selected" style="font-size:11.5px;padding:5px 9px;" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">Box office</button>
            <button type="button" class="rx-pill-choice" style="font-size:11.5px;padding:5px 9px;" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">Listings page</button>
            <button type="button" class="rx-pill-choice" style="font-size:11.5px;padding:5px 9px;" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">Event pages</button>
          </div>
          <div>
            <strong style="font-size:13.5px;">Theme</strong>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              <button type="button" data-ds-t="Base" class="rx-pill-choice is-selected" onclick="setDesignTheme('Base',this)">Base — Petrol &amp; Mint</button>
              <button type="button" data-ds-t="Simple" class="rx-pill-choice" onclick="setDesignTheme('Simple',this)">Simple — Clean Editorial</button>
              <button type="button" data-ds-t="Bold" class="rx-pill-choice" onclick="setDesignTheme('Bold',this)">Bold — High-Contrast Night</button>
            </div>
          </div>
          <div class="field"><label>Logo</label><button type="button" class="btn btn-sm btn-outline" onclick="window.rxToast('Custom logo upload is simulated in preview.', 'info')">Upload custom logo</button></div>
          <label style="display:flex;gap:8px;align-items:center;font-size:12.5px;cursor:pointer;"><input type="checkbox" checked onchange="updateDesignPreview()"> Show store link in header</label>
          <button type="button" class="btn btn-gold" onclick="if(window.RoxselStore)window.RoxselStore.saveBoxOffice({designTheme:window._dsTheme||'Base'});window.rxToast('Box office design published!', 'success')">Publish changes</button>
        </div>

        <div class="card" style="padding:18px;">
          <div id="dsPreviewFrame" style="background:#ffffff;border-radius:10px;border:1px solid #dce4df;overflow:hidden;margin:0 auto;transition:max-width 200ms ease;max-width:100%;">
            <div id="dsPrevHdr" style="background:#082f35;color:#ffffff;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <strong data-rx-org-name style="font-size:16px;">Smoke Arts Charitable Trust</strong>
              <span class="badge badge-green">Live Storefront</span>
            </div>
            <div style="padding:22px;">
              <div style="font-size:12px;color:#176b65;font-weight:700;text-transform:uppercase;letter-spacing:1px;">Upcoming Events</div>
              <h3 class="rx-h3" style="margin:4px 0 14px;">Autumn Gala &amp; Symphonic Sessions</h3>
              <div class="rx-inline-row" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding:12px 14px;border:1px solid #dce4df;border-radius:8px;background:#f7f8f4;">
                <div><strong>Royal Albert Hall, London</strong><div class="rx-subtle">Reserved Seating · From £35.00</div></div>
                <span class="btn btn-sm btn-primary">Book Tickets ↗</span>
              </div>
            </div>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      window._dsTheme = 'Base';
      window.setDesignTheme = function(t, btn, silent) {
        window._dsTheme = t;
        document.querySelectorAll('[data-ds-t]').forEach(function(b){ b.classList.toggle('is-selected', b.getAttribute('data-ds-t') === t); });
        var hdr = document.getElementById('dsPrevHdr');
        if (hdr) {
          hdr.style.background = t === 'Simple' ? '#f7f8f4' : (t === 'Bold' ? '#111827' : '#082f35');
          hdr.style.color = t === 'Simple' ? '#082f35' : '#ffffff';
        }
        if (!silent) window.rxToast('Previewing ' + t + ' theme.', 'success');
      };
      (function(){
        var bo = window.RoxselStore && window.RoxselStore.getBoxOffice ? window.RoxselStore.getBoxOffice() : null;
        if (bo && bo.designTheme) window.setDesignTheme(bo.designTheme, null, true);
      })();
      window.setDesignDevice = function(dev, btn) {
        btn.parentElement.querySelectorAll('button').forEach(function(b){ b.className = 'btn btn-sm btn-outline'; });
        btn.className = 'btn btn-sm btn-dark';
        var fr = document.getElementById('dsPreviewFrame');
        if (fr) fr.style.maxWidth = dev === 'mobile' ? '375px' : '100%';
      };
      window.updateDesignPreview = function() { window.rxToast('Preview updated.', 'success'); };
    `,
  });

  // 24. SETTINGS -> TEAM (M-4 persisted team members with Remove!)
  out['02_organiser_studio/settings-team.html'] = renderHtmlDocument({
    title: 'Settings — Team & Roles',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'team',
      pageTitle: 'Team & Roles',
      subtitle: 'Invite team members with role-specific access for management, Seller Connect, or door scanning.',
      actionsHtml: '<button type="button" class="btn btn-sm btn-mint" onclick="document.getElementById(\'inviteDrawer\').classList.add(\'is-open\')">+ Invite Member</button>',
      content: `
      <div class="rx-table-wrap">
        <table class="rx-table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="teamBody"></tbody>
        </table>
      </div>
      <div id="inviteDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="invTitle">
        <div class="rx-drawer">
          <div class="rx-drawer-hdr"><h2 id="invTitle" class="rx-h3">Invite Team Member</h2><button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('inviteDrawer').classList.remove('is-open')" aria-label="Close">✕</button></div>
          <div class="rx-drawer-body">
            <div class="field"><label for="tmName">Full Name *</label><input id="tmName" class="input" placeholder="e.g. Meera Fernando"></div>
            <div class="field"><label for="tmEmail">Email *</label><input id="tmEmail" class="input mono" placeholder="meera@example.org"></div>
            <div class="field"><label for="tmRole">Role *</label><select id="tmRole" class="select"><option>Event Manager</option><option>Seller Connect Staff</option><option>Door Scanner</option><option>Administrator</option></select></div>
          </div>
          <div class="rx-drawer-ftr">
            <button type="button" class="btn btn-outline" onclick="document.getElementById('inviteDrawer').classList.remove('is-open')">Cancel</button>
            <button type="button" class="btn btn-mint" onclick="addTeamRow()">Send Invite</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      function renderTeam() {
        var rows = (window.RoxselStore && window.RoxselStore.getTeam && window.RoxselStore.getTeam()) || [];
        document.getElementById('teamBody').innerHTML = rows.map(function(m) {
          var isOwner = m.role === 'Owner';
          return '<tr><td><strong>' + window.rxEsc(m.name) + '</strong></td>'
            + '<td class="mono">' + window.rxEsc(m.email) + '</td>'
            + '<td><span class="badge ' + (isOwner ? 'badge-dark' : 'badge-blue') + '">' + window.rxEsc(m.role) + '</span></td>'
            + '<td><span class="badge ' + (m.status === 'Active' ? 'badge-green' : 'badge-gold') + '">' + window.rxEsc(m.status) + '</span></td>'
            + '<td>' + (isOwner ? '<span class="rx-subtle">Protected</span>' : '<button type="button" class="btn btn-sm btn-outline" onclick="removeTeam(\\'' + window.rxEsc(m.email) + '\\')">Remove</button>') + '</td></tr>';
        }).join('') || '<tr><td colspan="5" class="rx-muted">No team members invited yet.</td></tr>';
      }
      renderTeam();
      window.addTeamRow = function() {
        var n = (document.getElementById('tmName').value || '').trim();
        var e = (document.getElementById('tmEmail').value || '').trim();
        var r = document.getElementById('tmRole').value;
        if (!n || !e || e.indexOf('@') < 1) { window.rxToast('Enter valid name and email.', 'danger'); return; }
        var added = window.RoxselStore && window.RoxselStore.addTeamMember(n, e, r);
        if (!added) { window.rxToast('Member with that email already exists.', 'danger'); return; }
        renderTeam();
        document.getElementById('tmName').value = '';
        document.getElementById('tmEmail').value = '';
        document.getElementById('inviteDrawer').classList.remove('is-open');
        window.rxToast('Invitation saved for ' + e, 'success');
      };
      window.removeTeam = function(em) {
        if (window.RoxselStore) window.RoxselStore.removeTeamMember(em);
        renderTeam();
        window.rxToast('Removed ' + em, 'info');
      };
    `,
  });

  // 25. SETTINGS -> BANNED EMAILS (M-4 Unban + duplicate/expiry handling!)
  out['02_organiser_studio/settings-banned.html'] = renderHtmlDocument({
    title: 'Settings — Banned Emails',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'banned',
      pageTitle: 'Banned Emails & Domains',
      subtitle: 'Block abusive addresses or wildcard domains from completing checkout.',
      actionsHtml: '<button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById(\'csvBanModal\').classList.add(\'is-open\')">Import CSV</button><button type="button" class="btn btn-sm btn-mint" onclick="document.getElementById(\'banDrawer\').classList.add(\'is-open\')">+ Add Ban</button>',
      content: `
      <div class="grid-4" style="margin-bottom:20px;">
        <div class="card"><div class="rx-muted">Active Blocks</div><div id="banCountActive" class="rx-h2 tabular" style="margin-top:6px;">2</div></div>
        <div class="card"><div class="rx-muted">Email Rules</div><div id="banCountEmail" class="rx-h2 tabular" style="margin-top:6px;">1</div></div>
        <div class="card"><div class="rx-muted">Domain Rules</div><div id="banCountDom" class="rx-h2 tabular" style="margin-top:6px;">1</div></div>
        <div class="card"><div class="rx-muted">Expired</div><div id="banCountExp" class="rx-h2 tabular" style="margin-top:6px;">1</div></div>
      </div>

      <div class="card" style="padding:0;overflow:hidden;">
        <div style="padding:14px 18px;border-bottom:1px solid #dce4df;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center;">
          <div class="rx-tabs" style="border-bottom:none;" id="banTabsRow">
            <button type="button" class="rx-tab is-active" onclick="filterBanTab('all', this)">All</button>
            <button type="button" class="rx-tab" onclick="filterBanTab('email', this)">Emails</button>
            <button type="button" class="rx-tab" onclick="filterBanTab('domain', this)">Domains</button>
            <button type="button" class="rx-tab" onclick="filterBanTab('expired', this)">Expired</button>
          </div>
          <input id="banSearchIn" type="search" class="input" style="max-width:260px;padding:7px 10px;" placeholder="Search email or reason..." aria-label="Search bans" oninput="searchBans(this.value)">
        </div>
        <div class="rx-table-wrap" style="border:none;border-radius:0;">
          <table class="rx-table">
            <thead><tr><th>Email / Domain</th><th>Reason</th><th>Added</th><th>Expiry</th><th>Added By</th><th>Status</th><th>Action</th></tr></thead>
            <tbody id="banRowsBody"></tbody>
          </table>
        </div>
      </div>

      <div id="csvBanModal" class="rx-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="csvBanTitle">
        <div class="rx-modal" style="max-width:480px;padding:24px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 id="csvBanTitle" class="rx-h3">Bulk CSV Import</h2>
            <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('csvBanModal').classList.remove('is-open')">Close</button>
          </div>
          <textarea class="textarea mono" rows="4" id="csvBanPaste">bot1@spamtickets.net
*@scalp-ring.org</textarea>
          <div style="margin-top:14px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-mint" onclick="importBulkBans()">Import Rules</button>
          </div>
        </div>
      </div>

      <div id="banDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="banDrawerTitle">
        <div class="rx-drawer">
          <div class="rx-drawer-hdr">
            <div><h2 id="banDrawerTitle" class="rx-h3">Add Restriction</h2><div class="rx-subtle">Blocks future purchases immediately</div></div>
            <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('banDrawer').classList.remove('is-open')" aria-label="Close">✕</button>
          </div>
          <div class="rx-drawer-body">
            <div class="field"><label for="banEmailIn">Email or wildcard domain *</label><input id="banEmailIn" class="input mono" placeholder="user@example.com or *@domain.com" value=""></div>
            <div class="field"><label for="banReasonIn">Reason *</label><select id="banReasonIn" class="select"><option>Ticket Scalping / Bot Activity</option><option>Chargeback Abuse</option><option>Fraud Suspected</option></select></div>
            <div class="field">
              <label>Duration</label>
              <div style="display:flex;gap:16px;">
                <label style="display:flex;gap:6px;align-items:center;"><input type="radio" name="banDur" value="Permanent" checked onchange="document.getElementById('banExpWrap').style.display='none'"> Permanent</label>
                <label style="display:flex;gap:6px;align-items:center;"><input type="radio" name="banDur" value="Temporary" onchange="document.getElementById('banExpWrap').style.display='flex'"> Temporary</label>
              </div>
            </div>
            <div id="banExpWrap" class="field" style="display:none;"><label for="banExpIn">Expiry Date *</label><input id="banExpIn" type="date" class="input" value="2027-06-30"></div>
          </div>
          <div class="rx-drawer-ftr">
            <button type="button" class="btn btn-outline" onclick="document.getElementById('banDrawer').classList.remove('is-open')">Cancel</button>
            <button type="button" class="btn btn-mint" onclick="addBanRow()">Save Ban</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      function renderBans() {
        var list = (window.RoxselStore && window.RoxselStore.getBans()) || [];
        document.getElementById('banCountActive').textContent = String(list.filter(function(b){ return b.status === 'Active'; }).length);
        document.getElementById('banCountEmail').textContent = String(list.filter(function(b){ return b.kind === 'email'; }).length);
        document.getElementById('banCountDom').textContent = String(list.filter(function(b){ return b.kind === 'domain'; }).length);
        document.getElementById('banCountExp').textContent = String(list.filter(function(b){ return b.status === 'Expired'; }).length);
        document.getElementById('banRowsBody').innerHTML = list.map(function(b) {
          var cls = b.status === 'Active' ? 'badge-green' : 'badge-slate';
          var rowType = b.status === 'Expired' ? 'expired' : b.kind;
          return '<tr data-btype="' + window.rxEsc(rowType) + '"><td class="mono">' + window.rxEsc(b.pattern) + '</td><td>' + window.rxEsc(b.reason) + '</td><td class="tabular">' + window.rxEsc(b.added) + '</td><td class="tabular">' + window.rxEsc(b.expiry) + '</td><td>' + window.rxEsc(b.by) + '</td><td><span class="badge ' + cls + '">' + window.rxEsc(b.status) + '</span></td><td><button type="button" class="btn btn-sm btn-outline" onclick="unbanRule(\\'' + window.rxEsc(b.pattern) + '\\')">Unban</button></td></tr>';
        }).join('') || '<tr><td colspan="7" class="rx-muted">No blocklist rules configured.</td></tr>';
      }
      renderBans();
      window.addBanRow = function() {
        var em = (document.getElementById('banEmailIn').value || '').trim();
        var rs = document.getElementById('banReasonIn').value;
        var dur = document.querySelector('input[name="banDur"]:checked').value;
        var exp = dur === 'Temporary' ? document.getElementById('banExpIn').value : 'Permanent';
        if (!em) { window.rxToast('Enter an email address or *@domain rule.', 'danger'); return; }
        var res = window.RoxselStore ? window.RoxselStore.addBan(em, rs, exp) : null;
        if (res && res.error) { window.rxToast(res.error, 'danger'); return; }
        renderBans();
        document.getElementById('banEmailIn').value = '';
        document.getElementById('banDrawer').classList.remove('is-open');
        window.rxToast('Saved block rule for ' + em + ' (' + (res ? res.status : 'Active') + ').', 'success');
      };
      window.unbanRule = function(pat) {
        if (window.RoxselStore && window.RoxselStore.removeBan) window.RoxselStore.removeBan(pat);
        renderBans();
        window.rxToast('Removed block rule for ' + pat, 'info');
      };
      window.filterBanTab = function(t, btn) {
        document.querySelectorAll('#banTabsRow .rx-tab').forEach(function(b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        document.querySelectorAll('#banRowsBody tr').forEach(function(r) { r.style.display = (t === 'all' || r.dataset.btype === t) ? '' : 'none'; });
      };
      window.searchBans = function(q) {
        q = (q || '').toLowerCase();
        document.querySelectorAll('#banRowsBody tr').forEach(function(r) { r.style.display = r.innerText.toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
      };
      window.importBulkBans = function() {
        var lines = (document.getElementById('csvBanPaste').value || '').split(/\\r?\\n/).map(function(s){ return s.trim(); }).filter(Boolean);
        var added = 0;
        lines.forEach(function(em) {
          var r = window.RoxselStore && window.RoxselStore.addBan(em, 'CSV Import', 'Permanent');
          if (r && !r.error) added++;
        });
        renderBans();
        document.getElementById('csvBanModal').classList.remove('is-open');
        window.rxToast('Imported ' + added + ' new blocklist rule' + (added === 1 ? '' : 's') + '.', 'success');
      };
    `,
  });

  // 26. SETTINGS -> CHECKOUT FORM
  out['02_organiser_studio/settings-checkout.html'] = renderHtmlDocument({
    title: 'Settings — Checkout Form',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'checkout',
      pageTitle: 'Checkout Questions',
      subtitle: 'Configure attendee and order fields collected at checkout.',
      content: `
      <div style="display:flex;flex-direction:column;gap:18px;">
        <div class="card"><span class="badge badge-dark">Buyer Fields (Once per order)</span><p class="rx-muted" style="margin-top:8px;">Full Name, Email Address, Billing Postcode, Mobile Phone in E.164 format (optional unless SMS chosen).</p></div>
        <div class="card"><span class="badge badge-gold">Event Questions (Per event)</span><p class="rx-muted" style="margin-top:8px;">Marketing Attribution Source &amp; Age Policy Acknowledgement.</p></div>
        <div class="card"><span class="badge badge-blue">Attendee Fields (Per ticket)</span><p class="rx-muted" style="margin-top:8px;">Ticket Holder Name, Step-Free Seating Preference, Dietary Needs.</p></div>
      </div>`,
    }),
  });

  // 27. SETTINGS -> FEES & TAX (28 Dec: Simplified Flat Event-Type Pricing, NO Prepaid Credits!)
  out['02_organiser_studio/settings-fees-billing.html'] = renderHtmlDocument({
    title: 'Settings — Fees, Tax & Billing',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'fees',
      pageTitle: 'Fees, Tax & Settlement Plan',
      subtitle: 'UK-draft-v5 simple event-type flat fees (28 Dec 2026) — Prepaid credits removed; pay only per sold ticket.',
      actionsHtml: '<a href="../01_public_web/pricing.html" class="btn btn-sm btn-outline">Open Pricing Calculator ↗</a><a href="./journey.html" class="btn btn-sm btn-outline">Organiser Journey</a>',
      content: `
      <div class="grid-2" style="align-items:start;margin-bottom:20px;">
        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="rx-h3">Tax &amp; Handling Defaults</h2>
          <div class="field"><label for="fbOrdFee">Buyer Fee Presentation</label><select id="fbOrdFee" class="select"><option>Included in advertised ticket price</option><option>Itemised at checkout</option><option>Absorbed by organiser</option></select></div>
          <div class="grid-2">
            <div class="field"><label for="fbTaxLbl">Tax Label</label><input id="fbTaxLbl" class="input" value="UK VAT (20%)"></div>
            <div class="field"><label for="fbTaxMode">Tax Mode</label><select id="fbTaxMode" class="select"><option>Inclusive</option><option>Exclusive</option></select></div>
          </div>
          <div><button type="button" class="btn btn-gold" onclick="saveFeeDefaults()">Save Changes</button></div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><h2 class="rx-h3">UK-draft-v5 Flat Fee &amp; Charity Status</h2><span id="stuCharBadge" class="badge badge-green">Approved (-30%)</span></div>
          <div style="font-size:13.5px;display:flex;flex-direction:column;gap:8px;">
            <div>Free Tickets: <strong>£0.00 (Always exempt)</strong></div>
            <div>Paid GA Event Fee: <strong><span data-rx-fee-payg>£0.50</span> flat · Charity net <span data-rx-fee-charity>£0.35</span></strong></div>
            <div>Reserved Seat Event Fee: <strong><span data-rx-fee-seat>£1.00</span> flat / paid seat</strong></div>
            <div>Own Ticket Design / Printed Tickets: <strong><span data-rx-fee-printed>£0.10</span> / ticket</strong></div>
            <div>Combined Processing (optional): <strong>2.00% + £0.20 / paid order</strong></div>
            <div class="rx-subtle" style="margin-top:4px;">Direct settlements · No monthly fee · No credit wallet purchases required.</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <span class="badge badge-green">28 Dec Simplification</span>
            <h2 class="rx-h3" style="margin-top:6px;">Event-Type PAYG Settlement &amp; Event Pro Eligibility</h2>
          </div>
          <span class="badge badge-blue">Billing Mode: Flat PAYG</span>
        </div>
        <p class="rx-muted">Prepaid credit lot purchasing has been retired to keep billing simple and transparent. Every paid ticket automatically uses its event-type rate (<strong>£0.50 GA</strong> or <strong>£1.00 Reserved</strong>). Organisers selling 3,000+ tickets/year qualify for custom <strong>Event Pro</strong> agreements.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <a href="./settings-payments.html" class="btn btn-sm btn-dark">Manage Stripe &amp; Agreements</a>
          <a href="../01_public_web/contact.html?topic=partnerships" class="btn btn-sm btn-outline">Request Event Pro Quote ↗</a>
        </div>
      </div>`,
    }),
    scriptExtra: `
      (function(){
        var bo = window.RoxselStore && window.RoxselStore.getBoxOffice ? window.RoxselStore.getBoxOffice() : null;
        if (bo) {
          if (bo.taxLabel) document.getElementById('fbTaxLbl').value = bo.taxLabel;
          if (bo.taxMode) document.getElementById('fbTaxMode').value = bo.taxMode;
          if (bo.orderFeeLabel) document.getElementById('fbOrdFee').value = bo.orderFeeLabel;
        }
      })();
      window.saveFeeDefaults = function() {
        if (window.RoxselStore) {
          window.RoxselStore.saveBoxOffice({
            orderFeeLabel: document.getElementById('fbOrdFee').value,
            taxLabel: document.getElementById('fbTaxLbl').value.trim() || 'UK VAT (20%)',
            taxMode: document.getElementById('fbTaxMode').value
          });
        }
        window.rxToast('Fee & tax defaults saved.', 'success');
      };
      if (window.RoxselStore && !window.RoxselStore.getState().charityApproved) {
        var b = document.getElementById('stuCharBadge');
        b.className = 'badge badge-gold'; b.textContent = 'Standard Rate';
      }
      if (window.rxSyncPricingCopy) window.rxSyncPricingCopy();
    `,
  });

  // 28. SETTINGS -> PAYMENTS (M-4 URL.revokeObjectURL fix!)
  out['02_organiser_studio/settings-payments.html'] = renderHtmlDocument({
    title: 'Settings — Payments, Stripe Connect & Service Agreement',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'payments',
      pageTitle: 'Payments, Stripe Connect & Agreements',
      subtitle: 'Connect your Stripe Connect account or Roxsel managed gateway & BACS, with auto-generated Service Agreements.',
      actionsHtml: '<a href="./journey.html" class="btn btn-sm btn-outline">Organiser Journey</a>',
      content: `
      <div class="grid-3" style="margin-bottom:20px;">
        <div class="card"><span class="badge badge-green">Primary Acquiring</span><h3 class="rx-h3" style="margin-top:10px;">Stripe Connect Direct</h3><p class="rx-muted">Organisers connect their own Stripe account for direct payouts (Visa, Mastercard, Apple Pay, Google Pay).</p></div>
        <div class="card"><span class="badge badge-gold">Active (48h Hold)</span><h3 class="rx-h3" style="margin-top:10px;">Bank Transfer (BACS)</h3><p class="rx-muted">Auto-holds seats for 48 hours until bank settlement confirms inside Orders.</p></div>
        <div class="card"><span class="badge badge-blue">Planned BNPL</span><h3 class="rx-h3" style="margin-top:10px;">Klarna via Stripe</h3><p class="rx-muted">Interest-free instalments via Stripe acquiring infrastructure (subject to eligibility &amp; merchant activation).</p><a href="https://docs.klarna.com/acquirer/stripe/get-started/ecosystem-overview/" target="_blank" rel="noopener noreferrer" class="rx-inline-link" style="font-size:12px;font-weight:700;color:var(--jade);text-decoration:none;">Klarna via Stripe docs ↗</a></div>
      </div>

      <div class="card" style="padding:24px;display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="rx-h3" style="margin:0;">Service Agreement Generator (Roxsel Limited)</h2>
            <p class="rx-subtle" style="margin:4px 0 0;">Automatically reflects current UK-draft-v5 rates and updates your Organiser Journey gateway step.</p>
          </div>
          <span id="saBadge" class="badge badge-green">Mode: Own Stripe Connect</span>
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="saMode">Payment Processing Mode</label>
            <select id="saMode" class="select" onchange="updateServiceAgreement()">
              <option value="stripe_connect">Own Payment Gateway (Stripe Connect Direct)</option>
              <option value="roxsel_managed">Roxsel Limited Managed Gateway + BACS</option>
            </select>
          </div>
          <div class="field"><label for="saStripeId">Stripe Connect Account ID (sandbox)</label><input id="saStripeId" class="input mono" value="acct_1QxRoxselConnectUK" oninput="updateServiceAgreement()"></div>
        </div>
        <div id="saPreview" style="padding:16px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;font-size:12.5px;line-height:1.55;overflow-wrap:anywhere;"></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" onclick="downloadServiceAgreement()">Download Agreement (.txt)</button>
          <button type="button" class="btn btn-gold" onclick="acceptServiceAgreement()">Accept &amp; Link Gateway</button>
        </div>
      </div>`,
    }),
    scriptExtra: `
      window.updateServiceAgreement = function() {
        var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig()) || { paygTicketFee: 0.50, paygSeatFee: 1.00, charityDiscountPct: 30, customDesignFee: 0.10, printedFee: 0.10 };
        var bo = (window.RoxselStore && window.RoxselStore.getBoxOffice && window.RoxselStore.getBoxOffice()) || null;
        var partyName = (bo && bo.name) || 'Smoke Arts Charitable Trust';
        var charNet = (Number(pc.paygTicketFee) * (1 - Number(pc.charityDiscountPct) / 100)).toFixed(2);
        var m = document.getElementById('saMode').value;
        var isOwn = m === 'stripe_connect';
        var sid = document.getElementById('saStripeId').value.trim() || 'acct_sandbox';
        document.getElementById('saBadge').textContent = isOwn ? 'Mode: Own Stripe Connect' : 'Mode: Roxsel Managed Gateway';
        document.getElementById('saPreview').innerHTML =
          '<strong>Roxsel Limited — Organiser Payment &amp; Platform Service Agreement (UK-draft-v5)</strong><br>'
          + 'Party: ' + window.rxEsc(partyName) + ' · Gateway: <strong>' + (isOwn ? ('Own Stripe Connect (' + window.rxEsc(sid) + ')') : 'Roxsel Limited Managed Gateway + BACS') + '</strong>.<br>'
          + 'Platform Fees: £0.00 Free Admission · £' + Number(pc.paygTicketFee).toFixed(2) + ' Flat GA (£' + charNet + ' verified charity net, -' + pc.charityDiscountPct + '%) · £' + Number(pc.paygSeatFee).toFixed(2) + ' Reserved Seating · Own Ticket Design £' + Number(pc.customDesignFee || 0.10).toFixed(2) + ' · Printed £' + Number(pc.printedFee || 0.10).toFixed(2) + '.<br>'
          + 'BNPL: Optional Klarna via Stripe acquiring infrastructure where eligible. '
          + (isOwn ? 'Direct card settlement handled by Stripe Connect under UK FCA rules.' : 'Platform collects funds and remits net settlement per Roxsel payout schedule.');
      };
      window.acceptServiceAgreement = function() {
        var m = document.getElementById('saMode').value;
        if (window.RoxselStore) window.RoxselStore.recordJourneyStep('gateway', 'Complete', 'Gateway agreement saved (' + m + ')');
        if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
        window.rxToast('Service agreement saved & Journey gateway step marked Complete.', 'success');
      };
      window.downloadServiceAgreement = function() {
        var txt = document.getElementById('saPreview').innerText;
        var url = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
        var a = document.createElement('a');
        a.href = url;
        a.download = 'Roxsel_Limited_Service_Agreement_v4.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
        window.rxToast('Service Agreement downloaded.', 'success');
      };
      window.updateServiceAgreement();
    `,
  });

  // 29. SETTINGS -> EMAILS & CONTACT ROUTING (Ignite Orange v1.1 4-template parity + full persistence!)
  out['02_organiser_studio/settings-emails-contact.html'] = renderHtmlDocument({
    title: 'Settings — Emails & Contact Routing',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'emails',
      pageTitle: 'Emails & Contact Routing',
      subtitle: 'Configure all 4 Box Office email templates (Order, Event, Private Invitation & Reminder) and support routing.',
      content: `
      <div class="grid-2">
        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="rx-h3">4 Box Office Email Templates (Amazon SES ready)</h2>
          <div class="field">
            <label for="emTpl">Template Type</label>
            <select id="emTpl" class="select" onchange="loadSelectedEmailTpl()">
              <option value="order_confirmation">Order confirmation</option>
              <option value="event_confirmation">Event confirmation</option>
              <option value="private_invitation">Private invitation (Priority / Invited)</option>
              <option value="invitation_reminder">Invitation reminder</option>
            </select>
          </div>
          <div class="field"><label for="emSubj">Subject Line</label><input id="emSubj" class="input" value="Your tickets for {{event_name}} — Order {{order_number}}"></div>
          <div class="field"><label for="emBody">Message Template <span class="rx-subtle">(allowed vars: {{event_name}}, {{order_number}}, {{invite_code}}, {{release_end}})</span></label><textarea id="emBody" class="textarea" rows="3"></textarea></div>
          <div><button type="button" class="btn btn-sm btn-gold" onclick="saveEmailTpl()">Save Selected Template</button></div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="rx-h3">Enquiry Routing &amp; Sign-in Security</h2>
          <div class="field"><label for="emMagic">Magic Link Expiry</label><select id="emMagic" class="select"><option>15 minutes</option><option>1 hour</option><option>24 hours</option></select></div>
          <div class="field"><label for="emSup">Support Inbox</label><input id="emSup" type="email" maxlength="254" class="input mono" value="tickets@smokearts.org"></div>
          <div class="field"><label for="emFin">Finance Inbox</label><input id="emFin" type="email" maxlength="254" class="input mono" value="finance@smokearts.org"></div>
          <div><button type="button" class="btn btn-sm btn-outline" onclick="saveRouting()">Save Routing &amp; Confirm Contact</button></div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var tplDefaults = {
        order_confirmation: { subj: 'Your tickets for {{event_name}} — Order {{order_number}}', field: 'tplOrderConfirm' },
        event_confirmation: { subj: 'Event live: {{event_name}} ({{date_uk}})', field: 'tplEventConfirm' },
        private_invitation: { subj: 'Private invitation: Priority Access for {{event_name}}', field: 'tplPrivateInvite' },
        invitation_reminder: { subj: 'Reminder: Claim tickets for {{event_name}} before {{release_end}}', field: 'tplInviteReminder' }
      };
      window.loadSelectedEmailTpl = function() {
        var key = document.getElementById('emTpl').value;
        var bo = (window.RoxselStore && window.RoxselStore.getBoxOffice) ? window.RoxselStore.getBoxOffice() : {};
        var meta = tplDefaults[key] || tplDefaults.order_confirmation;
        document.getElementById('emSubj').value = (bo.emailSubjects && bo.emailSubjects[key]) || meta.subj;
        document.getElementById('emBody').value = bo[meta.field] || '';
      };
      (function(){
        var bo = window.RoxselStore && window.RoxselStore.getBoxOffice ? window.RoxselStore.getBoxOffice() : null;
        if (bo) {
          if (bo.contactEmail) document.getElementById('emSup').value = bo.contactEmail;
          if (bo.financeEmail) document.getElementById('emFin').value = bo.financeEmail;
          if (bo.magicExpiry) document.getElementById('emMagic').value = bo.magicExpiry;
        }
        loadSelectedEmailTpl();
      })();
      window.saveEmailTpl = function() {
        var key = document.getElementById('emTpl').value;
        var meta = tplDefaults[key] || tplDefaults.order_confirmation;
        if (window.RoxselStore) {
          var bo = window.RoxselStore.getBoxOffice();
          var patch = {};
          patch[meta.field] = document.getElementById('emBody').value.trim();
          patch.emailSubjects = Object.assign({}, bo.emailSubjects || {});
          patch.emailSubjects[key] = document.getElementById('emSubj').value.trim();
          window.RoxselStore.saveBoxOffice(patch);
        }
        window.rxToast('Saved "' + key.replace('_', ' ') + '" template.', 'success');
      };
      window.saveRouting = function() {
        var sup = document.getElementById('emSup').value.trim();
        var fin = document.getElementById('emFin').value.trim();
        if (window.RoxselStore && sup) {
          window.RoxselStore.saveBoxOffice({
            contactEmail: sup,
            financeEmail: fin,
            magicExpiry: document.getElementById('emMagic').value
          });
          window.RoxselStore.recordJourneyStep('contact', 'Complete', 'Support contact ' + sup + ' saved');
        }
        window.rxToast('Routing saved & Journey contact step updated.', 'success');
      };
    `,
  });

  // 30. SETTINGS -> SEATING CHARTS (M-5 fix: includes Troxy Hall 9,492 seats!)
  out['02_organiser_studio/settings-seating.html'] = renderHtmlDocument({
    title: 'Settings — Venue Seating Charts',
    includeSeatLayerStages: true,
    headExtra: `${STUDIO_SHARED_HEAD}
      <style>
        .rx-seating-settings-grid { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 18px; align-items: start; }
        .rx-seating-settings-grid > * { min-width: 0; }
        @media (max-width: 920px) { .rx-seating-settings-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 640px) { #studioSeatPreview { height: 400px !important; } }
      </style>
    `,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'seating',
      pageTitle: 'Seating Charts',
      subtitle: 'Preview SeatLayer venue floorplans and price categories linked to your events.',
      actionsHtml: '<a href="../01_public_web/seats.html" class="btn btn-sm btn-mint">Open Buyer View ↗</a>',
      content: `
      <div class="rx-seating-settings-grid">
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Venue</th><th>Seats</th><th>Inspect</th></tr></thead>
            <tbody>
              <tr><td><strong>Royal Albert Hall</strong></td><td class="tabular">1,201</td><td><button type="button" class="btn btn-sm btn-outline" onclick="previewChart('autumn-gala-2026')">Preview</button></td></tr>
              <tr><td><strong>Sugathadasa Oval</strong></td><td class="tabular">4,170</td><td><button type="button" class="btn btn-sm btn-outline" onclick="previewChart('colombo-cricket-fiesta-2026')">Preview</button></td></tr>
              <tr><td><strong>Chennai Music Academy</strong></td><td class="tabular">946</td><td><button type="button" class="btn btn-sm btn-outline" onclick="previewChart('chennai-margazhi-2026')">Preview</button></td></tr>
              <tr><td><strong>Troxy Hall Arena</strong></td><td class="tabular">9,492</td><td><button type="button" class="btn btn-sm btn-outline" onclick="previewChart('london-festival-2026')">Preview</button></td></tr>
              <tr><td><strong>Birmingham Symphony</strong></td><td class="tabular">872</td><td><button type="button" class="btn btn-sm btn-outline" onclick="previewChart('winter-carols-2026')">Preview</button></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card" style="padding:0;overflow:hidden;border-color:#285b5e;">
          <div style="padding:12px 16px;background:#082f35;color:#ffffff;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <strong id="studioChartLabel">Royal Albert Hall · Main Auditorium</strong>
              <span id="studioSlStatus" class="badge badge-gold">Checking SeatLayer API...</span>
            </div>
            <button type="button" class="btn btn-sm btn-mint" onclick="toggleStudio3D()">Toggle 2D / 3D</button>
          </div>
          <div id="studioSeatPreview" style="width:100%;height:620px;background:#082f35;"></div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var SL_M = ${slJson};
      ${slRuntime}
      var stCtrl = null, st3d = false;
      window.previewChart = function(slug) {
        var st = (window.ROXSEL_STAGES || {})[slug];
        if (!st) return;
        document.getElementById('studioChartLabel').textContent = st.venue + ' · Floorplan Preview';
        stCtrl = window.rxMountSeatLayerV3(document.getElementById('studioSeatPreview'), st, {
          eventKey: slug,
          publicKey: (SL_M && SL_M.publicKey) || '',
          is3D: st3d,
          currency: st.currency,
          onStatus: function(mode, msg) {
            var b = document.getElementById('studioSlStatus');
            if (!b) return;
            b.className = mode === 'live' ? 'badge badge-green' : 'badge badge-gold';
            b.textContent = msg;
          }
        });
      };
      window.toggleStudio3D = function() { st3d = !st3d; if (stCtrl && stCtrl.set3D) stCtrl.set3D(st3d); };
      var initSeatSlug = new URLSearchParams(window.location.search).get('event') || 'autumn-gala-2026';
      previewChart((window.ROXSEL_STAGES && window.ROXSEL_STAGES[initSeatSlug]) ? initSeatSlug : 'autumn-gala-2026');
    `,
  });

  // 31. EXTENSIONS (Highlights active sidebar hash link!)
  out['02_organiser_studio/extensions-p5.html'] = renderHtmlDocument({
    title: 'Add-Ons & Fundraising',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: studioShell({
      activeTop: 'settings',
      activeSettings: 'extensions',
      pageTitle: 'Add-Ons & Growth Tools',
      subtitle: 'Enable merchandise, Gift Aid donations, memberships, and included custom white-label domains.',
      content: `
      <div class="rx-tabs" style="margin-bottom:20px;flex-wrap:wrap;">
        <button type="button" class="rx-tab is-active" onclick="showP5('prod', this)">Add-Ons</button>
        <button type="button" class="rx-tab" onclick="showP5('multi', this)">Multi-checkout &amp; Self-serve</button>
        <button type="button" class="rx-tab" onclick="showP5('refund', this)">Refund Protection</button>
        <button type="button" class="rx-tab" onclick="showP5('api', this)">API &amp; Integrations</button>
        <button type="button" class="rx-tab" onclick="showP5('dom', this)">Custom Domain &amp; White Label</button>
      </div>
      <div id="p5_prod" class="card p5-pane"><h2 class="rx-h3">Programmes, Gift Aid &amp; Memberships</h2><p class="rx-muted">Sell printed programmes (£12), UK Gift Aid supporter donations, or early priority memberships alongside tickets.</p></div>
      <div id="p5_multi" class="card p5-pane" style="display:none;"><h2 id="multi-checkout" class="rx-h3">Multi-checkout &amp; Buyer Self-serve</h2><p id="self-serve" class="rx-muted">Allow buyers to bundle multiple box office events in one basket and self-serve ticket transfers or attendee name edits.</p></div>
      <div id="p5_refund" class="card p5-pane" style="display:none;"><h2 id="refund-protection" class="rx-h3">Refund Protection</h2><p class="rx-muted">Offer optional ticket protection at checkout for illness or travel disruption (subject to third-party underwriting activation).</p></div>
      <div id="p5_api" class="card p5-pane" style="display:none;"><h2 id="api" class="rx-h3">API Keys &amp; Webhooks</h2><p class="rx-muted">Manage REST API tokens and webhook endpoints for CRM, accounting, and SeatLayer sync in production.</p></div>
      <div id="p5_dom" class="card p5-pane" style="display:none;"><h2 id="custom-domain" class="rx-h3">Custom Box Office Domain &amp; White Label</h2><p class="rx-muted">Serve your storefront on <span class="mono">tickets.smokearts.org</span> with automatic SSL — included at £0 extra fee.</p></div>`,
    }),
    scriptExtra: `
      window.showP5 = function(id, btn) {
        document.querySelectorAll('.rx-tab').forEach(function(t) { t.classList.remove('is-active'); });
        if (btn) btn.classList.add('is-active');
        document.querySelectorAll('.p5-pane').forEach(function(p) { p.style.display = 'none'; });
        var el = document.getElementById('p5_' + id);
        if (el) el.style.display = 'block';
      };
      var h = (window.location.hash || '').replace('#', '');
      var hashMap = { 'multi-checkout': ['multi', 1], 'self-serve': ['multi', 1], 'refund-protection': ['refund', 2], 'api': ['api', 3], 'custom-domain': ['dom', 4] };
      if (hashMap[h]) {
        var tabs = document.querySelectorAll('.rx-tab');
        window.showP5(hashMap[h][0], tabs[hashMap[h][1]]);
        document.querySelectorAll('.rx-settings-links a').forEach(function(a) {
          a.classList.toggle('is-active', (a.getAttribute('href') || '').indexOf('#' + h) >= 0);
        });
      }
    `,
  });

  // 31B. TICKET CONFIGURATION (M-12 fix: single event bar inside workbench iframe — no duplicate bar above!)
  out['02_organiser_studio/ticket-config.html'] = renderHtmlDocument({
    title: 'Ticket Types & Feature Configuration',
    headExtra: STUDIO_SHARED_HEAD,
    bodyClass: 'rx-tc-page',
    bodyHtml: studioShell({
      activeTop: 'config',
      pageTitle: '',
      subtitle: '',
      actionsHtml: `<a id="tcFullLink" href="../assets/ticket-config-v6.html" target="_blank" class="btn btn-sm btn-outline">Open Full Screen ↗</a>`,
      content: `
      <iframe id="tcWorkbenchFrame" data-rx-autoheight="1" src="../assets/ticket-config-v6.html?embed=1" title="Roxsel Ticket Configuration Library" style="width:100%;height:900px;border:0;display:block;background:transparent;"></iframe>

      <details class="rx-embed-clean" style="margin-top:20px;">
        <summary>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-green">Preview Assistant</span>
            <strong>Generate Recommended Ticket Types &amp; Features</strong>
            <span class="rx-subtle">Expand rule-based local preview</span>
          </div>
        </summary>
        <div class="card card-warm" style="margin-top:12px;padding:18px 20px;border-color:#b8f2da;">
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <input id="aiTcPrompt" class="input" style="flex:1;min-width:240px;" value="Charity Gala Dinner Dance for 320 guests: Adult £75, VIP £110, Child £35 with Starter, Main, Dessert & Parking pass" placeholder="Describe event format, capacity, and pricing...">
            <button type="button" class="btn btn-dark" onclick="runAiTicketRec()">Preview Recommendation ↗</button>
          </div>
          <div id="aiTcOut" style="display:none;margin-top:12px;padding:12px 14px;border-radius:8px;background:#ffffff;border:1px solid #dce4df;font-size:12.5px;line-height:1.55;"></div>
        </div>
      </details>`,
    }),
    scriptExtra: `
      (function(){
        var fr = document.getElementById('tcWorkbenchFrame');
        var fl = document.getElementById('tcFullLink');
        var want = new URLSearchParams(window.location.search).get('event') || '';
        if (fr && want) fr.src = '../assets/ticket-config-v6.html?embed=1&event=' + encodeURIComponent(want);
        if (fl && want) fl.href = '../assets/ticket-config-v6.html?event=' + encodeURIComponent(want);
      })();
      window.runAiTicketRec = function() {
        var q = (document.getElementById('aiTcPrompt').value || '').trim();
        var box = document.getElementById('aiTcOut');
        if (!q || !box) return;
        var tiers = [];
        var rx = /([A-Za-z][A-Za-z0-9 &/-]{1,20})\\s+£(\\d+(?:\\.\\d{1,2})?)/g;
        var m;
        while ((m = rx.exec(q)) !== null) tiers.push(m[1].trim() + ' (£' + m[2] + ')');
        var capM = q.match(/(\\d[\\d,]*)\\s*(?:guests|seats|tickets|people|attendees)/i);
        var tpl = /dinner|gala|banquet|meal/i.test(q) ? 'Dinner Dance (courses & choices)' : (/conference|summit|workshop/i.test(q) ? 'Conference Delegate (lunch & sessions)' : 'Concert Admission (arrival & requests)');
        var addons = [];
        if (/park/i.test(q)) addons.push('Car Parking Pass');
        if (/drink|vip|bar/i.test(q)) addons.push('Drinks Package');
        if (/merch|prog|t-shirt|shirt/i.test(q)) addons.push('Programme / Merch');
        var qList = [];
        if (/diet|allerg|vegan|meal|dinner/i.test(q)) qList.push('Dietary Requirements');
        if (/access|wheel/i.test(q)) qList.push('Accessibility Needs');
        qList.push('Attendee Name');
        box.style.display = 'block';
        box.innerHTML = '<strong>Parsed Preview Recommendation:</strong> '
          + (tiers.length ? ('Tiers: <strong>' + window.rxEsc(tiers.join(', ')) + '</strong>') : 'Tiers: Standard Admission (enter prices like <em>Adult £25</em> to parse automatically)')
          + (capM ? (' · Capacity: <strong>' + window.rxEsc(capM[1]) + '</strong>') : '')
          + ' &rarr; Template: <em>' + window.rxEsc(tpl) + '</em>'
          + (addons.length ? (' · Add-ons: ' + window.rxEsc(addons.join(', '))) : '')
          + ' · Questions: ' + window.rxEsc(qList.join(', ')) + '.';
        if (window.RoxselStore && window.RoxselStore.logActivity) window.RoxselStore.logActivity('organiser', 'Previewed ticket configuration recommendation', 'Applied');
        window.rxToast('Parsed recommendation locally from prompt.', 'success');
      };
    `,
  });

  // 32. ORGANISER MOBILE APP
  out['05_organiser_mobile_app/index.html'] = renderHtmlDocument({
    title: 'Roxsel Organiser Mobile App',
    headExtra: STUDIO_SHARED_HEAD,
    bodyHtml: `
    <header class="rx-studio-top">
      <div class="rx-studio-top-inner">
        <a class="rx-studio-brand" href="./index.html"><span style="background:#ffffff;border-radius:4px;padding:3px 7px;display:inline-flex;align-items:center;">${roxselWordmarkImg(true, 24)}</span><span style="color:#b8f2da;font-weight:700;font-size:13.5px;margin-left:4px;">Organiser Mobile App</span></a>
        <div class="rx-studio-right">
          ${workspaceSwitcherDropdown('organiser_app', true)}
          <a href="../02_organiser_studio/index.html" class="btn btn-sm btn-mint">Web Studio</a>
        </div>
      </div>
    </header>
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:26px;">
        <div>
          <span class="badge badge-dark">Organiser Companion</span>
          <h1 class="rx-h2" style="margin-top:8px;">Event Ops in Your Pocket</h1>
          <p class="rx-muted" style="margin-top:4px;">Monitor live sales, approve BACS bank transfers, and control ticket tiers anywhere at the venue.</p>
        </div>
        <a href="../02_organiser_studio/events.html" class="btn btn-sm btn-outline">Manage Events on Web</a>
      </div>

      <div class="rx-vstory-wrap">
        <div class="rx-phone-frame is-dark" style="padding:20px 18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid #285b5e;margin-bottom:14px;">
            <strong style="font-size:15px;" data-rx-org-name>Smoke Arts Ops</strong>
            <span class="badge badge-green">Preview Sync</span>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:14px;">
            <div style="padding:14px;border-radius:10px;background:#0f454b;border:1px solid #3c706b;"><div style="font-size:11px;color:#d6e4e0;">Checked In</div><strong id="mobAdmitCnt" class="rx-h3 tabular" style="color:#b8f2da;">1 / 4</strong></div>
            <div style="padding:14px;border-radius:10px;background:#0f454b;border:1px solid #3c706b;"><div style="font-size:11px;color:#d6e4e0;">Orders Total (GBP eq.)</div><strong id="mobSalesVal" class="rx-h3 tabular" style="color:#e6e3f5;">£475</strong></div>
          </div>

          <div id="mobBacsBox" style="padding:14px;border-radius:10px;background:#0f454b;border:1px solid #3c706b;margin-bottom:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
              <strong id="mobBacsTitle" style="font-size:13px;color:#ffffff;">Pending BACS</strong>
              <span id="mobBacsBadge" class="badge" style="background:#e6e3f5;color:#082f35;">£182.38</span>
            </div>
            <div id="mobBacsSub" style="font-size:12px;color:#d6e4e0;margin-bottom:12px;">David Mensah · Family 4-Pack</div>
            <button id="mobBacsBtn" type="button" class="btn btn-sm btn-mint" style="width:100%;" onclick="confirmMobBacs()">Confirm Bank Transfer</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            <button type="button" class="btn btn-sm btn-ghost-dark" style="border:1px solid #3c706b;justify-content:space-between;display:flex;" onclick="toggleMobTier()"><span>VIP Box Sales Status</span><strong id="mobTierTxt" style="color:#b8f2da;">ON SALE</strong></button>
            <a href="../06_gatekeeper_app/index.html" class="btn btn-sm btn-success" style="width:100%;">Open Roxsel Scan App &rarr;</a>
          </div>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="rx-h3">Recent Box Office Activity</h2>
          <div id="mobFeedRows" style="display:flex;flex-direction:column;gap:10px;"></div>
          <div style="margin-top:auto;display:flex;gap:10px;flex-wrap:wrap;border-top:1px solid #dce4df;padding-top:14px;">
            <a href="../02_organiser_studio/orders.html" class="btn btn-sm btn-dark">All Orders in Studio</a>
            <a href="../02_organiser_studio/reports.html" class="btn btn-sm btn-outline">Payout Reports</a>
          </div>
        </div>
      </div>
    </main>`,
    scriptExtra: `
      var pendingId = '';
      function syncMobOps() {
        if (!window.RoxselStore) return;
        var st = window.RoxselStore.getState();
        var tix = window.RoxselStore.getAllTickets();
        var admitted = tix.filter(function(t){ return t.admitted; }).length;
        document.getElementById('mobAdmitCnt').textContent = admitted + ' / ' + tix.length;
        var totRev = (st.orders || []).reduce(function(s, o){
          var fx = (window.RoxselStore.FX && window.RoxselStore.FX[o.currency || 'GBP']) || 1;
          return s + Math.max(0, (Number(o.total || 0) - Number(o.refundedTotal || 0)) / fx);
        }, 0);
        document.getElementById('mobSalesVal').textContent = '£' + Math.round(totRev).toLocaleString('en-GB');

        var pend = (st.orders || []).find(function(o){ return (o.status || '').indexOf('Awaiting') >= 0; });
        var btn = document.getElementById('mobBacsBtn');
        var badge = document.getElementById('mobBacsBadge');
        if (pend) {
          pendingId = pend.id;
          document.getElementById('mobBacsTitle').textContent = 'Pending BACS #' + pend.id;
          document.getElementById('mobBacsSub').textContent = pend.buyer + ' · ' + pend.eventName;
          badge.className = 'badge'; badge.style.background = '#e6e3f5'; badge.style.color = '#082f35';
          badge.textContent = pend.totalText;
          btn.disabled = false; btn.textContent = 'Confirm Bank Transfer';
        } else {
          pendingId = '';
          document.getElementById('mobBacsTitle').textContent = 'Bank Transfers';
          document.getElementById('mobBacsSub').textContent = 'All recent BACS orders settled';
          badge.className = 'badge badge-green'; badge.removeAttribute('style'); badge.textContent = 'Settled';
          btn.disabled = true; btn.textContent = 'All Settled ✓';
        }
        var tt = document.getElementById('mobTierTxt');
        tt.textContent = st.vipTierOnSale ? 'ON SALE' : 'PAUSED';
        tt.style.color = st.vipTierOnSale ? '#b8f2da' : '#FCA5A5';

        document.getElementById('mobFeedRows').innerHTML = (st.orders || []).slice(0, 4).map(function(o) {
          return '<div class="rx-inline-row" style="padding:12px 14px;border-radius:9px;background:#f7f8f4;border:1px solid #dce4df;display:flex;justify-content:space-between;align-items:center;gap:10px;">'
            + '<div><strong>#' + window.rxEsc(o.id) + ' · ' + window.rxEsc(o.buyer) + '</strong><div class="rx-subtle">' + window.rxEsc(o.eventName) + ' · ' + window.rxEsc(o.status) + '</div></div>'
            + '<strong class="tabular" style="color:#087448;">' + window.rxEsc(o.totalText) + '</strong></div>';
        }).join('');
      }
      syncMobOps();
      window.confirmMobBacs = function() {
        if (window.RoxselStore && pendingId) window.RoxselStore.confirmBacsOrder(pendingId, 'Organiser Mobile App');
        syncMobOps();
        window.rxToast('BACS payment confirmed & passes issued.', 'success');
      };
      window.toggleMobTier = function() {
        if (!window.RoxselStore) return;
        var next = !window.RoxselStore.getState().vipTierOnSale;
        window.RoxselStore.setVipTierOnSale(next);
        syncMobOps();
        window.rxToast('VIP Box tier status: ' + (next ? 'ON SALE' : 'PAUSED'), 'info');
      };
    `,
  });

  return out;
}
