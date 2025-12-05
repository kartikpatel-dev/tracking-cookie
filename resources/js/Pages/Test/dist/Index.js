"use strict";
exports.__esModule = true;
var CookieConsentBanner_1 = require("@/Components/CookieConsentBanner");
function TestPage() {
    return (React.createElement("div", { className: "flex items-center justify-center min-h-screen bg-gray-100" },
        React.createElement(CookieConsentBanner_1.CookieConsentBanner, null),
        React.createElement("div", { className: "bg-white p-6 rounded-xl shadow-md text-center" },
            React.createElement("h1", { className: "text-xl font-bold text-blue-600" }, "Test Page - Tracking App"),
            React.createElement("p", { className: "text-sm text-gray-600 mt-2" }, "If you can see this, the build is working!"))));
}
exports["default"] = TestPage;
