# Roxsel Tickets — Phase 1 & Phase 2 Only (Fast-Track Plan & Ticket Backlog)

> [!IMPORTANT]
> **Scope Boundary — Zero AI Product Features Included (`en-GB`):**
> This plan covers **ONLY** the **Phase 0 prerequisite + Phase 1 (Core MVP) + Phase 2 (Commercial Add-Ons & Hybrid Billing)** — **73 tickets | 444 SP | 9 cycles (`22 Dec 2026 – 26 Feb 2027`)**.
> - **AI-assisted engineering** is used *only* as a development accelerator to compress coding/testing time.
> - **Excluded (Out of Scope):** **Phase 3** (native iOS/Android apps, Apple/Google Wallet, offline manifests/LAN mesh, white-label custom domains, global multi-region/API — `11 tickets / 87 SP`) and **Phase 4 — Roxsel Intelligence (AI features)** (`6 tickets / 42 SP`). Event creation and ticket config run as **structured manual forms/wizards**, with no AI assistants or LLM endpoints built in Phases 1–2.

---

## 1. Timeline Summary (Phase 1 & Phase 2 Only)

| Phase | Scope | Cycles | Dates | Duration | Tickets | SP | Traditional Plan | Milestone |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **Phase 0** *(Prereq)* | Standards v1.0, AWS IaC, CI/CD, 22-schema PG, OpenAPI 3.1, UI kit | `F-00` | `22 Dec – 29 Dec 2026` *(holiday-aware)* | 4 work days | 6 | 34 | 2 wks | **`M0`** (`29 Dec`) |
| **Phase 1** | **Core Production MVP** (web portals, SeatLayer, Stripe/BACS, QR/EAN-13, Scan PWA, Refunds, Admin, QA) | `F-01` – `F-05` | **`4 Jan – 5 Feb 2027`** | **5 wks** | **47** | **266** | 12 wks | **`M1`** (`5 Feb`) |
| **Phase 2** | **Commercial Release** (`M02–M07`, Promos `v7.1`, Prepaid/PAYG `V2`, POS, BNPL, Protection, Waitlist, SMS) | `F-06` – `F-08` | **`8 Feb – 26 Feb 2027`** | **3 wks** | **20** | **144** | 8 wks | **`M2`** (`26 Feb`) |
| **Total (P0–P2)** | **Production Web Platform — No Phase 3 / No AI** | `F-00` – `F-08` | **`22 Dec 2026 – 26 Feb 2027`** | **~9.5 wks** *(8 wks core build)* | **73** | **444** | **22 wks** | **Complete `M2`** |

---

## 2. Visual Roadmap (`M0 → M1 → M2`)

```mermaid
flowchart LR
    P0["F-00 · 22–29 Dec<br/>34 SP · Foundation"] --> M0(("M0<br/>29 Dec"))
    M0 --> F1["F-01 · 4–8 Jan · 61 SP<br/>Auth/RLS + EAN-13/QR"]
    F1 --> F2["F-02 · 11–15 Jan · 63 SP<br/>Events + SeatLayer + SES"]
    F2 --> F3["F-03 · 18–22 Jan · 62 SP<br/>Checkout + Stripe/BACS + Wallet"]
    F3 --> F4["F-04 · 25–29 Jan · 44 SP<br/>Scan PWA + Refunds + Admin"]
    F4 --> F5["F-05 · 1–5 Feb · 36 SP<br/>QA + k6 + ASVS + Cutover"]
    F5 --> M1(("M1 · MVP Live<br/>5 Feb 2027"))

    M1 --> F6["F-06 · 8–12 Feb · 55 SP<br/>Ticket Config M02-M07 + Prepaid"]
    F6 --> F7["F-07 · 15–19 Feb · 52 SP<br/>Promos v7.1 + Seller POS"]
    F7 --> F8["F-08 · 22–26 Feb · 37 SP<br/>BNPL + Protection + Waitlist + SMS"]
    F8 --> M2(("M2 · Phase 2 Live<br/>26 Feb 2027"))
```

