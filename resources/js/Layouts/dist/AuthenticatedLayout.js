"use strict";
exports.__esModule = true;
// resources/js/Layouts/AuthenticatedLayout.tsx
var react_1 = require("react");
var react_2 = require("@inertiajs/react");
var ApplicationLogo_1 = require("../Components/ApplicationLogo");
var Dropdown_1 = require("../Components/Dropdown");
var NavLink_1 = require("../Components/NavLink");
var ResponsiveNavLink_1 = require("../Components/ResponsiveNavLink");
function AuthenticatedLayout(_a) {
    var user = _a.user, header = _a.header, children = _a.children;
    var _b = react_1.useState(false), showingNavigationDropdown = _b[0], setShowingNavigationDropdown = _b[1];
    function route(arg0) {
        throw new Error('Function not implemented.');
    }
    return (React.createElement("div", { className: "min-h-screen bg-gray-100" },
        React.createElement("nav", { className: "bg-white border-b border-gray-100" },
            React.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
                React.createElement("div", { className: "flex justify-between h-16" },
                    React.createElement("div", { className: "flex" },
                        React.createElement("div", { className: "shrink-0 flex items-center" },
                            React.createElement(react_2.Link, { href: "/" },
                                React.createElement(ApplicationLogo_1["default"], { className: "block h-9 w-auto fill-current text-gray-800" }))),
                        React.createElement("div", { className: "hidden space-x-8 sm:-my-px sm:ms-10 sm:flex" },
                            React.createElement(NavLink_1["default"], { href: route('dashboard'), active: route().current('dashboard') }, "Dashboard"),
                            React.createElement(NavLink_1["default"], { href: route('tracking-codes.index'), active: route().current('tracking-codes.index') }, "Tracking Codes"))),
                    React.createElement("div", { className: "hidden sm:flex sm:items-center sm:ms-6" },
                        React.createElement("div", { className: "ms-3 relative" },
                            React.createElement(Dropdown_1.Dropdown, null,
                                React.createElement(Dropdown_1.Dropdown.Trigger, null,
                                    React.createElement("span", { className: "inline-flex rounded-md" },
                                        React.createElement("button", { type: "button", className: "inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150" },
                                            (user === null || user === void 0 ? void 0 : user.name) || 'User',
                                            React.createElement("svg", { className: "ms-2 -me-0.5 h-4 w-4", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 20 20", fill: "currentColor" },
                                                React.createElement("path", { fillRule: "evenodd", d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z", clipRule: "evenodd" }))))),
                                React.createElement(Dropdown_1.Dropdown.Content, null,
                                    React.createElement(Dropdown_1.Dropdown.Link, { href: route('profile.edit') }, "Profile"),
                                    React.createElement(Dropdown_1.Dropdown.Link, { href: route('logout'), method: "post", as: "button" }, "Log Out"))))),
                    React.createElement("div", { className: "-me-2 flex items-center sm:hidden" },
                        React.createElement("button", { onClick: function () { return setShowingNavigationDropdown(function (previousState) { return !previousState; }); }, className: "inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out" },
                            React.createElement("svg", { className: "h-6 w-6", stroke: "currentColor", fill: "none", viewBox: "0 0 24 24" },
                                React.createElement("path", { className: !showingNavigationDropdown ? 'inline-flex' : 'hidden', strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M4 6h16M4 12h16M4 18h16" }),
                                React.createElement("path", { className: showingNavigationDropdown ? 'inline-flex' : 'hidden', strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M6 18L18 6M6 6l12 12" })))))),
            React.createElement("div", { className: (showingNavigationDropdown ? 'block' : 'hidden') + ' sm:hidden' },
                React.createElement("div", { className: "pt-2 pb-3 space-y-1" },
                    React.createElement(ResponsiveNavLink_1["default"], { href: route('dashboard'), active: route().current('dashboard') }, "Dashboard"),
                    React.createElement(ResponsiveNavLink_1["default"], { href: route('tracking-codes.index'), active: route().current('tracking-codes.index') }, "Tracking Codes")),
                React.createElement("div", { className: "pt-4 pb-1 border-t border-gray-200" },
                    React.createElement("div", { className: "px-4" },
                        React.createElement("div", { className: "font-medium text-base text-gray-800" }, user === null || user === void 0 ? void 0 : user.name),
                        React.createElement("div", { className: "font-medium text-sm text-gray-500" }, user === null || user === void 0 ? void 0 : user.email)),
                    React.createElement("div", { className: "mt-3 space-y-1" },
                        React.createElement(ResponsiveNavLink_1["default"], { href: route('profile.edit') }, "Profile"),
                        React.createElement(ResponsiveNavLink_1["default"], { method: "post", href: route('logout'), as: "button" }, "Log Out"))))),
        header && (React.createElement("header", { className: "bg-white shadow" },
            React.createElement("div", { className: "max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8" }, header))),
        React.createElement("main", null, children)));
}
exports["default"] = AuthenticatedLayout;
