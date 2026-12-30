import { SVG_ICONS, roxselMarkSvg } from '../tokens-v3.mjs';
import { publicShell, renderHtmlDocument } from '../lib/chrome-v3.mjs';
import { buildSeatLayerRuntimeV3 } from '../lib/seatlayer-v3.mjs';

function renderEmbeddedPublicPage({ active, iframeSrc, iframeTitle, iframeId, height = 960, extraHtml = '' }) {
  const idAttr = iframeId ? ` id="${iframeId}"` : '';
  return publicShell({
    active,
    content: `
      ${extraHtml || ''}
      <div class="wrap" style="padding-inline:0;">
        <iframe${idAttr} data-rx-autoheight="1" src="${iframeSrc}" title="${iframeTitle}" style="width:100%;height:${height}px;border:0;display:block;"></iframe>
      </div>`,
  });
}

export function buildPublicWebScreens(slManifest) {
  const out = {};
  const slJson = JSON.stringify(slManifest || {});
  const slRuntime = buildSeatLayerRuntimeV3();

  // 1. PUBLIC HOME (/01_public_web/index.html)
  out['index.html'] = renderHtmlDocument({
    title: 'Event Ticketing & Reserved Seating Platform',
    bodyHtml: publicShell({
      active: 'home',
      content: `
      <section class="wrap sig-hero">
        <div class="sig-hero-main">
          <div class="sig-hero-copy">
            <div class="eyebrow light" id="heroEyebrow"><span style="color:var(--mint);">✳</span> LIVE EVENTS · RESERVED SEATING</div>
            <h1 id="heroHeadline">Make every<br/>moment <em>count.</em></h1>
            <p id="heroSubcopy">Launch a branded box office in minutes. Free events pay £0 in Roxsel fees, verified charities save <span data-rx-fee-disc>30%</span>, and buyers see local timezone clarity.</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <a class="btn btn-mint" href="./onboarding.html" onclick="if(window.rxOpenCreateBoxOffice){event.preventDefault();window.rxOpenCreateBoxOffice();}">Start selling free <span aria-hidden="true">↗</span></a>
              <a class="btn btn-ghost-dark" href="./events.html">Explore events <span aria-hidden="true">↗</span></a>
            </div>
            <div class="sig-hero-note">
              <span class="rx-ico" style="color:var(--mint);">${SVG_ICONS.check}</span>
              <span>£0 free admission fees</span>
              <span>·</span>
              <span>Currency: <strong data-rx-cur-label style="color:var(--mint);">GBP</strong></span>
              <span>·</span>
              <span>Times in <strong data-rx-tz-name style="color:var(--mint);">Europe/London</strong></span>
            </div>
          </div>

          <div class="sig-hero-art" aria-label="Featured live events vertical carousel">
            <div class="sig-vcar is-images-only" id="heroVCarousel">
              <div class="sig-vcar-cols">
                <div class="sig-vcol is-up" aria-label="Events column scrolling up">
                  <div class="sig-vcol-track" id="vcarColUp"></div>
                </div>
                <div class="sig-vcol is-down" aria-label="Events column scrolling down">
                  <div class="sig-vcol-track" id="vcarColDown"></div>
                </div>
              </div>
              <div style="position:absolute;right:12px;bottom:12px;display:flex;gap:6px;z-index:4;">
                <button type="button" class="sig-vcar-ctrl" style="position:static;" id="vcImgOnlyBtn" aria-label="Toggle image-only poster mode">Show details</button>
                <button type="button" class="sig-vcar-ctrl" style="position:static;" id="vcPlayBtn" aria-label="Pause or resume vertical carousel">II Pause</button>
              </div>
            </div>
          </div>
        </div>

        <aside class="sig-hero-rail" aria-label="Quick start and features slider">
          <div class="sig-rail-label">
            <span>GET STARTED</span>
            <div style="display:inline-flex;align-items:center;gap:6px;">
              <span id="rxRailCounter">01 / 03</span>
              <button type="button" class="sig-rail-arrow" id="rxRailPrev" aria-label="Previous feature">‹</button>
              <button type="button" class="sig-rail-arrow" id="rxRailNext" aria-label="Next feature">›</button>
            </div>
          </div>
          <div class="sig-rail-track" id="rxHeroRailTrack">
            <a class="sig-rail-card organiser" href="./onboarding.html" onclick="if(window.rxOpenCreateBoxOffice){event.preventDefault();window.rxOpenCreateBoxOffice();}">
              <span class="rx-ico" style="color:var(--jade);">${SVG_ICONS.chart}</span>
              <div>
                <h2>For organisers.</h2>
                <p>Create free £0 or paid events with instant QR &amp; EAN-13 ticketing.</p>
                <span class="sig-rail-link">Host an event ↗</span>
              </div>
            </a>
            <a class="sig-rail-card buyer" href="./events.html">
              <span class="rx-ico" style="color:var(--jade);">${SVG_ICONS.ticket}</span>
              <div>
                <h2>For audiences.</h2>
                <p>Discover live concerts, sports &amp; community events with exact seat selection.</p>
                <span class="sig-rail-link">Discover events ↗</span>
              </div>
            </a>
            <a class="sig-rail-card organiser" href="./contact.html?topic=demo" onclick="if(window.rxOpenContactModal){event.preventDefault();window.rxOpenContactModal('demo');}">
              <span class="rx-ico" style="color:var(--jade);">${SVG_ICONS.globe}</span>
              <div>
                <h2>Book a demo.</h2>
                <p>Schedule a 15-min walkthrough of Event Studio, seating maps &amp; door check-in.</p>
                <span class="sig-rail-link">Book a demo ↗</span>
              </div>
            </a>
          </div>
        </aside>
      </section>

      <section class="wrap sig-trust" aria-label="Platform highlights">
        <div>
          <span class="micro jade">FREE EVENTS</span>
          <strong>£0 <small>Roxsel fees forever</small></strong>
        </div>
        <div>
          <span class="micro jade">FLAT EVENT PRICING</span>
          <strong><span data-rx-fee-payg>£0.50</span> <small>GA · <span data-rx-fee-seat>£1.00</span> Seated · No prepaid credits</small></strong>
        </div>
        <div>
          <span class="micro jade">AUTOMATIC TIMEZONES</span>
          <strong class="tabular" data-rx-tz-name>Europe/London</strong>
        </div>
        <div>
          <span class="micro jade">RESALE &amp; ACCESS</span>
          <strong>Fan Resale <small>Guest browsing · <a href="./resale.html" style="color:var(--jade);font-weight:700;text-decoration:none;">Browse ↗</a></small></strong>
        </div>
      </section>

      <section class="wrap sig-section" aria-label="Trending events horizontal showcase">
        <div class="sig-section-head">
          <div>
            <span class="micro jade">FEATURED SERIES</span>
            <h2>Trending across box offices.</h2>
          </div>
          <a href="./events.html" style="font-weight:700;font-size:13px;color:var(--jade);text-decoration:none;">Explore all events ↗</a>
        </div>
        <div class="sig-hstrip" id="homeTrendingStrip"></div>
      </section>

      <section class="wrap sig-section" id="platform">
        <div class="sig-section-head">
          <div>
            <span class="micro jade">01 / THE PLATFORM</span>
            <h2>Power behind the experience.</h2>
          </div>
          <p class="rx-muted">Built cleanly for event hosts, charitable trusts, and ticket buyers.</p>
        </div>

        <div class="sig-platform-grid">
          <div class="sig-feature-list" role="group" aria-label="Platform capabilities">
            <button type="button" class="sig-feature-tab active" data-feature="0" aria-pressed="true" style="cursor:pointer;">
              <span class="sig-feature-no">01</span>
              <span style="flex:1;">
                <strong>Sell with confidence</strong>
                <small>Guest checkout · Promo codes · Card, Klarna &amp; BACS</small>
              </span>
              <span style="color:var(--jade);font-weight:700;">↗</span>
            </button>
            <button type="button" class="sig-feature-tab" data-feature="1" aria-pressed="false" style="cursor:pointer;">
              <span class="sig-feature-no">02</span>
              <span style="flex:1;">
                <strong>Run the room</strong>
                <small>Interactive 2D/3D maps · Companion passes</small>
              </span>
              <span style="color:var(--jade);font-weight:700;">↗</span>
            </button>
            <button type="button" class="sig-feature-tab" data-feature="2" aria-pressed="false" style="cursor:pointer;">
              <span class="sig-feature-no">03</span>
              <span style="flex:1;">
                <strong>Transparent fees</strong>
                <small>£0 free events · <span data-rx-fee-disc>30%</span> charity waiver</small>
              </span>
              <span style="color:var(--jade);font-weight:700;">↗</span>
            </button>
            <button type="button" class="sig-feature-tab" data-feature="3" aria-pressed="false" style="cursor:pointer;">
              <span class="sig-feature-no">04</span>
              <span style="flex:1;">
                <strong>Instant buyer passes</strong>
                <small>QR + EAN-13 credentials · Self-service receipts</small>
              </span>
              <span style="color:var(--jade);font-weight:700;">↗</span>
            </button>
          </div>

          <div class="sig-showcase" aria-live="polite">
            <div class="sig-showcase-copy">
              <span class="micro jade" id="feature-kicker">01 / SELL</span>
              <h3 id="feature-title">Sell with confidence</h3>
              <p id="feature-desc">Create branded box offices, Family 4-Packs and free companion passes with clear itemised fees at checkout.</p>
              <a id="feature-link" href="./onboarding.html" onclick="if(this.getAttribute('href')==='./onboarding.html'&&window.rxOpenCreateBoxOffice){event.preventDefault();window.rxOpenCreateBoxOffice();}" style="font-weight:700;font-size:13px;color:var(--jade);text-decoration:none;">Launch a box office ↗</a>
            </div>
            <div class="sig-mini-dash">
              <div class="sig-dash-top">
                <span><i></i> <span id="dashCaption">Box office overview · London</span></span>
                <small>SAMPLE PREVIEW</small>
              </div>
              <div class="sig-dash-metrics">
                <div>
                  <small id="dashL1">Tickets issued</small>
                  <b id="dashTickets" class="tabular">1,248</b>
                </div>
                <div>
                  <small id="dashL2">Gross sales</small>
                  <b id="dashRev" class="tabular">£24,960</b>
                </div>
              </div>
              <div class="sig-dash-chart" id="dashBars">
                <i style="--h:28%"></i><i style="--h:43%"></i><i style="--h:35%"></i><i style="--h:54%"></i>
                <i style="--h:49%"></i><i style="--h:62%"></i><i style="--h:56%"></i><i style="--h:80%"></i>
                <i style="--h:73%"></i><i style="--h:91%"></i><i style="--h:83%"></i><i style="--h:100%"></i>
              </div>
              <div class="sig-dash-foot" style="margin-top:6px;">
                <span id="dashTrendLbl">Sales pace</span>
                <span>Illustrative metrics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="wrap sig-section">
        <div class="sig-journey">
          <div>
            <span class="micro jade">02 / YOUR JOURNEY</span>
            <h2>From idea to applause.</h2>
          </div>
          <div class="sig-journey-step">
            <span>01</span>
            <div><b>Create</b><small>Set up your event &amp; venue map.</small></div>
          </div>
          <div class="sig-journey-step">
            <span>02</span>
            <div><b>Connect</b><small>Accept cards, Klarna via Stripe &amp; bank transfer.</small></div>
          </div>
          <div class="sig-journey-step">
            <span>03</span>
            <div><b>Welcome</b><small>Scan QR &amp; EAN-13 passes at the door.</small></div>
          </div>
        </div>
      </section>

      <section class="wrap sig-section" id="events">
        <div class="sig-section-head">
          <div>
            <span class="micro jade">03 / DISCOVER</span>
            <h2>Upcoming live events.</h2>
          </div>
          <div class="sig-event-search">
            <span class="rx-ico" style="color:var(--jade);">${SVG_ICONS.search}</span>
            <input type="search" id="event-search" aria-label="Search live events" placeholder="Search events, venues or cities..."/>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;font-size:12.5px;">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <div class="sig-filters" role="group" aria-label="Filter events">
              <button type="button" data-filter="all" aria-pressed="true">All</button>
              <button type="button" data-filter="music" aria-pressed="false">Concerts &amp; Gala</button>
              <button type="button" data-filter="sport" aria-pressed="false">Sports &amp; Culture</button>
              <button type="button" data-filter="free" aria-pressed="false">Free (£0)</button>
            </div>
            <span id="event-count" class="rx-subtle tabular" aria-live="polite">5 live events</span>
          </div>
          <a href="./events.html" style="font-weight:700;color:var(--jade);text-decoration:none;">View full calendar &amp; maps ↗</a>
        </div>

        <div class="sig-event-list" id="homeEventRows"></div>
        <p id="no-events" class="rx-muted" hidden style="padding:18px 0;">No matching events found. <a href="./events.html" style="color:var(--jade);font-weight:700;">Browse all events ↗</a></p>
      </section>

      <section class="wrap sig-section" id="difference">
        <div class="sig-value-grid">
          <div class="sig-value-statement">
            <span class="micro light">04 / WHY ROXSEL</span>
            <h2>More than a ticket.<br/><em>Built to serve.</em></h2>
            <p style="font-size:13.5px;color:#d6e4e0;line-height:1.55;max-width:34ch;">Honest per-ticket pricing, fast interactive seat maps, and seamless local timezone support for global audiences.</p>
            <a href="./pricing.html" style="display:inline-block;margin-top:16px;color:var(--mint);font-weight:700;font-size:13px;text-decoration:none;">Calculate your fees ↗</a>
          </div>
          <div class="sig-value-list">
            <div>
              <strong style="display:block;font-size:14.5px;">Zero fees on free events</strong>
              <p class="rx-muted" style="margin:6px 0 0;">Publish free community events in seconds with £0 platform charges.</p>
            </div>
            <div>
              <strong style="display:block;font-size:14.5px;">2D &amp; 3D SeatLayer floorplans</strong>
              <p class="rx-muted" style="margin:6px 0 0;">Let guests preview stage perspective and choose exact seats on mobile or desktop.</p>
            </div>
            <div>
              <strong style="display:block;font-size:14.5px;">Automatic local timezones</strong>
              <p class="rx-muted" style="margin:6px 0 0;">Every showtime adapts cleanly to the viewer's timezone with zero regional site splits.</p>
            </div>
            <div>
              <strong style="display:block;font-size:14.5px;">Verified <span data-rx-fee-disc>30%</span> charity discount</strong>
              <p class="rx-muted" style="margin:6px 0 0;">Registered charities save automatically on paid tickets with full fee clarity.</p>
            </div>
          </div>
        </div>
        <div class="rx-exp-strip">
          <div>
            <strong style="font-size:16px;display:block;line-height:1.25;">Built on real event experience</strong>
            <span class="rx-subtle" style="display:block;margin-top:4px;">Connecting people through events since 2018.</span>
          </div>
          <div style="display:flex;gap:10px;align-items:flex-start;">
            <span class="rx-ico" style="color:var(--jade);flex-shrink:0;">${SVG_ICONS.users}</span>
            <div>
              <strong style="font-size:13.5px;display:block;">For organisers of every size</strong>
              <span class="rx-muted" style="font-size:12.5px;">From community gatherings and charity fundraisers to concerts and major festivals.</span>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:flex-start;">
            <span class="rx-ico" style="color:var(--jade);flex-shrink:0;">${SVG_ICONS.check}</span>
            <div>
              <strong style="font-size:13.5px;display:block;">A team that understands events</strong>
              <span class="rx-muted" style="font-size:12.5px;">Practical event experience, backed by direct support and offline-capable check-in.</span>
            </div>
          </div>
        </div>
      </section>

      <section class="wrap sig-section" id="faq">
        <div class="sig-section-head" style="margin-bottom:18px;">
          <div>
            <span class="micro jade">05 / GOOD TO KNOW</span>
            <h2 class="rx-h2" style="margin-top:4px;">Questions, answered.</h2>
          </div>
          <a href="./faq.html" style="font-weight:700;font-size:13px;color:var(--jade);text-decoration:none;">Visit help centre &amp; all FAQs ↗</a>
        </div>
        <div class="rx-faq-grid">
          <details class="card" style="padding:18px 20px;" open><summary style="font-weight:700;cursor:pointer;">Are free admission events really £0 in Roxsel fees?</summary><p class="rx-muted" style="margin:8px 0 0;">Yes. Free admission tickets never pay Roxsel platform fees and can be published without linking a card processor.</p></details>
          <details class="card" style="padding:18px 20px;" open><summary style="font-weight:700;cursor:pointer;">How do country, currency &amp; timezones work?</summary><p class="rx-muted" style="margin:8px 0 0;">Switch Country (GB, EU, LK, IN, US, AU), Currency, or IANA Timezone anytime in the top header. Times are stored in UTC.</p></details>
          <details class="card" style="padding:18px 20px;"><summary style="font-weight:700;cursor:pointer;">Can buyers check out or find tickets without an account?</summary><p class="rx-muted" style="margin:8px 0 0;">Yes. Guest checkout delivers instant passes, and My Tickets supports Email + 6-digit verification code lookup.</p></details>
          <details class="card" style="padding:18px 20px;"><summary style="font-weight:700;cursor:pointer;">Do verified charities receive discounted fees?</summary><p class="rx-muted" style="margin:8px 0 0;">Yes. Verified charities receive <span data-rx-fee-disc>30%</span> to 100% off Roxsel's flat paid-ticket fee (<span data-rx-fee-payg>£0.50</span> GA · <span data-rx-fee-seat>£1.00</span> Seated, no prepaid credit purchases required), subject to approval.</p></details>
        </div>
      </section>

      <section class="wrap sig-section" style="padding-bottom:14px;">
        <div class="sig-final">
          <div>
            <span class="micro jade">HOST YOUR NEXT EVENT</span>
            <h2>Your next great event starts here.</h2>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <a class="btn btn-primary" href="./onboarding.html" onclick="if(window.rxOpenCreateBoxOffice){event.preventDefault();window.rxOpenCreateBoxOffice();}">Start selling free <span aria-hidden="true">↗</span></a>
            <a class="btn btn-ghost" href="./contact.html?topic=demo">Book a demo</a>
          </div>
        </div>
      </section>
      <style>
        html,body,main{max-width:100%;overflow-x:clip;}
        @media(max-width:920px){.sig-event-row .btn{grid-column:4;grid-row:1 / span 2;}}
        @media(max-width:640px){.sig-event-row{grid-template-columns:38px 64px minmax(0,1fr);gap:10px 12px;}.sig-event-row .event-location{grid-column:1 / -1;grid-row:auto;}.sig-event-row .btn{grid-column:1 / -1;grid-row:auto;width:100%;justify-content:center;}}
      </style>`,
    }),
    scriptExtra: `
      (function(){
        var allEvents = ((window.RoxselStore && window.RoxselStore.getEvents()) || []).filter(function(ev){ return ev.status !== 'incomplete'; });
        var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig && window.RoxselStore.getPricingConfig()) || { paygTicketFee: 0.50, paygSeatFee: 1.00, charityDiscountPct: 30 };
        var charNet = (pc.paygTicketFee * (1 - pc.charityDiscountPct / 100)).toFixed(2);
        var curatedEvents = allEvents.slice().sort(function(a, b) {
          return new Date(a.iso || '2099-01-01').getTime() - new Date(b.iso || '2099-01-01').getTime();
        }).slice(0, 6);

        function buildVCardHtml(ev, colTint) {
          var href = ev.isFree
            ? ('./checkout.html?free=1&event=' + encodeURIComponent(ev.slug))
            : (ev.hasSeatMap === false ? ('./event.html?event=' + encodeURIComponent(ev.slug)) : ('./seats.html?event=' + encodeURIComponent(ev.slug)));
          var cta = ev.isFree ? 'Claim ↗' : 'Book ↗';
          var tagBg = colTint === 'orchid' ? 'var(--orchid)' : 'var(--mint)';
          return '<a class="sig-vcard" href="' + href + '">'
            + '<div class="sig-vcard-media"><img src="' + ev.img + '" alt="' + window.rxEsc(ev.title) + '"/>'
            + '<span class="sig-vcard-tag" style="background:' + tagBg + ';color:var(--petrol);">' + window.rxEsc(ev.tag) + '</span></div>'
            + '<div class="sig-vcard-body">'
            + '<div class="sig-vcard-time tabular" data-iso="' + (ev.iso || '') + '" data-venue-tz="' + ev.vtz + '">Upcoming</div>'
            + '<div class="sig-vcard-title">' + window.rxEsc(ev.title) + '</div>'
            + '<div class="sig-vcard-venue">' + window.rxEsc(ev.venue) + '</div>'
            + '<div class="sig-vcard-foot">'
            + '<strong class="tabular" style="color:#ffffff;" data-rx-price-gbp="' + ev.priceFrom + '" data-rx-base-cur="' + (ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + window.rxEsc(ev.priceText) + '</strong>'
            + '<span style="color:#b8f2da;font-weight:700;">' + cta + '</span>'
            + '</div></div></a>';
        }

        var leftSet = curatedEvents.filter(function(_, idx) { return idx % 2 === 0; });
        var rightSet = curatedEvents.filter(function(_, idx) { return idx % 2 === 1; });
        if (!rightSet.length) rightSet = leftSet.slice();
        while (rightSet.length < 4 && curatedEvents.length) rightSet.push(curatedEvents[rightSet.length % curatedEvents.length]);
        while (leftSet.length < 4 && curatedEvents.length) leftSet.push(curatedEvents[leftSet.length % curatedEvents.length]);
        var colUpEl = document.getElementById('vcarColUp');
        var colDownEl = document.getElementById('vcarColDown');
        if (colUpEl) colUpEl.innerHTML = leftSet.concat(leftSet).map(function(ev) { return buildVCardHtml(ev, 'mint'); }).join('');
        if (colDownEl) colDownEl.innerHTML = rightSet.concat(rightSet).map(function(ev) { return buildVCardHtml(ev, 'orchid'); }).join('');

        var vcarBox = document.getElementById('heroVCarousel'), playBtn = document.getElementById('vcPlayBtn'), imgOnlyBtn = document.getElementById('vcImgOnlyBtn');
        if (vcarBox && playBtn) playBtn.addEventListener('click', function() { var paused = vcarBox.classList.toggle('is-paused'); playBtn.textContent = paused ? '▶ Play' : 'II Pause'; });
        if (vcarBox && imgOnlyBtn) {
          var applyImgMode = function(imgOnly) {
            vcarBox.querySelectorAll('.sig-vcard-body').forEach(function(b) { b.style.display = imgOnly ? 'none' : ''; });
            imgOnlyBtn.textContent = imgOnly ? 'Show details' : 'Images only';
          };
          applyImgMode(vcarBox.classList.contains('is-images-only'));
          if (window.rxSyncSideControls) window.rxSyncSideControls();
          imgOnlyBtn.addEventListener('click', function() { var imgOnly = vcarBox.classList.toggle('is-images-only'); applyImgMode(imgOnly); });
        }

        var railTrack = document.getElementById('rxHeroRailTrack'), railCounter = document.getElementById('rxRailCounter');
        var railPrev = document.getElementById('rxRailPrev'), railNext = document.getElementById('rxRailNext');
        if (railTrack && railPrev && railNext) {
          var stepRail = function(dir) {
            var cards = railTrack.querySelectorAll('.sig-rail-card');
            if (!cards.length) return;
            railTrack.scrollBy({ left: dir * (cards[0].getBoundingClientRect().width + 12), behavior: 'smooth' });
          };
          railPrev.addEventListener('click', function() { stepRail(-1); });
          railNext.addEventListener('click', function() { stepRail(1); });
          railTrack.addEventListener('scroll', function() {
            if (!railCounter) return;
            var cards = railTrack.querySelectorAll('.sig-rail-card');
            if (!cards.length) return;
            var w = cards[0].getBoundingClientRect().width + 12;
            var idx = Math.min(cards.length, Math.max(1, Math.round(railTrack.scrollLeft / Math.max(1, w)) + 1));
            railCounter.textContent = '0' + idx + ' / 0' + cards.length;
          }, { passive: true });
        }

        document.getElementById('homeTrendingStrip').innerHTML = allEvents.map(function(ev) {
          var href = './event.html?event=' + encodeURIComponent(ev.slug);
          return '<a href="' + href + '" class="card" style="padding:0;overflow:hidden;text-decoration:none;display:flex;flex-direction:column;">'
            + '<img src="' + ev.img + '" alt="' + window.rxEsc(ev.title) + '" style="width:100%;height:142px;object-fit:cover;display:block;">'
            + '<div style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;flex:1;">'
            + '<span class="badge ' + ev.tagCls + '" style="align-self:flex-start;">' + window.rxEsc(ev.tag) + '</span>'
            + '<strong style="font-size:15px;color:var(--ink);">' + window.rxEsc(ev.title) + '</strong>'
            + '<span class="rx-subtle">' + window.rxEsc(ev.venue) + '</span>'
            + '<div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;">'
            + '<strong class="tabular" style="color:var(--jade);font-size:13.5px;" data-rx-price-gbp="' + ev.priceFrom + '" data-rx-base-cur="' + (ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + window.rxEsc(ev.priceText) + '</strong>'
            + '<span class="rx-inline-link" style="font-size:12px;font-weight:700;color:var(--jade);">View ↗</span>'
            + '</div></div></a>';
        }).join('');

        var caps = [
          { k: '01 / SELL', t: 'Sell with confidence', d: 'Create branded box offices, Family 4-Packs and free companion passes with clear itemised fees at checkout.', l: 'Launch a box office ↗', href: './onboarding.html', cap: 'Box office overview · London', l1: 'Tickets issued', v1: '1,248', l2: 'Gross sales', v2: '£24,960', trend: 'Sales pace', bars: [28,43,35,54,49,62,56,80,73,91,83,100] },
          { k: '02 / OPERATE', t: 'Run the room', d: 'Let buyers explore 2D floorplans and 3D stage perspectives with orphan-seat checks and 15-minute holds.', l: 'Preview 2D/3D Seating ↗', href: './seats.html', cap: 'Royal Albert Hall · Live Chart', l1: 'Seated tiers', v1: '5 Zones', l2: 'Hold timer', v2: '15:00 min', trend: 'Seat demand across rows', bars: [18,32,68,85,94,100,88,64,45,30,22,15] },
          { k: '03 / PRICING', t: 'Transparent fees', d: 'Free admissions always pay £0. Paid GA tickets are £' + Number(pc.paygTicketFee).toFixed(2) + ' (seat £' + Number(pc.paygSeatFee).toFixed(2) + ') with an automatic ' + pc.charityDiscountPct + '% charity waiver.', l: 'Open Fee Calculator ↗', href: './pricing.html', cap: 'Charity Rate · Approved (-' + pc.charityDiscountPct + '%)', l1: 'Standard GA', v1: '£' + Number(pc.paygTicketFee).toFixed(2), l2: 'Charity net fee', v2: '£' + charNet, trend: 'Organiser net margin', bars: [20,30,45,52,60,68,74,82,88,92,96,100] },
          { k: '04 / PASSES', t: 'Instant buyer passes', d: 'Every ticket issues both a Roxsel QR credential (RXT1:) and a BS ISO/IEC 15420 EAN-13 barcode.', l: 'Try My Tickets ↗', href: './find-tickets.html', cap: 'Self-Service Order Portal', l1: 'Credentials', v1: 'QR + EAN-13', l2: 'Guest lookup', v2: 'Email OTP', trend: 'Instant pass claims', bars: [45,52,58,64,70,74,78,84,88,92,96,100] }
        ];
        document.querySelectorAll('[data-feature]').forEach(function(btn) {
          btn.addEventListener('click', function() {
            var i = Number(btn.getAttribute('data-feature') || 0);
            var c = caps[i] || caps[0];
            document.querySelectorAll('[data-feature]').forEach(function(b) {
              var active = b === btn;
              b.classList.toggle('active', active);
              b.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            document.getElementById('feature-kicker').textContent = c.k;
            document.getElementById('feature-title').textContent = c.t;
            document.getElementById('feature-desc').textContent = c.d;
            var fl = document.getElementById('feature-link'); fl.textContent = c.l; fl.href = c.href;
            document.getElementById('dashCaption').textContent = c.cap;
            document.getElementById('dashL1').textContent = c.l1;
            document.getElementById('dashTickets').textContent = c.v1;
            document.getElementById('dashL2').textContent = c.l2;
            document.getElementById('dashRev').textContent = c.v2;
            document.getElementById('dashTrendLbl').textContent = c.trend;
            document.getElementById('dashBars').innerHTML = c.bars.map(function(h){ return '<i style="--h:' + h + '%"></i>'; }).join('');
          });
        });

        var rowsHost = document.getElementById('homeEventRows');
        rowsHost.innerHTML = allEvents.map(function(ev) {
          var dt = ev.iso ? new Date(ev.iso) : new Date('2026-12-20T17:00:00Z');
          var parts = new Intl.DateTimeFormat('en-GB', { timeZone: ev.vtz || 'Europe/London', day: '2-digit', month: 'short' }).formatToParts(dt);
          var day = (parts.find(function(p){ return p.type === 'day'; }) || {}).value || '20';
          var mon = ((parts.find(function(p){ return p.type === 'month'; }) || {}).value || 'DEC').toUpperCase();
          var href = ev.isFree
            ? ('./checkout.html?free=1&event=' + encodeURIComponent(ev.slug))
            : (ev.hasSeatMap === false ? ('./event.html?event=' + encodeURIComponent(ev.slug)) : ('./seats.html?event=' + encodeURIComponent(ev.slug)));
          var cta = ev.isFree ? 'Claim Pass ↗' : (ev.hasSeatMap === false ? 'Book Tickets ↗' : 'Select Seats ↗');
          return '<article class="sig-event-row" data-event="' + window.rxEsc((ev.title + ' ' + ev.venue + ' ' + ev.cat).toLowerCase()) + '" data-category="' + ev.cat + '">'
            + '<div class="sig-event-date tabular">' + day + '<small>' + mon + '</small></div>'
            + '<img src="' + ev.img + '" alt="' + window.rxEsc(ev.title) + '"/>'
            + '<div><span class="micro jade">' + window.rxEsc(ev.tag) + '</span><h3 class="rx-h3" style="font-size:18px;margin-top:3px;">' + window.rxEsc(ev.title) + '</h3></div>'
            + '<div class="event-location">'
            + '<div class="rx-muted tabular" style="font-weight:600;color:var(--ink);" data-iso="' + (ev.iso || '') + '" data-venue-tz="' + ev.vtz + '">Loading...</div>'
            + '<div class="rx-subtle">' + window.rxEsc(ev.venue) + ' · <strong class="rx-inline-link" style="color:var(--jade);" data-rx-price-gbp="' + ev.priceFrom + '" data-rx-base-cur="' + (ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + window.rxEsc(ev.priceText) + '</strong></div>'
            + '</div>'
            + '<a class="btn btn-sm btn-outline" href="' + href + '">' + cta + '</a>'
            + '</article>';
        }).join('');
        if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
        if (window.rxSyncLocaleUi) window.rxSyncLocaleUi();

        var curCat = 'all', searchInput = document.getElementById('event-search');
        function runHomeFilter() {
          var q = ((searchInput && searchInput.value) || '').trim().toLowerCase();
          var visible = 0;
          document.querySelectorAll('[data-event]').forEach(function(row) {
            var matchCat = curCat === 'all' || row.getAttribute('data-category') === curCat;
            var matchQ = !q || (row.getAttribute('data-event') || '').indexOf(q) >= 0;
            var show = matchCat && matchQ;
            row.hidden = !show;
            if (show) visible++;
          });
          document.getElementById('event-count').textContent = visible + ' live event' + (visible === 1 ? '' : 's');
          document.getElementById('no-events').hidden = visible !== 0;
        }
        document.querySelectorAll('[data-filter]').forEach(function(b) {
          b.addEventListener('click', function() {
            curCat = b.getAttribute('data-filter') || 'all';
            document.querySelectorAll('[data-filter]').forEach(function(x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
            runHomeFilter();
          });
        });
        if (searchInput) searchInput.addEventListener('input', runHomeFilter);
        runHomeFilter();
      })();
    `,
  });

  // 2. EVENT DISCOVERY CATALOG (/01_public_web/events.html — Dynamic spotlight + preserved event slugs!)
  out['events.html'] = renderHtmlDocument({
    title: 'Discover Events',
    bodyHtml: publicShell({
      active: 'events',
      content: `
      <div class="rx-container">
        <div class="card-dark rx-events-spot" style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:28px;align-items:center;padding:30px 34px;margin-bottom:32px;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap;">
              <span class="badge" style="background:rgba(255,255,255,0.16);color:#ffffff;border:1px solid rgba(255,255,255,0.28);" id="spBadge">Flagship Series</span>
              <span style="font-size:12.5px;color:#d6e4e0;" id="spTime">Royal Albert Hall · London</span>
            </div>
            <h1 id="spTitle" class="rx-h2" style="color:#ffffff;font-size:30px;">Autumn Gala &amp; Symphonic Sessions</h1>
            <p id="spSub" style="color:#d6e4e0;margin:8px 0 18px;font-size:14px;line-height:1.5;">Interactive 2D/3D seat picker, Family 4-Packs, and verified charity pricing.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
              <a id="spLink" href="./seats.html?event=autumn-gala-2026" class="btn btn-sm btn-mint">Pick Seats Now ↗</a>
              <button type="button" class="btn btn-sm btn-ghost-dark" style="border:1px solid rgba(255,255,255,0.24);" onclick="stepSpotlight(-1)" aria-label="Previous spotlight">&#8249;</button>
              <button type="button" class="btn btn-sm btn-ghost-dark" style="border:1px solid rgba(255,255,255,0.24);" onclick="stepSpotlight(1)" aria-label="Next spotlight">&#8250;</button>
              <span id="spCounter" style="font-size:12px;color:rgba(255,255,255,0.78);" class="tabular">1 / 3</span>
            </div>
          </div>
          <div style="border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,0.16);height:190px;">
            <img id="spImg" src="../assets/hero-symphony.jpg" alt="Spotlight Event" style="width:100%;height:100%;object-fit:cover;display:block;">
          </div>
        </div>
        <style>@media(max-width:760px){.rx-events-spot{grid-template-columns:1fr !important;padding:20px !important;}}</style>

        <div style="display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:22px;">
          <div>
            <h2 class="rx-h2">Discover Events</h2>
            <p class="rx-muted" style="margin-top:6px;">All event times converted automatically to <strong data-rx-tz-name>Europe/London</strong> · Prices shown in <strong data-rx-cur-label>GBP</strong>.</p>
          </div>
          <div class="rx-tz-chip">
            <span class="rx-ico">${SVG_ICONS.globe}</span>
            <span>Timezone:</span>
            <select id="rxTzSelect" data-rx-tz-picker class="select" style="width:auto;height:28px;padding:0 8px;font-size:12px;">
              <option value="Europe/London">Europe/London</option>
              <option value="Europe/Dublin">Europe/Dublin</option>
              <option value="Europe/Paris">Europe/Paris</option>
              <option value="Asia/Colombo">Asia/Colombo</option>
              <option value="Asia/Kolkata">Asia/Kolkata</option>
              <option value="America/New_York">America/New_York</option>
              <option value="Australia/Sydney">Australia/Sydney</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
        </div>

        <div class="card" style="padding:16px 20px;margin-bottom:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div style="display:flex;gap:8px;flex-wrap:wrap;" id="evCatRow">
            <button type="button" class="btn btn-sm btn-dark" data-cat-btn="all" onclick="filterEv('all', this)">All Events</button>
            <button type="button" class="btn btn-sm btn-outline" data-cat-btn="music" onclick="filterEv('music', this)">Concerts &amp; Gala</button>
            <button type="button" class="btn btn-sm btn-outline" data-cat-btn="sport" onclick="filterEv('sport', this)">Sports &amp; Culture</button>
            <button type="button" class="btn btn-sm btn-outline" data-cat-btn="free" onclick="filterEv('free', this)">Free Entry (£0)</button>
          </div>
          <input id="evSearch" type="search" class="input" style="max-width:300px;" placeholder="Search event, venue, city..." aria-label="Search events" oninput="searchEv(this.value)">
        </div>

        <div class="grid-3" id="evGrid"></div>
        <div id="evEmptyState" class="card" style="display:none;text-align:center;padding:34px;margin-top:16px;">
          <h3 class="rx-h3">No matching events found</h3>
          <p class="rx-muted" style="margin:6px 0 14px;">Try clearing your search or selecting another category.</p>
          <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('evSearch').value='';filterEv('all',document.querySelector('[data-cat-btn=all]'));searchEv('');">Reset Filters</button>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var list = ((window.RoxselStore && window.RoxselStore.getEvents()) || []).filter(function(ev){ return ev.status !== 'incomplete'; });
      // Dynamic spotlight carousel sourced from live events
      var spots = list.slice(0, 3).map(function(ev) {
        var lnk = ev.isFree ? ('./checkout.html?free=1&event=' + encodeURIComponent(ev.slug)) : (ev.hasSeatMap ? ('./seats.html?event=' + encodeURIComponent(ev.slug)) : ('./event.html?event=' + encodeURIComponent(ev.slug)));
        return {
          b: ev.tag || 'Featured Event',
          t: ev.venue || 'Venue TBC',
          h: ev.title,
          s: ev.description || 'Interactive ticketing with local timezone clarity and instant digital passes.',
          l: lnk,
          c: ev.isFree ? 'Claim Free Pass ↗' : (ev.hasSeatMap ? 'Pick Seats Now ↗' : 'View Event ↗'),
          img: ev.img || '../assets/hero-symphony.jpg'
        };
      });
      var spIdx = 0;
      function paintSpotlight() {
        if (!spots.length) return;
        var x = spots[spIdx];
        document.getElementById('spBadge').textContent = x.b;
        document.getElementById('spTime').textContent = x.t;
        document.getElementById('spTitle').textContent = x.h;
        document.getElementById('spSub').textContent = x.s;
        document.getElementById('spLink').href = x.l;
        document.getElementById('spLink').textContent = x.c;
        document.getElementById('spImg').src = x.img;
        document.getElementById('spCounter').textContent = (spIdx + 1) + ' / ' + spots.length;
      }
      window.stepSpotlight = function(d) {
        if (!spots.length) return;
        spIdx = (spIdx + d + spots.length) % spots.length;
        paintSpotlight();
      };
      paintSpotlight();

      document.getElementById('evGrid').innerHTML = list.map(function(ev) {
        var href = ev.isFree
          ? ('./checkout.html?free=1&event=' + encodeURIComponent(ev.slug))
          : (ev.hasSeatMap ? ('./seats.html?event=' + encodeURIComponent(ev.slug)) : ('./event.html?event=' + encodeURIComponent(ev.slug)));
        var cta = ev.isFree ? 'Claim Free Pass' : (ev.hasSeatMap ? 'Pick Seats' : 'Book Tickets');
        return '<article class="card ev-card" data-cat="' + ev.cat + '" data-q="' + window.rxEsc((ev.title + ' ' + ev.venue).toLowerCase()) + '" style="padding:0;overflow:hidden;display:flex;flex-direction:column;">'
          + '<img src="' + ev.img + '" alt="' + window.rxEsc(ev.title) + '" style="width:100%;height:175px;object-fit:cover;display:block;">'
          + '<div style="padding:20px 22px;display:flex;flex-direction:column;gap:10px;flex:1;">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">'
          + '<span class="badge ' + ev.tagCls + '">' + window.rxEsc(ev.tag) + '</span>'
          + '<span class="rx-subtle tabular" data-iso="' + (ev.iso || '') + '" data-venue-tz="' + ev.vtz + '">Loading...</span>'
          + '</div>'
          + '<h3 class="rx-h3">' + window.rxEsc(ev.title) + '</h3>'
          + '<p class="rx-muted" style="margin:0;">' + window.rxEsc(ev.venue) + '</p>'
          + '<div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">'
          + '<strong class="tabular" data-rx-price-gbp="' + ev.priceFrom + '" data-rx-base-cur="' + (ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + window.rxEsc(ev.priceText) + '</strong>'
          + '<div style="display:flex;gap:8px;">'
          + '<a href="./event.html?event=' + encodeURIComponent(ev.slug) + '" class="btn btn-sm btn-outline">Details</a>'
          + '<a href="' + href + '" class="btn btn-sm btn-gold">' + cta + '</a>'
          + '</div></div></div></article>';
      }).join('');
      if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
      if (window.rxSyncLocaleUi) window.rxSyncLocaleUi();

      var activeEvCat = 'all', activeEvQuery = '';
      function applyEvFilters() {
        var shown = 0;
        document.querySelectorAll('.ev-card').forEach(function(c) {
          var catOk = activeEvCat === 'all' || c.dataset.cat === activeEvCat;
          var qOk = !activeEvQuery || c.dataset.q.indexOf(activeEvQuery) >= 0;
          var show = catOk && qOk;
          c.style.display = show ? 'flex' : 'none';
          if (show) shown++;
        });
        document.getElementById('evEmptyState').style.display = shown === 0 ? 'block' : 'none';
      }
      window.filterEv = function(cat, btn) {
        activeEvCat = cat;
        document.querySelectorAll('#evCatRow button').forEach(function(b) { b.className = 'btn btn-sm btn-outline'; });
        if (btn) btn.className = 'btn btn-sm btn-dark';
        applyEvFilters();
      };
      window.searchEv = function(q) { activeEvQuery = (q || '').trim().toLowerCase(); applyEvFilters(); };
      var qsCat = new URLSearchParams(window.location.search).get('cat');
      if (qsCat && document.querySelector('[data-cat-btn="' + qsCat + '"]')) {
        filterEv(qsCat, document.querySelector('[data-cat-btn="' + qsCat + '"]'));
      }
    `,
  });

  // 3. PRICING (/01_public_web/pricing.html)
  out['pricing.html'] = renderHtmlDocument({
    title: 'Pricing & Fee Calculator',
    bodyHtml: renderEmbeddedPublicPage({
      active: 'pricing',
      iframeSrc: '../assets/pricing-v4.html?embed=1',
      iframeTitle: 'Roxsel Tickets Pricing Calculator',
      height: 1180,
    }),
  });

  // 4. EVENT DETAIL & PASSCODE GATE (/01_public_web/event.html — Dynamic tiers + H-8 strict passcode!)
  out['event.html'] = renderHtmlDocument({
    title: 'Event Details',
    bodyHtml: publicShell({
      active: 'events',
      content: `
      <div class="rx-container">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
          <a href="./events.html" class="rx-inline-link" style="font-weight:700;font-size:13px;color:var(--jade);text-decoration:none;">&larr; All Events</a>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
            <a id="evWaitlistTopBtn" href="./priority-access.html" class="btn btn-sm btn-outline">Join Priority Access</a>
            <button type="button" class="btn btn-sm btn-outline" onclick="navigator.clipboard&&navigator.clipboard.writeText(window.location.href).catch(function(){});window.rxToast('Event link copied.', 'success')">Share Event</button>
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;cursor:pointer;">
              <input type="checkbox" id="togglePrivateGate" onchange="toggleGate()"> Preview Invite Passcode
            </label>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="card" style="padding:0;overflow:hidden;">
            <img id="evHeroImg" class="rx-ev-hero-img" src="../assets/hero-symphony.jpg" alt="Event cover" style="width:100%;height:360px;object-fit:cover;display:block;">
            <style>@media(max-width:640px){.rx-ev-hero-img{height:210px !important;}}</style>
            <div style="padding:26px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <span id="evTagBadge" class="badge badge-gold">Verified Charity</span>
                <span id="evModeBadge" class="badge badge-slate">Reserved Seating</span>
                <span class="badge badge-green">Free Companion Passes</span>
              </div>
              <h1 id="evTitleEl" class="rx-h2">Autumn Gala &amp; Symphonic Sessions</h1>
              <p class="rx-muted" style="margin-top:8px;">Presented by <a id="evOrgLink" href="./organiser-profile.html" class="rx-inline-link" style="color:var(--jade);font-weight:700;">Smoke Arts Charitable Trust</a> · <span id="evVenueTxt">Royal Albert Hall, London</span></p>
              <div class="rx-inline-row" style="margin-top:16px;padding:14px 18px;border-radius:9px;background:var(--paper);border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
                <div><strong id="evDateTxt" data-iso="2026-11-20T19:30:00Z" data-venue-tz="Europe/London">20 Nov 2026, 19:30</strong><div class="rx-subtle">Shown in <span data-rx-tz-name>Europe/London</span></div></div>
                <a id="evSeatMapBtn" href="./seats.html?event=autumn-gala-2026" class="btn btn-primary">Book Tickets &amp; Select Seats &rarr;</a>
              </div>
            </div>
          </div>

          <div id="privateLockBox" class="card-dark" style="display:none;padding:28px;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <span class="rx-ico" style="color:#b8f2da;">${SVG_ICONS.lock}</span>
              <h2 class="rx-h3" style="color:#ffffff;">Private Event — Passcode Required</h2>
            </div>
            <p style="color:#d6e4e0;font-size:13.5px;margin:0 0 16px;">Enter your invitation passcode to unlock available tickets.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <input id="evPassInput" class="input" style="max-width:240px;" placeholder="Enter invitation passcode">
              <button type="button" class="btn btn-mint" onclick="unlockPrivate()">Unlock Tickets</button>
            </div>
            <div id="evPassMsg" style="margin-top:8px;font-size:12px;"></div>
          </div>

          <div id="eventDescriptionBox" class="card" style="padding:22px 24px;">
            <h2 class="rx-h3" style="margin:0 0 8px;">About this event</h2>
            <p id="evDescBody" class="rx-muted" style="margin:0 0 14px;font-size:14px;line-height:1.6;">Join us for an unforgettable evening featuring live performances, reserved seating, and instant digital QR &amp; EAN-13 tickets.</p>
            <div class="rx-ev-meta-grid">
              <div><span class="rx-muted" style="display:block;font-size:11px;">Doors open</span><strong>60 mins before start</strong></div>
              <div><span class="rx-muted" style="display:block;font-size:11px;">Admission</span><strong>All ages · Companion passes available</strong></div>
              <div><span class="rx-muted" style="display:block;font-size:11px;">Ticket delivery</span><strong>QR (RXT1) + EAN-13 · Wallet ready</strong></div>
            </div>
          </div>

          <div id="ticketTiersBox" class="card" style="display:flex;flex-direction:column;gap:14px;">
            <h2 class="rx-h3">Select Tickets &amp; Packs</h2>
            <div id="evTiersList" style="display:flex;flex-direction:column;gap:12px;"></div>
            <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;padding-top:8px;">
              <a id="evWaitlistFootBtn" href="./priority-access.html" class="btn btn-outline">Register Priority Access</a>
              <a id="evSwitchMapBtn" href="./seats.html?event=autumn-gala-2026" class="btn btn-lg btn-primary">Continue to Booking &rarr;</a>
            </div>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var qs = new URLSearchParams(window.location.search);
      var evSlug = qs.get('event') || 'autumn-gala-2026';
      var activeEv = (window.RoxselStore && window.RoxselStore.getEvent(evSlug)) || {
        slug: 'autumn-gala-2026', title: 'Autumn Gala & Symphonic Sessions', venue: 'Royal Albert Hall, London',
        iso: '2026-11-20T19:30:00Z', vtz: 'Europe/London', currency: 'GBP', priceFrom: 35, isFree: false, isCharity: true, hasSeatMap: true, img: '../assets/hero-symphony.jpg'
      };
      var hasMap = activeEv.hasSeatMap !== false;
      var bookUrl = activeEv.isFree
        ? ('./checkout.html?free=1&event=' + encodeURIComponent(activeEv.slug))
        : (hasMap ? ('./seats.html?event=' + encodeURIComponent(activeEv.slug)) : ('./checkout.html?event=' + encodeURIComponent(activeEv.slug)));
      var wlUrl = './priority-access.html?event=' + encodeURIComponent(activeEv.slug);

      document.getElementById('evHeroImg').src = activeEv.img;
      document.getElementById('evTitleEl').textContent = activeEv.title;
      document.getElementById('evVenueTxt').textContent = activeEv.venue;
      document.getElementById('evTagBadge').textContent = activeEv.tag || 'Live Event';
      document.getElementById('evModeBadge').textContent = activeEv.isFree ? 'Free Admission' : (hasMap ? 'Reserved Seating' : 'General Admission');
      document.getElementById('evDateTxt').setAttribute('data-iso', activeEv.iso || '');
      document.getElementById('evDateTxt').setAttribute('data-venue-tz', activeEv.vtz);
      document.getElementById('evSeatMapBtn').href = bookUrl;
      document.getElementById('evSeatMapBtn').textContent = activeEv.isFree ? 'Claim Free Pass →' : (hasMap ? 'Book Tickets & Select Seats →' : 'Book Tickets →');
      document.getElementById('evSwitchMapBtn').href = bookUrl;
      document.getElementById('evSwitchMapBtn').textContent = activeEv.isFree ? 'Claim Free Pass →' : (hasMap ? 'Continue to Seat Map →' : 'Continue to Checkout →');
      ['evWaitlistTopBtn','evWaitlistFootBtn'].forEach(function(id) { var el = document.getElementById(id); if (el) el.href = wlUrl; });

      var orgInfo = (window.RoxselPlatform && window.RoxselPlatform.getOrganisers && window.RoxselPlatform.getOrganisers().find(function(o){ return o.id === activeEv.organiserId; })) || null;
      if (orgInfo) document.getElementById('evOrgLink').textContent = orgInfo.name;

      // H-3 fix: dynamic ticket tiers based on event currency, priceFrom, isFree, and seating mode
      var baseCur = activeEv.currency || 'GBP';
      var basePrice = Number(activeEv.priceFrom || 0);
      var tiersEl = document.getElementById('evTiersList');
      if (activeEv.isFree || basePrice <= 0) {
        tiersEl.innerHTML =
          '<div class="card-mint" style="display:flex;justify-content:space-between;align-items:center;padding:16px;border-radius:9px;gap:12px;flex-wrap:wrap;">'
          + '<div><strong>General Free Admission</strong><div class="rx-subtle">Zero Roxsel platform fees · Instant digital QR &amp; EAN-13 pass</div></div>'
          + '<div style="display:flex;align-items:center;gap:12px;"><strong class="tabular rx-inline-ok" style="color:#087448;">FREE</strong>'
          + '<a href="' + bookUrl + '" class="btn btn-sm btn-gold">Claim Pass</a></div></div>';
      } else {
        var famPrice = +(basePrice * 3.5).toFixed(baseCur === 'LKR' || baseCur === 'INR' ? 0 : 2);
        var btnLbl = hasMap ? 'Choose on Map' : 'Proceed to Checkout';
        tiersEl.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:16px;border:1px solid var(--line);border-radius:9px;gap:12px;flex-wrap:wrap;">'
          + '<div><strong>Standard ' + (hasMap ? 'Reserved Seat' : 'Admission') + '</strong><div class="rx-subtle">' + window.rxEsc(activeEv.venue) + '</div></div>'
          + '<div style="display:flex;align-items:center;gap:12px;"><strong class="tabular" data-rx-price-gbp="' + basePrice + '" data-rx-base-cur="' + baseCur + '">' + window.rxEsc(activeEv.priceText || '') + '</strong>'
          + '<a href="' + bookUrl + '" class="btn btn-sm btn-gold">' + btnLbl + '</a></div></div>'
          + '<div style="display:flex;justify-content:space-between;align-items:center;padding:16px;border:1px solid var(--line);border-radius:9px;gap:12px;flex-wrap:wrap;">'
          + '<div><strong>Family 4-Pack Bundle (2 Adults + 2 Under-16)</strong><div class="rx-subtle">Group Offer · Save ~12% vs single tickets</div></div>'
          + '<div style="display:flex;align-items:center;gap:12px;"><strong class="tabular" data-rx-price-gbp="' + famPrice + '" data-rx-base-cur="' + baseCur + '">' + famPrice + '</strong>'
          + '<a href="' + bookUrl + '" class="btn btn-sm btn-outline">' + btnLbl + '</a></div></div>'
          + '<div class="card-mint" style="display:flex;justify-content:space-between;align-items:center;padding:16px;border-radius:9px;gap:12px;flex-wrap:wrap;">'
          + '<div><strong>Carer / Essential Companion Pass</strong><div class="rx-subtle">Complimentary entry — £0 fee waived</div></div>'
          + '<div style="display:flex;align-items:center;gap:12px;"><strong class="tabular rx-inline-ok" style="color:#087448;">£0.00 (Free)</strong>'
          + '<a href="' + bookUrl + '" class="btn btn-sm btn-outline">Select Pass</a></div></div>';
      }

      var descEl = document.getElementById('evDescBody');
      if (descEl) {
        descEl.textContent = activeEv.description || ('Experience ' + activeEv.title + ' live at ' + activeEv.venue + '. Select your preferred seats or general admission passes below, apply eligible charity or promo codes at checkout, and receive instant digital QR and EAN-13 tickets.');
      }
      if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
      if (window.rxSyncLocaleUi) window.rxSyncLocaleUi();

      if (qs.get('private') === '1' || activeEv.isPrivate) document.getElementById('togglePrivateGate').checked = true;
      window.toggleGate = function() {
        var locked = document.getElementById('togglePrivateGate').checked;
        document.getElementById('privateLockBox').style.display = locked ? 'block' : 'none';
        document.getElementById('ticketTiersBox').style.display = locked ? 'none' : 'flex';
      };
      toggleGate();
      window.unlockPrivate = function() {
        var val = (document.getElementById('evPassInput').value || '').trim();
        var msg = document.getElementById('evPassMsg');
        // H-8 fix: never allow universal hardcoded fallback when event sets its own passcode
        var expected = activeEv.passcode ? String(activeEv.passcode).trim() : 'ROX2027';
        if (val && val === expected) {
          document.getElementById('privateLockBox').style.display = 'none';
          document.getElementById('ticketTiersBox').style.display = 'flex';
          document.getElementById('togglePrivateGate').checked = false;
          window.rxToast('Event unlocked.', 'success');
        } else {
          msg.style.color = '#FCA5A5';
          msg.textContent = 'Invalid passcode. Please check your invitation.';
        }
      };
    `,
  });

  // 5. ORGANISER BOX OFFICE STOREFRONT (/01_public_web/organiser-profile.html)
  out['organiser-profile.html'] = renderHtmlDocument({
    title: 'Box Office Storefront',
    bodyHtml: publicShell({
      active: 'about',
      content: `
      <div class="rx-container">
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px;margin-bottom:28px;">
          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
            ${roxselMarkSvg({ size: 54 })}
            <div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <h1 id="orgStoreName" class="rx-h2">Smoke Arts Charitable Trust</h1>
                <span id="orgStoreBadge" class="badge badge-green">Verified Organiser</span>
              </div>
              <p id="orgStoreAbout" class="rx-muted" style="margin-top:6px;">Classical, cultural &amp; community concerts across London &amp; Birmingham.</p>
            </div>
          </div>
          <button type="button" class="btn btn-gold" onclick="document.getElementById('contactModal').classList.add('is-open')">Contact Organiser</button>
        </div>
        <h2 class="rx-h3" style="margin-bottom:16px;">Upcoming Box Office Events</h2>
        <div class="grid-2" id="orgEventsGrid"></div>
      </div>

      <div id="contactModal" class="rx-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cModalTitle" onclick="if(event.target===this)this.classList.remove('is-open')">
        <div class="rx-modal" style="max-width:520px;">
          <div style="padding:20px 24px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;">
            <h2 id="cModalTitle" class="rx-h3">Contact Box Office</h2>
            <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('contactModal').classList.remove('is-open')">Close</button>
          </div>
          <div style="padding:22px 24px;display:flex;flex-direction:column;gap:14px;">
            <div class="field">
              <label for="cCat">Enquiry type</label>
              <select id="cCat" class="select"></select>
            </div>
            <div class="field"><label for="cEmailIn">Your email</label><input id="cEmailIn" class="input" type="email" placeholder="you@example.com"></div>
            <div class="field"><label for="cMsgIn">Message</label><textarea id="cMsgIn" class="textarea" rows="3" placeholder="How can the organiser help?"></textarea></div>
            <div id="contactAck" style="display:none;" class="badge badge-green">Enquiry routed to <span id="routedTarget"></span>.</div>
            <button type="button" class="btn btn-gold" onclick="var tgt=document.getElementById('cCat').value;document.getElementById('routedTarget').textContent=tgt;document.getElementById('contactAck').style.display='inline-flex';if(window.RoxselStore&&window.RoxselStore.addEnquiry)window.RoxselStore.addEnquiry({email:document.getElementById('cEmailIn').value,type:'Organiser enquiry ('+tgt+')',message:document.getElementById('cMsgIn').value});window.rxToast('Enquiry logged locally.', 'success')">Send Enquiry</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var activeOrg = (window.RoxselPlatform && window.RoxselPlatform.getActiveOrganiser && window.RoxselPlatform.getActiveOrganiser()) || null;
      var bo = (window.RoxselStore && window.RoxselStore.getBoxOffice && window.RoxselStore.getBoxOffice()) || {};
      var orgName = (activeOrg && activeOrg.name) || bo.name || 'Smoke Arts Charitable Trust';
      var supEmail = (activeOrg && (activeOrg.supportEmail || activeOrg.email)) || bo.contactEmail || 'tickets@smokearts.org';
      var finEmail = (bo && bo.financeEmail) || supEmail;
      document.getElementById('orgStoreName').textContent = orgName;
      if (activeOrg && activeOrg.about) document.getElementById('orgStoreAbout').textContent = activeOrg.about;
      var cCat = document.getElementById('cCat');
      cCat.innerHTML = '<option value="' + window.rxEsc(supEmail) + '">Ticket Support &amp; Order Help (' + window.rxEsc(supEmail) + ')</option>'
        + '<option value="' + window.rxEsc(supEmail) + '">VIP &amp; Accessibility Hospitality</option>'
        + '<option value="' + window.rxEsc(finEmail) + '">Finance &amp; VAT Invoices</option>';
      if (window.RoxselStore && window.RoxselStore.isAuthenticated('buyer')) {
        var s = window.RoxselStore.getSession('buyer') || {};
        if (s.email) document.getElementById('cEmailIn').value = s.email;
      }
      // Show all published events (no artificial slice(0, 4))
      var evs = ((window.RoxselStore && window.RoxselStore.getEvents()) || []).filter(function(ev){ return ev.status !== 'incomplete'; });
      var orgEvs = activeOrg ? evs.filter(function(ev){ return ev.organiserId === activeOrg.id; }) : evs;
      var shownEvs = orgEvs.length ? orgEvs : evs;
      document.getElementById('orgEventsGrid').innerHTML = shownEvs.map(function(ev) {
        var href = ev.isFree ? ('./checkout.html?free=1&event=' + encodeURIComponent(ev.slug)) : ('./event.html?event=' + encodeURIComponent(ev.slug));
        return '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">'
          + '<div><strong>' + window.rxEsc(ev.title) + '</strong>'
          + '<div class="rx-muted" style="margin-top:4px;"><span data-iso="' + (ev.iso || '') + '" data-venue-tz="' + ev.vtz + '">Loading...</span> · ' + window.rxEsc(ev.venue) + ' · <strong data-rx-price-gbp="' + ev.priceFrom + '" data-rx-base-cur="' + (ev.currency || 'GBP') + '" data-rx-prefix="' + (ev.isFree ? '' : 'From ') + '">' + window.rxEsc(ev.priceText) + '</strong></div></div>'
          + '<a href="' + href + '" class="btn btn-sm ' + (ev.isFree ? 'btn-dark' : 'btn-gold') + '">' + (ev.isFree ? 'Free Pass' : 'Book Now') + '</a></div>';
      }).join('');
      if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
      if (window.rxSyncLocaleUi) window.rxSyncLocaleUi();
    `,
  });

  // 6. INTERACTIVE SEAT PICKER (/01_public_web/seats.html — H-3 dynamic event lookup & no fake fallback!)
  out['seats.html'] = renderHtmlDocument({
    title: 'Interactive Venue Seating',
    includeSeatLayerStages: true,
    bodyHtml: publicShell({
      active: 'events',
      announcementNote: 'Select your seats on the venue map · Held for 15 minutes at checkout',
      content: `
      <div class="rx-container">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-bottom:22px;">
          <div>
            <h1 class="rx-h2">Choose your seats</h1>
            <p class="rx-muted" style="margin-top:4px;">Filter by price tier, zoom into rows, or preview 3D stage elevation.</p>
            <span id="slStatusBadge" class="badge badge-gold" style="margin-top:8px;">Loading interactive map...</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;max-width:100%;">
            <select id="venueSel" class="select" style="width:auto;max-width:100%;" onchange="loadSelectedVenue(this.value)">
              <option value="autumn-gala-2026">Royal Albert Hall, London (1,201 seats)</option>
              <option value="colombo-cricket-fiesta-2026">Sugathadasa Stadium, Colombo (4,170 seats)</option>
              <option value="chennai-margazhi-2026">Music Academy, Chennai (946 seats)</option>
              <option value="london-festival-2026">Troxy Hall &amp; Arena, London (9,492 seats)</option>
              <option value="winter-carols-2026">Symphony Hall, Birmingham (£0 Free)</option>
            </select>
            <button type="button" id="btn2D" class="btn btn-sm btn-dark" onclick="setSeatMode(false)">2D Floorplan</button>
            <button type="button" id="btn3D" class="btn btn-sm btn-outline" onclick="setSeatMode(true)">3D Perspective</button>
          </div>
        </div>

        <div id="seatGridWrap" style="display:grid;grid-template-columns:1.38fr 0.62fr;gap:24px;align-items:start;" class="rx-seat-grid">
          <div id="seatCanvasWrap" class="card" style="padding:0;overflow:hidden;border-color:#285b5e;">
            <div id="seatCanvasHost" style="width:100%;height:680px;background:#082f35;"></div>
          </div>
          <aside id="seatSidebar" class="card" style="display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h2 class="rx-h3">Selected Seats</h2>
              <span class="badge badge-gold tabular" id="holdTimer">Hold: 15:00</span>
            </div>
            <button type="button" class="btn btn-sm btn-mint" onclick="pickBestTwo()">Pick 2 Best Available</button>
            <div id="orphanWarn" class="card-orchid" style="display:none;padding:12px 14px;border-radius:8px;font-size:12px;">
              <strong>Tip:</strong> Selecting one isolated seat may leave a single empty gap in your row.
            </div>
            <div id="selectedList" class="rx-inline-row" style="min-height:115px;padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);">
              Click any available seat or standing zone on the venue map to reserve it.
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--line);">
              <span class="rx-muted">Estimated subtotal</span>
              <strong id="seatTotalOut" class="rx-h3 tabular">£0.00</strong>
            </div>
            <button type="button" class="btn btn-lg btn-gold" style="width:100%;" onclick="continueSeatsCheckout()">Continue to Checkout &rarr;</button>
            <div class="rx-subtle" id="chartVenueLabel">Royal Albert Hall · Main Auditorium</div>
          </aside>
        </div>
      </div>
      <style>
        @media(max-width:960px){.rx-seat-grid{grid-template-columns:1fr !important;}}
        @media(max-width:640px){#seatCanvasHost{height:420px !important;}#venueSel{width:100% !important;min-width:0;}}
      </style>`,
    }),
    scriptExtra: `
      var SL_MANIFEST = ${slJson};
      ${slRuntime}
      var currentCtrl = null, current3D = false, curCode = 'GBP', curSlug = 'autumn-gala-2026', curSelected = [], holdSec = 15 * 60;

      window.removeSeatById = function(sid) { if (currentCtrl && currentCtrl.deselect) currentCtrl.deselect(sid); };
      window.pickBestTwo = function() { if (currentCtrl && currentCtrl.bestAvailable) currentCtrl.bestAvailable(2); };

      function updateSeatSidebar(items) {
        curSelected = items || [];
        var listEl = document.getElementById('selectedList'), totEl = document.getElementById('seatTotalOut'), warnEl = document.getElementById('orphanWarn');
        if (!curSelected.length) {
          listEl.innerHTML = 'Click any available seat or standing zone on the venue map to reserve it.';
          totEl.textContent = window.rxFormatMoney(0, curCode);
          warnEl.style.display = 'none';
          return;
        }
        warnEl.style.display = curSelected.length === 1 ? 'block' : 'none';
        var sum = 0;
        listEl.innerHTML = curSelected.map(function(s) {
          sum += Number(s.price || 0);
          return '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;font-size:12.5px;gap:8px;">'
            + '<span><strong>' + window.rxEsc(s.label) + '</strong> · ' + window.rxEsc(s.category) + '</span>'
            + '<span style="display:inline-flex;align-items:center;gap:8px;"><strong class="tabular">' + window.rxFormatMoney(s.price, curCode) + '</strong>'
            + '<button type="button" onclick="removeSeatById(\\'' + String(s.label).replace(/'/g, '') + '\\')" aria-label="Remove seat" style="border:0;background:transparent;color:var(--slate);font-weight:700;cursor:pointer;padding:0 4px;">×</button></span></div>';
        }).join('');
        totEl.textContent = window.rxFormatMoney(sum, curCode);
      }

      // H-3 fix: dynamically pull event metadata, currency, timezone & charity flag from RoxselStore
      function handoffToCheckout(chosenSeats, holdId, holdExp) {
        var evObj = (window.RoxselStore && window.RoxselStore.getEvent && window.RoxselStore.getEvent(curSlug)) || null;
        var meta = (SL_MANIFEST.events && SL_MANIFEST.events[curSlug]) || {};
        var isFree = !!(evObj && evObj.isFree);
        var cartCur = (evObj && evObj.currency) || curCode || 'GBP';
        sessionStorage.setItem('roxsel_cart', JSON.stringify({
          eventKey: curSlug,
          eventName: (evObj && evObj.title) || meta.name || curSlug,
          venue: (evObj && evObj.venue) || meta.venue || 'Venue TBC',
          iso: (evObj && evObj.iso) || '2026-11-20T19:30:00Z',
          venueTz: (evObj && evObj.vtz) || 'Europe/London',
          currency: cartCur,
          isCharity: !!(evObj && evObj.isCharity),
          isFree: isFree,
          promo: '',
          holdId: holdId || '',
          holdExpiresAt: holdExp || (Date.now() + holdSec * 1000),
          seats: chosenSeats
        }));
        window.location.href = './checkout.html?' + (isFree ? 'free=1&' : '') + 'event=' + encodeURIComponent(curSlug);
      }

      window.loadSelectedVenue = function(slug) {
        curSlug = slug;
        holdSec = 15 * 60;
        var stages = window.ROXSEL_STAGES || {};
        var stage = stages[slug] || stages['autumn-gala-2026'];
        var evObj = (window.RoxselStore && window.RoxselStore.getEvent && window.RoxselStore.getEvent(slug)) || null;
        var meta = (SL_MANIFEST.events && SL_MANIFEST.events[slug]) || {};
        curCode = (evObj && evObj.currency) || (stage && stage.currency) || 'GBP';
        document.getElementById('chartVenueLabel').textContent = ((evObj && evObj.venue) || meta.venue || stage.venue) + ' · Interactive Floorplan';
        updateSeatSidebar([]);
        var gridWrap = document.getElementById('seatGridWrap'), sideBox = document.getElementById('seatSidebar');
        if (gridWrap) gridWrap.style.gridTemplateColumns = '1.38fr 0.62fr';
        if (sideBox) sideBox.style.display = 'flex';
        currentCtrl = window.rxMountSeatLayerV3(document.getElementById('seatCanvasHost'), stage, {
          eventKey: slug, publicKey: SL_MANIFEST.publicKey || '', is3D: current3D, currency: curCode,
          onSelectionChange: updateSeatSidebar,
          onStatus: function(mode, txt) {
            var b = document.getElementById('slStatusBadge');
            if (b) { b.className = mode === 'live' ? 'badge badge-green' : 'badge badge-gold'; b.textContent = txt; }
            if (mode === 'live') { if (gridWrap) gridWrap.style.gridTemplateColumns = '1fr'; if (sideBox) sideBox.style.display = 'none'; }
            else { if (gridWrap) gridWrap.style.gridTemplateColumns = '1.38fr 0.62fr'; if (sideBox) sideBox.style.display = 'flex'; }
          },
          onCheckout: function(handoff, rawSeats) {
            var items = (handoff && Array.isArray(handoff.lineItems) && handoff.lineItems.length)
              ? handoff.lineItems.map(function(li) { return { label: li.displayLabel || li.label || 'Seat', category: li.categoryKey || 'Reserved', price: Number(li.unitPrice || 0) }; })
              : (rawSeats || curSelected || []);
            handoffToCheckout(items, handoff && handoff.holdId, handoff && handoff.expiresAt);
          }
        });
      };

      window.setSeatMode = function(is3d) {
        current3D = is3d;
        document.getElementById('btn2D').className = is3d ? 'btn btn-sm btn-outline' : 'btn btn-sm btn-dark';
        document.getElementById('btn3D').className = is3d ? 'btn btn-sm btn-dark' : 'btn btn-sm btn-outline';
        if (currentCtrl && currentCtrl._cloudPicker && currentCtrl._cloudPicker.setBuyerView) currentCtrl._cloudPicker.setBuyerView(is3d ? 'venue3d' : 'map');
        if (currentCtrl && currentCtrl.set3D) currentCtrl.set3D(is3d);
      };

      window.continueSeatsCheckout = function() {
        // H-3 fix: require explicit seat selection instead of silently inventing Royal VIP Box seats
        if (!curSelected.length) {
          window.rxToast('Please select at least one seat (or use Pick 2 Best Available) before continuing.', 'danger');
          return;
        }
        var liveHold = (currentCtrl && currentCtrl.getHold) ? currentCtrl.getHold() : null;
        handoffToCheckout(curSelected, liveHold && liveHold.holdId, liveHold && liveHold.expiresAt);
      };

      var q = new URLSearchParams(window.location.search).get('event') || 'autumn-gala-2026';
      var sel = document.getElementById('venueSel');
      if (sel && window.ROXSEL_STAGES && window.ROXSEL_STAGES[q]) sel.value = q;
      loadSelectedVenue(sel ? sel.value : 'autumn-gala-2026');
      setInterval(function() {
        holdSec = Math.max(0, holdSec - 1);
        var el = document.getElementById('holdTimer');
        if (el) el.textContent = 'Hold: ' + String(Math.floor(holdSec / 60)).padStart(2, '0') + ':' + String(holdSec % 60).padStart(2, '0');
      }, 1000);
    `,
  });

  // 7. CHECKOUT (/01_public_web/checkout.html — C-4 free guard, H-9 promo/capacity checks, M-2 FX consistency!)
  out['checkout.html'] = renderHtmlDocument({
    title: 'Checkout',
    bodyHtml: publicShell({
      active: 'events',
      content: `
      <div class="rx-container">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
          <div>
            <h1 class="rx-h2">Checkout</h1>
            <p id="chkEventSubtitle" class="rx-muted" style="margin-top:4px;">Guest checkout enabled — instant QR &amp; EAN-13 delivery to your email.</p>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <span id="chkHoldTimer" class="badge badge-gold tabular">Hold: 15:00</span>
            <label id="chkFreeToggleWrap" style="display:none;align-items:center;gap:8px;font-size:12.5px;font-weight:600;cursor:pointer;">
              <input type="checkbox" id="chkFreeOrder" onchange="recalcCheckout()"> Free Admission Waiver (£0)
            </label>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:26px;align-items:start;" class="rx-chk-grid">
          <div style="display:flex;flex-direction:column;gap:20px;">
            <section class="card" style="display:flex;flex-direction:column;gap:16px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <h2 class="rx-h3">1. Your Contact Details</h2>
                <a href="./login.html" class="btn btn-sm btn-outline">Sign in with Account</a>
              </div>
              <div class="grid-2">
                <div class="field">
                  <label for="chkEmail">Email address *</label>
                  <input id="chkEmail" type="email" maxlength="254" class="input" value="ananya.patel@example.co.uk" oninput="checkBanEmail(this.value)">
                  <span class="field-hint">Tickets &amp; receipt sent here.</span>
                </div>
                <div class="field">
                  <label for="chkPhone">Mobile number (E.164) <span id="smsReqTag" class="rx-subtle">(Optional unless SMS chosen)</span></label>
                  <input id="chkPhone" type="tel" class="input" value="+447700900412" placeholder="+447700900123">
                </div>
              </div>
              <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">
                <input type="checkbox" id="chkSmsOpt" onchange="toggleSmsPhoneReq()"> Send ticket via SMS (+£0.05)
              </label>
              <div id="banAlert" style="display:none;padding:12px 14px;border-radius:9px;background:#FEE2E2;color:#991B1B;border:1px solid #FCA5A5;font-size:13px;">
                <strong>Unable to complete booking:</strong> This email or domain has been restricted by the organiser. Please use another address.
              </div>
            </section>

            <section class="card" style="display:flex;flex-direction:column;gap:16px;">
              <h2 class="rx-h3">2. Buyer &amp; Attendee Details</h2>
              <div class="rx-inline-row" style="padding:16px;border-radius:9px;background:var(--paper);border:1px solid var(--line);">
                <strong style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em;color:var(--slate);">Buyer Details</strong>
                <div class="grid-2" style="margin-top:10px;">
                  <div class="field"><label>Full Name *</label><input id="chkBuyerName" class="input" value="Ananya Patel"></div>
                  <div class="field"><label>Billing Postcode *</label><input class="input" value="SW7 2AP"></div>
                </div>
              </div>
              <div class="rx-inline-row" style="padding:16px;border-radius:9px;background:var(--paper);border:1px solid var(--line);">
                <strong style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em;color:var(--slate);">Event Question</strong>
                <div class="field" style="margin-top:10px;">
                  <label>How did you hear about this event?</label>
                  <select class="select"><option>Organiser Newsletter</option><option>Friend / Word of Mouth</option><option>Social Media</option></select>
                </div>
              </div>
              <div id="attendeeFieldsWrap" class="rx-inline-row" style="padding:16px;border-radius:9px;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;gap:10px;"></div>
            </section>

            <section class="card" style="display:flex;flex-direction:column;gap:14px;">
              <h2 class="rx-h3">3. Extras &amp; Gift Aid</h2>
              <label style="display:flex;justify-content:space-between;align-items:center;padding:14px;border-radius:9px;border:1px solid var(--line);cursor:pointer;">
                <div>
                  <strong>Ticket Refund Protection <span class="badge badge-slate" style="margin-left:4px;font-size:10px;">Optional Add-on</span></strong>
                  <div class="rx-subtle">Covers unforeseen illness &amp; travel disruption (partner API activation pending)</div>
                </div>
                <span style="display:flex;align-items:center;gap:10px;"><strong class="tabular">+£6.50</strong><input type="checkbox" id="chkRefundProt" onchange="recalcCheckout()"></span>
              </label>
              <div class="card-mint" style="padding:16px;border-radius:9px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
                  <strong>Optional Donation (+25% UK Gift Aid)</strong>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="btn btn-sm btn-outline" onclick="setDon(0)">£0</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="setDon(10)">£10</button>
                    <button type="button" class="btn btn-sm btn-outline" onclick="setDon(25)">£25</button>
                  </div>
                </div>
                <label style="display:flex;align-items:flex-start;gap:8px;font-size:12px;color:var(--slate);cursor:pointer;">
                  <input type="checkbox" checked>
                  <span>Yes, add UK Gift Aid where eligible.</span>
                </label>
              </div>
            </section>
          </div>

          <aside class="card rx-chk-aside" style="position:sticky;top:84px;display:flex;flex-direction:column;gap:14px;">
            <h2 class="rx-h3">4. Summary &amp; Payment</h2>
            <div style="display:flex;gap:8px;">
              <input id="chkPromoIn" class="input" style="height:36px;padding:0 10px;font-size:13px;min-width:0;flex:1;" placeholder="Promo code (EARLY15)">
              <button type="button" class="btn btn-sm btn-outline" onclick="applyChkPromo()">Apply</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;padding-bottom:14px;border-bottom:1px solid var(--line);">
              <div style="display:flex;justify-content:space-between;"><span id="coSubLbl">Tickets Subtotal</span><strong id="coSub" class="tabular">£290.00</strong></div>
              <div id="coPromoRow" class="rx-inline-ok" style="display:none;justify-content:space-between;color:#087448;"><span id="coPromoLbl">Promo Discount</span><span id="coPromoAmt" class="tabular">-£0.00</span></div>
              <div style="display:flex;justify-content:space-between;"><span id="coFeeLbl">Roxsel Platform Fee</span><span id="coBaseFee" class="tabular">£2.00</span></div>
              <div id="coCharityRow" class="rx-inline-ok" style="display:none;justify-content:space-between;color:#087448;"><span id="coCharLbl">Verified Charity Discount (-30%)</span><span id="coCharityCut" class="tabular">-£0.60</span></div>
              <div style="display:flex;justify-content:space-between;"><span id="coProcLbl">Roxsel Processing (2.00% + £0.20)</span><span id="coTxFee" class="tabular">£6.00</span></div>
              <div style="display:flex;justify-content:space-between;color:var(--slate);"><span id="coVatLbl">VAT (Included on platform ticket fee)</span><span id="coVat" class="tabular">£0.00</span></div>
              <div id="coProtRow" style="display:none;justify-content:space-between;"><span>Refund Protection</span><span id="coProtAmt" class="tabular">£6.50</span></div>
              <div id="coDonRow" style="display:none;justify-content:space-between;"><span>Charity Donation</span><span id="coDonAmt" class="tabular">£0.00</span></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:19px;font-weight:800;">
              <span>Total Due</span>
              <span id="coTotal" class="tabular">£293.36</span>
            </div>

            <div id="payMethodsBox" style="display:flex;flex-direction:column;gap:8px;">
              <label class="card" style="padding:11px 14px;display:flex;align-items:center;gap:8px;cursor:pointer;">
                <input type="radio" name="pm" value="Stripe Card" checked> <span><strong>Card / Apple Pay / Google Pay</strong></span>
              </label>
              <label class="card" style="padding:11px 14px;display:flex;align-items:center;gap:8px;cursor:pointer;">
                <input type="radio" name="pm" value="Klarna via Stripe (BNPL)"> <span id="bnplLabel"><strong>Klarna via Stripe</strong> · 3 interest-free instalments</span>
              </label>
              <label class="card" style="padding:11px 14px;display:flex;align-items:center;gap:8px;cursor:pointer;">
                <input type="radio" name="pm" value="Offline BACS"> <span><strong>Bank Transfer (BACS)</strong> · 48h hold</span>
              </label>
            </div>
            <div id="zeroBypassBox" class="card-mint" style="display:none;padding:12px 14px;border-radius:9px;font-size:12.5px;">
              <strong>Free Order (£0.00):</strong> Instant digital tickets issued with no payment card required.
            </div>
            <button id="chkPayBtn" type="button" class="btn btn-lg btn-gold" style="width:100%;" onclick="submitOrder()">Pay &amp; Issue Tickets &rarr;</button>
            <div class="rx-subtle" style="font-size:11px;text-align:center;">Sandbox preview · No real card charge or payment provider call.</div>
          </aside>
        </div>
      </div>
      <style>@media(max-width:960px){.rx-chk-grid{grid-template-columns:1fr !important;}.rx-chk-aside{position:static !important;}}</style>`,
    }),
    scriptExtra: `
      var chkQs = new URLSearchParams(window.location.search);
      var qsSlug = chkQs.get('event') || '';
      var qsFree = chkQs.get('free') === '1';
      var cart = null;
      try { cart = JSON.parse(sessionStorage.getItem('roxsel_cart') || 'null'); } catch(e) {}
      var evFromQs = qsSlug && window.RoxselStore && window.RoxselStore.getEvent ? window.RoxselStore.getEvent(qsSlug) : null;
      if (evFromQs && (!cart || cart.eventKey !== evFromQs.slug)) {
        cart = {
          eventKey: evFromQs.slug,
          eventName: evFromQs.title,
          venue: evFromQs.venue,
          iso: evFromQs.iso || '2026-12-20T17:00:00Z',
          venueTz: evFromQs.vtz || 'Europe/London',
          currency: evFromQs.currency || 'GBP',
          isCharity: !!evFromQs.isCharity,
          isFree: !!evFromQs.isFree,
          promo: '',
          seats: [{ label: evFromQs.isFree ? 'GA Pass #1' : 'Standard #1', category: evFromQs.isFree ? 'Free Admission' : 'General Admission', price: evFromQs.isFree ? 0 : Number(evFromQs.priceFrom || 0) }]
        };
      }
      if (!cart || !cart.seats || !cart.seats.length) {
        var fallbackEv = (window.RoxselStore && window.RoxselStore.getEvent && window.RoxselStore.getEvent(qsFree ? 'winter-carols-2026' : 'autumn-gala-2026')) || null;
        cart = {
          eventKey: (fallbackEv && fallbackEv.slug) || 'autumn-gala-2026',
          eventName: (fallbackEv && fallbackEv.title) || 'Autumn Gala & Symphonic Sessions',
          venue: (fallbackEv && fallbackEv.venue) || 'Royal Albert Hall, London',
          iso: (fallbackEv && fallbackEv.iso) || '2026-11-20T19:30:00Z',
          venueTz: (fallbackEv && fallbackEv.vtz) || 'Europe/London',
          currency: (fallbackEv && fallbackEv.currency) || 'GBP',
          isCharity: fallbackEv ? !!fallbackEv.isCharity : true,
          isFree: !!(fallbackEv && fallbackEv.isFree),
          promo: '',
          seats: qsFree
            ? [{ label: 'GA Pass #1', category: 'Free Admission', price: 0 }]
            : [{ label: 'B7', category: 'Royal VIP Box', price: 145 }, { label: 'B8', category: 'Royal VIP Box', price: 145 }]
        };
      }

      // C-4 fix: only allow free-order bypass if the event itself is free (or seats total 0)
      var evMeta = window.RoxselStore && window.RoxselStore.getEvent ? window.RoxselStore.getEvent(cart.eventKey) : null;
      var allowFreeToggle = !!((evMeta && evMeta.isFree) || cart.isFree || cart.seats.every(function(s){ return Number(s.price) === 0; }));
      if (allowFreeToggle) {
        document.getElementById('chkFreeOrder').checked = true;
        document.getElementById('chkFreeToggleWrap').style.display = 'inline-flex';
      } else {
        document.getElementById('chkFreeOrder').checked = false;
        document.getElementById('chkFreeToggleWrap').style.display = 'none';
      }

      var curSymMap = { GBP: '£', EUR: '€', USD: '$', AUD: 'A$', LKR: 'LKR ', INR: '₹' };
      var sym = curSymMap[cart.currency] || '£';
      var dp = (cart.currency === 'LKR' || cart.currency === 'INR') ? 0 : 2;
      function fmt(v) { return sym + Number(v || 0).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp }); }
      function convertFromGbp(gbpAmt) {
        if (window.RoxselStore && window.RoxselStore.FX && window.RoxselStore.FX[cart.currency]) {
          return +(gbpAmt * window.RoxselStore.FX[cart.currency]).toFixed(dp);
        }
        var rates = { GBP: 1, EUR: 1.17, USD: 1.28, AUD: 1.95, LKR: 390, INR: 107 };
        return +(gbpAmt * (rates[cart.currency] || 1)).toFixed(dp);
      }

      var evIso = cart.iso || '2026-11-20T19:30:00Z', evVtz = cart.venueTz || 'Europe/London';
      document.getElementById('chkEventSubtitle').innerHTML = window.rxEsc(cart.eventName) + ' · ' + window.rxEsc(cart.venue) + ' · <span class="tabular" data-iso="' + evIso + '" data-venue-tz="' + evVtz + '"></span>';
      if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);

      if (window.RoxselStore && window.RoxselStore.isAuthenticated('buyer')) {
        var bSess = window.RoxselStore.getSession('buyer') || {};
        if (bSess.email) document.getElementById('chkEmail').value = bSess.email;
        if (bSess.name) document.getElementById('chkBuyerName').value = bSess.name;
      }
      if (cart.promo) document.getElementById('chkPromoIn').value = cart.promo;
      var attHtml = '<strong style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em;color:var(--slate);">Attendee Details (Per Ticket)</strong>';
      cart.seats.forEach(function(s, idx) {
        attHtml += '<div class="grid-2"><div class="field"><label>Ticket #' + (idx + 1) + ' (' + window.rxEsc(s.label) + ') Name *</label><input class="input att-name" value="' + (idx === 0 ? (document.getElementById('chkBuyerName').value || 'Guest #1') : ('Guest #' + (idx + 1))) + '"></div><div class="field"><label>Accessibility / Dietary</label><select class="select"><option>None</option><option>Step-Free Access</option><option>Vegetarian</option></select></div></div>';
      });
      document.getElementById('attendeeFieldsWrap').innerHTML = attHtml;

      var donAmt = 0;
      window.applyChkPromo = function() {
        var code = (document.getElementById('chkPromoIn').value || '').trim().toUpperCase();
        if (!code) { cart.promo = ''; recalcCheckout(); return; }
        var found = window.RoxselStore && window.RoxselStore.findPromo(code);
        if (found) { cart.promo = found.code; window.rxToast('Applied ' + found.code + ' (' + found.label + ')', 'success'); }
        else {
          var rawList = (window.RoxselStore && window.RoxselStore.getPromos && window.RoxselStore.getPromos()) || [];
          var hit = rawList.find(function(p){ return String(p.code).toUpperCase() === code; });
          cart.promo = '';
          window.rxToast(hit ? ('Promo code ' + code + ' has reached its redemption limit.') : 'Promo code not found or inactive.', 'danger');
        }
        recalcCheckout();
      };
      window.setDon = function(v) { donAmt = v; recalcCheckout(); };
      window.toggleSmsPhoneReq = function() {
        var sms = document.getElementById('chkSmsOpt').checked;
        document.getElementById('smsReqTag').textContent = sms ? '* Required for SMS' : '(Optional unless SMS chosen)';
      };
      window.checkBanEmail = function(val) {
        var blocked = window.RoxselStore ? window.RoxselStore.isEmailBanned(val) : false;
        document.getElementById('banAlert').style.display = blocked ? 'block' : 'none';
        document.getElementById('chkEmail').classList.toggle('is-error', blocked);
        return blocked;
      };
      var latestTotal = 0;
      window.recalcCheckout = function() {
        var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig && window.RoxselStore.getPricingConfig()) || { paygTicketFee: 0.50, paygSeatFee: 1.00, customDesignFee: 0.10, roxselProcessingBps: 200, roxselProcessingFixed: 20, charityDiscountPct: 30, vatPct: 20 };
        var isFree = allowFreeToggle && document.getElementById('chkFreeOrder').checked;
        var hasProt = document.getElementById('chkRefundProt').checked;
        var protAmt = hasProt ? convertFromGbp(6.5) : 0;
        var donConverted = donAmt > 0 ? convertFromGbp(donAmt) : 0;
        document.getElementById('coProtRow').style.display = hasProt ? 'flex' : 'none';
        document.getElementById('coProtAmt').textContent = fmt(protAmt);
        document.getElementById('coDonRow').style.display = donAmt > 0 ? 'flex' : 'none';
        document.getElementById('coDonAmt').textContent = fmt(donConverted);

        var rawSub = isFree ? 0 : cart.seats.reduce(function(s, x) { return s + Number(x.price || 0); }, 0);
        var pObj = cart.promo && window.RoxselStore ? window.RoxselStore.findPromo(cart.promo) : null;
        var promoCut = rawSub > 0 && pObj ? +(rawSub * (pObj.value / 100)).toFixed(dp) : 0;
        var baseSub = +(rawSub - promoCut).toFixed(dp);
        document.getElementById('coPromoRow').style.display = promoCut > 0 ? 'flex' : 'none';
        document.getElementById('coPromoLbl').textContent = 'Promo (' + (pObj ? pObj.code : '') + ')';
        document.getElementById('coPromoAmt').textContent = '-' + fmt(promoCut);

        var paidSeats = isFree ? [] : cart.seats.filter(function(x) { return Number(x.price || 0) > 0; });
        var paidQty = paidSeats.length;
        var isSeated = paidSeats.some(function(x) { return !/ga|general|standing/i.test(x.category || ''); });
        var gaRate = Number(pc.paygTicketFee != null ? pc.paygTicketFee : 0.50);
        var seatRate = Number(pc.paygSeatFee != null ? pc.paygSeatFee : 1.00);
        var unitFee = convertFromGbp(isSeated ? seatRate : gaRate);
        var stdFee = paidQty > 0 ? +(paidQty * unitFee).toFixed(dp) : 0;
        var discPct = Number(pc.charityDiscountPct || 30);
        var charityActive = (window.RoxselStore ? window.RoxselStore.getState().charityApproved : true) && cart.isCharity;
        document.getElementById('coCharityRow').style.display = charityActive && paidQty > 0 ? 'flex' : 'none';
        document.getElementById('coCharLbl').textContent = 'Verified Charity Discount (-' + discPct + '%)';
        var charCut = (paidQty > 0 && charityActive) ? +(stdFee * (discPct / 100)).toFixed(dp) : 0;
        var procBps = Number(pc.roxselProcessingBps != null ? pc.roxselProcessingBps : 200);
        var procFixGbp = Number(pc.roxselProcessingFixed != null ? pc.roxselProcessingFixed : 20) / 100;
        var txFee = baseSub > 0 ? +(((baseSub * procBps) / 10000) + convertFromGbp(procFixGbp)).toFixed(dp) : 0;
        var procLblEl = document.getElementById('coProcLbl');
        if (procLblEl) procLblEl.textContent = 'Roxsel Processing (' + (procBps / 100).toFixed(2) + '% + ' + fmt(convertFromGbp(procFixGbp)) + ')';
        document.getElementById('coVatLbl').textContent = 'Platform Fee Tax Basis (Inc. VAT)';
        var vat = 0;
        var total = +(baseSub + (stdFee - charCut) + txFee + protAmt + donConverted).toFixed(dp);
        latestTotal = total;

        document.getElementById('coSubLbl').textContent = 'Tickets (' + cart.seats.length + ' × ' + cart.eventName.split(' ')[0] + ')';
        document.getElementById('coFeeLbl').textContent = 'Roxsel ' + (isSeated ? 'Seated' : 'GA') + ' Flat Fee (' + fmt(unitFee) + ' × ' + paidQty + ' paid)';
        document.getElementById('coSub').textContent = isFree ? fmt(0) + ' (Free Waiver)' : fmt(rawSub);
        document.getElementById('coBaseFee').textContent = fmt(stdFee);
        document.getElementById('coCharityCut').textContent = '-' + fmt(charCut);
        document.getElementById('coTxFee').textContent = fmt(txFee);
        document.getElementById('coVat').textContent = fmt(vat);
        document.getElementById('coTotal').textContent = fmt(total);
        document.getElementById('bnplLabel').innerHTML = '<strong>Klarna via Stripe</strong> · 3 × ' + fmt(total / 3) + ' <small style="color:var(--slate);font-weight:400;">(Stripe acquiring · subject to eligibility)</small>';
        document.getElementById('payMethodsBox').style.display = total === 0 ? 'none' : 'flex';
        document.getElementById('zeroBypassBox').style.display = total === 0 ? 'block' : 'none';
        document.getElementById('chkPayBtn').textContent = total === 0 ? 'Issue Free Tickets Instantly →' : ('Pay ' + fmt(total) + ' & Issue Tickets →');
      };

      var chkSec = 15 * 60;
      setInterval(function() {
        chkSec = Math.max(0, chkSec - 1);
        var el = document.getElementById('chkHoldTimer');
        if (el) el.textContent = 'Hold: ' + String(Math.floor(chkSec / 60)).padStart(2, '0') + ':' + String(chkSec % 60).padStart(2, '0');
      }, 1000);
      recalcCheckout();

      window.submitOrder = async function() {
        var email = (document.getElementById('chkEmail').value || '').trim();
        if (!email || email.indexOf('@') < 1) { window.rxToast('Enter a valid email address.', 'danger'); return; }
        if (checkBanEmail(email)) { window.rxToast('Booking blocked: email address is restricted.', 'danger'); return; }
        var names = [].map.call(document.querySelectorAll('.att-name'), function(i) { return i.value || 'Attendee'; });
        var pm = (document.querySelector('input[name="pm"]:checked') || {}).value || 'Free Order';
        if (latestTotal === 0) pm = 'Free Order';
        var buyer = document.getElementById('chkBuyerName').value || 'Guest Buyer';
        var payload = {
          email: email, buyer: buyer, eventKey: cart.eventKey || 'autumn-gala-2026',
          eventName: cart.eventName, venue: cart.venue, iso: evIso, venueTz: evVtz,
          currency: cart.currency || 'GBP', totalNum: latestTotal,
          totalText: document.getElementById('coTotal').textContent,
          paymentMethod: pm, promo: cart.promo || '', holdId: cart.holdId || '',
          seats: cart.seats, attendees: names, channel: 'Online'
        };
        var saved = window.RoxselStore ? window.RoxselStore.placeOrder(payload) : null;
        // C-2 fix: surface capacity / sold-out errors returned by placeOrder()
        if (saved && saved.error) {
          window.rxToast(saved.error, 'danger');
          return;
        }
        sessionStorage.setItem('roxsel_last_order', JSON.stringify({
          orderId: saved ? saved.id : 'RXT-2026-000126',
          email: email, buyer: buyer, eventName: cart.eventName, venue: cart.venue,
          iso: evIso, venueTz: evVtz, totalText: document.getElementById('coTotal').textContent,
          paymentMethod: pm, tickets: (saved && saved.tickets) || []
        }));
        window.location.href = './confirmation.html';
      };
    `,
  });

  // 8. CONFIRMATION (/01_public_web/confirmation.html)
  out['confirmation.html'] = renderHtmlDocument({
    title: 'Order Confirmed',
    bodyHtml: publicShell({
      active: 'events',
      content: `
      <div class="rx-container" style="max-width:960px;">
        <div class="card" style="text-align:center;padding:34px 28px;margin-bottom:26px;">
          <div style="width:52px;height:52px;border-radius:50%;background:#d9f5e9;color:#087448;display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px;" class="rx-ico">${SVG_ICONS.check}</div>
          <h1 id="confTitle" class="rx-h2">Your tickets are confirmed!</h1>
          <p class="rx-muted" style="margin-top:8px;">Order <strong id="confOrderId" class="mono">#RXT-2026-000125</strong> · Sent to <strong id="confEmail" class="mono">ananya.patel@example.co.uk</strong> · Total: <strong id="confTotal" class="tabular">£292.96</strong></p>
          <p class="rx-subtle" style="margin-top:6px;">Event Time (<span data-rx-tz-name>Europe/London</span>): <strong id="confTime" class="tabular" data-iso="2026-11-20T19:30:00Z" data-venue-tz="Europe/London">20 Nov 2026, 19:30</strong></p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:20px;">
            <button type="button" class="btn btn-dark" onclick="window.print()">Download / Print PDF Tickets</button>
            <a id="confManageLink" href="./find-tickets.html?portal=1" class="btn btn-outline">Manage Order</a>
            <a href="./priority-access.html" class="btn btn-outline">Priority Access</a>
            <a href="./signup.html" class="btn btn-mint">Save to Account</a>
          </div>
        </div>

        <div id="confPassesGrid" class="grid-2"></div>
        <p class="rx-subtle" style="text-align:center;margin-top:16px;font-size:11.5px;">Each ticket carries two distinct admission credentials pointing to the same ticket ID: an opaque <strong>QR Code (RXT1:)</strong> and a restricted <strong>EAN-13 barcode (prefix 04, BS ISO/IEC 15420)</strong>.</p>
      </div>`,
    }),
    scriptExtra: `
      try {
        var o = JSON.parse(sessionStorage.getItem('roxsel_last_order') || 'null');
        if (!o && window.RoxselStore) {
          var first = window.RoxselStore.getOrders()[0];
          if (first) o = { orderId: first.id, email: first.email, eventName: first.eventName, iso: first.iso, venueTz: first.venueTz, totalText: first.totalText, paymentMethod: first.paymentMethod, tickets: first.tickets };
        }
        if (o && o.tickets) {
          document.getElementById('confTitle').textContent = 'Confirmed: ' + o.eventName;
          document.getElementById('confOrderId').textContent = '#' + o.orderId;
          document.getElementById('confEmail').textContent = o.email;
          document.getElementById('confTotal').textContent = o.totalText + (o.paymentMethod ? (' (' + o.paymentMethod + ')') : '');
          document.getElementById('confManageLink').href = './find-tickets.html?portal=1&email=' + encodeURIComponent(o.email);
          if (o.iso && document.getElementById('confTime')) {
            var ct = document.getElementById('confTime');
            ct.setAttribute('data-iso', o.iso);
            ct.setAttribute('data-venue-tz', o.venueTz || 'Europe/London');
            if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
          }
          document.getElementById('confPassesGrid').innerHTML = o.tickets.map(function(t, i) {
            var tNum = t.ticketNumber || String(125 + i).padStart(7, '0');
            var ean = t.barcode || (window.RoxselStore ? window.RoxselStore.makeEan13(125 + i) : '0400000000015');
            var qrVal = t.code || 'RXT1:AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8';
            return '<div class="card" style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;">'
              + '<div class="rx-credential-strip">'
              + (window.rxRenderCleanQrSvg ? window.rxRenderCleanQrSvg(qrVal, 102) : '')
              + (window.rxRenderEan13Svg ? window.rxRenderEan13Svg(ean, 146, 36) : '')
              + '</div>'
              + '<div style="flex:1;min-width:170px;">'
              + '<span class="badge badge-gold">' + window.rxEsc(t.label) + ' · ' + window.rxEsc(t.category) + '</span>'
              + '<h2 class="rx-h3" style="margin-top:8px;">' + window.rxEsc(t.attendee) + '</h2>'
              + '<div class="rx-subtle mono" style="margin-top:6px;">Ticket #: <strong>' + window.rxEsc(tNum) + '</strong></div>'
              + '<div class="rx-subtle mono" style="margin-top:2px;">Order #: ' + window.rxEsc(o.orderId) + '</div>'
              + '<div class="rx-subtle mono" style="margin-top:2px;word-break:break-all;font-size:10px;">QR: ' + window.rxEsc(qrVal.slice(0, 18)) + '…</div>'
              + '<div class="rx-inline-ok" style="margin-top:8px;font-size:12px;font-weight:700;color:#087448;">Valid for single gate admission</div>'
              + '</div></div>';
          }).join('');
        }
      } catch(e) {}
    `,
  });

  // 9. FIND MY TICKETS (/01_public_web/find-tickets.html — sanitised allowlisted query forwarding!)
  out['find-tickets.html'] = renderHtmlDocument({
    title: 'My Tickets — Signature Wallet',
    bodyHtml: renderEmbeddedPublicPage({
      active: 'find',
      iframeSrc: '../assets/my-tickets-wallet-v2.html?embed=1',
      iframeTitle: 'Roxsel My Tickets Signature Wallet',
      iframeId: 'walletV2Frame',
      height: 620,
    }),
    scriptExtra: `
      (function(){
        var qs = new URLSearchParams(window.location.search);
        var fwd = new URLSearchParams({ embed: '1' });
        ['email', 'page', 'portal'].forEach(function(k){ var v = qs.get(k); if (v) fwd.set(k, v); });
        var frame = document.getElementById('walletV2Frame');
        if (frame && fwd.toString() !== 'embed=1') {
          frame.src = '../assets/my-tickets-wallet-v2.html?' + fwd.toString();
        }
        if (frame) frame.addEventListener('load', function(){ if (window.rxPostWalletAuthSync) window.rxPostWalletAuthSync(); });
        document.addEventListener('roxsel:authchange', function(){ if (window.rxPostWalletAuthSync) window.rxPostWalletAuthSync(); });
        window.addEventListener('storage', function(){ if (window.rxPostWalletAuthSync) window.rxPostWalletAuthSync(); });
      })();
    `,
  });

  // 10. PRIVACY & COOKIE PREFERENCES (/01_public_web/privacy.html)
  out['privacy.html'] = renderHtmlDocument({
    title: 'Privacy Policy & Cookie Preferences',
    bodyHtml: publicShell({
      active: 'about',
      content: `
      <div class="rx-container">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:26px;">
          <div>
            <h1 class="rx-h2">Privacy Preferences &amp; Data Rights</h1>
            <p class="rx-muted" style="margin-top:4px;">Manage cookie preferences and submit data requests at any time.</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" onclick="var m=document.getElementById('rxCookieModal');if(m)m.classList.add('is-open')">Cookie Summary</button>
            <button type="button" class="btn btn-gold" onclick="window.rxOpenCookiePrefs&&window.rxOpenCookiePrefs()">Manage Cookies</button>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom:26px;">
          <div class="card"><span class="badge badge-green">Policy v4.0</span><h3 class="rx-h3" style="margin-top:10px;">Privacy &amp; Cookie Policy</h3><p class="rx-muted">Plain-language notice separating Roxsel platform, organiser, and white-label technologies.</p></div>
          <div class="card"><span class="badge badge-gold">Ticketing vs Cookies</span><h3 class="rx-h3" style="margin-top:10px;">Marketing Consent</h3><p class="rx-muted" style="margin-bottom:10px;">Accepting cookies never subscribes you to organiser newsletters, SMS, or WhatsApp.</p><a href="./privacy-prefs.html" class="rx-inline-link" style="font-size:12.5px;font-weight:700;color:var(--jade);text-decoration:none;">Manage Email/SMS/WhatsApp ↗</a></div>
          <div class="card"><span class="badge badge-dark">Self-Service Rights</span><h3 class="rx-h3" style="margin-top:10px;">Export &amp; Deletion</h3><p class="rx-muted" style="margin-bottom:10px;">Request data downloads, corrections, or reset local preview storage.</p><button type="button" class="btn btn-sm btn-outline" onclick="if(window.RoxselStore){window.RoxselStore.reset();window.rxToast('Local preview data reset cleanly.','success');setTimeout(function(){location.reload();},400);}">Reset Local Preview Data</button></div>
        </div>

        <div class="card" style="padding:26px;margin-bottom:26px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <div>
              <h2 class="rx-h3" style="margin:0;">Your Consent Record &amp; Policy Version</h2>
              <p class="rx-subtle" style="margin:4px 0 0;">Live audit record of your active cookie choices across Roxsel and organiser box offices.</p>
            </div>
            <button type="button" class="btn btn-sm btn-outline" onclick="window.rxOpenCookiePrefs&&window.rxOpenCookiePrefs()">Withdraw / Change Consent</button>
          </div>
          <div class="rx-table-wrap">
            <table class="rx-table">
              <thead><tr><th>Consent ID</th><th>Box Office / Domain Scope</th><th>Policy Version</th><th>Source</th><th>Last Updated</th><th>Categories</th></tr></thead>
              <tbody id="rxConsentAuditBody"></tbody>
            </table>
          </div>
        </div>

        <div class="card" style="padding:28px;">
          <h2 class="rx-h3" style="margin-bottom:16px;">Submit Data Protection Request</h2>
          <div class="grid-3">
            <div class="field"><label>Request type</label><select class="select"><option>Data Access / Export</option><option>Erasure / Right to be Forgotten</option><option>Correction / Rectification</option><option>Withdraw Marketing Consent</option></select></div>
            <div class="field"><label>Registered Email</label><input id="dsarEmail" class="input" placeholder="you@example.com"></div>
            <div class="field"><label>Region</label><select class="select"><option>United Kingdom</option><option>European Union / EEA</option><option>United States</option><option>Australia</option><option>Brazil</option></select></div>
          </div>
          <div style="margin-top:16px;display:flex;align-items:center;gap:12px;"><button type="button" class="btn btn-gold" onclick="document.getElementById('dsarAck').style.display='inline-flex';if(window.RoxselStore)window.RoxselStore.logActivity(document.getElementById('dsarEmail').value||'anonymous','Submitted DSAR privacy request','Logged');window.rxToast('Privacy request logged.', 'success')">Submit Request</button><span id="dsarAck" style="display:none;" class="badge badge-green">Request logged locally.</span></div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      if (window.RoxselStore && window.RoxselStore.isAuthenticated('buyer')) {
        var s = window.RoxselStore.getSession('buyer') || {};
        if (s.email) document.getElementById('dsarEmail').value = s.email;
      }
      function renderConsentAudit() {
        var tb = document.getElementById('rxConsentAuditBody');
        if (!tb || !window.RoxselStore) return;
        var c = window.RoxselStore.getCookieConsent();
        var cats = 'Necessary: ON · Functional: ' + (c.functional ? 'ON' : 'OFF') + ' · Analytics: ' + (c.analytics ? 'ON' : 'OFF') + ' · Marketing: ' + (c.marketing ? 'ON' : 'OFF') + ' · Third-Party: ' + (c.thirdParty ? 'ON' : 'OFF');
        tb.innerHTML = '<tr><td class="mono">' + window.rxEsc(c.consentId || 'Pending') + '</td><td>' + window.rxEsc(c.boxOfficeScope) + '</td><td>' + window.rxEsc(c.policyVersion) + '</td><td>' + window.rxEsc(c.source || 'Not set yet') + '</td><td class="tabular">' + (c.savedAt ? window.rxFormatDateUk(c.savedAt) : '—') + '</td><td><span class="badge ' + (c.accepted ? 'badge-green' : 'badge-gold') + '">' + cats + '</span></td></tr>';
      }
      renderConsentAudit();
      document.addEventListener('roxsel:consentchange', renderConsentAudit);
    `,
  });

  // 10B. WHO WE ARE / OUR STORY
  out['about.html'] = renderHtmlDocument({
    title: 'Who We Are — Our Story | Roxsel Limited',
    bodyHtml: renderEmbeddedPublicPage({ active: 'about', iframeSrc: '../assets/our-story-v1.html?embed=1', iframeTitle: 'Roxsel Limited — Our Story', height: 1180 }),
  });

  // 10D. FEATURE ATLAS
  out['features.html'] = renderHtmlDocument({
    title: 'Roxsel Feature Atlas — 24 Capabilities',
    bodyHtml: renderEmbeddedPublicPage({ active: 'features', iframeSrc: '../assets/feature-atlas-v1.html?embed=1', iframeTitle: 'Roxsel Feature Atlas — 24 Capabilities', height: 1220 }),
  });

  // 10E. HOW IT WORKS
  out['how-it-works.html'] = renderHtmlDocument({
    title: 'How Roxsel Works',
    bodyHtml: renderEmbeddedPublicPage({ active: 'how-it-works', iframeSrc: '../assets/how-it-works-v1.html?embed=1', iframeTitle: 'How Roxsel Works', height: 1220 }),
  });

  // 10C. HELP CENTRE & FAQ
  out['faq.html'] = renderHtmlDocument({
    title: 'Help Centre & FAQs',
    bodyHtml: publicShell({
      active: 'home',
      content: `
      <div class="rx-container" style="max-width:960px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:24px;">
          <div>
            <span class="micro jade">HELP CENTRE</span>
            <h1 class="rx-h2" style="margin-top:4px;">Frequently asked questions</h1>
            <p class="rx-muted" style="margin-top:4px;">Everything buyers and organisers need to know about tickets, fees, seating, and privacy.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="./contact.html" class="btn btn-sm btn-outline">Contact Support</a>
            <a href="./find-tickets.html" class="btn btn-sm btn-primary">Find My Tickets ↗</a>
          </div>
        </div>
        <div class="rx-faq-grid">
          <details class="card" style="padding:18px 20px;" open><summary style="font-weight:700;cursor:pointer;">Are free admission events really £0 in Roxsel fees?</summary><p class="rx-muted" style="margin:8px 0 0;">Yes. Free admission events pay zero Roxsel platform fees and can publish without connecting Stripe.</p></details>
          <details class="card" style="padding:18px 20px;" open><summary style="font-weight:700;cursor:pointer;">What is the fee for paid tickets &amp; verified charities?</summary><p class="rx-muted" style="margin:8px 0 0;">Updated UK-draft-v5 flat event pricing: Free events pay <strong>£0.00</strong>, Paid GA events pay <strong><span data-rx-fee-payg>£0.50</span></strong>/ticket, Reserved Seating pays <strong><span data-rx-fee-seat>£1.00</span></strong>/ticket, Own ticket design &amp; printed tickets pay <strong><span data-rx-fee-printed>£0.10</span></strong>/ticket (no prepaid credit purchases required). Verified charities receive up to 100% discount (default <span data-rx-fee-disc>30%</span> off).</p></details>
          <details class="card" style="padding:18px 20px;"><summary style="font-weight:700;cursor:pointer;">Do you support Buy Now Pay Later (Klarna)?</summary><p class="rx-muted" style="margin:8px 0 0;">Yes — Klarna is planned via Stripe acquiring infrastructure, subject to merchant eligibility, country coverage, and activation.</p></details>
          <details class="card" style="padding:18px 20px;"><summary style="font-weight:700;cursor:pointer;">What ticket barcode &amp; QR standards does Roxsel use?</summary><p class="rx-muted" style="margin:8px 0 0;">Every ticket supports a cryptographic QR credential (<code>RXT1:</code>, BS ISO/IEC 18004) and a restricted EAN-13 linear barcode (prefix <code>04</code>, BS ISO/IEC 15420) mapping to one admission state.</p></details>
          <details class="card" style="padding:18px 20px;"><summary style="font-weight:700;cursor:pointer;">How do country, currency and timezones work?</summary><p class="rx-muted" style="margin:8px 0 0;">All times are stored in UTC (ISO 8601) alongside the named IANA event timezone, and converted automatically to your selected viewer timezone.</p></details>
          <details class="card" style="padding:18px 20px;"><summary style="font-weight:700;cursor:pointer;">How does Priority Access / Waitlist work?</summary><p class="rx-muted" style="margin:8px 0 0;">Buyers can register interest for sold-out or pre-release events in the <a href="./priority-access.html" class="rx-inline-link" style="color:var(--jade);font-weight:700;">Priority Access portal</a> with category preferences and withdraw anytime.</p></details>
        </div>
      </div>`,
    }),
  });

  // 10F. CONTACT ROXSEL & BOOK A DEMO (M-13 fix: empty default name, neutral nav highlight!)
  out['contact.html'] = renderHtmlDocument({
    title: 'Contact Roxsel & Book a Demo',
    bodyHtml: publicShell({
      active: 'contact',
      content: `
      <div style="display:flex;align-items:center;justify-content:center;padding:48px 16px 64px;min-height:60vh;">
        <form id="contactForm" class="card" style="width:100%;max-width:480px;padding:0;border-radius:14px;overflow:hidden;box-shadow:var(--shadow-high);">
          <div class="rx-modal-hdr">
            <div>
              <h1 class="rx-h3" style="margin:0;font-size:20px;">Let's talk events.</h1>
              <p class="rx-muted" style="margin:4px 0 0;font-size:13px;">Book a demo or send us a message.</p>
            </div>
            <a href="./index.html" class="btn btn-sm btn-outline" aria-label="Close" style="padding:4px 9px;" onclick="if(history.length>1){event.preventDefault();history.back();}">✕</a>
          </div>
          <div class="rx-modal-body" style="gap:14px;">
            <div class="field"><label for="ctName">Full name *</label><input id="ctName" class="input" required placeholder="Your full name" value=""></div>
            <div class="field"><label for="ctEmail">Email address *</label><input id="ctEmail" class="input" type="email" maxlength="254" required placeholder="you@example.com"></div>
            <div class="field">
              <label for="ctTopic">Enquiry type *</label>
              <select id="ctTopic" class="select">
                <option value="demo">Book a demo</option>
                <option value="charity">Charity pricing eligibility</option>
                <option value="support">Event / ticket support</option>
                <option value="partnerships">Enterprise &amp; partnerships</option>
              </select>
            </div>
            <div class="field"><label for="ctMsg">Message *</label><textarea id="ctMsg" class="textarea" rows="3" required placeholder="Tell us about your event or question..."></textarea></div>
            <div id="ctAck" class="badge badge-green" style="display:none;align-self:flex-start;">Enquiry recorded locally. No live email was sent in this preview.</div>
          </div>
          <div class="rx-modal-ftr">
            <a href="./index.html" class="btn btn-outline" onclick="if(history.length>1){event.preventDefault();history.back();}">Cancel</a>
            <button type="submit" class="btn btn-gold">Submit Enquiry &rarr;</button>
          </div>
        </form>
      </div>`,
    }),
    scriptExtra: `
      var topic = new URLSearchParams(window.location.search).get('topic');
      if (topic && document.getElementById('ctTopic')) document.getElementById('ctTopic').value = topic;
      if (window.RoxselStore && window.RoxselStore.isAuthenticated('buyer')) {
        var s = window.RoxselStore.getSession('buyer') || {};
        if (s.email) document.getElementById('ctEmail').value = s.email;
        if (s.name) document.getElementById('ctName').value = s.name;
      }
      document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (window.RoxselStore && window.RoxselStore.addEnquiry) {
          window.RoxselStore.addEnquiry({
            name: document.getElementById('ctName').value,
            email: document.getElementById('ctEmail').value,
            type: document.getElementById('ctTopic').value,
            message: document.getElementById('ctMsg').value
          });
        }
        document.getElementById('ctAck').style.display = 'inline-flex';
        window.rxToast('Enquiry saved locally.', 'success');
        document.getElementById('ctMsg').value = '';
      });
    `,
  });

  // 10G. PRIORITY ACCESS & WAITLIST (M-10 fix: OTP gate before displaying another email's waitlist!)
  out['priority-access.html'] = renderHtmlDocument({
    title: 'My Priority Access & Waitlist',
    bodyHtml: publicShell({
      active: 'find',
      content: `
      <div class="rx-buyer-portal">
        <aside class="rx-buyer-side" aria-label="My Tickets navigation">
          <div class="rx-buyer-side-lbl">MY TICKETS</div>
          <div class="rx-buyer-side-links">
            <a href="./find-tickets.html">My orders</a>
            <a href="./priority-access.html" class="is-active" aria-current="page">Priority access</a>
          </div>
          <div class="rx-buyer-side-div" aria-hidden="true"></div>
          <div class="rx-buyer-side-lbl">ACCOUNT &amp; SUPPORT</div>
          <div class="rx-buyer-side-links">
            <a href="./find-tickets.html?page=requests">Requests &amp; refunds</a>
            <a href="./find-tickets.html?page=security">Security &amp; profile</a>
            <a href="./find-tickets.html?page=help">Help &amp; support</a>
          </div>
          <div class="rx-buyer-side-id">
            <span class="rx-buyer-verified-dot" aria-hidden="true">✓</span>
            <span id="paSideEmail">Verify email to view</span>
          </div>
        </aside>

        <section class="rx-buyer-shell">
          <div class="rx-buyer-intro">
            <div>
              <div class="rx-buyer-eyebrow">YOUR PRIORITY WAITLIST</div>
              <h1 class="rx-buyer-title">Priority access &amp; waitlist</h1>
              <p class="rx-buyer-sub">Register interest in upcoming or sold-out events. Requests are queued fairly without duplicate entries.</p>
            </div>
            <div class="rx-buyer-stats" aria-label="Priority access summary">
              <div><strong id="paMetricActive" class="tabular">0</strong><small>Active requests</small></div>
              <div><strong id="paMetricTotal" class="tabular">0</strong><small>Total entries</small></div>
              <div><strong id="paMetricEvents" class="tabular">0</strong><small>Events open</small></div>
            </div>
          </div>

          <div class="grid-2" style="align-items:start;">
            <form id="priorityForm" class="card" style="display:flex;flex-direction:column;gap:14px;">
              <h2 class="rx-h3">Register Interest</h2>
              <div class="field"><label for="paEmail">Email address *</label><input id="paEmail" type="email" maxlength="254" class="input" required placeholder="you@example.com" value=""></div>
              <div class="field"><label for="paEvent">Event *</label><select id="paEvent" class="select"></select></div>
              <div class="field">
                <label for="paPref">Ticket Category Preference</label>
                <select id="paPref" class="select">
                  <option>Any available category</option>
                  <option>Royal VIP Box / Premium</option>
                  <option>Standard / Orchestra Stalls</option>
                  <option>General interest · categories not finalised</option>
                </select>
              </div>
              <div class="field"><label for="paQty">Quantity (1–8) *</label><input id="paQty" type="number" min="1" max="8" value="2" class="input tabular" required></div>
              <button type="submit" class="btn btn-primary">Register Priority Interest &rarr;</button>
              <div class="rx-subtle" style="font-size:11.5px;">Local preview only — no invitations or emails are dispatched.</div>
            </form>

            <section class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <h2 class="rx-h3">My Registrations</h2>
                <span id="paCountBadge" class="badge badge-slate tabular">0 active</span>
              </div>
              <div id="paVerifyGate" style="display:none;padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);margin-bottom:12px;">
                <p class="rx-muted" style="margin:0 0 10px;font-size:12.5px;">To protect buyer privacy, verify ownership of <strong id="paGateEmail"></strong> before viewing registrations (sandbox OTP: <code>123456</code>).</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <input id="paOtpIn" type="text" inputmode="numeric" maxlength="6" class="input mono" style="max-width:140px;" placeholder="123456">
                  <button type="button" class="btn btn-sm btn-dark" onclick="verifyPaOtp()">Verify Email</button>
                </div>
              </div>
              <div id="paList" style="display:flex;flex-direction:column;gap:10px;"></div>
            </section>
          </div>

          <div class="rx-buyer-help">
            <div>
              <strong>Need a hand with your waitlist request?</strong>
              <p>Find help with ticket releases, priority invitations and account recovery.</p>
            </div>
            <a href="./find-tickets.html?page=help" class="btn btn-sm btn-outline">Help &amp; support &rarr;</a>
          </div>
        </section>
      </div>`,
    }),
    scriptExtra: `
      var evs = ((window.RoxselStore && window.RoxselStore.getEvents()) || []).filter(function(ev){ return ev.status !== 'incomplete'; });
      var sel = document.getElementById('paEvent');
      sel.innerHTML = evs.map(function(ev){ return '<option value="' + window.rxEsc(ev.slug) + '">' + window.rxEsc(ev.title) + '</option>'; }).join('');
      var mEv = document.getElementById('paMetricEvents');
      if (mEv) mEv.textContent = String(evs.length);
      var qsEv = new URLSearchParams(window.location.search).get('event');
      if (qsEv && evs.some(function(e){ return e.slug === qsEv; })) sel.value = qsEv;
      var verifiedEmail = '';
      if (window.RoxselStore && window.RoxselStore.isAuthenticated('buyer')) {
        var s = window.RoxselStore.getSession('buyer') || {};
        if (s.email) {
          document.getElementById('paEmail').value = s.email;
          verifiedEmail = s.email.toLowerCase();
        }
      }

      window.verifyPaOtp = function() {
        var code = (document.getElementById('paOtpIn').value || '').trim();
        var em = (document.getElementById('paEmail').value || '').trim().toLowerCase();
        if (code !== '123456') { window.rxToast('Enter sandbox OTP 123456 to verify email.', 'danger'); return; }
        verifiedEmail = em;
        document.getElementById('paOtpIn').value = '';
        renderPa();
        window.rxToast('Email verified for waitlist lookup.', 'success');
      };

      function renderPa() {
        var em = (document.getElementById('paEmail').value || '').trim().toLowerCase();
        var sideEm = document.getElementById('paSideEmail');
        var gate = document.getElementById('paVerifyGate');
        var box = document.getElementById('paList');
        if (!em || em !== verifiedEmail) {
          if (sideEm) sideEm.textContent = 'Verify email to view';
          document.getElementById('paCountBadge').textContent = 'Locked';
          document.getElementById('paMetricActive').textContent = '—';
          document.getElementById('paMetricTotal').textContent = '—';
          if (em) {
            document.getElementById('paGateEmail').textContent = em;
            gate.style.display = 'block';
          } else {
            gate.style.display = 'none';
          }
          box.innerHTML = '<div class="rx-muted" style="font-size:13px;">Enter and verify your email address (or sign in) to view your Priority Access registrations.</div>';
          return;
        }
        gate.style.display = 'none';
        if (sideEm) sideEm.textContent = em;
        var items = (window.RoxselStore && window.RoxselStore.getPriorityRegistrations(em)) || [];
        var waiting = items.filter(function(x){ return x.status === 'Waiting'; }).length;
        document.getElementById('paCountBadge').textContent = waiting + ' active';
        document.getElementById('paMetricActive').textContent = String(waiting);
        document.getElementById('paMetricTotal').textContent = String(items.length);
        if (!items.length) {
          box.innerHTML = '<div class="rx-muted" style="font-size:13px;">No Priority Access registrations yet for ' + window.rxEsc(em) + '.</div>';
          return;
        }
        box.innerHTML = items.map(function(r) {
          return '<div class="rx-inline-row" style="padding:12px 14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">'
            + '<div><strong>' + window.rxEsc(r.eventName) + '</strong>'
            + '<div class="rx-subtle">' + window.rxEsc(r.qty) + ' × ' + window.rxEsc(r.preference) + ' · ' + window.rxFormatDateUk(r.createdAt) + '</div></div>'
            + '<div style="display:flex;align-items:center;gap:8px;">'
            + '<span class="badge ' + (r.status === 'Waiting' ? 'badge-gold' : 'badge-slate') + '">' + window.rxEsc(r.status) + '</span>'
            + (r.status === 'Waiting' ? '<button type="button" class="btn btn-sm btn-outline" onclick="withdrawPa(\\'' + r.id + '\\')">Withdraw</button>' : '')
            + '</div></div>';
        }).join('');
      }
      window.withdrawPa = function(id) {
        if (window.RoxselStore) window.RoxselStore.withdrawPriorityRegistration(id, verifiedEmail);
        renderPa();
        window.rxToast('Registration withdrawn.', 'info');
      };
      document.getElementById('paEmail').addEventListener('change', renderPa);
      document.getElementById('priorityForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var em = (document.getElementById('paEmail').value || '').trim().toLowerCase();
        var slug = sel.value;
        var evObj = evs.find(function(x){ return x.slug === slug; }) || { title: slug };
        var res = window.RoxselStore.addPriorityRegistration({
          email: em,
          eventSlug: slug,
          eventName: evObj.title,
          preference: document.getElementById('paPref').value,
          qty: document.getElementById('paQty').value
        });
        if (!res.ok) { window.rxToast(res.error, 'danger'); return; }
        verifiedEmail = em;
        renderPa();
        window.rxToast('Priority Access interest registered.', 'success');
      });
      renderPa();
    `,
  });

  // 10H. GUEST-BROWSABLE TICKETS FOR RESALE (/01_public_web/resale.html — Dec 25 / Review V1)
  out['resale.html'] = renderHtmlDocument({
    title: 'Tickets for Resale',
    bodyHtml: publicShell({
      active: 'resale',
      content: `
      <div class="rx-container">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
          <div>
            <span class="micro jade">VERIFIED FAN-TO-FAN RESALE · GUEST BROWSING OPEN</span>
            <h1 class="rx-h2" style="margin-top:4px;">Tickets for Resale</h1>
            <p class="rx-muted" style="margin-top:4px;">Browse verified resale listings without logging in. Sign in when ready to purchase and transfer official QR &amp; EAN-13 passes.</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <input id="rslSearch" type="search" class="input" style="max-width:240px;height:38px;" placeholder="Filter event or seat..." aria-label="Filter resale tickets" oninput="renderResaleList()">
            <a href="./find-tickets.html" class="btn btn-sm btn-outline">Sell / List My Tickets ↗</a>
          </div>
        </div>

        <div id="rslAuthNote" class="rx-inline-row" style="padding:12px 16px;border-radius:9px;background:var(--paper);border:1px solid var(--line);margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;font-size:13px;">
          <span>Viewing resale marketplace as <strong>Guest Visitor</strong> (login required only when buying).</span>
          <button type="button" class="btn btn-sm btn-dark" onclick="window.rxOpenAuthModal&&window.rxOpenAuthModal('login')">Sign in to Purchase</button>
        </div>

        <div id="rslGrid" class="grid-3"></div>
      </div>`,
    }),
    scriptExtra: `
      function syncRslAuthNote() {
        var note = document.getElementById('rslAuthNote');
        if (!note || !window.RoxselStore) return;
        if (window.RoxselStore.isAuthenticated('buyer')) {
          var s = window.RoxselStore.getSession('buyer') || {};
          note.innerHTML = '<span>Signed in as <strong>' + window.rxEsc(s.email || s.name) + '</strong> — instant official QR/EAN-13 transfer on checkout.</span><a href="./find-tickets.html" class="btn btn-sm btn-outline">Open My Tickets ↗</a>';
        }
      }
      window.renderResaleList = function() {
        if (!window.RoxselStore) return;
        var list = window.RoxselStore.getResaleListings() || [];
        var q = (document.getElementById('rslSearch') && document.getElementById('rslSearch').value || '').trim().toLowerCase();
        var filtered = list.filter(function(x) {
          return !q || (x.eventName + ' ' + x.venue + ' ' + x.category + ' ' + x.seatLabel).toLowerCase().indexOf(q) >= 0;
        });
        var grid = document.getElementById('rslGrid');
        if (!filtered.length) {
          grid.innerHTML = '<div class="card"><p class="rx-muted">No matching resale listings available right now.</p></div>';
          return;
        }
        grid.innerHTML = filtered.map(function(item) {
          var avail = item.status === 'Available';
          var face = window.RoxselStore.formatCurrencyAmount(item.faceValue, item.currency);
          var ask = window.RoxselStore.formatCurrencyAmount(item.askPrice, item.currency);
          return '<article class="card" style="display:flex;flex-direction:column;gap:12px;">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><span class="badge ' + (avail ? 'badge-green' : 'badge-slate') + '">' + (avail ? 'Verified Available' : 'Sold') + '</span><span class="mono rx-subtle">' + window.rxEsc(item.id) + '</span></div>'
            + '<div><h2 class="rx-h3" style="margin:0;">' + window.rxEsc(item.eventName) + '</h2><div class="rx-subtle" style="margin-top:3px;">' + window.rxEsc(item.venue) + '</div></div>'
            + '<div class="rx-inline-row" style="padding:10px 12px;border-radius:8px;background:var(--paper);border:1px solid var(--line);font-size:12.5px;">'
            + '<div><strong>' + window.rxEsc(item.category) + '</strong> · ' + window.rxEsc(item.seatLabel) + '</div>'
            + '<div class="rx-subtle" style="margin-top:2px;" data-iso="' + window.rxEsc(item.iso) + '" data-venue-tz="' + window.rxEsc(item.vtz) + '"></div>'
            + '</div>'
            + '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:auto;padding-top:10px;border-top:1px solid var(--line);">'
            + '<div><strong class="tabular" style="font-size:20px;color:var(--jade);">' + window.rxEsc(ask) + '</strong><div class="rx-subtle">Face value ' + window.rxEsc(face) + '</div></div>'
            + (avail
              ? '<button type="button" class="btn btn-sm btn-primary" onclick="buyResaleTicket(\\'' + window.rxEsc(item.id) + '\\')">Buy Resale Ticket &rarr;</button>'
              : '<span class="rx-subtle">Transferred</span>')
            + '</div></article>';
        }).join('');
        if (window.rxSyncTimezoneUi && window.RoxselTZ) window.rxSyncTimezoneUi(window.RoxselTZ);
      };
      window.buyResaleTicket = function(id) {
        if (!window.RoxselStore) return;
        if (!window.RoxselStore.isAuthenticated('buyer')) {
          window.rxToast('Please sign in first to purchase verified resale tickets.', 'info');
          if (window.rxOpenAuthModal) window.rxOpenAuthModal('login');
          return;
        }
        var sess = window.RoxselStore.getSession('buyer') || {};
        var res = window.RoxselStore.purchaseResaleListing(id, { name: sess.name, email: sess.email });
        if (!res.ok) { window.rxToast(res.error || 'Could not complete resale purchase.', 'danger'); return; }
        renderResaleList();
        window.rxToast('Verified resale ticket #' + res.order.id + ' added to My Tickets!', 'success');
      };
      syncRslAuthNote();
      renderResaleList();
      document.addEventListener('roxsel:authchange', syncRslAuthNote);
    `,
  });

  return out;
}
