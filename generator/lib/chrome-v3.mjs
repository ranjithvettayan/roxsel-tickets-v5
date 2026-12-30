import { roxselMarkSvg, SVG_ICONS } from '../tokens-v3.mjs';
import { buildStoreRuntimeV3 } from './store-v3.mjs';

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function assetPrefix(inSubdir = true) {
  return inSubdir ? '../assets' : './assets';
}

export function routePrefix(inSubdir = true) {
  return inSubdir ? '..' : '.';
}

export function roxselDarkEmblemImg(inSubdir = true, height = 31) {
  const ap = assetPrefix(inSubdir);
  return `<img src="${ap}/roxsel-emblem.png" alt="Roxsel" style="height:${height}px;width:auto;display:block;flex-shrink:0;">`;
}

export function roxselWordmarkImg(inSubdir = true, height = 38) {
  const ap = assetPrefix(inSubdir);
  return `<img src="${ap}/roxsel-wordmark.png" alt="Roxsel Tickets" style="height:${height}px;width:auto;display:block;flex-shrink:0;">`;
}

const FAVICON_DATA_URI = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='8' fill='%23082f35'/%3E%3Cpath d='M11 8.5H22.4C27.4 8.5 30.6 11.5 30.6 15.9C30.6 19.1 28.8 21.6 25.8 22.8L31.4 31.5H25.2L20.3 23.5H16V31.5H11V8.5ZM16 12.8V19.3H21.8C24.2 19.3 25.6 17.9 25.6 16C25.6 14.1 24.2 12.8 21.8 12.8H16Z' fill='%23b8f2da'/%3E%3C/svg%3E";

