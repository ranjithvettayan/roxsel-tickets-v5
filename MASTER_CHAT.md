# Roxsel Tickets — `MASTER_CHAT.md` (Team Handoff & Antigravity Continuity)

> **Last updated:** 28 Dec 2026 (`en-GB`)  
> **Active Git repo:** `https://github.com/ranjithvettayan/roxsel-tickets-v5` (`branch: feat/dec25-28-pricing-v5-studio-admin-v14`)  
> **Purpose:** Allow Ramesh (or any team member) to transfer the project folder, continue editing collaboratively, and resume this exact Antigravity conversation state cleanly on another PC.

---

## 1. Quick-Start Prompt for Antigravity on the New Computer

Open the parent workspace folder (containing `roxsel-tickets-v5/`, `sun_6_dec/`, and `kapila_review_v1/`) in Antigravity on your machine, start a new chat, and paste:

```text
Read MASTER_CHAT.md plus roxsel-tickets-v5/docs/kapila_review_v1_analysis_and_tasks.md and roxsel-tickets-v5/docs/roxsel_phase1_phase2_fasttrack.md to resume the Roxsel Tickets project from where Ranjith left off. Check what Kapila and Ramesh answers are still pending before editing roxsel-tickets-v5/generator/.
```

---

## 2. Folder Layout to Transfer / Keep Together

If transferring via Cloudflare tunnel / Drive / ZIP (or syncing `roxsel-tickets-v5/` via GitHub + sending assets separately), preserve this exact sibling folder layout because `roxsel-tickets-v5/generator/tokens-v3.mjs` reads fonts, images, and base embeds from `../../sun_6_dec/`:

```text
Rox_ticket_documents/
├── MASTER_CHAT.md                          ← This handoff file
├── CHAT_CONTINUITY_PROMPT.md               ← Earlier Dec-2026 migration guide
├── sun_6_dec/                              ← READ-ONLY source assets, fonts & earlier handovers
├── kapila_review_v1/                       ← Extracted 23 Dec 2026 WhatsApp packs from Kapila
│   ├── Roxsel_Review_V1/                   ← 10 HTML files + Rules_Review_v2.4.xlsx
│   └── Roxsel_Buyer_Portal_Database_Pack_v1.0/  ← 76-table PostgreSQL reference, CSVs, PDF/DOCX, verify.py
└── roxsel-tickets-v5/                      ← ACTIVE GIT REPO (edit generator/ here!)
    ├── MASTER_CHAT.md                      ← Identical copy inside repo for Git sync
    ├── BUILD_AND_VERIFY.ps1                ← Rebuilds netlify_deploy/ + ZIP + runs verify-site.mjs
    ├── .gitignore                          ← Blocks .env* and *.zip from being committed
    ├── docs/                               ← All project specs, audits & ticket plans
    │   ├── kapila_review_v1_analysis_and_tasks.md
    │   ├── roxsel_phase1_phase2_fasttrack.md
    │   ├── roxsel_project_tickets_and_timeline.md
    │   └── roxsel_v4_full_qa_audit.md
    ├── generator/                          ← SOURCE OF TRUTH (surfaces, lib, assets, build-html-v3.mjs)
    ├── netlify/functions/                  ← Netlify Functions source
    └── netlify_deploy/                     ← GENERATED output (deploy folder for Netlify)
```

> **Important Boundaries:**
> - **Never** edit `sun_6_dec/`, `roxsel_v4_netlify_update/`, `netlify_packages/`, or `roxsel_v5_qa_fixed/` — keep them read-only.
> - **Never** edit only `roxsel-tickets-v5/netlify_deploy/` manually: `generator/build-html-v3.mjs` deletes and regenerates `netlify_deploy/` on every build. Always edit `generator/` and run `.\BUILD_AND_VERIFY.ps1`.
> - **Never** commit `.env` or `SEATLAYER_SECRET_KEY` (only set secrets in local `.env` or Netlify Environment Variables).

---

## 3. Where Everything Stands Right Now (`23 Dec 2026`)

