/*
 * Joystick Go Store — Esc closes the window on top.
 *
 * Pages already close some of their own dialogs with Esc. This script is a safety net for every
 * other popup window: when Esc is pressed, the top-most window that is open is closed. The page's
 * own handlers run first, so a single Esc closes one layer, not the whole stack.
 */
(function (window, document) {
    'use strict';
    if (window.__jgsModalEsc) return;
    window.__jgsModalEsc = true;

    var SELECTOR = [
        '.overlay', '.modal', '.modal-overlay', '.modal-backdrop', '.contact-overlay',
        '.jgsv-overlay', '.lightbox', '.popup', '[role="dialog"]', '[aria-modal="true"]'
    ].join(',');
    var CLOSE_SELECTOR = [
        '[data-close]', '[data-dismiss]', '[aria-label="Close"]', '[aria-label="close"]',
        '.modal-close', '.overlay-close', '.close-btn', '.btn-close', '.close'
    ].join(',');
    var OPEN_CLASSES = ['show', 'active', 'open', 'is-open', 'visible'];

    function isShown(el) {
        if (!el || el.hidden) return false;
        var style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') return false;
        var rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    }

    // Highest z-index wins; on a tie, the element later in the page is on top.
    function topmost() {
        var found = null, foundZ = -Infinity;
        var candidates = document.querySelectorAll(SELECTOR);
        for (var i = 0; i < candidates.length; i++) {
            var el = candidates[i];
            if (!isShown(el)) continue;
            var z = parseInt(window.getComputedStyle(el).zIndex, 10);
            if (isNaN(z)) z = 0;
            if (z >= foundZ) { found = el; foundZ = z; }
        }
        return found;
    }

    function close(el) {
        var button = el.querySelector(CLOSE_SELECTOR);
        if (button && typeof button.click === 'function' && !button.disabled) {
            button.click();
        }
        if (!isShown(el)) return;
        OPEN_CLASSES.forEach(function (name) { el.classList.remove(name); });
        if (isShown(el) && el.getAttribute('role') === 'dialog') el.hidden = true;
    }

    var pending = null;
    function isEscape(event) {
        return event.key === 'Escape' || event.key === 'Esc';
    }

    // Capture phase: remember the window that is open before any page handler runs.
    window.addEventListener('keydown', function (event) {
        pending = isEscape(event) ? topmost() : null;
    }, true);

    // Bubble phase (after page handlers): close it only if the page did not already.
    window.addEventListener('keydown', function (event) {
        if (!isEscape(event) || !pending) return;
        var target = pending;
        pending = null;
        if (isShown(target)) close(target);
    }, false);
})(window, document);
