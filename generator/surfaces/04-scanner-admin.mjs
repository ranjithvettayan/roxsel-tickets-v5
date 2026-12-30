import { renderHtmlDocument, workspaceSwitcherDropdown, roxselWordmarkImg } from '../lib/chrome-v3.mjs';

function gatekeeperHeader(active) {
  const nav = [
    ['scanner', 'Live Gate Scanner', './index.html'],
    ['devices', 'Devices & LAN', './devices.html'],
  ].map(([k, label, href]) => `<a href="${href}" class="${active === k ? 'is-active' : ''}">${label}</a>`).join('');

  return `<header class="rx-studio-top">
    <div class="rx-studio-top-inner">
      <div class="rx-studio-brand">
        <a href="./index.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;">
          <span style="background:#ffffff;border-radius:6px;padding:4px 9px;display:inline-flex;align-items:center;">${roxselWordmarkImg(true, 26)}</span>
        </a>
        <span class="badge" style="background:#b8f2da;color:#082f35;">Roxsel Scan · App #6</span>
      </div>
      <nav class="rx-studio-nav" aria-label="Roxsel Scan Navigation">${nav}</nav>
      <div class="rx-studio-right">
        <button type="button" data-rx-surface-toggle class="btn btn-sm btn-outline" style="background:transparent;color:#ffffff;border-color:#71918f;" onclick="window.rxToggleSurfaceMode && window.rxToggleSurfaceMode()" aria-label="Toggle Light and Dark mode">🌙 Dark</button>
        ${workspaceSwitcherDropdown('scanner', true)}
        <a href="../02_organiser_studio/reports.html" class="btn btn-sm btn-outline" style="background:transparent;color:#ffffff;border-color:#71918f;">Gate Reports</a>
      </div>
    </div>
  </header>`;
}

function superAdminHeader(active) {
  const nav = [
    ['charity', 'Dashboard', './index.html'],
    ['journey', 'Journey', './journey-review.html'],
    ['pricing', 'Pricing & Rates', './pricing.html'],
    ['billing', 'Finance', './billing.html'],
    ['modules', 'Modules & Policy', './modules.html'],
    ['metrics', 'Metrics', './metrics.html'],
    ['audit', 'Audit', './audit.html'],
    ['privacy', 'Privacy', './privacy.html'],
  ].map(([k, label, href]) => `<a href="${href}" class="${active === k ? 'is-active' : ''}">${label}</a>`).join('');

  return `<header class="rx-studio-top">
    <div class="rx-studio-top-inner">
      <div class="rx-studio-brand">
        <a href="./index.html" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;flex-shrink:0;">
          <span style="background:#ffffff;border-radius:6px;padding:4px 8px;display:inline-flex;align-items:center;">${roxselWordmarkImg(true, 22)}</span>
        </a>
        <span class="badge" style="background:#e6e3f5;color:#082f35;flex-shrink:0;white-space:nowrap;">Admin</span>
      </div>
      <nav class="rx-studio-nav" aria-label="Roxsel Admin Navigation">${nav}</nav>
      <div class="rx-studio-right">
        <button type="button" data-rx-surface-toggle class="btn btn-sm btn-outline" style="background:transparent;color:#ffffff;border-color:#71918f;" onclick="window.rxToggleSurfaceMode && window.rxToggleSurfaceMode()" aria-label="Toggle Light and Dark mode">🌙 Dark</button>
        ${workspaceSwitcherDropdown('admin', true)}
      </div>
    </div>
  </header>`;
}

const SCANNER_ADMIN_SHARED_HEAD = `<style>
  html, body, main, .rx-studio-wrap, .rx-container { max-width: 100%; overflow-x: clip; }
  code { overflow-wrap: anywhere; }
  .rx-scan-grid { display: grid; grid-template-columns: 1.02fr 0.98fr; gap: 22px; align-items: start; }
  .rx-compact-tbl th, .rx-compact-tbl td { padding: 9px 8px !important; font-size: 12px !important; }
  .rx-compact-tbl td:last-child { width: 1%; white-space: nowrap; }
  @media (max-width: 960px) { .rx-scan-grid { grid-template-columns: 1fr; } }
  @media (max-width: 1180px) {
    .rx-studio-top-inner { height: auto !important; min-height: 58px; padding: 10px 18px !important; flex-wrap: wrap !important; gap: 10px !important; }
    .rx-studio-brand { flex-wrap: wrap; max-width: 100%; }
    .rx-studio-nav { max-width: 100%; }
    .rx-studio-right { flex-wrap: wrap; max-width: 100%; }
  }
  html[data-surface="dark"] .card-warm,
  html[data-surface="dark"] .card-orchid { background: #162432 !important; border-color: #284056 !important; color: #eef4f8 !important; }
  html[data-surface="dark"] #offlineWarn { background: #3b1518 !important; border-color: #7f1d1d !important; color: #fecaca !important; }
  html[data-surface="dark"] #offlineWarn strong,
  html[data-surface="dark"] #offlineWarn .rx-subtle { color: #fecaca !important; }
  html[data-surface="dark"] #gkLockMsg,
  html[data-surface="dark"] #saLockMsg { background: #122924 !important; color: #b8f2da !important; border-color: #2b5e4f !important; }
  html[data-surface="dark"] #gkErrMsg,
  html[data-surface="dark"] #saErrMsg { background: #3b1518 !important; color: #fecaca !important; border-color: #7f1d1d !important; }
  html[data-surface="dark"] .rx-pair-code { color: #b8f2da !important; }
  html[data-surface="dark"] div[style*="#087448"] { color: #6ee7b7 !important; }
  html[data-surface="dark"] div[style*="#176b65"],
  html[data-surface="dark"] a[style*="#176b65"] { color: var(--mint, #b8f2da) !important; }
  html[data-surface="dark"] .rx-subtle { color: #9db0bd !important; }
  html[data-surface="dark"] .rx-login-sub { color: #9db0bd !important; }
  html[data-surface="dark"] [style*="border-top:1px solid #dce4df"],
  html[data-surface="dark"] [style*="border-bottom:1px solid #dce4df"] { border-color: #253647 !important; }
</style>`;