### Delivery Streams (3 Parallel AI-Paired Engineers)
- **Stream A (BE / DB):** Senior TL/BE + AI agent (`be/` worktree) — RLS, inventory, Stripe/BACS webhooks, ledger, EAN-13/QR crypto, Admission API, Promotions, Prepaid/PAYG.
- **Stream B (FE / UX):** Senior FE + AI agent (`fe/` worktree) — React/TS port of `roxsel_v5_qa_fixed` (no iframes), Scan PWA, Wallet, Checkout, Studio, Ticket Config & Promos wizards.
- **Stream C (DO / Integrations / QA):** Full-Stack/DO + AI agent (`ops/` worktree) — AWS IaC, SeatLayer proxy, SES, Playwright/k6/Jest, WAF/ASVS L2, external gateways.
- **Mandatory human review gate:** Never auto-merge AI-generated edits to RLS policies, auth/JWT scoping, Stripe webhook verification, ledger arithmetic, QR/EAN-13 crypto, or refund balance guards.

---

## 3. External Actions to Kick Off Immediately (`22 Dec 2026`)

| Item | Needed By | Owner |
| :--- | :---: | :---: |
| Sign off Standards v1.0 & singular `pricing` schema transition | `29 Dec` (`M0`) | PO / TL |
| Provision live **`SEATLAYER_SECRET_KEY`** & clone-API SLA | `11 Jan` (`F-02`) | PO / DO |
| Start **Stripe Connect** live KYB/KYC onboarding | `29 Jan` (`F-05`) | PO |
| Verify **Amazon SES** domain (DKIM/SPF/DMARC) & prod exit | `15 Jan` (`F-02`) | DO |
| Confirm **thermal printer + handheld scanner** test kit | `1 Feb` (`F-05`) | PO / QA |
| Finalise **Klarna BNPL** & **Refund Protection** partner accounts | `22 Feb` (`F-08`) | PO |

---

## 4. Phase 0 — Prerequisite Foundation (`F-00` | `22–29 Dec 2026` | 6 Tickets | 34 SP)

