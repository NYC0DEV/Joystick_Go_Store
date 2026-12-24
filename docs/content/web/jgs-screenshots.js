(function () {
  "use strict";
  var CSS_ID = "jgs-shot-manager-css";
  function ensureCss() {
    if (document.getElementById(CSS_ID)) return;
    var s = document.createElement("style");
    s.id = CSS_ID;
    s.textContent = `
.jgs-shot-manager{width:100%;margin:0;text-align:left}
.jgs-shot-heading{display:flex;align-items:center;gap:8px;margin:0 0 9px;color:#eeeefe;font-size:13px;font-weight:800;line-height:1.2}
.jgs-shot-heading i{color:#a78bfa;font-size:14px}
.jgs-shot-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%}
.jgs-shot-row>:first-child{grid-column:1/-1;aspect-ratio:16/9}
.jgs-shot-tile{touch-action:none;cursor:grab}
.jgs-shot-add-tile .jgs-shot-add-plus{opacity:.55;transform:scale(1.4)}
.jgs-shot-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.jgs-shot-btns button,.jgs-pv-foot button{flex:1;min-height:42px;border-radius:10px;border:1px solid #393b56;background:#1b1e35;color:#fff;font-weight:700;cursor:pointer}
.jgs-pv-wrap{position:fixed;inset:0;z-index:13000;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(3,4,11,.84)}
.jgs-pv{display:flex;flex-direction:column;width:min(560px,100%);padding:18px 18px 0;background:#111426;border:1px solid #393b56;border-radius:18px;color:#fff;box-sizing:border-box;text-align:left}
.jgs-pv-top{display:flex;gap:14px;align-items:center}
.jgs-pv-top img{width:96px;height:96px;border-radius:18px;object-fit:cover}
.jgs-pv>p{white-space:pre-wrap;overflow-wrap:anywhere}
.jgs-pv>img{width:100%;border-radius:12px;margin-bottom:10px}
.jgs-pv-foot{margin:auto -18px 0;padding:10px 18px;display:flex}
.jgs-shot-row:empty{display:none}
.jgs-shot-tile,.jgs-shot-add-tile{position:relative;box-sizing:border-box;aspect-ratio:4/3;min-width:0;border-radius:14px;overflow:hidden}
.jgs-shot-tile{border:1px solid rgba(167,139,250,.3);background:#0b0e20;box-shadow:0 6px 18px rgba(0,0,0,.28)}
.jgs-shot-thumb{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;cursor:zoom-in}
.jgs-badge{position:absolute;z-index:3;display:grid;place-items:center;width:30px;height:30px;padding:0;border-radius:50%;cursor:pointer;font-size:13px;line-height:1;transition:background .16s,border-color .16s,color .16s}
.jgs-badge-trash{top:7px;right:7px;border:1px solid rgba(239,68,68,.42);background:rgba(239,68,68,.14);color:#ff7b7b}
.jgs-badge-trash:hover{background:rgba(239,68,68,.26);border-color:rgba(239,68,68,.70);color:#fff}
.jgs-shot-add-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px;border:1.5px dashed rgba(167,139,250,.45);background:rgba(17,20,38,.55);color:#c4b5fd;font-size:12px;font-weight:700;text-align:center;cursor:pointer;transition:border-color .16s,background .16s}
.jgs-shot-add-tile:hover{border-color:rgba(167,139,250,.75);background:rgba(124,58,237,.08)}
.jgs-shot-add-tile:focus-visible{outline:2px solid #8b5cf6;outline-offset:2px}
.jgs-shot-add-plus{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(167,139,250,.5);background:rgba(124,58,237,.2);color:#e9e3ff;font-size:18px}
.jgs-shot-crop{position:fixed;inset:0;z-index:14000;display:none;align-items:center;justify-content:center;padding:12px;background:rgba(3,4,11,.84);backdrop-filter:blur(9px)}
.jgs-shot-crop.open{display:flex}
.jgs-shot-crop-card{width:min(510px,100%);max-height:calc(100dvh - 24px);overflow-y:auto;padding:20px;border:1px solid rgba(167,139,250,.26);border-radius:18px;background:rgba(17,20,38,.98);box-shadow:0 30px 80px rgba(0,0,0,.6)}
.jgs-shot-crop-card .jgs-window-heading{display:flex;align-items:center;gap:12px;min-width:0;margin:0 0 14px}
.jgs-shot-crop-card .jgs-window-corner-icon{display:grid;place-items:center;width:42px;height:42px;flex:0 0 42px;border:1px solid rgba(167,139,250,.3);border-radius:13px;background:linear-gradient(145deg,rgba(149,80,255,.18),rgba(8,164,255,.08));color:#c4b5fd;font-size:17px}
.jgs-shot-crop-card .jgs-window-heading-copy{min-width:0;flex:1}
.jgs-shot-crop-card h2{margin:0!important;font-size:19px!important;font-weight:850!important;letter-spacing:-.035em!important;line-height:1.2!important;color:#fbfbff!important}
.jgs-shot-crop-card p{margin:5px 0 0!important;color:#969ab6!important;font-size:11px!important;line-height:1.5!important}
.jgs-shot-crop-stage{display:grid;place-items:center;margin:12px auto;width:min(100%,440px);aspect-ratio:16/9;border:1px solid rgba(167,139,250,.35);border-radius:14px;overflow:hidden;background:#060816}
.jgs-shot-crop-stage canvas{display:block;width:100%;height:100%;object-fit:contain;touch-action:none;cursor:grab}
.jgs-shot-crop-stage canvas:active{cursor:grabbing}
.jgs-shot-crop-controls{display:grid;gap:10px}
.jgs-shot-crop-controls label{display:grid;grid-template-columns:90px 1fr;align-items:center;gap:12px;color:#d5d3eb;font-size:12px}
.jgs-shot-crop-controls input[type=range]{width:100%;accent-color:#8b5cf6}
.jgs-shot-crop-controls input[type=color]{width:100%;height:30px;padding:0;border:1px solid #343653;border-radius:8px;background:#0b0e20;cursor:pointer}
.jgs-shot-crop-actions{display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;margin-top:17px}
.jgs-shot-crop-actions button{min-height:40px;padding:8px 15px;border-radius:10px;border:1px solid #393b56;background:#1b1e35;color:#f7f7ff;font-size:12px;font-weight:750;cursor:pointer}
.jgs-shot-crop-actions button.primary{order:2;margin-left:auto;background:linear-gradient(110deg,#7139d5,#5948d6);border-color:#8757ec;color:#fff}
.jgs-shot-crop-actions button.primary:disabled{opacity:.6;cursor:wait}
@media(max-width:520px){.jgs-shot-crop-card{padding:15px}.jgs-shot-crop-controls label{grid-template-columns:76px 1fr;font-size:11px}.jgs-shot-crop-actions button{flex:1;min-height:42px}}
.jgs-shot-lightbox{position:fixed;inset:0;z-index:120000;display:none;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:rgba(3,4,12,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.jgs-shot-lightbox.open{display:flex}
.jgs-shot-lightbox img{display:block;max-width:96vw;max-height:92vh;max-height:92dvh;object-fit:contain;border-radius:8px;box-shadow:0 22px 80px rgba(0,0,0,.55)}
.jgs-shot-lightbox button{position:absolute;display:grid;place-items:center;width:42px;height:42px;padding:0;border:1px solid rgba(255,255,255,.22);border-radius:12px;background:rgba(17,20,38,.9);color:#fff;font-size:25px;line-height:1;cursor:pointer}
.jgs-shot-lightbox button:hover{background:#282c48;border-color:rgba(255,255,255,.4)}
.jgs-shot-lb-close{top:14px;right:14px}
.jgs-shot-lb-prev{left:12px;top:50%;transform:translateY(-50%)}
.jgs-shot-lb-next{right:12px;top:50%;transform:translateY(-50%)}
.jgs-shot-lb-count{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);color:#cfd2ea;font-size:12px;background:rgba(17,20,38,.9);border:1px solid rgba(255,255,255,.16);padding:5px 12px;border-radius:999px}
@media(max-width:520px){.jgs-shot-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.jgs-shot-actions{flex-wrap:wrap}.jgs-shot-actions button{flex:1 1 40%}.jgs-shot-crop-card{padding:15px}.jgs-shot-crop-controls label{grid-template-columns:76px 1fr;font-size:11px}.jgs-shot-crop-actions button{flex:1;min-height:42px}}
`;
    document.head.appendChild(s);
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // ---- AVIF encoding: the exact same pipeline/settings the artwork cropper uses ----
  // Prefer a host page's own window.JGSImageAVIF (upload.html / my-uploads.html already
  // ship one) so screenshots are produced by the identical encoder instance; fall back to
  // a self-contained copy of the same encoder (worker + esm.sh @jsquash/avif, lossless)
  // for pages that mount this manager without defining one (e.g. admin.html).
  var AVIF_PACKAGE_ROOT = "https://cdn.jsdelivr.net/npm/@jsquash/avif@2.1.1";
  var AVIF_MODULE_URL = "https://esm.sh/@jsquash/avif@2.1.1/encode.js";
  var AVIF_ENCODE_OPTIONS = { lossless: true, subsample: 3, qualityAlpha: -1, speed: 6, bitDepth: 8 };
  var avifEncoderPromise = null, avifWorker = null, avifWorkerFailed = false, avifJobSeq = 0, avifJobs = {};
  function getAvifEncoder() {
    if (!avifEncoderPromise) {
      avifEncoderPromise = (async function () {
        var module = await import(/* webpackIgnore: true */ AVIF_MODULE_URL);
        if (typeof module.init === "function") {
          await module.init({ locateFile: function (path) { return AVIF_PACKAGE_ROOT + "/codec/enc/" + path.split("/").pop(); } });
        }
        var encode = module.default || module.encode;
        if (typeof encode !== "function") throw new Error("AVIF encoder did not load.");
        return encode;
      })().catch(function (error) { avifEncoderPromise = null; throw error; });
    }
    return avifEncoderPromise;
  }
  function getAvifWorker() {
    if (avifWorker || avifWorkerFailed) return avifWorker;
    try {
      var source = [
        "import * as codec from " + JSON.stringify(AVIF_MODULE_URL) + ";",
        "const PACKAGE_ROOT = " + JSON.stringify(AVIF_PACKAGE_ROOT) + ";",
        "let ready = null;",
        "function load() {",
        "  if (!ready) ready = (async () => {",
        "    if (typeof codec.init === \"function\") await codec.init({ locateFile: path => PACKAGE_ROOT + \"/codec/enc/\" + path.split(\"/\").pop() });",
        "    const encode = codec.default || codec.encode;",
        "    if (typeof encode !== \"function\") throw new Error(\"AVIF encoder did not load.\");",
        "    return encode;",
        "  })();",
        "  return ready;",
        "}",
        "self.onmessage = async (event) => {",
        "  const { id, width, height, pixels, options } = event.data;",
        "  try {",
        "    const encode = await load();",
        "    const buffer = await encode(new ImageData(new Uint8ClampedArray(pixels), width, height), options);",
        "    self.postMessage({ id, buffer }, [buffer]);",
        "  } catch (error) {",
        "    self.postMessage({ id, error: String((error && error.message) || error) });",
        "  }",
        "};"
      ].join("\n");
      var url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
      var worker = new Worker(url, { type: "module" });
      avifWorker = worker;
      worker.onmessage = function (event) {
        var job = avifJobs[event.data.id];
        if (!job) return;
        delete avifJobs[event.data.id];
        if (event.data.error) job.reject(new Error(event.data.error));
        else job.resolve(event.data.buffer);
      };
      worker.onerror = function () {
        avifWorkerFailed = true;
        avifWorker = null;
        Object.keys(avifJobs).forEach(function (id) { avifJobs[id].reject(new Error("Encoder worker stopped.")); });
        avifJobs = {};
        worker.terminate();
      };
    } catch (_) {
      avifWorker = null;
      avifWorkerFailed = true;
    }
    return avifWorker;
  }
  function encodeInAvifWorker(imageData) {
    var worker = getAvifWorker();
    if (!worker) return Promise.reject(new Error("Encoder worker unavailable."));
    var id = ++avifJobSeq, pixels = imageData.data.buffer;
    return new Promise(function (resolve, reject) {
      avifJobs[id] = { resolve: resolve, reject: reject };
      worker.postMessage({ id: id, width: imageData.width, height: imageData.height, pixels: pixels, options: AVIF_ENCODE_OPTIONS }, [pixels]);
    });
  }
  async function encodeCanvasToAvifFallback(canvas) {
    if (!canvas || !canvas.width || !canvas.height) throw new Error("The image is empty.");
    var context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Could not read the selected image.");
    var buffer = null;
    try { buffer = await encodeInAvifWorker(context.getImageData(0, 0, canvas.width, canvas.height)); }
    catch (_) { buffer = null; }
    if (!buffer) {
      try {
        var encode = await getAvifEncoder();
        buffer = await encode(context.getImageData(0, 0, canvas.width, canvas.height), AVIF_ENCODE_OPTIONS);
      } catch (_) { buffer = null; }
    }
    if (buffer) {
      var blob = new Blob([buffer], { type: "image/avif" });
      if (blob.size) return blob;
    }
    var toBlob = function (type) { return new Promise(function (resolve) { canvas.toBlob(resolve, type, 1); }); };
    var avif = await toBlob("image/avif");
    if (avif && avif.size && /avif/.test(avif.type)) return avif;
    throw new Error("AVIF encoder unavailable. Check your connection and try again.");
  }
  function encodeCanvasToAvif(canvas) {
    if (window.JGSImageAVIF && typeof window.JGSImageAVIF.fromCanvas === "function") {
      return window.JGSImageAVIF.fromCanvas(canvas, {});
    }
    return encodeCanvasToAvifFallback(canvas);
  }

  function create(opts) {
    ensureCss();
    var mount = typeof opts.mount === "string" ? document.getElementById(opts.mount) : opts.mount;
    if (!mount) return null;
    var API = String(opts.api || "").replace(/\/+$/, "");
    var mode = opts.mode || "remote";
    var kind = opts.kind || "submissions";
    var ownerId = opts.ownerId || null;
    var limit = Number.isFinite(Number(opts.limit)) ? Number(opts.limit) : 3;
    var readOnly = !!opts.readOnly;
    var tokenFn = typeof opts.token === "function" ? opts.token : function () { return opts.token || ""; };
    var onChange = typeof opts.onChange === "function" ? opts.onChange : function () {};
    var items = (opts.initial || []).map(function (x) { return { id: x.id, url: x.url, blob: x.blob || null, tempId: x.tempId || null }; });
    var cropState = { img: null, url: "", files: [], index: 0, replaceId: null };
    var lbIndex = 0;

    mount.innerHTML = "";
    var manager = el("div", "jgs-shot-manager");
    var heading = el("div", "jgs-shot-heading");
    heading.innerHTML = '<i class="fa-regular fa-images" aria-hidden="true"></i><span class="jgs-shot-heading-text">Screenshots</span>';
    var headingText = heading.querySelector(".jgs-shot-heading-text");
    var row = el("div", "jgs-shot-row");
    var addTile = el("button", "jgs-shot-add-tile");
    addTile.type = "button";
    addTile.setAttribute("aria-label", "Add screenshot");
    addTile.innerHTML = '<span class="jgs-shot-add-plus" aria-hidden="true"><i class="fa-solid fa-plus"></i></span><span>Add screenshot</span>';
    addTile.addEventListener("click", function () { pickFiles(); });
    var fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.multiple = true;
    fileInput.style.display = "none";
    fileInput.className = "jgs-native-hidden";
    var btns = el("div", "jgs-shot-btns");
    var addBtn = el("button", "", "Add screenshot");
    var pvBtn = el("button", "", "Preview app page");
    addBtn.type = pvBtn.type = "button";
    addBtn.addEventListener("click", function () { pickFiles(); });
    pvBtn.addEventListener("click", preview);
    if (!readOnly) btns.append(addBtn);
    btns.append(pvBtn);
    manager.append(heading, row, btns, fileInput);
    function preview() {
      var scope = mount.closest("form,.editor-dialog") || document;
      var val = function (sel) { var n = scope.querySelector(sel); return n ? n.value.trim() : ""; };
      var wrap = el("div", "jgs-pv-wrap"), card = el("div", "jgs-pv"), top = el("div", "jgs-pv-top"), head = el("div");
      var art = scope.querySelector("#customPreview,#editImagePreview");
      if (art && art.getAttribute("src")) { var icon = el("img"); icon.src = art.src; icon.alt = ""; top.append(icon); }
      head.append(el("h2", "", val('input[maxlength="15"]') || "Untitled app"), el("span", "version-badge", "v" + (val('input[maxlength="10"]') || "1.0")), el("p", "", val("select")));
      top.append(head);
      card.append(top, el("p", "", val("textarea") || "No description yet."));
      items.forEach(function (x) { var im = el("img"); im.src = x.url; im.alt = "Screenshot"; card.append(im); });
      var foot = el("div", "jgs-pv-foot"), close = el("button", "", "Close preview");
      close.type = "button";
      close.addEventListener("click", function () { wrap.remove(); });
      foot.append(close); card.append(foot); wrap.append(card); document.body.appendChild(wrap);
    }
    var drag = null, dragged = false;
    window.addEventListener("pointerup", function (e) {
      if (!drag) return;
      var hit = document.elementFromPoint(e.clientX, e.clientY), t = hit && hit.closest(".jgs-shot-tile");
      var from = drag.i; dragged = Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 10; drag = null;
      if (dragged && t && row.contains(t)) move(from, Array.prototype.indexOf.call(row.children, t));
    });
    window.addEventListener("pointercancel", function () { drag = null; });
    mount.appendChild(manager);

    var crop = el("div", "jgs-shot-crop");
    crop.innerHTML = '<div class="jgs-shot-crop-card overlay-card"><div class="jgs-window-heading"><span class="jgs-window-corner-icon" aria-hidden="true"><i class="fa-solid fa-crop-simple"></i></span><div class="jgs-window-heading-copy"><h2>Adjust screenshot</h2><p>Adjust the crop, then use the cropped image.</p></div></div><div class="jgs-shot-crop-stage crop-stage"><canvas width="640" height="360"></canvas></div><div class="jgs-shot-crop-controls crop-controls"><label>Zoom <input type="range" min="1" max="3" step="0.01" value="1" data-k="zoom"></label><label>Horizontal <input type="range" min="0" max="100" step="1" value="50" data-k="x"></label><label>Vertical <input type="range" min="0" max="100" step="1" value="50" data-k="y"></label><label>Background <input type="color" value="#080a17" data-k="bg"></label></div><div class="jgs-shot-crop-actions crop-actions"><button type="button" data-act="cancel">Cancel</button><button type="button" class="primary" data-act="save">Use cropped image</button></div></div>';
    document.body.appendChild(crop);
    var cropCanvas = crop.querySelector("canvas");
    var cropZoom = crop.querySelector('[data-k="zoom"]');
    var cropX = crop.querySelector('[data-k="x"]');
    var cropY = crop.querySelector('[data-k="y"]');
    var cropBg = crop.querySelector('[data-k="bg"]');
    var cropSaveBtn = crop.querySelector('[data-act="save"]');
    var cropCancelBtn = crop.querySelector('[data-act="cancel"]');
    var cropSaveLabel = cropSaveBtn.innerHTML;

    var lb = el("div", "jgs-shot-lightbox");
    lb.innerHTML = '<button type="button" class="jgs-shot-lb-close" aria-label="Close">×</button><button type="button" class="jgs-shot-lb-prev" aria-label="Previous">‹</button><img alt="Screenshot preview"><button type="button" class="jgs-shot-lb-next" aria-label="Next">›</button><span class="jgs-shot-lb-count"></span>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbCount = lb.querySelector(".jgs-shot-lb-count");

    function openLightbox(i) {
      if (!items.length) return;
      lbIndex = Math.max(0, Math.min(items.length - 1, i));
      lbImg.src = items[lbIndex].url;
      lbCount.textContent = (lbIndex + 1) + " / " + items.length;
      lb.classList.add("open");
    }
    function closeLightbox() { lb.classList.remove("open"); }
    lb.querySelector(".jgs-shot-lb-close").addEventListener("click", closeLightbox);
    lb.querySelector(".jgs-shot-lb-prev").addEventListener("click", function () { openLightbox((lbIndex - 1 + items.length) % items.length); });
    lb.querySelector(".jgs-shot-lb-next").addEventListener("click", function () { openLightbox((lbIndex + 1) % items.length); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    var lbStartX = null;
    lb.addEventListener("touchstart", function (e) { lbStartX = e.touches && e.touches[0] ? e.touches[0].clientX : null; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (lbStartX === null) return;
      var endX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : lbStartX;
      var dx = endX - lbStartX;
      lbStartX = null;
      if (Math.abs(dx) > 40) openLightbox((lbIndex + (dx < 0 ? 1 : -1) + items.length) % items.length);
    }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox((lbIndex - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") openLightbox((lbIndex + 1) % items.length);
    });

    function emit() {
      onChange(items.map(function (x) { return { id: x.id, url: x.url, blob: x.blob, tempId: x.tempId }; }));
    }
    function render() {
      row.innerHTML = "";
      items.forEach(function (item, idx) {
        var tile = el("div", "jgs-shot-tile");
        var img = document.createElement("img");
        img.className = "jgs-shot-thumb";
        img.src = item.url;
        img.alt = "Screenshot " + (idx + 1);
        img.draggable = false;
        img.addEventListener("click", function () { if (!dragged) openLightbox(idx); dragged = false; });
        if (!readOnly) img.addEventListener("pointerdown", function (e) { dragged = false; drag = { i: idx, x: e.clientX, y: e.clientY }; });
        tile.append(img);
        if (!readOnly) {
          var rm = el("button", "jgs-badge jgs-badge-trash");
          rm.type = "button";
          rm.title = "Remove screenshot";
          rm.setAttribute("aria-label", "Remove screenshot " + (idx + 1));
          rm.innerHTML = '<i class="fa-solid fa-trash" aria-hidden="true"></i>';
          rm.addEventListener("click", function (e) { e.stopPropagation(); removeAt(idx); });
          tile.append(rm);
        }
        row.appendChild(tile);
      });
      if (!readOnly && limit > 0 && items.length < limit) row.appendChild(addTile);
      refreshAddDisabled();
      emit();
    }
    function refreshAddDisabled() {
      headingText.textContent = "Screenshots (" + items.length + " of " + limit + ")";
      heading.style.display = readOnly && !items.length ? "none" : "";
      if (addTile.parentNode === row && (items.length >= limit || limit <= 0)) addTile.remove();
    }
    function move(from, to) {
      if (from === to || to < 0 || to >= items.length) return;
      var before = items.slice();
      items.splice(to, 0, items.splice(from, 1)[0]);
      render();
      if (mode === "local") { render(); return; }
      var ids = items.map(function (x) { return x.id; });
      fetch(API + "/api/screenshots/" + kind + "/" + ownerId + "/order", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + tokenFn() },
        body: JSON.stringify({ ids: ids })
      }).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || "Could not reorder screenshots."); return d; }); })
        .then(function (d) { if (d.screenshots) items = d.screenshots.map(function (x) { return { id: x.id, url: x.url }; }); render(); })
        .catch(function (e) { items = before; render(); alert(e.message || "Could not reorder screenshots."); });
    }
    function removeAt(idx) {
      var item = items[idx];
      if (mode === "local") {
        if (item.url && item.url.indexOf("blob:") === 0) URL.revokeObjectURL(item.url);
        items.splice(idx, 1);
        render();
        return;
      }
      fetch(API + "/api/screenshots/" + kind + "/" + ownerId + "/" + item.id, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + tokenFn() }
      }).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || "Could not remove screenshot."); return d; }); })
        .then(function (d) { if (d.screenshots) items = d.screenshots.map(function (x) { return { id: x.id, url: x.url }; }); else items.splice(idx, 1); render(); })
        .catch(function (e) { alert(e.message || "Could not remove screenshot."); });
    }
    function pickFiles() {
      if (items.length >= limit || limit <= 0) return;
      cropState.replaceId = null;
      cropState.files = [];
      cropState.index = 0;
      fileInput.value = "";
      fileInput.onchange = function () {
        var files = Array.prototype.slice.call(fileInput.files || []).filter(function (f) { return /^image\//i.test(f.type || ""); });
        if (!files.length) return;
        cropState.files = files;
        cropState.index = 0;
        openNextCrop();
      };
      fileInput.click();
    }
    function openNextCrop() {
      var file = cropState.files[cropState.index];
      if (!file) { closeCrop(); return; }
      if (cropState.url) URL.revokeObjectURL(cropState.url);
      cropState.url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        cropState.img = img;
        var vs = Math.max(640 / img.width, 360 / img.height), cs = Math.min(640 / img.width, 360 / img.height);
        cropZoom.max = String(Math.max(1, vs / cs) * 3);
        cropZoom.value = "1";
        cropX.value = "50";
        cropY.value = "50";
        if (cropBg) cropBg.value = "#080a17";
        drawCrop();
        crop.classList.add("open");
      };
      img.onerror = function () { alert("Could not read this image."); cropState.index++; openNextCrop(); };
      img.src = cropState.url;
    }
    function scales(iw, ih, W, H) { var cs = Math.min(W / iw, H / ih), vs = Math.max(W / iw, H / ih); return { cs: cs, vs: vs, zmax: Math.max(1, vs / cs) * 3 }; }
    function paint(ctx, W, H, img, zoom, hx, vy, bg) {
      var sc = scales(img.width, img.height, W, H), scale = sc.cs * zoom, dw = img.width * scale, dh = img.height * scale;
      var maxX = Math.max(0, dw - W), maxY = Math.max(0, dh - H);
      var x = dw > W ? -maxX * (hx / 100) : (W - dw) / 2, y = dh > H ? -maxY * (vy / 100) : (H - dh) / 2;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = bg || "#080a17";
      ctx.fillRect(0, 0, W, H);
      if (dw < W - 0.5 || dh < H - 0.5) {
        var t = document.createElement("canvas");
        t.width = 32; t.height = 18;
        var tc = t.getContext("2d"), cv = Math.max(t.width / img.width, t.height / img.height);
        tc.drawImage(img, (t.width - img.width * cv) / 2, (t.height - img.height * cv) / 2, img.width * cv, img.height * cv);
        ctx.drawImage(t, 0, 0, W, H);
        ctx.fillStyle = "rgba(8,10,23,.45)";
        ctx.fillRect(0, 0, W, H);
      }
      ctx.drawImage(img, x, y, dw, dh);
    }
    function drawCrop() {
      if (!cropState.img) return;
      paint(cropCanvas.getContext("2d"), cropCanvas.width, cropCanvas.height, cropState.img, Number(cropZoom.value), Number(cropX.value), Number(cropY.value), cropBg ? cropBg.value : "#080a17");
    }
    cropZoom.addEventListener("input", drawCrop);
    cropX.addEventListener("input", drawCrop);
    cropY.addEventListener("input", drawCrop);
    if (cropBg) cropBg.addEventListener("input", drawCrop);
    var cropDrag = null;
    cropCanvas.addEventListener("pointerdown", function (e) { cropDrag = { x: e.clientX, y: e.clientY, hx: Number(cropX.value), vy: Number(cropY.value) }; cropCanvas.setPointerCapture && cropCanvas.setPointerCapture(e.pointerId); });
    cropCanvas.addEventListener("pointermove", function (e) {
      if (!cropDrag) return;
      var dx = e.clientX - cropDrag.x, dy = e.clientY - cropDrag.y;
      cropX.value = String(Math.max(0, Math.min(100, cropDrag.hx - dx * 0.35)));
      cropY.value = String(Math.max(0, Math.min(100, cropDrag.vy - dy * 0.35)));
      drawCrop();
    });
    cropCanvas.addEventListener("pointerup", function () { cropDrag = null; });
    cropCanvas.addEventListener("pointercancel", function () { cropDrag = null; });
    function closeCrop() { crop.classList.remove("open"); cropState.img = null; cropState.replaceId = null; cropState.files = []; }
    cropCancelBtn.addEventListener("click", closeCrop);
    cropSaveBtn.addEventListener("click", function () {
      if (!cropState.img) return;
      var out = document.createElement("canvas");
      out.width = 1280;
      out.height = 720;
      paint(out.getContext("2d"), 1280, 720, cropState.img, Number(cropZoom.value), Number(cropX.value), Number(cropY.value), cropBg ? cropBg.value : "#080a17");
      var replaceId = cropState.replaceId;
      cropSaveBtn.disabled = true;
      cropCancelBtn.disabled = true;
      cropSaveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Encoding AVIF…';
      encodeCanvasToAvif(out).then(function (blob) {
        if (!blob || !blob.size) throw new Error("Could not prepare the screenshot.");
        cropState.replaceId = null;
        cropState.index++;
        if (cropState.index < cropState.files.length) openNextCrop(); else closeCrop();
        handleBlob(blob, replaceId);
      }).catch(function (error) {
        alert((error && error.message) || "Could not prepare the screenshot.");
      }).finally(function () {
        cropSaveBtn.disabled = false;
        cropCancelBtn.disabled = false;
        cropSaveBtn.innerHTML = cropSaveLabel;
      });
    });
    function handleBlob(blob, replaceId) {
      if (mode === "local") {
        var item = { id: null, tempId: "tmp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7), url: URL.createObjectURL(blob), blob: blob };
        if (replaceId) {
          var oldIdx = items.findIndex(function (x) { return (x.id || x.tempId) === replaceId; });
          if (oldIdx >= 0) {
            if (items[oldIdx].url && items[oldIdx].url.indexOf("blob:") === 0) URL.revokeObjectURL(items[oldIdx].url);
            items.splice(oldIdx, 1);
            items.splice(oldIdx, 0, item);
          } else items.push(item);
        } else items.push(item);
        render();
        return;
      }
      if (!replaceId && (items.length >= limit || limit <= 0)) return;
      var fd = new FormData();
      fd.append("image", blob, "screenshot.avif");
      if (replaceId) fd.append("replace_id", String(replaceId));
      fetch(API + "/api/screenshots/" + kind + "/" + ownerId, {
        method: "POST",
        headers: { "Authorization": "Bearer " + tokenFn() },
        body: fd
      }).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || "Could not upload screenshot."); return d; }); })
        .then(function (d) {
          items = (d.screenshots || []).map(function (x) { return { id: x.id, url: x.url }; });
          render();
        })
        .catch(function (e) { alert(e.message || "Could not upload screenshot."); });
    }
    function uploadPending(targetKind, targetId) {
      if (mode !== "local") return Promise.resolve();
      var seq = Promise.resolve();
      items.forEach(function (item) {
        if (!item.blob) return;
        seq = seq.then(function () {
          var fd = new FormData();
          fd.append("image", item.blob, "screenshot.avif");
          return fetch(API + "/api/screenshots/" + targetKind + "/" + targetId, {
            method: "POST",
            headers: { "Authorization": "Bearer " + tokenFn() },
            body: fd
          }).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || "Could not upload screenshot."); return d; }); });
        });
      });
      return seq;
    }
    function setLimit(newLimit) {
      limit = Number.isFinite(Number(newLimit)) ? Number(newLimit) : limit;
      render();
    }
    function setItems(newItems) { items = (newItems || []).map(function (x) { return { id: x.id, url: x.url }; }); render(); }
    render();
    return { uploadPending: uploadPending, setLimit: setLimit, setItems: setItems, getItems: function () { return items.slice(); } };
  }
  window.JGSScreenshots = { create: create };
})();
