"use strict";
// // resources/js/hooks/useTrackingCodes.ts
// import { useEffect } from "react";
// import { hasAcceptedCookies } from "@/Components/CookieConsentBanner";
exports.__esModule = true;
exports.useTrackingCodes = void 0;
// type TrackingCode = {
//   id: number;
//   script: string;
// };
// export function useTrackingCodes(trackingCodes: TrackingCode[]) {
//   useEffect(() => {
//     if (!hasAcceptedCookies()) return;
//     const scripts: HTMLScriptElement[] = [];
//     trackingCodes.forEach((code) => {
//       const script = document.createElement("script");
//       script.type = "text/javascript";
//       script.defer = true;
//       script.innerHTML = code.script; // make sure code is trusted
//       document.body.appendChild(script);
//       scripts.push(script);
//     });
//     return () => {
//       scripts.forEach((s) => {
//         if (s.parentNode) s.parentNode.removeChild(s);
//       });
//     };
//   }, [trackingCodes]);
//   useEffect(() => {
//     function onConsentChanged(e: Event) {
//       const detail = (e as CustomEvent).detail;
//       if (detail?.status === "accepted") {
//         // Re-run logic by forcing effect above? One simple trick:
//         // reload page; or more advanced: manage state and re-inject.
//         window.location.reload();
//       }
//     }
//     window.addEventListener("cookie-consent-changed", onConsentChanged);
//     return () => {
//       window.removeEventListener("cookie-consent-changed", onConsentChanged);
//     };
//   }, []);
// }
var react_1 = require("react");
var CookieConsentBanner_1 = require("@/Components/CookieConsentBanner");
function useTrackingCodes(trackingCodes) {
    react_1.useEffect(function () {
        if (!CookieConsentBanner_1.hasAcceptedCookies()) {
            console.log("Cookies not accepted – tracking codes NOT executed");
            return;
        }
        console.log("Cookies accepted – executing tracking codes", trackingCodes);
        var scripts = [];
        trackingCodes.forEach(function (code) {
            var script = document.createElement("script");
            script.type = "text/javascript";
            script.defer = true;
            script.innerHTML = code.script;
            document.body.appendChild(script);
            scripts.push(script);
        });
        return function () {
            scripts.forEach(function (s) { var _a; return (_a = s.parentNode) === null || _a === void 0 ? void 0 : _a.removeChild(s); });
        };
    }, [trackingCodes]);
}
exports.useTrackingCodes = useTrackingCodes;
