/*
 * Joystick Go Store — site-wide warning banner.
 *
 * The admin publishes a message under Admin > Settings > Site-wide banner. Every page loads this
 * script, asks the API for the current banner, and shows it at the top of the page in the same
 * amber style as the "Local preview" notice. Visitors can dismiss it; it comes back only when the
 * admin publishes a new banner. If the API cannot be reached (for example a file:// preview), the
 * script does nothing.
 */
(function (window, document) {
    'use strict';
    if (window.JGSSiteBanner) return;

    var API = 'https://joystick-store-proxy.joystick-go-store.workers.dev';
    var ENDPOINT = API + '/api/settings/site-banner';
    var BAR_ID = 'jgsSiteBanner';
    var SPACER_ID = 'jgsSiteBannerSpacer';
    var STYLE_ID = 'jgs-site-banner-style';
    var DISMISS_KEY = 'jgs_site_banner_dismissed';
    var REFRESH_MS = 5 * 60 * 1000;

    // Warning reuses the exact "Local preview" colours; the other levels use the same construction.
    var LEVELS = {
        warning: { label: 'Warning', role: 'status', text: '#ffe6b0', strong: '#ffd27a', border: 'rgba(245,158,11,.38)', bg: 'linear-gradient(180deg,rgba(84,55,10,.94),rgba(58,38,7,.94))' },
        info: { label: 'Notice', role: 'status', text: '#d6e9ff', strong: '#93c5fd', border: 'rgba(96,165,250,.38)', bg: 'linear-gradient(180deg,rgba(16,48,92,.94),rgba(9,31,62,.94))' },
        success: { label: 'Update', role: 'status', text: '#d6f7e6', strong: '#6ee7b7', border: 'rgba(52,211,153,.38)', bg: 'linear-gradient(180deg,rgba(10,70,48,.94),rgba(6,46,32,.94))' },
        danger: { label: 'Important', role: 'alert', text: '#ffd6d6', strong: '#fca5a5', border: 'rgba(248,113,113,.42)', bg: 'linear-gradient(180deg,rgba(92,18,18,.94),rgba(64,11,11,.94))' }
    };

    function levelFor(banner) {
        return LEVELS[banner && banner.level] || LEVELS.warning;
    }

    function injectStyle() {
        if (document.getElementById(STYLE_ID)) return;
        var style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent =
            '.jgs-sb{display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 14px;text-align:center;' +
            'font:700 11px/1.4 Inter,"Segoe UI",sans-serif;box-sizing:border-box;width:100%}' +
            '.jgs-sb-text{min-width:0;overflow-wrap:anywhere}' +
            '.jgs-sb-text b{font-weight:800}' +
            '#' + BAR_ID + '{position:fixed;left:0;right:0;z-index:99;border-bottom:1px solid;box-shadow:0 6px 18px rgba(0,0,0,.25)}' +
            '.jgs-sb-inline{border:1px solid;border-radius:10px}' +
            '.jgs-sb-dismiss{flex:0 0 auto;width:26px;height:26px;margin:0;padding:0;border:1px solid currentColor;border-radius:8px;' +
            'background:transparent;color:inherit;opacity:.8;font:700 15px/1 Inter,"Segoe UI",sans-serif;cursor:pointer;display:grid;place-items:center}' +
            '.jgs-sb-dismiss:hover,.jgs-sb-dismiss:focus-visible{opacity:1;outline:none;background:rgba(255,255,255,.1)}' +
            '@media(max-width:560px){#' + BAR_ID + '{font-size:10px}.jgs-sb{padding:7px 10px}}';
        (document.head || document.documentElement).appendChild(style);
    }

    function paint(el, level) {
        el.style.color = level.text;
        el.style.background = level.bg;
        el.style.borderColor = level.border;
    }

    function buildBanner(banner, inline) {
        var level = levelFor(banner);
        var el = document.createElement('div');
        el.className = 'jgs-sb' + (inline ? ' jgs-sb-inline' : '');
        el.setAttribute('role', level.role);
        paint(el, level);

        var text = document.createElement('span');
        text.className = 'jgs-sb-text';
        var label = document.createElement('b');
        label.textContent = level.label;
        label.style.color = level.strong;
        text.appendChild(label);
        // textContent only: the admin's message is never parsed as HTML.
        text.appendChild(document.createTextNode(' — ' + String(banner.message || '')));
        el.appendChild(text);

        if (!inline && banner.dismissible !== false) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'jgs-sb-dismiss';
            button.setAttribute('aria-label', 'Dismiss banner');
            button.title = 'Dismiss';
            button.textContent = '×';
            button.addEventListener('click', function () {
                try { localStorage.setItem(DISMISS_KEY, String(banner.updated_at || 'shown')); } catch (_) { }
                unmount();
            });
            el.appendChild(button);
        }
        return el;
    }

    function isDismissed(banner) {
        try {
            return localStorage.getItem(DISMISS_KEY) === String(banner.updated_at || 'shown');
        } catch (_) {
            return false;
        }
    }

    // Bottom edge of the fixed top header, so the banner sits directly under it.
    function headerBottom() {
        var bottom = 0;
        var headers = document.querySelectorAll('header');
        for (var i = 0; i < headers.length; i++) {
            var header = headers[i];
            var style = window.getComputedStyle(header);
            if (style.display === 'none' || style.position !== 'fixed') continue;
            var rect = header.getBoundingClientRect();
            if (rect.height <= 0 || rect.height > 160 || rect.top > 1) continue;
            bottom = Math.max(bottom, rect.bottom);
        }
        return Math.round(bottom);
    }

    function layout() {
        var bar = document.getElementById(BAR_ID);
        var spacer = document.getElementById(SPACER_ID);
        if (!bar || !spacer) return;
        bar.style.top = headerBottom() + 'px';
        // The spacer pushes the page down by the banner's height so nothing sits underneath it.
        spacer.style.height = bar.offsetHeight + 'px';
    }

    function unmount() {
        var bar = document.getElementById(BAR_ID);
        var spacer = document.getElementById(SPACER_ID);
        if (bar) bar.parentNode.removeChild(bar);
        if (spacer) spacer.parentNode.removeChild(spacer);
    }

    function mount(banner) {
        unmount();
        if (!banner || !banner.enabled || !banner.message || isDismissed(banner)) return;
        injectStyle();
        var spacer = document.createElement('div');
        spacer.id = SPACER_ID;
        spacer.setAttribute('aria-hidden', 'true');
        var bar = buildBanner(banner, false);
        bar.id = BAR_ID;
        document.body.insertBefore(spacer, document.body.firstChild);
        document.body.insertBefore(bar, spacer);
        layout();
    }

    var lastBanner = null;
    function load() {
        var controller = typeof AbortController === 'function' ? new AbortController() : null;
        var timer = controller ? setTimeout(function () { controller.abort(); }, 8000) : 0;
        return fetch(ENDPOINT, {
            headers: { Accept: 'application/json' },
            cache: 'no-store',
            signal: controller ? controller.signal : undefined
        }).then(function (response) {
            if (!response.ok) throw new Error('Site banner request failed');
            return response.json();
        }).then(function (data) {
            var banner = data && data.banner ? data.banner : null;
            // Re-render only when the banner changed, so a visible banner does not flicker on refresh.
            if (JSON.stringify(banner) !== JSON.stringify(lastBanner)) {
                lastBanner = banner;
                mount(banner);
            }
        }).catch(function () {
            // Keep whatever is showing; the API may simply be unreachable (for example a file:// preview).
        }).then(function () {
            clearTimeout(timer);
        });
    }

    var resizeFrame = 0;
    window.addEventListener('resize', function () {
        if (resizeFrame) return;
        resizeFrame = window.requestAnimationFrame(function () { resizeFrame = 0; layout(); });
    });

    window.JGSSiteBanner = {
        // Renders a banner inline (used by the admin preview). Never fixed, never dismissible.
        render: function (container, banner) {
            if (!container) return;
            injectStyle();
            container.innerHTML = '';
            if (!banner || !banner.message) {
                var empty = document.createElement('div');
                empty.className = 'jgs-sb-preview-empty';
                empty.textContent = 'The banner preview appears here.';
                empty.style.cssText = 'font-size:12px;color:rgba(255,255,255,.4);padding:8px 0;';
                container.appendChild(empty);
                return;
            }
            container.appendChild(buildBanner(Object.assign({}, banner, { dismissible: false }), true));
        },
        refresh: load
    };

    function init() {
        load();
        setInterval(load, REFRESH_MS);
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) load();
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})(window, document);
