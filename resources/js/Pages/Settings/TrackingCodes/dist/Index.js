"use strict";
exports.__esModule = true;
// resources/js/Pages/Settings/TrackingCodes/Index.tsx
var CustomerLayout_1 = require("../../../../js/Layouts/CustomerLayout");
var button_1 = require("../../../Components/ui/button");
var lucide_react_1 = require("lucide-react");
var react_1 = require("@inertiajs/react");
var react_2 = require("@tolgee/react");
var sonner_1 = require("sonner");
var react_3 = require("react");
var dialog_1 = require("../../../Components/ui/dialog");
var label_1 = require("../../../Components/ui/label");
var ziggy_js_1 = require("ziggy-js");
function TrackingCodesIndex(_a) {
    var trackingCodes = _a.trackingCodes;
    var t = react_2.useTranslate().t;
    var flash = react_1.usePage().props.flash;
    var _b = react_3.useState(false), deleteDialogOpen = _b[0], setDeleteDialogOpen = _b[1];
    var _c = react_3.useState(null), trackingCodeToDelete = _c[0], setTrackingCodeToDelete = _c[1];
    react_3.useEffect(function () {
        if (flash === null || flash === void 0 ? void 0 : flash.error)
            sonner_1.toast.error(flash.error);
        if (flash === null || flash === void 0 ? void 0 : flash.success)
            sonner_1.toast.success(flash.success);
    }, [flash]);
    function handleDelete(id) {
        react_1.router["delete"](ziggy_js_1.route("settings.tracking-codes.destroy", id), {
            onSuccess: function () {
                setDeleteDialogOpen(false);
                setTrackingCodeToDelete(null);
            },
            onError: function () {
                sonner_1.toast.error(t("settings.tracking_codes.delete.error", "Failed to delete tracking code. Please try again."));
            }
        });
    }
    function renderStatusLabel(code) {
        var key = code.is_active
            ? "settings.tracking_codes.status.active"
            : "settings.tracking_codes.status.inactive";
        var cls = code.is_active
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800";
        return (React.createElement(label_1.Label, { className: "px-2 py-0.5 rounded-full text-xs font-semibold mr-2 " + cls },
            React.createElement(react_2.T, { keyName: key, defaultValue: code.is_active ? "Active" : "Inactive" })));
    }
    return (React.createElement(CustomerLayout_1["default"], { title: t("settings.tracking_codes.title", "Tracking Codes"), back: "/settings" },
        React.createElement(react_1.Head, { title: t("settings.tracking_codes.title", "Tracking Codes") }),
        React.createElement("div", { className: "flex justify-end" },
            React.createElement(button_1.Button, { asChild: true, variant: "default", className: "gap-2 px-4 max-sm:w-full" },
                React.createElement(react_1.Link, { href: ziggy_js_1.route("settings.tracking-codes.create") },
                    React.createElement(lucide_react_1.PlusIcon, { className: "size-3.5 text-white" }),
                    React.createElement(react_2.T, { keyName: "settings.tracking_codes.create", defaultValue: "Add Tracking Code" })))),
        React.createElement("div", { className: "h-6" }),
        trackingCodes.length <= 0 && (React.createElement("div", { className: "mt-6 text-center" },
            React.createElement("p", { className: "text-sm font-semibold" },
                React.createElement(react_2.T, { keyName: "settings.tracking_codes.empty.title", defaultValue: "No tracking codes yet" })),
            React.createElement("div", { className: "h-2" }),
            React.createElement("p", { className: "text-sm text-muted-foreground" },
                React.createElement(react_2.T, { keyName: "settings.tracking_codes.empty.description", defaultValue: "Create your first tracking code to inject scripts on customer pages." })))),
        React.createElement("div", { className: "grid grid-cols-1 gap-6 empty:hidden" }, trackingCodes.map(function (code) { return (React.createElement("div", { key: code.id, className: "flex flex-col rounded-md border border-gray-100 bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05),0px_1px_2px_0px_rgba(0,0,0,0.06)]" },
            React.createElement("div", { className: "flex flex-wrap items-center gap-4" },
                React.createElement("div", { className: "flex-1 min-w-[200px]" },
                    React.createElement(react_1.Link, { href: ziggy_js_1.route("settings.tracking-codes.edit", code.id) },
                        React.createElement("h3", { className: "text-lg font-bold text-gray-900" }, code.name)),
                    React.createElement("p", { className: "text-sm text-muted-foreground mt-1" },
                        React.createElement(react_2.T, { keyName: "settings.tracking_codes.created", defaultValue: "Created" }),
                        " ",
                        code.created_at)),
                React.createElement("div", { className: "flex items-center gap-2 ml-auto" },
                    renderStatusLabel(code),
                    React.createElement(react_1.Link, { href: ziggy_js_1.route("settings.tracking-codes.edit", code.id), className: "inline-flex items-center p-2 text-xs text-muted-foreground hover:text-primary" },
                        React.createElement(lucide_react_1.PencilIcon, { className: "size-4" })),
                    React.createElement("button", { type: "button", className: "inline-flex items-center p-2 text-xs text-muted-foreground hover:text-destructive", onClick: function () {
                            setTrackingCodeToDelete(code.id);
                            setDeleteDialogOpen(true);
                        } },
                        React.createElement(lucide_react_1.TrashIcon, { className: "size-4" })))))); })),
        React.createElement(dialog_1.Dialog, { open: deleteDialogOpen, onOpenChange: setDeleteDialogOpen },
            React.createElement(dialog_1.DialogContent, null,
                React.createElement(dialog_1.DialogHeader, null,
                    React.createElement(dialog_1.DialogTitle, null,
                        React.createElement(react_2.T, { keyName: "settings.tracking_codes.delete", defaultValue: "Delete Tracking Code" })),
                    React.createElement(dialog_1.DialogDescription, null,
                        React.createElement(react_2.T, { keyName: "settings.tracking_codes.delete.confirmation", defaultValue: "Are you sure you want to delete this tracking code? This action cannot be undone." }))),
                React.createElement(dialog_1.DialogFooter, null,
                    React.createElement(button_1.Button, { variant: "ghost", onClick: function () {
                            setDeleteDialogOpen(false);
                            setTrackingCodeToDelete(null);
                        } },
                        React.createElement(react_2.T, { keyName: "confirm_dialog.cancel", defaultValue: "Cancel" })),
                    React.createElement(button_1.Button, { variant: "ghost", className: "text-destructive", onClick: function () {
                            return trackingCodeToDelete && handleDelete(trackingCodeToDelete);
                        } },
                        React.createElement(react_2.T, { keyName: "settings.tracking_codes.delete.confirm", defaultValue: "Yes, delete" })))))));
}
exports["default"] = TrackingCodesIndex;
