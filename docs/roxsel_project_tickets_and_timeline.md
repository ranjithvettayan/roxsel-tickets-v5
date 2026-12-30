# Roxsel Tickets — Phase 1 & Full Project Ticket Backlog + Timeline

> [!IMPORTANT]
> **Baseline & Scope Alignment (`en-GB`):** Every ticket below is grounded in **Roxsel Development Standards v1.0** (`17 Dec 2026`, `RXT-STD-001..015`), the **v5 QA-fixed prototype** (`roxsel_v5_qa_fixed/`), the **v4 QA audit** (`roxsel_v4_full_qa_audit.md`), and client handover packs (`v6.1`, `v7.1`, `Prepaid/PAYG V2`, `Pricing v4`, `Wallet v2`, `Dec 11`). Per Standards v1.0 (pp. 1, 3, 21), **Roxsel Intelligence (Phase 4 / AI)** is strictly gated behind full acceptance of the core platform (**M3**).

---

## 1. Executive Summary & Programme Metrics

| Phase | Scope | Sprints | Dates (2027) | Duration | Tickets | Story Points | Gate Milestone |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| **Phase 0** | Standards sign-off, AWS IaC, CI/CD, 22-schema PostgreSQL, OpenAPI | `SP-01` | `4 Jan – 15 Jan` | 2 wks | 6 | 34 | **M0:** Foundation Ready |
| **Phase 1** | **Core Production MVP** (6 web portals/PWA, live payments, SeatLayer, QR/EAN-13, Admin, QA) | `SP-02` – `SP-07` | `18 Jan – 9 Apr` | 12 wks | **47** | **266** | **M1:** Production Launch |
| **Phase 2** | Ticket Config `M02–M07`, Promotions `v7.1`, Prepaid/PAYG `V2`, Seller Connect POS, BNPL, Refund Protection, Waitlist | `SP-08` – `SP-11` | `12 Apr – 4 Jun` | 8 wks | 20 | 144 | **M2:** Full Commercial Release |
| **Phase 3** | Native Mobile Apps, Apple/Google Wallet, Offline Scan + Venue LAN, White-Label, Global Multi-Region | `SP-12` – `SP-14` | `7 Jun – 16 Jul` | 6 wks | 11 | 87 | **M3:** Core Platform Accepted |
| **Core Subtotal** | **Phases 0–3 (Required before AI)** | `SP-01` – `SP-14` | `4 Jan – 16 Jul` | **28 wks** | **84** | **531** | **Unlocks Phase 4** |
| **Phase 4** | **Roxsel Intelligence (AI)** — separate quote & data boundary | `SP-15` – `SP-17` | `19 Jul – 27 Aug` | 6 wks | 6 | 42 | **M4:** AI Release |
| **Full Programme** | **Phases 0–4 End-to-End** | `SP-01` – `SP-17` | **`4 Jan – 27 Aug`** | **34 wks** | **90** | **573** | Complete Platform |

### Baseline Team Assumptions (for Sprint Estimates)
- **Kickoff date:** Monday `4 Jan 2027` (2-week sprints; `1 SP ≈ 0.5–1.0` ideal engineering day including PR review & unit tests).
- **Recommended squad (~42–50 SP/sprint):** `1 × TL` (Tech Lead / Architect), `2 × BE` (Node/TS/PostgreSQL), `2 × FE` (React/TS), `1 × DO` (AWS/IaC/Security), `1 × QA` (Jest/Playwright/k6), `0.5 × UX`, `1 × MOB` (joins full-time from `SP-06` for Roxsel Scan PWA/hardware and leads `SP-12–SP-14`), `1 × PO` (Roxsel approver).
- *Pre-kickoff (`22 Dec 2026 – 3 Jan 2027`):* Commercial sign-off on Standards v1.0, Stripe/SeatLayer credentials, and repository branching (`main`, `feature/*`, `fix/*`, `hotfix/*`).

---

## 2. Visual Delivery Roadmap & Critical Path

```mermaid
flowchart LR
    P0["Phase 0 · SP-01<br/>4–15 Jan · 34 SP<br/>Foundation & IaC"] --> M0(("M0"))
    M0 --> P1A["SP-02 · 18–29 Jan<br/>Auth, RLS & Journey"]
    P1A --> P1B["SP-03 · 1–12 Feb<br/>Events & SeatLayer"]
    P1B --> P1C["SP-04 · 15–26 Feb<br/>Checkout & Stripe"]
    P1C --> P1D["SP-05 · 1–12 Mar<br/>QR/EAN-13 & Wallet"]
    P1D --> P1E["SP-06 · 15–26 Mar<br/>Scanner, Studio & Admin"]
    P1E --> P1F["SP-07 · 29 Mar–9 Apr<br/>QA, k6, Security"]
    P1F --> M1(("M1 · MVP Live<br/>9 Apr 2027"))

    M1 --> P2A["SP-08 · 12–23 Apr<br/>Ticket Config M02-M07"]
    P2A --> P2B["SP-09 · 26 Apr–7 May<br/>Promotions v7.1"]
    M1 --> P2C["SP-10 · 10–21 May<br/>Prepaid/PAYG & POS"]
    P2B --> P2D["SP-11 · 24 May–4 Jun<br/>BNPL, Protection, Waitlist"]
    P2C --> P2D
    P2D --> M2(("M2 · Commercial<br/>4 Jun 2027"))

    M2 --> P3A["SP-12 · 7–18 Jun<br/>Mobile & Wallets"]
    M2 --> P3B["SP-13 · 21 Jun–2 Jul<br/>Offline Scan & LAN"]
    P3A --> P3C["SP-14 · 5–16 Jul<br/>White-Label & Global"]
    P3B --> P3C
    P3C --> M3(("M3 · Core Accepted<br/>16 Jul 2027"))

    M3 -->|"Separate Quote & Approval"| P4["Phase 4 · SP-15–17<br/>19 Jul–27 Aug · 42 SP<br/>Roxsel Intelligence (AI)"]
    P4 --> M4(("M4 · AI Live<br/>27 Aug 2027"))
```

### Critical Path
`RXT-P0-03` (AWS/RDS) → `RXT-P0-04` (22-schema PG) → `RXT-P1-01` (RLS isolation) → `RXT-P1-11` (Atomic inventory) → `RXT-P1-19/21/22` (Checkout + Stripe + Webhooks + Ledger) → `RXT-P1-25/26` (EAN-13 + QR tokens) → `RXT-P1-33` (Strict admission validation) → `RXT-P1-43/44/47` (k6 concurrency + OWASP/PCI + Go-Live `M1`).

---

