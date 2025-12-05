"use strict";
exports.__esModule = true;
var react_1 = require("@inertiajs/react");
var useTrackingCodes_1 = require("@/hooks/useTrackingCodes");
function CustomerPage() {
    var trackingCodes = react_1.usePage().props.trackingCodes;
    useTrackingCodes_1.useTrackingCodes(trackingCodes || []);
    return (
    // your page JSX
    React.createElement("div", null, "Customer content here"));
}
exports["default"] = CustomerPage;
