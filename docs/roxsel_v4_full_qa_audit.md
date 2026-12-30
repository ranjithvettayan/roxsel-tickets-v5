# Roxsel Tickets v4 — Full Static QA, Flow Logic & Design Audit

> [!IMPORTANT]
> **Report-only audit.** No files in `d:\Rox_ticket_documents\roxsel_v4_netlify_update\`, `sun_6_dec\`, or `netlify_packages\` were modified. Deployed `https://roxsel-tickets-demo.netlify.app` was not touched. No secret keys are read or quoted in this report.

**Audit target:** `d:\Rox_ticket_documents\roxsel_v4_netlify_update\` (`generator/` + `netlify_deploy/`)  
**Audit date:** 20 December 2026 (`en-GB`)  
**Mode:** Static source-code inspection + reconciliation against attached screenshots (live server/browser checks blocked — see [Unavailable Runtime & Live-Browser Checks](#unavailable-runtime--live-browser-checks)).

---

## 1. Executive Summary

| Severity | Count | Highlights |
| --- | :---: | --- |
| **Critical** | **4** | Gate scanner admits unpaid BACS & refunded tickets; `placeOrder()` never decrements capacity or blocks sold-out; `BUILD_AND_VERIFY.ps1` rebuild would **delete** `seatlayer-runtime-v4.js` & overwrite live patches; free-order checkout link/checkbox bypass (`?free=1` / `#chkFreeOrder`). |
| **High** | **9** | Four disconnected data silos (`ticket-config-v6`, `promotions-v7`, `prepaid-payg-v2`, `my-tickets-wallet-v2`); wrong `/contact` route across all 9 embedded modules; `seats.html` → `checkout.html` drops metadata for the 6 seeded events; `event-create.html` async map-clone aborted by 400 ms redirect; `serve.mjs` unhandled `URIError` crash + weak path guard + missing Netlify Functions for `/api/seatlayer/*`; `event.html` universal passcode `'ROX2027'`; wildcard Box Office Admin escalation (`/ops@|smokearts/i`); `roxsel-platform-v4.js` global charity-discount overwrite. |
| **Medium** | **14** | Hardcoded currency/GBP leaks (`orders`, `reports`, `seller-connect`, `refundOrder`, `promotions-v7`, `my-tickets-wallet-v2`); FX rate drift between `checkout.html` and `store-v3.mjs`; `dublin-winter-summit-2027` wrong timezone (`Europe/Paris`); un-persisted Settings forms (`settings-basics`, `fees-billing`, `design`, `emails-contact`, `team`, `devices`); missing Troxy Hall in `settings-seating.html`; stale calendar grid in `events.html` (Studio); dead branch in `enhanceSeatingSettingsPage()`; `pricing-v4.html` non-GB `"Unavailable"`; `login.html` inconsistent organiser landing & misleading `?locked=1` sign-out banner; `signup.html` hardcoded `'Ananya Patel'` & cosmetic password validation; `priority-access.html` email lookup without OTP; duplicate event selector bar on `ticket-config.html`; `contact.html` wrong active nav item & pre-filled name; `netlify.toml` `camera=()` blocking future live QR scan & 24-hour cache on unhashed assets. |
| **Low / Polish** | **11** | Legacy React 16.0.1 in `my-tickets-wallet-v2.html`; `baseBuildEmbedHookScript` DOM-thrashing `setInterval` + `MutationObserver` + competing `> 2 px` resize sender; `prepaid-payg-v2.html` un-debounced `postFullH()`; `.rx-studio-nav` `nowrap`/`wrap` conflict in `css-v4.mjs`; mobile `.rx-buyer-shell` padding override & nested bordered boxes in Wallet; `roxsel-platform-v4.js` `hydrateHomepage()` stale-count skip & `prompt()` organiser creation; Super Admin theme picker omits 5 of 9 themes; `Ctrl+K` omits 3 portal login pages; `organiser-profile.html` truncates events (`slice(0, 4)`) & hardcodes emails; `settings-banned.html` allows duplicates/past expiries; `downloadServiceAgreement()` missing `URL.revokeObjectURL`. |

**Overall verdict:** The visual shell, multi-theme dark mode framework, and feature breadth are strong, but **end-to-end transactional state integrity is broken between embedded workbenches and the buyer flow**, and **`generator/` has drifted from `netlify_deploy/`** such that running the build script today would cause regressions. Fixing **Wave 1** (state integrity, gate safety, rebuild parity, and route bugs) is essential before sharing as an interactive end-to-end demo or porting to production backend APIs.

---

## 2. Scope, Inventory & Coverage Notes

### Surfaces & Assets Audited

