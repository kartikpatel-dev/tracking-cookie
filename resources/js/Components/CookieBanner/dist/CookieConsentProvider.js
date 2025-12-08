"use strict";
exports.__esModule = true;
exports.useCookieConsent = void 0;
// resources/js/Components/CookieBanner/CookieConsentProvider.tsx
var react_1 = require("react");
var CookieBanner_1 = require("./CookieBanner");
var CookieConsentContext = react_1.createContext({
    hasConsent: null,
    setConsent: function () { }
});
exports.useCookieConsent = function () { return react_1.useContext(CookieConsentContext); };
function CookieConsentProvider(_a) {
    var children = _a.children, trackingCodes = _a.trackingCodes;
    var _b = react_1.useState(null), hasConsent = _b[0], setHasConsent = _b[1];
    var _c = react_1.useState(false), shouldLoadScripts = _c[0], setShouldLoadScripts = _c[1];
    react_1.useEffect(function () {
        var consent = localStorage.getItem('cookie_consent_v1');
        var expiry = localStorage.getItem('cookie_consent_expiry');
        if (consent && expiry) {
            var expiryDate = new Date(expiry);
            if (expiryDate > new Date()) {
                setHasConsent(consent === 'accepted');
                setShouldLoadScripts(consent === 'accepted');
            }
            else {
                localStorage.removeItem('cookie_consent_v1');
                localStorage.removeItem('cookie_consent_expiry');
            }
        }
    }, []);
    react_1.useEffect(function () {
        if (shouldLoadScripts && trackingCodes.length > 0) {
            trackingCodes.forEach(function (_a) {
                var script = _a.script;
                try {
                    // Create and execute the script
                    var scriptElement = document.createElement('script');
                    scriptElement.textContent = script;
                    document.body.appendChild(scriptElement);
                }
                catch (error) {
                    console.error('Error executing tracking script:', error);
                }
            });
        }
    }, [shouldLoadScripts, trackingCodes]);
    var handleAccept = function () {
        setHasConsent(true);
        setShouldLoadScripts(true);
    };
    var handleReject = function () {
        setHasConsent(false);
        setShouldLoadScripts(false);
    };
    return (React.createElement(CookieConsentContext.Provider, { value: { hasConsent: hasConsent, setConsent: setHasConsent } },
        children,
        hasConsent === null && (React.createElement(CookieBanner_1["default"], { onAccept: handleAccept, onReject: handleReject }))));
}
exports["default"] = CookieConsentProvider;
