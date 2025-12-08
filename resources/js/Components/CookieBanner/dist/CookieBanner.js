"use strict";
exports.__esModule = true;
// resources/js/Components/CookieBanner/CookieBanner.tsx
var react_1 = require("react");
var button_1 = require("@/Components/ui/button");
var react_2 = require("@tolgee/react");
function CookieBanner(_a) {
    var onAccept = _a.onAccept, onReject = _a.onReject;
    var _b = react_1.useState(false), isVisible = _b[0], setIsVisible = _b[1];
    react_1.useEffect(function () {
        var hasMadeChoice = localStorage.getItem('cookie_consent_v1');
        var choiceExpiry = localStorage.getItem('cookie_consent_expiry');
        // Check if choice has expired (30 days)
        if (choiceExpiry) {
            var expiryDate = new Date(choiceExpiry);
            if (expiryDate < new Date()) {
                localStorage.removeItem('cookie_consent_v1');
                localStorage.removeItem('cookie_consent_expiry');
                setIsVisible(true);
                return;
            }
        }
        if (!hasMadeChoice) {
            setIsVisible(true);
        }
    }, []);
    var handleAccept = function () {
        var expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        localStorage.setItem('cookie_consent_v1', 'accepted');
        localStorage.setItem('cookie_consent_expiry', expiryDate.toISOString());
        setIsVisible(false);
        onAccept();
    };
    var handleReject = function () {
        var expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 30);
        localStorage.setItem('cookie_consent_v1', 'rejected');
        localStorage.setItem('cookie_consent_expiry', expiryDate.toISOString());
        setIsVisible(false);
        onReject();
    };
    if (!isVisible)
        return null;
    return (React.createElement("div", { className: "fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-gray-200 shadow-lg" },
        React.createElement("div", { className: "container mx-auto max-w-6xl" },
            React.createElement("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4" },
                React.createElement("div", { className: "flex-1" },
                    React.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-1" },
                        React.createElement(react_2.T, { keyName: "cookie_banner_title" })),
                    React.createElement("p", { className: "text-gray-600" },
                        React.createElement(react_2.T, { keyName: "cookie_banner_description" }))),
                React.createElement("div", { className: "flex items-center gap-2" },
                    React.createElement(button_1.Button, { variant: "outline", onClick: handleReject, className: "border-gray-300 text-gray-700 hover:bg-gray-50" },
                        React.createElement(react_2.T, { keyName: "reject_all_button" })),
                    React.createElement(button_1.Button, { onClick: handleAccept, className: "bg-primary hover:bg-primary/90" },
                        React.createElement(react_2.T, { keyName: "accept_all_button" })))))));
}
exports["default"] = CookieBanner;
