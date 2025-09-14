import AppLayout from "@/components/layout/AppLayout";
import UploadCard from "@/components/common/UploadCard";
import { useLocationManager } from "@/hooks/useLocationManager";
import { useState } from "react";

export default function PestDetectionPage() {
  const { request } = useLocationManager();
  const [result, setResult] = useState<any>(null);

  const upload = async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("/api/crop/upload-image", {
      method: "POST",
      body: form,
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto max-w-3xl space-y-4">
        <UploadCard
          label="Upload Crop/Leaf Image"
          accept="image/*"
          onUpload={upload}
        />
        {result && (
          <div className="rounded-xl border bg-card/50 p-4">
            <h3 className="mb-2 text-lg font-semibold">Detection</h3>
            <pre className="text-sm whitespace-pre-wrap">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
