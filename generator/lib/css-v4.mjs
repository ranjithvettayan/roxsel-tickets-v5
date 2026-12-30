import { buildCssV3 as buildBaseCssV3 } from '../../../sun_6_dec/generator/lib/css-v3.mjs';

export function buildCssV4(theme = 'petrol') {
  return buildBaseCssV3(theme).replaceAll('font-display: swap;', 'font-display: optional;') + `
/* Ensure Dark Mode neutral surface/ink/border tokens beat :root[data-theme="..."] across all 9 themes */
:root[data-surface="dark"],
:root[data-theme][data-surface="dark"],
html[data-theme][data-surface="dark"],
[data-theme][data-surface="dark"] {
  --bg: #0b1118;
  --paper: #111a24;
  --white: #141f2b;
  --ink: #eef4f8;
  --slate: #9db0bd;
  --line: #233344;
  --line-strong: #354c63;
  --mist: #1a2836;
  --rx-canvas: #0b1118;
  --rx-surface: #141f2b;
  --rx-surface-alt: #182534;
  --rx-surface-warm: #142622;
  --rx-ink: #eef4f8;
  --rx-ink-muted: #9db0bd;
  --rx-ink-subtle: #9db0bd;
  --rx-border: #233344;
  --rx-border-strong: #354c63;
  color-scheme: dark;
}

/* Fix dark-mode invisible strong headings inside Homepage 04 / WHY ROXSEL & experience strip */
[data-surface="dark"] #difference .sig-value-list {
  background: #141f2b !important;
}
[data-surface="dark"] #difference .sig-value-list > div {
  border-color: #253647 !important;
}
[data-surface="dark"] #difference .sig-value-list strong,
[data-surface="dark"] #difference .rx-exp-strip strong {
  color: #eef4f8 !important;
}
[data-surface="dark"] #difference .sig-value-list p,
[data-surface="dark"] #difference .rx-exp-strip span,
[data-surface="dark"] #difference .rx-exp-strip p {
  color: #9db0bd !important;
}
[data-surface="dark"] #difference .rx-exp-strip {
  background: #141f2b !important;
  border-color: #253647 !important;
}

/* Fix light-mint badge contrast (e.g. Flagship Series badge on events.html) */
.badge-mint,
.badge[style*="#b8f2da"] {
  color: #082f35 !important;
}

/* ============================================================================
 * Roxsel v5 — Boxed Frame (Dec 25 Default) & Full-Width Switchable Layout
 * ============================================================================ */
.wrap {
  max-width: none;
  width: 100%;
  padding-inline: clamp(16px, 2.2vw, 36px);
}
.wrap:has(iframe[data-rx-autoheight]) {
  max-width: none;
  width: 100%;
  padding-inline: 0;
}
.rx-container {
  max-width: none;
  width: 100%;
  padding: 28px clamp(16px, 2.2vw, 36px) 64px;
}
.rx-studio-wrap {
  max-width: none;
  width: 100%;
  padding: 24px clamp(16px, 2.2vw, 36px) 64px;
}
.rx-studio-top-inner {
  max-width: none;
  width: 100%;
  padding-inline: clamp(16px, 2.2vw, 36px);
}
html[data-layout="boxed"] .wrap,
html[data-layout="boxed"] .rx-container,
html[data-layout="boxed"] .rx-studio-wrap,
html[data-layout="boxed"] .rx-studio-top-inner,
html[data-layout="boxed"] .rx-buyer-portal,
html[data-layout="boxed"] .sig-utility-inner,
html[data-layout="boxed"] .sig-footer-top,
html[data-layout="boxed"] .sig-footer-contact,
html[data-layout="boxed"] .sig-footer-bottom {
  max-width: 1280px !important;
  margin-inline: auto !important;
}
html[data-layout="boxed"] .wrap:has(iframe[data-rx-autoheight]) {
  padding-inline: 0 !important;
}
@media (min-width: 1520px) {
  .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .rx-settings-shell { grid-template-columns: 268px minmax(0, 1fr); gap: 26px; }
}
@media (max-width: 640px) {
  .wrap { padding-inline: 14px; }
  .rx-container, .rx-studio-wrap { padding: 16px 14px 44px; }
  .rx-studio-top-inner { padding-inline: 14px; }
}

/* Organiser Studio / Admin / Scan cohesive single-height navbar (theme-accurate across all 9 palettes) */
.rx-studio-top {
  background: var(--petrol, #082f35) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12) !important;
}
.rx-studio-top-inner {
  min-height: 58px;
  gap: 12px;
}
.rx-studio-top-inner > div:first-child {
  display: flex;
  align-items: center;
  gap: 16px !important;
  min-width: 0;
}
.rx-studio-brand > span:last-child {
  color: rgba(255, 255, 255, 0.86) !important;
  font-weight: 650 !important;
  font-size: 14px !important;
  letter-spacing: -0.01em;
}
.rx-studio-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
}
.rx-studio-nav::-webkit-scrollbar { display: none; }
.rx-studio-nav a {
  height: 32px;
  padding: 0 11px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  color: rgba(255, 255, 255, 0.78) !important;
  background: transparent !important;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  transition: background-color 120ms ease, color 120ms ease;
}
.rx-studio-nav a:hover {
  color: #ffffff !important;
  background: rgba(255, 255, 255, 0.10) !important;
}
.rx-studio-nav a.is-active {
  color: #ffffff !important;
  background: rgba(255, 255, 255, 0.14) !important;
  font-weight: 650 !important;
  box-shadow: inset 0 -2px 0 var(--jade, #176b65);
}
#studioJourneyNavBadge {
  height: 18px !important;
  min-width: 28px !important;
  padding: 0 6px !important;
  border-radius: 999px !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  line-height: 1 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  background: rgba(255, 255, 255, 0.14) !important;
  color: #ffffff !important;
  border: 0 !important;
  margin-left: 1px !important;
}
.rx-studio-nav a.is-active #studioJourneyNavBadge {
  background: var(--jade, #176b65) !important;
  color: #ffffff !important;
}
.rx-studio-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
  flex-shrink: 0;
}
.rx-studio-right .btn,
.rx-studio-right .btn-sm {
  height: 32px !important;
  min-height: 32px !important;
  padding: 0 11px !important;
  border-radius: 6px !important;
  font-size: 12px !important;
  line-height: 1 !important;
  white-space: nowrap;
  box-sizing: border-box;
}
.rx-studio-right .btn-outline {
  background: transparent !important;
  color: rgba(255, 255, 255, 0.88) !important;
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
}
.rx-studio-right .btn-outline:hover {
  background: rgba(255, 255, 255, 0.10) !important;
  border-color: rgba(255, 255, 255, 0.38) !important;
  color: #ffffff !important;
}
.rx-studio-right .btn-amber {
  padding: 0 13px !important;
  background: var(--jade, #176b65) !important;
  color: #ffffff !important;
  border: 1px solid transparent !important;
  font-weight: 700 !important;
}
.rx-studio-right .btn-amber:hover {
  filter: brightness(1.1);
}
html:not([data-theme]) .rx-studio-right .btn-amber,
html[data-theme="petrol"] .rx-studio-right .btn-amber {
  background: var(--mint, #b8f2da) !important;
  color: #082f35 !important;
}
html:not([data-theme]) .rx-studio-nav a.is-active,
html[data-theme="petrol"] .rx-studio-nav a.is-active {
  box-shadow: inset 0 -2px 0 var(--mint, #b8f2da);
}
html:not([data-theme]) .rx-studio-nav a.is-active #studioJourneyNavBadge,
html[data-theme="petrol"] .rx-studio-nav a.is-active #studioJourneyNavBadge {
  background: var(--mint, #b8f2da) !important;
  color: #082f35 !important;
}
.rx-studio-right [data-rx-user] {
  height: 32px !important;
  max-width: 185px;
  padding: 0 11px !important;
  border-radius: 6px !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  line-height: 30px !important;
  background: rgba(255, 255, 255, 0.08) !important;
  color: rgba(255, 255, 255, 0.88) !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block !important;
  text-align: left !important;
  vertical-align: middle;
  box-sizing: border-box;
}
[data-theme="orange"] .btn-amber { background: #d9481f; color: #ffffff; border-color: #d9481f; }
[data-theme="indigo"] .btn-amber { background: #4f46e5; color: #ffffff; border-color: #4f46e5; }
[data-theme="plum"] .btn-amber { background: #9333ea; color: #ffffff; border-color: #9333ea; }
[data-theme="crimson"] .btn-amber { background: #be123c; color: #ffffff; border-color: #be123c; }
[data-theme="ocean"] .btn-amber { background: #0284c7; color: #ffffff; border-color: #0284c7; }
[data-theme="gold"] .btn-amber { background: #b45309; color: #ffffff; border-color: #b45309; }
[data-theme="ignite"] .btn-amber { background: #F45119; color: #ffffff; border-color: #F45119; }
[data-theme="imperial"] .btn-amber { background: #087B77; color: #ffffff; border-color: #087B77; }
.rx-studio-brand,
.rx-studio-brand > a,
.rx-studio-brand > span {
  flex-shrink: 0 !important;
  white-space: nowrap !important;
}
html[data-layout="boxed"] .rx-studio-top-inner {
  gap: 10px;
}
html[data-layout="boxed"] .rx-studio-top-inner > div:first-child {
  gap: 10px !important;
}
html[data-layout="boxed"] .rx-studio-nav {
  gap: 2px;
}
html[data-layout="boxed"] .rx-studio-nav a {
  padding: 0 8.5px;
  font-size: 12.5px;
}
html[data-layout="boxed"] .rx-studio-right {
  gap: 6px;
}
html[data-layout="boxed"] .rx-studio-right [data-rx-user] {
  max-width: 132px;
  font-size: 11px !important;
  padding: 0 8px !important;
}
@media (min-width: 1121px) {
  .rx-studio-top-inner { flex-wrap: nowrap !important; }
}
@media (max-width: 1420px) and (min-width: 1121px) {
  .rx-studio-top-inner { gap: 8px; padding-inline: 18px; }
  .rx-studio-nav a { padding: 0 8px; font-size: 12.5px; }
  .rx-studio-right { gap: 6px; }
  .rx-studio-right [data-rx-user] { max-width: 126px; font-size: 11px !important; }
}
@media (max-width: 1280px) and (min-width: 1121px) {
  .rx-studio-right [data-rx-user] { display: none !important; }
}

/* Redesigned Spacious Organiser Journey & Readiness UI */
.rx-jr-hero {
  padding: 22px 26px 18px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.rx-jr-hero-top {
  display: grid;
  grid-template-columns: minmax(260px, 1.15fr) minmax(0, 1fr);
  gap: 28px;
  align-items: center;
}
.rx-jr-milestones {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.rx-jr-mile {
  padding: 13px 15px;
  border-radius: 10px;
  background: var(--paper, #f7f8f4);
  border: 1px solid var(--line, #dce4df);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.rx-jr-mile small {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--slate, #536568);
}
.rx-jr-mile strong { font-size: 15px; color: var(--ink, #142b30); }
.rx-jr-mile span { font-size: 11.5px; font-weight: 700; }
.rx-jr-mile.is-ready span { color: #087448; }
.rx-jr-mile.is-pending span { color: #b45309; }
.rx-jr-note {
  padding-top: 12px;
  border-top: 1px solid var(--line, #dce4df);
  font-size: 12px;
  color: var(--slate, #536568);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.rx-jr-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(340px, 0.85fr);
  gap: 20px;
  align-items: start;
  margin-bottom: 20px;
}
.rx-jr-filters {
  display: inline-flex;
  gap: 4px;
  background: var(--paper, #f7f8f4);
  border: 1px solid var(--line, #dce4df);
  padding: 3px;
  border-radius: 8px;
}
.rx-jr-filter {
  border: 0;
  background: transparent;
  color: var(--slate, #536568);
  font-size: 12px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
}
.rx-jr-filter.is-active {
  background: var(--petrol, #082f35);
  color: #ffffff;
}
.rx-jr-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 15px 0;
  border-bottom: 1px solid var(--line, #dce4df);
}
.rx-jr-row:first-child { padding-top: 4px; }
.rx-jr-row:last-child { border-bottom: 0; padding-bottom: 2px; }
.rx-jr-row-main {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  min-width: 0;
  flex: 1;
}
.rx-jr-row-body { min-width: 0; }
.rx-jr-row-title {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.rx-jr-row-body p {
  margin: 3px 0 2px;
  font-size: 13px;
  color: var(--slate, #536568);
}
.rx-jr-row-body small {
  font-size: 11.5px;
  color: var(--slate, #536568);
  opacity: 0.85;
}
.rx-jr-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.rx-jr-gates {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rx-jr-gate {
  padding: 13px 15px;
  border-radius: 10px;
  border: 1px solid var(--line, #dce4df);
  background: var(--paper, #f7f8f4);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.rx-jr-gate-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.rx-jr-gate-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.rx-jr-chip {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid var(--line, #dce4df);
  color: var(--slate, #536568);
}
.rx-jr-chip.is-missing {
  background: #fef3c7;
  border-color: #fcd34d;
  color: #92400e;
}
.rx-jr-chip.is-ok {
  background: #d9f5e9;
  border-color: #a7e3c5;
  color: #087448;
}
@media (max-width: 1120px) {
  .rx-jr-hero-top, .rx-jr-layout { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .rx-jr-milestones { grid-template-columns: 1fr; }
  .rx-jr-row { flex-direction: column; align-items: stretch; gap: 10px; }
  .rx-jr-actions { justify-content: flex-end; }
}
[data-surface="dark"] .rx-jr-mile,
[data-surface="dark"] .rx-jr-gate,
[data-surface="dark"] .rx-jr-filters { background: #0f1720 !important; border-color: #253647 !important; }
[data-surface="dark"] .rx-jr-mile strong { color: #f3f7fa !important; }
[data-surface="dark"] .rx-jr-mile.is-ready span { color: #6ee7b7 !important; }
[data-surface="dark"] .rx-jr-mile.is-pending span { color: #fcd34d !important; }
[data-surface="dark"] .rx-jr-filter { color: #9db0bd !important; }
[data-surface="dark"] .rx-jr-filter.is-active { background: var(--mint, #b8f2da) !important; color: #082f35 !important; }
[data-surface="dark"] .rx-jr-chip { background: #182534 !important; border-color: #2a3d50 !important; color: #cbd5e1 !important; }
[data-surface="dark"] .rx-jr-chip.is-missing { background: #2d2310 !important; border-color: #785315 !important; color: #fde68a !important; }
[data-surface="dark"] .rx-jr-chip.is-ok { background: #102a22 !important; border-color: #1f4d3e !important; color: #6ee7b7 !important; }
[data-surface="dark"] .rx-jr-note { border-top-color: #253647 !important; }

/* Spacious Global Modal System & 3-Zone Header / Body / Footer Helpers */
.rx-modal-backdrop {
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  padding: 24px;
}
.rx-modal {
  border-radius: 14px;
  box-shadow: 0 28px 68px rgba(4, 18, 22, 0.42);
}
.rx-modal-sm { max-width: 520px; padding: 28px 32px; }
.rx-modal-md { max-width: 620px; padding: 30px 34px; }
.rx-modal.rx-modal-zoned { padding: 0; overflow: hidden; }
.rx-modal-hdr {
  padding: 22px 28px 18px;
  border-bottom: 1px solid var(--line, #dce4df);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.rx-modal-body {
  padding: 22px 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.rx-modal-ftr {
  padding: 16px 28px;
  border-top: 1px solid var(--line, #dce4df);
  background: var(--paper, #f7f8f4);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
}
.rx-modal-confirm-box {
  display: flex;
  gap: 11px;
  align-items: flex-start;
  padding: 13px 15px;
  border-radius: 9px;
  background: var(--paper, #f7f8f4);
  border: 1px solid var(--line, #dce4df);
  font-size: 13px;
  line-height: 1.45;
  cursor: pointer;
}
.rx-modal-confirm-box input { margin-top: 2px; flex-shrink: 0; }
[data-surface="dark"] .rx-modal-hdr { border-bottom-color: #253647 !important; }
[data-surface="dark"] .rx-modal-ftr { background: #0f1720 !important; border-top-color: #253647 !important; }
[data-surface="dark"] .rx-modal-confirm-box { background: #0f1720 !important; border-color: #253647 !important; color: #dbe7ef !important; }
@media (max-width: 600px) {
  .rx-modal-sm, .rx-modal-md { padding: 22px 20px; }
  .rx-modal-hdr { padding: 18px 20px 14px; }
  .rx-modal-body { padding: 18px 20px; }
  .rx-modal-ftr { padding: 14px 20px; }
}

.rx-skip {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 9999;
  background: var(--petrol, #082f35);
  color: #ffffff;
  padding: 10px 16px;
  border-radius: 0 0 8px 0;
  font-weight: 700;
  font-size: 13px;
  text-decoration: none;
}
.rx-skip:focus { left: 0; outline: 3px solid var(--mint, #b8f2da); outline-offset: 2px; }

:focus-visible {
  outline: 2px solid var(--jade, #176b65);
  outline-offset: 2px;
}
[data-surface="dark"] :focus-visible {
  outline-color: var(--mint, #b8f2da);
}

.rx-journey-summary {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1.1fr;
  gap: 20px;
  align-items: center;
  margin-bottom: 22px;
  padding: 22px 26px;
}
.rx-journey-progress {
  width: 100%;
  height: 12px;
  border-radius: 999px;
  overflow: hidden;
  appearance: none;
  -webkit-appearance: none;
  background: var(--line, #dce4df);
  border: none;
}
.rx-journey-progress::-webkit-progress-bar { background: var(--line, #dce4df); border-radius: 999px; }
.rx-journey-progress::-webkit-progress-value { background: linear-gradient(90deg, var(--jade, #176b65), #10b981); border-radius: 999px; }
.rx-journey-progress::-moz-progress-bar { background: linear-gradient(90deg, var(--jade, #176b65), #10b981); border-radius: 999px; }

.rx-journey-step {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--line, #dce4df);
}
.rx-journey-step:last-child { border-bottom: 0; padding-bottom: 0; }
.rx-journey-step:first-child { padding-top: 0; }
.rx-journey-step p { margin: 4px 0 3px; font-size: 13px; color: var(--slate, #536568); }
.rx-journey-step small { font-size: 11.5px; color: var(--slate, #536568); display: block; }
.rx-journey-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
}
.rx-journey-num {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--mint-soft, #e1f1e9);
  color: var(--jade, #176b65);
  font-size: 11.5px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}
.rx-journey-num.is-done { background: #d9f5e9; color: #087448; }
.rx-journey-badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}
.rx-journey-badge-pill.is-done { background: #d9f5e9; color: #087448; border: 1px solid #a7e3c5; }
.rx-journey-badge-pill.is-warn { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
.rx-journey-badge-pill.is-blocked { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
@media (max-width: 820px) {
  .rx-journey-summary { grid-template-columns: 1fr; gap: 12px; padding: 18px; }
  .rx-journey-step { flex-wrap: wrap; }
  .rx-journey-controls { flex-direction: row; align-items: center; flex-wrap: wrap; }
}

.rx-credential-strip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: #ffffff !important;
  color: #111111 !important;
  border: 1px solid #dce4df;
  border-radius: 10px;
  padding: 12px;
  flex-shrink: 0;
  max-width: 100%;
  box-sizing: border-box;
}
.rx-credential-strip svg { display: block; max-width: 100%; height: auto; }
.rx-ean13-box {
  background: #ffffff !important;
  color: #111111 !important;
  padding: 6px 10px 4px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  text-align: center;
  display: inline-block;
}
.rx-ean13-digits {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: #000000 !important;
  font-weight: 700;
  margin-top: 2px;
  display: block;
}

.rx-seller-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.85fr);
  gap: 20px;
  align-items: start;
}
.rx-seller-purpose {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
.rx-purpose-btn {
  text-align: left;
  padding: 11px 12px;
  border: 1px solid var(--line, #dce4df);
  border-radius: 9px;
  background: var(--white, #ffffff);
  color: var(--ink, #142b30);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: border-color 140ms ease, background 140ms ease;
}
.rx-purpose-btn strong { font-size: 12.5px; }
.rx-purpose-btn small { font-size: 11px; color: var(--slate, #536568); }
.rx-purpose-btn.is-selected {
  border-color: var(--jade, #176b65);
  background: var(--mint-soft, #e1f1e9);
  box-shadow: inset 0 0 0 1px var(--jade, #176b65);
}
@media (max-width: 960px) { .rx-seller-layout { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .rx-seller-purpose { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

.rx-ev-meta-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--line, #dce4df);
  font-size: 12.5px;
}
@media (max-width: 640px) { .rx-ev-meta-grid { grid-template-columns: 1fr; gap: 10px; } }

.sig-nav-links { gap: 18px; }
/* Removed stale duplicate .rx-studio-nav { flex-wrap: wrap } rule that conflicted with nowrap scrolling nav */
.rx-studio-nav a { white-space: nowrap; }

[data-surface="dark"] .rx-journey-progress { background: #253647; }
[data-surface="dark"] .rx-journey-progress::-webkit-progress-bar { background: #253647; }
[data-surface="dark"] .rx-journey-progress::-webkit-progress-value { background: linear-gradient(90deg, var(--mint, #b8f2da), #34d399); }
[data-surface="dark"] .rx-journey-progress::-moz-progress-bar { background: linear-gradient(90deg, var(--mint, #b8f2da), #34d399); }
[data-surface="dark"] .rx-journey-num { background: #1a2d3a; color: var(--mint, #b8f2da); }
[data-surface="dark"] .rx-journey-num.is-done { background: #103227; color: #6ee7b7; }
[data-surface="dark"] .rx-journey-badge-pill.is-done { background: #102a22; color: #6ee7b7; border-color: #1f4d3e; }
[data-surface="dark"] .rx-journey-badge-pill.is-warn { background: #2d2310; color: #fde68a; border-color: #785315; }
[data-surface="dark"] .rx-journey-badge-pill.is-blocked { background: #3b1518; color: #fecaca; border-color: #7f1d1d; }
[data-surface="dark"] .rx-purpose-btn { background: #141f2b; border-color: #253647; color: #eef4f8; }
[data-surface="dark"] .rx-purpose-btn small { color: #9db0bd; }
[data-surface="dark"] .rx-purpose-btn.is-selected { background: #122924; border-color: var(--mint, #b8f2da); box-shadow: inset 0 0 0 1px var(--mint, #b8f2da); }
[data-surface="dark"] .rx-sandbox-notice { background: #1a2534 !important; border-color: #2d3f54 !important; color: #dbe7ef !important; }
[data-surface="dark"] .rx-sandbox-notice strong { color: #f3f7fa !important; }
[data-surface="dark"] .rx-inline-panel { background: #141f2b !important; border-color: #253647 !important; color: #eef4f8 !important; }
[data-surface="dark"] .rx-inline-row { background: #182534 !important; border-color: #2a3d50 !important; color: #eef4f8 !important; }
[data-surface="dark"] .rx-inline-link { color: var(--mint, #b8f2da) !important; }
[data-surface="dark"] .rx-inline-ok { color: #6ee7b7 !important; }

[data-surface="dark"] .btn-primary,
[data-surface="dark"] .btn-dark,
[data-surface="dark"] .btn-gold {
  background: var(--jade, #176b65);
  border-color: #2f8b83;
  color: #ffffff;
}
[data-surface="dark"] .btn-primary:hover,
[data-surface="dark"] .btn-dark:hover,
[data-surface="dark"] .btn-gold:hover {
  filter: brightness(1.12);
  border-color: var(--mint, #b8f2da);
  color: #ffffff;
}
[data-surface="dark"] .btn-mint:hover,
[data-surface="dark"] .btn-amber:hover { filter: brightness(1.06); }
[data-surface="dark"] .btn-orchid { background: #26294a; border-color: #4a5085; color: #e0e7ff; }
[data-surface="dark"] .btn-orchid:hover { background: #313560; border-color: #818cf8; color: #ffffff; }
[data-surface="dark"] .btn-outline,
[data-surface="dark"] .btn-secondary { background: #182534; border-color: #354d65; color: #eef4f8; }
[data-surface="dark"] .btn-outline:hover,
[data-surface="dark"] .btn-secondary:hover { background: #223447; border-color: var(--mint, #b8f2da); color: #ffffff; }
[data-surface="dark"] .btn-danger { background: #b91c1c; border-color: #ef4444; color: #ffffff; }
[data-surface="dark"] .btn-danger:hover { background: #dc2626; color: #ffffff; }
[data-surface="dark"] .btn-success { background: #047857; border-color: #10b981; color: #ffffff; }
[data-surface="dark"] .btn-ghost-dark { background: transparent; border-color: #5b7c7d; color: #f3f7fa; }
[data-surface="dark"] .btn-ghost-dark:hover { background: rgba(255, 255, 255, 0.12); border-color: var(--mint, #b8f2da); }
[data-surface="dark"] button:disabled,
[data-surface="dark"] .btn:disabled { opacity: 0.48; cursor: not-allowed; }
[data-surface="dark"] button[style*="background:#fff"],
[data-surface="dark"] button[style*="background: #fff"],
[data-surface="dark"] button[style*="background:#ffffff"],
[data-surface="dark"] button[style*="background: #ffffff"],
[data-surface="dark"] .btn[style*="background:#fff"],
[data-surface="dark"] .btn[style*="background:#ffffff"] {
  background: #182534 !important;
  border-color: #354d65 !important;
  color: #eef4f8 !important;
}
/* Widened inline dark-mode contrast rules to cover td, small, p, strong, div & span */
[data-surface="dark"] .rx-container div[style*="color:#991B1B"],
[data-surface="dark"] .rx-studio-wrap div[style*="color:#991B1B"],
[data-surface="dark"] .rx-container span[style*="color:#991B1B"],
[data-surface="dark"] .rx-studio-wrap span[style*="color:#991B1B"],
[data-surface="dark"] .rx-container td[style*="color:#991B1B"],
[data-surface="dark"] .rx-studio-wrap td[style*="color:#991B1B"],
[data-surface="dark"] .rx-container small[style*="color:#991B1B"],
[data-surface="dark"] .rx-studio-wrap small[style*="color:#991B1B"],
[data-surface="dark"] .rx-container p[style*="color:#991B1B"],
[data-surface="dark"] .rx-studio-wrap p[style*="color:#991B1B"],
[data-surface="dark"] .rx-container strong[style*="color:#991B1B"],
[data-surface="dark"] .rx-studio-wrap strong[style*="color:#991B1B"] {
  color: #fca5a5 !important;
}
[data-surface="dark"] .rx-container div[style*="color:#087448"],
[data-surface="dark"] .rx-studio-wrap div[style*="color:#087448"],
[data-surface="dark"] .rx-container span[style*="color:#087448"],
[data-surface="dark"] .rx-studio-wrap span[style*="color:#087448"],
[data-surface="dark"] .rx-container td[style*="color:#087448"],
[data-surface="dark"] .rx-studio-wrap td[style*="color:#087448"],
[data-surface="dark"] .rx-container small[style*="color:#087448"],
[data-surface="dark"] .rx-studio-wrap small[style*="color:#087448"],
[data-surface="dark"] .rx-container p[style*="color:#087448"],
[data-surface="dark"] .rx-studio-wrap p[style*="color:#087448"],
[data-surface="dark"] .rx-container strong[style*="color:#087448"],
[data-surface="dark"] .rx-studio-wrap strong[style*="color:#087448"] {
  color: #6ee7b7 !important;
}
[data-surface="dark"] .badge[style*="#b8f2da"],
[data-surface="dark"] .badge[style*="#e6e3f5"] {
  color: #082f35 !important;
}

.rx-embed-flush {
  margin-inline: calc(-1 * clamp(16px, 2.2vw, 36px));
  margin-bottom: -64px;
  border-top: 1px solid var(--line, #dce4df);
  border-radius: 0;
  background: transparent;
  overflow: visible;
}
.rx-embed-flush iframe { width: 100%; border: 0; display: block; }
.rx-embed-strip {
  padding: 12px clamp(16px, 2.2vw, 36px);
  border-bottom: 1px solid var(--line, #dce4df);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  background: var(--paper, #f7f8f4);
}
.rx-embed-clean {
  margin-top: 24px;
  border-top: 1px solid var(--line, #dce4df);
  background: transparent;
}
.rx-embed-clean > summary {
  padding: 14px 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  cursor: pointer;
  list-style: none;
  border-bottom: 1px solid var(--line, #dce4df);
}
.rx-embed-clean > summary::-webkit-details-marker { display: none; }
.rx-embed-clean iframe { width: 100%; border: 0; display: block; }
[data-surface="dark"] .rx-embed-flush,
[data-surface="dark"] .rx-embed-strip,
[data-surface="dark"] .rx-embed-clean,
[data-surface="dark"] .rx-embed-clean > summary { border-color: #253647 !important; }
[data-surface="dark"] .rx-embed-strip { background: #0f1720 !important; color: #eef4f8 !important; }
@media (max-width: 640px) {
  .rx-embed-flush { margin-inline: -14px; margin-bottom: -44px; }
  .rx-embed-strip { padding: 12px 14px; }
}

.rx-buyer-portal {
  font-family: 'Manrope', Inter, 'InterFallback', system-ui, -apple-system, sans-serif;
  display: grid;
  grid-template-columns: 256px minmax(0, 1fr);
  gap: 22px;
  padding: 20px clamp(16px, 2.2vw, 36px) 48px;
  align-items: start;
  width: 100%;
  max-width: none;
  box-sizing: border-box;
}
.rx-buyer-side {
  position: sticky;
  top: 84px;
  background: var(--petrol, #082f35);
  border: 1px solid #285b5e;
  border-radius: 8px;
  padding: 14px 10px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  color: #d6e4e0;
  width: 100%;
  box-sizing: border-box;
}
.rx-buyer-side-lbl { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.2px; color: #9fc2bc; padding: 2px 10px 4px; }
.rx-buyer-side-links { display: flex; flex-direction: column; gap: 3px; }
.rx-buyer-side a {
  display: block;
  width: 100%;
  text-align: left;
  text-decoration: none;
  padding: 8px 11px;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.35;
  color: #d6e4e0;
  background: transparent;
  border: 0;
  box-sizing: border-box;
  transition: background 140ms ease, color 140ms ease;
}
.rx-buyer-side a:hover { background: rgba(255, 255, 255, 0.1); color: #ffffff; }
.rx-buyer-side a.is-active { background: var(--mint, #b8f2da); color: var(--petrol, #082f35); font-weight: 700; }
.rx-buyer-side-div { border-top: 1px solid rgba(255, 255, 255, 0.14); margin: 8px 10px; }
.rx-buyer-side-id {
  margin-top: 12px;
  padding: 10px 10px 2px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #b8d0cb;
  overflow-wrap: anywhere;
}
.rx-buyer-verified-dot {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: var(--mint, #b8f2da);
  display: grid;
  place-items: center;
  flex: none;
  font-size: 11px;
  font-weight: 700;
}
.rx-buyer-shell {
  min-width: 0;
  width: 100%;
  background: transparent;
  border: 0;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
  box-sizing: border-box;
}
.rx-buyer-shell .rx-h3 { font-family: 'Manrope', Inter, 'InterFallback', system-ui, -apple-system, sans-serif; font-size: 17px; font-weight: 700; letter-spacing: -0.02em; }
.rx-buyer-shell .rx-table th,
.rx-buyer-shell .rx-table td { padding: 10px 7px; font-size: 12px; }
.rx-buyer-shell .rx-table .badge { padding: 3px 7px; font-size: 10.5px; white-space: nowrap; }
.rx-buyer-intro { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 18px; flex-wrap: wrap; }
.rx-buyer-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 1.8px; text-transform: uppercase; color: var(--jade, #176b65); }
.rx-buyer-title { font-family: 'Manrope', Inter, 'InterFallback', system-ui, -apple-system, sans-serif; font-size: 28px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; margin: 4px 0 0; color: #14263e; }
.rx-buyer-sub { font-size: 13.5px; margin: 4px 0 0; color: var(--slate, #536568); }
.rx-buyer-stats { display: flex; align-items: center; background: #ffffff; border: 1px solid #dce4e9; border-radius: 10px; padding: 12px 0; flex-shrink: 0; }
.rx-buyer-stats > div { padding: 0 22px; border-right: 1px solid #dce4e9; display: flex; flex-direction: column; min-width: 112px; }
.rx-buyer-stats > div:last-child { border-right: 0; }
.rx-buyer-stats strong { font-size: 26px; font-weight: 800; line-height: 1.15; letter-spacing: -0.03em; color: #14263e; }
.rx-buyer-stats small { font-size: 11px; color: #526478; white-space: nowrap; }
.rx-buyer-help { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px; padding-top: 15px; border-top: 1px solid var(--line, #dce4df); flex-wrap: wrap; }
.rx-buyer-help p { margin: 2px 0 0; font-size: 12px; color: var(--slate, #536568); }
[data-surface="dark"] .rx-buyer-side { background: #141f2b !important; border-color: #253647 !important; color: #d6e4e0 !important; }
[data-surface="dark"] .rx-buyer-side-div, [data-surface="dark"] .rx-buyer-side-id { border-top-color: #253647 !important; }
[data-surface="dark"] .rx-buyer-shell { background: transparent !important; border: 0 !important; color: #eef4f8 !important; box-shadow: none !important; padding: 0 !important; }
[data-surface="dark"] .rx-buyer-eyebrow { color: var(--mint, #b8f2da) !important; }
[data-surface="dark"] .rx-buyer-title { color: #f3f7fa !important; }
[data-surface="dark"] .rx-buyer-sub, [data-surface="dark"] .rx-buyer-help p { color: #9db0bd !important; }
[data-surface="dark"] .rx-buyer-stats { background: #141f2b !important; border-color: #253647 !important; }
[data-surface="dark"] .rx-buyer-stats > div, [data-surface="dark"] .rx-buyer-help { border-color: #253647 !important; }
[data-surface="dark"] .rx-buyer-stats strong { color: #f3f7fa !important; }
[data-surface="dark"] .rx-buyer-stats small { color: #9db0bd !important; }
@media (max-width: 860px) {
  .rx-buyer-portal { grid-template-columns: 1fr; padding: 14px; gap: 14px; }
  .rx-buyer-side { position: static; }
  .rx-buyer-stats { width: 100%; }
  .rx-buyer-stats > div { flex: 1; min-width: 0; padding: 0 12px; }
}
@media (max-width: 640px) {
  /* Keep mobile .rx-buyer-shell borderless with zero extra box padding */
  .rx-buyer-shell { padding: 0; }
  .rx-buyer-stats { flex-wrap: wrap; }
  .rx-buyer-stats > div { flex: 1 1 30%; min-width: 90px; padding: 6px 10px; border-right: 0; }
}

:root {
  --rx-tempo: 1;
  --duration-fast-min: calc(130ms * var(--rx-tempo));
  --duration-fast: calc(175ms * var(--rx-tempo));
  --duration-fast-max: calc(230ms * var(--rx-tempo));
  --duration-medium-min: calc(310ms * var(--rx-tempo));
  --duration-medium: calc(410ms * var(--rx-tempo));
  --duration-medium-max: calc(550ms * var(--rx-tempo));
  --duration-slow-min: calc(730ms * var(--rx-tempo));
  --duration-slow: calc(975ms * var(--rx-tempo));
  --duration-slow-max: calc(1300ms * var(--rx-tempo));
  --duration-exit: var(--duration-fast);
  --ease-standard: cubic-bezier(0.24, 1, 0.4, 1);
  --ease-entry: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-exit: cubic-bezier(0.3, 0, 0.6, 0.6);
  --ease-move: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-state: ease;
  --ease-linear: linear;
  --radius-none: 0px;
  --radius-inner: 8px;
  --radius-element: 12px;
  --radius-container: 16px;
  --radius-page: 32px;
  --radius-full: 9999px;
  --spacing-0: 0rem;
  --spacing-0-5: 0.125rem;
  --spacing-1: 0.25rem;
  --spacing-1-5: 0.375rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.25rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  --spacing-10: 2.5rem;
  --spacing-12: 3rem;
  --shadow-low: 0 1px 3px rgba(8, 47, 53, 0.06), 0 1px 2px rgba(8, 47, 53, 0.04);
  --shadow-med: 0 8px 24px rgba(8, 47, 53, 0.09), 0 2px 6px rgba(8, 47, 53, 0.05);
  --shadow-high: 0 24px 60px rgba(4, 18, 22, 0.24), 0 8px 20px rgba(4, 18, 22, 0.12);
  --shadow-inset-hover: inset 0 0 0 1px rgba(23, 107, 101, 0.35);
  --shadow-inset-selected: inset 0 0 0 1.5px var(--jade, #176b65);
  --shadow-inset-error: inset 0 0 0 1.5px #dc2626;
}
[data-surface="dark"] {
  --shadow-low: 0 1px 3px rgba(0, 0, 0, 0.35);
  --shadow-med: 0 10px 28px rgba(0, 0, 0, 0.42), 0 2px 8px rgba(0, 0, 0, 0.25);
  --shadow-high: 0 28px 72px rgba(0, 0, 0, 0.65), 0 8px 24px rgba(0, 0, 0, 0.42);
  --shadow-inset-hover: inset 0 0 0 1px rgba(184, 242, 218, 0.35);
  --shadow-inset-selected: inset 0 0 0 1.5px var(--mint, #b8f2da);
  --shadow-inset-error: inset 0 0 0 1.5px #f87171;
}
html[data-motion="crisp"] { --ease-entry: cubic-bezier(0.2, 1, 0.3, 1); --ease-standard: cubic-bezier(0.2, 0.9, 0.3, 1); }
html[data-motion="expressive"] { --ease-entry: cubic-bezier(0.16, 1, 0.3, 1); --ease-standard: cubic-bezier(0.18, 1, 0.32, 1); }
html { background: var(--paper, #f7f8f4); overflow-y: scroll; scroll-behavior: auto; }
html[data-surface="dark"] { background: #0b1118; color-scheme: dark; }
html[data-surface="dark"] body { background: #0b1118; }
html[data-surface="dark"] iframe { background: #0b1118; color-scheme: dark; }
[data-rx-reveal] { opacity: 1 !important; transform: none !important; }
.rx-scroll-rail, .rx-press-ripple { display: none !important; }
.sig-brand-pill { min-width: 112px; min-height: 40px; display: inline-flex; align-items: center; justify-content: center; }
.sig-utility [data-rx-surface-toggle] { min-width: 78px; text-align: center; }
.rx-studio-right [data-rx-surface-toggle] { min-width: 82px; text-align: center; }
select[data-rx-tz-picker] { min-width: 146px; }
@media (min-width: 1081px) {
  .sig-utility-inner { min-height: 34px; flex-wrap: nowrap; }
  .sig-utility-right { flex-wrap: nowrap; white-space: nowrap; }
  .sig-nav { display: grid; grid-template-columns: minmax(170px, 1fr) auto minmax(340px, 1fr); align-items: center; gap: 20px; }
  .sig-brand { justify-self: start; }
  .sig-nav-links { justify-self: center; flex: none; }
  .sig-nav-actions { justify-self: end; min-width: 340px; justify-content: flex-end; }
}
html[data-theme]:not([data-theme="petrol"]) .rx-buyer-side a.is-active,
html[data-theme]:not([data-theme="petrol"]) .rx-settings-links a.is-active,
html[data-theme]:not([data-theme="petrol"])[data-surface="dark"] .rx-jr-filter.is-active { background: var(--jade) !important; color: #ffffff !important; }
.sig-vcol-track { will-change: transform; }
.card, .rx-buyer-shell, .rx-jr-hero { contain: layout style; }
.sig-vcar, .sig-vcol { contain: layout style paint; }
.btn, .rx-purpose-btn, .rx-pill-choice, .rx-jr-filter, .sig-feature-tab, .rx-buyer-side a, .rx-settings-links a, .sig-rail-card, .ev-card, .rx-studio-tile {
  transition: background-color var(--duration-fast-min) ease, border-color var(--duration-fast-min) ease, color var(--duration-fast-min) ease;
}
.ev-card:hover, .sig-rail-card:hover, .rx-studio-tile:hover { border-color: var(--jade, #176b65); }
[data-surface="dark"] .ev-card:hover, [data-surface="dark"] .sig-rail-card:hover, [data-surface="dark"] .rx-studio-tile:hover { border-color: var(--mint, #b8f2da); }
.sig-event-row:hover { background: var(--paper, #f7f8f4); }
[data-surface="dark"] .sig-event-row:hover { background: #182534; }
.input:hover:not(:focus), .select:hover:not(:focus), .textarea:hover:not(:focus) { border-color: var(--line-strong, #9fb4ae); }
.input.is-error, .select.is-error { box-shadow: var(--shadow-inset-error); }
.sig-nav-links > a.is-active { color: var(--jade, #176b65); font-weight: 700; }
[data-surface="dark"] .sig-nav-links > a.is-active { color: var(--mint, #b8f2da); }
.rx-modal-backdrop {
  display: flex !important;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  transition: opacity var(--duration-fast) var(--ease-entry), visibility var(--duration-fast) var(--ease-entry);
}
.rx-modal-backdrop.is-open { opacity: 1; visibility: visible; pointer-events: auto; backdrop-filter: blur(2px) !important; -webkit-backdrop-filter: blur(2px) !important; }
.rx-modal-backdrop .rx-modal { transition: transform var(--duration-fast-max) var(--ease-entry), opacity var(--duration-fast) var(--ease-entry); border-radius: var(--radius-container); box-shadow: var(--shadow-high); }
.rx-modal-backdrop:not(.is-open) .rx-modal { transform: translate3d(0, 10px, 0) scale(0.98); opacity: 0; }
.rx-modal-backdrop.is-open .rx-modal { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
.rx-drawer-backdrop { display: flex !important; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity var(--duration-fast) var(--ease-entry), visibility var(--duration-fast) var(--ease-entry); }
.rx-drawer-backdrop.is-open { opacity: 1; visibility: visible; pointer-events: auto; }
.rx-drawer-backdrop .rx-drawer { transform: translate3d(100%, 0, 0); transition: transform var(--duration-fast-max) var(--ease-drawer); box-shadow: var(--shadow-high); }
.rx-drawer-backdrop.is-open .rx-drawer { transform: translate3d(0, 0, 0); }
.rx-side-drawer { display: flex !important; opacity: 0; visibility: hidden; pointer-events: none; transform: translate3d(18px, -50%, 0); transition: transform var(--duration-fast-max) var(--ease-drawer), opacity var(--duration-fast) var(--ease-entry), visibility var(--duration-fast) var(--ease-entry); box-shadow: var(--shadow-high); }
.rx-side-drawer.is-open { opacity: 1; visibility: visible; pointer-events: auto; transform: translate3d(0, -50%, 0); }
.rx-chat-panel { transform-origin: bottom right; transition: transform var(--duration-fast-max) var(--ease-entry), opacity var(--duration-fast) var(--ease-entry), visibility var(--duration-fast) var(--ease-entry); border-radius: var(--radius-container); box-shadow: var(--shadow-high); }
.rx-chat-panel:not(.is-open) { transform: translate3d(0, 10px, 0) scale(0.96); opacity: 0; visibility: hidden; pointer-events: none; }
.rx-chat-panel.is-open { transform: translate3d(0, 0, 0) scale(1); opacity: 1; visibility: visible; pointer-events: auto; }
.rx-toast-motion { animation: rxToastIn var(--duration-fast-max) var(--ease-entry) both; }
@keyframes rxToastIn { from { opacity: 0; transform: translate3d(0, 8px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
details[open] > *:not(summary) { animation: rxAccReveal var(--duration-fast) var(--ease-entry) both; }
@keyframes rxAccReveal { from { opacity: 0; transform: translate3d(0, -4px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } }
.rx-frame-skel { display: none !important; }
.rx-skeleton { background: rgba(8, 47, 53, 0.08); border-radius: var(--radius-inner); animation: rxSkelPulse var(--duration-medium-max) var(--ease-standard) infinite alternate; }
[data-surface="dark"] .rx-skeleton { background: rgba(184, 242, 218, 0.07); }
@keyframes rxSkelPulse { from { opacity: 0.45; } to { opacity: 0.95; } }
.card, .card-dark, .card-mint, .card-warm, .card-orchid { border-radius: var(--radius-element); }
.rx-buyer-shell, .rx-jr-hero { border-radius: var(--radius-container); }
.rx-kbd, .rx-kbd-inv { display: inline-flex; align-items: center; justify-content: center; padding: 1px 6px; border-radius: 5px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10px; font-weight: 700; line-height: 1.4; letter-spacing: 0.02em; }
.rx-kbd { background: var(--paper, #f7f8f4); border: 1px solid var(--line, #dce4df); color: var(--slate, #536568); }
.rx-kbd-inv { background: rgba(255, 255, 255, 0.14); border: 1px solid rgba(255, 255, 255, 0.24); color: var(--mint, #b8f2da); margin-left: 5px; }
[data-surface="dark"] .rx-kbd { background: #182534; border-color: #31465c; color: #cbd5e1; }
.rx-cmd-trigger { display: inline-flex; align-items: center; cursor: pointer; font-weight: 700; }
.rx-cmd-trigger-dark { background: transparent !important; color: #ffffff !important; border-color: #71918f !important; display: inline-flex; align-items: center; }
.rx-cmd-trigger-dark:hover { border-color: var(--mint, #b8f2da) !important; background: rgba(255, 255, 255, 0.08) !important; }
.rx-td-actions { display: inline-flex; align-items: center; gap: 6px; flex-wrap: nowrap; white-space: nowrap; }
.rx-table td .btn-sm { height: 30px !important; min-height: 30px !important; padding: 0 11px !important; font-size: 12px !important; line-height: 1 !important; border-radius: 6px !important; white-space: nowrap !important; }
.rx-cmd-backdrop { position: fixed; inset: 0; z-index: 200; background: rgba(4, 18, 22, 0.56); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); display: flex; align-items: flex-start; justify-content: center; padding: min(11vh, 92px) 16px 24px; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity var(--duration-fast-max) var(--ease-entry), visibility var(--duration-fast-max) var(--ease-entry); }
.rx-cmd-backdrop.is-open { opacity: 1; visibility: visible; pointer-events: auto; }
.rx-cmd-dialog { width: 100%; max-width: 620px; background: #ffffff; color: var(--ink, #142b30); border: 1px solid var(--line, #dce4df); border-radius: var(--radius-container); box-shadow: var(--shadow-high); overflow: hidden; transform: translate3d(0, -10px, 0) scale(0.97); transition: transform var(--duration-fast-max) var(--ease-entry); }
.rx-cmd-backdrop.is-open .rx-cmd-dialog { transform: translate3d(0, 0, 0) scale(1); }
.rx-cmd-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--line, #dce4df); color: var(--jade, #176b65); }
.rx-cmd-head input { flex: 1; min-width: 0; border: 0; outline: none; background: transparent; font-size: 15px; font-weight: 500; color: var(--ink, #142b30); }
.rx-cmd-esc { border: 1px solid var(--line, #dce4df); background: var(--paper, #f7f8f4); color: var(--slate, #536568); border-radius: 6px; padding: 3px 7px; font-size: 10.5px; font-weight: 700; cursor: pointer; }
.rx-cmd-list { max-height: min(56vh, 430px); overflow-y: auto; padding: 8px; }
.rx-cmd-group { font-size: 10px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--slate, #536568); padding: 10px 10px 4px; }
.rx-cmd-item { width: 100%; border: 0; background: transparent; text-align: left; padding: 10px 12px; border-radius: var(--radius-inner); display: flex; align-items: center; justify-content: space-between; gap: 12px; cursor: pointer; color: var(--ink, #142b30); transition: background-color var(--duration-fast-min) var(--ease-state); }
.rx-cmd-item strong { display: block; font-size: 13.5px; font-weight: 700; }
.rx-cmd-item span { display: block; font-size: 11.5px; color: var(--slate, #536568); margin-top: 1px; }
.rx-cmd-item .rx-cmd-go { font-size: 11px; font-weight: 700; color: var(--jade, #176b65); flex-shrink: 0; }
.rx-cmd-item.is-selected, .rx-cmd-item:hover { background: var(--mint-soft, #e1f1e9); }
.rx-cmd-empty { padding: 28px 16px; text-align: center; font-size: 13px; color: var(--slate, #536568); }
.rx-cmd-foot { display: flex; align-items: center; gap: 14px; padding: 10px 16px; border-top: 1px solid var(--line, #dce4df); background: var(--paper, #f7f8f4); font-size: 11px; color: var(--slate, #536568); flex-wrap: wrap; }
[data-surface="dark"] .rx-cmd-dialog { background: #141f2b; border-color: #253647; color: #eef4f8; }
[data-surface="dark"] .rx-cmd-head { border-bottom-color: #253647; color: var(--mint, #b8f2da); }
[data-surface="dark"] .rx-cmd-head input { color: #f3f7fa; }
[data-surface="dark"] .rx-cmd-esc { background: #182534; border-color: #31465c; color: #cbd5e1; }
[data-surface="dark"] .rx-cmd-group { color: #9db0bd; }
[data-surface="dark"] .rx-cmd-item { color: #eef4f8; }
[data-surface="dark"] .rx-cmd-item span { color: #9db0bd; }
[data-surface="dark"] .rx-cmd-item .rx-cmd-go { color: var(--mint, #b8f2da); }
[data-surface="dark"] .rx-cmd-item.is-selected, [data-surface="dark"] .rx-cmd-item:hover { background: #1a3536; }
[data-surface="dark"] .rx-cmd-foot { background: #0f1720; border-top-color: #253647; color: #9db0bd; }
@media (prefers-reduced-motion: reduce) {
  :root { --rx-tempo: 0.01; }
  html.rx-motion-ready [data-rx-reveal] { opacity: 1 !important; transform: none !important; }
  .rx-skeleton, .rx-skel-bar, .rx-skel-card, .rx-press-ripple, .sig-vcol-track { animation: none !important; }
  .rx-scroll-rail { display: none !important; }
  *, *::before, *::after { transition-duration: 0.08s !important; animation-duration: 0.08s !important; }
}
`;
}
