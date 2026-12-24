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
P .media-pair .jgs-shot-row{display:flex!important;overflow-x:auto!important;padding-bottom:6px!important}
P .media-pair :is(.jgs-shot-tile,.jgs-shot-add-tile){flex:0 0 150px!important;aspect-ratio:16/10!important}
P :is(.image-frame-editable,.jgs-shot-add-tile){position:relative!important;cursor:pointer!important;border:1.5px dashed rgba(167,139,250,.55)!important;border-radius:14px!important}
P .image-frame-editable::after{content:"+"!important;display:grid!important;place-items:center!important;position:absolute!important;inset:auto!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:44px!important;height:44px!important;border-radius:50%!important;background:rgba(124,58,237,.45)!important;color:#fff!important;font-size:26px!important;pointer-events:none!important}
.jgs-preview{position:fixed;inset:0;z-index:130000;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(3,4,11,.85)}
.jgs-preview-card{display:flex;flex-direction:column;width:min(560px,100%);max-height:calc(100dvh - 24px);background:#111426;color:#f7f7ff;border:1px solid rgba(167,139,250,.3);border-radius:18px;overflow:hidden}
.jgs-preview header,.jgs-preview footer{display:flex;justify-content:space-between;align-items:center;gap:9px;padding:14px 16px;padding-bottom:max(14px,env(safe-area-inset-bottom))}
.jgs-preview-body{flex:1;min-height:0;overflow:auto;padding:0 16px;overflow-wrap:anywhere}
.jgs-preview-body>img{width:128px;height:128px;object-fit:cover;border-radius:16px}
.jgs-preview-shots{display:flex;gap:10px;overflow-x:auto}.jgs-preview-shots img{height:130px;border-radius:10px}
.jgs-preview footer .btn{margin-left:auto}
@media(max-width:800px){
P :is(.contact-overlay,.editor-overlay,.jgs-shot-crop){padding:0!important}
P :is(.contact-card,.editor-dialog,.jgs-shot-crop-card){width:100vw!important;max-width:100vw!important;height:100dvh!important;max-height:100dvh!important;margin:0!important;border-radius:0!important;box-sizing:border-box!important}
.jgs-preview{padding:0}.jgs-preview-card{width:100%;height:100dvh;max-height:100dvh;border-radius:0}}`;
  var s = mk('style'); s.id = 'jgsUiCss'; s.textContent = css.replace(/\bP /g, 'html body' + B + ' '); document.head.appendChild(s);

  var clone = mk('style'); document.head.appendChild(clone);
  function walk(rules) {
    var out = '';
    Array.prototype.forEach.call(rules, function (r) {
      var q = r.selectorText;
      if (q) {
        if (!/#grid(?![\w-])/.test(q)) return;
        var to = function (id) { return q.replace(/#grid(?![\w-])/g, id + B); };
        out += to('#apps') + (/\.card/.test(q) ? ',' + to('#searchResults') : '') + '{' + r.style.cssText + '}';
      } else if (r.cssRules) {
        var inner = walk(r.cssRules);
        if (inner) out += r.media ? '@media ' + r.media.mediaText + '{' + inner + '}' : inner;
      }
    });
    return out;
  }
  function cards() {
    var out = '';
    Array.prototype.forEach.call(document.styleSheets, function (sh) { if (sh.ownerNode !== clone) try { out += walk(sh.cssRules); } catch (e) {} });
    clone.textContent = out;
  }

  function preview(scope) {
    function val(sel, d) { var e = scope.querySelector(sel); return (e && e.value.trim()) || d; }
    var o = mk('div', 'jgs-preview'), c = mk('section', 'jgs-preview-card'), h = mk('header'), body = mk('div', 'jgs-preview-body'), f = mk('footer'), shots = mk('div', 'jgs-preview-shots');
    var art = scope.querySelector('.image-frame img[src]:not([src=""])');
    var title = mk('h1', '', val('input[id*="title" i]', 'Untitled application') + ' ');
    title.appendChild(mk('span', 'app-hero-version-badge', 'v' + val('input[id*="version" i]', '1.0')));
    if (art) { var a = mk('img'); a.src = art.src; a.alt = ''; body.appendChild(a); }
    scope.querySelectorAll('.jgs-shot-thumb').forEach(function (t) { var m = mk('img'); m.src = t.src; m.alt = t.alt; shots.appendChild(m); });
    body.append(title, mk('p', '', val('textarea[id*="description" i]', 'No description available.')), shots);
    var close = mk('button', 'btn', 'Close'); close.type = 'button';
    function done() { o.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') done(); }
    close.onclick = done; o.onclick = function (e) { if (e.target === o) done(); }; document.addEventListener('keydown', key);
    h.appendChild(mk('strong', '', 'App page preview')); f.appendChild(close);
    c.append(h, body, f); o.appendChild(c); document.body.appendChild(o); close.focus();
  }

  function enhance() {
    var sm = document.getElementById('editScreenshots');
    var host = sm && sm.closest('.editor-body'), work = host && host.querySelector('.image-workspace');
    if (work && !sm.closest('.media-pair')) {
      var art = work.closest('.editor-field'); if (!art || art.contains(sm)) art = work;
      var sh = sm.closest('.editor-field'); if (!sh || sh.contains(art)) sh = sm;
      var pair = mk('div', 'media-pair editor-field full'); art.before(pair); pair.append(art, sh);
      var frame = art.querySelector('.image-frame'), input = document.getElementById('editImageFile');
      if (frame && input && !frame.classList.contains('image-frame-editable')) { frame.classList.add('image-frame-editable'); frame.onclick = function () { input.click(); }; }
    }
    document.querySelectorAll('.media-pair').forEach(function (p) {
      if (p.nextElementSibling && p.nextElementSibling.classList.contains('jgs-preview-btn')) return;
      var b = mk('button', 'btn jgs-preview-btn editor-field full', 'Preview app page'); b.type = 'button';
      b.onclick = function () { preview(p.closest('.editor-body,#uploadForm') || document.body); };
      p.after(b);
    });
  }
  var wait = 0;
  new MutationObserver(function () { if (!wait) wait = requestAnimationFrame(function () { wait = 0; enhance(); }); }).observe(document.body, { childList: true, subtree: true });
  enhance(); cards(); addEventListener('load', cards);
})();
