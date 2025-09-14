import { useCallback, useEffect, useState } from "react";

export type GeoLocation = {
  lat: number;
  lon: number;
  timestamp: number;
} | null;

export function useLocationManager() {
  const [location, setLocation] = useState<GeoLocation>(() => {
    try {
      const raw = localStorage.getItem("geo");
      return raw ? (JSON.parse(raw) as GeoLocation) : null;
    } catch {
      return null;
    }
  });

  const request = useCallback(() => {
    if (!("geolocation" in navigator)) {
      alert("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          timestamp: Date.now(),
        } as const;
        localStorage.setItem("geo", JSON.stringify(loc));
        setLocation(loc);
        fetch("/api/save-location", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loc),
        }).catch(() => {});
      },
      () => {
        // ignore
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }, []);

  useEffect(() => {
    if (!location) request();
  }, [location, request]);

  return { location, request };
}
