"use strict";
exports.__esModule = true;
exports.TrackingCodeFormFields = void 0;
var React = require("react");
function TrackingCodeFormFields(_a) {
    var data = _a.data, setData = _a.setData, errors = _a.errors;
    return (React.createElement("div", { className: "space-y-6" },
        React.createElement("div", { className: "space-y-2" },
            React.createElement("label", { className: "block text-sm font-medium text-gray-700", htmlFor: "name" }, "Name"),
            React.createElement("input", { id: "name", className: "block w-full rounded-md border border-gray-300 px-3 py-2 text-sm", value: data.name, onChange: function (e) { return setData("name", e.target.value); } }),
            errors.name && (React.createElement("p", { className: "mt-1 text-xs text-red-600" }, errors.name))),
        React.createElement("div", { className: "space-y-2" },
            React.createElement("label", { className: "block text-sm font-medium text-gray-700", htmlFor: "script" }, "Tracking Script (without <script> tags)"),
            React.createElement("textarea", { id: "script", rows: 8, className: "block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono", value: data.script, onChange: function (e) { return setData("script", e.target.value); } }),
            errors.script && (React.createElement("p", { className: "mt-1 text-xs text-red-600" }, errors.script))),
        React.createElement("div", { className: "flex items-center justify-between" },
            React.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Active"),
            React.createElement("input", { type: "checkbox", checked: data.is_active, onChange: function (e) { return setData("is_active", e.target.checked); } }))));
}
exports.TrackingCodeFormFields = TrackingCodeFormFields;
