# Roxsel Tickets v5 — QA-Fixed Copy

This folder (`d:\Rox_ticket_documents\roxsel_v5_qa_fixed\`) is an isolated sibling copy containing the full Wave 1, Wave 2, and Wave 3 QA fixes derived from `roxsel_v4_full_qa_audit.md`.

## Untouched Originals (Read-Only)
- `d:\Rox_ticket_documents\roxsel_v4_netlify_update\` — untouched
- `d:\Rox_ticket_documents\sun_6_dec\` — untouched (reused read-only for fonts, images, and embed sources via sibling path `../../sun_6_dec/`)
- `d:\Rox_ticket_documents\netlify_packages\` — untouched
- Live deployment `https://roxsel-tickets-demo.netlify.app` — untouched

## Key Fixes Included in v5
- **Build, Server & Netlify Parity (`C-3`, `H-5`, `M-14`):**
  - Bundles `astryx-motion-v4.js`, `roxsel-platform-v4.js`, and `seatlayer-runtime-v4.js` from `generator/assets/`.
  - Adds Netlify Functions under `netlify/functions/` (`seatlayer-maps.mjs`, `seatlayer-clone-map.mjs`, `seatlayer-buyer-access.mjs`) using `process.env.SEATLAYER_SECRET_KEY`.
  - Hardens `serve.mjs` (`decodeURIComponent` safety, 64 KB body limit, localhost `Origin` check, path traversal guard, blocks `netlify/` directory).
  - Updates `netlify.toml` (`Permissions-Policy: camera=(self)`, `must-revalidate` asset cache header, conservative CSP, `[functions]` + `/api/seatlayer/*` redirects).
- **Critical & High Logic Fixes (`C-1`, `C-2`, `C-4`, `H-1`–`H-9`):**
  - **Gate Scanner (`C-1`):** Blocks `Awaiting Bank Transfer`, `Refunded`, and `Cancelled` orders with explicit verdicts (`UNPAID (BACS)`, `REFUNDED / CANCELLED`), validates exact case-sensitive `RXT1:` QR tokens, and queues offline check-ins to Studio → Reports via `RoxselStore.addScanAlert`.
  - **Capacity & Inventory (`C-2`):** Enforces remaining event capacity in `placeOrder()` and defers `ev.sold` counting for BACS until `confirmBacsOrder()`.
  - **Free Event Routing (`C-4`):** Preserves `?free=1&event=<slug>` on all free-event CTAs across Home, Events, Organiser Storefront, and `roxsel-platform-v4.js`; hides `#chkFreeOrder` bypass on paid events.
  - **Embedded Workbenches & `/contact` (`H-1`, `H-2`):** Routes `/contact` and enquiry links to `contact.html`; adds local FX fallback for `/api/public/pricing`; prevents `infoScreen()` `'adult'` crash in Ticket Config; syncs saved Ticket Config prices & Promotions codes back to parent `RoxselStore`; reads PAYG fee in Prepaid/PAYG from `pricingConfig`; hydrates Wallet V2 orders cleanly with per-order currency symbols and flattens nested panel borders.
  - **Performance:** Removes 2.5 s Netlify badge polling and `querySelectorAll('*')` shadow-DOM thrashing in embedded pages; debounces `MutationObserver` and aligns resize threshold (`> 8`).
  - **Checkout, Events & Organisers (`H-3`, `H-4`, `H-6`, `H-7`, `H-8`, `H-9`):** Dynamic tiers & strict seat selection check on `event.html`/`seats.html`; awaits SeatLayer clone (1.5 s cap) before redirect; per-organiser `charityDiscountPct`; removed wildcard `/^ops@|smokearts/i` role escalation; removed universal `'ROX2027'` fallback bypass when event defines a custom passcode; enforces promo redemption caps (`used < max`) and defers BACS promo counting.
- **Medium, UX & Dark-Mode Fixes (`M-1`–`M-13`):**
  - Currency-aware `orders.html`, `reports.html`, `seller-connect.html`, and `refundOrder()` (with GBP-equivalent portfolio totals).
  - Consistent FX rates sourced from `RoxselStore.FX` in `checkout.html`.
  - Fixed `dublin-winter-summit-2027` timezone to `Europe/Dublin` (with migration for existing browser caches).
  - Persisted Settings Basics, Design Theme, Fees/Tax, Emails/Contact, Team Members (with Remove), Banned Emails (with Unban + duplicate/expiry checks), and Gate Devices (with Unpair); added `URL.revokeObjectURL` on Service Agreement downloads.
  - Added Troxy Hall (9,492 seats) to `settings-seating.html`; dynamic event calendar and wired KPI timeframe filter in Studio.
  - Consistent organiser landing on `login.html`; blank defaults & password validation + OTP clear-on-resend on `signup.html`; OTP gate for waitlist lookup on `priority-access.html`; cleared default `"Ranjith Silva"` and fixed navbar active state on `contact.html`; removed duplicate event bar above Ticket Config iframe.
  - Fixed dark-mode invisible headings inside Homepage `04 / WHY ROXSEL`, `.badge-mint` text contrast, Promotions V1 footer leak/clipping, Wallet V2 cancelled banner contrast, mobile `.rx-buyer-shell` padding, and all 9 themes + persisted role preview in Roxsel Admin (`+ fixedOrderFee` validation).

## Build, Verify & Run Locally
Because shell execution was unavailable in this session, **run these commands locally in PowerShell** to copy binary assets, generate `netlify_deploy/` + `Roxsel_v5_QA_Fixed.zip`, and execute `verify-site.mjs`:

```powershell
cd d:\Rox_ticket_documents\roxsel_v5_qa_fixed
.\BUILD_AND_VERIFY.ps1
```

Then preview locally (optional `.env` with `SEATLAYER_SECRET_KEY` — never commit `.env`):

```powershell
cd d:\Rox_ticket_documents\roxsel_v5_qa_fixed\netlify_deploy
node serve.mjs
```

Open `http://127.0.0.1:4173/`.

## Note on Verification
Source files in `roxsel_v5_qa_fixed\` have been updated and reviewed statically, **but `BUILD_AND_VERIFY.ps1`, `verify-site.mjs`, `node serve.mjs`, and live browser checks have not yet been executed** because `run_command` and Chrome DevTools were unavailable in this environment.
