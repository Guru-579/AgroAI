import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { login } from "./routes/auth";
import { saveLocation } from "./routes/save-location";
import { assistantQuery } from "./routes/assistant";
import { soilUpload } from "./routes/soil";
import { weatherAlerts } from "./routes/weather";
import { uploadCropImage } from "./routes/crop";
import { marketPrices } from "./routes/market";
import { submitFeedback } from "./routes/feedback";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.post("/api/auth/login", login);
  app.post("/api/save-location", saveLocation);
  app.post("/api/assistant/query", assistantQuery);
  app.post("/api/soil/upload", soilUpload);
  app.get("/api/weather/alerts", weatherAlerts);
  app.post("/api/crop/upload-image", uploadCropImage);
  app.get("/api/market/prices", marketPrices);
  app.post("/api/feedback/submit", submitFeedback);

  app.get("/api/demo", handleDemo);

  return app;
}