1. **v5 Build & Repo State (`roxsel-tickets-v5/`):**
   - Contains Wave 1–3 QA fixes from `roxsel_v4_full_qa_audit.md`, responsive mobile/tablet fixes across surfaces & embeds, `Our Story` dark-mode layout polish, and a pure Node.js `node:zlib` POSIX forward-slash ZIP generator (`build-html-v3.mjs`).
   - **Verification needed on Ramesh's PC:** On Ranjith's machine, `powershell` was missing from `%PATH%` and Chrome DevTools was disconnected (`DevToolsActivePort` missing), so runtime builds & browser pixel/smoke tests were **not** run by the agent. Run `.\BUILD_AND_VERIFY.ps1` and `node serve.mjs` (`http://127.0.0.1:4173/`) locally on the new machine to verify!
2. **Project Plans & Ticket Backlogs Ready (in `roxsel-tickets-v5/docs/`):**
   - **Full Programme (`docs/roxsel_project_tickets_and_timeline.md`):** `90` tickets / `573 SP` across Phases 0–4 (`34 wks` traditional baseline), aligned with `Roxsel_Development_Standards_v1.0.pdf` §16.
   - **Phase 1 & Phase 2 Only Fast-Track (`docs/roxsel_phase1_phase2_fasttrack.md`):** `73` tickets / `444 SP` (`F-00` to `F-08`, `~9.5 wks` with 3 parallel AI-paired engineers: `M0: 29 Dec 2026`, `M1: 5 Feb 2027`, `M2: 26 Feb 2027`). Strictly **excludes Phase 3 & Phase 4 AI product features**.
3. **Kapila Review V1 + DB Pack v1.0 Audit Complete — Holding Code Edits Pending Confirmation:**
   - Both ZIPs (`Roxsel_Review_V1.zip` and `Roxsel_Buyer_Portal_Database_Pack_v1.0.zip`) are extracted in `kapila_review_v1/` and fully audited in `docs/kapila_review_v1_analysis_and_tasks.md`.
   - **Key Verified Facts from the Extracted Files:**
     - `Roxsel_Event_Studio_v4_Light_Ticket_Design.html` & `roxsel-promotions-v2-fees.html` are **byte-for-byte identical** to the copies already in `sun_6_dec/`.
     - `Event_Studio_v4` **does** include Step 4 Ticket Design (`Standard`/`Custom`), **lacks** multi-tier `Ticket Config` UI, locks fields after publish, and lists `QR code` / **`Code 128 barcode`** / `Both` (**missing `EAN-13`**).
     - `Roxsel_Organiser_Workspace_V5_Service_Desk.html` (Ignite Orange) provides the expanded POS flow (`Direct`/`Sponsor`/`Guest`/`Group`, buyer-style tiers + 32-seat map, `%`/`£`/comp discounts & markups, fee overrides, `Cash`/`Bank`/`Card`/`Payment link`/`No payment`, unpaid release override), but uses isolated mock events and `DEMO:` codes rather than `RoxselStore` or `RXT1:`/`04` EAN-13.
     - `Roxsel_Box_Office_Settings_Ignite_Orange_v1.1.html` adds **2 new Email Templates** (`Private invitation`, `Invitation reminder`) + version/delivery history + `<details id="rxstaff">`, while omitting v5's `Multi-checkout`, `SMS`, `API`, and `Custom domain` tabs and having no barcode-format selector.
     - `Roxsel_My_Tickets_v4.3.html`, `Roxsel_My_Profile_v4.3.html`, `Roxsel_Resale_Portal_v4.3.html` are **1 shared React 16 SPA** differing only in `<title>` and `entry` (`"orders" | "profile" | "market"`). `market` skips login for guest browsing (`!auth && s.page !== 'market'`). `profileHTML` inside it still has **`maxlength="180"`** on email fields instead of `254` (`D01`).
     - `Roxsel_Priority_Access_Control_Studio_v2.4.html` has waitlist/FIFO, private CSV guest import/campaigns, and matching resale — **but no buy/subscribe billing checkout UI** (only Admin/Organiser `RX` 3-switch gating).
     - `Roxsel_Admin_Module_Controls_v1.0.html` only covers 3 buyer modules (`priority`, `support`, `resale`) + Payment reconciliation + Roxsel help (`"Partial options / not all"`).
     - `Roxsel_Buyer_Portal_Rules_Review_v2.4.xlsx` still marks `D01–D07` `Pending`, while `Roxsel_Buyer_Portal_Database_Pack_v1.0` marks `D01–D07` `Approved (20 Dec 2026)`, defines `76` tables (`884` cols, `17` schemas), passes `101` PostgreSQL 16 tests, and leaves `85` end-to-end scenarios open.

