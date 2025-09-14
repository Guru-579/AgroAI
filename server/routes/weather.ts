import { RequestHandler } from "express";

export const weatherAlerts: RequestHandler = async (_req, res) => {
  // In production, integrate with IMD/OpenWeatherMap using location
  const alerts = [
    {
      message:
        "Heavy rainfall predicted in next 24 hours. Consider harvesting low-lying crops.",
    },
  ];
  const data = { temp: 29.4, rain: 12, risk: "Moderate risk of heavy showers" };
  res.json({ alerts, data });
};
