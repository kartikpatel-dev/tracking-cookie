// Edit.tsx
import Layout from "../../../../js/Layouts/CustomerLayout";
import { Head, useForm } from "@inertiajs/react";
import { Button } from "../../../Components/ui/button";
import { T, useTranslate } from "@tolgee/react";
import { TrackingCodeFormFields } from "../../../Components/TrackingCode/TrackingCodeFormFields";
import { route } from "ziggy-js";

type Props = {
  trackingCode: {
    id: number;
    name: string;
    script: string;
    is_active: boolean;
  };
};

export default function Edit({ trackingCode }: Props) {
  const { t } = useTranslate();
  const { data, setData, put, processing, errors } = useForm({
    name: trackingCode.name,
    script: trackingCode.script,
    is_active: trackingCode.is_active,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    put(route("settings.tracking-codes.update", trackingCode.id));
  }

  return (
    <Layout
      title={t("settings.tracking_codes.edit", "Edit Tracking Code")}
      back={route("settings.tracking-codes.index")}
    >
      <Head title={t("settings.tracking_codes.edit", "Edit Tracking Code")} />

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
        <TrackingCodeFormFields
          data={data}
          setData={setData}
          errors={errors}
        />

        <Button type="submit" disabled={processing}>
          <T keyName="common.save" defaultValue="Save changes" />
        </Button>
      </form>
    </Layout>
  );
}
