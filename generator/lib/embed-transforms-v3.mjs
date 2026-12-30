import {
  buildEmbedHookScript as baseBuildEmbedHookScript,
  transformPricingV4Html as basePricingV4,
  transformFeatureAtlasHtml as baseFeatureAtlas,
  transformHowItWorksHtml as baseHowItWorks,
  transformOurStoryHtml as baseOurStory,
  transformWalletV2Html as baseWalletV2,
} from '../../../sun_6_dec/generator/lib/embed-transforms-v3.mjs';

const EMBED_V4_FIX_CSS = `
/* Roxsel v5 Dark Mode button/control parity & embed layout cleanup */
html:not([data-rx-native-surface])[data-surface="dark"] button:not(.primary):not(.navitem):not(.active):not(.selected):not(.danger):not(.btn):not(.seatbtn):not(.ghost):not(.text):not(.current):not(.launchcard):not(.choice):not([aria-pressed="true"]),
html:not([data-rx-native-surface])[data-surface="dark"] .btn.alt,
html:not([data-rx-native-surface])[data-surface="dark"] .chips button:not(.selected) {
  background: #182534 !important;
  border-color: #31465c !important;
  color: #eef4f8 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button:not(.primary):not(.navitem):not(.active):not(.selected):not(.danger):not(.btn):not(.seatbtn):not(.ghost):not(.text):not(.current):not(.launchcard):not(.choice):not([aria-pressed="true"]):hover,
html:not([data-rx-native-surface])[data-surface="dark"] .btn.alt:hover,
html:not([data-rx-native-surface])[data-surface="dark"] .chips button:not(.selected):hover {
  background: #223447 !important;
  border-color: var(--rx-embed-mint, #74d0bf) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button:disabled,
html:not([data-rx-native-surface])[data-surface="dark"] .btn:disabled {
  opacity: 0.48 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.danger,
html:not([data-rx-native-surface])[data-surface="dark"] .btn.danger {
  background: #2d1419 !important;
  border-color: #632530 !important;
  color: #fca5a5 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.danger:hover,
html:not([data-rx-native-surface])[data-surface="dark"] .btn.danger:hover {
  background: #3f1c23 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.primary,
html:not([data-rx-native-surface])[data-surface="dark"] .btn.primary,
html:not([data-rx-native-surface])[data-surface="dark"] .btn:not(.alt):not(.danger) {
  background: var(--rx-embed-accent, #176b65) !important;
  border-color: var(--rx-embed-accent, #176b65) !important;
  color: var(--rx-embed-accent-ink, #ffffff) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.ghost,
html:not([data-rx-native-surface])[data-surface="dark"] button.text {
  background: transparent !important;
  border-color: transparent !important;
  color: #d6e2ec !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.navitem,
html:not([data-rx-native-surface])[data-surface="dark"] aside nav button {
  background: transparent !important;
  border-color: transparent !important;
  color: #d2dcea !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.navitem:hover,
html:not([data-rx-native-surface])[data-surface="dark"] aside nav button:hover {
  background: #22354c !important;
  color: #ffffff !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.navitem.active,
html:not([data-rx-native-surface])[data-surface="dark"] aside nav button.active {
  background: var(--rx-embed-accent, #1c4747) !important;
  color: #eef8f5 !important;
  border-color: transparent !important;
  box-shadow: inset 3px 0 var(--rx-embed-mint, #74d0bf) !important;
}
html[data-theme="petrol"]:not([data-rx-native-surface])[data-surface="dark"] button.navitem.active,
html[data-theme="petrol"]:not([data-rx-native-surface])[data-surface="dark"] aside nav button.active,
html:not([data-theme]):not([data-rx-native-surface])[data-surface="dark"] button.navitem.active,
html:not([data-theme]):not([data-rx-native-surface])[data-surface="dark"] aside nav button.active {
  background: #1c4747 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .wizardsteps button {
  background: #182534 !important;
  border-color: #31465c !important;
  color: #dbe7ef !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .wizardsteps button:hover {
  background: #223447 !important;
  border-color: var(--rx-embed-mint, #74d0bf) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .wizardsteps button.current {
  background: var(--rx-embed-accent, #173c3a) !important;
  border-color: var(--rx-embed-mint, #74d0bf) !important;
  color: #ffffff !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .wizardsteps button small {
  color: #9db0bd !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .wizardsteps button.current small {
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.nav,
html:not([data-rx-native-surface])[data-surface="dark"] button.step {
  background: transparent !important;
  border-color: transparent !important;
  color: #b8cad6 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.nav.active {
  background: var(--rx-embed-accent, #173c3a) !important;
  color: #ffffff !important;
  border-left: 2px solid var(--rx-embed-mint, #74d0bf) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] button.step.active {
  color: var(--rx-embed-mint, #b8f2da) !important;
  border-bottom: 2px solid var(--rx-embed-mint, #74d0bf) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .tabs button.active,
html:not([data-rx-native-surface])[data-surface="dark"] .chips button.selected {
  background: #173c3a !important;
  border-color: var(--rx-embed-mint, #74d0bf) !important;
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .eventbar,
html:not([data-rx-native-surface])[data-surface="dark"] .top,
html:not([data-rx-native-surface])[data-surface="dark"] .side,
html:not([data-rx-native-surface])[data-surface="dark"] .org,
html:not([data-rx-native-surface])[data-surface="dark"] .module,
html:not([data-rx-native-surface])[data-surface="dark"] .metric,
html:not([data-rx-native-surface])[data-surface="dark"] .area-card,
html:not([data-rx-native-surface])[data-surface="dark"] .optioncard,
html:not([data-rx-native-surface])[data-surface="dark"] .option-dropdown,
html:not([data-rx-native-surface])[data-surface="dark"] .selection-card,
html:not([data-rx-native-surface])[data-surface="dark"] .choicebox label,
html:not([data-rx-native-surface])[data-surface="dark"] .previewform .checks label,
html:not([data-rx-native-surface])[data-surface="dark"] .choice,
html:not([data-rx-native-surface])[data-surface="dark"] .upload,
html:not([data-rx-native-surface])[data-surface="dark"] .launchcard,
html:not([data-rx-native-surface])[data-surface="dark"] .distribution,
html:not([data-rx-native-surface])[data-surface="dark"] .ticketmock,
html:not([data-rx-native-surface])[data-surface="dark"] .selectedvenue,
html:not([data-rx-native-surface])[data-surface="dark"] dialog,
html:not([data-rx-native-surface])[data-surface="dark"] .modal,
html:not([data-rx-native-surface])[data-surface="dark"] .modalhead,
html:not([data-rx-native-surface])[data-surface="dark"] .modalbody,
html:not([data-rx-native-surface])[data-surface="dark"] .modalfoot {
  background: #141f2b !important;
  border-color: #253647 !important;
  color: #eef4f8 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .org,
html:not([data-rx-native-surface])[data-surface="dark"] .metric,
html:not([data-rx-native-surface])[data-surface="dark"] .module,
html:not([data-rx-native-surface])[data-surface="dark"] .optioncard,
html:not([data-rx-native-surface])[data-surface="dark"] .choicebox label,
html:not([data-rx-native-surface])[data-surface="dark"] .previewform .checks label,
html:not([data-rx-native-surface])[data-surface="dark"] .selection-card,
html:not([data-rx-native-surface])[data-surface="dark"] .area-card,
html:not([data-rx-native-surface])[data-surface="dark"] .choice,
html:not([data-rx-native-surface])[data-surface="dark"] .upload,
html:not([data-rx-native-surface])[data-surface="dark"] .launchcard {
  background: #182534 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .choicebox label:has(input:checked),
html:not([data-rx-native-surface])[data-surface="dark"] .previewform .checks label:has(input:checked),
html:not([data-rx-native-surface])[data-surface="dark"] .choice:has(input:checked) {
  background: #173c3a !important;
  border-color: var(--rx-embed-mint, #74d0bf) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .hint {
  background: #132928 !important;
  border-color: #26534e !important;
  color: #b8ece2 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .warning,
html:not([data-rx-native-surface])[data-surface="dark"] .notice:not(.good) {
  background: #2b2113 !important;
  border-color: #5c431f !important;
  color: #fde68a !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .notice.good,
html:not([data-rx-native-surface])[data-surface="dark"] .notice[style*="#eaf7f0"],
html:not([data-rx-native-surface])[data-surface="dark"] .notice[style*="#0c3d29"],
html:not([data-rx-native-surface])[data-surface="dark"] div[style*="#eaf7f0"] {
  background: #122d27 !important;
  border-color: #285d4d !important;
  color: #86efac !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .readonly-note {
  background: #172330 !important;
  border-color: #2b3f54 !important;
  color: #cbd8e3 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .pill.green {
  background: #122d27 !important;
  border-color: #285d4d !important;
  color: #6ee7b7 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .pill.gold,
html:not([data-rx-native-surface])[data-surface="dark"] .pill.amber {
  background: #332512 !important;
  border-color: #61451d !important;
  color: #fde68a !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .pill.off,
html:not([data-rx-native-surface])[data-surface="dark"] .pill.gray,
html:not([data-rx-native-surface])[data-surface="dark"] .pill.neutral,
html:not([data-rx-native-surface])[data-surface="dark"] .tag {
  background: #1d2b3a !important;
  border-color: #31465c !important;
  color: #cbd8e3 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .module .icon {
  background: #173c3a !important;
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .seatbtn {
  background: #182534 !important;
  border-color: #31465c !important;
  color: #eef4f8 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .seatbtn.chosen {
  background: #126b70 !important;
  border-color: #74d0bf !important;
  color: #ffffff !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .seatbtn.unavailable {
  background: #0f1722 !important;
  border-color: #253647 !important;
  color: #64748b !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .seatbtn.blocked {
  background: #332512 !important;
  border-color: #61451d !important;
  color: #fde68a !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .inventory-bar,
html:not([data-rx-native-surface])[data-surface="dark"] .reportbar,
html:not([data-rx-native-surface])[data-surface="dark"] .bar,
html:not([data-rx-native-surface])[data-surface="dark"] .progress {
  background: #1f2f40 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .switch input {
  background: #334155 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .switch input:checked {
  background: var(--rx-embed-accent, #176b65) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .error {
  color: #fca5a5 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .sidefoot,
html:not([data-rx-native-surface])[data-surface="dark"] .subtle,
html:not([data-rx-native-surface])[data-surface="dark"] .smallnote,
html:not([data-rx-native-surface])[data-surface="dark"] .footnote {
  color: #9db0bd !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .empty {
  border-color: #31465c !important;
  color: #9db0bd !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .divider,
html:not([data-rx-native-surface])[data-surface="dark"] .receiptrow,
html:not([data-rx-native-surface])[data-surface="dark"] .optionrow,
html:not([data-rx-native-surface])[data-surface="dark"] .lineitem,
html:not([data-rx-native-surface])[data-surface="dark"] .moneyrow,
html:not([data-rx-native-surface])[data-surface="dark"] .reviewline {
  border-color: #253647 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .stat.em {
  background: #141f2b !important;
  border: 1px solid #253647 !important;
  border-top: 3px solid var(--rx-embed-accent, #176b65) !important;
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .stat.em .label {
  color: #9db0bd !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .stat.em strong {
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .total,
html:not([data-rx-native-surface])[data-surface="dark"] .selection-complete,
html:not([data-rx-native-surface])[data-surface="dark"] .eyebrow {
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) {
  background: #ffffff !important;
  color: #211d1b !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) h3,
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) strong,
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) b {
  color: #211d1b !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) small,
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) .td-tagline,
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) .td-message,
html:not([data-rx-native-surface])[data-surface="dark"] .td-ticket:not(.dark) .td-foot {
  color: #655b54 !important;
}
html:not([data-rx-native-surface]) .rx-embed-hidden { display: none !important; }
/* Common dark-mode cleanup: prevent connecting header/footer/grid sub-divs inside cards & panels from rendering mismatched boxes */
html:not([data-rx-native-surface])[data-surface="dark"] .steps,
html:not([data-rx-native-surface])[data-surface="dark"] .step-top,
html:not([data-rx-native-surface])[data-surface="dark"] .step-head,
html:not([data-rx-native-surface])[data-surface="dark"] .step-body,
html:not([data-rx-native-surface])[data-surface="dark"] .step-foot,
html:not([data-rx-native-surface])[data-surface="dark"] .buyersteps,
html:not([data-rx-native-surface])[data-surface="dark"] .b-step,
html:not([data-rx-native-surface])[data-surface="dark"] .wizardsteps,
html:not([data-rx-native-surface])[data-surface="dark"] .featuregrid,
html:not([data-rx-native-surface])[data-surface="dark"] .featuretop,
html:not([data-rx-native-surface])[data-surface="dark"] .featurefoot,
html:not([data-rx-native-surface])[data-surface="dark"] .feature-list,
html:not([data-rx-native-surface])[data-surface="dark"] .future-list,
html:not([data-rx-native-surface])[data-surface="dark"] .loginfeatures,
html:not([data-rx-native-surface])[data-surface="dark"] .cards,
html:not([data-rx-native-surface])[data-surface="dark"] .card-head,
html:not([data-rx-native-surface])[data-surface="dark"] .card-body,
html:not([data-rx-native-surface])[data-surface="dark"] .card-foot,
html:not([data-rx-native-surface])[data-surface="dark"] .selection-cards,
html:not([data-rx-native-surface])[data-surface="dark"] .paneltop,
html:not([data-rx-native-surface])[data-surface="dark"] .panel-head,
html:not([data-rx-native-surface])[data-surface="dark"] .panel-body,
html:not([data-rx-native-surface])[data-surface="dark"] .panel-foot,
html:not([data-rx-native-surface])[data-surface="dark"] .choicebox,
html:not([data-rx-native-surface])[data-surface="dark"] .value-grid,
html:not([data-rx-native-surface])[data-surface="dark"] .metrics-grid,
html:not([data-rx-native-surface])[data-surface="dark"] .capgrid,
html:not([data-rx-native-surface])[data-surface="dark"] .portal-list,
html:not([data-rx-native-surface])[data-surface="dark"] .box-row,
html:not([data-rx-native-surface])[data-surface="dark"] .box-grid,
html:not([data-rx-native-surface])[data-surface="dark"] .tile-head,
html:not([data-rx-native-surface])[data-surface="dark"] .tile-grid,
html:not([data-rx-native-surface])[data-surface="dark"] .tile-row,
html:not([data-rx-native-surface])[data-surface="dark"] .band-inner,
html:not([data-rx-native-surface])[data-surface="dark"] .band-grid,
html:not([data-rx-native-surface])[data-surface="dark"] .wallet-card-action,
html:not([data-rx-native-surface])[data-surface="dark"] .eyebrow,
html:not([data-rx-native-surface])[data-surface="dark"] .filters,
html:not([data-rx-native-surface])[data-surface="dark"] .step .number,
html:not([data-rx-native-surface])[data-surface="dark"] .step .icon {
  background: transparent !important;
  box-shadow: none !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .eyebrow {
  -webkit-font-smoothing: antialiased !important;
  -moz-osx-font-smoothing: grayscale !important;
  font-weight: 700 !important;
  letter-spacing: 1.6px !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .filters {
  border-color: #253647 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .filter[aria-pressed="true"] {
  background: var(--rx-embed-accent, #176b65) !important;
  border-color: var(--rx-embed-accent, #176b65) !important;
  color: #ffffff !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .feature {
  background: #141f2b !important;
  border-color: #253647 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .feature:hover {
  border-color: var(--rx-embed-accent, #176b65) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .featurefoot {
  border-top-color: #253647 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .step {
  background: #141f2b !important;
  border-color: #253647 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .step.featured {
  background: #141f2b !important;
  border-color: var(--rx-embed-accent, #f45119) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .step:hover {
  border-color: var(--rx-embed-accent, #f45119) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .tileicon {
  background: #1b2a3b !important;
  border: 1px solid #2b3f54 !important;
  color: var(--rx-embed-mint, #b8f2da) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .step .number {
  color: var(--rx-embed-mint, #ffd2bd) !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .buy-event {
  background: #182534 !important;
  border-color: #253647 !important;
}
html:not([data-rx-native-surface])[data-surface="dark"] .journeybar,
html:not([data-rx-native-surface])[data-surface="dark"] .ribbon,
html:not([data-rx-native-surface])[data-surface="dark"] .metrics,
html:not([data-rx-native-surface])[data-surface="dark"] .values,
html:not([data-rx-native-surface])[data-surface="dark"] .buyer {
  background: #0f1722 !important;
  border-color: #253647 !important;
}
`;

