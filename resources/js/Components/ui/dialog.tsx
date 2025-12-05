import * as React from "react";

type DialogProps = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
};

export function Dialog({ open, onOpenChange, children }: DialogProps) {
  if (!open) return null;

  function handleBackdropClick() {
    if (onOpenChange) onOpenChange(false);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={handleBackdropClick}
    >
      <div
        className="mx-4 max-w-lg rounded-lg bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function DialogContent({
  children,
}: {
  children: React.ReactNode;
}) {
  // Content styling is handled in Dialog above, so just render children
  return <>{children}</>;
}

export function DialogHeader({ children }: { children: React.ReactNode }) {
  return <div className="mb-4">{children}</div>;
}

export function DialogTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const classes = ["text-lg font-semibold", className].filter(Boolean).join(" ");
  return <h2 className={classes}>{children}</h2>;
}

export function DialogDescription({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const classes = ["text-sm text-gray-600", className].filter(Boolean).join(" ");
  return <p className={classes}>{children}</p>;
}

export function DialogFooter({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="mt-6 flex justify-end gap-2">{children}</div>;
}
