(function () {
    "use strict";
    if (window.__jgsRealtimeNotifications)
        return;
    window.__jgsRealtimeNotifications = true;
    var API = "https://joystick-store-proxy.joystick-go-store.workers.dev";
    var SOCKET = "wss://joystick-store-proxy.joystick-go-store.workers.dev/api/user/notifications/live";
    var socket = null;
    var socketToken = "";
    var retryTimer = 0;
    var heartbeatTimer = 0;
    var retryDelay = 1000;
    var handled = Object.create(null);
    var channel = null;
    function readToken() {
        try {
            return localStorage.getItem("jgs_token") || sessionStorage.getItem("jgs_session_token") || "";
        }
        catch (_) {
            return "";
        }
    }
    function setUnreadCount(value) {
        var count = Math.max(0, Number(value) || 0);
        var label = count > 99 ? "99+" : String(count);
        try {
            localStorage.setItem("jgs_unread_cache", String(count));
        }
        catch (_) { }
        document.querySelectorAll("#bellBadge,#unreadBadge,#navBadge,[data-jgs-unread-badge]").forEach(function (badge) {
            badge.textContent = label;
            badge.hidden = count <= 0;
        });
        try {
            window.dispatchEvent(new Event("jgs:notifications-updated"));
        }
        catch (_) { }
        try {
            if (channel)
                channel.postMessage({ type: "unread-count", count: count, hasToken: !!readToken() });
        }
        catch (_) { }
    }
    function submissionDecision(item) {
        if (!item) return "";
        if (item.reference_type === "submission_upload") return "uploading";
        if (item.reference_type !== "submission" && item.reference_type !== "submission_admin" && item.notification_type !== "submission")
            return "";
        var message = String(item.message || "");
        if (/^✅\s*(?:Application approved:|Your (?:application|submission)\b.*\bapproved\b)/i.test(message))
            return "approved";
        if (/^❌\s*(?:Application declined:|Your (?:application|submission)\b.*\b(?:rejected|declined)\b)/i.test(message))
            return "declined";
        return "pending";
    }
    function notificationTarget(item) {
        if (item && Number(item.reference_id) > 0 && (item.reference_type === "submission" || item.reference_type === "submission_admin" || item.notification_type === "submission")) {
            var adminReview = item.reference_type === "submission_admin" || (/^📨/.test(String(item.message || "")) && /submitted/i.test(String(item.message || "")));
            return (adminReview ? "/admin?submission=" : "/my-uploads?submission=") + encodeURIComponent(item.reference_id);
        }
        return "/account?section=notifications";
    }
    function refreshUnreadCount() {
        var token = readToken();
        if (!token) {
            setUnreadCount(0);
            return;
        }
        fetch(API + "/api/user/notifications/unread-count", {
            method: "GET",
            headers: { "Accept": "application/json", "Authorization": "Bearer " + token },
            cache: "no-store"
        }).then(function (response) {
            if (!response.ok)
                return null;
            return response.json();
        }).then(function (data) {
            if (data)
                setUnreadCount(Number(data.count) || 0);
        }).catch(function () { });
    }
    function updateVisibleToast(item) {
        var root = document.getElementById("jgs-live-notification-root");
        if (!root)
            return;
        var targetId = String(item.id);
        var cards = root.querySelectorAll(".jgs-live-card[data-notification-id]");
        var decision = submissionDecision(item);
        cards.forEach(function (card) {
            if (card.getAttribute("data-notification-id") !== targetId)
                return;
            card.__jgsNotification = item;
            var heading = card.querySelector(".jgs-live-head span:last-child");
            var message = card.querySelector(".jgs-live-message");
            if (heading)
                heading.textContent = decision === "approved" ? "Application approved" : (decision === "declined" ? "Application declined" : (decision === "uploading" ? "Application upload started" : (decision === "pending" ? "Application pending review" : (item.notification_type === "submission" ? "New application submission" : "New notification"))));
            if (message)
                message.textContent = String(item.message || "You have a new notification.");
            var finalized = decision === "approved" || decision === "declined";
            card.setAttribute("data-finalized", finalized ? "true" : "false");
            if (finalized) {
                var action = card.querySelector(".jgs-live-action");
                if (action)
                    action.remove();
            }
        });
    }
    function mountStyles() {
        if (document.getElementById("jgs-realtime-notification-styles"))
            return;
        var style = document.createElement("style");
        style.id = "jgs-realtime-notification-styles";
        style.textContent = "#jgs-live-notification-root{position:fixed;top:calc(82px + env(safe-area-inset-top,0px));right:18px;z-index:2147483000;display:flex;flex-direction:column;gap:10px;width:min(390px,calc(100vw - 28px));pointer-events:none;font-family:Inter,Segoe UI,system-ui,sans-serif}#jgs-live-notification-root .jgs-live-card{position:relative;display:grid;grid-template-columns:40px minmax(0,1fr) 28px;gap:11px;align-items:start;padding:13px 12px;border:1px solid rgba(139,92,246,.42);border-radius:15px;background:rgba(15,17,36,.97);color:#f8f7ff;box-shadow:0 18px 48px rgba(0,0,0,.42),0 0 0 1px rgba(167,139,250,.08);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);pointer-events:auto;animation:jgsLiveIn .2s ease-out}#jgs-live-notification-root .jgs-live-icon{width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(167,139,250,.25);border-radius:12px;background:rgba(124,58,237,.18);color:#c4b5fd;font-size:17px}#jgs-live-notification-root .jgs-live-copy{min-width:0}#jgs-live-notification-root .jgs-live-head{display:flex;align-items:center;gap:8px;margin:1px 0 5px;font-size:12px;font-weight:850;color:#fff}#jgs-live-notification-root .jgs-live-dot{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 0 4px rgba(52,211,153,.12)}#jgs-live-notification-root .jgs-live-message{margin:0;color:#c9c9dc;font-size:12px;line-height:1.5;overflow-wrap:anywhere}#jgs-live-notification-root .jgs-live-reference{display:block;margin-top:6px;color:#a78bfa;font-size:10px;font-weight:750}#jgs-live-notification-root .jgs-live-action{display:inline-flex;margin-top:9px;padding:6px 10px;border:1px solid rgba(167,139,250,.36);border-radius:8px;background:rgba(124,58,237,.18);color:#ddd6fe;font-size:11px;font-weight:800;cursor:pointer}#jgs-live-notification-root .jgs-live-close{width:28px;height:28px;border:0;border-radius:8px;background:transparent;color:#9394ad;font-size:19px;cursor:pointer}#jgs-live-notification-root .jgs-live-close:hover{background:rgba(255,255,255,.08);color:#fff}@keyframes jgsLiveIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}@media(max-width:600px){#jgs-live-notification-root{top:calc(72px + env(safe-area-inset-top,0px));right:10px;width:calc(100vw - 20px)}}";
        document.head.appendChild(style);
    }
    function showToast(item) {
        mountStyles();
        var root = document.getElementById("jgs-live-notification-root");
        if (!root) {
            root = document.createElement("div");
            root.id = "jgs-live-notification-root";
            root.setAttribute("aria-live", "polite");
            root.setAttribute("aria-relevant", "additions");
            document.body.appendChild(root);
        }
        var card = document.createElement("div");
        card.className = "jgs-live-card";
        card.setAttribute("data-notification-id", String(item.id));
        var decision = submissionDecision(item);
        card.setAttribute("data-finalized", decision === "approved" || decision === "declined" ? "true" : "false");
        var icon = document.createElement("div");
        icon.className = "jgs-live-icon";
        icon.textContent = item.notification_type === "submission" ? "▣" : "✦";
        var copy = document.createElement("div");
        copy.className = "jgs-live-copy";
        var head = document.createElement("div");
        head.className = "jgs-live-head";
        var dot = document.createElement("span");
        dot.className = "jgs-live-dot";
        var heading = document.createElement("span");
        heading.textContent = decision === "approved" ? "Application approved" : (decision === "declined" ? "Application declined" : (decision === "uploading" ? "Application upload started" : (decision === "pending" ? "Application pending review" : (item.notification_type === "submission" ? "New application submission" : "New notification"))));
        head.append(dot, heading);
        var message = document.createElement("p");
        message.className = "jgs-live-message";
        message.textContent = String(item.message || "You have a new notification.");
        copy.append(head, message);
        if (Number(item.reference_id) > 0 && (item.notification_type === "submission" || item.reference_type === "submission" || item.reference_type === "submission_admin")) {
            var reference = document.createElement("small");
            reference.className = "jgs-live-reference";
            reference.textContent = "Submission ID #" + String(item.reference_id);
            copy.appendChild(reference);
        }
        if (decision === "pending" && Number(item.reference_id) > 0) {
            var action = document.createElement("button");
            action.type = "button";
            action.className = "jgs-live-action";
            action.textContent = "Review application";
            action.addEventListener("click", function () { window.location.assign(notificationTarget(item)); });
            copy.appendChild(action);
        }
        var close = document.createElement("button");
        close.type = "button";
        close.className = "jgs-live-close";
        close.setAttribute("aria-label", "Dismiss notification");
        close.textContent = "×";
        close.addEventListener("click", function () { card.remove(); });
        card.addEventListener("click", function (event) {
            if (event.target.closest("button") || card.getAttribute("data-finalized") === "true")
                return;
            window.location.assign(notificationTarget(card.__jgsNotification || item));
        });
        card.append(icon, copy, close);
        root.prepend(card);
        while (root.children.length > 4)
            root.lastElementChild.remove();
        window.setTimeout(function () { if (card.isConnected)
            card.remove(); }, 9000);
        if (document.hidden && "Notification" in window && Notification.permission === "granted") {
            try {
                var nativeNotice = new Notification(heading.textContent, { body: String(item.message || "You have a new notification."), icon: "/favicon.ico", tag: "jgs-notification-" + item.id });
                nativeNotice.onclick = function () { window.focus(); window.location.assign(notificationTarget(item)); };
            }
            catch (_) { }
        }
    }
    function receive(item) {
        if (!item || item.id == null)
            return;
        var id = String(item.id);
        if (handled[id]) {
            updateVisibleToast(item);
            try {
                document.dispatchEvent(new CustomEvent("jgs:notification-updated", { detail: item }));
            }
            catch (_) { }
            refreshUnreadCount();
            return;
        }
        handled[id] = true;
        if (Object.keys(handled).length > 300)
            handled = Object.create(null);
        if (!Number(item.is_read)) {
            var cached = 0;
            try {
                cached = Number(localStorage.getItem("jgs_unread_cache")) || 0;
            }
            catch (_) { }
            setUnreadCount(cached + 1);
        }
        try {
            document.dispatchEvent(new CustomEvent("jgs:notification-received", { detail: item }));
        }
        catch (_) { }
        var overlay = document.getElementById("notificationsOverlay");
        if (overlay && overlay.classList.contains("show")) {
            var refreshButton = document.getElementById("notifRefresh");
            if (refreshButton)
                refreshButton.click();
        }
        showToast(item);
    }
    function clearTimers() {
        if (retryTimer)
            window.clearTimeout(retryTimer);
        if (heartbeatTimer)
            window.clearInterval(heartbeatTimer);
        retryTimer = 0;
        heartbeatTimer = 0;
    }
    function scheduleReconnect() {
        clearTimers();
        if (!readToken())
            return;
        var wait = Math.min(retryDelay, 30000);
        retryDelay = Math.min(retryDelay * 2, 30000);
        retryTimer = window.setTimeout(connect, wait);
    }
    function connect() {
        var token = readToken();
        if (!token) {
            if (socket) {
                try {
                    socket.close(1000, "Signed out");
                }
                catch (_) { }
            }
            socket = null;
            socketToken = "";
            clearTimers();
            return;
        }
        if (socket && socketToken === token && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING))
            return;
        if (socket) {
            try {
                socket.close(1000, "Reconnecting");
            }
            catch (_) { }
        }
        clearTimers();
        socketToken = token;
        try {
            socket = new WebSocket(SOCKET, ["jgs-notifications-v1", "jgs-auth." + token]);
        }
        catch (_) {
            scheduleReconnect();
            return;
        }
        socket.addEventListener("open", function () {
            retryDelay = 1000;
            heartbeatTimer = window.setInterval(function () {
                if (socket && socket.readyState === WebSocket.OPEN) {
                    try {
                        socket.send("ping");
                    }
                    catch (_) { }
                }
            }, 25000);
        });
        socket.addEventListener("message", function (event) {
            if (event.data === "pong")
                return;
            try {
                var data = JSON.parse(event.data);
                if (data && data.type === "notification")
                    receive(data.notification);
            }
            catch (_) { }
        });
        socket.addEventListener("close", scheduleReconnect);
        socket.addEventListener("error", function () { try {
            socket.close();
        }
        catch (_) { } });
    }
    try {
        if ("BroadcastChannel" in window) {
            channel = new BroadcastChannel("notification-sync");
            channel.onmessage = function (event) {
                var data = event && event.data;
                if (data && data.type === "unread-count" && data.hasToken === !!readToken()) {
                    document.querySelectorAll("#bellBadge,#unreadBadge,#navBadge,[data-jgs-unread-badge]").forEach(function (badge) {
                        var count = Math.max(0, Number(data.count) || 0);
                        badge.textContent = count > 99 ? "99+" : String(count);
                        badge.hidden = !readToken() || count <= 0;
                    });
                }
            };
        }
    }
    catch (_) { }
    window.addEventListener("storage", function (event) {
        if (!event || event.key === "jgs_token" || event.key === "jgs_unread_cache")
            connect();
    });
    window.addEventListener("focus", connect);
    document.addEventListener("visibilitychange", function () { if (!document.hidden)
        connect(); });
    connect();
})();