## 3. Master Sprint Timeline (`SP-01` – `SP-17`)

| Sprint | Dates (2027) | Phase | Theme / Focus | Tickets | SP | Exit Deliverable |
| :---: | :--- | :---: | :--- | :---: | :---: | :--- |
| `SP-01` | `4 Jan – 15 Jan` | P0 | Standards, AWS IaC, 22-schema PG, OpenAPI, CI | 6 | 34 | DEV/UAT live + migrated DB + CI green |
| `SP-02` | `18 Jan – 29 Jan` | P1 | Identity, OTP Auth, RLS Isolation, 7-Step Journey | 8 | 43 | Cross-tenant isolated auth & onboarding |
| `SP-03` | `1 Feb – 12 Feb` | P1 | Events, Drafts, Atomic Inventory, SeatLayer Cloud | 8 | 47 | Live seat-map picker & 15-min holds |
| `SP-04` | `15 Feb – 26 Feb` | P1 | Pricing `v4`, Checkout, Stripe Connect, BACS, Ledger | 8 | 50 | End-to-end sandbox card + BACS orders |
| `SP-05` | `1 Mar – 12 Mar` | P1 | EAN-13/QR Issuance, SES Emails, Buyer Wallet Rebuild, Privacy | 8 | 41 | Scannable PDF/email passes & OTP portal |
| `SP-06` | `15 Mar – 26 Mar` | P1 | Online Gate Scanner, Refunds, Reports, Admin & Audit | 8 | 49 | Full operational loop + immutable audit |
| `SP-07` | `29 Mar – 9 Apr` | P1 | QA Automation, k6 Load, ASVS L2, Hardware Scan, Cutover | 7 | 36 | **M1: Phase 1 Production Go-Live** |
| `SP-08` | `12 Apr – 23 Apr` | P2 | Ticket Config Library (`M02–M07`) + Designer | 5 | 34 | Options, add-ons, questions & templates |
| `SP-09` | `26 Apr – 7 May` | P2 | Promotions `v7.1`, Scheduled Pricing, Vouchers, Affiliates | 5 | 39 | Full rules engine & buyer credit ledger |
| `SP-10` | `10 May – 21 May` | P2 | Prepaid Credits / PAYG `V2` + Seller Connect POS | 5 | 34 | Hybrid billing & thermal POS allocations |
| `SP-11` | `24 May – 4 Jun` | P2 | Klarna BNPL, Refund Protection, PayPal/Square, Waitlist, SMS | 5 | 37 | **M2: Phase 2 Commercial Release** |
| `SP-12` | `7 Jun – 18 Jun` | P3 | Buyer & Organiser Native Apps, Apple/Google Wallet | 3 | 29 | TestFlight / Play internal builds |
| `SP-13` | `21 Jun – 2 Jul` | P3 | Offline Signed Manifests, Conflict Queue & Venue LAN | 3 | 24 | Disconnected multi-door scan tested |
| `SP-14` | `5 Jul – 16 Jul` | P3 | White-Label Domains, Global Multi-Region, Public API | 5 | 34 | **M3: Core Platform Acceptance** |
| `SP-15` | `19 Jul – 30 Jul` | P4 | AI Data Boundary, Event Draft & Ticket Config Agents | 3 | 21 | Separate AI sandbox + draft assistant |
| `SP-16` | `2 Aug – 13 Aug` | P4 | Support RAG Assistant & Demand/Fraud Analytics | 2 | 16 | Guardrailed support & risk dashboards |
| `SP-17` | `16 Aug – 27 Aug` | P4 | AI Evals, Red-Team Safety, Cost Caps & Rollout | 1 | 5 | **M4: Roxsel Intelligence Release** |

> [!TIP]
> **Parallelising to compress calendar time:** If you want **Phase 1 live faster (~9 weeks instead of 12)**, add `1 × BE` and `1 × FE` from `SP-02` so SeatLayer (`SP-03`) and Email/Credential Services (`SP-05`) run alongside Auth & Checkout.

---

## 4. Phase 0 — Foundation & Standards Tickets (`SP-01` | 6 Tickets | 34 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Key Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P0-01` | Approve Development Standards v1.0 & Exception Register | Docs | P0 | PO/TL | 3 | — | Formal sign-off on `RXT-STD-001..015`; documented transition plan for legacy singular `pricing` table names; UK baseline (`en-GB`, `GBP`, `Europe/London`, 24-hr) locked with global ISO/IANA support. |
| `RXT-P0-02` | Monorepo, Branching & Automated CI/CD Quality Gates | Infra | P0 | TL/DO | 5 | — | `main`, `feature/*`, `fix/*`, `hotfix/*` protection; Conventional Commits check; ESLint, Prettier, TypeScript `strict`, SQLFluff, Jest, and PR approval enforced on every merge. |
| `RXT-P0-03` | AWS DEV/UAT/PROD Infrastructure as Code (`eu-west-2`) | Infra | P0 | DO | 8 | `P0-01` | Terraform/CDK for `roxsel-prod-eu-west-2-vpc`, `roxsel-prod-postgres-01` (encrypted + PITR), ECS Fargate `roxsel-prod-core`, private S3 `roxsel-prod-ticket-assets-*`, Secrets Manager `/roxsel/prod/*`, CloudWatch, required resource tags (`Project`, `Environment`, `Owner`, `Component`, `CostCentre`, `DataClassification`, `ManagedBy`). |
| `RXT-P0-04` | Canonical PostgreSQL 22-Schema Baseline & Migrations | Infra | P0 | BE/TL | 8 | `P0-03` | All 22 domain schemas created (`identity`, `organisation`, `event`, `venue`, `inventory`, `ticketing`, `commerce`, `payment`, `finance`, `pricing`, `credit`, `promotion`, `distribution`, `admission`, `customer`, `waitlist`, `communication`, `reporting`, `configuration`, `integration`, `audit`, `compliance`); snake_case/plural rules, UUID PKs, `BIGINT` minor currency units, `TIMESTAMPTZ` + `event_time_zone`, explicit FK indexes, versioned migrations. |
| `RXT-P0-05` | Shared API Core, OpenAPI 3.1 & RFC 9457 Error Handler | Task | P0 | BE | 5 | `P0-02` | Node/TS `/api/v1/*` API gateway consuming canonical `camelCase` JSON ↔ `snake_case` DB mapper; OpenAPI spec generation; RFC 9457 problem details; request validation; pagination/filtering; correlation ID middleware; idempotency-key store. |
| `RXT-P0-06` | Shared UI Design System Package & v5 Prototype Freeze | Task | P1 | UX/FE | 5 | `P0-02` | React/TS component library implementing Roxsel tokens (9 themes + light/dark parity, no nested panel boxes, mobile-first `360px`–`1920px`, WCAG 2.2 AA focus rings, skip links, crisp typography); `roxsel_v5_qa_fixed` tagged as UX reference baseline (fixing `Our Story`, `Ticket Config`, `Wallet`, `Promotions`, and `Prepaid` embed parity). |

