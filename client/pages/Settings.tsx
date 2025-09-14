import AppLayout from "@/components/layout/AppLayout";
import { useLocationManager } from "@/hooks/useLocationManager";

export default function SettingsPage() {
  const { request } = useLocationManager();
  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="rounded-xl border bg-card/50 p-4">
          <h3 className="mb-2 text-lg font-semibold">Settings</h3>
          <p className="text-sm text-muted-foreground">
            Configure language, notifications, and integrations.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