function buildLocalPricingFallbackExpr() {
  return `(function(){
    var m={GB:['GBP','en-GB',2,1,'stripe-uk','Stripe – standard UK',150,20,'https://stripe.com/gb/pricing'],
      US:['USD','en-US',2,1.28,'stripe-us','Stripe – standard US',290,30,'https://stripe.com/pricing'],
      IE:['EUR','en-IE',2,1.17,'stripe-ie','Stripe – standard EEA',150,25,'https://stripe.com/en-ie/pricing'],
      AU:['AUD','en-AU',2,1.95,'stripe-au','Stripe – standard AU',175,30,'https://stripe.com/en-au/pricing'],
      CA:['CAD','en-CA',2,1.74,'stripe-ca','Stripe – standard CA',290,30,'https://stripe.com/en-ca/pricing'],
      LK:['LKR','en-LK',0,390,'payhere-lk','Local Gateway – LK (est.)',330,0,'https://roxsel.com/pricing'],
      IN:['INR','en-IN',0,107,'razorpay-in','Local Gateway – IN (est.)',200,0,'https://roxsel.com/pricing']};
    var pUrl=new URL(url,location.href);
    var c=(pUrl.searchParams.get('country')||'GB').toUpperCase();
    var info=m[c]||m.GB;
    var rate=info[3];
    var cfgEl=document.getElementById('pricing-config');
    var base=cfgEl?JSON.parse(cfgEl.textContent):{version:'UK-draft-v5-combined-processing',checked:'2026-12-28',payg:50,lowPriceThreshold:0,lowFee:0,seat:50,markupBps:50,vatBps:2000,tax:{platform:true,provider:false,markup:true,services:true},tiers:[],services:[{id:'subscription',name:'Monthly subscription',pence:0},{id:'white',name:'White labelling',pence:0},{id:'domain',name:'Custom domain connection',pence:0}],estimateTicketsPerOrder:2,estimateMonths:1,printedTicketFee:10,estimateIncludesVat:false};
    var scale=function(pence){return info[2]===0?Math.round((pence/100)*rate):Math.round(pence*rate);};
    try{var ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;var sc=ps&&ps.getPricingConfig&&ps.getPricingConfig();if(sc){if(typeof sc.paygTicketFee==='number')base.payg=Math.round(sc.paygTicketFee*100);if(typeof sc.paygSeatFee==='number')base.seat=Math.max(0,Math.round((sc.paygSeatFee-sc.paygTicketFee)*100));if(typeof sc.printedFee==='number')base.printedTicketFee=Math.round(sc.printedFee*100);if(typeof sc.processingMarkupBps==='number')base.markupBps=Math.round(sc.processingMarkupBps);}}catch(e){}
    var out=Object.assign({},base,{country:c,currency:info[0],locale:info[1],minorUnit:info[2],payg:scale(base.payg),lowPriceThreshold:scale(base.lowPriceThreshold),lowFee:scale(base.lowFee),seat:scale(base.seat),printedTicketFee:scale(base.printedTicketFee),tiers:base.tiers.map(function(t){return[t[0],t[1],scale(t[2])];}),services:base.services.map(function(s){return Object.assign({},s,{pence:scale(s.pence)});}),providers:[{id:info[4],name:info[5],bps:info[6],fixed:info[7],source:info[8]}]});
    return Promise.resolve(new Response(JSON.stringify(out),{status:200,headers:{'Content-Type':'application/json'}}));
  })()`;
}

export function buildEmbedHookScript() {
  let base = baseBuildEmbedHookScript();
  // H-2 fix: route /contact and enquiry links cleanly to contact.html instead of organiser-profile.html
  base = base
    .replace(
      "'/contact':'../01_public_web/organiser-profile.html'",
      "'/contact':'../01_public_web/contact.html'"
    )
    .replace(
      "next='../01_public_web/organiser-profile.html'",
      "next='../01_public_web/contact.html'"
    )
    // H-1 fix: provide local FX fallback for /api/public/pricing instead of rejecting with static_demo
    .replace(
      "if(url.indexOf('/api/public/pricing')>=0){return Promise.reject(new Error('static_demo'));}",
      `if(url.indexOf('/api/public/pricing')>=0){return ${buildLocalPricingFallbackExpr()};}`
    )
    // Performance fixes: eliminate 2.5s Netlify badge polling & querySelectorAll('*') shadow-DOM thrashing
    .replace("setInterval(removeNetlifyBadge,2500);", "")
    .replace(
      "if(h>120&&Math.abs(h-lastSentH)>2){",
      "if(h>120&&Math.abs(h-lastSentH)>8){"
    )
    .replace(
      "new MutationObserver(function(){rewriteLinks();sendH();removeNetlifyBadge();if(!isNativeSurface)darkenLightSurfaces();}).observe(document.body,{childList:true,subtree:true});",
      "var _rxMoT=0;new MutationObserver(function(){clearTimeout(_rxMoT);_rxMoT=setTimeout(function(){rewriteLinks();sendH();removeNetlifyBadge();},140);}).observe(document.body,{childList:true,subtree:true});"
    )
    // Netlify badge: sweep the newer .nl-wrap widget markup (wrapper + popup card + badge button)
    .replace(
      "function removeNetlifyBadge(){",
      "function removeNetlifyBadge(){try{document.querySelectorAll('.nl-wrap,.nl-badge,.nl-card,#nl-badge,#nl-card').forEach(function(el){el.remove();});}catch(e){}"
    )
    .replace(
      "root.querySelectorAll('*').forEach(function(el){",
      "[].forEach.call([],function(el){"
    )
    // Common fix: replace greedy [class*="card|panel|box|step|feat|tile|band"] dark-mode wildcards
    // with exact surface selectors so inner structural/connecting divs stay seamless across all 9 embeds
    .replace(
      'html[data-surface="dark"] article:not(.hero-art),html[data-surface="dark"] aside,html[data-surface="dark"] details,html[data-surface="dark"] table,html[data-surface="dark"] th,html[data-surface="dark"] td,html[data-surface="dark"] .panel,html[data-surface="dark"] .card,html[data-surface="dark"] [class*="card"]:not(.ticket),html[data-surface="dark"] [class*="panel"],html[data-surface="dark"] [class*="box"],html[data-surface="dark"] [class*="step"],html[data-surface="dark"] [class*="feat"],html[data-surface="dark"] [class*="tile"]:not(.tileicon),html[data-surface="dark"] [class*="band"],html[data-surface="dark"] .order,html[data-surface="dark"] .stat,html[data-surface="dark"] .login,html[data-surface="dark"] .walletnav,html[data-surface="dark"] .modal,html[data-surface="dark"] .drawer,html[data-surface="dark"] .notice,html[data-surface="dark"] .callout,html[data-surface="dark"] .banner{background:#141f2b!important;border-color:#253647!important;color:#eef4f8!important;}',
      'html[data-surface="dark"] article:not(.hero-art),html[data-surface="dark"] aside,html[data-surface="dark"] details,html[data-surface="dark"] table,html[data-surface="dark"] th,html[data-surface="dark"] td,html[data-surface="dark"] .panel,html[data-surface="dark"] .card,html[data-surface="dark"] .optioncard,html[data-surface="dark"] .area-card,html[data-surface="dark"] .selection-card,html[data-surface="dark"] .launchcard,html[data-surface="dark"] .walletcard,html[data-surface="dark"] .module,html[data-surface="dark"] .metric,html[data-surface="dark"] .order,html[data-surface="dark"] .stat,html[data-surface="dark"] .login,html[data-surface="dark"] .walletnav,html[data-surface="dark"] .modal,html[data-surface="dark"] .drawer,html[data-surface="dark"] .notice,html[data-surface="dark"] .callout,html[data-surface="dark"] .banner,html[data-surface="dark"] .step,html[data-surface="dark"] .feature,html[data-surface="dark"] .value,html[data-surface="dark"] .buy-demo,html[data-surface="dark"] .studio,html[data-surface="dark"] .fakefield,html[data-surface="dark"] .ticket-demo,html[data-surface="dark"] .portal-list div,html[data-surface="dark"] .roadmap-note,html[data-surface="dark"] .empty,html[data-surface="dark"] .hint,html[data-surface="dark"] .warning,html[data-surface="dark"] .readonly-note,html[data-surface="dark"] .choicebox label,html[data-surface="dark"] .eventbar,html[data-surface="dark"] .top,html[data-surface="dark"] .org,html[data-surface="dark"] .option-dropdown,html[data-surface="dark"] .selectedvenue,html[data-surface="dark"] .search{background:#141f2b!important;border-color:#253647!important;color:#eef4f8!important;}'
    )
    .replace(
      'if(/btn|button|badge|tag|dot|swatch|qr|preview|ticket-card|pass-card|ticket-main|ticket-end|ticketprint|wallet-pass/.test(cls))continue;',
      'if(/btn|button|badge|tag|dot|swatch|qr|preview|ticket-card|pass-card|ticket-main|ticket-end|ticketprint|wallet-pass|td-ticket|td-band|td-body|td-stub|td-art|td-foot|td-brand|td-bar|step-top|step-head|step-body|step-foot|buyersteps|wizardsteps|featuretop|featurefoot|featuregrid|paneltop|panel-head|panel-body|card-head|card-body|card-foot|choicebox|loginfeatures|value-grid|metrics-grid|capgrid|portal-list|wallet-card-action|\\bsteps\\b|\\bcards\\b/.test(cls))continue;'
    )
    // Preserve secondary .ghost button styling across all embeds (prevents forcing ghost buttons solid accent)
    .replace(
      'html:not([data-rx-native-surface]) a.btn:not(.outline),',
      'html:not([data-rx-native-surface]) a.btn:not(.outline):not(.ghost),'
    )
    // Exclude intentional band sections so dark-mode band backgrounds (#0f1722) render seamlessly across all embeds
    .replace(
      'section:not(.hero):not(.cta):not(.future):not(.wallet-tools):not(.bookingpanel):not(.eventalert)',
      'section:not(.hero):not(.cta):not(.future):not(.wallet-tools):not(.bookingpanel):not(.eventalert):not(.metrics):not(.values):not(.journeybar):not(.ribbon):not(.buyer)'
    );

  const astryxEmbedCss = `<style id="rx-astryx-embed-motion">:root{--rx-tempo:1;--duration-fast-min:calc(120ms * var(--rx-tempo));--duration-fast:calc(170ms * var(--rx-tempo));--duration-fast-max:calc(220ms * var(--rx-tempo));--ease-standard:cubic-bezier(0.24,1,0.4,1);--ease-entry:cubic-bezier(0.23,1,0.32,1);--radius-inner:8px;--radius-element:12px;--radius-container:16px;}button,.btn,.nav,.navitem,.tab,.chip{transition:background-color var(--duration-fast-min) ease,border-color var(--duration-fast-min) ease,color var(--duration-fast-min) ease;}button:active:not(:disabled),.btn:active:not(:disabled){transform:scale(0.985);}dialog,.modal{animation:rxEmbIn var(--duration-fast-max) var(--ease-entry) both;}@keyframes rxEmbIn{from{opacity:0;transform:translate3d(0,6px,0) scale(0.985);}to{opacity:1;transform:none;}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0.06s!important;animation-duration:0.06s!important;}}</style>`;
  const astryxEmbedJs = `<script id="rx-astryx-embed-sync">(function(){function apply(c,t){try{if(c)document.documentElement.setAttribute('data-motion',c);var n=parseFloat(t||'');if(!isNaN(n)&&n>=0.7&&n<=1.5)document.documentElement.style.setProperty('--rx-tempo',String(n));}catch(e){}}try{apply(localStorage.getItem('roxsel_motion_character'),localStorage.getItem('roxsel_motion_tempo'));}catch(e){}window.addEventListener('message',function(ev){if(ev&&ev.data&&ev.data.type==='rx-motion-sync')apply(ev.data.character,ev.data.tempo);});})();</script>`;
  return base
    + `<script id="rx-embed-top-guard">(function(){try{if(window.self===window.top&&!/[?&](embed|standalone)=1/i.test(location.search||'')){var fn=(location.pathname.split('/').pop()||'').toLowerCase();var map={'pricing-v4.html':'../01_public_web/pricing.html','pricing-v5.html':'../01_public_web/pricing.html','feature-atlas-v1.html':'../01_public_web/features.html','how-it-works-v1.html':'../01_public_web/how-it-works.html','our-story-v1.html':'../01_public_web/about.html','my-tickets-wallet-v2.html':'../01_public_web/find-tickets.html','event-studio-v4.html':'../02_organiser_studio/event-create.html','promotions-v7.html':'../02_organiser_studio/promote.html','ticket-config-v6.html':'../02_organiser_studio/event-create.html','prepaid-payg-v2.html':'../02_organiser_studio/settings-fees-billing.html'};if(map[fn])window.location.replace(map[fn]);}}catch(e){}})();</script>`
    + `<style id="rx-embed-v4-fix">${EMBED_V4_FIX_CSS}</style>`
    + astryxEmbedCss
    + astryxEmbedJs
    + `<script id="rx-embed-v4-layout">(function(){try{var q=new URLSearchParams(location.search);if(q.get('embed')==='1'){var es=document.createElement('style');es.textContent='html,body{overflow-y:hidden!important;background:transparent!important;}.side .brand{display:none!important;}.side,aside{position:static!important;height:auto!important;overflow:visible!important;}.content,.wide,main{max-width:none!important;}.app{min-height:0!important;}html[data-surface="dark"] .app,html[data-surface="dark"] body{background:#0b1118!important;}html[data-surface="dark"] .side,html[data-surface="dark"] aside{border-right:1px solid #253647!important;}';document.head.appendChild(es);var lastH=0,hTimer=0;var postFullH=function(){try{var h=Math.ceil(Math.max(document.body?document.body.scrollHeight:0,document.body?document.body.offsetHeight:0));if(h>120&&Math.abs(h-lastH)>8&&window.parent&&window.parent!==window){lastH=h;window.parent.postMessage({type:'rx-embed-height',href:location.href,height:h},'*');}}catch(err){}};var queueH=function(){clearTimeout(hTimer);hTimer=setTimeout(postFullH,100);};window.addEventListener('load',function(){postFullH();setTimeout(postFullH,260);});document.addEventListener('DOMContentLoaded',function(){postFullH();if(typeof ResizeObserver!=='undefined'&&document.body)new ResizeObserver(queueH).observe(document.body);});document.addEventListener('click',queueH);}}catch(e){}})();</script>`;
}