| Area / Layer | Files / Routes Covered | Static Status |
| --- | --- | --- |
| **Root & Deployment** | `index.html`, `netlify.toml`, `_redirects`, `.env.example`, `serve.mjs`, `generator/build-html-v3.mjs` | Complete |
| **Shared Runtimes & CSS** | `generator/lib/store-v3.mjs`, `chrome-v3.mjs`, `css-v4.mjs`, `embed-transforms-v3.mjs`, `seatlayer-v3.mjs`, `netlify_deploy/assets/roxsel-v3.css`, `astryx-motion-v4.js`, `roxsel-platform-v4.js`, `seatlayer-runtime-v4.js`, `seatlayer-public-v3.json` | Complete |
| **01 Public Web** | `index.html`, `events.html`, `event.html`, `seats.html`, `checkout.html`, `confirmation.html`, `pricing.html`, `features.html`, `how-it-works.html`, `about.html`, `organiser-profile.html`, `faq.html`, `contact.html`, `privacy.html`, `find-tickets.html`, `priority-access.html`, `account.html`, `privacy-prefs.html`, `login.html`, `signup.html`, `onboarding.html` | Generator complete; `netlify_deploy/` spot-checked (`index`, `events`, `seats`, `contact`) |
| **02 Organiser Studio** | `index.html`, `journey.html`, `events.html`, `event-create.html`, `seller-connect.html`, `ticket-config.html`, `orders.html`, `promote.html`, `reports.html`, `login.html`, `settings-basics.html`, `settings-design.html`, `settings-emails-contact.html`, `settings-checkout.html`, `settings-fees-billing.html`, `settings-payments.html`, `settings-seating.html`, `settings-team.html`, `settings-banned.html`, `extensions-p5.html` | Generator complete; `netlify_deploy/` spot-checked (`ticket-config`, `promote`, `settings-seating`) |
| **03 Super Admin** | `index.html`, `journey-review.html`, `pricing.html`, `billing.html`, `metrics.html`, `audit.html`, `privacy.html`, `login.html` | Generator complete |
| **04 / 05 / 06 Apps** | `04_buyer_mobile_app/index.html`, `05_organiser_mobile_app/index.html`, `06_gatekeeper_app/index.html`, `devices.html`, `login.html` | Generator complete |
| **Embedded HTML Modules (9)** | `ticket-config-v6.html`, `promotions-v7.html`, `prepaid-payg-v2.html`, `my-tickets-wallet-v2.html`, `pricing-v4.html`, `our-story-v1.html`, `feature-atlas-v1.html`, `how-it-works-v1.html`, `event-studio-v4.html` | See partial-read note below |

