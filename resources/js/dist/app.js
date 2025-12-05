"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
// resources/js/app.tsx
var react_1 = require("react");
var client_1 = require("react-dom/client");
var react_2 = require("@inertiajs/react");
var inertia_helpers_1 = require("laravel-vite-plugin/inertia-helpers");
var react_3 = require("@tolgee/react");
var tolgee_1 = require("./tolgee");
react_2.createInertiaApp({
    title: function (title) { return title + " - Your App"; },
    resolve: function (name) { return inertia_helpers_1.resolvePageComponent("./Pages/" + name + ".tsx", import.meta.glob('./Pages/**/*.tsx')); },
    setup: function (_a) {
        var el = _a.el, App = _a.App, props = _a.props;
        var root = client_1.createRoot(el);
        //root.render(<App {...props} />);
        root.render(react_1["default"].createElement(react_1["default"].StrictMode, null,
            react_1["default"].createElement(react_3.TolgeeProvider, { tolgee: tolgee_1.tolgee, fallback: react_1["default"].createElement("div", null, "Loading\u2026") },
                react_1["default"].createElement(App, __assign({}, props)))));
    }
});