---

## 5. Phase 1 — Core Production MVP Tickets (Full Detail | `SP-02`–`SP-07` | 47 Tickets | 266 SP)

### Epic E1-01 · Identity, Auth, RBAC & Multi-Tenant Isolation (`SP-02`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-01` | PostgreSQL Row-Level Security (RLS) & Cross-Tenant Guard | Infra | P0 | BE/TL | 8 | `P0-04` | Restricted app DB role (non-owner); `pol_*` RLS policies on all tenant tables (`organiser_id`); composite FK `(organiser_id, id)`; automated negative tests prove Organiser A cannot read/write Organiser B events, orders, customers, or reports. |
| `RXT-P1-02` | Unified Account & OTP-First Email Verification API | Story | P0 | BE | 5 | `P0-05`, `P1-01` | One principal for Buyer & Organiser; 6-digit single-use OTP hashed in DB, 15-min expiry, attempt throttling, resend invalidates previous token; zero hardcoded sandbox OTPs in prod; `journey_log` timestamps recorded. |
| `RXT-P1-03` | OAuth (Google/Apple), WebAuthn Passkeys & Password Policy | Story | P0 | BE/FE | 5 | `P1-02` | Working OAuth 2.0/OIDC + FIDO2 passkey enrol/rename/revoke; optional password enforces real server validation (8+ chars, letter + number; Argon2id hashing) — resolves QA `M-9`. |
| `RXT-P1-04` | Isolated Auth Portals: Roxsel Admin & Roxsel Scan | Story | P0 | BE/FE | 5 | `P1-02` | Separate JWT audiences/sessions: Admin restricted to verified `@roxsel.co.uk` + hardware MFA + mandatory audit session purpose; Scan uses enrolled device token + shift PIN; **zero** wildcard `ops@`/`smokearts` escalation — resolves QA `H-7`. |
| `RXT-P1-05` | Organiser Memberships, Team Invitations & RBAC Matrix | Story | P1 | BE/FE | 5 | `P1-01`, `P1-02` | Roles (`Owner`, `Administrator`, `Event Manager`, `Seller Connect Staff`, `Door Scanner`) stored in `identity`/`organisation`; invite, accept, revoke/remove persisted in DB (protects `Owner`) — resolves QA `M-4` (`settings-team.html`). |
| `RXT-P1-06` | Unified Public Auth & Account Pages (`/login`, `/signup`, `/account`, `/onboarding`) | Story | P0 | FE | 5 | `P1-02`, `P1-03` | React/TS screens matching v5 UX; blank defaults on signup (no `Ananya Patel` prefill, clears OTP on resend — `M-9`); accurate `?locked=1` copy & consistent organiser redirect (`M-8`); `/onboarding` gated behind auth. |

### Epic E1-02 · Organiser Onboarding & 7-Step Journey Gating (`SP-02`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-07` | Box Office Settings Persistence & Global Locale Standards | Story | P0 | BE/FE | 5 | `P1-01`, `P1-05` | Persist Box Office name, slug, logo ref (S3), about, custom domain field, `date_format`, `time_format` (24-hr default), `first_day_of_week`, `show_timezone`, `locale_code` (BCP 47), `hold_duration_seconds`, support/finance emails — resolves QA `M-4` (`settings-basics`, `emails-contact`). |
| `RXT-P1-08` | 7-Step Organiser Journey State Machine & Gating Engine | Story | P0 | BE/FE | 5 | `P1-07` | Server-enforced readiness steps (`organisation`, `contact`, `identity`, `settings`, `billing`, `gateway`, `bank`) + append-only history; gates: Save Draft (always open), Publish Free £0 (first 4), Buy Credits (`organisation`+`billing`), Publish Paid (all 7), Payouts (`identity`+`gateway`+`bank`); CSV export + filters. |

### Epic E1-03 · Event Management, Drafts & Core Inventory (`SP-03`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-09` | Event CRUD, Incomplete Drafts, Publish Validation & `row_version` | Story | P0 | BE | 5 | `P1-08` | Nullable `starts_at`/`ends_at` for `incomplete` drafts; `ck_events_dates` (`ends_at >= starts_at`); `TIMESTAMPTZ` + named IANA `event_time_zone` (fixes `Europe/Dublin` — `M-3`); mandatory publish rules; optimistic concurrency via `row_version`; `event_categories`. |
| `RXT-P1-10` | Studio Events List, Dynamic Calendar & Event Create Builder | Story | P0 | FE | 5 | `P1-09` | Replace hardcoded Dec calendar (`M-6`) with live event query; Create Event supports draft/publish gating, BOGO validation, copy existing event, currency/seating selection, and **awaits** async seat-map clone before navigating (`H-4`). |
| `RXT-P1-11` | Core Ticket Types, Capacity & Atomic Reservation Engine | Story | P0 | BE | 8 | `P1-09` | Transactional `SELECT ... FOR UPDATE` / atomic decrement preventing oversell under concurrency (`C-2`); separates `allocated`, `held`, `sold`, `available`; ticket status (`active`, `paused`, `archived`); blocks deletion when `sold > 0`. |
| `RXT-P1-12` | Event Visibility (`public`, `unlisted`, `private`) & Passcode Gate | Story | P1 | BE/FE | 3 | `P1-09` | Salted/hashed server-side passcode check unlocking private events via signed session token; **no** universal `'ROX2027'` fallback (`H-8`); unlisted links exclude event from public listings/sitemap. |
| `RXT-P1-13` | Public Home, Discover Catalog, Storefront & Event Detail | Story | P0 | FE | 8 | `P1-09`, `P1-11` | Server/API-driven Home (vertical poster carousel, live trending strip, upcoming rows, `01–04` platform switcher), Discover filters/dynamic spotlight (no hardcoded 3 events), Organiser storefront showing **all** live events + real contacts, and Event Detail with **dynamic** tiers/currency/timezone (`H-3`, `C-4` free links include `?event=<slug>`). |

