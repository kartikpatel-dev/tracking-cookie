"use strict";
exports.__esModule = true;
// resources/js/Components/TrackingCodes/DeleteTrackingCodeDialog.tsx
var alert_dialog_1 = require("@/Components/ui/alert-dialog");
var react_1 = require("@inertiajs/react");
var ziggy_js_1 = require("ziggy-js");
var react_2 = require("@tolgee/react");
function DeleteTrackingCodeDialog(_a) {
    var open = _a.open, onOpenChange = _a.onOpenChange, trackingCode = _a.trackingCode;
    var handleDelete = function () {
        if (trackingCode) {
            react_1.router["delete"](ziggy_js_1.route('tracking-codes.destroy', trackingCode.id), {
                onSuccess: function () {
                    onOpenChange(false);
                }
            });
        }
    };
    return (React.createElement(alert_dialog_1.AlertDialog, { open: open, onOpenChange: onOpenChange },
        React.createElement(alert_dialog_1.AlertDialogContent, null,
            React.createElement(alert_dialog_1.AlertDialogHeader, null,
                React.createElement(alert_dialog_1.AlertDialogTitle, null,
                    React.createElement(react_2.T, { keyName: "delete_confirmation_title" })),
                React.createElement(alert_dialog_1.AlertDialogDescription, null,
                    React.createElement(react_2.T, { keyName: "delete_confirmation_message" }))),
            React.createElement(alert_dialog_1.AlertDialogFooter, null,
                React.createElement(alert_dialog_1.AlertDialogCancel, null,
                    React.createElement(react_2.T, { keyName: "delete_confirmation_cancel" })),
                React.createElement(alert_dialog_1.AlertDialogAction, { onClick: handleDelete, className: "bg-red-600 hover:bg-red-700" },
                    React.createElement(react_2.T, { keyName: "delete_confirmation_confirm" }))))));
}
exports["default"] = DeleteTrackingCodeDialog;
