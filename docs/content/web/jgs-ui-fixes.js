(function () {
  "use strict";
  var W = "#editAppModal,#editCropModal,#cropModal";
  var card = "#editAppModal>*,#editCropModal>*,#cropModal>*,.jgs-shot-crop>.jgs-shot-crop-card";
  var up = function (s) { return s.split(",").map(function (x) { return "html body " + x + ":not(#_):not(#__)"; }).join(","); };
  var css = up(".editor-counter,.field-count") + "{color:#969ab6!important}" +
    "@media(min-width:701px){" + up(W + ",.jgs-shot-crop") + "{align-items:center!important;justify-content:center!important;padding:12px!important}" +
    up(card) + "{width:min(510px,100%)!important;max-width:510px!important;height:auto!important;max-height:calc(100dvh - 24px)!important;overflow-y:auto!important;margin:0!important;border:1px solid rgba(167,139,250,.26)!important;border-radius:18px!important;background:#111426!important}" +
    up("#editAppModal .editor-grid,#editAppModal .edit-media-pair") + "{grid-template-columns:minmax(0,1fr)!important}}" +
    "@media(min-width:701px){" + up("#uploadForm .media-pair") + "{display:grid!important;grid-template-columns:minmax(0,260px) minmax(0,1fr)!important;gap:18px!important;align-items:start!important}}" +
    up("#editAppModal .edit-media-col:last-child") + "{order:-1}" +
    ".jgs-busy{position:relative}.jgs-busy>*{visibility:hidden!important}.jgs-busy::after{content:'';position:absolute;inset:0;margin:auto;width:46px;height:46px;border-radius:50%;border:4px solid rgba(167,139,250,.25);border-top-color:#a78bfa;animation:jgsTurn .8s linear infinite}@keyframes jgsTurn{to{transform:rotate(1turn)}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function copyCardRules(rules) {
    var out = "";
    Array.prototype.forEach.call(rules, function (r) {
      if (r.selectorText) {
        if (/#grid\b/.test(r.selectorText) && r.selectorText.indexOf(".card") > -1)
          out += r.selectorText.replace(/#grid\b/g, ":is(#apps,#moreWrap):not(#_)") + "{" + r.style.cssText + "}";
      } else if (r.media && r.cssRules) {
        var inner = copyCardRules(r.cssRules);
        if (inner) out += "@media " + r.media.mediaText + "{" + inner + "}";
      }
    });
    return out;
  }
  function matchCards() {
    if (!document.getElementById("grid")) return;
    var all = "";
    Array.prototype.forEach.call(document.styleSheets, function (s) {
      try { all += copyCardRules(s.cssRules); } catch (e) {}
    });
    var el = document.createElement("style");
    el.textContent = all;
    document.head.appendChild(el);
  }

  function pin(bar) {
    if (bar.getAttribute("style") && !bar.dataset.jgsPin) return;
    var el = bar.parentElement, scroller = null, bg = "";
    while (el && el !== document.body) {
      var cs = getComputedStyle(el);
      if (!scroller && /auto|scroll/.test(cs.overflowY)) scroller = cs;
      if (!bg && cs.backgroundColor !== "rgba(0, 0, 0, 0)") bg = cs.backgroundColor;
      el = el.parentElement;
    }
    var pad = scroller ? parseFloat(scroller.paddingBottom) || 0 : 0;
    bar.dataset.jgsPin = "1";
    var props = { position: "sticky", bottom: -pad + "px", "z-index": "5", background: bg || "#111426", "padding-top": "12px", "padding-bottom": "12px" };
    Object.keys(props).forEach(function (k) { bar.style.setProperty(k, props[k], "important"); });
  }

  function show(el, on) {
    if (on) el.style.removeProperty("display");
    else el.style.setProperty("display", "none", "important");
  }
  function wizard() {
    var submit = document.getElementById("submitNewVersion");
    var box = document.getElementById("editAppContent");
    if (!submit || !box || box.querySelector(".steps")) return;
    var grid = box.querySelector(".editor-grid"), bar = submit.parentElement;
    var fields = Array.prototype.slice.call(grid.children);
    var first = fields.filter(function (f) { return f.querySelector("#editZipFile,#editNewBinaryPath"); });
    var second = fields.filter(function (f) { return first.indexOf(f) < 0; });
    var review = document.createElement("div");
    review.className = "editor-field full";
    grid.appendChild(review);
    var steps = document.createElement("div");
    steps.className = "steps";
    steps.innerHTML = ["ZIP &amp; Binary", "App Details", "Review &amp; Submit"].map(function (t, i) {
      return '<div class="step"><span class="step-num">' + (i + 1) + "</span><span>" + t + "</span></div>";
    }).join("");
    steps.style.cssText = "display:flex;justify-content:space-between;gap:8px;margin:0 0 14px;font-size:11px;font-weight:800";
    box.insertBefore(steps, grid);
    function button(text, cls) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = cls;
      b.textContent = text;
      bar.insertBefore(b, submit);
      return b;
    }
    var back = button("Back", "btn"), next = button("Continue", "btn primary"), step = 0;
    var status = document.getElementById("editAppStatus");
    function value(id) { var e = document.getElementById(id); return e ? e.value : ""; }
    function go(n) {
      step = n;
      first.forEach(function (f) { show(f, n === 0); });
      second.forEach(function (f) { show(f, n === 1); });
      show(review, n === 2);
      show(back, n > 0);
      show(next, n < 2);
      show(submit, n === 2);
      Array.prototype.forEach.call(steps.children, function (s, i) { s.style.color = i === n ? "#c4b5fd" : "#6f7390"; });
      if (n === 2) {
        var zip = document.getElementById("editZipFile").files[0];
        review.textContent = "";
        [["Title", value("editTitle")], ["Version", value("editVersion")], ["Category", value("editCategory")], ["ZIP", zip ? zip.name : ""], ["Binary", value("editNewBinaryPath")], ["Description", value("editDescription")]].forEach(function (row) {
          var p = document.createElement("p");
          p.textContent = row[0] + ": " + (row[1] || "Not set");
          review.appendChild(p);
        });
      }
    }
    back.onclick = function () { go(step - 1); };
    next.onclick = function () {
      var missing = step === 0 && (!document.getElementById("editZipFile").files[0] || !value("editNewBinaryPath"));
      if (status) status.textContent = missing ? "Choose a ZIP and its binary to continue." : "";
      if (!missing) go(step + 1);
    };
    go(0);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#saveCrop,#saveEditCrop");
    if (!b) return;
    var box = b.closest(W).firstElementChild;
    box.classList.add("jgs-busy");
    var done = function () { box.classList.remove("jgs-busy"); watch.disconnect(); };
    var watch = new MutationObserver(done);
    watch.observe(b.closest(W), { attributes: true, attributeFilter: ["class", "hidden"] });
    setTimeout(done, 8000);
  }, true);

  var queued = false;
  function refresh() {
    queued = false;
    wizard();
    document.querySelectorAll(".overlay,.modal-overlay,.editor-overlay,.edit-progress-overlay,.jgs-shot-crop").forEach(function (o) {
      if (getComputedStyle(o).display !== "none") o.querySelectorAll('.editor-actions,.overlay-actions,.edit-progress-actions,[class$="crop-actions"]').forEach(pin);
    });
  }
  new MutationObserver(function () {
    if (!queued) { queued = true; requestAnimationFrame(refresh); }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  matchCards();
  refresh();
})();