function britishClean(html) {
  return String(html || '')
    .replace(/\bOrganizer\b/g, 'Organiser')
    .replace(/\borganizer\b/g, 'organiser')
    .replace(/\bOrganizers\b/g, 'Organisers')
    .replace(/\borganizers\b/g, 'organisers')
    .replace(/\bCustomize\b/g, 'Customise')
    .replace(/\bcustomize\b/g, 'customise')
    .replace(/\bUnauthorized\b/g, 'Unauthorised')
    .replace(/\bunauthorized\b/g, 'unauthorised')
    .replace(/\bInstallments\b/g, 'Instalments')
    .replace(/\binstallments\b/g, 'instalments')
    .replace(/\bPrivacy Center\b/g, 'Privacy Centre')
    .replace(/\bCanceled\b/g, 'Cancelled')
    .replace(/\bcanceled\b/g, 'cancelled')
    .replace(/\bFulfillment\b/g, 'Fulfilment')
    .replace(/\bfulfillment\b/g, 'fulfilment');
}

export function transformPricingV4Html(rawHtml) {
  let out = britishClean(rawHtml);

  // Sync live rates from parent RoxselStore (UK-draft-v5-combined-processing)
  const parentSyncSnippet = `try{var _ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;var _sc=_ps&&_ps.getPricingConfig&&_ps.getPricingConfig();if(_sc){if(typeof _sc.freeFee==='number')C.freeTicketFee=Math.round(_sc.freeFee*100);if(typeof _sc.paygTicketFee==='number')C.gaTicketFee=Math.round(_sc.paygTicketFee*100);if(typeof _sc.paygSeatFee==='number')C.reservedTicketFee=Math.round(_sc.paygSeatFee*100);if(typeof _sc.customDesignFee==='number')C.customDesignFee=Math.round(_sc.customDesignFee*100);if(typeof _sc.printedFee==='number')C.printedTicketFee=Math.round(_sc.printedFee*100);if(typeof _sc.eventProAnnualThreshold==='number'&&_sc.eventProAnnualThreshold>0)C.eventProAnnualThreshold=Math.round(_sc.eventProAnnualThreshold);if(typeof _sc.roxselProcessingBps==='number')C.roxselProcessingBps=Math.round(_sc.roxselProcessingBps);if(typeof _sc.roxselProcessingFixed==='number')C.roxselProcessingFixed=Math.round(_sc.roxselProcessingFixed);if(typeof _sc.vatPct==='number')C.vatBps=Math.round(_sc.vatPct*100);if(typeof _sc.domainFee==='number'&&Array.isArray(C.services))C.services.forEach(function(sv){if(sv.id==='domain')sv.pence=Math.round(_sc.domainFee*100);});}}catch(e){}`;
  out = out.replace(
    "const snapshot=structuredClone(C), markets={GB:'GBP',US:'USD',IE:'EUR',AU:'AUD',CA:'CAD',LK:'LKR'};",
    parentSyncSnippet + "\nconst snapshot=structuredClone(C), markets={GB:'GBP',US:'USD',IE:'EUR',AU:'AUD',CA:'CAD',LK:'LKR'};"
  );

  // Offline multi-country pricing fallback for static hosting preview
  const offlineCatchOrig = `if(country==='GB'){C=structuredClone(snapshot);available=true;render();$('freshness').textContent+=' Live refresh unavailable; estimate only.';}
    else{$('freshness').textContent='Country pricing not configured or unavailable. No UK rates substituted.';$('fee').textContent='Unavailable';$('autoPlan').textContent='Country-specific pricing unavailable.';$('priceBasis').textContent='Country-specific pricing unavailable.';}`;
  const offlineCatchRepl = `var _fx={GB:['en-GB',2,1,'stripe-uk','Stripe – standard UK',150,20],US:['en-US',2,1.28,'stripe-us','Stripe – standard US',290,30],IE:['en-IE',2,1.17,'stripe-ie','Stripe – standard EEA',150,25],AU:['en-AU',2,1.95,'stripe-au','Stripe – standard AU',175,30],CA:['en-CA',2,1.74,'stripe-ca','Stripe – standard CA',290,30],LK:['en-LK',0,390,'payhere-lk','Local Gateway – LK (est.)',330,0]};
    var _fi=_fx[country]||_fx.GB;var _r=_fi[2];var _s=function(p){return _fi[1]===0?Math.round((p/100)*_r):Math.round(p*_r);};
    C=Object.assign(structuredClone(snapshot),{country:country,currency:markets[country]||'GBP',locale:_fi[0],minorUnit:_fi[1],gaTicketFee:_s(snapshot.gaTicketFee),reservedTicketFee:_s(snapshot.reservedTicketFee),freeTicketFee:0,customDesignFee:_s(snapshot.customDesignFee),printedTicketFee:_s(snapshot.printedTicketFee),roxselProcessingFixed:_s(snapshot.roxselProcessingFixed),services:snapshot.services.map(function(sv){return Object.assign({},sv,{pence:_s(sv.pence)});}),providers:[{id:_fi[3],name:_fi[4],bps:_fi[5],fixed:_fi[6]}]});
    available=true;render();$('freshness').textContent=(country==='GB'?'UK-draft-v5 snapshot synced. ':'Illustrative FX estimate for '+country+' · ')+'No prepaid credits required.';`;
  out = out.replace(offlineCatchOrig, offlineCatchRepl);

  // Rewrite external roxsel.com links to internal preview destinations
  out = out.replace(/href="https:\/\/roxsel\.com\/">Enquire about eligibility/g, 'href="../01_public_web/contact.html?topic=charity" target="_top">Enquire about eligibility');
  out = out.replace(/href="https:\/\/roxsel\.com\/">Create a free event/g, 'href="../01_public_web/onboarding.html" target="_top">Create a free event');
  out = out.replace(/href="https:\/\/roxsel\.com\/">Create your organiser account/g, 'href="../01_public_web/onboarding.html" target="_top">Create your organiser account');
  out = out.replace(/href="https:\/\/roxsel\.com\/">Get started/g, 'href="../01_public_web/onboarding.html" target="_top">Get started');

  // Theme, Light/Dark mode, and embed-strip polish CSS + script
  const pricingThemeCssAndScript = `<script id="rx-pricing-v5-embed-boot">(function(){try{if(new URLSearchParams(location.search).get('embed')==='1')document.documentElement.classList.add('rx-pr-embed');}catch(e){}})();</script>
<style id="rx-pricing-v5-theme-css">
  html, body { max-width: 100% !important; overflow-x: clip !important; }
  html.rx-pr-embed nav, html.rx-pr-embed footer { display: none !important; }
  html.rx-pr-embed body { background: transparent !important; }
  main, nav, footer { max-width: none !important; width: 100% !important; padding-inline: clamp(16px, 2.2vw, 36px) !important; }
  html.rx-pr-embed main { padding: 10px 0 28px !important; }
  .price-basis { margin-top: 14px !important; margin-bottom: 6px !important; }
  /* Frame FAQ consistently inside the exact same card surface as Calculator & Features (fixes wide unboxed FAQ strip) */
  #faq { background: #25211e; border: 1px solid #4b3b33; border-radius: 14px; padding: 24px; }
  #faq h2 { margin-bottom: 10px; }
  #faq details:last-of-type { border-bottom: 0; }
  html[data-surface="light"] #faq { background: #ffffff !important; border-color: #dce4df !important; color: #142b30 !important; }
  html[data-surface="light"] #faq summary { color: #142b30 !important; }
  html[data-surface="light"] #faq details { border-bottom-color: #dce4df !important; }
  /* Light mode support matching Petrol/Ignite/9 Themes */
  html[data-surface="light"] body { background: transparent !important; color: #142b30 !important; }
  html[data-surface="light"] .hero { background: transparent !important; }
  html[data-surface="light"] .card,
  html[data-surface="light"] .panel { background: #ffffff !important; border-color: #dce4df !important; color: #142b30 !important; }
  html[data-surface="light"] .featured { border-color: var(--rx-embed-accent, #176b65) !important; background: linear-gradient(145deg, #f3faf7, #ffffff 68%) !important; }
  html[data-surface="light"] .benefits-panel { background: linear-gradient(110deg, #f3f7f5, #ffffff) !important; border-color: var(--rx-embed-accent, #176b65) !important; }
  html[data-surface="light"] .charity-panel { background: linear-gradient(110deg, #ffffff, #f3faf7) !important; }
  html[data-surface="light"] .cta { background: linear-gradient(120deg, #082f35, #12494d) !important; color: #ffffff !important; }
  html[data-surface="light"] .cta h2, html[data-surface="light"] .cta p { color: #ffffff !important; }
  html[data-surface="light"] .feature-option { background: #f7f8f4 !important; border-color: #dce4df !important; color: #142b30 !important; }
  html[data-surface="light"] .feature-table { border-color: #dce4df !important; }
  html[data-surface="light"] .feature-table .feature-group th { background: #eef4f1 !important; color: var(--rx-embed-accent, #176b65) !important; }
  html[data-surface="light"] .feature-table th[scope=row] { color: #142b30 !important; }
  html[data-surface="light"] .feature-table td, html[data-surface="light"] th { border-color: #dce4df !important; }
  html[data-surface="light"] .feature-table .feature-included, html[data-surface="light"] li { color: #1f363c !important; }
  html[data-surface="light"] .price small, html[data-surface="light"] p, html[data-surface="light"] .muted, html[data-surface="light"] small, html[data-surface="light"] label, html[data-surface="light"] th { color: #536568 !important; }
  html[data-surface="light"] input, html[data-surface="light"] select { background: #ffffff !important; color: #142b30 !important; border-color: #c5d2cd !important; }
  html[data-surface="light"] .auto-plan { background: #f3f7f5 !important; border-color: #b8d3c9 !important; color: var(--rx-embed-accent, #176b65) !important; }
  html[data-surface="light"] .gateway label { border-color: #c5d2cd !important; background: #ffffff !important; }
  html[data-surface="light"] .gateway label:has(input:checked) { border-color: var(--rx-embed-accent, #176b65) !important; background: #f0f9f5 !important; }
  html[data-surface="light"] .outline { color: #142b30 !important; border-color: #9cb4ae !important; background: #ffffff !important; }
  html[data-surface="light"] .eyebrow, html[data-surface="light"] .result, html[data-surface="light"] .pro-price, html[data-surface="light"] .feature-rate, html[data-surface="light"] .feature-status { color: var(--rx-embed-accent, #176b65) !important; }
  html[data-surface="light"] button:not(.outline), html[data-surface="light"] .btn:not(.outline) { background: var(--rx-embed-accent, #176b65) !important; color: #ffffff !important; }
  html[data-surface="light"] .hero h1 span { color: var(--rx-embed-accent, #176b65) !important; }
  html[data-surface="dark"] .featured { border-color: var(--rx-embed-mint, #ff8250) !important; }
  html[data-surface="dark"] button:not(.outline), html[data-surface="dark"] .btn:not(.outline) { background: var(--rx-embed-accent, #F05A28) !important; color: #ffffff !important; }
  html[data-surface="dark"] .hero h1 span, html[data-surface="dark"] .eyebrow, html[data-surface="dark"] .result, html[data-surface="dark"] .pro-price, html[data-surface="dark"] .feature-rate, html[data-surface="dark"] .feature-status, html[data-surface="dark"] .auto-plan { color: var(--rx-embed-mint, #ff8250) !important; }
</style>`;
  out = out.includes('</head>') ? out.replace('</head>', pricingThemeCssAndScript + '</head>') : out + pricingThemeCssAndScript;
  return out;
}