### Epic E1-04 · SeatLayer Cloud Integration & Reserved Seating (`SP-03`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-14` | SeatLayer Production Proxy API (`/api/v1/seating/*`) | Story | P0 | BE/DO | 8 | `P0-03`, `P1-09` | Replace dev `serve.mjs` & drop-only proxy gaps (`H-5`) with authenticated ECS endpoints reading `SEATLAYER_SECRET_KEY` from Secrets Manager: list maps, async template clone (`202` + status poll), buyer-access session minting, strict CORS/Origin allowlist, body-size limits, timeout/circuit breaker. |
| `RXT-P1-15` | Interactive 2D/3D Seat Picker (`seats.html`) & Venue Charts Admin | Story | P0 | FE | 5 | `P1-14` | Mounts live SeatLayer SDK (graceful bundled fallback if needed); dynamic event metadata/currency/charity flag (`H-3`); requires explicit seat selection before checkout; orphan-seat warning; Best Available; Studio `settings-seating.html` includes **all 5 venues** incl. Troxy Hall (`M-5`). |
| `RXT-P1-16` | Basket & Expiring Seat/Inventory Holds Service | Story | P0 | BE | 5 | `P1-11`, `P1-14` | `inventory_holds` table with 15-min TTL (`hold_duration_seconds` per box office); idempotent extend/release; background reaper releasing expired holds safely without race against payment capture. |

### Epic E1-05 · Pricing, Checkout, Payments & Immutable Ledger (`SP-04`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-17` | Versioned Pricing Engine (`UK-draft-v4`) & FX Service | Story | P0 | BE | 8 | `P0-04`, `P1-01` | DB-backed `pricing.releases` / `charges` / `provider_rates` in integer minor units (`free=0`, `payg_ga=45`, `payg_seat=65`, `low_value=20` < `£5`, `prepaid_from=20`, `printed=10`, `fixed_order_fee=150`, `vat_bps=2000`, `markup_bps=20`); **per-organiser** charity discount (`H-6`); single canonical FX rate source (`M-2`); order preserves exact pricing version snapshot. |
| `RXT-P1-18` | Public Pricing Page & Live Multi-Country Fee Calculator | Story | P1 | FE/BE | 3 | `P1-17` | `GET /api/v1/public/pricing?country=GB|IE|US|AU|CA|LK|IN` (no `"Unavailable"` mock rejections — `M-7`); includes charity discount toggle, editable tickets-per-order, and enquires route to Contact (`H-2`). |
| `RXT-P1-19` | Checkout Order API: Server Totals, Free Guard & Banlist | Story | P0 | BE | 8 | `P1-16`, `P1-17` | Rejects client-supplied totals (`H-9`); rejects free-order bypass on paid events (`C-4`); enforces capacity (`C-2`); validates `banned emails / wildcard domains` in real time; captures buyer, event Qs, attendee details, optional Gift Aid & SMS E.164 phone; idempotency key mandatory. |
| `RXT-P1-20` | Core Discount Codes API & Management (MVP Subset) | Story | P1 | BE/FE | 5 | `P1-19` | Create/pause/list percentage or fixed codes; atomic `used < max_uses` check preventing over-redemption (`H-9`); BACS orders reserve/defer usage until settled; single unified DB source (no silo!). |
| `RXT-P1-21` | Stripe Connect Direct & PaymentIntent Integration | Story | P0 | BE | 8 | `P1-08`, `P1-19` | Tokenised Stripe Elements (Visa, Mastercard, Apple Pay, Google Pay — **no** raw PAN/CVV stored); Connect onboarding status check; idempotent PaymentIntent create/capture; handles `requires_action` / 3DS2 & retries cleanly. |
| `RXT-P1-22` | Signed Webhook Processor, Outbox & Financial Ledger | Story | P0 | BE | 8 | `P1-21` | HMAC signature verification + replay window + `integration.webhook_events` deduplication; transactional outbox (`outbox_events`); double-entry `finance.journal_entries` & `ledger_accounts`; payment/order state confirmed **only** via verified webhook. |
| `RXT-P1-23` | Offline Bank Transfer (BACS) 48h Hold & Settlement Flow | Story | P1 | BE/FE | 5 | `P1-19`, `P1-22` | Creates `awaiting_bank_transfer` order with 48h expiring hold (no active admission credentials released yet — `C-1`, `C-2`); Studio `Confirm Receipt` transitions to `paid`, commits `sold` + promo usage, and issues tickets atomically. |
| `RXT-P1-24` | Public Checkout UI (Guest Checkout & Itemised Summary) | Story | P0 | FE | 5 | `P1-19`–`P1-23` | Responsive 1-column mobile / sticky-aside desktop checkout; hides free waiver on paid events (`C-4`); live ban alert; Gift Aid & optional fee breakdown in event currency via shared FX; zero hardcoded placeholders (`£0.48` removed). |

### Epic E1-06 · Credentials (QR & EAN-13), Emails & Confirmation (`SP-05`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-25` | Central EAN-13 Allocation Sequence (`BS ISO/IEC 15420:2025`) | Story | P0 | BE | 5 | `P0-04` | Global collision-safe sequence allocating `04` + 10-digit zero-padded reference + modulo-10 check digit; `VARCHAR(13)` unique constraint; exhaustion alarm at 80%; never reuses issued production codes; distinct from `ticket_number` & `order_number`. |
| `RXT-P1-26` | Cryptographic QR Credential Service (`BS ISO/IEC 18004:2024`) | Story | P0 | BE | 5 | `P0-04` | Server-side CSPRNG 32 bytes → `RXT1:` + 43 unpadded base64url chars (replaces XOR mock — `M-11`); SHA-256 token digest indexed for lookup; KMS-encrypted original for authorized reprint; atomic dual revoke+reissue; raw tokens never logged. |
| `RXT-P1-27` | Vector Ticket Renderer (SVG / PDF) & Order Confirmation Page | Story | P0 | BE/FE | 5 | `P1-25`, `P1-26` | Real scannable Model 2 QR (Level M, 4-module quiet zone, `30×30 mm`, no logos) + crisp EAN-13 (`37.29 mm` width incl. quiet zones, `22.85 mm` bar height, 13 digits printed below); print-friendly PDF & confirmation screen showing distinct IDs (`order_number`, `ticket_number`, `barcode_value`, QR status). |
| `RXT-P1-28` | Transactional Email Service (Amazon SES) | Story | P0 | BE/DO | 5 | `P0-03`, `P1-27` | Verified DKIM/SPF/DMARC domain; templates for Paid/Free Confirmation (with PDF attachment), OTP Code, BACS Instructions/Reminder, Refund Receipt, Team Invite; bounce/complaint webhooks; delivery logs in `communication.notifications`. |

