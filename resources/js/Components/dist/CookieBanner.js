"use strict";
exports.__esModule = true;
// resources/js/Components/CookieBanner.tsx
var react_1 = require("react");
var button_1 = require("../Components/ui/button");
var lucide_react_1 = require("lucide-react");
var react_2 = require("@tolgee/react");
function CookieBanner() {
    var _a = react_1.useState(false), isVisible = _a[0], setIsVisible = _a[1];
    react_1.useEffect(function () {
        var consent = localStorage.getItem("cookie_consent_v1");
        var consentDate = localStorage.getItem("cookie_consent_date");
        // Check if consent exists and is less than 30 days old
        if (consent && consentDate) {
            var date = new Date(consentDate);
            var now = new Date();
            var diffTime = Math.abs(now.getTime() - date.getTime());
            var diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if (diffDays <= 30) {
                return; // Consent is still valid
            }
        }
        // If no consent or expired, show banner
        if (!consent) {
            setIsVisible(true);
        }
    }, []);
    var handleAccept = function () {
        localStorage.setItem("cookie_consent_v1", "accepted");
        localStorage.setItem("cookie_consent_date", new Date().toISOString());
        setIsVisible(false);
        window.dispatchEvent(new Event("cookieConsentChanged"));
    };
    var handleReject = function () {
        localStorage.setItem("cookie_consent_v1", "rejected");
        localStorage.setItem("cookie_consent_date", new Date().toISOString());
        setIsVisible(false);
        window.dispatchEvent(new Event("cookieConsentChanged"));
    };
    var handleClose = function () {
        setIsVisible(false);
    };
    if (!isVisible)
        return null;
    return (React.createElement("div", { className: "fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-gray-200 shadow-lg" },
        React.createElement("div", { className: "max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" },
            React.createElement("div", { className: "flex-1" },
                React.createElement("div", { className: "flex items-start justify-between" },
                    React.createElement("h3", { className: "font-semibold text-lg mb-2" },
                        React.createElement(react_2.T, null, "Cookie Preferences")),
                    React.createElement(button_1.Button, { variant: "ghost", size: "sm", onClick: handleClose, className: "h-8 w-8 p-0" },
                        React.createElement(lucide_react_1.XIcon, { className: "h-4 w-4" }))),
                React.createElement("p", { className: "text-gray-600 text-sm" },
                    React.createElement(react_2.T, null, "We use cookies to enhance your experience and analyze site traffic. You can accept all cookies or reject them."))),
            React.createElement("div", { className: "flex items-center space-x-3" },
                React.createElement(button_1.Button, { variant: "outline", onClick: handleReject, className: "border-gray-300" },
                    React.createElement(react_2.T, null, "Reject All")),
                React.createElement(button_1.Button, { onClick: handleAccept, className: "bg-primary hover:bg-primary/90" },
                    React.createElement(react_2.T, null, "Accept All"))))));
}
exports["default"] = CookieBanner;
