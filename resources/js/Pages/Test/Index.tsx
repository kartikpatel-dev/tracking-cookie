import { CookieConsentBanner } from "@/Components/CookieConsentBanner";

export default function TestPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <CookieConsentBanner />
      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        <h1 className="text-xl font-bold text-blue-600">
          Test Page - Tracking App
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          If you can see this, the build is working!
        </p>
      </div>
    </div>
  );
}