### Epic E1-07 · Buyer Self-Service Portal & Privacy (`SP-05`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-29` | Rebuild `My Tickets` Portal in React/TS (Retire React 16.0.1) | Story | P0 | FE | 8 | `P0-06`, `P1-22` | Modern React/TS replacing legacy `my-tickets-wallet-v2.html` iframe silo (`H-1`); reads live API orders (no hardcoded samples); flattens nested borders/boxes; dark-mode cancelled-banner contrast fixed; responsive `360px`–`1920px`; per-order currency symbols. |
| `RXT-P1-30` | Guest Email-OTP Order Lookup, Resend & Contact Routing | Story | P0 | BE/FE | 5 | `P1-02`, `P1-28`, `P1-29` | Passwordless OTP lookup returns only verified buyer's orders; resend reproduces active QR/EAN-13; receipt download; allowlisted query params (no raw query forwarding); all `/contact` & enquiry links route cleanly to Contact modal/page (`H-2`, `M-13`). |
| `RXT-P1-31` | Privacy Centre, Cookie Consent Records & DSAR Intake | Story | P1 | BE/FE | 5 | `P0-04`, `P1-01` | Granular consent banner (`necessary`, `functional`, `analytics`, `marketing`, `third_party`) persisted in `compliance.consent_records` w/ policy version & ID; marketing prefs (`email`, `sms`, `whatsapp`) separated from cookies; DSAR submission queue. |
| `RXT-P1-32` | Core Public Pages, Navigation, SEO & Quick Jump (`Ctrl+K`) | Task | P1 | FE | 3 | `P0-06` | Production React routes for `Our Story`, `Feature Atlas`, `How It Works`, `FAQ`, `Contact / Book a Demo` modal (empty name default, neutral nav state — `M-13`); removes iframe height-polling jank; `Ctrl+K` indexes all routes incl. 3 portal logins. |

### Epic E1-08 · Online Gatekeeper Scanner (`Roxsel Scan` PWA — `SP-06`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-33` | Online Admission Validation API (Dual QR & EAN-13) | Story | P0 | BE | 8 | `P1-04`, `P1-25`, `P1-26` | Server enforces device auth, organiser/event/occurrence scope, exact case-sensitive `RXT1:` format + EAN-13 check digit, **strict `order.status === 'paid'`** (blocks `awaiting_bank_transfer`, `refunded`, `cancelled` — `C-1`), admission window, atomic check-in, idempotency, rate limit on EAN-13 lookups; logs all attempts to `admission.scan_logs`. |
| `RXT-P1-34` | `Roxsel Scan` Web/PWA App & Device Registry | Story | P0 | MOB/FE | 8 | `P1-33` | `Permissions-Policy: camera=(self)` (`M-14`); live `getUserMedia` camera QR + EAN-13 decoder (ZXing/BarcodeDetector) + manual fallback; clear colour/audio verdicts (`ADMITTED`, `ALREADY USED`, `UNPAID BACS`, `REFUNDED`, `WRONG EVENT`); supervisor override w/ reason; persisted device pair/unpair (`M-4`). |

### Epic E1-09 · Organiser Studio Core, Refunds, Admin & Audit (`SP-06`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-35` | Studio Overview, Orders View & Banned Emails CRUD | Story | P0 | FE/BE | 5 | `P1-19`, `P1-23` | Real KPIs with working timeframe filter (`Today` / `30d` / `All` — `M-6`), dynamic Box Office name & timezone subtitle, Orders search/filter; Banned Emails & `*@domain` rules persisted with duplicate check, expiry status evaluation, unban, and CSV import. |
| `RXT-P1-36` | Persistent Partial & Full Refunds API + Studio Drawer | Story | P0 | BE/FE | 8 | `P1-22`, `P1-26` | Compensating `payment.refunds` & `finance.journal_entries` (never deletes original order); validates remaining refundable balance per order currency (`M-1`); triggers Stripe Refund API w/ idempotency key; revokes ticket QR/EAN-13 atomically; sends refund receipt email. |
| `RXT-P1-37` | Financial Reports & Formula-Safe CSV Exports | Story | P1 | BE/FE | 5 | `P1-22`, `P1-36` | Controlled `reporting.vw_*` views; multi-currency gross/net/refunds + GBP-equivalent rollup (`M-1`); free £0 waiver ledger; charity discount summary; CSV exports sanitised against spreadsheet formula injection (`=`, `+`, `-`, `@`). |
| `RXT-P1-38` | Roxsel Admin Console (Charity, Pricing, Journey & Themes) | Story | P0 | BE/FE | 5 | `P1-04`, `P1-08`, `P1-17` | Role-scoped views (`Platform Admin`, `Support`, `Finance`, `Pricing Approver`, `Trust & Safety`, `Read-only Auditor`); approve/revoke charity status per organiser; Pricing Configurator validates `fixedOrderFee` & all non-negative inputs; read-only Journey review w/ masked PII; all 9 themes selectable. |
| `RXT-P1-39` | Central Append-Only Audit Log & Configuration Versioning | Story | P0 | BE | 5 | `P0-04` | Immutable `audit.audit_logs` capturing `actor_id`, `actor_type`, `action_code`, `entity_type`, `entity_id`, `previous_values`, `new_values`, `reason`, `correlation_id`, `occurred_at`; blocks `UPDATE`/`DELETE`; scrubs passwords, raw QR tokens, secrets & card data. |
| `RXT-P1-40` | Statutory Legal Hold, DSAR Fulfilment & Anonymisation | Story | P1 | BE/FE | 5 | `P1-31`, `P1-39` | 6-year HMRC invoice/tax ledger hold toggle; portable JSON buyer-data export; erasure workflow redacts PII while preserving immutable financial entries; full audit trail. |

