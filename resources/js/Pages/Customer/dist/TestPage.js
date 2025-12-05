"use strict";
exports.__esModule = true;
var react_1 = require("react");
var react_2 = require("@inertiajs/react");
var CustomerLayout_1 = require("@/Layouts/CustomerLayout");
var useTrackingCodes_1 = require("@/hooks/useTrackingCodes");
function TestPage() {
    var trackingCodes = react_2.usePage().props.trackingCodes;
    // This hook will execute tracking codes only if cookies are accepted
    useTrackingCodes_1.useTrackingCodes(trackingCodes || []);
    return (react_1["default"].createElement(CustomerLayout_1["default"], null,
        react_1["default"].createElement("div", { className: "bg-white rounded-xl shadow p-6 space-y-2" },
            react_1["default"].createElement("h1", { className: "text-xl font-bold" }, "Customer Test Page"),
            react_1["default"].createElement("p", { className: "text-sm text-gray-600" }, "This page is used to verify that tracking codes run only when cookies are accepted."),
            react_1["default"].createElement("p", { className: "text-xs text-gray-500" }, "Open DevTools \u2192 Console to see tracking logs."))));
}
exports["default"] = TestPage;