export function buildScannerAdminScreens() {
  const out = {};

  // =========================================================================
  // APP 06 · ROXSEL SCAN (GATEKEEPER DOOR SCANNER)
  // =========================================================================

  out['06_gatekeeper_app/login.html'] = renderHtmlDocument({
    title: 'Roxsel Scan · Door Staff Shift Sign In',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    <main id="mainContent" tabindex="-1" style="min-height:100vh;background:linear-gradient(155deg,#082f35 0%,#0f454b 60%,#082f35 100%);display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px 20px;">
      <div class="card" style="max-width:460px;width:100%;padding:34px;box-shadow:0 22px 48px rgba(0,0,0,0.28);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;gap:8px;flex-wrap:wrap;">
          <span class="sig-brand-pill">${roxselWordmarkImg(true, 28)}</span>
          <span class="badge" style="background:#b8f2da;color:#082f35;">Roxsel Scan Terminal</span>
        </div>
        <h1 class="rx-h2">Start Door Shift</h1>
        <p class="rx-muted" style="margin:6px 0 18px;">Pair your scanner handheld using your 6-digit gate pairing code or staff badge.</p>

        <div id="gkLockMsg" style="display:none;margin-bottom:14px;padding:12px 14px;border-radius:8px;background:#e1f1e9;color:#082f35;border:1px solid #b8f2da;font-size:12.5px;">
          Door shift ended safely. Re-pair with your shift PIN to resume scanning.
        </div>
        <div id="gkErrMsg" style="display:none;margin-bottom:14px;padding:12px 14px;border-radius:8px;background:#FEE2E2;color:#991B1B;border:1px solid #FCA5A5;font-size:12.5px;"></div>

        <form onsubmit="event.preventDefault();submitGateLogin();">
          <div class="field" style="margin-bottom:14px;"><label for="gkOperator">Staff Member Name *</label><input id="gkOperator" type="text" class="input" value="Maya K."></div>
          <div class="field" style="margin-bottom:14px;">
            <label for="gkGate">Assigned Door / Zone *</label>
            <select id="gkGate" class="select">
              <option value="Royal Albert Hall · Gate A">Royal Albert Hall · Gate A (Main Entrance)</option>
              <option value="Royal Albert Hall · VIP Box">Royal Albert Hall · Royal VIP Box Entrance</option>
              <option value="Sugathadasa Stadium · Pavilion">Sugathadasa Stadium · Grand Pavilion</option>
            </select>
          </div>
          <div class="field" style="margin-bottom:20px;"><label for="gkPin">6-Digit Device Pairing PIN *</label><input id="gkPin" type="text" class="input mono" value="749-208" placeholder="749-208"></div>
          <button id="gkLoginBtn" type="submit" class="btn btn-lg btn-dark" style="width:100%;">Pair &amp; Open Door Scanner &rarr;</button>
        </form>
        <div class="rx-login-sub" style="text-align:center;margin-top:16px;font-size:12px;color:#536568;">
          Box Office Admin? <a href="../02_organiser_studio/login.html" style="color:#176b65;font-weight:700;text-decoration:none;">Sign in to Organiser Studio &rarr;</a>
        </div>
      </div>
    </main>`,
    scriptExtra: `
      if (new URLSearchParams(window.location.search).get('locked') === '1') { var m = document.getElementById('gkLockMsg'); if (m) m.style.display = 'block'; }
      window.submitGateLogin = function() {
        var op = (document.getElementById('gkOperator').value || '').trim();
        var gate = document.getElementById('gkGate').value || 'Royal Albert Hall · Gate A';
        var pin = (document.getElementById('gkPin').value || '').replace(/[^0-9]/g, '');
        var err = document.getElementById('gkErrMsg');
        if (!op || pin.length < 6) { err.style.display = 'block'; err.textContent = 'Enter staff name and a valid 6-digit pairing code (e.g. 749-208).'; return; }
        err.style.display = 'none';
        if (window.RoxselStore) window.RoxselStore.loginPortal('gatekeeper', { operator: op, gate: gate });
        window.location.href = './index.html';
      };
    `,
  });

  // LIVE DUAL-CREDENTIAL SCANNER (C-1 & M-11 fixes: REFUNDED/UNPAID verdicts + offline scan alert queueing!)
  out['06_gatekeeper_app/index.html'] = renderHtmlDocument({
    title: 'Roxsel Scan · Door Check-In Scanner',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${gatekeeperHeader('scanner')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
        <div>
          <span class="badge badge-gold">Royal Albert Hall · Gate A (Main Entrance)</span>
          <h1 class="rx-h2" style="margin-top:8px;">Door Check-In Scanner</h1>
          <p class="rx-muted" style="margin-top:4px;">Validates both <strong>RXT1:</strong> QR credentials and BS ISO/IEC 15420 <strong>EAN-13</strong> linear barcodes (prefix <code class="mono">04</code> + modulo-10 check digit).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-dark" onclick="setScanMode('cloud',this)">Online Cloud</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="setScanMode('lan',this)">Venue LAN</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="setScanMode('offline',this)">Offline Snapshot</button>
        </div>
      </div>

      <div id="offlineWarn" class="card" style="display:none;background:#FEF2F2;border-color:#FECACA;margin-bottom:20px;padding:16px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <strong style="color:#991B1B;">Offline Snapshot Active — Duplicate Prevention Disclaimer</strong>
            <div class="rx-subtle" style="color:#7F1D1D;margin-top:2px;">Offline scans are queued locally and pushed to Studio → Reports as offline sync alerts for reconciliation.</div>
          </div>
          <span class="badge badge-red">Isolated Cache</span>
        </div>
      </div>

      <div class="rx-scan-grid">
        <section class="card-dark" style="padding:28px;display:flex;flex-direction:column;gap:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #285b5e;padding-bottom:14px;flex-wrap:wrap;">
            <div>
              <span class="micro" style="color:#b8f2da;">DUAL-CREDENTIAL TERMINAL</span>
              <div style="font-size:15px;font-weight:700;color:#ffffff;margin-top:4px;">All Active Event Tickets</div>
            </div>
            <span id="scanModeBadge" class="badge" style="background:#b8f2da;color:#082f35;">Preview Sync · Local State</span>
          </div>

          <div class="grid-2" style="gap:12px;">
            <div class="field">
              <label for="passSelect" style="color:#d6e4e0;">Select Ticket (QR or EAN-13)</label>
              <select id="passSelect" class="select" style="background:#0f454b;color:#ffffff;border-color:#3c706b;" onchange="document.getElementById('scanInput').value=this.value;"></select>
            </div>
            <div class="field">
              <label for="scanInput" style="color:#d6e4e0;">QR Token (RXT1:…) or 13-Digit EAN-13</label>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <input id="scanInput" type="text" class="input mono" style="background:#0f454b;color:#ffffff;border-color:#3c706b;min-width:0;flex:1;" placeholder="RXT1:... or 0400000000015">
                <button type="button" class="btn btn-mint" onclick="performScan(document.getElementById('scanInput').value,false)">Scan</button>
              </div>
            </div>
          </div>

          <div id="verdictBox" style="border-radius:14px;padding:24px;background:#0f454b;border:2px solid #3c706b;text-align:center;">
            <div id="verdictPill" class="badge" style="background:#285b5e;color:#b8f2da;margin-bottom:10px;">READY AT DOOR</div>
            <div id="verdictBig" style="font-family:var(--serif);font-size:clamp(26px,6vw,38px);line-height:1.05;color:#ffffff;letter-spacing:-0.02em;">AWAITING SCAN</div>
            <div id="verdictMeta" style="font-size:13.5px;color:#d6e4e0;margin-top:10px;">Test a QR payload (RXT1:…), valid EAN-13, unpaid BACS order, or refunded pass.</div>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-mint" onclick="scanFirstValidQr()">Scan Valid QR</button>
            <button type="button" class="btn btn-sm btn-mint" onclick="performScan('0400000000015',false)">Valid EAN-13 (0400000000015)</button>
            <button type="button" class="btn btn-sm btn-danger" onclick="performScan('0400000000014',false)">Bad Checksum (…0014)</button>
            <button type="button" class="btn btn-sm btn-danger" onclick="performScan('400000000015',false)">Wrong Length (12 digits)</button>
            <button type="button" class="btn btn-sm btn-outline" style="background:#0f454b;color:#ffffff;border-color:#3c706b;" onclick="performScan('5000000000015',false)">Bad Prefix (50…)</button>
            <button type="button" class="btn btn-sm btn-orchid" onclick="approveOverride()">Supervisor Override</button>
            <button type="button" class="btn btn-sm btn-ghost-dark" style="margin-left:auto;" onclick="resetScanner()">Reset Gate</button>
          </div>
        </section>

        <aside style="display:flex;flex-direction:column;gap:20px;">
          <div class="grid-2" style="gap:14px;">
            <div class="card"><div class="rx-muted">Checked In Here</div><div id="gateAdmitStat" class="rx-h2 tabular" style="margin-top:6px;color:#087448;">1 / 4</div></div>
            <div class="card"><div class="rx-muted">Sync Queue</div><div id="gateQueueStat" class="rx-h2 tabular" style="margin-top:6px;">0 queued</div></div>
          </div>

          <div class="card" style="padding:22px 24px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:8px;flex-wrap:wrap;">
              <h2 class="rx-h3">Active Event Tickets</h2>
              <a href="../05_organiser_mobile_app/index.html" class="rx-subtle" style="font-weight:700;color:#176b65;text-decoration:none;">Organiser App ↗</a>
            </div>
            <div class="rx-table-wrap">
              <table class="rx-table rx-compact-tbl">
                <thead><tr><th>Ticket # / EAN-13</th><th>Guest &amp; Order</th><th>Status</th><th>Test</th></tr></thead>
                <tbody id="gateRows"></tbody>
              </table>
            </div>
          </div>
        </aside>
      </div>
    </main>`,
    scriptExtra: `
      var scanMode = 'cloud';
      var lastScannedCode = '';

      function refreshGateUi() {
        var tickets = (window.RoxselStore && window.RoxselStore.getAllTickets()) || [];
        var sel = document.getElementById('passSelect');
        var firstValid = tickets.find(function(t){ return !t.admitted && !/refunded|cancelled|awaiting/i.test(t.orderStatus || ''); }) || tickets[0];
        var currentVal = document.getElementById('scanInput').value || (firstValid && firstValid.barcode) || '';
        if (!document.getElementById('scanInput').value && currentVal) document.getElementById('scanInput').value = currentVal;
        sel.innerHTML = tickets.map(function(t) {
          return '<option value="' + window.rxEsc(t.barcode) + '">EAN-13 ' + window.rxEsc(t.barcode) + ' · #' + window.rxEsc(t.ticketNumber) + ' (' + window.rxEsc(t.attendee) + ' · ' + window.rxEsc(t.orderStatus || 'Paid') + ')</option>'
            + '<option value="' + window.rxEsc(t.code) + '">QR ' + window.rxEsc(t.code.slice(0, 14)) + '… · #' + window.rxEsc(t.ticketNumber) + ' (' + window.rxEsc(t.attendee) + ')</option>';
        }).join('');
        if (currentVal) sel.value = currentVal;

        var admittedCount = tickets.filter(function(t) { return t.admitted; }).length;
        document.getElementById('gateAdmitStat').textContent = admittedCount + ' / ' + tickets.length;
        if (scanMode === 'offline' && window.RoxselStore) {
          var pendAlerts = (window.RoxselStore.getScanAlerts() || []).filter(function(a){ return !a.resolved; }).length;
          document.getElementById('gateQueueStat').textContent = pendAlerts + ' queued';
        }

        document.getElementById('gateRows').innerHTML = tickets.map(function(t) {
          var ordSt = String(t.orderStatus || '');
          var badge = t.admitted
            ? '<span class="badge badge-green">Admitted · ' + window.rxEsc(t.gateTime || 'Verified') + '</span>'
            : (/refunded|cancelled/i.test(ordSt) ? '<span class="badge badge-red">Refunded / Invalid</span>'
              : (/awaiting/i.test(ordSt) ? '<span class="badge badge-gold">Unpaid (BACS)</span>'
                : '<span class="badge badge-gold">Ready for Gate</span>'));
          return '<tr>'
            + '<td class="mono" style="font-size:11.5px;"><strong>#' + window.rxEsc(t.ticketNumber) + '</strong><div class="rx-subtle">' + window.rxEsc(t.barcode) + '</div></td>'
            + '<td><strong>' + window.rxEsc(t.attendee) + '</strong><div class="rx-subtle">Order #' + window.rxEsc(t.orderId) + ' · ' + window.rxEsc(t.label) + '</div></td>'
            + '<td>' + badge + '</td>'
            + '<td><div style="display:inline-flex;gap:4px;flex-wrap:nowrap;white-space:nowrap;"><button type="button" class="btn btn-sm btn-outline" style="padding:4px 8px;font-size:11px;" onclick="performScan(\\'' + window.rxEsc(t.barcode) + '\\',false)">EAN</button><button type="button" class="btn btn-sm btn-outline" style="padding:4px 8px;font-size:11px;" onclick="performScan(\\'' + window.rxEsc(t.code) + '\\',false)">QR</button></div></td>'
            + '</tr>';
        }).join('');
      }

      function paintVerdict(state, bigText, pillText, metaText) {
        var box = document.getElementById('verdictBox');
        var big = document.getElementById('verdictBig');
        var pill = document.getElementById('verdictPill');
        var meta = document.getElementById('verdictMeta');
        big.textContent = bigText; pill.textContent = pillText; meta.textContent = metaText;
        if (state === 'ok') {
          box.style.background = '#064E3B'; box.style.borderColor = '#10B981';
          pill.style.background = '#b8f2da'; pill.style.color = '#082f35'; big.style.color = '#b8f2da';
        } else if (state === 'warn') {
          box.style.background = '#78350F'; box.style.borderColor = '#F59E0B';
          pill.style.background = '#FEF3C7'; pill.style.color = '#92400E'; big.style.color = '#FDE68A';
        } else if (state === 'err') {
          box.style.background = '#7F1D1D'; box.style.borderColor = '#F87171';
          pill.style.background = '#FEE2E2'; pill.style.color = '#991B1B'; big.style.color = '#FCA5A5';
        } else {
          box.style.background = '#0f454b'; box.style.borderColor = '#3c706b';
          pill.style.background = '#285b5e'; pill.style.color = '#b8f2da'; big.style.color = '#ffffff';
        }
      }

      window.setScanMode = function(mode, btn) {
        scanMode = mode;
        btn.parentNode.querySelectorAll('button').forEach(function(b) { b.className = 'btn btn-sm btn-outline'; });
        btn.className = 'btn btn-sm btn-dark';
        var bdg = document.getElementById('scanModeBadge'), warn = document.getElementById('offlineWarn'), q = document.getElementById('gateQueueStat');
        if (mode === 'cloud') {
          bdg.textContent = 'Preview Sync · Local State'; bdg.style.background = '#b8f2da'; bdg.style.color = '#082f35';
          warn.style.display = 'none'; q.textContent = '0 queued';
        } else if (mode === 'lan') {
          bdg.textContent = 'Venue LAN · Mesh Simulation'; bdg.style.background = '#e6e3f5'; bdg.style.color = '#082f35';
          warn.style.display = 'none'; q.textContent = 'LAN Mesh Ready';
        } else {
          bdg.textContent = 'Offline Snapshot'; bdg.style.background = '#FEE2E2'; bdg.style.color = '#991B1B';
          warn.style.display = 'block';
          var pendAlerts = (window.RoxselStore && window.RoxselStore.getScanAlerts) ? window.RoxselStore.getScanAlerts().filter(function(a){ return !a.resolved; }).length : 0;
          q.textContent = pendAlerts + ' queued';
        }
      };

      window.performScan = function(code, isOverride) {
        var clean = String(code || '').trim();
        lastScannedCode = clean;
        document.getElementById('scanInput').value = clean;
        if (!window.RoxselStore) return;
        var res = window.RoxselStore.scanPass(clean, isOverride, 'Supervisor verified photo ID');
        if (res.ok) {
          if (scanMode === 'offline' && window.RoxselStore.addScanAlert) {
            window.RoxselStore.addScanAlert(res.ticket.ticketNumber, res.ticket.barcode, 'Offline Handheld Queue', 'Offline admission queued for reconciliation');
          }
          paintVerdict('ok', res.verdict, (res.via || 'QR') + ' · Ticket #' + res.ticket.ticketNumber,
            res.ticket.attendee + ' · Order #' + res.order.id + ' · ' + res.order.eventName + ' (' + res.ticket.gateTime + ')' + (scanMode === 'offline' ? ' [Queued Offline]' : ''));
          window.rxToast(res.verdict + ' via ' + (res.via || 'QR') + ': ' + res.ticket.attendee, 'success');
        } else if (res.verdict === 'UNPAID (BACS)') {
          paintVerdict('warn', 'UNPAID (BACS)', 'Payment Pending', res.reason);
          window.rxToast('Blocked: ' + res.reason, 'error');
        } else if (res.verdict === 'REFUNDED / CANCELLED') {
          paintVerdict('err', 'REFUNDED / CANCELLED', 'Invalidated Ticket', res.reason);
          window.rxToast('Rejected: ' + res.reason, 'error');
        } else if (res.verdict === 'ALREADY USED') {
          paintVerdict('err', 'ALREADY USED', 'Duplicate Scan Blocked',
            'Ticket #' + res.ticket.ticketNumber + ' (' + res.ticket.attendee + ') first admitted at ' + (res.ticket.gateTime || '19:02:14') + '. Use Supervisor Override if verified.');
          window.rxToast('Rejected: pass already scanned at gate.', 'error');
        } else {
          paintVerdict('err', 'INVALID PASS', 'Validation Rejected',
            (res.reason || 'Code not recognised for this event.') + ' [' + clean.slice(0, 28) + ']');
          window.rxToast('Rejected: ' + (res.reason || 'invalid credential'), 'error');
        }
        refreshGateUi();
      };

      window.scanFirstValidQr = function() {
        var tickets = window.RoxselStore ? window.RoxselStore.getAllTickets() : [];
        var valid = tickets.find(function(t) { return !t.admitted && !/refunded|cancelled|awaiting/i.test(t.orderStatus || ''); }) || tickets[0];
        if (valid) window.performScan(valid.code, false);
      };

      window.approveOverride = function() {
        var target = document.getElementById('scanInput').value || lastScannedCode;
        if (!target) { window.rxToast('Select or enter a ticket credential first.', 'danger'); return; }
        window.performScan(target, true);
      };

      window.resetScanner = function() {
        if (window.RoxselStore) window.RoxselStore.resetGateScans();
        document.getElementById('scanInput').value = '';
        paintVerdict('idle', 'AWAITING SCAN', 'READY AT DOOR', 'Gate reset complete. Valid RXT1 QR and EAN-13 credentials ready.');
        refreshGateUi();
        window.rxToast('Door gate state reset.', 'info');
      };

      refreshGateUi();
    `,
  });

  // DEVICES & LAN (M-4 persisted devices via RoxselStore!)
  out['06_gatekeeper_app/devices.html'] = renderHtmlDocument({
    title: 'Roxsel Scan · Devices & Venue LAN',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${gatekeeperHeader('devices')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
        <div>
          <h1 class="rx-h2">Registered Devices &amp; Venue Gateways</h1>
          <p class="rx-muted" style="margin-top:4px;">Manage enrolled handheld scanners, offline ticket snapshots, and local LAN relays.</p>
        </div>
        <button type="button" class="btn btn-mint" onclick="document.getElementById('pairDrawer').classList.add('is-open')">+ Pair New Handheld</button>
      </div>

      <div class="grid-3" style="margin-bottom:24px;">
        <div class="card"><div class="rx-muted">Active Scanners</div><div id="devCount" class="rx-h2 tabular" style="margin-top:6px;">0 / 12</div><div class="rx-subtle" style="margin-top:4px;">Enrolled across gates</div></div>
        <div class="card"><div class="rx-muted">Offline Auto-Purge</div><div class="rx-h2" style="margin-top:6px;">24 Hours</div><div class="rx-subtle" style="margin-top:4px;">Encrypted snapshot target</div></div>
        <div class="card-dark"><div style="color:#d6e4e0;font-size:13px;">Venue LAN Relay</div><div class="rx-h2" style="color:#b8f2da;margin-top:6px;">Preview Ready</div><div style="font-size:12px;color:#d6e4e0;margin-top:4px;">Local venue mesh architecture</div></div>
      </div>

      <div class="rx-table-wrap">
        <table class="rx-table">
          <thead><tr><th>ID</th><th>Handheld Name</th><th>Admission Zone</th><th>Battery</th><th>Status</th><th>Action</th></tr></thead>
          <tbody id="deviceRows"></tbody>
        </table>
      </div>
    </main>

    <div id="pairDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="pairTitle">
      <div class="rx-drawer">
        <div class="rx-drawer-hdr"><h2 id="pairTitle" class="rx-h3">Pair Door Handheld</h2><button type="button" class="btn btn-sm btn-outline" onclick="this.closest('.rx-drawer-backdrop').classList.remove('is-open')">Close</button></div>
        <div class="rx-drawer-body">
          <div class="card-warm" style="padding:18px;text-align:center;">
            <div class="rx-subtle">Enter this 6-digit pairing code in Roxsel Scan</div>
            <div class="mono rx-pair-code" style="font-size:30px;font-weight:800;letter-spacing:4px;color:#082f35;margin-top:6px;">749-208</div>
          </div>
          <div class="field"><label for="newDevName">Handheld Label</label><input id="newDevName" type="text" class="input" placeholder="e.g. Balcony East iPhone 15"></div>
          <div class="field"><label for="newDevZone">Assigned Zone</label><select id="newDevZone" class="select"><option>Doors 1–4 · Arena</option><option>Royal VIP Box Entrance</option><option>East Circle Doors</option></select></div>
        </div>
        <div class="rx-drawer-ftr">
          <button type="button" class="btn btn-outline" onclick="this.closest('.rx-drawer-backdrop').classList.remove('is-open')">Cancel</button>
          <button type="button" class="btn btn-dark" onclick="addDevice()">Enrol Handheld</button>
        </div>
      </div>
    </div>`,
    scriptExtra: `
      function drawDevices() {
        var devices = (window.RoxselStore && window.RoxselStore.getDevices && window.RoxselStore.getDevices()) || [];
        document.getElementById('devCount').textContent = devices.length + ' / 12';
        document.getElementById('deviceRows').innerHTML = devices.map(function(d) {
          return '<tr><td class="mono">' + window.rxEsc(d.id) + '</td>'
            + '<td><strong>' + window.rxEsc(d.name) + '</strong></td>'
            + '<td>' + window.rxEsc(d.zone) + '</td>'
            + '<td class="tabular">' + window.rxEsc(d.battery || '94%') + '</td>'
            + '<td><span class="badge ' + (d.status === 'Online' ? 'badge-green' : 'badge-gold') + '">' + window.rxEsc(d.status || 'Online') + '</span></td>'
            + '<td><button type="button" class="btn btn-sm btn-danger" onclick="unpairDevice(\\'' + window.rxEsc(d.id) + '\\')">Unpair</button></td></tr>';
        }).join('') || '<tr><td colspan="6" class="rx-muted">No handheld scanners enrolled.</td></tr>';
      }
      window.unpairDevice = function(id) {
        if (window.RoxselStore && window.RoxselStore.removeDevice) window.RoxselStore.removeDevice(id);
        drawDevices();
        window.rxToast('Unpaired device ' + id, 'info');
      };
      window.addDevice = function() {
        var nm = (document.getElementById('newDevName').value || '').trim() || 'Door Scanner';
        var z = document.getElementById('newDevZone').value;
        if (window.RoxselStore && window.RoxselStore.addDevice) window.RoxselStore.addDevice(nm, z);
        document.getElementById('newDevName').value = '';
        document.getElementById('pairDrawer').classList.remove('is-open');
        drawDevices();
        window.rxToast('New scanner handheld paired & saved.', 'success');
      };
      drawDevices();
    `,
  });

  // =========================================================================
  // APP 04 · ROXSEL ADMIN (PLATFORM GOVERNANCE)
  // =========================================================================

  out['03_super_admin/login.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Platform Staff Sign In',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    <main id="mainContent" tabindex="-1" style="min-height:100vh;background:linear-gradient(155deg,#082f35 0%,#0b2530 62%,#082f35 100%);display:flex;flex-direction:column;justify-content:center;align-items:center;padding:34px 20px;">
      <div class="card" style="max-width:480px;width:100%;padding:36px;box-shadow:0 24px 52px rgba(0,0,0,0.34);border-color:#285b5e;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;gap:8px;flex-wrap:wrap;">
          <span class="sig-brand-pill">${roxselWordmarkImg(true, 28)}</span>
          <span class="badge" style="background:#e6e3f5;color:#082f35;">Platform Governance</span>
        </div>
        <h1 class="rx-h2">Roxsel Admin Sign In</h1>
        <p class="rx-muted" style="margin:6px 0 18px;">Restricted internal console for Roxsel compliance &amp; operations staff. Hardware passkey + audit reason required.</p>

        <div id="saLockMsg" style="display:none;margin-bottom:14px;padding:12px 14px;border-radius:8px;background:#e6e3f5;color:#082f35;border:1px solid #d0cbe7;font-size:12.5px;">
          Admin console locked cleanly. Authenticate with your staff domain &amp; passkey to resume.
        </div>
        <div id="saErrMsg" style="display:none;margin-bottom:14px;padding:12px 14px;border-radius:8px;background:#FEE2E2;color:#991B1B;border:1px solid #FCA5A5;font-size:12.5px;"></div>

        <form onsubmit="event.preventDefault();submitSuperAdminLogin();">
          <div class="field" style="margin-bottom:14px;"><label for="saEmail">Roxsel Staff Email (@roxsel.co.uk) *</label><input id="saEmail" type="email" class="input mono" value="admin@roxsel.co.uk" placeholder="staff@roxsel.co.uk"></div>
          <div class="grid-2" style="gap:12px;margin-bottom:14px;">
            <div class="field"><label for="saPasskey">Hardware Security Key</label><select id="saPasskey" class="select"><option value="Hardware Passkey">YubiKey 5C (FIDO2)</option><option value="TouchID Enclave">MacBook TouchID</option></select></div>
            <div class="field"><label for="saMfaCode">Authenticator 6-Digit Code *</label><input id="saMfaCode" type="text" class="input mono" value="482910" placeholder="6 digits"></div>
          </div>
          <div class="field" style="margin-bottom:20px;">
            <label for="saPurpose">Audit Session Purpose *</label>
            <select id="saPurpose" class="select">
              <option value="Charity Rate Review">Charity Fee Exemption &amp; Rate Review</option>
              <option value="Journey Readiness Review">Organiser Journey Readiness Review</option>
              <option value="Pricing Configuration">Platform Pricing Configuration</option>
              <option value="Security & Audit Review">Platform Security &amp; Audit Trail Review</option>
              <option value="Privacy & DSAR Governance">Global Privacy Notice &amp; DSAR Fulfilment</option>
            </select>
          </div>
          <button id="saLoginBtn" type="submit" class="btn btn-lg btn-dark" style="width:100%;">Verify Passkey &amp; Open Admin Console &rarr;</button>
        </form>
        <div class="rx-login-sub" style="margin-top:16px;padding-top:14px;border-top:1px solid #dce4df;font-size:11.5px;color:#536568;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <span>Every admin session is written to Audit Logs.</span>
          <span>Unauthorised emails blocked</span>
        </div>
      </div>
    </main>`,
    scriptExtra: `
      if (new URLSearchParams(window.location.search).get('locked') === '1') { var m = document.getElementById('saLockMsg'); if (m) m.style.display = 'block'; }
      window.submitSuperAdminLogin = function() {
        var em = (document.getElementById('saEmail').value || '').trim().toLowerCase();
        var mfa = (document.getElementById('saMfaCode').value || '').replace(/[^0-9]/g, '');
        var method = document.getElementById('saPasskey').value || 'Hardware Passkey';
        var purpose = document.getElementById('saPurpose').value || 'Charity Rate Review';
        var err = document.getElementById('saErrMsg');
        if (!em || !/@roxsel\\.co\\.uk$/i.test(em)) { err.style.display = 'block'; err.textContent = 'Access denied: internal console requires a verified @roxsel.co.uk staff address.'; return; }
        if (mfa.length < 6) { err.style.display = 'block'; err.textContent = 'Enter your 6-digit hardware authenticator code.'; return; }
        err.style.display = 'none';
        if (window.RoxselStore) window.RoxselStore.loginPortal('admin', { email: em, method: method, purpose: purpose });
        window.location.href = './index.html';
      };
    `,
  });

  // ADMIN CHARITY & POLICIES (All 9 themes + persisted workforce role preview!)
  out['03_super_admin/index.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Charity & Policies',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('charity')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
        <div>
          <span class="badge badge-blue">Platform Staff · Passkey Authenticated (Preview)</span>
          <h1 class="rx-h2" style="margin-top:8px;">Charity Approvals &amp; Global Fee Policies</h1>
          <p class="rx-muted" style="margin-top:4px;">Approve charity rate exemptions, review organiser readiness, and manage UK-draft-v5 flat event pricing.</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <label for="saRolePreview" class="rx-subtle" style="font-weight:700;">Workforce role preview:</label>
          <select id="saRolePreview" class="select" style="width:auto;height:36px;" onchange="onSaRoleChange(this.value)">
            <option>Platform Admin</option>
            <option>Organisation Support</option>
            <option>Finance Officer</option>
            <option>Pricing Approver</option>
            <option>Trust &amp; Safety Reviewer</option>
            <option>Read-only Auditor</option>
          </select>
          <a href="./pricing.html" class="btn btn-sm btn-mint">Edit Pricing &amp; Fees &rarr;</a>
        </div>
      </div>

      <div id="saRoleNote" class="rx-sandbox-notice" style="margin-bottom:20px;padding:11px 16px;border-radius:9px;background:#f7f8f4;border:1px solid #dce4df;font-size:12.5px;color:#536568;">
        <strong>Active preview role: Platform Admin.</strong> Changes to pricing or charity status sync immediately across Public Website, Checkout, Organiser Studio, and Audit Logs. Real RBAC runs server-side in production.
      </div>

      <div class="grid-4" style="margin-bottom:24px;">
        <div class="card"><div class="rx-muted">Free Ticket Rate</div><div class="rx-h2 tabular" style="margin-top:6px;color:#087448;">£0.00</div><div class="rx-subtle" style="margin-top:4px;">Always free worldwide</div></div>
        <div class="card"><div class="rx-muted">Flat GA / Seated Fee</div><div class="rx-h2 tabular" style="margin-top:6px;"><span data-rx-fee-payg>£0.50</span> <span class="rx-subtle">/ <span data-rx-fee-seat>£1.00</span></span></div><div class="rx-subtle" style="margin-top:4px;">Zero prepaid credits required</div></div>
        <div class="card"><div class="rx-muted">Charity Reduction</div><div id="kpiCharityRate" class="rx-h2 tabular" style="margin-top:6px;color:#176b65;">-30%</div><div class="rx-subtle" style="margin-top:4px;">Instant checkout sync</div></div>
        <div class="card-dark"><div style="color:#d6e4e0;font-size:13px;">Active Charities</div><div class="rx-h2 tabular" style="color:#b8f2da;margin-top:6px;">184</div><div style="font-size:12px;color:#d6e4e0;margin-top:4px;">Illustrative sandbox figure</div></div>
      </div>

      <div class="card" style="padding:22px 26px;margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <span class="badge badge-gold">Platform Branding &amp; Theme</span>
            <h2 class="rx-h3" style="margin-top:8px;">Global Storefront &amp; Studio Theme</h2>
            <p class="rx-muted" style="margin-top:4px;">Choose any of the 9 colour palettes across all portals.</p>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="adminThemeSelect" aria-label="Platform theme" class="select" style="width:auto;max-width:100%;">
              <option value="petrol">Petrol Green (Default Signature)</option>
              <option value="orange">Brand Orange</option>
              <option value="indigo">Indigo</option>
              <option value="plum">Royal Plum</option>
              <option value="crimson">Crimson</option>
              <option value="ocean">Oceanic</option>
              <option value="gold">Champagne</option>
              <option value="ignite">Ignite Orange</option>
              <option value="imperial">Signature Imperial</option>
            </select>
            <button type="button" class="btn btn-dark" onclick="applyAdminTheme()">Apply Platform Theme</button>
          </div>
        </div>
      </div>

      <div class="card" style="padding:26px;margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:16px;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
              <h2 class="rx-h3">Smoke Arts Charitable Trust</h2>
              <span id="charityStatusBadge" class="badge badge-green">Approved · -30% Fee Active</span>
            </div>
            <p class="rx-muted">Registered Charity No. 1184290 (England &amp; Wales) · UK Gift Aid Verified</p>
            <div class="rx-subtle" style="margin-top:8px;">Updates made here reflect immediately across <strong>Pricing</strong>, buyer <strong>Checkout</strong>, <strong>Organiser Billing</strong>, and the append-only <strong>Audit Log</strong>.</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button id="btnApproveCharity" type="button" class="btn btn-success" onclick="updateCharityStatus(true)">Approve Discount</button>
            <button id="btnRevokeCharity" type="button" class="btn btn-danger" onclick="updateCharityStatus(false)">Revoke Discount</button>
          </div>
        </div>
      </div>

      <div class="rx-table-wrap">
        <table class="rx-table">
          <thead><tr><th>Organisation</th><th>Jurisdiction</th><th>Registration ID</th><th>Requested Rate</th><th>Review Status</th><th>Journey</th></tr></thead>
          <tbody>
            <tr><td><strong>Smoke Arts Charitable Trust</strong></td><td>United Kingdom</td><td class="mono">1184290</td><td>30% Fee Discount</td><td id="tableSmokeStatus"><span class="badge badge-green">Approved</span></td><td><a href="./journey-review.html" class="btn btn-sm btn-outline">Inspect ↗</a></td></tr>
            <tr><td><strong>Hope Horizon Foundation</strong></td><td>Sri Lanka</td><td class="mono">L-99412</td><td>30% Fee Discount</td><td><span class="badge badge-green">Approved</span></td><td><span class="rx-subtle">Sample</span></td></tr>
            <tr><td><strong>Camden Youth Orchestra</strong></td><td>United Kingdom</td><td class="mono">1204118</td><td>25% Fee Discount</td><td><span class="badge badge-gold">Document Check</span></td><td><span class="rx-subtle">Sample</span></td></tr>
          </tbody>
        </table>
      </div>
    </main>`,
    scriptExtra: `
      window.onSaRoleChange = function(role) {
        try { sessionStorage.setItem('roxsel_sa_preview_role', role); } catch (e) {}
        var readOnly = role === 'Read-only Auditor';
        document.getElementById('saRoleNote').innerHTML = '<strong>Active preview role: ' + window.rxEsc(role) + '.</strong> '
          + (readOnly ? 'Write buttons disabled in preview to reflect auditor scope.' : 'Illustrative workforce scoping; real RBAC is enforced server-side.');
        document.getElementById('btnApproveCharity').disabled = readOnly;
        document.getElementById('btnRevokeCharity').disabled = readOnly;
      };
      try {
        var savedRole = sessionStorage.getItem('roxsel_sa_preview_role');
        if (savedRole) {
          document.getElementById('saRolePreview').value = savedRole;
          window.onSaRoleChange(savedRole);
        }
        var curThemeSel = document.getElementById('adminThemeSelect');
        var savedTheme = localStorage.getItem('roxsel_site_theme');
        if (curThemeSel && savedTheme && Array.prototype.some.call(curThemeSel.options, function(o){ return o.value === savedTheme; })) curThemeSel.value = savedTheme;
      } catch (e) {}
      window.applyAdminTheme = function() {
        var sel = document.getElementById('adminThemeSelect');
        var val = sel ? sel.value : 'petrol';
        var label = sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : val;
        if (window.rxSetSiteTheme) window.rxSetSiteTheme(val);
        if (window.RoxselStore && window.RoxselStore.logActivity) window.RoxselStore.logActivity('Roxsel Admin', 'Platform theme updated to ' + label, 'Applied');
        window.rxToast('Platform theme applied: ' + label, 'success');
      };
      function syncCharityUi() {
        var on = window.RoxselStore ? !!window.RoxselStore.getState().charityApproved : true;
        var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig()) || { paygTicketFee: 0.45, charityDiscountPct: 30 };
        var charNet = (Number(pc.paygTicketFee) * (1 - Number(pc.charityDiscountPct) / 100)).toFixed(2);
        var bdg = document.getElementById('charityStatusBadge'), tbl = document.getElementById('tableSmokeStatus'), rate = document.getElementById('kpiCharityRate');
        if (on) {
          bdg.className = 'badge badge-green'; bdg.textContent = 'Approved · -' + pc.charityDiscountPct + '% Fee Active';
          tbl.innerHTML = '<span class="badge badge-green">Approved</span>';
          rate.textContent = '-' + pc.charityDiscountPct + '% (£' + charNet + ' net)';
        } else {
          bdg.className = 'badge badge-red'; bdg.textContent = 'Revoked · Standard Fee (£' + Number(pc.paygTicketFee).toFixed(2) + ')';
          tbl.innerHTML = '<span class="badge badge-red">Revoked</span>';
          rate.textContent = '0% (Standard)';
        }
      }
      window.updateCharityStatus = function(approved) {
        if (window.RoxselStore) window.RoxselStore.setCharityApproved(approved, 'Smoke Arts');
        syncCharityUi();
        window.rxToast(approved ? 'Charity discount approved & synced.' : 'Charity discount revoked & logged.', approved ? 'success' : 'error');
      };
      if (window.rxSyncPricingCopy) window.rxSyncPricingCopy();
      syncCharityUi();
    `,
  });

  // ADMIN READ-ONLY JOURNEY READINESS REVIEW
  out['03_super_admin/journey-review.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Organiser Journey Review',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('journey')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:22px;">
        <div>
          <span class="badge badge-blue">Read-Only Compliance Review</span>
          <h1 class="rx-h2" style="margin-top:8px;">Organiser Journey Readiness Review</h1>
          <p class="rx-muted" style="margin-top:4px;">Inspect any organiser account’s 7-step setup completion, activity gating matrix, and append-only audit trail.</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <select id="jrAdminAcct" aria-label="Select organiser account" class="select" style="width:auto;" onchange="renderAdminJourney()"></select>
          <button type="button" class="btn btn-sm btn-outline" onclick="exportAdminJourneyCsv()">Export CSV</button>
        </div>
      </div>

      <div class="card rx-journey-summary">
        <div>
          <span class="micro jade">READINESS SUMMARY</span>
          <h2 id="adjHead" class="rx-h2" style="margin-top:4px;">7 of 7 Complete</h2>
          <p id="adjSub" class="rx-muted" style="margin:4px 0 0;">Read-only view — edits occur in Organiser Studio → Journey.</p>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px;">
            <span>Completion</span><span id="adjPct" class="tabular">100%</span>
          </div>
          <progress id="adjBar" class="rx-journey-progress" max="7" value="7" aria-label="Account readiness progress"></progress>
        </div>
        <div class="rx-sandbox-notice" style="padding:12px 14px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;font-size:12px;color:#536568;">
          <strong>Support scope:</strong> Staff review is read-only and never reveals unmasked card or bank details.
        </div>
      </div>

      <div class="grid-2" style="align-items:start;margin-bottom:22px;">
        <section class="card"><h2 class="rx-h3" style="margin:0 0 14px;">7-Step Checklist</h2><div id="adjSteps"></div></section>
        <section class="card">
          <h2 class="rx-h3" style="margin:0 0 12px;">Activity Readiness Matrix</h2>
          <div class="rx-table-wrap"><table class="rx-table"><thead><tr><th>Activity</th><th>Missing / Requirement</th><th>Status</th></tr></thead><tbody id="adjMatrix"></tbody></table></div>
        </section>
      </div>

      <section class="card">
        <h2 class="rx-h3" style="margin:0 0 12px;">Append-Only Activity History</h2>
        <div class="rx-table-wrap"><table class="rx-table"><thead><tr><th>Timestamp</th><th>Step</th><th>Transition</th><th>Evidence Note</th><th>Actor</th></tr></thead><tbody id="adjHistory"></tbody></table></div>
      </section>
    </main>`,
    scriptExtra: `
      function populateAccounts() {
        var accts = (window.RoxselStore && window.RoxselStore.getJourneyAccounts()) || ['ops@smokearts.org'];
        document.getElementById('jrAdminAcct').innerHTML = accts.map(function(a){ return '<option value="' + window.rxEsc(a) + '">' + window.rxEsc(a) + '</option>'; }).join('');
      }
      window.renderAdminJourney = function() {
        var em = document.getElementById('jrAdminAcct').value || 'ops@smokearts.org';
        var defs = window.RoxselStore.getJourneyStepDefs();
        var j = window.RoxselStore.getJourneyState(em);
        var done = defs.filter(function(d){ return j.steps[d[0]] && j.steps[d[0]].status === 'Complete'; }).length;
        document.getElementById('adjHead').textContent = done + ' of ' + defs.length + ' Complete';
        document.getElementById('adjPct').textContent = Math.round((done / Math.max(1, defs.length)) * 100) + '%';
        document.getElementById('adjBar').max = defs.length; document.getElementById('adjBar').value = done;

        document.getElementById('adjSteps').innerHTML = defs.map(function(d, idx) {
          var rec = j.steps[d[0]] || { status: 'Not started', at: '', detail: '' };
          var ok = rec.status === 'Complete';
          var cls = ok ? 'is-done' : (rec.status === 'Needs review' ? 'is-warn' : 'is-blocked');
          return '<div class="rx-journey-step">'
            + '<div style="display:flex;gap:10px;align-items:flex-start;"><span class="rx-journey-num' + (ok ? ' is-done' : '') + '">' + (ok ? '✓' : (idx + 1)) + '</span>'
            + '<div><strong>' + window.rxEsc(d[1]) + '</strong><small>' + window.rxEsc(rec.detail || 'No evidence recorded.') + (rec.at ? (' · ' + window.rxFormatDateUk(rec.at)) : '') + '</small></div></div>'
            + '<span class="rx-journey-badge-pill ' + cls + '">' + window.rxEsc(rec.status) + '</span></div>';
        }).join('');

        var rows = [
          ['Save Incomplete Draft', 'None required', []],
          ['Publish Free Event (£0)', 'Org, Contact, Verification, Settings', window.RoxselStore.getMissingForAction('free', em)],
          ['Publish Paid Event', 'All 7 Readiness Steps', window.RoxselStore.getMissingForAction('paid', em)],
          ['Receive Bank Payouts', 'Verification, Gateway & Bank', window.RoxselStore.getMissingForAction('payout', em)]
        ];
        document.getElementById('adjMatrix').innerHTML = rows.map(function(r) {
          var ok = r[2].length === 0;
          return '<tr><td><strong>' + window.rxEsc(r[0]) + '</strong></td><td class="rx-subtle">' + window.rxEsc(ok ? r[1] : ('Missing: ' + r[2].join(', '))) + '</td><td><span class="rx-journey-badge-pill ' + (ok ? 'is-done' : 'is-warn') + '">' + (ok ? 'Ready' : 'Action needed') + '</span></td></tr>';
        }).join('');

        document.getElementById('adjHistory').innerHTML = (j.history || []).map(function(h) {
          return '<tr><td class="tabular rx-subtle">' + window.rxEsc(window.rxFormatDateUk(h.at)) + '</td><td class="mono">' + window.rxEsc(h.id) + '</td><td>' + window.rxEsc(h.from) + ' → <strong>' + window.rxEsc(h.to) + '</strong></td><td>' + window.rxEsc(h.detail) + '</td><td class="rx-subtle">' + window.rxEsc(h.actor) + '</td></tr>';
        }).join('') || '<tr><td colspan="5" class="rx-muted">No history entries for this account.</td></tr>';
      };
      window.exportAdminJourneyCsv = function() {
        var em = document.getElementById('jrAdminAcct').value || 'ops@smokearts.org';
        var j = window.RoxselStore.getJourneyState(em);
        var outRows = [['Account', 'Timestamp', 'Step', 'From', 'To', 'Detail', 'Actor']];
        (j.history || []).forEach(function(h) { outRows.push([em, h.at, h.id, h.from, h.to, h.detail, h.actor]); });
        window.rxDownloadCsv('roxsel-journey-review.csv', outRows);
        window.rxToast('Exported roxsel-journey-review.csv.', 'success');
      };
      populateAccounts();
      renderAdminJourney();
    `,
  });

  // ADMIN LIVE PRICING & FEE CONFIGURATOR (28 Dec UK-draft-v5-combined-processing: Flat Event-Type Pricing!)
  out['03_super_admin/pricing.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Pricing & Fees Configurator',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('pricing')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:22px;">
        <div>
          <span class="badge badge-gold">Single Source of Truth · UK-draft-v5 (28 Dec 2026)</span>
          <h1 class="rx-h2" style="margin-top:8px;">Global Pricing &amp; Flat Fee Configurator</h1>
          <p class="rx-muted" style="margin-top:4px;">Prepaid credit wallets retired. Save flat GA, Reserved Seat, Custom Design &amp; Combined Processing rates here to sync across Public Calculator, Checkout &amp; Organiser Settings.</p>
        </div>
        <a href="../01_public_web/pricing.html" target="_blank" class="btn btn-sm btn-outline">Preview Public Calculator ↗</a>
      </div>

      <div class="grid-2" style="align-items:start;">
        <form class="card" onsubmit="event.preventDefault();saveAdminPricing();" style="display:flex;flex-direction:column;gap:14px;">
          <div class="grid-2">
            <div class="field"><label for="pcVer">Config Version</label><input id="pcVer" class="input mono" value="UK-draft-v5-combined-processing"></div>
            <div class="field"><label for="pcFree">Free Event Fee (£)</label><input id="pcFree" type="number" step="0.01" min="0" class="input tabular" value="0.00" readonly></div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="pcGa">Paid GA Ticket Fee (£)</label><input id="pcGa" type="number" step="0.01" min="0" class="input tabular" value="0.50" oninput="previewAdminPricing()"></div>
            <div class="field"><label for="pcSeat">Reserved Seat Ticket Fee (£)</label><input id="pcSeat" type="number" step="0.01" min="0" class="input tabular" value="1.00" oninput="previewAdminPricing()"></div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="pcDesign">Own Ticket Design Fee (£)</label><input id="pcDesign" type="number" step="0.01" min="0" class="input tabular" value="0.10" oninput="previewAdminPricing()"></div>
            <div class="field"><label for="pcPrinted">Printed / Cash Ticket Fee (£)</label><input id="pcPrinted" type="number" step="0.01" min="0" class="input tabular" value="0.10" oninput="previewAdminPricing()"></div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="pcProcBps">Roxsel Processing (% in bps)</label><input id="pcProcBps" type="number" min="0" max="1000" class="input tabular" value="200" oninput="previewAdminPricing()"></div>
            <div class="field"><label for="pcProcFix">Roxsel Processing Fixed (pence/order)</label><input id="pcProcFix" type="number" min="0" max="500" class="input tabular" value="20" oninput="previewAdminPricing()"></div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="pcProThr">Event Pro Threshold (tickets/yr)</label><input id="pcProThr" type="number" min="100" step="100" class="input tabular" value="3000" oninput="previewAdminPricing()"></div>
            <div class="field"><label for="pcChar">Charity Discount (% · up to 100%)</label><input id="pcChar" type="number" min="0" max="100" class="input tabular" value="30" oninput="previewAdminPricing()"></div>
          </div>
          <div class="grid-2">
            <div class="field"><label for="pcDom">Custom Domain Fee (£)</label><input id="pcDom" type="number" step="0.01" min="0" class="input tabular" value="0.00"></div>
            <div class="field"><label for="pcVat">VAT Rate (%)</label><input id="pcVat" type="number" min="0" max="30" class="input tabular" value="20" oninput="previewAdminPricing()"></div>
          </div>
          <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--line);">
            <button type="button" class="btn btn-outline" onclick="resetAdminPricing()">Restore UK-draft-v5 Defaults</button>
            <button type="submit" class="btn btn-mint">Save &amp; Publish Across Site</button>
          </div>
        </form>

        <section class="card-dark" style="padding:26px;display:flex;flex-direction:column;gap:14px;">
          <span class="micro" style="color:var(--mint);">LIVE EFFECTIVE SUMMARY</span>
          <h2 class="rx-h3" style="color:#ffffff;margin:0;">UK-draft-v5 Flat Event-Type Rates</h2>
          <div style="display:flex;flex-direction:column;gap:10px;font-size:13.5px;color:#d6e4e0;">
            <div style="display:flex;justify-content:space-between;"><span>Free Admission</span><strong class="tabular" style="color:#b8f2da;">£0.00</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>General Admission (GA)</span><strong id="pvGa" class="tabular" style="color:#ffffff;">£0.50</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Reserved Seating</span><strong id="pvSeat" class="tabular" style="color:#ffffff;">£1.00</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Verified Charity GA Net</span><strong id="pvCharGa" class="tabular" style="color:#b8f2da;">£0.35</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Verified Charity Seat Net</span><strong id="pvCharSeat" class="tabular" style="color:#b8f2da;">£0.70</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Own Ticket Design / Printed</span><strong id="pvDesign" class="tabular" style="color:#ffffff;">£0.10 / £0.10</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Roxsel Combined Processing</span><strong id="pvProc" class="tabular" style="color:#ffffff;">2.00% + £0.20</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>Event Pro Agreement Threshold</span><strong id="pvProThr" class="tabular" style="color:#ffffff;">3,000 / year</strong></div>
          </div>
          <div style="margin-top:8px;padding-top:12px;border-top:1px solid #285b5e;font-size:12px;color:#c1d6ce;">
            Last effective date: <strong id="pvDate" style="color:#ffffff;">2026-12-28</strong> · Production requires independent maker/checker approval (C12).
          </div>
        </section>
      </div>
    </main>`,
    scriptExtra: `
      function readNum(id, fallback) {
        var n = parseFloat(document.getElementById(id).value);
        return (isFinite(n) && n >= 0) ? n : fallback;
      }
      function loadAdminPricing() {
        var pc = window.RoxselStore.getPricingConfig();
        document.getElementById('pcVer').value = pc.version || 'UK-draft-v5-combined-processing';
        document.getElementById('pcFree').value = Number(pc.freeFee || 0).toFixed(2);
        document.getElementById('pcGa').value = Number(pc.paygTicketFee != null ? pc.paygTicketFee : 0.50).toFixed(2);
        document.getElementById('pcSeat').value = Number(pc.paygSeatFee != null ? pc.paygSeatFee : 1.00).toFixed(2);
        document.getElementById('pcDesign').value = Number(pc.customDesignFee != null ? pc.customDesignFee : 0.10).toFixed(2);
        document.getElementById('pcPrinted').value = Number(pc.printedFee != null ? pc.printedFee : 0.10).toFixed(2);
        document.getElementById('pcProcBps').value = Number(pc.roxselProcessingBps != null ? pc.roxselProcessingBps : 200);
        document.getElementById('pcProcFix').value = Number(pc.roxselProcessingFixed != null ? pc.roxselProcessingFixed : 20);
        document.getElementById('pcProThr').value = Number(pc.eventProAnnualThreshold || 3000);
        document.getElementById('pcChar').value = Number(pc.charityDiscountPct != null ? pc.charityDiscountPct : 30);
        document.getElementById('pcDom').value = Number(pc.domainFee || 0).toFixed(2);
        document.getElementById('pcVat').value = Number(pc.vatPct || 20);
        document.getElementById('pvDate').textContent = pc.effectiveDate || '2026-12-28';
        previewAdminPricing();
      }
      window.previewAdminPricing = function() {
        var ga = readNum('pcGa', 0.50), seat = readNum('pcSeat', 1.00), des = readNum('pcDesign', 0.10), prn = readNum('pcPrinted', 0.10);
        var bps = readNum('pcProcBps', 200), fixP = readNum('pcProcFix', 20), disc = Math.min(100, readNum('pcChar', 30)), thr = readNum('pcProThr', 3000);
        var charGa = ga * (1 - disc / 100), charSeat = seat * (1 - disc / 100);
        document.getElementById('pvGa').textContent = '£' + ga.toFixed(2);
        document.getElementById('pvSeat').textContent = '£' + seat.toFixed(2);
        document.getElementById('pvCharGa').textContent = '£' + charGa.toFixed(2);
        document.getElementById('pvCharSeat').textContent = '£' + charSeat.toFixed(2);
        document.getElementById('pvDesign').textContent = '£' + des.toFixed(2) + ' / £' + prn.toFixed(2);
        document.getElementById('pvProc').textContent = (bps / 100).toFixed(2) + '% + £' + (fixP / 100).toFixed(2);
        document.getElementById('pvProThr').textContent = Math.round(thr).toLocaleString('en-GB') + ' / year';
      };
      window.saveAdminPricing = function() {
        var fields = ['pcFree','pcGa','pcSeat','pcDesign','pcPrinted','pcProcBps','pcProcFix','pcProThr','pcChar','pcDom','pcVat'];
        for (var i = 0; i < fields.length; i++) {
          var v = parseFloat(document.getElementById(fields[i]).value);
          if (!isFinite(v) || v < 0) { window.rxToast('All pricing fields must be valid non-negative numbers.', 'danger'); return; }
        }
        var saved = window.RoxselStore.savePricingConfig({
          version: document.getElementById('pcVer').value.trim() || 'UK-draft-v5-combined-processing',
          freeFee: 0,
          paygTicketFee: readNum('pcGa', 0.50),
          paygSeatFee: readNum('pcSeat', 1.00),
          customDesignFee: readNum('pcDesign', 0.10),
          printedFee: readNum('pcPrinted', 0.10),
          roxselProcessingBps: Math.round(readNum('pcProcBps', 200)),
          roxselProcessingFixed: Math.round(readNum('pcProcFix', 20)),
          eventProAnnualThreshold: Math.max(100, Math.round(readNum('pcProThr', 3000))),
          charityDiscountPct: Math.min(100, readNum('pcChar', 30)),
          domainFee: readNum('pcDom', 0),
          vatPct: readNum('pcVat', 20)
        });
        document.getElementById('pvDate').textContent = saved.effectiveDate;
        window.rxToast('UK-draft-v5 Pricing configuration published globally!', 'success');
      };
      window.resetAdminPricing = function() {
        window.RoxselStore.savePricingConfig({
          version: 'UK-draft-v5-combined-processing', freeFee: 0, paygTicketFee: 0.50, paygSeatFee: 1.00,
          customDesignFee: 0.10, printedFee: 0.10, roxselProcessingBps: 200, roxselProcessingFixed: 20,
          eventProAnnualThreshold: 3000, charityDiscountPct: 30, domainFee: 0, vatPct: 20
        }, 'Roxsel Admin (Reset)');
        loadAdminPricing();
        window.rxToast('Restored canonical UK-draft-v5 (28 Dec) defaults.', 'info');
      };
      loadAdminPricing();
    `,
  });

  // ADMIN AUDIT LOGS
  out['03_super_admin/audit.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Audit & Activity Logs',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('audit')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
        <div>
          <h1 class="rx-h2">Platform Audit &amp; Activity Logs</h1>
          <p class="rx-muted" style="margin-top:4px;">Append-only record of checkouts, refunds, pricing edits, journey updates, gate overrides, and charity approvals.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-outline" onclick="toggleSupportBanner()">Toggle Read-Only Support View</button>
          <button type="button" class="btn btn-sm btn-dark" onclick="exportAuditCsv()">Export CSV</button>
        </div>
      </div>

      <div id="supportBanner" class="card-orchid" style="margin-bottom:20px;padding:16px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <strong>Support Inspection Active (Read-Only · Masked Buyer Contact)</strong>
            <div class="rx-subtle" style="margin-top:2px;">Staff inspections never unlock destructive refunds or unmasked card details.</div>
          </div>
          <span class="badge badge-blue">Read-Only Verified</span>
        </div>
      </div>

      <div class="card" style="padding:18px 22px;margin-bottom:20px;">
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
          <input id="auditSearch" type="search" class="input" style="max-width:340px;" placeholder="Filter logs by actor, event, promo, or action..." aria-label="Filter audit logs" oninput="renderAudit()">
          <select id="auditOutcome" aria-label="Filter by outcome" class="select" style="width:auto;" onchange="renderAudit()">
            <option value="all">All Outcomes</option>
            <option value="Paid">Paid</option>
            <option value="Refund">Refunded</option>
            <option value="Approved">Approved</option>
            <option value="Revoked">Revoked</option>
            <option value="Published">Published</option>
            <option value="Complete">Complete</option>
          </select>
        </div>
      </div>

      <div class="rx-table-wrap">
        <table class="rx-table">
          <thead><tr><th>Timestamp (UTC)</th><th>Reference</th><th>Actor</th><th>Action Summary</th><th>Box Office</th><th>Outcome</th></tr></thead>
          <tbody id="auditRows"></tbody>
        </table>
      </div>
    </main>`,
    scriptExtra: `
      window.toggleSupportBanner = function() { var el = document.getElementById('supportBanner'); el.style.display = el.style.display === 'none' ? 'block' : 'none'; };
      window.renderAudit = function() {
        var logs = (window.RoxselStore && window.RoxselStore.getState().auditLogs) || [];
        var q = (document.getElementById('auditSearch').value || '').trim().toLowerCase();
        var outFilter = document.getElementById('auditOutcome').value;
        var filtered = logs.filter(function(r) {
          var mq = !q || (r.actor + ' ' + r.action + ' ' + r.outcome).toLowerCase().indexOf(q) >= 0;
          var mo = outFilter === 'all' || (r.outcome || '').indexOf(outFilter) >= 0;
          return mq && mo;
        });
        document.getElementById('auditRows').innerHTML = filtered.map(function(r) {
          var cls = /Revok/i.test(r.outcome) ? 'badge-red' : (/Approv|Paid|Pass|Admit|Complete|Publish/i.test(r.outcome) ? 'badge-green' : 'badge-gold');
          return '<tr><td class="mono rx-subtle">' + window.rxEsc(r.ts) + '</td><td class="mono">' + window.rxEsc(r.req) + '</td><td><strong>' + window.rxEsc(r.actor) + '</strong></td><td>' + window.rxEsc(r.action) + '</td><td>' + window.rxEsc(r.org) + '</td><td><span class="badge ' + cls + '">' + window.rxEsc(r.outcome) + '</span></td></tr>';
        }).join('') || '<tr><td colspan="6" class="rx-muted">No matching audit events found.</td></tr>';
      };
      window.exportAuditCsv = function() {
        var rows = [['Timestamp', 'Reference', 'Actor', 'Action', 'Box Office', 'Outcome']];
        ((window.RoxselStore && window.RoxselStore.getState().auditLogs) || []).forEach(function(r) { rows.push([r.ts, r.req, r.actor, r.action, r.org, r.outcome]); });
        window.rxDownloadCsv('roxsel-audit-logs.csv', rows);
        window.rxToast('Exported roxsel-audit-logs.csv.', 'success');
      };
      window.renderAudit();
    `,
  });

  // ADMIN GLOBAL PRIVACY & DSAR
  out['03_super_admin/privacy.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Global Privacy & DSAR',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('privacy')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
        <div>
          <h1 class="rx-h2">Global Privacy &amp; DSAR Governance</h1>
          <p class="rx-muted" style="margin-top:4px;">Regional compliance policies, data subject access exports, and financial invoice legal holds.</p>
        </div>
        <button type="button" class="btn btn-sm btn-outline" onclick="window.rxToast('Privacy Notice v4.0 update logged locally.', 'success')">Publish Notice Update</button>
      </div>

      <div class="card" style="padding:24px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
        <div>
          <h2 class="rx-h3">Statutory Invoice Legal Hold (6 Years)</h2>
          <p class="rx-muted" style="margin-top:4px;">Preserves HMRC &amp; financial VAT ledgers when a buyer requests personal account erasure.</p>
        </div>
        <label style="display:inline-flex;align-items:center;gap:10px;font-weight:700;cursor:pointer;">
          <input id="legalHoldChk" type="checkbox" checked onchange="saveLegalHold(this.checked)">
          <span id="legalHoldLbl" class="badge badge-green">Legal Hold Enabled</span>
        </label>
      </div>

      <div class="grid-2" style="margin-bottom:24px;">
        <div class="card">
          <h2 class="rx-h3" style="margin-bottom:14px;">Active Regional Frameworks</h2>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="rx-inline-row" style="display:flex;justify-content:space-between;padding:12px 14px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;"><strong>UK GDPR &amp; PECR</strong><span class="badge badge-green">Aligned</span></div>
            <div class="rx-inline-row" style="display:flex;justify-content:space-between;padding:12px 14px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;"><strong>EU GDPR (2016/679)</strong><span class="badge badge-green">Aligned</span></div>
            <div class="rx-inline-row" style="display:flex;justify-content:space-between;padding:12px 14px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;"><strong>California CCPA / CPRA</strong><span class="badge badge-green">Aligned</span></div>
            <div class="rx-inline-row" style="display:flex;justify-content:space-between;padding:12px 14px;border-radius:8px;background:#f7f8f4;border:1px solid #dce4df;"><strong>Australia Privacy Act (APPs)</strong><span class="badge badge-green">Aligned</span></div>
          </div>
        </div>

        <div class="card">
          <h2 class="rx-h3" style="margin-bottom:14px;">DSAR Request Queue</h2>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:#f7f8f4;border:1px solid #dce4df;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div><strong>Data Export · ananya.patel@example.co.uk</strong><div class="rx-subtle">Submitted 1h ago · Due within 30 days</div></div>
              <button type="button" class="btn btn-sm btn-dark" onclick="window.rxToast('Portable JSON archive preview generated.', 'success')">Export JSON</button>
            </div>
            <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:#f7f8f4;border:1px solid #dce4df;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div><strong>Erasure Request · old.buyer@example.org</strong><div class="rx-subtle">Profile redacted · Statutory tax ledger preserved</div></div>
              <button type="button" class="btn btn-sm btn-outline" onclick="window.rxToast('Profile anonymised in preview while preserving tax ledger.', 'info')">Anonymise</button>
            </div>
          </div>
        </div>
      </div>
    </main>`,
    scriptExtra: `
      function paintHold() {
        var active = window.RoxselStore ? !!window.RoxselStore.getState().privacy.legalHoldActive : true;
        document.getElementById('legalHoldChk').checked = active;
        var lbl = document.getElementById('legalHoldLbl');
        lbl.className = active ? 'badge badge-green' : 'badge badge-red';
        lbl.textContent = active ? 'Legal Hold Enabled' : 'Legal Hold Off';
      }
      window.saveLegalHold = function(val) { if (window.RoxselStore) window.RoxselStore.savePrivacy({ legalHoldActive: val }); paintHold(); window.rxToast('Legal hold updated: ' + (val ? 'Enabled' : 'Disabled'), 'info'); };
      paintHold();
    `,
  });

  // ADMIN METRICS & COSTS
  out['03_super_admin/metrics.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Illustrative Sandbox Metrics',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('metrics')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:20px;">
        <div>
          <span class="badge badge-gold">Illustrative Sandbox Metrics · No Live Telemetry Connected</span>
          <h1 class="rx-h2" style="margin-top:8px;">Platform Performance, AI &amp; Cloud Costs</h1>
          <p class="rx-muted" style="margin-top:4px;">Static sample figures showing planned AWS CloudWatch, OpenTelemetry, SeatLayer, and future Roxsel Intelligence cost visibility.</p>
        </div>
        <button type="button" class="btn btn-sm btn-outline" onclick="if(window.RoxselStore&&window.RoxselStore.logActivity)window.RoxselStore.logActivity('admin','Exported Illustrative Metrics Snapshot','Exported');window.rxToast('Illustrative metrics snapshot logged locally.','success')">Export Snapshot</button>
      </div>

      <div class="grid-4" style="margin-bottom:22px;">
        <div class="card"><span class="rx-subtle">Roxsel Intelligence (Future)</span><strong class="rx-h2 tabular" style="display:block;margin:6px 0;">£14.80</strong><span class="badge badge-slate">Est. monthly sample</span></div>
        <div class="card"><span class="rx-subtle">CDN &amp; Bot Protection</span><strong class="rx-h2 tabular" style="display:block;margin:6px 0;">£18.00</strong><span class="badge badge-slate">Est. monthly sample</span></div>
        <div class="card"><span class="rx-subtle">Analytics Traffic (Sample)</span><strong class="rx-h2 tabular" style="display:block;margin:6px 0;">48,920</strong><span class="badge badge-blue">No live GA4 wired</span></div>
        <div class="card"><span class="rx-subtle">SeatLayer 2D Floorplans</span><strong class="rx-h2 tabular" style="display:block;margin:6px 0;">£29.00</strong><span class="badge badge-gold">5 venue charts</span></div>
      </div>

      <div class="card" style="padding:22px;">
        <h2 class="rx-h3" style="margin-bottom:12px;">Planned Provider Cost &amp; Health Model</h2>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Service</th><th>Sample Usage (30d)</th><th>Est. Monthly Cost</th><th>Preview Status</th></tr></thead>
            <tbody>
              <tr><td><strong>Roxsel Intelligence (Separate Initiative)</strong></td><td class="tabular">1,420,000 tokens (sample)</td><td class="tabular">£14.80</td><td><span class="badge badge-slate">Not connected</span></td></tr>
              <tr><td><strong>CloudFront / WAF / Turnstile</strong></td><td class="tabular">412,300 checks (sample)</td><td class="tabular">£18.00</td><td><span class="badge badge-slate">Planned AWS edge</span></td></tr>
              <tr><td><strong>Stripe Connect &amp; Klarna via Stripe</strong></td><td class="tabular">£48,920 GMV (sample)</td><td class="tabular">Pass-through</td><td><span class="badge badge-blue">Sandbox target</span></td></tr>
              <tr><td><strong>Amazon SES &amp; Twilio / WhatsApp</strong></td><td class="tabular">Transact messages</td><td class="tabular">Usage-based</td><td><span class="badge badge-slate">Planned</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>`,
  });

  // ADMIN FINANCE, PAYG SETTLEMENT & BACS RECONCILIATION (Admin v1.4 + 28 Dec Prepaid Retirement)
  out['03_super_admin/billing.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Finance & Billing',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('billing')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:20px;">
        <div>
          <span class="badge badge-green">Roxsel Admin v1.4 Finance · UK-draft-v5 Settlement</span>
          <h1 class="rx-h2" style="margin-top:8px;">Finance, Payouts &amp; Order Reconciliation</h1>
          <p class="rx-muted">Per 28 Dec simplification, prepaid credit lot purchases are retired. Review flat PAYG ticket fees, pending BACS / payment links, and dual-approval Roxsel-managed payouts (C18–C19).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="./pricing.html" class="btn btn-sm btn-outline">Edit Flat Rates</a>
          <a href="./modules.html" class="btn btn-sm btn-dark">Module Grants &amp; Barcodes &rarr;</a>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:22px;">
        <div class="card"><div class="rx-muted">Active Pricing Mode</div><div class="rx-h3" style="margin-top:6px;">Event-Type Flat PAYG</div><div class="rx-subtle" style="margin-top:4px;">£0 Free · £0.50 GA · £1.00 Seated</div></div>
        <div class="card"><div class="rx-muted">Reconciled Orders</div><div id="finOrdCnt" class="rx-h2 tabular" style="margin-top:6px;">0</div><div class="rx-subtle" style="margin-top:4px;">Synced with RoxselStore</div></div>
        <div class="card"><div class="rx-muted">Awaiting Bank / Link</div><div id="finPendCnt" class="rx-h2 tabular" style="margin-top:6px;color:#d97706;">0</div><div class="rx-subtle" style="margin-top:4px;">BACS &amp; Payment Link hold</div></div>
        <div class="card-dark"><div style="color:#d6e4e0;font-size:13px;">Prepaid Credit Option</div><div class="rx-h3" style="color:#b8f2da;margin-top:6px;">Retired (28 Dec)</div><div style="font-size:12px;color:#d6e4e0;margin-top:4px;">No upfront wallets or credit lots</div></div>
      </div>

      <div class="card" style="margin-bottom:22px;">
        <h2 class="rx-h3" style="margin-bottom:12px;">Maker / Checker Payout Authorisations (C18–C19 · Roxsel Managed)</h2>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Payout ID</th><th>Organiser</th><th>Settlement Source</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
            <tbody id="finPayoutBody">
              <tr><td class="mono">PAY-2026-881</td><td><strong>Smoke Arts Charitable Trust</strong></td><td>Roxsel Managed + BACS</td><td class="tabular"><strong>£1,420.00</strong></td><td id="paySt1"><span class="badge badge-gold">Reviewed · Awaiting Checker</span></td><td><button type="button" class="btn btn-sm btn-mint" onclick="authoriseDemoPayout()">Authorise Payout</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2 class="rx-h3" style="margin-bottom:12px;">Cross-Channel Order &amp; BACS Reconciliation</h2>
        <div class="rx-table-wrap">
          <table class="rx-table">
            <thead><tr><th>Order #</th><th>Event &amp; Buyer</th><th>Method</th><th>Total</th><th>Status</th><th>Reconcile</th></tr></thead>
            <tbody id="finOrdersBody"></tbody>
          </table>
        </div>
      </div>
    </main>`,
    scriptExtra: `
      function renderAdminFinance() {
        if (!window.RoxselStore) return;
        var orders = window.RoxselStore.getOrders() || [];
        var pend = orders.filter(function(o){ return /awaiting/i.test(String(o.status || '')); });
        document.getElementById('finOrdCnt').textContent = String(orders.length);
        document.getElementById('finPendCnt').textContent = String(pend.length);
        document.getElementById('finOrdersBody').innerHTML = orders.map(function(o) {
          var isPend = /awaiting/i.test(String(o.status || ''));
          return '<tr><td class="mono">#' + window.rxEsc(o.id) + '</td>'
            + '<td><strong>' + window.rxEsc(o.eventName) + '</strong><div class="rx-subtle">' + window.rxEsc(o.buyer) + ' (' + window.rxEsc(o.email) + ')</div></td>'
            + '<td>' + window.rxEsc(o.paymentMethod) + '</td>'
            + '<td class="tabular"><strong>' + window.rxEsc(o.totalText) + '</strong></td>'
            + '<td><span class="badge ' + (isPend ? 'badge-gold' : 'badge-green') + '">' + window.rxEsc(o.status) + '</span></td>'
            + '<td>' + (isPend ? '<button type="button" class="btn btn-sm btn-mint" onclick="adminConfirmBacs(\\'' + window.rxEsc(o.id) + '\\')">Mark Paid</button>' : '<span class="rx-subtle">Settled</span>') + '</td></tr>';
        }).join('');
      }
      window.adminConfirmBacs = function(id) {
        if (window.RoxselStore) window.RoxselStore.confirmBacsOrder(id, 'Roxsel Finance Admin');
        renderAdminFinance();
        window.rxToast('Order #' + id + ' marked settled & logged.', 'success');
      };
      window.authoriseDemoPayout = function() {
        var el = document.getElementById('paySt1');
        if (el) el.innerHTML = '<span class="badge badge-green">Authorised &amp; Reserved</span>';
        if (window.RoxselStore && window.RoxselStore.logActivity) window.RoxselStore.logActivity('Roxsel Finance Approver', 'Independent checker authorised payout PAY-2026-881 (£1,420.00)', 'Approved');
        window.rxToast('Payout PAY-2026-881 authorised with maker/checker separation.', 'success');
      };
      renderAdminFinance();
    `,
  });

  // ADMIN V1.4 CONSOLIDATION: MODULES, BARCODE POLICY, PROMO RECIPES, DOCUMENTS & ROXSEL HELP
  out['03_super_admin/modules.html'] = renderHtmlDocument({
    title: 'Roxsel Admin · Modules, Barcodes & Operations',
    headExtra: SCANNER_ADMIN_SHARED_HEAD,
    bodyHtml: `
    ${superAdminHeader('modules')}
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:20px;">
        <div>
          <span class="badge badge-blue">Roxsel Admin v1.4 · Platform Governance &amp; Controls</span>
          <h1 class="rx-h2" style="margin-top:8px;">Modules, Barcode Policy, Templates &amp; Roxsel Help</h1>
          <p class="rx-muted">Global/grant switches (C20–C24), Country/Org Barcode &amp; QR policy (C30), Admin Offer Recipes (C25), Document Library (C27–C29), and Scoped Help (C31–C33).</p>
        </div>
      </div>

      <div class="rx-tabs" style="margin-bottom:20px;flex-wrap:wrap;">
        <button type="button" class="rx-tab is-active" onclick="showModTab('mod', this)">1. Modules &amp; Grants</button>
        <button type="button" class="rx-tab" onclick="showModTab('bar', this)">2. Barcode &amp; QR Standard</button>
        <button type="button" class="rx-tab" onclick="showModTab('lib', this)">3. Promo Recipes &amp; Document Library</button>
        <button type="button" class="rx-tab" onclick="showModTab('hlp', this)">4. Scoped Support &amp; Roxsel Help</button>
      </div>

      <section id="mod_mod" class="mod-pane card" style="display:flex;flex-direction:column;gap:16px;">
        <h2 class="rx-h3" style="margin:0;">Optional Module Controls (Priority Access · Resale · My Support)</h2>
        <p class="rx-muted" style="margin:0;">Core Wallet, Receipts &amp; Independent Help remain always active (C20). Changes require a mandatory 3–180 char audit reason.</p>
        <div class="grid-3">
          <div class="card" style="background:var(--paper);">
            <strong>Priority Access &amp; Waitlist</strong>
            <div class="rx-subtle" style="margin:4px 0 10px;">Quota: 5,000 entries/org</div>
            <label style="display:flex;gap:8px;align-items:center;font-size:13px;"><input id="mGlobPa" type="checkbox"> Global Availability</label>
            <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:6px;"><input id="mGrantPa" type="checkbox" checked> Grant to Smoke Arts</label>
          </div>
          <div class="card" style="background:var(--paper);">
            <strong>Fan-to-Fan Resale Portal</strong>
            <div class="rx-subtle" style="margin:4px 0 10px;">Guest browse · Auth purchase</div>
            <label style="display:flex;gap:8px;align-items:center;font-size:13px;"><input id="mGlobRsl" type="checkbox" checked> Global Availability</label>
            <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:6px;"><input id="mGrantRsl" type="checkbox" checked> Grant to Smoke Arts</label>
          </div>
          <div class="card" style="background:var(--paper);">
            <strong>Organiser Support Module</strong>
            <div class="rx-subtle" style="margin:4px 0 10px;">Shared support inbox &amp; SLAs</div>
            <label style="display:flex;gap:8px;align-items:center;font-size:13px;"><input id="mGlobSup" type="checkbox" checked> Global Availability</label>
            <label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:6px;"><input id="mGrantSup" type="checkbox" checked> Grant to Smoke Arts</label>
          </div>
        </div>
        <div style="display:flex;gap:10px;align-items:flex-end;flex-wrap:wrap;">
          <div class="field" style="flex:1;min-width:240px;"><label for="modReason">Mandatory Audit Reason (3–180 chars) *</label><input id="modReason" class="input" maxlength="180" value="Reviewed UK commercial policy & granted Priority Access to Smoke Arts"></div>
          <button type="button" class="btn btn-mint" onclick="saveModuleControls()">Apply Module Update</button>
        </div>
      </section>

      <section id="mod_bar" class="mod-pane card" style="display:none;flex-direction:column;gap:16px;">
        <h2 class="rx-h3" style="margin:0;">Platform Barcode &amp; QR Code Standard (C30 · Dec 25 Governance)</h2>
        <p class="rx-muted" style="margin:0;">Roxsel Super Admin defines country barcode defaults &amp; QR model. Organisers see this read-only/locked inside Box Office Settings.</p>
        <div class="grid-3">
          <div class="field"><label for="bcUk">United Kingdom (GB) Default</label><select id="bcUk" class="select"><option value="ean13">EAN-13 (Prefix 04 · 13 digits)</option><option value="upca">UPC-A (12 digits)</option></select></div>
          <div class="field"><label for="bcUs">United States (US) Default</label><select id="bcUs" class="select"><option value="upca">UPC-A (US Approved · 12 digits)</option><option value="ean13">EAN-13 (Prefix 04)</option></select></div>
          <div class="field"><label for="bcQr">QR Code Model</label><select id="bcQr" class="select"><option value="2">QR Model 2 (Current Default)</option><option value="1">QR Model 1 (Legacy)</option></select></div>
        </div>
        <div class="rx-inline-row" style="padding:14px;border-radius:8px;background:var(--paper);border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div class="field" style="flex:1;min-width:240px;">
            <label for="bcOrgOvr">Per-Organiser Exception (ops@smokearts.org)</label>
            <select id="bcOrgOvr" class="select"><option value="">Inherit country default (Recommended)</option><option value="ean13">Force EAN-13</option><option value="upca">Force UPC-A</option></select>
          </div>
          <button type="button" class="btn btn-dark" onclick="saveBarcodePolicy()">Publish Barcode &amp; QR Policy</button>
        </div>
      </section>

      <section id="mod_lib" class="mod-pane card" style="display:none;flex-direction:column;gap:18px;">
        <div>
          <h2 class="rx-h3" style="margin:0 0 8px;">Curated Promotion Templates (C25–C26)</h2>
          <p class="rx-muted" style="margin:0 0 12px;">Organisers choose approved templates safely inside Studio → Promote without custom scripting.</p>
          <div class="rx-table-wrap"><table class="rx-table"><thead><tr><th>ID</th><th>Template Name</th><th>Type</th><th>Bounds</th><th>Scope</th><th>Status</th></tr></thead><tbody id="modPromoRows"></tbody></table></div>
        </div>
        <div>
          <h2 class="rx-h3" style="margin:0 0 8px;">Central Document &amp; Agreement Library (C27–C29)</h2>
          <p class="rx-muted" style="margin:0 0 12px;">Centralised Terms, Privacy Notice, and Service Agreements passed down cleanly to Organisers.</p>
          <div class="rx-table-wrap"><table class="rx-table"><thead><tr><th>Purpose</th><th>Version</th><th>Updated</th><th>Mandatory</th><th>Summary</th></tr></thead><tbody id="modDocRows"></tbody></table></div>
        </div>
      </section>

      <section id="mod_hlp" class="mod-pane card" style="display:none;flex-direction:column;gap:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="rx-h3" style="margin:0;">Roxsel Help Cases &amp; Scoped Read-Only Assistance (C31–C33)</h2>
            <p class="rx-muted" style="margin:4px 0 0;">Read-only support grants are explicitly consent-gated and capped at 1–120 minutes.</p>
          </div>
          <button type="button" class="btn btn-sm btn-outline" onclick="grantScopedSupport()">Grant 30m Scoped Session</button>
        </div>
        <div class="rx-table-wrap"><table class="rx-table"><thead><tr><th>Case #</th><th>User / Organiser</th><th>Topic</th><th>Summary</th><th>Status</th></tr></thead><tbody id="modHelpRows"></tbody></table></div>
      </section>
    </main>`,
    scriptExtra: `
      window.showModTab = function(id, btn) {
        document.querySelectorAll('.rx-tab').forEach(function(b){ b.classList.remove('is-active'); });
        if (btn) btn.classList.add('is-active');
        document.querySelectorAll('.mod-pane').forEach(function(p){ p.style.display = 'none'; });
        var el = document.getElementById('mod_' + id);
        if (el) el.style.display = 'flex';
      };
      function loadModulesScreen() {
        if (!window.RoxselStore) return;
        var mc = window.RoxselStore.getModuleControls();
        document.getElementById('mGlobPa').checked = !!mc.global.priorityAccess;
        document.getElementById('mGlobRsl').checked = !!mc.global.resale;
        document.getElementById('mGlobSup').checked = !!mc.global.support;
        var gr = (mc.orgGrants && mc.orgGrants['ops@smokearts.org']) || {};
        document.getElementById('mGrantPa').checked = !!gr.priorityAccess;
        document.getElementById('mGrantRsl').checked = !!gr.resale;
        document.getElementById('mGrantSup').checked = !!gr.support;

        var bp = window.RoxselStore.getBarcodePolicy('ops@smokearts.org');
        document.getElementById('bcUk').value = (bp.allCountryDefaults && bp.allCountryDefaults.GB) || 'ean13';
        document.getElementById('bcUs').value = (bp.allCountryDefaults && bp.allCountryDefaults.US) || 'upca';
        document.getElementById('bcQr').value = String(bp.qrModel || 2);
        document.getElementById('bcOrgOvr').value = bp.orgOverride || '';

        document.getElementById('modPromoRows').innerHTML = (window.RoxselStore.getPromoTemplates() || []).map(function(t){
          return '<tr><td class="mono">' + window.rxEsc(t.id) + '</td><td><strong>' + window.rxEsc(t.name) + '</strong></td><td>' + window.rxEsc(t.type.toUpperCase()) + '</td><td class="tabular">' + t.minVal + '–' + t.maxVal + '</td><td>' + window.rxEsc(t.scope) + '</td><td><span class="badge badge-green">Approved</span></td></tr>';
        }).join('');
        document.getElementById('modDocRows').innerHTML = (window.RoxselStore.getGlobalDocuments() || []).map(function(d){
          return '<tr><td><strong>' + window.rxEsc(d.purpose) + '</strong></td><td class="mono">' + window.rxEsc(d.version) + '</td><td class="tabular">' + window.rxEsc(d.updated) + '</td><td><span class="badge ' + (d.mandatory ? 'badge-blue' : 'badge-slate') + '">' + (d.mandatory ? 'Mandatory' : 'Optional') + '</span></td><td class="rx-subtle">' + window.rxEsc(d.summary) + '</td></tr>';
        }).join('');
        document.getElementById('modHelpRows').innerHTML = (window.RoxselStore.getHelpCases() || []).map(function(c){
          return '<tr><td class="mono">' + window.rxEsc(c.id) + '</td><td>' + window.rxEsc(c.actor) + '</td><td><strong>' + window.rxEsc(c.topic) + '</strong></td><td class="rx-subtle">' + window.rxEsc(c.summary) + '</td><td><span class="badge ' + (c.status === 'Open' ? 'badge-gold' : 'badge-blue') + '">' + window.rxEsc(c.status) + '</span></td></tr>';
        }).join('');
      }
      window.saveModuleControls = function() {
        var r = document.getElementById('modReason').value;
        var res = window.RoxselStore.updateModuleControls({
          global: {
            priorityAccess: document.getElementById('mGlobPa').checked,
            resale: document.getElementById('mGlobRsl').checked,
            support: document.getElementById('mGlobSup').checked
          },
          orgEmail: 'ops@smokearts.org',
          grants: {
            priorityAccess: document.getElementById('mGrantPa').checked,
            resale: document.getElementById('mGrantRsl').checked,
            support: document.getElementById('mGrantSup').checked
          }
        }, r, 'Roxsel Super Admin');
        if (!res.ok) { window.rxToast(res.error, 'danger'); return; }
        window.rxToast('Module grants updated & logged cleanly.', 'success');
      };
      window.saveBarcodePolicy = function() {
        window.RoxselStore.setBarcodePolicy({ country: 'GB', format: document.getElementById('bcUk').value, qrModel: Number(document.getElementById('bcQr').value) }, 'Roxsel Super Admin');
        window.RoxselStore.setBarcodePolicy({ country: 'US', format: document.getElementById('bcUs').value }, 'Roxsel Super Admin');
        window.RoxselStore.setBarcodePolicy({ orgEmail: 'ops@smokearts.org', orgOverride: document.getElementById('bcOrgOvr').value }, 'Roxsel Super Admin');
        window.rxToast('Barcode & QR policy published across Box Office Settings.', 'success');
      };
      window.grantScopedSupport = function() {
        window.RoxselStore.logActivity('Roxsel Support Approver', 'Approved 30-min read-only scoped support session for HLP-902 (explicit org consent)', 'Active');
        window.rxToast('30-min read-only scoped support grant recorded in Audit Logs.', 'success');
      };
      loadModulesScreen();
    `,
  });

  return out;
}