export function transformFeatureAtlasHtml(html) {
  let out = baseFeatureAtlas(html);
  out = britishClean(out).replace(/'Phase [0-9]+'/g, "'Platform'");
  const wideAtlasCss = `<style id="rx-atlas-fullwidth">.shell,.catalog,.ribbon-inner,.hero-inner,.wrap,main{max-width:none!important;width:100%!important;padding-inline:clamp(16px,2.2vw,36px)!important;}</style>`;
  out = out.includes('</head>') ? out.replace('</head>', wideAtlasCss + '</head>') : out + wideAtlasCss;
  return out;
}

export function transformHowItWorksHtml(html) {
  return britishClean(baseHowItWorks(html)).replace(/Roxsel Agent · Live/g, 'Roxsel Agent · Preview');
}

export function transformOurStoryHtml(html) {
  let out = britishClean(baseOurStory(html));
  const storyPolishCss = `<style id="rx-story-v5-polish">
    /* Full-width edge-to-edge layout matching Roxsel v5 shell */
    html body .wrap { width: 100% !important; max-width: none !important; padding-inline: clamp(16px, 2.2vw, 36px) !important; }
    /* Seamless hero gradient, theme-matched accents & secondary ghost button hierarchy */
    html[data-surface="dark"] body main .hero {
      background: linear-gradient(155deg, #0c1420 0%, #101b29 58%, #0b1118 100%) !important;
      border-bottom: 1px solid #253647 !important;
    }
    html body main .hero .eyebrow,
    html body main .future .eyebrow,
    html body main .hero h1 span {
      color: var(--rx-embed-mint, #b8f2da) !important;
    }
    html:not([data-rx-native-surface]) body main .hero .btn.ghost {
      background: rgba(255, 255, 255, 0.06) !important;
      color: #eef4f8 !important;
      border: 1px solid rgba(255, 255, 255, 0.28) !important;
    }
    html:not([data-rx-native-surface]) body main .hero .btn.ghost:hover {
      background: rgba(255, 255, 255, 0.14) !important;
      border-color: var(--rx-embed-mint, #b8f2da) !important;
    }
    html[data-surface="dark"] body main .hero-art {
      background: #0f1b29 !important;
      background-image: radial-gradient(ellipse at 65% 28%, color-mix(in srgb, var(--rx-embed-accent, #176b65) 36%, #0f1b29) 0%, #0f1b29 56%, #0b1118 100%) !important;
      border: 1px solid #253647 !important;
    }
    html[data-surface="dark"] body main .hero-art .ticket-end::before,
    html[data-surface="dark"] body main .hero-art .ticket-end::after {
      background: #0f1b29 !important;
    }
    /* Seamless full-width metrics strip (fixes cut-off .metric boxes) */
    html[data-surface="dark"] body main .metrics {
      background: #0f1722 !important;
      border-top: 0 !important;
      border-bottom: 1px solid #253647 !important;
    }
    html body main .metrics .metrics-grid {
      width: 100% !important;
      max-width: none !important;
      padding: 20px clamp(16px, 2.2vw, 36px) !important;
      gap: 0 !important;
      background: transparent !important;
    }
    html[data-surface="dark"] body main .metrics .metric,
    html body main .metrics .metric {
      background: transparent !important;
      border: 0 !important;
      border-left: 1px solid #dce4e8 !important;
      border-radius: 0 !important;
      box-shadow: none !important;
      padding: 6px 26px !important;
    }
    html[data-surface="dark"] body main .metrics .metric {
      border-left-color: #253647 !important;
    }
    html body main .metrics .metric:first-child,
    html[data-surface="dark"] body main .metrics .metric:first-child {
      border-left: 0 !important;
      padding-left: 0 !important;
    }
    /* Balanced section rhythm & cohesive dark cards */
    html body main .section { padding: 40px 0 !important; }
    html body main #future { padding-bottom: 44px !important; }
    html[data-surface="dark"] body main .values {
      background: #0f1722 !important;
      border-block: 1px solid #253647 !important;
    }
    html[data-surface="dark"] body main .values .value {
      background: #141f2b !important;
      border: 1px solid #253647 !important;
      border-radius: 10px !important;
    }
    html[data-surface="dark"] body main .values .value:hover {
      border-color: var(--rx-embed-accent, #176b65) !important;
    }
    html[data-surface="dark"] body main .future {
      background: #141f2b !important;
      border: 1px solid #253647 !important;
      border-radius: 12px !important;
      box-shadow: none !important;
    }
    html[data-surface="dark"] body main .future .future-item {
      background: #182534 !important;
      border: 1px solid #2a3d50 !important;
      border-radius: 8px !important;
    }
    html[data-surface="dark"] body main .future .future-item b {
      color: var(--rx-embed-mint, #b8f2da) !important;
    }
    @media (max-width: 620px) {
      html body main .metrics .metrics-grid { grid-template-columns: 1fr !important; padding: 14px clamp(16px, 2.2vw, 36px) !important; }
      html body main .metrics .metric,
      html[data-surface="dark"] body main .metrics .metric {
        border-left: 0 !important;
        border-top: 1px solid #dce4e8 !important;
        padding: 12px 0 !important;
      }
      html[data-surface="dark"] body main .metrics .metric { border-top-color: #253647 !important; }
      html body main .metrics .metric:first-child,
      html[data-surface="dark"] body main .metrics .metric:first-child {
        border-top: 0 !important;
        padding-top: 2px !important;
      }
      html body main .hero-grid { padding: 30px 0 36px !important; gap: 24px !important; }
    }
  </style>`;
  out = out.includes('</head>') ? out.replace('</head>', () => storyPolishCss + '</head>') : out + storyPolishCss;
  return out;
}

