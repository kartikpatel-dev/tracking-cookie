// resources/js/tolgee.ts
import { Tolgee, DevTools, FormatSimple } from "@tolgee/react";
//import { ReactPlugin } from "@tolgee/react";

export const tolgee = Tolgee()
  .use(DevTools())      // optional but nice for in-context editing
  .use(FormatSimple())  // basic formatting; use FormatIcu() if you need plurals, etc.
  .init({
    language: "en",
    fallbackLanguage: "en",
    staticData: {},     // you can plug translation JSON here later
  });