**Honest partial-read disclosure:**
- In `feature-atlas-v1.html`, `how-it-works-v1.html`, and `event-studio-v4.html`, the CSS, embed hooks, theme sync, and top-level markup were verified; trailing inline JS past byte 46,080 (dominated by base64 WebP image payloads) was not read line-by-line.
- Exact filesystem listing of `netlify_deploy/` could not be executed via shell (`run_command` unavailable). `buildCmdItems()` in [astryx-motion-v4.js](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/astryx-motion-v4.js#L151-L213) enumerates **51 page routes** (+ 6 actions), while its footer prints **`54 pages`** (3 portal login pages — `02_organiser_studio/login.html`, `03_super_admin/login.html`, `06_gatekeeper_app/login.html` — are omitted from Quick Jump).
- `sun_6_dec/sources/` and `roxsel_v4_netlify_update/.env` were intentionally not altered or dumped.

---

## 3. End-to-End Page Flow & Data-Silo Map

```mermaid
flowchart TD
    Home["01_public_web/index.html"] --> Events["events.html"]
    Home -->|"free=1 (drops slug!)"| Checkout["checkout.html"]
    Events -->|"free=1 (drops slug!)"| Checkout
    Events --> Event["event.html (hardcoded 3 tiers)"]
    Events --> Seats["seats.html (SeatLayer runtime v4)"]
    Event --> Seats
    Seats -->|"isoMap/isCharity misses 6 new events"| Checkout
    Checkout -->|"does not update sold/capacity"| Confirm["confirmation.html"]
    Checkout -->|"writes RoxselStore.orders"| Store[("RoxselStore (localStorage)")]

    Confirm -->|"buyer opens wallet"| Find["find-tickets.html"]
    Find -.->|"iframe SILO: hardcoded 5 sample orders"| Wallet["my-tickets-wallet-v2.html"]
    Store -.->|"NOT read by Wallet"| Wallet

    Studio["02_organiser_studio/index.html"] --> Create["event-create.html"]
    Create -->|"400ms redirect races clone-map fetch"| Store
    Studio --> TC["ticket-config.html"]
    TC -->|"iframe SILO: roxsel-demo-v6-events"| TCMod["ticket-config-v6.html"]
    TCMod -.->|"edits never reach event/seats/checkout"| Store

    Studio --> Promo["promote.html"]
    Promo -->|"top drawer writes RoxselStore.promos"| Store
    Promo -->|"iframe SILO: roxsel-promotions-v2-fees"| PromoMod["promotions-v7.html"]
    PromoMod -.->|"GOLD10/FLAT250 dead in checkout"| Checkout

    Studio --> Fees["settings-fees-billing.html"]
    Fees -->|"iframe SILO: mock orgs + rate 45"| Payg["prepaid-payg-v2.html"]
    Admin["03_super_admin/pricing.html"] -->|"pricingConfig"| Store
    Store -.->|"ignored by prepaid-payg-v2"| Payg

    Store -->|"scanPass skips order.status!"| Gate["06_gatekeeper_app/index.html"]
    Embeds["All 9 Embedded Modules"] -->|"routeMap['/contact'] BUG"| OrgProf["organiser-profile.html"]
```

---

## 4. Critical & High-Severity Functional / Logic Bugs

### C-1. Gate Scanner Admits Unpaid Bank Transfers & Refunded Orders
- **Where:** [store-v3.mjs](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/generator/lib/store-v3.mjs) (`scanPass()`, ~L1010–L1040; mirrored inside compiled HTML, e.g. [index.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/index.html#L1651-L1694)).
- **Root cause:** `scanPass()` checks EAN-13 format (`length === 13`, prefix `'04'`, modulo-10) and `targetTicket.admitted`, but **never checks `targetOrder.status`**. Orders in `'Awaiting Bank Transfer'` (e.g. `RXT-2026-000124`) or `'Refunded'` receive verdict `ADMITTED`. QR lookup also performs case-insensitive matching (`x.code.toUpperCase() === clean.toUpperCase()`), weakening token semantics, and does not enforce `isValidQrToken(clean)`.
- **Impact:** Revenue loss and fraudulent gate entry in the operational flow.
- **Recommended fix:** Reject non-paid/non-comp statuses (`INVALID / UNPAID` or `REFUNDED / CANCELLED`), require exact case-sensitive `x.code === clean`, and verify QR prefix/format before lookup.

### C-2. `placeOrder()` Never Updates `event.sold` or Enforces Capacity / Sold-Out
- **Where:** [store-v3.mjs](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/generator/lib/store-v3.mjs) (`placeOrder()`, ~L778).
- **Root cause:** Online Checkout and Seller Connect POS orders append to `st.orders`, but never increment `event.sold` or check remaining capacity (`event.sold + qty <= event.capacity`). Unpaid `'Awaiting Bank Transfer'` orders also generate active tickets immediately.
- **Impact:** Overselling is possible indefinitely; Studio KPIs/sold bars stay frozen after sales.
- **Recommended fix:** Enforce remaining capacity atomically, increment `event.sold` on confirmed/paid orders, and hold BACS tickets in `pending_payment` state until approved in `orders.html`.

### C-3. `generator/` vs `netlify_deploy/` Drift Makes `BUILD_AND_VERIFY.ps1` Destructive
- **Where:** [build-html-v3.mjs](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/generator/build-html-v3.mjs#L326-L337); missing `generator/assets/seatlayer-runtime-v4.js`; live [seats.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/seats.html#L16) & [settings-seating.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/02_organiser_studio/settings-seating.html#L16).
- **Root cause:** `build-html-v3.mjs` runs `fs.rmSync(OUT_DIR, { recursive: true, force: true })` and only copies `['astryx-motion-v4.js', 'roxsel-platform-v4.js']`. Live `netlify_deploy/01_public_web/seats.html` and `settings-seating.html` depend on `<script src="../assets/seatlayer-runtime-v4.js"></script>`, which does **not** exist in `generator/assets/`. In addition:
  - `generator/assets/astryx-motion-v4.js` (490 lines) differs from `netlify_deploy/assets/astryx-motion-v4.js` (484 lines).
  - `generator/assets/roxsel-platform-v4.js` (1,202 lines) differs from `netlify_deploy/assets/roxsel-platform-v4.js` (1,208 lines).
  - Live `netlify_deploy/02_organiser_studio/ticket-config.html` (L59–L66) and `promote.html` (L59–L66) still carry stale inline header styles (`color:#b8f2da`, `background:#0f454b`) that were refactored in `generator/lib/chrome-v3.mjs`.
- **Impact:** Re-running the build script right now will **delete `seatlayer-runtime-v4.js`** and break seat-map loading on both `seats.html` and `settings-seating.html`.
- **Recommended fix:** Back up `netlify_deploy/assets/seatlayer-runtime-v4.js` into `generator/assets/`, reconcile `astryx-motion-v4.js` and `roxsel-platform-v4.js` diffs, wire `seatlayer-runtime-v4.js` into `build-html-v3.mjs` and the `seats.html`/`settings-seating.html` generators, then rebuild cleanly.

### C-4. Free-Order Bypass (`?free=1` / `#chkFreeOrder`) & Lost Event Slug on Free Events
- **Where:** [index.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/index.html#L2690) & [L2745](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/index.html#L2745); [events.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/events.html#L2422); `01_public_web/checkout.html` (`#chkFreeOrder`).
- **Root cause:** Free events on the homepage and Discover Events link straight to `./checkout.html?free=1` **without `?event=<slug>`**, landing buyers on the fallback Autumn Gala checkout. Inside `checkout.html`, `#chkFreeOrder` lets a buyer toggle any paid event URL into a £0.00 order (preview convenience with no server check or clear gating).
- **Recommended fix:** Always pass `?event=<slug>` (or route free events to `event.html?event=<slug>`). Remove or strictly restrict `#chkFreeOrder` to genuinely `isFree === true` events, and validate pricing server-side in production.

### H-1. Disconnected Data Silos Across 4 Core Embedded Workbenches
1. **Ticket Configuration (`ticket-config-v6.html`):** Persists solely to `localStorage['roxsel-demo-v6-events']`, never syncing changes back to `RoxselStore`. Also `infoScreen()` ([ticket-config-v6.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/ticket-config-v6.html#L397)) hardcodes `state.tickets.find(t=>t.id==='adult')?.price` and `'Adult dinner ticket'`, yielding `£0.00` / blank preview for synced Studio events whose ticket ID is `'std'`.
2. **Promotions & Offers (`promotions-v7.html`):** Persists solely to `localStorage['roxsel-promotions-v2-fees']`, completely separate from `RoxselStore.getPromos()`. Codes like `GOLD10`, `MEMBER15`, `FLAT250`, `TABLE650` fail in `checkout.html`, while Studio drawer codes (`EARLY15`, `AUTUMN20`) never appear in the workbench. Header & `money()` ([promotions-v7.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/promotions-v7.html#L358) & [L370](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/promotions-v7.html#L370)) hardcode `GBP · Europe/London` and `£`.
3. **Prepaid & PAYG (`prepaid-payg-v2.html`):** Uses hardcoded mock `orgs` (`Crown Entertainment`, `LA Entertainment`, `Community Arts UK`), only overwrites `orgs[0].name/email`, never persists purchases/refunds/consents across reload, and hardcodes `rate: 45` instead of reading `RoxselStore.getPricingConfig().paygTicketFee`.
4. **My Tickets Wallet (`my-tickets-wallet-v2.html`):** Uses 5 hardcoded `sample` orders ([my-tickets-wallet-v2.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/my-tickets-wallet-v2.html#L574-L580)) and never loads `RoxselStore.findOrdersByEmail(sess.email)` — so buyers **never see orders they just purchased on `checkout.html`**. Also hardcodes `GBP` (`£`) and step-up OTP `'123456'`.

### H-2. Wrong `/contact` Route in ALL 9 Embedded Modules
- **Where:** `baseBuildEmbedHookScript` in [embed-transforms-v3.mjs](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/generator/lib/embed-transforms-v3.mjs); verified live in [ticket-config-v6.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/ticket-config-v6.html#L168), [promotions-v7.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/promotions-v7.html#L168), [pricing-v4.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/pricing-v4.html#L258), plus `our-story-v1.html`, `feature-atlas-v1.html`, `how-it-works-v1.html`, `prepaid-payg-v2.html`, `my-tickets-wallet-v2.html`, `event-studio-v4.html`.
- **Root cause:** `routeMap['/contact'] = '../01_public_web/organiser-profile.html'`, and the `roxsel.com` enquiry rewrite also routes to `organiser-profile.html`.
- **Impact:** Clicking Contact / Enquire / Talk to us inside any embedded iframe sends users to the sample organiser storefront instead of `contact.html` (or opening `window.parent.rxOpenContactModal`).

### H-3. `seats.html` → `checkout.html` Drops Metadata for the 6 New Seeded Events
- **Where:** `generator/surfaces/01-public-web.mjs` (`handoffToCheckout()`, `continueSeatsCheckout()`); `netlify_deploy/01_public_web/seats.html`.
- **Root cause:** `isoMap` and `isCharity` only include the 5 original slugs. The 6 events added by `roxsel-platform-v4.js` fall back to `Autumn Gala & Symphonic Sessions`, `Royal Albert Hall, London`, `2026-11-20T19:30:00Z`, `Europe/London`, and `isCharity: false` (affecting charity events such as `edinburgh-jazz-quartet-2027`, `kandy-heritage-gala-2027`, `chennai-fusion-chamber-2027`, `london-youth-strings-2027`). If no seats are selected, `continueSeatsCheckout()` silently hardcodes `'Royal VIP Box'` seats. Similarly, `event.html` hardcodes the same 3 ticket tiers (`Royal VIP Box £145`, `Family 4-Pack £180`, `Carer £0`) for every event regardless of currency or free status.

### H-4. `event-create.html` Async Seat-Map Cloning Race
- **Where:** `roxsel-platform-v4.js` wrapping `window.saveEventDraft`; `generator/surfaces/03-organiser-studio.mjs` (`event-create.html`).
- **Root cause:** `origSaveEv(status)` schedules `setTimeout(() => { window.location.href = './events.html'; }, 400);` before `assignSeatMapToEvent()` completes its async `fetch('/api/seatlayer/events/clone-map')`. The request is aborted mid-flight on redirect. Also native `saveEventDraft()` omits `currency`, `capacity`, and `hasSeatMap` when `roxsel-platform-v4.js` is absent.

### H-5. `serve.mjs` Crash, Path Traversal Guard & Missing Netlify Functions
- **Where:** `netlify_deploy/serve.mjs` (full read L1–L155).
- **Findings:**
  1. `decodeURIComponent((req.url || '/').split('?')[0])` lacks `try/catch` — any malformed `%` sequence crashes the local Node server with unhandled `URIError`.
  2. `readBody()` imposes no max payload size limit.
  3. No `Origin`/CORS allowlist on `/api/seatlayer/*` (any local browser tab could POST to `http://127.0.0.1:4173/api/seatlayer/buyer-access`).
  4. `safePath` strips leading `../` via regex instead of enforcing `resolvedPath.startsWith(ROOT + path.sep)`.
  5. **Production Netlify gap:** Static Netlify hosting has no Functions implementing `/api/seatlayer/maps`, `/api/seatlayer/events/clone-map`, or `/api/seatlayer/buyer-access` — so MCP map-list / clone-map / live buyer-access token minting return **404** on Netlify.

### H-6. Global Charity-Discount Overwrite in `roxsel-platform-v4.js`
- **Where:** `roxsel-platform-v4.js` (`rxSaveRatesBtn` handler).
- **Root cause:** Saving one organiser's `charityDiscountPct` writes into the **global** `RoxselStore.savePricingConfig()`, silently overriding every other organiser's charity rate and platform-wide `UK-draft-v4` pricing.

### H-7. Wildcard Privilege Escalation in Demo Auth
- **Where:** [store-v3.mjs](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/generator/lib/store-v3.mjs) / [index.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/index.html#L1798).
- **Root cause:** `isKnownOrg = emailLower === 'ops@smokearts.org' || /^ops@|smokearts/i.test(emailLower);` grants Box Office Admin access to **any** email starting with `ops@` or containing `smokearts`.

### H-8. Universal Hardcoded Passcode Bypass on `event.html`
- **Where:** `generator/surfaces/01-public-web.mjs` (`event.html` passcode gate).
- **Root cause:** Accepts `val === (activeEv.passcode || 'ROX2027') || val === 'ROX2027'`, so `'ROX2027'` unlocks even events configured with a custom passcode.

### H-9. Checkout Promo Cap Bypass & Client-Trusted Totals
- **Where:** `generator/lib/store-v3.mjs` (`findPromo()`, `placeOrder()`) & `01_public_web/checkout.html`.
- **Root cause:** `findPromo()` never verifies `p.used < p.max`; `promo.used` increments even on unpaid BACS orders; `placeOrder()` trusts client-supplied `totalNum`.

---

## 5. Medium-Severity Logic, State & Standards Issues

| ID | Location | Issue & Recommended Fix |
| --- | --- | --- |
| **M-1** | `orders.html`, `reports.html`, `seller-connect.html`, `store-v3.mjs` (`refundOrder`) | Hardcode `£` GBP for EUR/LKR/INR orders. Worst case: `seller-connect.html` substitutes `25` GBP whenever `ev.currency !== 'GBP'`. Pass `order.currency` / `ev.currency` through a single formatter. |
| **M-2** | `checkout.html` vs [store-v3.mjs](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/generator/lib/store-v3.mjs#L1844-L1852) | FX rate drift: `checkout.html` uses hardcoded multipliers (`390` LKR, `107` INR, `1.17` EUR, `1.28` USD, `1.95` AUD) that diverge from `convertMoneyText()` (`390.625`, `106.95`, `1.1696`, `1.2804`, `1.9493`). Reuse `RoxselStore.convertMoneyText()` exclusively. |
| **M-3** | `roxsel-platform-v4.js` (`dublin-winter-summit-2027`) | `vtz: 'Europe/Paris'` assigned to `'Convention Centre, Dublin'` — **1 hour off**; should be `'Europe/Dublin'`. |
| **M-4** | `settings-basics.html`, `settings-fees-billing.html`, `settings-design.html`, `settings-emails-contact.html`, `settings-team.html`, `06_gatekeeper_app/devices.html` | Form fields and rows (`#sbDateFmt`, `#sbTimeFmt`, `#sbWeek`, `#sbShowTz`, `#sbLang`, `#sbHold`, `fbOrdFee`, `fbTaxLbl`, `fbTaxMode`, design tabs, email templates, `addTeamRow()`, `devices[]`) are DOM/memory-only and reset on reload. Persist them in `RoxselStore`. |
| **M-5** | [settings-seating.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/02_organiser_studio/settings-seating.html#L105-L115) | Venue table lists only 4 venues — **omits `london-festival-2026` (Troxy Hall, 9,492 seats)** even though `seats.html` and `roxsel-platform-v4.js` support it. |
| **M-6** | `02_organiser_studio/events.html` (`#evCalWrap`) | Calendar grid is hardcoded (`evMap = {12, 18, 20, 27}` for Dec 7–27 only) and ignores created, edited, or seeded events. Also Studio `index.html` hardcodes `Default Timezone: Europe/London` and its timeframe dropdown only triggers a toast. |
| **M-7** | `pricing-v4.html` (`fetch('/api/public/pricing')`) | Selecting any country other than `GB` fails against the rejected mock fetch ([ticket-config-v6.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/ticket-config-v6.html#L8) shows the same shared hook rejecting `/api/public/pricing` with `static_demo`) and displays **`Unavailable`**. Also hardcodes `estimateTicketsPerOrder: 2` and omits a charity-discount toggle. |
| **M-8** | `01_public_web/login.html` | `demoPageRole('organiser')` routes to `journey.html` whereas `submitUnifiedPageLogin` routes to `index.html`. `?locked=1` always shows `'You have signed out cleanly'` even when redirecting an unauthenticated visitor. |
| **M-9** | `01_public_web/signup.html` | Pre-fills `'Ananya'` / `'Patel'` for new emails; `regOtpIn` is not cleared on resend; password rules (`valPw`) are purely cosmetic and short/invalid passwords are accepted. |
| **M-10** | `01_public_web/priority-access.html` | Exposes any email's waitlist entries solely by changing `#paEmail` without OTP verification. Add step-up OTP gating before displaying personal waitlist records. |
| **M-11** | `store-v3.mjs` (`makeQrToken()`, `rxRenderCleanQrSvg()`) & `06_gatekeeper_app/index.html` | `makeQrToken()` XOR-repeats 32 random bytes mod 64 instead of RFC 4648 base64url encoding. `rxRenderCleanQrSvg()` is a hash visual mock (not scannable by camera apps; note EAN-13 *is* valid ISO/IEC 15420). Offline scan mode does not queue scans into `scanAlerts`, so Reports never reflects offline conflicts. |
| **M-12** | [ticket-config.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/02_organiser_studio/ticket-config.html#L79-L81) + `ticket-config-v6.html` | Renders **two event selectors** stacked above each other: the Studio host bar (`#tcEventPick` + `Open Full Screen ↗`) and the iframe's own `.eventbar` (`#eventPicker` + `+ Event` + `Preview booking` + `Reset demo`). Consolidate into one host bar syncing via `postMessage`. |
| **M-13** | [contact.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/contact.html#L62) & [L87](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/contact.html#L87) | Highlights **`Who we Are`** as `is-active` on the Contact page, and pre-fills `Full name *` with **`Ranjith Silva`** (hardcoded personal name placeholder). Clear `value=""` and remove `is-active` from `Who we Are`. |
| **M-14** | [netlify.toml](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/netlify.toml#L10-L15) | `Permissions-Policy = "camera=()"` blocks browser `getUserMedia` camera scanning on `06_gatekeeper_app/index.html` when real scanning is enabled. Also `Cache-Control = "public, max-age=86400"` on unhashed `/assets/*` files causes browsers to serve stale CSS/JS up to 24 h after deploys (explains stale visuals seen in earlier screenshots!). Missing `Content-Security-Policy`. |

**Additional Medium notes:**
- **`03_super_admin/pricing.html`:** Does not validate `freeFee >= 0` / `NaN`, and omits `fixedOrderFee` (hardcoded `1.50` in `store-v3.mjs` and `checkout.html`).
- **`02_organiser_studio/settings-basics.html` / `extensions-p5.html`:** Sidebar links 5 items to `extensions-p5.html#<hash>` where active highlight stays stuck on `'extensions'`; `'Privacy policy'` jumps out of Studio into `../01_public_web/privacy.html`; `'Text message reminders'` jumps to `promote.html`.
- **`roxsel-platform-v4.js` (`enhanceSeatingSettingsPage`):** Dead branch `if (want && window.ROXSEL_STAGES && !window.ROXSEL_STAGES[want] && window.previewChart)` — unreachable because `aliasClonedStages()` populates `window.ROXSEL_STAGES[want]` immediately beforehand.
- **`store-v3.mjs` event dates vs `2026-12-20`:** `autumn-gala-2026` (`2026-11-20`), `london-festival-2026` (`2026-12-12`), and `colombo-cricket-fiesta-2026` (`2026-12-18`) are now **in the past** relative to today (`2026-12-20`), affecting Upcoming vs Past semantics.

---

## 6. Performance, Design, Dark Mode & Screenshot Reconciliation

### Performance & Jank Sources
1. **Heavy DOM-thrashing embed hook (`baseBuildEmbedHookScript`)** — present in all 9 embedded modules (e.g. [ticket-config-v6.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/ticket-config-v6.html#L204-L249), [pricing-v4.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/pricing-v4.html#L325-L370)): runs `setInterval(removeNetlifyBadge, 2500)` **plus** `MutationObserver({childList:true, subtree:true})` calling `document.querySelectorAll('*')` and `getComputedStyle(el)` across every DOM node in 9 iframes, alongside `darkenLightSurfaces()` calling `getComputedStyle` on every container element. Major cause of jank and CPU spikes.
2. **Competing resize loops:** `baseBuildEmbedHookScript` sends `rx-embed-height` whenever `Math.abs(h - lastSentH) > 2`, competing with v4's `> 8` debounce — and [event-studio-v4.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/event-studio-v4.html#L266) (and `prepaid-payg-v2.html`) still uses an un-debounced `postFullH()` inside `MutationObserver` with **no `lastH` guard**.
3. **Legacy React 16.0.1** (2017, unsupported) bundled inline in [my-tickets-wallet-v2.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/my-tickets-wallet-v2.html#L571).
4. **Deferred `roxsel-platform-v4.js` CLS:** Injected dynamically on `DOMContentLoaded` by [astryx-motion-v4.js](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/astryx-motion-v4.js#L469-L475), causing flash/shift from 5→11 events and injected `#rxOrgPicker` after initial paint.
5. **`hydrateHomepage()` stale-count skip:** Only re-renders `#homeTrendingStrip` / `#homeEventRows` when count changes, so editing titles/prices/venues without adding/removing an event won't refresh homepage cards.

### CSS, Layout & Dark Mode Findings (Verified in Current Source)
- **Conflicting `.rx-studio-nav` flex rule in [roxsel-v3.css](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/roxsel-v3.css#L1995) vs [L2846](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/roxsel-v3.css#L2846):** `flex-wrap: wrap` at L1995 is later overridden by `flex-wrap: nowrap` at L2846 (clean on desktop, check overflow clipping between `1121px–1420px` where `[data-rx-user]` hides below `1280px`).
- **Mobile `.rx-buyer-shell` padding regression ([roxsel-v3.css](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/roxsel-v3.css#L3054)):** `@media (max-width: 640px)` re-applies `padding: 16px 14px;` despite desktop flattening it to `padding: 0; border: 0;`.
- **Nested boxes inside `my-tickets-wallet-v2.html` ([L655–L660](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/my-tickets-wallet-v2.html#L655-L660)):** Outer `.rx-buyer-shell` border was removed in `roxsel-v3.css`, yet `Security & profile` inside the iframe still renders `<div class="notice">` bordered box inside `<section class="panel">` bordered box.
- **Event-cancelled dark-mode contrast bug in [my-tickets-wallet-v2.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/my-tickets-wallet-v2.html#L653):** Inline `style={{background:'#eaf7f0', color:'#0c3d29'}}` clashes with `darkenLightSurfaces()` repainting the background dark `#141f2b`, leaving dark `#0c3d29` text on dark navy!
- **Floating narrow filter label in [ticket-config-v6.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/ticket-config-v6.html#L220) & [L423](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/ticket-config-v6.html#L423):** Base CSS `.filters>*{max-width:230px}` caused `"Show unassigned configurations only"` to wrap into 3 narrow lines. `rx-tc-settings-parity` overrides `#content .filters>label{max-width:none!important;white-space:nowrap!important;}`, so verify visually after clearing browser cache (24 h `max-age`).
- **Inline light/red/green colours in modals & tables:** `orders.html`, `reports.html`, `banAlert` use inline `color:#991B1B` / `color:#087448` / `background:#fef3c7` where [roxsel-v3.css](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/roxsel-v3.css#L2547-L2552) only patches `div` and `span` (missing `td`, `small`, `p`).
- **`prepaid-payg-v2.html` Petrol teal bleed:** Keeps `#1c4747` active sidebar colour on non-Petrol themes.

### Low / Polish Backlog
- `03_super_admin/index.html`: `#adminThemeSelect` only lists 4 of 9 themes (`petrol`, `orange`, `ignite`, `imperial`), omitting `indigo`, `plum`, `crimson`, `ocean`, `gold`; `onSaRoleChange()` does not persist across sub-pages.
- `01_public_web/events.html` ([L2395–L2399](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/events.html#L2395-L2399)): Spotlight carousel stays hardcoded to 3 original events (never reflects newly seeded/created events).
- `01_public_web/organiser-profile.html`: Slices `evs.slice(0, 4)` (hides 7 of 11 events) and hardcodes `tickets@smokearts.org`, `vip@smokearts.org`, `finance@smokearts.org` regardless of active organiser.
- `04_buyer_mobile_app/index.html`: No link back to `find-tickets.html` (only `account.html` and `priority-access.html`).
- `02_organiser_studio/settings-banned.html`: Allows duplicate bans and marks past expiry dates as `'Active'`; no unban button.
- `settings-payments.html`: `downloadServiceAgreement()` omits `URL.revokeObjectURL(...)`.
- `roxsel-platform-v4.js`: Uses `window.prompt()` for `+ Add Organiser` with zero validation of ISO currency code or duplicate slug.
- `01_public_web/find-tickets.html`: Forwards raw `window.location.search.slice(1)` onto iframe `src` (sanitise allowed query keys in production).
- `astryx-motion-v4.js`: Quick Jump footer says `"54 pages"` while `buildCmdItems()` indexes 51 page entries (omits the 3 portal `login.html` pages).

### Reconciliation Against Attached Screenshots

| Screenshot | Observation in Image | Current Disk State (`roxsel_v4_netlify_update/`) |
| --- | --- | --- |
| `04 / WHY ROXSEL` dark mode (Images 5–6) | Dark invisible headings (`Zero fees on free events`, etc.) | **Likely pre-fix / cached:** [roxsel-v3.css](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/roxsel-v3.css#L1687-L1706) now overrides `--ink: #eef4f8` under `:root[data-theme][data-surface="dark"]` (`orange`, etc.). Confirm visually after cache bust. |
| `promote.html` clipped table & `PROMOTIONS V1` (Image 8) | Left text clipped (`"romotion"`, `"old ticket discount"`), stacked buttons, footer `ROXSEL · PROMOTIONS V1` | **Likely pre-fix / cached:** [promotions-v7.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/assets/promotions-v7.html#L326-L348) now hides `.sidefoot` (`display:none!important`), sets `td .actions { flex-wrap:nowrap }`, and wraps `.tablewrap` in `overflow-x:auto`. **Still verify** at `1280px` width that 7 columns don't horizontally clip. |
| `events.html` `Flagship Series` badge (Image 9) | White text on pale mint badge (low contrast) | **Fixed on disk:** [events.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/events.html#L87) now uses translucent `rgba(255,255,255,0.12)` background with `color:var(--mint)`. |
| `ticket-config.html` checkbox & double bar (Image 7) | Narrow wrapped checkbox floating in whitespace; top dropdown clipped | **Partially fixed on disk:** `rx-tc-settings-parity` fixes label wrapping, **but** [ticket-config.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/02_organiser_studio/ticket-config.html#L79) **still renders a duplicate event selector bar** above the iframe's own `.eventbar` (logged as **M-12**). |
| `my-tickets-wallet-v2.html` box-inside-box (Image 10) | Bordered `Security & profile` panel + inner bordered notice | **Partially fixed on disk:** Outer `.rx-buyer-shell` border removed on desktop, **but** mobile padding override & inner `<section class="panel">` + `<div class="notice">` nesting remain. |
| `contact.html?topic=demo` pre-filled name (Image 3) | `Ranjith Silva` pre-filled in `Full name *` | **Still live on disk** ([contact.html](file:///d:/Rox_ticket_documents/roxsel_v4_netlify_update/netlify_deploy/01_public_web/contact.html#L87)) — logged as **M-13**. |

---

## 7. Unavailable Runtime & Live-Browser Checks

The following checks **could not be executed** in this environment (`run_command` failed with `powershell: executable file not found in %PATH%`, and Chrome DevTools remote debugging reported `ENOENT: DevToolsActivePort`) and are **NOT** claimed as passed:

- Running `BUILD_AND_VERIFY.ps1` or `node netlify_deploy/serve.mjs`.
- Live HTTP status, console errors, and iframe cross-origin/postMessage timing on `http://127.0.0.1:4173/`.
- Visual pixel verification across **9 colour themes × 2 surface modes × mobile (390 px) / tablet (768 px) / desktop (1280–1920 px)**.
- Live SeatLayer Cloud SDK rendering, seat-hold countdown persistence, and `/api/seatlayer/*` MCP cloning round-trips.
- Keyboard-only tab order, modal focus-trap behaviour, screen-reader announcements, and real camera QR scanning.
- Verification of uncached asset behaviour on `https://roxsel-tickets-demo.netlify.app`.

---

## 8. Prioritised Remediation Roadmap

### Wave 1 — Stop-Ship Integrity & Build Safety
1. **Sync `generator/` and `netlify_deploy/`:** Copy `seatlayer-runtime-v4.js` into `generator/assets/`, update `build-html-v3.mjs`, reconcile `astryx-motion-v4.js` & `roxsel-platform-v4.js` diffs, and rebuild so stale inline headers in `ticket-config.html` / `promote.html` are cleared.
2. **Fix transactional integrity:**
   - Gate `scanPass()` on `order.status === 'Paid'` (or comp/free) + exact case-sensitive QR token match.
   - Decrement/enforce capacity in `placeOrder()`; keep BACS tickets pending until approved.
   - Enforce `promo.used < promo.max` and reject `#chkFreeOrder` bypass on paid events.
   - Pass `?event=<slug>` on all free-event CTAs (`index.html`, `events.html`) and extend `seats.html` `handoffToCheckout()` + `event.html` tiers to read dynamically from `RoxselStore.getEvents()`.
3. **Fix broken routing & races:**
   - Update `routeMap['/contact']` in `embed-transforms-v3.mjs` (and rebuild all 9 embeds) to point to `../01_public_web/contact.html` (or invoke `parent.rxOpenContactModal`).
   - Await `assignSeatMapToEvent()` before redirecting in `event-create.html`.
   - Harden `serve.mjs` (`try/catch` around `decodeURIComponent`, body size cap, `Origin` check, `startsWith(ROOT + path.sep)`), and add Netlify Functions for `/api/seatlayer/*` if live map cloning/holds are needed on Netlify.
4. **Fix auth & pricing leaks:** Remove `/^ops@|smokearts/i` wildcard admin escalation, drop hardcoded `'ROX2027'` fallback, scope organiser charity discount per organiser (not global `pricingConfig`), and fix `dublin-winter-summit-2027` timezone to `Europe/Dublin`.

### Wave 2 — Unify Data Silos & Currency/Settings Persistence
1. Bridge `my-tickets-wallet-v2.html`, `promotions-v7.html`, `ticket-config-v6.html`, and `prepaid-payg-v2.html` to `RoxselStore` (or clearly badge any demo-only mock sub-views).
2. Centralise currency formatting & FX conversion through `RoxselStore.convertMoneyText()` across `checkout`, `orders`, `reports`, `seller-connect`, `refundOrder`, `promotions-v7`, and `my-tickets-wallet-v2`.
3. Persist Settings form fields (`settings-basics`, `fees-billing`, `design`, `emails-contact`, `team`, `devices`) and add Troxy Hall (`london-festival-2026`) to `settings-seating.html`.
4. Fix `contact.html` (clear `Ranjith Silva`, fix active nav highlight), `login.html` (`?locked=1` copy + organiser landing), `signup.html` (clear prefill/OTP on resend, real password validation), and `pricing-v4.html` (non-GB fallback instead of `Unavailable`).
5. Update `netlify.toml` (`max-age=0, must-revalidate` or versioned asset filenames; allow `camera=(self)` for Gate Scanner).

### Wave 3 — Performance, Layout Polish & Accessibility
1. Replace `setInterval(removeNetlifyBadge, 2500)` + `querySelectorAll('*')` in `baseBuildEmbedHookScript` with a targeted selector check, unify embed height senders onto one debounced `> 8 px` handler (including `event-studio-v4.html` & `prepaid-payg-v2.html`), and migrate `my-tickets-wallet-v2.html` off React 16.0.1.
2. Remove the duplicate event-picker header on `ticket-config.html`, flatten the inner `Security & profile` bordered nesting in `my-tickets-wallet-v2.html`, fix dark-mode event-cancelled banner contrast, widen inline dark-mode overrides to `td`/`small`/`p`, and fix mobile `.rx-buyer-shell` padding.
3. Add the 3 portal login pages to `Ctrl+K` (matching `"54 pages"`), expose all 9 themes in Super Admin, update `organiser-profile.html` and Studio `events.html` calendar/spotlight to read live store data, and refresh seeded 2026 past event dates.
