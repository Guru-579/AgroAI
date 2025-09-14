import AppLayout from "@/components/layout/AppLayout";
import { useLocationManager } from "@/hooks/useLocationManager";
import { useEffect, useState } from "react";

export default function WeatherAlertsPage() {
  const { request } = useLocationManager();
  const [alerts, setAlerts] = useState<{ message: string }[]>([]);

  useEffect(() => {
    fetch("/api/weather/alerts")
      .then((r) => r.json())
      .then((d) => setAlerts(d.alerts || []))
      .catch(() => setAlerts([]));
  }, []);

  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto max-w-3xl space-y-3">
        {alerts.length ? (
          alerts.map((a, i) => (
            <div
              key={i}
              className="rounded-md border bg-amber-50 p-3 text-sm text-amber-900"
            >
              {a.message}
            </div>
          ))
        ) : (
          <div className="rounded-md border bg-muted p-3 text-sm text-muted-foreground">
            No active alerts
          </div>
        )}
      </div>
    </AppLayout>
  );
}
