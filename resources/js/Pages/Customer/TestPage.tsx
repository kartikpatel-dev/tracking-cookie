import React from "react";
import { usePage } from "@inertiajs/react";
import CustomerLayout from "@/Layouts/CustomerLayout";
import { useTrackingCodes } from "@/hooks/useTrackingCodes";

type TrackingCode = {
  id: number;
  name: string;
  script: string;
};

type PageProps = {
  trackingCodes: TrackingCode[];
};

export default function TestPage() {
  const { trackingCodes } = usePage<PageProps>().props;

  // This hook will execute tracking codes only if cookies are accepted
  useTrackingCodes(trackingCodes || []);

  return (
    <CustomerLayout>
      <div className="bg-white rounded-xl shadow p-6 space-y-2">
        <h1 className="text-xl font-bold">Customer Test Page</h1>
        <p className="text-sm text-gray-600">
          This page is used to verify that tracking codes run only when cookies
          are accepted.
        </p>
        <p className="text-xs text-gray-500">
          Open DevTools → Console to see tracking logs.
        </p>
      </div>
    </CustomerLayout>
  );
}
