// resources/js/Pages/Settings/TrackingCodes/Index.tsx
import Layout from "../../../../js/Layouts/CustomerLayout";
import { Button } from "../../../Components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusIcon, PencilIcon, TrashIcon } from "lucide-react";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { T, useTranslate } from "@tolgee/react";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../../Components/ui/dialog";
import { Label } from "../../../Components/ui/label";
import { PageProps } from "@/types";
import { route } from "ziggy-js";

type TrackingCode = {
  id: number;
  name: string;
  is_active: boolean;
  created_at: string;
};

type Props = {
  trackingCodes: TrackingCode[];
};

export default function TrackingCodesIndex({ trackingCodes }: Props) {
  const { t } = useTranslate();
  const { flash } = usePage<PageProps>().props;
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [trackingCodeToDelete, setTrackingCodeToDelete] = useState<number | null>(null);

  useEffect(() => {
    if (flash?.error) toast.error(flash.error);
    if (flash?.success) toast.success(flash.success);
  }, [flash]);

  function handleDelete(id: number) {
    router.delete(route("settings.tracking-codes.destroy", id), {
      onSuccess: () => {
        setDeleteDialogOpen(false);
        setTrackingCodeToDelete(null);
      },
      onError: () => {
        toast.error(
          t(
            "settings.tracking_codes.delete.error",
            "Failed to delete tracking code. Please try again."
          )
        );
      },
    });
  }

  function renderStatusLabel(code: TrackingCode) {
    const key = code.is_active
      ? "settings.tracking_codes.status.active"
      : "settings.tracking_codes.status.inactive";

    const cls = code.is_active
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-800";

    return (
      <Label className={`px-2 py-0.5 rounded-full text-xs font-semibold mr-2 ${cls}`}>
        <T
          keyName={key}
          defaultValue={code.is_active ? "Active" : "Inactive"}
        />
      </Label>
    );
  }

  return (
    <Layout
      title={t("settings.tracking_codes.title", "Tracking Codes")}
      back="/settings"
    >
      <Head
        title={t("settings.tracking_codes.title", "Tracking Codes")}
      />

      <div className="flex justify-end">
        <Button asChild variant="default" className="gap-2 px-4 max-sm:w-full">
          <Link href={route("settings.tracking-codes.create")}>
            <PlusIcon className="size-3.5 text-white" />
            <T
              keyName="settings.tracking_codes.create"
              defaultValue="Add Tracking Code"
            />
          </Link>
        </Button>
      </div>

      <div className="h-6" />

      {trackingCodes.length <= 0 && (
        <div className="mt-6 text-center">
          <p className="text-sm font-semibold">
            <T
              keyName="settings.tracking_codes.empty.title"
              defaultValue="No tracking codes yet"
            />
          </p>
          <div className="h-2" />
          <p className="text-sm text-muted-foreground">
            <T
              keyName="settings.tracking_codes.empty.description"
              defaultValue="Create your first tracking code to inject scripts on customer pages."
            />
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 empty:hidden">
        {trackingCodes.map((code) => (
          <div
            key={code.id}
            className="flex flex-col rounded-md border border-gray-100 bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05),0px_1px_2px_0px_rgba(0,0,0,0.06)]"
          >
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <Link href={route("settings.tracking-codes.edit", code.id)}>
                  <h3 className="text-lg font-bold text-gray-900">
                    {code.name}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground mt-1">
                  <T
                    keyName="settings.tracking_codes.created"
                    defaultValue="Created"
                  />{" "}
                  {code.created_at}
                </p>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {renderStatusLabel(code)}
                <Link
                  href={route("settings.tracking-codes.edit", code.id)}
                  className="inline-flex items-center p-2 text-xs text-muted-foreground hover:text-primary"
                >
                  <PencilIcon className="size-4" />
                </Link>
                <button
                  type="button"
                  className="inline-flex items-center p-2 text-xs text-muted-foreground hover:text-destructive"
                  onClick={() => {
                    setTrackingCodeToDelete(code.id);
                    setDeleteDialogOpen(true);
                  }}
                >
                  <TrashIcon className="size-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <T
                keyName="settings.tracking_codes.delete"
                defaultValue="Delete Tracking Code"
              />
            </DialogTitle>
            <DialogDescription>
              <T
                keyName="settings.tracking_codes.delete.confirmation"
                defaultValue="Are you sure you want to delete this tracking code? This action cannot be undone."
              />
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => {
                setDeleteDialogOpen(false);
                setTrackingCodeToDelete(null);
              }}
            >
              <T keyName="confirm_dialog.cancel" defaultValue="Cancel" />
            </Button>
            <Button
              variant="ghost"
              className="text-destructive"
              onClick={() =>
                trackingCodeToDelete && handleDelete(trackingCodeToDelete)
              }
            >
              <T
                keyName="settings.tracking_codes.delete.confirm"
                defaultValue="Yes, delete"
              />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
