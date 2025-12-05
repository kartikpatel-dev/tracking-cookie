"use strict";
exports.__esModule = true;
exports.Dropdown = void 0;
// resources/js/Components/Dropdown.tsx
var react_1 = require("react");
var react_2 = require("@inertiajs/react");
var Dropdown = function (_a) {
    var children = _a.children;
    var _b = react_1.useState(false), open = _b[0], setOpen = _b[1];
    return (React.createElement("div", { className: "relative" }, children));
};
exports.Dropdown = Dropdown;
var Trigger = function (_a) {
    var children = _a.children;
    return React.createElement(React.Fragment, null, children);
};
var Content = function (_a) {
    var _b = _a.align, align = _b === void 0 ? 'right' : _b, _c = _a.width, width = _c === void 0 ? '48' : _c, _d = _a.contentClasses, contentClasses = _d === void 0 ? 'py-1 bg-white' : _d, children = _a.children;
    var _e = react_1.useState(false), open = _e[0], setOpen = _e[1];
    var triggerRef = react_1.useRef(null);
    react_1.useEffect(function () {
        var handleClickOutside = function (event) {
            if (triggerRef.current && !triggerRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return function () { return document.removeEventListener('mousedown', handleClickOutside); };
    }, []);
    var alignmentClasses = 'origin-top-right right-0';
    if (align === 'left') {
        alignmentClasses = 'origin-top-left left-0';
    }
    var widthClass = 'w-48';
    if (width === '48') {
        widthClass = 'w-48';
    }
    return (React.createElement("div", { className: "relative", ref: triggerRef },
        React.createElement("div", { onClick: function () { return setOpen(!open); } }, children),
        open && (React.createElement("div", { className: "absolute z-50 mt-2 rounded-md shadow-lg " + alignmentClasses + " " + widthClass, onClick: function () { return setOpen(false); } },
            React.createElement("div", { className: "rounded-md ring-1 ring-black ring-opacity-5 " + contentClasses }, children)))));
};
var LinkItem = function (_a) {
    var href = _a.href, _b = _a.method, method = _b === void 0 ? 'get' : _b, _c = _a.as, as = _c === void 0 ? 'a' : _c, children = _a.children;
    return (React.createElement(react_2.Link, { href: href, method: method, as: as, className: "block w-full px-4 py-2 text-left text-sm leading-5 text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition duration-150 ease-in-out" }, children));
};
Dropdown.Trigger = Trigger;
Dropdown.Content = Content;
Dropdown.Link = LinkItem;