const GLOBAL_RUNTIME_JS = `
(function() {
  window.rxFormatIsoForTz = function(iso, tz) {
    if (!iso) return 'Date TBC';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso);
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: tz, day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(d);
    } catch (e) { return String(iso); }
  };

  window.rxSyncPricingCopy = function() {
    if (!window.RoxselStore || !window.RoxselStore.getPricingConfig) return;
    var pc = window.RoxselStore.getPricingConfig();
    var ga = Number(pc.paygTicketFee != null ? pc.paygTicketFee : 0.50);
    var seat = Number(pc.paygSeatFee != null ? pc.paygSeatFee : 1.00);
    var disc = Number(pc.charityDiscountPct || 30);
    var charNet = +(ga * (1 - disc / 100)).toFixed(2);
    var printed = Number(pc.printedFee != null ? pc.printedFee : 0.10);
    var customDes = Number(pc.customDesignFee != null ? pc.customDesignFee : 0.10);
    document.querySelectorAll('[data-rx-fee-payg]').forEach(function(el) { el.textContent = '£' + ga.toFixed(2); });
    document.querySelectorAll('[data-rx-fee-seat]').forEach(function(el) { el.textContent = '£' + seat.toFixed(2); });
    document.querySelectorAll('[data-rx-fee-charity]').forEach(function(el) { el.textContent = '£' + charNet.toFixed(2); });
    document.querySelectorAll('[data-rx-fee-disc]').forEach(function(el) { el.textContent = String(disc) + '%'; });
    document.querySelectorAll('[data-rx-fee-design]').forEach(function(el) { el.textContent = '£' + customDes.toFixed(2); });
    document.querySelectorAll('[data-rx-fee-printed]').forEach(function(el) { el.textContent = '£' + printed.toFixed(2); });
    var boPaidLabel = document.getElementById('rxBoPaidRateTxt');
    if (boPaidLabel) boPaidLabel.textContent = 'Paid (£' + ga.toFixed(2) + ' GA / £' + seat.toFixed(2) + ' Seated)';
  };

  window.rxSyncTimezoneUi = function(tz) {
    window.RoxselTZ = tz;
    document.querySelectorAll('[data-rx-tz-name]').forEach(function(el) { el.textContent = tz; });
    document.querySelectorAll('[data-iso]').forEach(function(el) {
      var iso = el.getAttribute('data-iso');
      var venueTz = el.getAttribute('data-venue-tz');
      var formatted = window.rxFormatIsoForTz(iso, tz);
      el.textContent = (venueTz && venueTz !== tz && iso) ? (formatted + ' (your time)') : formatted;
    });
    document.querySelectorAll('[data-rx-tz-picker], #rxTzSelect').forEach(function(sel) {
      if (![].some.call(sel.options, function(o) { return o.value === tz; })) {
        var opt = document.createElement('option');
        opt.value = tz;
        opt.textContent = tz + ' (Auto)';
        sel.prepend(opt);
      }
      sel.value = tz;
    });
  };

  try {
    var savedTz = localStorage.getItem('roxsel_tz');
    var detected = (Intl && Intl.DateTimeFormat && Intl.DateTimeFormat().resolvedOptions().timeZone) || 'Europe/London';
    window.rxSyncTimezoneUi(savedTz || detected);

    document.querySelectorAll('[data-rx-tz-picker], #rxTzSelect').forEach(function(sel) {
      sel.addEventListener('change', function() {
        localStorage.setItem('roxsel_tz', sel.value);
        window.rxSyncTimezoneUi(sel.value);
        if (window.RoxselStore) window.RoxselStore.setLocale({ timezone: sel.value });
        document.dispatchEvent(new CustomEvent('roxsel:tzchange', { detail: { timezone: sel.value } }));
      });
    });

    window.rxSyncLocaleUi = function() {
      if (!window.RoxselStore) return;
      var loc = window.RoxselStore.getLocale();
      document.querySelectorAll('[data-rx-country-picker]').forEach(function(el) { el.value = loc.country || 'GB'; });
      document.querySelectorAll('[data-rx-currency-picker]').forEach(function(el) { el.value = loc.currency || 'GBP'; });
      document.querySelectorAll('[data-rx-cur-label]').forEach(function(el) { el.textContent = loc.currency || 'GBP'; });
      document.querySelectorAll('[data-rx-price-gbp]').forEach(function(el) {
        var gbp = parseFloat(el.getAttribute('data-rx-price-gbp') || '0');
        var baseCur = el.getAttribute('data-rx-base-cur') || 'GBP';
        var prefix = el.getAttribute('data-rx-prefix') || '';
        if (gbp === 0) {
          el.textContent = el.getAttribute('data-rx-free-label') || ('FREE (' + window.RoxselStore.convertMoneyText(0, 'GBP', loc.currency) + ')');
        } else {
          el.textContent = prefix + window.RoxselStore.convertMoneyText(gbp, baseCur, loc.currency);
        }
      });
    };

    var countryDefaults = {
      GB: { currency: 'GBP', tz: 'Europe/London' },
      EU: { currency: 'EUR', tz: 'Europe/Paris' },
      LK: { currency: 'LKR', tz: 'Asia/Colombo' },
      IN: { currency: 'INR', tz: 'Asia/Kolkata' },
      US: { currency: 'USD', tz: 'America/New_York' },
      AU: { currency: 'AUD', tz: 'Australia/Sydney' }
    };
    document.querySelectorAll('[data-rx-country-picker]').forEach(function(sel) {
      sel.addEventListener('change', function() {
        var c = sel.value;
        var def = countryDefaults[c] || countryDefaults.GB;
        if (window.RoxselStore) window.RoxselStore.setLocale({ country: c, currency: def.currency, timezone: def.tz });
        localStorage.setItem('roxsel_tz', def.tz);
        window.rxSyncTimezoneUi(def.tz);
        window.rxSyncLocaleUi();
        document.dispatchEvent(new CustomEvent('roxsel:localechange', { detail: { country: c, currency: def.currency, timezone: def.tz } }));
      });
    });
    document.querySelectorAll('[data-rx-currency-picker]').forEach(function(sel) {
      sel.addEventListener('change', function() {
        if (window.RoxselStore) window.RoxselStore.setLocale({ currency: sel.value });
        window.rxSyncLocaleUi();
        document.dispatchEvent(new CustomEvent('roxsel:localechange', { detail: { currency: sel.value } }));
      });
    });
    window.rxSyncLocaleUi();
    window.rxSyncPricingCopy();
    document.addEventListener('roxsel:pricingchange', window.rxSyncPricingCopy);
  } catch (e) {}

  window.rxToast = function(msg, tone) {
    var box = document.getElementById('rxToastBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'rxToastBox';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      box.style.cssText = 'position:fixed;right:20px;bottom:78px;pointer-events:none;z-index:120;padding:12px 18px;border-radius:10px;font:600 13px "DM Sans",sans-serif;box-shadow:0 14px 30px rgba(11,15,25,0.22);transition:opacity 180ms ease;max-width:420px;';
      document.body.appendChild(box);
    }
    box.style.background = (tone === 'danger' || tone === 'error') ? '#991B1B' : tone === 'success' ? '#087448' : '#082f35';
    box.style.color = '#FFFFFF';
    box.style.border = '1px solid ' + ((tone === 'danger' || tone === 'error') ? '#FCA5A5' : '#3c706b');
    box.textContent = msg;
    box.style.opacity = '1';
    clearTimeout(window._rxToastT);
    window._rxToastT = setTimeout(function() { box.style.opacity = '0'; }, 3600);
  };

  window.rxDownloadCsv = function(filename, rows) {
    var safeCell = function(c) {
      var s = String(c == null ? '' : c).replace(/^[=+@-]/, "'$&");
      return '"' + s.replace(/"/g, '""') + '"';
    };
    var csv = rows.map(function(r) { return r.map(safeCell).join(','); }).join('\\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    var url = URL.createObjectURL(blob);
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
  };

  window._rxPostAuthIntent = null;
  window._rxAuthMode = 'login';
  window.rxPostWalletAuthSync = function() {
    try {
      var frame = document.getElementById('walletV2Frame');
      if (!frame || !frame.contentWindow || !window.RoxselStore) return;
      var signedIn = window.RoxselStore.isAuthenticated('buyer');
      var sess = window.RoxselStore.getSession('buyer') || {};
      var userTypes = (window.RoxselStore.getUserTypes && window.RoxselStore.getUserTypes()) || sess.userTypes || [];
      var email = signedIn ? (sess.email || '') : '';
      var hasOrders = !!(signedIn && email && window.RoxselStore.findOrdersByEmail && window.RoxselStore.findOrdersByEmail(email).length > 0);
      frame.contentWindow.postMessage({
        type: 'rx-auth-sync',
        authenticated: !!signedIn,
        email: email,
        name: signedIn ? (sess.name || '') : '',
        userTypes: signedIn ? userTypes : [],
        hasMatchingOrders: hasOrders
      }, '*');
    } catch (e) {}
  };
  window.rxOpenAuthModal = function(mode) {
    var m = document.getElementById('rxAuthModal');
    if (!m) return false;
    m.classList.add('is-open');
    var su = document.getElementById('rxAuthSignupFields');
    var pwWrap = document.getElementById('rxAuthPasswordWrap');
    var pwInput = document.getElementById('rxPopupPassword');
    var otpWrap = document.getElementById('rxAuthOtpWrap');
    var otpInput = document.getElementById('rxPopupOtp');
    var emailInput = document.getElementById('rxPopupEmail');
    var submitBtn = document.getElementById('rxAuthSubmitBtn');
    var title = document.getElementById('rxAuthTitle');
    var toggleTxt = document.getElementById('rxAuthSwitchText');
    var isUp = mode === 'signup';
    window._rxAuthMode = isUp ? 'signup' : 'login';
    window._rxSignupStage = isUp ? 'email' : 'login';
    if (su) su.style.display = 'none';
    if (pwWrap) pwWrap.style.display = isUp ? 'none' : 'block';
    if (pwInput) {
      pwInput.value = isUp ? '' : '••••••••••••';
      pwInput.placeholder = isUp ? 'Set password (optional)' : 'Password';
    }
    if (otpWrap) otpWrap.style.display = 'none';
    if (otpInput) otpInput.value = '';
    if (emailInput) {
      emailInput.readOnly = false;
      if (isUp && emailInput.value === 'ananya.patel@example.co.uk') emailInput.value = '';
      else if (!isUp && !emailInput.value) emailInput.value = 'ananya.patel@example.co.uk';
    }
    if (submitBtn) submitBtn.innerHTML = isUp ? 'Send verification code &rarr;' : 'Continue &rarr;';
    if (title) title.textContent = isUp ? 'Create your Roxsel account' : 'Good to see you again';
    if (toggleTxt) toggleTxt.innerHTML = isUp
      ? 'Already have an account? <button type="button" style="background:none;border:none;color:var(--jade);font-weight:700;cursor:pointer;padding:0;" onclick="window.rxOpenAuthModal(\\'login\\')">Log in</button>'
      : 'Don\\'t have an account? <button type="button" style="background:none;border:none;color:var(--jade);font-weight:700;cursor:pointer;padding:0;" onclick="window.rxOpenAuthModal(\\'signup\\')">Set one up</button>';
    return true;
  };
  window.rxCloseModal = function(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('is-open');
  };
  window.rxLogout = function(fromWallet, portal) {
    if (window._rxLoggingOut) return;
    window._rxLoggingOut = true;
    try {
      if (window.RoxselStore) {
        window.RoxselStore.logoutPortal(portal || 'buyer');
        if (portal === 'organiser') window.RoxselStore.logoutPortal('buyer');
      }
      window._rxPostAuthIntent = null;
      window.rxSyncHeaderAuth();
      if (!fromWallet) {
        var frame = document.getElementById('walletV2Frame');
        if (frame && frame.contentWindow) frame.contentWindow.postMessage({ type: 'rx-wallet-logout' }, '*');
      }
      try { document.dispatchEvent(new CustomEvent('roxsel:authchange')); } catch (e) {}
      window.rxToast('Signed out cleanly.', 'info');
      var p = (window.location.pathname || '').replace(/\\\\/g, '/');
      if (/\\/02_organiser_studio\\//i.test(p) && !/\\/login\\.html$/i.test(p)) {
        setTimeout(function() { window.location.href = './login.html?locked=1'; }, 180);
      } else if (/\\/05_organiser_mobile_app\\//i.test(p)) {
        setTimeout(function() { window.location.href = '../02_organiser_studio/login.html?locked=1'; }, 180);
      } else if (/\\/04_buyer_mobile_app\\//i.test(p)) {
        setTimeout(function() { window.location.href = '../01_public_web/login.html?locked=1'; }, 180);
      } else if (/\\/01_public_web\\/(account|privacy-prefs)\\.html$/i.test(p)) {
        setTimeout(function() { window.location.href = './index.html'; }, 180);
      }
    } finally {
      setTimeout(function() { window._rxLoggingOut = false; }, 120);
    }
  };
  window.rxSyncHeaderAuth = function() {
    if (!window.RoxselStore) return;
    var signedIn = window.RoxselStore.isAuthenticated('buyer');
    var sess = window.RoxselStore.getSession('buyer') || {};
    var userTypes = (window.RoxselStore.getUserTypes && window.RoxselStore.getUserTypes()) || sess.userTypes || [];
    var isOrgSession = !!(signedIn && (
      sess.role === 'organiser' ||
      sess.hasBoxOffice ||
      userTypes.indexOf('organiser') >= 0 ||
      window.RoxselStore.isAuthenticated('organiser') ||
      (window.RoxselStore.hasBoxOfficeForEmail && window.RoxselStore.hasBoxOfficeForEmail(sess.email))
    ));
    var label = isOrgSession ? 'My Account' : (sess.name || (sess.email && sess.email.split('@')[0]) || 'Account');
    if (label.length > 16) label = label.split(/\\s+/)[0].slice(0, 16);
    var p = (window.location.pathname || '').replace(/\\\\/g, '/');
    var isRoot = !/\\/(01_public_web|02_organiser_studio|03_super_admin|04_buyer_mobile_app|05_organiser_mobile_app|06_gatekeeper_app)\\//i.test(p);
    var pub = isRoot ? './01_public_web' : '.';
    var accHref = pub + '/account.html';
    var loginHref = pub + '/login.html';
    var onbHref = pub + '/onboarding.html';
    var studioHref = (isRoot ? './02_organiser_studio' : '../02_organiser_studio') + '/index.html';

    document.querySelectorAll('.sig-login').forEach(function(btn) {
      if (signedIn) {
        btn.textContent = label;
        btn.href = accHref;
        btn.classList.add('sig-user-pill');
        btn.onclick = null;
        btn.setAttribute('title', 'Signed in as ' + (sess.email || label));
      } else {
        btn.textContent = 'Log in';
        btn.href = loginHref;
        btn.classList.remove('sig-user-pill');
        btn.setAttribute('title', 'Log in to your Roxsel account');
        btn.onclick = function(ev) {
          if (window.rxOpenAuthModal) { ev.preventDefault(); window.rxOpenAuthModal('login'); }
        };
      }
    });

    var navActions = document.querySelector('.sig-nav-actions');
    if (navActions) {
      var existingLogout = navActions.querySelector('.sig-logout-btn');
      if (signedIn) {
        if (!existingLogout) {
          existingLogout = document.createElement('button');
          existingLogout.type = 'button';
          existingLogout.className = 'btn btn-outline btn-sm sig-logout-btn';
          existingLogout.textContent = 'Log out';
          existingLogout.onclick = function() { window.rxLogout && window.rxLogout(); };
          var sellCta = navActions.querySelector('[data-rx-sell-cta="1"]');
          if (sellCta) navActions.insertBefore(existingLogout, sellCta);
          else navActions.appendChild(existingLogout);
        }
        existingLogout.style.display = '';
      } else if (existingLogout) {
        existingLogout.remove();
      }
    }

    document.querySelectorAll('[data-rx-sell-cta="1"]').forEach(function(cta) {
      if (signedIn && isOrgSession) {
        cta.innerHTML = 'Organiser Studio <span aria-hidden="true">↗</span>';
        cta.href = studioHref;
        cta.onclick = null;
      } else {
        cta.innerHTML = 'Start selling free <span aria-hidden="true">↗</span>';
        cta.href = onbHref;
        cta.onclick = function(ev) {
          if (window.rxOpenCreateBoxOffice) { ev.preventDefault(); window.rxOpenCreateBoxOffice(); }
        };
      }
    });

    var mobileAuth = document.querySelector('[data-rx-mobile-auth="1"]');
    if (mobileAuth) {
      if (signedIn) {
        mobileAuth.innerHTML =
          '<a href="' + accHref + '" class="btn btn-outline btn-sm" style="flex:1;justify-content:center;">' + window.rxEsc(label) + '</a>' +
          '<button type="button" class="btn btn-outline btn-sm sig-mobile-logout-btn" style="flex:1;justify-content:center;" onclick="window.rxLogout&&window.rxLogout()">Log out</button>';
      } else {
        mobileAuth.innerHTML =
          '<a href="' + loginHref + '" class="btn btn-outline btn-sm" style="flex:1;justify-content:center;" onclick="if(window.rxOpenAuthModal){event.preventDefault();document.getElementById(\\'sigNavLinks\\').classList.remove(\\'open\\');window.rxOpenAuthModal(\\'login\\');}">Log in</a>' +
          '<a href="' + pub + '/signup.html" class="btn btn-mint btn-sm" style="flex:1;justify-content:center;" onclick="if(window.rxOpenAuthModal){event.preventDefault();document.getElementById(\\'sigNavLinks\\').classList.remove(\\'open\\');window.rxOpenAuthModal(\\'signup\\');}">Sign up</a>';
      }
    }
    var jBadge = document.getElementById('studioJourneyNavBadge');
    if (jBadge && window.RoxselStore && window.RoxselStore.getJourneyStepDefs) {
      var defs = window.RoxselStore.getJourneyStepDefs();
      var j = window.RoxselStore.getJourneyState();
      var done = defs.filter(function(d) { return j.steps[d[0]] && j.steps[d[0]].status === 'Complete'; }).length;
      jBadge.textContent = done + '/' + defs.length;
    }
    var boData = window.RoxselStore && window.RoxselStore.getBoxOffice ? window.RoxselStore.getBoxOffice() : null;
    if (boData && boData.name) {
      document.querySelectorAll('[data-rx-org-name]').forEach(function(el) { el.textContent = boData.name; });
    }
    window.rxPostWalletAuthSync();
  };
  window.rxDemoLoginRole = function(role) {
    var presets = {
      visitor: { email: 'visitor@example.com', name: 'Alex Visitor', role: 'visitor', hasBoxOffice: false },
      buyer: { email: 'ananya.patel@example.co.uk', name: 'Ananya Patel', role: 'buyer', hasBoxOffice: false },
      organiser: { email: 'ops@smokearts.org', name: 'Smoke Arts Charitable Trust', role: 'organiser', hasBoxOffice: true },
      subscriber: { email: 'news@example.com', name: 'Subscriber', role: 'subscriber', hasBoxOffice: false }
    };
    var p = presets[role] || presets.buyer;
    if (role === 'subscriber') {
      if (window.RoxselStore && window.RoxselStore.subscribeNewsletter) window.RoxselStore.subscribeNewsletter(p.email);
      window.rxCloseModal('rxAuthModal');
      window.rxSyncHeaderAuth();
      window.rxToast('Subscribed (' + p.email + ') · Newsletter preference saved locally.', 'success');
      return;
    }
    if (window.RoxselStore) {
      window.RoxselStore.loginUnified({ email: p.email, name: p.name, role: p.role, hasBoxOffice: p.hasBoxOffice, provider: 'Preview (' + role + ')' });
    }
    window.rxCloseModal('rxAuthModal');
    window.rxSyncHeaderAuth();
    try { document.dispatchEvent(new CustomEvent('roxsel:authchange')); } catch (e) {}
    var path = (window.location.pathname || '').replace(/\\\\/g, '/');
    var isRoot = !/\\/(01_public_web|02_organiser_studio|03_super_admin|04_buyer_mobile_app|05_organiser_mobile_app|06_gatekeeper_app)\\//i.test(path);
    var pub = isRoot ? './01_public_web' : '.';
    var stu = isRoot ? './02_organiser_studio' : '../02_organiser_studio';
    if (window._rxPostAuthIntent === 'create_box_office' && !p.hasBoxOffice) {
      window._rxPostAuthIntent = null;
      window.rxToast('Signed in as ' + role + '. Continue setting up your Box Office.', 'success');
      setTimeout(function() { window.rxOpenCreateBoxOffice(); }, 200);
      return;
    }
    window._rxPostAuthIntent = null;
    if (role === 'organiser') {
      window.rxToast('Signed in as Organiser (' + p.email + ') → Opening Studio...', 'success');
      setTimeout(function() { window.location.href = stu + '/index.html'; }, 350);
    } else if (role === 'buyer') {
      window.rxToast('Signed in as Buyer (' + p.email + ') → Opening My Tickets...', 'success');
      setTimeout(function() { window.location.href = pub + '/find-tickets.html?email=' + encodeURIComponent(p.email); }, 350);
    } else {
      window.rxToast('Signed in as Visitor (' + p.email + '). Browse events, subscribe, or Start selling free.', 'info');
    }
  };
  window.rxSubmitPopupAuth = function(provider) {
    var emailEl = document.getElementById('rxPopupEmail');
    var rawEm = (emailEl && emailEl.value.trim()) || '';
    if (window._rxAuthMode === 'signup' && provider === 'Email') {
      var otpWrap = document.getElementById('rxAuthOtpWrap');
      var suFields = document.getElementById('rxAuthSignupFields');
      var pwWrap = document.getElementById('rxAuthPasswordWrap');
      var submitBtn = document.getElementById('rxAuthSubmitBtn');
      var titleEl = document.getElementById('rxAuthTitle');
      if (!rawEm || rawEm.indexOf('@') < 1) {
        window.rxToast('Please enter a valid email address.', 'danger');
        if (emailEl) emailEl.focus();
        return;
      }
      if (window._rxSignupStage === 'email') {
        window._rxSignupStage = 'otp';
        if (emailEl) emailEl.readOnly = true;
        if (otpWrap) otpWrap.style.display = 'block';
        if (submitBtn) submitBtn.innerHTML = 'Verify code &rarr;';
        window.rxToast('Verification code sent to ' + rawEm + ' (sandbox code: 123456).', 'info');
        var otpEl = document.getElementById('rxPopupOtp');
        if (otpEl) otpEl.focus();
        return;
      }
      if (window._rxSignupStage === 'otp') {
        var otpVal = (document.getElementById('rxPopupOtp') && document.getElementById('rxPopupOtp').value.trim()) || '';
        if (otpVal !== '123456') {
          window.rxToast('Please enter the 6-digit verification code (sandbox: 123456).', 'danger');
          return;
        }
        window._rxSignupStage = 'profile';
        if (otpWrap) otpWrap.style.display = 'none';
        if (suFields) suFields.style.display = 'grid';
        if (pwWrap) pwWrap.style.display = 'block';
        if (titleEl) titleEl.textContent = 'Complete your profile';
        if (submitBtn) submitBtn.innerHTML = 'Complete profile &amp; continue &rarr;';
        window.rxToast('Email verified! Add your name and telephone to finish.', 'success');
        var firstEl = document.getElementById('rxPopupFirst');
        if (firstEl) firstEl.focus();
        return;
      }
    }
    var em = rawEm || 'ananya.patel@example.co.uk';
    var hasOrders = !!(window.RoxselStore && window.RoxselStore.findOrdersByEmail && window.RoxselStore.findOrdersByEmail(em).length > 0);
    var isKnownOrg = !!(window.RoxselStore && window.RoxselStore.hasBoxOfficeForEmail && window.RoxselStore.hasBoxOfficeForEmail(em));
    var role = isKnownOrg ? 'organiser' : (hasOrders ? 'buyer' : 'visitor');
    var hasBo = role === 'organiser';
    var fn = (document.getElementById('rxPopupFirst') && document.getElementById('rxPopupFirst').value.trim()) || '';
    var ln = (document.getElementById('rxPopupLast') && document.getElementById('rxPopupLast').value.trim()) || '';
    var fullName = (fn || ln) ? (fn + ' ' + ln).trim() : '';
    if (window.RoxselStore) {
      window.RoxselStore.loginUnified({ email: em, name: fullName || undefined, role: role, hasBoxOffice: hasBo, provider: provider || 'Email', termsAccepted: true });
    }
    window.rxCloseModal('rxAuthModal');
    window.rxSyncHeaderAuth();
    try { document.dispatchEvent(new CustomEvent('roxsel:authchange')); } catch (e) {}
    var path = (window.location.pathname || '').replace(/\\\\/g, '/');
    var isRoot = !/\\/(01_public_web|02_organiser_studio|03_super_admin|04_buyer_mobile_app|05_organiser_mobile_app|06_gatekeeper_app)\\//i.test(path);
    var pub = isRoot ? './01_public_web' : '.';
    var stu = isRoot ? './02_organiser_studio' : '../02_organiser_studio';
    if (window._rxPostAuthIntent === 'create_box_office') {
      window._rxPostAuthIntent = null;
      if (hasBo) setTimeout(function() { window.location.href = stu + '/index.html'; }, 300);
      else setTimeout(function() { window.rxOpenCreateBoxOffice(); }, 200);
      return;
    }
    if (role === 'organiser') setTimeout(function() { window.location.href = stu + '/index.html'; }, 350);
    else if (role === 'buyer') setTimeout(function() { window.location.href = pub + '/find-tickets.html?email=' + encodeURIComponent(em); }, 350);
    else window.rxToast('Signed in as Visitor (' + em + '). Browse events or Start selling free.', 'success');
  };
  window.rxOpenCreateBoxOffice = function() {
    var signedIn = window.RoxselStore && window.RoxselStore.isAuthenticated('buyer');
    if (!signedIn && window.rxOpenAuthModal) {
      window._rxPostAuthIntent = 'create_box_office';
      window.rxOpenAuthModal('signup');
      window.rxToast('Please sign in or create an account first to start selling.', 'info');
      return true;
    }
    var sess = (window.RoxselStore && window.RoxselStore.getSession('buyer')) || {};
    var userTypes = (window.RoxselStore && window.RoxselStore.getUserTypes && window.RoxselStore.getUserTypes()) || [];
    if (sess.role === 'organiser' || sess.hasBoxOffice || userTypes.indexOf('organiser') >= 0) {
      var p = (window.location.pathname || '').replace(/\\\\/g, '/');
      var isRoot = !/\\/(01_public_web|02_organiser_studio|03_super_admin|04_buyer_mobile_app|05_organiser_mobile_app|06_gatekeeper_app)\\//i.test(p);
      window.location.href = (isRoot ? './02_organiser_studio' : '../02_organiser_studio') + '/index.html';
      return true;
    }
    var m = document.getElementById('rxCreateBoxOfficeModal');
    if (!m) return false;
    window.rxSyncPricingCopy();
    m.classList.add('is-open');
    return true;
  };
  window.rxSubmitBoxOfficeModal = function(studioHref) {
    var org = (document.getElementById('rxBoName') && document.getElementById('rxBoName').value.trim()) || 'My Box Office';
    var country = (document.getElementById('rxBoCountry') && document.getElementById('rxBoCountry').value) || 'GB';
    var currency = (document.getElementById('rxBoCurrency') && document.getElementById('rxBoCurrency').value) || 'GBP';
    var terms = document.getElementById('rxBoTerms');
    if (terms && !terms.checked) {
      window.rxToast('Please accept the Acceptable Use Policy to continue.', 'danger');
      return;
    }
    var activePill = document.querySelector('#rxBoVolumePills .rx-pill-choice.is-selected');
    var vol = activePill ? activePill.textContent : '200 to 2k';
    var freeRadio = document.getElementById('rxBoFreeYes');
    var freeOnly = freeRadio ? freeRadio.checked : true;
    var sess = (window.RoxselStore && window.RoxselStore.getSession('buyer')) || {};
    var activeEmail = sess.email || 'ops@smokearts.org';
    if (window.RoxselStore) {
      window.RoxselStore.loginUnified({ email: activeEmail, name: sess.name || org, org: org, role: 'organiser', hasBoxOffice: true, provider: 'Box Office Setup' });
      window.RoxselStore.saveBoxOffice({ name: org, country: country, currency: currency, annualTickets: vol, freeOnly: freeOnly, markOrganisationComplete: true });
    }
    window.rxSyncHeaderAuth();
    try { document.dispatchEvent(new CustomEvent('roxsel:authchange')); } catch (e) {}
    window.rxCloseModal('rxCreateBoxOfficeModal');
    window.rxToast('Box office "' + org + '" saved! Opening Journey Readiness...', 'success');
    var p = (window.location.pathname || '').replace(/\\\\/g, '/');
    var isRoot = !/\\/(01_public_web|02_organiser_studio|03_super_admin|04_buyer_mobile_app|05_organiser_mobile_app|06_gatekeeper_app)\\//i.test(p);
    var dest = studioHref || ((isRoot ? './02_organiser_studio' : '../02_organiser_studio') + '/journey.html');
    setTimeout(function() { window.location.href = dest; }, 450);
  };
  window.rxAcceptCookies = function(mode, customPrefs, source) {
    if (window.RoxselStore) window.RoxselStore.saveCookieConsent(mode || 'all', customPrefs, source);
    window.rxCloseModal('rxCookieModal');
    window.rxCloseModal('rxCookiePrefsModal');
    window.rxToast(mode === 'all' ? 'All cookies accepted.' : (mode === 'custom' ? 'Cookie preferences saved.' : 'Optional cookies rejected.'), 'success');
  };
  window.rxOpenCookiePrefs = function() {
    window.rxCloseModal('rxCookieModal');
    var m = document.getElementById('rxCookiePrefsModal');
    if (m && window.RoxselStore) {
      var c = window.RoxselStore.getCookieConsent();
      var setChk = function(id, val) { var el = document.getElementById(id); if (el) el.checked = !!val; };
      setChk('rxCkFunc', c.accepted ? c.functional : false);
      setChk('rxCkAnal', c.accepted ? c.analytics : false);
      setChk('rxCkMktg', c.accepted ? c.marketing : false);
      setChk('rxCkThird', c.accepted ? c.thirdParty : false);
      m.classList.add('is-open');
    }
  };
  window.rxSaveCookiePrefs = function() {
    var getChk = function(id) { var el = document.getElementById(id); return !!(el && el.checked); };
    window.rxAcceptCookies('custom', {
      functional: getChk('rxCkFunc'),
      analytics: getChk('rxCkAnal'),
      marketing: getChk('rxCkMktg'),
      thirdParty: getChk('rxCkThird')
    });
  };
  window.rxToggleChat = function() {
    var p = document.getElementById('rxChatPanel');
    if (p) p.classList.toggle('is-open');
  };
  window.rxSendChat = function(presetText) {
    var inp = document.getElementById('rxChatInput');
    var msg = (presetText || (inp && inp.value) || '').trim();
    if (!msg) return;
    if (inp && !presetText) inp.value = '';
    var box = document.getElementById('rxChatMsgs');
    if (!box) return;
    var u = document.createElement('div');
    u.className = 'rx-chat-msg user';
    u.textContent = msg;
    box.appendChild(u);

    var pc = (window.RoxselStore && window.RoxselStore.getPricingConfig && window.RoxselStore.getPricingConfig()) || { paygTicketFee: 0.50, paygSeatFee: 1.00, charityDiscountPct: 30, customDesignFee: 0.10, printedFee: 0.10 };
    var cNet = (pc.paygTicketFee * (1 - pc.charityDiscountPct / 100)).toFixed(2);
    var lower = msg.toLowerCase();
    var reply = 'Guided preview only (no live AI service connected). Try asking about flat event-type pricing, seating, finding tickets, Klarna via Stripe, or organiser readiness.';
    if (lower.indexOf('price') >= 0 || lower.indexOf('fee') >= 0 || lower.indexOf('charity') >= 0) {
      reply = 'Free events pay £0.00 platform fees. Paid GA tickets are £' + Number(pc.paygTicketFee).toFixed(2) + ' and Reserved Seating £' + Number(pc.paygSeatFee).toFixed(2) + ' (no prepaid credit purchases required). Own ticket design & printed tickets are £' + Number(pc.printedFee).toFixed(2) + '. Charities receive up to 100% discount (default ' + pc.charityDiscountPct + '% off, £' + cNet + ' net GA).';
    } else if (lower.indexOf('klarna') >= 0 || lower.indexOf('bnpl') >= 0 || lower.indexOf('pay') >= 0) {
      reply = 'Roxsel supports card, Apple/Google Pay, Bank Transfer (BACS), and planned Klarna via Stripe acquiring infrastructure (subject to merchant eligibility & activation).';
    } else if (lower.indexOf('ticket') >= 0 || lower.indexOf('find') >= 0 || lower.indexOf('otp') >= 0) {
      reply = 'Open My Tickets in the header to verify your email with the 6-digit code and manage passes, downloads, or refund requests.';
    } else if (lower.indexOf('seat') >= 0 || lower.indexOf('3d') >= 0 || lower.indexOf('map') >= 0) {
      reply = 'Choose exact seats using interactive 2D floorplans and 3D stage perspective with a 15-minute hold timer.';
    } else if (lower.indexOf('journey') >= 0 || lower.indexOf('ready') >= 0 || lower.indexOf('organis') >= 0) {
      reply = 'Inside Organiser Studio, open Organiser Journey to track the 7 setup steps, activity readiness for free vs paid publishing, and exportable audit history.';
    }
    setTimeout(function() {
      var b = document.createElement('div');
      b.className = 'rx-chat-msg bot';
      b.textContent = reply;
      box.appendChild(b);
      box.scrollTop = box.scrollHeight;
    }, 180);
    box.scrollTop = box.scrollHeight;
  };
  try {
    var authQs = new URLSearchParams(window.location.search || '');
    var curPath = (window.location.pathname || '').replace(/\\\\/g, '/');
    var isCheckoutFlow = /\\/(seats|checkout|confirmation)\\.html$/i.test(curPath);
    if (authQs.get('auth') === 'login' && document.getElementById('rxAuthModal')) {
      window.rxOpenAuthModal('login');
    } else if (!isCheckoutFlow && window.RoxselStore && !window.RoxselStore.getCookieConsent().accepted) {
      var cm = document.getElementById('rxCookieModal');
      if (cm) cm.classList.add('is-open');
    }
  } catch (e) {}

  try {
    var p = (window.location.pathname || '').replace(/\\\\/g, '/');
    var isLoginPage = /\\/login\\.html$/i.test(p);
    var requiredPortal = p.indexOf('/02_organiser_studio/') >= 0 ? 'organiser'
      : (p.indexOf('/05_organiser_mobile_app/') >= 0 ? 'organiser'
      : (p.indexOf('/03_super_admin/') >= 0 ? 'admin'
      : (p.indexOf('/06_gatekeeper_app/') >= 0 ? 'gatekeeper'
      : (p.indexOf('/04_buyer_mobile_app/') >= 0 || /\\/01_public_web\\/account\\.html$/i.test(p) ? 'buyer' : ''))));
    if (requiredPortal && !isLoginPage && window.RoxselStore && !window.RoxselStore.isAuthenticated(requiredPortal)) {
      var loginTarget = (p.indexOf('/04_buyer_mobile_app/') >= 0) ? '../01_public_web/login.html?locked=1'
        : ((p.indexOf('/05_organiser_mobile_app/') >= 0) ? '../02_organiser_studio/login.html?locked=1' : './login.html?locked=1');
      window.location.replace(loginTarget);
    }
    if (window.RoxselStore) {
      window.rxSyncHeaderAuth();
      document.querySelectorAll('[data-rx-user]').forEach(function(el) {
        var roleKey = el.getAttribute('data-rx-user');
        var s = window.RoxselStore.getSession(roleKey);
        if (!s) return;
        if (roleKey === 'gatekeeper') el.textContent = (s.gate || 'Gate A').split('·').pop().trim() + ' · ' + (s.operator || 'Staff');
        else if (roleKey === 'admin') el.textContent = (s.email || 'admin@roxsel.co.uk') + ' · ' + (s.method || 'Passkey');
        else el.textContent = s.email || s.name || '';
      });
    }
  } catch (e) {}

  try {
    var wf = document.getElementById('walletV2Frame');
    if (wf) wf.addEventListener('load', function() { window.rxPostWalletAuthSync(); });
    window.addEventListener('message', function(ev) {
      if (!ev || !ev.data || !ev.data.type) return;
      if (ev.data.type === 'rx-embed-height') {
        var h = Number(ev.data.height || 0);
        if (!(h > 120) || h > 15000) return;
        document.querySelectorAll('iframe[data-rx-autoheight]').forEach(function(fr) {
          if (fr.contentWindow === ev.source) {
            var cur = parseInt(fr.style.height || '0', 10) || 0;
            if (Math.abs(cur - h) > 8) fr.style.height = h + 'px';
          }
        });
      } else if (ev.data.type === 'rx-wallet-login') {
        var em = String(ev.data.email || '').trim();
        if (em && window.RoxselStore) {
          var isOrg = window.RoxselStore.hasBoxOfficeForEmail && window.RoxselStore.hasBoxOfficeForEmail(em);
          window.RoxselStore.loginUnified({ email: em, name: ev.data.name || em.split('@')[0], role: isOrg ? 'organiser' : 'buyer', hasBoxOffice: isOrg, userTypes: ['buyer'], provider: 'My Tickets OTP' });
          window.rxSyncHeaderAuth();
          try { document.dispatchEvent(new CustomEvent('roxsel:authchange')); } catch (e) {}
        }
      } else if (ev.data.type === 'rx-wallet-logout') {
        window.rxLogout && window.rxLogout(true);
      } else if (ev.data.type === 'rx-open-box-office') {
        window.rxOpenCreateBoxOffice && window.rxOpenCreateBoxOffice();
      }
    });
  } catch (e) {}

  window.rxToggleSideDrawer = function() {
    var d = document.getElementById('rxSideDrawer');
    if (d) d.classList.toggle('is-open');
  };
  window.rxSyncSideControls = function() {
    var curTheme = 'petrol', curSurface = 'light', curLayout = 'boxed', curBanner = 'images', curConcept = '0', curCustomImg = '';
    try {
      curTheme = localStorage.getItem('roxsel_site_theme') || 'petrol';
      curSurface = localStorage.getItem('roxsel_site_surface') || 'light';
      curLayout = localStorage.getItem('roxsel_site_layout') || 'boxed';
      curBanner = localStorage.getItem('roxsel_hero_banner_mode') || 'images';
      curConcept = localStorage.getItem('roxsel_hero_concept') || '0';
      curCustomImg = localStorage.getItem('roxsel_hero_custom_img') || '';
    } catch (e) {}
    document.documentElement.setAttribute('data-theme', curTheme);
    document.documentElement.setAttribute('data-surface', curSurface);
    document.documentElement.setAttribute('data-layout', curLayout);
    document.querySelectorAll('iframe[data-rx-autoheight]').forEach(function(fr) {
      try { if (fr.contentWindow) fr.contentWindow.postMessage({ type: 'rx-theme-sync', theme: curTheme, surface: curSurface }, '*'); } catch (e) {}
    });
    document.querySelectorAll('[data-rx-theme-opt]').forEach(function(btn) { btn.classList.toggle('is-selected', btn.getAttribute('data-rx-theme-opt') === curTheme); });
    document.querySelectorAll('[data-rx-layout-opt]').forEach(function(btn) { btn.classList.toggle('is-selected', btn.getAttribute('data-rx-layout-opt') === curLayout); });
    document.querySelectorAll('[data-rx-surface-opt]').forEach(function(btn) { btn.classList.toggle('is-selected', btn.getAttribute('data-rx-surface-opt') === curSurface); });
    document.querySelectorAll('[data-rx-surface-toggle]').forEach(function(btn) {
      var isDark = curSurface === 'dark';
      btn.textContent = isDark ? '☀ Light' : '🌙 Dark';
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    });
    document.querySelectorAll('[data-rx-banner-opt]').forEach(function(btn) { btn.classList.toggle('is-selected', btn.getAttribute('data-rx-banner-opt') === curBanner); });
    document.querySelectorAll('[data-rx-concept-opt]').forEach(function(btn) { btn.classList.toggle('is-selected', btn.getAttribute('data-rx-concept-opt') === curConcept); });
    var concepts = [
      { eyebrow: 'LIVE EVENTS · RESERVED SEATING', html: 'Make every<br/>moment <em>count.</em>', sub: 'Launch a branded box office in minutes. Free events pay £0 in Roxsel fees, registered charities save 30%, and buyers get local timezone clarity.' },
      { eyebrow: 'THIS WEEK & NEXT · CURATED LIVE', html: 'Fill every seat,<br/><em>effortlessly.</em>', sub: 'Interactive 2D/3D floorplans, instant QR & EAN-13 passes, and zero platform fees for community & free admission events.' },
      { eyebrow: 'GLOBAL BOX OFFICES · GBP · EUR · LKR · INR', html: 'Your box office,<br/><em>your rules.</em>', sub: 'Accept cards, Klarna via Stripe or bank transfers, customise your storefront domain, and welcome guests with reliable door check-in.' }
    ];
    var c = concepts[Number(curConcept) || 0] || concepts[0];
    var eb = document.getElementById('heroEyebrow'), hl = document.getElementById('heroHeadline'), sb = document.getElementById('heroSubcopy');
    if (eb) eb.innerHTML = '<span style="color:var(--mint);">✳</span> ' + c.eyebrow;
    if (hl) hl.innerHTML = c.html;
    if (sb) sb.textContent = c.sub;
    var vcar = document.getElementById('heroVCarousel'), imgBtn = document.getElementById('vcImgOnlyBtn'), playBtn = document.getElementById('vcPlayBtn');
    if (vcar) {
      var isImg = curBanner !== 'details';
      vcar.classList.toggle('is-images-only', isImg);
      vcar.querySelectorAll('.sig-vcard-body').forEach(function(b) { b.style.display = isImg ? 'none' : ''; });
      if (imgBtn) imgBtn.textContent = isImg ? 'Show details' : 'Images only';
      var isPaused = curBanner === 'paused';
      vcar.classList.toggle('is-paused', isPaused);
      if (playBtn) playBtn.textContent = isPaused ? '▶ Play' : 'II Pause';
      var cols = vcar.querySelector('.sig-vcar-cols');
      var customEl = document.getElementById('rxCustomHeroBanner');
      if (curCustomImg) {
        if (!customEl) {
          customEl = document.createElement('img');
          customEl.id = 'rxCustomHeroBanner';
          customEl.alt = 'Custom Hero Banner';
          customEl.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:12px;display:block;';
          vcar.insertBefore(customEl, vcar.firstChild);
        }
        customEl.src = curCustomImg; customEl.style.display = 'block';
        if (cols) cols.style.display = 'none';
      } else {
        if (customEl) customEl.style.display = 'none';
        if (cols) cols.style.display = '';
      }
    }
  };
  window.rxSetSiteTheme = function(t) { try { localStorage.setItem('roxsel_site_theme', t); } catch (e) {} window.rxSyncSideControls(); window.rxToast('Theme applied across all pages: ' + t, 'success'); };
  window.rxSetLayoutMode = function(l) { var m = (l === 'full') ? 'full' : 'boxed'; try { localStorage.setItem('roxsel_site_layout', m); } catch (e) {} window.rxSyncSideControls(); window.rxToast('Screen layout: ' + (m === 'boxed' ? 'Boxed (1280px)' : 'Full-Width'), 'success'); };
  window.rxSetSurfaceMode = function(s) { try { localStorage.setItem('roxsel_site_surface', s); } catch (e) {} window.rxSyncSideControls(); window.rxToast('Surface mode: ' + s, 'success'); };
  window.rxToggleSurfaceMode = function() { var cur = 'light'; try { cur = localStorage.getItem('roxsel_site_surface') || 'light'; } catch (e) {} window.rxSetSurfaceMode(cur === 'dark' ? 'light' : 'dark'); };
  window.rxSetBannerMode = function(m) { try { localStorage.setItem('roxsel_hero_banner_mode', m); } catch (e) {} window.rxSyncSideControls(); window.rxToast('Banner mode saved: ' + m, 'info'); };
  window.rxSetHeroConcept = function(idx) { try { localStorage.setItem('roxsel_hero_concept', String(idx)); } catch (e) {} window.rxSyncSideControls(); window.rxToast('Hero concept updated.', 'success'); };
  window.rxSetCustomBannerImg = function(src) { try { if (src) localStorage.setItem('roxsel_hero_custom_img', src); else localStorage.removeItem('roxsel_hero_custom_img'); } catch (e) {} window.rxSyncSideControls(); window.rxToast(src ? 'Custom banner applied.' : 'Restored default event carousel.', 'success'); };
  window.rxUploadCustomBanner = function(input) { var f = input && input.files && input.files[0]; if (!f) return; if (f.size > 1000000) { window.rxToast('Image must be under 1 MB.', 'danger'); return; } var r = new FileReader(); r.onload = function(ev) { if (ev && ev.target && ev.target.result) window.rxSetCustomBannerImg(String(ev.target.result)); }; r.readAsDataURL(f); };
  try { window.rxSyncSideControls(); } catch (e) {}
})();
`;

