import { usePage } from "@inertiajs/react";
import { useTrackingCodes } from "@/hooks/useTrackingCodes";

type PagePropsWithTracking = {
  trackingCodes: { id: number; script: string }[];
  // ...your other props
};

export default function CustomerPage() {
  const { trackingCodes } = usePage<PagePropsWithTracking>().props;

  useTrackingCodes(trackingCodes || []);

  return (
    // your page JSX
    <div>Customer content here</div>
  );
}
