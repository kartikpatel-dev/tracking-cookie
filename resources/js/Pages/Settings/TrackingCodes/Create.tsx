// Create.tsx
import Layout from "../../../../js/Layouts/CustomerLayout";
import { Head, useForm, router } from "@inertiajs/react";
import { Button } from "../../../Components/ui/button";
import { T, useTranslate } from "@tolgee/react";
import { TrackingCodeFormFields } from "../../../Components/TrackingCode/TrackingCodeFormFields";
import { route } from "ziggy-js";

export default function Create() {
  const { t } = useTranslate();
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    script: "",
    is_active: true,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    post(route("settings.tracking-codes.store"));
  }

  return (
    <Layout
      title={t("settings.tracking_codes.create", "Add Tracking Code")}
      back={route("settings.tracking-codes.index")}
    >
      <Head title={t("settings.tracking_codes.create", "Add Tracking Code")} />

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
        <TrackingCodeFormFields
          data={data}
          setData={setData}
          errors={errors}
        />

        <Button type="submit" disabled={processing}>
          <T keyName="common.save" defaultValue="Save" />
        </Button>
      </form>
    </Layout>
  );
}