---

## 4. Open Questions Still Pending From Kapila & Ramesh (Before Code Edits)

Full list with context is in `roxsel-tickets-v5/docs/kapila_review_v1_analysis_and_tasks.md` (§3):
1. **Home layout:** Full-bleed colour bands + centered `.wrap` container, edge-to-edge full-width, or boxed outer frame?
2. **`2D & 3D Seating` → `Book a demo`:** Replace Hero Quick-Start card #3 only, or also Trust Strip block #4? Exact demo copy & modal trigger?
3. **Top menu `Ticket Config`:** Remove from `Events in Box Office` rows only (keeping top Studio nav with event picker), or remove from top nav bar too?
4. **`Link - Seating --> ???` & Published `Edit`:** What should `Seating` do on event rows, and which fields lock when editing a published event with `sold > 0`?
5. **`Public Storefront` vs `Seller Connect`:** Confirm `Public Storefront` stays buyer-facing while `Seller Connect` adopts `Roxsel_Organiser_Workspace_V5_Service_Desk.html` POS.
6. **Event Creation & Ticket Config:** Connect multi-tier `Ticket Config` directly inside Create/Edit Event (`Roxsel_Event_Studio_v4_Light_Ticket_Design.html`).
7. **Barcode Format Control (`Code 128` → `EAN-13` & `Standards v1.0`):** Confirm replacing `Code 128` with `EAN-13 (04)` and clarify if UK `"EAN 13 numbers only"` hides QR visually while retaining `RXT1:` in DB/API, or disables QR completely (requires updating `Standards v1.0` §8).
8. **`Organiser Mobile App` link:** Confirm whether any changes are needed or keep as-is.
9. **`Resale Portal` placement & fees:** Where in Home nav/header should `Tickets for Resale` appear, `0%` fee vs platform fee, and Phase 1 vs Phase 2?
10. **`Priority Access` buy/subscribe:** Paid add-on inside Organiser Billing (`Prepaid/Billing`) or enabled via Roxsel Admin request (`Admin_Module_Controls_v1.0`)?
11. **`Admin Controls v1.0`, `Box Office Settings v1.1`, `180→254` & DB Scope:** Confirm merging new Admin/Settings modules into our unified 9-theme Light/Dark Studio & Admin (keeping Pricing, Charity, Journey, Audit, SMS, API, Custom Domain), updating `180 → 254` (`D01`), and Ramesh's reconciliation plan for non-buyer DB tables (`Events`, `Ticket Config`, `POS`, `Promotions`, `Prepaid/PAYG`).

---

## 5. Task List Ahead (Once Kapila & Ramesh Confirm)

- **Track A (Safe fixes ready anytime):** Fix `180 → 254` email cap (`D01`), fix Overview `Select period` seed dates, add `Edit` button on existing/published events (`event-create.html?edit=<slug>`), embed/link `Ticket Config` directly inside Create/Edit Event.
- **Track B (After answers):** Home layout + `Book a demo` + guest `Resale Portal` nav; Event Studio v4 + `EAN-13`/QR format control; `Seller Connect` Service Desk POS ported to `RoxselStore` + unified theme; `Box Office Settings v1.1` (4 email templates + delivery history + BNPL/Protection) unified in Studio; `v4.3` Buyer Portal (`My Tickets`, shared `My Profile`, `Resale`, `My Credits`, `My Payouts`, `My Support`, `Contact Roxsel`) + `Priority Access Control Studio v2.4` + `Admin_Module_Controls_v1.0` merged cleanly into `roxsel-tickets-v5/generator/`, then `.\BUILD_AND_VERIFY.ps1` + end-to-end lifecycle verification.