### Epic E1-10 · Phase 1 QA, Security, Performance & Go-Live (`SP-07`)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P1-41` | Automated Unit, Integration & Cross-Tenant Security Tests | QA | P0 | QA/BE | 5 | `P1-01`–`P1-40` | Jest suite covering all §8 invariants (negative, retry, recovery), EAN-13/QR generation & uniqueness, check-digit validation, RLS cross-tenant denial, refund balance guards, promo caps, and webhook idempotency; ≥80% coverage on core services. |
| `RXT-P1-42` | Playwright E2E, Responsive & Accessibility Suite (`WCAG 2.2 AA`) | QA | P0 | QA/FE | 8 | `P1-06`–`P1-38` | Full buyer & organiser journeys (free, paid seated, BACS, refund, gate reject/admit) at `360px`, `390px`, `768px`, `1280px`, `1920px`; 9 themes × light/dark spot matrix; keyboard tab order, modal focus traps, axe-core zero critical violations. |
| `RXT-P1-43` | `k6` Load, Concurrency & Oversell Stress Tests | QA | P0 | QA/BE | 5 | `P1-11`, `P1-22`, `P1-33` | Burst test last-seat checkout (zero oversells), simultaneous promo redemptions, parallel EAN+QR scan of same ticket (exactly 1 admitted), duplicate webhook storm; p95 latency & error budgets met. |
| `RXT-P1-44` | Security Review (`ASVS L2` / API Top 10), WAF & PCI DSS Scope | QA | P0 | DO/TL | 5 | `P1-41` | CloudFront + AWS WAF + Cloudflare Turnstile; strict CSP, HSTS, `camera=(self)`, hashed asset cache-control (`M-14`); dependency/SAST/DAST scan; critical/high findings resolved; PCI DSS SAQ-A validation confirmed with Stripe. |
| `RXT-P1-45` | Physical Barcode & QR Print/Scan Acceptance Matrix | QA | P0 | QA/PO | 3 | `P1-27`, `P1-34` | Real thermal printer + A4 PDF + mobile OLED/LCD screens tested with iOS/Android cameras & handheld scanners; quiet zones & nominal dimensions verified; test matrix signed off in acceptance record. |
| `RXT-P1-46` | Observability, Alerting, DR Restore Drill & Docs Freeze | Docs | P0 | DO/TL | 5 | `P0-03`, `P1-39` | CloudWatch dashboards/alarms (5xx, webhook failures, EAN sequence 80%, DB CPU/conn), automated RDS backup **restore tested** in UAT, runbooks, frozen Master Data Dictionary, ERD, OpenAPI 3.1, State Diagrams & RBAC Matrix (§15). |
| `RXT-P1-47` | UAT Sign-Off, Standards §16 Gate & Production Go-Live (`M1`) | Task | P0 | PO/TL/DO | 5 | `P1-41`–`P1-46` | Complete all 16 acceptance items (§16) with recorded evidence; formal Roxsel approval; DNS/SSL cutover; smoke test live £0 free + £1 paid ticket & refund; post-launch hypercare checklist active. |

---

## 6. Phase 2 — Advanced Ticketing, Commercial Add-Ons & Hybrid Billing (`SP-08`–`SP-11` | 20 Tickets | 144 SP)

### Epic E2-01 · Ticket Configuration Library `M02–M07` (`SP-08` | 34 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P2-01` | `M02` Ticket Options (Choices, Scopes, Caps & Deadlines) | Story | P1 | BE/FE | 8 | `M1` | Included or paid upgrade choices (single/multi-select), `per ticket` / `per order` / `per table` scopes, server-enforced choice stock caps, amendment deadline dates. |
| `RXT-P2-02` | `M03` Add-On Products & Independent Stock | Story | P1 | BE/FE | 5 | `M1` | Optional products (parking, programmes, merch) with independent prices/caps/fulfilment records that never inflate admission capacity. |
| `RXT-P2-03` | `M04` Custom Questions & `M05` Instructions w/ Ack | Story | P1 | BE/FE | 5 | `M1` | Form builder (`text`, `textarea`, `select`, `number`, `date`, `checkbox`); marks sensitive dietary/accessibility fields for restricted RBAC & retention; placement-scoped messages (`selection`, `checkout`, `confirmation`, `PDF`) with mandatory acknowledgement checkbox. |
| `RXT-P2-04` | `M06` Customer Requests Inbox & `M07` Reusable Templates | Story | P1 | BE/FE | 8 | `P2-01`–`P2-03` | Comments fields + organiser triage inbox (`New`, `In review`, `Resolved`, `Unable to fulfil`); template library (`dinner`, `conference`, `concert`, custom) with snapshot/assign/replace/skip & safe unassign preserving manual/shared assignments; historical edit protection. |
| `RXT-P2-05` | Unified Checkout Integration & Visual Ticket Designer | Story | P1 | FE/BE | 8 | `P2-01`–`P2-04` | Single unified event selector bar in Studio (`M-12`, retires `ticket-config-v6` silo); checkout renders per-guest selections & instructions; visual Light Ticket Designer (`event-studio-v4`) persisted per event while protecting QR/EAN-13 quiet zones. |

### Epic E2-02 · Promotions Engine `v7.1`, Vouchers & Campaigns (`SP-09` | 39 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P2-06` | Promotions Calculation Engine (Integer Minor Units) | Story | P1 | BE | 13 | `M1` | Supports `percentage`, `fixed`, `price`, `free`, `bundle` (e.g. 10 for £400), `bogo`, `order`, and `fee` overrides/caps; eligibility by audience/channel/min-qty/min-spend/dates; priority + best-offer vs compatible stacking; exact penny/minor-unit allocation spread; no negative totals; preserves promotion version snapshot. |
| `RXT-P2-07` | 6-Step Promotions Wizard & Bulk Code Generator UI | Story | P1 | FE | 8 | `P2-06` | Replaces `promotions-v7` iframe silo with native React/TS workbench; 6-step wizard (`Details → Benefit → Eligibility → Schedule & Limits → Display & Stacking → Review`); bulk unique code generator; fee-override view. |
| `RXT-P2-08` | Scheduled Pricing Rules (Early Bird / Late Tiers) | Story | P1 | BE/FE | 5 | `P2-06` | Date-window & unit-limited pricing rules resolved by priority + stable ID; locks historical price snapshots on orders; protects used rules from mutation. |
| `RXT-P2-09` | Gift Vouchers, Buyer Credit Ledger & Referral Campaigns | Story | P1 | BE/FE | 8 | `P2-06` | Separate `customer.buyer_credit_accounts` ledger (distinct from discounts/organiser credits); redeemable voucher codes w/ expiry/suspend; trackable referral/private links & affiliate commission reporting. |
| `RXT-P2-10` | Promotions Reports, Caps & Refund Restoration | QA | P1 | BE/QA | 5 | `P2-06`–`P2-09` | `max_uses`, `per_code`, `per_customer`, `budget` & `max_discount` enforced atomically; optional redemption allowance restoration on eligible refund; CSV analytics & audit history. |

