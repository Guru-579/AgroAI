import AppLayout from "@/components/layout/AppLayout";
import { useLocationManager } from "@/hooks/useLocationManager";
import { useEffect, useState } from "react";

export default function MarketPricesPage() {
  const { request } = useLocationManager();
  const [items, setItems] = useState<
    { crop: string; price: number; mandi: string; date: string }[]
  >([]);

  useEffect(() => {
    fetch("/api/market/prices")
      .then((r) => r.json())
      .then((d) => setItems(d.items || []))
      .catch(() => setItems([]));
  }, []);

  return (
    <AppLayout onDetectLocation={request}>
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="p-2 text-left">Crop</th>
                <th className="p-2 text-left">Mandi</th>
                <th className="p-2 text-left">Price (₹/qtl)</th>
                <th className="p-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, i) => (
                <tr key={i} className="border-t">
                  <td className="p-2">{it.crop}</td>
                  <td className="p-2">{it.mandi}</td>
                  <td className="p-2">₹{it.price}</td>
                  <td className="p-2">
                    {new Date(it.date).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {!items.length && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-3 text-center text-muted-foreground"
                  >
                    No data
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