export function transformWalletV2Html(html) {
  let out = baseWalletV2(html);
  out = britishClean(out)
    .replace(/Demo only/g, 'Preview mode')
    .replace(/demo only/g, 'preview mode');

  const oldPageInit = "page:'orders',tab:'All orders'";
  const newPageInit = "page:((function(){try{var p=new URLSearchParams(location.search).get('page');return ['orders','requests','security','help'].indexOf(p)>=0?p:'orders';}catch(e){return 'orders';}})()),tab:'All orders'";
  if (out.includes(oldPageInit)) out = out.replace(oldPageInit, newPageInit);

  const oldStepNotice = "h('div',{className:'notice'},'Enter the 6-digit verification code sent to your email address.')";
  const newStepNotice = "h('div',{className:'notice'},s.step==='email'?'We\\'ll email you a 6-digit one-time code — no password needed.':'Enter the 6-digit verification code sent to your email address (sandbox: 123456).')";
  if (out.includes(oldStepNotice)) out = out.replace(oldStepNotice, newStepNotice);

  const oldNavEnd = "h('div',{className:'navgroup-lbl',style:{marginTop:8}},'ACCOUNT & SUPPORT')";
  const newNavEnd = "h('a',{className:'nav',href:'../01_public_web/priority-access.html',target:'_top'},'Priority access'),h('div',{className:'rx-nav-divider'}),h('div',{className:'navgroup-lbl'},'ACCOUNT & SUPPORT')";
  if (out.includes(oldNavEnd)) out = out.replace(oldNavEnd, newNavEnd);

  // H-1: Respect per-order currency symbol when rendering live orders merged from parent.RoxselStore
  const walletHydrateScript = `<script id="rx-wallet-store-hydrate">
  (function(){
    function curSym(c){return({GBP:'£',EUR:'€',USD:'$',AUD:'A$',LKR:'LKR ',INR:'₹'})[c]||'£';}
    function mapParentOrders(email){
      try{
        var ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;
        if(!ps||!ps.findOrdersByEmail||!email)return[];
        var rows=ps.findOrdersByEmail(email)||[];
        return rows.map(function(o){
          var cur=o.currency||'GBP';
          var tot=Number(o.total!=null?o.total:(o.totalNum||0));
          var tix=(o.tickets||[]).map(function(t,idx){
            return{
              id:t.ticketNumber||('T-'+(idx+1)),
              type:t.category||'Standard',
              seat:t.label||'General admission',
              paid:Math.round((tot/Math.max(1,(o.tickets||[]).length))*100),
              face:Math.round((tot/Math.max(1,(o.tickets||[]).length))*100),
              status:o.status==='Refunded'?'Refunded':(o.status==='Awaiting Bank Transfer'?'Awaiting payment':'Valid')
            };
          });
          return{
            id:o.id,
            name:o.eventName||'Roxsel Event',
            organiser:(ps.getBoxOffice&&ps.getBoxOffice().name)||'Roxsel Organiser',
            date:o.iso?new Intl.DateTimeFormat('en-GB',{timeZone:o.venueTz||'Europe/London',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(o.iso)):'Upcoming',
            venue:o.venue||'Venue TBC',
            poster:String(o.eventName||'ROXSEL\\nEVENT').toUpperCase().slice(0,18),
            color:'green',
            currency:cur,
            currencySymbol:curSym(cur),
            phase:'Upcoming',
            status:o.status||'Confirmed',
            totalFormatted:o.totalText||(curSym(cur)+tot.toFixed(cur==='LKR'||cur==='INR'?0:2)),
            tickets:tix,
            policy:{refund:o.status!=='Refunded',exchange:false,cancel:false,transfer:o.status==='Confirmed',deadline:'Contact organiser for policy'}
          };
        });
      }catch(e){return[];}
    }
    function mergeIntoWallet(){
      var inst=window.__rxWalletInstance;
      if(!inst||!inst.state||inst.state.step!=='app')return;
      var real=mapParentOrders(inst.state.email);
      if(!real.length)return;
      var ids={};real.forEach(function(r){ids[r.id]=1;});
      var existing=(inst.state.orders||[]).filter(function(o){return !ids[o.id];});
      var next=real.concat(existing);
      if(next.length!==(inst.state.orders||[]).length||(real[0]&&existing[0]&&inst.state.orders[0].id!==real[0].id)){
        inst.set({orders:next});
      }
    }
    window.addEventListener('load',function(){setTimeout(mergeIntoWallet,120);});
    window.addEventListener('message',function(ev){if(ev&&ev.data&&ev.data.type==='rx-auth-sync'){setTimeout(mergeIntoWallet,80);}});
  })();
  </script>`;

  const fullWidthWalletCss = `<style id="rx-wallet-fullwidth">
    .walletlogged{max-width:none!important;width:100%!important;padding:20px clamp(16px,2.2vw,36px) 48px!important;grid-template-columns:256px minmax(0,1fr)!important;gap:22px!important;}
    .walletlogged .shell{max-width:none!important;width:100%!important;box-sizing:border-box!important;background:transparent!important;border:0!important;border-radius:0!important;padding:0!important;box-shadow:none!important;}
    /* Flatten nested panels (eliminates box-inside-box framing in Security & profile) */
    .walletlogged .shell .panel .panel,
    .walletlogged .shell section.panel > .notice{border-width:0!important;border-radius:8px!important;box-shadow:none!important;padding-left:0!important;padding-right:0!important;background:transparent!important;}
    .walletlogged .shell section.panel > .notice{padding:10px 14px!important;border-left:3px solid #176b65!important;background:rgba(23,107,101,0.08)!important;}
    html[data-surface="dark"] .walletlogged .shell section.panel > .notice{background:#0f1924!important;border-left:3px solid var(--rx-embed-mint,#74d0bf)!important;color:#cbd8e3!important;}
    .walletnav.rx-vertical-side{border-radius:9px!important;}
    html[data-theme]:not([data-theme="petrol"]) .walletnav.rx-vertical-side{border-color:rgba(255,255,255,0.14)!important;}
    html[data-theme]:not([data-theme="petrol"]) .walletnav.rx-vertical-side .nav.active{background:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html[data-theme]:not([data-theme="petrol"]) .walletnav.rx-vertical-side .navgroup-lbl{color:rgba(255,255,255,0.66)!important;}
    .walletintro{margin-bottom:18px!important;flex-wrap:wrap!important;}
    .walletintro h1{font-size:28px!important;font-weight:800!important;letter-spacing:-0.03em!important;line-height:1.15!important;margin:4px 0 0!important;}
    .walletintro p{font-size:13.5px!important;margin:4px 0 0!important;}
    .walletmetrics>div{padding:0 22px!important;min-width:112px!important;}
    .walletmetrics strong{font-size:26px!important;font-weight:800!important;line-height:1.15!important;letter-spacing:-0.03em!important;}
    .walletnav.rx-vertical-side a.nav{display:block!important;text-decoration:none!important;box-sizing:border-box!important;}
    .walletnav.rx-vertical-side .nav{line-height:1.35!important;font-family:inherit!important;}
    .walletnav.rx-vertical-side .rx-nav-divider{border-top:1px solid rgba(255,255,255,0.14)!important;margin:8px 10px!important;}
    .walletnav.rx-vertical-side .navidentity{padding:10px 10px 2px!important;}
    .login{margin:34px auto 40px!important;border-radius:14px!important;max-width:960px!important;}
    .login .panel{padding:36px 34px!important;background:#ffffff!important;}
    .login .loginfeatures{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:22px 0 0!important;}
    .login .loginfeatures div{background:transparent!important;border:0!important;border-bottom:1px solid rgba(255,255,255,0.14)!important;border-radius:0!important;padding:11px 0!important;color:#dce8ec!important;}
    .login .loginfeatures div:last-child{border-bottom:0!important;}
    html[data-surface="dark"] .login{background:#141f2b!important;border:1px solid #253647!important;box-shadow:0 18px 42px rgba(0,0,0,0.35)!important;}
    html[data-surface="dark"] .login .panel{background:#141f2b!important;border:0!important;color:#eef4f8!important;}
    html[data-surface="dark"] .login>div:first-child{background:linear-gradient(155deg,#0d2534 0%,#123144 100%)!important;border:0!important;}
    html[data-surface="dark"] .login .loginfeatures,
    html[data-surface="dark"] .login .loginfeatures div{background:transparent!important;border-left:0!important;border-right:0!important;border-top:0!important;color:#dce8ec!important;}
    html[data-surface="dark"] .login .loginfeatures div{border-bottom:1px solid rgba(184,242,218,0.16)!important;}
    html[data-surface="dark"] .login .loginfeatures div:last-child{border-bottom:0!important;}
    html[data-surface="dark"] .login .notice{background:#0f1924!important;border-color:#26394c!important;color:#b8cbd7!important;}
    html[data-surface="dark"] .walletlogged .shell{background:transparent!important;border:0!important;color:#eef4f8!important;box-shadow:none!important;padding:0!important;}
    html[data-surface="dark"] .walletnav.rx-vertical-side .rx-nav-divider,
    html[data-surface="dark"] .walletnav.rx-vertical-side .navidentity{border-top-color:#253647!important;}
    html[data-surface="dark"] button.danger{background:#2d1419!important;border-color:#632530!important;color:#fca5a5!important;}
    html[data-surface="dark"] button.danger:hover:not(:disabled){background:#3f1c23!important;border-color:#f87171!important;}
    html[data-surface="dark"] button.primary:hover:not(:disabled){filter:brightness(1.1)!important;}
    html[data-surface="dark"] button:not(.primary):not(.danger):not(.nav):not(.subnav-item):not(.wallet-card-action):not(.link):hover:not(:disabled){background:#223447!important;border-color:var(--rx-embed-mint,#74d0bf)!important;}
    @media(min-width:1480px){.walletlogged .walletgrid{grid-template-columns:repeat(3,minmax(0,1fr))!important;}}
    @media(max-width:860px){.walletlogged{grid-template-columns:1fr!important;padding:14px!important;gap:14px!important;}.login{grid-template-columns:1fr!important;}}
    @media(max-width:640px){.walletlogged .shell{padding:0!important;}.walletlogged .wallettoolbar .filter{grid-template-columns:1fr!important;}.walletmetrics{width:100%!important;flex-wrap:wrap!important;}.walletmetrics>div{flex:1 1 30%!important;min-width:0!important;padding:8px 10px!important;border-right:0!important;}.login{margin:16px auto!important;}.login .panel{padding:24px 20px!important;}}
  </style>`;
  out = out.includes('</head>') ? out.replace('</head>', () => fullWidthWalletCss + '</head>') : out + fullWidthWalletCss;
  out = out.includes('</body>') ? out.replace('</body>', () => walletHydrateScript + '</body>') : out + walletHydrateScript;
  return out;
}

export function transformPrepaidPaygV2Html(html) {
  let out = britishClean(html);
  // Seamless Roxsel Studio branding & navigation when opened full-screen or embedded
  out = out.replace(
    /<small>SIGNATURE EDITION · V2\.0<\/small>/g,
    '<small>PREPAID &amp; PAYG BILLING</small>'
  );
  out = out.replace(
    /<span class="tag">INTERACTIVE DEMO · NO LIVE PAYMENTS<\/span>/g,
    '<a href="../02_organiser_studio/settings-fees-billing.html" style="color:#eef4f8;text-decoration:none;border:1px solid rgba(255,255,255,0.28);padding:6px 12px;border-radius:6px;font-size:12px;font-weight:650;">&larr; Back to Settings</a>'
  );
  out = out.replace(
    `'Your organiser account · UK / GBP'`,
    "`${esc(o().name)} · ${esc(o().country || 'GB')} (platform billing in GBP)`"
  );
  out = out.replace(
    `<footer>Roxsel Signature V2 · Demo day \${day+1} · Organiser \${esc(o().id)} · Simulated data, no live payments. Role switch is for demonstration only.</footer>`,
    `<footer>Prepaid credits &amp; PAYG billing synced with your Roxsel Studio workspace · Billing day \${day+1}</footer>`
  );
  out = out.replace(
    '<div class="demo">Prototype data only. Simulated purchase, ticket issuance and refund actions are reversible by resetting the demo.<button onclick="resetDemo()">Reset demonstration</button></div>',
    '<div class="demo">Synced with your active Roxsel Studio box office and events.<button onclick="resetPrepaidWallet()">Reset wallet preview</button></div>'
  );

  const mobileAndThemeCss = `<script id="rx-pp-embed-flag">(function(){try{if(new URLSearchParams(location.search).get('embed')==='1')document.documentElement.classList.add('rx-pp-embed');}catch(e){}})();</script>
  <style id="rx-pp-fixes">
    /* Match all 9 Roxsel Studio themes seamlessly (eliminates hardcoded petrol/teal clash) */
    :root { --jade: var(--rx-embed-accent, #176b65); --accent: var(--rx-embed-accent, #176b65); }
    header { background: var(--rx-embed-dark, #082f35) !important; border-bottom: 1px solid rgba(255,255,255,0.14) !important; }
    header .mark { background: var(--rx-embed-accent, #176b65) !important; color: #ffffff !important; }
    header .brand b { color: var(--rx-embed-mint, #b8f2da) !important; }
    aside { background: var(--rx-embed-dark, #082f35) !important; border-right: 1px solid rgba(255,255,255,0.12) !important; }
    html[data-surface="dark"] aside { background: #141f2b !important; border-right-color: #253647 !important; }
    nav button.active,
    html[data-surface="dark"] aside nav button.active {
      background: var(--rx-embed-accent, #176b65) !important;
      color: #ffffff !important;
      border-left: 3px solid var(--rx-embed-mint, #b8f2da) !important;
    }
    .btn:not(.alt):not(.danger) {
      background: var(--rx-embed-accent, #176b65) !important;
      border-color: var(--rx-embed-accent, #176b65) !important;
      color: #ffffff !important;
    }
    .bar span { background: var(--rx-embed-accent, #176b65) !important; }
    .total { color: var(--rx-embed-accent, #176b65) !important; }
    html[data-surface="dark"] .total { color: var(--rx-embed-mint, #b8f2da) !important; }
    /* Cohesive theme-matched KPI highlight card (replaces hardcoded dark teal block) */
    .stat.em {
      background: #ffffff !important;
      color: var(--ink, #142b30) !important;
      border: 1px solid var(--rx-embed-accent, #176b65) !important;
      border-top: 3px solid var(--rx-embed-accent, #176b65) !important;
    }
    .stat.em .label { color: var(--muted, #536568) !important; }
    .stat.em strong { color: var(--rx-embed-accent, #176b65) !important; }
    html:not([data-rx-native-surface])[data-surface="dark"] .stat.em {
      background: #141f2b !important;
      color: #eef4f8 !important;
      border: 1px solid #253647 !important;
      border-top: 3px solid var(--rx-embed-accent, #176b65) !important;
    }
    html:not([data-rx-native-surface])[data-surface="dark"] .stat.em .label { color: #9db0bd !important; }
    html:not([data-rx-native-surface])[data-surface="dark"] .stat.em strong { color: var(--rx-embed-mint, #b8f2da) !important; }
    html:not([data-rx-native-surface])[data-surface="dark"] .panel.hero {
      background: #141f2b !important;
      border: 1px solid #253647 !important;
      border-left: 3px solid var(--rx-embed-accent, #176b65) !important;
    }
    .panel.hero h1 { color: var(--rx-embed-mint, #b8f2da) !important; }
    /* Embedded inside Settings -> Fees & Tax: turn vertical aside into horizontal sub-tabs (eliminates double sidebar) */
    html.rx-pp-embed body .shell { display: block !important; min-height: 0 !important; }
    html.rx-pp-embed body .shell aside {
      width: 100% !important;
      padding: 0 0 12px 0 !important;
      margin: 0 0 18px 0 !important;
      background: transparent !important;
      border: 0 !important;
      border-bottom: 1px solid #dce4df !important;
      border-radius: 0 !important;
    }
    html.rx-pp-embed[data-surface="dark"] body .shell aside {
      background: transparent !important;
      border-right: 0 !important;
      border-bottom-color: #253647 !important;
    }
    html.rx-pp-embed body .shell aside .section,
    html.rx-pp-embed body .shell aside .demo { display: none !important; }
    html.rx-pp-embed body .shell aside #nav {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 6px !important;
    }
    html.rx-pp-embed body .shell aside #nav button {
      width: auto !important;
      margin: 0 !important;
      padding: 8px 13px !important;
      border-radius: 7px !important;
      border: 1px solid #dce4df !important;
      font-size: 12.5px !important;
      font-weight: 600 !important;
      white-space: nowrap !important;
      color: var(--ink, #142b30) !important;
      background: #ffffff !important;
      box-shadow: none !important;
    }
    html.rx-pp-embed[data-surface="dark"] body .shell aside #nav button {
      color: #cbd8e3 !important;
      background: #141f2b !important;
      border-color: #253647 !important;
    }
    html.rx-pp-embed body .shell aside #nav button.active,
    html.rx-pp-embed[data-surface="dark"] body .shell aside #nav button.active {
      background: var(--rx-embed-accent, #176b65) !important;
      color: #ffffff !important;
      border-color: var(--rx-embed-accent, #176b65) !important;
      border-left: 1px solid var(--rx-embed-accent, #176b65) !important;
      box-shadow: none !important;
    }
    html.rx-pp-embed body .shell main { padding: 4px 0 12px 0 !important; max-width: none !important; }
    .scroll { overflow-x: auto !important; -webkit-overflow-scrolling: touch !important; }
    @media(max-width:860px){header{flex-wrap:wrap!important;gap:10px!important;height:auto!important;padding:12px 16px!important;}html:not(.rx-pp-embed) body .shell{display:block!important;}html:not(.rx-pp-embed) body .shell aside{width:100%!important;border-right:0!important;border-bottom:1px solid rgba(255,255,255,0.14)!important;}html:not(.rx-pp-embed) body .shell aside #nav{display:flex!important;flex-wrap:wrap!important;gap:6px!important;}html:not(.rx-pp-embed) body .shell aside #nav button{width:auto!important;margin:0!important;}.stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;}}
    @media(max-width:600px){html,body,main{max-width:100%!important;overflow-x:clip!important;}section,div,table{max-width:100%!important;}.split{grid-template-columns:1fr!important;}.split>*,.panel,.scroll{min-width:0!important;max-width:100%!important;}.titleline{flex-wrap:wrap!important;}}
    @media(max-width:480px){.stats{grid-template-columns:1fr!important;}}
  </style>`;
  out = out.includes('</head>') ? out.replace('</head>', () => mobileAndThemeCss + '</head>') : out + mobileAndThemeCss;

  // Connect live to RoxselStore (parent window when embedded, OR localStorage 'roxsel_db_v4_sig' when opened full-screen)
  const roleAndOrgHook = `<script id="rx-pp-store-sync">(function(){
    var WALLET_KEY='roxsel_prepaid_wallet_v5';
    function readLiveState(){
      try{
        var ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;
        if(ps&&ps.getState)return ps.getState();
      }catch(e){}
      try{
        var raw=localStorage.getItem('roxsel_db_v4_sig');
        if(raw)return JSON.parse(raw);
      }catch(e){}
      return null;
    }
    function persistWallet(){
      try{
        if(typeof orgs==='undefined'||!orgs[0])return;
        var w={slug:orgs[0]._rxSlug||'default',lots:orgs[0].lots,usage:orgs[0].usage,refunds:orgs[0].refunds,alerts:orgs[0].alerts,invoices:orgs[0].invoices,consent:orgs[0].consent,method:orgs[0].method,reminders:orgs[0].reminders,episode:orgs[0].episode,day:typeof day==='number'?day:0};
        localStorage.setItem(WALLET_KEY,JSON.stringify(w));
      }catch(e){}
    }
    window.resetPrepaidWallet=function(){
      try{localStorage.removeItem(WALLET_KEY);}catch(e){}
      if(typeof resetDemo==='function')resetDemo();
      hydrateFromStore();
      if(typeof render==='function')render();
    };
    function hydrateFromStore(){
      try{
        var st=readLiveState();
        if(!st||typeof orgs==='undefined'||!orgs[0])return;
        var bo=st.boxOffice||{};
        var sess=(st.sessions&&st.sessions.organiser)||{};
        var pc=st.pricingConfig||{};
        var slug=bo.slug||'default';
        orgs[0]._rxSlug=slug;
        orgs[0].name=bo.name||orgs[0].name;
        orgs[0].country=bo.country||'GB';
        orgs[0].currency=bo.currency||'GBP';
        orgs[0].email=sess.email||bo.contactEmail||orgs[0].email;
        var basePayg=(typeof pc.paygTicketFee==='number')?pc.paygTicketFee:0.45;
        var discPct=st.charityApproved?Number(pc.charityDiscountPct||30):0;
        orgs[0].rate=Math.round(basePayg*(1-discPct/100)*100);
        if(typeof pc.prepaidFrom==='number'&&typeof tiers!=='undefined'&&tiers.length){
          tiers[tiers.length-1][2]=Math.round(pc.prepaidFrom*100);
        }
        if(Array.isArray(st.events)&&st.events.length){
          var now=Date.now();
          orgs[0].events=st.events.map(function(ev,i){
            var cap=Math.max(0,Number(ev.capacity||0));
            var sld=Math.max(0,Number(ev.sold||0));
            var rem=Math.max(0,cap-sld);
            var price=ev.isFree?0:Number(ev.priceFrom||0);
            var d=14;
            if(ev.iso){
              var ms=new Date(ev.iso).getTime();
              if(!isNaN(ms))d=Math.max(0,Math.round((ms-now)/86400000));
            }
            return{
              id:ev.slug||('EV-'+i),
              name:ev.title||ev.slug||'Untitled Event',
              days:d,
              remaining:rem,
              sold:sld,
              revenue:Math.round(sld*price*100),
              active:ev.status!=='incomplete'&&ev.status!=='completed'
            };
          });
        }
        try{
          var savedRaw=localStorage.getItem(WALLET_KEY);
          if(savedRaw){
            var w=JSON.parse(savedRaw);
            if(w&&w.slug===slug){
              if(Array.isArray(w.lots))orgs[0].lots=w.lots;
              if(Array.isArray(w.usage))orgs[0].usage=w.usage;
              if(Array.isArray(w.refunds))orgs[0].refunds=w.refunds;
              if(Array.isArray(w.alerts))orgs[0].alerts=w.alerts;
              if(Array.isArray(w.invoices))orgs[0].invoices=w.invoices;
              if(typeof w.consent==='boolean')orgs[0].consent=w.consent;
              if(w.method)orgs[0].method=w.method;
              if(typeof w.reminders==='number')orgs[0].reminders=w.reminders;
              if(typeof w.episode==='boolean')orgs[0].episode=w.episode;
              if(typeof w.day==='number'&&typeof day!=='undefined')day=w.day;
            }
          }
        }catch(e){}
        if(typeof shortage==='function'&&typeof qty!=='undefined')qty=Math.max(1,shortage());
      }catch(e){}
    }
    try{
      var q=new URLSearchParams(location.search);
      var r=q.get('role');
      hydrateFromStore();
      ['buy','issue','completeEvent','setup','withdraw','invoice','collect','requestRefund','finish','daily','nextDay'].forEach(function(fn){
        if(typeof window[fn]==='function'){
          var orig=window[fn];
          window[fn]=function(){var res=orig.apply(this,arguments);persistWallet();return res;};
        }
      });
      if(r==='organiser'){
        var idx=pages.findIndex(function(p){return p[0]==='admin';});
        if(idx>=0)pages.splice(idx,1);
        render();
      }else if(r==='admin'){
        page='admin';
        render();
      }else{
        render();
      }
      window.addEventListener('storage',function(ev){
        if(!ev||!ev.key||ev.key==='roxsel_db_v4_sig'||ev.key===WALLET_KEY){
          hydrateFromStore();
          if(typeof render==='function')render();
        }
      });
    }catch(e){}
  })();</script>`;
  out = out.includes('</body>') ? out.replace('</body>', () => roleAndOrgHook + '</body>') : out + roleAndOrgHook;
  return out;
}

