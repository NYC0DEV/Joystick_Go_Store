/* Joystick Go Store - shared UI fixes (loaded in <head> by every page).
 *
 * 1. Screenshot viewer: one viewer for every page (app detail, my uploads,
 *    upload). Uses the homepage background, shows "Screenshot N of M" between
 *    the arrows, fills the screen on phones, and ignores clicks while a crop
 *    window is open (that was the upload glitch).
 * 2. Card images: if an app image fails to load, the local default artwork is
 *    shown instead, so every card has a picture.
 *
 * The guard is per document: document.open() (used when a /app or /profile
 * route mounts its template) creates a new <html> element, so the attribute
 * below is missing there and the fixes install again for the new page.
 */
(function () {
    'use strict';

    var root = document.documentElement;
    if (!root || root.getAttribute('data-jgsfx') === '1') return;
    root.setAttribute('data-jgsfx', '1');

    // Makes the older per-page viewer scripts (index, upload, my-uploads) bail out.
    window.__jgsScreenshotViewerInstalled = true;

    var FALLBACK_ART = '/content/game/game1.avif';
    var GALLERY_SELECTOR = '.store-preview-gallery,.preview-editor-grid,.upload-preview-grid,.upload-review-preview-grid';
    var CROP_OPEN_SELECTOR = '#uploadScreenshotCropModal.active,#editScreenshotCropModal.active,#cropModal.active,#editCropModal.active';
    var ICON_LEFT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var ICON_RIGHT = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

    var viewer = null, items = [], index = 0, returnFocus = null, swipeStart = null;

    function isOpen() { return !!viewer && !viewer.hidden; }

    function build() {
        if (viewer) return viewer;
        viewer = document.createElement('div');
        viewer.className = 'jgsfx-viewer';
        viewer.hidden = true;
        viewer.setAttribute('role', 'dialog');
        viewer.setAttribute('aria-modal', 'true');
        viewer.setAttribute('aria-label', 'Screenshot viewer');
        viewer.innerHTML =
            '<div class="jgsfx-panel">' +
                '<div class="jgsfx-top"><button type="button" class="jgsfx-close" aria-label="Close screenshot">' + ICON_CLOSE + '</button></div>' +
                '<div class="jgsfx-stage"><img class="jgsfx-img" alt=""></div>' +
                '<div class="jgsfx-nav">' +
                    '<button type="button" class="jgsfx-arrow jgsfx-prev" aria-label="Previous screenshot">' + ICON_LEFT + '</button>' +
                    '<span class="jgsfx-count" aria-live="polite"></span>' +
                    '<button type="button" class="jgsfx-arrow jgsfx-next" aria-label="Next screenshot">' + ICON_RIGHT + '</button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(viewer);

        viewer.addEventListener('click', function (event) {
            var t = event.target;
            if (t === viewer || t.classList.contains('jgsfx-panel') || t.classList.contains('jgsfx-stage') || t.closest('.jgsfx-close')) {
                close();
            } else if (t.closest('.jgsfx-prev')) {
                move(-1);
            } else if (t.closest('.jgsfx-next')) {
                move(1);
            }
        });

        var stage = viewer.querySelector('.jgsfx-stage');
        stage.addEventListener('pointerdown', function (event) {
            if (event.pointerType === 'mouse') return;
            swipeStart = { x: event.clientX, y: event.clientY };
        });
        stage.addEventListener('pointerup', function (event) {
            if (!swipeStart) return;
            var dx = event.clientX - swipeStart.x, dy = event.clientY - swipeStart.y;
            swipeStart = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        });
        stage.addEventListener('pointercancel', function () { swipeStart = null; });
        return viewer;
    }

    function render() {
        if (!isOpen() || !items.length) return;
        var item = items[index];
        var img = viewer.querySelector('.jgsfx-img');
        img.src = item.src;
        img.alt = item.alt;
        viewer.querySelector('.jgsfx-count').textContent = 'Screenshot ' + (index + 1) + ' of ' + items.length;
        var multi = items.length > 1;
        viewer.querySelectorAll('.jgsfx-arrow').forEach(function (b) {
            b.style.visibility = multi ? 'visible' : 'hidden';
            b.disabled = !multi;
        });
    }

    function open(images, start, source) {
        if (document.body.classList.contains('jgs-screenshot-cropping') || document.querySelector(CROP_OPEN_SELECTOR)) return;
        items = images.map(function (img, i) {
            return { src: img.currentSrc || img.src, alt: img.alt || ('Screenshot ' + (i + 1)) };
        }).filter(function (item) { return !!item.src; });
        if (!items.length) return;
        index = Math.max(0, Math.min(items.length - 1, start));
        returnFocus = source || document.activeElement;
        build();
        viewer.hidden = false;
        render();
        document.body.classList.add('jgsfx-open');
        viewer.querySelector('.jgsfx-close').focus({ preventScroll: true });
    }

    function move(delta) {
        if (!isOpen() || items.length < 2) return;
        index = (index + delta + items.length) % items.length;
        render();
    }

    function close() {
        if (!isOpen()) return;
        viewer.hidden = true;
        viewer.querySelector('.jgsfx-img').removeAttribute('src');
        document.body.classList.remove('jgsfx-open');
        items = [];
        swipeStart = null;
        if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus({ preventScroll: true });
        returnFocus = null;
    }

    // Clicking a screenshot opens the viewer (capture phase, so the page cannot swallow it).
    document.addEventListener('click', function (event) {
        var t = event.target;
        if (!t || t.tagName !== 'IMG' || t.closest('button,a,input,select,textarea,label')) return;
        var gallery = t.closest(GALLERY_SELECTOR);
        if (!gallery) return;
        event.preventDefault();
        event.stopPropagation();
        var images = Array.prototype.slice.call(gallery.querySelectorAll('img'));
        open(images, images.indexOf(t), t);
    }, true);

    document.addEventListener('keydown', function (event) {
        var t = event.target;
        if (t && t.tagName === 'IMG' && t.closest(GALLERY_SELECTOR) && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            t.click();
            return;
        }
        if (!isOpen()) return;
        if (event.key === 'Escape') { event.preventDefault(); close(); }
        else if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
        else if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
    });

    // Card images: if the artwork URL is missing or blocked, show the local default.
    document.addEventListener('error', function (event) {
        var t = event.target;
        if (!t || t.tagName !== 'IMG' || t.dataset.jgsfxFallback === '1') return;
        if (t.closest(GALLERY_SELECTOR) || !t.closest('.card,.more-card,.thumb,.app-image,.app-hero,#appCard')) return;
        t.dataset.jgsfxFallback = '1';
        t.src = FALLBACK_ART;
    }, true);
})();
