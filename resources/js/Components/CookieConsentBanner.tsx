import { useEffect, useState } from "react";
import { Button } from "../Components/ui/button";
import { T } from "@tolgee/react";

const STORAGE_KEY = "cookie_consent_v1";

type ConsentValue = {
  status: "accepted" | "rejected";
  expiresAt: number; // timestamp in ms
};

function getStoredConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentValue;
    if (parsed.expiresAt < Date.now()) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      setVisible(true);
    }
  }, []);

  function setConsent(status: "accepted" | "rejected") {
    const value: ConsentValue = {
      status,
      expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    setVisible(false);

    // Optional: dispatch event so tracking code hook can react
    window.dispatchEvent(
      new CustomEvent("cookie-consent-changed", { detail: value })
    );
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-white/95 backdrop-blur shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium">
            <T
              keyName="cookie_banner.title"
              defaultValue="We use cookies"
            />
          </p>
          <p className="text-xs text-muted-foreground">
            <T
              keyName="cookie_banner.description"
              defaultValue="We use cookies to analyze traffic and improve your experience. You can accept or reject all cookies."
            />
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConsent("rejected")}
          >
            <T
              keyName="cookie_banner.reject_all"
              defaultValue="Reject all"
            />
          </Button>
          <Button
            size="sm"
            onClick={() => setConsent("accepted")}
          >
            <T
              keyName="cookie_banner.accept_all"
              defaultValue="Accept all"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function hasAcceptedCookies(): boolean {
  const stored = getStoredConsent();
  return stored?.status === "accepted";
}