export function transformTicketConfigV6Html(html) {
  let out = britishClean(html);
  out = out.replace(
    '<small>ABC EVENTS · LONDON</small>',
    '<small>${esc((window._rxOrgName||\'ROXSEL BOX OFFICE\').toUpperCase())}</small>'
  );
  // H-1 fix: prevent infoScreen() crash when event lacks an 'adult' ticket ID
  out = out.replace(
    /state\.tickets\.find\(t=>t\.id==='adult'\)/g,
    "(state.tickets.find(t=>t.id==='adult')||state.tickets[0]||{id:'std',name:'Standard admission',price:0})"
  );
  out = out.replace(/<div class="org">[\s\S]*?<\/div>/, '');
  out = out.replace(/<div class="sidefoot">[\s\S]*?<\/div>/, '');

  const settingsParityCss = `<style id="rx-tc-settings-parity">
    html,body{background:transparent!important;max-width:100%!important;overflow-x:clip!important;}
    #content .tablewrap{width:100%!important;max-width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;}
    @media(max-width:640px){#content .filters>*{max-width:100%!important;flex:1 1 160px!important;}.eventbar{padding:14px!important;}#content section.panel{padding:16px 14px!important;}}
    .org,.sidefoot{display:none!important;}
    .app{display:grid!important;grid-template-columns:248px minmax(0,1fr)!important;gap:22px!important;align-items:start!important;min-height:0!important;background:transparent!important;}
    @media(min-width:1520px){.app{grid-template-columns:268px minmax(0,1fr)!important;gap:26px!important;}}
    @media(max-width:920px){.app{grid-template-columns:1fr!important;gap:14px!important;}}
    aside.side{position:static!important;height:auto!important;overflow:visible!important;background:var(--rx-embed-dark,#082f35)!important;color:#d6e4e0!important;border:1px solid rgba(255,255,255,0.14)!important;border-radius:9px!important;padding:14px 10px!important;}
    html[data-theme="petrol"] aside.side,html:not([data-theme]) aside.side{border-color:#285b5e!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] aside.side{background:#141f2b!important;border:1px solid #253647!important;border-right:1px solid #253647!important;}
    .sectionlabel{font-size:10px!important;font-weight:700!important;text-transform:uppercase!important;letter-spacing:1.2px!important;color:rgba(255,255,255,0.66)!important;padding:2px 10px 6px!important;margin:0!important;}
    html[data-theme="petrol"] .sectionlabel,html:not([data-theme]) .sectionlabel{color:#9fc2bc!important;}
    #nav{display:flex!important;flex-direction:column!important;gap:3px!important;}
    html aside.side #nav button.navitem{display:flex!important;align-items:center!important;gap:8px!important;width:100%!important;padding:8px 11px!important;border-radius:5px!important;font-size:13px!important;font-weight:500!important;line-height:1.35!important;color:#d6e4e0!important;background:transparent!important;border:0!important;margin:0!important;box-shadow:none!important;}
    html aside.side #nav button.navitem .num{font-size:10px!important;font-weight:700!important;min-width:22px!important;color:inherit!important;opacity:0.68!important;}
    html:not([data-rx-native-surface]) aside.side #nav button.navitem:hover{background:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface]) aside.side #nav button.navitem.active{background:var(--rx-embed-mint,#b8f2da)!important;color:#082f35!important;font-weight:700!important;box-shadow:none!important;}
    html:not([data-rx-native-surface])[data-theme]:not([data-theme="petrol"]) aside.side #nav button.navitem.active{background:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface]) aside.side #nav button.navitem.active .num{opacity:0.9!important;}
    .main{min-width:0!important;background:transparent!important;}
    .eventbar{background:#ffffff!important;border:1px solid #dce4df!important;border-radius:9px!important;padding:18px 22px!important;margin-bottom:16px!important;flex-wrap:wrap!important;}
    .eventbar .actions{display:flex!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;}
    .eventbar .actions select,.eventbar .actions button,.eventbar .actions button.small{height:36px!important;min-height:36px!important;padding:0 13px!important;font-size:12.5px!important;border-radius:6px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;white-space:nowrap!important;}
    .content{max-width:none!important;margin:0!important;padding:0!important;background:transparent!important;}
    #content section.panel{background:#ffffff!important;border:1px solid #dce4df!important;border-radius:9px!important;padding:22px 24px!important;box-shadow:none!important;margin-bottom:16px!important;}
    #content .paneltop{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin-bottom:14px!important;}
    #content .filters{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important;margin-bottom:14px!important;}
    #content .filters>label{display:inline-flex!important;align-items:center!important;gap:8px!important;width:auto!important;max-width:none!important;white-space:nowrap!important;font-size:13px!important;cursor:pointer!important;}
    #content .filters input[type="checkbox"],#content .filters input[type="radio"],#content input[type="checkbox"],#content input[type="radio"]{width:16px!important;height:16px!important;min-width:16px!important;padding:0!important;margin:0!important;flex:0 0 auto!important;accent-color:var(--rx-embed-accent,#176b65)!important;cursor:pointer!important;}
    #content label.switch{display:inline-flex!important;align-items:center!important;gap:9px!important;width:auto!important;white-space:nowrap!important;cursor:pointer!important;}
    #content label.switch input[type="checkbox"]{appearance:none!important;-webkit-appearance:none!important;width:36px!important;height:20px!important;min-width:36px!important;border:0!important;border-radius:999px!important;padding:0!important;margin:0!important;flex:0 0 36px!important;position:relative!important;background:#c6cfd9!important;box-sizing:border-box!important;cursor:pointer!important;transition:background-color 150ms ease!important;}
    #content label.switch input[type="checkbox"]:checked{background:var(--rx-embed-accent,#176b65)!important;}
    #content label.switch input[type="checkbox"]::after{content:''!important;position:absolute!important;width:14px!important;height:14px!important;left:3px!important;top:3px!important;border-radius:50%!important;background:#ffffff!important;box-shadow:0 1px 2px rgba(0,0,0,0.22)!important;transform:translateX(0)!important;transition:transform 150ms ease!important;}
    #content label.switch input[type="checkbox"]:checked::after{transform:translateX(16px)!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content label.switch input[type="checkbox"]{background:#334155!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content label.switch input[type="checkbox"]:checked{background:var(--rx-embed-accent,#176b65)!important;}
    .metric{border-color:#dce4df!important;border-radius:9px!important;box-shadow:none!important;}
    .headline{margin-bottom:16px!important;}
    .headline h1{font-size:22px!important;letter-spacing:-0.03em!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] .eventbar{background:#141f2b!important;border-color:#253647!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content section.panel{background:#141f2b!important;border:1px solid #253647!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .paneltop{background:transparent!important;border:0!important;box-shadow:none!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap{background:transparent!important;border:1px solid #253647!important;border-radius:8px!important;overflow-x:auto!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel table,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel thead,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel tbody,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel tr{background:transparent!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel th{background:#182534!important;color:#c7d6e2!important;border-color:#253647!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel td{background:transparent!important;border-color:#233344!important;color:#dbe7ef!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .hint{background:#141f2b!important;border:1px solid #253647!important;border-left:3px solid var(--rx-embed-accent,#176b65)!important;color:#dbe7ef!important;border-radius:8px!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .metric,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .module,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .optioncard,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .option-dropdown,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .selection-card,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .area-card{background:#182534!important;border-color:#253647!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] .eventbar .actions button,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content table button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .actions button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .module button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .optioncard button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content button.small:not(.primary):not(.danger){background:#182534!important;border:1px solid #31465c!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] .eventbar .actions button:hover:not(:disabled),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel button:not(.primary):not(.danger):hover:not(:disabled),
    html:not([data-rx-native-surface])[data-surface="dark"] #content table button:not(.primary):not(.danger):hover:not(:disabled),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .actions button:not(.primary):not(.danger):hover:not(:disabled),
    html:not([data-rx-native-surface])[data-surface="dark"] #content button.small:not(.primary):not(.danger):hover:not(:disabled){background:#223447!important;border-color:var(--rx-embed-mint,#74d0bf)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] button:disabled{opacity:0.45!important;cursor:not-allowed!important;background:#182534!important;border-color:#2c3f54!important;color:#9db0bd!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] button.primary{background:var(--rx-embed-accent,#176b65)!important;border-color:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] button.danger{background:#2d1419!important;border-color:#632530!important;color:#fca5a5!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] button.danger:hover:not(:disabled){background:#3f1c23!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] select,
    html:not([data-rx-native-surface])[data-surface="dark"] input:not([type="checkbox"]):not([type="radio"]),
    html:not([data-rx-native-surface])[data-surface="dark"] textarea{background:#0d151e!important;border:1px solid #2a3d50!important;color:#eef4f8!important;}
  </style>`;
  out = out.includes('</head>') ? out.replace('</head>', settingsParityCss + '</head>') : out + settingsParityCss;

  const syncAnchor = 'let initial=location.hash.slice(1);if(nav.some(n=>n[0]===initial))page=initial;render();';
  const syncCode = `function rxInitials(name){return String(name||'RX').trim().split(/\\s+/).map(w=>w[0]||'').join('').toUpperCase().slice(0,2)||'RX';}
function rxSyncOrgAndEvents(){try{var ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;if(!ps)return;var bo=ps.getBoxOffice&&ps.getBoxOffice();var orgName=(bo&&bo.name)||'Roxsel Box Office';window._rxOrgName=orgName;var av=document.querySelector('.profile .avatar');if(av)av.textContent=rxInitials(orgName);var evs=(ps.getEvents&&ps.getEvents())||[];var added=false;evs.forEach(function(ev){var slug=ev.slug;if(!slug)return;var existing=eventStore.events.find(function(x){return x.roxselSlug===slug;});if(!existing){var cap=Number(ev.capacity||200),sold=Number(ev.sold||0),price=ev.isFree?0:Number(ev.priceFrom||0);var eData=emptyEvent();eData.areas=[{id:'ga-main',name:'General admission',kind:'ga',capacity:cap,seatStatus:{}}];eData.tickets=[{id:'std',name:ev.isFree?'Free admission':'Standard admission',price:price,area:'ga-main',unit:'person',limit:null,qty:cap,sold:sold,status:'Active',desc:ev.venue||'Synced from Organiser Studio.'}];eData.templates=structuredClone(builtInTemplates);eData.templateAssignments={};var metaTxt=(ev.venue||'Venue TBC')+(ev.vtz?' · '+ev.vtz:'');eventStore.events.unshift({id:'rx-'+slug,roxselSlug:slug,name:ev.title||slug,meta:metaTxt,statusLabel:ev.status==='incomplete'?'Incomplete':'Published',sample:false,data:eData});added=true;}else{existing.name=ev.title||existing.name;existing.statusLabel=ev.status==='incomplete'?'Incomplete':'Published';}});var wantSlug=new URLSearchParams(location.search).get('event');var pick=wantSlug?eventStore.events.find(function(x){return x.roxselSlug===wantSlug||x.id===wantSlug;}):null;if(!pick&&evs.length&&added){pick=eventStore.events.find(function(x){return x.roxselSlug===evs[0].slug;});}if(pick&&pick.id!==currentEvent.id){currentEvent=pick;state=pick.data;sample=pick.sample?sampleSeed:[];initTemplates();initAdmission();initUsage();ensurePreviewTicket();save();}}catch(e){}}
rxSyncOrgAndEvents();
if(typeof save==='function'){var _origTcSave=save;save=function(){_origTcSave();try{var plat=window.parent&&window.parent!==window&&window.parent.RoxselPlatform;if(plat&&plat.updateEventDetails&&currentEvent&&currentEvent.roxselSlug&&state&&Array.isArray(state.tickets)&&state.tickets.length){var active=state.tickets.filter(function(t){return t.status!=='Archived';});var minP=active.length?Math.min.apply(null,active.map(function(t){return Number(t.price||0);})):0;var totCap=active.reduce(function(s,t){return s+Number(t.qty||0);},0);plat.updateEventDetails(currentEvent.roxselSlug,{title:currentEvent.name,priceFrom:minP,capacity:totCap>0?totCap:undefined});}}catch(e){}};}
let _origRenderEvHdr=renderEventHeader;
renderEventHeader=function(){_origRenderEvHdr();var badge=document.querySelector('.eventbar h2 .pill');if(badge){var stLbl=currentEvent.statusLabel||'Draft';badge.textContent=stLbl;badge.className='pill '+(stLbl==='Published'?'green':'gold');}};
${syncAnchor}`;
  if (out.includes(syncAnchor)) out = out.replace(syncAnchor, syncCode);
  return out;
}