### Epic E2-03 · Hybrid Prepaid Credits & Automatic PAYG `V2` (`SP-10` | 26 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P2-11` | Prepaid Credit Lots & 7-Day Coverage Warning Engine | Story | P1 | BE | 8 | `M1` | `credit.credit_accounts` / `credit_transactions` FIFO lots (`bought`, `used`, `held`, `refunded`); tiered pricing bundles; daily check warns when 7-day upcoming remaining tickets exceed credits (`3` reminders/episode; sales stay open). |
| `RXT-P2-12` | Automatic PAYG Fallback, Daily Invoices & Recovery | Story | P1 | BE | 8 | `P2-11` | Consented PAYG mandate (`PAYG-UK-*` terms versioning); automatic per-ticket fallback at agreed organiser rate once credits hit zero; daily consolidated invoices; saved-card/debit collection & payment-recovery workflow without halting buyer sales; missing-mandate finance review flag. |
| `RXT-P2-13` | Unused Credit Refund Workflow & Admin Approvals | Story | P1 | BE/FE | 5 | `P2-11` | Blocks refund requests while active events remain; holds requested lot credits at **original purchase net + VAT value**; Admin approve/reject workflow with compensating ledger entry. |
| `RXT-P2-14` | Integrated Prepaid/PAYG Organiser & Admin UI | Story | P1 | FE | 5 | `P2-11`–`P2-13` | Replaces `prepaid-payg-v2` iframe silo; horizontal sub-tabs inside Studio Settings → Billing; live event commitments, lot ledger, invoices, mandate controls & Admin multi-organiser directory. |

### Epic E2-04 · Seller Connect POS (`SP-10` | 8 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P2-15` | Seller Connect POS (`Interface #5`) & Thermal Print Batches | Story | P1 | BE/FE | 8 | `P1-25`, `P1-26`, `P2-11` | Standard/Cash/Complimentary/Printed ticket modes; `distribution.print_batches` reserves stock **without** distorting online sales ledger; fee `absorb`/`pass`/`waive`; thermal EAN-13 + QR print output; reconciliation report per seller/device. |

### Epic E2-05 · BNPL, Ticket Refund Protection & Multi-Gateway (`SP-11` | 24 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P2-16` | BNPL: Klarna via Stripe Acquiring Integration | Story | P1 | BE/FE | 8 | `P1-21`, `P1-22` | Per-country/currency eligibility check via Stripe; instalment disclosures; async webhook settlement & dispute/refund sync; per-organiser activation toggle & Service Agreement update. |
| `RXT-P2-17` | Ticket Refund Protection Partner API & Claims Flow | Story | P1 | BE/FE | 8 | `P1-22`, `P1-36` | Server quote API replacing static `£6.50` opt-in; policy issuance webhook on paid checkout; buyer claim portal link; partner revenue-share reconciliation ledger; refund exclusion rules. |
| `RXT-P2-18` | PayPal & Square Adapters + Managed Payouts | Story | P2 | BE | 8 | `P1-22` | Provider-agnostic payment adapter interface supporting PayPal & Square tokenised checkout, signed webhooks, plus Roxsel Managed Gateway payout schedule & reconciliation. |

### Epic E2-06 · Priority Access Waitlist, Exchanges & Comms (`SP-11` | 13 SP)

| ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `RXT-P2-19` | Priority Access Waitlist, Ticket Exchanges & Multi-Checkout | Story | P1 | BE/FE | 8 | `P1-16`, `P1-26` | OTP-gated waitlist lookup (`M-10`) preventing duplicate entries, fair priority invites w/ expiring reservation window; ticket exchanges preserving original order & issuing replacement QR/EAN-13 atomically; multi-event basket checkout. |
| `RXT-P2-20` | Twilio SMS/WhatsApp Delivery & Phase 2 Release (`M2`) | Story | P1 | BE/QA | 5 | `P1-28`, `P2-01`–`P2-19` | Paid SMS/WhatsApp ticket & day-of-event reminders obeying E.164 & opt-in consent; SMS balance billing; full Phase 2 regression, k6 promo/credit concurrency tests & `M2` sign-off. |

---

## 7. Phase 3 — Mobile Apps, Offline LAN, White-Label & Global (`SP-12`–`SP-14` | 11 Tickets | 87 SP)

| Sprint | ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `SP-12` | `RXT-P3-01` | Buyer Companion Mobile App (iOS & Android) | Story | P1 | MOB | 13 | `M2` | React Native / native shell; OTP/passkey auth; offline cached passes with crisp QR + EAN-13 brightness boost; push notifications; Priority Access & transfer flow. |
| `SP-12` | `RXT-P3-02` | Apple Wallet (`.pkpass`) & Google Wallet Integration | Story | P1 | BE/MOB | 8 | `P3-01` | Signed PassKit certs & Google Wallet JWT issuer; automatic push update/invalidation on exchange, reschedule, or refund. |
| `SP-12` | `RXT-P3-03` | Organiser Mobile Companion App (iOS & Android) | Story | P2 | MOB | 8 | `M2` | Live sales/check-in KPIs, BACS transfer confirmation, ticket-tier pause/resume, push alerts for low credit coverage & scan anomalies. |
| `SP-13` | `RXT-P3-04` | Signed Offline Event Manifests (`Roxsel Scan`) | Story | P0 | BE/MOB | 8 | `P1-34`, `M2` | Server generates signed, time-limited, event-scoped manifest (QR SHA-256 digests + restricted EAN-13); encrypted device storage; rejects stale/tampered manifests; never claims cross-device global duplicate prevention while offline. |
| `SP-13` | `RXT-P3-05` | Offline Queue, Revocation & Conflict Reconciliation | Story | P0 | BE/MOB/FE | 8 | `P3-04` | Idempotent event upload on reconnect; enforces device revocation on sync; deterministic conflict flagging into Studio → Reports with audit evidence & supervisor resolution UI. |
| `SP-13` | `RXT-P3-06` | Venue LAN Local Relay & Multi-Door Mesh Sync | Story | P2 | MOB/TL | 8 | `P3-05` | Local Wi-Fi/LAN hub relaying scan state across multiple door handhelds during festival/stadium WAN outages; automatic fallback & cloud reconciliation when back online. |
| `SP-14` | `RXT-P3-07` | Automated Custom Domains, Design Studio & White-Label | Story | P1 | DO/FE/BE | 8 | `M2` | Self-serve custom domain mapping (`tickets.org`), automated ACM SSL provisioning, DNS check, white-label Box Office Design Studio (`Base` / `Simple` / `Bold` + logo/accent/domain config) with zero fee on eligible plans. |
| `SP-14` | `RXT-P3-08` | Global Multi-Currency FX & Regional Compliance Packs | Story | P1 | BE/FE | 8 | `M2` | Scheduled FX rate sync; regional tax/invoice rules & payment providers for `GB`, `EU`, `US`, `AU`, `LK`, `IN` (`PayHere` / `Razorpay` evaluation); CCPA/CPRA, AU APPs, EU GDPR DPA disclosures; `si-LK` / `ta-IN` / `fr-FR` i18n framework. |
| `SP-14` | `RXT-P3-09` | Public Organiser REST API, Webhooks & Rate Limits | Story | P2 | BE/TL | 5 | `M2` | Scoped API keys (hashed, rotatable), outbound event/order/check-in signed webhooks w/ retry backoff, OpenAPI developer portal & tenant rate limits. |
| `SP-14` | `RXT-P3-10` | Live Cloud Metrics Dashboard & ISO/IEC 27001 Readiness | Infra | P1 | DO/TL | 5 | `P0-03`, `P3-07` | Replace static `metrics.html` sandbox figures with live CloudWatch/OpenTelemetry cost & health telemetry; formal ISO/IEC 27001/27002 gap review & pen-test remediation. |
| `SP-14` | `RXT-P3-11` | Mobile/Offline/Global QA, Store Releases & **`M3` Gate** | QA | P0 | QA/MOB/PO | 8 | `P3-01`–`P3-10` | End-to-end offline pull-plug & LAN conflict drills, Apple App Store / Google Play submissions, final **Core Platform Acceptance (`M3`)** unlocking Phase 4. |

