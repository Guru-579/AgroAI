import { RequestHandler } from "express";
import { saveUser } from "../services/dataStore";

export const saveLocation: RequestHandler = async (req, res) => {
  const { lat, lon } = req.body || {};
  const id = (req.headers["x-user-id"] as string) || "guest";
  const user = await saveUser({ id, location: { lat, lon } });
  res.json({ ok: true, user });
};