export function transformPromotionsV7Html(html) {
  let out = britishClean(html);
  // Strip redundant .org box, V1 sidefoot, V2 footnote & Version 1 subtitles
  out = out.replace(/<div class="org">[\s\S]*?<\/div>/g, '');
  out = out.replace(/<div class="sidefoot">[\s\S]*?<\/div>/g, '');
  out = out.replace(/ROXSEL\s*·\s*PROMOTIONS\s*V\d+/gi, '');
  out = out.replace(/Local demonstration only/gi, '');
  out = out.replace('<small>Version ${p.version||1}</small>', '');
  out = out.replace(`<span class="pill green">Demo workspace</span>`, `<span class="pill green">Active workspace</span>`);
  out = out.replace(
    '<p>Event-level configurations · GBP · Europe/London</p>',
    "<p>Event-level configurations · ${esc(e.currency||'GBP')} · ${esc(e.tz||'Europe/London')}</p>"
  );
  // H-1 fix: sync active percentage promo codes into parent.RoxselStore directly inside save() (avoids TDZ & const reassignment crash)
  out = out.replace(
    "save=()=>{try{localStorage.setItem('roxsel-promotions-v2-fees',JSON.stringify(store))}catch{}}",
    "save=()=>{try{localStorage.setItem('roxsel-promotions-v2-fees',JSON.stringify(store))}catch{}try{var _ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;if(_ps&&_ps.addPromo){var _ev=event();(_ev&&_ev.promos||[]).forEach(function(p){if(p&&p.status==='Active'&&p.type==='percentage'&&Array.isArray(p.codes)&&p.codes.length){p.codes.forEach(function(cd){if(cd)_ps.addPromo(String(cd).toUpperCase(),(Number(p.value||10)+'% Off · '+(p.name||cd)),Number(p.maxUses||p.perCode||500));});}});}}catch(e){}}"
  );
  out = out.replace(`+'<div class="footnote">Roxsel Tickets · Promotions prototype V2 · Fee promotions · Local data only · No live payment or inventory integration</div>'`, '');
  out = out.replace(
    `if(act==='ticket-ref'){dialog('Ticket configuration reference','<p>This standalone prototype uses a sample catalogue modelled on Version 6. Open your existing ticket configuration HTML separately.</p>','OK',()=>{});return}`,
    `if(act==='ticket-ref'){try{if(window.parent&&window.parent!==window){var sl=event().roxselSlug;window.parent.location.href='./event-create.html'+(sl?'?edit='+encodeURIComponent(sl):'');return;}}catch(err){}window.location.href='../02_organiser_studio/event-create.html';return}`
  );
  out = out.replace(/<span class="num">↗<\/span>Ticket configuration</g, '<span class="num">↗</span>Event &amp; Tickets<');
  const parityCss = `<script id="rx-promo-embed-boot">(function(){try{if(new URLSearchParams(location.search).get('embed')==='1')document.documentElement.classList.add('rx-pv7-embed');}catch(e){}})();</script>
  <style id="rx-promo-settings-parity">
    html,body{background:transparent!important;max-width:100%!important;overflow-x:clip!important;}
    #content .tablewrap{width:100%!important;max-width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;}
    @media(max-width:640px){#content .filters>*{max-width:100%!important;flex:1 1 160px!important;}.eventbar{padding:14px!important;}#content section.panel{padding:16px 14px!important;}}
    .org,.sidefoot,.footnote,.side .foot,.demo-note{display:none!important;}
    .app{display:grid!important;grid-template-columns:248px minmax(0,1fr)!important;gap:22px!important;align-items:start!important;min-height:0!important;background:transparent!important;}
    html.rx-pv7-embed .app{display:block!important;}
    html.rx-pv7-embed aside.side{width:100%!important;margin-bottom:16px!important;padding:10px 12px!important;background:transparent!important;border:0!important;border-bottom:1px solid #dce4df!important;border-radius:0!important;}
    html.rx-pv7-embed[data-surface="dark"] aside.side{background:transparent!important;border-right:0!important;border-bottom-color:#253647!important;}
    html.rx-pv7-embed .sectionlabel{display:none!important;}
    html.rx-pv7-embed #sidebar{display:flex!important;flex-wrap:wrap!important;gap:6px!important;}
    html.rx-pv7-embed #sidebar button.navitem{width:auto!important;margin:0!important;padding:7px 12px!important;border-radius:7px!important;border:1px solid #dce4df!important;color:var(--ink,#142b30)!important;background:#ffffff!important;white-space:nowrap!important;}
    html.rx-pv7-embed[data-surface="dark"] #sidebar button.navitem{color:#cbd8e3!important;background:#141f2b!important;border-color:#253647!important;}
    html.rx-pv7-embed #sidebar button.navitem.active,
    html.rx-pv7-embed[data-surface="dark"] #sidebar button.navitem.active{background:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;border-color:var(--rx-embed-accent,#176b65)!important;}
    html.rx-pv7-embed .stats{display:none!important;}
    .app>*{min-width:0!important;}
    @media(min-width:1520px){.app{grid-template-columns:268px minmax(0,1fr)!important;gap:26px!important;}}
    @media(max-width:920px){.app{grid-template-columns:1fr!important;gap:14px!important;}}
    aside.side{position:static!important;height:auto!important;overflow:visible!important;background:var(--rx-embed-dark,#082f35)!important;color:#d6e4e0!important;border:1px solid rgba(255,255,255,0.14)!important;border-radius:9px!important;padding:14px 10px!important;}
    html[data-theme="petrol"] aside.side,html:not([data-theme]) aside.side{border-color:#285b5e!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] aside.side{background:#141f2b!important;border:1px solid #253647!important;border-right:1px solid #253647!important;}
    .sectionlabel{font-size:10px!important;font-weight:700!important;text-transform:uppercase!important;letter-spacing:1.2px!important;color:rgba(255,255,255,0.66)!important;padding:8px 10px 4px!important;margin:6px 0 0!important;}
    html[data-theme="petrol"] .sectionlabel,html:not([data-theme]) .sectionlabel{color:#9fc2bc!important;}
    #sidebar button.navitem{display:flex!important;align-items:center!important;gap:8px!important;width:100%!important;padding:8px 11px!important;border-radius:5px!important;font-size:13px!important;font-weight:500!important;line-height:1.35!important;color:#d6e4e0!important;background:transparent!important;border:0!important;margin:1px 0!important;box-shadow:none!important;}
    #sidebar button.navitem .num{font-size:10px!important;font-weight:700!important;min-width:22px!important;color:inherit!important;opacity:0.68!important;}
    html:not([data-rx-native-surface]) #sidebar button.navitem:hover{background:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface]) #sidebar button.navitem.active{background:var(--rx-embed-mint,#b8f2da)!important;color:#082f35!important;font-weight:700!important;box-shadow:none!important;}
    html:not([data-rx-native-surface])[data-theme]:not([data-theme="petrol"]) #sidebar button.navitem.active{background:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    #sidebar button.navitem.active .num{opacity:0.9!important;}
    .main{min-width:0!important;max-width:100%!important;background:transparent!important;overflow:hidden!important;}
    .eventbar{background:#ffffff!important;border:1px solid #dce4df!important;border-radius:9px!important;padding:18px 22px!important;margin-bottom:16px!important;flex-wrap:wrap!important;}
    .eventbar .actions{display:flex!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important;}
    .eventbar .actions select,.eventbar .actions button,.eventbar .actions button.small{height:36px!important;min-height:36px!important;padding:0 13px!important;font-size:12.5px!important;border-radius:6px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;line-height:1!important;white-space:nowrap!important;}
    .content{max-width:none!important;min-width:0!important;margin:0!important;padding:0!important;background:transparent!important;}
    .wide{max-width:none!important;}
    #content section.panel{background:#ffffff!important;border:1px solid #dce4df!important;border-radius:9px!important;padding:22px 24px!important;box-shadow:none!important;margin-bottom:16px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;}
    #content .paneltop{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin-bottom:14px!important;}
    #content .filters{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important;margin-bottom:14px!important;}
    #content .filters>*{max-width:260px!important;}
    #content .filters>label{display:inline-flex!important;align-items:center!important;gap:8px!important;width:auto!important;max-width:none!important;white-space:nowrap!important;}
    #content input[type="checkbox"],#content input[type="radio"]{width:16px!important;height:16px!important;min-width:16px!important;padding:0!important;margin:0!important;flex:0 0 auto!important;accent-color:var(--rx-embed-accent,#176b65)!important;}
    #content label.switch{display:inline-flex!important;align-items:center!important;gap:9px!important;width:auto!important;white-space:nowrap!important;cursor:pointer!important;}
    #content label.switch input[type="checkbox"]{appearance:none!important;-webkit-appearance:none!important;width:36px!important;height:20px!important;min-width:36px!important;border:0!important;border-radius:999px!important;padding:0!important;margin:0!important;flex:0 0 36px!important;position:relative!important;background:#c6cfd9!important;box-sizing:border-box!important;cursor:pointer!important;transition:background-color 150ms ease!important;}
    #content label.switch input[type="checkbox"]:checked{background:var(--rx-embed-accent,#176b65)!important;}
    #content label.switch input[type="checkbox"]::after{content:''!important;position:absolute!important;width:14px!important;height:14px!important;left:3px!important;top:3px!important;border-radius:50%!important;background:#ffffff!important;box-shadow:0 1px 2px rgba(0,0,0,0.22)!important;transform:translateX(0)!important;transition:transform 150ms ease!important;}
    #content label.switch input[type="checkbox"]:checked::after{transform:translateX(16px)!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content label.switch input[type="checkbox"]{background:#334155!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content label.switch input[type="checkbox"]:checked{background:var(--rx-embed-accent,#176b65)!important;}
    #content .tablewrap{width:100%!important;max-width:100%!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch!important;margin:0!important;border:1px solid #dce4df!important;border-radius:8px!important;background:transparent!important;box-sizing:border-box!important;}
    #content .tablewrap table{width:100%!important;border-collapse:collapse!important;white-space:normal!important;font-size:13px!important;margin:0!important;}
    #content .tablewrap th{white-space:nowrap!important;padding:11px 12px!important;text-align:left!important;}
    #content .tablewrap td{padding:12px!important;vertical-align:middle!important;text-align:left!important;}
    #content .tablewrap td .actions{display:inline-flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important;white-space:nowrap!important;}
    #content .tablewrap td:last-child{white-space:nowrap!important;width:1%!important;}
    #content .tablewrap td .actions button{height:30px!important;padding:0 10px!important;font-size:12px!important;line-height:1!important;border-radius:6px!important;display:inline-flex!important;align-items:center!important;white-space:nowrap!important;}
    #content .metric{border-color:#dce4df!important;border-radius:9px!important;box-shadow:none!important;}
    #content .headline{margin-bottom:16px!important;}
    #content .headline h1{font-size:22px!important;letter-spacing:-0.03em!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] .eventbar{background:#141f2b!important;border-color:#253647!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content section.panel{background:#141f2b!important;border:1px solid #253647!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .paneltop{background:transparent!important;border:0!important;box-shadow:none!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap{border-color:#253647!important;background:transparent!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap table,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap thead,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap tbody,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap tr{background:transparent!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap th{background:#182534!important;color:#c7d6e2!important;border-bottom:1px solid #253647!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap td{background:transparent!important;color:#dbe7ef!important;border-bottom:1px solid #233344!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .hint{background:#141f2b!important;border:1px solid #253647!important;border-left:3px solid var(--rx-embed-accent,#176b65)!important;color:#dbe7ef!important;border-radius:8px!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .metric,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .module,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .choicebox label{background:#182534!important;border-color:#253647!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .wizardsteps button{background:#182534!important;border:1px solid #31465c!important;color:#dbe7ef!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .wizardsteps button.current{background:var(--rx-embed-accent,#176b65)!important;border-color:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content .wizardsteps button.current small{color:rgba(255,255,255,0.86)!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] .eventbar .actions button,
    html:not([data-rx-native-surface])[data-surface="dark"] #content .panel button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .tablewrap button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .actions button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content .module button:not(.primary):not(.danger),
    html:not([data-rx-native-surface])[data-surface="dark"] #content button.small:not(.primary):not(.danger){background:#182534!important;border:1px solid #31465c!important;color:#eef4f8!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content button.primary{background:var(--rx-embed-accent,#176b65)!important;border-color:var(--rx-embed-accent,#176b65)!important;color:#ffffff!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] #content button.danger{background:#2d1419!important;border-color:#632530!important;color:#fca5a5!important;}
    html:not([data-rx-native-surface])[data-surface="dark"] select,
    html:not([data-rx-native-surface])[data-surface="dark"] input:not([type="checkbox"]):not([type="radio"]),
    html:not([data-rx-native-surface])[data-surface="dark"] textarea{background:#0d151e!important;border:1px solid #2a3d50!important;color:#eef4f8!important;}
  </style>`;
  out = out.includes('</head>') ? out.replace('</head>', parityCss + '</head>') : out + parityCss;
  const initHook = `let store;try{store=JSON.parse(localStorage.getItem('roxsel-promotions-v2-fees'))||seed()}catch{store=seed()}if(!store.events?.length)store=seed();`;
  const initRepl = `${initHook}
try{var _ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;if(_ps){var _bo=_ps.getBoxOffice&&_ps.getBoxOffice();if(_bo&&_bo.name){window._rxOrgName=_bo.name;window._rxOrgMeta='Organiser workspace · '+(_bo.country||'GB');var _av=document.querySelector('.profile .avatar');if(_av)_av.textContent=String(_bo.name).trim().split(/\\s+/).map(function(w){return w[0]||'';}).join('').toUpperCase().slice(0,2)||'RX';}var _evs=(_ps.getEvents&&_ps.getEvents())||[];_evs.forEach(function(ev){if(!ev.slug)return;var ex=store.events.find(function(x){return x.roxselSlug===ev.slug;});if(!ex){store.events.unshift({id:'rx-'+ev.slug,roxselSlug:ev.slug,name:ev.title||ev.slug,currency:ev.currency||'GBP',tz:ev.vtz||'Europe/London',goods:clone(goods),promos:[],tiers:[],wallets:[],campaigns:[],templates:[],logs:[],orders:[]});}else{ex.name=ev.title||ex.name;ex.currency=ev.currency||'GBP';ex.tz=ev.vtz||'Europe/London';}});var _want=new URLSearchParams(location.search).get('event');var _pick=_want?store.events.find(function(x){return x.roxselSlug===_want;}):null;if(_pick)store.active=_pick.id;}}catch(e){}`;
  if (out.includes(initHook)) out = out.replace(initHook, initRepl);
  return out;
}

