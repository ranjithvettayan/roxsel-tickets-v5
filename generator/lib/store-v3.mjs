/**
 * Roxsel Tickets v5 (QA Fixed) — Unified Cross-App Interactive Store & Standards Runtime
 * Compliant with Roxsel Development Standards v1.0 & 25-28 Dec 2026 Client Revisions:
 *   - Canonical pricingConfig (UK-draft-v5-combined-processing, 28 Dec 2026: Event-Type Flat Fees; prepaid credits removed)
 *   - ASCII/Stripe-safe short event URL slugification
 *   - Proper RFC 4648 base64url QR token (RXT1: + 43 chars) & valid EAN-13 (04 + 10 + mod-10) + Super Admin Barcode/QR Policy (EAN-13 UK / UPC-A US, QR Model 1/2)
 *   - Gate scanner enforces order status (blocks unpaid BACS & refunded/cancelled tickets) & exact QR match
 *   - placeOrder() enforces capacity / sold-out, increments sold on confirmed orders, holds BACS pending
 *   - Promo max-usage cap enforced & pending BACS promo consumption deferred until confirmation
 *   - Shared Organiser Event Edit, 4 Email Templates, Roxsel Admin v1.4 Module Controls & Guest Resale Pool
 */

export function buildStoreRuntimeV3() {
  return `
(function() {
  var STORE_KEY = 'roxsel_db_v4_sig';
  var LEGACY_KEY = 'roxsel_db_v3_sig';

  window.rxEsc = function(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  window.rxFormatDateUk = function(iso, tz) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso || 'TBC');
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: tz || window.RoxselTZ || 'Europe/London',
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: false
      }).format(d);
    } catch (e) { return String(iso || 'TBC'); }
  };

  var CUR_SYM = { GBP: '£', EUR: '€', USD: '$', AUD: 'A$', LKR: 'LKR ', INR: '₹' };
  // GBP -> local currency display FX rates (consistent with local /api/public/pricing fallback)
  var FX = { GBP: 1, EUR: 1.17, USD: 1.28, AUD: 1.95, LKR: 390, INR: 107 };
  function formatCurrencyAmount(amount, currency) {
    var cur = currency || 'GBP';
    var num = Number(amount || 0);
    var sym = CUR_SYM[cur] || (cur + ' ');
    if (cur === 'LKR' || cur === 'INR') return sym + Math.round(num).toLocaleString('en-GB');
    return sym + num.toFixed(2);
  }
  window.rxFormatCurrency = formatCurrencyAmount;

  // Standards v1.0 Section 8.1: EAN-13 restricted circulation prefix 04 + 10 digits + mod-10 check digit
  function calcEan13CheckDigit(first12) {
    var sum = 0;
    for (var i = 0; i < 12; i++) {
      var digit = Number(first12.charAt(i));
      sum += (i % 2 === 0) ? digit : digit * 3;
    }
    return String((10 - (sum % 10)) % 10);
  }

  function makeEan13(seqNum) {
    var body = '04' + String(Math.max(1, Math.floor(Number(seqNum) || 1))).padStart(10, '0').slice(-10);
    return body + calcEan13CheckDigit(body);
  }

  function isValidEan13(raw) {
    var s = String(raw || '').trim();
    if (!/^04\\d{11}$/.test(s)) return false;
    return calcEan13CheckDigit(s.slice(0, 12)) === s.charAt(12);
  }

  // Standards v1.0 Section 8.2: RFC 4648 base64url encoding of 32 random bytes (exact 43 unpadded chars)
  function bytesToBase64Url(bytes) {
    var alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    var out = '';
    for (var i = 0; i < bytes.length; i += 3) {
      var b0 = bytes[i];
      var b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
      var b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
      var triple = (b0 << 16) | (b1 << 8) | b2;
      out += alpha.charAt((triple >>> 18) & 63);
      out += alpha.charAt((triple >>> 12) & 63);
      if (i + 1 < bytes.length) out += alpha.charAt((triple >>> 6) & 63);
      if (i + 2 < bytes.length) out += alpha.charAt(triple & 63);
    }
    return out;
  }

  function makeQrToken(seedStr) {
    var bytes = new Uint8Array(32);
    try {
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(bytes);
      } else {
        throw new Error('no_crypto');
      }
    } catch (e) {
      var h = 2166136261;
      var src = String(seedStr || Date.now());
      for (var i = 0; i < 32; i++) {
        h ^= src.charCodeAt(i % src.length) + i;
        h = Math.imul(h, 16777619);
        bytes[i] = (h >>> 0) & 255;
      }
    }
    return 'RXT1:' + bytesToBase64Url(bytes);
  }

  function isValidQrToken(raw) {
    return /^RXT1:[A-Za-z0-9_-]{43}$/.test(String(raw || '').trim());
  }

  // Crisp inline SVG EAN-13 linear barcode (black bars on white quiet zone, BS ISO/IEC 15420 pattern)
  var EAN_L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
  var EAN_G = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
  var EAN_R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
  var EAN_PAR = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];

  window.rxRenderEan13Svg = function(code, width, height) {
    var s = String(code || '0400000000015').trim();
    if (!/^\\d{13}$/.test(s)) s = makeEan13(1);
    var first = Number(s.charAt(0));
    var par = EAN_PAR[first] || EAN_PAR[0];
    var bits = '101';
    for (var i = 1; i <= 6; i++) {
      var d = Number(s.charAt(i));
      bits += (par.charAt(i - 1) === 'G' ? EAN_G[d] : EAN_L[d]);
    }
    bits += '01010';
    for (var k = 7; k < 13; k++) {
      bits += EAN_R[Number(s.charAt(k))];
    }
    bits += '101';
    var qz = 9;
    var totalW = bits.length + qz * 2;
    var h = height || 42;
    var w = width || 168;
    var bars = '';
    for (var m = 0; m < bits.length; m++) {
      if (bits.charAt(m) === '1') {
        bars += '<rect x="' + (m + qz) + '" y="0" width="1" height="' + h + '" fill="#000000"/>';
      }
    }
    return '<div class="rx-ean13-box">'
      + '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + totalW + ' ' + h + '" role="img" aria-label="EAN-13 barcode ' + s + '" style="background:#ffffff;">'
      + '<rect width="' + totalW + '" height="' + h + '" fill="#ffffff"/>' + bars + '</svg>'
      + '<span class="rx-ean13-digits">' + s + '</span>'
      + '</div>';
  };

  // Visual QR preview SVG (preview-only deterministic mock, clearly labelled for camera testing honesty)
  window.rxRenderCleanQrSvg = function(payload, size) {
    var sz = size || 96;
    var n = 25;
    var qz = 4;
    var grid = [];
    for (var r = 0; r < n; r++) grid[r] = new Array(n).fill(false);
    function finder(ox, oy) {
      for (var y = 0; y < 7; y++) {
        for (var x = 0; x < 7; x++) {
          var border = (x === 0 || x === 6 || y === 0 || y === 6);
          var inner = (x >= 2 && x <= 4 && y >= 2 && y <= 4);
          grid[oy + y][ox + x] = border || inner;
        }
      }
    }
    finder(0, 0);
    finder(n - 7, 0);
    finder(0, n - 7);
    for (var t = 8; t < n - 8; t++) {
      grid[6][t] = (t % 2 === 0);
      grid[t][6] = (t % 2 === 0);
    }
    var txt = String(payload || 'RXT1:AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8');
    var h = 2166136261;
    for (var r2 = 0; r2 < n; r2++) {
      for (var c2 = 0; c2 < n; c2++) {
        var inFinder = (r2 < 8 && c2 < 8) || (r2 < 8 && c2 >= n - 8) || (r2 >= n - 8 && c2 < 8);
        if (inFinder || r2 === 6 || c2 === 6) continue;
        h ^= txt.charCodeAt((r2 * n + c2) % txt.length) + r2 * 31 + c2 * 17;
        h = Math.imul(h, 16777619);
        grid[r2][c2] = ((h >>> 0) % 100) < 49;
      }
    }
    var rects = '';
    for (var yy = 0; yy < n; yy++) {
      for (var xx = 0; xx < n; xx++) {
        if (grid[yy][xx]) rects += '<rect x="' + (xx + qz) + '" y="' + (yy + qz) + '" width="1" height="1" fill="#000000"/>';
      }
    }
    var vb = n + qz * 2;
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + vb + ' ' + vb + '" role="img" aria-label="Preview QR credential (use text token or EAN-13 in scanner)" style="background:#ffffff;border-radius:6px;border:1px solid #e5e7eb;flex-shrink:0;">'
      + '<rect width="' + vb + '" height="' + vb + '" fill="#ffffff"/>' + rects + '</svg>';
  };

  function slugifyEventUrl(title, seqId) {
    var clean = String(title || 'event')
      .normalize('NFKD')
      .replace(/[\\u0000-\\u001F\\u007F]/g, '')
      .replace(/[^A-Za-z0-9\\s-]/g, ' ')
      .trim()
      .toLowerCase()
      .replace(/\\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 34)
      .replace(/-$/g, '');
    if (!clean) clean = 'roxsel-event';
    var suffix = seqId ? ('e' + String(seqId)) : ('e' + String(Date.now()).slice(-4));
    return (clean + '-' + suffix).slice(0, 48);
  }

  function relOrderDate(daysAgo, hhmm) {
    var d = new Date(Date.now() - (daysAgo * 86400000));
    return d.toISOString().slice(0, 10) + ' ' + (hhmm || '14:15');
  }

  function defaultState() {
    return {
      schemaVersion: 4,
      _savedAt: 0,
      charityApproved: true,
      vipTierOnSale: true,
      nextEventSeq: 106,
      nextTicketSeq: 128,
      nextOrderSeq: 126,
      activeRoleEmail: '',
      isSubscriber: false,
      newsletterSubscribed: false,
      subscriberEmail: '',
      userTypes: [],
      accountRegistry: {
        'ops@smokearts.org': { hasBoxOffice: true, name: 'Smoke Arts Ops', org: 'Smoke Arts Charitable Trust' }
      },
      journeyLog: {
        visitorAt: '',
        buyerAt: '',
        organiserAt: '',
        subscriberAt: '',
        termsAcceptedAt: '',
        boxOfficeCompletedAt: '',
        billingMode: 'PAYG'
      },
      organiserJourneys: {
        'ops@smokearts.org': {
          steps: {
            organisation: { status: 'Complete', at: '2026-12-10T09:15:00Z', detail: 'Smoke Arts Charitable Trust profile saved' },
            contact: { status: 'Complete', at: '2026-12-10T09:18:00Z', detail: 'Support contact tickets@smokearts.org verified' },
            identity: { status: 'Complete', at: '2026-12-11T11:30:00Z', detail: 'UK Charity No. 1184290 verified (preview)' },
            settings: { status: 'Complete', at: '2026-12-12T10:05:00Z', detail: 'Box office defaults & Europe/London timezone saved' },
            billing: { status: 'Complete', at: '2026-12-12T10:20:00Z', detail: 'Tokenised billing method ending 4242 & PAYG consent recorded' },
            gateway: { status: 'Complete', at: '2026-12-12T10:35:00Z', detail: 'Stripe Connect account linked (sandbox preview)' },
            bank: { status: 'Complete', at: '2026-12-12T10:42:00Z', detail: 'Settlement account ending 6789 confirmed (preview)' }
          },
          history: [
            { at: '2026-12-12T10:42:00Z', actor: 'ops@smokearts.org', id: 'bank', from: 'Not started', to: 'Complete', detail: 'Settlement account ending 6789 confirmed (preview)' },
            { at: '2026-12-12T10:35:00Z', actor: 'ops@smokearts.org', id: 'gateway', from: 'Not started', to: 'Complete', detail: 'Stripe Connect account linked (sandbox preview)' },
            { at: '2026-12-12T10:20:00Z', actor: 'ops@smokearts.org', id: 'billing', from: 'Not started', to: 'Complete', detail: 'Tokenised billing method ending 4242 & PAYG consent recorded' },
            { at: '2026-12-12T10:05:00Z', actor: 'ops@smokearts.org', id: 'settings', from: 'Not started', to: 'Complete', detail: 'Box office defaults & Europe/London timezone saved' },
            { at: '2026-12-11T11:30:00Z', actor: 'admin@roxsel.co.uk', id: 'identity', from: 'Pending review', to: 'Complete', detail: 'UK Charity No. 1184290 verified (preview)' }
          ]
        }
      },
      pricingConfig: {
        version: 'UK-draft-v5-combined-processing',
        effectiveDate: '2026-12-28',
        pricingModel: 'event-type',
        freeFee: 0,
        paygTicketFee: 0.50,
        paygSeatFee: 1.00,
        customDesignFee: 0.10,
        printedFee: 0.10,
        eventProAnnualThreshold: 3000,
        roxselProcessingBps: 200,
        roxselProcessingFixed: 20,
        lowValueThreshold: 0,
        lowValueFee: 0,
        prepaidFrom: 0,
        charityDiscountPct: 30,
        domainFee: 0,
        processingMarkupBps: 0,
        vatPct: 20,
        fixedOrderFee: 0
      },
      sessions: {
        buyer: { email: 'ananya.patel@example.co.uk', name: 'Ananya Patel', active: false },
        organiser: { email: 'ops@smokearts.org', org: 'Smoke Arts Charitable Trust', role: 'Box Office Admin', active: false },
        admin: { email: 'admin@roxsel.co.uk', name: 'Ranjith Silva', method: 'Hardware Passkey', purpose: 'Charity Rate Review', active: false },
        gatekeeper: { operator: 'Maya K.', gate: 'Royal Albert Hall · Gate A', active: false }
      },
      events: [
        {
          slug: 'autumn-gala-2026',
          title: 'Autumn Gala & Symphonic Sessions',
          venue: 'Royal Albert Hall, London',
          cat: 'music',
          iso: '2026-11-20T19:30:00Z',
          vtz: 'Europe/London',
          currency: 'GBP',
          priceFrom: 35,
          priceText: 'From £35.00',
          img: '../assets/hero-symphony.jpg',
          tag: 'Verified Charity',
          tagCls: 'badge-gold',
          isFree: false,
          isCharity: true,
          isPrivate: false,
          passcode: '',
          capacity: 1201,
          sold: 712,
          status: 'published',
          hasSeatMap: true
        },
        {
          slug: 'colombo-cricket-fiesta-2026',
          title: 'Colombo Cricket Fiesta 2026',
          venue: 'Sugathadasa Stadium, Colombo',
          cat: 'sport',
          iso: '2026-12-18T12:30:00Z',
          vtz: 'Asia/Colombo',
          currency: 'LKR',
          priceFrom: 4500,
          priceText: 'From LKR 4,500',
          img: '../assets/event-festival.jpg',
          tag: 'Stadium Oval · 4,170 Seats',
          tagCls: 'badge-blue',
          isFree: false,
          isCharity: false,
          isPrivate: false,
          passcode: '',
          capacity: 4170,
          sold: 1920,
          status: 'published',
          hasSeatMap: true
        },
        {
          slug: 'winter-carols-2026',
          title: 'Winter Community Carols',
          venue: 'Symphony Hall, Birmingham',
          cat: 'free',
          iso: '2026-12-20T17:00:00Z',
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
          capacity: 872,
          sold: 410,
          status: 'published',
          hasSeatMap: true
        },
        {
          slug: 'chennai-margazhi-2026',
          title: 'Chennai Margazhi Symphony Night',
          venue: 'Music Academy, Chennai',
          cat: 'music',
          iso: '2026-12-27T13:00:00Z',
          vtz: 'Asia/Kolkata',
          currency: 'INR',
          priceFrom: 2100,
          priceText: 'From ₹2,100',
          img: '../assets/hero-symphony.jpg',
          tag: 'Reserved Auditorium',
          tagCls: 'badge-gold',
          isFree: false,
          isCharity: false,
          isPrivate: false,
          passcode: '',
          capacity: 946,
          sold: 518,
          status: 'published',
          hasSeatMap: true
        },
        {
          slug: 'london-festival-2026',
          title: 'London Bollywood & Folk Fusion Night',
          venue: 'Troxy Hall, London',
          cat: 'music',
          iso: '2026-12-12T18:30:00Z',
          vtz: 'Europe/London',
          currency: 'GBP',
          priceFrom: 28,
          priceText: 'From £28.00',
          img: '../assets/event-festival.jpg',
          tag: 'Family Packs',
          tagCls: 'badge-slate',
          isFree: false,
          isCharity: false,
          isPrivate: false,
          passcode: '',
          capacity: 9492,
          sold: 2310,
          status: 'published',
          hasSeatMap: true
        }
      ],
      promos: [
        { code: 'EARLY15', label: '15% Early Bird', type: 'pct', value: 15, used: 42, max: 200, active: true },
        { code: 'CHARITY10', label: '10% Patron Waiver', type: 'pct', value: 10, used: 18, max: 100, active: true }
      ],
      teamMembers: [
        { name: 'Ranjith Silva', email: 'ops@smokearts.org', role: 'Box Office Admin', status: 'Active' },
        { name: 'Maya K.', email: 'maya.k@smokearts.org', role: 'Door Scanner', status: 'Active' }
      ],
      gateDevices: [
        { id: 'DEV-01', name: 'Gate A Handheld 01', zone: 'Royal Albert Hall · Gate A', status: 'Online', battery: '92%' },
        { id: 'DEV-02', name: 'North Door Tablet', zone: 'Royal Albert Hall · North Door', status: 'Offline Sync', battery: '68%' }
      ],
      bannedEmails: [
        { pattern: 'scalper@baddomain.com', kind: 'email', reason: 'Ticket Scalping / Bot Risk', added: '28 Nov 2026', expiry: 'Permanent', by: 'Ranjith Silva', status: 'Active' },
        { pattern: '*@baddomain.com', kind: 'domain', reason: 'Chargeback Abuse Domain', added: '20 Nov 2026', expiry: '20 May 2027', by: 'Ananya Patel', status: 'Active' },
        { pattern: 'old.test@example.org', kind: 'expired', reason: 'Dispute Settled', added: '12 Oct 2026', expiry: '12 Nov 2026', by: 'Ananya Patel', status: 'Expired' }
      ],
      orders: [
        {
          id: 'RXT-2026-000125',
          buyer: 'Ananya Patel',
          email: 'ananya.patel@example.co.uk',
          eventKey: 'autumn-gala-2026',
          eventName: 'Autumn Gala & Symphonic Sessions',
          venue: 'Royal Albert Hall, London',
          iso: '2026-11-20T19:30:00Z',
          venueTz: 'Europe/London',
          qty: 2,
          currency: 'GBP',
          total: 292.96,
          refundedTotal: 0,
          totalText: '£292.96',
          paymentMethod: 'Stripe Card',
          inventoryCounted: true,
          status: 'Paid',
          createdAt: relOrderDate(0, '10:22'),
          tickets: [
            { ticketNumber: '0000125', barcode: '0400000000015', code: 'RXT1:AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8', label: 'B7', category: 'Royal VIP Box', attendee: 'Ananya Patel', admitted: false, gateTime: '' },
            { ticketNumber: '0000126', barcode: '0400000000022', code: 'RXT1:BBECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh9', label: 'B8', category: 'Royal VIP Box', attendee: 'Rohan Patel', admitted: true, gateTime: '19:02:14' }
          ]
        },
        {
          id: 'RXT-2026-000124',
          buyer: 'David Mensah',
          email: 'david.mensah@example.com',
          eventKey: 'autumn-gala-2026',
          eventName: 'Autumn Gala & Symphonic Sessions',
          venue: 'Royal Albert Hall, London',
          iso: '2026-11-20T19:30:00Z',
          venueTz: 'Europe/London',
          qty: 1,
          currency: 'GBP',
          total: 182.38,
          refundedTotal: 0,
          totalText: '£182.38',
          paymentMethod: 'Offline BACS',
          inventoryCounted: false,
          status: 'Awaiting Bank Transfer',
          createdAt: relOrderDate(12, '09:40'),
          tickets: [
            { ticketNumber: '0000124', barcode: '0400000000039', code: 'RXT1:CCECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHiA', label: 'Family Pack #1', category: 'Family 4-Pack', attendee: 'David Mensah', admitted: false, gateTime: '' }
          ]
        },
        {
          id: 'RXT-2026-000123',
          buyer: 'Ananya Patel',
          email: 'ananya.patel@example.co.uk',
          eventKey: 'winter-carols-2026',
          eventName: 'Winter Community Carols',
          venue: 'Symphony Hall, Birmingham',
          iso: '2026-12-20T17:00:00Z',
          venueTz: 'Europe/London',
          qty: 2,
          currency: 'GBP',
          total: 0,
          refundedTotal: 0,
          totalText: 'FREE (£0.00)',
          paymentMethod: 'Free Order',
          inventoryCounted: true,
          status: 'Paid (£0 Fee)',
          createdAt: relOrderDate(42, '18:05'),
          tickets: [
            { ticketNumber: '0000123', barcode: '0400000000046', code: 'RXT1:DDECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHiB', label: 'General #1', category: 'Free Admission', attendee: 'Ananya Patel', admitted: false, gateTime: '' }
          ]
        }
      ],
      priorityRegistrations: [],
      enquiries: [],
      scanAlerts: [
        { id: 'SA-101', ticketNumber: '0000126', barcode: '0400000000022', gates: 'North Gate & South Door', note: 'Dual Offline Sync (6s)', resolved: false }
      ],
      auditLogs: [
        { ts: '2026-12-17 09:14:22Z', req: 'act_812a', actor: 'Ranjith Silva (Admin)', action: 'Added email block rule for scalper@baddomain.com', org: 'Smoke Arts', outcome: 'Applied' },
        { ts: '2026-12-17 09:10:08Z', req: 'act_810f', actor: 'Platform Staff', action: 'Verified 30% charity fee discount for Smoke Arts', org: 'Smoke Arts', outcome: 'Approved' },
        { ts: '2026-12-17 09:02:44Z', req: 'act_809c', actor: 'Stripe Payment', action: 'Confirmed order #RXT-2026-000125 (Autumn Gala)', org: 'Smoke Arts', outcome: 'Paid' }
      ],
      privacy: {
        emailMarketing: true,
        smsMarketing: false,
        whatsappMarketing: false,
        legalHoldActive: true
      },
      locale: {
        country: 'GB',
        currency: 'GBP',
        timezone: 'Europe/London'
      },
      cookieConsent: {
        consentId: '',
        boxOfficeScope: 'Roxsel Platform · /o/smoke-arts',
        policyVersion: 'v4.0 (Dec 2026)',
        source: '',
        accepted: false,
        mode: '',
        necessary: true,
        functional: false,
        analytics: false,
        marketing: false,
        thirdParty: false,
        savedAt: null
      },
      boxOffice: {
        name: 'Smoke Arts Charitable Trust',
        slug: 'smoke-arts',
        contactEmail: 'tickets@smokearts.org',
        country: 'GB',
        currency: 'GBP',
        annualTickets: '2k to 10k',
        freeOnly: false,
        designTheme: 'Base',
        customLogo: '',
        customDomain: '',
        dateFmt: 'DD/MM/YYYY',
        timeFmt: '24-hour',
        weekStart: 'Monday',
        showTz: 'Always show timezone',
        lang: 'en-GB',
        holdMinutes: 15,
        orderFee: 1.50,
        taxLabel: 'VAT (20%)',
        taxMode: 'Inclusive',
        emailTemplate: 'Default confirmation email with QR + EAN-13 credentials',
        tplEventConfirm: 'Event "{{event_name}}" published on {{date_uk}} ({{timezone}}). Live storefront link: {{event_url}}.',
        tplOrderConfirm: 'Your tickets for {{event_name}} are ready — Order #{{order_number}}. Show your QR or EAN-13 pass at the gate.',
        tplPrivateInvite: 'You are invited to {{event_name}} with Priority Access code {{invite_code}}. Claim seats before {{release_end}}.',
        tplInviteReminder: 'Reminder: Your Priority Access window for {{event_name}} closes soon ({{release_end}}).'
      },
      barcodeConfig: {
        defaultCountryFormats: { GB: 'ean13', US: 'upca', IE: 'ean13', EU: 'ean13', AU: 'ean13', LK: 'ean13', IN: 'ean13' },
        qrModel: 2,
        orgOverrides: {}
      },
      moduleControls: {
        global: { priorityAccess: false, resale: true, support: true },
        orgGrants: { 'ops@smokearts.org': { priorityAccess: true, resale: true, support: true } },
        orgSwitches: { 'ops@smokearts.org': { priorityAccess: true, resale: true, support: true } },
        waitlistQuotaPerOrg: 5000
      },
      promoTemplates: [
        { id: 'TPL-EARLY-PCT', name: 'Early Bird Percentage Off', type: 'pct', defaultValue: 15, minVal: 5, maxVal: 50, scope: 'All Paid Tiers', approved: true },
        { id: 'TPL-PATRON-PCT', name: 'Patron / Member Discount', type: 'pct', defaultValue: 10, minVal: 5, maxVal: 40, scope: 'Category Specific', approved: true },
        { id: 'TPL-FIXED-GBP', name: 'Fixed Ticket Reduction (£)', type: 'fixed', defaultValue: 5, minVal: 1, maxVal: 50, scope: 'Standard & VIP', approved: true },
        { id: 'TPL-GROUP-BOGO', name: 'Group Offer (Buy X Get Y Free)', type: 'bogo', defaultValue: 1, minVal: 1, maxVal: 3, scope: 'GA / Family Packs', approved: true }
      ],
      globalDocuments: [
        { id: 'DOC-TERMS', purpose: 'Platform Terms of Service', version: 'v4.2', updated: '2026-12-24', mandatory: true, summary: 'Mandatory contractual terms governing ticket sales and buyer obligations.' },
        { id: 'DOC-PRIVACY', purpose: 'Global Privacy & Cookie Notice', version: 'v4.0', updated: '2026-12-24', mandatory: true, summary: 'ICO / UK GDPR / EU / US / AU privacy statement separating platform and organiser processing.' },
        { id: 'DOC-SVC-AGR', purpose: 'Organiser Service Agreement', version: 'v5.0', updated: '2026-12-28', mandatory: true, summary: 'Reflects 28 Dec Flat Event-Type Fee Schedule (£0 Free · £0.50 GA · £1.00 Seated).' }
      ],
      resaleListings: [
        { id: 'RSL-401', eventKey: 'autumn-gala-2026', eventName: 'Autumn Gala & Symphonic Sessions', venue: 'Royal Albert Hall, London', iso: '2026-11-20T19:30:00Z', vtz: 'Europe/London', currency: 'GBP', category: 'Stalls Orchestra', seatLabel: 'Row G Seat 14', faceValue: 55.00, askPrice: 52.00, sellerMask: 'M***w@example.co.uk', status: 'Available' },
        { id: 'RSL-402', eventKey: 'autumn-gala-2026', eventName: 'Autumn Gala & Symphonic Sessions', venue: 'Royal Albert Hall, London', iso: '2026-11-20T19:30:00Z', vtz: 'Europe/London', currency: 'GBP', category: 'Royal VIP Box', seatLabel: 'Box C Seat 03', faceValue: 110.00, askPrice: 110.00, sellerMask: 'P***a@example.co.uk', status: 'Available' },
        { id: 'RSL-403', eventKey: 'london-festival-2026', eventName: 'London Bollywood & Folk Fusion Night', venue: 'Troxy Hall, London', iso: '2026-12-12T18:30:00Z', vtz: 'Europe/London', currency: 'GBP', category: 'Grand Circle', seatLabel: 'Circle Row D Seat 08', faceValue: 34.00, askPrice: 30.00, sellerMask: 'S***n@example.co.uk', status: 'Available' }
      ],
      helpCases: [
        { id: 'HLP-901', actor: 'ananya.patel@example.co.uk', topic: 'Seat transfer query', summary: 'Buyer asked how to transfer Row G seat via My Tickets.', status: 'Open', updated: '2026-12-27T11:20:00Z' },
        { id: 'HLP-902', actor: 'ops@smokearts.org', topic: 'Enable Priority Access request', summary: 'Smoke Arts requested Priority Access & Resale access for Spring 2027 Gala.', status: 'In Review', updated: '2026-12-28T09:10:00Z' }
      ]
    };
  }

  function load() {
    var def = defaultState();
    var best = null;
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && Number(p.schemaVersion || 0) >= 3 && Array.isArray(p.events) && Array.isArray(p.orders)) best = p;
      }
    } catch (e) {}
    try {
      if (typeof window !== 'undefined' && typeof window.name === 'string' && window.name.indexOf('ROXSEL_DB4:') === 0) {
        var wp = JSON.parse(window.name.slice(11));
        if (wp && Number(wp.schemaVersion || 0) >= 3 && Array.isArray(wp.events) && Array.isArray(wp.orders)) {
          if (!best || Number(wp._savedAt || 0) > Number(best._savedAt || 0)) best = wp;
        }
      }
    } catch (e) {}
    if (best) {
      if (Number(best.schemaVersion || 0) < 4 || String((best.pricingConfig && best.pricingConfig.version) || '').indexOf('v4') >= 0) {
        best.schemaVersion = 4;
        best.pricingConfig = Object.assign({}, def.pricingConfig);
        best.orders = best.orders || def.orders;
        if (Array.isArray(best.orders)) {
          var byId = {};
          def.orders.forEach(function(o) { byId[o.id] = o.createdAt; });
          best.orders.forEach(function(o) { if (byId[o.id]) o.createdAt = byId[o.id]; });
        }
      }
      best.sessions = Object.assign({}, def.sessions, best.sessions || {});
      best.pricingConfig = Object.assign({}, def.pricingConfig, best.pricingConfig || {});
      best.organiserJourneys = (best.organiserJourneys && typeof best.organiserJourneys === 'object') ? best.organiserJourneys : def.organiserJourneys;
      best.accountRegistry = (best.accountRegistry && typeof best.accountRegistry === 'object') ? best.accountRegistry : def.accountRegistry;
      best.priorityRegistrations = Array.isArray(best.priorityRegistrations) ? best.priorityRegistrations : [];
      best.enquiries = Array.isArray(best.enquiries) ? best.enquiries : [];
      best.scanAlerts = Array.isArray(best.scanAlerts) ? best.scanAlerts : def.scanAlerts;
      best.teamMembers = Array.isArray(best.teamMembers) ? best.teamMembers : def.teamMembers;
      best.gateDevices = Array.isArray(best.gateDevices) ? best.gateDevices : def.gateDevices;
      best.userTypes = Array.isArray(best.userTypes) ? best.userTypes : [];
      best.boxOffice = Object.assign({}, def.boxOffice, best.boxOffice || {});
      best.locale = Object.assign({}, def.locale, best.locale || {});
      best.barcodeConfig = Object.assign({}, def.barcodeConfig, best.barcodeConfig || {});
      best.moduleControls = Object.assign({}, def.moduleControls, best.moduleControls || {});
      best.promoTemplates = Array.isArray(best.promoTemplates) ? best.promoTemplates : def.promoTemplates;
      best.globalDocuments = Array.isArray(best.globalDocuments) ? best.globalDocuments : def.globalDocuments;
      best.resaleListings = Array.isArray(best.resaleListings) ? best.resaleListings : def.resaleListings;
      best.helpCases = Array.isArray(best.helpCases) ? best.helpCases : def.helpCases;
      return best;
    }
    return def;
  }

  function save(st) {
    st._savedAt = Date.now();
    var raw = '';
    try { raw = JSON.stringify(st); } catch (e) {}
    try { if (raw) localStorage.setItem(STORE_KEY, raw); } catch (e) {}
    try { if (raw && typeof window !== 'undefined') window.name = 'ROXSEL_DB4:' + raw; } catch (e) {}
    return st;
  }

  function logAudit(st, actor, action, outcome) {
    var now = new Date().toISOString().replace('T', ' ').slice(0, 19) + 'Z';
    st.auditLogs.unshift({
      ts: now,
      req: 'act_' + Math.floor(1000 + Math.random() * 9000),
      actor: actor,
      action: action,
      org: (st.boxOffice && st.boxOffice.name) || 'Smoke Arts',
      outcome: outcome || 'Recorded'
    });
  }

  var JOURNEY_STEP_DEFS = [
    ['organisation', 'Organisation details', 'Save your organisation name, country, and box office profile.', './onboarding.html'],
    ['contact', 'Contact details', 'Confirm an operational and buyer support email address.', ''],
    ['identity', 'Organisation verification', 'Complete identity or charity eligibility verification.', ''],
    ['settings', 'Box office settings', 'Save validated timezone, date/time, and storefront defaults.', './settings-basics.html'],
    ['billing', 'Billing method & consent', 'Confirm a tokenised billing method and PAYG fallback consent.', ''],
    ['gateway', 'Payment gateway', 'Connect Stripe Connect or choose Roxsel managed gateway.', './settings-payments.html'],
    ['bank', 'Payout / bank details', 'Verify a masked settlement bank account for payouts.', '']
  ];

  var JOURNEY_RULES = {
    free: ['organisation', 'contact', 'identity', 'settings'],
    paid: ['organisation', 'contact', 'identity', 'settings', 'billing', 'gateway', 'bank'],
    credits: ['organisation', 'billing'],
    payout: ['identity', 'gateway', 'bank']
  };

  window.RoxselStore = {
    getState: function() { return load(); },
    reset: function() {
      try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(LEGACY_KEY); } catch (e) {}
      var d = defaultState();
      return save(d);
    },

    calcEan13CheckDigit: calcEan13CheckDigit,
    makeEan13: makeEan13,
    isValidEan13: isValidEan13,
    makeQrToken: makeQrToken,
    isValidQrToken: isValidQrToken,
    formatCurrencyAmount: formatCurrencyAmount,
    FX: FX,

    getPricingConfig: function() {
      var st = load();
      return Object.assign({}, defaultState().pricingConfig, st.pricingConfig || {});
    },
    savePricingConfig: function(patch, actor) {
      var st = load();
      var next = Object.assign({}, defaultState().pricingConfig, st.pricingConfig || {}, patch || {});
      ['freeFee', 'paygTicketFee', 'paygSeatFee', 'customDesignFee', 'printedFee', 'eventProAnnualThreshold', 'roxselProcessingBps', 'roxselProcessingFixed', 'charityDiscountPct', 'vatPct', 'domainFee'].forEach(function(k) {
        var n = Number(next[k]);
        if (!isFinite(n) || n < 0) next[k] = defaultState().pricingConfig[k];
      });
      next.effectiveDate = new Date().toISOString().slice(0, 10);
      st.pricingConfig = next;
      logAudit(st, actor || 'Platform Super Admin', 'Updated pricing configuration (' + (st.pricingConfig.version || 'UK-draft-v5-combined-processing') + '): GA £' + Number(st.pricingConfig.paygTicketFee).toFixed(2) + ', Seated £' + Number(st.pricingConfig.paygSeatFee).toFixed(2), 'Published');
      save(st);
      try { document.dispatchEvent(new CustomEvent('roxsel:pricingchange', { detail: st.pricingConfig })); } catch (e) {}
      return st.pricingConfig;
    },
    formatFeeGbp: function(amount) {
      return '£' + Number(amount || 0).toFixed(2);
    },

    getJourneyStepDefs: function() { return JOURNEY_STEP_DEFS.slice(); },
    getJourneyAccounts: function() {
      var st = load();
      var keys = Object.keys(st.organiserJourneys || {});
      Object.keys(st.accountRegistry || {}).forEach(function(em) {
        if (st.accountRegistry[em] && st.accountRegistry[em].hasBoxOffice && keys.indexOf(em) < 0) keys.push(em);
      });
      return keys.length ? keys : ['ops@smokearts.org'];
    },
    getJourneyState: function(email) {
      var st = load();
      var em = String(email || (st.sessions && st.sessions.organiser && st.sessions.organiser.email) || 'ops@smokearts.org').toLowerCase();
      return (st.organiserJourneys && st.organiserJourneys[em]) || { steps: {}, history: [] };
    },
    recordJourneyStep: function(stepId, status, detail, email, actor) {
      var st = load();
      var em = String(email || (st.sessions && st.sessions.organiser && st.sessions.organiser.email) || st.activeRoleEmail || 'ops@smokearts.org').toLowerCase();
      st.organiserJourneys = (st.organiserJourneys && typeof st.organiserJourneys === 'object') ? st.organiserJourneys : {};
      var j = st.organiserJourneys[em] || { steps: {}, history: [] };
      var prev = (j.steps[stepId] && j.steps[stepId].status) || 'Not started';
      var at = new Date().toISOString();
      if (stepId !== 'activity') j.steps[stepId] = { status: status, at: at, detail: detail || '' };
      j.history.unshift({ at: at, actor: actor || em, id: stepId, from: prev, to: status, detail: detail || '' });
      st.organiserJourneys[em] = j;
      logAudit(st, actor || em, 'Journey step "' + stepId + '": ' + prev + ' → ' + status + (detail ? ' (' + detail + ')' : ''), status);
      save(st);
      return j;
    },
    getMissingForAction: function(action, email) {
      var j = this.getJourneyState(email);
      var req = JOURNEY_RULES[action] || [];
      return req.filter(function(k) { return !j.steps[k] || j.steps[k].status !== 'Complete'; }).map(function(k) {
        var found = JOURNEY_STEP_DEFS.find(function(x) { return x[0] === k; });
        return found ? found[1] : k;
      });
    },

    // Strict registry check (H-7 fix: no wildcard email escalation)
    hasBoxOfficeForEmail: function(email) {
      var em = String(email || '').trim().toLowerCase();
      if (!em) return false;
      if (em === 'ops@smokearts.org') return true;
      var st = load();
      var reg = (st.accountRegistry && st.accountRegistry[em]) || null;
      return !!(reg && reg.hasBoxOffice);
    },

    slugifyEventUrl: slugifyEventUrl,
    getEvents: function() { return load().events; },
    getEvent: function(slug) {
      var evs = load().events;
      return evs.find(function(e) { return e.slug === slug; }) || evs[0];
    },
    addEvent: function(ev) {
      var st = load();
      var priceNum = Number(ev.price || 0);
      var cur = ev.currency || 'GBP';
      var sym = CUR_SYM[cur] || '£';
      var isFree = priceNum <= 0;
      var status = (ev.status === 'Draft' || ev.status === 'incomplete') ? 'incomplete' : (ev.status || 'published');
      var seq = Number(st.nextEventSeq || 106);
      st.nextEventSeq = seq + 1;
      var safeSlug = ev.slug ? slugifyEventUrl(ev.slug, '') : slugifyEventUrl(ev.title, seq);
      var newEv = {
        slug: safeSlug,
        title: ev.title || 'Untitled Event',
        venue: ev.venue || 'TBC',
        cat: isFree ? 'free' : 'music',
        iso: ev.iso || null,
        endIso: ev.endIso || null,
        vtz: ev.vtz || 'Europe/London',
        currency: cur,
        priceFrom: priceNum,
        priceText: isFree ? 'FREE (' + sym + '0.00)' : ('From ' + sym + priceNum.toFixed(cur === 'LKR' || cur === 'INR' ? 0 : 2)),
        img: '../assets/hero-symphony.jpg',
        tag: isFree ? 'Free Admission · £0 Fee' : (ev.passcode ? 'Private Passcode' : (status === 'incomplete' ? 'Incomplete Draft' : 'New Event')),
        tagCls: status === 'incomplete' ? 'badge-slate' : (isFree ? 'badge-green' : 'badge-gold'),
        isFree: isFree,
        isCharity: st.charityApproved,
        isPrivate: !!ev.passcode,
        passcode: ev.passcode || '',
        capacity: Math.max(1, Number(ev.capacity || 500)),
        sold: 0,
        status: status,
        description: ev.description || '',
        hasSeatMap: ev.hasSeatMap !== false,
        customDesign: !!ev.customDesign,
        ticketTiers: Array.isArray(ev.ticketTiers) ? ev.ticketTiers : [
          { id: 't1', name: isFree ? 'Free Admission' : (ev.hasSeatMap !== false ? 'Reserved Seating' : 'General Admission'), kind: ev.hasSeatMap !== false ? 'seat' : 'ga', price: priceNum, cap: Math.max(1, Number(ev.capacity || 500)), sold: 0, mealOption: 'None' }
        ]
      };
      st.events.unshift(newEv);
      logAudit(st, (st.sessions.organiser && st.sessions.organiser.email) || 'Organiser Studio', (status === 'incomplete' ? 'Saved draft event: ' : 'Published event: ') + newEv.title + ' (' + newEv.priceText + ', slug /' + safeSlug + ')', status);
      save(st);
      return newEv;
    },
    updateEvent: function(slug, patch) {
      var st = load();
      var ev = st.events.find(function(e) { return e.slug === slug; });
      if (!ev) return { error: 'Event not found' };
      var hasSales = Number(ev.sold || 0) > 0;
      if (patch.title) ev.title = String(patch.title).trim();
      if (patch.venue) ev.venue = String(patch.venue).trim();
      if (patch.vtz) ev.vtz = String(patch.vtz).trim();
      if (patch.iso !== undefined) ev.iso = patch.iso;
      if (patch.endIso !== undefined) ev.endIso = patch.endIso;
      if (patch.description !== undefined) ev.description = String(patch.description || '');
      if (patch.passcode !== undefined) { ev.passcode = String(patch.passcode || ''); ev.isPrivate = !!ev.passcode; }
      if (patch.status) ev.status = (patch.status === 'incomplete' || patch.status === 'Draft') ? 'incomplete' : 'published';
      if (patch.customDesign !== undefined) ev.customDesign = !!patch.customDesign;
      if (Array.isArray(patch.ticketTiers) && patch.ticketTiers.length) ev.ticketTiers = patch.ticketTiers;
      if (patch.capacity !== undefined) {
        var reqCap = Math.max(Number(ev.sold || 0), Number(patch.capacity || 1));
        ev.capacity = reqCap;
      }
      if (!hasSales && patch.price !== undefined) {
        var p = Number(patch.price || 0);
        var cur = ev.currency || 'GBP';
        var sym = CUR_SYM[cur] || '£';
        ev.priceFrom = p;
        ev.isFree = p <= 0;
        ev.cat = ev.isFree ? 'free' : 'music';
        ev.priceText = ev.isFree ? 'FREE (' + sym + '0.00)' : ('From ' + sym + p.toFixed(cur === 'LKR' || cur === 'INR' ? 0 : 2));
      }
      if (!hasSales && patch.hasSeatMap !== undefined) ev.hasSeatMap = !!patch.hasSeatMap;
      logAudit(st, (st.sessions.organiser && st.sessions.organiser.email) || 'Organiser Studio', 'Updated event: ' + ev.title + (hasSales ? ' (core commercial pricing locked after sales)' : ''), ev.status);
      save(st);
      return ev;
    },

    // Promos (H-9 fix: enforces usage cap)
    findPromo: function(code) {
      var c = String(code || '').trim().toUpperCase();
      if (!c) return null;
      return load().promos.find(function(p) {
        if (p.code !== c || !p.active) return false;
        var mx = Number(p.max || 0);
        return mx <= 0 || Number(p.used || 0) < mx;
      }) || null;
    },
    getPromos: function() { return load().promos; },
    addPromo: function(code, label, maxUses) {
      var st = load();
      var c = String(code || '').trim().toUpperCase();
      if (!c) return null;
      var pctMatch = String(label || '').match(/(\\d+)/);
      var pct = pctMatch ? Math.min(90, Math.max(1, parseInt(pctMatch[1], 10))) : 20;
      var existing = st.promos.find(function(p) { return p.code === c; });
      if (existing) {
        existing.label = label || (pct + '% Off');
        existing.value = pct;
        existing.max = Math.max(1, Number(maxUses || existing.max || 100));
        existing.active = true;
        save(st);
        return existing;
      }
      var row = { code: c, label: label || (pct + '% Off'), type: 'pct', value: pct, used: 0, max: Math.max(1, Number(maxUses || 100)), active: true };
      st.promos.unshift(row);
      logAudit(st, 'Organiser Studio', 'Created promo code ' + c + ' (' + pct + '% off)', 'Active');
      save(st);
      return row;
    },

    // Banned Emails (deduplicated + expiry status check)
    isEmailBanned: function(email) {
      var v = String(email || '').trim().toLowerCase();
      if (!v) return false;
      var today = new Date().toISOString().slice(0, 10);
      return load().bannedEmails.some(function(b) {
        if (b.status !== 'Active') return false;
        if (b.expiry && b.expiry !== 'Permanent') {
          var d = new Date(b.expiry);
          if (!isNaN(d.getTime()) && d.toISOString().slice(0, 10) < today) return false;
        }
        var pat = String(b.pattern || '').toLowerCase();
        if (pat.indexOf('*@') === 0) return v.endsWith(pat.slice(1));
        return v === pat;
      });
    },
    getBans: function() { return load().bannedEmails; },
    addBan: function(pattern, reason, expiry) {
      var st = load();
      var clean = String(pattern || '').trim().toLowerCase();
      if (!clean) return null;
      if (st.bannedEmails.some(function(b) { return b.pattern.toLowerCase() === clean && b.status === 'Active'; })) {
        return { error: 'This email or domain is already blocked.' };
      }
      var expStr = expiry || 'Permanent';
      var status = 'Active';
      if (expStr !== 'Permanent') {
        var dt = new Date(expStr);
        if (!isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) < new Date().toISOString().slice(0, 10)) {
          status = 'Expired';
        }
      }
      var item = {
        pattern: clean,
        kind: clean.indexOf('*@') === 0 ? 'domain' : 'email',
        reason: reason || 'Security Restriction',
        added: window.rxFormatDateUk(new Date().toISOString()).slice(0, 11),
        expiry: expStr,
        by: 'Box Office Admin',
        status: status
      };
      st.bannedEmails.unshift(item);
      logAudit(st, 'Box Office Admin', 'Blocked email/domain ' + clean + ' (' + status + ')', status);
      save(st);
      return item;
    },
    removeBan: function(pattern) {
      var st = load();
      var clean = String(pattern || '').trim().toLowerCase();
      st.bannedEmails = st.bannedEmails.filter(function(b) { return b.pattern.toLowerCase() !== clean; });
      logAudit(st, 'Box Office Admin', 'Removed block rule for ' + clean, 'Removed');
      save(st);
      return st.bannedEmails;
    },

    // Persisted Team & Scanner Devices (M-4 fix)
    getTeam: function() { return load().teamMembers || []; },
    addTeamMember: function(name, email, role) {
      var st = load();
      st.teamMembers = Array.isArray(st.teamMembers) ? st.teamMembers : [];
      var em = String(email || '').trim().toLowerCase();
      if (!em || st.teamMembers.some(function(m) { return m.email.toLowerCase() === em; })) return null;
      var rec = { name: name || em.split('@')[0], email: em, role: role || 'Door Scanner', status: 'Invited' };
      st.teamMembers.push(rec);
      logAudit(st, 'Box Office Admin', 'Invited team member ' + em + ' (' + rec.role + ')', 'Invited');
      save(st);
      return rec;
    },
    removeTeamMember: function(email) {
      var st = load();
      var em = String(email || '').trim().toLowerCase();
      st.teamMembers = (st.teamMembers || []).filter(function(m) { return m.email.toLowerCase() !== em; });
      logAudit(st, 'Box Office Admin', 'Removed team member ' + em, 'Removed');
      save(st);
      return st.teamMembers;
    },
    getDevices: function() { return load().gateDevices || []; },
    addDevice: function(name, zone) {
      var st = load();
      st.gateDevices = Array.isArray(st.gateDevices) ? st.gateDevices : [];
      var id = 'DEV-' + String(st.gateDevices.length + 1).padStart(2, '0');
      var rec = { id: id, name: name || ('Scanner ' + id), zone: zone || 'Main Gate', status: 'Online', battery: '100%' };
      st.gateDevices.push(rec);
      logAudit(st, 'Gatekeeper Supervisor', 'Paired handheld device ' + rec.name, 'Online');
      save(st);
      return rec;
    },
    removeDevice: function(id) {
      var st = load();
      st.gateDevices = (st.gateDevices || []).filter(function(d) { return d.id !== id; });
      logAudit(st, 'Gatekeeper Supervisor', 'Unpaired handheld device ' + id, 'Removed');
      save(st);
      return st.gateDevices;
    },

    // Orders & Compensating Refunds (C-2, H-9, M-1 fixes)
    getOrders: function() { return load().orders; },
    findOrdersByEmail: function(email) {
      var e = String(email || '').trim().toLowerCase();
      if (!e) return [];
      return load().orders.filter(function(o) { return String(o.email || '').toLowerCase() === e; });
    },
    placeOrder: function(orderInput) {
      var st = load();
      var evKey = orderInput.eventKey || 'autumn-gala-2026';
      var evObj = st.events.find(function(e) { return e.slug === evKey; }) || null;
      var seatList = Array.isArray(orderInput.seats) ? orderInput.seats : [];
      var reqQty = seatList.length;

      if (evObj && Number(evObj.capacity || 0) > 0 && reqQty > 0) {
        var remainingCap = Math.max(0, Number(evObj.capacity) - Number(evObj.sold || 0));
        if (reqQty > remainingCap) {
          return { error: remainingCap === 0 ? 'This event is sold out.' : ('Only ' + remainingCap + ' ticket(s) remaining for ' + evObj.title + '.'), soldOut: remainingCap === 0 };
        }
      }

      var ordSeq = Number(st.nextOrderSeq || 126);
      st.nextOrderSeq = ordSeq + 1;
      var oid = orderInput.orderId || ('RXT-2026-' + String(ordSeq).padStart(6, '0'));
      var tixSeq = Number(st.nextTicketSeq || 128);
      var tickets = seatList.map(function(s, idx) {
        var seq = tixSeq + idx;
        var tNum = String(seq).padStart(7, '0');
        return {
          ticketNumber: tNum,
          barcode: makeEan13(seq),
          code: makeQrToken(oid + ':' + tNum),
          label: s.label || ('General #' + (idx + 1)),
          category: s.category || 'Standard',
          attendee: (orderInput.attendees && orderInput.attendees[idx]) || orderInput.buyer || 'Guest',
          admitted: false,
          gateTime: ''
        };
      });
      st.nextTicketSeq = tixSeq + Math.max(1, tickets.length);

      var isBacs = String(orderInput.paymentMethod || '').indexOf('BACS') >= 0 || String(orderInput.paymentMethod || '').indexOf('Bank') >= 0;
      var isFreeOrder = !!(evObj && evObj.isFree);
      var totalNum = isFreeOrder ? 0 : Math.max(0, Number(orderInput.totalNum || 0));
      var cur = orderInput.currency || (evObj && evObj.currency) || 'GBP';
      var status = orderInput.status || (totalNum === 0 ? 'Paid (£0 Fee)' : (isBacs ? 'Awaiting Bank Transfer' : 'Paid'));
      var counted = !isBacs && reqQty > 0;
      if (counted && evObj) {
        evObj.sold = Math.min(Number(evObj.capacity || 999999), Number(evObj.sold || 0) + reqQty);
      }

      var ord = {
        id: oid,
        buyer: orderInput.buyer || 'Ananya Patel',
        email: orderInput.email || 'ananya.patel@example.co.uk',
        eventKey: evKey,
        eventName: orderInput.eventName || (evObj && evObj.title) || 'Autumn Gala & Symphonic Sessions',
        venue: orderInput.venue || (evObj && evObj.venue) || 'Royal Albert Hall, London',
        iso: orderInput.iso || (evObj && evObj.iso) || '2026-11-20T19:30:00Z',
        venueTz: orderInput.venueTz || (evObj && evObj.vtz) || 'Europe/London',
        qty: tickets.length,
        currency: cur,
        total: totalNum,
        refundedTotal: 0,
        totalText: totalNum === 0 ? ('FREE (' + formatCurrencyAmount(0, cur) + ')') : (orderInput.totalText || formatCurrencyAmount(totalNum, cur)),
        paymentMethod: orderInput.paymentMethod || 'Stripe Card',
        channel: orderInput.channel || 'Online',
        promoPending: isBacs && orderInput.promo ? orderInput.promo : '',
        inventoryCounted: counted,
        status: status,
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        tickets: tickets
      };
      st.orders.unshift(ord);
      if (orderInput.promo && !isBacs) {
        st.promos.forEach(function(p) {
          if (p.code === orderInput.promo && (Number(p.max || 0) <= 0 || Number(p.used || 0) < Number(p.max))) {
            p.used += 1;
          }
        });
      }
      st.userTypes = Array.isArray(st.userTypes) ? st.userTypes : [];
      if (st.userTypes.indexOf('buyer') < 0) st.userTypes.push('buyer');
      logAudit(st, ord.buyer, 'Placed order #' + oid + ' (' + ord.totalText + ', ' + ord.channel + ')', ord.status);
      save(st);
      return ord;
    },
    confirmBacsOrder: function(orderId, actorName) {
      var st = load();
      var target = st.orders.find(function(o) { return o.id === orderId; });
      if (target && /awaiting/i.test(String(target.status || ''))) {
        target.status = 'Paid (BACS Confirmed)';
        if (!target.inventoryCounted && target.qty > 0) {
          var evObj = st.events.find(function(e) { return e.slug === target.eventKey; });
          if (evObj) evObj.sold = Math.min(Number(evObj.capacity || 999999), Number(evObj.sold || 0) + Number(target.qty || 0));
          target.inventoryCounted = true;
        }
        if (target.promoPending) {
          st.promos.forEach(function(p) {
            if (p.code === target.promoPending && (Number(p.max || 0) <= 0 || Number(p.used || 0) < Number(p.max))) p.used += 1;
          });
          target.promoPending = '';
        }
        logAudit(st, actorName || 'Box Office Staff', 'Confirmed bank transfer for #' + orderId, 'Passes Issued');
        save(st);
      }
      return target;
    },
    refundOrder: function(orderId, refundAmount, reason, actorName) {
      var st = load();
      var target = st.orders.find(function(o) { return o.id === orderId; });
      if (!target) return { ok: false, error: 'Order not found' };
      var cur = target.currency || 'GBP';
      var total = Number(target.total || 0);
      var already = Number(target.refundedTotal || 0);
      var remaining = Math.max(0, +(total - already).toFixed(2));
      var amt = Number(refundAmount);
      if (!isFinite(amt) || amt <= 0) amt = remaining;
      if (amt > remaining + 0.001) return { ok: false, error: 'Refund exceeds remaining refundable balance (' + formatCurrencyAmount(remaining, cur) + ')' };
      target.refundedTotal = +(already + amt).toFixed(2);
      target.status = (target.refundedTotal >= total - 0.001) ? 'Refunded' : 'Partially Refunded';
      logAudit(st, actorName || 'Organiser Studio', 'Compensating refund of ' + formatCurrencyAmount(amt, cur) + ' on #' + orderId + ' (' + (reason || 'Customer requested') + ')', target.status);
      save(st);
      return { ok: true, order: target, refunded: amt };
    },

    getPriorityRegistrations: function(email) {
      var all = load().priorityRegistrations || [];
      if (!email) return all;
      var em = String(email).toLowerCase();
      return all.filter(function(r) { return String(r.email || '').toLowerCase() === em; });
    },
    addPriorityRegistration: function(entry) {
      var st = load();
      st.priorityRegistrations = Array.isArray(st.priorityRegistrations) ? st.priorityRegistrations : [];
      var em = String(entry.email || '').trim().toLowerCase();
      var evSlug = String(entry.eventSlug || '');
      if (st.priorityRegistrations.some(function(r) { return r.eventSlug === evSlug && r.email === em && r.status === 'Waiting'; })) {
        return { ok: false, error: 'You are already registered on the priority waitlist for this event.' };
      }
      var rec = {
        id: 'PA-' + Math.floor(1000 + Math.random() * 8999),
        eventSlug: evSlug,
        eventName: entry.eventName || evSlug,
        email: em,
        preference: entry.preference || 'Any available category',
        qty: Math.min(8, Math.max(1, Number(entry.qty || 1))),
        status: 'Waiting',
        createdAt: new Date().toISOString()
      };
      st.priorityRegistrations.unshift(rec);
      logAudit(st, em || 'buyer', 'Registered Priority Access interest for ' + rec.eventName + ' (' + rec.qty + ' × ' + rec.preference + ')', 'Waiting');
      save(st);
      return { ok: true, record: rec };
    },
    withdrawPriorityRegistration: function(id, email) {
      var st = load();
      var rec = (st.priorityRegistrations || []).find(function(r) { return r.id === id && (!email || r.email === String(email).toLowerCase()); });
      if (rec) {
        rec.status = 'Withdrawn';
        logAudit(st, rec.email || 'buyer', 'Withdrew Priority Access registration ' + rec.id, 'Withdrawn');
        save(st);
      }
      return rec;
    },

    addEnquiry: function(enq) {
      var st = load();
      st.enquiries = Array.isArray(st.enquiries) ? st.enquiries : [];
      var rec = {
        id: 'ENQ-' + Math.floor(1000 + Math.random() * 8999),
        name: enq.name || '',
        email: enq.email || '',
        type: enq.type || 'Book a demo',
        message: enq.message || '',
        createdAt: new Date().toISOString()
      };
      st.enquiries.unshift(rec);
      logAudit(st, rec.email || 'visitor', 'Submitted platform enquiry: ' + rec.type, 'Logged');
      save(st);
      return rec;
    },

    getScanAlerts: function() { return load().scanAlerts || []; },
    addScanAlert: function(ticketNumber, barcode, gates, note) {
      var st = load();
      st.scanAlerts = Array.isArray(st.scanAlerts) ? st.scanAlerts : [];
      var rec = {
        id: 'SA-' + Math.floor(100 + Math.random() * 900),
        ticketNumber: ticketNumber || 'Unknown',
        barcode: barcode || '',
        gates: gates || 'Offline Gate Queue',
        note: note || 'Queued offline check-in',
        resolved: false
      };
      st.scanAlerts.unshift(rec);
      logAudit(st, 'Gatekeeper Scanner', 'Logged offline scan alert ' + rec.id + ' (Ticket ' + rec.ticketNumber + ')', 'Pending');
      save(st);
      return rec;
    },
    resolveScanAlert: function(id) {
      var st = load();
      var a = (st.scanAlerts || []).find(function(x) { return x.id === id; });
      if (a) {
        a.resolved = true;
        logAudit(st, 'Organiser Studio', 'Resolved offline scan alert ' + id + ' (Ticket ' + a.ticketNumber + ')', 'Resolved');
        save(st);
      }
      return a;
    },

    getAllTickets: function() {
      var st = load();
      var list = [];
      st.orders.forEach(function(o) {
        (o.tickets || []).forEach(function(t) {
          list.push({
            ticketNumber: t.ticketNumber || '0000001',
            barcode: t.barcode || makeEan13(1),
            code: t.code,
            orderId: o.id,
            orderStatus: o.status,
            eventKey: o.eventKey,
            eventName: o.eventName,
            label: t.label,
            category: t.category,
            attendee: t.attendee,
            admitted: !!t.admitted,
            gateTime: t.gateTime || ''
          });
        });
      });
      return list;
    },
    // C-1 FIX: Blocks unpaid BACS / refunded / cancelled orders & enforces exact QR token validation
    scanPass: function(rawInput, isOverride, note) {
      var clean = String(rawInput || '').trim();
      if (!clean) return { ok: false, verdict: 'INVALID', reason: 'Empty credential' };

      var isNumeric = /^\\d+$/.test(clean);
      if (isNumeric) {
        if (clean.length !== 13) return { ok: false, verdict: 'INVALID', reason: 'EAN-13 length must be exactly 13 digits (got ' + clean.length + ')' };
        if (clean.slice(0, 2) !== '04') return { ok: false, verdict: 'INVALID', reason: 'Unauthorised EAN-13 prefix (must use internal prefix 04)' };
        if (!isValidEan13(clean)) return { ok: false, verdict: 'INVALID', reason: 'Invalid EAN-13 modulo-10 check digit' };
      } else if (clean.indexOf('RXT1:') === 0 && !isValidQrToken(clean)) {
        return { ok: false, verdict: 'INVALID', reason: 'Malformed RXT1 QR credential (expected 43 base64url characters)' };
      }

      var st = load();
      var targetOrder = null, targetTicket = null;
      for (var i = 0; i < st.orders.length; i++) {
        var o = st.orders[i];
        var t = (o.tickets || []).find(function(x) {
          return isNumeric ? x.barcode === clean : x.code === clean;
        });
        if (t) { targetOrder = o; targetTicket = t; break; }
      }
      if (!targetTicket) return { ok: false, verdict: 'INVALID', reason: 'Credential not found for this event' };

      var ordStatus = String(targetOrder.status || '');
      if (/refunded|cancelled/i.test(ordStatus) && !isOverride) {
        return { ok: false, verdict: 'REFUNDED / CANCELLED', reason: 'Order status is "' + ordStatus + '" — ticket invalidated', ticket: targetTicket, order: targetOrder };
      }
      if (/awaiting/i.test(ordStatus) && !isOverride) {
        return { ok: false, verdict: 'UNPAID (BACS)', reason: 'Order #' + targetOrder.id + ' is awaiting bank transfer confirmation', ticket: targetTicket, order: targetOrder };
      }

      var nowStr = new Date().toTimeString().slice(0, 8);
      if (targetTicket.admitted && !isOverride) {
        return { ok: false, verdict: 'ALREADY USED', ticket: targetTicket, order: targetOrder };
      }
      targetTicket.admitted = true;
      targetTicket.gateTime = nowStr;
      if (isOverride) {
        logAudit(st, 'Gatekeeper Supervisor', 'Override admission for Ticket #' + targetTicket.ticketNumber + ' (order ' + ordStatus + '): ' + (note || 'Verified ID'), 'Admitted');
      }
      save(st);
      return { ok: true, verdict: isOverride ? 'OVERRIDE ADMITTED' : 'ADMITTED', ticket: targetTicket, order: targetOrder, via: isNumeric ? 'EAN-13' : 'QR (RXT1)' };
    },
    resetGateScans: function() {
      var st = load();
      st.orders.forEach(function(o) {
        (o.tickets || []).forEach(function(t) {
          t.admitted = (t.ticketNumber === '0000126');
          t.gateTime = t.admitted ? '19:02:14' : '';
        });
      });
      save(st);
      return st;
    },

    setCharityApproved: function(approved, orgName) {
      var st = load();
      st.charityApproved = !!approved;
      logAudit(st, 'Platform Super Admin', (approved ? 'Approved' : 'Revoked') + ' ' + st.pricingConfig.charityDiscountPct + '% charity discount for ' + (orgName || 'Smoke Arts'), approved ? 'Approved' : 'Revoked');
      save(st);
      return st.charityApproved;
    },
    setVipTierOnSale: function(onSale) {
      var st = load();
      st.vipTierOnSale = !!onSale;
      logAudit(st, 'Organiser Mobile App', 'Set Royal VIP tier status to ' + (onSale ? 'ON SALE' : 'PAUSED'), 'Updated');
      save(st);
      return st.vipTierOnSale;
    },
    savePrivacy: function(patch) {
      var st = load();
      st.privacy = Object.assign({}, st.privacy, patch || {});
      save(st);
      return st.privacy;
    },

    getSession: function(portal) {
      var st = load();
      return (st.sessions && st.sessions[portal]) || null;
    },
    isAuthenticated: function(portal) {
      var st = load();
      if (!st.sessions || !st.sessions[portal]) return false;
      return st.sessions[portal].active === true;
    },
    loginPortal: function(portal, info) {
      var st = load();
      var def = defaultState().sessions;
      st.sessions = Object.assign({}, def, st.sessions || {});
      st.sessions[portal] = Object.assign({}, def[portal] || {}, info || {}, { active: true });
      var who = (info && (info.email || info.operator)) || portal;
      logAudit(st, who, portal + ' workspace session started', 'Signed In');
      save(st);
      return st.sessions[portal];
    },
    logoutPortal: function(portal, redirectHref) {
      var st = load();
      var def = defaultState().sessions;
      st.sessions = Object.assign({}, def, st.sessions || {});
      var prev = st.sessions[portal] || def[portal] || {};
      var who = prev.email || prev.operator || portal;
      st.sessions[portal] = Object.assign({}, prev, { active: false });
      if (portal === 'buyer' || portal === 'organiser') {
        st.sessions.buyer = Object.assign({}, st.sessions.buyer || def.buyer, { active: false, role: '', hasBoxOffice: false, userTypes: [] });
        st.sessions.organiser = Object.assign({}, st.sessions.organiser || def.organiser, { active: false, hasBoxOffice: false });
        st.activeRoleEmail = '';
        st.userTypes = [];
      }
      logAudit(st, who, 'Signed out of ' + portal + ' workspace', 'Locked');
      save(st);
      if (redirectHref && typeof window !== 'undefined') window.location.href = redirectHref;
      return st.sessions[portal];
    },
    getUserTypes: function() {
      var st = load();
      var out = Array.isArray(st.userTypes) ? st.userTypes.slice() : [];
      var add = function(t) { if (t && out.indexOf(t) < 0) out.push(t); };
      if (st.isSubscriber) add('subscriber');
      if (st.sessions && st.sessions.organiser && st.sessions.organiser.active) add('organiser');
      if (st.sessions && st.sessions.buyer && st.sessions.buyer.active) {
        if (st.sessions.buyer.role) add(st.sessions.buyer.role);
        if (st.sessions.buyer.hasBoxOffice) add('organiser');
      }
      return out;
    },
    subscribeNewsletter: function(email) {
      var st = load();
      var clean = String(email || '').trim().toLowerCase() || st.subscriberEmail || 'subscriber@example.com';
      st.isSubscriber = true;
      st.newsletterSubscribed = true;
      st.subscriberEmail = clean;
      st.userTypes = Array.isArray(st.userTypes) ? st.userTypes : [];
      if (st.userTypes.indexOf('subscriber') < 0) st.userTypes.push('subscriber');
      if (st.sessions && st.sessions.buyer && st.sessions.buyer.active) {
        st.sessions.buyer.isSubscriber = true;
        st.sessions.buyer.userTypes = st.userTypes.slice();
      }
      logAudit(st, clean, 'Subscribed to Roxsel newsletter updates', 'Subscribed');
      save(st);
      return { email: clean, isSubscriber: true, newsletterSubscribed: true, userTypes: st.userTypes.slice() };
    },
    loginUnified: function(info) {
      var st = load();
      var def = defaultState().sessions;
      st.sessions = Object.assign({}, def, st.sessions || {});
      var opts = info || {};
      var email = String(opts.email || 'ananya.patel@example.co.uk').trim();
      var emailLower = email.toLowerCase();
      var name = String(opts.name || '').trim() || email.split('@')[0];
      var provider = opts.provider || 'Email';

      var hasMatchingOrders = (st.orders || []).some(function(o) { return String(o.email || '').trim().toLowerCase() === emailLower; });
      var prevEmail = String(st.activeRoleEmail || '').trim().toLowerCase();
      var sameUser = !!(prevEmail && prevEmail === emailLower);
      var prevOrg = !!(sameUser && st.sessions.organiser && st.sessions.organiser.active);
      var prevTypes = sameUser && Array.isArray(st.userTypes) ? st.userTypes.slice() : [];
      var reg = (st.accountRegistry && st.accountRegistry[emailLower]) || null;
      var isKnownOrg = emailLower === 'ops@smokearts.org';
      var hasBoxOffice = !!(opts.hasBoxOffice || opts.role === 'organiser' || prevOrg || (reg && reg.hasBoxOffice) || isKnownOrg);
      var role = opts.role || (hasBoxOffice ? 'organiser' : (hasMatchingOrders ? 'buyer' : 'visitor'));
      var orgActive = !!(role === 'organiser' || opts.hasBoxOffice || hasBoxOffice);

      var types = prevTypes.slice();
      var addType = function(t) { if (t && types.indexOf(t) < 0) types.push(t); };
      if (Array.isArray(opts.userTypes)) opts.userTypes.forEach(addType);
      addType(role);
      if (hasMatchingOrders) addType('buyer');
      if (orgActive) {
        addType('organiser');
        st.accountRegistry = (st.accountRegistry && typeof st.accountRegistry === 'object') ? st.accountRegistry : {};
        st.accountRegistry[emailLower] = {
          hasBoxOffice: true,
          name: name,
          org: opts.org || (st.boxOffice && st.boxOffice.name) || def.organiser.org
        };
      }
      if (opts.isSubscriber || (st.isSubscriber && (!st.subscriberEmail || st.subscriberEmail.toLowerCase() === emailLower))) addType('subscriber');
      st.activeRoleEmail = email;
      st.userTypes = types;
      st.journeyLog = Object.assign({}, defaultState().journeyLog, st.journeyLog || {});
      var nowIso = new Date().toISOString();
      if (!st.journeyLog.visitorAt) st.journeyLog.visitorAt = nowIso;
      if (opts.termsAccepted && !st.journeyLog.termsAcceptedAt) st.journeyLog.termsAcceptedAt = nowIso;
      if ((role === 'buyer' || hasMatchingOrders) && !st.journeyLog.buyerAt) st.journeyLog.buyerAt = nowIso;
      if (orgActive && !st.journeyLog.organiserAt) st.journeyLog.organiserAt = nowIso;

      st.sessions.buyer = Object.assign({}, def.buyer, {
        email: email, name: name, role: orgActive ? 'organiser' : role,
        hasBoxOffice: orgActive, isSubscriber: !!(st.isSubscriber || types.indexOf('subscriber') >= 0),
        userTypes: types.slice(), provider: provider, active: true
      });
      if (orgActive) {
        st.sessions.organiser = Object.assign({}, def.organiser, st.sessions.organiser || {}, {
          email: email, name: name, org: opts.org || (st.boxOffice && st.boxOffice.name) || def.organiser.org,
          role: 'Box Office Admin', hasBoxOffice: true, provider: provider, active: true
        });
      } else {
        st.sessions.organiser = Object.assign({}, def.organiser, { active: false, hasBoxOffice: false });
      }
      logAudit(st, email, 'Unified single-identity sign in via ' + provider + ' (' + types.join(', ') + ')', 'Signed In');
      save(st);
      return st.sessions.buyer;
    },

    getLocale: function() { return load().locale || defaultState().locale; },
    setLocale: function(patch) {
      var st = load();
      st.locale = Object.assign({}, defaultState().locale, st.locale || {}, patch || {});
      save(st);
      return st.locale;
    },
    convertMoneyText: function(amount, fromCur, toCur) {
      var fromR = FX[fromCur || 'GBP'] || 1;
      var toR = FX[toCur || 'GBP'] || 1;
      var val = (Number(amount || 0) / fromR) * toR;
      return formatCurrencyAmount(val, toCur || 'GBP');
    },

    getCookieConsent: function() { return load().cookieConsent || defaultState().cookieConsent; },
    saveCookieConsent: function(mode, prefs, source) {
      var st = load();
      var isAll = mode === 'all';
      var prev = st.cookieConsent || {};
      st.cookieConsent = {
        consentId: prev.consentId || ('CNS-' + Math.floor(100000 + Math.random() * 900000)),
        boxOfficeScope: 'Roxsel Platform · /o/' + ((st.boxOffice && st.boxOffice.slug) || 'smoke-arts'),
        policyVersion: 'v4.0 (Dec 2026)',
        source: source || (mode === 'custom' ? 'Manage Preferences' : 'Initial Banner'),
        accepted: true,
        mode: mode || 'all',
        necessary: true,
        functional: isAll ? true : !!(prefs && prefs.functional),
        analytics: isAll ? true : !!(prefs && prefs.analytics),
        marketing: isAll ? true : !!(prefs && prefs.marketing),
        thirdParty: isAll ? true : !!(prefs && prefs.thirdParty),
        savedAt: new Date().toISOString()
      };
      logAudit(st, st.activeRoleEmail || 'visitor', 'Saved cookie preferences (' + st.cookieConsent.mode + ')', 'Recorded');
      save(st);
      try { document.dispatchEvent(new CustomEvent('roxsel:consentchange', { detail: st.cookieConsent })); } catch (e) {}
      return st.cookieConsent;
    },
    logActivity: function(actor, action, outcome) {
      var st = load();
      logAudit(st, actor || st.activeRoleEmail || 'user', action, outcome || 'Logged');
      save(st);
      return st.auditLogs;
    },
    getBoxOffice: function() { return Object.assign({}, defaultState().boxOffice, load().boxOffice || {}); },
    saveBoxOffice: function(patch) {
      var st = load();
      st.boxOffice = Object.assign({}, defaultState().boxOffice, st.boxOffice || {}, patch || {});
      if (patch && patch.name) {
        st.boxOffice.slug = patch.slug || patch.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-box-office';
        st.sessions.organiser.org = st.boxOffice.name;
      }
      st.journeyLog = Object.assign({}, defaultState().journeyLog, st.journeyLog || {});
      if (st.boxOffice && st.boxOffice.name && (st.boxOffice.contactEmail || (st.sessions && st.sessions.organiser && st.sessions.organiser.email))) {
        st.journeyLog.boxOfficeCompletedAt = new Date().toISOString();
      }
      var orgEm = String((st.sessions && st.sessions.organiser && st.sessions.organiser.email) || st.activeRoleEmail || 'ops@smokearts.org').toLowerCase();
      st.organiserJourneys = (st.organiserJourneys && typeof st.organiserJourneys === 'object') ? st.organiserJourneys : {};
      var j = st.organiserJourneys[orgEm] || { steps: {}, history: [] };
      var at = new Date().toISOString();
      if (patch && patch.markOrganisationComplete) {
        j.steps.organisation = { status: 'Complete', at: at, detail: st.boxOffice.name + ' profile saved' };
        j.history.unshift({ at: at, actor: orgEm, id: 'organisation', from: 'Not started', to: 'Complete', detail: st.boxOffice.name + ' profile saved' });
      }
      if (patch && patch.markSettingsComplete) {
        j.steps.settings = { status: 'Complete', at: at, detail: 'Box office defaults & timezone saved' };
        j.history.unshift({ at: at, actor: orgEm, id: 'settings', from: 'Not started', to: 'Complete', detail: 'Box office defaults & timezone saved' });
      }
      st.organiserJourneys[orgEm] = j;
      logAudit(st, orgEm, 'Updated box office settings (' + st.boxOffice.name + ')', 'Saved');
      save(st);
      return st.boxOffice;
    },
    getJourneyLog: function() {
      var st = load();
      return Object.assign({}, defaultState().journeyLog, st.journeyLog || {});
    },
    getBarcodePolicy: function(orgEmail) {
      var st = load();
      var bc = Object.assign({}, defaultState().barcodeConfig, st.barcodeConfig || {});
      var country = String((st.boxOffice && st.boxOffice.country) || 'GB').toUpperCase();
      var countryDefault = (bc.defaultCountryFormats && bc.defaultCountryFormats[country]) || 'ean13';
      var em = String(orgEmail || (st.sessions && st.sessions.organiser && st.sessions.organiser.email) || 'ops@smokearts.org').toLowerCase();
      var orgOverride = (bc.orgOverrides && bc.orgOverrides[em]) || '';
      return {
        country: country,
        countryDefault: countryDefault,
        orgOverride: orgOverride,
        effectiveFormat: orgOverride || countryDefault,
        qrModel: Number(bc.qrModel || 2),
        lockedToOrganiser: true,
        allCountryDefaults: bc.defaultCountryFormats
      };
    },
    setBarcodePolicy: function(patch, actor) {
      var st = load();
      st.barcodeConfig = Object.assign({}, defaultState().barcodeConfig, st.barcodeConfig || {});
      if (patch.country && patch.format) {
        st.barcodeConfig.defaultCountryFormats = Object.assign({}, st.barcodeConfig.defaultCountryFormats || {}, {});
        st.barcodeConfig.defaultCountryFormats[String(patch.country).toUpperCase()] = patch.format;
      }
      if (patch.qrModel) st.barcodeConfig.qrModel = Number(patch.qrModel) === 1 ? 1 : 2;
      if (patch.orgEmail !== undefined) {
        st.barcodeConfig.orgOverrides = Object.assign({}, st.barcodeConfig.orgOverrides || {});
        var em = String(patch.orgEmail).toLowerCase();
        if (patch.orgOverride) st.barcodeConfig.orgOverrides[em] = patch.orgOverride;
        else delete st.barcodeConfig.orgOverrides[em];
      }
      logAudit(st, actor || 'Roxsel Super Admin', 'Updated Barcode/QR standard policy (' + (patch.orgEmail ? ('override ' + patch.orgEmail + ': ' + (patch.orgOverride || 'Inherited')) : ('Country ' + (patch.country || 'GB') + ' / QR Model ' + st.barcodeConfig.qrModel)) + ')', 'Published');
      save(st);
      return this.getBarcodePolicy(patch.orgEmail);
    },
    getModuleControls: function() {
      var st = load();
      return Object.assign({}, defaultState().moduleControls, st.moduleControls || {});
    },
    updateModuleControls: function(patch, reason, actor) {
      var r = String(reason || '').trim();
      if (r.length < 3 || r.length > 180) return { ok: false, error: 'Audit reason must be between 3 and 180 characters.' };
      var st = load();
      st.moduleControls = Object.assign({}, defaultState().moduleControls, st.moduleControls || {});
      if (patch.global) st.moduleControls.global = Object.assign({}, st.moduleControls.global || {}, patch.global);
      if (patch.orgEmail && patch.grants) {
        st.moduleControls.orgGrants = Object.assign({}, st.moduleControls.orgGrants || {});
        st.moduleControls.orgGrants[patch.orgEmail.toLowerCase()] = Object.assign({}, st.moduleControls.orgGrants[patch.orgEmail.toLowerCase()] || {}, patch.grants);
      }
      if (patch.orgEmail && patch.switches) {
        st.moduleControls.orgSwitches = Object.assign({}, st.moduleControls.orgSwitches || {});
        st.moduleControls.orgSwitches[patch.orgEmail.toLowerCase()] = Object.assign({}, st.moduleControls.orgSwitches[patch.orgEmail.toLowerCase()] || {}, patch.switches);
      }
      logAudit(st, actor || 'Roxsel Super Admin', 'Module control update: ' + r, 'Applied');
      save(st);
      return { ok: true, controls: st.moduleControls };
    },
    getPromoTemplates: function() { return load().promoTemplates || []; },
    getGlobalDocuments: function() { return load().globalDocuments || []; },
    getResaleListings: function() { return load().resaleListings || []; },
    purchaseResaleListing: function(listingId, buyerInfo) {
      var st = load();
      var item = (st.resaleListings || []).find(function(x) { return x.id === listingId && x.status === 'Available'; });
      if (!item) return { ok: false, error: 'Listing is no longer available.' };
      item.status = 'Sold';
      var ord = this.placeOrder({
        buyer: (buyerInfo && buyerInfo.name) || 'Resale Buyer',
        email: (buyerInfo && buyerInfo.email) || 'ananya.patel@example.co.uk',
        eventKey: item.eventKey,
        eventName: item.eventName + ' (Verified Resale)',
        venue: item.venue,
        iso: item.iso,
        venueTz: item.vtz,
        currency: item.currency || 'GBP',
        totalNum: item.askPrice,
        paymentMethod: 'Stripe Card (Resale)',
        channel: 'Resale Portal',
        seats: [{ label: item.seatLabel, category: item.category }]
      });
      if (ord && ord.error) return { ok: false, error: ord.error };
      logAudit(st, (buyerInfo && buyerInfo.email) || 'Buyer', 'Purchased verified resale listing #' + item.id + ' (' + item.seatLabel + ')', 'Sold');
      save(st);
      return { ok: true, listing: item, order: ord };
    },
    getHelpCases: function() { return load().helpCases || []; },
    addHelpCase: function(topic, summary, actor) {
      var st = load();
      st.helpCases = Array.isArray(st.helpCases) ? st.helpCases : [];
      var rec = { id: 'HLP-' + Math.floor(900 + Math.random() * 99), actor: actor || 'visitor', topic: topic || 'Support enquiry', summary: summary || '', status: 'Open', updated: new Date().toISOString() };
      st.helpCases.unshift(rec);
      logAudit(st, actor || 'visitor', 'Opened Roxsel Help case ' + rec.id + ': ' + rec.topic, 'Open');
      save(st);
      return rec;
    }
  };
})();
`;
}