export function renderHtmlDocument({
  title,
  inSubdir = true,
  headExtra = '',
  bodyClass = '',
  bodyHtml = '',
  scriptExtra = '',
  includeSeatLayerStages = false,
}) {
  const ap = assetPrefix(inSubdir);
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — Roxsel Tickets</title>
<link rel="icon" href="${FAVICON_DATA_URI}">
<link rel="stylesheet" href="${ap}/roxsel-v3.css">
<link rel="preload" as="font" type="font/ttf" href="${ap}/fonts/Manrope-Variable.ttf" crossorigin>
<link rel="preload" as="font" type="font/ttf" href="${ap}/fonts/DMSans-Variable.ttf" crossorigin>
<style>html[data-surface="dark"],html[data-surface="dark"] body{background:#0b1118;color-scheme:dark}</style>
<script>(function(){try{var t=localStorage.getItem('roxsel_site_theme');if(t)document.documentElement.setAttribute('data-theme',t);var s=localStorage.getItem('roxsel_site_surface');if(s)document.documentElement.setAttribute('data-surface',s);var l=localStorage.getItem('roxsel_site_layout')||'boxed';document.documentElement.setAttribute('data-layout',l);}catch(e){}})();</script>
<script src="${ap}/astryx-motion-v4.js" defer></script>
${includeSeatLayerStages ? `<link rel="preconnect" href="https://api.seatlayer.io" crossorigin>\n<link rel="preconnect" href="https://cdn.seatlayer.io" crossorigin>` : ''}
${headExtra}
</head>
<body class="${esc(bodyClass)}">
<a class="rx-skip" href="#mainContent">Skip to content</a>
${bodyHtml}
${includeSeatLayerStages ? `<script src="${ap}/seatlayer-stages-v3.js"></script>` : ''}
<script>
${buildStoreRuntimeV3()}
${GLOBAL_RUNTIME_JS}
${scriptExtra}
</script>
</body>
</html>`;
}

export function workspaceSwitcherDropdown(currentMode = 'personal', inSubdir = true) {
  const rp = routePrefix(inSubdir);
  if (currentMode === 'admin') {
    return `<div style="display:inline-flex;align-items:center;gap:8px;">
      <span class="badge" data-rx-user="admin">admin@roxsel.co.uk · Passkey</span>
      <button type="button" class="btn btn-sm btn-outline" onclick="window.RoxselStore&&window.RoxselStore.logoutPortal('admin','./login.html?locked=1')">Sign out</button>
    </div>`;
  }
  if (currentMode === 'scanner') {
    return `<div style="display:inline-flex;align-items:center;gap:8px;">
      <span class="badge" data-rx-user="gatekeeper">Gate A · Maya K.</span>
      <button type="button" class="btn btn-sm btn-outline" onclick="window.RoxselStore&&window.RoxselStore.logoutPortal('gatekeeper','./login.html?locked=1')">End Shift</button>
    </div>`;
  }
  if (currentMode === 'organiser' || currentMode === 'organiser_app') {
    const loginHref = `${rp}/01_public_web/index.html?auth=login`;
    return `<div style="display:inline-flex;align-items:center;gap:8px;">
      <span class="badge" data-rx-user="organiser">ops@smokearts.org</span>
      <button type="button" class="btn btn-sm btn-outline" onclick="window.rxLogout?window.rxLogout(false,'organiser'):(window.RoxselStore&&window.RoxselStore.logoutPortal('organiser','${loginHref}'))">Sign out</button>
    </div>`;
  }
  if (currentMode === 'buyer_app') {
    return `<div style="display:inline-flex;align-items:center;gap:8px;">
      <span class="badge" data-rx-user="buyer">ananya.patel@example.co.uk</span>
      <button type="button" class="btn btn-sm btn-outline" onclick="window.rxLogout?window.rxLogout(false,'buyer'):(window.RoxselStore&&window.RoxselStore.logoutPortal('buyer','${rp}/01_public_web/login.html'))">Sign out</button>
    </div>`;
  }
  return `<div style="display:inline-flex;align-items:center;gap:8px;">
    <a href="${rp}/04_buyer_mobile_app/index.html" class="btn btn-sm btn-outline" style="background:transparent;color:#ffffff;border-color:#71918f;">Mobile Wallet</a>
    <button type="button" class="btn btn-sm btn-outline" style="background:transparent;color:#ffffff;border-color:#71918f;" onclick="window.rxLogout?window.rxLogout(false,'buyer'):(window.RoxselStore&&window.RoxselStore.logoutPortal('buyer','./login.html'))">Sign out</button>
  </div>`;
}

function countryOptionsHtml() {
  return `<option value="GB">United Kingdom (GB)</option>
    <option value="EU">Europe (EU)</option>
    <option value="LK">Sri Lanka (LK)</option>
    <option value="IN">India (IN)</option>
    <option value="US">United States (US)</option>
    <option value="AU">Australia (AU)</option>`;
}

function currencyOptionsHtml() {
  return `<option value="GBP">GBP (£)</option>
    <option value="EUR">EUR (€)</option>
    <option value="LKR">LKR (Rs)</option>
    <option value="INR">INR (₹)</option>
    <option value="USD">USD ($)</option>
    <option value="AUD">AUD (A$)</option>`;
}

function tzOptionsHtml() {
  return `<option value="Europe/London">Europe/London</option>
    <option value="Europe/Dublin">Europe/Dublin</option>
    <option value="Europe/Paris">Europe/Paris</option>
    <option value="Asia/Colombo">Asia/Colombo</option>
    <option value="Asia/Kolkata">Asia/Kolkata</option>
    <option value="America/New_York">America/New_York</option>
    <option value="Australia/Sydney">Australia/Sydney</option>
    <option value="UTC">UTC</option>`;
}

function renderChatWidgetHtml() {
  return `
  <button type="button" id="rxChatFab" class="rx-chat-fab" onclick="window.rxToggleChat && window.rxToggleChat()" aria-label="Open Roxsel Assistant" title="Roxsel Assistant (Guided Preview)">
    <span class="rx-chat-dot" aria-hidden="true"></span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/><path d="M5 19l1-2.5L8.5 15.5 6 14.5 5 12l-1 2.5-2.5 1 2.5 1L5 19z"/></svg>
  </button>
  <aside id="rxChatPanel" class="rx-chat-panel" role="dialog" aria-label="Roxsel Assistant">
    <div class="rx-chat-hdr">
      <div>
        <strong style="font-size:13.5px;display:block;">Roxsel Assistant</strong>
        <span style="font-size:11px;color:var(--mint);">Guided Preview · Local Answers Only</span>
      </div>
      <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#ffffff;border:none;padding:4px 9px;" onclick="window.rxToggleChat && window.rxToggleChat()" aria-label="Close assistant">✕</button>
    </div>
    <div id="rxChatMsgs" class="rx-chat-msgs">
      <div class="rx-chat-msg bot">Hello! I provide guided preview answers about pricing, seating, Klarna via Stripe, finding tickets, and organiser readiness. No live AI service is connected.</div>
    </div>
    <div class="rx-chat-chips" style="padding:8px 12px;border-top:1px solid var(--line);display:flex;gap:6px;flex-wrap:wrap;background:var(--white);">
      <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxSendChat('Pricing & charity fees')">Pricing</button>
      <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxSendChat('Find my tickets')">Find tickets</button>
      <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxSendChat('Klarna via Stripe')">Klarna BNPL</button>
      <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxSendChat('Organiser Journey readiness')">Readiness</button>
    </div>
    <form class="rx-chat-form" onsubmit="event.preventDefault();window.rxSendChat && window.rxSendChat();" style="display:flex;gap:6px;padding:10px 12px;border-top:1px solid var(--line);background:var(--white);">
      <input id="rxChatInput" type="text" class="input" style="height:36px;font-size:12.5px;" placeholder="Ask a question..." aria-label="Ask Roxsel Assistant">
      <button type="submit" class="btn btn-sm btn-dark">Send</button>
    </form>
  </aside>
  <button type="button" id="rxSideTab" class="rx-side-tab" onclick="window.rxToggleSideDrawer && window.rxToggleSideDrawer()" aria-label="Theme and Banner Options" title="Theme &amp; Banner Options">Theme</button>
  <aside id="rxSideDrawer" class="rx-side-drawer" role="dialog" aria-label="Site Theme and Banner Options">
    <div class="rx-side-drawer-hdr">
      <strong style="font-size:13.5px;color:var(--ink);">Theme &amp; Banner</strong>
      <button type="button" class="btn btn-sm btn-outline" style="padding:3px 8px;" onclick="window.rxToggleSideDrawer && window.rxToggleSideDrawer()" aria-label="Close theme drawer">✕</button>
    </div>
    <div>
      <div style="font-size:11px;font-weight:700;color:var(--slate);margin-bottom:6px;">COLOUR PALETTE (SAVED FOR ALL PAGES)</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="petrol" onclick="window.rxSetSiteTheme('petrol')"><span class="rx-swatch" style="background:#082f35;"></span>Petrol</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="orange" onclick="window.rxSetSiteTheme('orange')"><span class="rx-swatch" style="background:#d9481f;"></span>Orange</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="indigo" onclick="window.rxSetSiteTheme('indigo')"><span class="rx-swatch" style="background:#4f46e5;"></span>Indigo</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="plum" onclick="window.rxSetSiteTheme('plum')"><span class="rx-swatch" style="background:#9333ea;"></span>Royal Plum</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="crimson" onclick="window.rxSetSiteTheme('crimson')"><span class="rx-swatch" style="background:#be123c;"></span>Crimson</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="ocean" onclick="window.rxSetSiteTheme('ocean')"><span class="rx-swatch" style="background:#0284c7;"></span>Oceanic</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="gold" onclick="window.rxSetSiteTheme('gold')"><span class="rx-swatch" style="background:#b45309;"></span>Champagne</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="ignite" onclick="window.rxSetSiteTheme('ignite')"><span class="rx-swatch" style="background:#F45119;"></span>Ignite Orange</button>
        <button type="button" class="rx-pill-choice" data-rx-theme-opt="imperial" onclick="window.rxSetSiteTheme('imperial')"><span class="rx-swatch" style="background:#14263E;"></span>Signature Imperial</button>
      </div>
    </div>
    <div>
      <div style="font-size:11px;font-weight:700;color:var(--slate);margin-bottom:6px;">SCREEN LAYOUT FORMAT</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="rx-pill-choice" data-rx-layout-opt="boxed" onclick="window.rxSetLayoutMode('boxed')">Boxed (Default)</button>
        <button type="button" class="rx-pill-choice" data-rx-layout-opt="full" onclick="window.rxSetLayoutMode('full')">Full-Width</button>
      </div>
    </div>
    <div>
      <div style="font-size:11px;font-weight:700;color:var(--slate);margin-bottom:6px;">HERO CONCEPT &amp; HEADLINE</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="rx-pill-choice" data-rx-concept-opt="0" onclick="window.rxSetHeroConcept(0)">Moment Count</button>
        <button type="button" class="rx-pill-choice" data-rx-concept-opt="1" onclick="window.rxSetHeroConcept(1)">Fill Every Seat</button>
        <button type="button" class="rx-pill-choice" data-rx-concept-opt="2" onclick="window.rxSetHeroConcept(2)">Your Rules</button>
      </div>
    </div>
    <div>
      <div style="font-size:11px;font-weight:700;color:var(--slate);margin-bottom:6px;">HERO BANNER DISPLAY</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="rx-pill-choice" data-rx-banner-opt="images" onclick="window.rxSetBannerMode('images')">Images Only</button>
        <button type="button" class="rx-pill-choice" data-rx-banner-opt="details" onclick="window.rxSetBannerMode('details')">Full Details</button>
        <button type="button" class="rx-pill-choice" data-rx-banner-opt="paused" onclick="window.rxSetBannerMode('paused')">Paused</button>
      </div>
    </div>
    <div>
      <div style="font-size:11px;font-weight:700;color:var(--slate);margin-bottom:6px;">CUSTOM BANNER IMAGE</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <button type="button" class="rx-pill-choice" onclick="window.rxSetCustomBannerImg('')">Default</button>
        <button type="button" class="rx-pill-choice" onclick="window.rxSetCustomBannerImg('../assets/hero-symphony.jpg')">Symphony</button>
        <button type="button" class="rx-pill-choice" onclick="window.rxSetCustomBannerImg('../assets/event-festival.jpg')">Festival</button>
        <button type="button" class="rx-pill-choice" onclick="window.rxSetCustomBannerImg('../assets/event-charity.jpg')">Charity</button>
      </div>
      <label class="btn btn-sm btn-outline" style="width:100%;justify-content:center;cursor:pointer;">
        Upload Own Image (≤ 1 MB)…
        <input type="file" accept="image/jpeg,image/png,image/webp" style="display:none;" onchange="window.rxUploadCustomBanner(this)">
      </label>
    </div>
  </aside>`;
}

function renderPublicOverlaysHtml(inSubdir = true) {
  const pub = inSubdir ? '../01_public_web' : './01_public_web';
  const rp = routePrefix(inSubdir);
  const studioJourneyHref = `${rp}/02_organiser_studio/journey.html`;
  return `
  <div id="rxAuthModal" class="rx-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="rxAuthTitle" onclick="if(event.target===this)window.rxCloseModal('rxAuthModal')">
    <div class="rx-modal rx-modal-sm">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;">
        <a href="${pub}/find-tickets.html" class="rx-modal-pill" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:var(--mint-soft);color:var(--petrol);font-size:11.5px;font-weight:700;text-decoration:none;">Not an Event Creator? <u>Find your tickets ↗</u></a>
        <button type="button" class="btn btn-sm btn-outline" onclick="window.rxCloseModal('rxAuthModal')" aria-label="Close login popup">✕</button>
      </div>
      <div style="margin-bottom:12px;">${roxselWordmarkImg(inSubdir, 26)}</div>
      <h2 id="rxAuthTitle" class="rx-h2" style="margin:0;">Good to see you again</h2>
      <p id="rxAuthSwitchText" class="rx-muted" style="margin:6px 0 18px;font-size:13px;">Don't have an account? <button type="button" style="background:none;border:none;color:var(--jade);font-weight:700;cursor:pointer;padding:0;" onclick="window.rxOpenAuthModal('signup')">Set one up</button></p>

      <div style="display:flex;flex-direction:column;gap:8px;">
        <button type="button" class="btn btn-outline" style="width:100%;justify-content:center;" onclick="window.rxSubmitPopupAuth('Google')">Continue with Google</button>
        <button type="button" class="btn btn-outline" style="width:100%;justify-content:center;" onclick="window.rxSubmitPopupAuth('Apple')">Continue with Apple</button>
        <button type="button" class="btn btn-mint" style="width:100%;justify-content:center;" onclick="window.rxSubmitPopupAuth('Passkey')">Continue with Passkey</button>
      </div>

      <div style="text-align:center;margin:14px 0;font-size:11.5px;color:var(--slate);">or sign in with email</div>

      <form onsubmit="event.preventDefault();window.rxSubmitPopupAuth('Email');" style="display:flex;flex-direction:column;gap:10px;">
        <div id="rxAuthSignupFields" style="display:none;grid-template-columns:1fr 1fr;gap:8px;">
          <input id="rxPopupFirst" type="text" class="input" placeholder="First name">
          <input id="rxPopupLast" type="text" class="input" placeholder="Last name">
          <input id="rxPopupPhone" type="tel" class="input" style="grid-column:1 / -1;" placeholder="Telephone (+447700900123, optional)">
        </div>
        <input id="rxPopupEmail" type="email" maxlength="254" required class="input" value="ananya.patel@example.co.uk" placeholder="Email address">
        <div id="rxAuthOtpWrap" style="display:none;">
          <input id="rxPopupOtp" type="text" inputmode="numeric" maxlength="6" class="input" placeholder="Enter 6-digit code (sandbox: 123456)">
          <div class="rx-otp-spam-note" style="margin-top:6px;padding:7px 10px;border-radius:6px;background:#fef3c7;color:#92400e;font-size:11px;line-height:1.4;">
            <strong>Check your Junk/Spam folder:</strong> If the code isn't in your inbox, mark our email as <em>Not Spam</em> so tickets &amp; receipts arrive directly.
          </div>
        </div>
        <div id="rxAuthPasswordWrap">
          <input id="rxPopupPassword" type="password" class="input" value="••••••••••••" placeholder="Password (optional after OTP)">
        </div>
        <div class="rx-turnstile-bar" style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--rx-green);background:var(--paper);padding:7px 10px;border-radius:6px;border:1px solid var(--line);">
          <span>✓ Bot protection check ready</span>
          <a href="${pub}/login.html" style="color:var(--jade);font-weight:700;text-decoration:none;">Full page ↗</a>
        </div>
        <button id="rxAuthSubmitBtn" type="submit" class="btn btn-dark" style="width:100%;">Continue &rarr;</button>
      </form>
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
        <div style="font-size:10.5px;font-weight:700;color:var(--slate);margin-bottom:6px;letter-spacing:.04em;">PREVIEW ACCOUNT SHORTCUTS</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxDemoLoginRole('visitor')">Visitor</button>
          <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxDemoLoginRole('buyer')">Buyer</button>
          <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxDemoLoginRole('organiser')">Organiser</button>
          <button type="button" class="rx-pill-choice" style="font-size:11px;padding:4px 8px;" onclick="window.rxDemoLoginRole('subscriber')">Subscriber</button>
        </div>
      </div>
    </div>
  </div>

  <div id="rxCreateBoxOfficeModal" class="rx-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="rxBoTitle" onclick="if(event.target===this)window.rxCloseModal('rxCreateBoxOfficeModal')">
    <div class="rx-modal rx-modal-md">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div>
          <span class="badge badge-green">3-Minute Box Office Setup</span>
          <h2 id="rxBoTitle" class="rx-h2" style="margin:6px 0 0;">Create box office</h2>
        </div>
        <button type="button" class="btn btn-sm btn-outline" onclick="window.rxCloseModal('rxCreateBoxOfficeModal')" aria-label="Close modal">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="field"><label>Organisation / Box Office Name *</label><input id="rxBoName" class="input" value="Smoke Arts Charitable Trust" placeholder="e.g. London Chamber Collective"></div>
        <div class="grid-2">
          <div class="field"><label>Country (ISO 3166-1)</label><select id="rxBoCountry" class="select">${countryOptionsHtml()}</select></div>
          <div class="field"><label>Billing Currency (ISO 4217)</label><select id="rxBoCurrency" class="select">${currencyOptionsHtml()}</select></div>
        </div>
        <div class="field">
          <label>Ticket Admission Type</label>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <label class="rx-radio-card is-active" style="flex:1;min-width:190px;display:flex;gap:8px;align-items:center;padding:9px 12px;border-radius:7px;cursor:pointer;font-size:12.5px;" onclick="this.parentElement.querySelectorAll('.rx-radio-card').forEach(function(c){c.classList.remove('is-active')});this.classList.add('is-active');">
              <input id="rxBoFreeYes" type="radio" name="rxBoMode" checked> <span><strong>Free (£0)</strong> · No Stripe needed</span>
            </label>
            <label class="rx-radio-card" style="flex:1;min-width:190px;display:flex;gap:8px;align-items:center;padding:9px 12px;border-radius:7px;cursor:pointer;font-size:12.5px;" onclick="this.parentElement.querySelectorAll('.rx-radio-card').forEach(function(c){c.classList.remove('is-active')});this.classList.add('is-active');">
              <input type="radio" name="rxBoMode"> <span><strong id="rxBoPaidRateTxt">Paid (£0.50 GA / £1.00 Seated)</strong> · <span data-rx-fee-disc>30%</span> charity off</span>
            </label>
          </div>
        </div>
        <div class="field">
          <label>Expected Annual Tickets</label>
          <div id="rxBoVolumePills" style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="rx-pill-choice" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">Under 200</button>
            <button type="button" class="rx-pill-choice is-selected" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">200 to 2k</button>
            <button type="button" class="rx-pill-choice" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">2k to 10k</button>
            <button type="button" class="rx-pill-choice" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">10k+</button>
            <button type="button" class="rx-pill-choice" onclick="this.parentElement.querySelectorAll('button').forEach(function(b){b.classList.remove('is-selected')});this.classList.add('is-selected')">Not sure</button>
          </div>
        </div>
        <label style="display:flex;gap:8px;align-items:center;font-size:12px;cursor:pointer;">
          <input id="rxBoTerms" type="checkbox" checked> <span>I accept the Roxsel Acceptable Use Policy &amp; Terms.</span>
        </label>
        <div style="display:flex;justify-content:flex-end;gap:10px;padding-top:6px;">
          <button type="button" class="btn btn-outline" onclick="window.rxCloseModal('rxCreateBoxOfficeModal')">Cancel</button>
          <button type="button" class="btn btn-gold" onclick="window.rxSubmitBoxOfficeModal('${studioJourneyHref}')">Create Box Office &rarr;</button>
        </div>
      </div>
    </div>
  </div>

  <div id="rxCookieModal" class="rx-modal-backdrop is-bottom-sheet" role="dialog" aria-modal="true" aria-labelledby="rxCkTitle">
    <div class="rx-modal rx-cookie-card">
      <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
        <button type="button" class="btn btn-sm btn-outline" onclick="window.rxAcceptCookies('essential')" aria-label="Close and reject optional cookies">✕</button>
      </div>
      <div style="width:48px;height:48px;border-radius:50%;background:#f3ead8;color:#8a6116;display:inline-flex;align-items:center;justify-content:center;margin:0 auto 12px;font-size:22px;" aria-hidden="true">🍪</div>
      <h2 id="rxCkTitle" class="rx-h2" style="margin:0;">Your privacy preferences</h2>
      <p class="rx-muted" style="margin:10px auto 20px;font-size:13px;line-height:1.5;max-width:36ch;">We use cookies to keep Roxsel secure, improve your experience and, with your permission, understand how you use our website.</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button type="button" class="btn btn-lg btn-dark" style="width:100%;" onclick="window.rxAcceptCookies('all',null,'Initial Banner')">Accept all</button>
        <button type="button" class="btn btn-lg btn-dark" style="width:100%;" onclick="window.rxAcceptCookies('essential',null,'Initial Banner')">Reject optional</button>
      </div>
      <div style="margin-top:14px;">
        <button type="button" class="rx-cookie-manage-btn" onclick="window.rxOpenCookiePrefs()" style="background:none;border:none;color:var(--ink);font-weight:700;font-size:13px;cursor:pointer;padding:4px 8px;">Manage preferences &rsaquo;</button>
      </div>
      <div style="margin-top:12px;font-size:12px;color:var(--slate);display:flex;justify-content:center;gap:10px;">
        <a href="${pub}/privacy.html" style="color:var(--slate);text-decoration:none;">Privacy Policy</a>
        <span>|</span>
        <a href="${pub}/privacy.html" style="color:var(--slate);text-decoration:none;">Cookie Policy</a>
      </div>
    </div>
  </div>

  <div id="rxCookiePrefsModal" class="rx-modal-backdrop is-bottom-sheet" role="dialog" aria-modal="true" aria-labelledby="rxCkPrefsTitle" onclick="if(event.target===this)window.rxCloseModal('rxCookiePrefsModal')">
    <div class="rx-modal rx-cookie-prefs-card">
      <div class="rx-cookie-prefs-grid">
        <div class="rx-cookie-prefs-side" style="background:var(--paper);padding:24px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:16px;">
          <div>
            <h2 id="rxCkPrefsTitle" class="rx-h3" style="margin:0;">Manage Privacy Preferences</h2>
            <p class="rx-muted" style="margin:8px 0 0;font-size:12.5px;line-height:1.5;">Choose how we can use cookies and similar technologies. You can change these choices at any time.</p>
          </div>
          <div style="font-size:12px;display:flex;flex-direction:column;gap:12px;">
            <div><strong style="color:var(--ink);display:block;">Your data, your choice</strong><span class="rx-subtle">Only essential cookies run unless you turn optional categories on.</span></div>
            <div><strong style="color:var(--ink);display:block;">Secure and transparent</strong><span class="rx-subtle">Built for UK ICO &amp; GDPR fairness with equal accept/reject controls.</span></div>
            <div><strong style="color:var(--ink);display:block;">Need help?</strong><a href="${pub}/privacy.html" style="color:var(--jade);font-weight:700;text-decoration:none;">Read Privacy &amp; Cookie Policy ↗</a></div>
          </div>
        </div>
        <div style="padding:22px 24px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-sm btn-outline" onclick="window.rxCloseModal('rxCookiePrefsModal')" aria-label="Close privacy preferences">✕</button>
          </div>
          <div class="rx-cookie-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div><strong style="font-size:13.5px;">Strictly Necessary</strong><div class="rx-subtle" style="margin-top:2px;">Required for security, checkout, basket &amp; login session.</div></div>
              <span class="badge badge-green">Always active</span>
            </div>
          </div>
          <div class="rx-cookie-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div><strong style="font-size:13.5px;">Functional</strong><div class="rx-subtle" style="margin-top:2px;">Remembers language, country, currency &amp; timezone preferences.</div></div>
              <label class="rx-switch"><input id="rxCkFunc" type="checkbox"><span class="rx-switch-track"></span></label>
            </div>
          </div>
          <div class="rx-cookie-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div><strong style="font-size:13.5px;">Analytics</strong><div class="rx-subtle" style="margin-top:2px;">Helps us understand how visitors use event &amp; seating pages.</div></div>
              <label class="rx-switch"><input id="rxCkAnal" type="checkbox"><span class="rx-switch-track"></span></label>
            </div>
          </div>
          <div class="rx-cookie-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div><strong style="font-size:13.5px;">Advertising &amp; Marketing</strong><div class="rx-subtle" style="margin-top:2px;">Used for campaign measurement and event recommendations.</div></div>
              <label class="rx-switch"><input id="rxCkMktg" type="checkbox"><span class="rx-switch-track"></span></label>
            </div>
          </div>
          <div class="rx-cookie-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div><strong style="font-size:13.5px;">Third-Party Services</strong><div class="rx-subtle" style="margin-top:2px;">Approved payment (Stripe / Klarna), map &amp; white-label partners.</div></div>
              <label class="rx-switch"><input id="rxCkThird" type="checkbox"><span class="rx-switch-track"></span></label>
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--line);">
            <button type="button" class="btn btn-dark" onclick="window.rxAcceptCookies('essential',null,'Manage Preferences')">Reject optional</button>
            <button type="button" class="btn btn-outline" onclick="window.rxSaveCookiePrefs()">Save preferences</button>
            <button type="button" class="btn btn-dark" onclick="window.rxAcceptCookies('all',null,'Manage Preferences')">Accept all</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  ${renderChatWidgetHtml()}`;
}

export function publicShell({ active = 'home', inSubdir = true, content, announcementNote = 'Free events £0 · GA £0.50 · Seated £1.00 · Auto local currency & timezone' }) {
  const pub = inSubdir ? '../01_public_web' : './01_public_web';
  return `
  <header id="top" class="sig-header">
    <div class="sig-utility">
      <div class="wrap sig-utility-inner">
        <span>${esc(announcementNote)}</span>
        <div class="sig-utility-right">
          <a href="${pub}/find-tickets.html">Find my tickets</a>
          <span class="sig-utility-divider"></span>
          <a href="${pub}/faq.html">Help centre</a>
          <span class="sig-utility-divider"></span>
          <span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="rx-ico">${SVG_ICONS.globe}</span>
            <select data-rx-country-picker aria-label="Country" class="rx-announce-tz">${countryOptionsHtml()}</select>
            <select data-rx-currency-picker aria-label="Currency" class="rx-announce-tz">${currencyOptionsHtml()}</select>
            <select data-rx-tz-picker aria-label="Display timezone" class="rx-announce-tz">${tzOptionsHtml()}</select>
            <button type="button" data-rx-surface-toggle class="rx-announce-tz" style="cursor:pointer;font-weight:700;" onclick="window.rxToggleSurfaceMode && window.rxToggleSurfaceMode()" aria-label="Toggle Light and Dark mode">🌙 Dark</button>
          </span>
        </div>
      </div>
    </div>
    <div class="wrap sig-nav">
      <a class="sig-brand" href="${pub}/index.html" aria-label="Roxsel Tickets Home">
        <span class="sig-brand-pill">${roxselWordmarkImg(inSubdir, 32)}</span>
      </a>
      <button type="button" class="sig-mobile-btn" aria-label="Toggle navigation" onclick="document.getElementById('sigNavLinks').classList.toggle('open')">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <nav id="sigNavLinks" class="sig-nav-links" aria-label="Main navigation">
        <a href="${pub}/events.html" class="${active === 'events' ? 'is-active' : ''}">Discover Events</a>
        <a href="${pub}/pricing.html" class="${active === 'pricing' ? 'is-active' : ''}">Pricing</a>
        <a href="${pub}/resale.html" class="${active === 'resale' ? 'is-active' : ''}">Resale</a>
        <a href="${pub}/features.html" class="${active === 'features' ? 'is-active' : ''}">Features</a>
        <a href="${pub}/how-it-works.html" class="${active === 'how-it-works' ? 'is-active' : ''}">How it Works</a>
        <a href="${pub}/find-tickets.html" class="${active === 'find' ? 'is-active' : ''}">My Tickets</a>
        <a href="${pub}/about.html" class="${active === 'about' ? 'is-active' : ''}">Who we Are</a>
        <div class="sig-mobile-auth" data-rx-mobile-auth="1">
          <a href="${pub}/login.html" class="btn btn-outline btn-sm" style="flex:1;justify-content:center;" onclick="if(window.rxOpenAuthModal){event.preventDefault();document.getElementById('sigNavLinks').classList.remove('open');window.rxOpenAuthModal('login');}">Log in</a>
          <a href="${pub}/signup.html" class="btn btn-mint btn-sm" style="flex:1;justify-content:center;" onclick="if(window.rxOpenAuthModal){event.preventDefault();document.getElementById('sigNavLinks').classList.remove('open');window.rxOpenAuthModal('signup');}">Sign up</a>
        </div>
      </nav>
      <div class="sig-nav-actions">
        <a href="${pub}/login.html" onclick="if(window.rxOpenAuthModal){event.preventDefault();window.rxOpenAuthModal('login');}" class="sig-login">Log in</a>
        <a href="${pub}/onboarding.html" data-rx-sell-cta="1" onclick="if(window.rxOpenCreateBoxOffice){event.preventDefault();window.rxOpenCreateBoxOffice();}" class="btn btn-primary btn-sm">Start selling free <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </header>
  <main id="mainContent" tabindex="-1">${content}</main>
  <footer class="sig-footer">
    <div class="wrap sig-footer-top">
      <div>
        <a href="${pub}/index.html" class="sig-footer-logo-box">${roxselWordmarkImg(inSubdir, 34)}</a>
        <small style="color:#bbd0c9;font-size:11.5px;display:block;line-height:1.5;margin-top:10px;">A modern ticketing platform for event organisers, from local gigs to major festivals.</small>
        <p style="font-weight:700;color:#ffffff;margin:12px 0 4px;font-size:12px;">Connecting People Through Events</p>
        <div class="sig-social-row" aria-label="Roxsel social media links">
          <a href="#facebook" onclick="event.preventDefault();window.rxToast('Roxsel Facebook channel','info')" class="sig-social-btn" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg></a>
          <a href="#instagram" onclick="event.preventDefault();window.rxToast('Roxsel Instagram channel','info')" class="sig-social-btn" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
          <a href="#youtube" onclick="event.preventDefault();window.rxToast('Roxsel YouTube channel','info')" class="sig-social-btn" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.2V8.8L15.6 12 10 15.2z"/></svg></a>
          <a href="#linkedin" onclick="event.preventDefault();window.rxToast('Roxsel LinkedIn channel','info')" class="sig-social-btn" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2.02 2.02 0 0 0 3.22 5.52c0 1.11.9 2.02 2.03 2.02s2.03-.91 2.03-2.02A2.02 2.02 0 0 0 5.25 3.5ZM20.44 13.02c0-3.25-1.74-4.76-4.06-4.76-1.87 0-2.71 1.03-3.18 1.75V8.5H9.83c.05.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.49V19.5h3.4v-6.48Z"/></svg></a>
          <a href="#x" onclick="event.preventDefault();window.rxToast('Roxsel on X','info')" class="sig-social-btn" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        </div>
      </div>
      <div class="sig-footer-cols">
        <div>
          <h3>Product</h3>
          <a href="${pub}/events.html">Online ticketing</a>
          <a href="${pub}/seats.html">Reserved seating</a>
          <a href="${pub}/onboarding.html" onclick="if(window.rxOpenCreateBoxOffice){event.preventDefault();window.rxOpenCreateBoxOffice();}">Box office</a>
          <a href="${pub}/features.html">Feature atlas</a>
          <a href="${pub}/pricing.html">Pricing</a>
        </div>
        <div>
          <h3>Solutions</h3>
          <a href="${pub}/events.html?cat=music">Concerts &amp; Festivals</a>
          <a href="${pub}/events.html?cat=sport">Sports &amp; Culture</a>
          <a href="${pub}/events.html?cat=free">Charities (-<span data-rx-fee-disc>30%</span>)</a>
          <a href="${pub}/organiser-profile.html">Sample storefront</a>
        </div>
        <div>
          <h3>Resources</h3>
          <a href="${pub}/faq.html">Help centre &amp; FAQs</a>
          <a href="${pub}/about.html">About Roxsel Limited</a>
          <a href="${pub}/find-tickets.html">Find my tickets</a>
          <a href="${pub}/resale.html">Tickets for resale</a>
          <a href="${pub}/priority-access.html">Priority Access</a>
          <a href="${pub}/login.html" onclick="if(window.rxOpenAuthModal){event.preventDefault();window.rxOpenAuthModal('login');}">My account</a>
        </div>
        <div>
          <h3>Legal &amp; Privacy</h3>
          <a href="${pub}/privacy.html">Terms of service</a>
          <a href="${pub}/privacy.html">Privacy policy</a>
          <a href="${pub}/privacy.html" onclick="if(window.rxOpenCookiePrefs){event.preventDefault();window.rxOpenCookiePrefs();}">Cookie preferences</a>
          <a href="${pub}/privacy-prefs.html">Communication settings</a>
        </div>
        <div>
          <h3>Get in touch</h3>
          <a href="${pub}/contact.html">Contact our team</a>
          <a href="${pub}/contact.html?topic=demo">Book a demo</a>
          <a href="${pub}/faq.html">Help &amp; FAQs</a>
        </div>
      </div>
    </div>
    <div class="wrap sig-footer-contact">
      <div><b>Stay updated.</b> <span style="color:#c1d6ce;">Product news, event launches &amp; seasonal guides.</span></div>
      <form onsubmit="event.preventDefault();var inp=this.querySelector('input[type=email]');var em=(inp&&inp.value||'').trim();if(window.RoxselStore&&window.RoxselStore.subscribeNewsletter){window.RoxselStore.subscribeNewsletter(em);}if(window.rxSyncHeaderAuth){window.rxSyncHeaderAuth();}window.rxToast('Subscribed ('+(em||'newsletter')+') to Roxsel updates locally.', 'success');">
        <input type="email" required placeholder="Your email address" aria-label="Email address">
        <button class="btn btn-mint btn-sm" type="submit">Subscribe ↗</button>
      </form>
      <a href="${pub}/contact.html" style="font-weight:700;color:#b8f2da;text-decoration:none;">Contact support ↗</a>
    </div>
    <div class="wrap sig-footer-bottom">
      <span>© 2026 Roxsel Limited · British English (en-GB) · All rights reserved.</span>
      <span>Timezone: <strong data-rx-tz-name style="color:#b8f2da;">Europe/London</strong></span>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <select data-rx-country-picker aria-label="Footer country" class="rx-announce-tz">${countryOptionsHtml()}</select>
        <select data-rx-currency-picker aria-label="Footer currency" class="rx-announce-tz">${currencyOptionsHtml()}</select>
        <select data-rx-tz-picker aria-label="Footer timezone" class="rx-announce-tz">${tzOptionsHtml()}</select>
      </div>
    </div>
  </footer>
  ${renderPublicOverlaysHtml(inSubdir)}`;
}

export function settingsSidebarHtml(activeSettings = '') {
  const editGroup = [
    ['basics', 'Basic settings', 'settings-basics.html'],
    ['design', 'Box office design', 'settings-design.html'],
    ['emails', 'Contact preferences & Emails', 'settings-emails-contact.html'],
    ['checkout', 'Checkout form', 'settings-checkout.html'],
    ['multi', 'Multi-checkout', 'extensions-p5.html#multi-checkout'],
    ['fees', 'Checkout fees & tax', 'settings-fees-billing.html'],
    ['privacy', 'Privacy policy', '../01_public_web/privacy.html'],
    ['banned', 'Banned emails', 'settings-banned.html'],
    ['selfserve', 'Self-serve', 'extensions-p5.html#self-serve'],
  ];
  const manageGroup = [
    ['payments', 'Payment systems', 'settings-payments.html'],
    ['seating', 'Seating charts', 'settings-seating.html'],
    ['refund', 'Refund Protection', 'extensions-p5.html#refund-protection'],
    ['sms', 'Text message reminders', 'promote.html'],
    ['extensions', 'Integrations & Add-ons', 'extensions-p5.html'],
    ['team', 'Team access & Check-in users', 'settings-team.html'],
    ['api', 'API', 'extensions-p5.html#api'],
    ['domain', 'Custom domain & White Label', 'extensions-p5.html#custom-domain'],
    ['billing', 'Billing & Charity plan', 'settings-fees-billing.html'],
  ];
  const renderGroup = (title, items) => `
    <div>
      <div class="rx-settings-group-lbl">${esc(title)}</div>
      <div class="rx-settings-links" style="margin-top:6px;">
        ${items.map(([id, label, href]) => `<a href="${href}" class="${activeSettings === id ? 'is-active' : ''}"><span>${esc(label)}</span></a>`).join('')}
      </div>
    </div>`;

  return `
  <aside class="rx-settings-nav" aria-label="Box office settings menu">
    ${renderGroup('Edit', editGroup)}
    <div style="border-top:1px solid #285b5e;margin:4px 8px;"></div>
    ${renderGroup('Manage', manageGroup)}
  </aside>`;
}

export function studioShell({
  activeTop = 'overview',
  activeSettings = '',
  pageTitle = '',
  subtitle = '',
  actionsHtml = '',
  content = '',
}) {
  const topLinks = [
    ['overview', 'Overview', 'index.html'],
    ['journey', 'Journey', 'journey.html'],
    ['events', 'Events', 'events.html'],
    ['seller', 'Seller Connect', 'seller-connect.html'],
    ['orders', 'Orders', 'orders.html'],
    ['promote', 'Promote', 'promote.html'],
    ['reports', 'Reports', 'reports.html'],
  ];
  return `
  <header class="rx-studio-top">
    <div class="rx-studio-top-inner">
      <div style="display:flex;align-items:center;gap:18px;">
        <a class="rx-studio-brand" href="./index.html">
          <span style="background:#ffffff;padding:3px 6px;border-radius:4px;display:inline-flex;align-items:center;">${roxselWordmarkImg(true, 22)}</span>
          <span>Studio</span>
        </a>
        <nav class="rx-studio-nav" aria-label="Organiser studio primary">
          ${topLinks.map(([id, label, href]) => `<a href="${href}" class="${activeTop === id ? 'is-active' : ''}">${esc(label)}${id === 'journey' ? ' <span id="studioJourneyNavBadge" class="badge">7/7</span>' : ''}</a>`).join('')}
          <a href="./settings-basics.html" class="${activeTop === 'settings' ? 'is-active' : ''}">Settings</a>
        </nav>
      </div>
      <div class="rx-studio-right">
        <button type="button" data-rx-surface-toggle class="btn btn-sm btn-outline" onclick="window.rxToggleSurfaceMode && window.rxToggleSurfaceMode()" aria-label="Toggle Light and Dark mode">🌙 Dark</button>
        ${workspaceSwitcherDropdown('organiser', true)}
        <a href="./event-create.html" class="btn btn-sm btn-amber">+ Create event</a>
      </div>
    </div>
  </header>
  <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
    ${(activeSettings || !pageTitle)
      ? (actionsHtml ? `<div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:14px;">${actionsHtml}</div>` : '')
      : `<div style="display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:14px;margin-bottom:22px;">
      <div>
        <h1 class="rx-h2">${esc(pageTitle)}</h1>
        ${subtitle ? `<p class="rx-muted" style="margin:4px 0 0;">${esc(subtitle)}</p>` : ''}
      </div>
      ${actionsHtml ? `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">${actionsHtml}</div>` : ''}
    </div>`}
    ${activeSettings ? `<div class="rx-settings-shell">${settingsSidebarHtml(activeSettings)}<div>${content}</div></div>` : content}
  </main>
  ${renderChatWidgetHtml()}`;
}