export function transformEmbeddedModuleHtml(html) {
  let out = britishClean(html);
  // Dec 25 meeting: replace Code 128 barcode option inside Event Studio v4 with Standards-aligned EAN-13 (Prefix 04, controlled by Roxsel Super Admin)
  out = out.replace(/Code 128 barcode/g, 'EAN-13 barcode (Prefix 04 · Super Admin Policy)');

  const esBoot = `<script id="rx-es-embed-boot">(function(){try{var q=new URLSearchParams(location.search);if(q.get('embed')==='1')document.documentElement.classList.add('rx-es-embed');if(q.get('step')==='3')document.documentElement.classList.add('rx-es-design-only');}catch(e){}})();</script>
  <style id="rx-es-embed-polish">
    /* Prevent .asidebottom from ever floating/overlapping table rows regardless of scroll or viewport height */
    aside { height: auto !important; position: static !important; }
    .asidebottom { position: static !important; left: auto !important; right: auto !important; bottom: auto !important; margin-top: 22px !important; }
    /* Clean embed mode inside Event Create/Edit: remove nested header, nested left sidebar, AI banner, and My Events table */
    html.rx-es-embed body { background: transparent !important; }
    html.rx-es-embed header.top,
    html.rx-es-embed aside,
    html.rx-es-embed .asidebottom,
    html.rx-es-embed .crumb,
    html.rx-es-embed .head,
    html.rx-es-embed .agent,
    html.rx-es-embed #manager,
    html.rx-es-embed #listings { display: none !important; }
    html.rx-es-embed .layout { display: block !important; min-height: 0 !important; }
    html.rx-es-embed .main { padding: 6px 0 12px !important; max-width: none !important; margin: 0 !important; }
    html.rx-es-embed.rx-es-design-only .steps { display: none !important; }
    html.rx-es-embed .right { position: static !important; }
    html.rx-es-embed .workspace { grid-template-columns: minmax(0, 1fr) 310px !important; gap: 18px !important; }
    @media (max-width: 860px) { html.rx-es-embed .workspace { grid-template-columns: 1fr !important; } }
    /* Light/Dark + 9-Theme parity inside Event Studio v4 */
    html[data-surface="dark"] body { background: transparent !important; color: #eef4f8 !important; }
    html[data-surface="dark"] .panel,
    html[data-surface="dark"] .modal { background: #141f2b !important; border-color: #253647 !important; color: #eef4f8 !important; box-shadow: none !important; }
    html[data-surface="dark"] .td-preview-panel { background: #141f2b !important; }
    html[data-surface="dark"] .choice,
    html[data-surface="dark"] .td-rule,
    html[data-surface="dark"] .upload,
    html[data-surface="dark"] input:not([type=checkbox]):not([type=radio]):not([type=color]),
    html[data-surface="dark"] select,
    html[data-surface="dark"] textarea { background: #0f1924 !important; border-color: #2a3d50 !important; color: #eef4f8 !important; }
    html[data-surface="dark"] input:disabled,
    html[data-surface="dark"] select:disabled { background: #182534 !important; color: #9db0bd !important; }
    html[data-surface="dark"] label.field,
    html[data-surface="dark"] h2,
    html[data-surface="dark"] h3 { color: #eef4f8 !important; }
    html[data-surface="dark"] p,
    html[data-surface="dark"] .muted,
    html[data-surface="dark"] .tip,
    html[data-surface="dark"] .check,
    html[data-surface="dark"] .task { color: #9db0bd !important; }
    html[data-surface="dark"] .separator,
    html[data-surface="dark"] .footer,
    html[data-surface="dark"] .previewhead { border-color: #253647 !important; }
    html[data-surface="dark"] button:not(.primary):not(.ghost):not(.text):not(.step) { background: #182534 !important; border-color: #31465c !important; color: #eef4f8 !important; }
    html[data-surface="dark"] .readonly-note { background: #0f1924 !important; border-color: #253647 !important; color: #b8cbd7 !important; }
    html[data-surface="dark"] .step.active { color: var(--rx-embed-mint, #ff8250) !important; border-color: var(--rx-embed-accent, #e86d29) !important; }
    /* Keep Light/Dark Ticket Stub Preview sharp and high-contrast inside dark Studio */
    html[data-surface="dark"] #tdTicket:not(.dark),
    html[data-surface="dark"] #tdTicket:not(.dark) .td-body,
    html[data-surface="dark"] #tdTicket:not(.dark) .td-stub { background: #ffffff !important; color: #211d1b !important; border-color: #e6ddd4 !important; }
    html[data-surface="dark"] #tdTicket:not(.dark) h3,
    html[data-surface="dark"] #tdTicket:not(.dark) b,
    html[data-surface="dark"] #tdTicket:not(.dark) strong { color: #211d1b !important; }
    html[data-surface="dark"] #tdTicket:not(.dark) .td-brand,
    html[data-surface="dark"] #tdTicket:not(.dark) .td-tagline,
    html[data-surface="dark"] #tdTicket:not(.dark) small,
    html[data-surface="dark"] #tdTicket:not(.dark) .td-message,
    html[data-surface="dark"] #tdTicket:not(.dark) .td-foot { color: #655b54 !important; background: #ffffff !important; }
    html[data-surface="dark"] #tdTicket.dark,
    html[data-surface="dark"] #tdTicket.dark .td-body,
    html[data-surface="dark"] #tdTicket.dark .td-stub { background: #242124 !important; color: #fff6ee !important; border-color: #494047 !important; }
    html[data-surface="dark"] #tdTicket.dark h3,
    html[data-surface="dark"] #tdTicket.dark b,
    html[data-surface="dark"] #tdTicket.dark strong { color: #fff6ee !important; }
    html[data-surface="dark"] #tdTicket.dark .td-brand,
    html[data-surface="dark"] #tdTicket.dark .td-tagline,
    html[data-surface="dark"] #tdTicket.dark small,
    html[data-surface="dark"] #tdTicket.dark .td-message,
    html[data-surface="dark"] #tdTicket.dark .td-foot { color: #d8ccc1 !important; background: #242124 !important; }
  </style>`;
  out = out.includes('</head>') ? out.replace('</head>', () => esBoot + '</head>') : out + esBoot;

  const esStepHook = `<script id="rx-es-embed-route">(function(){
    try{
      var q=new URLSearchParams(location.search);
      if(q.get('embed')==='1'){
        var run=function(){
          if(typeof newEvent==='function'){newEvent();}
          var targetStep=q.get('step');
          if(targetStep!==null){
            var btn=document.querySelector('.steps .step[data-step="'+targetStep+'"]');
            if(btn)btn.click();
          }
          try{
            var ps=window.parent&&window.parent!==window&&window.parent.RoxselStore;
            var es=new URLSearchParams(window.parent.location.search||'').get('edit');
            if(ps&&es&&ps.getEvent){
              var ev=ps.getEvent(es);
              if(ev&&typeof eventData==='object'&&eventData){
                eventData.name=ev.title||eventData.name;
                eventData.price=ev.isFree?'0':String(ev.priceFrom||eventData.price||0);
                if(typeof update==='function')update();
              }
            }
          }catch(e){}
        };
        if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,30);});
        else setTimeout(run,30);
      }
    }catch(e){}
  })();</script>`;
  out = out.includes('</body>') ? out.replace('</body>', () => esStepHook + '</body>') : out + esStepHook;
  return out;
}
