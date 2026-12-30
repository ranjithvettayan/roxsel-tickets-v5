import { publicShell, renderHtmlDocument, workspaceSwitcherDropdown, roxselWordmarkImg } from '../lib/chrome-v3.mjs';

export function buildAuthOnboardingScreens() {
  const out = {};

  // 11. UNIFIED SIGN IN (/01_public_web/login.html — M-8 consistent organiser landing + accurate ?locked=1!)
  out['01_public_web/login.html'] = renderHtmlDocument({
    title: 'Sign In',
    bodyHtml: publicShell({
      active: 'home',
      content: `
      <div class="rx-container" style="max-width:480px;padding-top:42px;padding-bottom:48px;">
        <div class="card" style="padding:32px;box-shadow:0 16px 40px rgba(8,47,53,0.08);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
            <a href="./find-tickets.html" class="rx-modal-pill" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#e1f1e9;color:#082f35;font-size:11.5px;font-weight:700;text-decoration:none;">Not an Event Creator? <u>Find your tickets ↗</u></a>
            <span class="badge badge-green">1 Unified Account</span>
          </div>
          <div style="margin-bottom:12px;"><span class="sig-brand-pill">${roxselWordmarkImg(true, 28)}</span></div>
          <h1 class="rx-h2">Good to see you again</h1>
          <p class="rx-muted" style="margin:6px 0 16px;">One account for your tickets and your box office. Don't have an account? <a id="loginToSignupLink" href="./signup.html" class="rx-inline-link" style="color:var(--jade);font-weight:700;">Set one up</a></p>
          <div id="buyerLockBanner" class="card-mint" style="display:none;margin-bottom:14px;padding:10px 12px;border-radius:8px;font-size:12.5px;">Please sign in to access your account and tickets.</div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn btn-outline" style="width:100%;" onclick="submitUnifiedPageLogin('Google')">Continue with Google</button>
            <button type="button" class="btn btn-outline" style="width:100%;" onclick="submitUnifiedPageLogin('Apple')">Continue with Apple</button>
            <button type="button" class="btn btn-mint" style="width:100%;" onclick="submitUnifiedPageLogin('Passkey')">Continue with Passkey</button>
          </div>

          <div style="text-align:center;margin:16px 0;font-size:12px;color:var(--slate);">or sign in with email</div>

          <div class="field" style="margin-bottom:12px;">
            <label for="logEmail">Email address</label>
            <input id="logEmail" type="email" maxlength="254" class="input" value="ananya.patel@example.co.uk" placeholder="name@example.com">
          </div>

          <div class="field" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <label for="logPw">Password</label>
              <button type="button" class="rx-inline-link" style="background:none;border:none;font-size:12px;color:var(--jade);font-weight:700;cursor:pointer;padding:0;" onclick="document.getElementById('forgotDrawer').classList.add('is-open')">Forgot password?</button>
            </div>
            <input id="logPw" type="password" class="input" value="••••••••••••">
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:12px;flex-wrap:wrap;gap:8px;">
            <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" checked> Remember me</label>
            <span class="rx-inline-ok" style="color:#087448;font-weight:700;">✓ Bot protection ready</span>
          </div>

          <button type="button" class="btn btn-lg btn-dark" style="width:100%;" onclick="submitUnifiedPageLogin('Email')">Sign in &rarr;</button>

          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line);">
            <div style="font-size:10.5px;font-weight:700;color:var(--slate);margin-bottom:8px;letter-spacing:.04em;">PREVIEW ACCOUNT SHORTCUTS</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="rx-pill-choice" style="font-size:11.5px;padding:5px 9px;" onclick="demoPageRole('visitor')">Visitor</button>
              <button type="button" class="rx-pill-choice" style="font-size:11.5px;padding:5px 9px;" onclick="demoPageRole('buyer')">Buyer</button>
              <button type="button" class="rx-pill-choice" style="font-size:11.5px;padding:5px 9px;" onclick="demoPageRole('organiser')">Organiser</button>
              <button type="button" class="rx-pill-choice" style="font-size:11.5px;padding:5px 9px;" onclick="demoPageRole('subscriber')">Subscriber</button>
            </div>
            <p class="rx-subtle" style="margin:8px 0 0;font-size:11px;">Platform staff (Roxsel Admin) and Door Staff (Roxsel Scan) sign in through their dedicated isolated portals.</p>
          </div>
        </div>
      </div>
      <div id="forgotDrawer" class="rx-drawer-backdrop" role="dialog" aria-modal="true" aria-labelledby="fgTitle">
        <div class="rx-drawer">
          <div class="rx-drawer-hdr">
            <div><h2 id="fgTitle" class="rx-h3">Sign-In Link or Password Reset</h2><div class="rx-subtle">Expires cleanly in 15 minutes</div></div>
            <button type="button" class="btn btn-sm btn-outline" onclick="document.getElementById('forgotDrawer').classList.remove('is-open')">✕</button>
          </div>
          <div class="rx-drawer-body">
            <div class="field"><label for="fgEmail">Account Email *</label><input id="fgEmail" type="email" class="input" placeholder="you@example.com"></div>
            <p class="rx-muted">We'll send a one-time magic sign-in link if this address is registered.</p>
            <div id="fgAck" style="display:none;" class="badge badge-green">One-time sign-in link queued (preview).</div>
          </div>
          <div class="rx-drawer-ftr">
            <button type="button" class="btn btn-outline" onclick="document.getElementById('forgotDrawer').classList.remove('is-open')">Close</button>
            <button type="button" class="btn btn-gold" onclick="document.getElementById('fgAck').style.display='inline-flex';window.rxToast('Recovery link simulated locally.', 'success')">Send Link</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var loginQs = new URLSearchParams(window.location.search);
      if (loginQs.get('locked') === '1') {
        var b = document.getElementById('buyerLockBanner'); if (b) b.style.display = 'block';
      }
      if (loginQs.get('next') && document.getElementById('loginToSignupLink')) {
        document.getElementById('loginToSignupLink').href = './signup.html?next=' + encodeURIComponent(loginQs.get('next'));
      }
      function resolveLoginRole(email) {
        if (window.RoxselStore && window.RoxselStore.hasBoxOfficeForEmail && window.RoxselStore.hasBoxOfficeForEmail(email)) return 'organiser';
        var orders = (window.RoxselStore && window.RoxselStore.findOrdersByEmail) ? window.RoxselStore.findOrdersByEmail(email) : [];
        return (orders && orders.length > 0) ? 'buyer' : 'visitor';
      }
      window.demoPageRole = function(role) {
        var next = loginQs.get('next');
        var presets = {
          visitor: { email: 'visitor@example.com', name: 'Alex Visitor', role: 'visitor', hasBoxOffice: false },
          buyer: { email: 'ananya.patel@example.co.uk', name: 'Ananya Patel', role: 'buyer', hasBoxOffice: false },
          organiser: { email: 'ops@smokearts.org', name: 'Smoke Arts Charitable Trust', role: 'organiser', hasBoxOffice: true },
          subscriber: { email: 'news@example.com', name: 'Subscriber', role: 'subscriber', hasBoxOffice: false }
        };
        var p = presets[role] || presets.visitor;
        if (role === 'subscriber') {
          if (window.RoxselStore) window.RoxselStore.subscribeNewsletter(p.email);
          if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
          window.rxToast('Subscribed (' + p.email + ') locally.', 'success');
          return;
        }
        if (window.RoxselStore) window.RoxselStore.loginUnified({ email: p.email, name: p.name, role: p.role, hasBoxOffice: p.hasBoxOffice, provider: 'Preview (' + role + ')' });
        if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
        if (next === 'onboarding') { setTimeout(function() { window.location.href = './onboarding.html'; }, 250); return; }
        // M-8 fix: consistent organiser landing page (Studio Overview)
        var dest = p.role === 'organiser' ? '../02_organiser_studio/index.html' : (p.role === 'buyer' ? ('./find-tickets.html?email=' + encodeURIComponent(p.email)) : './index.html');
        setTimeout(function() { window.location.href = dest; }, 250);
      };
      window.submitUnifiedPageLogin = function(provider) {
        var em = (document.getElementById('logEmail').value || '').trim();
        if (!em || em.indexOf('@') < 1) { window.rxToast('Please enter a valid email address.', 'danger'); return; }
        var role = resolveLoginRole(em);
        var hasBo = role === 'organiser';
        var displayName = role === 'organiser' ? 'Smoke Arts Charitable Trust' : (em.toLowerCase() === 'ananya.patel@example.co.uk' ? 'Ananya Patel' : em.split('@')[0]);
        if (window.RoxselStore) window.RoxselStore.loginUnified({ email: em, name: displayName, role: role, hasBoxOffice: hasBo, provider: provider || 'Email' });
        if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
        var next = loginQs.get('next');
        var dest = next === 'onboarding' ? './onboarding.html' : (role === 'organiser' ? '../02_organiser_studio/index.html' : (role === 'buyer' ? ('./find-tickets.html?email=' + encodeURIComponent(em)) : './index.html'));
        setTimeout(function() { window.location.href = dest; }, 280);
      };
    `,
  });

  // 12. 3-STEP OTP-FIRST SIGNUP (/01_public_web/signup.html — M-9 empty defaults, clear OTP on resend, pw rule!)
  out['01_public_web/signup.html'] = renderHtmlDocument({
    title: 'Create Account',
    bodyHtml: publicShell({
      active: 'home',
      content: `
      <div class="rx-container" style="max-width:540px;padding-top:42px;padding-bottom:48px;">
        <div class="card" style="padding:32px;box-shadow:0 16px 40px rgba(8,47,53,0.08);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
            <span class="badge badge-green">1 Unified Account · OTP-First</span>
            <a href="./login.html" onclick="if(window.rxOpenAuthModal){event.preventDefault();window.rxOpenAuthModal('login');}" class="rx-inline-link" style="font-size:12px;color:var(--jade);font-weight:700;text-decoration:none;">Already have an account? Log in</a>
          </div>
          <h1 class="rx-h2">Set up your account</h1>
          <p class="rx-muted" style="margin:6px 0 18px;">One profile for buying tickets and hosting events. Enter your email to receive a 6-digit verification code first.</p>

          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" class="btn btn-outline" style="width:100%;" onclick="completeUnifiedSignup('Google', true)">Continue with Google</button>
            <button type="button" class="btn btn-outline" style="width:100%;" onclick="completeUnifiedSignup('Apple', true)">Continue with Apple</button>
          </div>

          <div style="text-align:center;margin:16px 0;font-size:12px;color:var(--slate);">or verify with email OTP</div>

          <div class="field" style="margin-top:12px;">
            <label for="regEmailIn">Email address *</label>
            <input id="regEmailIn" class="input" type="email" maxlength="254" value="" placeholder="you@example.com" oninput="var t=document.getElementById('verEmailTxt');if(t)t.textContent=this.value||'your email'">
          </div>

          <div class="rx-inline-row" style="margin-top:16px;padding:12px 14px;border-radius:8px;background:var(--paper);border:1px solid var(--line);display:flex;flex-direction:column;gap:7px;font-size:12px;">
            <label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;"><input id="regTermsChk" type="checkbox"> <span><strong>Required:</strong> I agree to the Terms &amp; Privacy Notice.</span></label>
            <label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;"><input type="checkbox" id="regOptEmail"> <span>Optional: Event updates &amp; seasonal guides by email</span></label>
          </div>

          <button id="regSendOtpBtn" type="button" class="btn btn-lg btn-dark" style="width:100%;margin-top:18px;" onclick="sendVerifyOtpStep()">Send verification code &rarr;</button>

          <div id="regOtpStep" class="rx-inline-row" style="display:none;margin-top:20px;padding:20px;border-radius:10px;background:var(--paper);border:1px solid var(--line);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <strong style="font-size:15px;">Enter 6-digit verification code</strong>
              <span class="badge badge-gold mono">Sandbox: 123456</span>
            </div>
            <p class="rx-muted" style="margin:0 0 12px;font-size:12.5px;">Code queued for <strong id="verEmailTxt">your email</strong>.</p>
            <div class="rx-otp-spam-note" style="margin-bottom:14px;padding:10px 12px;border-radius:8px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;font-size:12px;line-height:1.45;">
              <strong>Check your Junk/Spam folder</strong> and mark our email as <em>Not Spam</em> so future tickets &amp; receipts arrive in your inbox.
            </div>
            <div class="field" style="margin-bottom:12px;">
              <label for="regOtpIn">6-digit verification code *</label>
              <input id="regOtpIn" type="text" inputmode="numeric" maxlength="6" class="input mono" placeholder="Enter 6-digit code (123456)">
            </div>
            <div id="regOtpErr" style="display:none;margin-bottom:10px;font-size:12px;color:#dc2626;font-weight:600;"></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-lg btn-dark" style="flex:1;" onclick="verifySignupOtpOnly()">Verify Code &rarr;</button>
              <button type="button" class="btn btn-outline" onclick="sendVerifyOtpStep(true)">Resend code</button>
            </div>
          </div>

          <div id="regProfileStep" class="rx-inline-row" style="display:none;margin-top:20px;padding:20px;border-radius:10px;background:var(--paper);border:1px solid var(--line);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <strong style="font-size:15px;">Complete your profile</strong>
              <span class="badge badge-green">✓ Email Verified</span>
            </div>
            <div class="grid-2" style="gap:12px;">
              <div class="field"><label for="regFirst">First name *</label><input id="regFirst" class="input" value="" placeholder="First name"></div>
              <div class="field"><label for="regLast">Last name *</label><input id="regLast" class="input" value="" placeholder="Last name"></div>
            </div>
            <div class="field" style="margin-top:12px;">
              <label for="regPhone">Telephone (ITU-T E.164) <span class="rx-subtle">(for SMS ticket delivery)</span></label>
              <input id="regPhone" class="input" type="tel" value="" placeholder="+447700900123">
            </div>
            <div class="field" style="margin-top:12px;margin-bottom:14px;">
              <label for="regPw">Set password <span class="rx-subtle">(optional — OTP sign-in always available)</span></label>
              <input id="regPw" class="input" type="password" value="" placeholder="Optional password (8+ chars)" oninput="valPw(this.value)">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;font-size:11.5px;">
                <span id="pwLen" class="rx-subtle">○ At least 8 characters</span>
                <span id="pwNum" class="rx-subtle">○ Includes a number</span>
                <span id="pwLet" class="rx-subtle">○ Includes a letter</span>
                <span id="pwSym" class="rx-subtle">○ Special character (!@#)</span>
              </div>
            </div>
            <button id="regCompleteBtn" type="button" class="btn btn-lg btn-dark" style="width:100%;" onclick="completeUnifiedSignup('Email OTP', false)">Complete Registration &amp; Continue &rarr;</button>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var signupQs = new URLSearchParams(window.location.search);
      window.valPw = function(v) {
        var isDark = document.documentElement.getAttribute('data-surface') === 'dark';
        [['pwLen', v.length >= 8, 'At least 8 characters'], ['pwNum', /\\d/.test(v), 'Includes a number'], ['pwLet', /[A-Za-z]/.test(v), 'Includes a letter'], ['pwSym', /[^A-Za-z0-9]/.test(v), 'Special character (!@#)']].forEach(function(r) {
          var el = document.getElementById(r[0]); if (!el) return;
          el.style.color = r[1] ? (isDark ? '#6ee7b7' : '#087448') : 'var(--slate)';
          el.textContent = (r[1] ? '✓ ' : '○ ') + r[2];
        });
      };
      function resolveSignupRole(email) {
        if (window.RoxselStore && window.RoxselStore.hasBoxOfficeForEmail && window.RoxselStore.hasBoxOfficeForEmail(email)) return 'organiser';
        var orders = (window.RoxselStore && window.RoxselStore.findOrdersByEmail) ? window.RoxselStore.findOrdersByEmail(email) : [];
        return (orders && orders.length > 0) ? 'buyer' : 'visitor';
      }
      window.sendVerifyOtpStep = function(isResend) {
        var terms = document.getElementById('regTermsChk');
        if (terms && !terms.checked) { window.rxToast('Please agree to the Terms & Privacy Notice first.', 'danger'); return; }
        var em = (document.getElementById('regEmailIn').value || '').trim();
        if (!em || em.indexOf('@') < 1) { window.rxToast('Please enter a valid email address.', 'danger'); return; }
        document.getElementById('verEmailTxt').textContent = em;
        document.getElementById('regOtpStep').style.display = 'block';
        document.getElementById('regSendOtpBtn').style.display = 'none';
        var otpIn = document.getElementById('regOtpIn');
        if (isResend && otpIn) otpIn.value = '';
        document.getElementById('regOtpErr').style.display = 'none';
        if (otpIn) otpIn.focus();
        window.rxToast(isResend ? 'New verification code sent (sandbox: 123456).' : 'Verification code queued (sandbox: 123456).', 'info');
      };
      window.verifySignupOtpOnly = function() {
        var otp = (document.getElementById('regOtpIn').value || '').trim();
        var errEl = document.getElementById('regOtpErr');
        if (otp !== '123456') {
          errEl.style.display = 'block'; errEl.textContent = 'Invalid 6-digit code. Enter sandbox code 123456.';
          window.rxToast('Invalid verification code.', 'danger'); return;
        }
        errEl.style.display = 'none';
        document.getElementById('regOtpStep').style.display = 'none';
        document.getElementById('regProfileStep').style.display = 'block';
        document.getElementById('regFirst').focus();
      };
      window.completeUnifiedSignup = function(provider, skipOtp) {
        if (!document.getElementById('regTermsChk').checked) { window.rxToast('Please agree to the Terms & Privacy Notice.', 'danger'); return; }
        var em = (document.getElementById('regEmailIn').value || '').trim();
        if (!em || em.indexOf('@') < 1) { window.rxToast('Please enter a valid email address.', 'danger'); return; }
        var pw = document.getElementById('regPw').value || '';
        if (!skipOtp && pw.length > 0 && (pw.length < 8 || !/\\d/.test(pw) || !/[A-Za-z]/.test(pw))) {
          window.rxToast('Password must be 8+ characters with at least one letter and one number (or leave blank for OTP sign-in).', 'danger');
          return;
        }
        var fn = (document.getElementById('regFirst').value || '').trim();
        var ln = (document.getElementById('regLast').value || '').trim();
        var phone = (document.getElementById('regPhone').value || '').trim();
        var role = resolveSignupRole(em);
        if (document.getElementById('regOptEmail').checked && window.RoxselStore) window.RoxselStore.subscribeNewsletter(em);
        if (window.RoxselStore) window.RoxselStore.loginUnified({ email: em, name: (fn + ' ' + ln).trim() || em.split('@')[0], phone: phone, termsAccepted: true, role: role, hasBoxOffice: role === 'organiser', provider: provider || 'Email OTP' });
        if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
        var next = signupQs.get('next');
        var dest = next === 'onboarding' ? './onboarding.html' : (role === 'organiser' ? '../02_organiser_studio/journey.html' : (role === 'buyer' ? ('./find-tickets.html?email=' + encodeURIComponent(em)) : './index.html'));
        setTimeout(function() { window.location.href = dest; }, 320);
      };
    `,
  });

  // 13. ORGANISER ONBOARDING (/01_public_web/onboarding.html)
  out['01_public_web/onboarding.html'] = renderHtmlDocument({
    title: 'Launch Your Box Office',
    bodyHtml: publicShell({
      active: 'host',
      content: `
      <div class="rx-container" style="max-width:960px;">
        <div style="margin-bottom:24px;">
          <h1 class="rx-h2">Launch your Box Office</h1>
          <p class="rx-muted" style="margin-top:6px;">Free events publish right away at £0 fees. Connect Stripe or BACS whenever you sell paid tickets.</p>
        </div>

        <div id="onbAuthGate" class="card" style="display:none;padding:28px;margin-bottom:24px;">
          <span class="badge badge-gold">Sign In Required Before Creating a Box Office</span>
          <h2 class="rx-h3" style="margin-top:8px;">Sign in or create your Roxsel account first</h2>
          <p class="rx-muted" style="margin:6px 0 16px;">Once verified, your new Box Office is linked to your account and tracked in Organiser Journey &amp; Readiness.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a href="./signup.html?next=onboarding" class="btn btn-dark">Create Account (OTP-First) &rarr;</a>
            <a href="./login.html?next=onboarding" class="btn btn-mint">Log in to continue &rarr;</a>
          </div>
        </div>

        <div id="onbSetupArea">
          <div class="grid-3" style="margin-bottom:24px;">
            <div class="card card-warm" style="border-color:var(--jade);"><span class="badge badge-gold">Step 1</span><h3 class="rx-h3" style="margin-top:8px;">Box Office Details</h3><p class="rx-subtle">Name, timezone &amp; currency</p></div>
            <div class="card"><span class="badge badge-slate">Step 2</span><h3 class="rx-h3" style="margin-top:8px;">Readiness Checklist</h3><p class="rx-subtle">Separate Free vs Paid verification</p></div>
            <div class="card"><span class="badge badge-green">Step 3</span><h3 class="rx-h3" style="margin-top:8px;">Go Live</h3><p class="rx-subtle">Publish &amp; welcome guests</p></div>
          </div>

          <div class="card" style="padding:30px;display:flex;flex-direction:column;gap:20px;">
            <div id="onbSignedInBanner" class="rx-inline-row" style="display:none;padding:10px 14px;border-radius:8px;background:var(--paper);border:1px solid var(--line);font-size:12.5px;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <span>Creating Box Office for <strong id="onbUserEmail"></strong></span>
              <span class="badge badge-green">Authenticated</span>
            </div>
            <div class="grid-2">
              <div class="field"><label for="onbOrgName">Organisation name *</label><input id="onbOrgName" class="input" value="Smoke Arts Charitable Trust"></div>
              <div class="field"><label for="onbOrgType">Organisation type *</label><select id="onbOrgType" class="select"><option>Registered Charity (-30% fee waiver)</option><option>Independent Promoter</option><option>Venue / Theatre</option><option>Community Group</option></select></div>
              <div class="field"><label for="rxTzSelect">Default Timezone (IANA)</label><select id="rxTzSelect" data-rx-tz-picker class="select"><option value="Europe/London">Europe/London</option><option value="Europe/Dublin">Europe/Dublin</option><option value="Europe/Paris">Europe/Paris</option><option value="Asia/Colombo">Asia/Colombo</option><option value="Asia/Kolkata">Asia/Kolkata</option><option value="America/New_York">America/New_York</option><option value="Australia/Sydney">Australia/Sydney</option></select></div>
              <div class="field"><label for="onbCurSel">Selling Currency (ISO 4217)</label><select id="onbCurSel" class="select"><option value="GBP">GBP (£)</option><option value="EUR">EUR (€)</option><option value="LKR">LKR (Rs)</option><option value="INR">INR (₹)</option><option value="USD">USD ($)</option><option value="AUD">AUD (A$)</option></select></div>
            </div>

            <div style="border-top:1px solid var(--line);padding-top:18px;">
              <h3 class="rx-h3" style="margin-bottom:12px;">Are all admission tickets free?</h3>
              <div class="grid-2">
                <label id="onbRadioFree" class="card card-mint" style="cursor:pointer;display:flex;gap:10px;align-items:flex-start;">
                  <input type="radio" name="onbMode" checked onclick="setOnbMode('free')">
                  <div><strong class="rx-inline-ok" style="color:#087448;">Yes — Free Admission (£0)</strong><div class="rx-muted" style="margin-top:4px;">£0 Roxsel fees and no card processor needed.</div></div>
                </label>
                <label id="onbRadioPaid" class="card" style="cursor:pointer;display:flex;gap:10px;align-items:flex-start;">
                  <input type="radio" name="onbMode" onclick="setOnbMode('paid')">
                  <div><strong>No — Includes Paid Tickets (<span data-rx-fee-payg>£0.50</span> GA · <span data-rx-fee-seat>£1.00</span> Seated)</strong><div class="rx-muted" style="margin-top:4px;">Flat fee per ticket; no prepaid credit purchases. Complete gateway before paid publish.</div></div>
                </label>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:10px;">
              <span id="onbHint" class="badge badge-green">Ready to track free-event readiness</span>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline" onclick="saveOnbCtx('../02_organiser_studio/journey.html')">Save &amp; View Journey Readiness</button>
                <button type="button" class="btn btn-gold" onclick="saveOnbCtx('../02_organiser_studio/index.html')">Enter Organiser Studio &rarr;</button>
              </div>
            </div>
          </div>
        </div>
      </div>`,
    }),
    scriptExtra: `
      var onbFreeMode = true;
      function syncOnbAuthGate() {
        var authed = !!(window.RoxselStore && window.RoxselStore.isAuthenticated('buyer'));
        document.getElementById('onbAuthGate').style.display = authed ? 'none' : 'block';
        document.getElementById('onbSetupArea').style.display = authed ? 'block' : 'none';
        if (authed) {
          var sess = window.RoxselStore.getSession('buyer') || {};
          document.getElementById('onbSignedInBanner').style.display = 'flex';
          document.getElementById('onbUserEmail').textContent = sess.email || 'user@example.com';
        }
      }
      window.setOnbMode = function(mode) {
        onbFreeMode = (mode === 'free');
        var el = document.getElementById('onbHint');
        el.className = onbFreeMode ? 'badge badge-green' : 'badge badge-gold';
        el.textContent = onbFreeMode ? 'Free events skip payment gateway setup' : 'Paid publishing requires Billing, Gateway & Payout steps';
      };
      window.saveOnbCtx = function(dest) {
        if (window.RoxselStore && !window.RoxselStore.isAuthenticated('buyer')) { syncOnbAuthGate(); return; }
        var orgName = (document.getElementById('onbOrgName').value || '').trim() || 'My Box Office';
        var tz = document.getElementById('rxTzSelect').value || 'Europe/London';
        var cur = document.getElementById('onbCurSel').value || 'GBP';
        sessionStorage.setItem('roxsel_studio_ctx', JSON.stringify({ orgName: orgName, tz: tz, isFree: onbFreeMode }));
        if (window.RoxselStore) {
          var sess = window.RoxselStore.getSession('buyer') || {};
          window.RoxselStore.saveBoxOffice({ name: orgName, currency: cur, freeOnly: onbFreeMode, markOrganisationComplete: true });
          window.RoxselStore.loginUnified({ email: sess.email || 'ops@smokearts.org', name: sess.name || orgName, org: orgName, role: 'organiser', hasBoxOffice: true, provider: 'Box Office Setup' });
        }
        window.location.href = dest;
      };
      syncOnbAuthGate();
      document.addEventListener('roxsel:authchange', syncOnbAuthGate);
    `,
  });

  // 14. MY ACCOUNT (/01_public_web/account.html — unified seamlessly inside publicShell + Buyer Portal sidebar!)
  out['01_public_web/account.html'] = renderHtmlDocument({
    title: 'My Account — Security & Profile',
    bodyHtml: publicShell({
      active: 'find',
      content: `
      <div class="rx-buyer-portal">
        <aside class="rx-buyer-side" aria-label="My Tickets navigation">
          <div class="rx-buyer-side-lbl">MY TICKETS</div>
          <div class="rx-buyer-side-links">
            <a href="./find-tickets.html">My orders</a>
            <a href="./priority-access.html">Priority access</a>
          </div>
          <div class="rx-buyer-side-div" aria-hidden="true"></div>
          <div class="rx-buyer-side-lbl">ACCOUNT &amp; SUPPORT</div>
          <div class="rx-buyer-side-links">
            <a href="./find-tickets.html?page=requests">Requests &amp; refunds</a>
            <a href="./account.html" class="is-active" aria-current="page">Security &amp; profile</a>
            <a href="./find-tickets.html?page=help">Help &amp; support</a>
          </div>
          <div class="rx-buyer-side-id">
            <span class="rx-buyer-verified-dot" aria-hidden="true">✓</span>
            <span id="accSideEmail">Signed in</span>
          </div>
        </aside>

        <section class="rx-buyer-shell">
          <div class="rx-buyer-intro">
            <div>
              <div class="rx-buyer-eyebrow">SECURITY &amp; PROFILE</div>
              <h1 id="accGreeting" class="rx-buyer-title">Welcome back</h1>
              <p class="rx-buyer-sub"><span id="accUserEmail" class="mono"></span> · Manage your profile, passkeys, bookings, and box office access.</p>
              <div id="accUserTypesBadges" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;"></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="./privacy-prefs.html" class="btn btn-sm btn-outline">Contact Preferences</a>
              <button type="button" class="btn btn-sm btn-danger" onclick="window.rxLogout&&window.rxLogout()">Sign out</button>
            </div>
          </div>

          <div class="grid-4" style="margin-bottom:20px;">
            <div class="card"><span class="badge badge-gold">Buyer Portal</span><h2 class="rx-h3" style="margin-top:8px;">My Tickets (<span id="accOrdCnt">0</span>)</h2><p class="rx-muted" style="margin:6px 0 12px;">QR &amp; EAN-13 passes.</p><a id="accTicketsBtn" href="./find-tickets.html" class="btn btn-sm btn-gold">Open My Tickets</a></div>
            <div class="card"><span class="badge badge-blue">Priority Access</span><h2 class="rx-h3" style="margin-top:8px;">Waitlist &amp; Offers</h2><p class="rx-muted" style="margin:6px 0 12px;">Event releases &amp; invites.</p><a href="./priority-access.html" class="btn btn-sm btn-outline">Priority Access &rarr;</a></div>
            <div class="card"><span id="accStudioBadge" class="badge badge-dark">Organiser Portal</span><h2 id="accStudioTitle" class="rx-h3" style="margin-top:8px;">Start selling free</h2><p id="accStudioDesc" class="rx-muted" style="margin:6px 0 12px;">£0 fees on free events.</p><a id="accStudioLink" href="./onboarding.html" class="btn btn-sm btn-dark">Create Box Office &rarr;</a></div>
            <div class="card"><span class="badge badge-green">Mobile Wallet</span><h2 class="rx-h3" style="margin-top:8px;">Buyer Mobile App</h2><p class="rx-muted" style="margin:6px 0 12px;">Offline QR &amp; EAN-13 wallet.</p><a href="../04_buyer_mobile_app/index.html" class="btn btn-sm btn-outline">Open Buyer App &rarr;</a></div>
          </div>

          <div class="grid-2" style="align-items:start;margin-bottom:20px;">
            <form class="card" style="display:flex;flex-direction:column;gap:12px;" onsubmit="event.preventDefault();saveProfileForm();">
              <h2 class="rx-h3">Personal Profile</h2>
              <div class="field"><label for="profName">Full name *</label><input id="profName" class="input" required placeholder="Your full name"></div>
              <div class="field"><label for="profEmail">Account email</label><input id="profEmail" type="email" maxlength="254" class="input" readonly></div>
              <div class="field"><label for="profPhone">Telephone (E.164)</label><input id="profPhone" type="tel" class="input" placeholder="+447700900123"></div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding-top:4px;">
                <a href="./privacy-prefs.html" class="rx-inline-link" style="font-size:12.5px;font-weight:700;color:var(--jade);text-decoration:none;">Communication preferences ↗</a>
                <button type="submit" class="btn btn-sm btn-primary">Save Profile</button>
              </div>
            </form>

            <div class="card">
              <h2 class="rx-h3" style="margin-bottom:14px;">Security, Passkeys &amp; Devices</h2>
              <div class="rx-table-wrap">
                <table class="rx-table">
                  <thead><tr><th>Device</th><th>Status</th><th>Last Active</th><th>Action</th></tr></thead>
                  <tbody>
                    <tr>
                      <td><strong id="devName1">MacBook / TouchID Passkey</strong>
                        <div id="devEditBox" style="display:none;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap;">
                          <input id="devNameInput" class="input" style="height:32px;font-size:12px;max-width:210px;" value="MacBook / TouchID Passkey">
                          <button type="button" class="btn btn-sm btn-gold" onclick="saveDeviceRename()">Save</button>
                          <button type="button" class="btn btn-sm btn-outline" onclick="cancelDeviceRename()">Cancel</button>
                        </div>
                      </td>
                      <td><span class="badge badge-green">Preferred Passkey</span></td>
                      <td class="tabular">Active now</td>
                      <td><button type="button" id="devRenameBtn" class="btn btn-sm btn-outline" onclick="openDeviceRename()">Rename</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="card">
            <h2 class="rx-h3" style="margin-bottom:14px;">Recent Bookings</h2>
            <div class="rx-table-wrap">
              <table class="rx-table">
                <thead><tr><th>Order #</th><th>Event</th><th>Amount</th><th>Pass</th></tr></thead>
                <tbody id="accOrdersBody"></tbody>
              </table>
            </div>
          </div>
        </section>
      </div>`,
    }),
    scriptExtra: `
      (function(){
        var st = (window.RoxselStore && window.RoxselStore.getState()) || {};
        var sess = (window.RoxselStore && window.RoxselStore.getSession('buyer')) || {};
        var email = sess.email || st.activeRoleEmail || '';
        var dispName = sess.name || (email ? email.split('@')[0] : 'Guest');
        document.getElementById('accGreeting').textContent = 'Welcome back, ' + dispName;
        document.getElementById('accUserEmail').textContent = email || 'Not signed in';
        var se = document.getElementById('accSideEmail'); if (se) se.textContent = email || 'Not signed in';
        var pn = document.getElementById('profName'); if (pn) pn.value = dispName;
        var pe = document.getElementById('profEmail'); if (pe) pe.value = email;
        var pp = document.getElementById('profPhone'); if (pp) pp.value = sess.phone || '';
        var userTypes = (window.RoxselStore && window.RoxselStore.getUserTypes()) || [];
        if (!userTypes.length) userTypes.push('visitor');
        var roleLabels = { visitor: 'Visitor', subscriber: 'Subscriber', buyer: 'Buyer', organiser: 'Organiser' };
        var roleClasses = { visitor: 'badge-slate', subscriber: 'badge-blue', buyer: 'badge-gold', organiser: 'badge-green' };
        document.getElementById('accUserTypesBadges').innerHTML = userTypes.map(function(rt) { return '<span class="badge ' + (roleClasses[rt] || 'badge-slate') + '">' + (roleLabels[rt] || rt) + '</span>'; }).join('');
        var isOrg = !!(sess.hasBoxOffice || sess.role === 'organiser' || userTypes.indexOf('organiser') >= 0 || (window.RoxselStore && window.RoxselStore.hasBoxOfficeForEmail(email)));
        if (isOrg) {
          var bo = window.RoxselStore.getBoxOffice();
          document.getElementById('accStudioBadge').className = 'badge badge-green';
          document.getElementById('accStudioBadge').textContent = 'Organiser Studio Active';
          document.getElementById('accStudioTitle').textContent = bo.name || 'Organiser Studio';
          document.getElementById('accStudioDesc').textContent = 'Journey Readiness, events, POS & reports.';
          document.getElementById('accStudioLink').textContent = 'Open Studio →';
          document.getElementById('accStudioLink').href = '../02_organiser_studio/index.html';
        }
        var orders = (email && window.RoxselStore) ? window.RoxselStore.findOrdersByEmail(email) : [];
        document.getElementById('accOrdCnt').textContent = String(orders.length);
        if (email) document.getElementById('accTicketsBtn').href = './find-tickets.html?email=' + encodeURIComponent(email);
        document.getElementById('accOrdersBody').innerHTML = orders.length
          ? orders.slice(0, 4).map(function(o) { return '<tr><td class="mono">#' + window.rxEsc(o.id) + '</td><td>' + window.rxEsc(o.eventName) + '</td><td class="tabular">' + window.rxEsc(o.totalText) + '</td><td><a href="./find-tickets.html?portal=1&email=' + encodeURIComponent(o.email) + '" class="btn btn-sm btn-outline">Manage</a></td></tr>'; }).join('')
          : '<tr><td colspan="4" class="rx-muted">No bookings yet. <a href="./events.html" class="rx-inline-link" style="color:var(--jade);font-weight:700;">Discover Events ↗</a></td></tr>';
      })();
      window.saveProfileForm = function() {
        var name = (document.getElementById('profName').value || '').trim();
        var phone = (document.getElementById('profPhone').value || '').trim();
        var email = (document.getElementById('profEmail').value || '').trim();
        if (window.RoxselStore && email) {
          var s = window.RoxselStore.getSession('buyer') || {};
          window.RoxselStore.loginUnified({ email: email, name: name || email.split('@')[0], phone: phone, role: s.role || 'buyer', hasBoxOffice: !!s.hasBoxOffice, provider: s.provider || 'Profile Update' });
          if (window.rxSyncHeaderAuth) window.rxSyncHeaderAuth();
          document.getElementById('accGreeting').textContent = 'Welcome back, ' + (name || email.split('@')[0]);
        }
        window.rxToast('Profile details saved.', 'success');
      };
      window.openDeviceRename = function() { document.getElementById('devName1').style.display='none'; document.getElementById('devRenameBtn').style.display='none'; document.getElementById('devEditBox').style.display='flex'; };
      window.saveDeviceRename = function() { var v=document.getElementById('devNameInput').value.trim(); if(v)document.getElementById('devName1').textContent=v; document.getElementById('devEditBox').style.display='none'; document.getElementById('devName1').style.display=''; document.getElementById('devRenameBtn').style.display=''; window.rxToast('Passkey device renamed.','success'); };
      window.cancelDeviceRename = function() { document.getElementById('devEditBox').style.display='none'; document.getElementById('devName1').style.display=''; document.getElementById('devRenameBtn').style.display=''; };
    `,
  });

  // 15. COMMUNICATION PREFERENCES (unified inside publicShell + Buyer Portal sidebar!)
  out['01_public_web/privacy-prefs.html'] = renderHtmlDocument({
    title: 'Communication Preferences',
    bodyHtml: publicShell({
      active: 'find',
      content: `
      <div class="rx-buyer-portal">
        <aside class="rx-buyer-side" aria-label="My Tickets navigation">
          <div class="rx-buyer-side-lbl">MY TICKETS</div>
          <div class="rx-buyer-side-links">
            <a href="./find-tickets.html">My orders</a>
            <a href="./priority-access.html">Priority access</a>
          </div>
          <div class="rx-buyer-side-div" aria-hidden="true"></div>
          <div class="rx-buyer-side-lbl">ACCOUNT &amp; SUPPORT</div>
          <div class="rx-buyer-side-links">
            <a href="./find-tickets.html?page=requests">Requests &amp; refunds</a>
            <a href="./account.html" class="is-active" aria-current="page">Security &amp; profile</a>
            <a href="./find-tickets.html?page=help">Help &amp; support</a>
          </div>
        </aside>
        <section class="rx-buyer-shell">
          <div class="rx-buyer-intro">
            <div>
              <div class="rx-buyer-eyebrow">PRIVACY &amp; COMMUNICATION</div>
              <h1 class="rx-buyer-title">Communication Preferences</h1>
              <p class="rx-buyer-sub">Choose how event hosts and Roxsel contact you. Saved changes apply across web and mobile.</p>
            </div>
            <a href="./account.html" class="btn btn-sm btn-outline">&larr; Back to Security &amp; Profile</a>
          </div>
          <div class="card" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--line);gap:10px;">
          <div><strong>Ticket Delivery &amp; Event Alerts</strong><div class="rx-subtle">Required for QR &amp; EAN-13 passes and schedule updates</div></div>
          <span class="badge badge-blue">Always Active</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--line);gap:10px;">
          <div><strong>Organiser Announcements (Email)</strong><div class="rx-subtle">New events and member presales</div></div>
          <label class="rx-switch"><input id="prEmailSw" type="checkbox" checked onchange="savePref('emailMarketing', this.checked)"><span class="rx-switch-track"></span></label>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--line);gap:10px;">
          <div><strong>SMS Entry Reminders</strong><div class="rx-subtle">Day-of-event gate directions via SMS</div></div>
          <label class="rx-switch"><input id="prSmsSw" type="checkbox" onchange="savePref('smsMarketing', this.checked)"><span class="rx-switch-track"></span></label>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div><strong>WhatsApp Event Updates</strong><div class="rx-subtle">Optional messaging opt-in</div></div>
          <label class="rx-switch"><input id="prWaSw" type="checkbox" onchange="savePref('whatsappMarketing', this.checked)"><span class="rx-switch-track"></span></label>
        </div>
      </div>
        </section>
      </div>`,
    }),
    scriptExtra: `
      var pr = (window.RoxselStore && window.RoxselStore.getState().privacy) || {};
      document.getElementById('prEmailSw').checked = !!pr.emailMarketing;
      document.getElementById('prSmsSw').checked = !!pr.smsMarketing;
      document.getElementById('prWaSw').checked = !!pr.whatsappMarketing;
      window.savePref = function(key, val) { var patch = {}; patch[key] = !!val; if (window.RoxselStore) window.RoxselStore.savePrivacy(patch); window.rxToast('Communication preference saved.', 'success'); };
    `,
  });

  // 16. BUYER MOBILE APP (Added Find My Tickets link!)
  out['04_buyer_mobile_app/index.html'] = renderHtmlDocument({
    title: 'Roxsel Buyer Mobile App',
    bodyHtml: `
    <header class="rx-studio-top">
      <div class="rx-studio-top-inner">
        <a class="rx-studio-brand" href="./index.html"><span style="background:#ffffff;border-radius:4px;padding:3px 7px;display:inline-flex;align-items:center;">${roxselWordmarkImg(true, 24)}</span><span style="color:#b8f2da;font-weight:700;font-size:13.5px;margin-left:4px;">Buyer Mobile App</span></a>
        <div class="rx-studio-right">
          ${workspaceSwitcherDropdown('buyer_app', true)}
          <a href="../01_public_web/find-tickets.html" class="btn btn-sm btn-outline">My Tickets Web</a>
          <a href="../01_public_web/events.html" class="btn btn-sm btn-mint">Discover Events</a>
        </div>
      </div>
    </header>
    <main id="mainContent" tabindex="-1" class="rx-studio-wrap">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:14px;margin-bottom:26px;">
        <div>
          <span class="badge badge-gold">Buyer Mobile Companion · Interface 3</span>
          <h1 class="rx-h2" style="margin-top:8px;">Ticket Wallet &amp; Passes</h1>
          <p class="rx-muted" style="margin-top:4px;">Dual-credential passes: cryptographic QR (<code>RXT1:</code>) plus BS ISO/IEC 15420 EAN-13 barcode (prefix <code>04</code>).</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="../01_public_web/find-tickets.html" class="btn btn-sm btn-outline">Find My Tickets</a>
          <a href="../01_public_web/account.html" class="btn btn-sm btn-outline">&larr; My Web Account</a>
        </div>
      </div>

      <div class="rx-vstory-wrap" style="margin-bottom:32px;">
        <div class="rx-phone-frame is-dark" style="padding:20px 18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid #285b5e;margin-bottom:16px;">
            <div><strong style="font-size:14.5px;">My Passes Wallet</strong><div style="font-size:11px;color:#b8f2da;" data-rx-tz-name>Europe/London</div></div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-sm btn-ghost-dark" style="height:28px;padding:0 10px;border:1px solid #3c706b;" onclick="stepMobPass(-1)" aria-label="Previous pass">&#8249;</button>
              <button type="button" class="btn btn-sm btn-ghost-dark" style="height:28px;padding:0 10px;border:1px solid #3c706b;" onclick="stepMobPass(1)" aria-label="Next pass">&#8250;</button>
            </div>
          </div>
          <div style="border-radius:12px;padding:18px 14px;background:linear-gradient(155deg,#15514f 0%,#0f454b 100%);border:1px solid #3c706b;text-align:center;">
            <span id="mobPassBadge" class="badge" style="background:#b8f2da;color:#082f35;">Pass 1</span>
            <h2 id="mobPassTitle" style="font-family:var(--serif);font-weight:400;color:#ffffff;font-size:20px;margin:10px 0 4px;">Autumn Gala &amp; Symphonic Sessions</h2>
            <p id="mobPassMeta" style="font-size:12.5px;color:#d6e4e0;margin:0 0 12px;">Seat B7 · Ananya Patel</p>
            <div id="mobPassCreds" class="rx-credential-strip" style="margin:0 auto 10px;width:fit-content;"></div>
            <div id="mobPassNum" class="mono" style="font-size:11.5px;color:#b8f2da;">Ticket #0000125</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px;">
            <button type="button" class="btn btn-sm btn-mint" onclick="window.rxToast('Apple / Google Wallet requires signed production pass credentials.', 'info')">Add to Wallet</button>
            <button type="button" class="btn btn-sm btn-ghost-dark" style="border:1px solid #3c706b;" onclick="window.rxToast('Transfer invite link copied (preview).', 'info')">Transfer Pass</button>
          </div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
          <div>
            <h2 class="rx-h3">Buyer App Standards</h2>
            <div class="grid-2" style="gap:12px;margin-top:14px;">
              <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);"><strong style="font-size:13.5px;">Clean QR Quiet Zone</strong><div class="rx-subtle" style="margin-top:4px;">Model 2, high contrast, zero inset logos or distortion.</div></div>
              <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);"><strong style="font-size:13.5px;">EAN-13 Barcode</strong><div class="rx-subtle" style="margin-top:4px;">13 digits printed below symbol; distinct from ticket number.</div></div>
              <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);"><strong style="font-size:13.5px;">Separate Identifiers</strong><div class="rx-subtle" style="margin-top:4px;">Order ID, Ticket #, EAN-13, and QR token never reused.</div></div>
              <div class="rx-inline-row" style="padding:14px;border-radius:9px;background:var(--paper);border:1px solid var(--line);"><strong style="font-size:13.5px;">Priority Access</strong><div class="rx-subtle" style="margin-top:4px;">Manage waitlist registrations directly from your account.</div></div>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:14px;">
            <button type="button" class="btn btn-sm btn-dark" onclick="stepMobPass(1)">Next Pass &#8250;</button>
            <a href="../01_public_web/find-tickets.html" class="btn btn-sm btn-outline">Manage in Web Wallet</a>
            <a href="../01_public_web/priority-access.html" class="btn btn-sm btn-outline">Priority Access</a>
            <a href="../01_public_web/seats.html" class="btn btn-sm btn-gold">Book More Seats ↗</a>
          </div>
        </div>
      </div>
    </main>`,
    scriptExtra: `
      var tickets = (window.RoxselStore && window.RoxselStore.getAllTickets()) || [];
      var mpIdx = 0;
      function renderPass() {
        if (!tickets.length) return;
        var t = tickets[mpIdx % tickets.length];
        document.getElementById('mobPassBadge').textContent = 'Pass ' + ((mpIdx % tickets.length) + 1) + ' of ' + tickets.length + (t.admitted ? ' · Checked In' : ' · Ready');
        document.getElementById('mobPassTitle').textContent = t.eventName;
        document.getElementById('mobPassMeta').textContent = t.label + ' · ' + t.attendee;
        document.getElementById('mobPassNum').textContent = 'Ticket #' + (t.ticketNumber || '0000125') + ' · Order #' + (t.orderId || 'RXT-2026-000125');
        document.getElementById('mobPassCreds').innerHTML = (window.rxRenderCleanQrSvg ? window.rxRenderCleanQrSvg(t.code, 98) : '') + (window.rxRenderEan13Svg ? window.rxRenderEan13Svg(t.barcode || '0400000000015', 148, 34) : '');
      }
      window.stepMobPass = function(d) { mpIdx = (mpIdx + d + tickets.length) % tickets.length; renderPass(); };
      renderPass();
    `,
  });

  return out;
}