---

## 8. Phase 4 — Roxsel Intelligence (Separate AI Initiative | `SP-15`–`SP-17` | 6 Tickets | 42 SP)

> [!NOTE]
> **Gated per Standards v1.0 & Client Discussion:** Do **not** schedule or bill Phase 4 inside the core Phase 1–3 build. Requires (1) formal `M3` acceptance of the core platform, (2) separate data ownership/access rules, and (3) final alignment on Kapila's reduced AI Phase quotation.

| Sprint | ID | Title | Type | Pri | Owner | SP | Deps | Scope & Acceptance Criteria |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `SP-15` | `RXT-P4-01` | Separate AI Data Store, Governance, PII Scrubbing & Cost Metering | Infra | P1 | TL/BE/DO | 8 | `M3` | Isolated schema/account accessing **read-only derived views**; strips PII, card, and raw token payloads; per-organiser token usage & cost caps; opt-in/opt-out flags. |
| `SP-15` | `RXT-P4-02` | AI Event Draft Builder (Natural Language → Draft) | Story | P1 | BE/FE | 8 | `P4-01` | Replaces local regex mock in `event-create.html`; parses title, venue, IANA timezone, date, price & offers into validated `incomplete` draft requiring explicit organiser confirmation before publish. |
| `SP-15` | `RXT-P4-03` | AI Ticket Config & Template Recommender | Story | P2 | BE/FE | 5 | `P4-01`, `P2-04` | Replaces local parser in `ticket-config.html`; suggests tiers, `M02–M07` modules, templates, dietary/accessibility prompts & capacity splits with editable review. |
| `SP-16` | `RXT-P4-04` | Grounded Buyer Support & Order Policy Assistant | Story | P1 | BE/FE | 8 | `P4-01`, `M2` | Replaces static `.rx-chat-panel` replies with RAG grounded strictly in published event policy & FAQs; safe escalation to organiser support inbox; zero hallucinated refund commitments. |
| `SP-16` | `RXT-P4-05` | Demand Forecasting, Pricing Hints & Fraud/Anomaly Signals | Story | P2 | BE/DATA | 8 | `P4-01` | Sales-pace predictions, 7-day credit-shortage forecasts, scalping/bot/velocity anomaly alerts routed to Trust & Safety review queue (human-in-the-loop). |
| `SP-17` | `RXT-P4-06` | AI Eval Harness, Prompt-Injection Red-Teaming & **`M4` Release** | QA | P1 | QA/TL/PO | 5 | `P4-02`–`P4-05` | Automated eval suite (accuracy, tone, grounding), prompt-injection & cross-tenant leak testing, cost alerts & staged feature-flag rollout (`M4`). |

---

## 9. Definition of Done (Standards v1.0 §16 — All 16 Mandatory Checks)

No ticket/module may move to **Done** until applicable checks carry recorded evidence:
1. Database naming standards followed (`snake_case`, plural tables, singular schemas, ≤63 bytes).
2. Master Data Dictionary & ERD updated.
3. Business rules implemented & negative-tested (server-side, never UI-only).
4. Foreign keys, `NOT NULL`, `UNIQUE`, `CHECK` constraints & explicit FK indexes validated.
5. Cross-tenant RLS isolation tests passed.
6. Versioned OpenAPI 3.1 contract documented (with RFC 9457 error shapes).
7. RBAC matrix & permission negative tests passed.
8. Append-only audit logging implemented (zero secrets/raw QR/PAN).
9. Unit & integration tests passing in CI.
10. End-to-end journey tests passing (including QR & EAN-13 generation/validation).
11. Concurrency & `k6` load tests passing (oversell, duplicate payment, duplicate scan).
12. Security assessment & vulnerability dispositions complete (`OWASP ASVS L2` / API Top 10).
13. Accessibility verified (`WCAG 2.2 AA`).
14. Versioned migration & rollback/recovery procedures verified.
15. Technical & user documentation updated (§15).
16. Roxsel technical/business acceptance recorded.

---

## 10. Open Decisions & Risks to Confirm Before `SP-01`

1. **Stripe Connect vs Roxsel Managed Gateway for Phase 1 (`M1`):** Confirm whether `M1` launches with **Stripe Connect Direct + BACS only** (current Phase 1 plan) while **PayPal / Square / Klarna BNPL / Refund Protection** ship in Phase 2 (`SP-11`) — or whether Kapila/Ramesh require **BNPL & Refund Protection pulled forward into Phase 1**.
2. **SeatLayer Production Plan & Cloud Credentials:** Provision production `SEATLAYER_SECRET_KEY`, rate limits, and clone-map API SLA before `SP-03` (`1 Feb 2027`).
3. **Thermal Printer & Handheld Scanner Matrix:** Lock the exact printer models & scanner hardware (dedicated 1D/2D laser vs smartphone cameras) before `RXT-P1-45` (`SP-07`).
4. **Legacy Singular `pricing` Schema Migration:** Agree exact naming transition from Pricing Schema `v4.1` singular tables to plural `snake_case` during `RXT-P0-01` / `RXT-P0-04`.
5. **Phase 4 AI Quotation:** Re-scope the separate AI Phase quotation (prioritising Event Draft + Support Assistant first if budget needs reducing, per Kapila ↔ Ramesh call notes).
6. **Regional Launch Sequence:** Confirm initial launch country (`GB` only for `M1`, or `GB + LK/IN/EU` simultaneously) — pulling `LK`/`IN` gateways (`PayHere`/`Razorpay`) forward adds ~1–2 sprints to Phase 1.
