"use strict";
exports.__esModule = true;
// Create.tsx
var CustomerLayout_1 = require("../../../../js/Layouts/CustomerLayout");
var react_1 = require("@inertiajs/react");
var button_1 = require("../../../Components/ui/button");
var react_2 = require("@tolgee/react");
var TrackingCodeFormFields_1 = require("../../../Components/TrackingCode/TrackingCodeFormFields");
var ziggy_js_1 = require("ziggy-js");
function Create() {
    var t = react_2.useTranslate().t;
    var _a = react_1.useForm({
        name: "",
        script: "",
        is_active: true
    }), data = _a.data, setData = _a.setData, post = _a.post, processing = _a.processing, errors = _a.errors;
    function handleSubmit(e) {
        e.preventDefault();
        post(ziggy_js_1.route("settings.tracking-codes.store"));
    }
    return (React.createElement(CustomerLayout_1["default"], { title: t("settings.tracking_codes.create", "Add Tracking Code"), back: ziggy_js_1.route("settings.tracking-codes.index") },
        React.createElement(react_1.Head, { title: t("settings.tracking_codes.create", "Add Tracking Code") }),
        React.createElement("form", { onSubmit: handleSubmit, className: "max-w-2xl space-y-8" },
            React.createElement(TrackingCodeFormFields_1.TrackingCodeFormFields, { data: data, setData: setData, errors: errors }),
            React.createElement(button_1.Button, { type: "submit", disabled: processing },
                React.createElement(react_2.T, { keyName: "common.save", defaultValue: "Save" })))));
}
exports["default"] = Create;
