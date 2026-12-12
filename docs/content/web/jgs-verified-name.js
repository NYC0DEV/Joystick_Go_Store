(function () {
    'use strict';
    if (window.__jgsVerifiedNameBadge)
        return;
    window.__jgsVerifiedNameBadge = true;

    var badgeMarkup = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1.6 14.33 3.31l2.87-.32 1.16 2.65 2.65 1.16-.32 2.87L22.4 12l-1.71 2.33.32 2.87-2.65 1.16-1.16 2.65-2.87-.32L12 22.4l-2.33-1.71-2.87.32-1.16-2.65-2.65-1.16.32-2.87L1.6 12l1.71-2.33-.32-2.87 2.65-1.16L6.8 2.99l2.87.32L12 1.6Z" fill="#38bdf8"></path><path d="m7.6 12.4 2.7 2.7 6.1-6.1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

    var style = document.createElement('style');
    style.id = 'jgs-verified-name-style';
    style.textContent = '.dd-name.jgs-verified-name{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:7px!important;min-width:0!important;max-width:100%!important;text-align:left!important}.dd-name .jgs-verified-name-text,#adminUsername .jgs-verified-name-text{display:inline-block!important;min-width:0!important;max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;background:linear-gradient(100deg,#e8e5ff,#b9b0ff 58%,#a6d9ff)!important;color:transparent!important;-webkit-text-fill-color:transparent!important;background-clip:text!important;-webkit-background-clip:text!important}.jgs-name-verified-icon{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 19px!important;width:19px!important;height:19px!important;margin:0!important;vertical-align:middle!important;filter:drop-shadow(0 2px 5px rgba(56,189,248,.2))!important}.jgs-name-verified-icon svg{display:block!important;width:19px!important;height:19px!important}.user-name-line .jgs-name-verified-icon{flex-basis:19px!important}';
    document.head.appendChild(style);

    function readUser() {
        if (window.JGS_VERIFIED_BADGE_USER && typeof window.JGS_VERIFIED_BADGE_USER === 'object')
            return window.JGS_VERIFIED_BADGE_USER;
        try {
            var token = localStorage.getItem('jgs_token') || sessionStorage.getItem('jgs_session_token');
            if (!token)
                return null;
            var localUser = JSON.parse(localStorage.getItem('jgs_current_user') || 'null');
            if (localUser && typeof localUser === 'object')
                return localUser;
            var sessionUser = JSON.parse(sessionStorage.getItem('jgs_session_user') || 'null');
            return sessionUser && typeof sessionUser === 'object' ? sessionUser : null;
        }
        catch (_) {
            return null;
        }
    }

    function verifiedUser(user) {
        if (!user || typeof user !== 'object')
            return false;
        var admin = Number(user.is_admin) === 1 || user.is_admin === true || String(user.role || '').toLowerCase() === 'admin';
        return admin || Number(user.is_verified) === 1 || user.is_verified === true;
    }

    function decorate(node, user) {
        if (!node)
            return;
        var existingLabel = node.querySelector(':scope > .jgs-verified-name-text');
        var name = String(existingLabel ? existingLabel.textContent : node.textContent || '').replace(/\s+/g, ' ').trim();
        if (!name)
            return;
        var showBadge = verifiedUser(user) && name !== 'Guest' && !/^Loading/i.test(name);
        var stamp = name + '|' + (showBadge ? '1' : '0');
        if (node.dataset.jgsVerifiedNameStamp === stamp && existingLabel)
            return;

        node.replaceChildren();
        var label = document.createElement('span');
        label.className = 'jgs-verified-name-text';
        label.textContent = name;
        node.appendChild(label);

        if (showBadge) {
            var badge = document.createElement('span');
            badge.className = 'jgs-name-verified-icon';
            badge.setAttribute('role', 'img');
            badge.setAttribute('aria-label', Number(user.is_admin) === 1 || user.is_admin === true || String(user.role || '').toLowerCase() === 'admin' ? 'Verified administrator' : 'Verified account');
            badge.setAttribute('title', badge.getAttribute('aria-label'));
            badge.innerHTML = badgeMarkup;
            node.appendChild(badge);
        }
        node.classList.add('jgs-verified-name');
        node.dataset.jgsVerifiedNameStamp = stamp;
    }

    function sync() {
        var user = readUser();
        document.querySelectorAll('.dd-name').forEach(function (node) {
            decorate(node, user);
        });
        var adminName = document.getElementById('adminUsername');
        if (adminName)
            decorate(adminName, user);
    }

    var observer = new MutationObserver(function () {
        sync();
    });
    if (document.body)
        observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    window.addEventListener('jgs:user-updated', sync);
    sync();
    window.setInterval(sync, 1500);
})();
