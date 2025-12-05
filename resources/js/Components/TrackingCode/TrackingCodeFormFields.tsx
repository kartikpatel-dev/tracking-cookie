import * as React from "react";

type TrackingCodeFormProps = {
  data: {
    name: string;
    script: string;
    is_active: boolean;
  };
  setData: (field: string, value: any) => void;
  errors: Record<string, string>;
};

export function TrackingCodeFormFields({
  data,
  setData,
  errors,
}: TrackingCodeFormProps) {
  return (
    <div className="space-y-6">
      {/* Name */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          value={data.name}
          onChange={(e) => setData("name", e.target.value)}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600">{errors.name}</p>
        )}
      </div>

      {/* Script */}
      <div className="space-y-2">
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="script"
        >
          Tracking Script (without &lt;script&gt; tags)
        </label>
        <textarea
          id="script"
          rows={8}
          className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-mono"
          value={data.script}
          onChange={(e) => setData("script", e.target.value)}
        />
        {errors.script && (
          <p className="mt-1 text-xs text-red-600">{errors.script}</p>
        )}
      </div>

      {/* Active toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Active</span>
        <input
          type="checkbox"
          checked={data.is_active}
          onChange={(e) => setData("is_active", e.target.checked)}
        />
      </div>
    </div>
  );
}
