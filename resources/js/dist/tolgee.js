"use strict";
exports.__esModule = true;
exports.tolgee = void 0;
// resources/js/tolgee.ts
var react_1 = require("@tolgee/react");
//import { ReactPlugin } from "@tolgee/react";
exports.tolgee = react_1.Tolgee()
    .use(react_1.DevTools()) // optional but nice for in-context editing
    .use(react_1.FormatSimple()) // basic formatting; use FormatIcu() if you need plurals, etc.
    .init({
    language: "en",
    fallbackLanguage: "en",
    staticData: {}
});