| ID | Title | Stream | Pri | SP | Key Deliverable |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P0-01` | Approve Development Standards v1.0 & Exception Register | A | P0 | 3 | `RXT-STD-001..015` signed off; singular `pricing` transition plan; `en-GB`/`GBP`/`Europe/London` baseline. |
| `RXT-P0-02` | Monorepo, Branching & Automated CI/CD Quality Gates | C | P0 | 5 | `main`/`feature/*`/`fix/*`/`hotfix/*` rules; `tsc --strict`, ESLint, SQLFluff, Jest, PR checks. |
| `RXT-P0-03` | AWS DEV/UAT/PROD IaC (`eu-west-2`) | C | P0 | 8 | VPC, encrypted RDS PostgreSQL + PITR, ECS Fargate, private S3, Secrets Manager, CloudWatch, required tags. |
| `RXT-P0-04` | Canonical PostgreSQL 22-Schema Baseline & Migrations | A | P0 | 8 | All 22 domain schemas; UUID PKs, `BIGINT` minor units, `TIMESTAMPTZ` + `event_time_zone`, FK indexes. |
| `RXT-P0-05` | Shared API Core, OpenAPI 3.1 & RFC 9457 Error Handler | A | P0 | 5 | `/api/v1/*`, `camelCase` ↔ `snake_case`, OpenAPI spec (used to stub FE mocks), idempotency store, correlation IDs. |
| `RXT-P0-06` | Shared React/TS Design System & `v5` Baseline Freeze | B | P1 | 5 | 9 themes + light/dark parity, `360px`–`1920px`, WCAG 2.2 AA focus rings, zero nested panel boxes. |

---

## 5. Phase 1 — Core Production MVP (`F-01`–`F-05` | `4 Jan – 5 Feb 2027` | 47 Tickets | 266 SP)

### `F-01` · `Mon 4 Jan – Fri 8 Jan 2027` (12 Tickets | 61 SP) — Auth, RLS, Journey, Credentials & Audit
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P1-01` | PostgreSQL RLS & Cross-Tenant Guard | A | P0 | 8 | Restricted DB role; `pol_*` RLS on all tenant tables; automated tests prove Organiser A cannot access B. |
| `RXT-P1-02` | Unified Account & OTP-First Email Verification API | A | P0 | 5 | Single Buyer/Organiser principal; hashed 6-digit OTP, 15-min TTL, throttle, resend invalidates prior token. |
| `RXT-P1-03` | OAuth (Google/Apple), Passkeys & Password Policy | B/A | P0 | 5 | OIDC + WebAuthn passkeys; Argon2id + server password rules (`8+`, letter + number). |
| `RXT-P1-04` | Isolated Auth Portals: Roxsel Admin & Roxsel Scan | A | P0 | 5 | Separate JWT audiences; Admin = `@roxsel.co.uk` + MFA + session purpose; Scan = device token + PIN. |
| `RXT-P1-05` | Organiser Memberships, Invites & RBAC Matrix | A | P1 | 5 | DB-persisted roles (`Owner`, `Admin`, `Event Manager`, `Seller Connect`, `Scanner`); Owner protected. |
| `RXT-P1-06` | Public Auth & Account Pages (`/login`, `/signup`, `/account`, `/onboarding`) | B | P0 | 5 | Blank defaults (no `Ananya Patel`), OTP reset on resend, `?locked=1` copy, gated `/onboarding`. |
| `RXT-P1-07` | Box Office Settings & Global Locale Persistence | A | P0 | 5 | Name, slug, S3 logo, about, `date_format`, 24-hr `time_format`, BCP 47 locale, hold TTL, emails. |
| `RXT-P1-08` | 7-Step Organiser Journey State Machine & Gating | A | P0 | 5 | Enforces gates for Draft, Free £0 (4 steps), Buy Credits (2 steps), Paid (all 7), Payouts (3 steps) + CSV. |
| `RXT-P1-25` | Central EAN-13 Sequence (`BS ISO/IEC 15420:2025`) | C | P0 | 5 | `04` + 10 digits + mod-10 check digit; unique `VARCHAR(13)`; 80% exhaustion alert; never reused. |
| `RXT-P1-26` | Cryptographic QR Service (`BS ISO/IEC 18004:2024`) | C | P0 | 5 | CSPRNG 32 bytes → `RXT1:` + 43 base64url chars; SHA-256 index; KMS reprint copy; zero raw logging. |
| `RXT-P1-32` | Core Public Pages, Navigation, SEO & `Ctrl+K` | B | P1 | 3 | React routes for `Our Story`, `Features`, `How It Works`, `FAQ`, `Contact` modal; no iframe height jank. |
| `RXT-P1-39` | Central Append-Only Audit Log & Config Versioning | C | P0 | 5 | Immutable `audit.audit_logs`; blocks `UPDATE`/`DELETE`; scrubs passwords, raw QR, secrets, PAN. |

### `F-02` · `Mon 11 Jan – Fri 15 Jan 2027` (11 Tickets | 63 SP) — Events, SeatLayer, Pricing v4 & Emails
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P1-09` | Event CRUD, Incomplete Drafts, Publish Rules & `row_version` | A | P0 | 5 | Nullable dates for `incomplete` drafts; `TIMESTAMPTZ` + named IANA zone; optimistic concurrency. |
| `RXT-P1-10` | Studio Events List, Dynamic Calendar & Event Builder | B | P0 | 5 | Live calendar (replaces hardcoded Dec); manual structured form (no AI); awaits seat-map clone before nav. |
| `RXT-P1-11` | Core Ticket Types, Capacity & Atomic Reservation | A | P0 | 8 | `SELECT ... FOR UPDATE` preventing oversell; `allocated`/`held`/`sold`/`available`; blocks delete if `sold > 0`. |
| `RXT-P1-12` | Event Visibility (`public`/`unlisted`/`private`) & Passcode | A | P1 | 3 | Salted server-side passcode check; removes `'ROX2027'` fallback; excludes unlisted from public catalogue. |
| `RXT-P1-13` | Public Home, Discover, Storefront & Event Detail | B | P0 | 8 | API-driven Home, filters, organiser page (all live events), dynamic tiers/currency/timezone; `?event=<slug>`. |
| `RXT-P1-14` | SeatLayer Production Proxy API (`/api/v1/seating/*`) | C | P0 | 8 | ECS endpoint reading `SEATLAYER_SECRET_KEY` from Secrets Manager; async clone (`202`), CORS allowlist, timeouts. |
| `RXT-P1-16` | Basket & 15-Min Expiring Holds Service | A | P0 | 5 | `inventory_holds` TTL (`hold_duration_seconds`); idempotent extend/release; race-safe reaper job. |
| `RXT-P1-17` | Versioned Pricing Engine (`UK-draft-v4`) & FX Service | A | P0 | 8 | Integer minor units (`free=0`, `payg_ga=45`, `payg_seat=65`, `fixed_order_fee=150`, `vat_bps=2000`); per-org charity discount; single FX source. |
| `RXT-P1-18` | Public Pricing Page & Multi-Country Fee Calculator | B | P1 | 3 | Live `GB`/`IE`/`US`/`AU`/`CA`/`LK`/`IN` calculation; charity toggle; enquiries route to Contact. |
| `RXT-P1-27` | Vector Ticket Renderer (SVG/PDF) & Confirmation Page | C | P0 | 5 | Model 2 QR (Level M, 4-module quiet zone, `30×30 mm`) + EAN-13 (`37.29×22.85 mm`); distinct IDs shown. |
| `RXT-P1-28` | Transactional Email Service (Amazon SES) | C | P0 | 5 | Verified DKIM/SPF/DMARC; confirmation PDF, OTP, BACS, refund, invite templates; bounce logs. |

### `F-03` · `Mon 18 Jan – Fri 22 Jan 2027` (10 Tickets | 62 SP) — Checkout, Stripe, Ledger, BACS & Wallet
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P1-15` | Interactive Seat Picker (`seats.html`) & Venue Admin | B | P0 | 5 | Live SeatLayer SDK; dynamic metadata/currency; orphan-seat warning; all 5 venues incl. Troxy Hall. |
| `RXT-P1-19` | Checkout Order API: Server Totals, Free Guard & Banlist | A | P0 | 8 | Rejects client totals & free bypass on paid events; live email/`*@domain` ban check; Gift Aid; idempotency key. |
| `RXT-P1-20` | Core Discount Codes API & Management (MVP) | A | P1 | 5 | `%`/fixed codes; atomic `used < max_uses`; defers usage on pending BACS orders; single DB source. |
| `RXT-P1-21` | Stripe Connect Direct & PaymentIntent Integration | A | P0 | 8 | Tokenised Stripe Elements (Card, Apple/Google Pay); Connect check; 3DS2 / `requires_action`; no PAN/CVV stored. |
| `RXT-P1-22` | Signed Webhook Processor, Outbox & Double-Entry Ledger | A | P0 | 8 | HMAC verify + dedup (`webhook_events`); `outbox_events`; `finance.journal_entries`; confirms only via webhook. |
| `RXT-P1-23` | Offline Bank Transfer (BACS) 48h Hold & Settlement | A | P1 | 5 | `awaiting_bank_transfer` holds seats 48h with **zero active QR/EAN-13** until Studio confirms receipt. |
| `RXT-P1-24` | Public Checkout UI (Guest Checkout & Breakdown) | B | P0 | 5 | 1-col mobile / sticky desktop; hides free waiver on paid events; live ban warning; removes `£0.48` placeholder. |
| `RXT-P1-29` | Rebuild `My Tickets` in React/TS (Retire React 16.0.1) | B | P0 | 8 | Native React/TS (no iframe); live API orders; flattened cards; fixed dark cancelled banner; responsive. |
| `RXT-P1-30` | Guest Email-OTP Order Lookup, Resend & Contact Routing | B | P0 | 5 | OTP-verified order lookup; resend QR/EAN-13 PDF; allowlisted query params; clean `/contact` routing. |
| `RXT-P1-31` | Privacy Centre, Cookie Consent & DSAR Intake | C | P1 | 5 | 5-category consent persisted w/ policy version; marketing prefs separated from cookies; DSAR queue. |

### `F-04` · `Mon 25 Jan – Fri 29 Jan 2027` (7 Tickets | 44 SP) — Scanner PWA, Refunds, Reports & Admin
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P1-33` | Online Admission Validation API (Dual QR & EAN-13) | A | P0 | 8 | Device/event scope, `RXT1:` + EAN-13 check digit, **strict `order.status === 'paid'`**, atomic check-in, scan logs. |
| `RXT-P1-34` | `Roxsel Scan` Web/PWA App & Device Registry | B | P0 | 8 | `camera=(self)`; live QR+EAN-13 scan + manual fallback; colour/audio verdicts; supervisor override; pair/unpair. |
| `RXT-P1-35` | Studio Overview, Orders View & Banned Emails CRUD | B | P0 | 5 | Live KPIs + timeframe filter; dynamic Box Office/timezone; Orders search; banlist CRUD, expiry & CSV import. |
| `RXT-P1-36` | Persistent Partial & Full Refunds API + Drawer | A | P0 | 8 | Compensating `payment.refunds` + journal entry; per-currency cap; Stripe Refund API; revokes QR/EAN-13; email. |
| `RXT-P1-37` | Financial Reports & Formula-Safe CSV Exports | C | P1 | 5 | `reporting.vw_*`; multi-currency + GBP rollup; free waiver & charity reports; formula-injection sanitised CSV. |
| `RXT-P1-38` | Roxsel Admin Console (Charity, Pricing, Journey, Themes) | C | P0 | 5 | Role-scoped views; per-org charity toggle; validated pricing editor; masked PII journey audit; 9 themes. |
| `RXT-P1-40` | Statutory Legal Hold, DSAR Fulfilment & Anonymisation | A | P1 | 5 | 6-yr HMRC ledger hold; portable JSON export; erasure redacts PII while preserving immutable ledger. |

### `F-05` · `Mon 1 Feb – Fri 5 Feb 2027` (7 Tickets | 36 SP) — QA, Security, Hardware Scan & **`M1` Launch**
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P1-41` | Automated Unit, Integration & Cross-Tenant Tests | A | P0 | 5 | Jest suite covering §8 invariants, RLS denial, EAN-13/QR uniqueness, refunds, promo caps, webhook idempotency (≥80%). |
| `RXT-P1-42` | Playwright E2E, Responsive & `WCAG 2.2 AA` Suite | B | P0 | 8 | Free/paid seated/BACS/refund/scan E2E at `360–1920px`; 9 themes × light/dark; axe-core zero critical issues. |
| `RXT-P1-43` | `k6` Load, Concurrency & Oversell Stress Tests | A | P0 | 5 | Last-seat burst (zero oversell), parallel promo cap, simultaneous QR+EAN scan (1 admitted), webhook storm. |
| `RXT-P1-44` | Security (`ASVS L2` / API Top 10), WAF & PCI SAQ-A | C | P0 | 5 | CloudFront + WAF + Turnstile; strict CSP/HSTS/`camera=(self)`; SAST/DAST clean; PCI SAQ-A confirmed. |
| `RXT-P1-45` | Physical Barcode & QR Print/Scan Matrix | C | P0 | 3 | Real thermal stock + A4 PDF + phone OLED/LCD tested with iOS/Android cameras & handheld scanners. |
| `RXT-P1-46` | Observability, DR Restore Drill & Docs Freeze | C | P0 | 5 | CloudWatch alarms (5xx, webhooks, EAN 80%), RDS backup restored in UAT, runbooks, frozen ERD/OpenAPI/RBAC. |
| `RXT-P1-47` | UAT Sign-Off, Standards §16 Gate & **`M1` Go-Live** | All | P0 | 5 | All 16 §16 checks evidenced; formal Roxsel approval; DNS/SSL cutover; live £0 + £1 smoke test & refund. |

---

## 6. Phase 2 — Commercial Add-Ons & Hybrid Billing (`F-06`–`F-08` | `8 Feb – 26 Feb 2027` | 20 Tickets | 144 SP)

### `F-06` · `Mon 8 Feb – Fri 12 Feb 2027` (8 Tickets | 55 SP) — Ticket Config `M02–M07` & Prepaid/PAYG Core
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P2-01` | `M02` Ticket Options (Choices, Scopes, Caps & Deadlines) | A/B | P1 | 8 | Paid/included upgrades, `per ticket`/`order`/`table`, stock caps, amendment deadlines. |
| `RXT-P2-02` | `M03` Add-On Products & Independent Stock | A/B | P1 | 5 | Parking/merch/programmes with separate inventory never inflating admission capacity. |
| `RXT-P2-03` | `M04` Custom Questions & `M05` Instructions w/ Ack | A/B | P1 | 5 | Form builder (`text`/`select`/`date`/etc.), sensitive-data RBAC flags, mandatory ack messages. |
| `RXT-P2-04` | `M06` Customer Requests Inbox & `M07` Reusable Templates | A/B | P1 | 8 | Triage statuses (`New`/`In review`/`Resolved`/`Unable`); template snapshot/assign/safe unassign. |
| `RXT-P2-05` | Unified Checkout Integration & Visual Ticket Designer | B | P1 | 8 | Single event selector bar (retires `ticket-config-v6` iframe); manual designer protects QR/EAN quiet zones (no AI). |
| `RXT-P2-11` | Prepaid Credit Lots & 7-Day Coverage Warning Engine | C | P1 | 8 | FIFO lots (`bought`/`used`/`held`/`refunded`); daily 7-day coverage check (3 reminders; sales stay open). |
| `RXT-P2-12` | Automatic PAYG Fallback, Daily Invoices & Recovery | C | P1 | 8 | Consented `PAYG-UK-*` mandate; fallback billing at agreed rate; daily invoices & recovery loop. |
| `RXT-P2-13` | Unused Credit Refund Workflow & Admin Approvals | C | P1 | 5 | Blocks while active events exist; holds lot at original net + VAT value; Admin approve/reject ledger entry. |

### `F-07` · `Mon 15 Feb – Fri 19 Feb 2027` (7 Tickets | 52 SP) — Promotions `v7.1`, Prepaid UI & Seller POS
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P2-06` | Promotions Calculation Engine (Integer Minor Units) | A | P1 | 13 | `%`, fixed, price, free, bundle, BOGO, order & fee overrides/caps; priority/stacking; exact penny spread. |
| `RXT-P2-07` | 6-Step Promotions Wizard & Bulk Code Generator UI | B | P1 | 8 | Native React/TS (retires `promotions-v7` iframe); 6-step wizard; bulk unique codes; fee-override view. |
| `RXT-P2-08` | Scheduled Pricing Rules (Early Bird / Late Tiers) | A/B | P1 | 5 | Date-window & unit-limited rules; locks historical order snapshots; protects used rules. |
| `RXT-P2-09` | Gift Vouchers, Buyer Credit Ledger & Referral Campaigns | A/B | P1 | 8 | Separate `buyer_credit_accounts` ledger; voucher expiry/suspend; affiliate commission reporting. |
| `RXT-P2-10` | Promotions Reports, Caps & Refund Restoration | A | P1 | 5 | Atomic `max_uses`/`per_code`/`per_customer`/`budget` caps; optional restoration on refund; CSV & audit. |
| `RXT-P2-14` | Integrated Prepaid/PAYG Organiser & Admin UI | C | P1 | 5 | Native horizontal sub-tabs in Settings → Billing (retires `prepaid-payg-v2` iframe); multi-org Admin directory. |
| `RXT-P2-15` | Seller Connect POS (`Interface #5`) & Thermal Batches | C | P1 | 8 | Standard/Cash/Comp/Printed modes; `print_batches` reserve stock cleanly; thermal EAN-13+QR; seller reconciliation. |

### `F-08` · `Mon 22 Feb – Fri 26 Feb 2027` (5 Tickets | 37 SP) — BNPL, Protection, Waitlist, SMS & **`M2` Release**
| ID | Title | Stream | Pri | SP | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `RXT-P2-16` | BNPL: Klarna via Stripe Acquiring Integration | C | P1 | 8 | Country/currency eligibility; instalment disclosures; async webhook settlement & dispute/refund sync. |
| `RXT-P2-17` | Ticket Refund Protection Partner API & Claims Flow | C | P1 | 8 | Server quote API (replaces static `£6.50`); policy issuance webhook; claim portal link; revenue-share ledger. |
| `RXT-P2-18` | PayPal & Square Adapters + Managed Payouts | C | P2 | 8 | Provider-agnostic payment adapter; tokenised checkout, signed webhooks, managed payout schedule. |
| `RXT-P2-19` | Priority Access Waitlist, Exchanges & Multi-Checkout | A/B | P1 | 8 | OTP-gated waitlist lookup; fair expiring invites; exchanges preserving original order + reissued QR/EAN-13; multi-event basket. |
| `RXT-P2-20` | Twilio SMS/WhatsApp Delivery & **`M2` Phase 2 Gate** | All | P1 | 5 | E.164 opt-in SMS/WhatsApp reminders + balance billing; full Phase 2 regression, k6 promo/credit tests & `M2` sign-off. |

---

## 7. Quick Pilot Cut Option (If You Want `M1` Soft-Launch on `29 Jan 2027`)

Deferring `17 SP` of non-critical items to `M1.1` (`25 Jan – 5 Feb`) — **without touching security, RLS, payments, QR/EAN-13, or gate checks** — lets a pilot GB event sell 1 week earlier:
- `RXT-P1-03` (Apple/Passkeys, keep Email OTP + Google first — `3 SP`)
- `RXT-P1-12` (Private passcode gate — `3 SP`)
- `RXT-P1-18` (Non-GB pricing calculator — `3 SP`)
- `RXT-P1-32` (Secondary marketing pages already static on Netlify — `3 SP`)
- `RXT-P1-40` (Self-serve DSAR/Legal Hold UI, manual logged intake for 14 days — `5 SP`)

---

## 8. Explicitly Out of Scope for This Document

- **Phase 3 (`11 tickets / 87 SP`):** Native iOS/Android Buyer & Organiser apps, Apple/Google Wallet, offline signed manifests + conflict queue, venue LAN relay, white-label custom domains, global multi-region/i18n, public REST API, ISO 27001 readiness.
- **Phase 4 (`6 tickets / 42 SP`):** **Roxsel Intelligence (AI)** — isolated AI data store, Event Draft AI Agent, Ticket Config AI Recommender, Support RAG Assistant, Demand/Fraud AI Analytics, AI Evals. *(Per Standards v1.0, requires separate quotation and approval after core platform acceptance.)*
