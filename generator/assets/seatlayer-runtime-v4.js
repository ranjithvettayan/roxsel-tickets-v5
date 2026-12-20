/**
 * Roxsel Tickets v5 — Fast Retina Canvas + Non-Blocking SeatLayer Cloud Runtime
 * Included cleanly in generator/assets/ so build-html-v3.mjs always ships it.
 */
(function() {
  window.rxFormatMoney = function(amount, currencyCode, freeZero) {
    var num = Number(amount || 0);
    if (num === 0 && freeZero) return 'FREE';
    var map = { GBP: '£', EUR: '€', USD: '$', AUD: 'A$', LKR: 'LKR ', INR: '₹' };
    var sym = map[currencyCode] || (currencyCode + ' ');
    return sym + num.toLocaleString('en-GB', { minimumFractionDigits: currencyCode === 'LKR' || currencyCode === 'INR' ? 0 : 2, maximumFractionDigits: 2 });
  };

  function rxLoadSeatLayerSdk(timeoutMs) {
    if (window.seatlayer && window.seatlayer.SeatPicker) {
      return Promise.resolve(window.seatlayer);
    }
    if (window.__rxSeatLayerSdkPromise) {
      return window.__rxSeatLayerSdkPromise;
    }
    window.__rxSeatLayerSdkPromise = new Promise(function(resolve, reject) {
      var settled = false;
      var sc = document.createElement('script');
      sc.src = 'https://cdn.seatlayer.io/seatlayer-js@1/seatlayer-buyer.js';
      sc.async = true;
      var timer = setTimeout(function() {
        if (settled) return;
        settled = true;
        window.__rxSeatLayerSdkPromise = null;
        try { sc.remove(); } catch (e) {}
        reject(new Error('CDN timed out'));
      }, timeoutMs || 5000);
      sc.onload = function() {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (window.seatlayer && window.seatlayer.SeatPicker) resolve(window.seatlayer);
        else { window.__rxSeatLayerSdkPromise = null; reject(new Error('SDK unavailable')); }
      };
      sc.onerror = function() {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        window.__rxSeatLayerSdkPromise = null;
        reject(new Error('CDN unreachable'));
      };
      document.head.appendChild(sc);
    });
    return window.__rxSeatLayerSdkPromise;
  }

  function rxPointInPoly(px, py, pts) {
    var inside = false;
    for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      var xi = pts[i].x, yi = pts[i].y;
      var xj = pts[j].x, yj = pts[j].y;
      var intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  window.rxMountSeatLayerV3 = function(hostEl, stageData, opts) {
    opts = opts || {};
    if (!hostEl) return null;
    var mountId = (hostEl.__rxMountId || 0) + 1;
    hostEl.__rxMountId = mountId;
    var isStale = function() { return hostEl.__rxMountId !== mountId; };

    var eventKey = (stageData && stageData._clonedFrom) || opts.eventKey || 'autumn-gala-2026';
    var publicKey = opts.publicKey || '';
    var onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : function() {};
    var onCheckout = typeof opts.onCheckout === 'function' ? opts.onCheckout : null;
    var onHoldChange = typeof opts.onHoldChange === 'function' ? opts.onHoldChange : null;

    var isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    var host = window.location.hostname || '';
    var isLocal = isHttp && (host === '127.0.0.1' || host === 'localhost' || host === '::1');
    var isNonLocalOrigin = isHttp && !isLocal;

    var ctrl = window.rxRenderSeatStageV3(hostEl, stageData, opts);

    if (!isHttp) {
      onStatus('offline', 'Instant 2D/3D Floorplan · Start node serve.mjs for Live Cloud holds');
      return ctrl;
    }
    if (!isLocal && !(isNonLocalOrigin && publicKey)) {
      onStatus('offline', 'Instant 2D/3D Floorplan Ready');
      return ctrl;
    }

    onStatus('offline', 'Interactive Map Ready · Connecting SeatLayer Cloud…');

    var sdkPromise = rxLoadSeatLayerSdk(8000);
    sdkPromise.catch(function() {});

    var fetchSession = function() {
      if (!isLocal) return Promise.resolve(null);
      var ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var t = setTimeout(function() { if (ac) ac.abort(); }, 3000);
      return fetch('/api/seatlayer/buyer-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventKey: eventKey, origin: window.location.origin }),
        signal: ac ? ac.signal : undefined
      })
        .then(function(r) { clearTimeout(t); return r.ok ? r.json() : null; })
        .catch(function() { clearTimeout(t); return null; });
    };

    fetchSession().then(function(sessionData) {
      if (isStale()) return;
      var hasToken = !!(sessionData && sessionData.token);
      if (!hasToken && !publicKey) {
        onStatus('offline', 'Local Interactive Map · Cloud keys not active');
        return;
      }

      sdkPromise.then(function(sl) {
        if (isStale()) return;
        if (ctrl && typeof ctrl.getSelected === 'function' && ctrl.getSelected().length > 0) {
          onStatus('offline', 'Local Interactive Map (Selection kept · Switch venue for Cloud)');
          return;
        }
        var cloudBox = document.createElement('div');
        cloudBox.style.cssText = 'width:100%;height:100%;position:absolute;inset:0;background:#082f35;opacity:0;pointer-events:none;transition:opacity 180ms ease;';
        hostEl.appendChild(cloudBox);

        var pickerCfg = {
          container: cloudBox,
          event: eventKey,
          enable3D: true,
          hideEventDetails: true,
          host: { testChip: false },
          theme: {
            mode: 'dark',
            modeMap: { dark: '#082f35' },
            accent: '#b8f2da',
            accentInk: '#082f35'
          },
          onSelectionChange: function(sel) {
            var seats = Array.isArray(sel) ? sel : (sel && sel.objects) || [];
            if (typeof opts.onSelectionChange === 'function') {
              opts.onSelectionChange(seats.map(function(s) {
                return { id: s.id || s.label, label: s.label || s.id, category: s.categoryLabel || s.category || 'Reserved', price: Number(s.price || 0) };
              }));
            }
          },
          onHoldChange: function(hold, seats, handoff) {
            if (onHoldChange) onHoldChange(hold, seats, handoff);
          },
          onCheckout: function(hold, seats, handoff) {
            if (onCheckout) onCheckout(handoff || hold, seats);
          }
        };
        if (hasToken) {
          pickerCfg.buyerAccessTokenProvider = function() {
            return Promise.resolve({ token: sessionData.token, expiresAt: sessionData.expiresAt });
          };
        } else {
          pickerCfg.publicKey = publicKey;
        }

        var picker = new sl.SeatPicker(pickerCfg);
        var renderDone = false;
        var renderTimer = setTimeout(function() {
          if (renderDone || isStale()) return;
          renderDone = true;
          try { cloudBox.remove(); } catch (e) {}
          onStatus('offline', 'Local Interactive Map (Cloud render timed out)');
        }, 10000);

        Promise.resolve(picker.render()).then(function() {
          if (renderDone || isStale()) {
            try { cloudBox.remove(); } catch (e) {}
            return;
          }
          renderDone = true;
          clearTimeout(renderTimer);
          Array.prototype.slice.call(hostEl.children).forEach(function(ch) {
            if (ch !== cloudBox) ch.remove();
          });
          cloudBox.style.position = 'relative';
          cloudBox.style.opacity = '1';
          cloudBox.style.pointerEvents = 'auto';

          ctrl._cloudPicker = picker;
          ctrl.isCloud = true;
          ctrl.set3D = function(v) {
            if (typeof picker.setBuyerView === 'function') picker.setBuyerView(v ? 'venue3d' : 'map');
          };
          ctrl.deselect = function(id) {
            if (typeof picker.deselectObjects === 'function') picker.deselectObjects([id]);
          };
          ctrl.bestAvailable = function(qty, catKey) {
            if (typeof picker.bestAvailable === 'function') return picker.bestAvailable(qty || 2, catKey);
          };
          ctrl.getHold = function() {
            return typeof picker.getCurrentHold === 'function' ? picker.getCurrentHold() : null;
          };
          onStatus('live', 'SeatLayer Cloud Live · Connected');
        }).catch(function(err) {
          if (renderDone || isStale()) return;
          renderDone = true;
          clearTimeout(renderTimer);
          try { cloudBox.remove(); } catch (e) {}
          onStatus('offline', 'Local Interactive Map (' + ((err && err.message) || 'Cloud fallback') + ')');
        });
      }).catch(function(err) {
        if (isStale()) return;
        onStatus('offline', 'Local Interactive Map (' + ((err && err.message) || 'CDN offline') + ')');
      });
    }).catch(function() {
      if (isStale()) return;
      onStatus('offline', 'Local Interactive Map Ready');
    });

    return ctrl;
  };

  window.rxRenderSeatStageV3 = function(hostEl, stageData, opts) {
    if (!hostEl || !stageData) return null;
    opts = opts || {};
    var is3D = !!opts.is3D;
    var currency = opts.currency || stageData.currency || 'GBP';
    var zoom = 1;
    var activeCatFilter = 'all';
    var selectedMap = {};
    var hoveredId = null;
    var catMap = {};
    (stageData.categories || []).forEach(function(c) { catMap[c.key] = c; });

    if (hostEl.__rxResizeObs) {
      try { hostEl.__rxResizeObs.disconnect(); } catch (e) {}
      hostEl.__rxResizeObs = null;
    }

    hostEl.innerHTML = '';
    hostEl.style.position = 'relative';
    hostEl.style.overflow = 'hidden';
    hostEl.style.background = '#082f35';
    hostEl.style.display = 'flex';
    hostEl.style.flexDirection = 'column';
    hostEl.style.justifyContent = 'space-between';

    var toolbar = document.createElement('div');
    toolbar.className = 'sl-toolbar';
    var chipsHtml = '<button type="button" class="sl-chip is-active" data-sl-catfilter="all">All Tiers</button>'
      + (stageData.categories || []).map(function(c) {
        var pTxt = window.rxFormatMoney(c.price, currency, true);
        return '<button type="button" class="sl-chip" data-sl-catfilter="' + c.key + '">'
          + '<span style="width:8px;height:8px;border-radius:50%;background:' + (c.color || '#b8f2da') + ';display:inline-block;"></span>'
          + c.label + ' · ' + pTxt + '</button>';
      }).join('');
    toolbar.innerHTML = '<div class="sl-chips">' + chipsHtml + '</div>'
      + '<div class="sl-zoom-ctrls">'
      +   '<button type="button" class="sl-zbtn" data-sl-zoom="-1" title="Zoom out">−</button>'
      +   '<button type="button" class="sl-zbtn" data-sl-zoom="1" title="Zoom in">+</button>'
      +   '<button type="button" class="sl-zbtn" data-sl-zoom="0" title="Reset view">Reset</button>'
      + '</div>';
    hostEl.appendChild(toolbar);

    var b = stageData.bounds || { x: -800, y: -400, w: 1600, h: 1200 };
    var wrap = document.createElement('div');
    wrap.style.cssText = 'flex:1 1 auto;width:100%;min-height:0;display:flex;align-items:center;justify-content:center;perspective:1100px;overflow:hidden;padding:10px;position:relative;';

    var stagePlane = document.createElement('div');
    stagePlane.style.cssText = 'width:100%;height:100%;position:relative;transition:transform 220ms ease;transform-origin:center 55%;';

    var canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block;cursor:default;';
    stagePlane.appendChild(canvas);

    var tooltip = document.createElement('div');
    tooltip.className = 'sl-tooltip';
    wrap.appendChild(stagePlane);
    wrap.appendChild(tooltip);
    hostEl.appendChild(wrap);

    var seatRadius = b.w > 5000 ? 11 : b.w > 3000 ? 8.5 : 7.5;
    var seats = [];
    (stageData.rows || []).forEach(function(row) {
      var cat = catMap[row.categoryKey] || {};
      var fill = cat.color || '#35676b';
      var price = typeof cat.price === 'number' ? cat.price : 60;
      var rowCode = (row.label && row.label.charCodeAt(0)) || 65;
      (row.pts || []).forEach(function(pt, idx) {
        var sold = ((idx + rowCode) % 19 === 0);
        seats.push({
          x: pt[0], y: pt[1], r: seatRadius,
          id: row.label + '-' + pt[2],
          catKey: row.categoryKey || 'standard',
          catLabel: cat.label || 'Reserved',
          price: price, fill: fill, sold: sold
        });
      });
    });

    var areas = (stageData.areas || []).map(function(ar) {
      var cat = catMap[ar.categoryKey] || {};
      return {
        points: ar.points && ar.points.length >= 3 ? ar.points : null,
        center: ar.center || null,
        radius: Math.max(18, ar.radius || 26),
        id: ar.label || ar.id,
        catKey: ar.categoryKey || (ar.points ? 'ga' : 'vip'),
        catLabel: cat.label || (ar.points ? 'Standing Zone' : 'VIP Table'),
        price: cat.price != null ? Number(cat.price) : (ar.points ? 35 : 110),
        fill: cat.color || '#D97706'
      };
    });

    var view = { scale: 1, offX: 0, offY: 0, cssW: 800, cssH: 540 };
    var ctx = canvas.getContext('2d');
    var rafPending = false;

    function applyTransform() {
      if (is3D) {
        stagePlane.style.transform = 'rotateX(44deg) scale(' + (0.9 * zoom).toFixed(2) + ')';
        stagePlane.style.filter = 'drop-shadow(0 22px 26px rgba(0,0,0,0.55))';
      } else {
        stagePlane.style.transform = zoom === 1 ? 'none' : ('scale(' + zoom.toFixed(2) + ')');
        stagePlane.style.filter = 'none';
      }
    }

    function draw() {
      rafPending = false;
      if (!ctx) return;
      var rect = stagePlane.getBoundingClientRect();
      var w = Math.max(120, Math.round(canvas.clientWidth || rect.width || 800));
      var h = Math.max(120, Math.round(canvas.clientHeight || rect.height || 540));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      view.cssW = w; view.cssH = h;
      var pad = 16;
      view.scale = Math.min((w - pad * 2) / (b.w || 1), (h - pad * 2) / (b.h || 1));
      view.offX = (w - b.w * view.scale) / 2 - b.x * view.scale;
      view.offY = (h - b.h * view.scale) / 2 - b.y * view.scale;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.translate(view.offX, view.offY);
      ctx.scale(view.scale, view.scale);

      ctx.fillStyle = 'rgba(21, 81, 79, 0.42)';
      ctx.strokeStyle = 'rgba(184, 242, 218, 0.28)';
      ctx.lineWidth = Math.max(3, b.w * 0.002);
      (stageData.sections || []).forEach(function(sec) {
        if (!sec.outline || sec.outline.length < 3) return;
        ctx.beginPath();
        ctx.moveTo(sec.outline[0].x, sec.outline[0].y);
        for (var i = 1; i < sec.outline.length; i++) ctx.lineTo(sec.outline[i].x, sec.outline[i].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      (stageData.shapes || []).forEach(function(sh) {
        ctx.save();
        ctx.fillStyle = sh.fill || '#15514f';
        ctx.strokeStyle = '#b8f2da';
        ctx.lineWidth = Math.max(3, b.w * 0.0025);
        ctx.beginPath();
        if (sh.kind === 'ellipse') {
          ctx.ellipse((sh.x || 0) + (sh.width || 0) / 2, (sh.y || 0) + (sh.height || 0) / 2, (sh.width || 0) / 2, (sh.height || 0) / 2, 0, 0, Math.PI * 2);
        } else if (sh.points && sh.points.length >= 3) {
          ctx.moveTo(sh.points[0].x, sh.points[0].y);
          for (var k = 1; k < sh.points.length; k++) ctx.lineTo(sh.points[k].x, sh.points[k].y);
          ctx.closePath();
        } else {
          var sx0 = sh.x || 0, sy0 = sh.y || 0, sw = sh.width || 80, shh = sh.height || 40;
          if (sh.rotation) {
            ctx.translate(sx0 + sw / 2, sy0 + shh / 2);
            ctx.rotate(sh.rotation * Math.PI / 180);
            ctx.rect(-sw / 2, -shh / 2, sw, shh);
          } else {
            ctx.rect(sx0, sy0, sw, shh);
          }
        }
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        if (sh.label && sh.role === 'stage') {
          ctx.save();
          ctx.fillStyle = '#b8f2da';
          ctx.font = '700 ' + Math.round(Math.max(24, b.w * 0.024)) + 'px Manrope, Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(sh.label, (sh.x || 0) + (sh.width || 0) / 2, (sh.y || 0) + (sh.height || 0) / 2);
          ctx.restore();
        }
      });

      areas.forEach(function(ar) {
        var isSel = !!selectedMap[ar.id];
        var match = activeCatFilter === 'all' || ar.catKey === activeCatFilter || isSel;
        ctx.save();
        if (ar.points) {
          ctx.beginPath();
          ctx.moveTo(ar.points[0].x, ar.points[0].y);
          for (var p = 1; p < ar.points.length; p++) ctx.lineTo(ar.points[p].x, ar.points[p].y);
          ctx.closePath();
          ctx.fillStyle = isSel ? '#e6e3f5' : ar.fill;
          ctx.globalAlpha = match ? (isSel ? 0.65 : 0.28) : 0.08;
          ctx.fill();
          ctx.globalAlpha = match ? 1 : 0.16;
          ctx.strokeStyle = isSel ? '#b8f2da' : ar.fill;
          ctx.lineWidth = Math.max(3, b.w * (isSel ? 0.004 : 0.0025));
          ctx.stroke();
        } else if (ar.center) {
          ctx.beginPath();
          ctx.arc(ar.center.x, ar.center.y, ar.radius, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? '#e6e3f5' : ar.fill;
          ctx.globalAlpha = match ? (isSel ? 0.96 : 0.84) : 0.16;
          ctx.fill();
          ctx.strokeStyle = isSel ? '#b8f2da' : '#ffffff';
          ctx.lineWidth = Math.max(2, b.w * (isSel ? 0.0035 : 0.002));
          ctx.stroke();
        }
        ctx.restore();
      });

      var pi2 = Math.PI * 2;
      for (var i = 0; i < seats.length; i++) {
        var s = seats[i];
        var isPicked = !!selectedMap[s.id];
        if (s.sold) {
          ctx.globalAlpha = 0.42;
          ctx.fillStyle = '#1c4a4e';
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, pi2);
          ctx.fill();
          continue;
        }
        var active = activeCatFilter === 'all' || s.catKey === activeCatFilter || isPicked;
        ctx.globalAlpha = active ? 1 : 0.16;
        ctx.fillStyle = isPicked ? '#e6e3f5' : s.fill;
        ctx.beginPath();
        ctx.arc(s.x, s.y, isPicked || s.id === hoveredId ? s.r * 1.18 : s.r, 0, pi2);
        ctx.fill();
        if (isPicked || s.id === hoveredId) {
          ctx.strokeStyle = '#b8f2da';
          ctx.lineWidth = Math.max(2, s.r * 0.45);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    function scheduleDraw() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(draw);
    }

    function screenToStage(ev) {
      var rect = canvas.getBoundingClientRect();
      var wRect = wrap.getBoundingClientRect();
      var relX = ((ev.clientX - rect.left) / (rect.width || 1)) * view.cssW;
      var relY = ((ev.clientY - rect.top) / (rect.height || 1)) * view.cssH;
      return {
        sx: (relX - view.offX) / (view.scale || 1),
        sy: (relY - view.offY) / (view.scale || 1),
        wrapX: ev.clientX - wRect.left,
        wrapY: ev.clientY - wRect.top
      };
    }

    function hitTest(sx, sy) {
      var hitPad = Math.max(seatRadius * 1.65, 8 / (view.scale || 1));
      var best = null;
      var bestDist = hitPad * hitPad;
      for (var i = 0; i < seats.length; i++) {
        var s = seats[i];
        if (s.sold) continue;
        var dx = s.x - sx, dy = s.y - sy;
        var d2 = dx * dx + dy * dy;
        if (d2 <= bestDist) { bestDist = d2; best = s; }
      }
      if (best) return best;
      for (var j = areas.length - 1; j >= 0; j--) {
        var ar = areas[j];
        if (ar.center) {
          var adx = ar.center.x - sx, ady = ar.center.y - sy;
          if (adx * adx + ady * ady <= ar.radius * ar.radius) return ar;
        } else if (ar.points && rxPointInPoly(sx, sy, ar.points)) {
          return ar;
        }
      }
      return null;
    }

    function notify() {
      if (typeof opts.onSelectionChange === 'function') {
        opts.onSelectionChange(Object.keys(selectedMap).map(function(k) { return selectedMap[k]; }));
      }
    }

    function toggleItem(item) {
      if (!item) return;
      if (selectedMap[item.id]) delete selectedMap[item.id];
      else selectedMap[item.id] = { id: item.id, label: item.id, category: item.catLabel, price: item.price };
      scheduleDraw();
      notify();
    }

    canvas.addEventListener('click', function(ev) {
      var p = screenToStage(ev);
      var hit = hitTest(p.sx, p.sy);
      if (hit) { ev.stopPropagation(); toggleItem(hit); }
    });

    canvas.addEventListener('mousemove', function(ev) {
      var p = screenToStage(ev);
      var hit = hitTest(p.sx, p.sy);
      if (!hit) {
        canvas.style.cursor = 'default';
        tooltip.style.display = 'none';
        if (hoveredId !== null) { hoveredId = null; scheduleDraw(); }
        return;
      }
      canvas.style.cursor = 'pointer';
      if (hoveredId !== hit.id) { hoveredId = hit.id; scheduleDraw(); }
      var wRect = wrap.getBoundingClientRect();
      tooltip.innerHTML = '<strong>Seat ' + hit.id + '</strong> · ' + hit.catLabel + ' · <span style="color:#176b65;font-weight:700;">' + window.rxFormatMoney(hit.price, currency, true) + '</span>';
      tooltip.style.display = 'block';
      tooltip.style.left = Math.min(wRect.width - 210, Math.max(8, p.wrapX + 12)) + 'px';
      tooltip.style.top = Math.max(8, p.wrapY - 34) + 'px';
    });

    canvas.addEventListener('mouseleave', function() {
      tooltip.style.display = 'none';
      if (hoveredId !== null) { hoveredId = null; scheduleDraw(); }
    });

    toolbar.addEventListener('click', function(ev) {
      var catBtn = ev.target.closest('[data-sl-catfilter]');
      if (catBtn) {
        activeCatFilter = catBtn.getAttribute('data-sl-catfilter') || 'all';
        toolbar.querySelectorAll('[data-sl-catfilter]').forEach(function(b2) { b2.classList.toggle('is-active', b2 === catBtn); });
        scheduleDraw();
        return;
      }
      var zBtn = ev.target.closest('[data-sl-zoom]');
      if (zBtn) {
        var dir = parseInt(zBtn.getAttribute('data-sl-zoom') || '0', 10);
        if (dir === 0) zoom = 1;
        else zoom = Math.min(2.4, Math.max(0.75, +(zoom + dir * 0.25).toFixed(2)));
        applyTransform();
      }
    });

    var leg = document.createElement('div');
    leg.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:space-between;padding:9px 14px;background:#0e3d44;border-top:1px solid #285b5e;font:600 11.5px Inter,sans-serif;color:#ffffff;flex-shrink:0;';
    leg.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;">'
      + '<span style="display:inline-flex;align-items:center;gap:5px;color:#b8f2da;"><span style="width:9px;height:9px;border-radius:50%;background:#e6e3f5;border:1.5px solid #b8f2da;"></span>Selected</span>'
      + '<span style="display:inline-flex;align-items:center;gap:5px;color:#b5d3cc;"><span style="width:9px;height:9px;border-radius:50%;background:#1c4a4e;border:1px solid #5c8985;"></span>Unavailable</span>'
      + '<span>' + seats.length.toLocaleString('en-GB') + ' seats · Click or hover any seat</span></div>'
      + '<span style="color:#b8f2da;font-family:DejaVu Sans Mono,monospace;" data-sl-leg-mode="1">' + (is3D ? '3D Elevation View' : '2D Floorplan') + '</span>';
    hostEl.appendChild(leg);

    applyTransform();
    draw();

    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function() { scheduleDraw(); });
      ro.observe(wrap);
      hostEl.__rxResizeObs = ro;
    }

    return {
      set3D: function(next3D) {
        is3D = !!next3D;
        applyTransform();
        var tag = leg.querySelector('[data-sl-leg-mode]');
        if (tag) tag.textContent = is3D ? '3D Elevation View' : '2D Floorplan';
      },
      deselect: function(sid) {
        if (selectedMap[sid]) {
          delete selectedMap[sid];
          scheduleDraw();
          notify();
        }
      },
      bestAvailable: function(qty) {
        qty = qty || 2;
        var count = 0;
        for (var i = 0; i < seats.length && count < qty; i++) {
          var s = seats[i];
          if (!s.sold && !selectedMap[s.id] && (activeCatFilter === 'all' || s.catKey === activeCatFilter)) {
            selectedMap[s.id] = { id: s.id, label: s.id, category: s.catLabel, price: s.price };
            count++;
          }
        }
        if (count > 0) { scheduleDraw(); notify(); }
      },
      getSelected: function() { return Object.keys(selectedMap).map(function(k) { return selectedMap[k]; }); }
    };
  };
})();
