"use strict";
exports.__esModule = true;
// Edit.tsx
var CustomerLayout_1 = require("../../../../js/Layouts/CustomerLayout");
var react_1 = require("@inertiajs/react");
var button_1 = require("../../../Components/ui/button");
var react_2 = require("@tolgee/react");
var TrackingCodeFormFields_1 = require("../../../Components/TrackingCode/TrackingCodeFormFields");
var ziggy_js_1 = require("ziggy-js");
function Edit(_a) {
    var trackingCode = _a.trackingCode;
    var t = react_2.useTranslate().t;
    var _b = react_1.useForm({
        name: trackingCode.name,
        script: trackingCode.script,
        is_active: trackingCode.is_active
    }), data = _b.data, setData = _b.setData, put = _b.put, processing = _b.processing, errors = _b.errors;
    function handleSubmit(e) {
        e.preventDefault();
        put(ziggy_js_1.route("settings.tracking-codes.update", trackingCode.id));
    }
    return (React.createElement(CustomerLayout_1["default"], { title: t("settings.tracking_codes.edit", "Edit Tracking Code"), back: ziggy_js_1.route("settings.tracking-codes.index") },
        React.createElement(react_1.Head, { title: t("settings.tracking_codes.edit", "Edit Tracking Code") }),
        React.createElement("form", { onSubmit: handleSubmit, className: "max-w-2xl space-y-8" },
            React.createElement(TrackingCodeFormFields_1.TrackingCodeFormFields, { data: data, setData: setData, errors: errors }),
            React.createElement(button_1.Button, { type: "submit", disabled: processing },
                React.createElement(react_2.T, { keyName: "common.save", defaultValue: "Save changes" })))));
}
exports["default"] = Edit;
