import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { useLocationManager } from "@/hooks/useLocationManager";
import { useI18n } from "@/i18n";
import {
  AlertTriangle,
  CloudRain,
  Coins,
  Sprout,
  Sun,
  Thermometer,
  Waves,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function Index() {
  const { t } = useI18n();
  const { location, request } = useLocationManager();
  const [weather, setWeather] = useState<{
    temp?: number;
    rain?: number;
    risk?: string;
  } | null>(null);
  const [prices, setPrices] = useState<
    { crop: string; price: number; mandi: string; date: string }[]
  >([]);
  const [advisory, setAdvisory] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      const [w, m, a] = await Promise.allSettled([
        fetch("/api/weather/alerts").then((r) => r.json()),
        fetch("/api/market/prices").then((r) => r.json()),
        fetch("/api/assistant/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: "crop advisory", lang: "en" }),
        }).then((r) => r.json()),
      ]);
      if (w.status === "fulfilled") setWeather(w.value?.data || null);
      if (m.status === "fulfilled") setPrices(m.value?.items || []);
      if (a.status === "fulfilled") setAdvisory(a.value?.answer || "");
    };
    fetchData();
  }, []);

  const locText = useMemo(() => {
    if (!location) return t("detectLocation");
    return `${location.lat.toFixed(3)}, ${location.lon.toFixed(3)}`;
  }, [location, t]);

  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto w-full max-w-3xl md:max-w-7xl grid grid-cols-1 gap-4 pb-20 md:grid-cols-2 lg:grid-cols-3">
        <section className="col-span-1 rounded-xl border bg-card/50 p-3 md:p-4 shadow-sm lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">{t("dashboard")}</h2>
            <span className="text-sm text-muted-foreground">{locText}</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-lg border p-3 md:p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                <Thermometer className="h-4 w-4 text-primary" /> {t("weather")}
              </div>
              <div className="text-2xl font-bold">
                {weather?.temp ? `${Math.round(weather.temp)}°C` : "--"}
              </div>
              <div className="mt-1 text-sm text-muted-foreground flex items-center gap-2">
                <Sun className="h-4 w-4" /> {weather?.risk || "--"}
              </div>
            </div>

            <div className="rounded-lg border p-3 md:p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                <CloudRain className="h-4 w-4 text-primary" /> Rain
              </div>
              <div className="text-2xl font-bold">
                {weather?.rain ? `${weather.rain} mm` : "--"}
              </div>
              <div className="mt-1 text-sm text-muted-foreground flex items-center gap-2">
                <Waves className="h-4 w-4" /> 24h
              </div>
            </div>

            <div className="rounded-lg border p-3 md:p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                <Coins className="h-4 w-4 text-primary" /> {t("prices")}
              </div>
              <div className="text-2xl font-bold">
                {prices[0] ? `₹${prices[0].price}/qtl` : "--"}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {prices[0]?.crop || ""}{" "}
                {prices[0]?.mandi ? `• ${prices[0].mandi}` : ""}
              </div>
            </div>
          </div>
        </section>

        <section className="col-span-1 rounded-xl border bg-card/50 p-3 md:p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Sprout className="h-4 w-4 text-primary" /> {t("advisory")}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-foreground/90">
            {advisory || "No advisory available."}
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              size="lg"
              onClick={() => (window.location.href = "/assistant")}
            >
              Open Assistant
            </Button>
            <Button size="lg" variant="secondary" onClick={request}>
              {t("detectLocation")}
            </Button>
          </div>
        </section>

        <section className="col-span-1 rounded-xl border bg-card/50 p-3 md:p-4 shadow-sm lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-primary" /> {t("alerts")}
            </h2>
          </div>
          <ul className="space-y-2 text-sm">
            {weather?.risk ? (
              <li className="rounded-md border bg-amber-50 p-3 text-amber-900">
                {weather.risk}
              </li>
            ) : (
              <li className="rounded-md border bg-muted p-3 text-muted-foreground">
                No active alerts
              </li>
            )}
          </ul>
        </section>
      </div>
    </AppLayout>
  );
}
