"use strict";
exports.__esModule = true;
exports.DialogFooter = exports.DialogDescription = exports.DialogTitle = exports.DialogHeader = exports.DialogContent = exports.Dialog = void 0;
var React = require("react");
function Dialog(_a) {
    var open = _a.open, onOpenChange = _a.onOpenChange, children = _a.children;
    if (!open)
        return null;
    function handleBackdropClick() {
        if (onOpenChange)
            onOpenChange(false);
    }
    return (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40", onClick: handleBackdropClick },
        React.createElement("div", { className: "mx-4 max-w-lg rounded-lg bg-white p-6 shadow-lg", onClick: function (e) { return e.stopPropagation(); } }, children)));
}
exports.Dialog = Dialog;
function DialogContent(_a) {
    var children = _a.children;
    // Content styling is handled in Dialog above, so just render children
    return React.createElement(React.Fragment, null, children);
}
exports.DialogContent = DialogContent;
function DialogHeader(_a) {
    var children = _a.children;
    return React.createElement("div", { className: "mb-4" }, children);
}
exports.DialogHeader = DialogHeader;
function DialogTitle(_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b;
    var classes = ["text-lg font-semibold", className].filter(Boolean).join(" ");
    return React.createElement("h2", { className: classes }, children);
}
exports.DialogTitle = DialogTitle;
function DialogDescription(_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b;
    var classes = ["text-sm text-gray-600", className].filter(Boolean).join(" ");
    return React.createElement("p", { className: classes }, children);
}
exports.DialogDescription = DialogDescription;
function DialogFooter(_a) {
    var children = _a.children;
    return React.createElement("div", { className: "mt-6 flex justify-end gap-2" }, children);
}
exports.DialogFooter = DialogFooter;
