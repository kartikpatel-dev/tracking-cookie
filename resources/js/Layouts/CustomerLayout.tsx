// import { CookieConsentBanner } from "@/Components/CookieConsentBanner";

// export default function CustomerLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <>
//       <main className="min-h-screen">{children}</main>
//       <CookieConsentBanner />   {/* 👈 this shows the cookie popup */}
//     </>
//   );
// }

import React from "react";
import { CookieConsentBanner } from "@/Components/CookieConsentBanner";

type Props = {
  children: React.ReactNode;
};

export default function CustomerLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* You can add a header/nav here later */}
      <main className="max-w-4xl mx-auto py-8 px-4">{children}</main>
      <CookieConsentBanner />
    </div>
  );
}
