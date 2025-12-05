"use strict";
// import { CookieConsentBanner } from "@/Components/CookieConsentBanner";
exports.__esModule = true;
// export default function CustomerLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <>
//       <main className="min-h-screen">{children}</main>
//       <CookieConsentBanner />   {/* 👈 this shows the cookie popup */}
//     </>
//   );
// }
var react_1 = require("react");
var CookieConsentBanner_1 = require("@/Components/CookieConsentBanner");
function CustomerLayout(_a) {
    var children = _a.children;
    return (react_1["default"].createElement("div", { className: "min-h-screen bg-slate-50" },
        react_1["default"].createElement("main", { className: "max-w-4xl mx-auto py-8 px-4" }, children),
        react_1["default"].createElement(CookieConsentBanner_1.CookieConsentBanner, null)));
}
exports["default"] = CustomerLayout;
