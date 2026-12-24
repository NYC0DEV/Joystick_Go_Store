(function () {
  if (document.getElementById('jgsUiCss')) return;
  var B = ''; for (var i = 0; i < 12; i++) B += ':not(#z' + i + ')';
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  var css = `
P [class*="version-badge"]{background:#12102a!important;border:1px solid rgba(139,92,246,.72)!important;color:#ded3ff!important;-webkit-text-fill-color:#ded3ff!important;border-radius:999px!important}
P .card:not(.jgs-skel-card){position:relative!important}
P .card:not(.jgs-skel-card)::after{content:""!important;display:block!important;position:absolute!important;inset:0!important;border-radius:inherit!important;background:transparent!important;pointer-events:none!important}
P .card:not(.jgs-skel-card):is(:hover,:active,:focus-within)::after{background:rgba(139,92,246,.12)!important}
P :is(.contact-card,.editor-dialog){display:flex!important;flex-direction:column!important;max-height:calc(100dvh - 24px)!important;overflow-y:auto!important}
P :is(.contact-card,.editor-dialog)>*{flex-shrink:0!important}
P :is(.contact-card,.editor-dialog)>:is(.editor-body,.notifications-scroll){flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important}
P :is(.editor-actions,.edit-progress-actions,.notifications-footer,.jgs-shot-crop-actions){position:sticky!important;bottom:0!important;z-index:20!important;background:#111426!important;padding-top:12px!important;padding-bottom:max(12px,env(safe-area-inset-bottom))!important;margin-bottom:0!important}
P .media-pair{display:grid!important;grid-template-columns:minmax(110px,190px) minmax(0,1fr)!important;gap:12px!important;align-items:start!important}
P .media-pair>*{min-width:0!important;margin:0!important}
P .media-pair .image-frame{width:100%!important;height:auto!important;min-height:0!important;aspect-ratio:1!important}
P .media-pair .art-change-btn{width:100%!important}
P :is(.image-frame-editable,.jgs-shot-add-tile){position:relative!important;cursor:pointer!important;border:1.5px dashed rgba(167,139,250,.55)!important;border-radius:14px!important}
P .image-frame-editable::after{content:"+"!important;display:grid!important;place-items:center!important;position:absolute!important;inset:auto!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:44px!important;height:44px!important;border-radius:50%!important;background:rgba(124,58,237,.45)!important;color:#fff!important;font-size:26px!important;pointer-events:none!important}
.jgs-preview{position:fixed;inset:0;z-index:130000;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(3,4,11,.85)}
.jgs-preview-card{display:flex;flex-direction:column;width:min(560px,100%);max-height:calc(100dvh - 24px);background:#111426;color:#f7f7ff;border:1px solid rgba(167,139,250,.3);border-radius:18px;overflow:hidden}
.jgs-preview header,.jgs-preview footer{display:flex;justify-content:space-between;align-items:center;gap:9px;padding:14px 16px;padding-bottom:max(14px,env(safe-area-inset-bottom))}
P .card-version-badge{display:inline-flex!important;align-items:center!important;justify-content:center!important;position:absolute!important;top:12px!important;right:12px!important;left:auto!important;width:auto!important;min-width:0!important;height:auto!important;min-height:0!important;margin:0!important;padding:3px 9px!important;font-size:10px!important;font-weight:800!important;letter-spacing:.04em!important;line-height:15.5px!important;box-shadow:0 5px 16px rgba(0,0,0,.35)!important}
P .edit-media-pair{display:grid!important;grid-template-columns:minmax(0,42%) minmax(0,1fr)!important;gap:12px!important;align-items:start!important}
P .edit-media-pair>.edit-media-col{min-width:0!important;margin:0!important}
P .edit-media-pair>.edit-media-col:last-child{order:-1!important}
P .edit-media-pair :is(.editor-artwork,.artwork-actions){display:flex!important;flex-direction:column!important;gap:8px!important;min-width:0!important;padding:4px!important}
P .edit-media-pair .artwork-actions .btn{width:100%!important}
P .jgs-tap{position:relative!important;width:100%!important;aspect-ratio:1!important;cursor:pointer!important}
P .jgs-tap>img{width:100%!important;height:100%!important;object-fit:cover!important}
P .jgs-tap::after{content:"+";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(124,58,237,.45);color:#fff;font-size:26px;pointer-events:none}
P :is(.media-pair,.edit-media-pair) .jgs-shot-row{display:flex!important;flex-direction:column!important;gap:10px!important;overflow:visible!important}
P :is(.media-pair,.edit-media-pair) :is(.jgs-shot-tile,.jgs-shot-add-tile){flex:none!important;width:100%!important;height:auto!important;min-height:0!important;aspect-ratio:16/9!important}
P .jgs-shot-add-tile{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:5px!important;padding:6px!important;font-size:12px!important;overflow:hidden!important}
P .jgs-shot-add-plus{width:32px!important;height:32px!important}
P .jgs-shot-tile{touch-action:none!important;cursor:grab!important;user-select:none!important;-webkit-user-select:none!important;-webkit-touch-callout:none!important}
P .jgs-cw{display:flex!important;flex-direction:column!important;width:min(560px,100%)!important;max-height:calc(100dvh - 24px)!important;overflow-y:auto!important;padding:0!important;background:#111426!important;border:1px solid rgba(167,139,250,.3)!important;border-radius:18px!important}
P .jgs-cw>*{flex:0 0 auto!important}
P .jgs-cw>:is(.jgs-window-heading,.editor-head){display:flex!important;align-items:center!important;gap:12px!important;margin:0!important;padding:14px 16px!important}
P .jgs-cw :is(.jgs-window-heading-copy,.jgs-window-head-copy){flex:1!important;min-width:0!important}
P .jgs-cw h2{margin:0!important;font-size:18px!important}
P .jgs-cw p{margin:2px 0!important;font-size:11px!important;color:#969ab6!important}
P .jgs-cw .eyebrow{color:#a78bfa!important;font-weight:800!important}
P .jgs-cw :is(.jgs-x,.editor-close){flex:0 0 36px!important;width:36px!important;height:36px!important;border-radius:10px!important;border:1px solid #393b56!important;background:#1b1e35!important;color:#fff!important;font-size:20px!important}
P .jgs-cw>.editor-body{padding:0!important;overflow:visible!important}
P .jgs-cw .crop-stage{width:auto!important;height:auto!important;aspect-ratio:auto!important;margin:0 16px 14px!important}
P .jgs-cw .crop-stage canvas{width:100%!important;height:auto!important;touch-action:none}
P .jgs-cw .crop-controls{display:grid!important;gap:10px!important;margin:0!important;padding:0 16px 14px!important}
P .jgs-cw .crop-controls label{display:grid!important;grid-template-columns:90px 1fr!important;align-items:center!important;margin:0!important;font-size:12px!important}
P .jgs-cw .crop-controls input{width:100%!important}
P .jgs-cw :is(.crop-actions,.editor-actions){display:flex!important;justify-content:flex-end!important;gap:9px!important;margin:auto 0 0!important;padding:12px 16px max(12px,env(safe-area-inset-bottom))!important;position:sticky!important;bottom:0!important;background:#111426!important}
P .jgs-cw :is(.crop-actions,.editor-actions) button{min-height:42px!important;padding:8px 15px!important;border-radius:10px!important;border:1px solid #393b56!important;background:#1b1e35!important;color:#fff!important}
P .jgs-cw :is(.crop-actions,.editor-actions) button.primary{background:linear-gradient(110deg,#7139d5,#5948d6)!important}
.jgs-pv{width:min(980px,100%);height:calc(100dvh - 24px)}.jgs-pv iframe{flex:1;width:100%;border:0}
.jgs-preview .jgs-x{width:36px;height:36px;border-radius:10px;border:1px solid #393b56;background:#1b1e35;color:#fff;font-size:20px}
@media(max-width:800px){
P :is(.contact-overlay,.editor-overlay,.jgs-shot-crop,#cropModal){padding:0!important}
P :is(.contact-card,.editor-dialog,.jgs-shot-crop-card,.jgs-cw){width:100vw!important;max-width:100vw!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;border-radius:0!important;box-sizing:border-box!important}
.jgs-preview{padding:0}.jgs-preview-card{width:100%;height:100dvh;max-height:100dvh;border-radius:0}}`;
  var s = mk('style'); s.id = 'jgsUiCss'; s.textContent = css.replace(/\bP /g, 'html body' + B + ' '); document.head.appendChild(s);

  var clone = mk('style'); document.head.appendChild(clone);
  var OLD = /#(grid|searchResults)(?![\w-])[^,]*[ >]\.card(?!\w)/;
  function walk(owner) {
    var out = '';
    for (var i = owner.cssRules.length - 1; i >= 0; i--) {
      var r = owner.cssRules[i], q = r.selectorText;
      if (q) {
        if (!/\.card(?!\w)/.test(q) || /jgs-sk/.test(q)) continue;
        if (/#apps(?![\w-])/.test(q)) {
          if (!/#(grid|searchResults)(?![\w-])/.test(q)) out = ['#grid', '#searchResults', '.more-grid'].map(function (t) { return q.replace(/#apps(?![\w-])/g, t + B); }).join(',') + '{' + r.style.cssText + '}' + out;
        } else if (OLD.test(q)) owner.deleteRule(i);
      } else if (r.cssRules) {
        var inner = walk(r);
        if (inner) out = (r.media ? '@media ' + r.media.mediaText + '{' + inner + '}' : inner) + out;
      }
    }
    return out;
  }
  function hasProfile(sh) { try { return Array.prototype.some.call(sh.cssRules, function (r) { return /#apps[^{},]*\.card/.test(r.cssText); }); } catch (e) { return false; } }
  function cards() {
    if (!Array.prototype.some.call(document.styleSheets, hasProfile)) return;
    var out = '';
    Array.prototype.forEach.call(document.styleSheets, function (sh) { if (sh.ownerNode !== clone) try { out += walk(sh); } catch (e) {} });
    clone.textContent = out;
  }

  function esc(v) { return String(v).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function ic(n) { return '<i class="fa-solid fa-' + n + '"></i> '; }
  function preview(scope) {
    function q(sel) { return scope.querySelector(sel); }
    function val(sel, d) { var e = q(sel); return esc((e && e.value.trim()) || d); }
    function fact(k, v) { return '<div class="quick-fact"><small>' + k + '</small><strong>' + v + '</strong></div>'; }
    var art = q('#artworkPreviewFrame img[src]:not([src=""]),#editImagePreview[src]:not([src=""])'), cs = q('select[id*="category" i]'), z = q('#zipFile,#editZipFile');
    var cat = esc(cs && cs.selectedOptions[0] ? cs.selectedOptions[0].textContent : 'Game');
    var size = z && z.files[0] ? (z.files[0].size / 1048576).toFixed(1) + ' MB' : '\u2014';
    var T = val('input[id*="title" i]', 'Untitled application'), V = val('input[id*="version" i]', '1.0'), D = val('textarea[id*="description" i]', 'No description available.');
    var shots = Array.prototype.map.call(scope.querySelectorAll('.jgs-shot-thumb'), function (t) { return '<button class="jgs-public-shot" type="button"><img src="' + esc(t.src) + '" alt=""></button>'; }).join('');
    var html = '<section class="app-hero"><div class="app-cover">' + (art ? '<img src="' + esc(art.src) + '" alt="">' : ic('gamepad')) + '</div><div class="app-hero-copy"><h1>' + T + ' <span class="app-hero-version-badge">v' + V + '</span></h1><div class="by">by <a>you</a></div><div class="stats"><span>' + ic('download') + '<strong>0</strong> downloads</span><span>' + ic('hard-drive') + '<strong>' + size + '</strong></span></div><div class="actions"><button class="btn primary">' + ic('download') + 'Download</button><button class="btn">' + ic('user-group') + 'More by author</button></div></div></section>'
      + '<nav class="detail-tabs"><button class="detail-tab is-active"><i class="fa-regular fa-file-lines"></i><span>Overview</span></button><button class="detail-tab">' + ic('list-check') + '<span>Details</span></button></nav>'
      + '<section class="detail-section"><div class="section-heading"><div><h2>Overview</h2><p>About this application</p></div></div><div class="detail-card"><div class="lbl">Description</div><div class="desc">' + D + '</div></div>'
      + (shots ? '<div class="detail-card jgs-shots-card"><div class="lbl">Screenshots</div><div class="jgs-public-shots">' + shots + '</div></div>' : '')
      + '<div class="quick-facts">' + fact('Category', cat) + fact('Version', V) + fact('Downloads', 0) + fact('File size', size) + '</div></section>';
    var o = mk('div', 'jgs-preview'), c = mk('section', 'jgs-preview-card jgs-pv'), h = mk('header'), x = mk('button', 'jgs-x', '\u00d7'), f = mk('iframe');
    x.type = 'button'; x.setAttribute('aria-label', 'Close preview'); f.title = 'App page preview'; f.setAttribute('sandbox', 'allow-same-origin');
    h.append(mk('strong', '', 'App page preview'), x); c.append(h, f); o.appendChild(c); document.body.appendChild(o);
    function done() { o.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') done(); }
    x.onclick = done; o.onclick = function (e) { if (e.target === o) done(); }; document.addEventListener('keydown', key); x.focus();
    function text(r) { if (!r.ok) throw 0; return r.text(); }
    fetch('/content/web/index.html').then(text).catch(function () { return fetch('/').then(text); }).then(function (t) {
      var P = new DOMParser(), tpl = P.parseFromString(t, 'text/html').getElementById('tpl-app');
      var d = P.parseFromString(tpl.textContent.replace(/<\\\//g, '</'), 'text/html');
      var card = d.getElementById('appCard'); card.removeAttribute('aria-busy'); card.innerHTML = html;
      var styles = Array.prototype.map.call(d.querySelectorAll('style,link[rel=stylesheet]'), function (n) { return n.outerHTML; }).join('');
      f.srcdoc = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{background:#080a17;color:#f7f7ff;font-family:Inter,sans-serif}.jgs-public-shots{display:flex;gap:10px;overflow-x:auto}.jgs-public-shot{flex:0 0 220px;padding:0;border:0;background:none}.jgs-public-shot img{width:100%;border-radius:12px}</style>' + styles + '<body class="' + d.body.className + '">' + (card.closest('main') || card).outerHTML;
    }).catch(function () { f.srcdoc = '<p style="color:#fff">The app page could not be loaded for the preview.</p>'; });
  }

  function enhance() {
    var img = document.getElementById('editImagePreview');
    if (img && !img.parentNode.classList.contains('jgs-tap')) {
      var w = mk('div', 'jgs-tap'); img.before(w); w.appendChild(img);
      w.onclick = function () { var b = document.getElementById('chooseEditImage'); if (b) b.click(); };
    }
    document.querySelectorAll('#cropModal .overlay-card,.jgs-shot-crop-card,#editCropModal .editor-dialog').forEach(function (c) {
      if (c.classList.contains('jgs-cw')) return;
      c.classList.add('jgs-cw');
      var copy = c.querySelector('.jgs-window-heading-copy'), cancel = c.querySelector('#cancelCrop,[data-act="cancel"]');
      if (!copy || !cancel) return;
      var shot = c.classList.contains('jgs-shot-crop-card'), x = mk('button', 'jgs-x', '\u00d7');
      copy.querySelector('h2').textContent = shot ? 'Crop screenshot' : 'Crop application artwork';
      copy.querySelector('p').textContent = 'Drag the image or use the sliders, then save the crop.';
      copy.prepend(mk('p', 'eyebrow', shot ? 'Screenshot' : 'Artwork'));
      x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = function () { cancel.click(); }; copy.after(x);
    });
    document.querySelectorAll('.media-pair,.edit-media-pair').forEach(function (p) {
      if (p.nextElementSibling && p.nextElementSibling.classList.contains('jgs-preview-btn')) return;
      var b = mk('button', 'btn jgs-preview-btn field editor-field full', 'Preview app page'); b.type = 'button';
      b.onclick = function () { preview(p.closest('.editor-body,#uploadForm') || document.body); };
      p.after(b);
    });
  }
  var wait = 0;
  new MutationObserver(function () { if (!wait) wait = requestAnimationFrame(function () { wait = 0; enhance(); }); }).observe(document.body, { childList: true, subtree: true });
  enhance(); cards(); addEventListener('load', cards);
})();
