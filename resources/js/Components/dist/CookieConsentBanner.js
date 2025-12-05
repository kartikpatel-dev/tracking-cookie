"use strict";
exports.__esModule = true;
exports.hasAcceptedCookies = exports.CookieConsentBanner = void 0;
var react_1 = require("react");
var button_1 = require("../Components/ui/button");
var react_2 = require("@tolgee/react");
var STORAGE_KEY = "cookie_consent_v1";
function getStoredConsent() {
    if (typeof window === "undefined")
        return null;
    try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return null;
        var parsed = JSON.parse(raw);
        if (parsed.expiresAt < Date.now()) {
            localStorage.removeItem(STORAGE_KEY);
            return null;
        }
        return parsed;
    }
    catch (_a) {
        return null;
    }
}
function CookieConsentBanner() {
    var _a = react_1.useState(false), visible = _a[0], setVisible = _a[1];
    react_1.useEffect(function () {
        var stored = getStoredConsent();
        if (!stored) {
            setVisible(true);
        }
    }, []);
    function setConsent(status) {
        var value = {
            status: status,
            expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
        setVisible(false);
        // Optional: dispatch event so tracking code hook can react
        window.dispatchEvent(new CustomEvent("cookie-consent-changed", { detail: value }));
    }
    if (!visible)
        return null;
    return (React.createElement("div", { className: "fixed inset-x-0 bottom-0 z-50 border-t bg-white/95 backdrop-blur shadow-lg" },
        React.createElement("div", { className: "mx-auto flex max-w-4xl flex-col items-start gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between" },
            React.createElement("div", { className: "space-y-1" },
                React.createElement("p", { className: "text-sm font-medium" },
                    React.createElement(react_2.T, { keyName: "cookie_banner.title", defaultValue: "We use cookies" })),
                React.createElement("p", { className: "text-xs text-muted-foreground" },
                    React.createElement(react_2.T, { keyName: "cookie_banner.description", defaultValue: "We use cookies to analyze traffic and improve your experience. You can accept or reject all cookies." }))),
            React.createElement("div", { className: "flex gap-2" },
                React.createElement(button_1.Button, { variant: "outline", size: "sm", onClick: function () { return setConsent("rejected"); } },
                    React.createElement(react_2.T, { keyName: "cookie_banner.reject_all", defaultValue: "Reject all" })),
                React.createElement(button_1.Button, { size: "sm", onClick: function () { return setConsent("accepted"); } },
                    React.createElement(react_2.T, { keyName: "cookie_banner.accept_all", defaultValue: "Accept all" }))))));
}
exports.CookieConsentBanner = CookieConsentBanner;
function hasAcceptedCookies() {
    var stored = getStoredConsent();
    return (stored === null || stored === void 0 ? void 0 : stored.status) === "accepted";
}
exports.hasAcceptedCookies = hasAcceptedCookies;
